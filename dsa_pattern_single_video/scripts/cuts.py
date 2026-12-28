"""Find intro, promo and sign-off ranges from captions. Writes work/cuts.json and work/CUTS_REVIEW.txt."""
import json, glob, re
from text import order, R

def words(vid):
    f = sorted(glob.glob(str(R / f"captions/{vid}.*.json3")))
    if not f: return []
    w = []
    for e in json.load(open(f[0]))["events"]:
        for s in e.get("segs", []):
            t = s.get("utf8", "").strip()
            if t: w.append(((e["tStartMs"] + s.get("tOffsetMs", 0)) / 1000, t))
    return w

PROMO = r"सब्सक्राइब|लाइव ?बैच|लाइव सेशन|लाइव सीखना|प्री ?रिकॉर्ड|ऑफर लेके|डिस्क्रिप्शन के अंदर हमने|लिंक बिलो|असाइनमेंट्स देने|सेल्फ (बेस्ड|पेज|पेस) लर्निंग|टेलीग्राम|इंस्टाग्राम|डिस्कॉर्ड"
LEAD = r"अगर आपको हमारा|आल्सो मैं आप|मेक (श्यर|श्योर|शोर|शयो) टू सब्सक्राइब"
END = r"लिंक बिलो|लिंक बिलों|बिलो"
BYE = r"कमेंट|टाइप इन क्लियर|टाइप क्लियर|मिलते हैं|मिलेंगे|लेट मी नो|व्हाट्सएप|WhatsApp|सब्सक्राइब|शेयर करो|नेक्स्ट लेक्चर|अगले वीडियो"
HELLO = r"कोड एंड ?(डीबग|डी बग|ई बग|डीबक|डेबग)\S*|वेलकम टू \S+|दिस इज़? ?(अ )?(निरोध|अनिरोध|अनिरुद्ध)\S*|कैसे हो सभी लोग\S?|एवरीवन\S?"

def joined(w):
    text, pos = "", []
    for i, (_, t) in enumerate(w):
        pos += [i] * (len(t) + 1); text += t + " "
    return text, pos

def find(w, dur):
    text, pos = joined(w)
    T = lambda c: w[pos[min(c, len(pos) - 1)]][0]
    after = lambda c: w[min(pos[min(c, len(pos) - 1)] + 1, len(w) - 1)][0]
    cuts = []
    # intro: music and greeting, up to the end of the last greeting phrase in the first 40 s
    speech = next((t for t, x in w if "संगीत" not in x and x not in "[]"), 0)
    ends = [after(m.end() - 1) for m in re.finditer(HELLO, text) if T(m.start()) < 40]
    intro = max(ends) if ends else speech
    # course announcements right after the greeting ("videos are out of order, follow my sheet", course sales pitch)
    for trigger, stop in ((r"अनाउंसमेंट", r"टू गो\S?"), (r"मोस्ट एडवांस पाइथन", r"मूविंग ऑन टू दैट")):
        hit = [m for m in re.finditer(trigger, text) if T(m.start()) < 60]
        if hit:
            stops = [after(m.end() - 1) for m in re.finditer(stop, text) if T(hit[0].start()) < T(m.start()) < 90]
            if stops: intro = max(intro, max(stops))
    if intro > 3: cuts.append([0, round(intro, 1), "intro"])
    # promo blocks: cue words less than 25 s apart form one block
    blocks = []
    for m in re.finditer(PROMO, text):
        a, b = T(m.start()), after(m.end() - 1)
        if a > dur - 100: continue
        if blocks and a - blocks[-1][1] < 25: blocks[-1][1] = b; blocks[-1][2] += 1
        else: blocks.append([a, b, 1])
    for a, b, n in blocks:
        if n < 2: continue
        lead = [T(m.start()) for m in re.finditer(LEAD, text) if a - 20 <= T(m.start()) <= a]
        tail = [after(m.end() - 1) for m in re.finditer(END, text) if b - 2 <= T(m.start()) <= b + 30]
        a, b = min(lead + [a]), max(tail + [b])
        if b - a <= 240: cuts.append([round(a, 1), round(b, 1), "promo"])
    # sign-off: first farewell cue in the last 100 s, pulled back to the sentence opener
    # never cut off a late complexity discussion
    taught = max((T(m.start()) for m in re.finditer(r"कॉम्प्ले|कॉम्पले|कंपले|कॉम्ले|complex|Complex", text)), default=0)
    for m in re.finditer(BYE, text):
        a = T(m.start())
        if a >= dur - 100 and a > taught + 8:
            opener = [T(o.start()) for o in re.finditer(r"आई (रियली )?होप|प्लीज", text) if max(a - 10, taught + 8) <= T(o.start()) <= a]
            cuts.append([round(min(opener + [a]), 1), dur, "outro"]); break
    else:
        music = [t for t, x in w if "संगीत" in x and t > dur - 30]
        if music: cuts.append([music[0], dur, "outro-music"])
    return cuts

def around(w, t, side):
    xs = [x for s, x in w if (t - 9 <= s < t if side < 0 else t <= s < t + 9)]
    return " ".join(xs)

if __name__ == "__main__":
    res, review, miss = {}, [], []
    for k, row in order.items():
        w = words(row[4]); dur = int(row[5])
        if not w: miss.append(k); continue
        c = find(w, dur); res[row[4]] = c
        review.append(f"## {k} {row[3]} ({dur}s)")
        for a, b, kind in c:
            if kind == "intro": review.append(f"  intro 0-{b:.0f} | then: {around(w, b, 1)}")
            elif kind == "promo": review.append(f"  promo {a:.0f}-{b:.0f} | before: {around(w, a, -1)} | after: {around(w, b, 1)}")
            else: review.append(f"  {kind} {a:.0f}- ({dur - a:.0f}s) | before: {around(w, a, -1)}")
    json.dump(res, open(R / "work/cuts.json", "w"))
    (R / "work/CUTS_REVIEW.txt").write_text("\n".join(review) + "\n")
    kinds = [c[2] for v in res.values() for c in v]
    cut = sum(b - a for v in res.values() for a, b, _ in v)
    print("videos", len(res), "| no captions", len(miss), "| intro", kinds.count("intro"), "promo", kinds.count("promo"), "outro", kinds.count("outro"), "| cut minutes", round(cut / 60))

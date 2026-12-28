"""Count promo/sign-off cue words and show their context (for review)."""
import json, glob, re, collections, sys
from text import order, chunks
CUE = r"सब्सक्राइब|सब्स्क्राइब|लाइक करो|लाइक कर|शेयर कर|टेलीग्राम|व्हाट्सएप|WhatsApp|whatsapp|इंस्टा|Instagram|डिस्कॉर्ड|डिस्कॉर्ड|चैनल|कोर्स|डिस्क्रिप्शन|description|वेबसाइट|कोड एंड ड|जॉइन|डिस्काउंट|फ्री में|यूट्यूब|YouTube|LinkedIn|लिंक्डइन|ईमेल|स्पों|एलपीए|LPA"
mid = collections.Counter(); ex = []
n = 0
for k, row in order.items():
    c = chunks(row[4], 12)
    if not c: continue
    n += 1
    for s, t in c:
        hits = re.findall(CUE, t)
        if hits and 90 < s < int(row[5]) - 120:
            mid.update(hits); ex.append((k, s, t))
print("videos with captions", n, "| mid-video chunks with cues", len(ex)); print(mid.most_common())
for k, s, t in ex[::max(1, len(ex) // 25)]: print(k, s, t[:260])

//== 02_sliding_window
{brute:['Check every substring',n=>n*n/2,'Sliding window',n=>2*n],
drive:{intro:'Find the biggest sum of <strong>3 neighbours</strong>. You run the window.',hint:'The window must always hold exactly 3 numbers, and you only remember a better sum.',
init:()=>({a:[2,1,5,1,3,2,7,1],r:2,best:0,saved:false}),sum:0,
view:t=>[A(t.a,{p:{L:t.r-2,R:t.r},dim:t.a.map((_,i)=>i).filter(i=>i<t.r-2||i>t.r)}),S('window sum',[t.a[t.r-2]+t.a[t.r-1]+t.a[t.r]]),S('best',[t.best])],
ask:t=>'What do you do now?',actions:t=>['Save this as best','Slide the window'],
right:t=>!t.saved&&t.a[t.r-2]+t.a[t.r-1]+t.a[t.r]>t.best?0:1,
go:t=>{const s=t.a[t.r-2]+t.a[t.r-1]+t.a[t.r];if(!t.saved&&s>t.best){t.best=s;t.saved=true;return 'New best '+s+'.';}t.r++;t.saved=false;return 'One number left, one entered. No need to add all 3 again.';},
done:t=>t.r>=t.a.length?'Finished. Best sum of 3 neighbours: '+t.best+'.':''},
first:{title:'Walkthrough: no repeats',inputs:{text:'abcabcbb'},check:v=>v.text.length>14?'At most 14 characters.':'',
trace(s,{text}){const a=[...text];let l=0,best=0;const seen=new Set();const v=r=>[A(a,{p:{L:l,R:r},dim:a.map((_,i)=>i).filter(i=>i<l||i>r)}),S('in window',[...seen])];
s('start','The window is empty.',v(-1),{best});
a.forEach((c,r)=>{s('clash',`R reaches "${c}". Is it already inside?`,v(r),{best});let first=true;while(seen.has(c)){const out=a[l];seen.delete(out);l++;s('shrink',`Remove "${out}" from the left.`,v(r),{best},first?['What now?',['Add it','Shrink from the left'],1]:null);first=false;}
seen.add(c);s('add',`Add "${c}".`,v(r),{best},first?['What now?',['Add it','Shrink from the left'],0]:null);best=Math.max(best,r-l+1);s('best',`Length ${r-l+1}. Best ${best}.`,v(r),{best});});
s('end',`Answer: ${best}.`,v(a.length-1),{best});}},
walks:[
{title:'Walkthrough: fixed size k',intro:'Maximum sum of k neighbours (your easy problem).',inputs:{nums:[2,1,5,1,3,2],k:3},check:v=>v.k<1||v.k>v.nums.length?'k must be between 1 and the number of values.':'',
code:`def max_sum(a, k):
    s = best = sum(a[:k])                  #@start
    for r in range(k, len(a)):
        s += a[r] - a[r - k]               #@slide
        best = max(best, s)                #@best
    return best                            #@end`,
trace(s,{nums:a,k}){let sum=a.slice(0,k).reduce((x,y)=>x+y,0),best=sum;const v=r=>[A(a,{p:{L:r-k+1,R:r},dim:a.map((_,i)=>i).filter(i=>i<=r-k||i>r)})];
s('start',`First window sum is ${sum}.`,v(k-1),{sum,best});
for(let r=k;r<a.length;r++){const old=sum;sum+=a[r]-a[r-k];s('slide',`Add ${a[r]}, drop ${a[r-k]}.`,v(r),{sum,best},['What is the new sum?',[String(sum),String(old+a[r])===String(sum)?String(sum+1):String(old+a[r])],0]);best=Math.max(best,sum);s('best',`Best is ${best}.`,v(r),{sum,best});}
s('end',`Answer: ${best}.`,[A(a)],{best});}},
{title:'Walkthrough: minimum window (hard)',intro:'Smallest piece of <code>s</code> that contains every letter of <code>t</code>. Expand until valid, then shrink while still valid.',inputs:{s:'ADOBECODEBANC',t:'ABC'},check:v=>v.s.length>14?'s: at most 14 characters.':'',
code:`def min_window(s, t):
    need, missing = Counter(t), len(t)     #@start
    l, best = 0, ""
    for r, ch in enumerate(s):
        if need[ch] > 0: missing -= 1      #@take
        need[ch] -= 1
        while missing == 0:
            if not best or r-l+1 < len(best):
                best = s[l:r+1]            #@best
            need[s[l]] += 1
            if need[s[l]] > 0: missing += 1    #@drop
            l += 1
    return best                            #@end`,
trace(s,{s:str,t}){const a=[...str],need={};for(const c of t)need[c]=(need[c]||0)+1;let missing=t.length,l=0,best='';const v=r=>[A(a,{p:{L:l,R:r},dim:a.map((_,i)=>i).filter(i=>i<l||i>r)}),S('still needed',Object.entries(need).filter(x=>x[1]>0).map(x=>x[0]+'×'+x[1]))];
s('start',`We need the letters of ${t}.`,v(-1),{missing,best});
a.forEach((c,r)=>{const useful=(need[c]||0)>0;if(useful)missing--;need[c]=(need[c]||0)-1;s('take',`R takes "${c}".`,v(r),{missing,best},[`Does "${c}" reduce what is missing?`,['Yes','No'],useful?0:1]);
while(!missing){if(!best||r-l+1<best.length){best=str.slice(l,r+1);s('best',`Valid window "${best}" is the smallest so far.`,v(r),{missing,best});}const out=a[l];need[out]++;const breaks=need[out]>0;if(breaks)missing++;l++;s('drop',`Drop "${out}" from the left.`,v(r),{missing,best},[`Is the window still valid without "${out}"?`,['Yes','No'],breaks?1:0]);}});
s('end',best?`Answer: "${best}".`:'No window contains all letters.',v(a.length-1),{best});}}]}
//== 03_fast_slow_pointers
{brute:['Compare every node with every other',n=>n*n/2,'Fast and slow',n=>3*n],
drive:{intro:'Find the <strong>middle</strong> of a list. Move the two runners correctly.',hint:'Slow takes 1 step for every 2 of fast, and you stop when fast cannot jump.',
init:()=>({a:[10,20,30,40,50,60,70],slow:0,fast:0}),
view:t=>[A(t.a,{p:{slow:t.slow,fast:t.fast}})],ask:t=>'Choose the next move.',actions:t=>['slow +1, fast +2','slow +2, fast +1','Stop: slow is the middle'],
right:t=>t.fast+2<t.a.length?0:2,
go:t=>{if(t.fast+2<t.a.length){t.slow++;t.fast+=2;return 'Fast moves twice as far.';}t.stop=true;return 'Correct time to stop.';},
done:t=>t.stop?'The middle value is '+t.a[t.slow]+'.':''},
walks:[
{title:'Walkthrough: middle of a list',intro:'Your easy problem.',inputs:{nums:[1,2,3,4,5]},
code:`def middle(head):
    slow = fast = head                     #@start
    while fast and fast.next:              #@check
        slow = slow.next
        fast = fast.next.next              #@move
    return slow                            #@end`,
trace(s,{nums:a}){let sl=0,f=0;const n=a.length;const v=()=>[A(a,{p:{slow:sl,fast:f<n?f:-1}}),S('fast',[f<n?'on '+a[f]:'past the end'])];
s('start','Both on the first node.',v());
while(f<n&&f+1<n){s('check','Can fast still jump?',v());sl++;f+=2;s('move','slow 1, fast 2.',v(),{},['Where does slow go?',[`to ${a[sl]} (index ${sl})`,'two steps ahead'],0]);}
s('end',`fast cannot jump, so slow (${a[sl]}) is the middle.`,v());}},
{title:'Walkthrough: find the duplicate (hard)',intro:'n+1 numbers from 1..n. Read <code>nums[i]</code> as "next node", then it is a cycle-start problem.',inputs:{nums:[1,3,4,2,2]},check:v=>v.nums.length<2||v.nums.some(x=>x<1||x>=v.nums.length)?'For n+1 numbers every value must be from 1 to n, for example 1,3,4,2,2.':'',
code:`def find_duplicate(a):
    slow = fast = 0                        #@start
    while True:
        slow = a[slow]; fast = a[a[fast]]  #@move
        if slow == fast: break             #@meet
    p = 0                                  #@reset
    while p != slow:
        p, slow = a[p], a[slow]            #@walk
    return p                               #@end`,
trace(s,{nums:a}){let sl=0,f=0;const v=(o={})=>[A(a,{p:o}),S('jumps',a.map((x,i)=>i+'→'+x))];
s('start','Start at index 0.',v({slow:0,fast:0}));
do{sl=a[sl];f=a[a[f]];s('move','slow follows one arrow, fast follows two.',v({slow:sl,fast:f}),{slow:sl,fast:f},['Do they meet after this jump?',['Yes','No'],sl===f?0:1]);}while(sl!==f);
s('meet',`They met at ${sl}. That is inside the loop.`,v({slow:sl}));let p=0;s('reset','Second runner p starts at index 0.',v({p,slow:sl}));
while(p!==sl){p=a[p];sl=a[sl];s('walk','One arrow each.',v({p,slow:sl}),{p,slow:sl},['Do p and slow meet now?',['Yes','No'],p===sl?0:1]);}
s('end',`The duplicate is ${p}: two arrows point into it.`,v({p}));}}]}
//== 04_merge_intervals
{brute:['Compare every pair again and again',n=>n*n,'Sort once, one pass',n=>n*Math.log2(n)+n],
drive:{intro:'Intervals are sorted. For each one, <strong>you</strong> decide: glue it on, or open a new block.',hint:'Compare the new start with the END of the last block.',
init:()=>({x:[[1,4],[2,3],[5,7],[7,9],[12,14]],out:[[1,4]],i:1}),
view:t=>[I(t.x,{cur:t.i,max:14,label:'input'}),I(t.out,{max:14,label:'merged'})],ask:t=>`Next is [${t.x[t.i]}]. Last block is [${t.out.at(-1)}].`,actions:()=>['Glue it on','New block'],
right:t=>t.x[t.i][0]<=t.out.at(-1)[1]?0:1,
go:t=>{const [a,b]=t.x[t.i++],l=t.out.at(-1);if(a<=l[1]){l[1]=Math.max(l[1],b);return `Overlap: block is now [${l}].`;}t.out.push([a,b]);return 'Gap: new block.';},
done:t=>t.i>=t.x.length?'Merged result: '+JSON.stringify(t.out):''},
walks:[
{title:'Walkthrough: insert interval (medium)',intro:'The list is already sorted and clean. Add one new interval in three phases.',inputs:{intervals:'1-2,3-5,6-7,8-10,12-16',new:'4-8'},check:v=>parseIv(v.intervals)&&parseIv(v.new)?.length===1?'':'Write intervals like 1-2,3-5 (numbers 0 to 99, start not after end).',
code:`def insert(iv, new):
    out, i, n = [], 0, len(iv)
    while i < n and iv[i][1] < new[0]:
        out.append(iv[i]); i += 1          #@before
    while i < n and iv[i][0] <= new[1]:
        new = [min(new[0], iv[i][0]), max(new[1], iv[i][1])]; i += 1   #@merge
    out.append(new)                        #@put
    return out + iv[i:]                    #@end`,
trace(s,v){const x=parseIv(v.intervals).sort((a,b)=>a[0]-b[0]);let [a,b]=parseIv(v.new)[0],i=0;const out=[],max=Math.max(b,...x.map(y=>y[1]));const vw=()=>[I(x,{cur:i,max,label:'existing'}),I([[a,b,'new']],{max}),I(out,{max,label:'result'})];
const ask=k=>['This interval is…',['Entirely before new','Overlapping new','Entirely after new'],k];
while(i<x.length&&x[i][1]<a){out.push(x[i]);s('before',`[${x[i]}] ends before new starts. Copy it.`,vw(),{},ask(0));i++;}
while(i<x.length&&x[i][0]<=b){a=Math.min(a,x[i][0]);b=Math.max(b,x[i][1]);s('merge',`[${x[i]}] overlaps. New grows to [${a},${b}].`,vw(),{},ask(1));i++;}
out.push([a,b]);s('put',`Place the grown interval [${a},${b}].`,vw());out.push(...x.slice(i));i=-1;s('end','Copy whatever is left.',vw());}},
{title:'Walkthrough: employee free time (hard)',intro:'Pool everyone\'s busy times, sort, and the <strong>gaps</strong> are free for all.',inputs:{busy:'1-2,5-6,1-3,4-10'},check:v=>parseIv(v.busy)?'':'Write intervals like 1-2,5-6.',
code:`def free_time(schedule):
    iv = sorted(i for emp in schedule for i in emp)   #@sort
    end, free = iv[0][1], []
    for s, e in iv[1:]:
        if s > end:
            free.append([end, s])          #@gap
        end = max(end, e)                  #@grow
    return free                            #@done`,
trace(s,v){const x=parseIv(v.busy).sort((a,b)=>a[0]-b[0]),free=[],max=Math.max(...x.map(y=>y[1]));let end=x[0][1];const vw=i=>[I(x,{cur:i,max,label:'all busy times'}),I(free,{max,label:'free for everyone',hit:free.map((_,k)=>k)})];
s('sort','All busy intervals in one sorted list.',vw(0),{end});
for(let i=1;i<x.length;i++){const [a,b]=x[i],was=end,gap=a>end;if(gap){free.push([end,a]);s('gap',`Nobody works from ${end} to ${a}.`,vw(i),{end},[`Next starts at ${a}, busy until ${end}. Gap?`,['Yes','No'],0]);}end=Math.max(end,b);s('grow',`Busy until ${end}.`,vw(i),{end},gap?null:[`Next starts at ${a}, busy until ${was}. Gap?`,['Yes','No'],1]);}
s('done',`Free time: ${JSON.stringify(free)}.`,vw(-1));}}]}
//== 05_cyclic_sort
{brute:['Search the array for each number',n=>n*n,'Cyclic sort',n=>2*n],
drive:{intro:'Put each value v at index v−1. You choose each move.',hint:'Look at the value under i. If it is not at home, swap it home. Otherwise step forward.',
init:()=>({a:[3,5,2,1,4],i:0}),view:t=>[A(t.a,{p:{i:t.i},hit:t.a.map((x,k)=>x===k+1?k:-1)})],ask:t=>`i = ${t.i}, value ${t.a[t.i]}.`,actions:()=>['Swap it home','Move i forward'],
right:t=>t.a[t.a[t.i]-1]!==t.a[t.i]?0:1,
go:t=>{const h=t.a[t.i]-1;if(t.a[h]!==t.a[t.i]){[t.a[h],t.a[t.i]]=[t.a[t.i],t.a[h]];return `It now sits at index ${h}.`;}t.i++;return 'Already home.';},
done:t=>t.i>=t.a.length?'Sorted with no extra memory.':''},
first:{title:'Walkthrough: missing numbers',inputs:{nums:[4,3,2,7,8,2,3,1]},check:v=>v.nums.some(x=>x<1||x>v.nums.length)?'Values must be from 1 to the number of values.':'',
trace(s,{nums:a}){let i=0;const home=()=>a.map((x,k)=>x===k+1?k:-1);const v=()=>[A(a,{p:{i},hit:home()})];
while(i<a.length){const x=a[i],h=x-1,sw=x!==a[h];s('look',`Value ${x} belongs at index ${h}.`,v());if(sw){[a[i],a[h]]=[a[h],a[i]];s('swap',`Swap ${x} home.`,v(),{},['What now?',['Swap it home','Move i forward'],0]);}else{i++;s('next','Home already holds it.',v(),{},['What now?',['Swap it home','Move i forward'],1]);}}
const miss=a.map((x,k)=>x!==k+1?k+1:0).filter(Boolean);s('end',`Missing numbers: [${miss}].`,[A(a,{hit:home()})]);}},
walks:[
{title:'Walkthrough: find duplicates (medium)',intro:'Values 1..n, some appear twice. Mark "seen v" by making <code>a[v−1]</code> negative.',inputs:{nums:[4,3,2,7,8,2,3,1]},check:v=>v.nums.some(x=>x<1||x>v.nums.length)||v.nums.some(x=>v.nums.filter(y=>y===x).length>2)?'Values from 1 to n, each at most twice.':'',
code:`def find_duplicates(a):
    out = []
    for x in a:
        i = abs(x) - 1                     #@look
        if a[i] < 0:
            out.append(abs(x))             #@dup
        else:
            a[i] = -a[i]                   #@mark
    return out                             #@end`,
trace(s,{nums:a}){const out=[];const v=k=>[A(a,{p:{x:k},hit:a.map((y,i)=>y<0?i:-1)}),S('duplicates',out)];
for(let k=0;k<a.length;k++){const x=Math.abs(a[k]),i=x-1,seen=a[i]<0;s('look',`Value ${x}: check the sign at index ${i}.`,v(k));if(seen){out.push(x);s('dup',`Already negative: ${x} was seen before.`,v(k),{},[`a[${i}] is ${a[i]}. What does that mean?`,['Duplicate','First visit'],0]);}else{a[i]=-a[i];s('mark',`Mark ${x} as seen.`,v(k),{},[`a[${i}] is ${-a[i]}. What does that mean?`,['Duplicate','First visit'],1]);}}
s('end',`Duplicates: [${out}].`,v(-1));}},
{title:'Walkthrough: first missing positive (hard)',intro:'Only values 1..n matter. Ignore the rest, sort the useful ones home, then find the first wrong seat.',inputs:{nums:[3,4,-1,1]},
code:`def first_missing(a):
    n = len(a)
    for i in range(n):
        while 1 <= a[i] <= n and a[a[i]-1] != a[i]:
            j = a[i] - 1
            a[i], a[j] = a[j], a[i]        #@swap
        pass                               #@skip
    for i, x in enumerate(a):
        if x != i + 1: return i + 1        #@scan
    return n + 1                           #@all`,
trace(s,{nums:a}){const n=a.length;const v=i=>[A(a,{p:{i},hit:a.map((x,k)=>x===k+1?k:-1)})];
for(let i=0;i<n;i++){const can=()=>a[i]>=1&&a[i]<=n&&a[a[i]-1]!==a[i];while(can()){const x=a[i],j=x-1,q=[`Value ${x} at index ${i}. Swap it?`,['Swap','Leave it'],0];[a[i],a[j]]=[a[j],a[i]];s('swap',`${x} goes to index ${j}.`,v(i),{},q);}s('skip',`${a[i]} at index ${i} stays.`,v(i),{},[`Value ${a[i]} at index ${i}. Swap it?`,['Swap','Leave it'],1]);}
for(let i=0;i<n;i++)if(a[i]!==i+1){s('scan',`Index ${i} should hold ${i+1}. Answer: ${i+1}.`,v(i));return;}s('all',`All seats are correct. Answer: ${n+1}.`,v(-1));}}]}

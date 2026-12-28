//== 37_greedy_heap
{brute:['Check every room for every meeting',n=>n*n/2,'Heap of end times',n=>n*Math.log2(n)],
drive:{intro:'Run the CPU scheduler: among waiting tasks, always run the most frequent one that is not cooling down.',hint:'Pick the letter with the most copies left that is not the one you just ran.',
init:()=>({c:{A:3,B:2,C:1},last:'',run:[]}),view:t=>[S('remaining',Object.entries(t.c).map(([k,v])=>k+'×'+v)),S('timeline',t.run)],ask:()=>'What runs next (no letter twice in a row)?',actions:()=>['A','B','C','idle'],
right:t=>{const a=['A','B','C'].filter(k=>t.c[k]>0&&k!==t.last).sort((x,y)=>t.c[y]-t.c[x])[0];return a?'ABC'.indexOf(a):3;},
go:t=>{const a=['A','B','C'].filter(k=>t.c[k]>0&&k!==t.last).sort((x,y)=>t.c[y]-t.c[x])[0];if(a)t.c[a]--;t.last=a||'';t.run.push(a||'idle');return 'Scheduled.';},done:t=>Object.values(t.c).some(x=>x)?'':'All done in '+t.run.length+' slots.'},
first:{title:'Walkthrough: meeting rooms',inputs:{meetings:'0-30,5-10,15-20,25-35'},check:v=>parseIv(v.meetings)?'':'Write meetings like 0-30,5-10.',
trace(s,{meetings}){const m=parseIv(meetings).sort((a,b)=>a[0]-b[0]),h=[],max=Math.max(...m.map(x=>x[1]));const v=i=>[I(m,{cur:i,max}),S('room end times',h)];s('sort','Sorted by start.',v());m.forEach(([a,e],i)=>{const free=h.length&&h[0]<=a,q=i?[`Starts at ${a}, earliest room frees at ${h[0]}.`,['Reuse it','Open a new room'],free?0:1]:null;if(free)h.shift();h.push(e);h.sort((x,y)=>x-y);s(free?'reuse':'open',free?'Reuse.':'Open a room.',v(i),{rooms:h.length},q);});s('end',`Rooms: ${h.length}.`,v());}},
walks:[
{title:'Walkthrough: reorganize string',intro:'LeetCode 767. Most frequent letter first, never twice in a row.',inputs:{text:'aaabbc'},check:v=>/^[a-z]{1,10}$/.test(v.text)?'':'1 to 10 lowercase letters.',
code:`def reorganize(s):
    heap = [(-n, c) for c, n in Counter(s).items()]; heapify(heap)   #@start
    out, held = [], None
    while heap:
        n, c = heappop(heap)               #@take
        out.append(c)
        if held: heappush(heap, held)      #@release
        held = (n + 1, c) if n + 1 else None
    return "".join(out) if len(out) == len(s) else ""   #@end`,
trace(s,{text}){const c={};for(const x of text)c[x]=(c[x]||0)+1;let h=Object.entries(c),held=null,out='';const sort=()=>h.sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));sort();const v=()=>[S('heap',h.map(x=>x[0]+'×'+x[1])),S('on hold',held?[held[0]+'×'+held[1]]:[]),S('result',[out])];s('start','Biggest count on top.',v());while(h.length){const o=h[1]?.[0],[ch,n]=h.shift();out+=ch;s('take',`Place "${ch}".`,v(),{},o?['Which letter next?',[ch,o],0]:null);if(held){h.push(held);sort();s('release',`"${held[0]}" is free again.`,v());}held=n>1?[ch,n-1]:null;}s('end',out.length===text.length?`Answer: ${out}.`:'Impossible: "".',v());}},
{title:'Walkthrough: course schedule III (hard)',intro:'LeetCode 630. Take courses by deadline. If you run late, drop the longest one taken.',inputs:{courses:'3-4,2-5,4-6,5-9'},check:v=>parseIv(v.courses)?'':'Write duration-deadline pairs like 3-4,2-5 (duration ≤ deadline).',
code:`def schedule(courses):
    time, taken = 0, []
    for dur, last in sorted(courses, key=lambda c: c[1]):   #@sort
        time += dur; heappush(taken, -dur)     #@take
        if time > last:
            time += heappop(taken)             #@drop
    return len(taken)                          #@end`,
trace(s,{courses}){const C=parseIv(courses).sort((a,b)=>a[1]-b[1]),h=[];let time=0;const v=i=>[S('courses duration/deadline',C.map((c,k)=>(k===i?'▶':'')+c[0]+'/'+c[1])),S('taken durations (longest first)',h)];s('sort','Sorted by deadline.',v(-1),{time});C.forEach(([d,last],i)=>{time+=d;h.push(d);h.sort((a,b)=>b-a);s('take',`Take it: time is now ${time}, deadline ${last}.`,v(i),{time});if(time>last){const x=h.shift();time-=x;s('drop',`Late. Drop the longest (${x}).`,v(i),{time},['Who do we drop?',['The longest course taken','Always the newest'],0]);}});s('end',`Courses finished: ${h.length}.`,v(-1),{time});}}]}
//== 38_graph_coloring
{brute:['Try all 2-colourings (n/100 nodes)',n=>2**(n/100),'BFS colouring',n=>3*n/100],
drive:{intro:'Colour the graph so neighbours differ.',hint:'A node takes the opposite colour of its coloured neighbour.',
init:()=>({order:['B','C','D'],c:{A:0},k:0,e:[['A','B'],['A','C'],['B','D'],['C','D']]}),view:t=>[N({A:[60,90],B:[210,35],C:[210,150],D:[360,90]},t.e,{cur:[t.order[t.k]],done:Object.keys(t.c).filter(k=>t.c[k]===0),hit:Object.keys(t.c).filter(k=>t.c[k]===1)})],
ask:t=>`Colour for ${t.order[t.k]}? (A is blue)`,actions:()=>['Blue','Green'],right:t=>t.order[t.k]==='D'?0:1,go:t=>{t.c[t.order[t.k]]=t.order[t.k]==='D'?0:1;t.k++;return 'No conflict.';},done:t=>t.k>=3?'Two colours are enough: bipartite.':''},
first:{title:'Walkthrough: is it bipartite?',inputs:{edges:'A-B,A-C,B-D,C-D,D-E,B-C'},check:v=>/^[A-E]-[A-E](,[A-E]-[A-E]){0,9}$/.test(v.edges)&&v.edges.split(',').every(e=>e[0]!==e[2])?'':'Edges like A-B,B-C using A to E, no self loops.',
trace(s,{edges:text}){const nodes={A:[60,95],B:[170,30],C:[170,160],D:[290,95],E:[385,95]},edges=text.split(',').map(x=>x.split('-')),col={};const v=(cur,eh=[])=>[N(nodes,edges,{cur:cur?[cur]:[],eh,done:Object.keys(col).filter(k=>col[k]===0),hit:Object.keys(col).filter(k=>col[k]===1)})];for(const st of 'ABCDE'){if(st in col)continue;col[st]=0;const q=[st];s('start',`Paint ${st} blue.`,v(st));while(q.length){const u=q.shift();s('pop',`Neighbours of ${u}.`,v(u));for(const [a,b] of edges){const n=a===u?b:b===u?a:null;if(!n)continue;if(col[n]==null){col[n]=1-col[u];q.push(n);s('paint',`${n} gets the other colour.`,v(u,[a+'-'+b]),{},[`Which colour for ${n}?`,['Blue','Green'],col[n]]);}else if(col[n]===col[u]){s('bad',`${u} and ${n} clash: not bipartite.`,v(u,[a+'-'+b]));return;}}}}s('end','No clashes: bipartite.',v());}},
walks:[
{title:'Walkthrough: flower planting (easy)',intro:'LeetCode 1042. Each garden has at most 3 paths and there are 4 flowers, so a free one always exists.',inputs:{},
code:`def plant(n, paths):
    g, res = build(n, paths), [0]*n        #@start
    for u in range(n):
        used = {res[v] for v in g[u]}      #@look
        res[u] = min({1,2,3,4} - used)     #@pick
    return res                             #@end`,
trace(s){const nodes={1:[60,95],2:[180,30],3:[180,160],4:[320,95]},E=[['1','2'],['2','3'],['3','1'],['3','4']],res={};const v=c=>[N(nodes,E,{cur:c?[c]:[],sub:{...res}})];s('start','Numbers under a garden = its flower.',v());for(const u of '1234'){const used=E.flatMap(([a,b])=>a===u?[res[b]]:b===u?[res[a]]:[]).filter(Boolean);s('look',`Garden ${u}: neighbours use [${used}].`,v(u));let f=1;while(used.includes(f))f++;res[u]=f;s('pick',`Plant flower ${f}.`,v(u),{},['Smallest free flower?',[`${f}`,`${f+1}`],0]);}s('end','All planted with no clash.',v());}},
{title:'Walkthrough: M-coloring with backtracking (hard)',intro:'With 3 or more colours, a greedy choice can fail, so we try and undo.',inputs:{colors:3},check:v=>v.colors<2||v.colors>4?'2 to 4 colours.':'',
code:`def color(u, m):
    if u == n: return True                 #@done
    for c in range(m):
        if any(col[v] == c for v in g[u]): continue   #@skip
        col[u] = c                         #@put
        if color(u + 1, m): return True
        col[u] = None                      #@undo
    return False                           #@fail`,
trace(s,{colors:m}){const nodes={A:[210,30],B:[90,110],C:[330,110],D:[210,180]},E=[['A','B'],['A','C'],['B','C'],['B','D'],['C','D']],K='ABCD',col={},names=['red','blue','green','gold'];const v=c=>[N(nodes,E,{cur:c?[c]:[],sub:Object.fromEntries(Object.entries(col).map(([k,x])=>[k,names[x]]))})];const ok=(function go(i){if(i===4){s('done','Every node coloured.',v());return true;}const u=K[i];for(let c=0;c<m;c++){const bad=E.some(([a,b])=>(a===u&&col[b]===c)||(b===u&&col[a]===c)),q=[`Can ${u} be ${names[c]}?`,['Yes','No'],bad?1:0];if(bad){s('skip',`A neighbour is already ${names[c]}.`,v(u),{},q);continue;}col[u]=c;s('put',`${u} = ${names[c]}.`,v(u),{},q);if(go(i+1))return true;delete col[u];s('undo',`Undo ${u}.`,v(u));}return false;})(0);if(!ok)s('fail',`${m} colours are not enough.`,v());}}]}
//== 39_randomized_algorithms
{brute:['Expand every ticket into a list (weights of n)',n=>n*100,'Prefix sums + binary search per pick',n=>Math.log2(n)],
drive:{intro:'Be the lookup: which index owns the ticket?',hint:'First running total that is at least the ticket number.',
init:()=>({x:[2,9,5,10],k:0,pre:[2,5,9,10]}),view:t=>[A([2,3,4,1]),S('running totals',t.pre)],ask:t=>`Ticket ${t.x[t.k]} belongs to index?`,actions:()=>['0','1','2','3'],right:t=>t.pre.findIndex(p=>p>=t.x[t.k]),go:t=>{t.k++;return 'Correct owner.';},done:t=>t.k>=4?'Bigger weights own more tickets.':''},
first:{title:'Walkthrough: weighted pick',inputs:{weights:[1,3,2]},check:v=>v.weights.some(x=>x<1)||v.weights.reduce((a,b)=>a+b,0)>20?'Positive weights with total at most 20.':'',
trace(s,{weights:w}){const pre=[];w.reduce((a,b)=>(pre.push(a+b),a+b),0);const T=pre.at(-1);const v=(h=[])=>[A(w,{hit:h}),S('running totals',pre)];s('build',`Total tickets: ${T}.`,v());for(const x of [...new Set([1,T,Math.ceil(T/2)+1])].filter(x=>x<=T)){s('dart',`Dart on ticket ${x}.`,v());const i=pre.findIndex(p=>p>=x);s('find',`Index ${i} owns it.`,v([i]),{},w.length>1?['Which index?',[`${i}`,`${(i+1)%w.length}`],0]:null);}}},
walks:[
{title:'Walkthrough: reservoir sampling (easy)',intro:'LeetCode 382. Keep the i-th item with probability 1/i. The dice rolls are fixed here.',inputs:{},
code:`def get_random(head):
    i, pick = 0, None
    for x in stream(head):
        i += 1
        if random.randrange(i) == 0:       #@roll
            pick = x                       #@keep
    return pick                            #@end`,
trace(s){const a=[10,20,30,40],roll=[0,1,0,2];let pick=null;const v=i=>[A(a,{p:{x:i}}),S('kept',[pick??'none'])];a.forEach((x,i)=>{s('roll',`Item ${i+1}: roll 0..${i} gives ${roll[i]}.`,v(i));const k=roll[i]===0;if(k)pick=x;s('keep',k?`Keep ${x}.`:`Keep the old one.`,v(i),{},[`Roll is ${roll[i]}. Replace the kept item?`,['Yes','No'],k?0:1]);});s('end',`Result: ${pick}. Each item had chance 1/4.`,v(-1));}},
{title:'Walkthrough: Fisher-Yates shuffle',intro:'LeetCode 384. Swap each position with a random one from itself to the end.',inputs:{nums:[1,2,3,4]},
code:`def shuffle(a):
    for i in range(len(a)):
        j = random.randrange(i, len(a))    #@roll
        a[i], a[j] = a[j], a[i]            #@swap
    return a                               #@end`,
trace(s,{nums}){const a=[...nums],n=a.length;const v=(i,j)=>[A(a,{p:{i,j},hit:[...Array(i).keys()]})];for(let i=0;i<n;i++){const j=i+((i*7+2)%(n-i));s('roll',`Random j from ${i}..${n-1}: ${j}.`,v(i,j),{},i?[`Which indices can j be?`,[`${i} to ${n-1}`,`0 to ${n-1}`],0]:null);[a[i],a[j]]=[a[j],a[i]];s('swap',`Swap positions ${i} and ${j}. Position ${i} is now final.`,v(i,j));}s('end',`Shuffled: [${a}].`,v(n,-1));}}]}
//== 40_design_simulation
{brute:['Scan the list to find a key each time',n=>n*n,'Hash map + linked list',n=>n],
drive:{intro:'You are the MinStack. Keep a second stack of minimums.',hint:'The new minimum is the smaller of the pushed value and the current minimum.',
init:()=>({in:[5,7,3,8,3],st:[],mn:[]}),view:t=>[S('waiting',t.in),S('stack',t.st),S('min stack',t.mn)],ask:t=>`push(${t.in[0]}): what goes on the min stack?`,actions:t=>[...new Set([t.in[0],t.mn.at(-1)??t.in[0]+1])].sort((a,b)=>a-b).map(String),
right(t){return this.actions(t).indexOf(String(Math.min(t.in[0],t.mn.at(-1)??1e9)));},go:t=>{const x=t.in.shift();t.st.push(x);t.mn.push(Math.min(x,t.mn.at(-1)??1e9));return 'Pushed on both.';},done:t=>t.in.length?'':'getMin is now just the top: '+t.mn.at(-1)},
walks:[
{title:'Walkthrough: min stack (easy)',intro:'Each entry remembers the minimum at the time it was pushed.',inputs:{nums:[5,3,7,2]},
code:`class MinStack:
    def push(self, x):
        m = min(x, self.s[-1][1] if self.s else x)
        self.s.append((x, m))              #@push
    def pop(self):
        self.s.pop()                       #@pop
    def getMin(self):
        return self.s[-1][1]               #@min`,
trace(s,{nums}){const st=[];const v=op=>[S('operation',[op]),S('stack value|min',st.map(x=>x[0]+'|'+x[1]))];for(const x of nums){const m=Math.min(x,st.at(-1)?.[1]??x);st.push([x,m]);s('push',`push(${x}), min ${m}.`,v(`push(${x})`),{},st.length>1&&x!==m?['Which min is stored?',[`${m}`,`${x}`],0]:null);}while(st.length>1){const [x]=st.pop(),m=st.at(-1)[1];s('pop',`pop() removes ${x}.`,v('pop()'));s('min',`getMin() = ${m}.`,v('getMin()'),{},[`Minimum after removing ${x}?`,[`${m}`,`${m+1}`],0]);}}},
{title:'Walkthrough: LFU cache (hard)',intro:'Evict the least <em>frequently</em> used. Ties go to the least recently used.',inputs:{},
code:`def put(self, k, v):
    if k in self.val:
        self.val[k] = v; self.touch(k); return
    if len(self.val) == self.cap:
        old, _ = self.freq[self.minf].popitem(last=False)   #@evict
        del self.val[old]
    self.val[k] = v; self.freq[1][k] = None; self.minf = 1  #@put

def get(self, k):
    if k not in self.val: return -1        #@miss
    self.touch(k)                          #@touch
    return self.val[k]`,
trace(s){let d=[];const v=op=>[S('operation',[op]),S('cache key(uses), oldest first',d.map(x=>x.k+'('+x.f+')'))];const touch=k=>{const i=d.findIndex(x=>x.k===k);if(i<0)return false;const [x]=d.splice(i,1);x.f++;d.push(x);return true;};const put=k=>{if(d.length===2){const m=Math.min(...d.map(x=>x.f)),i=d.findIndex(x=>x.f===m),o=d[i],other=d[1-i];d.splice(i,1);s('evict',`Full. Evict key ${o.k}.`,v(`put(${k})`),{},['Which key is evicted?',[`${o.k}`,`${other.k}`],0]);}d.push({k,f:1});s('put',`put(${k}).`,v(`put(${k})`));};const get=k=>{const ok=touch(k);s(ok?'touch':'miss',ok?`get(${k}) hits; its use count rises.`:`get(${k}) returns -1.`,v(`get(${k})`),{},[`Is key ${k} in the cache?`,['Yes','No'],ok?0:1]);};put(1);put(2);get(1);put(3);get(2);get(3);put(4);get(1);get(3);get(4);}}]}
//== 41_math_number_theory
{brute:['Trial divide every number',n=>n*Math.sqrt(n),'Sieve',n=>n*Math.log2(Math.log2(n))],
drive:{intro:'Compute gcd(48, 18) by Euclid.',hint:'(a, b) becomes (b, a mod b).',
init:()=>({a:48,b:18}),view:t=>[S('a, b',[t.a,t.b])],ask:t=>`Next pair after (${t.a}, ${t.b})?`,actions:t=>{const r=t.a%t.b;return [`(${t.b}, ${r})`,`(${t.a-t.b}, ${r+1})`,`(${r}, ${t.a})`];},right:()=>0,go:t=>{[t.a,t.b]=[t.b,t.a%t.b];return 'Right.';},done:t=>t.b===0?'gcd = '+t.a:''},
first:{title:'Walkthrough: sieve of primes',inputs:{n:30},check:v=>v.n<3||v.n>60?'n from 3 to 60.':'',
trace(s,{n}){const P=Array(n).fill(true);P[0]=P[1]=false;const rows=Math.ceil(n/10);const v=c=>[G(Array.from({length:rows},(_,r)=>Array.from({length:10},(_,k)=>r*10+k<n?r*10+k:'')),{cur:c?[c/10|0,c%10]:null,dim:[...Array(n).keys()].filter(i=>!P[i]).map(i=>[i/10|0,i%10])})];s('start','0 and 1 are not prime.',v());for(let p=2;p*p<n;p++){s('prime',P[p]?`${p} is prime.`:`${p} is crossed out.`,v(p),{},[`Is ${p} prime?`,['Yes','No'],P[p]?0:1]);if(P[p]){for(let m=p*p;m<n;m+=p)P[m]=false;s('cross',`Cross multiples of ${p}.`,v(p));}}s('end',`Primes below ${n}: ${P.filter(Boolean).length}.`,v());}},
walks:[
{title:'Walkthrough: fast power (medium)',intro:'Square the base and halve the exponent. Multiply in when the exponent is odd.',inputs:{x:3,n:13},check:v=>v.n<0||v.n>30||Math.abs(v.x)>9?'x from -9 to 9, n from 0 to 30.':'',
code:`def power(x, n):
    res = 1                                #@start
    while n:
        if n & 1: res *= x                 #@odd
        x *= x                             #@square
        n >>= 1
    return res                             #@end`,
trace(s,{x,n}){let res=1;const v=()=>[S('exponent bits left',[n.toString(2)])];s('start','res = 1.',v(),{x,n,res});while(n){const odd=n&1;if(odd)res*=x;s('odd',odd?'Exponent is odd: multiply res by x.':'Even: res unchanged.',v(),{x,n,res},[`n = ${n}. Multiply into res?`,['Yes','No'],odd?0:1]);x*=x;n>>=1;s('square','Square x, halve n.',v(),{x,n,res});}s('end',`Answer: ${res}.`,v(),{res});}},
{title:'Walkthrough: count digit one (hard)',intro:'Count the 1s at each place separately using the digits above, at and below it.',inputs:{n:213},check:v=>v.n<0?'n cannot be negative.':'',
code:`def count_ones(n):
    res, p = 0, 1
    while p <= n:
        high, cur, low = n//(p*10), n//p % 10, n % p   #@split
        res += high * p                    #@full
        if cur == 1: res += low + 1        #@one
        elif cur > 1: res += p             #@more
        p *= 10
    return res                             #@end`,
trace(s,{n}){let res=0;for(let p=1;p<=n;p*=10){const high=Math.floor(n/(p*10)),cur=Math.floor(n/p)%10,low=n%p,v=[S('place',[p]),S('high | current | low',[`${high} | ${cur} | ${low}`])];s('split',`Look at the ${p}s place.`,v,{res});res+=high*p;s('full',`Full cycles give ${high} × ${p}.`,v,{res});const q=[`Current digit is ${cur}. Extra ones?`,['None','low + 1','a full block'],cur===0?0:cur===1?1:2];if(cur===1){res+=low+1;s('one',`Digit is 1: add ${low}+1.`,v,{res},q);}else{if(cur>1)res+=p;s('more',cur>1?`Digit above 1: add ${p}.`:'Digit is 0: nothing extra.',v,{res},q);}}s('end',`Ones from 1 to ${n}: ${res}.`,[],{res});}}]}
//== 42_hashmap_hashset
{brute:['Compare every pair',n=>n*n/2,'One pass with a map',n=>n],
drive:{intro:'Count letters with a map.',hint:'If the letter is already a key, add one; otherwise create it.',
init:()=>({w:[...'banana'],i:0,m:{}}),view:t=>[A(t.w,{p:{i:t.i}}),S('map',Object.entries(t.m).map(([k,v])=>k+':'+v))],ask:t=>`Letter "${t.w[t.i]}".`,actions:()=>['Create a new key','Increase a count'],
right:t=>t.w[t.i] in t.m?1:0,go:t=>{const c=t.w[t.i++];t.m[c]=(t.m[c]||0)+1;return 'Updated.';},done:t=>t.i>=t.w.length?'Every letter counted in one pass.':''},
first:{title:'Walkthrough: two sum',inputs:{nums:[3,5,11,2,7],target:9},
trace(s,{nums:a,target:t}){const seen=new Map();const v=i=>[A(a,{p:{i}}),S('seen value→index',[...seen].map(([k,x])=>k+'→'+x))];s('start','Empty map.',v(-1));for(let i=0;i<a.length;i++){const x=a[i],need=t-x,h=seen.has(need);s('ask',`${x} needs ${need}.`,v(i),{need},['Is it in the map?',['Yes','No'],h?0:1]);if(h){s('found',`Answer [${seen.get(need)}, ${i}].`,[A(a,{hit:[seen.get(need),i]})]);return;}seen.set(x,i);s('store',`Store ${x}.`,v(i));}s('store','No pair exists.',v(-1));}},
walks:[
{title:'Walkthrough: subarray sum equals k (medium)',intro:'Map each running total to how often it happened.',inputs:{nums:[1,1,1],k:2},
code:`def subarray_sum(a, k):
    seen = {0: 1}; p = res = 0             #@start
    for x in a:
        p += x                             #@add
        res += seen.get(p - k, 0)          #@look
        seen[p] = seen.get(p, 0) + 1       #@store
    return res                             #@end`,
trace(s,{nums:a,k}){const seen={0:1};let p=0,res=0;const v=i=>[A(a,{p:{x:i}}),S('total × times',Object.entries(seen).map(([x,n])=>x+'×'+n))];s('start','Total 0 seen once.',v(-1),{res});a.forEach((x,i)=>{p+=x;s('add',`Total ${p}.`,v(i),{p,res});const f=seen[p-k]||0;res+=f;s('look',`Look for ${p-k}.`,v(i),{p,res},[`How many times was ${p-k} seen?`,[`${f}`,`${f+1}`],0]);seen[p]=(seen[p]||0)+1;s('store',`Store ${p}.`,v(i),{p,res});});s('end',`Answer: ${res}.`,v(-1),{res});}},
{title:'Walkthrough: longest consecutive sequence',intro:'Put all numbers in a set. Count only from a number that <strong>starts</strong> a run.',inputs:{nums:[100,4,200,1,3,2]},
code:`def longest(nums):
    s, best = set(nums), 0                 #@start
    for x in s:
        if x - 1 in s: continue            #@skip
        y = x
        while y + 1 in s: y += 1           #@walk
        best = max(best, y - x + 1)        #@best
    return best                            #@end`,
trace(s,{nums}){const set=[...new Set(nums)];let best=0;const v=(h=[])=>[A(set,{hit:h.map(x=>set.indexOf(x))})];s('start','Everything is in the set.',v(),{best});for(const x of set){const mid=set.includes(x-1),q=[`Does ${x} start a run?`,['Yes','No'],mid?1:0];if(mid){s('skip',`${x-1} exists, so ${x} is not a start.`,v([x]),{best},q);continue;}const run=[x];s('walk',`${x} starts a run.`,v(run),{best},q);while(set.includes(run.at(-1)+1)){run.push(run.at(-1)+1);s('walk',`Extend to ${run.at(-1)}.`,v(run),{best});}best=Math.max(best,run.length);s('best',`Run length ${run.length}. Best ${best}.`,v(run),{best});}s('end',`Answer: ${best}.`,v(),{best});}}]}
//== 43_multi_source_bfs
{brute:['One BFS from every cell (n cells)',n=>n*n,'One BFS from all sources',n=>n],
drive:{intro:'Fill distances to the nearest 0.',hint:'Distance = 1 + the smallest neighbour already filled.',
init:()=>({g:[[0,'?','?'],['?','?','?'],['?','?',0]],order:[[0,1],[1,0],[1,2],[2,1],[0,2],[1,1],[2,0]],k:0}),view:t=>[G(t.g,{cur:t.order[t.k]})],ask:()=>'Distance of the orange cell to the nearest 0?',actions:()=>['1','2','3'],
right:t=>{const [r,c]=t.order[t.k];return Math.min(r+c,4-r-c)-1;},go:t=>{const [r,c]=t.order[t.k++];t.g[r][c]=Math.min(r+c,4-r-c);return 'Nearest source wins.';},done:t=>t.k>=7?'Filled ring by ring from both zeros.':''},
first:{title:'Walkthrough: rotting oranges',inputs:{rows:'2110,1111,0111,1112'},check:v=>/^[012]{1,5}(,[012]{1,5}){0,4}$/.test(v.rows)&&new Set(v.rows.split(',').map(x=>x.length)).size===1?'':'Rows of 0, 1, 2 with equal length, up to 5×5.',
trace(s,{rows}){const g=rows.split(',').map(r=>[...r].map(Number));let q=g.flatMap((r,i)=>r.map((x,j)=>x===2?[i,j]:null)).filter(Boolean),mins=0;const fresh=()=>g.flat().filter(x=>x===1).length,v=()=>[G(g,{hit:g.flatMap((r,i)=>r.map((x,j)=>x===2?[i,j]:null)).filter(Boolean)})];s('start','All rotten oranges start in the queue.',v(),{mins,fresh:fresh()});while(q.length&&fresh()){const nx=[];for(const [r,c] of q)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(g[r+a]?.[c+b]===1){g[r+a][c+b]=2;nx.push([r+a,c+b]);}q=nx;mins++;s('minute',`Minute ${mins}: ${nx.length} turned.`,v(),{mins,fresh:fresh()},['How many rot this minute?',[`${nx.length}`,`${nx.length+1}`],0]);}s('end',fresh()?`${fresh()} never rot: -1.`:`Done after ${mins} minute(s).`,v(),{mins});}},
walks:[
{title:'Walkthrough: 01 matrix (easy)',intro:'Every 0 enters the queue at distance 0.',inputs:{},
code:`def update_matrix(m):
    q = deque(all_zeros)                   #@start
    while q:
        r, c = q.popleft()                 #@pop
        for nr, nc in neighbours(r, c):
            if d[nr][nc] is None:
                d[nr][nc] = d[r][c] + 1    #@set
                q.append((nr, nc))
    return d                               #@end`,
trace(s){const d=[[0,'','',''],['','','',''],['','','',0]],q=[[0,0],[2,3]];const v=c=>[G(d,{cur:c})];s('start','Two zeros start together.',v());while(q.length){const [r,c]=q.shift();s('pop',`Expand (${r},${c}) at distance ${d[r][c]}.`,v([r,c]));for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(d[r+a]?.[c+b]===''){d[r+a][c+b]=d[r][c]+1;q.push([r+a,c+b]);s('set',`(${r+a},${c+b}) = ${d[r][c]+1}.`,v([r+a,c+b]),{},['Distance of this new cell?',[`${d[r][c]+1}`,`${d[r][c]+2}`],0]);}}s('end','All distances found.',v());}},
{title:'Walkthrough: shortest distance from all buildings (hard)',intro:'Here sources must stay separate: one BFS per building, adding distances. Pick the empty cell reached by all with the smallest total.',inputs:{},
code:`def shortest_distance(g):
    total = zeros; reach = zeros
    for b in buildings:
        for cell, d in bfs(g, b):          #@bfs
            total[cell] += d; reach[cell] += 1     #@add
    return min((total[c] for c in empty if reach[c] == len(buildings)), default=-1)   #@end`,
trace(s){const B=[[0,0],[0,4],[2,2]],total=Array.from({length:3},()=>Array(5).fill(0));const v=(hit=[])=>[G(total.map((r,i)=>r.map((x,j)=>B.some(b=>b[0]===i&&b[1]===j)?'B':x)),{hit})];s('bfs','No walls here, so distance is Manhattan.',v());B.forEach(([a,b],k)=>{s('bfs',`BFS from building ${k+1} at (${a},${b}).`,v([[a,b]]));total.forEach((r,i)=>r.forEach((_,j)=>r[j]+=Math.abs(i-a)+Math.abs(j-b)));s('add','Add its distances to the totals.',v(),{},k?['Do we reset the totals for each building?',['No, keep adding','Yes'],0]:null);});let best=1e9,at;total.forEach((r,i)=>r.forEach((x,j)=>{if(!B.some(y=>y[0]===i&&y[1]===j)&&x<best){best=x;at=[i,j];}}));s('end',`Best empty cell (${at}) with total ${best}.`,v([at]));}}]}
//== 44_heuristic_search
{brute:['BFS explores the whole area (n×n)',n=>n*n,'A* along a clear path (about 2n)',n=>2*n],
drive:{intro:'Which open cell would A* expand next?',hint:'Smallest f = g + h.',
init:()=>({sets:[[['P',2,5],['Q',3,2],['R',1,8]],[['S',4,4],['T',2,3],['U',6,0]],[['V',5,1],['W',1,7],['X',3,6]]],k:0}),view:t=>[S('open cells name: g + h',(t.sets[t.k]||[]).map(c=>c[0]+': '+c[1]+' + '+c[2]))],ask:()=>'Expand which one?',actions:t=>t.sets[t.k].map(c=>c[0]),
right:t=>{const f=t.sets[t.k].map(c=>c[1]+c[2]);return f.indexOf(Math.min(...f));},go:t=>{t.k++;return 'Lowest total wins.';},done:t=>t.k>=3?'g alone or h alone would have chosen differently.':''},
first:{title:'Walkthrough: A* on a grid',inputs:{rows:'....,.##.,....,.#..'},check:v=>/^[.#]{2,5}(,[.#]{2,5}){1,4}$/.test(v.rows)&&new Set(v.rows.split(',').map(x=>x.length)).size===1&&v.rows[0]==='.'&&v.rows.at(-1)==='.'?'':'Rows of . and # with equal length (2 to 5); first and last cell open.',
trace(s,{rows}){const W=rows.split(','),R=W.length,C=W[0].length,g=W.map(r=>[...r].map(x=>x==='#'?'#':'')),best={'0,0':0},h=(r,c)=>R-1-r+C-1-c,heap=[[h(0,0),0,0,0]],seen=[],done=new Set();const v=cur=>[G(g,{cur,hit:seen}),S('heap f(cell)',heap.map(x=>`${x[0]}(${x[2]},${x[3]})`))];s('start','Each visited cell shows g + h.',v([0,0]));while(heap.length){heap.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);const [f,d,r,c]=heap.shift();if(done.has(r+','+c))continue;done.add(r+','+c);g[r][c]=d+'+'+h(r,c);seen.push([r,c]);s('pop',`Expand (${r},${c}), f = ${f}.`,v([r,c]),{g:d,h:h(r,c)},d?[`Cell is ${d} steps from start. Its f?`,[`${f}`,`${f+2}`],0]:null);if(r===R-1&&c===C-1){s('goal',`Goal in ${d} steps.`,v([r,c]));return;}for(const [a,b] of [[1,0],[0,1],[-1,0],[0,-1]]){const x=r+a,y=c+b;if(W[x]?.[y]==='.'&&d+1<(best[x+','+y]??1e9)){best[x+','+y]=d+1;heap.push([d+1+h(x,y),d+1,x,y]);}}s('push','Push better neighbours.',v([r,c]));}s('push','Heap empty: no path (-1).',v());}},
walks:[
{title:'Walkthrough: minimum knight moves (medium)',intro:'LeetCode 1197. Heuristic: a knight covers at most 2 in one axis and 3 squares in total per move.',inputs:{x:2,y:1},check:v=>v.x<0||v.y<0||v.x>4||v.y>4?'x and y from 0 to 4.':'',
code:`def knight(x, y):
    h = lambda a, b: max(ceil(abs(x-a)/2), ceil(abs(y-b)/2), ceil((abs(x-a)+abs(y-b))/3))
    heap = [(h(0,0), 0, 0, 0)]             #@start
    while heap:
        f, g, a, b = heappop(heap)         #@pop
        if (a, b) == (x, y): return g      #@goal
        push_new_knight_moves(a, b, g + 1) #@push`,
trace(s,{x,y}){const h=(a,b)=>Math.max(Math.ceil(Math.abs(x-a)/2),Math.ceil(Math.abs(y-b)/2),Math.ceil((Math.abs(x-a)+Math.abs(y-b))/3)),g=Array.from({length:5},()=>Array(5).fill('')),heap=[[h(0,0),0,0,0]],best={'0,0':0},seen=[];const v=cur=>[G(g,{cur,hit:seen}),S('goal',[`(${x},${y})`])];s('start',`Estimate from start: ${h(0,0)}.`,v([0,0]));while(heap.length){heap.sort((p,q)=>p[0]-q[0]||q[1]-p[1]);const [f,d,a,b]=heap.shift();g[a][b]=d;seen.push([a,b]);s('pop',`Expand (${a},${b}): ${d} move(s) so far.`,v([a,b]),{f},d?[`g = ${d}, estimate left = ${f-d}. f?`,[`${f}`,`${f+1}`],0]:null);if(a===x&&b===y){s('goal',`Reached in ${d} move(s).`,v([a,b]));return;}for(const [i,j] of [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]){const p=a+i,q=b+j;if(p>=0&&q>=0&&p<5&&q<5&&d+1<(best[p+','+q]??1e9)){best[p+','+q]=d+1;heap.push([d+1+h(p,q),d+1,p,q]);}}s('push','Push the new knight moves.',v([a,b]));}}},
{title:'Walkthrough: sliding puzzle (hard)',intro:'LeetCode 773. States are boards. Heuristic: total Manhattan distance of the tiles.',inputs:{board:'123405'},check:v=>v.board.split('').sort().join('')!=='012345'?'Use each of 0 to 5 once, row by row.':'',
code:`def sliding(start):
    heap = [(h(start), 0, start)]          #@start
    while heap:
        f, g, b = heappop(heap)            #@pop
        if b == "123450": return g         #@goal
        for nxt in swaps_with_zero(b):
            push_if_better(nxt, g + 1)     #@push
    return -1                              #@none`,
trace(s,{board}){const goal='123450',h=b=>[...b].reduce((t,c,i)=>c==='0'?t:t+Math.abs((i/3|0)-((c-1)/3|0))+Math.abs(i%3-(c-1)%3),0),adj=[[1,3],[0,2,4],[1,5],[0,4],[1,3,5],[2,4]],v=b=>[G([[...b].slice(0,3),[...b].slice(3)])];
let inv=0;const t=[...board].filter(c=>c!=='0');t.forEach((x,i)=>t.slice(i+1).forEach(y=>{if(y<x)inv++;}));if(inv%2){s('start','This board has odd inversions.',v(board));s('none','It can never be solved: -1.',v(board));return;}
const heap=[[h(board),0,board]],best={[board]:0};s('start',`Estimate: ${h(board)}.`,v(board));let shown=0;while(heap.length){heap.sort((p,q)=>p[0]-q[0]||q[1]-p[1]);const [f,g,b]=heap.shift();if(shown<25){s('pop',`Expand: g = ${g}, h = ${f-g}.`,v(b),{f},g?[`g = ${g}, h = ${f-g}. f?`,[`${f}`,`${f+1}`],0]:null);shown++;}if(b===goal){s('goal',`Solved in ${g} move(s).`,v(b));return;}const z=b.indexOf('0');for(const j of adj[z]){const a=[...b];[a[z],a[j]]=[a[j],a[z]];const n=a.join('');if(g+1<(best[n]??1e9)){best[n]=g+1;heap.push([g+1+h(n),g+1,n]);}}if(shown<25)s('push','Push the boards one slide away.',v(b));}}}]}

//== 13_top_k_elements
{brute:['Sort everything',n=>n*Math.log2(n),'Heap of size 10',n=>n*Math.log2(10)],
drive:{intro:'Keep the <strong>3 largest</strong>. You are the heap.',hint:'Only beat the smallest one on the podium.',
init:()=>({in:[7,2,9,4,8,1],top:[]}),view:t=>[S('waiting',t.in),S('podium (smallest first)',t.top)],
ask:t=>`${t.in[0]} arrives.`,actions:()=>['Add it','Replace the smallest','Ignore it'],right:t=>t.top.length<3?0:t.in[0]>t.top[0]?1:2,
go:t=>{const x=t.in.shift();if(t.top.length<3)t.top.push(x);else if(x>t.top[0])t.top[0]=x;t.top.sort((a,b)=>a-b);return 'Podium updated.';},done:t=>t.in.length?'':'Top 3: '+t.top+'. The 3rd largest is '+t.top[0]+'.'},
first:{title:'Walkthrough: kth largest',inputs:{nums:[3,2,1,5,6,4],k:3},check:v=>v.k<1||v.k>v.nums.length?'k must be between 1 and the length.':'',
trace(s,{nums:a,k}){const h=[];const v=i=>[A(a,{p:{x:i}}),S('min-heap',h)];s('start','Empty heap.',v(-1));a.forEach((x,i)=>{h.push(x);h.sort((p,q)=>p-q);s('push',`Add ${x}.`,v(i));if(h.length>k){const m=h[0],big=h.at(-1);h.shift();s('pop',`Remove the smallest, ${m}.`,v(i),{},m!==big?['Who leaves?',[`${m}`,`${big}`],0]:null);}});s('end',`Answer: ${h[0]}.`,v(-1));}},
walks:[
{title:'Walkthrough: top k frequent (medium)',intro:'Count first, then keep the k most frequent in a heap.',inputs:{nums:[1,1,1,2,2,3],k:2},check:v=>v.k<1||v.k>new Set(v.nums).size?'k must be between 1 and the number of distinct values.':'',
code:`def top_k(nums, k):
    count = Counter(nums)                  #@count
    heap = []
    for val, c in count.items():
        heappush(heap, (c, val))           #@push
        if len(heap) > k: heappop(heap)    #@pop
    return [v for c, v in heap]            #@end`,
trace(s,{nums:a,k}){const c=new Map();a.forEach(x=>c.set(x,(c.get(x)||0)+1));const h=[];const v=()=>[A(a),S('counts value×times',[...c].map(([x,n])=>x+'×'+n)),S('heap (rarest first)',h.map(x=>x[1]+'×'+x[0]))];
s('count','Count every value.',v());for(const [x,n] of c){h.push([n,x]);h.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);s('push',`Push ${x} with count ${n}.`,v());if(h.length>k){const [m,out]=h[0],keep=h.at(-1)[1];h.shift();s('pop',`Drop ${out}, the rarest (${m}).`,v(),{},['Who is dropped?',[`${out}`,`${keep}`],0]);}}s('end',`Top ${k}: ${h.map(x=>x[1]).reverse()}.`,v());}},
{title:'Walkthrough: reorganize string (hard)',intro:'Always place the most frequent letter that differs from the last one.',inputs:{text:'aaabbc'},check:v=>v.text.length>12?'At most 12 characters.':'',
code:`def reorganize(s):
    heap = [(-n, c) for c, n in Counter(s).items()]; heapify(heap)   #@start
    out, held = [], None
    while heap:
        n, c = heappop(heap)               #@take
        out.append(c)
        if held: heappush(heap, held)      #@release
        held = (n + 1, c) if n + 1 else None
    return "".join(out) if len(out) == len(s) else ""   #@end`,
trace(s,{text}){const c={};for(const x of text)c[x]=(c[x]||0)+1;let h=Object.entries(c),held=null,out='';const sort=()=>h.sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));sort();const v=()=>[S('heap',h.map(x=>x[0]+'×'+x[1])),S('on hold',held?[held[0]+'×'+held[1]]:[]),S('result',[out])];
s('start','Most frequent letter on top.',v());while(h.length){const other=h[1]?.[0],[ch,n]=h.shift();out+=ch;s('take',`Place "${ch}".`,v(),{},other?['Which letter goes next?',[ch,other],0]:null);if(held){h.push(held);sort();s('release',`"${held[0]}" may be used again.`,v());}held=n>1?[ch,n-1]:null;}
s('end',out.length===text.length?`Answer: ${out}.`:'One letter is left over: impossible, return "".',v());}}]}
//== 14_k_way_merge
{brute:['Put all in one list and sort (100 lists)',n=>n*Math.log2(n),'Heap of 100 fronts',n=>n*Math.log2(100)],
drive:{intro:'Merge three sorted lists. Pick the list that supplies the next value.',hint:'Compare only the front values.',
init:()=>({l:[[2,6,9],[1,7],[3,4,8]],out:[]}),view:t=>[...t.l.map((x,i)=>S('list '+i,x)),S('out',t.out)],ask:()=>'Which list gives the next value?',actions:()=>['list 0','list 1','list 2'],
right:t=>{const f=t.l.map(x=>x.length?x[0]:1e9);return f.indexOf(Math.min(...f));},go:t=>{const f=t.l.map(x=>x.length?x[0]:1e9),i=f.indexOf(Math.min(...f));t.out.push(t.l[i].shift());return 'Taken.';},done:t=>t.l.some(x=>x.length)?'':'Merged: '+t.out.join(', ')},
walks:[
{title:'Walkthrough: kth smallest in a sorted matrix (medium)',intro:'Each row is a sorted list. Pop k times.',inputs:{k:5},check:v=>v.k<1||v.k>9?'k from 1 to 9.':'',
code:`def kth(m, k):
    heap = [(row[0], r, 0) for r, row in enumerate(m)]   #@start
    heapify(heap)
    for _ in range(k - 1):
        val, r, c = heappop(heap)          #@pop
        if c + 1 < len(m[r]):
            heappush(heap, (m[r][c+1], r, c+1))   #@push
    return heap[0][0]                      #@end`,
trace(s,{k}){const m=[[1,5,9],[10,11,13],[12,13,15]],h=m.map((r,i)=>[r[0],i,0]),used=[];const v=()=>[G(m,{dim:used,hit:h.map(x=>[x[1],x[2]])})];s('start','The heap holds the front of each row (green).',v());
for(let n=1;n<k;n++){h.sort((a,b)=>a[0]-b[0]);const [x,r,c]=h.shift();used.push([r,c]);s('pop',`Pop ${x} (number ${n} in order).`,v(),{},h.length&&h[0][0]!==x?['Which value pops next?',[`${x}`,`${h[0][0]}`],0]:null);if(c+1<3){h.push([m[r][c+1],r,c+1]);s('push',`Push ${m[r][c+1]} from the same row.`,v());}}h.sort((a,b)=>a[0]-b[0]);s('end',`The ${k}th smallest is ${h[0][0]}.`,v());}},
{title:'Walkthrough: smallest range covering all lists (hard)',intro:'LeetCode 632. Keep one item per list; the range is from the heap minimum to the current maximum.',inputs:{},
code:`def smallest_range(lists):
    heap = [(l[0], i, 0) for i, l in enumerate(lists)]; heapify(heap)
    hi = max(l[0] for l in lists); best = (-inf, inf)   #@start
    while True:
        lo, i, j = heappop(heap)           #@pop
        if hi - lo < best[1] - best[0]: best = (lo, hi)  #@best
        if j + 1 == len(lists[i]): return best           #@end
        heappush(heap, (lists[i][j+1], i, j+1))
        hi = max(hi, lists[i][j+1])        #@push`,
trace(s){const L=[[4,10,15,24,26],[0,9,12,20],[5,18,22,30]],h=L.map((l,i)=>[l[0],i,0]);let hi=5,best=[-1e9,1e9];const v=()=>[...L.map((l,i)=>A(l,{hit:h.filter(x=>x[1]===i).map(x=>x[2])})),S('best range',[best[1]===1e9?'none':'['+best+']'])];
s('start','One item from each list (green).',v(),{max:hi});while(true){h.sort((a,b)=>a[0]-b[0]);const [lo,i,j]=h.shift(),better=hi-lo<best[1]-best[0];s('pop',`Smallest is ${lo}, largest is ${hi}.`,v(),{width:hi-lo});if(better)best=[lo,hi];s('best',better?`New best [${best}].`:'Not narrower.',v(),{},[`Range [${lo},${hi}]. Is it a new best?`,['Yes','No'],better?0:1]);if(j+1===L[i].length){s('end',`List ${i} is used up. Answer [${best}].`,v());return;}h.push([L[i][j+1],i,j+1]);hi=Math.max(hi,L[i][j+1]);s('push',`Advance list ${i} to ${L[i][j+1]}.`,v(),{max:hi});}}}]}
//== 15_greedy
{brute:['Try every combination of choices (n/100 items)',n=>2**(n/100),'One greedy pass',n=>n/100],
drive:{intro:'Attend as many meetings as possible. They are sorted by <strong>end time</strong>.',hint:'Take it only if it starts after your last one ended.',
init:()=>({x:[[1,3],[2,4],[3,5],[0,6],[5,7],[6,9]],i:0,took:[]}),view:t=>[I(t.x,{cur:t.i,hit:t.took,max:9})],ask:t=>`Meeting [${t.x[t.i]}]. You are busy until ${t.took.length?t.x[t.took.at(-1)][1]:0}.`,actions:()=>['Take it','Skip it'],
right:t=>t.x[t.i][0]>=(t.took.length?t.x[t.took.at(-1)][1]:0)?0:1,go:t=>{const ok=t.x[t.i][0]>=(t.took.length?t.x[t.took.at(-1)][1]:0);if(ok)t.took.push(t.i);t.i++;return ok?'Booked.':'Skipped.';},done:t=>t.i>=t.x.length?'Meetings attended: '+t.took.length:''},
first:{title:'Walkthrough: jump game',inputs:{nums:[2,3,1,1,4]},check:v=>v.nums.some(x=>x<0)?'Jumps cannot be negative.':'',
trace(s,{nums:a}){let reach=0;const v=i=>[A(a,{p:{i},hit:a.map((_,k)=>k).filter(k=>k<=reach)})];s('start','Index 0 is reachable.',v(-1),{reach});for(let i=0;i<a.length;i++){if(i>reach){s('stuck',`Index ${i} is beyond reach: False.`,v(i),{reach});return;}const n=Math.max(reach,i+a[i]),g=n>reach;reach=n;s('grow',`Farthest reach: ${reach}.`,v(i),{reach},['Does the reach grow here?',['Yes','No'],g?0:1]);}s('end','True.',v(-1),{reach});}},
walks:[
{title:'Walkthrough: gas station (medium)',intro:'If the tank goes negative, no station in that stretch can be the start.',inputs:{gas:[1,2,3,4,5],cost:[3,4,5,1,2]},check:v=>v.gas.length!==v.cost.length?'gas and cost need the same length.':'',
code:`def start_station(gas, cost):
    if sum(gas) < sum(cost): return -1     #@total
    tank = start = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]           #@drive
        if tank < 0:
            start, tank = i + 1, 0         #@reset
    return start                           #@end`,
trace(s,{gas,cost}){const n=gas.length,d=gas.map((g,i)=>g-cost[i]);let tank=0,start=0;const v=i=>[A(gas,{p:{i}}),A(cost),A(d,{p:{start:start<n?start:-1}})];const tot=d.reduce((a,b)=>a+b,0);
s('total',`Total gas − cost = ${tot}.`,v(-1));if(tot<0){s('total','Not enough gas overall: -1.',v(-1));return;}for(let i=0;i<n;i++){tank+=d[i];s('drive',`Net at station ${i}: ${d[i]}. Tank ${tank}.`,v(i),{tank});if(tank<0){start=i+1;tank=0;s('reset',`Stranded. Try starting at ${start}.`,v(i),{tank},['Tank went negative. New start?',['The next station','One station after the old start'],0]);}}s('end',`Start at station ${start}.`,v(-1));}},
{title:'Walkthrough: candy (hard)',intro:'Two passes: satisfy the left neighbour, then the right neighbour.',inputs:{ratings:[1,3,4,5,2,1]},
code:`def candy(r):
    c = [1] * len(r)                       #@start
    for i in range(1, len(r)):
        if r[i] > r[i-1]: c[i] = c[i-1] + 1          #@lr
    for i in range(len(r)-2, -1, -1):
        if r[i] > r[i+1]: c[i] = max(c[i], c[i+1]+1) #@rl
    return sum(c)                          #@end`,
trace(s,{ratings:r}){const c=r.map(()=>1);const v=i=>[A(r,{p:{i}}),A(c,{p:{i}})];s('start','Everyone gets 1 candy.',v(-1));for(let i=1;i<r.length;i++){const up=r[i]>r[i-1];if(up)c[i]=c[i-1]+1;s('lr',up?`Higher than the left: ${c[i]}.`:'Not higher than the left.',v(i),{},[`Rating ${r[i]} after ${r[i-1]}. More candy than the left?`,['Yes','No'],up?0:1]);}
for(let i=r.length-2;i>=0;i--)if(r[i]>r[i+1]){const was=c[i],n=Math.max(was,c[i+1]+1);c[i]=n;s('rl',`Higher than the right: ${n}.`,v(i),{},[`Has ${was}, right neighbour has ${c[i+1]}. New value?`,[`${n}`,`${n+1}`],0]);}s('end',`Total: ${c.reduce((a,b)=>a+b,0)} candies.`,v(-1));}}]}
//== 16_grid_traversal
{brute:['Restart a search from every cell (n cells)',n=>n*n,'Visit each cell once',n=>4*n],
drive:{intro:'Do a DFS by hand. Order of directions: down, right, up, left.',hint:'Go to the first unvisited land in that order; if none, go back.',
init:()=>({g:['110','011','010'],stack:[[0,0]],seen:[[0,0]]}),
nxt(t){const [r,c]=t.stack.at(-1),D=[[1,0],[0,1],[-1,0],[0,-1]];return D.findIndex(([a,b])=>t.g[r+a]?.[c+b]==='1'&&!t.seen.some(x=>x[0]===r+a&&x[1]===c+b));},
view:t=>[G(t.g.map(r=>[...r]),{cur:t.stack.at(-1),hit:t.seen})],ask:()=>'Next move from the orange cell?',actions:()=>['Down','Right','Up','Left','Go back'],
right(t){const i=this.nxt(t);return i<0?4:i;},
go(t){const i=this.nxt(t);if(i<0){t.stack.pop();return 'Back one step.';}const [r,c]=t.stack.at(-1),[a,b]=[[1,0],[0,1],[-1,0],[0,-1]][i];t.stack.push([r+a,c+b]);t.seen.push([r+a,c+b]);return 'Visited.';},
done:t=>t.stack.length?'':'Whole island visited: '+t.seen.length+' cells.'},
first:{title:'Walkthrough: number of islands',inputs:{rows:'1100,1001,0011,1000'},check:v=>/^[01]{1,6}(,[01]{1,6}){0,5}$/.test(v.rows)&&new Set(v.rows.split(',').map(x=>x.length)).size===1?'':'Rows of 0 and 1, same length, up to 6×6, separated by commas.',
trace(s,{rows}){const g=rows.split(',').map(r=>[...r].map(Number)),seen=[];let count=0;const v=cur=>[G(g,{cur,hit:seen})];s('start','Scan row by row.',v(),{count});
const sink=(r,c)=>{if(g[r]?.[c]!==1)return;g[r][c]=0;seen.push([r,c]);s('sink',`Sink (${r},${c}).`,v([r,c]),{count});[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>sink(r+a,c+b));};
for(let r=0;r<g.length;r++)for(let c=0;c<g[0].length;c++)if(g[r][c]===1){count++;s('new',`Fresh land: island ${count}.`,v([r,c]),{count},['What is this?',['A new island','Part of an earlier one'],0]);sink(r,c);}s('end',`Islands: ${count}.`,v(),{count});}},
walks:[
{title:'Walkthrough: flood fill (easy)',intro:'Repaint the connected area that has the starting colour.',inputs:{row:1,col:1,color:2},check:v=>v.row<0||v.row>2||v.col<0||v.col>2||v.color<0||v.color>9?'row and col 0 to 2, colour 0 to 9.':'',
code:`def flood_fill(img, r, c, color):
    old = img[r][c]
    if old == color: return img            #@same
    def paint(r, c):
        if inside(r, c) and img[r][c] == old:
            img[r][c] = color              #@paint
            for nr, nc in neighbours(r, c): paint(nr, nc)
    paint(r, c)
    return img                             #@end`,
trace(s,{row,col,color}){const g=[[1,1,1],[1,1,0],[1,0,1]],old=g[row][col],done=[];const v=c=>[G(g,{cur:c,hit:done})];if(old===color){s('same','The cell already has that colour. Stop.',v([row,col]));return;}s('same',`Old colour ${old}, new ${color}.`,v([row,col]));
(function paint(r,c){if(g[r]?.[c]!==old)return;g[r][c]=color;done.push([r,c]);s('paint',`Paint (${r},${c}).`,v([r,c]),{},done.length>1?['Why is this cell painted?',['Connected with the old colour','Every old-colour cell is'],0]:null);[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>paint(r+a,c+b));})(row,col);s('end','Done. Cells touching only diagonally stay.',v());}},
{title:'Walkthrough: Pacific Atlantic (hard)',intro:'Think backwards: start at each ocean and climb <strong>uphill or level</strong>. Cells reached by both are the answer.',inputs:{},
code:`def pacific_atlantic(h):
    def climb(starts):
        seen = set(starts); stack = list(starts)
        while stack:
            r, c = stack.pop()
            for nr, nc in neighbours(r, c):
                if (nr, nc) not in seen and h[nr][nc] >= h[r][c]:
                    seen.add((nr, nc)); stack.append((nr, nc))
        return seen
    pac = climb(top_row + left_col)        #@pac
    atl = climb(bottom_row + right_col)    #@atl
    return pac & atl                       #@both`,
trace(s){const h=[[1,2,2,3],[3,2,3,4],[2,4,5,3],[6,7,1,4]],n=4;const climb=start=>{const seen=[...start],st=[...start],has=(r,c)=>seen.some(x=>x[0]===r&&x[1]===c);while(st.length){const [r,c]=st.pop();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(h[r+a]?.[c+b]!=null&&!has(r+a,c+b)&&h[r+a][c+b]>=h[r][c]){seen.push([r+a,c+b]);st.push([r+a,c+b]);}}return seen;};
const edge=f=>[...Array(n).keys()].flatMap(i=>f(i)).filter((x,i,a)=>a.findIndex(y=>y+''===x+'')===i);const ps=edge(i=>[[0,i],[i,0]]),as=edge(i=>[[n-1,i],[i,n-1]]);
s('pac','Pacific touches the top and left edges.',[G(h,{hit:ps})],{},['Which way do we walk from the ocean?',['Uphill or level','Downhill'],0]);const P=climb(ps);s('pac',`Pacific can be reached from ${P.length} cells (green).`,[G(h,{hit:P})]);s('atl','Atlantic touches the bottom and right edges.',[G(h,{hit:as})]);const At=climb(as);s('atl',`Atlantic: ${At.length} cells.`,[G(h,{hit:At})]);const both=P.filter(x=>At.some(y=>y+''===x+''));s('both',`${both.length} cells drain to both oceans.`,[G(h,{hit:both})],{},['The answer is the…',['Intersection','Union'],0]);}}]}
//== 17_topological_sort
{brute:['Rescan all tasks for a free one each time',n=>n*n,"Kahn's queue",n=>2*n],
drive:{intro:'Get dressed in a legal order.',hint:'Pick something whose requirements are all done.',
init:()=>({n:['underwear','trousers','belt','shirt','shoes','socks'],need:{trousers:['underwear'],belt:['trousers','shirt'],shoes:['trousers','socks']},done:[]}),
free:t=>t.n.filter(x=>!t.done.includes(x)&&(t.need[x]||[]).every(y=>t.done.includes(y))),
view:t=>[S('rules',Object.entries(t.need).flatMap(([k,v])=>v.map(x=>x+' → '+k))),S('done',t.done)],ask:()=>'Which item can you put on now? (the first free one in the list)',
actions:t=>t.n.filter(x=>!t.done.includes(x)),right(t){return this.actions(t).indexOf(this.free(t)[0]);},go(t){const x=this.free(t)[0];t.done.push(x);return x+' on.';},done:t=>t.done.length===t.n.length?'Dressed: '+t.done.join(', '):''},
walks:[
{title:'Walkthrough: course schedule with a cycle (medium)',intro:'Courses that depend on each other never reach indegree 0.',inputs:{},
code:`def can_finish(n, pre):
    g, indeg = build(n, pre)
    q = deque(i for i in range(n) if indeg[i] == 0)   #@start
    seen = 0
    while q:
        u = q.popleft(); seen += 1         #@take
        for v in g[u]:
            indeg[v] -= 1
            if indeg[v] == 0: q.append(v)
    return seen == n                       #@end`,
trace(s){const nodes={A:[60,90],B:[170,90],C:[290,40],D:[290,150]},edges=[['A','B'],['B','C'],['C','D'],['D','B']];const deg={A:0,B:2,C:1,D:1};const done=[];const v=c=>[N(nodes,edges,{directed:true,cur:c?[c]:[],done,sub:Object.fromEntries(Object.entries(deg).map(([k,d])=>[k,'in '+d]))})];
s('start','Only A has nothing before it.',v());done.push('A');deg.B--;s('take','Take A. B still waits for D.',v('A'),{},['Is B ready now?',['Yes','No'],1]);s('end','The queue is empty but only 1 of 4 courses is done: B, C, D form a cycle. False.',v(),{},['Can all courses be finished?',['Yes','No'],1]);}},
{title:'Walkthrough: alien dictionary (hard)',intro:'The first different letter of two neighbouring words gives one arrow. Then sort topologically.',inputs:{words:'wrt,wrf,er,ett,rftt'},check:v=>/^[a-z]{1,6}(,[a-z]{1,6}){1,6}$/.test(v.words)&&new Set(v.words.replace(/,/g,'')).size<=8?'':'2 to 7 lowercase words, up to 8 distinct letters.',
code:`def alien_order(words):
    g = {c: set() for w in words for c in w}
    for a, b in zip(words, words[1:]):
        for x, y in zip(a, b):
            if x != y: g[x].add(y); break  #@edge
        else:
            if len(a) > len(b): return ""  #@bad
    order = topo_sort(g)                   #@topo
    return order if len(order) == len(g) else ""   #@end`,
trace(s,{words}){const W=words.split(','),L=[...new Set(W.join(''))],g=Object.fromEntries(L.map(c=>[c,[]]));const nodes=Object.fromEntries(L.map((c,i)=>[c,[210+150*Math.cos(2*Math.PI*i/L.length),110+85*Math.sin(2*Math.PI*i/L.length)]])),edges=[];const v=(o={})=>[S('words in alien order',W),N(nodes,edges,{directed:true,...o})];
for(let i=0;i+1<W.length;i++){const a=W[i],b=W[i+1];let k=0;while(k<a.length&&a[k]===b[k])k++;if(k<a.length&&k<b.length){const x=a[k],y=b[k];if(!g[x].includes(y)){g[x].push(y);edges.push([x,y]);}s('edge',`"${a}" before "${b}": ${x} comes before ${y}.`,v({cur:[x,y]}),{},['What does this pair tell us?',[`${x} before ${y}`,`${y} before ${x}`],0]);}else if(a.length>b.length){s('bad',`"${a}" cannot come before its own prefix: invalid.`,v());return;}}
const deg=Object.fromEntries(L.map(c=>[c,0]));L.forEach(c=>g[c].forEach(d=>deg[d]++));const q=L.filter(c=>!deg[c]),out=[];while(q.length){const c=q.shift();out.push(c);g[c].forEach(d=>{if(!--deg[d])q.push(d);});s('topo',`Take ${c}.`,v({cur:[c],done:[...out]}),{order:out.join('')});}s('end',out.length===L.length?`Alphabet: ${out.join('')}.`:'There is a cycle: return "".',v({done:out}));}}]}
//== 18_union_find
{brute:['Run a search for every query',n=>n*n,'Union find',n=>2*n],
drive:{intro:'Is each friendship merging two groups, or repeating one?',hint:'Check whether both people are already in the same group.',
init:()=>({e:[['A','B'],['C','D'],['B','A'],['B','C'],['A','D']],i:0,g:[['A'],['B'],['C'],['D']]}),view:t=>[S('groups',t.g.map(x=>'{'+x+'}'))],ask:t=>`Friendship ${t.e[t.i].join(' – ')}.`,actions:()=>['Merge groups','Already together'],
right:t=>{const [a,b]=t.e[t.i];return t.g.find(x=>x.includes(a)).includes(b)?1:0;},go:t=>{const [a,b]=t.e[t.i++],x=t.g.find(y=>y.includes(a));if(x.includes(b))return 'Redundant.';const z=t.g.find(y=>y.includes(b));x.push(...z);t.g.splice(t.g.indexOf(z),1);return 'Merged.';},done:t=>t.i>=t.e.length?'Groups left: '+t.g.length:''},
first:{title:'Walkthrough: redundant connection',inputs:{edges:'1-2,3-4,2-4,1-3,4-5'},check:v=>/^[1-6]-[1-6](,[1-6]-[1-6]){0,8}$/.test(v.edges)?'':'Edges like 1-2,3-4 using nodes 1 to 6.',
trace(s,{edges}){const nodes={1:[60,40],2:[160,40],3:[260,40],4:[360,40],5:[140,140],6:[290,140]},E=edges.split(',').map(x=>x.split('-')),p={},used=[];for(let i=1;i<7;i++)p[i]=''+i;const find=x=>p[x]===x?x:find(p[x]);const v=(cur,eh=[])=>[N(nodes,used,{cur,eh}),S('parent',Object.entries(p).map(([k,x])=>k+'→'+x))];
for(const [a,b] of E){const ra=find(a),rb=find(b);s('find',`Edge ${a}-${b}: roots ${ra} and ${rb}.`,v([a,b]));if(ra===rb)s('cycle','Same root: redundant.',v([a,b]),{},['Merge or redundant?',['Merge','Redundant'],1]);else{p[ra]=rb;used.push([a,b]);s('union',`Root ${ra} goes under ${rb}.`,v([ra,rb],[a+'-'+b]),{},['Merge or redundant?',['Merge','Redundant'],0]);}}}},
walks:[
{title:'Walkthrough: number of provinces (easy)',intro:'Start with n groups; every real union removes one.',inputs:{},
code:`def provinces(m):
    n = len(m); count = n                  #@start
    for i in range(n):
        for j in range(i+1, n):
            if m[i][j] and find(i) != find(j):
                union(i, j); count -= 1    #@union
    return count                           #@end`,
trace(s){const m=[[1,1,0,0],[1,1,0,0],[0,0,1,1],[0,0,1,1]];m[1][2]=m[2][1]=0;let count=4;const p=[0,1,2,3],find=x=>p[x]===x?x:find(p[x]);const v=c=>[G(m,{cur:c}),S('parent',p)];s('start','4 cities, 4 groups.',v(),{count});for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(m[i][j]&&find(i)!==find(j)){p[find(i)]=find(j);count--;s('union',`Cities ${i} and ${j} are connected.`,v([i,j]),{count},['How many provinces now?',[`${count}`,`${count+1}`],0]);}s('end',`${count} provinces.`,v(),{count});}},
{title:'Walkthrough: accounts merge (hard)',intro:'Union all emails inside one account. Accounts sharing an email then end up in one group.',inputs:{},
code:`def merge_accounts(accounts):
    for name, first, *rest in accounts:
        owner[first] = name                #@acc
        for e in rest:
            union(first, e)                #@union
    groups = defaultdict(list)
    for e in parent: groups[find(e)].append(e)   #@group
    return [[owner[r], *sorted(es)] for r, es in groups.items()]   #@end`,
trace(s){const acc=[['John','a@x','b@x'],['Mary','m@x'],['John','c@x','b@x'],['John','d@x']],p={},find=x=>p[x]===x?x:find(p[x]);const add=x=>p[x]??=x;const v=i=>[S('accounts',acc.map((a,k)=>(k===i?'▶ ':'')+a.join(' '))),S('email → parent',Object.entries(p).map(([k,x])=>k+'→'+x))];
acc.forEach(([name,first,...rest],i)=>{add(first);s('acc',`Account of ${name}: start with ${first}.`,v(i));for(const e of rest){const shared=e in p;add(e);p[find(e)]=find(first);s('union',`Union ${first} and ${e}.`,v(i),{},['Has this second email been seen before?',['Yes, this links accounts','No'],shared?0:1]);}});
const g={};for(const e in p)(g[find(e)]??=[]).push(e);s('group','Group emails by their root.',[S('groups',Object.values(g).map(x=>'{'+x.sort()+'}'))],{},['Do the two "John" accounts sharing b@x merge?',['Yes','No'],0]);s('end',`${Object.keys(g).length} people. Same name alone never merges accounts.`,[S('groups',Object.values(g).map(x=>'{'+x+'}'))]);}}]}

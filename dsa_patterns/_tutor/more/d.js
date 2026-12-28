//== 19_graph_shortest_path
{brute:['Try every path (n/100 nodes)',n=>2**(n/100),'Dijkstra',n=>(n/100)*Math.log2(n/100+1)*4],
drive:{intro:'You are the heap. Finalise nodes in the right order.',hint:'Always the unfinished node with the smallest distance.',
init:()=>({d:{A:0,B:7,C:2,D:9,E:5},done:[]}),view:t=>[S('tentative distances',Object.entries(t.d).map(([k,x])=>k+':'+x)),S('final',t.done)],ask:()=>'Which node becomes final next?',
actions:t=>Object.keys(t.d).filter(k=>!t.done.includes(k)),right(t){const a=this.actions(t);return a.indexOf([...a].sort((x,y)=>t.d[x]-t.d[y])[0]);},
go(t){const k=this.actions(t)[this.right(t)];t.done.push(k);return k+' is final at '+t.d[k]+'.';},done:t=>t.done.length===5?'All final, in order: '+t.done.join(', '):''},
walks:[
{title:'Walkthrough: cheapest flight within k stops (medium)',intro:'Bellman-Ford by rounds: round r allows r flights. Use a copy so one round adds only one flight.',inputs:{k:1},check:v=>v.k<0||v.k>3?'k from 0 to 3.':'',
code:`def cheapest(n, flights, src, dst, k):
    d = [inf]*n; d[src] = 0                #@start
    for _ in range(k + 1):
        new = d[:]                         #@round
        for u, v, w in flights:
            new[v] = min(new[v], d[u] + w) #@relax
        d = new
    return d[dst] if d[dst] < inf else -1  #@end`,
trace(s,{k}){const nodes={A:[50,95],B:[180,35],C:[310,95],D:[385,170]},F=[['A','B',100],['B','C',100],['A','C',500],['C','D',100]];let d={A:0};const v=(eh=[],x=d)=>[N(nodes,F,{directed:true,eh,sub:Object.fromEntries(Object.keys(nodes).map(n=>[n,x[n]??'∞']))})];
s('start',`From A to D with at most ${k} stop(s).`,v());for(let r=1;r<=k+1;r++){const nw={...d};s('round',`Round ${r}: paths may now use ${r} flight(s).`,v());for(const [a,b,w] of F)if(d[a]!=null){const c=d[a]+w,better=c<(nw[b]??1e9);if(better)nw[b]=c;s('relax',`${a}→${b}: ${c}.`,v([a+'-'+b],nw),{},[`Does ${a}→${b} improve ${b}?`,['Yes','No'],better?0:1]);}d=nw;}s('end',d.D!=null?`Cheapest: ${d.D}.`:'Not reachable: -1.',v());}},
{title:'Walkthrough: swim in rising water (hard)',intro:'Path cost is the HIGHEST cell on the path. Dijkstra, but combine with <code>max</code>.',inputs:{},
code:`def swim(g):
    heap = [(g[0][0], 0, 0)]; seen = {(0, 0)}   #@start
    while heap:
        t, r, c = heappop(heap)            #@pop
        if (r, c) == (n-1, n-1): return t  #@goal
        for nr, nc in neighbours(r, c):
            if (nr, nc) not in seen:
                seen.add((nr, nc))
                heappush(heap, (max(t, g[nr][nc]), nr, nc))   #@push`,
trace(s){const g=[[0,4,8],[1,7,6],[2,3,5]],h=[[0,0,0]],seen=['0,0'],done=[];const v=c=>[G(g,{cur:c,hit:done}),S('heap time(cell)',h.map(x=>x[0]+'('+x[1]+','+x[2]+')'))];s('start','Start at the top left.',v([0,0]));let T=0;
while(h.length){h.sort((a,b)=>a[0]-b[0]);const [t,r,c]=h.shift(),was=T;T=Math.max(T,t);done.push([r,c]);s('pop',`Enter (${r},${c}). Water level needed: ${t}.`,v([r,c]),{time:t},was&&was!==t?['What time is it now?',[`${t}`,`${was+t}`],0]:null);if(r===2&&c===2){s('goal',`Reached the end. Answer: ${t}.`,v([r,c]));return;}for(const [a,b] of [[1,0],[0,1],[-1,0],[0,-1]]){const x=r+a,y=c+b;if(g[x]?.[y]!=null&&!seen.includes(x+','+y)){seen.push(x+','+y);h.push([Math.max(t,g[x][y]),x,y]);}}s('push','Push the neighbours with max(time, height).',v([r,c]));}}}]}
//== 20_minimum_spanning_tree
{brute:['Try every spanning tree (n/100 points)',n=>Math.max(1,(n/100)**(n/100-2)),'Sort edges and union',n=>(n/100)**2*Math.log2(n/10+2)],
drive:{intro:'Edges arrive from cheapest to most expensive. Take or skip?',hint:'Skip only if both ends are already connected.',
init:()=>({e:[['A','B',1],['C','D',2],['B','C',3],['A','C',4],['D','E',5],['A','E',6]],i:0,g:[['A'],['B'],['C'],['D'],['E']],cost:0}),view:t=>[S('connected groups',t.g.map(x=>x.join(''))),S('total cost',[t.cost])],ask:t=>`Edge ${t.e[t.i][0]}-${t.e[t.i][1]} costs ${t.e[t.i][2]}.`,actions:()=>['Take','Skip'],
right:t=>{const [a,b]=t.e[t.i];return t.g.find(x=>x.includes(a)).includes(b)?1:0;},go:t=>{const [a,b,w]=t.e[t.i++],x=t.g.find(y=>y.includes(a));if(x.includes(b))return 'Would make a cycle.';const z=t.g.find(y=>y.includes(b));x.push(...z);t.g.splice(t.g.indexOf(z),1);t.cost+=w;return 'Added.';},done:t=>t.g.length===1||t.i>=t.e.length?'Connected with total cost '+t.cost+'.':''},
walks:[
{title:"Walkthrough: Prim on points (easy)",intro:'Grow one tree. Always attach the outside point that is cheapest to reach (Manhattan distance).',inputs:{},
code:`def min_cost(points):
    best = [inf]*n; best[0] = 0; used = set(); total = 0   #@start
    while len(used) < n:
        u = min((i for i in range(n) if i not in used), key=best.__getitem__)
        used.add(u); total += best[u]      #@take
        for v in range(n):
            if v not in used:
                best[v] = min(best[v], dist(u, v))   #@update
    return total                           #@end`,
trace(s){const P=[[0,0],[2,2],[3,10],[5,2],[7,0]],nodes=Object.fromEntries(P.map((p,i)=>[i,[30+p[0]*52,200-p[1]*17]])),d=(a,b)=>Math.abs(P[a][0]-P[b][0])+Math.abs(P[a][1]-P[b][1]),best=[0,99,99,99,99],from=[],used=[],edges=[];let total=0;const v=c=>[N(nodes,edges,{cur:c!=null?[String(c)]:[],done:used.map(String),sub:Object.fromEntries(best.map((b,i)=>[i,used.includes(i)?'':b===99?'∞':b]))})];
s('start','Numbers under a point = cheapest way to attach it.',v());while(used.length<5){const rest=[0,1,2,3,4].filter(i=>!used.includes(i)),u=rest.reduce((a,b)=>best[b]<best[a]?b:a),o=rest.find(i=>best[i]!==best[u]);used.push(u);total+=best[u];if(from[u]!=null)edges.push([String(from[u]),String(u)]);s('take',`Attach point ${u} for ${best[u]}.`,v(u),{total},o!==undefined?['Which point joins next?',[`${u}`,`${o}`],0]:null);for(const x of rest)if(x!==u&&d(u,x)<best[x]){best[x]=d(u,x);from[x]=u;}s('update',`Update prices using point ${u}.`,v(u),{total});}s('end',`Total: ${total}.`,v(),{total});}},
{title:'Walkthrough: wells and pipes (medium)',intro:'Trick: a well is a pipe from an imaginary node <strong>W</strong>. Then it is an ordinary MST.',inputs:{},
code:`def min_water(n, wells, pipes):
    edges = pipes + [(0, i, c) for i, c in enumerate(wells, 1)]   #@build
    edges.sort(key=lambda e: e[2])
    total = 0
    for a, b, w in edges:
        if find(a) != find(b):
            union(a, b); total += w        #@take
    return total                           #@end`,
trace(s){const nodes={W:[210,30],1:[60,160],2:[210,160],3:[360,160]},E=[['1','2',1],['2','3',1],['W','1',1],['W','2',2],['W','3',2]],p={},eh=[];let total=0;const find=x=>p[x]?find(p[x]):x;const v=c=>[N(nodes,E,{eh,cur:c})];
s('build','Well costs [1,2,2] became edges from W. Pipes cost 1 and 1.',v(),{total});for(const [a,b,w] of E){const ra=find(a),rb=find(b),t=ra!==rb;if(t){p[ra]=rb;eh.push(a+'-'+b);total+=w;}s('take',t?`Take ${a}-${b} (${w}).`:`${a} and ${b} already have water. Skip.`,v([a,b]),{total},[`Edge ${a}-${b} costs ${w}. Take it?`,['Take','Skip'],t?0:1]);}s('end',`One well plus two pipes: ${total}.`,v(),{total});}}]}
//== 21_dp_1d
{brute:['Plain recursion (n/100)',n=>1.618**(n/100),'DP',n=>n/100],
drive:{intro:'Fill the stairs table yourself. You may climb 1 or 2 steps.',hint:'Ways to reach step i = ways to i−1 plus ways to i−2.',
init:()=>({dp:[1,1],n:7}),view:t=>[A([...t.dp,...Array(t.n-t.dp.length).fill('?')],{p:{i:t.dp.length}})],ask:t=>`dp[${t.dp.length}] = ?`,
actions:t=>{const i=t.dp.length,x=t.dp[i-1]+t.dp[i-2];return [...new Set([x+1,x,x+t.dp[i-1]])].map(String);},right:()=>1,
go:t=>{t.dp.push(t.dp.at(-1)+t.dp.at(-2));return 'Added the two before.';},done:t=>t.dp.length>=t.n?'There are '+t.dp.at(-1)+' ways to climb '+(t.n-1)+' stairs.':''},
first:{title:'Walkthrough: house robber',inputs:{houses:[2,7,9,3,1]},check:v=>v.houses.some(x=>x<0)?'Values cannot be negative.':'',
trace(s,{houses:a}){const dp=a.map(()=>'·');const v=i=>[A(a,{p:{house:i}}),A(dp,{p:{i}})];a.forEach((x,i)=>{const skip=i>0?dp[i-1]:0,take=x+(i>1?dp[i-2]:0);s('think',`Skip = ${skip}, rob = ${take}.`,v(i));dp[i]=Math.max(skip,take);s('write',`dp[${i}] = ${dp[i]}.`,v(i),{},i&&take!==skip?['Which is better?',['Rob it','Skip it'],take>skip?0:1]:null);});s('end',`Best: ${dp.at(-1)}.`,v(a.length-1));}},
walks:[
{title:'Walkthrough: climbing stairs (easy)',intro:'The simplest DP: each answer is the sum of the previous two.',inputs:{n:6},check:v=>v.n<1||v.n>11?'n from 1 to 11.':'',
code:`def climb(n):
    a, b = 1, 1                            #@start
    for i in range(2, n+1):
        a, b = b, a + b                    #@add
    return b                               #@end`,
trace(s,{n}){const dp=[1,1];const v=()=>[A(dp)];s('start','1 way for step 0 and step 1.',v());for(let i=2;i<=n;i++){const x=dp[i-1]+dp[i-2];dp.push(x);s('add',`Step ${i}: ${dp[i-1]} + ${dp[i-2]} = ${x}.`,v(),{i},[`Ways to reach step ${i}?`,[`${x}`,`${x+1}`],0]);}s('end',`Answer: ${dp[n]}.`,v());}},
{title:'Walkthrough: longest increasing subsequence (hard)',intro:'Keep <code>tails[k]</code> = smallest tail of an increasing run of length k+1.',inputs:{nums:[10,9,2,5,3,7,101,18]},
code:`def lis(a):
    tails = []                             #@start
    for x in a:
        i = bisect_left(tails, x)          #@find
        if i == len(tails): tails.append(x)    #@grow
        else: tails[i] = x                 #@swap
    return len(tails)                      #@end`,
trace(s,{nums:a}){const t=[];const v=(i,h=-1)=>[A(a,{p:{x:i}}),A(t,{hit:[h]})];s('start','tails is empty.',v(-1));a.forEach((x,k)=>{let i=0;while(i<t.length&&t[i]<x)i++;const g=i===t.length;s('find',`Where does ${x} fit in tails?`,v(k));t[i]=x;s(g?'grow':'swap',g?`${x} extends the longest run.`:`${x} replaces position ${i}: a smaller tail is better.`,v(k,i),{length:t.length},[`${x} against tails: what happens?`,['Append','Replace one'],g?0:1]);});s('end',`Length: ${t.length}.`,v(-1));}}]}
//== 22_dp_2d
{brute:['Plain recursion (n/100 each side)',n=>2**(n/50),'Fill the table',n=>(n/100)**2],
drive:{intro:'Count paths in a grid moving only right or down. Fill the next box.',hint:'Add the box above and the box on the left.',
init:()=>({g:[[1,1,1,1],[1,'?','?','?'],[1,'?','?','?']],k:0}),view:t=>[G(t.g,{cur:[1+(t.k/3|0),1+t.k%3]})],ask:()=>'Value of the orange box?',
actions:t=>{const r=1+(t.k/3|0),c=1+t.k%3,x=t.g[r-1][c]+t.g[r][c-1];return [String(x-1),String(x),String(x+2)];},right:()=>1,
go:t=>{const r=1+(t.k/3|0),c=1+t.k%3;t.g[r][c]=t.g[r-1][c]+t.g[r][c-1];t.k++;return 'Above + left.';},done:t=>t.k>=6?'Paths to the corner: '+t.g[2][3]:''},
first:{title:'Walkthrough: longest common subsequence',inputs:{x:'abcde',y:'ace'},check:v=>v.x.length>6||v.y.length>6?'Up to 6 characters each.':'',
trace(s,{x,y}){const dp=Array.from({length:x.length+1},()=>Array(y.length+1).fill(0));const v=(cur,hit=[])=>[G(dp,{cur,hit,rows:['∅',...x],cols:['∅',...y]})];s('start','Row 0 and column 0 are zero.',v());for(let i=1;i<=x.length;i++)for(let j=1;j<=y.length;j++){const m=x[i-1]===y[j-1];dp[i][j]=m?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);s(m?'match':'miss',`"${x[i-1]}" vs "${y[j-1]}": ${dp[i][j]}.`,v([i,j],m?[[i-1,j-1]]:[[i-1,j],[i,j-1]]),{},['Where does this box look?',['Diagonal','Up and left'],m?0:1]);}s('end',`LCS length: ${dp[x.length][y.length]}.`,v([x.length,y.length]));}},
walks:[
{title:'Walkthrough: unique paths (easy)',intro:'Ways into a box = from above + from the left.',inputs:{rows:3,cols:4},check:v=>v.rows<2||v.cols<2||v.rows>5||v.cols>6?'rows 2 to 5, cols 2 to 6.':'',
code:`def paths(m, n):
    dp = [[1]*n for _ in range(m)]         #@start
    for r in range(1, m):
        for c in range(1, n):
            dp[r][c] = dp[r-1][c] + dp[r][c-1]   #@add
    return dp[-1][-1]                      #@end`,
trace(s,{rows,cols}){const dp=Array.from({length:rows},(_,r)=>Array.from({length:cols},(_,c)=>r&&c?'·':1));const v=(cur,hit)=>[G(dp,{cur,hit})];s('start','Edges have exactly one path.',v());for(let r=1;r<rows;r++)for(let c=1;c<cols;c++){const x=dp[r-1][c]+dp[r][c-1];dp[r][c]=x;s('add',`${dp[r-1][c]} + ${dp[r][c-1]} = ${x}.`,v([r,c],[[r-1,c],[r,c-1]]),{},['Value here?',[`${x}`,`${x+1}`],0]);}s('end',`Paths: ${dp[rows-1][cols-1]}.`,v([rows-1,cols-1]));}},
{title:'Walkthrough: distinct subsequences (hard)',intro:'How many ways does <code>t</code> appear inside <code>s</code>? On a match you may use the letter, or not.',inputs:{s:'babgbag',t:'bag'},check:v=>v.s.length>8||v.t.length>4?'s up to 8, t up to 4.':'',
code:`def count(s, t):
    dp = [[1] + [0]*len(t) for _ in range(len(s)+1)]   #@start
    for i in range(1, len(s)+1):
        for j in range(1, len(t)+1):
            dp[i][j] = dp[i-1][j]          #@skip
            if s[i-1] == t[j-1]:
                dp[i][j] += dp[i-1][j-1]   #@use
    return dp[-1][-1]                      #@end`,
trace(s,{s:a,t}){const dp=Array.from({length:a.length+1},()=>[1,...Array(t.length).fill(0)]);const v=(cur,hit)=>[G(dp,{cur,hit,rows:['∅',...a],cols:['∅',...t]})];s('start','The empty target can be made in 1 way.',v());for(let i=1;i<=a.length;i++)for(let j=1;j<=t.length;j++){const m=a[i-1]===t[j-1];dp[i][j]=dp[i-1][j]+(m?dp[i-1][j-1]:0);s(m?'use':'skip',m?`"${a[i-1]}" matches: skip ${dp[i-1][j]} + use ${dp[i-1][j-1]}.`:`No match: carry ${dp[i][j]} down.`,v([i,j],m?[[i-1,j],[i-1,j-1]]:[[i-1,j]]),{},['How many boxes feed this one?',['Two','One'],m?0:1]);}s('end',`Ways: ${dp[a.length][t.length]}.`,v([a.length,t.length]));}}]}
//== 23_dp_knapsack
{brute:['Try every subset (n/100 items)',n=>2**(n/100),'Table: items × target 1000',n=>n*10],
drive:{intro:'Bag holds 7. Decide for each item: take or leave, to fill it exactly.',hint:'With the remaining items you must still be able to reach exactly 7.',
init:()=>({w:[3,5,4,2],i:0,sum:0}),view:t=>[A(t.w,{p:{item:t.i}}),S('in bag',[t.sum+' / 7'])],ask:t=>`Item weighs ${t.w[t.i]}.`,actions:()=>['Take','Leave'],
right:t=>{const can=(i,s)=>s===7||(i<t.w.length&&s<7&&(can(i+1,s+t.w[i])||can(i+1,s)));return can(t.i+1,t.sum+t.w[t.i])?0:1;},
go(t){const r=this.right(t);if(!r)t.sum+=t.w[t.i];t.i++;return 'Good choice.';},done:t=>t.sum===7?'Exactly 7. The bag is full.':''},
first:{title:'Walkthrough: subset sum',inputs:{nums:[2,3,7],target:10},check:v=>v.target<1||v.target>15||v.nums.some(x=>x<1)?'target 1 to 15, positive numbers.':'',
trace(s,{nums,target:T}){const dp=Array(T+1).fill(false);dp[0]=true;const v=(c,f)=>[G([dp.map(b=>b?'✓':'·')],{cols:dp.map((_,i)=>i),cur:c!=null?[0,c]:null,hit:f!=null?[[0,f]]:[]})];s('start','Only 0 is possible.',v());for(const x of nums){s('item',`Consider ${x}.`,v(),{x});for(let t=T;t>=x;t--)if(dp[t-x]&&!dp[t]){dp[t]=true;s('set',`${t-x} + ${x} = ${t}.`,v(t,t-x),{x},[`Which sum becomes possible next?`,[`${t}`,`${t-x}`],0]);}}s('end',dp[T]?'Yes, the target can be made.':'No, it cannot.',v(T));}},
walks:[
{title:'Walkthrough: coin change (unlimited items)',intro:'LeetCode 322. Coins can repeat, so loop amounts <strong>upward</strong>.',inputs:{coins:[1,3,4],amount:6},check:v=>v.amount<1||v.amount>14||v.coins.some(x=>x<1)?'amount 1 to 14, positive coins.':'',
code:`def coin_change(coins, amount):
    dp = [0] + [inf]*amount                #@start
    for a in range(1, amount+1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a-c] + 1)   #@try
    return dp[amount] if dp[amount] < inf else -1 #@end`,
trace(s,{coins,amount}){const dp=[0,...Array(amount).fill('∞')];const v=(c,f)=>[S('coins',coins),G([dp],{cols:dp.map((_,i)=>i),cur:c!=null?[0,c]:null,hit:f!=null?[[0,f]]:[]})];s('start','0 coins make 0.',v());for(let a=1;a<=amount;a++)for(const c of coins)if(c<=a&&dp[a-c]!=='∞'){const n=dp[a-c]+1,b=dp[a]==='∞'||n<dp[a];if(b)dp[a]=n;s('try',`Amount ${a} using coin ${c}: ${n} coin(s).`,v(a,a-c),{},[`Is ${n} coins an improvement for ${a}?`,['Yes','No'],b?0:1]);}s('end',dp[amount]==='∞'?'Cannot be made: -1.':`Fewest coins: ${dp[amount]}.`,v(amount));}},
{title:'Walkthrough: ones and zeroes (hard)',intro:'Two limits at once: at most <code>m</code> zeros and <code>n</code> ones.',inputs:{strs:'10,0001,111001,1,0',m:5,n:3},check:v=>/^[01]+(,[01]+){0,5}$/.test(v.strs)&&v.m>=0&&v.n>=0&&v.m<=6&&v.n<=6?'':'Up to 6 binary strings; m and n from 0 to 6.',
code:`def find_max(strs, m, n):
    dp = [[0]*(n+1) for _ in range(m+1)]   #@start
    for s in strs:
        z, o = s.count("0"), s.count("1")  #@item
        for i in range(m, z-1, -1):
            for j in range(n, o-1, -1):
                dp[i][j] = max(dp[i][j], dp[i-z][j-o] + 1)   #@fill
    return dp[m][n]                        #@end`,
trace(s,{strs,m,n}){const dp=Array.from({length:m+1},()=>Array(n+1).fill(0));const v=cur=>[G(dp,{cur,rows:[...Array(m+1).keys()].map(i=>i+' zeros'),cols:[...Array(n+1).keys()].map(i=>i+' ones')})];s('start','Each box: most strings within that budget.',v());for(const w of strs.split(',')){const o=[...w].filter(c=>c==='1').length,z=w.length-o;s('item',`"${w}" costs ${z} zero(s), ${o} one(s).`,v(),{},['Does it fit in the full budget?',['Yes','No'],z<=m&&o<=n?0:1]);for(let i=m;i>=z;i--)for(let j=n;j>=o;j--)dp[i][j]=Math.max(dp[i][j],dp[i-z][j-o]+1);s('fill','Table updated, from high budgets down to low.',v([m,n]));}s('end',`Most strings: ${dp[m][n]}.`,v([m,n]));}}]}
//== 24_dp_interval
{brute:['Check every substring letter by letter (n/10 long)',n=>(n/10)**3/6,'Interval DP',n=>(n/10)**2/2],
drive:{intro:'Is <strong>"racecar"</strong> a palindrome? Answer from the inside out.',hint:'A slice is a palindrome if its ends match and the inside already is one.',
init:()=>({w:'racecar',l:3,r:3}),view:t=>[A([...t.w],{hit:[...Array(t.r-t.l+1).keys()].map(i=>i+t.l)})],ask:t=>`"${t.w.slice(t.l,t.r+1)}" is a palindrome. Grow to "${t.w.slice(t.l-1,t.r+2)}"?`,actions:()=>['Still a palindrome','Not one'],
right:t=>t.w[t.l-1]===t.w[t.r+1]?0:1,go:t=>{t.l--;t.r++;return 'Ends match.';},done:t=>t.l===0?'The whole word is a palindrome.':''},
first:{title:'Walkthrough: longest palindromic subsequence',inputs:{text:'bbab'},check:v=>v.text.length<2||v.text.length>6?'2 to 6 characters.':'',
trace(s,{text:w}){const n=w.length,dp=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:0));const v=(cur,hit=[])=>[A([...w],{hit:cur||[]}),G(dp,{cur,hit,rows:[...w],cols:[...w]})];s('base','Single letters have value 1.',v());for(let L=2;L<=n;L++)for(let i=0;i+L<=n;i++){const j=i+L-1,m=w[i]===w[j];dp[i][j]=m?dp[i+1][j-1]+2:Math.max(dp[i+1][j],dp[i][j-1]);s(m?'match':'miss',`"${w.slice(i,j+1)}" → ${dp[i][j]}.`,v([i,j],m?[[i+1,j-1]]:[[i+1,j],[i,j-1]]),{length:L},['Do the two ends match?',['Yes','No'],m?0:1]);}s('end',`Answer: ${dp[0][n-1]}.`,v([0,n-1]));}},
walks:[
{title:'Walkthrough: longest palindromic substring',intro:'Expand around every centre while both sides match.',inputs:{text:'babad'},check:v=>v.text.length>8?'Up to 8 characters.':'',
code:`def longest(s):
    best = ""
    for c in range(2*len(s) - 1):
        l, r = c//2, (c+1)//2              #@centre
        while l >= 0 and r < len(s) and s[l] == s[r]:
            l -= 1; r += 1                 #@grow
        best = max(best, s[l+1:r], key=len)   #@best
    return best                            #@end`,
trace(s,{text:w}){let best='';const v=(l,r)=>[A([...w],{p:{L:l,R:r}}),S('best',[best])];for(let c=0;c<2*w.length-1;c++){let l=c>>1,r=(c+1)>>1;s('centre',l===r?`Centre on "${w[l]}".`:`Centre between "${w[l]}" and "${w[r]}".`,v(l,r));while(l>=0&&r<w.length){const m=w[l]===w[r];if(!m){break;}l--;r++;s('grow',`Match: "${w.slice(l+1,r)}".`,v(l,r),{},['Do these two sides match?',['Yes','No'],0]);}const p=w.slice(l+1,r);if(p.length>best.length)best=p;s('best',`This centre gives "${p}".`,v(l,r));}s('end',`Answer: "${best}".`,v(-1,-1));}},
{title:'Walkthrough: burst balloons (hard)',intro:'Choose which balloon bursts <strong>last</strong> in an interval. Then the two sides are independent.',inputs:{nums:[3,1,5,8]},check:v=>v.nums.length>4||v.nums.some(x=>x<0||x>20)?'Up to 4 balloons, values 0 to 20.':'',
code:`def max_coins(nums):
    a = [1] + nums + [1]; n = len(a)
    dp = [[0]*n for _ in range(n)]         #@start
    for length in range(2, n):
        for i in range(n - length):
            j = i + length
            dp[i][j] = max(dp[i][k] + a[i]*a[k]*a[j] + dp[k][j]
                           for k in range(i+1, j))   #@pick
    return dp[0][n-1]                      #@end`,
trace(s,{nums}){const a=[1,...nums,1],n=a.length,dp=Array.from({length:n},()=>Array(n).fill(0));const v=(cur,h=[])=>[A(a,{hit:h}),G(dp,{cur,rows:a,cols:a})];s('start','1s are added at both ends.',v());for(let L=2;L<n;L++)for(let i=0;i+L<n;i++){const j=i+L;let best=-1,bk=0;for(let k=i+1;k<j;k++){const x=dp[i][k]+a[i]*a[k]*a[j]+dp[k][j];if(x>best){best=x;bk=k;}}dp[i][j]=best;s('pick',`Between positions ${i} and ${j}: burst ${a[bk]} last, ${best} coins.`,v([i,j],[i,bk,j]),{},L===2?[`Only ${a[bk]} inside, neighbours ${a[i]} and ${a[j]}. Coins?`,[`${best}`,`${best+1}`],0]:null);}s('end',`Maximum coins: ${dp[0][n-1]}.`,v([0,n-1]));}}]}
//== 25_dp_tree
{brute:['Recompute subtrees at every level (n nodes)',n=>n*n,'One post-order pass',n=>n],
drive:{intro:'Compute subtree heights from the bottom up.',hint:'Height = 1 + the taller child. Empty child is 0.',
init:()=>({v:[1,2,3,4,5,null,null],order:[3,4,1,2,0],k:0,h:{}}),view:t=>[TREE(t.v,{cur:[String(t.order[t.k])],sub:{...t.h}})],ask:t=>`Height of node ${t.v[t.order[t.k]]}?`,actions:()=>['1','2','3','4'],
right:t=>{const i=t.order[t.k];return Math.max(t.h[2*i+1]||0,t.h[2*i+2]||0);},go:t=>{const i=t.order[t.k++];t.h[i]=1+Math.max(t.h[2*i+1]||0,t.h[2*i+2]||0);return 'Children first, then parent.';},done:t=>t.k>=5?'Height of the tree is '+t.h[0]+'.':''},
first:{title:'Walkthrough: house robber III',inputs:{tree:'3,4,5,1,3,null,1'},check:v=>parseTree(v.tree)?'':'Level order with null for gaps, up to 15 slots.',
trace(s,{tree}){const t=parseTree(tree),sub={},done=[];const v=c=>[TREE(t,{cur:[String(c)],done:done.map(String),sub:{...sub}})];const r=(function go(i){if(t[i]==null)return [0,0];const a=go(2*i+1),b=go(2*i+2),tk=t[i]+a[1]+b[1],sk=Math.max(...a)+Math.max(...b),kid=t[2*i+1]!=null||t[2*i+2]!=null;s('calc',`Node ${t[i]}: take ${tk}, skip ${sk}.`,v(i),{take:tk,skip:sk},kid&&tk!==sk?['Which is bigger here?',['Take','Skip'],tk>sk?0:1]:null);sub[i]=tk+'/'+sk;done.push(i);s('ret','Send both numbers up.',v(i));return [tk,sk];})(0);s('end',`Best: ${Math.max(...r)}.`,v(0));}},
walks:[
{title:'Walkthrough: diameter (easy)',intro:'Longest path in edges. At each node record left height + right height, return the height.',inputs:{tree:'1,2,3,4,5'},check:v=>parseTree(v.tree)?'':'Level order with null for gaps, up to 15 slots.',
code:`def diameter(root):
    best = 0
    def height(node):
        nonlocal best
        if not node: return 0
        l, r = height(node.left), height(node.right)   #@kids
        best = max(best, l + r)            #@best
        return 1 + max(l, r)               #@ret
    height(root)
    return best                            #@end`,
trace(s,{tree}){const t=parseTree(tree),sub={};let best=0;const v=c=>[TREE(t,{cur:[String(c)],sub:{...sub}})];(function h(i){if(t[i]==null)return 0;const l=h(2*i+1),r=h(2*i+2);s('kids',`Node ${t[i]}: left ${l}, right ${r}.`,v(i),{best});const was=best;best=Math.max(best,l+r);s('best',`Path through here: ${l+r}. Best ${best}.`,v(i),{best},l+r?[`Does ${l+r} beat ${was}?`,['Yes','No'],l+r>was?0:1]:null);sub[i]=1+Math.max(l,r);s('ret',`Return height ${sub[i]}.`,v(i),{best});return sub[i];})(0);s('end',`Diameter: ${best}.`,v(0));}},
{title:'Walkthrough: binary tree cameras (hard)',intro:'Greedy states from the leaves up: 0 = not covered, 1 = has camera, 2 = covered.',inputs:{tree:'0,0,null,0,0'},check:v=>parseTree(v.tree)?'':'Level order with null for gaps, up to 15 slots.',
code:`def cameras(root):
    count = 0
    def state(node):
        nonlocal count
        if not node: return 2
        l, r = state(node.left), state(node.right)
        if l == 0 or r == 0:
            count += 1; return 1           #@place
        if l == 1 or r == 1: return 2      #@covered
        return 0                           #@need
    return count + (state(root) == 0)      #@end`,
trace(s,{tree}){const t=parseTree(tree),sub={};let n=0;const names=['needs cover','camera','covered'];const v=c=>[TREE(t,{cur:[String(c)],sub:{...sub},hit:Object.keys(sub).filter(k=>sub[k]==='cam')})];const root=(function go(i){if(t[i]==null)return 2;const l=go(2*i+1),r=go(2*i+2),st=l===0||r===0?1:l===1||r===1?2:0;if(st===1)n++;sub[i]=['?','cam','ok'][st];s(st===1?'place':st===2?'covered':'need',`This node: ${names[st]}.`,v(i),{cameras:n},['What happens to this node?',['Needs cover','Gets a camera','Already covered'],st]);return st;})(0);if(root===0)n++;s('end',`Cameras needed: ${n}${root===0?' (one extra for the root)':''}.`,v(0),{cameras:n});}}]}
//== 26_dp_bitmask
{brute:['All orderings (n/100 items)',n=>{let f=1;for(let i=2;i<=Math.min(n/100,100);i++)f*=i;return f;},'Bitmask DP',n=>(n/100)**2*2**(n/100)],
drive:{intro:'Read and write bitmasks. Items are numbered from the right, starting at 0.',hint:'Adding item i turns bit i on.',
init:()=>({order:[0,2,3,1],k:0,m:0}),view:t=>[S('mask',[t.m.toString(2).padStart(4,'0')])],ask:t=>`Visit item ${t.order[t.k]}. New mask?`,
actions:t=>{const x=t.m|1<<t.order[t.k];return [x,x^15,(x+1)%16].filter((v,i,a)=>a.indexOf(v)===i).sort((a,b)=>a-b).map(v=>v.toString(2).padStart(4,'0'));},
right(t){return this.actions(t).indexOf((t.m|1<<t.order[t.k]).toString(2).padStart(4,'0'));},go:t=>{t.m|=1<<t.order[t.k++];return 'Bit set.';},done:t=>t.m===15?'1111: everything visited.':''},
walks:[
{title:'Walkthrough: partition into k equal subsets (medium)',intro:'<code>dp[mask]</code> = how full the current bucket is after using the items in mask.',inputs:{nums:[1,2,3],k:2},check:v=>v.nums.length>4||v.nums.some(x=>x<1)||v.k<1?'Up to 4 positive numbers, k at least 1.':'',
code:`def can_partition(a, k):
    if sum(a) % k: return False            #@check
    target = sum(a) // k
    dp = [0] + [-1]*((1 << len(a)) - 1)    #@start
    for mask in range(1 << len(a)):
        if dp[mask] < 0: continue
        for i, x in enumerate(a):
            if not mask >> i & 1 and dp[mask] + x <= target:
                dp[mask | 1 << i] = (dp[mask] + x) % target   #@set
    return dp[-1] == 0                     #@end`,
trace(s,{nums:a,k}){const sum=a.reduce((x,y)=>x+y,0);if(sum%k){s('check',`Sum ${sum} is not divisible by ${k}: False.`,[A(a)]);return;}const T=sum/k,dp=Array(1<<a.length).fill(-1);dp[0]=0;const bin=m=>m.toString(2).padStart(a.length,'0');const v=m=>[A(a,{hit:a.map((_,i)=>m>>i&1?i:-1)}),G([dp.map(x=>x<0?'·':x)],{cols:dp.map((_,i)=>bin(i)),cur:[0,m]})];s('start',`Each bucket must reach ${T}.`,v(0));for(let m=0;m<dp.length;m++){if(dp[m]<0)continue;a.forEach((x,i)=>{if(!(m>>i&1)&&dp[m]+x<=T&&dp[m|1<<i]<0){const n=(dp[m]+x)%T;dp[m|1<<i]=n;s('set',`Add ${x} to mask ${bin(m)}.`,v(m|1<<i),{},[`Bucket has ${dp[m]}, add ${x}. New fill?`,[`${n}`,`${dp[m]+x+1}`],0]);}});}s('end',dp.at(-1)===0?'All items used and the last bucket is complete: True.':'Not possible: False.',v(dp.length-1));}},
{title:'Walkthrough: visit all nodes (hard)',intro:'BFS over states (node, visitedMask). Start from every node at once.',inputs:{},
code:`def shortest_path(graph):
    n = len(graph); full = (1 << n) - 1
    q = deque((i, 1 << i, 0) for i in range(n)); seen = ...   #@start
    while q:
        u, mask, d = q.popleft()           #@pop
        if mask == full: return d          #@found
        for v in graph[u]:
            state = (v, mask | 1 << v)
            if state not in seen:
                seen.add(state); q.append((*state, d+1))      #@push`,
trace(s){const nodes={0:[210,40],1:[80,160],2:[210,170],3:[340,160]},E=[['0','1'],['0','2'],['0','3']],g=[[1,2,3],[0],[0],[0]];const q=[1,2,3,0].map(i=>[i,1<<i,0]),seen=new Set(q.map(x=>x[0]+','+x[1])),bin=m=>m.toString(2).padStart(4,'0');let level=-1;const v=u=>[N(nodes,E,{cur:u!=null?[String(u)]:[]})];s('start','A star: node 0 in the middle. Every node is a possible start.',v());while(q.length){const [u,m,d]=q.shift();if(m===15){s('found',`All visited in ${d} moves.`,v(u),{mask:bin(m),moves:d});return;}if(d>level){level=d;s('pop',`Now exploring states at distance ${d}.`,v(u),{node:u,mask:bin(m)},d?['Can all 4 nodes be visited in this many moves?',['Yes','Not yet'],d>=4?0:1]:null);}for(const x of g[u]){const k=x+','+(m|1<<x);if(!seen.has(k)){seen.add(k);q.push([x,m|1<<x,d+1]);s('push',`Move ${u} → ${x}: mask ${bin(m|1<<x)}.`,v(x),{moves:d+1});}}}}}]}
//== 27_trie
{brute:['Compare the prefix with every word (n words)',n=>n*5,'Walk the trie (prefix of 5)',n=>5],
drive:{intro:'Insert words and decide, letter by letter, whether a new node is needed.',hint:'Reuse the node if this exact prefix already exists.',
init:()=>({w:['to','tea','ten'],i:0,j:0,have:[]}),view:t=>[S('inserting',[t.w[t.i]]),S('existing prefixes',t.have)],ask:t=>`Prefix "${t.w[t.i].slice(0,t.j+1)}"`,actions:()=>['Create a node','Reuse a node'],
right:t=>t.have.includes(t.w[t.i].slice(0,t.j+1))?1:0,go:t=>{const p=t.w[t.i].slice(0,t.j+1);if(!t.have.includes(p))t.have.push(p);if(++t.j>=t.w[t.i].length){t.j=0;t.i++;}return 'Right.';},done:t=>t.i>=t.w.length?'3 words stored in '+t.have.length+' nodes.':''},
first:{title:'Walkthrough: insert and search',inputs:{words:'cat,car,do',query:'ca'},check:v=>/^[a-z]{1,4}(,[a-z]{1,4}){0,3}$/.test(v.words)&&/^[a-z]{1,4}$/.test(v.query)?'':'Up to 4 lowercase words of up to 4 letters.',
trace(s,{words,query}){const W=words.split(','),all=[...new Set(W.flatMap(w=>[...w].map((_,i)=>w.slice(0,i+1))))],pos={'':[210,25,'•']};for(let d=1;d<=4;d++){const L=all.filter(p=>p.length===d).sort();L.forEach((p,i)=>pos[p]=[(i+.5)/L.length*420,25+d*55,p.at(-1)]);}const nodes={'':pos['']},edges=[],ends=[];const v=c=>[N(nodes,edges,{cur:[c],hit:ends})];
for(const w of W){let at='';for(let i=0;i<w.length;i++){const nx=w.slice(0,i+1),nw=!nodes[nx];if(nw){nodes[nx]=pos[nx];edges.push([at,nx]);}at=nx;s(nw?'make':'walk',nw?`"${w}": create ${w[i]}.`:`"${w}": reuse ${w[i]}.`,v(at),{},['New node needed?',['Yes','No, reuse'],nw?0:1]);}ends.push(at);s('end',`End mark on "${w}".`,v(at));}
let at='';for(let i=0;i<query.length;i++){const nx=query.slice(0,i+1);if(!nodes[nx]){s('ans',`No "${query[i]}" here: False.`,v(at));return;}at=nx;s('find',`Follow ${query[i]}.`,v(at));}const ok=ends.includes(at);s('ans',ok?`"${query}" is a stored word: True.`:`"${query}" is only a prefix: False.`,v(at),{},['Does search return True?',['True','False'],ok?0:1]);}},
walks:[
{title:'Walkthrough: search with wildcard (medium)',intro:'A dot matches any letter, so try every child.',inputs:{pattern:'.at'},check:v=>/^[a-z.]{1,3}$/.test(v.pattern)?'':'1 to 3 lowercase letters or dots.',
code:`def search(node, word, i=0):
    if i == len(word): return '$' in node  #@end
    ch = word[i]
    if ch == '.':
        return any(search(child, word, i+1)
                   for k, child in node.items() if k != '$')   #@any
    if ch not in node: return False        #@miss
    return search(node[ch], word, i+1)     #@step`,
trace(s,{pattern:p}){const words=['bad','dad','mat'],nodes={'':[210,25,'•']},edges=[],ends=[];words.forEach((w,k)=>{for(let i=1;i<=3;i++){const q=w.slice(0,i);nodes[q]=[70+k*140,25+i*60,w[i-1]];edges.push([w.slice(0,i-1),q]);}ends.push(w);});const v=c=>[S('stored',words),N(nodes,edges,{cur:[c],hit:ends})];
const found=(function go(at,i){if(i===p.length){const ok=ends.includes(at);s('end',ok?`"${at}" is a word and matches.`:`"${at}" is not a whole word.`,v(at),{},['Is this a full match?',['Yes','No'],ok?0:1]);return ok;}if(p[i]==='.'){s('any','Dot: try each child in turn.',v(at));return words.map(w=>w.slice(0,i+1)).filter((q,k,a)=>nodes[q]&&q.startsWith(at)&&a.indexOf(q)===k).some(q=>go(q,i+1));}const n=at+p[i];if(!nodes[n]){s('miss',`No "${p[i]}" below "${at||'root'}".`,v(at),{},[`Is there a child "${p[i]}" here?`,['Yes','No'],1]);return false;}s('step',`Follow "${p[i]}".`,v(n),{},[`Is there a child "${p[i]}" here?`,['Yes','No'],0]);return go(n,i+1);})('',0);s('end',`search("${p}") returns ${found?'True':'False'}.`,v(''));}},
{title:'Walkthrough: word search II (hard)',intro:'DFS on the board and walk the trie together. No trie child means stop at once.',inputs:{},
code:`def dfs(r, c, node):
    ch = board[r][c]
    if ch not in node: return              #@prune
    nxt = node[ch]                         #@step
    if '$' in nxt: found.add(nxt.pop('$')) #@found
    board[r][c] = '#'
    for nr, nc in neighbours(r, c): dfs(nr, nc, nxt)
    board[r][c] = ch                       #@back`,
trace(s){const b=[['o','a'],['e','t']],words=['oat','ate','tea'],pre=new Set(words.flatMap(w=>[...w].map((_,i)=>w.slice(0,i+1)))),found=[];const v=(c,p)=>[G(b,{cur:c,hit:p}),S('looking for',words),S('found',found)];const adj=(r,c)=>[[r+1,c],[r-1,c],[r,c+1],[r,c-1]].filter(([x,y])=>b[x]?.[y]);
for(let r=0;r<2;r++)for(let c=0;c<2;c++)(function go(r,c,w,path){const x=w+b[r][c];if(path.some(p=>p[0]===r&&p[1]===c))return;const ok=pre.has(x),q=[`Is "${x}" the start of some word?`,['Yes, go on','No, stop'],ok?0:1];if(!ok){s('prune',`No word starts with "${x}".`,v([r,c],path),{},q);return;}const np=[...path,[r,c]];s('step',`"${x}" is a live prefix.`,v([r,c],np),{},q);if(words.includes(x)&&!found.includes(x)){found.push(x);s('found',`Found "${x}".`,v([r,c],np));}adj(r,c).forEach(([a,d])=>go(a,d,x,np));})(r,c,'',[]);s('back',`Found: ${found.join(', ')||'nothing'}.`,v(null,[]));}}]}

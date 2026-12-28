//== 19_graph_shortest_path
{title:'Shortest Path (Dijkstra)',
story:'Water flows out from your house along pipes of different lengths. The first time it reaches a place, that is the shortest way there.',
idea:'Always expand the <strong>closest unfinished node</strong> (min-heap). Offer its neighbours a cheaper distance. Works only with non-negative weights.',
clues:['weighted graph','minimum cost or time','signal reaches all nodes'],
demo:'Shortest distance from A to everyone.',
code:`def dijkstra(g, src):
    dist = {src: 0}; heap = [(0, src)]     #@start
    while heap:
        d, u = heappop(heap)               #@pop
        if d > dist[u]: continue           #@stale
        for v, w in g[u]:
            if d + w < dist.get(v, inf):
                dist[v] = d + w            #@relax
                heappush(heap, (d + w, v))
    return dist                            #@end`,
trace(s){const nodes={A:[40,95],B:[160,35],C:[160,160],D:[290,95],E:[385,95]},edges=[['A','B',4],['A','C',1],['C','B',2],['B','D',1],['C','D',5],['D','E',3]];const dist={A:0},h=[[0,'A']],done=[];
const v=(cur,eh=[])=>[N(nodes,edges,{directed:true,cur:cur?[cur]:[],done,eh,sub:Object.fromEntries(Object.keys(nodes).map(k=>[k,dist[k]??'∞']))}),S('heap',[...h].sort((a,b)=>a[0]-b[0]).map(x=>`${x[1]}:${x[0]}`))];
s('start','Distance to A is 0, everything else unknown.',v());
while(h.length){h.sort((a,b)=>a[0]-b[0]);const [d,u]=h.shift();if(d>dist[u]){s('stale',`Old entry ${u}:${d}. We already know better, skip.`,v(u),{},['Do we use this entry?',['Yes','No, outdated'],1]);continue;}
const others=Object.keys(nodes).find(k=>k!==u&&!done.includes(k));s('pop',`Closest unfinished node is ${u} at ${d}. It is now final.`,v(u),{},others?['Which node is finalised next?',[u,others],0]:null);done.push(u);
for(const [a,b,w] of edges)if(a===u){const better=d+w<(dist[b]??1e9),old=dist[b]??'∞';if(better){dist[b]=d+w;h.push([d+w,b]);}s(better?'relax':'pop',`${u} → ${b}: ${d} + ${w} = ${d+w} against ${old}.`,v(u,[u+'-'+b]),{},[`Update ${b}?`,['Yes','No'],better?0:1]);}}
s('end','Heap empty: all distances are final.',v());},
cost:'O((V + E) log V).',
traps:['Negative weights need Bellman-Ford.','Skip stale heap entries.','Limited number of stops: use Bellman-Ford by rounds.'],
quiz:[['Cheapest flight with positive prices.',true,'Dijkstra.'],['Fewest moves, every move costs 1.',false,'Plain BFS.'],['Time for a signal to reach all servers.',true,'Max of the shortest distances.'],['Cheapest way to connect all cities.',false,'Minimum spanning tree.']],
recall:[['Why is the popped node final?','Every other path goes through something already farther away.'],['Stale entry test?','d > dist[u]']]}
//== 20_minimum_spanning_tree
{title:'Minimum Spanning Tree',
story:'Lay cable so every village is connected, using the least cable. A second route between two connected villages is wasted money.',
idea:'<strong>Kruskal:</strong> sort edges by cost, take each one unless it joins two nodes already connected (union find). Stop after V−1 edges.',
clues:['connect all points','minimum total cost','network design'],
demo:'Connect all five towns as cheaply as possible.',
code:`def kruskal(n, edges):
    edges.sort(key=lambda e: e[2])         #@sort
    total = used = 0
    for a, b, w in edges:
        if find(a) != find(b):
            union(a, b)                    #@take
            total += w; used += 1
        else:
            pass                           # cycle  #@skip
    return total if used == n - 1 else -1  #@end`,
trace(s){const nodes={A:[50,40],B:[210,30],C:[370,50],D:[110,170],E:[300,165]},edges=[['A','B',4],['A','D',2],['B','D',3],['B','C',6],['B','E',5],['C','E',1],['D','E',7]];const E=[...edges].sort((a,b)=>a[2]-b[2]),p={},eh=[];const find=x=>p[x]?find(p[x]):x;let total=0;
const v=cur=>[N(nodes,edges,{eh,cur})];
s('sort','Order: '+E.map(e=>e[0]+e[1]+'='+e[2]).join(', '),v(),{total});
for(const [a,b,w] of E){if(eh.length===4)break;const ra=find(a),rb=find(b);if(ra!==rb){p[ra]=rb;eh.push(a+'-'+b);total+=w;s('take',`Take ${a}-${b} (cost ${w}).`,v([a,b]),{total},[`Edge ${a}-${b}: take it?`,['Take','Skip'],0]);}else s('skip',`${a} and ${b} are already connected. Skip.`,v([a,b]),{total},[`Edge ${a}-${b}: take it?`,['Take','Skip'],1]);}
s('end',`4 edges connect 5 towns. Total cost ${total}.`,v(),{total});},
cost:'O(E log E).',
traps:['An MST has exactly V−1 edges.','If fewer are taken, the graph is disconnected.','Dense graphs (all point pairs): Prim is often better.'],
quiz:[['Cheapest way to wire all buildings.',true,'MST.'],['Cheapest route from A to B.',false,'Shortest path.'],['Supply water with wells or pipes.',true,'Add a virtual source node.'],['Course ordering.',false,'Topological sort.']],
recall:[['Kruskal vs Prim?','Kruskal sorts all edges; Prim grows one tree with a heap.'],['How to detect a cycle?','Both ends have the same union-find root.']]}
//== 21_dp_1d
{title:'Dynamic Programming: 1D',
story:'Climbing stairs, someone asks how many ways to reach step 10. If you already wrote the answers for steps 9 and 8 on the wall, just add them.',
idea:'Define <strong>dp[i]</strong> in one sentence. Find how it is built from earlier entries. Fill from small to big.',
clues:['number of ways','maximum or minimum with choices','answer for n depends on smaller n'],
demo:'House Robber: you cannot rob neighbours. Houses: <code>[2,7,9,3,1]</code>.',
code:`def rob(a):
    dp = [0] * len(a)
    for i, x in enumerate(a):
        skip = dp[i-1] if i >= 1 else 0
        take = x + (dp[i-2] if i >= 2 else 0)   #@think
        dp[i] = max(skip, take)            #@write
    return dp[-1]                          #@end`,
trace(s){const a=[2,7,9,3,1],dp=a.map(()=>'·');const v=i=>[A(a,{p:{house:i}}),A(dp,{p:{i},hit:i>0?[i-1]:[]})];
a.forEach((x,i)=>{const skip=i>0?dp[i-1]:0,take=x+(i>1?dp[i-2]:0);s('think',`House ${i}: skip gives ${skip}, rob gives ${take}.`,v(i));dp[i]=Math.max(skip,take);s('write',`Keep the better one: dp[${i}] = ${dp[i]}.`,v(i),{},i?['Which is better here?',['Rob it','Skip it'],take>=skip?0:1]:null);});
s('end',`Best loot: ${dp.at(-1)}.`,[A(a),A(dp,{hit:[4]})]);},
cost:'O(n) time, O(n) space, reducible to two variables.',
traps:['Write the meaning of dp[i] before any code.','Get base cases right.','Circular houses: solve twice, without first or without last.'],
quiz:[['Ways to decode a digit string.',true,'Depends on i-1 and i-2.'],['List all decodings.',false,'Backtracking.'],['Fewest coins for an amount.',true,'dp over amounts.'],['Sum of a range, many queries.',false,'Prefix sum.']],
recall:[['Four steps of DP?','State, transition, base case, order.'],['Memo vs table?','Top-down recursion with cache, or bottom-up loop.']]}
//== 22_dp_2d
{title:'Dynamic Programming: 2D',
story:'Comparing two words, you fill a table: one word down the side, one across. Each box answers the question for the two beginnings so far.',
idea:'<strong>dp[i][j]</strong> = answer for the first i characters of one and first j of the other. Match: diagonal + 1. No match: best of up or left.',
clues:['two strings or sequences','grid paths','edit, match, common'],
demo:'Longest common subsequence of <code>abcde</code> and <code>ace</code>.',
code:`def lcs(x, y):
    dp = [[0]*(len(y)+1) for _ in range(len(x)+1)]   #@start
    for i in range(1, len(x)+1):
        for j in range(1, len(y)+1):
            if x[i-1] == y[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1            #@match
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])   #@miss
    return dp[-1][-1]                      #@end`,
trace(s){const x='abcde',y='ace',dp=Array.from({length:6},()=>Array(4).fill(0));const v=(cur,hit=[])=>[G(dp,{cur,hit,rows:['∅',...x],cols:['∅',...y]})];
s('start','Row 0 and column 0 are zero: nothing matches an empty string.',v());
for(let i=1;i<=5;i++)for(let j=1;j<=3;j++){const m=x[i-1]===y[j-1];dp[i][j]=m?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);s(m?'match':'miss',`"${x[i-1]}" vs "${y[j-1]}": ${m?'match, diagonal + 1':'no match, best of up and left'} = ${dp[i][j]}.`,v([i,j],m?[[i-1,j-1]]:[[i-1,j],[i,j-1]]),{},['Where does this box look?',['Diagonal','Up and left'],m?0:1]);}
s('end',`Length of LCS: ${dp[5][3]}.`,v([5,3]));},
cost:'O(m × n) time and space, reducible to one row.',
traps:['The table is one bigger than the strings.','<code>[[0]*n]*m</code> copies the same row. Use a comprehension.','Subsequence is not substring.'],
quiz:[['Minimum edits to turn one word into another.',true,'Classic 2D DP.'],['Longest substring without repeats.',false,'Sliding window.'],['Unique paths in a grid.',true,'dp[r][c] = up + left.'],['Is a string a palindrome?',false,'Two pointers.']],
recall:[['Meaning of dp[i][j]?','Answer for prefixes of length i and j.'],['On a match?','1 + diagonal.']]}
//== 23_dp_knapsack
{title:'Dynamic Programming: Knapsack',
story:'A bag holds a limited weight. For every object you decide once: take it or leave it.',
idea:'<strong>dp[s]</strong> says whether sum s can be made. For each number, update from high to low so it is used only once.',
clues:['pick a subset','reach a target sum','capacity or budget'],
demo:'Can some of <code>[2,3,7]</code> make 10?',
code:`def subset_sum(nums, target):
    dp = [True] + [False]*target           #@start
    for x in nums:                         #@item
        for s in range(target, x-1, -1):
            if dp[s-x]:
                dp[s] = True               #@set
    return dp[target]                      #@end`,
trace(s){const nums=[2,3,7],T=10,dp=Array(T+1).fill(false);dp[0]=true;const v=(cur,from)=>[G([dp.map(b=>b?'✓':'·')],{cols:dp.map((_,i)=>i),cur:cur!=null?[0,cur]:null,hit:from!=null?[[0,from]]:[]})];
s('start','Only sum 0 is possible with nothing.',v());
for(const x of nums){s('item',`Now consider ${x}. Go from ${T} down to ${x}.`,v(),{x});for(let t=T;t>=x;t--)if(dp[t-x]&&!dp[t]){dp[t]=true;s('set',`${t-x} was possible, so ${t-x} + ${x} = ${t} is possible.`,v(t,t-x),{x},[`With ${x}, which new sum opens up next?`,[`${t}`,`${t+1<=T&&!dp[t+1]?t+1:t-1}`],0]);}}
s('end',`Can we make ${T}? ${dp[T]?'Yes (3 + 7).':'No.'}`,v(T));},
cost:'O(n × target) time, O(target) space.',
traps:['0/1 knapsack loops downward. Unlimited items loop upward.','Equal partition: odd total is immediately False.'],
quiz:[['Split an array into two equal sums.',true,'Target is total / 2.'],['Coins unlimited, fewest coins.',true,'Unbounded knapsack.'],['Pick any fraction of items.',false,'Greedy by value per weight.'],['Longest increasing run.',false,'One scan.']],
recall:[['Why loop backwards?','So the same item is not counted twice.'],['State for two limits?','dp[zeros][ones].']]}
//== 24_dp_interval
{title:'Dynamic Programming: Interval',
story:'To know if a long word reads the same backwards, check the two ends, then ask about the shorter middle, which you already solved.',
idea:'<strong>dp[i][j]</strong> is about the slice from i to j. Solve <strong>short slices first</strong>, then longer ones use them.',
clues:['substring or subarray [i..j]','palindrome','merge or burst in some order'],
demo:'Longest palindromic subsequence of <code>bbab</code>.',
code:`def lps(s):
    n = len(s)
    dp = [[0]*n for _ in range(n)]
    for i in range(n): dp[i][i] = 1        #@base
    for length in range(2, n+1):
        for i in range(n-length+1):
            j = i + length - 1
            if s[i] == s[j]:
                dp[i][j] = dp[i+1][j-1] + 2        #@match
            else:
                dp[i][j] = max(dp[i+1][j], dp[i][j-1])   #@miss
    return dp[0][n-1]                      #@end`,
trace(s){const w='bbab',n=4,dp=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:0));const v=(cur,hit=[])=>[A([...w],{hit:cur?[cur[0],cur[1]]:[]}),G(dp,{cur,hit,rows:[...w],cols:[...w]})];
s('base','Every single letter is a palindrome of length 1.',v());
for(let L=2;L<=n;L++)for(let i=0;i+L<=n;i++){const j=i+L-1,m=w[i]===w[j];dp[i][j]=m?dp[i+1][j-1]+2:Math.max(dp[i+1][j],dp[i][j-1]);s(m?'match':'miss',`Slice "${w.slice(i,j+1)}": ends ${w[i]} and ${w[j]} ${m?'match':'differ'}, value ${dp[i][j]}.`,v([i,j],m?[[i+1,j-1]]:[[i+1,j],[i,j-1]]),{length:L},['Do the two ends match?',['Yes','No'],m?0:1]);}
s('end',`Answer: ${dp[0][n-1]} ("bbb").`,v([0,n-1]));},
cost:'O(n²) time and space (O(n³) when trying every split point).',
traps:['Loop by length, not by i.','Burst Balloons: choose the LAST balloon to burst, not the first.'],
quiz:[['Minimum cost to merge adjacent stones.',true,'Interval DP.'],['Merge overlapping meetings.',false,'Sort and merge.'],['Longest palindromic substring.',true,'Interval DP or expand from centre.'],['Two-sum.',false,'Hash map.']],
recall:[['Fill order?','Short intervals first.'],['State?','Left and right ends.']]}
//== 25_dp_tree
{title:'Dynamic Programming: Tree',
story:'A manager asks each team lead for two numbers: the best if the lead comes to the party, and the best if they stay home.',
idea:'Do <strong>post-order DFS</strong>. Each node returns a small tuple of best answers; the parent combines its children.',
clues:['optimise over a tree','no two adjacent nodes','cover or monitor all nodes'],
demo:'House Robber III: no parent and child together.',
code:`def rob(node):                    # returns (take, skip)
    if not node: return 0, 0
    l, r = rob(node.left), rob(node.right)
    take = node.val + l[1] + r[1]          #@calc
    skip = max(l) + max(r)
    return take, skip                      #@ret

answer = max(rob(root))                    #@end`,
trace(s){const val={a:3,b:4,c:5,d:1,e:3,f:1},nodes={a:[210,30,3],b:[110,110,4],c:[310,110,5],d:[60,195,1],e:[160,195,3],f:[360,195,1]},edges=[['a','b'],['a','c'],['b','d'],['b','e'],['c','f']],kids={a:['b','c'],b:['d','e'],c:['f']};const sub={},done=[];
const v=(c)=>[N(nodes,edges,{cur:c?[c]:[],done,sub})];
function go(k){let t=val[k],sk=0;for(const c of kids[k]||[]){const [x,y]=go(c);t+=y;sk+=Math.max(x,y);}s('calc',`Node ${val[k]}: take = ${t}, skip = ${sk}.`,v(k),{take:t,skip:sk},kids[k]?['Is taking this node better than skipping it?',['Take is bigger','Skip is bigger'],t>sk?0:1]:null);sub[k]=`${t}/${sk}`;done.push(k);s('ret','Send both numbers up to the parent.',v(k),{returns:[t,sk]});return [t,sk];}
const r=go('a');s('end',`Best at the root: ${Math.max(...r)}.`,v());},
cost:'O(n) time, O(height) stack.',
traps:['Return both states; one number loses information.','Skipping a node does not force taking its children.'],
quiz:[['Cameras needed to watch every tree node.',true,'States per node.'],['Level order printing.',false,'BFS.'],['Diameter of a tree.',true,'Return height, combine at node.'],['Search a value in a BST.',false,'Walk down.']],
recall:[['Traversal order?','Post-order: children first.'],['What does skip add?','max of each child\'s two states.']]}
//== 26_dp_bitmask
{title:'Dynamic Programming: Bitmask',
story:'A checklist of cities written as a row of ticks. "10110" tells you exactly which places you have already visited.',
idea:'With n up to about 20, store the <strong>set of used items as bits</strong> of an integer. dp[mask][last] = best cost so far.',
clues:['n ≤ 20','visit all, assign all','order matters and subsets repeat'],
demo:'Cheapest path from city 0 that visits all 3 cities.',
code:`def tsp(d):
    n = len(d)
    dp = {(1, 0): 0}                       #@start
    for mask in range(1, 1 << n):
        for u in range(n):
            if (mask, u) not in dp: continue
            for v in range(n):
                if not mask >> v & 1:
                    key = (mask | 1 << v, v)
                    cost = dp[mask, u] + d[u][v]
                    if cost < dp.get(key, inf):
                        dp[key] = cost     #@upd
    return min(dp.get(((1 << n) - 1, v), inf) for v in range(n))   #@end`,
trace(s){const d=[[0,4,1],[4,0,2],[1,2,0]],n=3,dp={'1,0':0};const names=['001','011','101','111'],masks=[1,3,5,7];const v=(cur)=>[G(d,{rows:['0','1','2'],cols:['0','1','2']}),G(masks.map(m=>[0,1,2].map(u=>dp[m+','+u]??'·')),{rows:names,cols:['at 0','at 1','at 2'],cur})];
s('start','Visited = {0}, standing at 0, cost 0. Top table is distance.',v([0,0]));
for(let m=1;m<8;m++)for(let u=0;u<n;u++){if(dp[m+','+u]==null)continue;for(let x=0;x<n;x++)if(!(m>>x&1)){const nm=m|1<<x,c=dp[m+','+u]+d[u][x],k=nm+','+x;if(c<(dp[k]??1e9)){dp[k]=c;s('upd',`From city ${u} go to ${x}: cost ${c}.`,v([masks.indexOf(nm),x]),{mask:nm.toString(2).padStart(3,'0')},['Which mask do we reach?',[nm.toString(2).padStart(3,'0'),m.toString(2).padStart(3,'0')],0]);}}}
s('end',`Best full tour: ${Math.min(dp['7,1'],dp['7,2'])}.`,v());},
cost:'O(n² · 2ⁿ) time, O(n · 2ⁿ) space.',
traps:['Only for small n.','Test a bit with <code>mask >> v & 1</code>.','Start mask already includes the start city.'],
quiz:[['Assign 15 jobs to 15 workers at least cost.',true,'Mask of used jobs.'],['Visit all nodes, n = 100000.',false,'2ⁿ is impossible.'],['Split into k equal-sum groups, n ≤ 16.',true,'Mask of used numbers.'],['Range minimum queries.',false,'Segment tree.']],
recall:[['Add item v?','mask | (1 << v)'],['Why is last city needed?','The next cost depends on where you stand.']]}
//== 27_trie
{title:'Trie (Prefix Tree)',
story:'A dictionary with thumb tabs inside thumb tabs: c, then ca, then cat. Words that start alike share the same path.',
idea:'Each node is one letter. <strong>Walk letter by letter</strong>, create missing nodes, and mark where a word ends.',
clues:['prefix, autocomplete','many words to search','word search on a board'],
demo:'Insert "cat", "car", "do", then search "ca".',
code:`def insert(root, word):
    node = root
    for ch in word:
        if ch not in node:
            node[ch] = {}                  #@make
        node = node[ch]                    #@walk
    node['$'] = True                       #@end

def search(root, word):
    node = root
    for ch in word:
        if ch not in node: return False
        node = node[ch]                    #@find
    return '$' in node                     #@ans`,
trace(s){const pos={c:[130,100],ca:[130,175],cat:[70,250],car:[190,250],d:[300,100],do:[300,175]};const nodes={'':[215,30,'•']},edges=[],ends=[];
const v=c=>[N(nodes,edges,{cur:[c],hit:ends})];
for(const w of ['cat','car','do']){let at='';for(let i=0;i<w.length;i++){const nx=w.slice(0,i+1),isNew=!nodes[nx];if(isNew){nodes[nx]=[...pos[nx],w[i]];edges.push([at,nx]);}at=nx;s(isNew?'make':'walk',isNew?`"${w}": create node ${w[i]}.`:`"${w}": ${w[i]} already exists, share it.`,v(at),{},['Do we need a new node?',['Yes','No, reuse'],isNew?0:1]);}ends.push(at);s('end',`Mark the end of "${w}" (green).`,v(at));}
s('find','Search "ca": follow c.',v('c'));s('find','Then a.',v('ca'));s('ans','"ca" is a prefix but not a marked word: False.',v('ca'),{},['Does search("ca") return True?',['True','False'],1]);},
cost:'O(L) per word of length L.',
traps:['search and startsWith differ only by the end mark.','Wildcard "." means try every child.'],
quiz:[['Autocomplete suggestions.',true,'Prefix walking.'],['Is one word in a fixed list?',false,'A set.'],['Find many words in a letter board.',true,'Trie prunes dead paths.'],['Find anagrams.',false,'Count letters.']],
recall:[['What does $ mean?','A word ends here.'],['Trie vs hash set?','Trie answers prefix questions.']]}

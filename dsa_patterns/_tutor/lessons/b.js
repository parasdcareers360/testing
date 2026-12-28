//== 10_backtracking_subsets
{title:'Backtracking: Subsets',
story:'Packing a bag: for each item you say yes or no. To see every possible bag, you put an item in, explore, then take it out and explore again.',
idea:'<strong>Choose, explore, un-choose.</strong> The same path list is reused, so always undo your choice.',
clues:['all subsets, combinations, permutations','generate every possible','small n (around 20 or less)'],
demo:'All subsets of <code>[1,2,3]</code>.',
code:`def subsets(a):
    out, path = [], []
    def dfs(i):
        out.append(path[:])                #@record
        for j in range(i, len(a)):
            path.append(a[j])              #@choose
            dfs(j + 1)
            path.pop()                     #@undo
    dfs(0)
    return out                             #@end`,
trace(s){const a=[1,2,3],out=[],path=[];const v=j=>[A(a,{p:j==null?{}:{j}}),S('path',path),S('collected',out.map(x=>'['+x+']'))];
(function dfs(i){out.push([...path]);s('record',`Save a copy of [${path}].`,v());
for(let j=i;j<a.length;j++){path.push(a[j]);s('choose',`Choose ${a[j]}.`,v(j));dfs(j+1);const x=path.pop();s('undo',`Un-choose ${x} to try the next option.`,v(j),{},['This branch is fully explored. What now?',[`Remove ${x}`,'Clear the whole path'],0]);}})(0);
s('end',`${out.length} subsets, which is 2³.`,v());},
cost:'O(n · 2ⁿ) time, O(n) stack besides the output.',
traps:['Append <code>path[:]</code>, not <code>path</code>.','Pass <code>j + 1</code>, not <code>i + 1</code>.','With duplicates, sort and skip <code>j > i and a[j] == a[j-1]</code>.'],
quiz:[['Print every combination that sums to target.',true,'Need all solutions.'],['Count the ways to climb n stairs.',false,'Only the count: DP.'],['All orderings of the letters.',true,'Permutations.'],['Largest number in an array.',false,'One scan.']],
recall:[['Three words of backtracking?','Choose, explore, un-choose.'],['How do combinations avoid repeats?','Only pick items after the current index.']]}
//== 11_modified_binary_search
{title:'Modified Binary Search',
story:'Guess a number from 1 to 100. You say 50, I say higher. Half the numbers are gone with one question. Now the twist: the shelf of numbers has been rotated.',
idea:'Binary search works whenever one check lets you <strong>throw away half</strong>. In a rotated sorted array, at least one half is still sorted. Ask if the target lies in it.',
clues:['sorted or rotated sorted','find first or last position','minimum value that works','O(log n) required'],
demo:'Find <code>0</code> in the rotated array <code>[4,5,6,7,0,1,2]</code>.',
code:`def search(a, t):
    l, r = 0, len(a) - 1                   #@start
    while l <= r:
        m = (l + r) // 2                   #@mid
        if a[m] == t: return m             #@found
        if a[l] <= a[m]:                   # left half sorted
            if a[l] <= t < a[m]: r = m - 1     #@ll
            else: l = m + 1                    #@lr
        else:                              # right half sorted
            if a[m] < t <= a[r]: l = m + 1     #@rr
            else: r = m - 1                    #@rl
    return -1                              #@none`,
trace(s){const a=[4,5,6,7,0,1,2],t=0;let l=0,r=6;const v=m=>[A(a,{p:{L:l,mid:m,R:r},dim:a.map((_,i)=>i).filter(i=>i<l||i>r)})];
s('start',`Target is ${t}.`,v());
while(l<=r){const m=(l+r)>>1;s('mid',`Middle value is ${a[m]}.`,v(m));
if(a[m]===t){s('found',`Found ${t} at index ${m}.`,[A(a,{hit:[m]})],{},['Is the middle our target?',['Yes','No'],0]);return;}
let tag,say,go;if(a[l]<=a[m]){go=a[l]<=t&&t<a[m]?0:1;say=`Left half ${a[l]}..${a[m]} is sorted. ${t} is ${go?'not ':''}inside it.`;tag=go?'lr':'ll';}else{go=a[m]<t&&t<=a[r]?1:0;say=`Right half ${a[m]}..${a[r]} is sorted. ${t} is ${go?'':'not '}inside it.`;tag=go?'rr':'rl';}
if(go)l=m+1;else r=m-1;s(tag,say,v(),{},['Which half do we keep?',['Left half','Right half'],go]);}},
cost:'O(log n) time, O(1) space.',
traps:['Use <code>l <= r</code> here so a single item is checked.','Use <code><=</code> in <code>a[l] <= a[m]</code> for two-item ranges.','Duplicates can break the sorted-half test.'],
quiz:[['Find the first bad version.',true,'Good...good, bad...bad is monotonic.'],['Find a value in an unsorted list once.',false,'Linear scan.'],['Smallest ship capacity to deliver in D days.',true,'Binary search on the answer.'],['All pairs with a given difference.',false,'Two pointers or hashing.']],
recall:[['What does binary search really need?','A test that rules out one side.'],['Which half is sorted?','Left if a[l] <= a[m], else right.']],
more:['Binary Search (LeetCode 704)','Search in Rotated Sorted Array (33)','Median of Two Sorted Arrays (4)']}
//== 12_bit_manipulation
{title:'Bit Manipulation',
story:'A row of light switches. XOR is "flip the switch". Flip the same switch twice and it is as if nothing happened.',
idea:'<strong>x ^ x = 0</strong> and <strong>x ^ 0 = x</strong>, in any order. XOR everything and pairs cancel, leaving the lonely number.',
clues:['appears once while others appear twice','O(1) space on integers','power of two, set bits'],
demo:'Find the single number in <code>[4,1,2,1,2]</code>. Watch the bits.',
code:`def single(nums):
    acc = 0                                #@start
    for x in nums:
        acc ^= x                           #@xor
    return acc                             #@end`,
trace(s){const a=[4,1,2,1,2];let acc=0;const bits=n=>n.toString(2).padStart(3,'0').split('');const v=(i,x)=>[A(a,{p:{x:i}}),G([bits(acc)].concat(x==null?[]:[bits(x)]),{rows:x==null?['acc']:['acc','x'],cols:['4','2','1']})];
s('start','acc starts at 0.',v(-1),{acc});
a.forEach((x,i)=>{const nx=acc^x;const wrong=nx===(acc|x)?(acc+x+1):(acc|x);acc=nx;s('xor',`XOR with ${x}. acc is now ${acc}.`,v(i,x),{acc},[`acc is ${nx^x}. What is acc ^ ${x}?`,[String(nx),String(wrong)],0]);});
s('end',`Pairs cancelled. Answer: ${acc}.`,v(-1),{acc});},
cost:'O(n) time, O(1) space.',
traps:['Brackets: <code>(x & 1) == 0</code>.','Lowest set bit is <code>x & -x</code>.','Python integers are unlimited; mask with <code>0xFFFFFFFF</code> for 32-bit problems.'],
quiz:[['Every element appears twice except one.',true,'XOR cancels pairs.'],['Find the median.',false,'Sorting or heaps.'],['Count the 1 bits in a number.',true,'n & (n-1) removes one bit.'],['Longest common prefix of strings.',false,'Trie or scan.']],
recall:[['What does n & (n-1) do?','Clears the lowest 1 bit.'],['Test bit i?','(n >> i) & 1']]}
//== 13_top_k_elements
{title:'Top K Elements',
story:'A podium has only k places. A new athlete only needs to beat the weakest person on the podium.',
idea:'Keep a <strong>min-heap of size k</strong>. The weakest of the best sits on top. Push, and if size passes k, pop.',
clues:['k largest, smallest, most frequent','kth element','closest k points'],
demo:'Find the 3rd largest in <code>[3,2,1,5,6,4]</code>.',
code:`def kth_largest(nums, k):
    heap = []                              #@start
    for x in nums:
        heappush(heap, x)                  #@push
        if len(heap) > k:
            heappop(heap)                  #@pop
    return heap[0]                         #@end`,
trace(s){const a=[3,2,1,5,6,4],h=[];const v=i=>[A(a,{p:{x:i}}),S('min-heap (smallest first)',h)];
s('start','Empty podium with 3 places.',v(-1));
a.forEach((x,i)=>{h.push(x);h.sort((p,q)=>p-q);s('push',`Add ${x}.`,v(i));if(h.length>3){const min=h[0],max=h.at(-1);h.shift();s('pop',`Too many. Remove the smallest, ${min}.`,v(i),{},['Size is 4. Who leaves?',[`${min}`,`${max}`],0]);}});
s('end',`Top of heap is the answer: ${h[0]}.`,v(-1));},
cost:'O(n log k) time, O(k) space.',
traps:['k largest uses a MIN-heap.','For k smallest, push negatives.','Top frequent: count first, then heap.'],
quiz:[['Top 10 search terms from a huge log.',true,'Count, then heap of size 10.'],['Sort everything.',false,'Just sort.'],['K points closest to the origin.',true,'Heap of size k.'],['Is there a cycle?',false,'Fast and slow.']],
recall:[['Why min-heap for largest?','You need quick access to the one to evict.'],['Beats sorting when?','k is much smaller than n, or data streams in.']]}
//== 14_k_way_merge
{title:'K-way Merge',
story:'Three queues, each already sorted by height. To make one line, you only compare the three people at the front.',
idea:'Put the <strong>first item of each list</strong> in a min-heap. Pop the smallest, then push the next item from that same list.',
clues:['k sorted lists or arrays','sorted matrix','smallest range across lists'],
demo:'Merge three sorted lists.',
code:`def merge_k(lists):
    heap = [(l[0], i, 0) for i, l in enumerate(lists) if l]   #@start
    heapify(heap)
    out = []
    while heap:
        val, i, j = heappop(heap)          #@pop
        out.append(val)
        if j + 1 < len(lists[i]):
            heappush(heap, (lists[i][j + 1], i, j + 1))   #@push
    return out                             #@end`,
trace(s){const L=[[1,4,7],[2,5,8],[3,6,9]],h=L.map((l,i)=>[l[0],i,0]),out=[];const v=()=>[...L.map((l,i)=>A(l,{hit:h.filter(x=>x[1]===i).map(x=>x[2])})),S('heap fronts',h.map(x=>`${x[0]} (list ${x[1]})`)),S('out',out)];
s('start','Only the front of each list enters the heap.',v());
while(h.length){h.sort((a,b)=>a[0]-b[0]);const [val,i,j]=h.shift();out.push(val);s('pop',`Smallest front is ${val}, from list ${i}.`,v(),{},out.length<4?['Which value comes out next?',[String(val),String(h[0][0])],0]:null);
if(j+1<L[i].length){h.push([L[i][j+1],i,j+1]);s('push',`List ${i} sends its next value, ${L[i][j+1]}.`,v(),{},out.length<4?['Which list supplies the next item?',[`List ${i}`,`List ${(i+1)%3}`],0]:null);}}
s('end','All lists drained, output is sorted.',v());},
cost:'O(N log k) for N total items, O(k) heap.',
traps:['Put the list index in the tuple so ties never compare nodes.','Skip empty lists.'],
quiz:[['Merge k sorted log files by time.',true,'Classic.'],['Merge two sorted arrays.',false,'Two pointers is enough.'],['Kth smallest in a row-sorted matrix.',true,'Rows are sorted lists.'],['Sort unsorted numbers.',false,'Plain sort.']],
recall:[['Heap size?','At most k.'],['Why include indices?','To know where the next item comes from.']]}
//== 15_greedy
{title:'Greedy',
story:'Crossing a river on stepping stones: you only keep track of the farthest stone you can reach so far.',
idea:'Make the <strong>best local choice</strong> and never undo it. Use it only when you can argue the local choice never hurts.',
clues:['minimum or maximum count','can you reach','a natural order (earliest end, cheapest)'],
demo:'Jump Game: can you reach the end of <code>[2,3,1,1,4]</code>?',
code:`def can_jump(a):
    reach = 0                              #@start
    for i, x in enumerate(a):
        if i > reach: return False         #@stuck
        reach = max(reach, i + x)          #@grow
    return True                            #@end`,
trace(s){const a=[2,3,1,1,4];let reach=0;const v=i=>[A(a,{p:{i},hit:a.map((_,k)=>k).filter(k=>k<=reach)})];
s('start','We can reach index 0.',v(-1),{reach});
a.forEach((x,i)=>{const n=Math.max(reach,i+x),grew=n>reach;reach=n;s('grow',`From index ${i} you can jump up to ${i+x}. Farthest reach: ${reach}.`,v(i),{reach},['Does the farthest reach grow here?',['Yes','No'],grew?0:1]);});
s('end','The end is inside our reach: True.',v(-1),{reach});},
cost:'O(n) time, O(1) space (O(n log n) if sorting first).',
traps:['Greedy is not always right: coins [1,3,4] for 6 breaks it.','For interval scheduling sort by END.'],
quiz:[['Most non-overlapping meetings.',true,'Earliest end first.'],['Fewest coins with arbitrary values.',false,'DP.'],['Can a car complete the gas circuit?',true,'Gas Station greedy.'],['0/1 knapsack.',false,'DP.']],
recall:[['How to justify greedy?','Exchange argument: swapping in the greedy choice never makes things worse.'],['When to doubt it?','When an early choice can block a better later one.']]}
//== 16_grid_traversal
{title:'Grid Traversal',
story:'You pour paint on one square. It spreads to the neighbours that match, then to their neighbours.',
idea:'A grid is a graph: each cell has 4 neighbours. Scan all cells; each unvisited land cell starts a <strong>DFS that sinks the whole island</strong>.',
clues:['grid or matrix of cells','connected region','islands, flood fill'],
demo:'Count the islands. 1 is land.',
code:`def islands(g):
    count = 0                              #@start
    def sink(r, c):
        if 0 <= r < len(g) and 0 <= c < len(g[0]) and g[r][c] == 1:
            g[r][c] = 0                    #@sink
            for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                sink(r + dr, c + dc)
    for r in range(len(g)):
        for c in range(len(g[0])):
            if g[r][c] == 1:
                count += 1                 #@new
                sink(r, c)
    return count                           #@end`,
trace(s){const g=[[1,1,0,0],[1,0,0,1],[0,0,1,1],[1,0,0,0]],seen=[];let count=0;const v=cur=>[G(g,{cur,hit:seen})];
s('start','Scan row by row.',v(),{count});
const sink=(r,c)=>{if(g[r]?.[c]!==1)return;g[r][c]=0;seen.push([r,c]);s('sink',`Sink (${r},${c}) so it is not counted again.`,v([r,c]),{count});[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>sink(r+a,c+b));};
for(let r=0;r<4;r++)for(let c=0;c<4;c++)if(g[r][c]===1){count++;s('new',`Fresh land at (${r},${c}). Island number ${count}.`,v([r,c]),{count},['This land was not visited. What happens?',['New island','Same island as before'],0]);sink(r,c);}
s('end',`Total islands: ${count}.`,v(),{count});},
cost:'O(rows × cols) time and worst-case stack.',
traps:['Check bounds before reading the cell.','Mark visited when you arrive.','Huge grids can exceed Python recursion depth: use a stack.'],
quiz:[['Area of the largest island.',true,'DFS returns size.'],['Spiral order of a matrix.',false,'Index simulation.'],['Fill a region with a new colour.',true,'Flood fill.'],['Count paths moving only right and down.',false,'2D DP.']],
recall:[['The 4 directions?','(1,0), (-1,0), (0,1), (0,-1)'],['Do diagonals connect?','Only if the problem says so.']]}
//== 17_topological_sort
{title:'Topological Sort',
story:'Getting dressed: socks before shoes, shirt before jacket. Do anything that has nothing waiting before it.',
idea:'<strong>Kahn\'s method:</strong> count incoming edges. Take any node with 0, remove its arrows, repeat. If some node never reaches 0, there is a cycle.',
clues:['prerequisites','build order, dependencies','detect cycle in a directed graph'],
demo:'Courses: an arrow a → b means finish a before b.',
code:`def order(n, pre):
    g, indeg = build(n, pre)
    q = deque(i for i in range(n) if indeg[i] == 0)   #@start
    out = []
    while q:
        u = q.popleft()                    #@take
        out.append(u)
        for v in g[u]:
            indeg[v] -= 1                  #@drop
            if indeg[v] == 0: q.append(v)  #@ready
    return out if len(out) == n else []    #@end`,
trace(s){const nodes={A:[50,40],B:[50,150],C:[190,95],D:[320,40],E:[320,150]},edges=[['A','C'],['B','C'],['C','D'],['C','E'],['B','E']];const deg={A:0,B:0,C:0,D:0,E:0};edges.forEach(e=>deg[e[1]]++);
const q=['A','B'],out=[];const v=cur=>[N(nodes,edges,{directed:true,cur:cur?[cur]:[],done:out,sub:Object.fromEntries(Object.entries(deg).map(([k,d])=>[k,'in '+d]))}),S('ready queue',q),S('order',out)];
s('start','A and B have no prerequisites.',v());
while(q.length){const u=q.shift();out.push(u);s('take',`Take ${u}.`,v(u));
for(const [a,b] of edges)if(a===u){deg[b]--;s('drop',`Removing ${u} → ${b}. ${b} now waits for ${deg[b]}.`,v(u),{},[`Is ${b} ready after this?`,['Yes','No'],deg[b]===0?0:1]);if(!deg[b]){q.push(b);s('ready',`${b} joins the queue.`,v(u));}}}
s('end',`All ${out.length} courses ordered: ${out.join(' → ')}.`,v());},
cost:'O(V + E) time and space.',
traps:['Edge direction: [a, b] usually means b before a.','Check the length to detect a cycle.','Several valid orders may exist.'],
quiz:[['Can all courses be finished?',true,'Cycle detection.'],['Shortest route between cities.',false,'Shortest path.'],['Order letters of an alien alphabet.',true,'Alien Dictionary.'],['Group friends into circles.',false,'Union find.']],
recall:[['What is indegree?','Number of arrows coming in.'],['Sign of a cycle?','Output shorter than n.']]}
//== 18_union_find
{title:'Union Find',
story:'Each friend group picks a leader. Two people are in the same group if following "who is your leader" ends at the same person.',
idea:'<strong>find</strong> walks up to the root (and shortens the path). <strong>union</strong> hangs one root under the other. If both roots are already equal, that edge makes a cycle.',
clues:['connected components','merge groups','redundant edge, cycle in undirected graph'],
demo:'Add edges one by one and catch the redundant one.',
code:`def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]      # shortcut
        x = parent[x]
    return x

for a, b in edges:
    ra, rb = find(a), find(b)              #@find
    if ra == rb:
        print("redundant", a, b)           #@cycle
    else:
        parent[ra] = rb                    #@union`,
trace(s){const nodes={1:[60,40],2:[160,40],3:[260,40],4:[360,40],5:[210,130]},E=[['1','2'],['3','4'],['2','4'],['1','3'],['4','5']];const p={1:'1',2:'2',3:'3',4:'4',5:'5'},used=[];const find=x=>p[x]===x?x:find(p[x]);
const v=(cur,eh=[])=>[N(nodes,used,{cur,eh}),S('parent',Object.entries(p).map(([k,x])=>`${k}→${x}`))];
for(const [a,b] of E){const ra=find(a),rb=find(b);s('find',`Edge ${a}-${b}: root of ${a} is ${ra}, root of ${b} is ${rb}.`,v([a,b]));
if(ra===rb)s('cycle',`Same root, already connected. ${a}-${b} is redundant.`,v([a,b]),{},['Will this edge merge two groups?',['Yes','No, redundant'],1]);
else{p[ra]=rb;used.push([a,b]);s('union',`Hang root ${ra} under root ${rb}.`,v([ra,rb],[a+'-'+b]),{},['Will this edge merge two groups?',['Yes','No, redundant'],0]);}}},
cost:'Almost O(1) per operation with path compression and union by size.',
traps:['Union the ROOTS, not the nodes.','Initialise parent[i] = i.','Count components: start at n, subtract 1 per real union.'],
quiz:[['Edges arrive one at a time; are u and v connected?',true,'Dynamic connectivity.'],['Shortest path length.',false,'BFS or Dijkstra.'],['Merge accounts sharing an email.',true,'Group merging.'],['Order tasks by dependency.',false,'Topological sort.']],
recall:[['Two operations?','find and union.'],['Path compression?','Point nodes closer to the root while searching.']]}

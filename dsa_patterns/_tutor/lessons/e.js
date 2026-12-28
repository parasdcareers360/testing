//== 36_backtracking_pruning
{title:'Backtracking with Pruning',
story:'Placing queens on a board: the moment two attack each other, you do not fill the rest of the board. You step back at once.',
idea:'Backtracking plus an early <strong>validity check</strong>. Keep sets of used columns and diagonals so the check is O(1).',
clues:['place items under rules','sudoku, n-queens','find one or all valid layouts'],
demo:'Place 4 queens, one per row.',
code:`def place(r):
    if r == n: return True                 #@done
    for c in range(n):
        if c in cols or r-c in d1 or r+c in d2:
            continue                       #@prune
        add(r, c)                          #@put
        if place(r+1): return True
        remove(r, c)                       #@undo
    return False`,
trace(s){const b=Array.from({length:4},()=>Array(4).fill('')),q=[];const v=(cur)=>[G(b,{cur})];
function go(r){if(r===4){s('done','All four queens are safe.',v());return true;}
for(let c=0;c<4;c++){const bad=q.some((x,i)=>x===c||Math.abs(x-c)===r-i),ask=['Is this square safe?',['Safe','Attacked'],bad?1:0];if(bad){s('prune',`Row ${r}, column ${c} is attacked. Skip.`,v([r,c]),{},ask);continue;}
b[r][c]='♛';q.push(c);s('put',`Row ${r}: queen at column ${c}.`,v([r,c]),{},ask);if(go(r+1))return true;b[r][c]='';q.pop();s('undo',`Dead end below. Remove the queen at row ${r}, column ${c}.`,v([r,c]));}
return false;}
go(0);},
cost:'Exponential in the worst case; pruning removes most branches.',
traps:['Undo every set you added to.','Diagonals: r−c and r+c.','Sudoku: try the cell with fewest options first.'],
quiz:[['Solve a sudoku.',true,'Rules let us prune.'],['Shortest path in a maze.',false,'BFS.'],['All valid parentheses strings.',true,'Prune when closes exceed opens.'],['Maximum subarray.',false,'Kadane.']],
recall:[['Where to check validity?','Before recursing.'],['Same diagonal?','Equal r−c, or equal r+c.']]}
//== 37_greedy_heap
{title:'Greedy with a Heap',
story:'A meeting room manager only asks one question: which room frees up first? If it is free, reuse it, otherwise open a new one.',
idea:'Sort by time, and keep a <strong>min-heap</strong> of what is busy. The heap hands you the best candidate for each greedy choice.',
clues:['minimum rooms or machines','always pick the current best','choices change over time'],
demo:'Meeting rooms for <code>[0,30] [5,10] [15,20] [25,35]</code>.',
code:`def rooms(meetings):
    meetings.sort()                        #@sort
    ends = []
    for s, e in meetings:
        if ends and ends[0] <= s:
            heapreplace(ends, e)           #@reuse
        else:
            heappush(ends, e)              #@open
    return len(ends)                       #@end`,
trace(s){const m=[[0,30],[5,10],[15,20],[25,35]],h=[];const v=i=>[I(m,{cur:i,max:35}),S('room end times (earliest first)',h)];
s('sort','Meetings sorted by start.',v());
m.forEach(([a,e],i)=>{const free=h.length&&h[0]<=a,ask=i?[`Meeting starts at ${a}. Earliest room frees at ${h[0]}.`,['Reuse it','Open a new room'],free?0:1]:null;if(free){h.shift();}h.push(e);h.sort((x,y)=>x-y);s(free?'reuse':'open',free?'Reuse the room that freed up.':'No room is free: open one.',v(i),{rooms:h.length},ask);});
s('end',`Rooms needed: ${h.length}.`,v());},
cost:'O(n log n).',
traps:['Sort by start first.','A meeting ending at t frees the room for one starting at t.'],
quiz:[['Minimum platforms for trains.',true,'Same as rooms.'],['Reorder letters so no two match.',true,'Max-heap by count.'],['Count subarrays with sum k.',false,'Prefix sum.'],['0/1 knapsack.',false,'DP.']],
recall:[['What sits on top?','The room that frees earliest.'],['Answer?','Heap size at the end.']],
more:['Task Scheduler (621)','Reorganize String (767)','Course Schedule III (630)']}
//== 38_graph_coloring
{title:'Graph Coloring',
story:'Seat guests at two tables so that no two who argue sit together. Seat one, then their rivals must go to the other table.',
idea:'Colour a node, give all neighbours the <strong>opposite colour</strong> with BFS. A neighbour with the same colour means the graph is not bipartite.',
clues:['split into two groups','no two adjacent alike','conflicts, dislikes'],
demo:'Can this graph be split into two teams?',
code:`def bipartite(g):
    color = {}
    for s in g:
        if s in color: continue
        color[s] = 0; q = deque([s])       #@start
        while q:
            u = q.popleft()                #@pop
            for v in g[u]:
                if v not in color:
                    color[v] = 1 - color[u]; q.append(v)   #@paint
                elif color[v] == color[u]:
                    return False           #@bad
    return True                            #@end`,
trace(s){const nodes={A:[60,95],B:[170,30],C:[170,160],D:[290,95],E:[385,95]},edges=[['A','B'],['A','C'],['B','D'],['C','D'],['D','E'],['B','C']];const col={A:0},q=['A'];const v=(cur,eh=[])=>[N(nodes,edges,{cur:cur?[cur]:[],eh,done:Object.keys(col).filter(k=>col[k]===0),hit:Object.keys(col).filter(k=>col[k]===1),sub:Object.fromEntries(Object.entries(col).map(([k,c])=>[k,c?'green':'blue']))}),S('queue',q)];
s('start','Paint A blue.',v('A'));
while(q.length){const u=q.shift();s('pop',`Look at the neighbours of ${u}.`,v(u));for(const [a,b] of edges){const n=a===u?b:b===u?a:null;if(!n)continue;
if(col[n]==null){col[n]=1-col[u];q.push(n);s('paint',`${n} gets the other colour.`,v(u,[a+'-'+b]),{},[`Which colour for ${n}?`,['Blue','Green'],col[n]]);}
else if(col[n]===col[u]){s('bad',`${u} and ${n} are neighbours with the same colour. Not bipartite (odd cycle).`,v(u,[a+'-'+b]),{},['Can two teams still work?',['Yes','No'],1]);return;}}}
s('end','No conflicts: it is bipartite.',v());},
cost:'O(V + E).',
traps:['Loop over all nodes: the graph may be disconnected.','Three or more colours is much harder (backtracking).'],
quiz:[['Split people who dislike each other into 2 groups.',true,'Bipartite check.'],['Shortest weighted path.',false,'Dijkstra.'],['Does the graph have an odd cycle?',true,'Same test.'],['Count connected groups.',false,'DFS or union find.']],
recall:[['When is a graph bipartite?','It has no odd-length cycle.'],['Flip a colour?','1 - color']],
more:['Is Graph Bipartite? (785)','Possible Bipartition (886)','Flower Planting With No Adjacent (1042)']}
//== 39_randomized_algorithms
{title:'Randomized Algorithms',
story:'A raffle where ticket holders with more tickets should win more often: lay all tickets on a line and throw a dart.',
idea:'For weights, build <strong>running totals</strong>, pick a random number up to the total, then binary search. For a stream of unknown length, use reservoir sampling.',
clues:['random pick with probability','stream of unknown length','shuffle fairly'],
demo:'Weighted pick with weights <code>[1,3,2]</code>. Here the dart values are fixed so you can predict.',
code:`pre = list(accumulate(w))                  #@build

def pick():
    x = random.randint(1, pre[-1])         #@dart
    return bisect_left(pre, x)             #@find`,
trace(s){const w=[1,3,2],pre=[1,4,6];const v=(h=[])=>[A(w,{hit:h}),S('running totals',pre),G([[0,1,1,1,2,2]],{cols:[1,2,3,4,5,6],cur:v.x?[0,v.x-1]:null})];
s('build','Index 0 owns 1 ticket, index 1 owns 3, index 2 owns 2.',v());
for(const x of [1,3,6,5]){v.x=x;s('dart',`The dart lands on ticket ${x}.`,v());const i=pre.findIndex(p=>p>=x);s('find',`First total ≥ ${x} belongs to index ${i}.`,v([i]),{},[`Ticket ${x} belongs to which index?`,['0','1','2'],i]);}},
cost:'O(n) setup, O(log n) per pick.',
traps:['Use integers 1..total with bisect_left.','Reservoir: replace with probability 1/i.','Test with many runs and compare frequencies.'],
quiz:[['Pick a random node from a list of unknown length.',true,'Reservoir sampling.'],['Pick server in proportion to capacity.',true,'Prefix + binary search.'],['Find the maximum.',false,'Scan.'],['Sort data.',false,'Sort.']],
recall:[['Fisher-Yates?','Swap position i with a random position from i to the end.'],['Reservoir rule?','Keep the i-th item with probability 1/i.']]}
//== 40_design_simulation
{title:'Design and Simulation',
story:'A small desk holds only two books. When a third arrives, the one you have not touched for longest goes back to the shelf.',
idea:'List the operations and their required speed, then <strong>combine structures</strong>. LRU = hash map (find) + linked order (recency).',
clues:['design a class','O(1) get and put','implement a system'],
demo:'LRU cache with capacity 2.',
code:`class LRU:
    def get(self, k):
        if k not in self.d: return -1      #@miss
        self.d.move_to_end(k)              #@touch
        return self.d[k]
    def put(self, k, v):
        self.d[k] = v                      #@put
        self.d.move_to_end(k)
        if len(self.d) > self.cap:
            self.d.popitem(last=False)     #@evict`,
trace(s){let d=[];const v=op=>[S('operation',[op]),S('cache (oldest → newest)',d.map(x=>x[0]+':'+x[1]))];
const put=(k,val)=>{d=d.filter(x=>x[0]!==k);d.push([k,val]);s('put',`put(${k}, ${val})`,v(`put(${k},${val})`));if(d.length>2){const old=d[0],nw=d.at(-1);d.shift();s('evict',`Over capacity. Evict key ${old[0]}.`,v('evict'),{},['Which key is thrown out?',[`${old[0]}`,`${nw[0]}`],0]);}};
const get=k=>{const i=d.findIndex(x=>x[0]===k);if(i<0){s('miss',`get(${k}) returns -1.`,v(`get(${k})`),{},[`What does get(${k}) return?`,['-1','A stored value'],0]);return;}const [x]=d.splice(i,1);d.push(x);s('touch',`get(${k}) returns ${x[1]} and makes ${k} newest.`,v(`get(${k})`),{},[`What does get(${k}) return?`,['-1',`${x[1]}`],1]);};
put(1,10);put(2,20);get(1);put(3,30);get(2);put(4,40);get(1);get(3);},
cost:'O(1) per operation, O(capacity) space.',
traps:['get also counts as use.','Updating a key must refresh it.','Be ready to build it with a doubly linked list without OrderedDict.'],
quiz:[['Stack that returns the minimum in O(1).',true,'Design with a second stack.'],['Count islands.',false,'Grid DFS.'],['Least frequently used cache.',true,'Maps of frequency buckets.'],['Two-sum.',false,'Hash map.']],
recall:[['LRU parts?','Hash map + doubly linked list.'],['First step in design?','List operations and complexity targets.']]}
//== 41_math_number_theory
{title:'Math and Number Theory',
story:'Crossing out: take 2 and cross out every second number, take 3 and cross out every third. Whatever survives is prime.',
idea:'Look for a <strong>mathematical shortcut</strong>: the sieve for primes, repeated squaring for powers, gcd by remainders.',
clues:['primes, divisors, gcd','very large exponent','count digits'],
demo:'Count primes below 30.',
code:`def count_primes(n):
    is_p = [True]*n; is_p[0:2] = [False]*2     #@start
    for p in range(2, int(n**0.5)+1):
        if is_p[p]:                        #@prime
            for m in range(p*p, n, p):
                is_p[m] = False            #@cross
    return sum(is_p)                       #@end`,
trace(s){const n=30,P=Array(n).fill(true);P[0]=P[1]=false;const out=[];const v=cur=>[G([0,1,2].map(r=>Array.from({length:10},(_,c)=>r*10+c)),{cur:cur?[cur/10|0,cur%10]:null,dim:[...Array(n).keys()].filter(i=>!P[i]).map(i=>[i/10|0,i%10])})];
s('start','0 and 1 are not prime.',v());
for(let p=2;p*p<n;p++){s('prime',P[p]?`${p} survived, so it is prime.`:`${p} is crossed out. Skip it.`,v(p),{},[`Is ${p} prime?`,['Yes','No'],P[p]?0:1]);if(P[p]){for(let m=p*p;m<n;m+=p)P[m]=false;s('cross',`Cross multiples of ${p}, starting at ${p*p}.`,v(p));}}
s('end',`Primes below ${n}: ${P.filter(Boolean).length}.`,v(),{primes:[...P.keys()].filter(i=>P[i])});},
cost:'Sieve O(n log log n).',
traps:['Start crossing at p·p.','Only loop p up to √n.','pow(x, -n) = 1 / pow(x, n).'],
quiz:[['Count primes below a million.',true,'Sieve.'],['x to the power one billion.',true,'Fast exponent.'],['Longest palindrome.',false,'DP or centres.'],['Shortest path.',false,'Graph search.']],
recall:[['gcd step?','gcd(a, b) = gcd(b, a % b)'],['Fast power idea?','Square the base, halve the exponent.']]}
//== 42_hashmap_hashset
{title:'HashMap and HashSet',
story:'A coat check: you hand over a ticket and get your coat at once, without searching the whole rack.',
idea:'Trade memory for speed. Before adding the current item, ask: <strong>have I already seen what I need?</strong>',
clues:['have I seen this','count frequency','pair or complement','group by key'],
demo:'Two Sum: find indices adding to 9 in <code>[3,5,11,2,7]</code>.',
code:`def two_sum(a, t):
    seen = {}                              #@start
    for i, x in enumerate(a):
        if t - x in seen:                  #@ask
            return [seen[t - x], i]        #@found
        seen[x] = i                        #@store`,
trace(s){const a=[3,5,11,2,7],seen=new Map();const v=i=>[A(a,{p:{i}}),S('seen value → index',[...seen].map(([k,x])=>`${k}→${x}`))];
s('start','The map is empty.',v(-1));
for(let i=0;i<a.length;i++){const x=a[i],need=9-x,h=seen.has(need);s('ask',`${x} needs ${need}. Have we seen it?`,v(i),{need},['Is it in the map?',['Yes','No'],h?0:1]);if(h){s('found',`Yes. Answer [${seen.get(need)}, ${i}].`,[A(a,{hit:[seen.get(need),i]})]);return;}seen.set(x,i);s('store',`Not yet. Store ${x}.`,v(i));}},
cost:'O(n) average time, O(n) space.',
traps:['Check before storing, so an item does not pair with itself.','Keys must be immutable (use tuples).','Longest consecutive: only start counting when x−1 is missing.'],
quiz:[['Group anagrams.',true,'Sorted word as key.'],['Kth largest.',false,'Heap.'],['First non-repeating character.',true,'Count frequencies.'],['Range sums with updates.',false,'Fenwick tree.']],
recall:[['Set or map?','Set for existence, map for extra info.'],['Average lookup?','O(1).']]}
//== 43_multi_source_bfs
{title:'Multi-source BFS',
story:'Several fires start at once. Each minute, every fire spreads to its neighbours together.',
idea:'Put <strong>all sources in the queue first</strong>. BFS then grows from all of them together, so each cell is reached by its nearest source.',
clues:['distance to nearest X','spreading every minute','many starting points'],
demo:'Rotting oranges: 2 rotten, 1 fresh, 0 empty.',
code:`def rot(g):
    q = deque(all_rotten_cells)            #@start
    mins = 0
    while q and fresh:
        for _ in range(len(q)):
            r, c = q.popleft()
            for nr, nc in neighbours(r, c):
                if g[nr][nc] == 1:
                    g[nr][nc] = 2; fresh -= 1; q.append((nr, nc))
        mins += 1                          #@minute
    return mins if not fresh else -1       #@end`,
trace(s){const g=[[2,1,1,0],[1,1,1,1],[0,1,1,1],[1,1,1,2]];let q=[[0,0],[3,3]],mins=0;const count=()=>g.flat().filter(x=>x===1).length;const v=()=>[G(g,{hit:g.flatMap((r,i)=>r.map((x,j)=>x===2?[i,j]:null)).filter(Boolean)})];
s('start','Both rotten oranges start in the queue.',v(),{mins,fresh:count()});
while(q.length&&count()){const nx=[];for(const [r,c] of q)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(g[r+a]?.[c+b]===1){g[r+a][c+b]=2;nx.push([r+a,c+b]);}q=nx;mins++;s('minute',`Minute ${mins}: ${nx.length} orange(s) turned.`,v(),{mins,fresh:count()},['How many fresh ones rot this minute?',[String(nx.length),String(nx.length+2)],0]);}
s('end',`All rotten after ${mins} minutes.`,v(),{mins});},
cost:'O(rows × cols).',
traps:['Do not run BFS once per source.','Mark when pushing, not when popping.','Return -1 if fresh ones remain.'],
quiz:[['Distance of each cell to the nearest 0.',true,'All zeros are sources.'],['Count islands.',false,'DFS is enough.'],['Time for infection to reach all.',true,'Levels are minutes.'],['Cheapest weighted route.',false,'Dijkstra.']],
recall:[['Trick?','Seed the queue with every source.'],['What is one BFS level?','One unit of time.']]}
//== 44_heuristic_search
{title:'Heuristic Search (A*)',
story:'Walking to a tower you can see, you try roads that head toward it first, but remember how far you have already walked.',
idea:'Priority = <strong>f = g + h</strong>: steps taken plus an optimistic guess of steps left. If h never overestimates, the answer is still shortest.',
clues:['grid or puzzle shortest path','known goal','large search space'],
demo:'Go from top-left to bottom-right. # is a wall. Moves are up, down, left, right.',
code:`def astar(grid, start, goal):
    h = lambda p: abs(p[0]-goal[0]) + abs(p[1]-goal[1])
    heap = [(h(start), 0, start)]; best = {start: 0}   #@start
    while heap:
        f, g, p = heappop(heap)            #@pop
        if p == goal: return g             #@goal
        for n in neighbours(p):
            if g + 1 < best.get(n, inf):
                best[n] = g + 1
                heappush(heap, (g + 1 + h(n), g + 1, n))   #@push
    return -1`,
trace(s){const W=['....','.##.','....','.#..'],g=W.map(r=>[...r].map(x=>x==='#'?'#':'')),best={'0,0':0},h=(r,c)=>6-r-c;const heap=[[6,0,0,0]],seen=[];
const v=cur=>[G(g,{cur,hit:seen}),S('heap f(cell)',heap.map(x=>`${x[0]} (${x[2]},${x[3]})`))];
s('start','Each visited cell shows g + h.',v([0,0]));
while(heap.length){heap.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);const [f,d,r,c]=heap.shift();g[r][c]=`${d}+${h(r,c)}`;seen.push([r,c]);s('pop',`Expand (${r},${c}) with f = ${f}.`,v([r,c]),{g:d,h:h(r,c)},d?[`Cell (${r},${c}) is ${d} steps from the start. What is its f = g + h?`,[`${f}`,`${f+2}`],0]:null);
if(r===3&&c===3){s('goal',`Goal reached in ${d} steps.`,v([r,c]));return;}
for(const [a,b] of [[1,0],[0,1],[-1,0],[0,-1]]){const x=r+a,y=c+b;if(W[x]?.[y]==='.'&&d+1<(best[x+','+y]??1e9)){best[x+','+y]=d+1;heap.push([d+1+h(x,y),d+1,x,y]);}}s('push','Push better neighbours with their f.',v([r,c]));}},
cost:'O(E log V) worst case, usually explores far less than Dijkstra.',
traps:['h must not overestimate.','Use Chebyshev distance when diagonal moves are allowed (LeetCode 1091).','With h = 0, A* becomes Dijkstra.'],
quiz:[['Shortest route on a map with a known destination.',true,'A* with distance heuristic.'],['Distances to every node.',false,'Dijkstra or BFS.'],['Sliding puzzle minimum moves.',true,'Manhattan heuristic.'],['Sort numbers.',false,'Sort.']],
recall:[['f, g, h?','total estimate, cost so far, guess to go.'],['Admissible?','Never overestimates.']],
more:['Sliding Puzzle (773)','Minimum Knight Moves (1197)']}

//== 02_sliding_window
{title:'Sliding Window',
story:'You watch cars through a train window. When the train moves, you do not look at the whole view again. One thing leaves on the left, one new thing enters on the right.',
idea:'Keep a window over neighbouring items. <strong>Expand</strong> on the right, <strong>shrink</strong> on the left only when the window breaks a rule. Update the answer instead of recounting it.',
clues:['contiguous subarray or substring','longest or shortest with a condition','window of size k'],
demo:'Longest substring without repeating characters in <code>abcabcbb</code>.',
code:`def longest(s):
    seen, l, best = set(), 0, 0            #@start
    for r, ch in enumerate(s):
        while ch in seen:                  #@clash
            seen.remove(s[l]); l += 1      #@shrink
        seen.add(ch)                       #@add
        best = max(best, r - l + 1)        #@best
    return best                            #@end`,
trace(s){const a=[...'abcabcbb'];let l=0,best=0;const seen=new Set();const v=r=>[A(a,{p:{L:l,R:r},dim:a.map((_,i)=>i).filter(i=>i<l||i>r)}),S('in window',[...seen])];
s('start','The window is empty.',v(-1),{best});
a.forEach((c,r)=>{s('clash',`R reaches "${c}". Is it already inside the window?`,v(r),{best});
let first=true;while(seen.has(c)){const out=a[l];seen.delete(out);l++;s('shrink',`"${c}" is repeated, so remove "${out}" from the left.`,v(r),{best},first?['What now?',['Add it','Shrink from the left'],1]:null);first=false;}
seen.add(c);s('add',`Add "${c}". The window has no repeats.`,v(r),{best},first?['What now?',['Add it','Shrink from the left'],0]:null);
best=Math.max(best,r-l+1);s('best',`Window length ${r-l+1}. Best is ${best}.`,v(r),{best});});
s('end',`Answer: ${best}.`,v(a.length-1),{best});},
cost:'O(n) time, because L and R only move forward. O(k) space for what is inside the window.',
traps:['Shrink with <code>while</code>, not <code>if</code>.','Window length is <code>r - l + 1</code>.','Sum windows break with negative numbers. Use prefix sums there.'],
quiz:[['Longest substring with at most 2 distinct letters.',true,'Contiguous, longest, with a rule.'],['Longest subsequence that is increasing.',false,'A subsequence can skip items. That is DP.'],['Maximum average of k neighbouring numbers.',true,'Fixed size window.'],['Count subarrays with sum k, negatives allowed.',false,'Shrinking is not predictable. Use prefix sum with a hash map.']],
recall:[['When do you shrink?','When the window breaks the rule (or, for shortest, while it still satisfies it).'],['Why is it O(n) despite the inner loop?','Each item enters once and leaves at most once.']]}
//== 03_fast_slow_pointers
{title:'Fast and Slow Pointers',
story:'Two runners on a track. If the track is a loop, the faster runner must lap the slower one. If it is a straight road, the faster one simply reaches the end.',
idea:'Move <strong>slow</strong> by 1 and <strong>fast</strong> by 2. They meet only if there is a cycle. To find where the cycle starts, restart one pointer at the head and move both by 1.',
clues:['linked list cycle','middle of the list','sequence that repeats','O(1) extra space'],
demo:'Find where the cycle starts. The last node points back to node 3.',
code:`def cycle_start(head):
    slow = fast = head                     #@start
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next   #@move
        if slow is fast:                   #@meet
            p = head                       #@reset
            while p is not slow:
                p, slow = p.next, slow.next      #@walk
            return p                       #@found
    return None`,
trace(s){const nodes={1:[30,80],2:[95,80],3:[160,80],4:[230,30],5:[320,30],6:[320,130],7:[230,130]},edges=[[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,3]].map(e=>e.map(String));
const nx=Object.fromEntries(edges);let slow='1',fast='1';
const v=(o={})=>[N(nodes,edges,{directed:true,cur:[fast],done:[slow],...o}),S('pointers',[`slow (filled) at ${slow}`,`fast (orange ring) at ${fast}`])];
s('start','Both start at the head.',v());
let n=0;do{slow=nx[slow];fast=nx[nx[fast]];n++;s('move',`slow takes 1 step, fast takes 2.`,v(),{steps:n},['After this move, will they meet?',['Yes','No'],slow===fast?0:1]);}while(slow!==fast);
s('meet',`They met at node ${slow}. So there IS a cycle.`,v());
let p='1';s('reset','Put pointer p at the head. Now both move 1 step at a time.',v({hit:[p]}),{p});
while(p!==slow){p=nx[p];slow=nx[slow];s('walk','One step each.',[N(nodes,edges,{directed:true,hit:[p],done:[slow]})],{p,slow},['Where do p and slow meet?',['Not yet','They meet now'],p===slow?1:0]);}
s('found',`The cycle starts at node ${p}.`,[N(nodes,edges,{directed:true,hit:[p]})]);},
cost:'O(n) time, O(1) space.',
traps:['Check <code>fast and fast.next</code> before jumping.','The meeting node is usually NOT the cycle start.','Compare nodes with <code>is</code>, not values.'],
quiz:[['Does this linked list contain a loop? Use constant memory.',true,'Classic Floyd cycle detection.'],['Does this array contain two equal numbers? Any memory allowed.',false,'A set is simpler.'],['Does repeatedly summing squared digits end at 1?',true,'Happy Number is a sequence that may loop.'],['Reverse a linked list.',false,'That is pointer re-linking, pattern 06.']],
recall:[['Why must they meet inside a loop?','Fast gains exactly one node per turn, so the gap shrinks to zero.'],['How do you find the middle?','When fast reaches the end, slow is at the middle.']]}
//== 04_merge_intervals
{title:'Merge Intervals',
story:'Your calendar has meetings that overlap. To see when you are busy, you sort them by start time and glue the overlapping ones together.',
idea:'<strong>Sort by start.</strong> Then each interval can only overlap the last merged block: if it starts before that block ends, extend it, else open a new block.',
clues:['intervals, meetings, ranges','overlap','free time or rooms'],
demo:'Merge <code>[1,3] [2,6] [8,10] [9,12] [15,18]</code>.',
code:`def merge(intervals):
    intervals.sort()                       #@sort
    out = [intervals[0]]                   #@first
    for s, e in intervals[1:]:
        if s <= out[-1][1]:                #@look
            out[-1][1] = max(out[-1][1], e)    #@ext
        else:
            out.append([s, e])             #@new
    return out                             #@end`,
trace(s){const x=[[1,3],[2,6],[8,10],[9,12],[15,18]],out=[[...x[0]]];const v=i=>[I(x,{cur:i,max:18,label:'sorted input'}),I(out,{max:18,label:'merged'})];
s('sort','Intervals are sorted by start.',v());s('first','The first interval opens a block.',v(0));
for(let i=1;i<x.length;i++){const [a,b]=x[i],end=out.at(-1)[1],ov=a<=end;s('look',`Next is [${a},${b}]. The last block ends at ${end}.`,v(i));
if(ov){out.at(-1)[1]=Math.max(end,b);s('ext',`${a} <= ${end}, so they overlap. The block now ends at ${out.at(-1)[1]}.`,v(i),{},['What happens?',['Extend the block','Start a new block'],0]);}
else{out.push([a,b]);s('new',`${a} > ${end}, a gap. New block.`,v(i),{},['What happens?',['Extend the block','Start a new block'],1]);}}
s('end',`Result: ${JSON.stringify(out)}.`,v());},
cost:'O(n log n) for sorting, O(n) output space.',
traps:['Use <code>max</code> for the new end. One interval can sit inside another.','Decide whether touching ends (3 and 3) count as overlap.'],
quiz:[['Minimum number of meeting rooms needed.',true,'Intervals sorted by time, often with a heap.'],['Largest sum of a contiguous subarray.',false,'That is Kadane (DP).'],['Insert a booking into a sorted calendar.',true,'Insert Interval.'],['Find a pair with a given sum.',false,'Two pointers or a hash map.']],
recall:[['Why sort by start?','So an overlap can only be with the latest block.'],['The overlap test?','next.start <= last.end']]}
//== 05_cyclic_sort
{title:'Cyclic Sort',
story:'You have lockers numbered 1 to n and n keys tagged 1 to n. Pick up whatever is in locker 1 and put it where it belongs, swapping until the right key lands here.',
idea:'When values are in the range <strong>1..n</strong>, value v belongs at index v−1. Swap it home. The index is your free hash map.',
clues:['numbers from 1 to n or 0 to n','missing or duplicate number','O(1) extra space'],
demo:'Find the missing numbers in <code>[4,3,2,7,8,2,3,1]</code>.',
code:`def disappeared(a):
    i = 0
    while i < len(a):
        home = a[i] - 1                    #@look
        if a[i] != a[home]:
            a[i], a[home] = a[home], a[i]  #@swap
        else:
            i += 1                         #@next
    return [i + 1 for i, x in enumerate(a) if x != i + 1]   #@end`,
trace(s){const a=[4,3,2,7,8,2,3,1];let i=0;const v=()=>[A(a,{p:{i},hit:a.map((x,k)=>x===k+1?k:-1).filter(k=>k>=0)})];
while(i<a.length){const x=a[i],h=x-1,sw=x!==a[h];s('look',`At index ${i} we see ${x}. Its home is index ${h}.`,v());
if(sw){[a[i],a[h]]=[a[h],a[i]];s('swap',`Swap ${x} home. Stay at index ${i}: a new value arrived.`,v(),{},['What now?',['Swap it home','Move i forward'],0]);}
else{i++;s('next',`Home already holds ${x}, so move on.`,v(),{},['What now?',['Swap it home','Move i forward'],1]);}}
const miss=a.map((x,k)=>x!==k+1?k+1:0).filter(Boolean);s('end',`Wrong seats reveal the missing numbers: [${miss}].`,[A(a,{hit:a.map((x,k)=>x===k+1?k:-1).filter(k=>k>=0)})]);},
cost:'O(n) time (each swap puts one value home), O(1) space.',
traps:['Compare <code>a[i] != a[home]</code>, or duplicates loop forever.','Do not move i after a swap.','Ignore values outside 1..n (First Missing Positive).'],
quiz:[['n numbers in range 1..n, find all duplicates with O(1) space.',true,'Range matches the indices.'],['Sort 1 million arbitrary floats.',false,'Values do not map to indices.'],['Smallest missing positive integer.',true,'Put each value in 1..n at home.'],['Top 3 largest numbers.',false,'Use a heap.']],
recall:[['Home index of value v?','v − 1 for range 1..n, v for range 0..n−1.'],['Why is the while loop O(n)?','At most n swaps, because each one fixes a value.']]}
//== 06_linked_list_reversal
{title:'Linked List Reversal',
story:'People in a line each hold the shoulder of the person ahead. To reverse the line, one by one, each person lets go and holds the person behind. Remember who was ahead before letting go.',
idea:'Keep three names: <strong>prev, cur, nxt</strong>. Save nxt, turn cur.next back to prev, then step both forward.',
clues:['reverse a list or part of it','in groups of k','in place'],
demo:'Reverse <code>1 → 2 → 3 → 4</code>.',
code:`def reverse(head):
    prev, cur = None, head                 #@start
    while cur:
        nxt = cur.next                     #@save
        cur.next = prev                    #@flip
        prev, cur = cur, nxt               #@step
    return prev                            #@end`,
trace(s){const nodes={1:[60,30],2:[160,30],3:[260,30],4:[360,30]};let edges=[['1','2'],['2','3'],['3','4']],prev=null,cur='1';
const v=(nxt)=>[N(nodes,edges,{directed:true,cur:cur?[cur]:[],done:prev?[prev]:[]}),S('names',[`prev=${prev??'None'}`,`cur=${cur??'None'}`,`nxt=${nxt??'?'}`])];
s('start','prev is nothing, cur is the head.',v());
while(cur){const nxt=cur<'4'?String(+cur+1):null;s('save',`First remember the rest of the list: nxt = ${nxt??'None'}.`,v(nxt),{},['What must we do before changing the link?',['Flip the link','Save the next node'],1]);
edges=edges.filter(e=>e[0]!==cur);if(prev)edges.push([cur,prev]);s('flip',`Point ${cur} back to ${prev??'None'}.`,v(nxt));
prev=cur;cur=nxt;s('step','Move prev and cur one step.',v(nxt),{},['Where does cur go?',['To nxt','To prev'],0]);}
s('end',`cur is None. New head is ${prev}.`,v());},
cost:'O(n) time, O(1) space.',
traps:['Losing the rest of the list by flipping before saving.','Returning <code>head</code> instead of <code>prev</code>.','For partial reversal, use a dummy node before the head.'],
quiz:[['Reverse nodes of a linked list in pairs.',true,'Reversal with group size 2.'],['Find the middle node.',false,'Fast and slow pointers.'],['Is this list a palindrome, O(1) space?',true,'Reverse the second half, then compare.'],['Merge k sorted lists.',false,'Use a heap.']],
recall:[['The four lines of the loop?','save, flip, move prev, move cur.'],['Why a dummy node?','So reversing from position 1 is not a special case.']]}
//== 07_tree_bfs
{title:'Tree BFS (level order)',
story:'News spreads through a family: first the parents hear it, then all children, then all grandchildren. Nobody in a later generation hears it first.',
idea:'Use a <strong>queue</strong>. Take the current queue length: that is exactly one level. Pop those nodes and push their children.',
clues:['level by level','minimum depth or shortest number of steps','right side view'],
demo:'Level order traversal of this tree.',
code:`def level_order(root):
    q, out = deque([root]), []             #@start
    while q:
        level = []                         #@level
        for _ in range(len(q)):
            node = q.popleft()             #@pop
            level.append(node.val)
            q.extend(c for c in (node.left, node.right) if c)   #@push
        out.append(level)                  #@save
    return out                             #@end`,
trace(s){const nodes={3:[210,30],9:[110,100],20:[310,100],15:[250,170],7:[370,170]},edges=[['3','9'],['3','20'],['20','15'],['20','7']],kids={3:['9','20'],20:['15','7']};
let q=['3'];const out=[],done=[];const v=c=>[N(nodes,edges,{cur:c?[c]:[],done}),S('queue (front first)',q)];
s('start','Put the root in the queue.',v(),{out});
while(q.length){const n=q.length,level=[];s('level',`The queue holds ${n} node(s). That is one full level.`,v(),{out},['How many nodes belong to this level?',['1','2'],n-1]);
for(let i=0;i<n;i++){const c=q.shift();level.push(+c);done.push(c);s('pop',`Visit ${c}.`,v(c),{level,out});const k=kids[c]||[];q.push(...k);if(k.length)s('push',`Add its children ${k.join(' and ')} to the BACK of the queue.`,v(c),{level,out});}
out.push(level);s('save',`Level finished: [${level}].`,v(),{out});}
s('end','Queue is empty. Done.',v(),{out});},
cost:'O(n) time, O(width) space.',
traps:['Read <code>len(q)</code> before adding children.','Use <code>deque</code>; <code>list.pop(0)</code> is O(n).','Handle an empty tree.'],
quiz:[['Minimum depth of a binary tree.',true,'The first leaf BFS meets is the answer.'],['Sum along every root to leaf path.',false,'DFS follows paths naturally.'],['Fewest word changes from hit to cog.',true,'Shortest steps in an unweighted graph.'],['Cheapest road with different costs.',false,'Dijkstra.']],
recall:[['What structure drives BFS?','A first-in first-out queue.'],['How do you separate levels?','Loop len(q) times per level.']]}
//== 08_tree_dfs
{title:'Tree DFS',
story:'Exploring a cave: walk down one tunnel to the dead end, come back to the last fork, try the next tunnel.',
idea:'Recursion does the walking. Decide <strong>what you pass down</strong> (running sum, bounds) and <strong>what you return up</strong> (height, found or not).',
clues:['root to leaf path','validate a tree','height, diameter, subtree'],
demo:'Is there a root-to-leaf path with sum 17?',
code:`def has_path(node, need):
    if not node:
        return False
    need -= node.val                       #@enter
    if not node.left and not node.right:
        return need == 0                   #@leaf
    return (has_path(node.left, need)
            or has_path(node.right, need))     #@back`,
trace(s){const val={a:5,b:4,c:8,d:11,e:4,f:2},nodes={a:[210,30,5],b:[110,100,4],c:[310,100,8],d:[60,170,11],e:[310,170,4],f:[110,240,2]},edges=[['a','b'],['a','c'],['b','d'],['c','e'],['d','f']],kids={a:['b','c'],b:['d'],c:['e'],d:['f']};
const path=[],done=[];const v=(c,hit=[])=>[N(nodes,edges,{cur:c?[c]:[],hit,done:[...done]}),S('call stack',path.map(k=>val[k]))];
function dfs(k,need){path.push(k);need-=val[k];s('enter',`Visit ${val[k]}. Still needed: ${need}.`,v(k),{need});
if(!kids[k]){const ok=need===0;s('leaf',ok?'A leaf, and need is 0. Found!':`A leaf, but need is ${need}. Go back.`,v(k,ok?[...path]:[]),{need},['This is a leaf. Success?',['Yes','No'],ok?0:1]);path.pop();done.push(k);return ok;}
for(const c of kids[k]){if(dfs(c,need)){s('back',`A child said True, so ${val[k]} returns True.`,v(k,[...path]),{});path.pop();return true;}s('back',`Back at ${val[k]}. That branch failed.`,v(k),{need});}
path.pop();done.push(k);return false;}
dfs('a',17);},
cost:'O(n) time, O(height) stack space.',
traps:['A leaf has NO children. Do not accept a half path.','Validate BST needs bounds from all ancestors, not just the parent.','For max path, return one branch upward but record both.'],
quiz:[['Is this binary tree a valid BST?',true,'Pass lower and upper bounds down.'],['Nodes closest to the root first.',false,'BFS.'],['Diameter of a tree.',true,'Return height, record left + right.'],['Longest common subsequence.',false,'2D DP.']],
recall:[['Base case of tree recursion?','node is None.'],['Pre vs post order?','Pre: act before children. Post: act after children answer.']]}
//== 09_two_heaps
{title:'Two Heaps',
story:'To always know the middle height in a class, split students into a shorter half and a taller half. You only ever need the tallest of the short group and the shortest of the tall group.',
idea:'A <strong>max-heap</strong> holds the small half and a <strong>min-heap</strong> the big half. Keep sizes equal or small one bigger. The median sits on top.',
clues:['median of a stream','split into two halves','pick the best affordable next'],
demo:'Running median of <code>5, 2, 8, 1, 9</code>.',
code:`def add(small, big, x):           # small stores negatives
    heappush(small, -x)                    #@push
    heappush(big, -heappop(small))         #@pass
    if len(big) > len(small):              #@check
        heappush(small, -heappop(big))     #@back

def median(small, big):
    if len(small) > len(big): return -small[0]     #@med
    return (-small[0] + big[0]) / 2`,
trace(s){let lo=[],hi=[];const v=()=>[S('small half (max on top)',[...lo].sort((a,b)=>b-a)),S('big half (min on top)',[...hi].sort((a,b)=>a-b))];
for(const x of [5,2,8,1,9]){lo.push(x);s('push',`${x} arrives. Put it in the small half.`,v(),{x});
const m=Math.max(...lo);lo.splice(lo.indexOf(m),1);hi.push(m);s('pass',`Hand the largest of the small half (${m}) to the big half.`,v(),{x},['Which number crosses over?',[`The max of small (${m})`,'Always the new number'],0]);
const bal=hi.length>lo.length;s('check','Compare the sizes.',v(),{});
if(bal){const n=Math.min(...hi);hi.splice(hi.indexOf(n),1);lo.push(n);s('back',`Big half is larger, so ${n} comes back.`,v(),{},['Sizes are uneven. Which returns?',['Smallest of big','Largest of big'],0]);}
const med=lo.length>hi.length?Math.max(...lo):(Math.max(...lo)+Math.min(...hi))/2;s('med',`Median is now ${med}.`,v(),{median:med});}},
cost:'O(log n) per insert, O(1) median, O(n) space.',
traps:['Python only has a min-heap. Negate for max-heap.','Rebalance after every insert.'],
quiz:[['Median after each new number.',true,'Exactly this.'],['Kth largest element once.',false,'One heap of size k is enough.'],['Choose projects you can afford for most profit.',true,'IPO: one heap by cost, one by profit.'],['Sort an array.',false,'Just sort.']],
recall:[['Why two heaps?','Each gives one side of the middle in O(1).'],['Invariant?','All small ≤ all big, sizes differ by at most 1.']]}

//== 28_monotonic_stack
{title:'Monotonic Stack',
story:'People wait in a line looking for someone taller. When a tall person arrives, everyone shorter at the back gets their answer and leaves.',
idea:'Keep indices whose values are <strong>decreasing</strong>. A bigger value pops all smaller ones, and it is their "next greater".',
clues:['next greater or smaller element','how many days until','histogram, spans'],
demo:'Daily temperatures: days to wait for a warmer one.',
code:`def daily(t):
    res, st = [0]*len(t), []               #@start
    for i, x in enumerate(t):
        while st and t[st[-1]] < x:
            j = st.pop()                   #@pop
            res[j] = i - j
        st.append(i)                       #@push
    return res                             #@end`,
trace(s){const t=[73,74,75,71,69,72,76,73],res=t.map(()=>0),st=[];const v=i=>[A(t,{p:{i},hit:[...st]}),A(res),S('stack (bottom → top)',st.map(j=>t[j]))];
s('start','Green cells are waiting for a warmer day.',v(-1));
t.forEach((x,i)=>{let asked=false;const q=()=>asked?null:(asked=true,[`Today is ${x}. Does anyone get an answer?`,['Yes, pop','No, just wait'],st.length&&t[st.at(-1)]<x?0:1]);
while(st.length&&t[st.at(-1)]<x){const ask=q(),j=st.pop();res[j]=i-j;s('pop',`${x} is warmer than ${t[j]}. Day ${j} waited ${i-j}.`,v(i),{},ask);}const ask=i?q():null;st.push(i);s('push',`${x} now waits in the stack.`,v(i),{},ask);});
s('end','Those left in the stack never get warmer: 0.',v(-1));},
cost:'O(n): each index is pushed and popped at most once.',
traps:['Store indices, not values.','Circular arrays: loop 2n times with <code>i % n</code>.','Histogram: add a 0 at the end to flush the stack.'],
quiz:[['Next taller building to the right for each.',true,'Exactly this.'],['Kth largest.',false,'Heap.'],['Largest rectangle in a histogram.',true,'Next smaller on both sides.'],['Sum of a subarray.',false,'Prefix sum.']],
recall:[['When do you pop?','When the new value breaks the order.'],['Why O(n) with a while loop?','Total pops cannot exceed pushes.']]}
//== 29_monotonic_deque
{title:'Monotonic Deque',
story:'A sports team window: when a stronger young player joins, weaker older players will never be the best again, so they leave. Players also retire when too old.',
idea:'A deque of indices with decreasing values. Remove <strong>weaker from the back</strong>, <strong>expired from the front</strong>. The front is the window maximum.',
clues:['max or min of every window','shortest subarray with sum ≥ k','dp over the last k values'],
demo:'Maximum of every window of size 3.',
code:`def window_max(a, k):
    q, out = deque(), []                   #@start
    for i, x in enumerate(a):
        while q and a[q[-1]] <= x:
            q.pop()                        #@back
        q.append(i)                        #@add
        if q[0] <= i - k:
            q.popleft()                    #@front
        if i >= k - 1:
            out.append(a[q[0]])            #@out
    return out                             #@end`,
trace(s){const a=[1,3,-1,-3,5,3,6,7],q=[],out=[];const v=i=>[A(a,{p:{i},dim:a.map((_,j)=>j).filter(j=>j<=i-3||j>i),hit:[...q]}),S('deque (front first)',q.map(j=>a[j])),S('maxima',out)];
s('start','Window size is 3.',v(-1));
a.forEach((x,i)=>{while(q.length&&a[q.at(-1)]<=x){const j=q.at(-1);q.pop();s('back',`${a[j]} can never win while ${x} is around. Drop it.`,v(i),{},[`${x} arrives. What about ${a[j]} at the back?`,['Keep','Remove'],1]);}q.push(i);s('add',`Add ${x} at the back.`,v(i));
if(q[0]<=i-3){const j=q.shift();s('front',`${a[j]} slid out of the window.`,v(i),{},['Why remove the front?',['It is too old','It is too small'],0]);}
if(i>=2){out.push(a[q[0]]);s('out',`Window maximum is the front: ${a[q[0]]}.`,v(i));}});},
cost:'O(n) time, O(k) space.',
traps:['Keep indices so you can expire them.','Use <code>deque</code>.','For minimum, flip the comparison.'],
quiz:[['Max in each sliding window.',true,'This pattern.'],['Global maximum once.',false,'max().'],['Best jump sum with steps up to k.',true,'DP with window max.'],['Median of each window.',false,'Two heaps.']],
recall:[['Back removal removes?','Weaker values.'],['Front removal removes?','Expired indices.']]}
//== 30_prefix_sum
{title:'Prefix Sum',
story:'Your car odometer. Distance between two towns is simply the reading there minus the reading here.',
idea:'Running total P. A subarray sum is <strong>P[j] − P[i]</strong>. To count sum k, ask how many earlier totals equal P − k, using a hash map.',
clues:['sum of a range','count subarrays with sum k','negative numbers allowed'],
demo:'Count subarrays with sum 3 in <code>[1,2,-1,2,1]</code>.',
code:`def count(a, k):
    seen = {0: 1}; p = res = 0             #@start
    for x in a:
        p += x                             #@add
        res += seen.get(p - k, 0)          #@look
        seen[p] = seen.get(p, 0) + 1       #@store
    return res                             #@end`,
trace(s){const a=[1,2,-1,2,1],k=3,seen={0:1};let p=0,res=0;const v=i=>[A(a,{p:{x:i}}),S('seen totals × times',Object.entries(seen).map(([a,b])=>`${a}×${b}`))];
s('start','An empty prefix has total 0.',v(-1),{p,res});
a.forEach((x,i)=>{p+=x;s('add',`Running total is ${p}.`,v(i),{p,res});const f=seen[p-k]||0;res+=f;s('look',`Need an earlier total of ${p-k}. Found ${f}.`,v(i),{p,res},[`How many subarrays end here with sum ${k}?`,['0','1','2'],f]);seen[p]=(seen[p]||0)+1;s('store',`Remember total ${p}.`,v(i),{p,res});});
s('end',`Answer: ${res}.`,v(-1),{res});},
cost:'O(n) time, O(n) space.',
traps:['Start with {0: 1}.','Look up BEFORE storing the current total.','2D: inclusion-exclusion of four corners.'],
quiz:[['Many range-sum queries, no updates.',true,'Precompute once.'],['Range sums with frequent updates.',false,'Fenwick or segment tree.'],['Count subarrays divisible by k.',true,'Prefix remainders.'],['Longest substring without repeats.',false,'Sliding window.']],
recall:[['Range sum formula?','P[r+1] − P[l]'],['Why seen[0] = 1?','To count subarrays starting at index 0.']]}
//== 31_fenwick_tree
{title:'Fenwick Tree (BIT)',
story:'Cashiers each keep a subtotal for a block of drawers. A change updates only a few subtotals, and a total is a few subtotals added.',
idea:'Slot i covers the last <strong>i & -i</strong> items. Update climbs with i += i & -i. Query walks down with i -= i & -i.',
clues:['prefix sums WITH updates','count smaller elements','inversions'],
demo:'Build over <code>[3,2,5,1,4,6,2,7]</code>, then ask the sum of the first 7.',
code:`def update(t, i, d):              # 1-indexed
    while i < len(t):
        t[i] += d                          #@upd
        i += i & -i

def query(t, i):
    s = 0                                  #@q
    while i > 0:
        s += t[i]                          #@add
        i -= i & -i
    return s                               #@end`,
trace(s){const a=[3,2,5,1,4,6,2,7],t=Array(9).fill(0);const lab=i=>`${i-(i&-i)+1}..${i}`;const v=(i,hit=[])=>[A(a,{hit}),G([t.slice(1)],{cols:[1,2,3,4,5,6,7,8].map(lab),cur:i?[0,i-1]:null})];
a.slice(0,3).forEach((x,k)=>{for(let i=k+1;i<9;i+=i&-i){t[i]+=x;s('upd',`Insert ${x}: slot ${i} covers ${lab(i)}.`,v(i,[k]),{i},k===2&&i>3?[`Which slot is updated next?`,[`${i}`,`${i-1}`],0]:null);}});
a.slice(3).forEach((x,k)=>{for(let i=k+4;i<9;i+=i&-i)t[i]+=x;});s('upd','Remaining values inserted the same way.',v(0));
let i=7,sum=0;s('q','Now query the first 7 items.',v(7),{sum});
while(i>0){sum+=t[i];const c=i;s('add',`Add slot ${c} (${lab(c)}) = ${t[c]}.`,v(c,Array.from({length:c&-c},(_,k)=>c-1-k)),{sum},c<7?['Which slot comes next?',[`${c}`,`${c+1}`],0]:null);i-=i&-i;}
s('end',`Sum of first 7 = ${sum}, using only 3 slots.`,v(0),{sum});},
cost:'O(log n) update and query, O(n) space.',
traps:['It is 1-indexed. Index 0 loops forever.','update takes a DELTA, not the new value.','Range sum is query(r) − query(l−1).'],
quiz:[['Point updates and range sums.',true,'Fenwick.'],['Range sums, no updates.',false,'Prefix sum.'],['Count smaller numbers after each.',true,'BIT over ranks.'],['Range minimum with arbitrary updates.',false,'Segment tree.']],
recall:[['i & -i?','Lowest set bit: the block size.'],['Query direction?','Remove the lowest bit each time.']]}
//== 32_segment_tree
{title:'Segment Tree',
story:'A tournament bracket: each match stores the winner of its half. If one player changes, only the matches above them are replayed.',
idea:'Each node stores the answer for a range. A query takes nodes <strong>fully inside</strong>, ignores those <strong>fully outside</strong>, and splits the rest.',
clues:['range min, max or sum with updates','many queries','overlapping heights'],
demo:'Minimum of index 1..3 in <code>[5,2,8,1]</code>.',
code:`def query(node, lo, hi, l, r):
    if r < lo or hi < l:
        return inf                         #@out
    if l <= lo and hi <= r:
        return tree[node]                  #@in
    mid = (lo + hi) // 2                   #@split
    return min(query(2*node,   lo, mid, l, r),
               query(2*node+1, mid+1, hi, l, r))   #@join`,
trace(s){const nodes={'0-3':[210,30,1],'0-1':[110,110,2],'2-3':[310,110,1],'0-0':[60,195,5],'1-1':[160,195,2],'2-2':[260,195,8],'3-3':[360,195,1]},edges=[['0-3','0-1'],['0-3','2-3'],['0-1','0-0'],['0-1','1-1'],['2-3','2-2'],['2-3','3-3']];const sub=Object.fromEntries(Object.keys(nodes).map(k=>[k,'['+k.replace('-','..')+']'])),hit=[],done=[];
const v=c=>[A([5,2,8,1],{hit:[1,2,3]}),N(nodes,edges,{cur:[c],hit,done,sub})];
function q(lo,hi){const k=lo+'-'+hi,kind=3<lo||hi<1?2:(1<=lo&&hi<=3?0:1),ask=['How does this range overlap [1..3]?',['Fully inside','Partly','Outside'],kind];
if(kind===2){done.push(k);s('out',`[${lo}..${hi}] is outside: ignore.`,v(k),{},ask);return 1e9;}
if(kind===0){hit.push(k);s('in',`[${lo}..${hi}] is inside: use its value ${nodes[k][2]}.`,v(k),{},ask);return nodes[k][2];}
s('split',`[${lo}..${hi}] is partly inside: ask both children.`,v(k),{},ask);const m=(lo+hi)>>1,x=Math.min(q(lo,m),q(m+1,hi));s('join',`[${lo}..${hi}] returns ${x}.`,v(k));return x;}
q(0,3);},
cost:'O(n) build, O(log n) query and update, O(4n) space.',
traps:['Allocate 4n.','Return a neutral value outside (inf for min, 0 for sum).','Range updates need lazy propagation.'],
quiz:[['Range minimum with updates.',true,'Segment tree.'],['Static range sum.',false,'Prefix sum.'],['Falling squares tallest stack.',true,'Range max with range update.'],['Find duplicates.',false,'Set or cyclic sort.']],
recall:[['Three overlap cases?','Inside, outside, partial.'],['Children of node i?','2i and 2i+1.']]}
//== 33_string_matching
{title:'String Matching (KMP)',
story:'You are matching a password pattern and fail at the fifth letter. You do not restart from nothing: you already know the last letters you saw.',
idea:'Precompute <strong>lps[i]</strong>: the longest proper prefix that is also a suffix. On mismatch, jump the pattern back to lps, and never move the text pointer back.',
clues:['find pattern in text','repeated pattern','prefix that is also suffix'],
demo:'Find <code>ababc</code> inside <code>ababababc</code>.',
code:`def kmp(text, p):
    lps, j = build_lps(p), 0               #@start
    for i, ch in enumerate(text):
        while j and ch != p[j]:
            j = lps[j-1]                   #@jump
        if ch == p[j]:
            j += 1                         #@adv
        if j == len(p):
            return i - j + 1               #@found
    return -1`,
trace(s){const t='ababababc',p='ababc',lps=[0,0,1,2,0];let j=0;const v=i=>[A([...t],{p:{i}}),A([...p],{p:{j},hit:[...Array(j).keys()]}),S('lps',lps)];
s('start','Green letters of the pattern are already matched.',v(0));
for(let i=0;i<t.length;i++){while(j&&t[i]!==p[j]){const old=j;j=lps[j-1];s('jump',`"${t[i]}" ≠ "${p[old]}". Keep ${j} matched letters.`,v(i),{},['Mismatch. What happens to the text pointer i?',['Stays','Goes back'],0]);}
if(t[i]===p[j]){j++;s('adv',`"${t[i]}" matches. Matched ${j}.`,v(i),{},j===5?['Is the whole pattern matched now?',['Yes','No'],0]:null);}
if(j===p.length){s('found',`Found at index ${i-j+1}.`,v(i));break;}}},
cost:'O(n + m) time, O(m) space.',
traps:['A proper prefix cannot be the whole string.','Use <code>while</code> for the fallback.','In interviews, say what Python\'s <code>find</code> does and why KMP is better in the worst case.'],
quiz:[['Find a pattern in a huge text, worst case matters.',true,'KMP.'],['Check two words are anagrams.',false,'Count letters.'],['Is the string a repeated block?',true,'Use lps of the whole string.'],['Autocomplete many words.',false,'Trie.']],
recall:[['What is lps?','Longest proper prefix equal to a suffix.'],['Why linear?','The text pointer never goes back.']]}
//== 34_matrix_traversal
{title:'Matrix Traversal',
story:'Peeling an onion: walk the outer ring, then move the walls inward and walk the next ring.',
idea:'Keep four walls: <strong>top, bottom, left, right</strong>. After walking a side, move that wall in.',
clues:['spiral, diagonal, rotate','in place update of a grid','visit order matters'],
demo:'Read a 3×4 matrix in spiral order.',
code:`def spiral(m):
    out = []
    t, b, l, r = 0, len(m)-1, 0, len(m[0])-1
    while t <= b and l <= r:
        out += [m[t][c] for c in range(l, r+1)]; t += 1      #@top
        out += [m[i][r] for i in range(t, b+1)]; r -= 1      #@right
        if t <= b:
            out += [m[b][c] for c in range(r, l-1, -1)]; b -= 1   #@bot
        if l <= r:
            out += [m[i][l] for i in range(b, t-1, -1)]; l += 1   #@left
    return out                             #@end`,
trace(s){const m=[[1,2,3,4],[5,6,7,8],[9,10,11,12]];let t=0,b=2,l=0,r=3;const out=[],seen=[];const v=()=>[G(m,{hit:seen}),S('out',out)];const R=(a,z)=>{const x=[];if(a<=z)for(let i=a;i<=z;i++)x.push(i);else for(let i=a;i>=z;i--)x.push(i);return x;};
const walk=(tag,say,cells)=>{cells.forEach(([i,j])=>{seen.push([i,j]);out.push(m[i][j]);});s(tag,say,v(),{top:t,bottom:b,left:l,right:r},out.length>4?['Which way do we walk now?',['Right','Down','Left','Up'],{top:0,right:1,bot:2,left:3}[tag]]:null);};
s('top','Four walls surround the unread area.',v());
while(t<=b&&l<=r){walk('top','Walk the top side.',(l<=r?R(l,r):[]).map(c=>[t,c]));t++;if(t<=b)walk('right','Walk down the right side.',R(t,b).map(i=>[i,r]));r--;if(t<=b&&l<=r){walk('bot','Walk back along the bottom.',R(r,l).map(c=>[b,c]));b--;}if(l<=r&&t<=b){walk('left','Walk up the left side.',R(b,t).map(i=>[i,l]));l++;}}
s('end','Every cell visited exactly once.',v());},
cost:'O(rows × cols) time, O(1) extra.',
traps:['Re-check the walls before bottom and left.','Game of Life: encode old and new state together to update in place.'],
quiz:[['Print a matrix diagonally.',true,'Index pattern r + c.'],['Count islands.',false,'DFS or BFS.'],['Rotate an image 90°.',true,'Transpose then reverse rows.'],['Cheapest path in a grid.',false,'DP or Dijkstra.']],
recall:[['Cells on one diagonal share?','The same r + c.'],['Transpose then reverse rows gives?','Clockwise rotation.']]}
//== 35_divide_and_conquer
{title:'Divide and Conquer',
story:'Sorting a huge pile of papers: split it between two friends, let each sort their half, then merge the two sorted piles.',
idea:'<strong>Split</strong>, solve each half the same way, <strong>combine</strong>. The clever work is usually in the combine step.',
clues:['halves are independent','merge sort, quickselect','count pairs across halves'],
demo:'Merge sort <code>[5,2,4,1]</code>.',
code:`def sort(a):
    if len(a) <= 1: return a               #@base
    m = len(a) // 2                        #@split
    x, y = sort(a[:m]), sort(a[m:])
    out = []
    while x and y:
        out.append((x if x[0] <= y[0] else y).pop(0))   #@merge
    return out + x + y                     #@done`,
trace(s){const stack=[];const v=(...more)=>[S('recursion path',stack),...more];
function go(a){stack.push('['+a+']');if(a.length<=1){s('base',`[${a}] is already sorted.`,v(A(a)));stack.pop();return a;}
const m=a.length>>1;s('split',`Split [${a}] into [${a.slice(0,m)}] and [${a.slice(m)}].`,v(A(a)));const x=go(a.slice(0,m)),y=go(a.slice(m)),out=[];
while(x.length&&y.length){const p=x[0],q=y[0],left=p<=q;out.push((left?x:y).shift());s('merge',`Compare the fronts ${p} and ${q}.`,v(A(left?[p,...x]:x),A(left?y:[q,...y]),S('merged',out)),{},['Which front goes next?',[`${p}`,`${q}`],left?0:1]);}
const r=out.concat(x,y);s('done',`Merged: [${r}].`,v(A(r,{hit:r.map((_,i)=>i)})));stack.pop();return r;}
go([5,2,4,1]);},
cost:'Merge sort O(n log n) time, O(n) space.',
traps:['Always have a base case.','<code>pop(0)</code> is O(n); use indices in real code.','Quickselect is O(n) on average, O(n²) worst.'],
quiz:[['Count inversions.',true,'During merge.'],['Fibonacci.',false,'Subproblems overlap: DP.'],['Kth largest without full sort.',true,'Quickselect.'],['Balanced brackets.',false,'Stack.']],
recall:[['Three steps?','Split, solve, combine.'],['Difference from DP?','Subproblems do not overlap.']]}

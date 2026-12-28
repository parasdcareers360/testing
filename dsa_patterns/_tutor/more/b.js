//== 06_linked_list_reversal
{brute:['Copy to an array and rebuild (extra memory cells)',n=>n,'Re-link in place (extra memory cells)',n=>3],
drive:{intro:'Reverse <code>A → B → C</code>. Do the four lines in the right order.',hint:'Save before you cut, flip, then move prev, then move cur.',
init:()=>({names:['A','B','C'],prev:-1,cur:0,step:0,flipped:0}),
view:t=>[S('pointing backwards',t.names.slice(0,t.flipped).map((x,i)=>x+'→'+(i?t.names[i-1]:'None'))),A(t.names,{p:{prev:t.prev,cur:t.cur}})],
ask:()=>'Which line runs next?',actions:()=>['prev = cur','cur.next = prev','cur = nxt','nxt = cur.next'],
right:t=>[3,1,0,2][t.step],
go:t=>{const m=['Rest of the list is saved.','Arrow flipped.','prev moved.','cur moved.'][t.step];if(t.step===1)t.flipped++;if(t.step===2)t.prev=t.cur;if(t.step===3)t.cur++;t.step=(t.step+1)%4;return m;},
done:t=>t.cur>=t.names.length&&t.step===0?'Reversed. The new head is prev (C).':''},
first:{title:'Walkthrough: reverse a list',inputs:{nums:[1,2,3,4]},
trace(s,{nums:a}){const out=a.map(x=>x);let prev=-1,cur=0;const link=a.map((_,i)=>i+1<a.length?i+1:-1);const name=i=>i<0||i>=a.length?'None':a[i];const v=()=>[A(a,{p:{prev,cur:cur<a.length?cur:-1}}),S('next links',a.map((x,i)=>x+'→'+name(link[i])))];
s('start','prev is nothing, cur is the head.',v());
while(cur<a.length){const nxt=link[cur];s('save',`Save nxt = ${name(nxt)}.`,v(),{},['First step?',['Flip the link','Save the next node'],1]);link[cur]=prev;s('flip',`${a[cur]} now points to ${name(prev)}.`,v());prev=cur;cur=nxt<0?a.length:nxt;s('step','Move both forward.',v(),{},['Where does prev go?',['To cur','To nxt'],0]);}
s('end',`New head is ${name(prev)}.`,v());}},
walks:[
{title:'Walkthrough: reverse positions left..right (medium)',intro:'Use a dummy node. Repeatedly take the node after <code>cur</code> and move it to the front of the section.',inputs:{nums:[1,2,3,4,5],left:2,right:4},check:v=>v.left<1||v.right>v.nums.length||v.left>v.right?'Need 1 ≤ left ≤ right ≤ length.':'',
code:`def reverse_between(head, left, right):
    dummy = prev = ListNode(0, head)
    for _ in range(left - 1): prev = prev.next    #@walk
    cur = prev.next                        #@cur
    for _ in range(right - left):
        nxt = cur.next                     #@pick
        cur.next = nxt.next
        nxt.next = prev.next
        prev.next = nxt                    #@move
    return dummy.next                      #@end`,
trace(s,{nums,left,right}){const a=[...nums],i=left-1;const v=(c,h)=>[A(a,{p:{cur:c},hit:h})];
s('walk',`Walk to the node before position ${left}.`,v(i-1,[]));let c=i;s('cur',`cur is ${a[c]}. It will end up at the BACK of the section.`,v(c,[]));
for(let k=0;k<right-left;k++){const x=a[c+1];s('pick',`Pick the node after cur: ${x}.`,v(c,[c+1]));a.splice(c+1,1);a.splice(i,0,x);c++;s('move',`${x} moves to the front of the section.`,v(c,[i]),{},[`Where does ${x} go?`,['Front of the section','Just after cur'],0]);}
s('end',`Result: [${a}].`,v(-1,a.map((_,j)=>j).slice(i,right)));}},
{title:'Walkthrough: reverse in groups of k (hard)',intro:'Check that k nodes exist, reverse them, connect, repeat. A short tail stays as it is.',inputs:{nums:[1,2,3,4,5],k:2},check:v=>v.k<1?'k must be at least 1.':'',
code:`def reverse_k_group(head, k):
    dummy = group_prev = ListNode(0, head)
    while True:
        kth = get_kth(group_prev, k)       #@check
        if not kth: break                  #@stop
        reverse(group_prev.next, kth.next) #@rev
        group_prev = new_tail              #@next
    return dummy.next                      #@end`,
trace(s,{nums,k}){const a=[...nums];let i=0;const v=h=>[A(a,{p:{start:i<a.length?i:-1},hit:h})],idx=(x,y)=>Array.from({length:Math.max(0,y-x)},(_,j)=>x+j);
while(true){const ok=i+k<=a.length;s('check',`Are there ${k} nodes from here?`,v(idx(i,Math.min(i+k,a.length))),{});if(!ok){s('stop','Not enough nodes. Leave the tail.',v([]),{},[`${a.length-i} node(s) left, k = ${k}. Reverse them?`,['Yes','No'],1]);break;}
a.splice(i,k,...a.slice(i,i+k).reverse());s('rev',`Reverse this group.`,v(idx(i,i+k)),{},[`${a.length-i} node(s) left, k = ${k}. Reverse the group?`,['Yes','No'],0]);i+=k;s('next','Move to the next group.',v([]));}
s('end',`Result: [${a}].`,[A(a)]);}}]}
//== 07_tree_bfs
{brute:['Re-walk from the root for every level',n=>n*Math.log2(n),'One BFS',n=>n],
drive:{intro:'You are the queue. Always serve from the front.',hint:'A queue is first in, first out.',
init:()=>({q:[0],done:[],v:[1,2,3,4,5,null,6]}),
view:t=>[TREE(t.v,{done:t.done.map(String)}),S('queue (front first)',t.q.map(i=>t.v[i]))],ask:()=>'Which node do you visit next?',
actions:t=>t.v.map((x,i)=>[x,i]).filter(([x,i])=>x!==null&&!t.done.includes(i)).map(([x])=>'Node '+x),
right:t=>t.v.map((x,i)=>i).filter(i=>t.v[i]!==null&&!t.done.includes(i)).indexOf(t.q[0]),
go:t=>{const i=t.q.shift();t.done.push(i);const kids=[2*i+1,2*i+2].filter(j=>t.v[j]!=null);t.q.push(...kids);return `Visited ${t.v[i]}; its children join the back.`;},
done:t=>t.q.length?'':'Level order: '+t.done.map(i=>t.v[i]).join(', ')},
first:{title:'Walkthrough: level order',inputs:{tree:'3,9,20,null,null,15,7'},check:v=>parseTree(v.tree)?'':'Give level order with null for gaps, up to 15 slots. A missing node cannot have children.',
trace(s,{tree}){const t=parseTree(tree),q=[0],out=[],done=[];const v=c=>[TREE(t,{cur:c==null?[]:[String(c)],done:done.map(String)}),S('queue',q.map(i=>t[i]))];
s('start','Put the root in the queue.',v(),{out});while(q.length){const n=q.length,level=[];s('level',`Queue holds ${n}: one full level.`,v(),{out});
for(let k=0;k<n;k++){const i=q.shift();level.push(t[i]);done.push(i);s('pop',`Visit ${t[i]}.`,v(i),{level,out},q.length||k?[`Which value is visited now?`,[`${t[i]}`,q.length?`${t[q.at(-1)]}`:'none'],0]:null);const kids=[2*i+1,2*i+2].filter(j=>t[j]!=null);q.push(...kids);if(kids.length)s('push',`Add children ${kids.map(j=>t[j]).join(', ')}.`,v(i),{level,out});}out.push(level);s('save',`Level done: [${level}].`,v(),{out});}s('end','Finished.',v(),{out});}},
walks:[
{title:'Walkthrough: zigzag order (medium)',intro:'Same BFS. Only the writing direction flips on every level.',inputs:{tree:'1,2,3,4,5,6,7'},check:v=>parseTree(v.tree)?'':'Give level order with null for gaps, up to 15 slots.',
code:`def zigzag(root):
    q, out, ltr = deque([root]), [], True  #@start
    while q:
        level = [n.val for n in q]         #@read
        out.append(level if ltr else level[::-1])   #@write
        ltr = not ltr
        q = next_level(q)                  #@next
    return out                             #@end`,
trace(s,{tree}){const t=parseTree(tree);let q=[0],ltr=true;const out=[],done=[];const v=()=>[TREE(t,{cur:q.map(String),done:done.map(String)}),S('direction',[ltr?'left → right':'right → left'])];
s('start','Start at the root, left to right.',v(),{out});while(q.length){const vals=q.map(i=>t[i]);s('read',`This level is [${vals}].`,v(),{out});const w=ltr?vals:[...vals].reverse();out.push(w);s('write',`Write [${w}].`,v(),{out},vals.length>1&&String(vals)!==String([...vals].reverse())?['What gets written?',[`[${vals}]`,`[${[...vals].reverse()}]`],ltr?0:1]:null);ltr=!ltr;done.push(...q);q=q.flatMap(i=>[2*i+1,2*i+2]).filter(j=>t[j]!=null);s('next','Go down one level and flip.',v(),{out});}s('end','Done.',v(),{out});}},
{title:'Walkthrough: word ladder (hard)',intro:'Words are nodes; change one letter to move. BFS gives the shortest ladder.',inputs:{begin:'hit',end:'cog',words:'hot,dot,dog,lot,log,cog'},check:v=>v.words.split(',').length>12?'At most 12 words.':'',
code:`def ladder(begin, end, words):
    q, seen = deque([(begin, 1)]), {begin} #@start
    while q:
        w, d = q.popleft()                 #@pop
        if w == end: return d              #@found
        for nxt in one_letter_away(w, words):
            if nxt not in seen:
                seen.add(nxt); q.append((nxt, d + 1))   #@push
    return 0                               #@none`,
trace(s,{begin,end,words}){const W=words.split(',').map(x=>x.trim()),q=[[begin,1]],seen=[begin];const near=(a,b)=>a.length===b.length&&[...a].filter((c,i)=>c!==b[i]).length===1;const v=()=>[S('word list',W),S('queue word:length',q.map(x=>x[0]+':'+x[1])),S('seen',seen)];
s('start',`Start from "${begin}".`,v());while(q.length){const [w,d]=q.shift();s('pop',`Take "${w}" (ladder length ${d}).`,v());if(w===end){s('found',`Reached "${end}" in ${d} words.`,v(),{},[`Is "${w}" the goal?`,['Yes','No'],0]);return;}
for(const n of W)if(!seen.includes(n)&&near(w,n)){seen.push(n);q.push([n,d+1]);s('push',`"${n}" is one letter from "${w}".`,v(),{},[`Which length does "${n}" get?`,[`${d+1}`,`${d}`],0]);}}s('none','No ladder exists: 0.',v());}}]}
//== 08_tree_dfs
{brute:['Recompute every subtree from each node',n=>n*n,'One DFS',n=>n],
drive:{intro:'Do an <strong>in-order</strong> walk of this search tree: left, self, right.',hint:'Go as far left as possible first.',
init:()=>({v:[5,3,8,2,4,7,9],order:[3,1,4,0,5,2,6],k:0}),
view:t=>[TREE(t.v,{done:t.order.slice(0,t.k).map(String)}),S('visited',t.order.slice(0,t.k).map(i=>t.v[i]))],ask:()=>'Which value is visited next?',
actions:t=>t.v.filter((x,i)=>!t.order.slice(0,t.k).includes(i)).map(String),
right:t=>t.v.map((x,i)=>i).filter(i=>!t.order.slice(0,t.k).includes(i)).indexOf(t.order[t.k]),
go:t=>{const x=t.v[t.order[t.k++]];return `Visited ${x}.`;},done:t=>t.k===7?'In-order of a search tree is sorted!':''},
first:{title:'Walkthrough: path sum',inputs:{tree:'5,4,8,11,null,13,4',target:17},check:v=>parseTree(v.tree)?'':'Give level order with null for gaps, up to 15 slots.',
code:`def has_path(node, need):
    if not node:
        return False
    need -= node.val                       #@enter
    if not node.left and not node.right:
        return need == 0                   #@leaf
    return (has_path(node.left, need)
            or has_path(node.right, need))     #@back`,
trace(s,{tree,target}){const t=parseTree(tree),done=[];const v=(c,h=[])=>[TREE(t,{cur:[String(c)],hit:h.map(String),done:done.map(String)})];
(function go(i,need,path){need-=t[i];path=[...path,i];s('enter',`Visit ${t[i]}. Still needed: ${need}.`,v(i),{need});const kids=[2*i+1,2*i+2].filter(j=>t[j]!=null);
if(!kids.length){const ok=!need;s('leaf',ok?'Leaf with need 0: found!':'Leaf, need is not 0.',v(i,ok?path:[]),{need},['This is a leaf. Success?',['Yes','No'],ok?0:1]);done.push(i);return ok;}
for(const j of kids)if(go(j,need,path)){s('back',`True goes up through ${t[i]}.`,v(i,path));return true;}done.push(i);s('back',`Both sides of ${t[i]} failed.`,v(i),{need});return false;})(0,target,[]);}},
walks:[
{title:'Walkthrough: validate BST (medium)',intro:'Every node must sit inside a window (low, high) inherited from ALL its ancestors.',inputs:{tree:'5,3,8,2,6,7,9'},check:v=>parseTree(v.tree)?'':'Give level order with null for gaps, up to 15 slots.',
code:`def valid(node, lo=-inf, hi=inf):
    if not node: return True
    if not lo < node.val < hi:
        return False                       #@bad
    return (valid(node.left, lo, node.val) #@ok
        and valid(node.right, node.val, hi))`,
trace(s,{tree}){const t=parseTree(tree),done=[];const v=c=>[TREE(t,{cur:[String(c)],done:done.map(String)})];
const ok=(function go(i,lo,hi){if(t[i]==null)return true;const good=lo<t[i]&&t[i]<hi,range=`(${lo===-1e9?'-∞':lo}, ${hi===1e9?'∞':hi})`;s(good?'ok':'bad',`${t[i]} must be in ${range}. ${good?'It is.':'It is not: not a BST.'}`,v(i),{},[`Is ${t[i]} inside ${range}?`,['Yes','No'],good?0:1]);if(!good)return false;done.push(i);return go(2*i+1,lo,t[i])&&go(2*i+2,t[i],hi);})(0,-1e9,1e9);
if(ok)s('ok','All nodes fit: valid BST.',v(0));}},
{title:'Walkthrough: maximum path sum (hard)',intro:'At each node: record left + node + right, but return only ONE branch upward.',inputs:{tree:'-10,9,20,null,null,15,7'},check:v=>parseTree(v.tree)?'':'Give level order with null for gaps, up to 15 slots.',
code:`def max_path(root):
    best = -inf
    def gain(node):
        nonlocal best
        if not node: return 0
        l = max(gain(node.left), 0)
        r = max(gain(node.right), 0)       #@kids
        best = max(best, node.val + l + r) #@best
        return node.val + max(l, r)        #@ret
    gain(root)
    return best                            #@end`,
trace(s,{tree}){const t=parseTree(tree),sub={},done=[];let best=-1e9;const v=c=>[TREE(t,{cur:[String(c)],done:done.map(String),sub:{...sub}})];
(function go(i){if(t[i]==null)return 0;const l=Math.max(go(2*i+1),0),r=Math.max(go(2*i+2),0),thru=t[i]+l+r,up=t[i]+Math.max(l,r);s('kids',`At ${t[i]}: left gives ${l}, right gives ${r}.`,v(i),{best:best===-1e9?'-inf':best});best=Math.max(best,thru);s('best',`Path through ${t[i]} = ${thru}. Best is ${best}.`,v(i),{best});sub[i]=up;done.push(i);s('ret',`Return ${up} to the parent.`,v(i),{best},l&&r?['What goes up?',[`${up}`,`${thru}`],0]:null);return up;})(0);
s('end',`Maximum path sum: ${best}.`,v(0),{best});}}]}
//== 09_two_heaps
{brute:['Sort again after every number',n=>n*n*Math.log2(n),'Two heaps',n=>n*Math.log2(n)],
drive:{intro:'Place each new number into the small half or the big half, keeping them balanced.',hint:'Smaller than the top of small goes to small. Sizes may differ by at most 1.',
init:()=>({in:[5,15,1,12,2],lo:[],hi:[],moved:false}),
view:t=>[S('waiting',t.in),S('small half',[...t.lo].sort((a,b)=>b-a)),S('big half',[...t.hi].sort((a,b)=>a-b))],
ask:t=>Math.abs(t.lo.length-t.hi.length)>1?'The halves are unbalanced. Fix it.':`Where does ${t.in[0]} go?`,actions:t=>['Small half','Big half'],
right:t=>Math.abs(t.lo.length-t.hi.length)>1?(t.lo.length>t.hi.length?1:0):(!t.lo.length||t.in[0]<=Math.max(...t.lo)?0:1),
go:t=>{if(Math.abs(t.lo.length-t.hi.length)>1){const big=t.lo.length>t.hi.length,x=big?Math.max(...t.lo):Math.min(...t.hi);(big?t.lo:t.hi).splice((big?t.lo:t.hi).indexOf(x),1);(big?t.hi:t.lo).push(x);return `${x} moved across.`;}const x=t.in.shift();(!t.lo.length||x<=Math.max(...t.lo)?t.lo:t.hi).push(x);return `${x} placed.`;},
done:t=>!t.in.length&&Math.abs(t.lo.length-t.hi.length)<2?'All placed and balanced. The median is on top.':''},
first:{title:'Walkthrough: running median',inputs:{nums:[5,2,8,1,9]},
trace(s,{nums}){const lo=[],hi=[];const v=()=>[S('small half (max first)',[...lo].sort((a,b)=>b-a)),S('big half (min first)',[...hi].sort((a,b)=>a-b))],take=(h,x)=>h.splice(h.indexOf(x),1);
for(const x of nums){lo.push(x);s('push',`${x} goes into the small half.`,v());const m=Math.max(...lo);take(lo,m);hi.push(m);s('pass',`The small half's largest (${m}) crosses over.`,v(),{},['Which crosses over?',[`Largest: ${m}`,'Smallest of small'],0]);s('check','Compare sizes.',v());if(hi.length>lo.length){const n=Math.min(...hi);take(hi,n);lo.push(n);s('back',`${n} comes back.`,v());}const med=lo.length>hi.length?Math.max(...lo):(Math.max(...lo)+Math.min(...hi))/2;s('med',`Median: ${med}.`,v(),{median:med},['What is the median now?',[`${med}`,`${med+1}`],0]);}}},
walks:[
{title:'Walkthrough: sliding window median (medium)',intro:'Same two halves, but the number leaving the window must also be removed.',inputs:{nums:[1,3,-1,-3,5,3],k:3},check:v=>v.k<1||v.k>v.nums.length?'k must be between 1 and the length.':'',
code:`def medians(a, k):
    win, out = SortedList(), []
    for i, x in enumerate(a):
        win.add(x)                         #@add
        if i >= k: win.remove(a[i-k])      #@drop
        if i >= k - 1:
            out.append((win[(k-1)//2] + win[k//2]) / 2)   #@med
    return out                             #@end`,
trace(s,{nums:a,k}){const w=[],out=[];const v=i=>[A(a,{p:{i},dim:a.map((_,j)=>j).filter(j=>j>i||j<=i-k)}),S('sorted window',w),S('medians',out)];
a.forEach((x,i)=>{w.push(x);w.sort((p,q)=>p-q);s('add',`Add ${x}.`,v(i));if(i>=k){w.splice(w.indexOf(a[i-k]),1);s('drop',`${a[i-k]} leaves the window.`,v(i),{},['Which value leaves?',[`Index ${i-k}`,`Index ${i-k+1}`],0]);}if(i>=k-1){const m=(w[(k-1)>>1]+w[k>>1])/2;out.push(m);s('med',`Median is ${m}.`,v(i),{},['Median of this window?',[`${m}`,`${m+1}`],0]);}});s('end','Done.',v(a.length-1));}},
{title:'Walkthrough: IPO, maximise capital (hard)',intro:'One heap holds locked projects by cost, the other holds affordable profits.',inputs:{k:3,capital:0,profits:[1,2,3,5],costs:[0,1,1,3]},check:v=>v.profits.length!==v.costs.length?'profits and costs need the same length.':'',
code:`def max_capital(k, w, profits, capital):
    locked = sorted(zip(capital, profits)); avail = []; i = 0
    for _ in range(k):
        while i < len(locked) and locked[i][0] <= w:
            heappush(avail, -locked[i][1]); i += 1   #@unlock
        if not avail: break                #@none
        w -= heappop(avail)                #@do
    return w                               #@end`,
trace(s,{k,capital:w,profits,costs}){const L=costs.map((c,i)=>[c,profits[i]]).sort((a,b)=>a[0]-b[0]),av=[];let i=0;const v=()=>[S('locked cost→profit',L.slice(i).map(x=>x[0]+'→'+x[1])),S('affordable profits',av)];
for(let r=0;r<k;r++){while(i<L.length&&L[i][0]<=w){av.push(L[i][1]);av.sort((a,b)=>b-a);s('unlock',`Cost ${L[i][0]} ≤ ${w}: unlock profit ${L[i][1]}.`,v(),{capital:w});i++;}if(!av.length){s('none','Nothing affordable.',v(),{capital:w});break;}const p=av.shift(),low=av.at(-1);w+=p;s('do',`Do the project worth ${p}.`,v(),{capital:w},low!==undefined&&low!==p?['Which profit do we take?',[`${p}`,`${low}`],0]:null);}s('end',`Final capital: ${w}.`,v(),{capital:w});}}]}
//== 10_backtracking_subsets
{brute:['Generate all 0/1 masks, then filter (n/100 items)',n=>2**(n/100)*(n/100),'Backtracking, pruning dead branches early (at most)',n=>2**(n/100)],
drive:{intro:'Build every subset of {1,2} yourself by saying yes or no.',hint:'Go deeper with "take" first; undo after a branch is finished.',
init:()=>({k:0,out:[],path:[]}),
plan:[['take 1','Chosen 1.',[1]],['take 2','Chosen 2.',[1,2]],['record','Saved {1,2}.'],['undo','Removed 2.',[1]],['record','Saved {1}.'],['undo','Removed 1.',[]],['take 2','Chosen 2.',[2]],['record','Saved {2}.'],['undo','Removed 2.',[]],['record','Saved the empty set.']],
view:t=>[S('path',t.path),S('saved',t.out)],ask:()=>'Next move?',actions:()=>['take 1','take 2','record','undo'],
right(t){return this.actions().indexOf(this.plan[t.k][0]);},
go(t){const [a,msg,p]=this.plan[t.k++];if(a==='record')t.out.push('{'+t.path+'}');if(p)t.path=p;return msg;},
done(t){return t.k>=this.plan.length?'All 4 subsets saved.':'';}},
first:{title:'Walkthrough: subsets',inputs:{nums:[1,2,3]},check:v=>v.nums.length>4?'Use at most 4 values, or the walkthrough gets very long.':'',
trace(s,{nums:a}){const out=[],path=[];const v=j=>[A(a,{p:j==null?{}:{j}}),S('path',path),S('collected',out.map(x=>'['+x+']'))];
(function dfs(i){out.push([...path]);s('record',`Save [${path}].`,v());for(let j=i;j<a.length;j++){path.push(a[j]);s('choose',`Choose ${a[j]}.`,v(j),{},['What next?',['Choose a new item','Undo'],0]);dfs(j+1);const x=path.pop();s('undo',`Un-choose ${x}.`,v(j),{},['What next?',['Choose a new item','Undo'],1]);}})(0);s('end',`${out.length} subsets.`,v());}},
walks:[
{title:'Walkthrough: combination sum (medium)',intro:'Numbers may be reused. Stop a branch as soon as it overshoots.',inputs:{candidates:[2,3,5],target:7},check:v=>v.candidates.some(x=>x<2)||v.target>10||v.candidates.length>4?'Up to 4 candidates of at least 2, target up to 10.':'',
code:`def combination_sum(c, target):
    out, path = [], []
    def dfs(i, left):
        if left == 0: out.append(path[:]); return    #@found
        for j in range(i, len(c)):
            if c[j] > left: continue       #@prune
            path.append(c[j])              #@choose
            dfs(j, left - c[j])
            path.pop()                     #@undo
    dfs(0, target)
    return out                             #@end`,
trace(s,{candidates:c,target}){const out=[],path=[];const v=j=>[A(c,{p:j==null?{}:{j}}),S('path',path),S('found',out.map(x=>'['+x+']'))];
(function dfs(i,left){if(!left){out.push([...path]);s('found',`[${path}] hits the target.`,v(),{left});return;}for(let j=i;j<c.length;j++){const q=[`${left} left. Can we take ${c[j]}?`,['Yes','No, too big'],c[j]>left?1:0];if(c[j]>left){s('prune',`${c[j]} overshoots.`,v(j),{left},q);continue;}path.push(c[j]);s('choose',`Take ${c[j]}.`,v(j),{left:left-c[j]},q);dfs(j,left-c[j]);path.pop();s('undo',`Put ${c[j]} back.`,v(j),{left});}})(0,target);s('end',`${out.length} combination(s).`,v());}},
{title:'Walkthrough: palindrome partitioning (next step up)',intro:'LeetCode 131. Cut the string so every piece is a palindrome.',inputs:{text:'aab'},check:v=>v.text.length>6?'At most 6 characters.':'',
code:`def partition(s):
    out, path = [], []
    def dfs(i):
        if i == len(s): out.append(path[:]); return   #@found
        for j in range(i+1, len(s)+1):
            piece = s[i:j]
            if piece != piece[::-1]: continue         #@skip
            path.append(piece)             #@choose
            dfs(j)
            path.pop()                     #@undo
    dfs(0)
    return out                             #@end`,
trace(s,{text}){const out=[],path=[];const v=()=>[S('pieces',path),S('answers',out.map(x=>x.join('|')))];
(function dfs(i){if(i===text.length){out.push([...path]);s('found',`Whole string used: ${path.join(' | ')}.`,v());return;}for(let j=i+1;j<=text.length;j++){const p=text.slice(i,j),ok=p===[...p].reverse().join(''),q=[`Is "${p}" a palindrome?`,['Yes','No'],ok?0:1];if(!ok){s('skip',`"${p}" is not. Skip.`,v(),{},q);continue;}path.push(p);s('choose',`Cut "${p}".`,v(),{},q);dfs(j);path.pop();s('undo',`Undo "${p}".`,v());}})(0);s('end',`${out.length} way(s).`,v());}}]}
//== 11_modified_binary_search
{brute:['Linear scan',n=>n,'Binary search',n=>Math.log2(n)],
drive:{intro:'Find <strong>23</strong>. Look at the middle and throw away half.',hint:'The array is sorted: compare the middle with 23.',
init:()=>({a:[2,5,8,12,16,23,38,56,72],l:0,r:8}),
view:t=>[A(t.a,{p:{L:t.l,mid:(t.l+t.r)>>1,R:t.r},dim:t.a.map((_,i)=>i).filter(i=>i<t.l||i>t.r)})],ask:t=>`Middle is ${t.a[(t.l+t.r)>>1]}.`,actions:()=>['Go left (R = mid − 1)','Go right (L = mid + 1)','Found it'],
right:t=>{const x=t.a[(t.l+t.r)>>1];return x===23?2:x>23?0:1;},
go:t=>{const m=(t.l+t.r)>>1,x=t.a[m];if(x===23){t.found=m;return 'Done.';}x>23?t.r=m-1:t.l=m+1;return 'Half the candidates are gone.';},done:t=>t.found!=null?'Found 23 at index '+t.found+'.':''},
first:{title:'Walkthrough: rotated sorted array',inputs:{nums:[4,5,6,7,0,1,2],target:0},check:v=>new Set(v.nums).size!==v.nums.length||v.nums.filter((x,i)=>x>v.nums[(i+1)%v.nums.length]).length>1?'Use distinct numbers that are sorted and then rotated.':'',
trace(s,{nums:a,target:t}){let l=0,r=a.length-1;const v=m=>[A(a,{p:{L:l,mid:m,R:r},dim:a.map((_,i)=>i).filter(i=>i<l||i>r)})];s('start',`Target ${t}.`,v());
while(l<=r){const m=(l+r)>>1;s('mid',`Middle is ${a[m]}.`,v(m));if(a[m]===t){s('found',`Found at index ${m}.`,[A(a,{hit:[m]})],{},['Is this the target?',['Yes','No'],0]);return;}let go,tag;if(a[l]<=a[m]){go=a[l]<=t&&t<a[m]?0:1;tag=go?'lr':'ll';}else{go=a[m]<t&&t<=a[r]?1:0;tag=go?'rr':'rl';}if(go)l=m+1;else r=m-1;s(tag,go?'Keep the right half.':'Keep the left half.',v(),{},['Which half do we keep?',['Left','Right'],go]);}s('none',`${t} is not there.`,v());}},
walks:[
{title:'Walkthrough: first position of a value',intro:'LeetCode 34. On a match, do not stop: keep looking left.',inputs:{nums:[1,2,4,4,4,6,9],target:4},check:v=>v.nums.some((x,i)=>i&&x<v.nums[i-1])?'The numbers must be sorted.':'',
code:`def first(a, t):
    l, r = 0, len(a)
    while l < r:
        m = (l + r) // 2                   #@mid
        if a[m] < t: l = m + 1             #@right
        else: r = m                        #@left
    return l if l < len(a) and a[l] == t else -1   #@end`,
trace(s,{nums:a,target:t}){let l=0,r=a.length;const v=m=>[A(a,{p:{L:l<a.length?l:-1,mid:m,R:r<a.length?r:-1},dim:a.map((_,i)=>i).filter(i=>i<l||i>=r)})];
while(l<r){const m=(l+r)>>1;s('mid',`Middle is ${a[m]}.`,v(m));const go=a[m]<t;if(go)l=m+1;else r=m;s(go?'right':'left',go?'Too small: go right.':'Big enough: it could be the first, keep it.',v(),{},[`a[mid] = ${a[m]}, target ${t}. Move?`,['L = mid + 1','R = mid'],go?0:1]);}
const ok=a[l]===t;s('end',ok?`First ${t} is at index ${l}.`:'Not found: -1.',[A(a,{hit:ok?[l]:[]})]);}},
{title:'Walkthrough: binary search on the answer (hard idea)',intro:'LeetCode 1011. Smallest ship capacity that delivers all packages in <code>days</code>.',inputs:{weights:[1,2,3,4,5,6,7,8],days:3},check:v=>v.days<1||v.weights.some(x=>x<1||x>50)?'days ≥ 1, weights from 1 to 50.':'',
code:`def capacity(w, days):
    lo, hi = max(w), sum(w)                #@start
    while lo < hi:
        m = (lo + hi) // 2                 #@mid
        if days_needed(w, m) <= days: hi = m   #@fits
        else: lo = m + 1                   #@small
    return lo                              #@end`,
trace(s,{weights:w,days}){let lo=Math.max(...w),hi=w.reduce((a,b)=>a+b,0);const v=()=>[A(w),S('capacity range',[`${lo} .. ${hi}`])];s('start','Answer lies between the heaviest item and the total.',v());
while(lo<hi){const m=(lo+hi)>>1;let d=1,load=0;for(const x of w){if(load+x>m){d++;load=0;}load+=x;}s('mid',`Try capacity ${m}: needs ${d} day(s).`,v(),{capacity:m,needed:d});const fit=d<=days;if(fit)hi=m;else lo=m+1;s(fit?'fits':'small',fit?'It fits. Try smaller.':'Too small. Go bigger.',v(),{},[`${d} days needed, ${days} allowed. Next?`,['Try smaller','Try bigger'],fit?0:1]);}s('end',`Minimum capacity: ${lo}.`,v());}}]}
//== 12_bit_manipulation
{brute:['Count with a hash map (memory cells)',n=>n/2,'XOR (memory cells)',n=>1],
drive:{intro:'You are the XOR gate. Combine the bits one number at a time.',hint:'Same bits give 0, different bits give 1.',
init:()=>({a:[5,3,5],i:0,acc:0}),view:t=>[A(t.a,{p:{x:t.i}}),S('acc in binary',[t.acc.toString(2).padStart(3,'0')])],
ask:t=>`acc ^ ${t.a[t.i]} (${t.a[t.i].toString(2).padStart(3,'0')}) = ?`,actions:t=>[0,1,2,3,4,5,6,7].map(x=>x.toString(2).padStart(3,'0')),right:t=>t.acc^t.a[t.i],
go:t=>{t.acc^=t.a[t.i++];return 'acc = '+t.acc;},done:t=>t.i>=3?'The pair of 5s cancelled, leaving '+t.acc+'.':''},
first:{title:'Walkthrough: single number',inputs:{nums:[4,1,2,1,2]},check:v=>v.nums.some(x=>x<0||x>63)?'Use values 0 to 63.':'',
trace(s,{nums:a}){let acc=0;const bits=n=>n.toString(2).padStart(6,'0').split('');const v=(i,x)=>[A(a,{p:{x:i}}),G([bits(acc),bits(x??0)],{rows:['acc','x'],cols:['32','16','8','4','2','1']})];s('start','acc = 0.',v(-1),{acc});
a.forEach((x,i)=>{const n=acc^x,w=acc+x===n?n+1:acc+x;acc=n;s('xor',`acc ^ ${x} = ${n}.`,v(i,x),{acc},[`What is acc after XOR with ${x}?`,[`${n}`,`${w}`],0]);});s('end',`Answer: ${acc}.`,v(-1),{acc});}},
walks:[
{title:'Walkthrough: two single numbers (medium)',intro:'XOR everything, pick one bit where the two differ, and split into two groups.',inputs:{nums:[1,2,1,3,2,5]},check:v=>v.nums.some(x=>x<0||x>63)||v.nums.filter(x=>v.nums.filter(y=>y===x).length===1).length!==2?'Values 0 to 63, exactly two appearing once, the rest twice.':'',
code:`def two_singles(a):
    x = reduce(xor, a)                     #@all
    bit = x & -x                           #@bit
    p = 0
    for n in a:
        if n & bit: p ^= n                 #@split
    return [p, p ^ x]                      #@end`,
trace(s,{nums:a}){const x=a.reduce((p,q)=>p^q,0),bit=x&-x;let p=0;const v=i=>[A(a,{p:{n:i},hit:a.map((n,j)=>n&bit?j:-1)}),S('groups split by bit',[bit])];
s('all',`XOR of everything is ${x} = a ^ b.`,[A(a)],{x});s('bit',`Lowest set bit is ${bit}. a and b differ there.`,v(-1),{x,bit},['What does x & -x keep?',['Lowest 1 bit','Highest 1 bit'],0]);
a.forEach((n,i)=>{const in1=!!(n&bit);if(in1)p^=n;s('split',`${n} ${in1?'has':'lacks'} the bit.`,v(i),{p},[`Does ${n} join group p?`,['Yes','No'],in1?0:1]);});s('end',`The singles are ${p} and ${p^x}.`,v(-1),{p});}},
{title:'Walkthrough: every other appears three times (hard)',intro:'Count the 1s in each bit column. Remainder mod 3 belongs to the single one.',inputs:{nums:[2,2,3,2]},check:v=>v.nums.some(x=>x<0||x>15)?'Use values 0 to 15.':'',
code:`def single_two(a):
    res = 0
    for i in range(32):
        ones = sum(n >> i & 1 for n in a)  #@count
        if ones % 3: res |= 1 << i         #@set
    return res                             #@end`,
trace(s,{nums:a}){let res=0;const rows=a.map(n=>n.toString(2).padStart(4,'0').split(''));const v=c=>[G(rows,{rows:a,cols:['8','4','2','1'],hit:rows.map((_,r)=>[r,c])})];
for(let i=0;i<4;i++){const ones=a.filter(n=>n>>i&1).length;s('count',`Column ${1<<i}: ${ones} one(s).`,v(3-i),{res});if(ones%3)res|=1<<i;s('set',ones%3?`${ones} % 3 ≠ 0: the single has this bit.`:`${ones} % 3 = 0: it does not.`,v(3-i),{res},[`${ones} ones. Does the single number have this bit?`,['Yes','No'],ones%3?0:1]);}s('end',`Answer: ${res}.`,v(-1),{res});}}]}

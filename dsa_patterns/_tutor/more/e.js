//== 28_monotonic_stack
{brute:['Scan right from every element',n=>n*n/2,'Each pushed and popped once',n=>2*n],
drive:{intro:'You manage the stack. Next greater element.',hint:'Pop while the newcomer is bigger than the top.',
init:()=>({a:[4,2,3,1,5],i:0,st:[]}),view:t=>[A(t.a,{p:{i:t.i}}),S('stack (bottom → top)',t.st)],ask:t=>`Newcomer: ${t.a[t.i]}.`,actions:()=>['Pop the top','Push the newcomer'],
right:t=>t.st.length&&t.st.at(-1)<t.a[t.i]?0:1,go:t=>{if(t.st.length&&t.st.at(-1)<t.a[t.i])return t.st.pop()+' found its next greater: '+t.a[t.i];t.st.push(t.a[t.i++]);return 'Pushed.';},done:t=>t.i>=t.a.length?'Left in the stack have no greater element: '+t.st:''},
first:{title:'Walkthrough: daily temperatures',inputs:{temps:[73,74,75,71,69,72,76,73]},
trace(s,{temps:t}){const res=t.map(()=>0),st=[];const v=i=>[A(t,{p:{i},hit:[...st]}),A(res),S('stack',st.map(j=>t[j]))];s('start','Green cells are waiting.',v(-1));t.forEach((x,i)=>{while(st.length&&t[st.at(-1)]<x){const j=st.pop();res[j]=i-j;s('pop',`${x} is warmer than ${t[j]}: waited ${i-j}.`,v(i),{},[`Today is ${x}, top of stack is ${t[j]}. What now?`,['Pop it','Push today'],0]);}const top=st.at(-1);st.push(i);s('push',`${x} waits.`,v(i),{},top!==undefined?[`Today is ${x}, top of stack is ${t[top]}. What now?`,['Pop it','Push today'],1]:null);});s('end','The rest stay 0.',v(-1));}},
walks:[
{title:'Walkthrough: circular next greater (medium)',intro:'Walk the array twice using <code>i % n</code>. Push only in the first pass.',inputs:{nums:[1,2,3,4,3]},
code:`def next_greater(a):
    n = len(a); res = [-1]*n; st = []      #@start
    for i in range(2*n):
        while st and a[st[-1]] < a[i % n]:
            res[st.pop()] = a[i % n]       #@pop
        if i < n: st.append(i)             #@push
    return res                             #@end`,
trace(s,{nums:a}){const n=a.length,res=a.map(()=>-1),st=[];const v=i=>[A(a,{p:{i},hit:[...st]}),A(res),S('stack',st.map(j=>a[j]))];s('start','All answers start at -1.',v(-1));for(let i=0;i<2*n;i++){const x=a[i%n];while(st.length&&a[st.at(-1)]<x){const j=st.pop();res[j]=x;s('pop',`${x} answers ${a[j]}.`,v(i%n),{round:i<n?1:2},[`Is ${x} the next greater of ${a[j]}?`,['Yes','No'],0]);}if(i<n){st.push(i);s('push',`Push ${x}.`,v(i%n),{round:1});}}s('end',`Result: [${res}].`,v(-1));}},
{title:'Walkthrough: largest rectangle in histogram (hard)',intro:'When a shorter bar arrives, the taller bars in the stack end here. Compute their area as they pop.',inputs:{heights:[2,1,5,6,2,3]},check:v=>v.heights.some(x=>x<0)?'Heights cannot be negative.':'',
code:`def largest(h):
    st, best = [], 0                       #@start
    for i, x in enumerate(h + [0]):
        while st and h[st[-1]] >= x:
            height = h[st.pop()]
            left = st[-1] if st else -1
            best = max(best, height*(i-left-1))   #@pop
        st.append(i)                       #@push
    return best                            #@end`,
trace(s,{heights:h}){const a=[...h,0],st=[];let best=0;const v=(i,hit=[])=>[A(a,{p:{i},hit}),S('stack heights',st.map(j=>a[j]))];s('start','A 0 is added at the end to flush the stack.',v(-1),{best});a.forEach((x,i)=>{while(st.length&&a[st.at(-1)]>=x){const height=a[st.pop()],l=st.length?st.at(-1):-1,w=i-l-1,ar=height*w,q=ar>best;best=Math.max(best,ar);s('pop',`Bar ${height} spans width ${w}: area ${ar}.`,v(i,Array.from({length:w},(_,k)=>l+1+k)),{best},w>1&&height?[`Height ${height}, width ${w}. Area?`,[`${ar}`,`${height+w}`===`${ar}`?`${ar+1}`:`${height+w}`],0]:null);}st.push(i);s('push',`Push ${x}.`,v(i),{best});});s('end',`Largest area: ${best}.`,v(-1),{best});}}]}
//== 29_monotonic_deque
{brute:['Scan each window (size n/10)',n=>n*n/10,'Deque',n=>2*n],
drive:{intro:'Keep the window maximum. Window size 3.',hint:'Weaker ones at the back go first; then add; the front expires when it leaves the window.',
init:()=>({a:[4,2,5,1,3],i:0,q:[]}),view:t=>[A(t.a,{p:{i:t.i}}),S('deque values (front first)',t.q.map(j=>t.a[j]))],ask:t=>`Newcomer ${t.a[t.i]} at index ${t.i}.`,actions:()=>['Remove the back','Add newcomer'],
right:t=>t.q.length&&t.a[t.q.at(-1)]<=t.a[t.i]?0:1,go:t=>{if(t.q.length&&t.a[t.q.at(-1)]<=t.a[t.i]){t.q.pop();return 'Weaker one removed.';}t.q.push(t.i);if(t.q[0]<=t.i-3)t.q.shift();t.i++;return 'Added (and any expired front dropped).';},done:t=>t.i>=t.a.length?'Last window maximum: '+t.a[t.q[0]]:''},
first:{title:'Walkthrough: sliding window maximum',inputs:{nums:[1,3,-1,-3,5,3,6,7],k:3},check:v=>v.k<1||v.k>v.nums.length?'k between 1 and the length.':'',
trace(s,{nums:a,k}){const q=[],out=[];const v=i=>[A(a,{p:{i},hit:[...q],dim:a.map((_,j)=>j).filter(j=>j<=i-k||j>i)}),S('deque',q.map(j=>a[j])),S('maxima',out)];s('start',`Window size ${k}.`,v(-1));a.forEach((x,i)=>{while(q.length&&a[q.at(-1)]<=x){const j=q.at(-1);q.pop();s('back',`Drop ${a[j]}.`,v(i),{},[`${x} arrives. ${a[j]} at the back?`,['Keep','Remove'],1]);}q.push(i);s('add',`Add ${x}.`,v(i));if(q[0]<=i-k){const j=q.shift();s('front',`${a[j]} left the window.`,v(i),{},['Why remove the front?',['Too old','Too small'],0]);}if(i>=k-1){out.push(a[q[0]]);s('out',`Maximum: ${a[q[0]]}.`,v(i));}});}},
walks:[
{title:'Walkthrough: constrained subsequence sum (hard)',intro:'DP where each value adds the best of the previous k results. The deque gives that best in O(1).',inputs:{nums:[10,2,-10,5,20],k:2},check:v=>v.k<1?'k at least 1.':'',
code:`def constrained(a, k):
    dp = a[:]; q = deque()                 #@start
    for i, x in enumerate(a):
        if q and q[0] < i - k: q.popleft() #@front
        if q: dp[i] = x + max(0, dp[q[0]]) #@calc
        while q and dp[q[-1]] <= dp[i]: q.pop()   #@back
        q.append(i)                        #@add
    return max(dp)                         #@end`,
trace(s,{nums:a,k}){const dp=a.map(()=>'·'),q=[];const v=i=>[A(a,{p:{i}}),A(dp,{p:{i},hit:[...q]}),S('deque (dp values)',q.map(j=>dp[j]))];s('start','dp[i] = best sum ending at i.',v(-1));a.forEach((x,i)=>{if(q.length&&q[0]<i-k){q.shift();s('front','The front is more than k steps back.',v(i));}const b=q.length?dp[q[0]]:0;dp[i]=x+Math.max(0,b);s('calc',`${x} + max(0, ${b}) = ${dp[i]}.`,v(i),{},q.length?[`Best previous is ${b}. dp[${i}]?`,[`${dp[i]}`,`${dp[i]+1}`],0]:null);while(q.length&&dp[q.at(-1)]<=dp[i])q.pop();s('back','Remove weaker results from the back.',v(i));q.push(i);s('add',`Keep index ${i}.`,v(i));});s('end',`Answer: ${Math.max(...dp)}.`,v(-1));}},
{title:'Walkthrough: shortest subarray with sum ≥ k (hard)',intro:'Negative numbers break sliding window. Use prefix sums and keep them increasing in a deque.',inputs:{nums:[2,-1,2],k:3},check:v=>v.k<1?'k at least 1.':'',
code:`def shortest(a, k):
    P = [0] + list(accumulate(a))          #@start
    q, best = deque(), inf
    for i, p in enumerate(P):
        while q and p - P[q[0]] >= k:
            best = min(best, i - q.popleft())      #@hit
        while q and P[q[-1]] >= p: q.pop() #@back
        q.append(i)                        #@add
    return best if best < inf else -1      #@end`,
trace(s,{nums:a,k}){const P=[0];a.forEach(x=>P.push(P.at(-1)+x));const q=[];let best=1e9;const v=i=>[A(a),A(P,{p:{i},hit:[...q]}),S('deque prefix values',q.map(j=>P[j]))];s('start','Prefix sums, green ones are in the deque.',v(-1));P.forEach((p,i)=>{while(q.length&&p-P[q[0]]>=k){const j=q.shift();best=Math.min(best,i-j);s('hit',`${p} − ${P[j]} ≥ ${k}: length ${i-j}.`,v(i),{best},['Is this difference enough?',['Yes','No'],0]);}while(q.length&&P[q.at(-1)]>=p){const j=q.pop();s('back',`${P[j]} is not smaller than ${p} and is older: drop.`,v(i),{},[`Keep prefix ${P[j]} now that ${p} exists?`,['Keep','Drop'],1]);}q.push(i);s('add',`Add prefix ${p}.`,v(i));});s('end',best<1e9?`Shortest length: ${best}.`:'No such subarray: -1.',v(-1));}}]}
//== 30_prefix_sum
{brute:['Add up each range again (n queries)',n=>n*n/2,'Prefix array',n=>2*n],
drive:{intro:'Answer range sums using only the prefix array.',hint:'Sum of i..j is P[j+1] − P[i].',
init:()=>({P:[0,3,4,8,9,14],qs:[[1,3],[0,4],[2,2]],k:0}),view:t=>[A([3,1,4,1,5]),S('prefix P',t.P)],ask:t=>`Sum of indices ${t.qs[t.k][0]}..${t.qs[t.k][1]}?`,
actions:t=>{const [i,j]=t.qs[t.k],x=t.P[j+1]-t.P[i];return [String(x),String(x+1),String(x+3)];},right:()=>0,go:t=>{const [i,j]=t.qs[t.k++];return `P[${j+1}] − P[${i}].`;},done:t=>t.k>=t.qs.length?'Three queries, three subtractions.':''},
first:{title:'Walkthrough: count subarrays with sum k',inputs:{nums:[1,2,-1,2,1],k:3},
trace(s,{nums:a,k}){const seen={0:1};let p=0,res=0;const v=i=>[A(a,{p:{x:i}}),S('seen total × times',Object.entries(seen).map(([x,n])=>x+'×'+n))];s('start','Empty prefix: total 0.',v(-1),{p,res});a.forEach((x,i)=>{p+=x;s('add',`Total ${p}.`,v(i),{p,res});const f=seen[p-k]||0;res+=f;s('look',`Earlier totals of ${p-k}: ${f}.`,v(i),{p,res},[`How many subarrays end here with sum ${k}?`,[`${f}`,`${f+1}`],0]);seen[p]=(seen[p]||0)+1;s('store',`Remember ${p}.`,v(i),{p,res});});s('end',`Answer: ${res}.`,v(-1),{res});}},
walks:[
{title:'Walkthrough: range sum queries (easy)',intro:'Build once, then each query is one subtraction.',inputs:{nums:[-2,0,3,-5,2,-1],left:2,right:5},check:v=>v.left<0||v.right>=v.nums.length||v.left>v.right?'Need 0 ≤ left ≤ right < length.':'',
code:`class NumArray:
    def __init__(self, a):
        self.p = [0]                       #@start
        for x in a:
            self.p.append(self.p[-1] + x)  #@build
    def sumRange(self, l, r):
        return self.p[r+1] - self.p[l]     #@query`,
trace(s,{nums:a,left:l,right:r}){const P=[0];const v=h=>[A(a,{hit:h}),A(P)];s('start','P starts with 0.',v([]));a.forEach((x,i)=>{const n=P.at(-1)+x;P.push(n);s('build',`P[${i+1}] = ${n}.`,v([i]),{},[`Next prefix after adding ${x}?`,[`${n}`,`${n+1}`],0]);});s('query',`P[${r+1}] − P[${l}] = ${P[r+1]} − ${P[l]} = ${P[r+1]-P[l]}.`,v(Array.from({length:r-l+1},(_,i)=>l+i)));}},
{title:'Walkthrough: rectangle no larger than k (hard)',intro:'Fix two columns, squash each row into one number, then search prefix sums for the best ≤ k.',inputs:{k:2},
code:`def max_sum(m, k):
    best = -inf
    for left in range(cols):
        rows = [0]*len(m)
        for right in range(left, cols):
            for r in range(len(m)): rows[r] += m[r][right]   #@squash
            seen, p = [0], 0
            for x in rows:
                p += x
                i = bisect_left(seen, p - k)
                if i < len(seen): best = max(best, p - seen[i])   #@search
                insort(seen, p)
    return best                            #@end`,
trace(s,{k}){const m=[[1,0,1],[0,-2,3]];let best=-1e9;const v=(l,r,rows)=>[G(m,{hit:l<0?[]:[0,1].flatMap(i=>Array.from({length:r-l+1},(_,c)=>[i,l+c]))}),S('squashed rows',rows)];s('squash',`Find the largest rectangle sum ≤ ${k}.`,v(-1,-1,[]));for(let l=0;l<3;l++){const rows=[0,0];for(let r=l;r<3;r++){rows[0]+=m[0][r];rows[1]+=m[1][r];s('squash',`Columns ${l}..${r} give rows [${rows}].`,v(l,r,rows));let seen=[0],p=0;for(const x of rows){p+=x;const c=seen.filter(y=>y>=p-k).sort((a,b)=>a-b)[0];if(c!==undefined)best=Math.max(best,p-c);seen.push(p);}s('search',`Best so far: ${best===-1e9?'none':best}.`,v(l,r,rows),{},rows[0]+rows[1]!==0?['Sum of the full-height rectangle?',[`${rows[0]+rows[1]}`,`${rows[0]}`===`${rows[0]+rows[1]}`?`${rows[0]+rows[1]+1}`:`${rows[0]}`],0]:null);}}s('end',`Answer: ${best}.`,v(-1,-1,[]));}}]}
//== 31_fenwick_tree
{brute:['Re-add the prefix after each update',n=>n*n,'Fenwick (n queries)',n=>2*n*Math.log2(n)],
drive:{intro:'Which slots make up the sum of the first 13 items?',hint:'Keep removing the lowest set bit.',
init:()=>({i:13,used:[]}),view:t=>[S('current index',[t.i+' = '+t.i.toString(2).padStart(4,'0')]),S('slots used',t.used)],ask:t=>`After adding slot ${t.i}, where next?`,actions:t=>[t.i-1,t.i&(t.i-1),t.i>>1].filter((x,i,a)=>a.indexOf(x)===i).map(String),
right(t){return this.actions(t).indexOf(String(t.i&(t.i-1)));},go:t=>{t.used.push(t.i);t.i&=t.i-1;return 'Lowest bit removed.';},done:t=>t.i===0?'Sum of 13 = slots '+t.used.join(' + '):''},
walks:[
{title:'Walkthrough: update then query (easy)',intro:'An update climbs; a query walks down.',inputs:{index:3,delta:5},check:v=>v.index<1||v.index>8?'index from 1 to 8.':'',
code:`def update(t, i, d):
    while i < len(t):
        t[i] += d                          #@upd
        i += i & -i

def query(t, i):
    s = 0                                  #@q
    while i > 0:
        s += t[i]                          #@add
        i -= i & -i
    return s                               #@end`,
trace(s,{index,delta}){const a=[1,3,5,7,9,11,13,15],t=Array(9).fill(0);a.forEach((x,k)=>{for(let i=k+1;i<9;i+=i&-i)t[i]+=x;});const v=i=>[A(a),G([t.slice(1)],{cols:[1,2,3,4,5,6,7,8],cur:i?[0,i-1]:null})];s('upd',`The tree is built. Now add ${delta} to item ${index}.`,v(0));a[index-1]+=delta;for(let i=index;i<9;i+=i&-i){t[i]+=delta;const n=i+(i&-i);s('upd',`Slot ${i} covers item ${index}: add ${delta}.`,v(i),{},n<9?[`Which slot after ${i}?`,[`${i}`,`${i+1}`===`${i}`?'0':`${i-1}`],0]:null);}let i=7,sum=0;s('q','Query the first 7 items.',v(7),{sum});while(i>0){sum+=t[i];s('add',`Add slot ${i}: ${t[i]}.`,v(i),{sum});i-=i&-i;}s('end',`Sum = ${sum}.`,v(0),{sum});}},
{title:'Walkthrough: count smaller after self (hard)',intro:'Scan from the right. The tree counts how many of each rank you have already seen.',inputs:{nums:[5,2,6,1]},
code:`def count_smaller(a):
    rank = {v: i+1 for i, v in enumerate(sorted(set(a)))}   #@rank
    bit, res = BIT(len(rank)), []
    for x in reversed(a):
        res.append(bit.query(rank[x]-1))   #@ask
        bit.add(rank[x], 1)                #@add
    return res[::-1]                       #@end`,
trace(s,{nums:a}){const vals=[...new Set(a)].sort((x,y)=>x-y),cnt=vals.map(()=>0),res=a.map(()=>'·');const v=i=>[A(a,{p:{x:i}}),G([cnt],{cols:vals}),A(res)];s('rank',`Ranks by value: ${vals.join(' < ')}.`,v(-1));for(let i=a.length-1;i>=0;i--){const r=vals.indexOf(a[i]),c=cnt.slice(0,r).reduce((x,y)=>x+y,0);res[i]=c;s('ask',`Seen values smaller than ${a[i]}: ${c}.`,v(i),{},[`How many smaller than ${a[i]} are to its right?`,[`${c}`,`${c+1}`],0]);cnt[r]++;s('add',`Record ${a[i]}.`,v(i));}s('end',`Result: [${res}].`,v(-1));}}]}
//== 32_segment_tree
{brute:['Scan the range for every query',n=>n*n/2,'Segment tree',n=>n*4*Math.log2(n)],
drive:{intro:'Each node holds a sum. Which nodes must change when item 2 changes?',hint:'Only the nodes whose range contains index 2.',
init:()=>({p:['[0..3]','[2..3]','[2..2]'],k:0,all:['[0..1]','[2..3]','[0..3]','[3..3]','[2..2]'],done:[]}),view:t=>[S('updated so far (top down)',t.done)],ask:()=>'Which node is updated next, going down from the root?',actions:t=>t.all.filter(x=>!t.done.includes(x)),
right(t){return this.actions(t).indexOf(t.p[t.k]);},go:t=>{t.done.push(t.p[t.k++]);return 'It contains index 2.';},done:t=>t.k>=3?'Only one path: 3 nodes.':''},
walks:[
{title:'Walkthrough: update and range sum (easy)',intro:'Change a leaf, then fix its parents.',inputs:{index:1,value:10},check:v=>v.index<0||v.index>3?'index from 0 to 3.':'',
code:`def update(i, val):
    i += n; tree[i] = val                  #@leaf
    while i > 1:
        i //= 2
        tree[i] = tree[2*i] + tree[2*i+1]  #@up`,
trace(s,{index,value}){const t=[0,0,0,0,1,3,5,7];for(let i=3;i;i--)t[i]=t[2*i]+t[2*i+1];const v=c=>[TREE(t.slice(1),{cur:[String(c-1)]})];let i=index+4;t[i]=value;s('leaf',`Set leaf ${index} to ${value}.`,v(i));while(i>1){i>>=1;const x=t[2*i]+t[2*i+1];t[i]=x;s('up',`Parent = ${t[2*i]} + ${t[2*i+1]} = ${x}.`,v(i),{},['New value of this parent?',[`${x}`,`${x+1}`],0]);}}},
{title:'Walkthrough: falling squares (hard)',intro:'Each square lands on the highest point under it. That is a range max query followed by a range update.',inputs:{},
code:`def falling(squares):
    best, out = 0, []
    for left, side in squares:
        base = query_max(left, left+side-1)        #@query
        update(left, left+side-1, base+side)       #@update
        best = max(best, base+side); out.append(best)   #@out
    return out                             #@end`,
trace(s){const h=Array(8).fill(0),out=[];let best=0;const v=r=>[A(h,{hit:r}),S('tallest after each drop',out)];for(const [l,side] of [[1,2],[2,3],[6,1]]){const r=Array.from({length:side},(_,i)=>l+i),base=Math.max(...r.map(i=>h[i]));s('query',`Square size ${side} at ${l}. Highest point under it: ${base}.`,v(r));r.forEach(i=>h[i]=base+side);s('update',`Its top is ${base+side}.`,v(r),{},[`Base ${base}, side ${side}. Top height?`,[`${base+side}`,`${base+side+1}`],0]);const was=best;best=Math.max(best,base+side);out.push(best);s('out',`Tallest so far: ${best}.`,v(r),{},was&&was!==best?['Tallest now?',[`${best}`,`${was}`],0]:null);}s('end',`Answer: [${out}].`,v([]));}}]}
//== 33_string_matching
{brute:['Compare from every start (pattern n/10)',n=>n*n/10,'KMP',n=>n+n/10],
drive:{intro:'Build the lps table of <code>aabaaab</code> yourself.',hint:'Longest proper prefix of this piece that is also its suffix.',
init:()=>({p:'aabaaab',lps:[0],ans:[0,1,0,1,2,2,3]}),view:t=>[A([...t.p],{p:{i:t.lps.length}}),A(t.lps)],ask:t=>`lps for "${t.p.slice(0,t.lps.length+1)}"?`,actions:()=>['0','1','2','3'],
right:t=>t.ans[t.lps.length],go:t=>{t.lps.push(t.ans[t.lps.length]);return 'Right.';},done:t=>t.lps.length>=t.p.length?'lps = ['+t.lps+']':''},
first:{title:'Walkthrough: KMP search',inputs:{text:'ababababc',pattern:'ababc'},check:v=>v.text.length>14||v.pattern.length>7?'Text up to 14, pattern up to 7 characters.':'',
trace(s,{text:t,pattern:p}){const lps=[0];for(let i=1,k=0;i<p.length;i++){while(k&&p[i]!==p[k])k=lps[k-1];if(p[i]===p[k])k++;lps[i]=k;}let j=0;const v=i=>[A([...t],{p:{i}}),A([...p],{p:{j},hit:[...Array(j).keys()]}),S('lps',lps)];s('start','Green = matched so far.',v(0));for(let i=0;i<t.length;i++){while(j&&t[i]!==p[j]){const o=p[j];j=lps[j-1];s('jump',`"${t[i]}" ≠ "${o}": keep ${j}.`,v(i),{},['What does the text pointer do?',['Stays','Goes back'],0]);}if(t[i]===p[j]){j++;s('adv',`Matched ${j}.`,v(i));}if(j===p.length){s('found',`Found at index ${i-j+1}.`,v(i));return;}}s('found','Not found: -1.',v(t.length-1));}},
walks:[
{title:'Walkthrough: repeated substring (medium)',intro:'Build lps. If the leftover length divides n, the string is a repeated block.',inputs:{text:'abcabcabc'},check:v=>v.text.length>14?'Up to 14 characters.':'',
code:`def repeated(s):
    lps = build_lps(s)                     #@build
    k = lps[-1]; block = len(s) - k        #@block
    return k > 0 and len(s) % block == 0   #@ans`,
trace(s,{text:t}){const lps=[0];const v=i=>[A([...t],{p:{i}}),A(lps)];s('build','lps[0] is 0.',v(0));for(let i=1,k=0;i<t.length;i++){while(k&&t[i]!==t[k])k=lps[k-1];const m=t[i]===t[k];if(m)k++;lps[i]=k;s('build',`lps[${i}] = ${k}.`,v(i),{},i>1?[`lps for "${t.slice(0,i+1)}"?`,[`${k}`,`${k+1}`],0]:null);}const k=lps.at(-1),b=t.length-k,ok=k>0&&t.length%b===0;s('block',`Candidate block length ${t.length} − ${k} = ${b}.`,v(-1));s('ans',ok?`True: "${t.slice(0,b)}" repeated.`:'False.',v(-1),{},[`Does ${b} divide ${t.length} with a real overlap?`,['Yes','No'],ok?0:1]);}},
{title:'Walkthrough: shortest palindrome (hard)',intro:'Find the longest palindromic <strong>prefix</strong> using lps of <code>s + "#" + reverse(s)</code>.',inputs:{text:'aacecaaa'},check:v=>v.text.length>8?'Up to 8 characters.':'',
code:`def shortest(s):
    t = s + "#" + s[::-1]                  #@join
    k = build_lps(t)[-1]                   #@lps
    return s[k:][::-1] + s                 #@ans`,
trace(s,{text:w}){const r=[...w].reverse().join(''),t=w+'#'+r,lps=[0];for(let i=1,k=0;i<t.length;i++){while(k&&t[i]!==t[k])k=lps[k-1];if(t[i]===t[k])k++;lps[i]=k;}const k=lps.at(-1);s('join',`Join: ${t}`,[A([...t])]);s('lps',`The last lps value is ${k}.`,[A([...t],{hit:[...Array(k).keys()]}),A(lps)],{},['What does that number measure?',['Longest palindromic prefix','Longest common letter'],0]);const add=[...w.slice(k)].reverse().join('');s('ans',`Add "${add}" in front: ${add+w}.`,[A([...(add+w)],{hit:[...Array(add.length).keys()]})],{},['What must be added in front?',[`Reverse of "${w.slice(k)||'nothing'}"`,'The whole string'],0]);}}]}
//== 34_matrix_traversal
{brute:['Keep a visited grid (extra cells, n×n)',n=>n*n,'Four walls (extra variables)',n=>4],
drive:{intro:'Rotate a matrix 90°: where does each value go?',hint:'Row r, column c moves to row c, column n−1−r.',
init:()=>({m:[[1,2,3],[4,5,6],[7,8,9]],out:[['','',''],['','',''],['','','']],k:0}),view:t=>[G(t.m,{cur:[t.k/3|0,t.k%3]}),G(t.out)],ask:t=>`Value ${t.m[t.k/3|0][t.k%3]} goes to (row, col)?`,
actions:t=>{const r=t.k/3|0,c=t.k%3;return [[c,2-r],[2-c,r],[r,c]].map(x=>x+'').filter((v,i,a)=>a.indexOf(v)===i).sort().map(x=>'('+x+')');},
right(t){const r=t.k/3|0,c=t.k%3;return this.actions(t).indexOf('('+c+','+(2-r)+')');},go:t=>{const r=t.k/3|0,c=t.k%3;t.out[c][2-r]=t.m[r][c];t.k++;return 'Placed.';},done:t=>t.k>=9?'Rotated clockwise.':''},
first:{title:'Walkthrough: spiral order',inputs:{rows:3,cols:4},check:v=>v.rows<1||v.cols<1||v.rows>5||v.cols>5?'rows and cols from 1 to 5.':'',
trace(s,{rows,cols}){const m=Array.from({length:rows},(_,r)=>Array.from({length:cols},(_,c)=>r*cols+c+1));let t=0,b=rows-1,l=0,r=cols-1;const out=[],seen=[];const v=()=>[G(m,{hit:seen}),S('out',out)],R=(a,z,d)=>Array.from({length:Math.max(0,(z-a)*d+1)},(_,i)=>a+i*d);const walk=(tag,say,cells,dir)=>{cells.forEach(([i,j])=>{seen.push([i,j]);out.push(m[i][j]);});s(tag,say,v(),{top:t,bottom:b,left:l,right:r},tag!=='top'?['Which way now?',['Right','Down','Left','Up'],dir]:null);};s('top','Four walls.',v());while(t<=b&&l<=r){walk('top','Top side.',R(l,r,1).map(c=>[t,c]),0);t++;if(t<=b)walk('right','Right side.',R(t,b,1).map(i=>[i,r]),1);r--;if(t<=b&&l<=r){walk('bot','Bottom side.',R(r,l,-1).map(c=>[b,c]),2);b--;}if(l<=r&&t<=b){walk('left','Left side.',R(b,t,-1).map(i=>[i,l]),3);l++;}}s('end','All read.',v());}},
walks:[
{title:'Walkthrough: diagonal traverse (easy)',intro:'Cells on one diagonal share <code>r + c</code>. Flip direction every other diagonal.',inputs:{},
code:`def diagonal(m):
    out = []
    for d in range(len(m) + len(m[0]) - 1):
        cells = [(r, d-r) for r in range(len(m)) if 0 <= d-r < len(m[0])]   #@pick
        if d % 2 == 0: cells.reverse()     #@flip
        out += [m[r][c] for r, c in cells] #@add
    return out                             #@end`,
trace(s){const m=[[1,2,3],[4,5,6],[7,8,9]],out=[];const v=h=>[G(m,{hit:h}),S('out',out)];for(let d=0;d<5;d++){const c=[0,1,2].filter(r=>d-r>=0&&d-r<3).map(r=>[r,d-r]);s('pick',`Diagonal r + c = ${d}.`,v(c));if(d%2===0)c.reverse();s('flip',d%2?'Go down-left.':'Go up-right.',v(c),{},['Direction of this diagonal?',['Up-right','Down-left'],d%2]);c.forEach(([r,k])=>out.push(m[r][k]));s('add','Append the values.',v(c));}s('end',`Result: [${out}].`,v([]));}},
{title:'Walkthrough: game of life (hard)',intro:'Update in place: store the new state in a second bit so the old one stays readable.',inputs:{},
code:`def step(b):
    for r, c in cells(b):
        live = sum(b[x][y] & 1 for x, y in around(r, c))   #@count
        if live == 3 or (b[r][c] & 1 and live == 2):
            b[r][c] |= 2                   #@alive
    for r, c in cells(b):
        b[r][c] >>= 1                      #@shift`,
trace(s){const b=[[0,1,0],[0,1,0],[0,1,0]],v=c=>[G(b,{cur:c,hit:b.flatMap((row,r)=>row.map((x,y)=>x&1?[r,y]:null)).filter(Boolean)})];s('count','A blinker. Green = alive now.',v());for(let r=0;r<3;r++)for(let c=0;c<3;c++){let n=0;for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)if((x||y)&&b[r+x]?.[c+y]&1)n++;const live=n===3||((b[r][c]&1)&&n===2);s('count',`(${r},${c}) has ${n} live neighbour(s).`,v([r,c]));if(live)b[r][c]|=2;s('alive',live?'It lives next turn (bit 2 set).':'It is dead next turn.',v([r,c]),{},['Alive next turn?',['Yes','No'],live?0:1]);}b.forEach(row=>row.forEach((x,i)=>row[i]=x>>1));s('shift','Shift: the vertical line became horizontal.',v());}}]}
//== 35_divide_and_conquer
{brute:['Quadratic sorting',n=>n*n/2,'Merge sort',n=>n*Math.log2(n)],
drive:{intro:'Do the merge step yourself.',hint:'Take the smaller of the two fronts.',
init:()=>({x:[2,6,9],y:[1,4,10],out:[]}),view:t=>[S('left half',t.x),S('right half',t.y),S('merged',t.out)],ask:()=>'Take from which side?',actions:()=>['Left','Right'],
right:t=>!t.y.length||(t.x.length&&t.x[0]<=t.y[0])?0:1,go:t=>{t.out.push((!t.y.length||(t.x.length&&t.x[0]<=t.y[0])?t.x:t.y).shift());return 'Taken.';},done:t=>t.x.length||t.y.length?'':'Sorted: '+t.out},
first:{title:'Walkthrough: merge sort',inputs:{nums:[5,2,4,1]},check:v=>v.nums.length>8?'Up to 8 numbers.':'',
trace(s,{nums}){const stack=[];const v=(...m)=>[S('recursion path',stack),...m];(function go(a){stack.push('['+a+']');if(a.length<=1){s('base',`[${a}] is sorted.`,v(A(a)));stack.pop();return a;}const m=a.length>>1;s('split',`Split into [${a.slice(0,m)}] and [${a.slice(m)}].`,v(A(a)));const x=go(a.slice(0,m)),y=go(a.slice(m)),out=[];while(x.length&&y.length){const p=x[0],q=y[0],l=p<=q;s('merge',`Fronts ${p} and ${q}: take ${l?p:q}.`,v(S('left',x),S('right',y),S('merged',out)),{},p!==q?['Which goes next?',[`${p}`,`${q}`],l?0:1]:null);out.push((l?x:y).shift());}const r=out.concat(x,y);s('done',`Merged: [${r}].`,v(A(r)));stack.pop();return r;})(nums);}},
walks:[
{title:'Walkthrough: quickselect for kth largest (medium)',intro:'Partition around a pivot, then recurse into only ONE side.',inputs:{nums:[3,2,1,5,6,4],k:2},check:v=>v.k<1||v.k>v.nums.length?'k between 1 and the length.':'',
code:`def kth(a, k):
    t = len(a) - k; l, r = 0, len(a) - 1   #@start
    while True:
        p = partition(a, l, r)             #@part
        if p == t: return a[p]             #@found
        if p < t: l = p + 1                #@right
        else: r = p - 1                    #@left`,
trace(s,{nums,k}){const a=[...nums],t=a.length-k;let l=0,r=a.length-1;const v=(p)=>[A(a,{p:{pivot:p},dim:a.map((_,i)=>i).filter(i=>i<l||i>r)})];s('start',`In sorted order the answer sits at index ${t}.`,v(-1));while(true){const x=a[r];let p=l;for(let i=l;i<r;i++)if(a[i]<x){[a[i],a[p]]=[a[p],a[i]];p++;}[a[p],a[r]]=[a[r],a[p]];s('part',`Pivot ${x} is now at its final index ${p}.`,v(p),{target:t});if(p===t){s('found',`Answer: ${a[p]}.`,v(p),{},[`Pivot index ${p}, target ${t}. Next?`,['Stop, found','Keep searching'],0]);return;}const go=p<t;if(go)l=p+1;else r=p-1;s(go?'right':'left',`Only the ${go?'right':'left'} side matters.`,v(-1),{},[`Pivot index ${p}, target ${t}. Search?`,['Right side','Left side'],go?0:1]);}}},
{title:'Walkthrough: count smaller with merge sort (hard)',intro:'While merging, when a left item goes out, every right item already taken was smaller and came after it.',inputs:{nums:[5,2,6,1]},check:v=>v.nums.length>6?'Up to 6 numbers.':'',
code:`def merge(left, right):
    out, taken = [], 0
    while left or right:
        if right and (not left or right[0].val < left[0].val):
            out.append(right.pop(0)); taken += 1   #@right
        else:
            item = left.pop(0)
            res[item.idx] += taken         #@left
            out.append(item)
    return out                             #@done`,
trace(s,{nums}){const res=nums.map(()=>0);const v=(x,y,o)=>[S('left',x.map(i=>nums[i])),S('right',y.map(i=>nums[i])),S('merged',o.map(i=>nums[i])),A(res)];(function go(ids){if(ids.length<2)return ids;const m=ids.length>>1,x=go(ids.slice(0,m)),y=go(ids.slice(m)),o=[];let t=0;while(x.length||y.length){const q=x.length&&y.length?['Which goes out first?',[`Left ${nums[x[0]]}`,`Right ${nums[y[0]]}`],nums[y[0]]<nums[x[0]]?1:0]:null;if(y.length&&(!x.length||nums[y[0]]<nums[x[0]])){o.push(y.shift());t++;s('right',`Right item out. taken = ${t}.`,v(x,y,o),{taken:t},q);}else{const i=x.shift();res[i]+=t;o.push(i);s('left',`${nums[i]} goes out: add ${t} to its count.`,v(x,y,o),{taken:t},q);}}s('done','Half merged.',v([],[],o));return o;})(nums.map((_,i)=>i));s('done',`Counts: [${res}].`,[A(nums),A(res)]);}}]}
//== 36_backtracking_pruning
{brute:['All boards, one queen per row (n/100 size)',n=>(n/100)**(n/100),'With pruning, roughly n!',n=>{let f=1;for(let i=2;i<=Math.min(n/100,100);i++)f*=i;return f;}],
drive:{intro:'Place 4 queens, one per row. You choose the column.',hint:'That square is attacked, or it leads to a dead end.',
init:()=>({q:[],sol:[1,3,0,2]}),view:t=>[G(Array.from({length:4},(_,r)=>Array.from({length:4},(_,c)=>t.q[r]===c?'♛':'')))],ask:t=>`Column for row ${t.q.length}? (a choice that can still be finished)`,actions:()=>['0','1','2','3'],
right:t=>t.sol[t.q.length],go:t=>{t.q.push(t.sol[t.q.length]);return 'Safe and solvable.';},done:t=>t.q.length===4?'Solved: all four are safe.':''},
first:{title:'Walkthrough: N-Queens',inputs:{n:4},check:v=>v.n<4||v.n>5?'n can be 4 or 5.':'',
trace(s,{n}){const b=Array.from({length:n},()=>Array(n).fill('')),q=[];const v=c=>[G(b,{cur:c})];(function go(r){if(r===n){s('done','All queens are safe.',v());return true;}for(let c=0;c<n;c++){const bad=q.some((x,i)=>x===c||Math.abs(x-c)===r-i),ask=['Is this square safe?',['Safe','Attacked'],bad?1:0];if(bad){s('prune',`(${r},${c}) is attacked.`,v([r,c]),{},ask);continue;}b[r][c]='♛';q.push(c);s('put',`Queen at (${r},${c}).`,v([r,c]),{},ask);if(go(r+1))return true;b[r][c]='';q.pop();s('undo',`Dead end. Remove (${r},${c}).`,v([r,c]));}return false;})(0);}},
walks:[
{title:'Walkthrough: count all solutions (N-Queens II)',intro:'Do not stop at the first solution. Count and keep backtracking.',inputs:{},
code:`def total(n):
    count = 0
    def place(r):
        nonlocal count
        if r == n: count += 1; return      #@found
        for c in range(n):
            if safe(r, c):
                add(r, c)                  #@put
                place(r + 1)
                remove(r, c)               #@undo
    place(0)
    return count                           #@end`,
trace(s){const n=4,b=Array.from({length:n},()=>Array(n).fill('')),q=[];let count=0;const v=c=>[G(b,{cur:c})];(function go(r){if(r===n){count++;s('found',`Solution number ${count}.`,v(),{count},['After a solution, what do we do?',['Keep searching','Stop'],0]);return;}for(let c=0;c<n;c++)if(!q.some((x,i)=>x===c||Math.abs(x-c)===r-i)){b[r][c]='♛';q.push(c);s('put',`Queen at (${r},${c}).`,v([r,c]),{count});go(r+1);b[r][c]='';q.pop();s('undo',`Take it back from (${r},${c}).`,v([r,c]),{count});}})(0);s('end',`${count} solutions for n = 4.`,v(),{count});}},
{title:'Walkthrough: sudoku solver (hard)',intro:'A 4×4 sudoku: each row, column and 2×2 box needs 1 to 4.',inputs:{},
code:`def solve(board):
    cell = next_empty(board)
    if not cell: return True               #@done
    r, c = cell
    for d in digits:
        if not valid(r, c, d): continue    #@prune
        board[r][c] = d                    #@put
        if solve(board): return True
        board[r][c] = "."                  #@undo
    return False`,
trace(s){const b=[[1,0,0,4],[0,4,1,0],[2,0,0,3],[0,3,2,0]],v=c=>[G(b.map(r=>r.map(x=>x||'')),{cur:c})];(function go(){let r=b.findIndex(x=>x.includes(0));if(r<0){s('done','Solved.',v());return true;}const c=b[r].indexOf(0);for(let d=1;d<5;d++){const bad=b[r].includes(d)||b.some(x=>x[c]===d)||[0,1].some(i=>[0,1].some(j=>b[(r&2)+i][(c&2)+j]===d)),q=[`Can ${d} go at (${r},${c})?`,['Yes','No'],bad?1:0];if(bad){s('prune',`${d} clashes.`,v([r,c]),{},q);continue;}b[r][c]=d;s('put',`Put ${d}.`,v([r,c]),{},q);if(go())return true;b[r][c]=0;s('undo',`Remove ${d}.`,v([r,c]));}return false;})();}}]}

const I=new Set(["P","A","U"]);function O(f,a=[]){const t=e=>e?e.split(",").map(d=>d.trim()).filter(Boolean):[],n=(e,d,p)=>{if(!/^-?\d+$/.test(e))throw new Error(`field: ${d} has ${p} "${e}", which is not a whole number`);return Number(e)},o=f.split(`
`).map(e=>e.trim()).filter(e=>e&&!e.startsWith("#")).map(e=>{const d=e.split("|").map(q=>q.trim());if(d.length!==7)throw new Error(`field: a row has ${d.length} fields, not 7: "${e}"`);const[p,A,x,l,c,g,b]=d;return{id:p,name:A,year:n(x,p,"the year"),status:l,from:t(c),assumes:t(g),proved:b?n(b,p,"the proof year"):null}});return C([...a,...o]),o}function C(f){const a=new Set;for(const t of f){if(!t.id||!t.name)throw new Error(`field: a row has no id or no name: "${t.id} | ${t.name}"`);if(a.has(t.id))throw new Error(`field: two nodes are called "${t.id}"`);if(a.add(t.id),!Number.isFinite(t.year))throw new Error(`field: ${t.id} has no year`);if(!I.has(t.status))throw new Error(`field: ${t.id} has status "${t.status}"`);if(t.proved!==null&&(t.status!=="P"||!Number.isFinite(t.proved)||t.proved<t.year))throw new Error(`field: ${t.id} has a proof date that does not fit`)}for(const t of f)for(const n of[...t.from,...t.assumes])if(!a.has(n))throw new Error(`field: ${t.id} points at unknown node "${n}"`)}function U(f){const a=f.map((o,e)=>({n:o,i:e})).sort((o,e)=>o.n.year-e.n.year||o.i-e.i),t=new Map,n=[];for(;a.length;){const o=a.findIndex(({n:p})=>p.from.every(A=>t.has(A)));if(o===-1)throw new Error('field: the "from" links form a loop');const{n:e}=a.splice(o,1)[0],d=Math.max(e.year,...e.from.map(p=>t.get(p)),n.length?n[n.length-1].shown:-1/0);t.set(e.id,d),n.push({...e,shown:d})}return n}function N(f,a){return f.map(t=>{const n=new Set,o=e=>{for(const d of[...f[e].from,...f[e].assumes])n.has(a[d])||(n.add(a[d]),o(a[d]))};return o(a[t.id]),n.delete(a[t.id]),[...n]})}const z={repel:46,spring:.05,rest:30,center:.012,mass:5,crowd:.8,settle:160,finish:900,rev:1};function Z(f,a=z,t=11){const n=U(f),o=n.length,e=Object.fromEntries(n.map((r,u)=>[r.id,u]));let d=t;const p=()=>(d=d*16807%2147483647)/2147483647,A=N(n,e),x=n.flatMap((r,u)=>r.from.map(h=>[e[h],u])),l=new Float64Array(o),c=new Float64Array(o),g=new Float64Array(o),b=new Float64Array(o),q=new Float64Array(o),F=[];let y=0;function k(r){const u=1+a.crowd*(y/o);for(let h=0;h<r;h++){const i=.35+.65*(1-h/r);for(let s=0;s<y;s++)for(let m=s+1;m<y;m++){const w=l[s]-l[m],P=c[s]-c[m],E=Math.max(w*w+P*P,9),v=a.repel/E;g[s]+=w*v,b[s]+=P*v,g[m]-=w*v,b[m]-=P*v}for(const[s,m]of x){if(s>=y||m>=y)continue;const w=l[m]-l[s],P=c[m]-c[s],E=Math.hypot(w,P)||1,v=a.spring*(E-a.rest)/E;g[s]+=w*v,b[s]+=P*v,g[m]-=w*v,b[m]-=P*v}for(let s=0;s<y;s++){const m=a.center*u*(1+(a.mass-1)*Math.sqrt(q[s]/(o-1)));g[s]=(g[s]-l[s]*m)*.78,b[s]=(b[s]-c[s]*m)*.78,l[s]+=g[s]*i,c[s]+=b[s]*i}}}for(let r=0;r<o;r++){const u=n[r].from.map(i=>e[i]);let h=0;for(let i=0;i<y;i++)h=Math.max(h,Math.hypot(l[i],c[i]));if(r===0)l[r]=0,c[r]=0;else if(u.length){let i=0,s=0;for(const w of u)i+=l[w],s+=c[w];i/=u.length,s/=u.length;let m=Math.hypot(i,s)>1?Math.atan2(s,i):p()*Math.PI*2;m+=(p()-.5)*1.4,l[r]=i+Math.cos(m)*a.rest*.8,c[r]=s+Math.sin(m)*a.rest*.8}else{const i=p()*Math.PI*2;l[r]=Math.cos(i)*(h+a.rest),c[r]=Math.sin(i)*(h+a.rest)}y=r+1;for(const i of A[r])i<r&&(q[i]+=1);for(let i=0;i<r;i++)A[i].includes(r)&&(q[r]+=1);k(r===o-1?a.finish:a.settle),F.push({x:Array.from(l.subarray(0,y)),y:Array.from(c.subarray(0,y)),mass:Array.from(q.subarray(0,y))})}const M=[],$=n.map((r,u)=>({i:u,year:r.proved})).filter(r=>r.year!==null&&r.year>n[r.i].shown).sort((r,u)=>r.year-u.year||r.i-u.i),j=new Set(n.map((r,u)=>u).filter(r=>n[r].status==="P"&&!$.some(u=>u.i===r))),S=(r,u,h)=>{for(;$.length&&$[0].i<h&&(u?$[0].year<r:$[0].year<=r);){const i=$.shift();j.add(i.i),M.push({kind:"proof",i:i.i,year:i.year,born:h,proven:new Set(j)})}};for(let r=0;r<o;r++)S(n[r].shown,!0,r),M.push({kind:"new",i:r,year:n[r].shown,born:r+1,proven:new Set(j)}),S(n[r].shown,!1,r+1);return S(1/0,!1,o),{nodes:n,edges:x,frames:F,events:M}}function T(f,a=z,t=11){const n=f.map(e=>`${e.id}|${e.year}|${e.from.join(",")}|${e.assumes.join(",")}`).join(`
`)+`
`+U(f).map(e=>e.id).join(",")+`
`+JSON.stringify(a)+`
`+t;let o=2166136261;for(let e=0;e<n.length;e++)o^=n.charCodeAt(e),o=Math.imul(o,16777619);return(o>>>0).toString(16).padStart(8,"0")}function B(f,a,t=z,n=11){const o=U(f),e=o.length;if(!e)throw new Error("field: no rows, so there is nothing to lay out");if(a.stamp!==T(f,t,n)||a.x.length!==e||a.y.length!==e)throw new Error("field: the stored layout does not belong to these rows. Run: node src/viz/build-field-layout.mjs");const d=Object.fromEntries(o.map((l,c)=>[l.id,c])),p=new Array(e).fill(0);for(const l of N(o,d))for(const c of l)p[c]+=1;const A=o.flatMap((l,c)=>l.from.map(g=>[d[g],c])),x=new Set(o.map((l,c)=>c).filter(l=>o[l].status==="P"));return{nodes:o,edges:A,frames:[{x:Array.from(a.x),y:Array.from(a.y),mass:p}],events:[{kind:"new",i:e-1,year:o[e-1].shown,born:e,proven:x}]}}const G=O(`
count      | counting                                     | -30000 | A |                        |                       |
tally      | tally marks                                  | -20000 | A | count                  |                       |
numerals   | written numerals                             | -3400  | A | tally                  |                       |
add        | addition                                     | -3000  | A | count                  |                       |
sub        | subtraction                                  | -3000  | A | add                    |                       |
mul        | multiplication                               | -2600  | A | add                    |                       |
div        | division                                     | -2600  | A | mul, sub               |                       |
frac       | fractions                                    | -1800  | A | div                    |                       |
unitfrac   | unit fractions (Egypt)                       | -1650  | A | frac                   |                       |
abacus     | counting board                               | -500   | A | numerals, add          |                       |
base60     | place value in base 60                       | -2000  | A | numerals               | mul                   |
zero       | zero as a placeholder                        | -300   | A | base60                 |                       |
base10     | decimal place value                          | 480    | A | numerals, zero         | mul                   |
measure    | measuring length                             | -3000  | A | count                  |                       |
angle      | angles                                       | -1500  | A | measure                |                       |
circle     | the circle                                   | -3000  | A | measure                |                       |
area       | areas of rectangles and triangles            | -2000  | P | measure, mul           |                       | -300
volume     | volumes of solids                            | -1850  | P | area                   |                       | -370
triples    | Pythagorean triples                          | -1800  | A | area                   | mul                   |
quadratic  | solving quadratics                           | -1800  | P | area                   | mul, div              | -300
linear     | linear equations                             | -1650  | A | div, frac              |                       |
sqrt       | square roots by approximation                | -1700  | A | quadratic              | div                   |
cuberoot   | cube roots                                   | -100   | A | sqrt, volume           |                       |
piapprox   | a rough value for pi                         | -1650  | A | circle, area           |                       |
figurate   | triangular and square numbers                | -500   | P | add                    | mul                   |
sumn       | sums of 1..n and of squares                  | -500   | P | figurate               | deduction             | -250
evenodd    | even and odd                                 | -500   | P | div                    | deduction             |
deduction  | deductive proof                              | -550   | A |                        |                       |
logic      | rules of logic (syllogism)                   | -350   | A | deduction              |                       |
thales     | Thales' theorem                              | -550   | P | deduction, angle       | circle                |
proportion | ratio and proportion                         | -550   | P | frac, measure          | deduction             | -370
pyth       | Pythagorean theorem                          | -500   | P | triples, deduction     | area                  |
irrational | root 2 is not a fraction                     | -430   | P | pyth, evenodd          | deduction             |
incommens  | theory of incommensurables                   | -370   | P | irrational, proportion | deduction             |
axioms     | Euclid's axioms and postulates               | -300   | A | deduction, construct   | logic, measure        |
parallel   | the parallel postulate                       | -300   | A | axioms                 |                       |
parproof   | can the parallel postulate be proved?        | -100   | U | parallel               | deduction             |
congruent  | congruent triangles                          | -550   | P | deduction, angle       | axioms                | -300
trisum     | angle sum of a triangle                      | -500   | P | angle, thales          | parallel, congruent   | -300
similar    | similar triangles                            | -550   | P | proportion, angle      | parallel, congruent   | -300
construct  | ruler and compass constructions              | -450   | P | circle, measure        | deduction             |
squaring   | squaring the circle                          | -440   | U | construct, piapprox    |                       |
doubling   | doubling the cube                            | -430   | U | construct, volume      |                       |
trisect    | trisecting an angle                          | -420   | U | construct, angle       |                       |
polygons   | constructible regular polygons               | -450   | P | construct              | pyth                  | -300
solids     | the five regular solids                      | -450   | P | polygons, volume       | deduction             | -360
primes     | prime numbers                                | -500   | P | div                    |                       |
infprimes  | there are infinitely many primes             | -300   | P | primes, deduction      | mul                   |
gcd        | Euclid's algorithm                           | -300   | P | div, sub               | deduction             |
euclidlem  | Euclid's lemma on prime divisors             | -300   | P | primes, gcd            |                       |
sieve      | sieve of Eratosthenes                        | -240   | P | primes                 |                       |
perfect    | perfect numbers                              | -300   | P | primes                 | mul, geoseries        |
oddperfect | is there an odd perfect number?              | 100    | U | perfect                |                       |
amicable   | amicable numbers                             | -500   | A | div                    | add                   |
geoseries  | sum of a geometric series                    | -1650  | P | mul, frac              | proportion, deduction | -300
exhaustion | method of exhaustion                         | -430   | P | proportion, area       | deduction             | -370
circlearea | area of a circle                             | -430   | P | exhaustion, piapprox   | circle                | -370
pibounds   | pi between 3 10/71 and 3 1/7                 | -250   | P | circlearea, sqrt       | polygons              |
pizu       | pi to seven places (Zu Chongzhi)             | 480    | P | pibounds               | base10                |
piratio    | is pi a ratio of whole numbers?              | -250   | U | pibounds, irrational   |                       |
sphere     | volume and surface of a sphere               | -225   | P | exhaustion, volume     | circlearea            |
parabola   | quadrature of the parabola                   | -240   | P | exhaustion, geoseries  | conics                |
slices     | volumes by equal slices (Zu Geng)            | 500    | A | sphere                 | volume                |
conics     | conic sections                               | -350   | P | doubling, similar      |                       |
pappus     | Pappus's theorems                            | 320    | P | conics, similar        |                       |
isoperim   | the circle encloses the most area            | -150   | A | circlearea, polygons   |                       |
heron      | Heron's formula                              | 60     | P | area, sqrt             | pyth                  |
chords     | table of chords (trigonometry)               | -140   | P | similar, circle        | pyth, base60          |
ptolemy    | Ptolemy's theorem                            | 150    | P | chords                 | similar               |
sine       | table of sines                               | 499    | A | chords                 |                       |
spherical  | geometry on a sphere                         | 100    | P | sphere, chords         |                       |
sand       | naming very large numbers                    | -220   | P | numerals               | mul                   |
negative   | negative numbers                             | -100   | A | sub, linear            |                       |
systems    | solving simultaneous equations               | -100   | A | linear                 | negative              |
diophant   | equations in whole numbers                   | 250    | A | linear, quadratic      | frac                  |
unknown    | a symbol for the unknown                     | 250    | A | diophant               |                       |
kuttaka    | linear equations in whole numbers (kuttaka)  | 499    | A | gcd, linear            |                       |
remainder  | the Chinese remainder problem                | 400    | A | div                    |                       |
arrange    | counting arrangements (Pingala)              | -200   | A | count                  | mul                   |
magic      | magic squares                                | -100   | A | add                    |                       |
zeno       | Zeno's paradoxes                             | -450   | U | div, measure           |                       |
infinite   | is the infinite actual or only potential?    | -350   | U | zeno, deduction        |                       |
`);export{C as c,Z as g,G as n,O as p,B as s};

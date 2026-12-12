// Each path follows the centreline of a handwritten letter.
const letters={
 S:['M4 50 C-1 68 35 61 30 46 C27 36 6 32 12 18 C18 4 45 0 42 13 Q39 20 32 22',39],
 M:['M0 58 Q-8 67 4 58 Q13 47 25 9 Q33 -7 29 12 L16 56 Q39 12 48 9 Q55 6 47 25 L33 57 Q58 11 65 10 Q70 9 62 27 Q43 68 63 51',62],
 o:['M0 51 Q17 26 23 37 Q27 43 17 55 Q7 64 7 55 Q8 44 19 37 Q15 48 29 44',26],
 h:['M0 51 Q28 23 29 7 Q28 -1 18 12 Q10 26 2 58 Q19 36 24 38 Q29 38 21 50 Q13 65 31 50',30],
 a:['M0 51 Q17 30 22 39 Q14 33 4 49 Q-2 67 15 52 L24 39 Q12 66 30 51',28],
 n:['M0 51 Q12 29 10 41 L3 58 Q23 34 26 39 Q29 40 20 53 Q16 64 33 50',31],
 A:['M0 56 Q-10 65 1 63 Q22 56 43 10 Q47 2 47 10 L36 59 Q36 64 48 51 M8 46 Q25 40 46 40',46],
 d:['M0 51 Q17 29 22 39 Q15 35 6 48 Q-2 63 8 58 Q26 49 40 9 Q44 -2 37 7 Q27 21 19 55 Q17 62 32 51',30],
 k:['M0 51 Q25 23 27 7 Q26 1 18 12 Q8 29 2 58 Q15 36 24 38 Q32 40 12 48 Q17 64 31 51',29],
 i:['M0 51 Q15 30 12 41 Q-2 68 20 52 Q30 45 41 44 M16 28 l1 -2',37]}
const svgNS='http://www.w3.org/2000/svg'
function shape(tag,attrs){const node=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));return node}
let signatureFrame=0
export function signature(){
 cancelAnimationFrame(signatureFrame)
 const svg=shape('svg',{viewBox:'-14 -15 446 112',role:'img','aria-label':'Mohan Addanki, handwritten signature'})
 const strokes=[]
 let offset=0
 function addStroke(d,x,width){
  const path=shape('path',{d,transform:'translate('+x+' 0)',fill:'none',stroke:'#fff8ef','stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round'})
  svg.append(path);const length=path.getTotalLength();path.style.strokeDasharray=String(length);path.style.strokeDashoffset=String(length)
  strokes.push({path,x,length})
 }
 for(const char of 'Mohan Addanki'){
  if(char===' '){offset+=18;continue}
  const [d,width]=letters[char]
  // Lift the pen for the crossbar and the dot.
  for(const stroke of d.match(/M[^M]+/g))addStroke(stroke,offset,char==='M'||char==='A'?2.8:2.35)
  offset+=width
 }
 addStroke('M405 55 C424 48 424 57 400 62 C331 75 180 65 112 75 C77 80 131 83 180 77',offset-405,1.45)
 const sparks=Array.from({length:9},(_,i)=>{const dot=shape('circle',{r:2.1-i*.18,fill:i<3?'#fff6da':'#a6d9ff',opacity:0});svg.append(dot);return dot})
 document.getElementById('signature').replaceChildren(svg)
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){for(const s of strokes)s.path.style.strokeDashoffset='0';return}
 const total=strokes.reduce((n,s)=>n+s.length,0),start=performance.now(),trail=[]
 function draw(now){
  if(!document.getElementById('intro').open)return
  const u=Math.max(0,Math.min(1,(now-start-620)/2680)),ease=u*u*(3-2*u)
  let remaining=ease*total,tip
  for(const s of strokes){
   const ink=Math.min(s.length,Math.max(0,remaining));s.path.style.strokeDashoffset=String(s.length-ink)
   if(remaining>=0&&remaining<=s.length){const p=s.path.getPointAtLength(ink);tip=[p.x+s.x,p.y]}
   remaining-=s.length
  }
  if(tip)trail.unshift(tip);trail.length=Math.min(trail.length,sparks.length)
  sparks.forEach((dot,i)=>{const p=trail[i];if(p){dot.setAttribute('cx',p[0]);dot.setAttribute('cy',p[1]+i*.1)}dot.setAttribute('opacity',u>0&&u<1&&p?(1-i/9)*.85:0)})
  if(u<1)signatureFrame=requestAnimationFrame(draw)
 }
 signatureFrame=requestAnimationFrame(draw)
}

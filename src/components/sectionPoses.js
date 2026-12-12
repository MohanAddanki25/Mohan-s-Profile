// Source coordinates from the transparent 1536 × 1024 sprite sheet.
// Polygon boundaries separate adjacent gestures and the two rows of feet.
const poses = [
 ['about', 'right', '75 0 220 541', '75,0 250,0 250,140 294,170 294,390 267,541 183,541 151,537 75,537'],
 ['projects', 'left', '654 0 282 540', '654,0 920,0 920,380 936,535 837,540 800,521 704,534 680,340 654,230 685,145 654,110'],
 ['education', 'right', '365 590 292 429', '365,590 657,590 657,1019 365,1019'],
 ['skills', 'left', '355 0 315 552', '355,0 540,0 540,132 670,132 670,163 568,238 569,552 355,552'],
 ['career', 'right', '684 532 230 492', '706,552 774,532 800,532 836,562 852,640 914,685 914,1024 684,1024 684,588'],
 ['certifications', 'left', '1287 0 214 557', '1287,0 1501,0 1501,557 1430,552 1370,554 1287,557'],
 ['achievements', 'right', '921 0 368 545', '921,0 1289,0 1289,545 1135,545 1100,526 1059,534 960,541 956,380 921,284'],
 ['lab', 'right', '42 539 264 485', '42,539 105,539 169,540 200,554 306,567 306,1024 42,1024'],
 ['activity', 'left', '1268 553 228 471', '1268,580 1362,554 1414,553 1460,586 1496,640 1496,1024 1268,1024'],
 ['contact', 'right', '982 529 216 495', '982,551 1045,543 1080,529 1110,532 1154,564 1198,620 1198,1024 982,1024']
]
export function sectionPoses(){
 const ns='http://www.w3.org/2000/svg'
 function node(tag,attrs){
  const element=document.createElementNS(ns,tag)
  for(const [name,value] of Object.entries(attrs))element.setAttribute(name,value)
  return element
 }
 for(const [id,side,viewBox,points] of poses){
  const section=document.getElementById(id)
  const content=document.createElement('div')
  content.className='section-copy'
  content.append(...section.childNodes)
  const figure=document.createElement('div')
  figure.className='presenter'
  figure.setAttribute('aria-hidden','true')
  const svg=node('svg',{viewBox,focusable:'false'})
  const clip=node('clipPath',{id:'cut-'+id})
  clip.append(node('polygon',{points}))
  const image=node('image',{width:1536,height:1024,href:'/images/section-poses.webp','clip-path':'url(#cut-'+id+')'})
  svg.append(clip,image)
  figure.append(svg)
  section.classList.add('presented','pose-'+side)
  section.append(content,figure)
 }
}

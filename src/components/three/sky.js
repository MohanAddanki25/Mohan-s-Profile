// Canvas projection remains available without WebGL or network access.
export function sky(){
 const canvas=document.querySelector('#cosmos'),ctx=canvas.getContext('2d'),hero=document.querySelector('.hero'),motion=matchMedia('(prefers-reduced-motion: reduce)')
 let frame=0,visible=true,px=0,py=0
 const stars=Array.from({length:125},(_,i)=>[Math.sin(i*721.1)*43758%1,Math.cos(i*515.3)*31571%1,i%4])
 function draw(time){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,1.6),mobile=w<700
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h)
 for(const [x,y,s] of stars){ctx.fillStyle='rgba(210,219,255,'+(.19+s*.13)+')';ctx.fillRect(Math.abs(x)*w,Math.abs(y)*h,s===3?1.6:1,s===3?1.6:1)}
 if(!hero.classList.contains('has-webgl')){
 const cx=w*(mobile?.58:.745),cy=mobile?146:h*.48,r=mobile?81:Math.min(w*.156,h*.27),t=motion.matches?0:time*.00012
 ctx.save();ctx.translate(cx+px*5,cy+py*4);const aura=ctx.createRadialGradient(0,0,r*.45,0,0,r*1.9);aura.addColorStop(0,'#7771ff35');aura.addColorStop(.55,'#6d61ee22');aura.addColorStop(1,'#5846d900');ctx.fillStyle=aura;ctx.fillRect(-r*2,-r*2,r*4,r*4)
 for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(0,0,r*(1.35+i*.07),r*(.30+i*.028),-.48+i*.18,0,Math.PI*2);ctx.strokeStyle=i===2?'#aaa0eeac':'#9798d34a';ctx.stroke()}
 const points=[]
 for(let j=0;j<=22;j++){points[j]=[];const lat=(j/22-.5)*Math.PI;for(let k=0;k<38;k++){const lon=k/38*2*Math.PI+t+px*.13+.13*Math.sin(lat*4+t);const x=Math.cos(lat)*Math.cos(lon),z=Math.cos(lat)*Math.sin(lon),y=Math.sin(lat);points[j][k]=[r*(x*.95-y*.30),r*(x*.30+y*.95),z]}}
 for(let j=1;j<22;j++)for(let k=0;k<38;k++){const [x,y,z]=points[j][k];if(z<-.25)continue;ctx.strokeStyle='rgba('+Math.round(145+70*z)+',161,255,'+(.2+.48*Math.max(z,0))+')';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(...points[j][(k+1)%38].slice(0,2));ctx.lineTo(...points[j+1][k].slice(0,2));ctx.closePath();ctx.stroke();if((j+k)%5===0){ctx.fillStyle='#c7dfff';ctx.fillRect(x-1,y-1,2,2)}}
 for(let i=0;i<5;i++){
 const angle=t*(2.4+i*.3)+i*1.74,rx=r*(1.35+i*.07),ry=r*(.30+i*.028),tilt=-.48+i*.18
 const x=rx*Math.cos(angle),y=ry*Math.sin(angle),sx=x*Math.cos(tilt)-y*Math.sin(tilt),sy=x*Math.sin(tilt)+y*Math.cos(tilt)
 ctx.beginPath();ctx.arc(sx,sy,2.3+.9*Math.sin(angle),0,Math.PI*2);ctx.shadowColor='#92cfff';ctx.shadowBlur=10;ctx.fillStyle='#def7ff';ctx.fill();ctx.shadowBlur=0}
 ctx.restore()}
 if(visible&&!document.hidden&&!motion.matches)frame=requestAnimationFrame(draw)
 }
 function restart(){cancelAnimationFrame(frame);if(visible&&!document.hidden)draw(performance.now())}
 hero.addEventListener('pointermove',e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5});new IntersectionObserver(([v])=>{visible=v.isIntersecting;restart()}).observe(hero);addEventListener('resize',restart);document.addEventListener('visibilitychange',restart);motion.addEventListener('change',restart);restart()
}

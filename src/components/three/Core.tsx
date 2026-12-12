import {useEffect,useMemo,useRef,useState} from 'react'
import {Canvas,useFrame} from '@react-three/fiber'
import {Icosahedron,Torus} from '@react-three/drei'
import {AdditiveBlending,type Group,type Mesh} from 'three'

const vertex = `varying vec3 n; varying vec3 eye; varying vec3 pos;
void main(){vec4 mv=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);eye=normalize(-mv.xyz);pos=position;gl_Position=projectionMatrix*mv;}`
const fragment = `uniform float time;varying vec3 n;varying vec3 eye;varying vec3 pos;
void main(){float rim=pow(1.-max(0.,dot(normalize(n),normalize(eye))),2.1);
float wave=sin(pos.y*12.+3.*sin(pos.x*3.+time*.55)+time);
float river=pow(max(0.,wave),12.);
vec3 color=mix(vec3(.018,.022,.075),vec3(.12,.095,.34),wave*.5+.5);
color+=river*vec3(.12,.28,.42)+rim*vec3(.55,.52,1.);
gl_FragColor=vec4(color,1.);}`
function Orbit({index}:{index:number}){
 const shuttle=useRef<Mesh>(null),radius=1.65+index*.17
 useFrame(({clock})=>{const a=clock.elapsedTime*(.36+index*.09)+index*2;if(shuttle.current)shuttle.current.position.set(radius*Math.cos(a),radius*Math.sin(a),0)})
 return <group rotation={[.97+index*.26,.24+index*.29,-.28+index*.72]}>
 <Torus args={[radius,.007,5,144]}><meshBasicMaterial color={index%2?'#8fdcff':'#b9a1ff'}/></Torus>
 <mesh ref={shuttle}><sphereGeometry args={[.044,12,10]}/><meshBasicMaterial color="#f3fcff"/><mesh scale={2.25}><sphereGeometry args={[.044,12,10]}/><meshBasicMaterial color="#94aeff" transparent opacity={.32} blending={AdditiveBlending} depthWrite={false}/></mesh></mesh></group>
}
function NeuralMesh(){
 const rig=useRef<Group>(null),shell=useRef<Group>(null),uniforms=useMemo(()=>({time:{value:0}}),[])
 const nodes=useMemo(()=>new Float32Array(Array.from({length:210},(_,i)=>{const y=1-i*2/209,r=Math.sqrt(1-y*y),a=i*2.399963;return [r*Math.cos(a)*1.37,y*1.37,r*Math.sin(a)*1.37]}).flat()),[])
 useFrame(({pointer,clock},dt)=>{uniforms.time.value=clock.elapsedTime;if(shell.current)shell.current.rotation.y+=Math.min(dt,.05)*.15;if(rig.current){rig.current.rotation.x+=(pointer.y*.22-rig.current.rotation.x)*.04;rig.current.rotation.y+=(pointer.x*.32-rig.current.rotation.y)*.04;rig.current.position.y=Math.sin(clock.elapsedTime*.65)*.06}})
 return <group ref={rig}><group ref={shell} rotation={[.12,0,-.24]}><mesh><sphereGeometry args={[1.29,56,40]}/><shaderMaterial uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment}/></mesh>
 <Icosahedron args={[1.34,3]}><meshBasicMaterial wireframe color="#aa9aff" transparent opacity={.38}/></Icosahedron><points><bufferGeometry><bufferAttribute attach="attributes-position" args={[nodes,3]}/></bufferGeometry><pointsMaterial size={.023} color="#c4edff"/></points></group>{[0,1,2].map(i=><Orbit key={i} index={i}/>)}</group>
}
export default function Core(){
 const [visible,setVisible]=useState(true)
 useEffect(()=>{const hero=document.querySelector('.hero')!;const obs=new IntersectionObserver(([item])=>setVisible(item.isIntersecting));obs.observe(hero);return()=>{obs.disconnect();hero.classList.remove('has-webgl')}},[])
 return <Canvas dpr={[1,1.5]} frameloop={visible?'always':'never'} camera={{position:[0,0,5.8],fov:45}} onCreated={()=>document.querySelector('.hero')?.classList.add('has-webgl')}><NeuralMesh/></Canvas>
}

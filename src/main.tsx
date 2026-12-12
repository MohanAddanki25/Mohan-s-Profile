import {Component,lazy,Suspense,type ReactNode} from 'react'
import {createRoot} from 'react-dom/client'
import {start} from './sections/portfolio.js'
const files=import.meta.glob('./data/*.json',{eager:true,import:'default'})
const data=Object.fromEntries(Object.entries(files).map(([k,v])=>[k.split('/').pop()!.replace('.json',''),v]))
start(data)
class SceneBoundary extends Component<{children:ReactNode},{failed:boolean}>{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(){document.querySelector('.hero')?.classList.remove('has-webgl')}
 render(){return this.state.failed?null:this.props.children}
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 import('./components/animations/motion').then(m=>m.activate())
 const probe=document.createElement('canvas'),gl=probe.getContext('webgl2')
 if(gl){gl.getExtension('WEBGL_lose_context')?.loseContext();const Core=lazy(()=>import('./components/three/Core'));createRoot(document.getElementById('webgl')!).render(<SceneBoundary><Suspense fallback={null}><Core/></Suspense></SceneBoundary>)}
}

const api='https://api.github.com',user='MohanAddanki25',key='ma-public-v1',ttl=3600000
async function json(url){const r=await fetch(url,{signal:AbortSignal.timeout(7000)});if(!r.ok)throw Error('GitHub '+r.status);return r.json()}
export async function github(snapshot,render){
 let cache;try{cache=JSON.parse(localStorage.getItem(key))}catch{/* storage unavailable */}
 const usable=Array.isArray(cache?.repos)&&Number.isFinite(cache.time)
 const cached=()=>render(cache.repos,'Cached GitHub data · '+new Date(cache.time).toLocaleString(),cache)
 if(usable){cached();if(Date.now()-cache.time<ttl)return}else render(snapshot,'Verified repository snapshot · refreshing GitHub…',{})
 try{const repos=[];for(let page=1;;page++){const batch=await json(api+'/users/'+user+'/repos?per_page=100&page='+page);repos.push(...batch);if(batch.length<100)break}
 const extras=await Promise.allSettled([json(api+'/users/'+user),json(api+'/users/'+user+'/events/public?per_page=6')])
 const data={repos:repos.filter(r=>!r.private),followers:extras[0].value?.followers,events:extras[1].value,time:Date.now()}
 try{localStorage.setItem(key,JSON.stringify(data))}catch{/* private mode or quota */}
 render(data.repos,'Live GitHub data · '+new Date(data.time).toLocaleString(),data)
 }catch{if(usable)cached();else render(snapshot,'Verified repository snapshot · live GitHub data unavailable',{})}
}

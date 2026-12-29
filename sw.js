// Guarda a página do jogo no celular para o app abrir rápido e sem internet. A internet vem sempre primeiro:
// quem tem sinal recebe a versão mais nova, e a cópia guardada só entra quando a rede falha ou demora.
// Se o endereço do site mudar, a página vai para o novo em vez de quebrar.
// Nada do servidor do jogo nem do Google passa por aqui.
const V='ed22f8640918',C='craque-'+V,ESPERA=4000,BASE=['./','./manifest.webmanifest','./upload-f9d2566e4e72f0ab.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await Promise.all(BASE.map(async u=>{const r=await fetch(new Request(u,{cache:'reload'}));if(!r.ok)throw Error(u+' '+r.status);await c.put(u,r)}));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('craque-')&&k!=C)await caches.delete(k);await self.clients.claim();for(const p of await self.clients.matchAll({type:'window'}))p.postMessage({versao:V})})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),casa=new URL(self.registration.scope);
 if(r.method!='GET'||u.origin!=casa.origin||!u.pathname.startsWith(casa.pathname))return;
 const inicio=u.pathname==casa.pathname||u.pathname==casa.pathname+'index.html';e.respondWith(buscar(r,inicio?'./':u.origin+u.pathname).then(x=>x.redirected&&r.mode=='navigate'?Response.redirect(x.url):x))});
async function buscar(r,chave){const c=await caches.open(C),guardada=()=>c.match(chave);
 const rede=fetch(r.url,{cache:'no-cache'}).then(async x=>{if(x.ok&&!x.redirected)await c.put(chave,x.clone());return x});rede.catch(()=>{});
 const demora=new Promise(ok=>setTimeout(ok,ESPERA)).then(async()=>await guardada()||rede);
 try{const x=await Promise.race([rede,demora]);return x.ok?x:await guardada()||x}catch{return await guardada()||Response.error()}}

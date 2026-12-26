// Astra's notifications. It keeps no copies of the game, so it can never show an old version
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
 e.waitUntil(self.registration.showNotification(d.title||'אסטרה 🚀',{body:d.body||'הטיסה של היום מחכה לך.',icon:'icon-192.png?3',tag:'astra',renotify:true,lang:'he',dir:'rtl'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const home=self.registration.scope;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const w=l.find(c=>c.url.startsWith(home));return w?w.focus():self.clients.openWindow(home)}))});

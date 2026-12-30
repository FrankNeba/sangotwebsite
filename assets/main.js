// Edit these with real details. Empty values show as "coming soon".
const SANGOT={phone:'',whatsapp:'',email:'',facebook:'',instagram:'',android:'',ios:''};
const $=s=>document.querySelectorAll(s);
$('#menu').forEach(b=>b.onclick=()=>b.setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('open')));
$('.year').forEach(e=>e.textContent=new Date().getFullYear());
$('[data-c]').forEach(a=>{const k=a.dataset.c,v=SANGOT[k],name=a.textContent;
 if(!v){a.textContent=name+' (coming soon)';return}
 a.href=k=='phone'?'tel:'+v:k=='email'?'mailto:'+v:k=='whatsapp'?'https://wa.me/'+v.replace(/\D/g,''):v;
 if(k=='phone'||k=='email')a.textContent=name+': '+v});
$('.seats button').forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!='true');
 const s=[...$('.seats [aria-pressed=true]')].map(x=>x.textContent);
 document.getElementById('picked').textContent=s.length?'Selected: '+s.join(', '):'Tap a seat to try it'});
$('#contact').forEach(f=>f.onsubmit=e=>{e.preventDefault();const d=new FormData(f),n=document.getElementById('note');
 if(!SANGOT.email){n.textContent='Message not sent: our support email is not set up yet.';return}
 location.href=`mailto:${SANGOT.email}?subject=${encodeURIComponent(d.get('topic'))}&body=${encodeURIComponent(d.get('message')+'\n\n'+d.get('name')+' '+d.get('contact'))}`;
 n.textContent='Your email app should open. Press send there.'});
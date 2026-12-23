/* Owlbook demo helper.
   Every demo: a small bottom bar that says it is a demo and links to a free preview.
   ?b=Business+Name&c=City (unlisted personal previews): swaps in the name and city,
   adds noindex, and shows a top bar with "Approve this preview" and "Ask a question".
   Optional: &p=Phone shows the lead's own number on [data-phone] links (otherwise a neutral
   "Call us" in personal previews, so nobody sees a foreign demo number); OWL_DEMO.tel (demo number in plain text,
   e.g. chat answers) is swapped for &p= too; &m=us|uk sets the
   market (guessed from c= when missing, e.g. "Austin, TX") and applies OWL_DEMO.us word swaps.
   Outreach links should always carry &m=us for US leads: a town without its state can't be guessed.
   In personal previews [data-local] bits (demo street, demo suburbs) are hidden, and a missing c= becomes "your area".
   Without &p=, [data-phone-only] bits are hidden and OWL_DEMO.noTel swaps the chat answers that quote the demo number. */
(function(){
 var MAIL='hello@tryowlbook.com';
 var q=new URLSearchParams(location.search),b=(q.get('b')||'').trim().slice(0,60),c=(q.get('c')||'').trim().slice(0,40);
 var cfg=window.OWL_DEMO||{};var personal=!!(b&&cfg.name);
 var ph=(q.get('p')||'').replace(/[^0-9+()\-. ]/g,'').trim().slice(0,24);if(ph.replace(/\D/g,'').length<6)ph='';
 var ST='AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
 var USC=/\b(new york|los angeles|chicago|houston|phoenix|philadelphia|san antonio|san diego|dallas|austin|jacksonville|fort worth|columbus|charlotte|indianapolis|san francisco|seattle|denver|nashville|oklahoma city|el paso|boston|portland|las vegas|detroit|memphis|louisville|baltimore|milwaukee|albuquerque|tucson|fresno|sacramento|kansas city|mesa|atlanta|omaha|raleigh|miami|tampa|orlando|minneapolis|cleveland|pittsburgh|cincinnati|st\.? louis|salt lake city|boise|richmond|scottsdale|usa|united states)\b/i;
 var mk=(q.get('m')||'').toLowerCase();
 if(mk!=='us'&&mk!=='uk'){var st=(c.match(/,\s*([A-Za-z]{2})\.?$/)||[])[1];mk=(st&&ST.indexOf(st.toUpperCase())>-1)||USC.test(c)?'us':'uk'}
 var us=personal&&mk==='us';
 var kind=(location.pathname.split('/')[1]||'demo');
 var pairs=[];if(personal){[].concat(cfg.name).forEach(function(x){pairs.push([x,b])});if(!c&&cfg.noCity)pairs=pairs.concat(cfg.noCity);if(cfg.city)[].concat(cfg.city).forEach(function(x){if(x)pairs.push([x,c||'your area'])});if(!ph&&cfg.noTel)pairs=pairs.concat(cfg.noTel);if(ph&&cfg.tel)[].concat(cfg.tel).forEach(function(x){pairs.push([x,ph])});if(us&&cfg.us)pairs=pairs.concat(cfg.us)}
 function fix(s){pairs.forEach(function(p){s=s.split(p[0]).join(p[1])});return s}
 function walk(n){if(!pairs.length)return;if(n.nodeType===3){var v=fix(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return}
  if(n.nodeType!==1||n.tagName==='SCRIPT'||n.tagName==='STYLE'||(n.hasAttribute&&n.hasAttribute('data-owl')))return;
  ['aria-label','placeholder','title','alt'].forEach(function(a){var v=n.getAttribute&&n.getAttribute(a);if(v){var f=fix(v);if(f!==v)n.setAttribute(a,f)}});
  for(var k=n.firstChild;k;k=k.nextSibling)walk(k)}
 function el(tag,style,text){var e=document.createElement(tag);if(style)e.setAttribute('style',style);if(text)e.textContent=text;e.setAttribute('data-owl','');return e}
 var BTN='display:inline-block;margin:2px 4px;padding:5px 12px;border-radius:999px;font:700 13.5px/1.3 system-ui,sans-serif;text-decoration:none;';
 function mail(subject,body){return 'mailto:'+MAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)}
 function run(){
  if(personal){
   var m=document.createElement('meta');m.name='robots';m.content='noindex';document.head.appendChild(m);
   document.querySelectorAll('[data-phone]').forEach(function(a){
    if(ph){a.href='tel:'+ph.replace(/[^0-9+]/g,'');a.textContent=(a.getAttribute('data-phone')||'')+ph}
    else if(a.hasAttribute('data-phone-hide'))a.style.display='none';
    else{a.href='#'+(a.getAttribute('data-phone-alt')||'top');a.textContent=a.getAttribute('data-phone-none')||'Call us'}
    a.setAttribute('data-owl','')});
   if(!ph)document.querySelectorAll('[data-phone-only]').forEach(function(e){e.style.display='none'});
   document.querySelectorAll('[data-local]').forEach(function(e){e.style.display='none'});
   document.title=fix(document.title);walk(document.body);
   var bar=el('div','position:sticky;top:0;z-index:99;background:#2b2170;color:#fff3d1;font:600 14px/1.4 system-ui,sans-serif;text-align:center;padding:8px 12px');
   bar.appendChild(el('span','margin-right:6px','Free preview made for '+b+' by Owlbook.'));
   var ok=el('a',BTN+'background:#ff6a4d;color:#fff','Approve this preview');
   ok.href=mail('Approve preview: '+b,'Hi Owlbook,\n\nI like the preview for '+b+' ('+location.href+').\nPlease send me the scope and fixed price.\n\nChanges I want:\n\n');
   var ask=el('a',BTN+'background:transparent;color:#fff3d1;border:1px solid rgba(255,243,209,.6)','Ask a question');
   ask.href=mail('Question about the preview for '+b,'Hi Owlbook,\n\nAbout the preview for '+b+' ('+location.href+'):\n\n');
   bar.appendChild(ok);bar.appendChild(ask);
   document.body.insertBefore(bar,document.body.firstChild);
   new MutationObserver(function(ms){ms.forEach(function(x){x.addedNodes.forEach(walk);if(x.type==='characterData')walk(x.target)})}).observe(document.body,{childList:true,subtree:true,characterData:true});
  }else{
   var foot=el('div','position:fixed;left:12px;bottom:12px;z-index:19;max-width:calc(100% - 24px);background:#2b2170;color:#fff3d1;font:600 13.5px/1.35 system-ui,sans-serif;padding:8px 8px 8px 14px;border-radius:16px;box-shadow:0 6px 24px rgba(0,0,0,.25);display:flex;align-items:center;gap:6px;flex-wrap:wrap');
   foot.appendChild(el('span','','Demo site by Owlbook. Want one like it?'));
   var go=el('a',BTN+'background:#ff6a4d;color:#fff','Free preview');go.href='https://getowlbook.com/?from='+encodeURIComponent(kind)+'#contact';
   if(q.get('from')==='barbers')go.href='/barbers/#start'; // came from the barbershop plan page: keep that plan
   var x=el('button','background:none;border:0;color:#fff3d1;font:700 16px system-ui;cursor:pointer;padding:2px 6px','×');x.setAttribute('aria-label','Hide');x.onclick=function(){foot.remove()};
   foot.appendChild(go);foot.appendChild(x);document.body.appendChild(foot);
   // never cover the demo's own chat button (.fab): on narrow screens lift the bar above it
   var fab=document.querySelector('.fab');
   function lift(){if(!fab||!foot.isConnected)return;foot.style.bottom='12px';var a=foot.getBoundingClientRect(),f=fab.getBoundingClientRect();
    if(a.right>f.left&&a.left<f.right&&a.bottom>f.top&&a.top<f.bottom)foot.style.bottom=(innerHeight-f.top+8)+'px'}
   lift();addEventListener('resize',lift);
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

/* Owlbook demo helper.
   Every demo: a small bottom bar that says it is a demo and links to a free preview.
   ?b=Business+Name&c=City (unlisted personal previews): swaps in the name and city,
   adds noindex, and shows a top bar with "Approve this preview" and "Ask a question". */
(function(){
 var MAIL='hello@tryowlbook.com';
 var q=new URLSearchParams(location.search),b=(q.get('b')||'').trim().slice(0,60),c=(q.get('c')||'').trim().slice(0,40);
 var cfg=window.OWL_DEMO||{};var personal=!!(b&&cfg.name);
 var kind=(location.pathname.split('/')[1]||'demo');
 var pairs=[];if(personal){pairs.push([cfg.name,b]);if(c&&cfg.city)[].concat(cfg.city).forEach(function(x){if(x)pairs.push([x,c])})}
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
   var foot=el('div','position:fixed;left:12px;bottom:12px;z-index:98;max-width:calc(100% - 24px);background:#2b2170;color:#fff3d1;font:600 13.5px/1.35 system-ui,sans-serif;padding:8px 8px 8px 14px;border-radius:16px;box-shadow:0 6px 24px rgba(0,0,0,.25);display:flex;align-items:center;gap:6px;flex-wrap:wrap');
   foot.appendChild(el('span','','Demo site by Owlbook. Want one like it?'));
   var go=el('a',BTN+'background:#ff6a4d;color:#fff','Free preview');go.href='https://getowlbook.com/?from='+encodeURIComponent(kind)+'#contact';
   var x=el('button','background:none;border:0;color:#fff3d1;font:700 16px system-ui;cursor:pointer;padding:2px 6px','×');x.setAttribute('aria-label','Hide');x.onclick=function(){foot.remove()};
   foot.appendChild(go);foot.appendChild(x);document.body.appendChild(foot);
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

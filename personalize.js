/* Owlbook demo personalizer: ?b=Business+Name&c=City  (unlisted personal previews) */
(function(){
 var q=new URLSearchParams(location.search),b=(q.get('b')||'').trim().slice(0,60),c=(q.get('c')||'').trim().slice(0,40);
 var cfg=window.OWL_DEMO||{};if(!b||!cfg.name)return;
 var m=document.createElement('meta');m.name='robots';m.content='noindex';document.head.appendChild(m);
 var pairs=[[cfg.name,b]];if(c&&cfg.city)[].concat(cfg.city).forEach(function(x){if(x)pairs.push([x,c])});
 function fix(s){pairs.forEach(function(p){s=s.split(p[0]).join(p[1])});return s}
 function walk(n){if(n.nodeType===3){var v=fix(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return}
  if(n.nodeType!==1||n.tagName==='SCRIPT'||n.tagName==='STYLE')return;
  ['aria-label','placeholder','title','alt'].forEach(function(a){var v=n.getAttribute&&n.getAttribute(a);if(v){var f=fix(v);if(f!==v)n.setAttribute(a,f)}});
  for(var k=n.firstChild;k;k=k.nextSibling)walk(k)}
 function run(){document.title=fix(document.title);walk(document.body);
  var bar=document.createElement('div');bar.setAttribute('style','position:sticky;top:0;z-index:99;background:#2b2170;color:#fff3d1;font:600 14px/1.4 system-ui,sans-serif;text-align:center;padding:8px 12px');
  bar.textContent='Free preview made for '+b+' by Owlbook. Like it? Reply to the email or visit ';
  var l=document.createElement('a');l.href='https://getowlbook.com/';l.textContent='getowlbook.com';l.setAttribute('style','color:#fff3d1;text-decoration:underline');bar.appendChild(l);
  document.body.insertBefore(bar,document.body.firstChild);
  new MutationObserver(function(ms){ms.forEach(function(x){x.addedNodes.forEach(walk);if(x.type==='characterData')walk(x.target)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

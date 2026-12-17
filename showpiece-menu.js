(() => {
const S={"aka":["aka","Alpha Kappa Alpha"],
"dst":["dst","Delta Sigma Theta"],
"zeta":["zeta","Zeta Phi Beta"],
"sigma":["sigma","Sigma Gamma Rho"],
"alpha":["alpha","Alpha Phi Alpha"],
"kappa":["kappa","Kappa Alpha Psi"],
"omega":["omega","Omega Psi Phi"],
"pbs":["pbs","Phi Beta Sigma"],
"iota":["iota","Iota Phi Theta"]};
const key=location.pathname.split('/').filter(Boolean)[0];const o=S[key];if(!o)return;
const [slug,name]=o;
const go=()=>{
 const notice=()=>{
  if(document.getElementById('d9-away-notice'))return;
  const banner=document.createElement('aside');
  banner.id='d9-away-notice';
  banner.setAttribute('aria-labelledby','d9-away-title');
  banner.innerHTML=`<div class="d9-away-top"><span>D9LEGACY ADMINISTRATION</span><span>DECEMBER 17–18, 2026</span></div><h2 id="d9-away-title">A quick note from Joshua Samuel</h2><p>I won't be here Thursday, December 17 or Friday, December 18. Please behave, follow the rules, and be kind to one another. Kinte and Daylah will keep an eye on things while I'm away.</p><p class="d9-away-signoff">With Jesus Christ,<br><strong>Joshua Samuel</strong><br>D9Legacy Administration</p>`;
  const style=document.createElement('style');
  style.textContent=`#d9-away-notice{position:relative;z-index:2;width:min(1060px,calc(100% - 36px));margin:82px auto 0;padding:22px 28px;border:1px solid rgba(220,192,122,.62);border-radius:18px;background:linear-gradient(135deg,rgba(35,15,18,.98),rgba(18,6,8,.97));color:#f6f0e2;box-shadow:0 18px 52px rgba(0,0,0,.32);font-family:'Jost',sans-serif;letter-spacing:.02em}#d9-away-notice .d9-away-top{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:#dcc07a;font-size:.7rem;font-weight:600;letter-spacing:.2em}#d9-away-notice h2{margin:12px 0 8px;font-family:'Playfair Display',serif;font-size:clamp(1.35rem,3vw,2rem);line-height:1.2;color:#faf3e3}#d9-away-notice p{margin:0;color:#e7ddd0;font-size:1rem;line-height:1.6}#d9-away-notice .d9-away-signoff{margin-top:12px;color:#c9b6ad;font-size:.9rem}#d9-away-notice .d9-away-signoff strong{color:#faf3e3;font-weight:600}@media(max-width:600px){#d9-away-notice{margin-top:76px;padding:18px 18px}#d9-away-notice .d9-away-top{font-size:.63rem;letter-spacing:.12em}}`;
  document.head.append(style);
  const hero=document.querySelector('header.hero');
  if(hero)document.body.insertBefore(banner,hero);
 };
 notice();
 if(document.getElementById('sp-btn'))return;
 document.body.classList.add('sp-has-menu');
 const nav=document.querySelector('nav#nav');
 const btn=document.createElement('button');btn.id='sp-btn';btn.type='button';btn.setAttribute('aria-label','Open menu');
 btn.innerHTML='<span>MENU</span><span class="b" aria-hidden="true"><i></i><i></i><i></i></span>';
 const d=document.createElement('dialog');d.id='sp-dlg';
 let links='';
 nav&&nav.querySelectorAll('.nav-links a').forEach(a=>{links+='<a href="'+a.getAttribute('href')+'">'+a.textContent+'</a>'});
 d.innerHTML='<div class="sp-top"><strong>'+name.toUpperCase()+'</strong><button type="button" id="sp-x">Close ×</button></div><nav>'
 +'<a class="sp-login-btn" href="login.html" target="_blank" rel="noopener">Login (Owner or Member)</a>'
 +'<a href="interest.html">Interest Sheet</a>'
 +'<a href="/alpha/owner-interest.html">Owner Interest Sheet (Alpha)</a>'
 +'<a href="/zeta/owner-interest.html">Owner Interest Sheet (Zeta)</a>'
 +'<div class="sp-note">On this page</div>'+links
 +'<div class="sp-note">More</div>'
 +'<a href="/hq/">D9Legacy Headquarters</a>'
 +'<a href="/hq/">Back to D9Legacy</a></nav>';
 document.body.append(btn,d);
 btn.onclick=()=>d.showModal();
 d.querySelector('#sp-x').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('a'))d.close()});
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();

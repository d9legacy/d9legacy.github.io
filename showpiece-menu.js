(() => {
const S={"aka":["alpha-kappa-alpha","Alpha Kappa Alpha"],
"dst":["delta-sigma-theta","Delta Sigma Theta"],
"zeta":["zeta-phi-beta","Zeta Phi Beta"],
"sigma":["sigma-gamma-rho","Sigma Gamma Rho"],
"alpha":["alpha-phi-alpha","Alpha Phi Alpha"],
"kappa":["kappa-alpha-psi","Kappa Alpha Psi"],
"omega":["omega-psi-phi","Omega Psi Phi"],
"pbs":["phi-beta-sigma","Phi Beta Sigma"],
"iota":["iota-phi-theta","Iota Phi Theta"]};
const key=location.pathname.split('/').filter(Boolean)[0];const o=S[key];if(!o)return;
const [slug,name]=o;
const go=()=>{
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
 +'<a href="/iota/owner-interest.html">Owner Interest Sheet (Iota)</a>'
 +'<a href="/alpha/owner-interest.html">Owner Interest Sheet (Alpha)</a>'
 +'<a href="/zeta/owner-interest.html">Owner Interest Sheet (Zeta)</a>'
 +'<div class="sp-note">On this page</div>'+links
 +'<div class="sp-note">More</div>'
 +'<a href="/hq/">D9Legacy Headquarters</a>'
 +'<a href="/'+slug+'/">Full '+name+' chapter site</a>'
 +'<a href="/'+slug+'/directory.html">Chapter Directory</a>'
 +'<a href="/hq/">Back to D9Legacy</a></nav>';
 document.body.append(btn,d);
 btn.onclick=()=>d.showModal();
 d.querySelector('#sp-x').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('a'))d.close()});
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();

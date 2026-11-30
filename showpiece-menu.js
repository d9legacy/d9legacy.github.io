(() => {
const S={"aka":["alpha-kappa-alpha","Alpha Kappa Alpha","ΑΚΑ","SkeeWee1908","PinkPearl1908"],
"dst":["delta-sigma-theta","Delta Sigma Theta","ΔΣΘ","DeltaOoOop1913","DeltaTorch1913"],
"zeta":["zeta-phi-beta","Zeta Phi Beta","ΖΦΒ","ZetaDove1920","WhiteDove1920"],
"sigma":["sigma-gamma-rho","Sigma Gamma Rho","ΣΓΡ","PoodleEeYip1922","RoyalPoodle1922"],
"alpha":["alpha-phi-alpha","Alpha Phi Alpha","ΑΦΑ","IceCold1906","AlphaGold1906"],
"kappa":["kappa-alpha-psi","Kappa Alpha Psi","ΚΑΨ","KappaKane1911","CrimsonCane1911"],
"omega":["omega-psi-phi","Omega Psi Phi","ΩΨΦ","OmegaRoo1911","PurpleQue1911"],
"pbs":["phi-beta-sigma","Phi Beta Sigma","ΦΒΣ","BluePhi1914","BlueSigma1914"],
"iota":["iota-phi-theta","Iota Phi Theta","ΙΦΘ","IotaCentaur1963","SilverCentaur1963"]};
const extra={"ΑΦΑ":["JoshAlpha1906"],"ΔΣΘ":["KinteDST1913"]};
const key=location.pathname.split('/').filter(Boolean)[0];const o=S[key];if(!o)return;
const [slug,name,greek,memberPw,ownerPw]=o;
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
 +'<button type="button" class="sp-login-btn" id="sp-open-login">Login (Owner or Member)</button>'
 +'<a href="interest.html">Interest Sheet</a>'
 +'<a href="/iota/owner-interest.html">Owner Interest Sheet (Iota)</a>'
 +'<div class="sp-note">On this page</div>'+links
 +'<div class="sp-note">More</div>'
 +'<a href="/'+slug+'/">Full '+name+' chapter site</a>'
 +'<a href="/'+slug+'/directory.html">Chapter Directory</a>'
 +'<a href="/">Back to D9Legacy</a></nav>';
 const l=document.createElement('dialog');l.id='sp-login';
 l.innerHTML='<div class="sp-top"><strong>'+name+'</strong><button type="button" id="sp-lx">Close ×</button></div><h2 id="sp-h">Member login</h2><p id="sp-p">Open your chapter member inbox on this device.</p>'
 +'<div class="sp-tabs"><button type="button" data-r="member" aria-pressed="true">Member</button><button type="button" data-r="owner" aria-pressed="false">Owner</button></div>'
 +'<form id="sp-form"><label>Your name<input id="sp-n" maxlength="70" required autocomplete="off"></label><label id="sp-pl">D9Legacy member code<input id="sp-c" type="password" required autocomplete="off"></label><div id="sp-status"></div><button class="go" type="submit">Log in</button></form><p style="font-size:12px">Pretend login, not real security. Use only your D9Legacy code.</p>';
 document.body.append(btn,d,l);
 let role='member';
 btn.onclick=()=>d.showModal();
 d.querySelector('#sp-x').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('a'))d.close()});
 d.querySelector('#sp-open-login').onclick=()=>{d.close();l.showModal()};
 l.querySelector('#sp-lx').onclick=()=>l.close();
 l.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{role=b.dataset.r;l.querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  l.querySelector('#sp-h').textContent=role==='owner'?'Owner login':'Member login';
  l.querySelector('#sp-pl').firstChild.textContent=role==='owner'?'D9Legacy owner code':'D9Legacy member code';
  l.querySelector('#sp-p').textContent=role==='owner'?'Review this chapter letters on this device.':'Open your chapter member inbox on this device.';
  l.querySelector('#sp-c').value='';l.querySelector('#sp-status').textContent='';});
 l.querySelector('#sp-form').onsubmit=e=>{e.preventDefault();
  const n=l.querySelector('#sp-n').value.trim(),c=l.querySelector('#sp-c').value.trim(),st=l.querySelector('#sp-status');
  const ok=role==='owner'?(c===ownerPw||(extra[greek]||[]).includes(c)):c===memberPw;
  if(!ok){st.textContent='That is not the D9Legacy '+role+' code for this chapter. Ask Josh for the right code.';return;}
  try{
   if(role==='owner'){sessionStorage.setItem('d9legacy:group-owner-session',JSON.stringify({org:greek,name:n}));localStorage.removeItem('d9legacy:d9kids-session.v1');}
   else{sessionStorage.removeItem('d9legacy:group-owner-session');localStorage.setItem('d9legacy:d9kids-session.v1',JSON.stringify({role:'member',name:n}));
    let u=JSON.parse(localStorage.getItem('d9legacy:d9kids-unlocked.v1')||'[]');if(!Array.isArray(u))u=[];if(!u.includes(greek))u.push(greek);localStorage.setItem('d9legacy:d9kids-unlocked.v1',JSON.stringify(u));}
  }catch(_){st.textContent='This browser could not save your login. Allow site storage and try again.';return;}
  l.close();
  const w=document.createElement('div');w.id='sp-welcome';
  w.innerHTML='Welcome, '+n.replace(/[<>&]/g,'')+' ('+role+') · <a href="/?chapter='+encodeURIComponent(greek)+'#/inbox">Open your inbox</a>';
  document.body.append(w);setTimeout(()=>w.remove(),9000);
 };
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();

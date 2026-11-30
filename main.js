(()=>{
const C=window.SITE||{}, $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const num=(C.whatsapp||'').replace(/\D/g,'');
const waUrl=m=>`https://wa.me/${num}?text=${encodeURIComponent(m)}`;
$$('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());
$$('[data-show]').forEach(e=>{const k=e.dataset.show,v=C[k];if(!v)return;
  if(k==='address'){e.textContent=v;return}
  const a=document.createElement('a');a.textContent=v;a.href=(k==='email'?'mailto:':'tel:')+(k==='phone'?v.replace(/[^+\d]/g,''):v);e.replaceChildren(a)});
$$('[data-wa]').forEach(a=>{
  if(num){a.href=waUrl(a.dataset.wa);a.target='_blank';a.rel='noopener'}
  else a.addEventListener('click',()=>{const s=$('.wastatus');if(s)s.textContent='WhatsApp number has not been added yet. Please use the inquiry form.'})});
const m=$('.menu'),nav=$('#nav');
m.addEventListener('click',()=>{const o=m.getAttribute('aria-expanded')!=='true';m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu';nav.classList.toggle('open',o)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){m.click();m.focus()}});
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
  $$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('[data-cat]').forEach(f=>f.hidden=b.dataset.filter!=='all'&&f.dataset.cat!==b.dataset.filter)}));
const shots=$$('.shot');
if(shots.length){
  const d=document.createElement('dialog');d.className='box';
  d.innerHTML='<img alt=""><p></p><div><button data-d="-1">Previous</button><button data-d="0">Close</button><button data-d="1">Next</button></div>';
  document.body.append(d);let list=[],i=0;
  const show=()=>{const s=list[i];$('img',d).src=s.dataset.full;$('img',d).alt=$('img',s).alt;$('p',d).textContent=s.dataset.name};
  const step=n=>{i=(i+n+list.length)%list.length;show()};
  shots.forEach(s=>s.addEventListener('click',()=>{list=shots.filter(x=>!x.closest('figure').hidden);i=list.indexOf(s);show();d.showModal()}));
  d.addEventListener('click',e=>{const n=e.target.dataset.d;if(e.target===d||n==='0')d.close();else if(n)step(+n)});
  d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
}
const f=$('form');
if(f){
  const q=new URLSearchParams(location.search),p=q.get('product'),ds=q.get('design');
  if(p)f.elements.Product.value=p;
  if(ds)f.elements.Message.value=`I am interested in the "${ds}" design. `;
  const out=$('.result'),st=$('.status',out);let text='';
  f.addEventListener('input',()=>{out.hidden=true});
  f.addEventListener('submit',e=>{e.preventDefault();
    const bad=[...f.elements].filter(x=>x.willValidate&&(!x.checkValidity()||(x.required&&!x.value.trim())));
    [...f.elements].forEach(x=>x.setAttribute('aria-invalid',bad.includes(x)));
    $('.error',f).textContent=bad.length?'Please check: '+bad.map(x=>x.name).join(', ')+'.':'';
    if(bad.length){bad[0].focus();return}
    text='Inquiry for Society Handicraft\n\n'+[...new FormData(f)].filter(([,v])=>v.trim()).map(([k,v])=>`${k}: ${v.trim()}`).join('\n');
    $('pre',out).textContent=text;
    const w=$('[data-send=wa]',out),ml=$('[data-send=mail]',out);
    w.hidden=!num;if(num)w.href=waUrl(text);
    ml.hidden=!C.email;if(C.email)ml.href=`mailto:${C.email}?subject=${encodeURIComponent('Product inquiry')}&body=${encodeURIComponent(text)}`;
    st.textContent=(!num&&!C.email)?'WhatsApp and email have not been added to this site yet. You can copy the text.':'';
    out.hidden=false;out.focus()});
  $('[data-copy]').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text);st.textContent='Copied.'}catch{st.textContent='Copy was blocked. Select the text above and copy it.'}});
}
})();

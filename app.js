const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
if(menu && nav){
  menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
  nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}});
}
const form=document.querySelector('#quote-form');
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{if(form)form.elements.service.value=a.dataset.service;}));
if(form)form.addEventListener('submit',e=>{
  e.preventDefault();
  if(!form.reportValidity())return;
  const d=new FormData(form);
  const body=['Hello DDJ LOGISTIC,','I would like to discuss a freight inquiry.','',...['name','company','email','phone','pickup','delivery','service','details'].map(k=>k[0].toUpperCase()+k.slice(1)+': '+(d.get(k)||'Not provided'))].join('\n');
  const href='mailto:info@ddjlogistic.com?subject='+encodeURIComponent('Freight inquiry - '+d.get('name'))+'&body='+encodeURIComponent(body);
  document.querySelector('#form-status').textContent='Your email draft is ready to open. If your email app does not open, contact info@ddjlogistic.com directly.';
  window.location.href=href;
});
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();

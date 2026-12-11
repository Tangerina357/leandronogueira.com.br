'use strict';
document.addEventListener('DOMContentLoaded',()=>{
 const top=document.createElement('button');top.className='top-button';top.textContent='↑';top.setAttribute('aria-label','Voltar ao topo');top.hidden=true;document.body.append(top);
 const update=()=>{top.hidden=window.scrollY<500};window.addEventListener('scroll',update,{passive:true});update();top.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
 if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&Element.prototype.animate){const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.animate([{opacity:.65,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,easing:'ease-out'});observer.unobserve(e.target)}}},{threshold:.1});document.querySelectorAll('.card').forEach(el=>observer.observe(el));}
});

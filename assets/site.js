'use strict';
const $ = selector => document.querySelector(selector);
const menu = $('#toggle');
function expand(open) {
  menu.setAttribute('aria-expanded',open);
  menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
}
menu.addEventListener('click',()=>expand(menu.getAttribute('aria-expanded')!=='true'));
document.addEventListener('click',e=>{ if(!menu.contains(e.target)) expand(false); });
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){
    expand(false);
    menu.focus();
  }
});
document.addEventListener('focusin',e=>{if (!e.target.closest('header')) expand(false)});

function preview() {
  const dialog=$('dialog'), video=$('video');
  if(!dialog.showModal) return;
  for(const a of document.querySelectorAll('[data-watch]')) a.addEventListener('click',e=>{
    e.preventDefault();
    dialog.showModal();
    video.currentTime=0;
    video.play().catch(()=>{ /* Native controls can start playback on demand. */ });
  });
  $('.screenbar button').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
  dialog.addEventListener('close',()=>video.pause());
}
function controls(root,move) {
  root.querySelectorAll('[data-move]').forEach(button=>{
    button.onclick=()=>move(button.dataset.move==='prev'?-1:1);
  });
  let start=null;
  root.addEventListener('touchstart', e=>{start=e.touches.length===1?e.touches[0]:null;},{passive:true});
  root.addEventListener('touchend', e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>45 && Math.abs(dx)>1.5*Math.abs(dy)) move(dx>0?-1:1);
    start=null;
  },{passive:true});
}
function roster() {
  const first=[0,1,5,17,3];
  const units=first.concat(fighters.map(f=>f.id).filter(id=>!first.includes(id))).map(id=>fighters[id]);
  const list=$('#cards'), small=matchMedia('(max-width: 740px)');
  const roles={frost:'Frost mage',rogue:'Skirmisher'};
  let current=0;
  const count=()=>small.matches?3:5;
  function select(index){
    current=index;
    const f=units[index];
    for(const btn of list.children)btn.setAttribute('aria-pressed',Number(btn.dataset.index)===index);
    $('#skill').innerHTML='<div class="identity"><div class="mini">'+(roles[f.role]||f.role)+'</div><h3>'+f.name+'</h3><small>'+f.hp+' HP &nbsp; · &nbsp; '+f.cost+' energy</small></div><div><h4>'+f.skill+'</h4><p>'+f.description+' '+f.counter+'</p></div>';
  }
  function render(index){
    const n=count(), base=Math.floor(index/n)*n;
    list.replaceChildren();
    for(let j=0;j<n;j++){
      const i=(base+j)%units.length,f=units[i];
      const btn=document.createElement('button');
      btn.dataset.index=i;
      btn.innerHTML='<img alt="" src="assets/f'+f.id+'.webp"><span>'+f.name+'</span>';
      btn.onclick=()=>select(i);
      list.append(btn);
    }
    select(index);
  }
  controls($('.gallery'),dir=>{
    const n=count(),pages=Math.ceil(units.length/n);
    render(((Math.floor(current/n)+dir+pages)%pages)*n);
  });
  small.addEventListener('change',()=>render(current));
  render(0);
}
function atlas(){
  const maps=[...document.querySelectorAll('.atlas figure')];
  let current=0;
  function show(index) {
    current=(index+maps.length)%maps.length;
    maps.forEach((figure,i)=>figure.hidden=i!==current);
    $('.pager span').textContent=String(current+1).padStart(2,'0')+'  /  0'+maps.length;
  }
  controls($('.maps'),d=>show(current+d));
  show(0);
}
if(document.body.classList.contains('home')){
  preview();
  atlas();
  roster();
}

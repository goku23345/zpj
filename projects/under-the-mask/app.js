const characters={
  chen:{name:'陈朗',english:'CHEN LANG',role:'城郊少年 · 调查的起点',intro:'17 岁，熟悉街区的送货少年。细心、敏捷，也有些固执。一个不寻常的动作，让他开始追查英雄的秘密。',quote:'“等等……这个动作不一样。”',image:'assets/chen-lang.png'},
  r07:{name:'R-07',english:'EXPERIMENT R-07',role:'马博士的失败实验品 · 被遗弃的实验体',intro:'失控的能源令机械右臂发生异变，紫粉色暗物质不断从接缝溢出。被马博士遗弃后，它仍徘徊在地下设施，仿佛等待一条不会再到来的指令。',quote:'实验结束了，它却仍未停下。',image:'assets/r07.png'}
};
const section=document.querySelector('.characters');
const details={
  chen:{label:'CHARACTER ARCHIVE / CHEN LANG',title:['从街区出发，','追寻英雄的秘密。'],status:'陈朗 · 17 岁 · 城郊学生与街坊跑腿',paragraphs:['陈朗与母亲、外婆生活在城郊，课余替街坊送货。熟悉的巷道、送货袋和随身急救包，构成了他原本平常的生活。社区自卫训练让他学会了用刀、闪避与基本急救。','他细心、行动快，也有些固执。多年收集守望者救援影像，让他记住了英雄的习惯。电视里一次不寻常的动作，促使他追踪蒙面人的去向，进入废弃处理站。','他想查清英雄发生了什么，却还没有学会衡量每次冒险的代价。沿途的危险将让他逐渐理解：守护他人，需要的不只是勇气，还有判断与合作。']},
  r07:{label:'RESEARCH ARCHIVE / R-07',title:['被封存的记录，','仍在继续的实验。'],status:'能源融合实验 · 第七号试验体',paragraphs:['R-07 曾是马博士能源融合实验中的第七号试验体。机械义肢原本用于承载和引导能源，但异常反应逐渐侵蚀了它的身体，令右臂发生不可逆的异变。','失去控制后，它被判定为失败品，遗弃在地下设施。紫粉色暗物质仍在机械臂之间流动，维持着它的活动，也不断加深侵蚀。','它仍穿着实验时期的衣服，保留着胸前的识别牌。那些残存的习惯，让人难以判断：眼前究竟是一台失控的机器，还是一个仍有意识的生命？']}
};
document.querySelectorAll('[data-select]').forEach(button=>button.addEventListener('click',()=>{
  const key=button.dataset.select,data=characters[key];
  if(section.dataset.character===key)return;
  section.dataset.character=key;
  const detail=details[key];
  document.getElementById('detail-label').textContent=detail.label;
  document.getElementById('detail-status').textContent=detail.status;
  document.getElementById('experiment-title').replaceChildren(document.createTextNode(detail.title[0]),document.createElement('br'),document.createTextNode(detail.title[1]));
  document.getElementById('detail-copy').replaceChildren(...detail.paragraphs.map(text=>{const p=document.createElement('p');p.textContent=text;return p;}));
  document.getElementById('character-ghost').textContent=key==='chen'?'CHEN LANG':'R-07';
  for(const field of ['name','english','role','intro','quote'])document.getElementById('character-'+field).textContent=data[field];
  const image=document.getElementById('character-art');
  image.src=data.image;image.alt=data.name+'完整角色立绘';
  image.style.animation='none';void image.offsetWidth;image.style.animation='';
  document.querySelectorAll('[data-select]').forEach(item=>{const selected=item===button;item.classList.toggle('selected',selected);item.setAttribute('aria-pressed',String(selected));});
}));
const links=[...document.querySelectorAll('nav a')];
const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){links.forEach(link=>link.classList.toggle('active',link.hash==='#'+entry.target.id));}},{rootMargin:'-15% 0px -60% 0px'});
for(const id of ['home','characters','about'])observer.observe(document.getElementById(id));
const scenes={city:{english:'NEON OUTSKIRTS',name:'霓虹城郊',caption:'霓虹照亮街道，秘密藏在暗处。',image:'assets/city-far.png',alt:'蓝紫色香港城郊像素场景'},facility:{english:'ABANDONED FACILITY',name:'废弃设施',caption:'沿着被封闭的入口，深入城市另一面。',image:'assets/facility.png',alt:'带有青色灯光、紫粉色卷闸门与楼梯的工业设施'}};
document.querySelectorAll('[data-scene-select]').forEach(button=>button.addEventListener('click',()=>{
  const key=button.dataset.sceneSelect,data=scenes[key],scene=document.querySelector('.about-art');
  scene.dataset.scene=key;
  const image=scene.querySelector('img');image.src=data.image;image.alt=data.alt;
  for(const field of ['english','name','caption'])document.getElementById('scene-'+field).textContent=data[field];
  document.querySelectorAll('[data-scene-select]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
}));

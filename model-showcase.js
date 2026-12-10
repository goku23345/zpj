(()=>{
  const canvas=document.getElementById('model-canvas');
  if(!canvas||!window.THREE)return;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(32,1,.1,100);
  camera.position.z=4.5;
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  scene.add(new THREE.HemisphereLight(0xffeee6,0x271917,2.2));
  const root=new THREE.Group();scene.add(root);
  let drag=false,lastX=0,lastY=0,zoom=4.5;
  const resize=()=>{const box=canvas.getBoundingClientRect();renderer.setSize(box.width,box.height,false);camera.aspect=box.width/box.height;camera.updateProjectionMatrix()};
  addEventListener('resize',resize);resize();
  window.loadChunkedAsset('assets/models/zab.glb',2,'model/gltf-binary')
    .then(blob=>blob.arrayBuffer())
    .then(buffer=>new THREE.GLTFLoader().parse(buffer,'assets/models/',g=>{
      root.add(g.scene);
      const box=new THREE.Box3().setFromObject(g.scene),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3());
      g.scene.position.sub(center);root.scale.setScalar(2.2/Math.max(size.x,size.y,size.z));
    },()=>canvas.parentElement.classList.add('model-load-failed')))
    .catch(()=>canvas.parentElement.classList.add('model-load-failed'));
  canvas.addEventListener('pointerdown',e=>{drag=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener('pointermove',e=>{if(!drag)return;root.rotation.y+=(e.clientX-lastX)*.008;root.rotation.x+=(e.clientY-lastY)*.005;lastX=e.clientX;lastY=e.clientY});
  canvas.addEventListener('pointerup',()=>drag=false);
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=THREE.MathUtils.clamp(zoom+e.deltaY*.003,2.8,6.5);camera.position.z=zoom},{passive:false});
  (function draw(){if(!drag)root.rotation.y+=.002;renderer.render(scene,camera);requestAnimationFrame(draw)})();
})();

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const canvas = document.querySelector('#hotel3D');
if (canvas) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x14263f, 13, 30);
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(8.5, 6.2, 12.5);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;

  scene.add(new THREE.HemisphereLight(0xdcecff, 0x34404c, 2.1));
  const key = new THREE.DirectionalLight(0xffdfaa, 4.2);
  key.position.set(-5, 10, 8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); scene.add(key);
  const rim = new THREE.PointLight(0x80b9db, 24, 30); rim.position.set(7, 5, -5); scene.add(rim);

  const hotel = new THREE.Group(); scene.add(hotel);
  const mat = (color, metalness=0, roughness=.55) => new THREE.MeshStandardMaterial({color, metalness, roughness});
  const stone = mat(0xd8d0bf, .16, .38), dark = mat(0x1b3044, .38, .3), glass = new THREE.MeshPhysicalMaterial({color:0x8cb5c4,metalness:.45,roughness:.13,transparent:true,opacity:.68,transmission:.12}), gold = mat(0xc9a86c,.72,.26), warm = new THREE.MeshStandardMaterial({color:0xffd28b,emissive:0xe6a94f,emissiveIntensity:1.25});
  const box=(parent,w,h,d,material,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;};
  // Landscaped plinth and reflecting pool.
  box(hotel,11,.34,7,dark,0,-.1,0);
  const pool=box(hotel,5,.035,2.15,mat(0x4c8b9b,.65,.16),0,.09,2.2);
  const poolEdge=box(hotel,5.3,.09,2.42,gold,0,.04,2.2); poolEdge.position.y=.04; pool.position.y=.105;
  // Main tower, stepped wings and roof crown.
  box(hotel,4.8,5.6,3.4,stone,0,2.75,-.65);
  box(hotel,5.15,.18,3.72,gold,0,5.62,-.65);
  box(hotel,3.45,7.2,2.65,dark,0,3.55,-.72);
  box(hotel,3.65,.2,2.9,gold,0,7.18,-.72);
  box(hotel,2.25,.34,1.9,stone,0,7.45,-.72);
  box(hotel,3.1,2.5,3.15,stone,-3.6,1.2,-.55);
  box(hotel,3.1,2.5,3.15,stone,3.6,1.2,-.55);
  // Repeating glass windows and balcony ledges.
  for(let level=0;level<5;level++){
    const y=.8+level*1.02;
    for(let col=-1;col<=1;col++){
      box(hotel,.66,.68,.035,glass,col*1.05,y,1.07);
      box(hotel,.72,.055,.12,gold,col*1.05,y-.38,1.12);
    }
    for(let side of [-1,1]){
      for(let col=0;col<2;col++) box(hotel,.62,.72,.035,glass,side*3.6+(col-.5)*1.05,y-.1,1.04);
    }
  }
  for(let i=0;i<3;i++){
    const x=(i-1)*1.12;
    box(hotel,.82,1.12,.05,glass,x,.9,1.08);
  }
  // Entrance canopy, pillars and warm lobby glow.
  box(hotel,2.5,.18,1.25,gold,0,.62,1.65);
  for(const x of [-1,1]){const pillar=new THREE.Mesh(new THREE.CylinderGeometry(.075,.09,1.15,16),gold);pillar.position.set(x,.45,1.9);pillar.castShadow=true;hotel.add(pillar);}
  box(hotel,1.35,.7,.06,warm,0,.85,1.105);
  // Roof garden planters and small stylized trees.
  for(const x of [-4.4,4.4]){
    box(hotel,.8,.28,.8,gold,x,.18,-2.1);
    const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.08,.12,.75,10),mat(0x70543b));trunk.position.set(x,.65,-2.1);hotel.add(trunk);
    const crown=new THREE.Mesh(new THREE.SphereGeometry(.48,16,12),mat(0x567d69));crown.position.set(x,1.18,-2.1);crown.castShadow=true;hotel.add(crown);
  }
  for(let i=0;i<7;i++){
    const x=-4.4+i*1.45;
    const lamp=new THREE.Mesh(new THREE.SphereGeometry(.07,12,8),warm);lamp.position.set(x,.42,3.15);hotel.add(lamp);
    const glow=new THREE.PointLight(0xffc875,.55,2);glow.position.copy(lamp.position);hotel.add(glow);
  }
  // Circular presentation stage and subtle stars.
  const stage=new THREE.Mesh(new THREE.CylinderGeometry(7.2,7.2,.12,80),mat(0x1a2b3b,.45,.35));stage.position.y=-.35;stage.receiveShadow=true;hotel.add(stage);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(6.65,.018,8,120),gold);ring.rotation.x=Math.PI/2;ring.position.y=-.27;hotel.add(ring);

  let dragging=false,previousX=0,previousY=0,autoRotate=true,zoom=1;
  canvas.addEventListener('pointerdown',e=>{dragging=true;previousX=e.clientX;previousY=e.clientY;canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{if(!dragging)return;hotel.rotation.y+=(e.clientX-previousX)*.008;hotel.rotation.x=THREE.MathUtils.clamp(hotel.rotation.x+(e.clientY-previousY)*.004,-.16,.16);previousX=e.clientX;previousY=e.clientY;});
  const stopDrag=()=>dragging=false;canvas.addEventListener('pointerup',stopDrag);canvas.addEventListener('pointercancel',stopDrag);
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoom=THREE.MathUtils.clamp(zoom+(e.deltaY>0?.08:-.08),.78,1.35);},{passive:false});
  document.querySelector('#modelRotate')?.addEventListener('click',e=>{autoRotate=!autoRotate;e.currentTarget.textContent=autoRotate?'Ⅱ':'▶';e.currentTarget.setAttribute('aria-label',autoRotate?'Pause rotation':'Resume rotation');});
  document.querySelector('#modelReset')?.addEventListener('click',()=>{hotel.rotation.set(0,0,0);zoom=1;camera.position.set(8.5,6.2,12.5);});
  function resize(){const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();}
  new ResizeObserver(resize).observe(canvas);resize();
  const clock=new THREE.Clock();
  function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();if(autoRotate&&!dragging)hotel.rotation.y=Math.sin(t*.16)*.12+t*.055;hotel.position.y=Math.sin(t*.8)*.045;camera.position.z=12.5/zoom;camera.lookAt(0,2.7,0);renderer.render(scene,camera);}
  animate();
}

import {skinLayout} from './skin-layout.mjs';
// Inject Three.js so the model works in browser and headless renderer.
export function createSkinModel(THREE,texture,model='classic'){
 const root=new THREE.Group(), parts={};
 texture.magFilter=THREE.NearestFilter;
 texture.minFilter=THREE.NearestFilter;
 texture.colorSpace=THREE.SRGBColorSpace;
 const faces=['left','right','top','bottom','front','back'];
 for(const part of skinLayout(model)){
  const pivot=new THREE.Group();
  const limb=/Arm|Leg/.test(part.name);
  const offset=limb?part.size[1]/2-2:0;
  pivot.position.set(part.center[0]/16,(part.center[1]+offset)/16,0);
  for(const outer of [false,true]){
   const inflate=outer?part.inflate:0;
   const geo=new THREE.BoxGeometry(...part.size.map(n=>(n+inflate*2)/16));
   const uv=geo.attributes.uv;
   faces.forEach((face,i)=>{
    const [x,y,w,h]=(outer?part.outer:part.base)[face];
    const corners=[[x,y],[x+w,y],[x,y+h],[x+w,y+h]];
    corners.forEach(([u,v],j)=>uv.setXY(i*4+j,u/64,1-v/64));
   });
   uv.needsUpdate=true;
   const mat=new THREE.MeshStandardMaterial({map:texture,alphaTest:outer?.5:0,roughness:1});
   const mesh=new THREE.Mesh(geo,mat);
   mesh.position.y=-offset/16;
   pivot.add(mesh);
  }
  parts[part.name]=pivot;root.add(pivot);
 }
 return {root,parts,dispose(){root.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}};
}
export function animateSkin(character,t,action='idle'){
 const p=character.parts;
 for(const part of Object.values(p))part.rotation.set(0,0,0);
 const swing=Math.sin(t*9);
 if(action==='walk'||action==='run'){
 const a=action==='run'?1:.55;
 p.rightArm.rotation.x=swing*a;p.leftArm.rotation.x=-swing*a;
 p.rightLeg.rotation.x=-swing*a;p.leftLeg.rotation.x=swing*a;
 }else if(action==='mine'){
 p.rightArm.rotation.x=-1.2+Math.sin(t*12)*.8;
 }else if(action==='dance'){
 p.rightArm.rotation.z=.9+swing*.5;p.leftArm.rotation.z=-.9-swing*.5;
 p.rightLeg.rotation.x=swing*.4;p.leftLeg.rotation.x=-swing*.4;
 }
}

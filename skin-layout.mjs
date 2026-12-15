// Modern 64x64 Minecraft skin atlas. Coordinates are top-left pixels.
export function cuboidUV(u,v,w,h,d){
 return {right:[u,v+d,d,h],front:[u+d,v+d,w,h],left:[u+d+w,v+d,d,h],back:[u+2*d+w,v+d,w,h],top:[u+d,v,w,d],bottom:[u+d+w,v,w,d]};
}
export function skinLayout(model='classic'){
 const a=model==='slim'?3:4;
 const part=(name,size,center,base,outer,inflate)=>({name,size,center,base:cuboidUV(...base,...size),outer:cuboidUV(...outer,...size),inflate});
 // size order is width, height, depth; centers measured in model pixels.
 return [
 part('head',[8,8,8],[0,28,0],[0,0],[32,0],.5),
 part('body',[8,12,4],[0,18,0],[16,16],[16,32],.25),
 part('rightArm',[a,12,4],[-4-a/2,18,0],[40,16],[40,32],.25),
 part('leftArm',[a,12,4],[4+a/2,18,0],[32,48],[48,48],.25),
 part('rightLeg',[4,12,4],[-2,6,0],[0,16],[0,32],.25),
 part('leftLeg',[4,12,4],[2,6,0],[16,48],[0,48],.25)
 ];
}

export const celebrations=Object.freeze(['jump','dance','gold-confetti','emerald-spiral','diamond-sparkles','netherite-flames','elytra','dragon']);
export function selectCelebration(requested, unlocked=[]) {
 return celebrations.includes(requested)&&(requested==='jump'||unlocked.includes(requested))?requested:'jump';
}
export function victoryPose(seconds, style='jump'){
 const t=Math.max(0,seconds);
 return {height:Math.abs(Math.sin(t*5))*.65,yaw:Math.sin(t*4)*.55,arm:-1.6+Math.sin(t*8)*.6,leg:style==='dance'?Math.sin(t*8)*.4:0};
}

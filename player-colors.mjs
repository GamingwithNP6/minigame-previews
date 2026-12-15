export const colorModes = Object.freeze(['discord','sponsor','cosmetic','uniform']);
const valid = value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
export function playerColor(player={}, mode='discord', fallback='#e4efff') {
 if (!colorModes.includes(mode)) throw new RangeError('Unknown color mode');
 if (!valid(fallback)) throw new TypeError('Invalid fallback color');
 const candidate = mode==='discord'?player.discordColor:mode==='sponsor'?player.sponsorColor:mode==='cosmetic'&&player.cosmeticEntitled===true?player.cosmeticColor:null;
 const color=valid(candidate)&&candidate.toLowerCase()!=='#000000'?candidate:fallback;
 const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16));
 const lum=a=>a.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
 const bg=lum([16,23,34]);
 while((lum(rgb)+.05)/(bg+.05)<4.5) for(let i=0;i<3;i++)rgb[i]=Math.min(255,rgb[i]+8);
 return '#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('');
}

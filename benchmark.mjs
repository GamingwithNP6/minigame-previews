import puppeteer from 'puppeteer';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {performance} from 'node:perf_hooks';
const game=process.env.GAME||'cave-rush',count=Number(process.env.PLAYERS||5);
const names=['GamingwithNP','Monkayman7','Axelelelelele','ClassicBBQ','FriguiLan','Deleteme0331','Eqsual','PTHEPLAYER5','po1arized_','playroom0298','ParroIX2','qivr3n','Illusiveduke713','Notch','jeb_','Dinnerbone','Grumm','Technoblade','Dream','Grian','Mumbo','CaptainSparklez','Smajor1995','AntVenom','SethBling'];
mkdirSync('results',{recursive:true});
const read=p=>{try{return readFileSync('/sys/fs/cgroup/'+p,'utf8').trim()}catch{return null}};
const cpu=()=>Number(read('cpu.stat')?.match(/usage_usec (\d+)/)?.[1]||0);
let peak=0,sum=0,samples=0;const sample=()=>{const n=Number(read('memory.current'));peak=Math.max(peak,n);sum+=n;samples++};
const timer=setInterval(sample,200);const start=performance.now(),c0=cpu();let browser,error,video=null;
try{
browser=await puppeteer.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage();await page.setViewport({width:1280,height:720,deviceScaleFactor:1});
const query=new URLSearchParams({game,players:names.slice(0,count).join(','),duration:'15'});
await page.goto('http://127.0.0.1:8080/cave.html?'+query,{timeout:60000});
await page.waitForFunction(()=>document.querySelector('#scores')?.textContent.includes('Time remaining'),{timeout:60000});
const recorder=await page.screencast({path:'/tmp/rc-capture.webm',fps:24});await new Promise(r=>setTimeout(r,22000));await recorder.stop();await browser.close();browser=null;
execFileSync('ffmpeg',['-y','-i','/tmp/rc-capture.webm','-r','24','-c:v','libx264','-preset','veryfast','-threads','2','-pix_fmt','yuv420p','results/video.mp4'],{stdio:'ignore',timeout:120000});
video=JSON.parse(execFileSync('ffprobe',['-v','error','-show_format','-show_streams','-of','json','results/video.mp4'],{encoding:'utf8'}));
}catch(e){error=e.message}finally{if(browser)await browser.close().catch(()=>{});sample();clearInterval(timer);const elapsed=(performance.now()-start)/1000;const report={game,count,elapsedSeconds:elapsed,peakSampledMiB:peak/1048576,averageSampledMiB:samples?sum/samples/1048576:null,cgroupPeakBytes:read('memory.peak'),memoryLimit:read('memory.max'),cpuLimit:read('cpu.max'),cpuSeconds:(cpu()-c0)/1e6,video,error};writeFileSync('results/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));if(error)process.exitCode=1}

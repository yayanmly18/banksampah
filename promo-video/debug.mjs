import {chromium} from 'playwright';
const b=await chromium.launch({headless:true,executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
await p.goto('http://127.0.0.1:8443/',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(4000);
console.log(await p.locator('.hero-visual img').evaluate(e=>({src:e.src,naturalWidth:e.naturalWidth,rect:(()=>{const r=e.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height}})(),opacity:getComputedStyle(e).opacity,visibility:getComputedStyle(e).visibility,display:getComputedStyle(e).display,scrollY:window.scrollY})));
await p.screenshot({path:'public/textures/landing-debug.png'}); await b.close();

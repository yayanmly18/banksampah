import { chromium } from 'playwright';
const browser = await chromium.launch({headless:true, executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', args:['--no-sandbox','--disable-gpu']});
const page = await browser.newPage({viewport:{width:1920,height:800},deviceScaleFactor:1});
await page.goto('file:///'+process.cwd().replaceAll('\\','/')+'/production/styleframe.html');
await page.screenshot({path:'production/styleframe.png',fullPage:true});
await browser.close();

import {createRequire} from 'module';const {chromium}=createRequire('C:/Users/StartKlar/Documents/Personal Website/package.json')('@playwright/test');
const b=await chromium.launch({args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']});
for(const [w,h,d] of [[1440,900,2],[390,836,2.6]]){const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:d,locale:'de-CH',isMobile:w<500,hasTouch:w<500});const p=await c.newPage();await p.goto('https://dorfkarte-boppelsen.vercel.app',{waitUntil:'load',timeout:60000});await p.waitForTimeout(15000);await p.screenshot({path:`art/w-dorf-${w}.png`,timeout:60000});await c.close()}
await b.close();

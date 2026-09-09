import { chromium } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
const report=JSON.parse(await readFile(process.env.FOUNDRY_TEST_REPORT,'utf8'));
if(!report.passed)throw Error('A passing transport fixture report is required.');
const browser=await chromium.launch({channel:'chromium',headless:true,args:['--no-sandbox']});
const results={world:report.world,version:report.version,checks:[]};
try{
 const page=await browser.newPage();page.setDefaultTimeout(120000);
 await page.exposeFunction('recordCheck',async check=>{results.checks.push(check);console.log(JSON.stringify(check));});
 await page.goto(report.url+'/join');await page.locator('select[name="userid"],input[name="username"]').first().waitFor();
 if(await page.locator('input[name="username"]').count())await page.fill('input[name="username"]',(process.env.FOUNDRY_TEST_GM??'Gamemaster'));else await page.selectOption('select[name="userid"]',{label:(process.env.FOUNDRY_TEST_GM??'Gamemaster')});
 if(process.env.FOUNDRY_TEST_PASSWORD)await page.fill('input[name="password"]',process.env.FOUNDRY_TEST_PASSWORD);
 await page.click('button[name="join"]');await page.waitForFunction(()=>globalThis.game?.ready);
 await page.evaluate(async({fixture,world,version})=>{
   if(game.world.id!==world||game.version!==version)throw Error('Unexpected runtime');
   const scene=game.scenes.get(fixture.sceneId),higher=scene.regions.get(fixture.higherId);
   await scene.view(fixture.native?{level:fixture.ground}:{});await game.togglePause(false);
   for(const region of scene.regions){if(!['Directional event probe','Elevator event probe'].includes(region.name))continue;await region.updateEmbeddedDocuments('RegionBehavior',region.behaviors.contents.map(b=>({_id:b.id,disabled:true})));}
   const id=foundry.utils.randomID();
   const token=(await scene.createEmbeddedDocuments('Token',[{name:'Movement event probe',actorId:fixture.actorId,actorLink:true,x:200,y:100,elevation:5,...(fixture.native?{level:fixture.ground,depth:1}:{})}]))[0];
   const directional=(await scene.createEmbeddedDocuments('Region',[{name:'Directional event probe',shapes:[{type:'rectangle',x:100,y:500,width:300,height:300}],elevation:{bottom:0,top:19},...(fixture.native?{levels:[fixture.ground]}:{}),behaviors:[{type:'eidolon-utilities.directionalTeleport',system:{destination:higher.uuid,event:'enter',directions:'up',choice:false}}]}]))[0];
   const reset=async(x,y)=>{
     if(fixture.native)await token.move([{x,y,elevation:5,level:fixture.ground,action:'displace'}],{animate:false});
     else await token.update({x,y,elevation:5},{teleport:true,forced:true,animate:false});
   };
   const move=async(x,y)=>{
     if(fixture.native)await token.move([{x,y,action:'walk'}],{animate:false});
     else await token.update({x,y},{animate:false});
   };
   const inside=()=>fixture.native?token.testInsideRegion(higher):token.object.testInsideRegion(higher.object);
   const until=async(test)=>{for(let i=0;i<200;i++){if(test())return;await new Promise(r=>setTimeout(r,50));}throw Error('Movement event did not reach destination');};
   await move(200,600);await until(inside);
   await window.recordCheck({name:'north entry triggers directional teleport through real movement event',passed:true});
   await reset(0,600);await move(200,600);await new Promise(r=>setTimeout(r,400));
   if(inside())throw Error('Wrong direction triggered teleport');
   await window.recordCheck({name:'west entry does not trigger a north-only teleport',passed:true});
   await directional.updateEmbeddedDocuments('RegionBehavior',[{_id:directional.behaviors.contents[0].id,'system.event':'exit','system.directions':'right'}]);
   await reset(200,600);await move(500,600);await until(inside);
   await window.recordCheck({name:'east exit triggers directional teleport through real movement event',passed:true});
   const elevatorId='probe-'+id;
   const origin=(await scene.createEmbeddedDocuments('Region',[{name:'Elevator event probe',shapes:[{type:'rectangle',x:100,y:1000,width:300,height:300}],elevation:{bottom:0,top:19},...(fixture.native?{levels:[fixture.ground]}:{}),behaviors:[{type:'eidolon-utilities.elevatorStop',system:{elevatorId,stopOrder:0,promptMode:'auto',playersOnly:false}}]}]))[0];
   await higher.createEmbeddedDocuments('RegionBehavior',[{type:'eidolon-utilities.elevatorStop',system:{elevatorId,stopOrder:1,promptMode:'auto',playersOnly:false}}]);
   await reset(200,800);await move(200,1100);await until(inside);
   await window.recordCheck({name:'elevator activates from real movement event',passed:true});
   await new Promise(r=>setTimeout(r,500));if(!inside())throw Error('Forced elevator arrival triggered a loop');
   await window.recordCheck({name:'forced arrival does not retrigger elevator',passed:true});
   // Keep fixture behavior inert for later inspection/repeated runs.
   await directional.updateEmbeddedDocuments('RegionBehavior',directional.behaviors.contents.map(b=>({_id:b.id,disabled:true})));
   await origin.updateEmbeddedDocuments('RegionBehavior',origin.behaviors.contents.map(b=>({_id:b.id,disabled:true})));
 },report);
 results.passed=true;
}catch(error){results.failure=error.stack;console.error(error);process.exitCode=1;}
finally{await writeFile(process.env.FOUNDRY_EVENT_OUTPUT,JSON.stringify(results,null,2));await browser.close();}

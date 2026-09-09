import { createHash } from 'node:crypto';
import { chromium } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';

const url = process.env.FOUNDRY_TEST_URL;
const world = process.env.FOUNDRY_TEST_WORLD;
const version = process.env.FOUNDRY_TEST_VERSION;
if (!url || !world || !version) throw Error('Explicit FOUNDRY_TEST_URL, WORLD and VERSION are required. Use an isolated test world.');
const output = process.env.FOUNDRY_TEST_OUTPUT ?? '/tmp/eidolon-live-report.json';
const browser = await chromium.launch({channel:'chromium',headless:true,args:['--no-sandbox']});
const report = {url,world,version,checks:[],errors:[]};
async function join(name, password = process.env.FOUNDRY_TEST_PASSWORD ?? "") {
 const context = await browser.newContext({viewport:{width:1100,height:800}});
 const page = await context.newPage(); page.setDefaultTimeout(120000);
 page.on('pageerror',e=>report.errors.push(e.message));
 await page.exposeFunction('recordCheck',async check=>{report.checks.push(check);console.log(JSON.stringify(check));await writeFile(output,JSON.stringify(report,null,2));});
 await page.goto(url+'/join');
 await page.locator('select[name="userid"],input[name="username"]').first().waitFor();
 if(await page.locator('input[name="username"]').count())await page.fill('input[name="username"]',name);
 else await page.selectOption('select[name="userid"]',{label:name});
 if(password)await page.fill('input[name="password"]',password);
 await page.click('button[name="join"]');await page.waitForFunction(()=>globalThis.game?.ready);
 await page.evaluate(({world,version})=>{if(game.world.id!==world||game.version!==version)throw Error('Unexpected test world/runtime');},{world,version});
 return page;
}
try {
 const page=await join(process.env.FOUNDRY_TEST_GM??'Gamemaster');
 const served=await page.request.get(url+'/modules/eidolon-utilities/eidolon-utilities.js');
 report.moduleBundleSha256=createHash('sha256').update(await readFile(new URL('../eidolon-utilities.js',import.meta.url))).digest('hex');
 if(createHash('sha256').update(await served.body()).digest('hex')!==report.moduleBundleSha256)throw Error('Host module bundle differs from the local build');
 const settingsChanged=await page.evaluate(async()=>{
   if(!game.user.isGM)throw Error('GM required');
   const current=game.settings.get('core','moduleConfiguration');
   const needed=['eidolon-utilities','tagger','monks-active-tiles'];
   if(needed.some(id=>!game.modules.has(id)))throw Error('Install target-compatible Eidolon, Tagger and MATT first');
   if(game.modules.get('map-ui-presets')?.active)throw Error('Retired module active');
   if(needed.every(id=>current[id]))return false;
   await game.settings.set('core','moduleConfiguration',{...current,...Object.fromEntries(needed.map(id=>[id,true]))});return true;
 });
 if(settingsChanged){await page.reload();await page.waitForFunction(()=>globalThis.game?.ready);}
 report.fixture=await page.evaluate(async()=>{
   const assert=(condition,message)=>{if(!condition)throw Error(message);};
   const native=Number(game.version.split('.')[0])>=14;
   const elevator=CONFIG.RegionBehavior.dataModels['eidolon-utilities.elevatorStop'];
   const directional=CONFIG.RegionBehavior.dataModels['eidolon-utilities.directionalTeleport'];
   assert(elevator&&directional,'Eidolon behaviors must be registered');
   const id=()=>foundry.utils.randomID();const ground=id(),upper=id(),run=id();
   const actor=await Actor.create({name:`Eidolon transport ${run}`,type:game.documentTypes.Actor.includes('npc')?'npc':game.documentTypes.Actor[0]},{renderSheet:false});
   const makeRegion=(name,x,level,bottom,top)=>({_id:id(),name,shapes:[{type:'rectangle',x,y:500,width:400,height:400}],elevation:{bottom,top},...(native?{levels:[level]}:{})});
   const regions=[makeRegion('Ground destination',500,ground,0,19),makeRegion('Upper destination',1100,upper,20,39)];
   const scene=await Scene.create({name:`Eidolon transport ${run}`,width:2400,height:1800,padding:0,grid:{type:1,size:100,distance:5},tokenVision:false,
     ...(native?{levels:[{_id:ground,name:'Ground',elevation:{bottom:0,top:20}},{_id:upper,name:'Upper',elevation:{bottom:20,top:40}}],initialLevel:ground}:{}),regions,
     tokens:[{_id:id(),name:'Transport token',actorId:actor.id,actorLink:true,x:100,y:100,elevation:5,...(native?{level:ground,depth:1}:{})}]
   },{keepEmbeddedIds:true,renderSheet:false});
   await scene.view(native?{level:ground}:{});
   let token=scene.tokens.contents[0];const originalId=token.id;
   const lower=scene.regions.get(regions[0]._id),higher=scene.regions.get(regions[1]._id);
   const snapshot=()=>({sceneId:token.parent.id,id:token.id,x:token.x,y:token.y,elevation:token.elevation,...(native?{level:token.level}:{})});
   const check=async(name,condition)=>{assert(condition,name);await window.recordCheck({name,passed:true,...snapshot()});};
   const inside=(region)=>native?token.testInsideRegion(region):token.object.testInsideRegion(region.object);
   await elevator._teleportToken(token,higher,game.user,{panToToken:false});
   await check('elevator up: bottom elevation and Region membership',token.elevation===20&&inside(higher)&&(!native||token.level===upper));
   await elevator._teleportToken(token,lower,game.user,{panToToken:true});
   await check('elevator down: bottom elevation, identity and view',token.elevation===0&&inside(lower)&&token.id===originalId&&(!native||token.level===ground&&canvas.level.id===ground));
   await directional._teleportToken(token,higher,game.user);
   await check('directional up: destination Region and Level',token.elevation===20&&inside(higher)&&(!native||token.level===upper));
   await directional._teleportToken(token,lower,game.user);
   await check('directional down: bounded placement',token.elevation>=0&&token.elevation<=19&&inside(lower)&&(!native||token.level===ground));
   const before=JSON.stringify(token.toObject());
   const empty=(await scene.createEmbeddedDocuments('Region',[{name:'Empty destination',shapes:[],...(native?{levels:[upper]}:{})}]))[0];
   let rejected=false;try{await elevator._teleportToken(token,empty,game.user,{panToToken:false});}catch{rejected=true;}
   await check('empty destination rejected before token mutation',rejected&&JSON.stringify(token.toObject())===before);
   if(native){
     const ambiguous=(await scene.createEmbeddedDocuments('Region',[{name:'Ambiguous destination',levels:[ground,upper],shapes:regions[1].shapes}]))[0];
     await directional._teleportToken(token,ambiguous,game.user);
     await check('same-scene multi-Level Region preserves current Level',token.level===ground);
   }
   const targetGround=id(),targetUpper=id();
   const target=await Scene.create({name:`Eidolon transport companion ${run}`,width:2400,height:1800,padding:0,grid:{type:1,size:100,distance:5},tokenVision:false,
     ...(native?{levels:[{_id:targetGround,name:'Ground',elevation:{bottom:0,top:20}},{_id:targetUpper,name:'Upper',elevation:{bottom:20,top:40}}],initialLevel:targetGround}:{}),
     regions:[makeRegion('Companion destination',1100,targetUpper,20,39)]},{keepEmbeddedIds:true,renderSheet:false});
   const collision=(await target.createEmbeddedDocuments('Token',[{...token.toObject(),_id:originalId,x:100,y:100,...(native?{level:targetGround}:{})}],{keepId:true}))[0];
   const collisionBefore=JSON.stringify(collision.toObject());
   const combat=await Combat.create({scene:scene.id,combatants:[{tokenId:token.id,sceneId:scene.id,actorId:actor.id}]},{renderSheet:false});
   const destination=target.regions.contents[0];
   if(native){
     const beforeToken=JSON.stringify(token.toObject()), beforeCombat=JSON.stringify(combat.toObject()), count=target.tokens.size;
     const hook=Hooks.on('preUpdateCombatant',()=>false);
     let cancelled=false;try{await elevator._teleportToken(token,destination,game.user,{panToToken:false});}catch{cancelled=true;}finally{Hooks.off('preUpdateCombatant',hook);}
     await check('combat update veto preserves origin and combat references',cancelled&&JSON.stringify(token.toObject())===beforeToken&&JSON.stringify(combat.toObject())===beforeCombat&&target.tokens.size===count&&scene.tokens.has(token.id));
     for(const phase of ['creation','origin deletion']){
       const event=phase==='creation'?'preCreateToken':'preDeleteToken';
       const hook=Hooks.on(event,document=>{if(document.parent===(phase==='creation'?target:scene))return false;});
       const referenceState=()=>JSON.stringify(combat.combatants.contents.map(c=>({id:c.id,tokenId:c.tokenId,sceneId:c.sceneId})));
       const beforeReferences=referenceState();let rejected=false;
       try{await elevator._teleportToken(token,destination,game.user,{panToToken:false});}catch{rejected=true;}finally{Hooks.off(event,hook);}
       await check(phase+' veto preserves origin and combat references',rejected&&scene.tokens.has(token.id)&&target.tokens.size===count&&referenceState()===beforeReferences);
     }
   }
   await elevator._teleportToken(token,destination,game.user,{panToToken:false});
   assert(!scene.tokens.has(originalId),'Origin token must be removed');
   token=target.tokens.contents.find(t=>t.id!==collision.id&&t.actorId===actor.id);
   assert(token,'Destination token missing');
   await check('cross-scene elevator preserves occupied ID and lands correctly',JSON.stringify(collision.toObject())===collisionBefore&&token.elevation===20&&(!native||token.level===targetUpper));
   await check('cross-scene combat reference follows token',combat.combatants.contents[0].tokenId===token.id&&combat.combatants.contents[0].sceneId===target.id);
   await directional._teleportToken(token,lower,game.user);
   token=scene.tokens.contents.find(t=>t.actorId===actor.id);
   await check('cross-scene directional return preserves Actor and placement',!!token&&inside(lower)&&(!native||token.level===ground));
   const player=await User.create({name:`Eidolon test player ${run}`,role:CONST.USER_ROLES.PLAYER});
   await actor.update({[`ownership.${player.id}`]:CONST.DOCUMENT_OWNERSHIP_LEVELS.OWNER});
   return {sceneId:scene.id,targetId:target.id,actorId:actor.id,tokenId:token.id,lowerId:lower.id,higherId:higher.id,ground,upper,playerName:player.name,playerId:player.id,native,expected:snapshot(),modules:[...game.modules].filter(m=>m.active).map(m=>({id:m.id,version:m.version}))};
 });
 await writeFile(output,JSON.stringify(report,null,2));
 await page.reload();await page.waitForFunction(()=>globalThis.game?.ready);
 await page.evaluate(async fixture=>{
   const token=game.scenes.get(fixture.sceneId).tokens.get(fixture.tokenId);
   if(!token||token.elevation!==fixture.expected.elevation||fixture.native&&token.level!==fixture.ground)throw Error('Reload lost teleport state');
   await window.recordCheck({name:'reload preserves final token state',passed:true});
 },report.fixture);
 const player=await join(report.fixture.playerName, "");
 await player.evaluate(async fixture=>{
   const scene=game.scenes.get(fixture.sceneId);await scene.view(fixture.native?{level:fixture.ground}:{});
   const token=scene.tokens.get(fixture.tokenId);const destination=scene.regions.get(fixture.higherId);
   const elevator=CONFIG.RegionBehavior.dataModels['eidolon-utilities.elevatorStop'];
   if(!elevator._shouldTeleport(token,destination,game.user))throw Error('Owning player should execute same-scene teleport');
   await elevator._teleportToken(token,destination,game.user,{panToToken:false});
   if(token.elevation!==20||fixture.native&&token.level!==fixture.upper)throw Error('Player teleport failed');
   await window.recordCheck({name:'owning player same-scene elevator',passed:true});
   const companion=game.scenes.get(fixture.targetId).regions.contents[0];
   if(!game.user.can('TOKEN_CREATE')||!game.user.can('TOKEN_DELETE')){
     if(elevator._shouldTeleport(token,companion,game.user))throw Error('Unprivileged player selected as cross-scene executor');
     await window.recordCheck({name:'unprivileged player delegates cross-scene executor',passed:true});
   }
 },report.fixture);
 await page.evaluate(async fixture=>{
   const scene=game.scenes.get(fixture.sceneId);const token=scene.tokens.get(fixture.tokenId);
   const destination=game.scenes.get(fixture.targetId).regions.contents[0];
   const user=game.users.get(fixture.playerId);
   const elevator=CONFIG.RegionBehavior.dataModels['eidolon-utilities.elevatorStop'];
   if(!elevator._shouldTeleport(token,destination,user))throw Error('GM should execute cross-scene teleport for unprivileged player');
   await elevator._teleportToken(token,destination,user,{panToToken:false});
   await window.recordCheck({name:'GM executes cross-scene elevator for player',passed:true});
 },report.fixture);
 await player.waitForFunction(f=>canvas.scene?.id===f.targetId&&(!f.native||canvas.level?.id===Array.from(game.scenes.get(f.targetId).regions.contents[0].levels)[0]),report.fixture,{timeout:30000}).catch(async error=>{
   const state=await player.evaluate(()=>({scene:canvas.scene?.id,level:canvas.level?.id}));throw Error('Player follow failed: '+JSON.stringify(state)+' '+error.message);
 });
 report.checks.push({name:'remote player follows companion scene and Level',passed:true});
 report.passed=true;
}catch(error){report.failure=error.stack;process.exitCode=1;console.error(error);}
finally{await writeFile(output,JSON.stringify(report,null,2));await browser.close();}

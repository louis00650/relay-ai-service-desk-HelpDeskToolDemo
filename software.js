"use strict";
// Simulated observations. No device access, no remote model, no OS commands.
const inventoryBase = [
 {name:"Outlook", version:"2408", device:"DESK-07"},
 {name:"Teams", version:"2.0", device:"DESK-07"}
];
const sampleApp = {name:"Blender", version:"4.3.2", device:"DESK-07"};
const symptom = "Startup crash · extension load error";
const solution = "Open the sample clean profile, leave the conflicting demo extension disabled, then relaunch and open the sample scene.";
let inventory, article;
function clearSoftware(){
 inventory=inventoryBase.slice();
 article=null;
}
function discover(){
 const snapshot=[...inventoryBase,sampleApp];
 const added=snapshot.filter(app=>!inventory.some(old=>old.name===app.name&&old.version===app.version));
 inventory=snapshot;
 for(const item of added)log("Software discovered · "+item.name+" "+item.version+" · Auto Fix off");
 return added;
}
function matchesArticle(){
 return article?.approved && article.version===sampleApp.version && article.symptom===symptom;
}
function startBlender(text){
 start();
 const s=current;
 const added=discover();
 const matched=matchesArticle();
 s.key="blender";s.name="Blender startup crash";s.team="Application Support";
 s.stage=matched?"guide":"investigate";
 s.cause="Blender closes on startup. The sample log points to an extension loading error. A clean profile test can help isolate it.";
 s.advice="Compare a clean profile with the normal profile. Keep the original settings intact.";
 s.checks=["Blender "+sampleApp.version+"|"+(added.length?"Newly detected":"Installed"),"Free disk space|42 GB","Startup log|Extension error!","Auto Fix|Not authorized!"];
 s.steps=["Read simulated inventory · "+sampleApp.device,added.length?"New application found · Blender "+sampleApp.version:"Matched existing Blender installation","Read sample diagnostic log · extension load error","Policy check · no automated changes",matched?"Matched approved KB-001 · same version and symptom":"No approved guide for this version and symptom"];
 s.chat=[{user:text},matched?"I found a reviewed guide for the same startup error. Try KB-001, then confirm whether it worked.":"I found Blender in the demo inventory. A startup extension may be involved. Let's compare two launch results before we decide."];
 activity.unshift(s);log(s.steps.at(-1));
}
function softwareBanner(){
 const guide=matchesArticle();
 return `<section class="feature"><div><div class="eyebrow">${guide?"SECOND CASE · KNOWLEDGE REUSE":"FEATURED WALKTHROUGH · 2 MIN"}</div><h2>${guide?"Can we solve the next case without a ticket?":"Blender crashes on startup"}</h2>
 <p>${guide?"Replay the same issue with the guide you approved.":"Discover a new app, investigate a crash and turn a support case into a reusable guide."}</p></div>
 ${btn("blender-start",(guide?"Try repeat case":"Start walkthrough")+" "+icon("arrow"))}</section>`;
}
function guideCard(){
 return `<div class="guide"><div class="line"><strong>KB-001 · Blender startup</strong>${tag(article.approved?"Approved":"Draft",article.approved?"green":"amber")}</div>
 <small>Blender ${article.version} · Sample extension error</small><p>${solution}</p>
 <small>Stop and contact Application Support if the crash persists. This example applies only to the fictional scenario.</small></div>`;
}
function softwareResolution(s){
 const t=s.ticket;
 if(t)return `<div class="notice">${statusTag(t)} <strong>${t.id} · Application Support</strong><p>${esc(t.resolution||"The technician receives your test results. Switch to Admin to investigate the sample profile.")}</p></div>
 <div class="actions">${t.status!=="Resolved"?btn("blender-review","Review as Admin "+icon("arrow"),"primary"):matchesArticle()?btn("blender-start","Try repeat case","primary"):btn("blender-review","Review guide as Admin","primary")}${btn("ticket-"+t.id,"View ticket")}</div>`;
 switch(s.stage){
 case "investigate":return `<h3>Compare launch profiles</h3><p>Simulate opening Blender without loading the employee’s usual extensions. No device settings will change.</p>${btn("blender-test","Run simulated test "+icon("arrow"),"primary")}`;
 case "handover":return `<h3>Send the findings to a technician</h3><p>${s.advice}</p><div class="draft"><strong>Ticket draft · Application Support</strong><p>${s.cause}</p><label>Additional notes<textarea id="notes" maxlength="400" placeholder="Use fictional details only">${esc(s.notes)}</textarea></label></div>${btn("blender-ticket","Create ticket","primary")}`;
 case "guide":return guideCard()+btn("blender-try","Try guided steps in simulation","primary");
 case "verify":return `<h3>Did Blender open the sample scene?</h3><p>Choose the outcome of this simulated attempt.</p><div class="actions">${btn("blender-success","Yes, it opened","primary")}${btn("blender-fail","Still crashing")}</div>`;
 case "done":return `<div class="notice">${tag("Resolved","green")} <strong>Self-service confirmed</strong><p>KB-001 helped with the repeat case. No new ticket was created.</p></div>${btn("blender-start","Try another outcome")}`;
 }
}
function softwareInventory(){
 return `<section class="card"><div class="line"><h2>Software inventory</h2>${tag("Simulated snapshot","blue")}</div><p>DESK-07 · Compare two fictional inventory snapshots. Discovery grants no permission to change a device.</p>
 ${inventory.map(i=>'<div class="ticketRow line"><strong>'+i.name+' '+i.version+'</strong>'+tag(i===sampleApp?"New in snapshot":"Baseline")+tag(i===sampleApp?"Auto Fix off":"User confirmation","amber")+'</div>').join("")}
 <div class="actions">${inventory.includes(sampleApp)?btn("page-Knowledge","View knowledge"):btn("blender-scan","Scan sample inventory","primary")}${btn("blender-demo","Try as User")}</div></section>`;
}
function knowledgePanel(){
 if(!article)return '<section class="card"><h2>Reusable guides</h2><p>Resolve the Blender walkthrough as a technician to prepare the first guide.</p>'+btn("blender-demo","Open walkthrough")+'</section>';
 return `<section class="card"><h2>Knowledge review</h2>${guideCard()}<p>Source · ${article.source} · Technician verified the sample scene. The guide uses a fixed template and omits employee notes.</p>
 ${article.approved?btn("blender-repeat","Try repeat case as User "+icon("arrow"),"primary"):btn("blender-publish","Approve for this session","primary")}</section>`;
}
function softwareDetail(t){
 if(t.resolution)return `<div class="notice">${esc(t.resolution)}</div>${role==="admin"?knowledgePanel():""}`;
 if(role!=="admin")return btn("blender-review","Review as Admin","primary");
 return `<div class="review"><h3>Technician review</h3><p>Simulate isolating the sample extension and verifying that the scene opens. This is a fictional support runbook.</p>
 ${btn("blender-resolve","Simulate fix & verify","primary")}</div>`;
}
function softwareAction(cmd){
 const s=current;
 if(role==="admin"){
  if(cmd==="blender-scan")discover();
  if(cmd==="blender-demo"||cmd==="blender-repeat"){
   handle("user");
   if(cmd==="blender-repeat"||s?.key!=="blender")startBlender("Blender crashes on startup.");
  }
  if(cmd==="blender-resolve"&&selected?.software&&!selected.resolution){
   selected.status="Resolved";selected.resolution="A technician isolated the demo extension and verified that the sample scene opened.";
   selected.steps.push(selected.resolution);log(selected.id+" · "+selected.resolution);
   if(!article){
    article={version:sampleApp.version,symptom,source:selected.id,approved:false};
    log("Created KB-001 draft · review required");
   }
  }
  if(cmd==="blender-publish"&&article&&!article.approved){
   article.approved=true;log("Admin approved KB-001 for this session");
  }
  return;
 }
 if(role!=="user")return;
 if(cmd==="blender-start"){startBlender("Blender crashes when I open it.");return}
 if(cmd==="blender-review"){
  const t=selected?.software?selected:s.ticket;
  if(t?.software){handle("admin");route("Tickets");selected=t}
  return;
 }
 if(s.key!=="blender"||s.ticket)return;
 let result;
 if(cmd==="blender-test"&&s.stage==="investigate"){
  s.stage="handover";s.checks.push("Clean profile|Opened","Normal profile|Crashed!");
  s.cause="Blender 4.3.2 opens with a clean profile but crashes with the normal profile. The log shows an extension error.";
  s.advice="A profile conflict is likely. Application Support must verify the extension before recommending a change.";
  result="The clean profile opened. I’ve attached both results to a draft for Application Support.";
 }else if(cmd==="blender-ticket"&&s.stage==="handover"){
  submit(false);s.ticket.software=true;return;
 }else if(cmd==="blender-try"&&s.stage==="guide"){
  s.stage="verify";result="Simulated the KB-001 steps. Please confirm the outcome.";
 }else if(cmd==="blender-success"&&s.stage==="verify"){
  s.stage="done";result="User confirmed KB-001 worked. Resolved without a new ticket.";
 }else if(cmd==="blender-fail"&&s.stage==="verify"){
  s.stage="handover";s.advice="KB-001 did not resolve this crash. Send the failed attempt to Application Support for investigation.";
  result=s.advice;
 }
 if(result){s.steps.push(result);s.chat.push(result);log(result)}
}
function softwareMetrics(){
 const runs=activity.filter(s=>s.key==="blender");
 if(!runs.length)return "";
 const solved=runs.filter(s=>s.stage==="done").length;
 return '<h3>Blender walkthrough · simulated outcomes</h3><p>'+runs.length+(runs.length===1?' case':' cases')+' started · '+runs.filter(s=>s.ticket).length+' handed to IT · '+solved+' confirmed resolution'+(solved===1?'':'s')+' with KB-001</p>';
}

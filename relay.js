"use strict";
// All example records live only in this document.
const app = document.querySelector("#app");
const esc = value => String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const paths = {
 relay:"M4 6h11a5 5 0 1 1 0 10H4m4-4-4 4 4 4",
 user:"M5 21v-2a7 6 0 0 1 14 0v2 M12 12a5 5 0 1 1 .01 0",
 admin:"M12 2 3 6v6q1 7 9 10 8-3 9-10V6z M8 12l3 3 5-6",
 arrow:"M4 12h16m-7-7 7 7-7 7", reset:"M3 12a9 9 0 1 1 2 6M3 4v8h8",
 account:"M5 10h14v11H5z M8 10V7a4 4 0 1 1 8 0v3 M12 15v2",
 vpn:"M12 22a10 10 0 1 1 .01 0M2 12h20M12 2q-9 10 0 20 9-10 0-20",
 email:"M2 5h20v14H2z M2 6l10 8 10-8", wifi:"M2 8q10-9 20 0M5 12q7-6 14 0M8 16q4-3 8 0M12 20h.1",
 device:"M4 4h16v12H4z M2 20h20M9 10l2 2 4-4",
 printer:"M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6zM17 11h1",
 teams:"M2 5h14v14H2zM16 10l6-4v12l-6-4", access:"M9 14a6 6 0 1 1 2 2L5 22H2v-4l6-6",
 other:"M4 12h.2M12 12h.2M20 12h.2", send:"M12 20V4m-7 7 7-7 7 7",
 check:"M4 12l5 5L20 6", ticket:"M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4ZM15 6v2m0 3v2m0 3v2",
 spark:"M10 3q0 9 9 10-9 0-9 9-1-9-9-9 9-1 9-10M19 1v6m-3-3h6"
};
const icon = k => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
const brand = '<div class="brand"><b>'+icon('relay')+'</b>Relay</div>';
const tag = (s,c="")=>'<span class="tag '+c+'">'+esc(s)+'</span>';
const btn = (cmd,label,c="",disabled=false)=>'<button type="button" data-do="'+cmd+'" class="'+c+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
const sim = tag("Simulation","blue");
const issues = {
 account:["Account locked","Identity Support","Windows sign-in is blocked by an account lockout.","Request approval from Identity Support. The account stays locked until an administrator approves.",["Account|Enabled","Identity|Verified","Sign-in|Locked!"]],
 vpn:["VPN","Network Support","The VPN certificate has expired. Your internet connection is working.","Network Support needs to renew the certificate.",["Internet|Connected","Gateway|Available","VPN client|Running","Certificate|Expired!"]],
 email:["Outlook","Messaging","The mailbox is online but sync is paused.","Resume mailbox sync.",["Mailbox|Online","Sync|Paused!"],"Resume sync"],
 wifi:["Wi-Fi","Network Support","The wireless adapter is disabled.","Enable the wireless adapter.",["Access point|Available","Wi-Fi adapter|Disabled!"],"Enable Wi-Fi"],
 device:["Device security","Endpoint Support","Antivirus is disabled and the operating system is out of date.","Endpoint Support needs to enable protection and install updates.",["Disk encryption|Enabled","Antivirus|Disabled!","OS updates|Overdue!"]],
 printer:["Printer","Workplace IT","The printer reports a paper jam.","A technician needs to clear the paper path.",["Network|Connected","Paper path|Jammed!"]],
 teams:["Teams","Collaboration","Teams is using an unavailable microphone.","Switch to the built-in microphone.",["Service|Online","Selected input|Unavailable!","Built-in mic|Available"],"Switch microphone"],
 access:["Access request","Identity Support","This account lacks access to the shared folder.","The resource owner must review the access request.",["Identity|Verified","Folder access|Restricted!"]],
 other:["Other issue","Service Desk","I couldn’t confirm a cause from the information available.","Add details below and send the case to a technician.",["Diagnosis|Needs review!"]]
};
const lookup = {
 vpn:/\bvpn\b|certificate|remote access|遠端|憑證/,email:/outlook|e-?mail|mailbox|郵件|電郵/,
 wifi:/wi-?fi|wireless|無線/,printer:/print|列印|打印/,teams:/\bteams\b|microphone|麥克風/,
 access:/folder|access request|permission|權限|資料夾/,account:/password|locked|lockout|unlock|log[ -]?(in|on)|sign[ -]?in|account|登入|帳戶|解鎖/,
 device:/laptop|antivirus|compliance|compliant|security check|device|防毒|裝置|合規/
};
let role, page, tickets, current, selected, history, retries, settingsTab, roi, kb, filter, activity;
const defaults = [600,5,30,500];
function reset(){
 clearSoftware();
 recovery=null;
 role="";page="";tickets=[];current=null;selected=null;history=[];retries=0;settingsTab=0;roi=[...defaults];kb="vpn";filter="All";activity=[];
}
function start(){
 current={chat:[],notes:"",steps:[],asked:false};
}
function log(event){history.unshift(event)}
function route(dest){page=dest;selected=null;filter="All";window.scrollTo(0,0)}
function login(){
 return `<main class="welcome"><section class="hero"><div>${brand}
 <div class="byline">Demo project by <strong>Louis Yeung</strong></div></div>
 <div class="pitch"><div class="eyebrow">AI-POWERED IT SERVICE DESK</div><h1>IT support,<br><em>in sync.</em></h1>
 <p>From the first message to a resolved ticket. See how Relay connects employees and IT teams.</p></div>
 <img src="network.svg" alt=""><div class="caption">RELAY &nbsp; / &nbsp; INTERACTIVE DEMO &nbsp; · &nbsp; V2.3</div></section>
 <section class="entry"><div>${sim}<h2>Choose your role</h2><p>Try the Blender walkthrough. Start as a user, then review the solution as an admin.</p>
 ${["user","admin"].map((r,i)=>btn(r,'<b>'+icon(r)+'</b><span>Login as '+(i?'Admin':'User')+'<small>'+(i?'Review tickets, insights and settings':'Get help and track your requests')+'</small></span>'+icon('arrow'),'role '+(i?'':'featured'))).join("")}
 <div class="recoverLink"><strong>Can’t sign in?</strong>${btn("recovery",icon("account")+"Account recovery "+icon("arrow"),"link")}</div>
 <small>Scripted assistant · Fictional data · No live changes<br>Use sample details only. Reloading clears this session.</small></div></section></main>`;
}
// The visitor chooses a fictional scenario. No directory is queried.
const recoveryTopics = {
 locked:"Account locked", password:"Forgot password", mfa:"MFA problem", unknown:"Cannot sign in"
};
const methods=["Authenticator app","Registered mobile","Recovery email","IT-assisted verification"];
let recovery=null;
function recoveryView(){
 const r=recovery;
 const stage=r.ticket?3:r.verified?2:r.topic?1:0;
 const labels=["Select issue","Verify identity","Request help","Submitted"];
 const header=`<div class="line">${brand}${sim}</div>
 <section class="card"><div class="eyebrow">PRE-SIGN-IN SUPPORT</div><h1>Account recovery</h1>
 <div class="progress">${labels.map((l,i)=>'<span class="'+(i<=stage?'done':'')+'">'+(i+1)+' · '+l+'</span>').join("")}</div>`;
 let body="";
 if(!r.topic){
  body=`<h2>What’s stopping you from signing in?</h2>
  <p>Choose a fictional problem. You can start without signing in to Relay.</p>
  <label>Employee ID · fixed demo identity<input readonly value="EMP-001"></label>
  <div class="options">${Object.entries(recoveryTopics).map(([k,l])=>btn("reason-"+k,icon(k==="locked"?"account":"user")+l)).join("")}</div>`;
 }else if(r.ticket){
  body=`<div class="notice">${tag(r.ticket.status,"blue")} <strong>${r.ticket.id} · Identity Support</strong>
  <p>${r.ticket.approval?"An authorized reviewer must approve the unlock.":"A technician will review the sign-in issue. No credentials have been changed."}</p></div>
  <p>Continue the demo in the Admin portal. Open ${r.ticket.approval?"Approval Center":"Tickets"} to review this request, then switch to User to see the outcome.</p>
  ${btn("admin","Continue demo as Admin "+icon("arrow"),"primary")}`;
 }else if(r.failed){
  body=`<h2>Verification incomplete</h2><p>Contact IT using your company’s published support number or visit the service desk for identity checks. No request was submitted.</p>
  ${btn("again","Try another method")}`;
 }else if(!r.verified){
  body=`<h2>Verify another way</h2><p>Select a simulated method for ${recoveryTopics[r.topic].toLowerCase()}. No message will be sent. Never enter a real password or code.</p>
  <div class="options">${methods.map((m,i)=>btn("method-"+i,m,r.method===i?"active":"")).join("")}</div>
  ${r.method===undefined?"":'<div class="notice">Demo only · Choose the verification result for '+methods[r.method]+'.</div><div class="actions">'+btn("verified","Simulate success","primary")+btn("failed","Simulate failure")+'</div>'}`;
 }else{
  body=`<h2>${recoveryTopics[r.topic]}</h2><p>${tag("Identity verified","green")} Alex Morgan · EMP-001</p>
  <p>${r.topic==="locked"?"The demo account is locked. Identity Support must approve an unlock.":"Identity Support will review this issue. This simulation does not reset passwords or change MFA."}</p>
  ${btn("send-recovery",r.topic==="locked"?"Request approval":"Request IT support","primary")}`;
 }
 return '<main class="recovery">'+header+body+'</section>'+btn("back-login","← Back to role selection","link")+'<small>Simulated recovery · No access to ticket lists or account tools here.</small></main>';
}
function recoveryAction(cmd){
 const r=recovery;
 if(cmd==="back-login"){recovery=null;role="";return}
 if(r.ticket)return;
 if(!r.topic && cmd.startsWith("reason-") && Object.hasOwn(recoveryTopics,cmd.slice(7)))r.topic=cmd.slice(7);
 else if(!r.topic)return;
 else if(r.failed){
  if(cmd==="again")recovery={topic:r.topic};
 }else if(!r.verified){
  if(/^method-[0-3]$/.test(cmd))r.method=Number(cmd.slice(7));
  if(r.method!==undefined && (cmd==="verified"||cmd==="failed")){
   r.verified=cmd==="verified";r.failed=!r.verified;
   log("Pre-login identity check · "+(r.verified?"Verified":"Incomplete")+" (simulation)");
  }
 }else if(cmd==="send-recovery"){
  const locked=r.topic==="locked";
  const request={key:locked?"account":"recovery",name:locked?"Account unlock":recoveryTopics[r.topic],team:"Identity Support",chat:[],notes:"",
   cause:locked?issues.account[2]:recoveryTopics[r.topic]+" reported before sign-in.",
   advice:locked?issues.account[3]:"Review the sign-in problem using the company's recovery procedure.",
   checks:["Identity|Verified"],steps:["Pre-login recovery · "+recoveryTopics[r.topic],"Identity verified · "+methods[r.method]+" (simulation)"]};
  if(locked)request.steps.push("Account locked · Approval required");
  submit(false,request);
  r.ticket=request.ticket;
  activity.unshift(request);
 }
}
function identify(key,source){
 const s=current, [name,team,cause,advice,checks,fix]=issues[key];
 s.key=key;s.team=team;s.cause=cause;s.advice=advice;s.fix=fix;s.checks=checks;
 s.steps=[source+" · "+name,...checks.map(v=>v.replace("|"," — ").replace("!","")),advice];
 s.chat.push(cause+" "+(key==="account"?"Your existing portal session is still active in this scenario. Request approval in Step 3.":fix?"You can try Auto Fix or send the draft to IT.":advice));
 activity.unshift(s);
 log("Checked "+name+" · "+team);
}
function say(text,key){
 if(current.key) start();
 current.chat.push({user:text});
 if(!key){
  let matches=Object.keys(lookup).filter(k=>lookup[k].test(text.toLowerCase()));
  if(matches.length===1) key=matches[0];
  else if(current.asked) key="other";
  else {
    current.asked=true;
    current.chat.push(matches.length?"Which issue should we check first? Select one below.":"Which app or device is affected? Try VPN, Outlook or Printer. Choose Other issue for a technician.");
    return;
  }
 }
 identify(key,sourceLabel(key));
}
function sourceLabel(key){return key==="other"?"Human handover":"Scenario matched"}
const pending = "Pending approval";
// Demo policy is explicit. Real deployments must enforce it on the server.
const autoFixKeys = new Set(["email","wifi","teams"]);
const permissions = {
 guest:["recovery"], user:["request","selfService"], admin:["reviewUnlock","manageTickets"]
};
function can(action){return permissions[role]?.includes(action)===true}
function eligible(s){return can("selfService") && autoFixKeys.has(s.key) && Boolean(s.fix)}
function policyFor(key){
 return key==="account"?"Identity Support approval":autoFixKeys.has(key)?"User confirmation · "+issues[key][5]:"Technician review · "+issues[key][1];
}
function statusTag(t){
 return tag(t.status,t.status==="Resolved"?"green":t.status==="Rejected"?"red":t.status===pending?"amber":"blue");
}
function approvalCount(){return tickets.filter(t=>t.approval && t.status===pending).length}
function decide(t,approved){
 if(!can("reviewUnlock") || !t?.approval || t.status!==pending || t.approval.decision)return false;
 const comment=t.approval.draft?.trim()||"";
 if(!approved&&!comment){
  const field=app.querySelector("#reviewNote");
  field.setCustomValidity("Explain the rejection so the requester knows what to do next.");
  field.reportValidity();
  return false;
 }
 const decision=approved?"Approved":"Rejected";
 t.approval={decision,comment};
 t.status=approved?"Resolved":"Rejected";
 t.resolution=approved?"Approved by Identity Support. Simulated unlock completed.":"Rejected by Identity Support. The account remains locked.";
 t.auto=approved;
 const event=t.id+" · "+decision+" by Identity Support";
 t.steps.push(event,t.resolution);
 log(event);
 if(approved)log(t.id+" · Simulated unlock completed");
 const source=activity.find(s=>s.ticket===t);
 if(source)source.chat.push(t.resolution+(comment?" Reviewer note — "+comment:""));
 return true;
}
function approvalPanel(t){
 const a=t.approval;
 if(a.decision)return '<div class="notice"><h3>'+a.decision+' · Identity Support</h3><p>'+t.resolution+'</p>'+(a.comment?'<strong>Reviewer note</strong><p>'+esc(a.comment)+'</p>':"")+'</div>';
 if(role!=="admin")return '<div class="notice">Identity Support is reviewing your request. The account stays locked until approval.</div>';
 return `<div class="review"><div class="line"><h3>Review account unlock</h3>${tag("Admin only","blue")}</div>
 <p>Alex Morgan · Identity verified · Account locked</p>
 <p>Approve to simulate an automatic unlock and close this ticket. Reject to leave the account locked.</p>
 <label>Comment for the requester <small>Required for rejection. Use fictional details only.</small><textarea id="reviewNote" maxlength="400" placeholder="Explain the decision or suggest a next step.">${esc(a.draft||"")}</textarea></label>
 <div class="actions">${btn("approve","Approve & simulate unlock","primary")}${btn("deny","Reject","reject")}</div></div>`;
}
function approvalCenter(){
 const list=tickets.filter(t=>t.approval);
 return `<section class="card"><div class="line"><h2>Approval Center</h2>${tag(approvalCount()+" pending","amber")}</div>
 <p>Identity Support · Review unlock requests for the simulated employee.</p>
 ${[true,false].map(waiting=>{
 const rows=list.filter(t=>(t.status===pending)===waiting);
 return '<h3 class="groupTitle">'+(waiting?"Awaiting review":"Decision history")+'</h3>'+(rows.map(t=>btn("ticket-"+t.id,'<strong>'+t.id+'</strong><span>Account unlock<small>Alex Morgan · '+(t.approval.decision||"Review required")+'</small></span>'+statusTag(t)+icon("arrow"),"ticketRow")).join("")||'<small>'+(waiting?"No requests waiting.":"No decisions yet.")+'</small>');
 }).join("")}</section>`;
}
function submit(fix,s=current){
 if(role==="guest" && (!recovery?.verified || recovery.ticket || fix))return;
 if(!s.key||s.ticket||(fix&&!eligible(s)))return;
 const unlock=s.key==="account";
 if(unlock){
  const existing=tickets.find(t=>t.approval && t.status===pending);
  if(existing){
   s.ticket=existing;s.retry=true;retries++;
   s.chat.push("Already waiting for approval on "+existing.id+".");
   log(existing.id+" · Duplicate unlock request prevented");
   return;
  }
 }
 const ticket={id:"INC-"+String(tickets.length+1).padStart(3,"0"),name:s.name||issues[s.key][0],team:s.team,priority:["account","device"].includes(s.key)?"High":"Medium",notes:s.notes,
 cause:s.cause,advice:s.advice,steps:s.steps,status:fix?"Resolved":"Open",resolution:fix?"Simulated Auto Fix · "+s.fix:"",auto:fix};
 if(unlock){
  ticket.status=pending;
  ticket.approval={};
  ticket.name="Account unlock";
  log(ticket.id+" · Alex Morgan requested unlock approval");
 }
 if(s.key==="other")ticket.description=s.chat.filter(m=>m.user).map(m=>m.user).join(" / ");
 ticket.steps.push(fix?"Auto Fix simulated · "+s.fix:"Submitted to "+s.team);
 ticket.steps.push(ticket.id+" · "+ticket.status);
 tickets.unshift(ticket);s.ticket=ticket;
 const msg=ticket.id+(unlock?" is pending approval from Identity Support.":fix?" resolved by Auto Fix.":" opened for "+s.team+".");
 s.chat.push(msg);log(msg);
}
const step=(n,t)=>'<h2 class="step"><span>'+n+'</span>'+t+'</h2>';
function support(){
 const s=current,t=s.ticket,ok=eligible(s),unlock=s.key==="account";
 const messages=["Hi Alex, what can I help you with? Describe the issue or choose a common one below.",...s.chat];
 return `${s.key==="blender"?"":softwareBanner()}<div class="columns"><div>
 <section class="card chat">${step(1,"Describe your issue")}
 <div class="talk" role="log" aria-label="Conversation">${messages.map(m=>m.user?'<div class="mine">'+esc(m.user)+'</div>':'<div class="reply"><b>'+icon("spark")+'</b><div>'+esc(m)+'</div></div>').join("")}</div>
 <form id="chat"><input id="text" aria-label="Describe your issue" maxlength="240" autocomplete="off" placeholder="Try “Blender crashes on startup”" required><button aria-label="Send message" class="primary">${icon("send")}</button></form>
 <small>Scripted responses · Please use fictional details only.</small></section>
 <section class="card"><h3>Common issues</h3><div class="tiles">${Object.entries(issues).map(([k,v])=>btn("issue-"+k,icon(k)+v[0],s.key===k?"active":"")).join("")}</div></section>
 </div><div>
 <section class="card" id="diagnosis">${step(2,t?"Diagnosis at submission":"Diagnosis")}
 ${s.key? `<h3>${s.name||issues[s.key][0]}</h3><p>${s.cause}</p><div class="checks">${s.checks.map(line=>{
 const [key,val]=line.split("|"); return '<div>'+key+tag(val.replace("!",""),val.endsWith("!")?"amber":"green")+'</div>'}).join("")}</div>
 ${unlock?'<div class="line approvalState"><strong>Approval</strong>'+tag(t?.approval?.decision||(t?pending:"Required"),t?.approval?.decision==="Approved"?"green":"amber")+'</div>':""}
 ${timeline(s.steps)}`:empty("spark","Waiting for your request","Your checks and their results will appear here.")}</section>
 <section class="card" id="resolution">${step(3,"Resolution")}
 ${s.key==="blender"?softwareResolution(s):t?`<div class="notice">${statusTag(t)} <strong>${t.id} · ${t.team}</strong><p>${esc(t.resolution||(t.approval?"Waiting for Identity Support. Switch to Admin and open Approval Center to try the reviewer role.":"Your support team will review the request."))}</p></div>
 ${s.retry?'<p role="status">Duplicate prevented. '+t.id+' is still the only ticket for this request.</p>':""}
 <div class="actions">${btn("ticket-"+t.id,"View ticket","primary")}${t.approval?"":btn("retry","Retry submission")}${btn("new","New request")}</div>`:
 s.key?`<div class="line"><h3>${unlock?"Account unlock":"Auto Fix"}</h3>${unlock?tag("Approval required","amber"):tag(ok?"Available":"Unavailable",ok?"green":"amber")}</div>
 <p>${s.advice}</p>
 <div class="draft"><div class="line"><strong>Ticket draft</strong>${tag(["account","device"].includes(s.key)?"High":"Medium")}</div><p>${s.cause}</p><small>Assigned to ${s.team}</small>
 ${s.key==="other"?'<p>'+esc(s.chat.filter(m=>m.user).map(m=>m.user).join(" / "))+'</p>':""}
 <label>Additional notes <small>(optional)</small><textarea id="notes" maxlength="400" placeholder="Add context for the support team…">${esc(s.notes)}</textarea></label></div>
 <div class="actions">${unlock?btn("request","Request approval","primary"):btn("fix","Auto Fix",ok?"primary":"",!ok)+btn("create","Create ticket",ok?"":"primary")}</div>
 <small>${unlock?"This sends one request to Identity Support. You cannot approve your own request in the User view.":"Auto Fix simulates a change and records a resolved ticket."}</small>`:empty("ticket","No action needed yet","After diagnosis, try an available fix or review a ticket draft.")}</section>
 </div></div>`;
}
function empty(k,title,text){return '<div class="empty">'+icon(k)+'<strong>'+title+'</strong><small>'+text+'</small></div>'}
function timeline(steps,open=false){
 return '<details '+(open?'open':'')+'><summary>Agent Decision Timeline · '+steps.length+' steps</summary><ol>'+steps.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol></details>';
}
function ticketList(){
 const list=tickets.filter(t=>filter==="All"||t.status===filter);
 return `<section class="card"><div class="line"><h2>${role==="admin"?"Ticket management":"My tickets"} · ${list.length}</h2><div class="actions">${["All","Open",pending,"In progress","Resolved","Rejected"].map(f=>btn("filter-"+f,f,f===filter?"active":"")).join("")}</div></div>
 ${list.map(t=>btn("ticket-"+t.id,`<strong>${t.id}</strong><span>${t.name}<small>${t.team} · ${t.priority} priority</small></span>${statusTag(t)}${icon("arrow")}`,"ticketRow")).join("")||empty("ticket","No tickets here","Create a ticket from the user workspace or try another filter.")}
 ${!tickets.length?btn(role==="user"?"page-Support":"user","Open user workspace","primary"):""}</section>`;
}
function detail(){
 const t=selected;
 return `<section class="card">${btn("page-Tickets","← All tickets","link")}
 <div class="line"><h2>${t.id} · ${t.name}</h2>${statusTag(t)}</div>
 <p>Alex Morgan · ${t.team} · ${t.priority} priority</p>
 <div class="draft"><h3>Diagnosis</h3><p>${t.cause} ${esc(t.description||"")}</p><h3>Additional notes</h3><p>${esc(t.notes||"None")}</p>
 ${t.approval?"":"<h3>Recommended next step at submission</h3><p>"+t.advice+"</p>"}</div>
 ${t.approval?approvalPanel(t):timeline(t.steps,true)}
 ${t.software?softwareDetail(t):t.approval?timeline(t.steps):t.resolution?'<div class="notice"><strong>Resolution</strong><p>'+esc(t.resolution)+'</p></div>':role==="admin"?
 '<label>Resolution note<textarea id="resolutionNote" maxlength="400" placeholder="Describe the simulated action before resolving.">'+esc(t.draft||"")+'</textarea></label><div class="actions">'+(t.status==="Open"?btn("assign","Start review"):"")+btn("resolve","Resolve ticket","primary")+'</div>':'<p>Waiting for '+t.team+'. Switch to Admin to review this ticket.</p>'}</section>`;
}
const settings=[
 ["Role mapping",["Demo role source","Role selection buttons · no authentication"],["Guest", "Pre-login recovery only"],["Employee","Own requests and permitted self-service"],["Identity Support reviewer","Review unlocks and manage tickets"],["AD DS example","Delegated support group → reviewer"],["Entra example","Relay.UnlockReviewer app role → reviewer"],["Other providers","Verified external identity or managed local role"],["Unknown role","No privileged permissions"]],
 ["Auto Fix policy",["Blender","Guidance only · no automated changes"],...Object.keys(issues).map(k=>[issues[k][0],policyFor(k)]),["Unlisted actions","Disabled by default"]],
 ["Approval policy",["Account unlock","Identity Support approval required"],["User self-approval","Disabled"],["On approval","Simulate unlock and resolve"],["On rejection","Keep locked and require comment"],["Decision history","Current session only"]],
 ["LLM",["Provider","Local LLM"],["Example model","Qwen3 8B"],["Temperature","0.2"],["Context window","32,768 tokens"],["Max output","2,048 tokens"],["Tool calling","Enabled"],["API key","•••••••• (placeholder)"]],
 ["Agent",["Routing","Service desk triage"],["Step limit","10"],["Tool timeout","30 seconds"]],
 ["RAG",["Vector database","ChromaDB"],["Embedding model","BGE-M3"],["Chunk size","512"],["Overlap","64"],["Top K","5"],["Citations","Enabled"]],
 ["SSO",["Identity provider","Microsoft Entra ID"],["Directory","Active Directory"],["MFA","Required"]],
 ["Ticket system",["Platform","ServiceNow"],["Queue","IT Support"],["Record Auto Fix","Yes"]],
 ["Connectors",["Device checks","Microsoft Intune"],["Notifications","Microsoft Teams"],["Knowledge base","SharePoint"]],
 ["Security",["Human approval","Required for sensitive actions"],["Audit logging","Enabled"],["Redaction","Enabled"],["Production access","Disabled"]]
];
function config(){
 return `<section class="card"><h2>Configuration preview</h2><p>These disabled fields illustrate a possible deployment. No model, credentials or live connections are configured.</p>
 <div class="actions">${settings.map(([title],i)=>btn("config-"+i,title,i===settingsTab?"active":"")).join("")}</div>
 ${settingsTab===1?'<div class="notice">Example policy owner · IT Operations and Security. The three self-service actions require a user click. Chat cannot change these rules.</div>':settingsTab===0?'<div class="notice">Role selection simulates a signed-in identity. Directory mappings are examples only. The IT department name alone grants no permissions.</div>':""}
 <fieldset disabled>${settings[settingsTab].slice(1).map(([label,v])=>'<label>'+label+'<input value="'+esc(v)+'"></label>').join("")}</fieldset></section>`;
}
function overview(){
 const stats=[["Tickets",tickets.length],["Open",tickets.filter(t=>t.status==="Open").length],["In progress",tickets.filter(t=>t.status==="In progress").length],["Resolved",tickets.filter(t=>t.status==="Resolved").length]];
 return (approvalCount()?btn("page-Approval Center",icon("admin")+approvalCount()+" pending · Open Approval Center","pendingLink"):"")+`<div class="stats">${stats.map(([k,n])=>btn("filter-"+(k==="Tickets"?"All":k),k+"<strong>"+n+"</strong>")).join("")}</div>`+ticketList();
}
function analytics(){
 const metrics=[["Diagnostic checks",activity.reduce((n,s)=>n+s.checks.length,0)],["Unlocks denied",tickets.filter(t=>t.status==="Rejected").length],["Auto fixes",tickets.filter(t=>t.auto).length],["Duplicates prevented",retries]];
 return `<section class="card"><h2>Business impact</h2><p>Simulated activity in this tab across both roles</p>${softwareMetrics()}<div class="stats">${metrics.map(([k,v])=>'<div>'+k+'<strong>'+v+'</strong></div>').join("")}</div></section>
 <section class="card"><div class="line"><h2>ROI calculator</h2>${btn("defaults","Restore example")}</div><p>Hypothetical workload in USD. Time value estimates staff capacity. Actual spending may stay the same.</p>
 <div class="inputs">${["Monthly cases","Minutes saved per case","Hourly labor cost","Monthly tool cost"].map((l,i)=>'<label>'+l+'<input type="number" min="0" max="'+[1000000,1440,10000,10000000][i]+'" step="'+(i===0?'1':'any')+'" data-num="'+i+'" value="'+esc(roi[i])+'" required></label>').join("")}</div>
 <div id="value" role="status"></div><details><summary>Calculation method</summary><p>Hours = cases × minutes saved ÷ 60. Net value = hours × hourly cost − monthly tool cost. ROI = net value ÷ monthly cost × 100%. Annual value assumes 12 identical months.</p></details></section>`;
}
function calculate(){
 const out=document.querySelector("#value");
 if(!out)return;
 if([...app.querySelectorAll("[data-num]")].some(el=>!el.validity.valid)){out.textContent="Enter valid non-negative values in every field.";return}
 const [v,m,r,c]=roi.map(Number),hours=v*m/60,gross=hours*r,net=gross-c;
 const money=x=>x.toLocaleString("en-US",{style:"currency",currency:"USD"});
 out.innerHTML='<div class="stats">'+[["Hours saved",hours.toFixed(1)],["Monthly net",money(net)],["Annual net",money(net*12)],["ROI",c?(net/c*100).toFixed(2)+"%":"N/A"]].map(([k,x])=>'<div>'+k+'<strong>'+x+'</strong></div>').join("")+'</div><p>Monthly time value '+money(gross)+' · Tool cost '+money(c)+(c?"":" · ROI undefined at zero cost")+'</p>';
}
function adminView(){
 switch(page){
 case "Overview":return overview();
 case "Approval Center":return approvalCenter();
 case "Analytics":return analytics();
 case "Settings":return config();
 case "Agent activity":return '<section class="card"><h2>Agent activity</h2><p>Scripted decisions · Latest request first</p>'+(activity.map(s=>'<div class="draft"><strong>'+(s.name||issues[s.key][0])+' · '+(s.ticket?.id||"No ticket")+'</strong>'+timeline(s.steps,true)+'</div>').join("")||"Run a diagnosis as User to see its steps.")+'</section>';
 case "Audit log":return '<section class="card"><h2>Session audit log</h2><p>Simulated actions in reverse order. Cleared on reset.</p><ol>'+history.map(e=>'<li>'+esc(e)+'</li>').join("")+'</ol></section>';
 case "Software":return softwareInventory();
 case "Knowledge":return knowledgePanel()+'<section class="card"><h2>Sample knowledge base</h2><p>Choose a topic to preview the guidance used by the demo.</p><div class="actions">'+Object.entries(issues).map(([k,v])=>btn("kb-"+k,v[0],kb===k?"active":"")).join("")+'</div><div class="draft"><h3>'+issues[kb][0]+'</h3><p>'+issues[kb][2]+' '+issues[kb][3]+'</p></div></section>';
 }
}
function render(){
 if(!role){app.innerHTML=login();return}
 if(role==="guest"){app.innerHTML=recoveryView();return}
 const admin=role==="admin", pages=admin?["Overview","Tickets","Approval Center","Agent activity","Analytics","Software","Knowledge","Audit log","Settings"]:["Support","Tickets"];
 const nav=pages.map(k=>btn("page-"+k,k==="Approval Center"?k+" ("+approvalCount()+")":k==="Tickets"&&!admin?"My tickets ("+tickets.length+")":k,page===k?"active":"")).join("");
 app.innerHTML=`<header><div class="wrap line">${brand}${sim}<div class="actions">${btn(admin?"user":"admin",icon(admin?"user":"admin")+"Switch to "+(admin?"User":"Admin"))}${btn("logout","Sign out")}${btn("reset",icon("reset")+"Reset session")}</div></div></header>
 <main class="wrap"><div class="intro"><div><div class="eyebrow">${admin?"ADMIN PORTAL":"EMPLOYEE PORTAL · ALEX MORGAN"}</div><h1>${admin?"Service desk operations":"How can we help?"}</h1></div>
 ${admin?"":"<nav>"+nav+"</nav>"}</div>
 ${admin?"<nav>"+nav+"</nav>":""}
 ${page==="Tickets"?(selected?detail():ticketList()):admin?adminView():support()}
 <footer>Relay V2.3 · Scripted simulation · Fictional data only · Switching roles keeps session data. Reset or reload to clear.</footer></main>`;
 const talk=app.querySelector(".talk");if(talk)talk.scrollTop=talk.scrollHeight;
 calculate();
}
function handle(cmd){
 if(cmd==="reset"||cmd==="logout"){reset();render();window.scrollTo(0,0);return}
 if(!role&&cmd==="recovery"){role="guest";recovery={};render();window.scrollTo(0,0);return}
 if(role==="guest" && !(cmd==="admin"&&recovery?.ticket)){
  recoveryAction(cmd);render();window.scrollTo(0,0);return;
 }
 if(cmd.startsWith("blender-")){
  softwareAction(cmd);render();
  const target=role==="user"&&current.key==="blender"?document.getElementById(cmd==="blender-start"||cmd==="blender-repeat"?"diagnosis":"resolution"):null;
  if(target)target.scrollIntoView({block:"nearest"});else if(cmd==="blender-resolve")app.querySelector(".guide")?.scrollIntoView({block:"nearest"});
  return;
 }
 if(cmd==="admin"||cmd==="user"){
  recovery=null;
  role=cmd;if(!current)start();route(role==="admin"?"Overview":"Support");log("Entered "+role+" view");
 }else if(cmd.startsWith("page-"))route(cmd.slice(5));
 else if(cmd.startsWith("ticket-")){route("Tickets");selected=tickets.find(t=>t.id===cmd.slice(7))}
 else if(cmd.startsWith("filter-")){route("Tickets");filter=cmd.slice(7)}
 else if(role==="admin"){
  if(cmd.startsWith("config-"))settingsTab=Number(cmd.slice(7));
  if(cmd.startsWith("kb-"))kb=cmd.slice(3);
  if(cmd==="defaults")roi=[...defaults];
  if(selected?.approval && (cmd==="approve"||cmd==="deny")){
   if(!decide(selected,cmd==="approve"))return;
  }
  if(can("manageTickets")&&selected&&!selected.approval&&selected.status!=="Resolved"){
   if(cmd==="assign"){selected.status="In progress";selected.steps.push("Support started reviewing the ticket");log(selected.id+" · Review started")}
   if(cmd==="resolve"&&!selected.software){
    if(!selected.draft?.trim()){const field=app.querySelector("#resolutionNote");field.setCustomValidity("Enter a resolution note first.");field.reportValidity();return}
    selected.resolution=selected.draft.trim();selected.status="Resolved";selected.steps.push("Resolved by support · See resolution note");log(selected.id+" · Resolved by support");
   }
  }
 }else if(role==="user"){
  if(cmd==="new")start();
  if(cmd.startsWith("issue-")){
   const key=cmd.slice(6);
   if(!current.key||key!==current.key)say(issues[key][0],key);
  }
  if(cmd==="request"&&can("request")&&current.key==="account")submit(false);
  if((cmd==="fix"||cmd==="create")&&current.key!=="account"&&current.key!=="blender")submit(cmd==="fix");
  if(cmd==="retry"&&current.ticket){retries++;current.retry=true;current.steps.push("Retry matched "+current.ticket.id+" · Duplicate prevented");log(current.ticket.id+" · Duplicate prevented")}
 }
 render();
 if(cmd.startsWith("issue-")||cmd==="request"||cmd==="create"||cmd==="fix"||cmd==="retry"){
  const target=cmd.startsWith("issue-")?"diagnosis":"resolution";
  document.getElementById(target)?.scrollIntoView({block:"nearest"});
 }
}
app.addEventListener("click",e=>{
 const button=e.target.closest("[data-do]");if(button&&!button.disabled)handle(button.dataset.do);
});
app.addEventListener("input",e=>{
 const el=e.target;
 if(el.id==="notes")current.notes=el.value;
 if(el.id==="reviewNote"&&role==="admin"){el.setCustomValidity("");selected.approval.draft=el.value}
 if(el.id==="resolutionNote"){el.setCustomValidity("");selected.draft=el.value}
 if(el.hasAttribute("data-num")){roi[Number(el.dataset.num)]=el.value;calculate()}
});
app.addEventListener("submit",e=>{
 e.preventDefault();
 const text=app.querySelector("#text").value.trim();
 if(!text)return;
 const s=current;
 if(/blender/i.test(text)){
  if(/crash|open|startup|launch|start|崩潰|閃退|啟動|打不開/i.test(text))startBlender(text);
  else s.chat.push({user:text},"The demo covers a Blender startup crash. Type ‘Blender crashes’ to try it, or choose Other issue for support.");
 }
 else if(s.key){
  const match=Object.keys(lookup).filter(k=>lookup[k].test(text.toLowerCase()));
  if(match.length===1&&match[0]!==s.key)say(text,match[0]);
  else{
   s.chat.push({user:text},s.ticket?s.ticket.id+" · "+s.ticket.status+" · "+(s.ticket.resolution||s.team):
   /approve|unlock|批准|解鎖/i.test(text)?"Chat cannot grant approval. For an account unlock, use Request approval in Step 3.":s.key==="blender"?"Follow the next step in Resolution or choose another common issue.":s.advice+" Review Step 3, or select a different issue below.");
  }
 }else say(text);
 render();
 if(current.key)document.getElementById("diagnosis").scrollIntoView({block:"nearest"});
 else app.querySelector("#text").focus();
});
window.addEventListener("pageshow",e=>{if(e.persisted){reset();render()}});
reset();render();

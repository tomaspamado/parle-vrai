/* ---------- LEVEL CHECK ---------- */
function buildTest(per){const st=[];ORDER.forEach(cat=>shuffle(all().filter(c=>c.cat===cat)).slice(0,per).forEach(c=>st.push(c.use==="k"?{t:"decode",id:c.id,test:true}:{t:"recall",id:c.id,test:true})));return shuffle(st)}
function testApply(c,q){const now=Date.now(),id=c.id,cd=S.cards[id];
  if(q>=3){const o=cd||(S.cards[id]={b:0,due:now,n:0});o.b=Math.max(3,o.b);o.due=Math.max(o.due,now+3*DAY);o.n=(o.n||0)+1;delete S.pri[id]}
  else if(q===1){const o=cd||(S.cards[id]={b:0,due:now,n:0});o.b=Math.max(1,Math.min(o.b,2));o.due=Math.min(o.due>now?o.due:now+240*MIN,now+240*MIN);o.n=(o.n||0)+1}
  else{if(cd)schedule(cd,0,now);else S.pri[id]=1}
  mark();save()}
function testSummary(){const res={};R.steps.filter(x=>x.test&&x.q!=null).forEach(x=>{const cat=byId(x.id).cat,r=res[cat]||(res[cat]=[0,0]);r[0]+=x.q>=3?1:x.q===1?.5:0;r[1]++});
  if(!R.saved){R.saved=1;const now=Date.now();Object.keys(res).forEach(k=>{S.lvl[k]={k:res[k][0],n:res[k][1],ts:now}});S.tests.push({ts:now,res});S.tests=S.tests.slice(-12);save()}
  return res}
/* which words did you get: expected phrase vs what was heard */
function diffWords(card,heard){const forms=[card.fr].concat(card.alt||[],card.full?[card.full]:[]),H=toks(heard);let best=null;
  forms.forEach(f=>{const T=toks(f);if(!T.length)return;const used=new Array(H.length).fill(false);
    const ok=T.map(t=>{const i=H.findIndex((h,j)=>!used[j]&&near(t,h));if(i>=0){used[i]=true;return true}return false});
    const cov=ok.filter(Boolean).length/T.length;if(!best||cov>best.cov)best={T,ok,cov,used,form:f}});
  if(!best)return null;
  best.kind=best.T.map((t,i)=>{if(best.ok[i])return"ok";const j=H.findIndex((h,k)=>!best.used[k]&&h.length>=3&&t.length>=3&&(h.slice(0,3)===t.slice(0,3)||lev(h,t)<=2));return j>=0?"form":"missing"});
  const orig={};(best.form.match(WRE)||[]).forEach(w=>{const tk=toks(w);if(tk.length===1)orig[tk[0]]=w.toLowerCase()});best.orig=orig;return best}
function diffHtml(card,heard){const d=diffWords(card,heard);if(!d)return "";
  return `<p class="sm mu">Word by word (green said, orange close but off, red missing):</p><div class="row wrap" style="gap:6px">${d.T.map((t,i)=>`<span class="dw ${d.kind[i]}">${esc(d.orig[t]||t)}</span>`).join("")}</div>`}
function testRecord(s,c){const d=s.heard?diffWords(c,s.heard):null;if(!d)return;
  s.cov=d.cov;s.wN=d.T.length;s.wOk=d.ok.filter(Boolean).length;s.wForm=d.kind.filter(k=>k==="form").length;
  s.miss=d.T.map((t,i)=>d.kind[i]==="ok"?null:[d.orig[t]||t,d.kind[i]]).filter(Boolean);
  S.wm=S.wm||{};d.T.forEach((t,i)=>{const o=S.wm[t]||(S.wm[t]={n:0,m:0});o.n++;if(d.kind[i]!=="ok")o.m++});
  const ks=Object.keys(S.wm);if(ks.length>500)ks.sort((a,b)=>S.wm[a].n-S.wm[b].n).slice(0,100).forEach(k=>delete S.wm[k])}
const GROUPS_L={"Tenses (past, future, would)":["pas","imp","pqp","rec","fut","con"],"Vocabulary":["vrb","wrd","adj"],"Everyday speech":["red","fil","rea","soc"],"Slang and texting":["txt","slg","vlr"]};
function testStats(){const res=testSummary(),st=R.steps.filter(x=>x.test&&x.q!=null);
  const knew=st.filter(x=>x.q>=3).length,almost=st.filter(x=>x.q===1).length,missed=st.filter(x=>x.q===0).length;
  const hs=st.filter(x=>x.wN),wN=hs.reduce((a,x)=>a+x.wN,0),wOk=hs.reduce((a,x)=>a+x.wOk,0),wForm=hs.reduce((a,x)=>a+(x.wForm||0),0);
  const mw={};hs.forEach(x=>(x.miss||[]).forEach(m=>{const o=mw[m[0]]||(mw[m[0]]={n:0,f:0});o.n++;if(m[1]==="form")o.f++}));
  const lats=st.filter(x=>x.lat).map(x=>x.lat/1000),avg=lats.length?lats.reduce((a,b)=>a+b,0)/lats.length:null;
  const groups=Object.keys(GROUPS_L).map(g=>{let k=0,n=0;GROUPS_L[g].forEach(c=>{if(res[c]){k+=res[c][0];n+=res[c][1]}});return{g,k,n,r:n?k/n:null}}).filter(x=>x.n);
  return{res,st,knew,almost,missed,wN,wOk,wForm,mw,avg,groups}}
const pc=r=>Math.round(100*r),colr=r=>r>=.85?"var(--ac2)":r>=.6?"var(--wn)":"var(--ac)";
const barRow=(l,r,extra)=>`<div class="stack" style="gap:4px"><div class="row sp sm"><span>${esc(l)}</span><span class="mu">${extra||""}${pc(r)}%</span></div><div class="bar"><i style="width:${pc(r)}%;background:${colr(r)}"></i></div></div>`;
function dashHtml(){const T=testStats(),tot=T.st.length,score=tot?(T.knew+T.almost*.5)/tot:0;
  const cats=Object.keys(T.res).sort((a,b)=>T.res[a][0]/T.res[a][1]-T.res[b][0]/T.res[b][1]);
  const words=Object.keys(T.mw).sort((a,b)=>T.mw[b].n-T.mw[a].n).slice(0,10);
  const wk=T.groups.filter(g=>g.r<.6).sort((a,b)=>a.r-b.r),sg=T.groups.filter(g=>g.r>=.85);
  const circ=2*Math.PI*34,off=circ*(1-score);
  const ins=[];
  if(wk.length)ins.push("Biggest gap: "+wk[0].g.toLowerCase()+" ("+pc(wk[0].r)+"%).");
  if(sg.length)ins.push("Solid already: "+sg.map(g=>g.g.toLowerCase()).join(", ")+".");
  if(T.wN)ins.push("You said "+T.wOk+" of "+T.wN+" key words ("+pc(T.wOk/T.wN)+"%) when I could hear you.");
  if(T.wForm>0)ins.push(T.wForm+" word"+(T.wForm>1?"s were":" was")+" close but off, usually an ending or tense (like mangé vs manger).");
  if(T.avg!=null)ins.push("Average time to answer: "+T.avg.toFixed(1)+" s"+(T.avg>8?". Slow answers mean it is not automatic yet.":"."));
  if(T.almost>=Math.ceil(tot*.25))ins.push("Many answers were 'almost'. Those come back for review soon.");
  return `<div class="dpanel"><button class="x" data-act="dashx" aria-label="Close" style="position:absolute;top:12px;right:12px">×</button>
  <h2>Level check results</h2>
  <div class="row" style="gap:16px"><svg width="84" height="84" viewBox="0 0 84 84"><circle cx="42" cy="42" r="34" fill="none" stroke="var(--line)" stroke-width="9"/><circle cx="42" cy="42" r="34" fill="none" stroke="${colr(score)}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 42 42)"/><text x="42" y="48" text-anchor="middle" fill="var(--tx)" font-size="20" font-weight="700">${pc(score)}%</text></svg>
   <div class="grid3" style="flex:1"><div class="dt"><b style="color:var(--ac2)">${T.knew}</b><span>Knew it</span></div><div class="dt"><b style="color:var(--wn)">${T.almost}</b><span>Almost</span></div><div class="dt"><b style="color:var(--ac)">${T.missed}</b><span>Missed</span></div></div></div>
  <h3>By area</h3>${T.groups.map(g=>barRow(g.g,g.r,Math.round(g.k*10)/10+"/"+g.n+" · ")).join("")}
  <h3>Every category, weakest first</h3>${cats.map(c=>barRow(CATS[c],T.res[c][0]/T.res[c][1],Math.round(T.res[c][0]*10)/10+"/"+T.res[c][1]+" · ")).join("")}
  ${words.length?`<h3>Words to work on</h3><div class="row wrap" style="gap:6px">${words.map(w=>`<span class="dw ${T.mw[w].f===T.mw[w].n?"form":"missing"}">${esc(w)}</span>`).join("")}</div><p class="mu sm">Tap them later in any phrase to see what they mean.</p>`:""}
  <h3>What I noticed</h3><ul class="t sm">${ins.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
  <p class="sm">${wk.length?"Your lessons now start with "+esc(wk.map(g=>g.g.toLowerCase()).join(" and "))+".":"Nothing is clearly weak, so lessons follow the normal order."} Phrases you knew move to later review, and ones you missed are taught first.</p>
  <button class="btn" data-act="dashgo">Practise my weakest areas · 5 min</button><button class="btn sec" data-act="dashx">Close</button></div>`}
function showDash(){hideDash();const d=document.createElement("div");d.id="dash";d.className="dash";d.innerHTML=dashHtml();document.body.appendChild(d)}
function hideDash(){const d=document.getElementById("dash");if(d)d.remove()}
function testFinHtml(){return `<div class="panel stack" style="margin-top:20px"><h2>Level check complete</h2><p class="mu sm">Your results are in the pop-up. The microphone is off.</p><button class="btn" data-act="dashopen">Show results</button><button class="btn sec" data-act="close">Done</button></div>`}
document.addEventListener("click",e=>{const t=e.target.closest('[data-act="dashx"],[data-act="dashopen"],[data-act="dashgo"]');if(!t)return;e.stopPropagation();
  if(t.dataset.act==="dashx"){hideDash();return}
  if(t.dataset.act==="dashopen"){showDash();return}
  if(t.dataset.act==="dashgo"){hideDash();const wk=Object.keys(S.lvl).filter(k=>S.lvl[k].n&&S.lvl[k].k/S.lvl[k].n<.6);const cats=wk.length?wk:Object.keys(S.lvl).filter(k=>S.lvl[k].n).sort((a,b)=>S.lvl[a].k/S.lvl[a].n-S.lvl[b].k/S.lvl[b].n).slice(0,3);
    stopMic(1);R=null;openRunner(buildTimed(5,false,cats),"topic")}},true);
function testRate(s,sq){const sg=sq==null?null:(sq>=2?3:sq===1?1:0);return `<p class="sm mu">Be honest, this is a check, not a lesson.${sq!=null?" Suggested from what I heard.":""}</p><div class="grid3">${[["Didn't know",0],["Almost",1],["Knew it",3]].map(([l,q])=>`<button class="rate${sg===q?" sug":""}" data-act="trate" data-q="${q}">${l}</button>`).join("")}</div>`}

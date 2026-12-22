/* extra.js: daily goal, time tracking, stats charts, Me tab */
const GOALS=[5,10,15,20,30];
const WD=["S","M","T","W","T","F","S"];
const secToday=()=>{const o=S.time[dkey()];return o?o.t:0};
const fmtMin=s=>s<90?Math.round(s)+" s":Math.round(s/60)+" min";
const goalSec=()=>(S.goal||15)*60;
function goalLine(){const s=secToday(),g=goalSec();return s>=g?"Goal reached: "+fmtMin(s)+" of "+(S.goal||15)+" min today.":fmtMin(s)+" of "+(S.goal||15)+" min today. About "+Math.max(1,Math.ceil((g-s)/60))+" min left."}
function ring(sec,goal,size){const r=size/2-8,c=2*Math.PI*r,p=Math.min(1,sec/(goal*60)),h=size/2;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${Math.floor(sec/60)} of ${goal} minutes today" style="flex:none"><circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="var(--s2)" stroke-width="8"/><circle cx="${h}" cy="${h}" r="${r}" fill="none" stroke="${p>=1?"var(--ac2)":"var(--ac)"}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p)}" transform="rotate(-90 ${h} ${h})" style="transition:stroke-dashoffset .7s cubic-bezier(.22,.8,.3,1)"/><text x="${h}" y="${h}" text-anchor="middle" dominant-baseline="central" fill="var(--tx)" font-size="${size*.28}" font-weight="650">${Math.floor(sec/60)}</text></svg>`}

/* ---- weekly goal: days per week (Monday to Sunday) on which you reach the daily minutes goal ---- */
function weekHits(off){const d=new Date(Date.now()-(off||0)*7*DAY),dow=(d.getDay()+6)%7,now=new Date(),nd=(now.getDay()+6)%7,out=[];for(let i=0;i<7;i++){const x=new Date(d.getTime()+(i-dow)*DAY);out.push({k:dkey(x),d:x,hit:((S.time[dkey(x)]||{}).t||0)>=goalSec(),today:!off&&i===dow,fut:!off&&i>nd})}return out}
function weekDots(){const w=weekHits(),n=w.filter(x=>x.hit).length,g=S.wk||5;return `<div class="row" style="gap:5px;margin-top:6px;flex-wrap:wrap">${w.map(x=>`<span title="${x.k}" style="width:14px;height:14px;border-radius:50%;background:${x.hit?"var(--ac2)":"var(--s2)"};${x.today&&!x.hit?"outline:2px solid var(--ac);outline-offset:1px;":""}display:inline-block"></span>`).join("")}<span class="mu sm" style="margin-left:6px">${n} of ${g} days this week${n>=g?", goal met":""}</span></div>`}

/* ---- time tracker: counts only while a lesson is open, the screen is on and you touched it in the last 90 s ---- */
let lastAct=Date.now(),tick=0;
["pointerdown","keydown","touchstart"].forEach(e=>document.addEventListener(e,()=>{lastAct=Date.now()},{passive:true}));
setInterval(()=>{if(typeof R==="undefined"||!R||R.fin||document.hidden||Date.now()-lastAct>90000)return;
  const k=dkey(),o=S.time[k]=S.time[k]||{t:0,shadow:0,recall:0,decode:0,scene:0},s=R.steps[R.i];
  o.t++;R.sec=(R.sec||0)+1;if(s&&typeof o[s.t]==="number")o[s.t]++;
  if(++tick%5===0)save()},1000);
document.addEventListener("click",e=>{const t=e.target.closest('[data-act="goal"],[data-act="wk"]');if(!t)return;if(t.dataset.act==="goal")S.goal=+t.dataset.id;else S.wk=+t.dataset.id;save();vMe();chips()});

/* ---- data helpers ---- */
function lastDays(n,off){const a=[];for(let i=n-1;i>=0;i--){const d=new Date(Date.now()-(i+(off||0))*DAY);a.push({k:dkey(d),d})}return a}
function evByDay(){const E={};S.ev.forEach(e=>{const k=dkey(new Date(e[0]));(E[k]=E[k]||[]).push(e)});return E}
function accOf(evs,kind,pred){const a=evs.filter(e=>e[1]===kind);return a.length?100*a.filter(e=>pred(e[2])).length/a.length:null}
const REC=v=>v>=2,DEC=v=>v===1;
function winAcc(E,days,kind,pred){let n=0,h=0;days.forEach(d=>(E[d.k]||[]).forEach(e=>{if(e[1]===kind){n++;if(pred(e[2]))h++}}));return n?100*h/n:null}
function winMin(days){return days.reduce((a,d)=>a+((S.time[d.k]||{}).t||0),0)/60}
function winOwned(days){const ks=new Set(days.map(d=>d.k));return Object.values(S.cards).filter(c=>c.own&&ks.has(c.own)).length}
function goalStreak(){let n=0,d=new Date();if(((S.time[dkey(d)]||{}).t||0)<goalSec())d=new Date(Date.now()-DAY);while(((S.time[dkey(d)]||{}).t||0)>=goalSec()){n++;d=new Date(d.getTime()-DAY)}return n}

/* ---- SVG charts ---- */
function frame(o,inner){return `<svg class="chart" viewBox="0 0 340 150" role="img" aria-label="${esc(o.label)}">${inner}</svg>`}
function grid(o,L,T,pw,ph){return (o.ticks||[0,o.max/2,o.max]).map(v=>{const y=T+ph*(1-v/o.max);return `<line x1="${L}" x2="${L+pw}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-width="1"/><text x="${L-5}" y="${y}" text-anchor="end" dominant-baseline="central" fill="var(--mu)" font-size="10">${(o.fmt||Math.round)(v)}</text>`}).join("")}
function barChart(bars,o){const L=30,R=6,T=10,B=22,pw=340-L-R,ph=150-T-B,n=bars.length,bw=pw/n*.6;let s=grid(o,L,T,pw,ph);
  if(o.goal!=null){const y=T+ph*(1-o.goal/o.max);s+=`<line x1="${L}" x2="${L+pw}" y1="${y}" y2="${y}" stroke="var(--wn)" stroke-width="1.5" stroke-dasharray="4 3"/>`}
  bars.forEach((b,i)=>{const cx=L+pw*(i+.5)/n,h=Math.max(b.v>0?2:0,ph*Math.min(b.v,o.max)/o.max);
    s+=b.v>0?`<rect x="${cx-bw/2}" y="${T+ph-h}" width="${bw}" height="${h}" rx="3" fill="${b.c}"><title>${esc(b.t)}</title></rect>`:`<rect x="${cx-bw/2}" y="${T+ph-2}" width="${bw}" height="2" rx="1" fill="var(--line)"><title>${esc(b.t)}</title></rect>`;
    if(b.l!=null)s+=`<text x="${cx}" y="${146}" text-anchor="middle" fill="${b.hi?"var(--tx)":"var(--mu)"}" font-size="10" ${b.hi?'font-weight="700"':""}>${b.l}</text>`});
  return frame(o,s)}
function lineChart(series,days,o){const L=30,R=8,T=10,B=22,pw=340-L-R,ph=150-T-B,n=days.length,x=i=>L+pw*(n===1?.5:i/(n-1)),y=v=>T+ph*(1-v/o.max);let s=grid(o,L,T,pw,ph);
  days.forEach((d,i)=>{if(i%o.step===0||i===n-1)s+=`<text x="${x(i)}" y="146" text-anchor="middle" fill="var(--mu)" font-size="10">${d.d.getDate()}</text>`});
  series.forEach(se=>{const pts=se.vals.map((v,i)=>v==null?null:[x(i),y(v),v,i]).filter(Boolean);
    if(pts.length>1)s+=`<polyline points="${pts.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" ")}" fill="none" stroke="${se.c}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    pts.forEach(p=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${se.c}"><title>${esc(se.n+" "+dkey(days[p[3]].d)+": "+Math.round(p[2])+(o.unit||""))}</title></circle>`})});
  return frame(o,s)}
const none=t=>`<p class="mu sm">${t}</p>`;
function delta(a,b,unit,dp){if(a==null)return `<span class="mu">no data</span>`;if(b==null)return `<span class="mu">first week</span>`;const d=a-b,r=Math.round(d*(dp?10:1))/(dp?10:1);if(!r)return `<span class="mu">same</span>`;return `<span style="color:${r>0?"var(--ac2)":"var(--bad)"}">${r>0?"+":""}${r}${unit||""}</span>`}
function cmpRow(label,a,b,unit,dp){const f=v=>v==null?"-":(dp?Math.round(v*10)/10:Math.round(v))+(unit||"");return `<div class="row sp"><span>${label}</span><span class="row" style="gap:12px"><b>${f(a)}</b>${delta(a,b,unit,dp)}</span></div>`}

/* ---- STATS TAB ---- */
function lvCard(){const ks=Object.keys(S.lvl||{}).filter(k=>S.lvl[k].n&&CATS[k]).sort((a,b)=>S.lvl[a].k/S.lvl[a].n-S.lvl[b].k/S.lvl[b].n);if(!ks.length)return "";const lt=S.tests[S.tests.length-1];
  return `<div class="panel stack"><h3>Level check</h3>${ks.map(k=>{const r=S.lvl[k].k/S.lvl[k].n;return `<div class="stack" style="gap:4px"><div class="row sp sm"><span>${esc(CATS[k])}</span><span class="mu">${Math.round(100*r)}%</span></div><div class="bar"><i style="width:${Math.round(100*r)}%;background:${r>=.85?"var(--ac2)":r>=.6?"var(--wn)":"var(--ac)"}"></i></div></div>`}).join("")}<p class="mu sm">From your check on ${new Date(lt.ts).toLocaleDateString()}. Lessons lean toward the weakest rows. Retake it from Today any time.</p></div>`}
function vStats(){
  const g=S.goal||15,E=evByDay(),d14=lastDays(14),w1=lastDays(7),w0=lastDays(7,7),d30=lastDays(30),COL=["var(--ac)","var(--ac2)","var(--wn)","#8b9cff"],KS=["shadow","recall","decode","scene"],KN=["Shadowing","Recall","Decode","Scenes"];
  const mins=d14.map(d=>((S.time[d.k]||{}).t||0)/60),maxM=Math.max(g*1.2,...mins),top=Math.max(5,Math.ceil(maxM/5)*5);
  const hit=mins.filter(m=>m>=g).length,active=mins.filter(m=>m>0.5);
  const bars=d14.map((d,i)=>({v:mins[i],c:mins[i]>=g?"var(--ac2)":"var(--ac)",l:i===13?"today":WD[d.d.getDay()],hi:i===13,t:dkey(d.d)+": "+(Math.round(mins[i]*10)/10)+" min"}));
  const tw={};KS.forEach(k=>tw[k]=w1.reduce((a,d)=>a+((S.time[d.k]||{})[k]||0),0));const tot7=KS.reduce((a,k)=>a+tw[k],0);
  const rv=d14.map(d=>accOf(E[d.k]||[],"recall",REC)),dv=d14.map(d=>accOf(E[d.k]||[],"decode",DEC));
  const seen=Object.values(S.cards),own=seen.filter(c=>c.b>=4).length,learn=seen.length-own,tot=all().length;
  const cum=d30.map(d=>seen.filter(c=>c.own&&c.own<=d.k).length),cmax=Math.max(5,...cum);
  const sc=S.ev.filter(e=>e[1]==="scene").slice(-12),scc=v=>v>=85?"var(--ac2)":v>=65?"var(--wn)":v>=45?"var(--ac)":"var(--bad)";
  const allSec=Object.values(S.time).reduce((a,o)=>a+o.t,0),days=Object.keys(S.time).filter(k=>S.time[k].t>=30),best=Math.max(0,...Object.values(S.time).map(o=>o.t));
  const wb=[7,6,5,4,3,2,1,0].map(o=>{const w=weekHits(o),n=w.filter(x=>x.hit).length;return{v:n,c:n>=(S.wk||5)?"var(--ac2)":"var(--ac)",l:w[0].d.getDate(),hi:o===0,t:"Week of "+w[0].k+": "+n+" days"}});
  const rtD=d14.map(d=>{const a=(E[d.k]||[]).filter(e=>e[1]==="rt").map(e=>e[2]/1000).sort((x,y)=>x-y);return a.length?a[Math.floor(a.length/2)]:null}),rtMax=Math.max(10,Math.ceil(Math.max(0,...rtD.filter(v=>v!=null))/5)*5),leech=Object.values(S.cards).filter(c=>c.leech).length;
  view.innerHTML=`<div class="stack">
  <div class="panel"><div class="row" style="gap:16px">${ring(secToday(),g,92)}<div class="stack"><h2>Daily goal: ${g} min</h2><p class="mu sm">${goalLine()}</p><p class="sm"><b>${goalStreak()}</b> day goal streak · <b>${hit}</b>/14 days hit</p></div></div></div>
  ${lvCard()}
  <div class="panel stack"><h3>Weekly goal: ${S.wk||5} days</h3>${weekDots()}${barChart(wb,{max:7,ticks:[0,3,7],goal:S.wk||5,label:"Days you hit your daily goal, last 8 weeks"})}<p class="mu sm">Last 8 weeks. A day counts when you reach ${g} min. Weeks run Monday to Sunday.</p></div>
  <div class="panel stack"><h3>This week vs last week</h3>
   ${cmpRow("Practice time",winMin(w1),winMin(w0)||null," min")}
   ${cmpRow("Recall accuracy",winAcc(E,w1,"recall",REC),winAcc(E,w0,"recall",REC),"%")}
   ${cmpRow("Decode accuracy",winAcc(E,w1,"decode",DEC),winAcc(E,w0,"decode",DEC),"%")}
   ${cmpRow("New phrases owned",winOwned(w1),winOwned(w0)||null,"")}
   <p class="mu sm">Recall accuracy is how often you said a phrase right (Good or Easy). Decode is how often you picked the right meaning.</p></div>
  <div class="panel stack"><h3>Minutes per day</h3>${barChart(bars,{max:top,goal:g,label:"Minutes practised per day, last 14 days",fmt:v=>Math.round(v)})}
   <p class="mu sm">Last 14 days. Teal means you hit your goal, the dashed line is ${g} min.${active.length?" Average on days you practised: "+(Math.round(active.reduce((a,b)=>a+b,0)/active.length*10)/10)+" min.":""}</p></div>
  <div class="panel stack"><h3>Where your time goes</h3>${tot7?`<div class="row" style="gap:2px;height:14px;border-radius:7px;overflow:hidden;align-items:stretch">${KS.map((k,i)=>tw[k]?`<div style="flex:${tw[k]};background:${COL[i]}" title="${KN[i]}"></div>`:"").join("")}</div>
   ${KS.map((k,i)=>`<div class="row sp sm"><span class="row" style="gap:8px"><i style="width:10px;height:10px;border-radius:3px;background:${COL[i]};display:inline-block"></i>${KN[i]}</span><span class="mu">${fmtMin(tw[k])} · ${Math.round(100*tw[k]/tot7)}%</span></div>`).join("")}<p class="mu sm">Last 7 days. Speaking parts (shadowing, recall, scenes) are what build fluency.</p>`:none("Finish a lesson and your time split shows up here.")}</div>
  <div class="panel stack"><h3>Accuracy over time</h3>${rv.concat(dv).some(v=>v!=null)?lineChart([{n:"Recall",c:"var(--ac)",vals:rv},{n:"Decode",c:"var(--ac2)",vals:dv}],d14,{max:100,ticks:[0,50,100],step:3,unit:"%",label:"Recall and decode accuracy per day, last 14 days"})+`<div class="row sm" style="gap:16px"><span class="row" style="gap:6px"><i style="width:10px;height:10px;border-radius:3px;background:var(--ac);display:inline-block"></i>Recall</span><span class="row" style="gap:6px"><i style="width:10px;height:10px;border-radius:3px;background:var(--ac2);display:inline-block"></i>Decode</span></div><p class="mu sm">Percent right per day. Numbers below are the day of the month.</p>`:none("Do a recall or decode step to start this graph.")}</div>
  <div class="panel stack"><h3>How fast you answer</h3>${rtD.some(v=>v!=null)?lineChart([{n:"Median seconds",c:"var(--wn)",vals:rtD}],d14,{max:rtMax,ticks:[0,rtMax/2,rtMax],step:3,unit:" s",label:"Median seconds to answer a recall prompt per day"})+`<p class="mu sm">Median seconds from the English cue to your answer. Going down means phrases are becoming automatic.</p>`:none("Answer a few recall prompts and your speed shows up here.")}</div>
  <div class="panel stack"><h3>Phrases you own</h3><div class="row" style="gap:20px"><div><div class="big">${own}</div><p class="mu sm">owned</p></div><div><div class="big">${learn}</div><p class="mu sm">learning</p></div><div><div class="big">${Math.max(0,tot-seen.length)}</div><p class="mu sm">not started</p></div></div>${leech?`<p class="sm mu">${leech} tricky phrase${leech>1?"s":""} will come back more often until they stick.</p>`:""}
   ${cum[cum.length-1]>0?lineChart([{n:"Owned",c:"var(--ac2)",vals:cum}],d30,{max:cmax,ticks:[0,Math.round(cmax/2),cmax],step:5,label:"Phrases owned over the last 30 days"})+`<p class="mu sm">Owned means you recalled it after a gap of a week (box 4 of 6). If you forget it again it drops back to learning.</p>`:none("A phrase counts as owned once you still recall it after about a week.")}</div>
  <div class="panel stack"><h3>Scene scores</h3>${sc.length?barChart(sc.map((e,i)=>({v:e[2],c:scc(e[2]),l:i+1,t:"Scene "+(i+1)+": "+e[2]})),{max:100,ticks:[0,50,100],label:"Scores of your last "+sc.length+" scene answers"})+`<p class="mu sm">Your last ${sc.length} scene answers. Teal is native-like, yellow natural, orange stiff, red off target.</p>`:none("Answer a scene out loud to see your scores here.")}</div>
  <div class="panel stack"><h3>Totals</h3><div class="grid2"><div><div class="big">${Math.round(allSec/60)}</div><p class="mu sm">minutes practised</p></div><div><div class="big">${days.length}</div><p class="mu sm">days practised</p></div></div>
   <div class="grid2"><div><div class="big">${Math.round(best/60)}</div><p class="mu sm">best day, min</p></div><div><div class="big">${S.stats.att}</div><p class="mu sm">things you said</p></div></div></div>
  <div class="panel stack"><h3>By category</h3>${ORDER.map(c=>{const a=all().filter(x=>x.cat===c),l=a.filter(x=>seen_(x.id)&&seen_(x.id).b>=4).length;return `<div><div class="row sp sm"><span>${CATS[c]}</span><span class="mu">${l}/${a.length}</span></div><div class="bar"><i style="width:${a.length?100*l/a.length:0}%"></i></div></div>`}).join("")}</div>
  </div>`}
const seen_=id=>S.cards[id];

/* ---- ME TAB ---- */
function vMe(){
  view.innerHTML=`<div class="stack">
  <div class="panel stack"><h3>Daily goal</h3><p class="mu sm">How many minutes a day you want to speak. The Stats tab tracks it.</p><div class="row wrap">${GOALS.map(g=>`<button class="chipbtn" aria-pressed="${(S.goal||15)===g}" data-act="goal" data-id="${g}">${g} min</button>`).join("")}</div></div>
  <div class="panel stack"><h3>Weekly goal</h3><p class="mu sm">On how many days a week you want to reach your daily minutes. A missed day never resets anything.</p><div class="row wrap">${[3,4,5,6,7].map(n=>`<button class="chipbtn" aria-pressed="${(S.wk||5)===n}" data-act="wk" data-id="${n}">${n} days</button>`).join("")}</div></div>
  <div class="panel stack"><h3>Voice</h3>
   <label class="sm mu">Speed</label><input type="range" id="rt" min="0.5" max="1.1" step="0.05" value="${S.rate}">
   <label class="sm mu">French voice</label><select id="vs"><option value="">Auto</option>${voices.map(v=>`<option ${v.name===S.voice?"selected":""}>${esc(v.name)}</option>`).join("")}</select>
   <button class="btn sec" data-act="test">Test voice</button>
   <div class="grid2"><button class="btn sec" data-act="slowdemo">Hear slow</button><button class="btn sec" data-act="fastdemo">Hear fast</button></div>
   <button class="btn sec" data-act="testspeed">Check that speed works</button>
   <button class="btn sec" data-act="testmic">Test microphone</button>
   <p class="mu sm" id="chk">${voiceCheck()}</p>
   <p class="mu sm">The voice is your phone's text-to-speech. It reads written text, so reductions like "chais pas" can sound slightly stiff. Best use: shadow it, then check real speakers on YouTube.</p></div>
  <details><summary>Why it works this way</summary><div class="stack sm">
   <p><b>Phrases, not words.</b> Fluent speakers store ready-made chunks. Chunk use links to speed and fewer pauses in speech.</p>
   <p><b>Say it first.</b> Producing the phrase from an English cue is the review. Reading and tapping is not.</p>
   <p><b>Spaced recall.</b> Phrases return at growing gaps: 10 min, 1, 3, 7, 16, 35 days.</p>
   <p><b>Shadowing.</b> Speaking over audio trains rhythm and sound, 10 to 15 minutes, a few times a week.</p>
   <p><b>Real French first.</b> Ne drops almost always. Je + s melts into "ch". Fillers like du coup, genre, bah carry speech.</p>
   <p><b>Slang with care.</b> Verlan is usually one or two words in a sentence. Mark: Say it, or Understand only.</p></div></details>
  <button class="btn sec" data-act="reset">Reset all progress</button>
  </div>`;
  $("#rt").addEventListener("input",e=>{S.rate=+e.target.value;save()});
  $("#vs").addEventListener("change",e=>{S.voice=e.target.value;save()})}

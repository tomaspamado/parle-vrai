const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null;
function norm(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]/g," ").replace(/'/g," ").split(/\s+/).filter(Boolean)}
function lev(a,b){const m=a.length,n=b.length;const d=Array.from({length:m+1},(_,i)=>[i]);for(let j=1;j<=n;j++)d[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n]}
function scoreOf(card,heard){const forms=[card.fr].concat(card.alt||[],card.full?[card.full]:[]);const H=toks(heard);let best=0;
  forms.forEach(f=>{const T=toks(f);if(!T.length)return;let hit=0;T.forEach(t=>{if(H.some(h=>near(t,h)))hit++});best=Math.max(best,hit/T.length)});return best}
let cancelL=null,SRI=null,srRunning=false,attemptN=0;
/* one recognizer is kept and reused (some phones only give audio to the first new one); if it goes deaf we swap in a fresh one */
function makeSRI(){if(SRI){SRI.onresult=SRI.onerror=SRI.onend=SRI.onspeechend=SRI.onaudiostart=SRI.onspeechstart=null;try{SRI.abort()}catch(e){}}
  const r=new SR();r.lang="fr-FR";r.maxAlternatives=3;r.interimResults=true;r.continuous=false;srRunning=false;
  try{r.addEventListener("start",()=>{if(SRI===r)srRunning=true});r.addEventListener("end",()=>{if(SRI===r)srRunning=false})}catch(e){}
  SRI=r;rec=r;return r}
function listenOnce(card,done0){
  stopListen();
  try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}
  let fin=false,got=false,heard=false,started=false,stopped=false,last=[],tm=null,hard=null,idle=null,tries=0,my=0;
  const clr=()=>{clearTimeout(tm);clearTimeout(hard);clearTimeout(idle)};
  const detach=()=>{if(SRI){SRI.onresult=SRI.onerror=SRI.onend=SRI.onspeechend=SRI.onaudiostart=SRI.onspeechstart=null}};
  cancelL=()=>{fin=true;clr();detach()};
  const dbg=()=>" ["+(started?"audio on":"audio off")+", "+(heard?"speech heard":"no speech")+", try "+(tries+1)+"]";
  const done=(a,b)=>{if(fin)return;fin=true;clr();detach();try{SRI&&srRunning&&SRI.stop()}catch(e){}cancelL=null;done0(a,b)};
  const miss=m=>done(null,"Didn't catch that"+(m?" ("+m+")":"")+dbg()+". Tap the mic again, or rate yourself.");
  const result=()=>{if(!last.length)return miss();let best="",bs=-1;last.forEach(a=>{const s=scoreOf(card,a);if(s>bs){bs=s;best=a}});done({text:best,score:Math.max(0,bs),alts:last})};
  const stopNow=()=>{if(stopped||fin)return;stopped=true;clr();try{SRI&&SRI.stop()}catch(e){}setTimeout(result,700)};
  const retry=why=>{if(fin||got||tries>=2)return false;tries++;clr();detach();try{SRI&&SRI.abort()}catch(e){}setTimeout(()=>{if(!fin)begin(true)},350);return true};
  function begin(fresh){
    if(fin)return;const me=++attemptN;my=me;started=false;stopped=false;
    try{if(!SRI||fresh)makeSRI()}catch(e){done(null,"Couldn't start the microphone.");return}
    const go=()=>{if(fin||my!==me)return;const r=SRI;
      r.onaudiostart=()=>{if(my===me)started=true};
      r.onspeechstart=()=>{if(my===me){heard=true;started=true}};
      r.onresult=e=>{if(my!==me)return;got=heard=started=true;const alts=[];let joined="";for(const x of e.results){joined+=(joined?" ":"")+x[0].transcript}
        alts.push(joined);const lr=e.results[e.results.length-1];for(let i=1;i<lr.length;i++)alts.push(lr[i].transcript);last=alts;
        if(lr.isFinal){stopNow();return}
        clearTimeout(tm);const sc=scoreOf(card,joined);tm=setTimeout(stopNow,sc>=.85?500:1100)};
      r.onspeechend=()=>{if(my!==me)return;clearTimeout(tm);tm=setTimeout(stopNow,got?500:1500)};
      r.onerror=e=>{if(my!==me)return;const er=e.error||"";if(last.length){stopNow();return}
        if(er==="not-allowed"||er==="service-not-allowed"){done(null,"Microphone is blocked. Allow it in the browser settings, or rate yourself.");return}
        if(er==="no-speech"){if(!retry("no-speech"))done(null,"I didn't hear anything"+dbg()+". Tap the mic and try again.");return}
        if(retry(er))return;miss(er)};
      r.onend=()=>{if(my!==me||fin)return;if(last.length)return result();if(retry("ended"))return;miss("ended")};
      try{r.start()}catch(e){if(!fresh&&retry("start"))return;done(null,"Couldn't start the microphone.");return}
      clearTimeout(idle);idle=setTimeout(()=>{if(heard||fin)return;if(!retry("deaf"))done(null,"I didn't hear anything"+dbg()+". Tap the mic and try again.")},started?6000:3000);
      clearTimeout(hard);hard=setTimeout(stopNow,14000)};
    /* a recognizer that is still running must finish before the next start */
    if(srRunning){try{SRI.stop()}catch(e){}const t0=Date.now();(function w(){if(fin||my!==me)return;if(!srRunning||Date.now()-t0>600)go();else setTimeout(w,50)})()}else go()}
  if(!SR){done(null,"Speech check isn't available in this browser. Rate yourself honestly.");return}
  begin(false)}
function voiceCheck(){const sa=navigator.standalone||matchMedia("(display-mode: standalone)").matches;return "Voice: "+(window.speechSynthesis?(voices.length?voices.length+" French voice(s) found":"no French voice found, install one in your phone settings"):"not supported")+". Speech check: "+(SR?(sa&&/iPhone|iPad/.test(navigator.userAgent)?"may not work in a home screen app on iPhone, use Safari":"available"):"not supported here, rate yourself")+"."}
function stopListen(hard){if(cancelL){cancelL();cancelL=null}
  if(PM&&PM.cap){const c=PM.cap;PM.cap=null;c.cancel()}
  if(hard)micClose();
  if(SRI){const r=SRI;r.onresult=r.onerror=r.onend=r.onspeechend=r.onaudiostart=r.onspeechstart=null;try{hard?r.abort():r.stop()}catch(e){}if(!hard&&srRunning)setTimeout(()=>{if(SRI===r&&srRunning)try{r.abort()}catch(e){}},500)}}
let mr=null,mchunks=[],myUrl="",streams=[];
function stopMic(h){stopListen(h);stopRecord();try{if(vmr&&vmr.state==='recording')vmr.stop()}catch(e){}streams.forEach(s=>s.getTracks().forEach(t=>t.stop()));streams=[]}
async function startRecord(){micClose();try{const st=await navigator.mediaDevices.getUserMedia({audio:true});streams.push(st);mr=new MediaRecorder(st);mchunks=[];mr.ondataavailable=e=>mchunks.push(e.data);
  mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());setTimeout(()=>{if(R&&!R.fin)micOpen()},300);myUrl=URL.createObjectURL(new Blob(mchunks,{type:mr.mimeType||"audio/webm"}));renderRunner()};mr.start();return true}catch(e){return false}}
function stopRecord(){try{mr&&mr.state!=="inactive"&&mr.stop()}catch(e){}}


/* ---------- ALWAYS-ON MICROPHONE: one recognizer runs for the whole session, an answer is only "captured" between your tap and your silence ---------- */
let PM=null,pmBad=false;
function micOn(){return !!(PM&&PM.on)}
function micOpen(){if(!SR||PM||pmBad||S.mic==="tap")return;PM={on:true,r:null,cap:null,sess:0,t0:0,fail:0,len:0};pmStart(PM)}
function micClose(){if(!PM)return;const pm=PM;PM=null;pm.on=false;if(pm.cap){const c=pm.cap;pm.cap=null;c.cancel()}const r=pm.r;if(r){r.onresult=r.onerror=r.onend=null;try{r.abort()}catch(e){}}}
function pmStart(pm){if(PM!==pm||!pm.on)return;let r;try{r=new SR()}catch(e){PM=null;pmBad=true;return}
  pm.r=r;const my=++pm.sess;pm.t0=Date.now();pm.len=0;
  r.lang="fr-FR";r.continuous=true;r.interimResults=true;r.maxAlternatives=3;
  r.onresult=e=>{if(PM!==pm||pm.sess!==my)return;pm.len=e.results.length;if(pm.cap)pm.cap.onResults(e)};
  r.onerror=e=>{if(PM!==pm||pm.sess!==my)return;if(e.error==="not-allowed"||e.error==="service-not-allowed"){const c=pm.cap;pm.cap=null;micClose();pmBad=true;if(c)c.fail("Microphone is blocked. Allow it in the browser settings, or rate yourself.")}};
  r.onend=()=>{if(PM!==pm||pm.sess!==my||!pm.on)return;const life=Date.now()-pm.t0;pm.fail=life<1200?pm.fail+1:0;
    if(pm.fail>=4){const c=pm.cap;pm.cap=null;micClose();pmBad=true;if(c)c.fail("fallback");return}
    if(pm.cap)pm.cap.sessionReset();setTimeout(()=>pmStart(pm),life<1200?400:100)};
  try{r.start()}catch(e){pm.fail++;setTimeout(()=>pmStart(pm),500)}}
function pmCapture(card,done0){const pm=PM;let fin=false,got=false,last=[],tm=null,idle=null,hard=null,stopped=false;
  const clr=()=>{clearTimeout(tm);clearTimeout(idle);clearTimeout(hard)};
  const done=(a,b)=>{if(fin)return;fin=true;clr();if(pm.cap===cap)pm.cap=null;done0(a,b)};
  const finish=()=>{if(fin)return;if(!last.length)return done(null,"Didn't catch that. Tap the mic and try again, or rate yourself.");let best="",bs=-1;last.forEach(a=>{const x=scoreOf(card,a);if(x>bs){bs=x;best=a}});done({text:best,score:Math.max(0,bs),alts:last})};
  const stopNow=()=>{if(stopped||fin)return;stopped=true;clr();finish()};
  const cap={base:pm.len,
    cancel(){fin=true;clr()},
    fail(m){if(fin)return;if(m==="fallback"){fin=true;clr();listenOnce(card,done0)}else done(null,m)},
    sessionReset(){cap.base=0},
    onResults(e){if(fin)return;const n=e.results.length;if(n<=cap.base)return;let joined="",allFinal=true;
      for(let i=cap.base;i<n;i++){joined+=(joined?" ":"")+e.results[i][0].transcript;if(!e.results[i].isFinal)allFinal=false}
      const alts=[joined],lr=e.results[n-1];for(let i=1;i<lr.length;i++)alts.push(lr[i].transcript);last=alts;got=true;clearTimeout(idle);
      clearTimeout(tm);if(allFinal){tm=setTimeout(stopNow,350);return}
      const sc=scoreOf(card,joined);tm=setTimeout(stopNow,sc>=.85?600:1300)}};
  pm.cap=cap;
  idle=setTimeout(()=>{if(!got){if(PM===pm){pm.cap=null;micClose();setTimeout(()=>{if(R&&!R.fin)micOpen()},300)}done(null,"I didn't hear anything. Tap the mic and try again.")}},8000);
  hard=setTimeout(stopNow,15000)}
function listen(card,done0){
  if(R&&!R.fin&&S.mic!=="tap"&&!pmBad){stopListen();if(!PM)micOpen();if(PM&&PM.on){pmCapture(card,done0);return}}
  listenOnce(card,done0)}

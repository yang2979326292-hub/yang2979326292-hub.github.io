
/* ==================== 数据 ==================== */
const SELL_PRESET = ['好吃不贵','环境出片','服务贴心','新鲜卫生','性价比高','分量扎实','老字号口碑','新店特惠','质感上乘','解压放松'];
const ROLES = ['店主本人','探店达人','专业顾问','生活家推荐','客服小编'];
const SCENES = [
  {key:'all', label:'全部'},
  {key:'hook', label:'开场钩子'},
  {key:'selling', label:'卖点戳心'},
  {key:'promo', label:'优惠催单'},
  {key:'cta', label:'结尾引导'}
];
const WORD_POOL = [
  {word:'刷到这条先别划走', scene:'hook', heat:99, cats:['*']},
  {word:'本地人私藏的宝藏店', scene:'hook', heat:97, cats:['*']},
  {word:'被朋友按头安利的一家店', scene:'hook', heat:94, cats:['*']},
  {word:'懂行的人都悄悄来', scene:'hook', heat:91, cats:['*']},
  {word:'打工人周末放松好去处', scene:'hook', heat:90, cats:['休闲娱乐','餐饮美食']},
  {word:'性价比直接拉满', scene:'selling', heat:98, cats:['*']},
  {word:'闭眼冲完全不踩雷', scene:'selling', heat:96, cats:['*']},
  {word:'用料实在分量足', scene:'selling', heat:93, cats:['餐饮美食','零售百货']},
  {word:'环境出片率超高', scene:'selling', heat:92, cats:['*']},
  {word:'服务贴心到心坎里', scene:'selling', heat:89, cats:['*']},
  {word:'口碑回头客一大堆', scene:'selling', heat:88, cats:['*']},
  {word:'质感肉眼可见', scene:'selling', heat:87, cats:['服饰鞋包','家居生活','丽人美妆']},
  {word:'干净卫生让人放心', scene:'selling', heat:86, cats:['餐饮美食','丽人美妆']},
  {word:'左下角团购手慢无', scene:'promo', heat:99, cats:['*']},
  {word:'限时特惠错过拍大腿', scene:'promo', heat:95, cats:['*']},
  {word:'这个价格真的很少见', scene:'promo', heat:92, cats:['*']},
  {word:'现在下单最划算', scene:'promo', heat:90, cats:['*']},
  {word:'新店开业福利拉满', scene:'promo', heat:93, cats:['*']},
  {word:'囤券随时都能用', scene:'promo', heat:88, cats:['餐饮美食','休闲娱乐']},
  {word:'活动名额有限', scene:'promo', heat:85, cats:['*']},
  {word:'艾特你的饭搭子一起去', scene:'cta', heat:96, cats:['餐饮美食','休闲娱乐']},
  {word:'评论区扣1给你发地址', scene:'cta', heat:94, cats:['*']},
  {word:'定位就在左下角', scene:'cta', heat:92, cats:['*']},
  {word:'收藏起来周末就安排', scene:'cta', heat:90, cats:['*']},
  {word:'路过千万别错过', scene:'cta', heat:87, cats:['*']},
  {word:'关注我带你探更多好店', scene:'cta', heat:85, cats:['*']},
  {word:'招牌必点一口就上头', scene:'selling', heat:94, cats:['餐饮美食']},
  {word:'现点现做满满烟火气', scene:'selling', heat:91, cats:['餐饮美食']},
  {word:'地道口味吃过还想再来', scene:'selling', heat:89, cats:['餐饮美食']},
  {word:'变美小心机都在这', scene:'selling', heat:90, cats:['丽人美妆']},
  {word:'护理全过程透明放心', scene:'selling', heat:87, cats:['丽人美妆']},
  {word:'上身效果直接绝绝子', scene:'selling', heat:91, cats:['服饰鞋包']},
  {word:'版型显瘦不挑身材', scene:'selling', heat:89, cats:['服饰鞋包']},
  {word:'瞬间提升居家幸福感', scene:'selling', heat:88, cats:['家居生活']},
  {word:'耐用好打理氛围感拉满', scene:'selling', heat:86, cats:['家居生活']}
];
const MODES = ['数字人口播','形象+素材混剪'];
const DURATIONS = [15, 30, 60];
// 成片模板：vlog=达人探店风（云椿悦式）；self=店主自播贴片风（茅泰式）
const TEMPLATES = [
  {id:'vlog', label:'达人探店 vlog', desc:'双人对话 + 菜品一菜一镜 + 环境空镜，底部跟读字幕，结尾中部 CTA 贴片'},
  {id:'self', label:'店主自播口播', desc:'店主出镜讲解，顶部价格贴片、右侧权益贴片、结尾店名地址贴片'}
];
// 内置免版权曲库（占位条目；接入授权音频源后可真实播放）
const BGM_LIBRARY = [
  {id:'bgm_cheer', name:'轻快探店', mood:'活力明快', length:15},
  {id:'bgm_warm', name:'温暖生活', mood:'亲切舒缓', length:30},
  {id:'bgm_promo', name:'活力促销', mood:'节奏强劲', length:15},
  {id:'bgm_calm', name:'舒缓氛围', mood:'高级安静', length:30}
];

/* ==================== 状态 ==================== */
const store = {
  info: {name:'', category:'餐饮美食', address:'', contact:'', product:'', offer:'', audience:'', priceTag:'', benefitTag:''},
  selling: [],
  customSell: [],
  images: [],
  persona: {photos:[], name:'', role:'店主本人', tone:'热情活泼', note:''},
  persona2: {name:'', role:'搭档店员'},
  pickedWords: [],
  sceneFilter: 'all',
  mode: '数字人口播',
  template: 'vlog',
  duration: 30,
  subtitle: true,
  bgm: true,
  mater: true,
  voice: {enabled:true, voice:'', rate:1},
  bgmTrack: null,
  bgmFile: null,
  dsKey: (()=>{ try{ return localStorage.getItem('daihuo_ds_key')||''; }catch(e){ return ''; } })(),
  dsModel: (()=>{ try{ return localStorage.getItem('daihuo_ds_model')||'deepseek-flash'; }catch(e){ return 'deepseek-flash'; } })(),
  script: null,
  tasks: []
};
let imgSeq = 0, taskSeq = 0;

/* ==================== 工具 ==================== */
const $ = id => document.getElementById(id);
function toast(msg){
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(t._timer); t._timer = setTimeout(()=>t.classList.remove('show'), 1800);
}
function esc(s){return String(s||'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function pick(arr){return arr[Math.floor(Math.random()*arr.length)]}
function mainPhoto(){ return store.persona.photos.find(p=>p.main) || store.persona.photos[0] || null; }

/* ==================== 步骤导航 ==================== */
const STEP_META = [
  {n:1, title:'门店素材', desc:'录入资料与图片'},
  {n:2, title:'带货人形象', desc:'上传人物与人设'},
  {n:3, title:'推广词', desc:'挑选带货话术'},
  {n:4, title:'生成视频', desc:'脚本与视频任务'}
];
let currentStep = 1;

function renderSteps(){
  const box = $('stepPills'); box.innerHTML = '';
  STEP_META.forEach(s=>{
    const el = document.createElement('div');
    el.className = 'step-pill' + (s.n===currentStep?' active':'') + (s.n<currentStep?' done':'');
    el.innerHTML = `<div class="step-num"><span>${s.n<currentStep?'✓':s.n}</span></div>
      <div><div class="t1"><span>${s.title}</span></div><div class="t2"><span>${s.desc}</span></div></div>`;
    el.style.cursor = 'pointer';
    el.onclick = ()=>{ if(s.n<=currentStep) goStep(s.n); };
    box.appendChild(el);
  });
  document.querySelectorAll('#topNav button').forEach(b=>{
    b.classList.toggle('active', Number(b.dataset.step)===currentStep);
  });
  for(let i=1;i<=4;i++){ $('view'+i).hidden = currentStep!==i; }
}
function goStep(n){ currentStep = n; renderSteps(); window.scrollTo({top:0,behavior:'smooth'}); }

/* ==================== 视图 1：门店表单 ==================== */
function bindForm(){
  const fields = {name:'inName', category:'inCategory', address:'inAddress', contact:'inContact', product:'inProduct', offer:'inOffer', audience:'inAudience', priceTag:'inPriceTag', benefitTag:'inBenefitTag'};
  Object.keys(fields).forEach(k=>{ $(fields[k]).addEventListener('input', e=>{ store.info[k]=e.target.value; }); });

  const wrap = $('sellChips');
  SELL_PRESET.forEach(s=>{
    const b = document.createElement('button');
    b.className='chip'; b.innerHTML=`<span>${s}</span>`;
    b.onclick = ()=>{
      b.classList.toggle('on');
      store.selling = store.selling.filter(x=>x!==s);
      if(b.classList.contains('on')) store.selling.push(s);
    };
    wrap.appendChild(b);
  });
  $('btnAddSell').onclick = addCustomSell;
  $('inCustomSell').addEventListener('keydown', e=>{ if(e.key==='Enter') addCustomSell(); });
  function addCustomSell(){
    const v = $('inCustomSell').value.trim();
    if(!v) return;
    if(store.customSell.includes(v)){ toast('该卖点已存在'); return; }
    store.customSell.push(v); $('inCustomSell').value=''; renderCustomSell();
  }
  renderCustomSell();

  const zone=$('uploadZone'), input=$('fileInput');
  zone.onclick = ()=>input.click();
  zone.addEventListener('dragover', e=>{e.preventDefault(); zone.style.borderColor='var(--brand)';});
  zone.addEventListener('dragleave', ()=>{zone.style.borderColor='#d8dde8';});
  zone.addEventListener('drop', e=>{e.preventDefault(); zone.style.borderColor='#d8dde8'; handleFiles(e.dataTransfer.files);});
  input.addEventListener('change', e=>{ handleFiles(e.target.files); input.value=''; });
}
function renderCustomSell(){
  const wrap=$('customSellList'); wrap.innerHTML='';
  store.customSell.forEach((s,i)=>{
    const b=document.createElement('button'); b.className='chip on';
    b.innerHTML=`<span>${esc(s)}</span><b style="cursor:pointer">×</b>`;
    b.querySelector('b').onclick=()=>{ store.customSell.splice(i,1); renderCustomSell(); };
    wrap.appendChild(b);
  });
}
function handleFiles(files){
  [...files].forEach(f=>{
    if(!f.type.startsWith('image/')) return;
    const reader=new FileReader();
    reader.onload=e=>{
      store.images.push({id:++imgSeq, dataUrl:e.target.result, cover:store.images.length===0});
      renderImages();
    };
    reader.readAsDataURL(f);
  });
}
function renderImages(){
  const box=$('imgList'); box.innerHTML='';
  store.images.forEach((im,i)=>{
    const item=document.createElement('div'); item.className='img-item';
    const coverTag=im.cover?'<div class="cover-tag"><span>封面</span></div>':'';
    item.innerHTML=`${coverTag}<img class="thumb" src="${im.dataUrl}" alt="门店图${i+1}">
      <div class="actions">
        <button data-a="up" ${i===0?'disabled style="opacity:.3"':''}><span>↑</span></button>
        <button data-a="down" ${i===store.images.length-1?'disabled style="opacity:.3"':''}><span>↓</span></button>
        <button data-a="cover" class="${im.cover?'cover-on':''}"><span>设封面</span></button>
        <button data-a="del" class="danger"><span>删除</span></button>
      </div>`;
    item.querySelectorAll('button').forEach(btn=>{
      btn.onclick=()=>{
        const a=btn.dataset.a;
        if(a==='del'){ store.images.splice(i,1); if(store.images.length&&!store.images.some(x=>x.cover)) store.images[0].cover=true; }
        if(a==='up'&&i>0){ [store.images[i-1],store.images[i]]=[store.images[i],store.images[i-1]]; }
        if(a==='down'&&i<store.images.length-1){ [store.images[i+1],store.images[i]]=[store.images[i],store.images[i+1]]; }
        if(a==='cover'){ store.images.forEach(x=>x.cover=false); im.cover=true; }
        renderImages();
      };
    });
    box.appendChild(item);
  });
}

/* ==================== 视图 2：带货人形象 ==================== */
function bindPersona(){
  $('inPersonaName').addEventListener('input', e=>{ store.persona.name=e.target.value; });
  $('inTone').addEventListener('change', e=>{ store.persona.tone=e.target.value; });
  $('inPersonaNote').addEventListener('input', e=>{ store.persona.note=e.target.value; });
  $('inPersona2Name').addEventListener('input', e=>{ store.persona2.name=e.target.value; });
  $('inPersona2Role').addEventListener('change', e=>{ store.persona2.role=e.target.value; });

  const wrap=$('roleChips');
  ROLES.forEach(r=>{
    const b=document.createElement('button');
    b.className='chip'+(store.persona.role===r?' on':'');
    b.innerHTML=`<span>${r}</span>`;
    b.onclick=()=>{
      store.persona.role=r;
      [...wrap.children].forEach(c=>c.classList.remove('on'));
      b.classList.add('on');
    };
    wrap.appendChild(b);
  });

  const input=$('personaInput');
  $('btnAvatarUpload').onclick=()=>input.click();
  input.addEventListener('change', e=>{ handlePersonaFiles(e.target.files); input.value=''; });
}
function handlePersonaFiles(files){
  [...files].forEach(f=>{
    if(!f.type.startsWith('image/')) return;
    const reader=new FileReader();
    reader.onload=e=>{
      store.persona.photos.push({id:++imgSeq, dataUrl:e.target.result, main:store.persona.photos.length===0});
      renderPersona();
    };
    reader.readAsDataURL(f);
  });
}
function renderPersona(){
  const frame=$('avatarFrame');
  const main=mainPhoto();
  frame.innerHTML = main
    ? `<img src="${main.dataUrl}" alt="带货人主形象">`
    : `<div class="ph"><span>尚未上传<br>人物形象照</span></div>`;

  const box=$('personaList'); box.innerHTML='';
  store.persona.photos.forEach((p,i)=>{
    const item=document.createElement('div'); item.className='img-item';
    const tag=p.main?'<div class="cover-tag"><span>主形象</span></div>':'';
    item.innerHTML=`${tag}<img class="thumb" src="${p.dataUrl}" alt="形象照${i+1}">
      <div class="actions">
        <button data-a="main" class="${p.main?'cover-on':''}"><span>设为主形象</span></button>
        <button data-a="del" class="danger"><span>删除</span></button>
      </div>`;
    item.querySelectorAll('button').forEach(btn=>{
      btn.onclick=()=>{
        const a=btn.dataset.a;
        if(a==='del'){ store.persona.photos.splice(i,1); if(store.persona.photos.length&&!store.persona.photos.some(x=>x.main)) store.persona.photos[0].main=true; }
        if(a==='main'){ store.persona.photos.forEach(x=>x.main=false); p.main=true; }
        renderPersona();
      };
    });
    box.appendChild(item);
  });
}

/* ==================== 视图 3：热词 ==================== */
function wordMatch(w){ const c=store.info.category; return w.cats.includes('*')||w.cats.includes(c); }
function renderWords(){
  const tabs=$('sceneTabs'); tabs.innerHTML='';
  SCENES.forEach(sc=>{
    const b=document.createElement('button');
    b.className=store.sceneFilter===sc.key?'active':'';
    b.innerHTML=`<span>${sc.label}</span>`;
    b.onclick=()=>{ store.sceneFilter=sc.key; renderWords(); };
    tabs.appendChild(b);
  });
  const grid=$('wordGrid'); grid.innerHTML='';
  const list=WORD_POOL.filter(w=>wordMatch(w)&&(store.sceneFilter==='all'||w.scene===store.sceneFilter));
  if(list.length===0){ grid.innerHTML='<div class="empty-tip"><span>该场景暂无推荐词，可在下方手动添加</span></div>'; }
  list.forEach(w=>{
    const picked=store.pickedWords.some(p=>p.word===w.word);
    const card=document.createElement('div');
    card.className='word-card'+(picked?' on':'');
    const sceneLabel=SCENES.find(s=>s.key===w.scene).label;
    card.innerHTML=`
      <div class="w-top">
        <div class="word"><span>${esc(w.word)}</span></div>
        <div class="heat"><span>${w.heat}</span><div class="heat-bar"><i style="width:${w.heat}%"></i></div></div>
      </div>
      <div class="scene-tag"><span>${sceneLabel} · ${w.cats.includes('*')?'全品类适用':'本店品类适用'}</span></div>
      <button><span>${picked?'✓ 已选用':'选用'}</span></button>`;
    card.querySelector('button').onclick=()=>{
      if(picked){ store.pickedWords=store.pickedWords.filter(p=>p.word!==w.word); }
      else{ store.pickedWords.push({word:w.word,scene:w.scene,heat:w.heat,custom:false}); }
      renderWords(); renderPicked();
    };
    grid.appendChild(card);
  });
  renderPicked();
}
function renderPicked(){
  const box=$('pickedList'); box.innerHTML='';
  if(store.pickedWords.length===0){ box.innerHTML='<span class="hint">暂未选用推广词，脚本将使用默认带货话术。</span>'; return; }
  store.pickedWords.forEach((p,i)=>{
    const item=document.createElement('div'); item.className='p-item';
    item.innerHTML=`<span>${esc(p.word)}</span><b>×</b>`;
    item.querySelector('b').onclick=()=>{ store.pickedWords.splice(i,1); renderWords(); renderPicked(); };
    box.appendChild(item);
  });
}
$('btnAddWord').onclick=()=>{
  const v=$('inCustomWord').value.trim();
  if(!v) return;
  if(store.pickedWords.some(p=>p.word===v)){ toast('该词已加入'); return; }
  store.pickedWords.push({word:v,scene:'selling',heat:80,custom:true});
  $('inCustomWord').value=''; renderWords(); renderPicked();
};
$('inCustomWord').addEventListener('keydown', e=>{ if(e.key==='Enter') $('btnAddWord').click(); });

/* ==================== 视图 4：生成 ==================== */
function bindGenOpts(){
  const tw=$('templateChips');
  TEMPLATES.forEach(t=>{
    const b=document.createElement('button');
    b.className='chip'+(store.template===t.id?' on':''); b.innerHTML=`<span>${t.label}</span>`;
    b.title=t.desc;
    b.onclick=()=>{ store.template=t.id; [...tw.children].forEach(c=>c.classList.remove('on')); b.classList.add('on'); };
    tw.appendChild(b);
  });
  const mw=$('modeChips');
  MODES.forEach(m=>{
    const b=document.createElement('button');
    b.className='chip'+(store.mode===m?' on':''); b.innerHTML=`<span>${m}</span>`;
    b.onclick=()=>{ store.mode=m; [...mw.children].forEach(c=>c.classList.remove('on')); b.classList.add('on'); };
    mw.appendChild(b);
  });
  const dw=$('durationChips');
  DURATIONS.forEach(d=>{
    const b=document.createElement('button');
    b.className='chip'+(store.duration===d?' on':''); b.innerHTML=`<span>${d} 秒</span>`;
    b.onclick=()=>{ store.duration=d; [...dw.children].forEach(c=>c.classList.remove('on')); b.classList.add('on'); };
    dw.appendChild(b);
  });
  $('optSubtitle').onchange=e=>store.subtitle=e.target.checked;
  $('optBgm').onchange=e=>store.bgm=e.target.checked;
  $('optMater').onchange=e=>store.mater=e.target.checked;

  // 配音
  loadVoices();
  if('speechSynthesis' in window) speechSynthesis.onvoiceschanged=loadVoices;
  $('voiceSelect').onchange=e=>store.voice.voice=e.target.value;
  $('voiceRate').oninput=e=>{ store.voice.rate=parseFloat(e.target.value); $('rateVal').textContent=store.voice.rate.toFixed(1); };
  $('btnSpeak').onclick=speakScript;
  $('btnStopSpeak').onclick=()=>{ if('speechSynthesis' in window) speechSynthesis.cancel(); };

  // BGM
  renderBgm();
  $('btnBgmUpload').onclick=()=>$('bgmFileInput').click();
  $('bgmFileInput').onchange=e=>{
    const f=e.target.files[0]; if(!f) return;
    store.bgmFile=f; store.bgmTrack=null; renderBgm(); renderBgmChip(); e.target.value='';
  };

  // DeepSeek 配置（Key 仅存本机浏览器）
  const dsKeyEl=$('dsKey'), dsModelEl=$('dsModel'), dsOnEl=$('dsAiOn');
  dsKeyEl.value=store.dsKey;
  dsModelEl.value=store.dsModel;
  dsOnEl.checked=(()=>{ try{ return localStorage.getItem('daihuo_ds_on')!=='0'; }catch(e){ return true; } })();
  dsKeyEl.oninput=()=>{ store.dsKey=dsKeyEl.value.trim(); try{ localStorage.setItem('daihuo_ds_key',store.dsKey); }catch(e){} };
  dsModelEl.onchange=()=>{ store.dsModel=dsModelEl.value; try{ localStorage.setItem('daihuo_ds_model',store.dsModel); }catch(e){} };
  dsOnEl.onchange=()=>{ try{ localStorage.setItem('daihuo_ds_on',dsOnEl.checked?'1':'0'); }catch(e){} };
}

function loadVoices(){
  const sel=$('voiceSelect'); if(!sel||!('speechSynthesis' in window)) return;
  const all=speechSynthesis.getVoices();
  const zh=all.filter(v=>/zh|中文|Chinese/i.test((v.lang||'')+(v.name||'')));
  sel.innerHTML='<option value="">系统默认音色</option>';
  (zh.length?zh:all).forEach(v=>{
    const o=document.createElement('option');
    o.value=v.name; o.textContent=`${v.name}（${v.lang}）`;
    sel.appendChild(o);
  });
}
function speakScript(){
  if(!store.script){ toast('请先生成口播脚本'); return; }
  if(!('speechSynthesis' in window)){ toast('当前浏览器不支持语音试听'); return; }
  speechSynthesis.cancel();
  const text=store.script.scriptText.replace(/【[^】]*】/g,'').replace(/\s+/g,' ').trim();
  const u=new SpeechSynthesisUtterance(text);
  u.lang='zh-CN'; u.rate=store.voice.rate;
  if(store.voice.voice){ const v=speechSynthesis.getVoices().find(x=>x.name===store.voice.voice); if(v) u.voice=v; }
  speechSynthesis.speak(u);
}
function renderBgm(){
  const grid=$('bgmGrid'); if(!grid) return; grid.innerHTML='';
  BGM_LIBRARY.forEach(b=>{
    const d=document.createElement('div');
    d.className='bgm-item'+(store.bgmTrack===b.id?' on':'');
    d.innerHTML=`<div class="b-name"><span>${b.name}</span></div><div class="b-mood"><span>${b.mood} · ${b.length}s</span></div>`;
    d.onclick=()=>{ store.bgmTrack=store.bgmTrack===b.id?null:b.id; store.bgmFile=null; renderBgm(); renderBgmChip(); };
    grid.appendChild(d);
  });
}
function renderBgmChip(){
  const chip=$('bgmFileChip'); if(!chip) return;
  if(store.bgmFile){ chip.innerHTML=`<span class="file-chip">🎵 ${esc(store.bgmFile.name)}（将混入成片）</span>`; }
  else if(store.bgmTrack){ const b=BGM_LIBRARY.find(x=>x.id===store.bgmTrack); chip.innerHTML=`<span class="file-chip">曲库：${esc(b.name)}</span>`; }
  else chip.innerHTML='';
}

function wordsByScene(scene){ return store.pickedWords.filter(p=>p.scene===scene); }

function buildScript(){
  const info=store.info;
  const name=info.name||'这家宝藏门店';
  const cat=info.category;
  const product=info.product||'招牌产品';
  const offer=info.offer;
  const audience=info.audience;
  const selling=[...store.selling,...store.customSell];
  const personaName=store.persona.name||'今天的带货达人';
  const role=store.persona.role||'店主本人';
  const p2Name=store.persona2.name||'搭档';
  const p2Role=store.persona2.role||'搭档店员';

  const hookW=wordsByScene('hook'), sellW=wordsByScene('selling'), promoW=wordsByScene('promo'), ctaW=wordsByScene('cta');
  const openHook=hookW.length?pick(hookW).word:pick(['刷到这条先别划走','本地人私藏的宝藏店','今天带大家探一家好店']);
  const sellLine=selling.length
    ? `${product}，${selling.join('、')}；${sellW.length?pick(sellW).word:'品质在线，放心冲'}`
    : `${product}，${sellW.length?pick(sellW).word:'值得专门来一趟'}`;
  const ctaLine=ctaW.length?pick(ctaW).word:'下次想吃直接过来找我';
  const audienceLine=audience?`专门推荐给${audience}。`:'';
  const nearPrefix=info.address?`在${info.address}附近，`:'';
  const priceTag=info.priceTag||(offer?offer.split(/[，,。]/)[0]:'超值工作餐');
  const benefitTag=info.benefitTag||(promoW.length?pick(promoW).word:'到店有福利');
  const promoShort=promoW.length?pick(promoW).word:'活动名额有限';

  const shots=[];
  if(store.template==='vlog'){
    // 达人探店 vlog：双人开场 → 互动对话 → 门头位置 → 套餐口播 → 菜品轰炸 → 环境氛围 → 人物收口
    shots.push({role:'duo', scene:'开场钩子', matIdx:-1, tag:null,
      line:`我们${name}上新了，${product}，${offer?offer.slice(0,16):'套餐很划算'}，${promoShort}。`});
    shots.push({role:'duo', scene:'互动对话', matIdx:-1, tag:null,
      line:`${p2Name}（${p2Role}）：这波划算吗？${personaName}：${sellW.length?pick(sellW).word:'我自己都先囤了几份'}，${promoShort}，过两天就没了。`});
    if(store.duration>=30){
      shots.push({role:'material', scene:'门头位置', matIdx:0, tag:null,
        line:`${info.address?'店就在'+info.address:'位置很好找'}，${audience?audience+'过来很方便':''}，环境先带大家看一圈。`});
      shots.push({role:'person', scene:'套餐构成', matIdx:-1, tag:null,
        line:`套餐整整${selling.length?selling.length+3:'六七'}道菜，${product}，${selling.join('、')||'招牌出品'}。`});
      shots.push({role:'material', scene:'菜品特写', matIdx:1, tag:null, line:sellLine});
      shots.push({role:'material', scene:'细节卖点', matIdx:2, tag:null,
        line:`${selling[1]||(sellW.length?pick(sellW).word:'每一道分量都很足')}，火候到位，越吃越上头。`});
      shots.push({role:'still', scene:'环境氛围', matIdx:3, tag:null,
        line:`这里干净舒服、氛围放松，${audienceLine}值得专门来一趟。`});
    }else{
      shots.push({role:'person', scene:'套餐构成', matIdx:-1, tag:null, line:sellLine});
      shots.push({role:'material', scene:'菜品特写', matIdx:1, tag:null,
        line:`${selling[1]||'每一道分量都很足'}，越吃越上头。`});
      shots.push({role:'still', scene:'环境氛围', matIdx:3, tag:null, line:`环境舒服，${audienceLine}值得来一趟。`});
    }
    shots.push({role:'person', scene:'结尾收口', matIdx:-1,
      tag:{pos:'cta', text:offer?offer.split(/[，,。]/)[0]:'先囤几张', sub:promoShort},
      line:`${offer?offer.slice(0,16):'活动套餐'}，${ctaLine}，${info.address?'地址在'+info.address:'定位就在左下角'}。`});
  }else{
    // 店主自播贴片风：钩子→背书→菜品→权益→空镜→体验→转化
    shots.push({role:'person', scene:'开场钩子', matIdx:-1, tag:{pos:'top', text:priceTag},
      line:`${nearPrefix}${audience?audience+'的':''}午饭别纠结，${openHook}`});
    shots.push({role:'person', scene:'身份背书', matIdx:-1, tag:null,
      line:`我是${personaName}，${role}，给你们看看${offer?offer.slice(0,16):product}`});
    shots.push({role:'material', scene:'菜品展示', matIdx:0, tag:null, line:sellLine});
    shots.push({role:'material', scene:'权益卖点', matIdx:1, tag:{pos:'right', text:benefitTag},
      line:`这一套${offer?offer.slice(0,16):'价格很实在'}，${benefitTag}。`});
    if(store.duration>=30){
      shots.push({role:'still', scene:'环境空镜', matIdx:2, tag:null, line:''});
      shots.push({role:'material', scene:'就餐体验', matIdx:3, tag:null, line:''});
    }
    shots.push({role:'person', scene:'结尾转化', matIdx:-1,
      tag:{pos:'bottom', text:name, sub:info.address||info.contact||''},
      line:`${info.address?'就在'+info.address+'，':''}${name}，${ctaLine}。`});
  }

  const scriptLines=shots.map(s=>`【${s.scene}】${s.line||'（无口播，BGM 垫氛围）'}`);
  const scriptText=scriptLines.join('\n');

  const titles=[
    `${openHook}！${name}${offer?'｜'+offer.slice(0,12):''}`,
    `${selling.length?selling[0]:'宝藏好店'}｜${name}，${product.slice(0,14)}`,
    `${cat}探店｜${name}，${promoW.length?promoW[0].word:'福利拉满'}${audienceLine?'，'+audienceLine:''}`
  ].map(t=>t.replace(/\s+/g,' ').replace(/[，。,]\s*$/,''));

  const tags=[`#${cat}`,`#${name.replace(/\s+/g,'')}`,'#本地生活','#探店','#团购优惠'];
  store.pickedWords.forEach(p=>tags.push('#'+p.word.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g,'')));

  return {titles, scriptText, shots, tags, name, personaName};
}

/* ==================== DeepSeek AI 文案 ==================== */
function dsAiEnabled(){ const el=$('dsAiOn'); return el?el.checked:true; }

function dsBuildPrompt(){
  const info=store.info;
  const selling=[...store.selling,...store.customSell];
  const words=store.pickedWords.map(p=>`[${p.scene}]${p.word}`).join('、')||'（未选推广词，可自行发挥热门本地生活话术）';
  const tpl=store.template==='self'
    ? '店主自播贴片风：店主面对镜头逐段介绍，节奏稳、信息密'
    : '达人探店 vlog 风：开场达人/双人出镜，有互动对话，穿插门头、菜品特写与环境空镜，结尾达人收口';
  const personaName=store.persona.name||'今天的带货达人';
  const p2Name=store.persona2.name||'搭档';
  const p2Role=store.persona2.role||'搭档店员';
  const shotCount=store.duration>=60?'10–12':store.duration>=30?'7–8':'5–6';
  const system='你是抖音本地生活带货短视频的资深编导。根据用户给的门店信息、卖点和推广词，产出一条竖屏口播短视频脚本。必须只输出合法 JSON（json_object），不要输出任何解释、标题前缀或 markdown 代码块。';
  const user=`请基于以下信息写脚本：
- 门店名称：${info.name||'（未填）'}
- 品类：${info.category}
- 招牌产品：${info.product||'（未填）'}
- 套餐/优惠：${info.offer||'（未填）'}
- 目标人群：${info.audience||'（未填）'}
- 门店地址：${info.address||'（未填）'}
- 卖点：${selling.join('、')||'（未填）'}
- 选用推广词：${words}
- 成片模板：${tpl}
- 时长：${store.duration} 秒，分镜 ${shotCount} 个
- 达人称呼：${personaName}；搭档：${p2Name}（${p2Role}）
- 语气：${store.persona.tone||'热情活泼'}

输出 JSON 结构（字段名保持不变）：
{
  "titles": ["3 条带钩子和门店名的短视频标题，每条 20 字内"],
  "shots": [
    {"scene":"分镜小标题","role":"person|duo|material|still","line":"该镜口播台词；无台词镜头留空字符串","tag":{"pos":"top|right|bottom|cta","text":"贴片主文字","sub":"贴片副标题，可空"}}
  ],
  "tags": ["5–8 个话题标签，带 #"]
}

硬性要求：
1. role 仅限 person（达人出镜口播）、duo（双人对话）、material（门店/菜品素材图）、still（环境空镜）。
2. line 用口语化短句，单镜不超过 35 字；duo 镜的 line 只写当前出镜人台词，禁止在一句里塞进两个人的称呼和对白。
3. 结尾镜 role 用 person，tag.pos 用 cta，文字放优惠/到店钩子。
4. tag 可选；没有贴片就写 tag:null。
5. 台词自然有带货感，可合理使用给定推广词，但不要编造不存在的价格、奖项或资质。`;
  return {system,user};
}

function dsMapResult(obj){
  const info=store.info;
  const name=info.name||'这家宝藏门店';
  const personaName=store.persona.name||'今天的带货达人';
  const roles=['person','duo','material','still'];
  const poses=['top','right','bottom','cta'];
  const rawShots=Array.isArray(obj.shots)?obj.shots:[];
  let matSeq=0;
  const shots=rawShots.map(s=>{
    const role=roles.includes(s.role)?s.role:'material';
    const matIdx=(role==='material'||role==='still')?matSeq++%4:-1;
    let tag=null;
    if(s.tag&&typeof s.tag==='object'&&poses.includes(s.tag.pos)){
      tag={pos:s.tag.pos, text:String(s.tag.text||'').slice(0,18), sub:String(s.tag.sub||'').slice(0,24)};
    }
    return {role, scene:String(s.scene||'分镜').slice(0,12), matIdx, tag, line:String(s.line||'').trim()};
  });
  if(!shots.length) throw new Error('AI 返回的分镜为空');
  const scriptText=shots.map(s=>`【${s.scene}】${s.line||'（无口播，BGM 垫氛围）'}`).join('\n');
  const titles=(Array.isArray(obj.titles)?obj.titles:[]).map(t=>String(t).trim()).filter(Boolean).slice(0,3);
  if(!titles.length) titles.push(`${name}｜${info.product||'招牌好店'}`);
  const tags=(Array.isArray(obj.tags)?obj.tags:[]).map(t=>String(t).trim()).filter(Boolean).slice(0,8);
  if(!tags.length) tags=[`#${info.category}`,`#${name.replace(/\s+/g,'')}`,'#本地生活','#探店'];
  return {titles, scriptText, shots, tags, name, personaName};
}

async function callDeepSeek(){
  const {system,user}=dsBuildPrompt();
  const resp=await fetch('https://api.deepseek.com/chat/completions',{
    method:'POST',
    headers:{'Content-Type':'application/json','Authorization':'Bearer '+store.dsKey},
    body:JSON.stringify({
      model:store.dsModel,
      messages:[{role:'system',content:system},{role:'user',content:user}],
      response_format:{type:'json_object'},
      thinking:{type:'disabled'},
      stream:false,
      temperature:0.8,
      max_tokens:1600
    })
  });
  if(!resp.ok){ throw new Error('DeepSeek 返回 HTTP '+resp.status); }
  const data=await resp.json();
  const content=data?.choices?.[0]?.message?.content||'';
  if(!content.trim()) throw new Error('AI 返回内容为空，可重试');
  let parsed;
  try{ parsed=JSON.parse(content); }
  catch(e){
    const m=content.match(/\{[\s\S]*\}/);
    if(!m) throw new Error('AI 返回不是合法 JSON');
    parsed=JSON.parse(m[0]);
  }
  return dsMapResult(parsed);
}

function renderResult(){
  const r=store.script; const area=$('resultArea'); area.innerHTML='';
  if(!r) return;

  // 标题
  const tCard=document.createElement('div'); tCard.className='card';
  tCard.innerHTML=`<h3><span>爆款标题候选</span></h3><div class="title-list" id="titleList"></div>`;
  area.appendChild(tCard);
  r.titles.forEach(t=>{
    const item=document.createElement('div'); item.className='title-item';
    item.innerHTML=`<div class="t"><span>${esc(t)}</span></div><button><span>复制</span></button>`;
    item.querySelector('button').onclick=()=>{ copyText(t); toast('标题已复制'); };
    tCard.querySelector('#titleList').appendChild(item);
  });

  // 口播稿
  const sCard=document.createElement('div'); sCard.className='card';
  sCard.innerHTML=`<h3><span>带货人口播脚本</span>
    <span style="margin-left:auto;display:flex;gap:10px">
      <button class="btn btn-line btn-sm" id="copyScript"><span>复制脚本</span></button>
      <button class="btn btn-ghost btn-sm" id="dlScript"><span>下载 TXT</span></button>
    </span></h3>
    <div class="script-box" id="scriptBox"></div>`;
  area.appendChild(sCard);
  sCard.querySelector('#scriptBox').textContent=r.scriptText;
  sCard.querySelector('#copyScript').onclick=()=>{ copyText(r.scriptText); toast('脚本已复制'); };
  sCard.querySelector('#dlScript').onclick=()=>downloadScript(r);

  // 分镜表
  const shCard=document.createElement('div'); shCard.className='card';
  shCard.innerHTML=`<h3><span>分镜表（共 ${r.shots.length} 镜）</span></h3>
    <table class="shot"><thead><tr><th><span>镜头</span></th><th><span>画面</span></th><th><span>口播词</span></th><th><span>出镜 / 素材</span></th></tr></thead>
    <tbody id="shotBody"></tbody></table>`;
  area.appendChild(shCard);
  r.shots.forEach((sh,i)=>{
    const tr=document.createElement('tr');
    let ref;
    if(sh.role==='duo') ref=`双人出镜：${esc(store.persona.name||'达人')} + ${esc(store.persona2.name||'搭档')}`;
    else if(sh.role==='person') ref='带货人形象出镜';
    else if(sh.role==='still') ref='环境空镜素材';
    else { const n=store.images.length; ref=n?`素材图 ${(((sh.matIdx%n)+n)%n)+1}`:'待补素材'; }
    const lineText=sh.line?esc(sh.line):'<span style="color:var(--muted)">—（无口播，BGM 垫氛围）</span>';
    tr.innerHTML=`<td><span class="si">${i+1}</span></td><td><span>${esc(sh.scene)}</span></td>
      <td><span>${lineText}</span></td><td><span>${ref}</span></td>`;
    shCard.querySelector('#shotBody').appendChild(tr);
  });

  // 标签
  const tagCard=document.createElement('div'); tagCard.className='card';
  tagCard.innerHTML=`<h3><span>话题标签</span></h3><div class="tags" id="tagBox"></div>`;
  area.appendChild(tagCard);
  r.tags.forEach(t=>{ const sp=document.createElement('span'); sp.textContent=t; tagCard.querySelector('#tagBox').appendChild(sp); });

  // 数字人竖屏预览 + 任务创建
  const pCard=document.createElement('div'); pCard.className='card';
  pCard.innerHTML=`<h3><span>数字人口播预览（竖屏 9:16）</span></h3>
    <div class="preview-wrap">
      <div>
        <div class="player portrait" id="player">
          <div class="player-top">
            <span class="badge" id="pvBadge">${esc(r.name)} · ${store.duration}s</span>
            <span class="badge" id="pvCounter">1 / ${r.shots.length}</span>
          </div>
          <div id="pvBody"></div>
          <div id="pvTag"></div>
          <div class="sub-line" id="pvSub"></div>
          <div class="progress"><i id="pvProg"></i></div>
        </div>
        <div class="player-controls">
          <button class="btn btn-primary btn-sm" id="pvPlay"><span>▶ 预览口播</span></button>
          <button class="btn btn-ghost btn-sm" id="pvReplay"><span>↺ 重播</span></button>
        </div>
      </div>
      <div class="role-block">
        <div class="field"><label><span>本任务配置</span></label>
          <div class="task-meta" id="taskConfig"></div>
        </div>
        <button class="btn btn-primary" id="btnCreateTask"><span>🎬 创建带货视频任务</span></button>
        <div class="hint"><span>创建后进入生成队列；原型内模拟形象建模、口型驱动与渲染进度，接入后端模型后输出真实视频文件。</span></div>
      </div>
    </div>`;
  area.appendChild(pCard);

  renderTaskConfig(r);
  initPlayer(r);

  pCard.querySelector('#btnCreateTask').onclick=()=>createTask(r);

  // 任务列表
  const listCard=document.createElement('div'); listCard.className='card';
  listCard.innerHTML=`<h3><span>视频生成任务（${store.tasks.length}）</span></h3><div class="task-list" id="taskList"></div>`;
  area.appendChild(listCard);
  renderTasks();
}

function renderTaskConfig(r){
  const box=$('taskConfig');
  if(!box) return;
  const main=mainPhoto();
  box.innerHTML=`
    <div class="t-info">
      <span>出镜：${esc(store.persona.name||'未命名达人')}（${esc(store.persona.role)}）</span>
      ${store.persona2.name?`<span>搭档：${esc(store.persona2.name)}（${esc(store.persona2.role)}）</span>`:''}
      <span>语气：${esc(store.persona.tone)}</span>
    </div>
    <div class="t-info">
      <span>模板：${esc(TEMPLATES.find(t=>t.id===store.template)?.label||'达人探店 vlog')}</span>
      <span>模式：${esc(store.mode)}</span><span>时长：${store.duration}s</span>
      <span>字幕：${store.subtitle?'开':'关'}</span><span>BGM：${store.bgm?'开':'关'}</span>
      <span>素材：${store.mater?'穿插':'不穿插'}</span>
    </div>
    <div class="t-info"><span>形象照：${main?'已上传 1 张主形象'+(store.persona.photos.length>1?'、'+(store.persona.photos.length-1)+' 张辅助':''):'未上传'}</span></div>`;
}

/* ---------- 竖屏数字人预览 ---------- */
const player={playing:false,idx:0,progTimer:null,start:0,total:0,perShot:0};
function initPlayer(r){
  stopPlayer(); player.idx=0; player.total=store.duration;
  player.perShot=player.total/r.shots.length;
  renderFrame(r,0);
  $('pvPlay').onclick=()=>togglePlay(r);
  $('pvReplay').onclick=()=>{ stopPlayer(); player.idx=0; renderFrame(r,0); setProg(0); };
}
function renderFrame(r,i){
  const body=$('pvBody'); if(!body) return;
  const sh=r.shots[i]||{role:'person',scene:'',line:'',matIdx:-1,tag:null};
  const main=mainPhoto();
  let imgSrc=null;
  const isPerson=sh.role==='person'||sh.role==='duo';
  if(isPerson) imgSrc=main?main.dataUrl:null;
  else { const n=store.images.length; if(n) imgSrc=store.images[((sh.matIdx%n)+n)%n].dataUrl; }
  body.innerHTML = imgSrc
    ? `<img class="pv-img" src="${imgSrc}" alt="镜头${i+1}">`
    : `<div class="pv-ph"><div class="big">${isPerson?(sh.role==='duo'?'🧑‍🤝‍🧑':'🧑‍🎤'):'🖼️'}</div><div><span>镜头 ${i+1} · ${esc(sh.scene||'')}</span></div><div class="hint"><span>${isPerson?'上传带货人形象照后显示出镜人物':'上传门店素材后显示画面'}</span></div></div>`;

  const tagBox=$('pvTag');
  if(tagBox){
    tagBox.innerHTML='';
    if(sh.tag){
      if(sh.tag.pos==='top') tagBox.innerHTML=`<div class="pv-tag pv-tag-top"><span>${esc(sh.tag.text)}</span></div>`;
      else if(sh.tag.pos==='right') tagBox.innerHTML=`<div class="pv-tag pv-tag-right"><span>${esc(sh.tag.text)}</span></div>`;
      else if(sh.tag.pos==='cta') tagBox.innerHTML=`<div class="pv-tag pv-tag-cta"><span>${esc(sh.tag.text)}</span>${sh.tag.sub?`<span class="sub">${esc(sh.tag.sub)}</span>`:''}</div>`;
      else tagBox.innerHTML=`<div class="pv-tag pv-tag-bottom"><span>${esc(sh.tag.text)}</span>${sh.tag.sub?`<span class="sub">${esc(sh.tag.sub)}</span>`:''}</div>`;
    }
  }
  $('pvSub').innerHTML= sh.line?`<span>${esc(sh.line)}</span>`:'<span style="opacity:.75">无口播 · BGM 垫氛围</span>';
  $('pvCounter').textContent=`${i+1} / ${r.shots.length}`;
}
function setProg(p){ const bar=$('pvProg'); if(bar) bar.style.width=p+'%'; }
function togglePlay(r){
  if(player.playing){ stopPlayer(); return; }
  player.playing=true; $('pvPlay').innerHTML='<span>⏸ 暂停</span>';
  player.start=Date.now(); let elapsed=0;
  player.progTimer=setInterval(()=>{
    elapsed=(Date.now()-player.start)/1000;
    if(elapsed>=player.total){ stopPlayer(); setProg(100); return; }
    setProg(elapsed/player.total*100);
    const idx=Math.min(r.shots.length-1,Math.floor(elapsed/player.perShot));
    if(idx!==player.idx){ player.idx=idx; renderFrame(r,idx); }
  },120);
}
function stopPlayer(){
  player.playing=false; clearInterval(player.progTimer);
  const btn=$('pvPlay'); if(btn) btn.innerHTML='<span>▶ 预览口播</span>';
}

/* ---------- 视频任务 ---------- */
const TASK_STAGES=[
  {max:20, label:'排队中', cls:''},
  {max:55, label:'形象建模 · 口型驱动中', cls:''},
  {max:90, label:'语音合成 · 画面渲染中', cls:''},
  {max:100, label:'成片已生成', cls:'done'}
];
function stageOf(p){
  for(const s of TASK_STAGES){ if(p<s.max) return s; }
  return TASK_STAGES[TASK_STAGES.length-1];
}
function createTask(r){
  const main=mainPhoto();
  if(store.mode==='数字人口播'&&!main){ toast('请先在第二步上传带货人形象照'); goStep(2); return; }
  const task={
    id:++taskSeq,
    title:`${r.name} · ${store.persona.name||'达人'}带货视频`,
    persona:store.persona.name||'未命名达人',
    role:store.persona.role, tone:store.persona.tone,
    persona2:{name:store.persona2.name||'', role:store.persona2.role},
    template:store.template,
    mode:store.mode, duration:store.duration,
    subtitle:store.subtitle, bgm:store.bgm, mater:store.mater,
    voice:{...store.voice},
    bgmTrack:store.bgmTrack?BGM_LIBRARY.find(b=>b.id===store.bgmTrack).name:null,
    bgmFile:store.bgmFile,
    photo:main?main.dataUrl:null,
    materials:store.images.map(x=>x.dataUrl),
    shots:r.shots,
    progress:0, status:'queue',
    script:r.scriptText, tags:r.tags, titles:r.titles,
    videoUrl:null, videoType:null, rendering:false, renderProgress:0,
    createdAt:new Date().toLocaleString('zh-CN',{hour12:false})
  };
  store.tasks.unshift(task);
  toast('视频任务已创建，进入生成队列');
  renderTasks();
  runTaskTimers();
}
let taskTimer=null;
function runTaskTimers(){
  if(taskTimer) return;
  taskTimer=setInterval(()=>{
    let alive=false;
    store.tasks.forEach(t=>{
      if(t.progress>=100) return;
      alive=true;
      t.progress=Math.min(100,t.progress+Math.random()*4+2);
      if(t.progress>=100){ t.progress=100; t.status='done'; }
    });
    renderTasks();
    if(!alive){ clearInterval(taskTimer); taskTimer=null; }
  },900);
}
function videoExt(t){ return (t.videoType||'').includes('mp4')?'mp4':'webm'; }
function renderTasks(){
  const list=$('taskList'); if(!list) return;
  list.innerHTML='';
  if(store.tasks.length===0){ list.innerHTML='<div class="empty-tip"><span>暂无视频任务，生成脚本后点击“创建带货视频任务”。</span></div>'; return; }
  store.tasks.forEach(t=>{
    const stage=stageOf(t.progress);
    const ready=t.progress>=100;
    const card=document.createElement('div'); card.className='task-card';
    const cover = t.videoUrl
      ? `<video src="${t.videoUrl}" controls muted loop></video>`
      : (t.photo?`<img src="${t.photo}" alt="任务封面">`:'<div class="ph">🎬</div>');
    let actions;
    if(!ready){
      actions=`<button class="btn btn-line btn-sm" data-a="script"><span>查看脚本</span></button>
        <button class="btn btn-ghost btn-sm" disabled style="opacity:.5"><span>成片生成中…</span></button>`;
    }else if(t.rendering){
      actions=`<button class="btn btn-line btn-sm" data-a="script"><span>查看脚本</span></button>
        <button class="btn btn-ghost btn-sm" disabled style="opacity:.7"><span>🎬 视频渲染中 ${Math.round(t.renderProgress)}%</span></button>`;
    }else if(t.videoUrl){
      actions=`<button class="btn btn-line btn-sm" data-a="script"><span>查看脚本</span></button>
        <button class="btn btn-ghost btn-sm" data-a="dlscript"><span>下载脚本</span></button>
        <button class="btn btn-ghost btn-sm" data-a="wo"><span>📋 导出对接工单</span></button>
        <a class="btn btn-primary btn-sm" data-a="dlvideo" href="${t.videoUrl}" download="${esc(t.title)}.${videoExt(t)}"><span>⬇ 下载视频（${videoExt(t).toUpperCase()}）</span></a>`;
    }else{
      actions=`<button class="btn btn-line btn-sm" data-a="script"><span>查看脚本</span></button>
        <button class="btn btn-ghost btn-sm" data-a="dlscript"><span>下载脚本</span></button>
        <button class="btn btn-ghost btn-sm" data-a="wo"><span>📋 导出对接工单</span></button>
        <button class="btn btn-primary btn-sm" data-a="render"><span>🎬 合成并下载视频</span></button>`;
    }
    card.innerHTML=`
      <div class="task-cover">${cover}</div>
      <div class="task-meta">
        <div class="t-title"><span>${esc(t.title)}</span></div>
        <div class="t-info">
          <span>出镜：${esc(t.persona)} · ${esc(t.role)}</span>
          ${t.persona2&&t.persona2.name?`<span>搭档：${esc(t.persona2.name)} · ${esc(t.persona2.role)}</span>`:''}
          <span>语气：${esc(t.tone)}</span>
          <span>${esc(TEMPLATES.find(x=>x.id===t.template)?.label||'探店模板')}</span>
          <span>${t.mode}</span><span>${t.duration}s</span>
          <span>${t.subtitle?'字幕':'无字幕'}</span>
          <span>BGM：${esc(t.bgmTrack||(t.bgmFile?t.bgmFile.name:'无'))}</span>
          <span>配音：${esc((t.voice&&t.voice.voice)||'系统默认')} · ${t.voice?Number(t.voice.rate).toFixed(1):'1.0'}x</span>
        </div>
        <div class="task-status ${stage.cls}"><span class="dot"></span><span>${stage.label}</span></div>
        <div class="task-progress"><i style="width:${ready?100:t.progress}%"></i></div>
        <div class="t-info"><span>创建于 ${esc(t.createdAt)}</span></div>
        <div class="task-actions">${actions}</div>
      </div>`;
    card.querySelector('[data-a="script"]').onclick=()=>{ copyText(t.script); toast('脚本已复制'); };
    const dlscript=card.querySelector('[data-a="dlscript"]');
    if(dlscript) dlscript.onclick=()=>downloadTask(t);
    const wo=card.querySelector('[data-a="wo"]');
    if(wo) wo.onclick=()=>exportWorkorder(t);
    const render=card.querySelector('[data-a="render"]');
    if(render) render.onclick=()=>renderVideo(t);
    list.appendChild(card);
  });
}

/* ---------- 导出 ---------- */
function copyText(text){
  if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(text).catch(()=>fallbackCopy(text)); }
  else fallbackCopy(text);
}
function fallbackCopy(text){
  const ta=document.createElement('textarea'); ta.value=text; document.body.appendChild(ta);
  ta.select(); try{document.execCommand('copy')}catch(e){} document.body.removeChild(ta);
}
function downloadScript(r){
  const tplLabel=TEMPLATES.find(t=>t.id===store.template)?.label||'达人探店 vlog';
  const lines=[
    `门店：${store.info.name||'未命名'}`,`品类：${store.info.category}`,
    `带货人：${store.persona.name||'未命名'}（${store.persona.role} · ${store.persona.tone}）`,
    ...(store.persona2.name?[`搭档：${store.persona2.name}（${store.persona2.role}）`]:[]),
    `成片模板：${tplLabel}｜成片模式：${store.mode}｜时长：${store.duration}s`,
    ``,`【标题候选】`,...r.titles.map(t=>'· '+t),
    ``,`【口播脚本】`,r.scriptText,
    ``,`【分镜表】`,...r.shots.map((s,i)=>`${i+1}. ${s.scene}｜${s.line||'（无口播，BGM 垫氛围）'}`),
    ``,`【话题标签】`,r.tags.join(' ')
  ].join('\n');
  const blob=new Blob([lines],{type:'text/plain;charset=utf-8'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob); a.download=`${r.name||'带货脚本'}-口播脚本.txt`;
  a.click(); URL.revokeObjectURL(a.href); toast('脚本已下载');
}
function exportWorkorder(task){
  const wo={
    工单标题:task.title,
    创建时间:task.createdAt,
    门店信息:store.info,
    带货人:{称呼:task.persona,身份:task.role,语气:task.tone,搭档:task.persona2||null},
    成片参数:{模板:TEMPLATES.find(x=>x.id===task.template)?.label||task.template,模式:task.mode,时长秒:task.duration,字幕:task.subtitle,穿插素材:task.mater},
    配音参数:{音色:task.voice.voice||'系统默认',语速:task.voice.rate},
    BGM:{曲目:task.bgmTrack||(task.bgmFile?task.bgmFile.name:'无'),来源:task.bgmFile?'本地上传':'曲库占位/待授权音频'},
    标题候选:task.titles,
    口播脚本:task.script,
    分镜表:task.shots,
    话题标签:task.tags,
    带货人形象照:task.photo,
    门店素材图:task.materials,
    待后端补齐:['数字人形象驱动与对口型','TTS 语音合成配音','授权 BGM 音频源','文生视频渲染合成']
  };
  const blob=new Blob([JSON.stringify(wo,null,2)],{type:'application/json;charset=utf-8'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob); a.download=`${task.title}-对接工单.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  toast('对接工单已导出');
}
function downloadTask(t){
  const tplLabel=TEMPLATES.find(x=>x.id===t.template)?.label||'探店模板';
  const lines=[
    `任务：${t.title}`,`创建于：${t.createdAt}`,
    `出镜：${t.persona}（${t.role} · ${t.tone}）`,
    ...(t.persona2&&t.persona2.name?[`搭档：${t.persona2.name}（${t.persona2.role}）`]:[]),
    `模板：${tplLabel}｜模式：${t.mode}｜时长：${t.duration}s`,
    ``,`【标题候选】`,...t.titles.map(x=>'· '+x),
    ``,`【口播脚本】`,t.script,
    ``,`【话题标签】`,t.tags.join(' ')
  ].join('\n');
  const blob=new Blob([lines],{type:'text/plain;charset=utf-8'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob); a.download=`${t.title}-成片脚本.txt`;
  a.click(); URL.revokeObjectURL(a.href); toast('成片脚本已下载');
}

/* ---------- Canvas 视频合成与录制 ---------- */
function pickMime(){
  if(!window.MediaRecorder) return '';
  const cands=['video/mp4;codecs=avc1.42E01E','video/mp4','video/webm;codecs=vp9','video/webm'];
  return cands.find(c=>MediaRecorder.isTypeSupported(c))||'video/webm';
}
function loadImage(src){
  return new Promise(res=>{
    if(!src) return res(null);
    const img=new Image();
    img.onload=()=>res(img);
    img.onerror=()=>res(null);
    img.src=src;
  });
}
function roundRect(ctx,x,y,w,h,r){
  ctx.beginPath();
  ctx.moveTo(x+r,y);
  ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);
  ctx.arcTo(x,y,x+w,y,r);
  ctx.closePath();
}
function drawCover(ctx,img,x,y,w,h,r,zoom=1,panX=0,panY=0){
  if(!img) return;
  const zw=w*zoom, zh=h*zoom;
  const zx=x+(w-zw)/2+panX*w*0.03;
  const zy=y+(h-zh)/2+panY*h*0.03;
  ctx.save(); roundRect(ctx,x,y,w,h,r); ctx.clip();
  ctx.drawImage(img,zx,zy,zw,zh);
  ctx.restore();
}
function wrapLines(ctx,text,maxWidth){
  const lines=[]; let line='';
  for(const ch of String(text)){
    if(line && ctx.measureText(line+ch).width>maxWidth){ lines.push(line); line=ch; }
    else line+=ch;
  }
  if(line) lines.push(line);
  return lines.slice(0,3);
}
function matImage(arr,idx){
  if(!arr||!arr.length) return null;
  const n=arr.length;
  return arr[((idx%n)+n)%n];
}
function drawTag(ctx,W,H,tag){
  ctx.textAlign='center'; ctx.textBaseline='middle';
  if(tag.pos==='top'){
    const text=tag.text||'';
    ctx.font='900 60px "Noto Sans SC","Microsoft YaHei",sans-serif';
    const w=Math.min(W-160,ctx.measureText(text).width+100);
    const x=W/2-w/2, y=170, h=112;
    ctx.fillStyle='rgba(255,176,61,.95)'; roundRect(ctx,x,y,w,h,56); ctx.fill();
    ctx.fillStyle='#3a1d05'; ctx.fillText(text,W/2,y+h/2);
  }else if(tag.pos==='right'){
    const lines=String(tag.text||'').split(/\n/);
    const bw=300, bh=120, x=W-bw-70, y=620;
    ctx.fillStyle='rgba(255,255,255,.92)'; roundRect(ctx,x,y,bw,bh,24); ctx.fill();
    ctx.fillStyle='#1c2230'; ctx.font='700 38px "Noto Sans SC",sans-serif';
    lines.forEach((ln,i)=>ctx.fillText(ln,x+bw/2,y+bh/2-(lines.length-1)*24+i*48));
  }else if(tag.pos==='bottom'){
    const main=tag.text||'', sub=tag.sub||'';
    const bw=W-240, bh=sub?184:112, x=W/2-bw/2, y=H-560;
    ctx.fillStyle='rgba(0,0,0,.55)'; roundRect(ctx,x,y,bw,bh,28); ctx.fill();
    ctx.fillStyle='#fff'; ctx.font='900 50px "Noto Sans SC",sans-serif';
    ctx.fillText(main,W/2,y+(sub?60:bh/2));
    if(sub){ ctx.font='500 34px "Noto Sans SC",sans-serif'; ctx.fillStyle='#ffd9a8'; ctx.fillText(sub,W/2,y+130); }
  }else if(tag.pos==='cta'){
    const main=tag.text||'', sub=tag.sub||'';
    ctx.font='900 56px "Noto Sans SC","Microsoft YaHei",sans-serif';
    const mw=Math.min(W-180,ctx.measureText(main).width+120);
    const bw=mw, bh=sub?190:124, x=W/2-bw/2, y=Math.round(H*0.62)-bh/2;
    const cg=ctx.createLinearGradient(x,y,x+bw,y+bh);
    cg.addColorStop(0,'#ff4d2e'); cg.addColorStop(1,'#ff7a3d');
    ctx.fillStyle=cg; roundRect(ctx,x,y,bw,bh,62); ctx.fill();
    ctx.fillStyle='#fff'; ctx.font='900 50px "Noto Sans SC",sans-serif';
    ctx.fillText(main,W/2,y+(sub?62:bh/2));
    if(sub){ ctx.font='500 32px "Noto Sans SC",sans-serif'; ctx.fillStyle='rgba(255,255,255,.92)'; ctx.fillText(sub,W/2,y+132); }
  }
}
function drawFrame(ctx,cv,task,imgs,t){
  const W=cv.width, H=cv.height;
  const shots=task.shots||[];
  const per=task.duration/Math.max(1,shots.length);
  const idx=Math.min(shots.length-1,Math.floor(t/per));
  const shot=shots[idx]||{role:'person',scene:'',line:'',matIdx:-1,tag:null};

  // 暖色餐厅氛围背景
  const g=ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#4a3226'); g.addColorStop(.5,'#3a2a22'); g.addColorStop(1,'#221712');
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);

  // 顶部进度条
  ctx.fillStyle='rgba(255,255,255,.15)'; ctx.fillRect(0,0,W,12);
  const pg=ctx.createLinearGradient(0,0,W,0);
  pg.addColorStop(0,'#ffb03d'); pg.addColorStop(1,'#ff5a3d');
  ctx.fillStyle=pg; ctx.fillRect(0,0,W*(t/task.duration),12);

  // 段内进度（0→1），用于缓慢推拉微动效与淡入
  const localT=Math.min(1,Math.max(0,(t-idx*per)/per));
  const ease=localT;
  const zoom=1+0.06*ease;
  const panX=(idx%2===0?1:-1)*ease;

  // 主画面：人物/双人段用形象照，素材/空镜段轮播门店图
  const isPerson=shot.role==='person'||shot.role==='duo';
  let img=null;
  if(isPerson) img=imgs.persona;
  else img=matImage(imgs.materials,shot.matIdx);
  const fx=90, fy=220, fw=W-180, fh=1280;
  if(img){
    drawCover(ctx,img,fx,fy,fw,fh,36,zoom,panX,0);
  }else{
    ctx.fillStyle='rgba(255,255,255,.08)'; roundRect(ctx,fx,fy,fw,fh,36); ctx.fill();
    ctx.fillStyle='#8b93a7'; ctx.font='48px "Noto Sans SC",sans-serif';
    ctx.fillText(isPerson?(shot.role==='duo'?'🧑‍🤝‍🧑':'🧑‍🎤'):'🖼️',W/2,fy+fh/2-20);
    ctx.font='32px "Noto Sans SC",sans-serif';
    ctx.fillText(isPerson?'待上传形象':'待补门店素材',W/2,fy+fh/2+50);
  }

  // 段位贴片（顶部价格 / 右侧权益 / 结尾店名地址）
  if(shot.tag) drawTag(ctx,W,H,shot.tag);

  // 口播字幕（无人声段不显示），段首淡入
  const sub=shot.line||'';
  if(sub&&task.subtitle){
    const fade=Math.min(1,localT/0.25);
    ctx.save(); ctx.globalAlpha=fade;
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.font='700 46px "Noto Sans SC","Microsoft YaHei",sans-serif';
    const subLines=wrapLines(ctx,sub,W-240);
    const barH=110+subLines.length*62;
    ctx.fillStyle='rgba(0,0,0,.62)';
    roundRect(ctx,90,H-270,W-180,barH,28); ctx.fill();
    ctx.fillStyle='#fff';
    subLines.forEach((ln,i)=>ctx.fillText(ln,W/2,H-270+64+i*62));
    ctx.restore();
  }
}
let bgmCtx=null, bgmSrcNode=null;
async function setupBgm(task){
  if(!task.bgmFile) return null;
  try{
    bgmCtx=new AudioContext();
    await bgmCtx.resume();
    const arr=await task.bgmFile.arrayBuffer();
    const buf=await bgmCtx.decodeAudioData(arr);
    bgmSrcNode=bgmCtx.createBufferSource();
    bgmSrcNode.buffer=buf; bgmSrcNode.loop=true;
    const gain=bgmCtx.createGain(); gain.gain.value=0.22;
    const dest=bgmCtx.createMediaStreamDestination();
    bgmSrcNode.connect(gain).connect(dest);
    bgmSrcNode.start();
    return dest.stream;
  }catch(e){ console.warn('BGM 混入失败',e); return null; }
}
function cleanupBgm(){
  try{ bgmSrcNode&&bgmSrcNode.stop(); }catch(e){}
  try{ bgmCtx&&bgmCtx.close(); }catch(e){}
  bgmCtx=null; bgmSrcNode=null;
}
async function renderVideo(task){
  if(task.rendering) return;
  if(!window.MediaRecorder){ toast('当前浏览器不支持视频录制，请改用 Chrome / Edge'); return; }
  task.rendering=true; task.renderProgress=0; renderTasks();

  const canvas=document.createElement('canvas');
  canvas.width=1080; canvas.height=1920;
  const ctx=canvas.getContext('2d');

  const imgs={
    persona:await loadImage(task.photo),
    materials:await Promise.all((task.materials||[]).map(loadImage))
  };

  const mime=pickMime();
  const vStream=canvas.captureStream(30);
  if(!vStream.getVideoTracks().length){ cleanupBgm(); task.rendering=false; renderTasks(); toast('当前环境无法捕获画面，请改用 Chrome / Edge'); return; }
  const audioStream=await setupBgm(task);
  const tracks=[...vStream.getVideoTracks()];
  if(audioStream) tracks.push(...audioStream.getAudioTracks());
  const stream=new MediaStream(tracks);
  let rec;
  try{ rec=new MediaRecorder(stream, mime?{mimeType:mime,videoBitsPerSecond:6_000_000}:undefined); }
  catch(e){ cleanupBgm(); task.rendering=false; renderTasks(); toast('视频初始化失败，请换 Chrome / Edge 重试'); return; }

  const chunks=[];
  let recorderError=null;
  rec.ondataavailable=e=>{ if(e.data&&e.data.size) chunks.push(e.data); };
  rec.onerror=e=>{ recorderError=e.error||new Error('recorder error'); };
  const stopped=new Promise(res=>{ rec.onstop=res; });

  const total=task.duration*1000;
  const start=performance.now();
  let raf=0, lastShown=-1;
  function frame(now){
    const t=(now-start)/1000;
    drawFrame(ctx,canvas,task,imgs,Math.min(t,task.duration));
    const p=Math.min(100,t/task.duration*100);
    task.renderProgress=p;
    if(Math.floor(p/10)!==lastShown){ lastShown=Math.floor(p/10); renderTasks(); }
    if(t*1000>=total){ cancelAnimationFrame(raf); try{rec.stop();}catch(e){} return; }
    raf=requestAnimationFrame(frame);
  }
  rec.start(250);
  raf=requestAnimationFrame(frame);
  await stopped;
  cleanupBgm();

  if(recorderError){ task.rendering=false; renderTasks(); toast('视频录制失败，请换 Chrome / Edge 重试'); return; }
  const byteSize=chunks.reduce((s,c)=>s+c.size,0);
  if(byteSize<2048){ task.rendering=false; renderTasks(); toast('未采集到有效视频帧，请换 Chrome / Edge 重试'); return; }

  const type=rec.mimeType||mime||'video/webm';
  const blob=new Blob(chunks,{type});
  if(task.videoUrl) URL.revokeObjectURL(task.videoUrl);
  task.videoUrl=URL.createObjectURL(blob);
  task.videoType=type;
  task.rendering=false; task.renderProgress=100;
  renderTasks();

  // 自动下载
  const ext=type.includes('mp4')?'mp4':'webm';
  const a=document.createElement('a');
  a.href=task.videoUrl; a.download=`${task.title}.${ext}`;
  document.body.appendChild(a); a.click(); a.remove();
  toast(`视频已合成（${ext.toUpperCase()}），已开始下载`);
}

/* ==================== 事件绑定 ==================== */
$('toStep2').onclick=()=>{
  if(!store.info.name.trim()){ toast('请先填写门店名称'); $('inName').focus(); return; }
  goStep(2);
};
$('backTo1').onclick=()=>goStep(1);
$('toStep3').onclick=()=>{
  if(store.persona.photos.length===0){ toast('请先上传至少一张带货人形象照'); return; }
  goStep(3); renderWords();
};
$('backTo2').onclick=()=>goStep(2);
$('toStep4').onclick=()=>goStep(4);
$('btnGenerate').onclick=async()=>{
  if(!store.info.name.trim()){ toast('请先回到第一步填写门店名称'); goStep(1); return; }
  const btn=$('btnGenerate'); const original=btn.innerHTML;
  const useAi=dsAiEnabled()&&store.dsKey;
  if(useAi){
    btn.disabled=true; btn.innerHTML='<span>⏳ 正在调用 DeepSeek 生成脚本…</span>';
    try{
      store.script=await callDeepSeek();
      toast('已用 DeepSeek 生成 AI 脚本，可创建视频任务');
    }catch(err){
      console.error(err);
      store.script=buildScript();
      toast('AI 调用失败（'+(err.message||'网络错误')+'），已回退本地模板脚本');
    }finally{
      btn.disabled=false; btn.innerHTML=original;
    }
  }else{
    store.script=buildScript();
    toast(store.dsKey?'已生成本地模板脚本（AI 开关未开启）':'已生成本地模板脚本；填入 DeepSeek Key 可切换 AI 文案');
  }
  renderResult();
  $('resultArea').scrollIntoView({behavior:'smooth',block:'start'});
};
document.querySelectorAll('#topNav button').forEach(b=>{
  b.onclick=()=>{ const n=Number(b.dataset.step); if(n<=currentStep||n===currentStep+1) goStep(n); };
});

/* ==================== 初始化 ==================== */
bindForm();
bindPersona();
bindGenOpts();
renderSteps();
renderPersona();

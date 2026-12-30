/* Fit Evolução — fichas pessoais. Compatível com index.html Black Premium. */
(() => {
  'use strict';
  const root = document.getElementById('treinos');
  if (!root) return;
  const E = (nome, series, alvo, slug, refs, unidade = 'reps') => ({nome,series,alvo,slug,refs,unidade});
  const fichas = [
    {dia:'Segunda',curto:'SEG',nome:'Treino A',grupo:'Peitoral + tríceps',ex:[
      E('Supino reto com barra',3,'8–12','bench-press',['barbell bench press','bench press']),
      E('Supino inclinado com halteres',3,'10–12','dumbbell-incline-press',['incline dumbbell press','dumbbell incline bench press','incline dumbbell bench press']),
      E('Crucifixo no crossover',3,'12–15','standing-cable-chest-fly',['standing cable chest fly','cable crossover','cable fly']),
      E('Tríceps pulley',3,'10–12','tricep-pushdown-with-bar',['triceps pushdown','cable triceps pushdown','straight bar triceps pushdown']),
      E('Tríceps francês com halter',2,'10–12','dumbbell-standing-triceps-extension',['standing dumbbell triceps extension','dumbbell overhead triceps extension','overhead dumbbell triceps extension'])]},
    {dia:'Terça',curto:'TER',nome:'Treino B',grupo:'Costas + bíceps',ex:[
      E('Puxada frontal',3,'10–12','lat-pulldown-with-pronated-grip',['lat pulldown','wide grip lat pulldown','wide grip pulldown']),
      E('Remada baixa',3,'10–12','cable-close-grip-seated-row',['seated cable row','close grip seated cable row']),
      E('Remada unilateral com halter',3,'10–12','dumbbell-row',['one arm dumbbell row','single arm dumbbell row','dumbbell row']),
      E('Pulldown com braços estendidos',2,'12–15','straight-arm-lat-pulldown',['straight arm pulldown','straight arm lat pulldown','cable straight arm pulldown']),
      E('Rosca direta com barra',3,'10–12','barbell-curl',['barbell curl','standing barbell curl']),
      E('Rosca martelo',2,'10–12','hammer-curl',['hammer curl','dumbbell hammer curl'])]},
    {dia:'Quarta',curto:'QUA',nome:'Treino C',grupo:'Quadríceps + panturrilhas + abdômen',ex:[
      E('Leg press',4,'10–12','leg-press',['leg press','45 degree leg press']),
      E('Agachamento goblet',3,'10–12','goblet-squat',['goblet squat','dumbbell goblet squat']),
      E('Cadeira extensora',3,'12–15','leg-extension',['leg extension','machine leg extension']),
      E('Afundo com halteres',2,'10 cada perna','dumbbell-lunge',['dumbbell lunge','dumbbell forward lunge']),
      E('Panturrilha no leg press',3,'15–20','calf-raise-in-leg-press',['leg press calf raise','calf raise on leg press']),
      E('Abdominal tradicional',3,'15','crunch',['crunch','abdominal crunch']),
      E('Prancha',2,'30–45 s','plank',['plank','forearm plank'],'seg')]},
    {dia:'Quinta',curto:'QUI',nome:'Treino D',grupo:'Ombros + braços',ex:[
      E('Desenvolvimento com halteres',3,'8–12','seated-dumbbell-shoulder-press',['seated dumbbell shoulder press','dumbbell shoulder press']),
      E('Elevação lateral',3,'12–15','dumbbell-lateral-raise',['dumbbell lateral raise','lateral raise']),
      E('Crucifixo inverso no crossover',3,'12–15','reverse-cable-fly',['reverse cable fly','reverse cable flyes','cable reverse fly']),
      E('Rosca alternada',3,'10–12','dumbbell-curl',['alternating dumbbell curl','alternate dumbbell curl']),
      E('Rosca concentrada',2,'10–12','concentration-curl',['concentration curl','dumbbell concentration curl']),
      E('Tríceps corda',3,'10–12','tricep-pushdown-with-rope',['rope triceps pushdown','cable rope triceps pushdown']),
      E('Tríceps unilateral na polia',2,'12','',['single arm cable triceps pushdown','one arm cable triceps pushdown','single arm triceps pushdown'])]},
    {dia:'Sexta',curto:'SEX',nome:'Treino E',grupo:'Posterior de coxa + glúteos + abdômen',ex:[
      E('Stiff com barra ou halteres',3,'10–12','stiff-legged-deadlift',['stiff legged deadlift','barbell stiff leg deadlift','stiff leg deadlift']),
      E('Mesa flexora',3,'10–12','lying-leg-curl',['lying leg curl','machine lying leg curl']),
      E('Elevação pélvica com barra',3,'10–12','hip-thrust',['barbell hip thrust','hip thrust']),
      E('Cadeira abdutora',3,'15','hip-abduction-machine',['hip abduction machine','machine hip abduction','seated hip abduction']),
      E('Afundo reverso com halteres',2,'10 cada perna','reverse-dumbbell-lunge',['reverse dumbbell lunge','dumbbell reverse lunge']),
      E('Abdominal infra',3,'12–15','lying-leg-raise',['lying leg raise','lying leg raises']),
      E('Prancha lateral',2,'30 s cada lado','side-plank',['side plank'],'seg')]},
    {dia:'Sábado',curto:'SÁB',nome:'Cardio',grupo:'Futebol ou corrida',ex:[]},
    {dia:'Domingo',curto:'DOM',nome:'Descanso',grupo:'Descanso',ex:[]}
  ];
  // IDs de demonstrações públicas específicas, exibidas pelo player oficial do YouTube.
  const videos = [
    ['CjHIKDQ4RQo','IP4oeKh1Sd4','pJDbn8Kyx0o','HIKzvHkibWc','-Vyt2QdsR7E'],
    ['3oKVLtxQQ6U','SJZKt8Wz3oo','ej9XLPN3mPo','F36XPfZjcU4','N5x5M1x1Gd0','CFBZ4jN1CMI'],
    ['MZn0OJvBv7c','AHE6kpogQ_s','4ZDm5EbiFI8','lf4gJgKyLpI','XdtWVYFVhGU','NnVhqMQRvmM','HjzrTRYfOtc'],
    ['SSXS4Z8OkCg','XPPfnSEATJA','zQSsyRG-9dU','xxgxVU1NsNc','BrcG1p2zCs8','FgXQdSOhpL0','oxXEsQgIUrM'],
    ['5xC8GmUmSog','SvBzpcYxS-E','aweBS7K71l8','RHP7HhCyu1s','jklUSipBe28','HPXqFqBK728','Oe9Tp9SvTCE']
  ];
  fichas.slice(0,5).forEach((f,d)=>f.ex.forEach((e,i)=>{e.video=videos[d][i];}));
  const KEY='fit_evolucao_treinos';
  const DRAFT='fit_evolucao_draft_v2';
  const dateLocal=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
  const fmt=d=>String(d).split('-').reverse().join('/');
  const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||'null')??fallback}catch{return fallback}};
  let log=read(KEY,[]); if(!Array.isArray(log))log=[];
  let draft=read(DRAFT,null);
  let day=(new Date().getDay()+6)%7;
  if(draft && Number.isInteger(draft.day) && draft.day>=0 && draft.day<7)day=draft.day;
  else draft=null;
  let mediaPromise=null;
  const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const style=document.createElement('style');
  style.textContent=`
  #treinos .ft-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px}
  #treinos .ft-head h2{margin:0} #treinos .ft-week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;margin:17px 0 20px}
  #treinos .ft-day{border:1px solid #303239;background:#181a1e;color:#a4a7b0;border-radius:11px;padding:10px 1px;min-height:48px;font-size:10px;font-weight:700}
  #treinos .ft-day[aria-pressed=true]{background:#bef264;border-color:#bef264;color:#111}
  #treinos .ft-day span{display:block;font-size:15px;margin-top:5px} #treinos .ft-day.today:not([aria-pressed=true]){border-color:#8dad4c;color:#bef264}
  #treinos .ft-label{font-size:11px;letter-spacing:.07em;color:#bef264;font-weight:700;text-transform:uppercase}
  #treinos .ft-summary{background:linear-gradient(135deg,#242d1d,#171a1b);border-color:#343d2f}
  #treinos .ft-summary h3{font-size:24px;line-height:1.2;margin:9px 0}
  #treinos .ft-meta{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:14px}
  #treinos .ft-meta p{font-size:12px} #treinos .ft-bar{height:6px;border-radius:20px;background:#313631;overflow:hidden;margin:12px 0}
  #treinos .ft-bar div{height:100%;background:#bef264;border-radius:20px;transition:width .2s}
  #treinos .ft-ex{padding:16px;margin:12px 0} #treinos .ft-ex-title{display:flex;gap:11px;align-items:center}
  #treinos .ft-num{flex:0 0 32px;height:32px;background:#292f23;color:#bef264;border-radius:10px;display:grid;place-items:center;font-size:12px;font-weight:750}
  #treinos .ft-ex-title h3{font-size:16px;margin:0 0 4px;line-height:1.25} #treinos .ft-ex-title p{font-size:12px}
  #treinos .ft-links{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0} #treinos .ft-link,#treinos .ft-secondary{display:inline-flex;align-items:center;justify-content:center;gap:5px;text-decoration:none;color:#bef264;background:#22291e;border:1px solid #35402d;border-radius:10px;padding:9px 12px;font-size:12px;font-weight:650}
  #treinos input,#treinos select,#treinos textarea{font:inherit;font-size:16px;width:100%;min-width:0;border:1px solid #383a41;background:#0f1012;color:#f5f5f5;border-radius:10px;padding:10px;outline:none;color-scheme:dark}
  #treinos input:focus,#treinos select:focus,#treinos textarea:focus{border-color:#bef264}
  #treinos .ft-sets{display:grid;grid-template-columns:42px minmax(0,1fr) minmax(0,1fr);gap:7px;align-items:center;margin:6px 0}
  #treinos .ft-sets.ft-time{grid-template-columns:42px minmax(0,1fr)}
  #treinos .ft-sets span{color:#a4a7b0;font-size:12px} #treinos .ft-sets label{font-size:11px;color:#a4a7b0}
  #treinos .ft-form-label{display:block;font-size:12px;color:#a4a7b0;margin:12px 0 6px}
  #treinos .ft-video{width:100%;aspect-ratio:16/9;min-height:200px;display:block;border:0;background:#070809;border-radius:14px;margin:14px 0 6px} #treinos .ft-video-source{font-size:11px;color:#a4a7b0;text-decoration:underline;display:inline-block;margin-bottom:4px} #treinos .ft-media{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:10px 0}
  #treinos .ft-media[hidden]{display:none!important} #treinos .ft-media figure{margin:0;overflow:hidden;border-radius:12px;background:#202226} #treinos .ft-media img{display:block;width:100%;aspect-ratio:1;object-fit:contain;background:#eef0ec}
  #treinos .ft-media figcaption{padding:6px;font-size:11px;color:#b4b6bb;text-align:center}
  #treinos details{margin-top:12px} #treinos summary{cursor:pointer;color:#bef264;font-size:13px;font-weight:650}
  #treinos .ft-history{margin-top:28px} #treinos .ft-delete{border:0;background:none;color:#ff9b9b;font-weight:600;padding:10px 0;font-size:12px}
  #treinos .ft-clock{font-size:25px;font-variant-numeric:tabular-nums;color:#bef264;font-weight:750} #treinos .ft-timer{display:flex;gap:7px;flex-wrap:wrap;align-items:center;margin:10px 0}
  #treinos .ft-timer button{flex:1;min-width:50px} #treinos .ft-note{margin-top:10px;font-size:12px}
  #treinos .ft-credit{font-size:11px;color:#9699a2;margin:20px 0} #treinos .ft-credit a{color:#bef264}
  #treinos .ft-ex input::placeholder{color:#747781}
  `;
  document.head.appendChild(style);
  let interval=null, end=0;
  function timerStop(){if(interval)clearInterval(interval);interval=null;end=0;}
  function setTimer(sec){timerStop();end=Date.now()+sec*1000;const tick=()=>{const n=Math.max(0,Math.ceil((end-Date.now())/1000));const target=root.querySelector('.ft-clock');if(target)target.textContent=`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;if(n===0){timerStop();if(target)target.textContent='Fim do descanso';}};tick();interval=setInterval(tick,250);}
  function newDraft(){return {day,date:dateLocal(),values:{},note:'',activity:'Futebol',minutes:'',distance:''};}
  function saveDraft(){try{localStorage.setItem(DRAFT,JSON.stringify(draft));return true}catch{return false}}
  function persist(next){try{localStorage.setItem(KEY,JSON.stringify(next));log=next;return true}catch{alert('Não foi possível salvar. Verifique o armazenamento do dispositivo.');return false}}
  function lastFor(name){for(let i=log.length-1;i>=0;i--){const t=log[i];const e=Array.isArray(t.exercicios)?t.exercicios.find(x=>x.nome===name):null;if(e){if(Array.isArray(e.sets)&&e.sets.length){return e.sets.map(s=>s.segundos!=null?`${s.segundos}s`:`${s.carga==null?'—':s.carga+'kg'} × ${s.repeticoes}`).join(' · ')}return `${e.carga??'—'} kg × ${e.repeticoes??'—'} rep.`;}}return '';}
  function elValue(i,j,key){return esc(draft.values?.[`${i}-${j}-${key}`]||'')}
  function num(value){if(value==null||String(value).trim()==='')return null;const n=Number(value);return Number.isFinite(n)&&n>=0?n:null;}
  function getSets(e,i){const sets=[];for(let j=0;j<e.series;j++){const k=`${i}-${j}-`;const v=num(draft.values[k+'v']);const w=num(draft.values[k+'w']);if(v!==null&&v>0&&Number.isInteger(v)){sets.push(e.unidade==='seg'?{serie:j+1,segundos:v}:{serie:j+1,repeticoes:v,carga:w});}}return sets;}
  function countDone(){const f=fichas[day];return f.ex.reduce((n,e,i)=>n+getSets(e,i).length,0);}
  function updateProgress(){const total=fichas[day].ex.reduce((n,e)=>n+e.series,0);const done=countDone();const txt=root.querySelector('#ft-progress');const bar=root.querySelector('#ft-bar');if(txt)txt.textContent=`${done} de ${total} séries registradas`;if(bar)bar.style.width=`${total?100*done/total:0}%`;}
  function history(){const list=root.querySelector('#ft-history');if(!list)return;list.replaceChildren();const items=log.map((t,i)=>({t,i})).reverse();if(!items.length){const p=document.createElement('p');p.textContent='Nenhum treino salvo ainda.';list.append(p);}items.forEach(({t,i})=>{const card=document.createElement('div');card.className='card';const h=document.createElement('h3');h.textContent=t.nome||'Treino';const p=document.createElement('p');p.textContent=`${t.musculo||''} · ${fmt(t.data||'')}`;card.append(h,p);if(t.cardio){const c=document.createElement('p');c.textContent=`${t.cardio.atividade} · ${t.cardio.minutos} min${t.cardio.distancia!=null?' · '+t.cardio.distancia+' km':''}`;card.append(c);}else{const d=document.createElement('details');const s=document.createElement('summary');s.textContent='Ver séries registradas';d.append(s);(Array.isArray(t.exercicios)?t.exercicios:[]).forEach(e=>{const x=document.createElement('p');x.textContent=e.nome+': '+(Array.isArray(e.sets)?e.sets.map(z=>z.segundos!=null?`${z.segundos} s`:`${z.carga==null?'sem carga':z.carga+' kg'} × ${z.repeticoes}`).join(' | '):`${e.series} × ${e.repeticoes} · ${e.carga} kg`);d.append(x);});card.append(d);}if(t.nota){const p=document.createElement('p');p.textContent=t.nota;card.append(p);}const b=document.createElement('button');b.className='ft-delete';b.textContent='Excluir registro';b.onclick=()=>{if(confirm('Excluir este registro?')&&persist(log.filter((_,ix)=>ix!==i))){history();updateHome();}};card.append(b);list.append(card);});}
  function updateHome(){const v=document.querySelector('#inicio .value');if(v)v.textContent=log.length;}
  function photoLink(e){return e.slug?'https://www.strengthlog.com/'+e.slug+'/':'https://www.youtube.com/results?search_query='+encodeURIComponent(e.nome+' execução correta');}
  async function showPhotos(e,box,btn){if(box.dataset.loaded==='1'){box.hidden=!box.hidden;return;}btn.disabled=true;box.hidden=false;box.textContent='Carregando imagens…';try{if(!mediaPromise)mediaPromise=fetch('https://exercise-dataset.com/exercises.json',{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>d.exercises);const data=await mediaPromise;const names=e.refs.map(norm);const item=Array.isArray(data)?data.find(it=>names.includes(norm(it.name_en))||names.includes(norm(it.id))):null;const images=item?.images?.flat;if(!images)throw Error();box.replaceChildren();const poses=[[images.start||images.main,'Posição inicial'],[images.peak,'Posição final']];let count=0;for(const [path,label] of poses){if(typeof path!=='string'||!/^images\/flat\/[a-zA-Z0-9_.-]+\.webp$/.test(path))continue;const fig=document.createElement('figure');const img=document.createElement('img');const cap=document.createElement('figcaption');img.src='https://exercise-dataset.com/'+path;img.alt=e.nome+' — '+label;img.loading='lazy';img.referrerPolicy='no-referrer';img.onerror=()=>{fig.remove();if(!box.querySelector('figure'))box.textContent='Imagem indisponível. Consulte o vídeo acima.';};cap.textContent=label;fig.append(img,cap);box.append(fig);count++;}if(!count)throw Error();box.dataset.loaded='1';}catch{box.textContent='Imagem específica indisponível. Consulte o vídeo acima.';mediaPromise=null;}finally{btn.disabled=false;}}
  function render(){timerStop();if(!draft||draft.day!==day)draft=newDraft();draft.values=draft.values||{};const f=fichas[day];const today=(new Date().getDay()+6)%7;let html=`<div class="ft-head"><h2>Meus treinos</h2><p>Minha ficha</p></div><div class="ft-week" aria-label="Divisão semanal">${fichas.map((x,i)=>`<button type="button" class="ft-day ${i===today?'today':''}" data-day="${i}" aria-pressed="${i===day}">${x.curto}<span>${i<5?'ABCDE'[i]:i===5?'●':'–'}</span></button>`).join('')}</div><div class="card ft-summary"><span class="ft-label">${f.nome} · ${f.dia}</span><h3>${f.grupo}</h3>`;
  if(day<5){const total=f.ex.reduce((n,e)=>n+e.series,0);html+=`<p>${f.ex.length} exercícios · ${total} séries planejadas</p><div class="ft-meta"><p id="ft-progress"></p><p>Progresso</p></div><div class="ft-bar"><div id="ft-bar" style="width:0%"></div></div><label class="ft-form-label" for="ft-date">Data do treino</label><input id="ft-date" type="date" value="${esc(draft.date)}"><details><summary>Orientações da sua ficha</summary><p>Aquecimento: 5–8 min · Descanso: 60–120 s · Execução controlada · Terminar com 1–3 repetições possíveis · Aumentar carga gradualmente.</p></details></div><div class="card"><div class="ft-meta"><h3>Descanso entre séries</h3><span class="ft-clock">00:00</span></div><div class="ft-timer">${[60,90,120].map(s=>`<button class="ft-secondary" type="button" data-timer="${s}">${s}s</button>`).join('')}<button class="ft-secondary" type="button" data-timer="0">Parar</button></div></div>`;
  f.ex.forEach((e,i)=>{const prev=lastFor(e.nome);const unit=e.unidade==='seg'?'Segundos':'Reps';html+=`<article class="card ft-ex"><div class="ft-ex-title"><div class="ft-num">${String(i+1).padStart(2,'0')}</div><div><h3>${esc(e.nome)}</h3><p>${e.series} séries · ${esc(e.alvo)}${unit==='Reps'?' rep.':''}</p></div></div>${prev?`<p class="ft-note">Último registro: ${esc(prev)}</p>`:''}<iframe class="ft-video" src="https://www.youtube-nocookie.com/embed/${esc(e.video)}?playsinline=1&rel=0" title="Demonstração: ${esc(e.nome)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><a class="ft-video-source" href="https://www.youtube.com/watch?v=${esc(e.video)}" target="_blank" rel="noopener noreferrer">Fonte: YouTube</a><div class="ft-links"><button class="ft-secondary" type="button" data-photo="${i}">Ver imagens</button></div><div class="ft-media" id="ft-media-${i}" hidden></div><div class="ft-sets ${unit==='Segundos'?'ft-time':''}"><span>Série</span>${unit==='Reps'?'<span>Carga (kg)</span>':''}<span>${unit}${e.alvo.includes('cada')?' / lado':''}</span></div>`;
  for(let j=0;j<e.series;j++){html+=`<div class="ft-sets ${unit==='Segundos'?'ft-time':''}"><span>${j+1}</span>${unit==='Reps'?`<input type="number" min="0" step="0.1" inputmode="decimal" aria-label="${esc(e.nome)}, série ${j+1}, carga em kg" placeholder="kg" data-val="${i}-${j}-w" value="${elValue(i,j,'w')}">`:''}<input type="number" min="1" step="1" inputmode="numeric" aria-label="${esc(e.nome)}, série ${j+1}, ${unit}" placeholder="${unit==='Reps'?'reps':'s'}" data-val="${i}-${j}-v" value="${elValue(i,j,'v')}"></div>`;}html+='</article>';});
  html+=`<div class="card"><label class="ft-form-label" for="ft-note">Observações (opcional)</label><textarea id="ft-note" rows="3" placeholder="Como foi o treino?">${esc(draft.note)}</textarea><button type="button" class="action" id="ft-save">Finalizar e salvar treino</button><p class="ft-note">Séries não preenchidas não serão registradas. Os dados ficam neste dispositivo.</p></div>`;
  }else if(day===5){html+=`<p>Registre a atividade realizada.</p></div><div class="card"><label class="ft-form-label" for="ft-date">Data</label><input type="date" id="ft-date" value="${esc(draft.date)}"><label class="ft-form-label" for="ft-activity">Atividade</label><select id="ft-activity"><option ${draft.activity==='Futebol'?'selected':''}>Futebol</option><option ${draft.activity==='Corrida'?'selected':''}>Corrida</option></select><label class="ft-form-label" for="ft-minutes">Duração (minutos)</label><input id="ft-minutes" type="number" min="1" step="1" value="${esc(draft.minutes)}"><label class="ft-form-label" for="ft-distance">Distância (km, opcional)</label><input id="ft-distance" type="number" min="0" step="0.1" value="${esc(draft.distance)}"><button type="button" class="action" id="ft-save">Salvar atividade</button><p class="ft-note">Corrida longe do treino pesado de pernas, sempre que possível.</p></div>`;}else{html+='<p>Dia de descanso conforme a sua divisão semanal.</p></div>';}
  html+=`<section class="ft-history"><h2>Histórico</h2><div id="ft-history"></div></section><p class="ft-credit">Ilustrações: <a href="https://repdb.co/" target="_blank" rel="noopener noreferrer">Exercise data by RepDB (repdb.co)</a>. Vídeos: players oficiais do YouTube; os créditos aparecem nos próprios vídeos. A reprodução precisa de internet e depende da disponibilidade de cada vídeo.</p>`;
  root.innerHTML=html;root.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{const next=Number(b.dataset.day);if(next===day)return;const hasData=Object.values(draft.values).some(v=>v!=='')||draft.note||draft.minutes;if(hasData&&!confirm('Trocar de ficha? O preenchimento ainda não salvo será descartado.'))return;day=next;draft=newDraft();saveDraft();render();});
  const bind=(id,key)=>{const x=root.querySelector('#'+id);if(x)x.addEventListener('input',()=>{draft[key]=x.value;saveDraft();});};bind('ft-date','date');bind('ft-note','note');bind('ft-activity','activity');bind('ft-minutes','minutes');bind('ft-distance','distance');root.querySelectorAll('[data-val]').forEach(x=>x.addEventListener('input',()=>{draft.values[x.dataset.val]=x.value;saveDraft();updateProgress();}));
  root.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>showPhotos(f.ex[Number(b.dataset.photo)],root.querySelector('#ft-media-'+b.dataset.photo),b));root.querySelectorAll('[data-timer]').forEach(b=>b.onclick=()=>{const s=Number(b.dataset.timer);if(s)setTimer(s);else{timerStop();root.querySelector('.ft-clock').textContent='00:00';}});
  const save=root.querySelector('#ft-save');if(save)save.onclick=()=>{if(!draft.date){alert('Informe a data.');return;}let entry={nome:f.nome,musculo:f.grupo,data:draft.date,nota:draft.note,exercicios:[]};if(day===5){const min=num(draft.minutes),dist=num(draft.distance);if(min===null||min<=0||!Number.isInteger(min)||draft.distance!==''&&dist===null){alert('Informe uma duração válida e verifique a distância.');return;}entry.cardio={atividade:draft.activity,minutos:min,distancia:dist};}else{for(const x of root.querySelectorAll('[data-val]')){if(x.value!==''&&!x.checkValidity()){alert('Confira os números das séries.');x.focus();return;}}const dangling=f.ex.some((e,i)=>e.unidade==='reps'&&Array.from({length:e.series},(_,j)=>j).some(j=>num(draft.values[`${i}-${j}-w`])!==null&&!(num(draft.values[`${i}-${j}-v`])>0)));if(dangling){alert('Há uma carga preenchida sem repetições. Complete ou limpe essa série.');return;}entry.exercicios=f.ex.map((e,i)=>({nome:e.nome,unidade:e.unidade,sets:getSets(e,i)})).filter(e=>e.sets.length);if(!entry.exercicios.length){alert('Registre pelo menos uma série.');return;}const planned=f.ex.reduce((n,e)=>n+e.series,0);if(countDone()<planned&&!confirm('Algumas séries estão sem registro. Salvar treino parcial?'))return;}
  if(!persist([...log,entry]))return;draft=newDraft();saveDraft();render();alert('Registro salvo!');};history();updateHome();updateProgress();}
  render();
})();

/* Fit Evolução · Diário alimentar local / valores de referência TACO 4ª ed. */
(() => {
'use strict';
const root=document.getElementById('nutricao');if(!root)return;
const KEY='fit_evolucao_nutricao_v1';
const F=(nome,kcal,p,c,g,aliases,unidade=null)=>({nome,kcal,p,c,g,aliases,unidade});
const alimentos=[
 F('Arroz branco cozido',128,2.5,28.1,.2,['arroz','arroz branco','arroz cozido','arroz branco cozido']),
 F('Arroz integral cozido',124,2.6,25.8,1,['arroz integral','arroz integral cozido']),
 F('Arroz branco cru',358,7.2,78.8,.3,['arroz cru','arroz branco cru']),
 F('Feijão carioca cozido',76,4.8,13.6,.5,['feijao','feijao carioca','feijao cozido','feijao carioca cozido']),
 F('Feijão preto cozido',77,4.5,14,.5,['feijao preto','feijao preto cozido']),
 F('Peito de frango sem pele, grelhado',159,32,0,2.5,['frango','peito de frango','frango grelhado','peito de frango grelhado','frango sem pele grelhado']),
 F('Peito de frango sem pele, cru',119,21.5,0,3,['frango cru','peito de frango cru']),
 F('Patinho bovino sem gordura, grelhado',219,35.9,0,7.3,['patinho','patinho grelhado']),
 F('Ovo de galinha cozido',146,13.3,.6,9.5,['ovo','ovos','ovo cozido','ovos cozidos'],50),
 F('Ovo de galinha frito',240,15.6,1.2,18.6,['ovo frito','ovos fritos'],50),
 F('Pão francês',300,8,58.6,3.1,['pao','pao frances','paes franceses','paes','pao de sal'],50),
 F('Aveia em flocos crua',394,13.9,66.6,8.5,['aveia','aveia em flocos','aveia flocos','aveia crua']),
 F('Banana prata crua',98,1.3,26,.1,['banana','bananas','banana prata','bananas prata'],80),
 F('Maçã Fuji com casca',56,.3,15.2,0,['maca','macas','maca fuji','macas fuji'],130),
 F('Mamão Formosa cru',45,.8,11.6,.1,['mamao','mamao formosa']),
 F('Laranja pera crua',37,1,8.9,.1,['laranja','laranjas','laranja pera'],130),
 F('Batata-doce cozida',77,.6,18.4,.1,['batata doce','batata doce cozida']),
 F('Batata inglesa cozida',52,1.2,11.9,0,['batata','batata inglesa','batata cozida','batata inglesa cozida']),
 F('Mandioca cozida',125,.6,30.1,.3,['mandioca','aipim','macaxeira','mandioca cozida','aipim cozido','macaxeira cozida']),
 F('Cuscuz de milho cozido com sal',113,2.2,25.3,.7,['cuscuz','cuscuz de milho','cuscuz cozido']),
 F('Iogurte natural',51,4.1,1.9,3,['iogurte','iogurte natural']),
 F('Iogurte natural desnatado',41,3.8,5.8,.3,['iogurte desnatado','iogurte natural desnatado']),
 F('Queijo muçarela',330,22.6,3,25.2,['mucarela','mozarela','mussarela','queijo mucarela','queijo mussarela']),
 F('Queijo minas frescal',264,17.4,3.2,20.2,['queijo minas','queijo minas frescal']),
 F('Requeijão cremoso',257,9.6,2.4,23.4,['requeijao','requeijao cremoso']),
 F('Alface crespa crua',11,1.3,1.7,.2,['alface','alface crespa']),
 F('Tomate cru',15,1.1,3.1,.2,['tomate','tomate cru','tomates'],90),
 F('Azeite de oliva extra virgem',884,0,0,100,['azeite','azeite de oliva','azeite extra virgem']),
 F('Café, infusão 10%, sem adições',9,.7,1.5,.1,['cafe','cafe preto','cafe sem acucar']),
 F('Macarrão ao molho bolonhesa',120,4.9,22.5,.9,['macarrao bolonhesa','macarrao ao molho bolonhesa']),
 F('Baião de dois',136,6.2,20.4,3.2,['baiao de dois']),
 F('Estrogonofe de carne',173,15,3,10.8,['estrogonofe de carne','strogonoff de carne'])
];
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const pretty=d=>String(d).split('-').reverse().join('/');
const n=v=>v==null||String(v).trim()===''?null:Number(String(v).replace(',','.'));
const good=v=>v!==null&&Number.isFinite(v)&&v>=0;
const fmt=(v,d=0)=>Number(v).toLocaleString('pt-BR',{maximumFractionDigits:d});
let diary=[];try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');if(Array.isArray(a))diary=a}catch{}
let rows=[],date=today(),kind='Almoço',entryText='';
const style=document.createElement('style');style.textContent=`
#nutricao .nt-summary{background:linear-gradient(140deg,#252e1e,#171a1d);border-color:#3a462e}
#nutricao .nt-total{font-size:43px;letter-spacing:-2px;font-weight:800;color:#fff;font-variant-numeric:tabular-nums;margin:8px 0}
#nutricao .nt-total small{font-size:14px;font-weight:500;letter-spacing:0;color:#b0b4ad}
#nutricao .nt-macros{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:18px}
#nutricao .nt-macros div{border-top:2px solid #bef264;background:#14161480;padding:12px 7px;border-radius:9px}
#nutricao .nt-macros div:nth-child(2){border-color:#76bcff} #nutricao .nt-macros div:nth-child(3){border-color:#e9b36e}
#nutricao .nt-macros strong{display:block;font-size:18px;margin-top:4px}
#nutricao .nt-label{display:block;color:#aaaeb8;font-size:12px;margin:12px 0 6px}
#nutricao input,#nutricao select,#nutricao textarea{box-sizing:border-box;font:inherit;font-size:16px;width:100%;min-width:0;border:1px solid #373940;background:#101114;color:#f5f5f5;border-radius:12px;padding:12px;color-scheme:dark}
#nutricao input:focus,#nutricao textarea:focus,#nutricao select:focus{outline:1px solid #bef264;border-color:#bef264}
#nutricao textarea{line-height:1.5;resize:vertical} #nutricao .nt-row{display:grid;grid-template-columns:1fr 1fr;gap:9px}
#nutricao .nt-btn{font-size:12px;font-weight:650;color:#bef264;border:1px solid #313e2b;border-radius:10px;padding:10px 12px;background:#232a1e;cursor:pointer}
#nutricao .nt-item{border:1px solid #36383f;border-radius:14px;margin:10px 0;padding:13px;background:#131518}
#nutricao .nt-item-title{display:flex;align-items:center;justify-content:space-between;gap:10px}
#nutricao .nt-item-title h3{font-size:15px;margin:0;overflow-wrap:anywhere}
#nutricao .nt-remove{border:none;background:none;color:#ffa6a6;font-size:12px;padding:8px;cursor:pointer}
#nutricao .nt-est{color:#bef264;font-size:13px;font-weight:700;margin-top:8px}
#nutricao .nt-warning{color:#f0c879;font-size:12px;margin-top:8px}
#nutricao .nt-header{display:flex;justify-content:space-between;align-items:center;margin:24px 0 14px;gap:8px}
#nutricao .nt-header h2{margin:0} #nutricao .nt-caption{font-size:11px;color:#a0a4aa;margin:15px 0}
#nutricao .nt-caption a{color:#bef264} #nutricao .nt-history-row{display:flex;justify-content:space-between;gap:8px;align-items:start} #nutricao .nt-history-row strong{color:#bef264;white-space:nowrap}
`;document.head.append(style);
const aliases=new Map();alimentos.forEach((a,i)=>[a.nome,...a.aliases].forEach(x=>aliases.set(norm(x),i)));
function parse(text){
 const parts=text.replace(/^\s*(?:hoje\s+)?(?:eu\s+)?(?:comi|consumi|almocei)\s*:?\s*/i,'').split(/[\n;]+|,(?!\d)|\s+e\s+(?=\d)/i).map(x=>x.trim()).filter(Boolean);
 return parts.map(raw=>{
  let label=raw,qty=null,unit='',m=raw.match(/^\s*(\d+(?:[.,]\d+)?)\s*(kg|gramas?|g|mililitros?|ml|unidades?|un|und)?\s*(?:de\s+)?(.+)$/i);
  if(m){qty=n(m[1]);unit=(m[2]||'un').toLowerCase();label=m[3].trim();}else{m=raw.match(/^(.+?)\s+(\d+(?:[.,]\d+)?)\s*(kg|gramas?|g|mililitros?|ml|unidades?|un|und)\s*$/i);if(m){label=m[1].trim();qty=n(m[2]);unit=m[3].toLowerCase();}}
  const idx=aliases.get(norm(label));const food=idx===undefined?null:alimentos[idx];let grams='',note='';
  if(qty!==null&&qty>0){if(unit==='kg')grams=qty*1000;else if(unit==='g'||unit.startsWith('grama'))grams=qty;else if((unit==='ml'||unit.startsWith('mililitro'))&&food?.nome.startsWith('Café')){grams=qty;note='Volume aproximado convertido em gramas.';}else if((unit==='ml'||unit.startsWith('mililitro'))){note='Informe o peso em gramas ou use o valor do rótulo.';}else if(food?.unidade){grams=qty*food.unidade;note='Peso por unidade aproximado; ajuste se souber o real.';}else{note='Informe o peso real da porção.';}}
  else note='Informe o peso da porção.';
  return {raw,label,idx:idx??-1,grams:grams===''?'':String(grams),note,manual:false,kcal:'',p:'',c:'',g:''};
 });
}
function calc(r){
 if(r.manual){const k=n(r.kcal),p=n(r.p),c=n(r.c),g=n(r.g);if(!good(k)||[p,c,g].some(x=>x!==null&&!good(x)))return null;return {nome:r.label||r.raw,grams:null,kcal:k,p,c,g,source:'Rótulo / informado manualmente'};}
 const f=alimentos[r.idx],q=n(r.grams);if(!f||!good(q)||q===0)return null;return {nome:f.nome,grams:q,kcal:f.kcal*q/100,p:f.p*q/100,c:f.c*q/100,g:f.g*q/100,source:'TACO, 4ª ed.'};
}
function totals(list){const t={kcal:0,p:0,c:0,g:0,partial:false};for(const v of list){t.kcal+=v.kcal;for(const k of ['p','c','g']){if(v[k]===null||!Number.isFinite(v[k]))t.partial=true;else t[k]+=v[k];}}return t;}
function save(next){try{localStorage.setItem(KEY,JSON.stringify(next));diary=next;return true;}catch{alert('Não foi possível salvar neste aparelho.');return false;}}
function dayFoods(d){return diary.filter(m=>m.date===d).flatMap(m=>m.items||[]);}
function home(){const v=document.querySelectorAll('#inicio .value')[1];if(v)v.textContent=fmt(totals(dayFoods(today())).kcal);}
function summary(){const t=totals(dayFoods(date));root.querySelector('#nt-total').textContent=fmt(t.kcal);for(const k of ['p','c','g'])root.querySelector('#nt-'+k).textContent=fmt(t[k],1)+' g'+(t.partial?'*':'');root.querySelector('#nt-partial').textContent=t.partial?'* Macronutrientes parciais: há itens sem dados completos.':'';home();}
function history(){
 const dst=root.querySelector('#nt-history');dst.replaceChildren();const meals=diary.map((m,i)=>({m,i})).filter(x=>x.m.date===date).reverse();
 if(!meals.length){const p=document.createElement('p');p.textContent='Nenhuma refeição registrada nesta data.';dst.append(p);}
 meals.forEach(({m,i})=>{const card=document.createElement('div');card.className='card';const header=document.createElement('div');header.className='nt-history-row';const h=document.createElement('h3');h.textContent=m.kind;const t=document.createElement('strong');t.textContent=fmt(totals(m.items).kcal)+' kcal';header.append(h,t);card.append(header);m.items.forEach(x=>{const p=document.createElement('p');p.textContent=x.nome+(x.grams!==null?' · '+fmt(x.grams,1)+' g':'')+' · '+fmt(x.kcal)+' kcal';card.append(p);});const b=document.createElement('button');b.className='nt-remove';b.textContent='Excluir refeição';b.onclick=()=>{if(confirm('Excluir este registro?')&&save(diary.filter((_,j)=>i!==j))){summary();history();}};card.append(b);dst.append(card);});
}
function showRows(){
 const box=root.querySelector('#nt-review');box.innerHTML='';
 if(!rows.length){root.querySelector('#nt-save').hidden=true;root.querySelector('#nt-preview').textContent='';return;}
 root.querySelector('#nt-save').hidden=false;
 rows.forEach((r,i)=>{const div=document.createElement('div');div.className='nt-item';const options=alimentos.map((f,j)=>'<option value="'+j+'" '+(r.idx===j?'selected':'')+'>'+esc(f.nome)+'</option>').join('');
 div.innerHTML='<div class="nt-item-title"><h3>'+esc(r.raw)+'</h3><button type="button" class="nt-remove" data-remove="'+i+'">Remover</button></div><label class="nt-label">Referência</label><select data-food="'+i+'"><option value="-1">Selecionar alimento</option>'+options+'<option value="manual" '+(r.manual?'selected':'')+'>Informar valores do rótulo</option></select>'+
 (r.manual?'<label class="nt-label">Nome do alimento</label><input data-field="'+i+':label" value="'+esc(r.label)+'"><label class="nt-label">Calorias da porção (kcal)</label><input data-field="'+i+':kcal" type="number" min="0" step="any" value="'+esc(r.kcal)+'"><div class="nt-row"><div><label class="nt-label">Proteína (g, opcional)</label><input data-field="'+i+':p" type="number" min="0" step="any" value="'+esc(r.p)+'"></div><div><label class="nt-label">Carboidrato (g, opcional)</label><input data-field="'+i+':c" type="number" min="0" step="any" value="'+esc(r.c)+'"></div></div><label class="nt-label">Gordura (g, opcional)</label><input data-field="'+i+':g" type="number" min="0" step="any" value="'+esc(r.g)+'">':'<label class="nt-label">Peso comestível (g)</label><input data-field="'+i+':grams" type="number" min="0.1" step="any" value="'+esc(r.grams)+'">'+(r.note?'<p class="nt-warning">'+esc(r.note)+'</p>':'')+(r.idx<0?'<p class="nt-warning">Alimento não reconhecido. Selecione uma referência ou informe o rótulo.</p>':''))+'<p class="nt-est" id="nt-est-'+i+'"></p>';
 box.append(div);});
 box.querySelectorAll('[data-food]').forEach(x=>x.onchange=()=>{const r=rows[Number(x.dataset.food)];r.manual=x.value==='manual';r.idx=r.manual?-1:Number(x.value);showRows();});
 box.querySelectorAll('[data-remove]').forEach(x=>x.onclick=()=>{rows.splice(Number(x.dataset.remove),1);showRows();});
 box.querySelectorAll('[data-field]').forEach(x=>x.oninput=()=>{const [i,key]=x.dataset.field.split(':');rows[Number(i)][key]=x.value;preview();});preview();
}
function preview(){const values=rows.map(calc);values.forEach((x,i)=>{const el=root.querySelector('#nt-est-'+i);if(el)el.textContent=x?fmt(x.kcal)+' kcal estimadas':'Aguardando dados da porção';});const valid=values.filter(Boolean);root.querySelector('#nt-preview').textContent=valid.length?fmt(totals(valid).kcal)+' kcal'+(valid.length!==rows.length?' (subtotal; faltam itens)':' estimadas na refeição'):'';}
root.innerHTML=`<h2>Diário alimentar</h2><div class="card nt-summary"><p>Consumo registrado na data</p><div class="nt-total"><span id="nt-total">0</span> <small>kcal</small></div><div class="nt-macros"><div><p>Proteínas</p><strong id="nt-p">0 g</strong></div><div><p>Carboidratos</p><strong id="nt-c">0 g</strong></div><div><p>Gorduras</p><strong id="nt-g">0 g</strong></div></div><p id="nt-partial" class="nt-caption"></p></div><div class="card"><h3>Registrar refeição</h3><div class="nt-row"><div><label class="nt-label" for="nt-date">Data</label><input id="nt-date" type="date" value="${date}"></div><div><label class="nt-label" for="nt-kind">Refeição</label><select id="nt-kind"><option>Café da manhã</option><option>Lanche</option><option selected>Almoço</option><option>Jantar</option><option>Ceia</option><option>Outra</option></select></div></div><label class="nt-label" for="nt-text">O que você comeu?</label><textarea id="nt-text" rows="5" placeholder="150 g de arroz&#10;100 g de feijão&#10;120 g de frango grelhado&#10;1 banana"></textarea><p class="nt-caption">Escreva um alimento por linha com a quantidade. Use o peso já preparado, quando for o caso.</p><button type="button" class="action" id="nt-analyze">Calcular refeição</button><div id="nt-review"></div><div class="nt-header"><p id="nt-preview" class="nt-est"></p><button type="button" class="nt-btn" id="nt-manual">+ Adicionar item</button></div><button type="button" class="action" id="nt-save" hidden>Salvar refeição</button></div><div class="nt-header"><h2>Histórico do dia</h2><p id="nt-day"></p></div><div id="nt-history"></div><p class="nt-caption">Estimativas de composição baseadas na <a href="https://nepa.unicamp.br/wp-content/uploads/sites/27/2023/10/taco_4_edicao_ampliada_e_revisada.pdf" target="_blank" rel="noopener noreferrer">TACO — NEPA/Unicamp, 4ª edição</a>. Valores variam conforme preparo, porção e marcas. Inclua óleo, molhos e ingredientes extras separadamente. Os registros são locais, sem sincronização.</p>`;
const changeDate=()=>{const v=root.querySelector('#nt-date').value;if(v){date=v;root.querySelector('#nt-day').textContent=pretty(date);summary();history();}};
root.querySelector('#nt-date').onchange=changeDate;root.querySelector('#nt-kind').onchange=e=>{kind=e.target.value;};
root.querySelector('#nt-text').oninput=e=>{entryText=e.target.value;};
root.querySelector('#nt-analyze').onclick=()=>{if(!entryText.trim()){alert('Escreva os alimentos ou adicione um item manual.');return;}if(rows.length&&!confirm('Recalcular e substituir os itens da revisão?'))return;rows=parse(entryText);showRows();};
root.querySelector('#nt-manual').onclick=()=>{rows.push({raw:'Novo alimento',label:'',idx:-1,grams:'',note:'',manual:true,kcal:'',p:'',c:'',g:''});showRows();};
root.querySelector('#nt-save').onclick=()=>{if(!root.querySelector('#nt-date').value){alert('Informe a data.');return;}const items=rows.map(calc);if(!items.length||items.some(x=>!x)){alert('Confira as quantidades e os alimentos não reconhecidos.');return;}if(!save([...diary,{date,kind,items,createdAt:Date.now()}]))return;rows=[];entryText='';root.querySelector('#nt-text').value='';showRows();summary();history();alert('Refeição registrada!');};
root.querySelector('#nt-day').textContent=pretty(date);summary();history();
})();

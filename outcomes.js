(function(){
var B=window.BCA,P=document.body.getAttribute('data-page'),E=B.esc;
var MET=[['elec','Electricity','kWh',-1],['heat','Heating (gas or other)','kWh',-1],['water','Water','m\u00B3',-1],['waste','General waste','kg',-1],['rec','Recycling','kg',1],['walk','Pupils walking, cycling or scooting','%',1]];
function met(k){for(var i=0;i<MET.length;i++)if(MET[i][0]===k)return MET[i];return null;}
function ymd(){return new Date().toISOString().slice(0,10);}
if(P==='plan'){
var rd=B.store('bca_readings')||[],pr=B.store('bca_props')||[],tg=B.store('bca_target');
var oc=document.getElementById('outcomes');
oc.innerHTML='<div class="box bm"><span class="bmtag">Business manager</span><h3>Outcomes: are things actually improving?</h3><p class="note" style="margin-bottom:10px">Lessons taught show effort. These readings show results. The first reading for each measure is the baseline.</p>'+
'<label for="otg">Energy reduction target (%), agreed with the business manager</label><input id="otg" type="number" min="0" max="100" step="1" placeholder="Leave empty until agreed" style="max-width:280px" value="'+(tg==null?'':E(tg))+'">'+
'<form id="oform" style="margin-top:14px"><div style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:12px"><div><label for="om">Measure</label><select id="om">'+MET.map(function(x){return '<option value="'+x[0]+'">'+x[1]+' ('+x[2]+')</option>';}).join('')+'</select></div><div><label for="od">Date or month</label><input id="od" type="date" value="'+ymd()+'"></div><div><label for="ov">Value</label><input id="ov" type="number" min="0" step="any"></div></div><div class="ctas"><button class="btn" type="submit">Add reading</button></div><div class="msg" id="omsg" role="status"></div></form>'+
'<div id="osum" style="margin-top:16px"></div><details style="margin-top:14px"><summary><b>All readings</b></summary><div id="olist"></div></details></div>';
function sum(){var h='<table class="t"><thead><tr><th>Measure</th><th>Baseline</th><th>Latest</th><th>Change</th><th>Readings</th></tr></thead><tbody>',any=false;
MET.forEach(function(x){var r=rd.filter(function(e){return e.m===x[0];}).sort(function(a,b){return a.d<b.d?-1:1;});if(!r.length)return;any=true;var b0=r[0].v,l=r[r.length-1].v,ch=(r.length>1&&b0>0)?Math.round((l-b0)/b0*1000)/10:null,t='\u2014';
if(ch!==null){t=(ch>0?'+':'')+ch+'%';if(x[3]===-1&&(x[0]==='elec'||x[0]==='heat')&&tg!=null&&tg!==''){t+=(ch<=-tg)?' (target met)':' (target: \u2212'+tg+'%)';}}
h+='<tr><td>'+E(x[1])+'</td><td>'+b0+' '+x[2]+'</td><td>'+l+' '+x[2]+'</td><td>'+t+'</td><td>'+r.length+'</td></tr>';});
document.getElementById('osum').innerHTML=any?h+'</tbody></table>':'<p class="note">No readings yet. Add the first one to set a baseline.</p>';
document.getElementById('olist').innerHTML=rd.length?'<table class="t" style="margin-top:8px"><tbody>'+rd.slice().sort(function(a,b){return a.d<b.d?1:-1;}).map(function(e){var x=met(e.m);return '<tr><td>'+E(e.d)+'</td><td>'+E(x?x[1]:e.m)+'</td><td>'+e.v+' '+(x?x[2]:'')+'</td><td class="noprint"><button class="btn small ghost" data-rd="'+e.id+'">Delete</button></td></tr>';}).join('')+'</tbody></table>':'';
Array.prototype.forEach.call(document.querySelectorAll('[data-rd]'),function(b){b.onclick=function(){if(!confirm('Delete this reading?'))return;rd=rd.filter(function(e){return String(e.id)!==b.getAttribute('data-rd');});B.store('bca_readings',rd);sum();};});}
document.getElementById('otg').oninput=function(){tg=this.value===''?null:+this.value;B.store('bca_target',tg);sum();};
document.getElementById('oform').onsubmit=function(e){e.preventDefault();var v=document.getElementById('ov').value,d=document.getElementById('od').value,msg=document.getElementById('omsg');
if(v===''||isNaN(+v)||+v<0){msg.textContent='Enter a value of 0 or more.';return;}if(!d){msg.textContent='Choose a date.';return;}
rd.push({id:Date.now(),m:document.getElementById('om').value,d:d,v:+v});B.store('bca_readings',rd);document.getElementById('ov').value='';msg.textContent='Added.';sum();};
sum();
var pb=document.getElementById('proposals');
pb.innerHTML='<div class="box"><h3>Pupil proposals and responses</h3><p class="note" style="margin-bottom:10px">Every Action project ends with a decision. Record what pupils asked for and the answer they got, including a \u201Cnot yet\u201D with the reason.</p><form id="pform"><label for="pt">What did pupils propose?</label><input id="pt" maxlength="140"><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><div><label for="pc">Class</label><select id="pc">'+['y1','y2','y3','y4','y5','y6'].map(function(y){return '<option>'+B.YL[y]+'</option>';}).join('')+'</select></div><div><label for="pw">Decision-maker</label><input id="pw" maxlength="60" placeholder="e.g. SLT, business manager"></div></div><div class="ctas"><button class="btn" type="submit">Add proposal</button></div><div class="msg" id="pmsg" role="status"></div></form><div id="plist"></div></div>';
function pl(){document.getElementById('plist').innerHTML=pr.length?pr.map(function(x,i){return '<div class="crit" style="display:block"><b>'+E(x.t)+'</b> <span class="note">('+E(x.c)+(x.w?' \u2192 '+E(x.w):'')+', '+E(x.d)+')</span><div style="display:grid;grid-template-columns:150px 1fr auto;gap:10px;margin-top:8px" class="noprint"><select data-ps="'+i+'">'+['Waiting','Yes','Not yet'].map(function(o){return '<option'+(x.s===o?' selected':'')+'>'+o+'</option>';}).join('')+'</select><input data-pr="'+i+'" maxlength="200" placeholder="Response and reason" value="'+E(x.r||'')+'"><button class="btn small ghost" data-pd="'+i+'">Delete</button></div><p class="note" style="display:none">'+E(x.s)+(x.r?': '+E(x.r):'')+'</p></div>';}).join(''):'<p class="note">No proposals recorded yet.</p>';
Array.prototype.forEach.call(document.querySelectorAll('[data-ps]'),function(el){el.onchange=function(){pr[+el.getAttribute('data-ps')].s=el.value;B.store('bca_props',pr);};});
Array.prototype.forEach.call(document.querySelectorAll('[data-pr]'),function(el){el.oninput=function(){pr[+el.getAttribute('data-pr')].r=el.value;B.store('bca_props',pr);};});
Array.prototype.forEach.call(document.querySelectorAll('[data-pd]'),function(el){el.onclick=function(){if(!confirm('Delete this proposal?'))return;pr.splice(+el.getAttribute('data-pd'),1);B.store('bca_props',pr);pl();};});}
document.getElementById('pform').onsubmit=function(e){e.preventDefault();var t=document.getElementById('pt').value.trim(),msg=document.getElementById('pmsg');if(!t){msg.textContent='Write what pupils proposed.';return;}
pr.push({t:t,c:document.getElementById('pc').value,w:document.getElementById('pw').value.trim(),d:ymd(),s:'Waiting',r:''});B.store('bca_props',pr);document.getElementById('pt').value='';msg.textContent='Added.';pl();};
pl();}
if(P==='log'){
var fl=B.store('bca_findings')||[];document.getElementById('ftotal').textContent=fl.length;
document.getElementById('fbody').innerHTML=fl.length?fl.slice().reverse().map(function(f){var x=B.byId(f.mission);return '<tr><td>'+E(f.date)+'</td><td>'+E(f.cls)+'</td><td>'+E(f.label)+'</td><td><b>'+f.value+'</b></td><td>'+(x?E(x.title):'')+'</td></tr>';}).join(''):'<tr><td colspan="5">No findings yet.</td></tr>';}
if(P==='home'){var pr2=(B.store('bca_props')||[]).filter(function(x){return x.s!=='Waiting';}),ys=document.getElementById('ysd');
if(pr2.length&&ys){ys.style.display='block';document.getElementById('ysdl').innerHTML=pr2.slice(-4).reverse().map(function(x){return '<div class="step"><h3>'+E(x.c)+' asked for</h3><p>'+E(x.t)+'</p><p><b>'+(x.s==='Yes'?'Yes!':'Not yet.')+'</b> '+E(x.r||'')+'</p></div>';}).join('');}}
})();

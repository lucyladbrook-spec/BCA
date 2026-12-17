(function(){
var B=window.BCA,M=window.CLIMATE_MISSIONS,P=document.body.getAttribute('data-page');
var DATA={'y4-energy':'Things in our classroom that use electricity','y4-waste':'Bins we found in our classroom and corridor','y4-travel':'Children in our class who walk, cycle or scoot to school','y4-action':'Taps we found in our school','y5-travel':'Children in our class who come to school by car','y6-energy':'Lights left on in empty rooms we checked'};
function spk(t){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.9;speechSynthesis.speak(u);}catch(e){}}
if(P==='mission'){
var id=B.qs('id'),l=B.byId(id),m=M[id],app=document.getElementById('app');
if(!l||!m){app.innerHTML='<div class="wrap" style="padding:60px 24px"><h1 class="display" style="font-size:40px">Mission not found</h1><p>Ask your teacher to scan the code again.</p></div>';return;}
document.title='Mission: '+l.title;
var s=l.strand,bg=s.capstone?'#111':s.color,fg=s.capstone?'#FFD83D':'#111',done=[false,false,false],pledged=false,finding='';
function view(){
var all=done[0]&&done[1]&&done[2];
var h='<div class="mhero" style="background:'+bg+';color:'+fg+'"><div class="wrap"><span class="kicker">Mission · '+B.YL[l.year]+' · '+B.esc(s.name)+'</span><h1>'+B.esc(l.title)+'</h1><p class="hand" style="font-size:30px;line-height:1.1">'+B.esc(l.question)+'</p><button class="btn ghost big" id="say" style="margin-top:14px">🔊 Read to me</button></div></div><div class="wrap" style="padding:26px 24px 60px;max-width:760px">';
m.slice(0,3).forEach(function(t,i){h+='<button class="mstep'+(done[i]?' on':'')+'" data-i="'+i+'" aria-pressed="'+done[i]+'"><span class="mc">'+(done[i]?'✔':(i+1))+'</span><span>'+B.esc(t)+'</span></button>';});
if(all&&DATA[id]){h+='<div class="mpledge" style="background:#7CC7E8"><div class="hand" style="font-size:30px">Our finding</div><label for="fnd" style="text-transform:none;letter-spacing:0;font-size:20px">'+B.esc(DATA[id])+'</label><input id="fnd" class="big" type="number" inputmode="numeric" min="0" max="999" step="1" value="'+B.esc(finding)+'" placeholder="Type a number"><p class="note" style="color:#111">Agree the number with your class first.</p></div>';}
if(all){h+='<div class="mpledge"><div class="hand" style="font-size:30px">My pledge</div><p style="font-size:24px;font-weight:700;margin:6px 0 14px">'+B.esc(m[3])+'</p><button class="btn big'+(pledged?'':' ghost')+'" id="pl">'+(pledged?'✔ I promise!':'I promise!')+'</button></div>';}
if(all&&pledged){h+='<label for="mcls" style="margin-top:22px">Which class are you in?</label><select id="mcls" class="big">'+['y1','y2','y3','y4','y5','y6'].map(function(y){return '<option'+(y===l.year?' selected':'')+'>'+B.YL[y]+'</option>';}).join('')+'</select><button class="btn big" id="fin" style="margin-top:16px;width:100%">Mission complete!</button>';}
h+='</div>';app.innerHTML=h;
document.getElementById('say').onclick=function(){spk(l.title+'. '+l.question+' '+m.slice(0,3).map(function(t,i){return 'Step '+(i+1)+'. '+t;}).join(' ')+' My pledge. '+m[3]);};
Array.prototype.forEach.call(app.querySelectorAll('.mstep'),function(b){b.onclick=function(){var i=+b.getAttribute('data-i');done[i]=!done[i];if(!(done[0]&&done[1]&&done[2]))pledged=false;view();};});
var fe=document.getElementById('fnd');if(fe)fe.oninput=function(){finding=fe.value;};
var pl=document.getElementById('pl');if(pl)pl.onclick=function(){pledged=!pledged;view();};
var fin=document.getElementById('fin');if(fin)fin.onclick=function(){var log=B.store('bca_missions')||[];log.push({id:Date.now(),mission:id,date:new Date().toISOString().slice(0,10),cls:document.getElementById('mcls').value});var ok=B.store('bca_missions',log);if(DATA[id]&&finding!==''&&!isNaN(+finding)&&+finding>=0){var fl=B.store('bca_findings')||[];fl.push({mission:id,label:DATA[id],value:+finding,cls:document.getElementById('mcls').value,date:new Date().toISOString().slice(0,10)});B.store('bca_findings',fl);}celebrate(ok);};
}
function celebrate(ok){app.innerHTML='<div class="mhero" style="background:var(--yellow);color:#111;text-align:center;padding:70px 0"><div class="wrap"><div style="font-size:90px">⭐</div><h1 style="font-family:Bowlby One SC,sans-serif;font-size:clamp(40px,9vw,80px);line-height:1">Mission complete!</h1><p class="hand" style="font-size:34px">Small hands. Real change.</p><p style="font-size:22px;font-weight:700;max-width:22em;margin:14px auto">Tell someone at home: \u201C'+B.esc(m[3])+'\u201D</p>'+(ok?'':'<p style="font-weight:700">This iPad could not save your mission, but well done anyway.</p>')+'<button class="btn big" id="nx" style="margin-top:22px">Next child</button></div></div>';document.getElementById('nx').onclick=function(){done=[false,false,false];pledged=false;finding='';view();window.scrollTo(0,0);};}
view();}

if(P==='qr'){
var base=B.store('bca_base')||'',bi=document.getElementById('qbase'),qy=document.getElementById('qyear'),qs_=document.getElementById('qstrand');
bi.value=base;
['y1','y2','y3','y4','y5','y6'].forEach(function(y){var o=document.createElement('option');o.value=y;o.textContent=B.YL[y];qy.appendChild(o);});
B.STR.forEach(function(s){var o=document.createElement('option');o.value=s.id;o.textContent=s.name;qs_.appendChild(o);});
function norm(u){u=(u||'').trim();if(u&&!/\/$/.test(u))u+='/';return u;}
function draw(){var b=norm(bi.value),w=document.getElementById('qwarn');
if(!b||/^file:/.test(b)||/claude\.ai/.test(b)){w.style.display='block';w.textContent=!b?'Enter the web address where the site will be hosted. QR codes can only work once the site is on the internet or the school network.':(/^file:/.test(b)?'This address only works on this computer, so children’s iPads cannot open it. Enter the web address where the site will be hosted.':'This is a private preview address. Children’s iPads will not be able to open it. Enter the address of the hosted school site.');}else w.style.display='none';
var list=B.LS.filter(function(x){return (!qy.value||x.year===qy.value)&&(!qs_.value||x.strand.id===qs_.value);});
document.getElementById('qcards').innerHTML=list.map(function(x){var url=(b||'https://your-site/')+'mission.html#'+x.id,q=qrcode(0,'M');q.addData(url);q.make();var c=x.strand.capstone;
return '<div class="qcard"><div class="qband" style="background:'+(c?'#111':x.strand.color)+';color:'+(c?'#FFD83D':'#111')+'">'+B.YL[x.year]+' · '+B.esc(x.strand.name)+'</div><div class="qbody"><div class="qt">Mission: '+B.esc(x.title)+'</div><div class="qr">'+q.createSvgTag({cellSize:4,margin:8,scalable:true})+'</div><div class="qs">Scan with the iPad camera</div><div class="qu">'+B.esc(url)+'</div></div></div>';}).join('');
document.getElementById('qcount').textContent=list.length+' cards';}
bi.oninput=function(){B.store('bca_base',bi.value);draw();};qy.onchange=draw;qs_.onchange=draw;
document.getElementById('qprint').onclick=function(){try{window.print();}catch(e){}};
draw();}

if(P==='year'){
var y=(B.qs('id')||'y1');if(!B.YL[y])y='y1';
var SLOT={energy:'a Science slot, or PSHE/citizenship time',waste:'PSHE/citizenship time, or DT/art',travel:'a Geography slot, or maths data handling',nature:'a Science or Geography slot',climate:'a Geography or Science slot',action:'PSHE/citizenship time'};
var d=B.doneIds();
document.getElementById('ysel').innerHTML=['y1','y2','y3','y4','y5','y6'].map(function(k){return '<a class="chip'+(k===y?' on':'')+'" href="year.html#'+k+'">'+B.YL[k]+'</a>';}).join('');
var ls=B.LS.filter(function(x){return x.year===y;}),ex=ls.filter(function(x){return x.status==='existing';}),nw=ls.filter(function(x){return x.status==='new';});
document.title=B.YL[y]+' \u2014 Bengeo Climate Action';
document.getElementById('ytitle').textContent=B.YL[y];var T=(window.CLIMATE_DATA.years||{})[y];if(T){var th=document.createElement('p');th.className='hero-lead';th.style.margin='0 0 8px';th.innerHTML='<b>This year\'s big question: '+B.esc(T.theme)+'.</b> <span class="hand" style="font-family:Caveat,cursive;font-size:24px">'+B.esc(T.question)+'</span>';var ys=document.getElementById('ysum');ys.parentNode.insertBefore(th,ys);}
document.getElementById('ysum').innerHTML='<b>'+ex.length+' of '+ls.length+'</b> lessons fit into units you already teach. <b>'+nw.length+'</b> '+(nw.length===1?'is an additional lesson':'are additional lessons')+' to fit into the timetable.';
function card(x,isNew){var st=x.strand,bg=st.capstone?'#111':st.color;
return '<div class="ycard" style="border-left-color:'+bg+'"><div class="yh"><span class="pill" style="background:'+bg+';color:'+(st.capstone?'#FFD83D':'#111')+'">'+B.esc(st.name)+'</span>'+(d[x.id]?'<span class="pill ex">Taught</span>':'')+'</div><h3>'+B.esc(x.title)+'</h3><p class="hand" style="font-size:22px;line-height:1.15">'+B.esc(x.question)+'</p>'+
(isNew?'<p><b>Suggested slot:</b> '+SLOT[st.id]+'.</p><p class="note">No existing unit to attach this to. It needs writing, ideally with your year group team.</p>':'<p><b>Teach within:</b> '+B.esc(x.buildsOn)+'.</p><p class="note">Add it as an extension to the unit, or use it as a one-off lesson inside it.</p>')+
'<div class="ctas" style="margin-top:10px"><a class="btn small" href="lesson.html#'+x.id+'">Lesson page</a><a class="btn small ghost" href="mission.html#'+x.id+'">Pupil mission</a></div></div>';}
document.getElementById('yex').innerHTML=ex.map(function(x){return card(x,false);}).join('');
document.getElementById('ynw').innerHTML=nw.length?nw.map(function(x){return card(x,true);}).join(''):'<p>No additional lessons for this year group.</p>';
document.getElementById('yexn').textContent=ex.length;document.getElementById('ynwn').textContent=nw.length;
document.getElementById('yprint').onclick=function(){try{window.print();}catch(e){}};
window.addEventListener('hashchange',function(){location.reload();});}
})();

/* The front page uses the real chicks, the real map and the real order from the sample */
(function(){
 var N=window.Nextlings,$=function(q){return document.querySelector(q)},all=function(q){return Array.prototype.slice.call(document.querySelectorAll(q))};
 var S=N.sample,name=function(id){return S.agents.filter(function(a){return a.id===id})[0].name};
 all('[data-logo]').forEach(function(e){e.innerHTML=N.logo});
 all('[data-chick]').forEach(function(e){N.AgentSticker(e,e.dataset.chick,+e.dataset.size)});
 N.GlyphGround($('[data-ground]'));
 $('#brood').innerHTML=S.agents.map(function(a){return '<li><i></i><b>'+a.name+'</b><span>'+a.job+'</span></li>'}).join('');
 all('#brood i').forEach(function(e,i){N.AgentSticker(e,S.agents[i].id,132)});
 N.Workspace($('#map'));

 /* the order: answer what comes first, ask the app again, until nothing is left */
 var p=JSON.parse(JSON.stringify(S)),steps=[],n;
 while((n=N.next(p)).now&&steps.length<9){
  var t=n.now.task,text=N.nextText(p,n.now),st=N.statuses(p)[t.id];
  steps.push({id:t.id,ask:!!t.ask&&!t.ask.answer,by:t.by,title:text.title,why:text.why,tag:{stuck:'Stuck',needs:'Needs you'}[st]||'Done',say:t.stuck?t.stuck.why:t.ask?t.ask.q:t.say});
  if(t.stuck&&!t.stuck.answer)t.stuck.answer='fix';else if(t.ask&&!t.ask.answer)t.ask.answer='yes';else t.checked=t.viewed=true;
 }
 var free=n.close.length,q=steps.filter(function(s){return s.ask})[0];
 if(q){N.SpeechBubble($('#say'),q.id);$('#say').dataset.task=q.id}
 /* two chats that need nothing: one is busy, one waits for other work */
 var st0=N.statuses(S),rest=['doing','future'].map(function(k){var t=S.tasks.filter(function(t){return st0[t.id]===k})[0];return{by:t.by,tag:k==='doing'?'Working on it':'Waiting',say:t.say}});
 var chats=steps.concat(rest),pile=$('#pile'),at=-1;
 pile.innerHTML=chats.map(function(){return '<li class="chat"><i></i><div><b></b><span class="sk-tag"></span><p></p></div></li>'}).join('');
 all('.chat').forEach(function(e,i){N.AgentSticker(e.querySelector('i'),chats[i].by,54);e.querySelector('b').textContent=name(chats[i].by);e.querySelector('.sk-tag').textContent=chats[i].tag;e.querySelector('p').textContent=chats[i].say});
 /* where the chats lie before anyone sorts them: [across, down, turn, on top] */
 var MESS=[[.03,.4,-5,3],[.98,.27,4,5],[.12,.98,3,4],[.93,.76,-4,6],[.1,.02,3,1],[1,-.02,-3,2]];
 function show(){
  var W=pile.clientWidth,H=pile.clientHeight,items=all('.chat'),y=0;
  items.forEach(function(e,i){
   var talks=i<steps.length,c='chat',x,d,r=0,z;
   if(at<0){x=(W-e.offsetWidth)*MESS[i][0];d=(H-e.offsetHeight-14)*MESS[i][1];r=MESS[i][2];z=MESS[i][3]}
   else if(talks&&i<at){c+=' gone';x=W*.5;d=-30;z=9}
   else if(talks&&i===at){c+=' now';x=0;d=0;z=7}
   else{c+=talks?' row later':' row quiet';x=0;d=y;z=1}
   e.className=c;if(at>=0&&c.indexOf('gone')<0)y+=e.offsetHeight+(c.indexOf('now')>0?26:10);e.style.zIndex=z;e.style.transform='translate('+Math.round(x)+'px,'+Math.round(d)+'px) rotate('+r+'deg)';e.setAttribute('aria-hidden',c.indexOf('gone')>-1);
  });
  var s=steps[at],h=$('.chief h2'),w=$('.chief p'),b=$('#next');
  if(at<0){h.textContent='Six chats, one project';w.textContent='Four of them need you. I’ll show you what comes next.';b.textContent='What’s next?'}
  else if(s){h.textContent=s.title;w.textContent=s.why;b.textContent='Done. Next?'}
  else{h.textContent='Nothing needs you right now';w.textContent=name(rest[0].by)+' is still working and '+name(rest[1].by)+' is waiting. You can close the chats of '+free+' finished tasks.';b.textContent='Start again'}
 }
 $('#next').addEventListener('click',function(){at=at>=steps.length?-1:at+1;show()});
 show();pile.classList.add('ready');document.fonts&&document.fonts.ready.then(show);window.addEventListener('resize',show);
})();

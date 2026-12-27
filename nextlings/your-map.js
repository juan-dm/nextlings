/* Your own map. On the website you copy a message, and can paste what your AI wrote.
   Inside a project folder (live.js) it follows the map file that your AI keeps up to date. Everything stays in this browser */
(function(){
 var N=window.Nextlings,whole=function(){return R.people(chats,N.sample.agents)},
 R=window.NextlingsReader,KEY='nextlings:your-chats',MAP='your-map',page=document.getElementById('page'),chats=[],kept=true,
 /* set by live.js when this page runs inside a project folder. Each project then has its own place in this browser */
 L=window.NextlingsLive,BASE=L?L.base:location.href.replace(/[^\/]*$/,'').replace(/[?#].*$/,''),
 /* the map file: wait (there is none yet), ok, or bad (I cannot read it) */
 state='',screen=null,bad=0;
 if(L){var h=0;location.pathname.split('').forEach(function(c){h=(h*31+c.charCodeAt(0))|0});KEY+=':'+(h>>>0).toString(36);MAP+=':'+(h>>>0).toString(36)}
 function live(){return chats.filter(function(c){return c.folder})[0]}
 /* read the map file next to this page. A page on your computer may not read files, but it may load one as a script.
    So the map is a comment inside a function: only its text is used, and nothing in it runs */
 function look(){
  var text=null,s=document.createElement('script');
  window.nextlings=function(f){var v=String(f);text=v.slice(v.indexOf('/*')+2,v.lastIndexOf('*/')).trim()};
  s.src='map.js?'+Date.now();
  s.onload=s.onerror=function(e){
   s.remove();var was=state,r=text!==null&&R.read(text);
   /* half a file, or one that says nothing, never replaces a map that works. The AI may be writing it right now: give it a moment */
   if(e.type==='error'){state='wait';bad=0}
   else if(r&&r.tasks.length&&r.ended&&text.length<=R.MAX.text){state='ok';bad=0;take(text)}
   else if(++bad>4)state='bad';
   if(state!==was)tell();
   clearTimeout(look.t);look.t=setTimeout(look,1500);
  };
  document.head.appendChild(s);
 }
 function take(text){
  var old=live();
  if(!old||old.text!==text){
   var made=R.chat(old?old.letter:R.letter(chats),text,Date.now(),old);made.folder=L.name;
   if(old)chats[chats.indexOf(old)]=made;else chats.push(made);store();
   if(screen){screen.update(whole(),from());title()}
   else if(!old)map();
   else{var l=$('#live');if(l)l.textContent=liveText()}
  }
 }
 /* the state of the file changed: say so where you are */
 function tell(){if(screen)screen.update(null,from());else if(!live())wait();else{var l=$('#live');if(l)l.textContent=liveText()}}
 function esc(v){return String(v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
 function $(q){return page.querySelector(q)}
 function load(){
  try{var d=JSON.parse(localStorage.getItem(KEY));
   return d&&d.v===1&&Array.isArray(d.chats)?d.chats.filter(function(c){return c&&/^[A-Z]$/.test(c.letter)&&typeof c.text==='string'&&typeof c.at==='number'&&Array.isArray(c.ids)&&c.ids.every(function(i){return /^[a-z]\d{1,4}$/.test(i)})&&(c.folder===undefined||typeof c.folder==='string')&&R.read(c.text).tasks.length===c.ids.length}):[]}catch(e){return []}
 }
 function store(){try{if(chats.length)localStorage.setItem(KEY,JSON.stringify({v:1,chats:chats}));else{localStorage.removeItem(KEY);localStorage.removeItem('nextlings:'+MAP)}kept=true}catch(e){kept=false}}
 /* the letter of a chat that is gone can be used again. Then nothing you did on its old tasks may come back */
 function forget(letter){
  try{var k='nextlings:'+MAP,d=JSON.parse(localStorage.getItem(k)),l=letter.toLowerCase();if(!d)return;
   [d.tasks,d.drafts,d.seen&&d.seen.was].forEach(function(o){if(o)Object.keys(o).forEach(function(i){if(/^[a-z]\d+$/.test(i)&&i[0]===l)delete o[i]})});localStorage.setItem(k,JSON.stringify(d))}catch(e){}
 }
 /* a new page for every change, so the old map cannot save over the new one. If this browser keeps nothing, stay on this page */
 function go(where){
  if(kept)location.href=location.pathname.split('/').pop()+(where==='chats'?'?chats':'');else where==='chats'?form():map()}
 function when(at){
  var a=new Date(at),n=new Date(),two=function(x){return(x<10?'0':'')+x},day=function(d){return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5},gone=day(n)-day(a),time=' at '+two(a.getHours())+':'+two(a.getMinutes());
  return gone<=0?'today'+time:gone===1?'yesterday'+time:a.getDate()+' '+['January','February','March','April','May','June','July','August','September','October','November','December'][a.getMonth()];
 }
 function liveText(){
  var c=live();
  return !c?'':state==='wait'?'I can’t reach the map file any more. This is the last map I saw. Open this page again to go on.':state==='bad'?'I can’t read the map file right now. This is the last good one.':'Follows by itself. Last change seen '+when(c.at)+'.';
 }
 /* off to the page that makes a link. Nothing is saved there before you have seen it and said yes */
 function share(){
  R.zip(JSON.stringify({v:1,maps:chats.map(function(c){return{l:c.letter,f:c.folder?1:0,t:R.outline(c)}})})).then(function(z){location.href=(/^http/.test(BASE)?BASE+'share.html':R.SHARE)+'#m='+z});
 }
 /* the line above the map, and its buttons */
 function from(){var f=line();if(R.SHARE)f.share=share;return f}
 function line(){
  var p=R.project(chats,[]),c=live(),rest=p.chats.filter(function(x){return !x.live}),last=Math.max.apply(null,chats.map(function(c){return c.at})),cut=rest.filter(function(c){return !c.ended}).length,wrong='An AI wrote this, so it can be wrong.';
  if(c)return {text:liveText()+' '+(kept?'':'This window can’t save your answers. Your web browser can. ')+(rest.length?'Also from '+count(rest.length,'chat')+' you pasted. ':'')+wrong,label:'Add another chat',go:function(){go('chats')}};
  return {text:'From '+count(chats.length,'chat')+', last read '+when(last)+'. '+(cut?'The end of '+(cut===1?'one answer':cut+' answers')+' is missing. ':'')+wrong,go:function(){go('chats')}};
 }
 /* the tab shows it when something needs you, so you can work somewhere else */
 function title(){
  if(!screen)return;var p=R.project(chats,[]),n=p.tasks.filter(function(t){return t.ask||t.stuck}).length;document.title=(live()&&n?'('+n+') ':'')+'Nextlings: '+p.name;
 }
 function map(){
  var p=whole();
  document.body.className='sk is-map';page.innerHTML='<div class="own"></div>';
  screen=N.Workspace(page.firstChild,p,{save:kept?MAP:'',home:BASE+'index.html',chats:from()});title();
 }
 /* the page is open, but there is no map yet, or not one that I can read */
 function wait(){
  document.body.className='sk';document.title='Nextlings: '+L.name;
  page.innerHTML='<header class="top"><div class="ground" aria-hidden="true"></div><a class="brand" href="'+BASE+'index.html" style="color:inherit;text-decoration:none"><span>'+N.logo+'</span>Nextlings</a></header><main class="wrap mk"><h1>'+(state==='bad'?'I can’t read this map':state==='wait'?'Waiting for your map':'One moment')+'</h1><p class="intro" role="status">'+(state==='bad'?'Ask your AI: “Check .nextlings/map.js against .nextlings/rules.md and repair it.” It opens here by itself after that.':state==='wait'?'There is no map in “'+esc(R.short(L.name))+'” yet. It opens here as soon as your AI has written it.':'')+'</p></main>';
  N.GlyphGround($('.ground'));
 }
 function count(n,w){return n+' '+w+(n===1?'':'s')}
 /* `again` is the letter of the chat to read once more. Empty: a chat that is not on the map yet */
 function form(again,way){
  again=again||'';screen=null;
  /* a folder is the easy way. Paste is for chats without one */
  var byFolder=!L&&!again&&(way||(chats.length?'paste':'folder'))==='folder';
  var info=chats.length?R.project(chats,[]).chats:[],mine=info.filter(function(c){return c.letter===again})[0],full=chats.length>=R.MAX.chats&&!again,text=byFolder?R.setup(BASE):R.message(chats,again),lost=byFolder&&/^http:/.test(BASE);
  /* a page shown by a program on this computer has an address that stops working. A project cannot depend on that */
  if(lost)text='Open this page in your browser first. Here it runs inside another app, and your map could not find it back later.';
  document.body.className='sk';document.title='Nextlings: map your own project';scrollTo(0,0);
  page.innerHTML='<header class="top"><div class="ground" aria-hidden="true"></div><a class="brand" href="'+BASE+'index.html" style="color:inherit;text-decoration:none"><span>'+N.logo+'</span>Nextlings</a>'+(chats.length?'<button type="button" class="go" data-do="map">Back to my map</button>':'<a class="go" href="'+BASE+'sample.html">Try the sample</a>')+'</header><main class="wrap mk">'+
  (chats.length?(live()?'<h1>Add another chat</h1><p class="intro">Chats that work in this folder are on the map already. This is for a chat that can’t open the folder.</p>':'<h1>Your chats</h1><p class="intro">When a chat has moved on, update it here. You can also add another chat about the same project.</p>')+'<ul class="chats">'+info.map(function(c){
    if(c.live)return '<li data-chat="'+c.letter+'"><div><b>Folder: '+esc(c.name)+'</b><span>'+count(c.count,'task')+'</span><p id="live">'+esc(liveText())+'</p>'+(c.odd?'<p>I could not read '+count(c.odd,'line')+' of the map file.</p>':'')+(c.missing?'<p>The AI was not sure: '+esc(c.missing)+'</p>':'')+'</div></li>';
    return '<li'+(c.letter===again?' class="on"':'')+' data-chat="'+c.letter+'"><div><b>'+esc(c.name)+'</b><span>'+count(c.count,'task')+', read '+when(c.at)+'</span>'+(c.ended?'':'<p>The end of this answer is missing, so some tasks may be missing too.</p>')+(c.odd?'<p>I could not read '+count(c.odd,'line')+' of this answer.</p>':'')+(c.missing?'<p>The AI was not sure: '+esc(c.missing)+'</p>':'')+'</div><div class="acts"><button type="button" class="sk-btn is-ink" data-do="update"'+(c.letter===again?' aria-pressed="true"':'')+'>Update</button><button type="button" class="plainlink" data-do="remove">Remove</button></div></li>'}).join('')+
    '<li'+(again?'':' class="on"')+'><div><b>Another chat</b><span>Not on your map yet</span></div><div class="acts"><button type="button" class="sk-btn is-ink" data-do="add"'+(again?'':' aria-pressed="true"')+'>Add</button></div></li></ul>'
   :'<h1>Map your own project</h1><p class="intro">'+(byFolder?'Set it up once. After that your AI keeps the map up to date while it works. It can be an app, but also a trip, a book or an event.':'Your AI sums up its chat, which can take a minute or two. Paste it here to see your map and what comes next.')+'</p>')+
  (L||again?'':'<div class="ways" role="group" aria-label="How to make the map"><button type="button" data-do="way" data-way="folder" aria-pressed="'+byFolder+'">My AI works in a folder</button><button type="button" data-do="way" data-way="paste" aria-pressed="'+!byFolder+'">I only have a chat</button></div>')+
  '<div class="two"><section class="card"><header><i aria-hidden="true">1</i><h2>Copy this and send it to your AI</h2></header><p>'+(byFolder?'Paste it once, in a chat that works in your project folder.':mine?'Paste it in your chat “'+esc(mine.name)+'”. It includes the names of the tasks on your map.':chats.length?'Paste it in another chat about this project. It includes the names of the tasks on your map, so nothing shows up twice.':'Paste it in the chat where you work on your project.')+'</p><div class="box" id="msg" tabindex="0" role="region" aria-label="The message to copy">'+esc(text)+'</div><footer><button type="button" class="go big" data-do="copy">Copy the message</button><small role="status" id="copied">'+(byFolder?'Your AI saves these rules in your folder, so you never paste them again.':'It is long, so your map gets more detail. Scroll to read it.')+'</small></footer></section>'+
  (byFolder?'<section class="card"><header><i aria-hidden="true">2</i><h2>Open your map</h2></header><p>Your AI opens it when it is ready, or tells you where it is.</p><ul class="say"><li>Keep that page open, or bookmark it. The map moves on by itself when your AI finishes, finds or asks something.</li><li>Every chat that works in that folder shares this map.</li><li>The map is a file in your own folder. We never see it'+(R.SHARE?', unless you share it':'')+'.</li></ul></section></div>':'<section class="card"><header><i aria-hidden="true">2</i><h2><label for="answer">Paste your AI’s answer here</label></h2></header><p>The whole answer is fine.'+(chats.length?'':' You can add more chats later.')+'</p><textarea class="box" id="answer" spellcheck="false" autocomplete="off" placeholder="Paste the answer here"></textarea><div class="oops" id="oops" role="status"></div><footer><button type="button" class="go big" data-do="read" disabled>'+(mine?'Update my map':chats.length?'Add to my map':'Show my map')+'</button></footer></section></div>')+
  '<p class="promise">Free, no account. '+(byFolder||L?'Your map stays on this computer':'What you paste stays in this browser')+' and is never sent to us'+(R.SHARE?', unless you press “Share this map” and say yes twice':'')+'.</p>'+(chats.length&&!L?'<div class="end" id="end"><button type="button" class="plainlink" data-do="delete">Delete my map</button></div>':'')+'</main>';
  N.GlyphGround($('.ground'));
  if(lost){$('[data-do=copy]').disabled=true;$('#copied').textContent='This works in your browser.'}
  if(full&&!byFolder)oops('Your map is full','It holds '+R.MAX.chats+' chats. Remove one that is finished, or update one.');
  if(!byFolder)$('#answer').addEventListener('input',function(){$('[data-do=read]').disabled=full||!this.value.trim();if(!full)oops()});
  form.again=again;form.text=text;
 }
  function oops(title,text,buttons){
  var o=$('#oops');o.innerHTML=title?'<span></span><div><b>'+esc(title)+'</b><p>'+esc(text)+'</p>'+(buttons?'<div>'+buttons+'</div>':'')+'</div>':'';
  if(title){N.AgentSticker(o.firstChild,'chief',64);o.scrollIntoView({block:'nearest'})}
 }
 function button(what,txt,alt){return '<button type="button" class="sk-btn'+(alt?'':' is-ink')+'" data-do="'+what+'">'+txt+'</button>'}
 function add(sure,as){
  var v=$('#answer').value,r=R.read(v),again=as===undefined?form.again:as;
  if(r.isMessage)return oops('This is the message, not the answer','Send it to your AI first. Then paste here what your AI writes back.');
  if(v.length>R.MAX.text)return oops('This is too long','Paste only the last answer of your AI, not the whole chat.');
  if(!r.tasks.length)return oops('I can’t make a map from this','I found no tasks in it. Your text is still here. Send the message from step 1 again, and paste the new answer.');
  if(!r.ended&&!sure)return oops('The end is missing','I can read '+count(r.tasks.length,'task')+', but your AI stopped early. Ask it: “Go on where you stopped, in the same form.” Then paste that under the first part.',button('anyway','Use it as it is'));
  if(as===undefined&&!again){
   var same=R.project(chats,[]).chats.filter(function(c){return r.CHAT&&c.name.toLowerCase()===r.CHAT.toLowerCase()})[0];
   if(same){form.same=same.letter;return oops('Is this the same chat?','“'+same.name+'” is on your map already.',button('same','Yes, update it')+button('other','No, add it',1))}
  }
  var old=chats.filter(function(c){return c.letter===again})[0],made=R.chat(old?again:R.letter(chats),v,Date.now(),old);
  if(old)chats[chats.indexOf(old)]=made;else chats.push(made);
  store();go('map');
 }
 function copy(){
  var out=$('#copied'),ok=function(){out.textContent='Copied. Now paste it in the chat with your AI and send it.'},old=function(){
   var a=document.createElement('textarea'),done=false;a.value=form.text;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{done=document.execCommand('copy')}catch(e){}a.remove();$('[data-do=copy]').focus({preventScroll:true});
   if(done)ok();else{var s=getSelection();s.selectAllChildren($('#msg'));out.textContent='I could not copy it. The text is selected now, so you can copy it yourself.'}};
  if(navigator.clipboard)navigator.clipboard.writeText(form.text).then(ok,old);else old();
 }
 page.addEventListener('click',function(e){
  var b=e.target.closest('[data-do]');if(!b)return;
  var act=b.dataset.do,li=b.closest('[data-chat]'),id=li&&li.dataset.chat;
  if(act==='map')go('map');
  else if(act==='way'){form('',b.dataset.way);$('.ways [aria-pressed=true]').focus({preventScroll:true})}
  else if(act==='copy')copy();
  else if(act==='read')add();
  else if(act==='anyway')add(true);
  else if(act==='same')add(true,form.same);
  else if(act==='other')add(true,'');
  else if(act==='update'||act==='add'){var typed=$('#answer').value;form(id);$('#answer').value=typed;$('[data-do=read]').disabled=!typed.trim();$('[data-do=copy]').focus({preventScroll:true});$('.two').scrollIntoView({block:'start'})}
  /* nothing is deleted after one click */
  else if(act==='remove'){li.querySelector('.acts').innerHTML='<span>Take its tasks off the map?</span>'+button('remove-yes','Yes, remove it')+button('no','No, keep it',1);li.querySelector('[data-do=no]').focus()}
  else if(act==='remove-yes'){chats=chats.filter(function(c){return c.letter!==id});forget(id);store();go('chats')}
  else if(act==='delete'){$('#end').innerHTML='<span>This deletes your chats, your answers and your map from this browser. You cannot undo this.</span>'+button('delete-yes','Yes, delete it')+button('no','No, keep it',1);$('#end [data-do=no]').focus()}
  else if(act==='delete-yes'){chats=[];store();go('chats')}
  else if(act==='no'){var A=$('#answer'),t=A?A.value:'';form(form.again);if(!$('#answer'))return;$('#answer').value=t;$('[data-do=read]').disabled=!t.trim()}
 });
 chats=load();
 if(L&&!live())wait();
 else if(chats.length&&!/[?&]chats\b/.test(location.search))map();else form();
 if(L)look();
})();

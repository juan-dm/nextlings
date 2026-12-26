/* What moves on the front page. One egg leaves the title, rolls along the thread, passes behind the map while it grows,
   and hatches at the end. Everything follows the scroll, so it also runs backwards. Without this file, or when someone
   asks their computer for less motion, the page simply stands still with everything visible. */
(function(){
 var N=window.Nextlings,$=function(q){return document.querySelector(q)},all=function(q,e){return Array.prototype.slice.call((e||document).querySelectorAll(q))};
 var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,main=$('main'),E=N.shapes;
 var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))},part=function(v,a,b){return clamp((v-a)/(b-a),0,1)},soft=function(p){return p*p*(3-2*p)};
 var egg=function(cls,d,extra){return '<svg class="'+cls+'" viewBox="-20 -23 40 46"><g stroke-linejoin="round" stroke-linecap="round">'+(d||'<path d="'+E.egg+'" fill="#fff" stroke="#fff" stroke-width="8"/><path d="'+E.egg+'" fill="#fff" stroke="#000" stroke-width="3"/>')+(extra||'')+'</g></svg>'};
 $('#egg').innerHTML=egg('wob');
 if(!calm)document.documentElement.classList.add('moves');

 /* ---- the tangle: five other threads. `mess` 0 is sorted, 1 is a knot ---- */
 var KNOT=[[[.3,.2],[.9,.32],[.55,.6],[.1,.36],[.75,.74],[.35,.9]],[[.8,.3],[.2,.22],[.42,.7],[.95,.5],[.3,.5],[.6,.88]],[[.1,.3],[.62,.18],[.85,.62],[.3,.78],[.5,.34],[.15,.8]],[[.95,.2],[.5,.45],[.12,.6],[.66,.86],[.88,.36],[.28,.66]],[[.6,.26],[.98,.6],[.38,.4],[.2,.88],[.7,.56],[.45,.72]]];
 var RAIL=19;
 function spline(p){for(var d='M'+p[0],i=0;i<p.length-1;i++){var a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+='C'+[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6,c[0],c[1]].map(function(n){return n.toFixed(1)})}return d}
 function tangle(mess){
  var s=$('#tangle'),w=s.clientWidth,h=s.clientHeight;
  if(!s.firstChild)s.innerHTML=KNOT.map(function(){return '<path/>'}).join('');
  all('path',s).forEach(function(p,i){
   var x0=RAIL+(w-RAIL-6)*(i+1)/5,join=h*(.44+.12*i),pts=[[x0,0]];
   KNOT[i].forEach(function(k,j){
    /* sorted: straight down, then one bend into the thread, each a little lower than the one before */
    var t=(j+1)/6,u=1-t,nx=x0*(u*u*u+3*u*u*t)+RAIL*(3*u*t*t+t*t*t),ny=join*(3*u*u*t*.75+3*u*t*t*.55+t*t*t);
    pts.push([nx+(k[0]*w-nx)*mess,ny+(k[1]*h-ny)*mess]);
   });
   pts.push([RAIL,h]);p.setAttribute('d',spline(pts));
  });
 }

 /* ---- the way the egg goes: measured from the page, so it fits every screen ---- */
 var way=[],len=0,line=$('#thread path'),slot,pin=$('#pin'),live=$('.live'),travel=0,growAt=[0,1];
 function measure(){
  var W=main.clientWidth,vh=innerHeight,top=main.getBoundingClientRect().top,Y=function(e){var r=e.getBoundingClientRect();return{l:r.left,r:r.right,t:r.top-top,b:r.bottom-top,w:r.width,h:r.height}};
  var text=function(e){var g=document.createRange();g.selectNodeContents(e);var r=g.getClientRects(),z=r[r.length-1],max=0;for(var i=0;i<r.length;i++)max=Math.max(max,r[i].right);return{end:z.right,mid:(z.top+z.bottom)/2-top,r:max}};
  var small=W<=620,edge=W-(small?10:clamp(W*.05,20,64)/2),stack=W<=1080;
  if(!calm){travel=Math.round(vh*.95);live.style.position='sticky';live.style.top=Math.round((vh-live.offsetHeight)/2)+'px';pin.style.height=live.offsetHeight+travel+'px'}
  var h1=text($('.hero h1')),p=Y($('.pitch p')),demo=Y($('.demo')),hero=Y($('.hero')),tg=Y($('#tangle')),ol=Y($('.order ol')),story=Y($('.story')),lead=Y($('.lead')),pn=Y(pin),say=Y($('.say')),pts=Y($('.points')),bh=text($('.brood h2')),br=Y($('.brood')),ul=Y($('#brood'));
  slot=Y($('#brood li i'));
  var gut=stack?edge:(Y($('.pitch')).r+demo.l)/2,rail=tg.l+RAIL,g2=stack?edge:(say.r+pts.l)/2+4,g3=stack?edge:Math.max(g2,bh.r+48);
  var P=[[Math.min(h1.end+(small?34:52),edge),h1.mid],[gut,p.t-(small?6:0)],[gut,hero.b-10]];
  if(stack)P.push([edge,tg.t-30],[rail,tg.t+20]);else P.push([rail,tg.t+10]);
  P.push([rail,ol.b-8]);
  if(stack)P.push([edge,story.b+10],[edge,lead.b+14]);else P.push([rail,lead.b+6]);
  P.push([stack?40:Math.max(46,W*.05),pn.t+2],[g2,pn.b-20],[g2,(stack?br.t:pts.b)-10],[g3,bh.mid-20],[g3,ul.t-70],[slot.l+slot.w/2,slot.b-54]);
  var d='M'+P[0],probe=document.createElementNS('http://www.w3.org/2000/svg','path');way=[{l:0,s:0,y:P[0][1]}];len=0;
  var max=document.documentElement.scrollHeight-vh,headH=top+scrollY;
  for(var i=1;i<P.length;i++){
   var a=P[i-1],b=P[i],dx=Math.abs(b[0]-a[0]),k=Math.max((b[1]-a[1])*.5,Math.min(70,dx*.22)),seg='C'+[a[0],a[1]+k,b[0],b[1]-k,b[0],b[1]].map(function(n){return n.toFixed(1)});
   probe.setAttribute('d','M'+a+seg);var L=probe.getTotalLength();len+=L;d+=seg;
   way.push({l:len,s:Math.min(max-(P.length-i)*4,Math.max(b[1]+headH-vh*(i===P.length-1?.62:.5),way[i-1].s+dx*(i===P.length-1?.18:.35))),y:b[1]});
  }
  for(i=way.length-2;i>0;i--)way[i].s=Math.min(way[i].s,way[i+1].s);
  $('#thread').setAttribute('width',W);$('#thread').setAttribute('height',main.offsetHeight);line.setAttribute('d',d);
  growAt=[pn.t+headH-vh*.62,pn.t+headH-(vh-live.offsetHeight)/2+travel*.86];
  tangleAt=[tg.t+headH-vh*.8,tg.t+tg.h*.8+headH-vh*.5];
 }
 var tangleAt=[0,1];
 function along(s){for(var i=1;i<way.length;i++)if(s<way[i].s){var a=way[i-1],b=way[i];return a.l+(b.l-a.l)*(s-a.s)/Math.max(1,b.s-a.s)}return len}

 /* ---- the map grows from the roots, and on small screens the view walks along ---- */
 var nodes=[],world,view;
 function grow(p){
  if(!world||!world.isConnected){world=$('#map .sk-world');nodes=[]}
  if(!nodes.length||!nodes[0].e.isConnected)nodes=all('.sk-task,.sk-stop,.sk-file',world).map(function(e){return{e:e,x:parseFloat(e.style.left)+(e.classList.contains('sk-stop')?50:e.classList.contains('sk-file')?20:60)}});
  var m=new DOMMatrix(world.style.transform),W=$('#map').clientWidth,front=p<1?p*((W-m.e)/m.a+40):1e5,walker=$('#map .sk-walker'),here=$('#map .sk-here'),home=walker?parseFloat(walker.style.left):0;
  world.style.translate=clamp(W*.72-(m.e+Math.min(front,(W-m.e)/m.a)*m.a),0,Math.max(0,-m.e))+'px 0';
  $('#map .sk-lines').style.setProperty('--front',front.toFixed(1)+'px');
  nodes.forEach(function(n){n.e.classList.toggle('not-yet',n.x>front)});
  if(walker){var at=Math.min(home,Math.max(230,front-60));walker.style.translate=(at-home)+'px '+(at<home?-Math.abs(Math.sin(front*.06))*7:0)+'px';walker.classList.toggle('not-yet',front<300);here.classList.toggle('not-yet',at<home)}
 }

 /* ---- the eggs at the end ---- */
 var hatched=false,li=all('#brood li');
 if(!calm){
  var crack='<path d="'+E.crack+'" fill="none" stroke="#000" stroke-width="3"/>',id=0;
  /* the shell breaks along the crack: the same egg, cut in two */
  var half=function(cls,poly){id++;return egg(cls+' full','<clipPath id="cut'+id+'"><path d="'+poly+'"/></clipPath><g clip-path="url(#cut'+id+')"><path d="'+E.egg+'" fill="#fff" stroke="#fff" stroke-width="8"/><path d="'+E.egg+'" fill="#fff" stroke="#000" stroke-width="3"/></g>')};
  li.forEach(function(e,i){var s=document.createElement('span');s.className='shell';var c=E.crack.slice(7);
   s.innerHTML=half('low','M-30 -4L-12 -4'+c+'L30 0V30H-30Z')+half('cap','M-30 -4L-12 -4'+c+'L30 0V-30H-30Z')+egg('crack',crack)+egg('dash','<path d="'+E.egg+'" fill="#000" stroke="#8a8a8a" stroke-width="3" stroke-dasharray="6 5"/>');
   e.querySelector('i').appendChild(s);if(!i)e.classList.add('empty')});
 }
 function hatch(){hatched=true;li[0].classList.remove('empty');$('#egg').style.visibility='hidden';li.forEach(function(e,i){setTimeout(function(){e.classList.add('shake')},i*170);setTimeout(function(){e.classList.remove('shake');e.classList.add('out')},i*170+800)})}

 /* ---- one frame ---- */
 var now=scrollY,ticking=false,rules=all('.order li');
 function draw(s){
  var l=along(s),q=line.getPointAtLength(l),big=way.length>1?soft(part(l,way[way.length-2].l,len)):0,w=innerWidth<=620?24:44;
  line.style.strokeDasharray=len+' '+len;line.style.strokeDashoffset=(len-l).toFixed(1);
  $('#egg').style.transform='translate('+q.x.toFixed(1)+'px,'+q.y.toFixed(1)+'px) rotate('+(l*.7*(1-big)+Math.round(len*.7/360)*360*big).toFixed(1)+'deg) scale('+(1+big*(84/w-1)).toFixed(3)+')';
  tangle(1-soft(part(s,tangleAt[0],tangleAt[1])));
  var top=main.getBoundingClientRect().top;rules.forEach(function(e){e.classList.toggle('on',q.y+top>e.getBoundingClientRect().top+10)});
  grow(part(s,growAt[0],growAt[1]));
  if(!hatched&&l>=len-1)hatch();
 }
 function tick(){var d=scrollY-now;now=Math.abs(d)<.5||Math.abs(d)>innerHeight*2?scrollY:now+d*.2;draw(now);if(now!==scrollY)requestAnimationFrame(tick);else ticking=false}
 function wake(){if(!ticking){ticking=true;requestAnimationFrame(tick)}}
 function start(){measure();if(calm){tangle(0);var a=line.getPointAtLength(0);$('#egg').style.transform='translate('+a.x+'px,'+a.y+'px)'}else draw(now)}
 start();document.fonts&&document.fonts.ready.then(start);window.addEventListener('load',start);window.addEventListener('resize',function(){requestAnimationFrame(start)});
 if(calm)return;
 window.addEventListener('scroll',wake,{passive:true});

 /* ---- once, when you get there ---- */
 function seen(e,much,f){var o=new IntersectionObserver(function(x){if(x[0].isIntersecting){o.disconnect();f()}},{threshold:much});o.observe(e)}
 /* chats keep asking for you until you press the button, or six times */
 var pile=$('#pile'),calls=0,chats=all('.chat',pile);
 chats.forEach(function(e,i){e.style.setProperty('--i',[4,2,1,3,0,5][i])});
 var ring=setInterval(function(){if(pile.classList.contains('sorted')||calls>5)return clearInterval(ring);var e=chats[[0,3,1,2][calls++%4]];e.classList.add('call');setTimeout(function(){e.classList.remove('call')},520)},1900);
 $('#next').addEventListener('click',function(){pile.classList.add('sorted')});
 /* the question gets its answer, then comes back */
 var say=$('#say'),id2=say.dataset.task;
 if(id2){
  say.classList.add('wait');
  seen(say,.6,function(){
   say.style.minHeight=say.offsetHeight+'px';say.classList.remove('wait');
   setTimeout(function(){var b=say.querySelector('[data-act=yes]');if(b)b.classList.add('press')},1700);
   setTimeout(function(){var p=JSON.parse(JSON.stringify(N.sample));p.tasks.forEach(function(t){if(t.id===id2)t.ask.answer='yes'});N.SpeechBubble(say,id2,p);say.classList.add('said')},2100);
   setTimeout(function(){say.classList.remove('said');N.SpeechBubble(say,id2)},7000);
  });
 }
 var walk=$('#walk');N.AgentSticker(walk,'chief',54);walk.innerHTML='<i>'+walk.innerHTML+'</i>';
 for(var f=0;f<26;f++)walk.insertAdjacentHTML('beforeend','<svg class="foot" viewBox="-8 -8 16 16" style="--at:'+(f/26+.04).toFixed(3)+';left:'+(f/26*95+1).toFixed(1)+'%;bottom:'+(f%2?1:9)+'px"><path d="'+E.foot+'"/></svg>');
 seen(walk,1,function(){walk.classList.add('off')});
})();

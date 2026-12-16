var FOTO="aset/foto-kertas.jpg"; // ganti foto di folder aset
var $=function(i){return document.getElementById(i)};
var s1=$('s1'),s2=$('s2'),hint=$('hint'),stage=$('stage');
if(FOTO)$('ph').innerHTML='<img src="'+FOTO+'" alt="Gunung">';
var st=0,busy=false;
var hints=['ketukkk amplopnya ✉','geserrr surat untuk membaca ↓  ·  ketuk di luar kertas untuk lanjut','ketukkk amplop berikutnya ✉','geserr untuk membaca ↓  ·  ketuk di luar kertas untuk mengulang'];
(function(){var h='',i;
 h='';for(i=0;i<20;i++){var s=1.5+Math.random()*3;h+='<span style="left:'+Math.random()*100+'%;font-size:'+s+'cqw;animation-duration:'+(9+Math.random()*9)+'s;animation-delay:'+Math.random()*12+'s">♥</span>'}
 for(i=0;i<7;i++){var z=6+Math.random()*10;h+='<b style="left:'+Math.random()*90+'%;top:'+Math.random()*80+'%;width:'+z+'cqw;height:'+z+'cqw;animation-delay:'+Math.random()*5+'s"></b>'}
 for(i=0;i<9;i++)h+='<div class="fly" style="left:'+(10+Math.random()*80)+'%;top:'+(45+Math.random()*45)+'%;animation-delay:'+Math.random()*5+'s"></div>';
 for(i=0;i<18;i++)h+='<span class="sp" style="left:'+Math.random()*96+'%;top:'+(8+Math.random()*80)+'%;font-size:'+(1+Math.random()*1.6)+'cqw;animation-delay:'+Math.random()*2.4+'s">✦</span>';
 $('fx').innerHTML=h})();

/* ---- suara lo-fi (disintesis, tanpa file) ---- */
var AC,master,muted=false;
function ac(){if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();master=AC.createGain();master.gain.value=muted?0:.9;master.connect(AC.destination);amb()}
 if(AC.state==='suspended')AC.resume();return AC}
function noise(d,f,q,v,w,to){if(!AC)return;var t=AC.currentTime+(w||0),n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0),i;
 for(i=0;i<n;i++)a[i]=Math.random()*2-1;var s=AC.createBufferSource();s.buffer=b;var fl=AC.createBiquadFilter();fl.type='bandpass';fl.Q.value=q;
 fl.frequency.setValueAtTime(f,t);if(to)fl.frequency.exponentialRampToValueAtTime(to,t+d);var g=AC.createGain();
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.25);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(fl);fl.connect(g);g.connect(master);s.start(t)}
function note(fr,w,d,v,att){if(!AC)return;var t=AC.currentTime+w,g=AC.createGain(),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1500;
 [[fr,'triangle',1],[fr*2.006,'sine',.25]].forEach(function(p){var o=AC.createOscillator();o.type=p[1];o.frequency.value=p[0];var og=AC.createGain();og.gain.value=p[2];o.connect(og);og.connect(lp);o.start(t);o.stop(t+d+.1)});
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(att||.01));g.gain.exponentialRampToValueAtTime(.0003,t+d);lp.connect(g);g.connect(master)}
function arp(a){a.forEach(function(f,i){note(f,i*.13,1.6,.11)})}
function rustle(w){noise(.45,3200,.7,.22,w||0);noise(.3,5200,1,.12,(w||0)+.18)}
var song=$('song'),SONG=true;
function amb(){if(SONG)return;var ch=[[130.8,164.8,196,246.9],[110,130.8,164.8,196],[87.3,110,130.8,164.8],[98,123.5,146.8,196]],k=0;
 setInterval(function(){if(!AC)return;ch[k%4].forEach(function(f){note(f,0,4.2,.05,1.2)});k++},4000);
 setInterval(function(){if(AC&&Math.random()<.55)noise(.012,4500+Math.random()*3000,1,.05+Math.random()*.05)},140)}
$('mute').addEventListener('click',function(e){e.stopPropagation();muted=!muted;this.textContent=muted?'✕':'♪';song.muted=muted;if(master)master.gain.value=muted?0:.9});

function burst(){var i,h;for(i=0;i<12;i++){h=document.createElement('div');h.className='burst';h.textContent=Math.random()<.7?'♥':'✦';
 h.style.cssText='left:50cqw;top:55cqh;font-size:'+(2+Math.random()*3)+'cqw;--x:'+((Math.random()-.5)*50)+'cqw;--y:'+(-10-Math.random()*40)+'cqh;--r:'+((Math.random()-.5)*120)+'deg';
 stage.appendChild(h);(function(e){setTimeout(function(){e.remove()},1400)})(h)}}
function later(f,t){setTimeout(f,t)}
function petals(){for(var i=0;i<30;i++){var p=document.createElement('div');p.className='petal';var z=.7+Math.random()*.9;
 p.style.cssText='left:'+Math.random()*100+'cqw;width:'+1.7*z+'cqw;height:'+1.2*z+'cqw;--t:'+(5+Math.random()*4)+'s;--dl:'+Math.random()*1.8+'s;--sx:'+((Math.random()-.5)*30)+'cqw';
 stage.appendChild(p);(function(e){setTimeout(function(){e.remove()},11500)})(p)}}
var T1=s1.querySelector('.pr .txt'),T2=s2.querySelector('.txt');
[T1,T2].forEach(function(e){e._o=e.innerHTML;e.addEventListener('touchstart',function(){e._u=1},{passive:true});e.addEventListener('wheel',function(){e._u=1},{passive:true})});
function typer(el){el.innerHTML=el._o;el._u=0;el.scrollTop=0;var tok=el._k=(el._k||0)+1,nodes=[],w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),n,i=0,j=0,c=0;
 while(n=w.nextNode()){nodes.push([n,n.nodeValue]);n.nodeValue=''}
 (function tick(){if(el._k!==tok||i>=nodes.length)return;var p=nodes[i];j+=3;c++;p[0].nodeValue=p[1].slice(0,j);if(j>=p[1].length){i++;j=0}
  if(!el._u)el.scrollTop=el.scrollHeight;if(AC&&!muted&&c%3===0)noise(.02,2600,2,.03);setTimeout(tick,26)})()}
function done(){busy=false;hint.textContent=hints[st];hint.style.display='block'}
var endc=$('endc');
function next(){
 if(busy)return;busy=true;endc.classList.remove('show');hint.style.display='none';ac();burst();
 if(st===0){note(98,0,.3,.1);rustle();s1.classList.add('open');later(function(){s1.classList.add('out');arp([523,659,784,988,1175]);rustle();petals();typer(T1)},750);st=1;later(done,1800)}
 else if(st===1){rustle();s1.classList.remove('out');later(function(){s1.classList.remove('open');rustle()},1000);
  later(function(){noise(.9,300,.6,.3,0,2800);s1.classList.add('gone');s2.classList.remove('wait');arp([392,494,587])},2000);st=2;later(done,3200)}
 else if(st===2){rustle();s2.classList.add('open');later(function(){s2.classList.add('out');arp([659,784,988,1319,1568]);rustle();petals();typer(T2);later(function(){if(st===3)endc.classList.add('show')},15000)},750);st=3;later(done,1800)}
 else{rustle();s2.classList.remove('out');later(function(){s2.classList.remove('open')},1000);
  later(function(){noise(.9,300,.6,.3,0,2800);s2.classList.add('wait');s1.classList.remove('gone')},1900);st=0;later(done,3100)}
}
stage.addEventListener('click',function(e){var it=$('intro');if(!it.classList.contains('hide')){ac();song.volume=0;var pp=song.play();if(pp&&pp.catch)pp.catch(function(){});var vv=0,fi=setInterval(function(){vv+=.05;song.volume=Math.min(vv,.8);if(vv>=.8)clearInterval(fi)},150);arp([392,494,587,784]);burst();it.classList.add('hide');hint.style.display='block';return}
 if((st===1||st===3)&&e.target.closest('.paper'))return;next()});
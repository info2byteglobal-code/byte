import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import { gsap } from 'gsap';

/**
 * 4-scene looping hero showcase (sticky, full viewport) — byte-global-journey-9c.
 *  Scene 1: wireframe scrolling city + blur-reveal statement
 *  Scene 2: spline ribbon + interactive 3D CSS cylinder of the 9 industries
 *  Scene 3: Three.js glowing grid, strip path, 9 bouncing pins, fly-through + zoom-out
 *  Scene 4: Three.js isometric stack of 9 glass circuit slabs
 * The animation engine below is the supplied reference script, mounted/unmounted by React.
 */
export default function FixedAnimatedHero() {
  const navigate = useNavigate();
  const heroRef = useRef(null);

  useEffect(() => {
    /* eslint-disable */
    var hero=heroRef.current;
    if(!hero)return undefined;
    var alive=true,rafId=null,idleT2=null,styleEls=[];
    hero.querySelector('#ring').innerHTML='';
    var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,paused=reduce,PI=Math.PI;
  /* ---------- small drawing helpers ---------- */
    function city(base,col,h0,h1,seed){var o='',x=-6,r=seed;while(x<316){r=(r*9301+49297)%233280;var w=18+r%20,h=h0+(r%(h1-h0)),f=col==='w'?(r%2?'url(#wa)':'url(#wb)'):col;o+='<rect x="'+x+'" y="'+(base-h)+'" width="'+w+'" height="'+h+'" fill="'+f+'"/>';x+=w+2;}return o;}
    function cols(x0,n,gap,y,h,w,c,sh){var o='';for(var i=0;i<n;i++){var x=x0+i*gap;o+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/><rect x="'+(x+w-4)+'" y="'+y+'" width="4" height="'+h+'" fill="'+sh+'"/>';}return o;}
    function grid(x0,y0,nc,nr,dx,dy,w,h,f){var o='';for(var j=0;j<nr;j++)for(var i=0;i<nc;i++)o+='<rect x="'+(x0+i*dx)+'" y="'+(y0+j*dy)+'" width="'+w+'" height="'+h+'" fill="'+f+'"/>';return o;}
    function tower(cx,top,bot,half,col,sw){var k=6,h=bot-top,o='<path d="M'+cx+' '+top+'L'+(cx-half)+' '+bot+'M'+cx+' '+top+'L'+(cx+half)+' '+bot+'" stroke="'+col+'" stroke-width="'+sw+'" fill="none" stroke-linecap="round"/>';
      for(var i=1;i<=k;i++){var y=Math.round(top+h*i/k),hw=Math.round(half*i/k),py=Math.round(top+h*(i-1)/k),pw=Math.round(half*(i-1)/k);
        o+='<path d="M'+(cx-hw)+' '+y+'H'+(cx+hw)+'M'+(cx-pw)+' '+py+'L'+(cx+hw)+' '+y+'M'+(cx+pw)+' '+py+'L'+(cx-hw)+' '+y+'" stroke="'+col+'" stroke-width="'+(sw*.6)+'" fill="none"/>';}return o;}
    function arc(cx,cy,r,a0,a1){var f=function(a){return Math.round(cx+r*Math.cos(a*PI/180))+' '+Math.round(cy+r*Math.sin(a*PI/180));};return 'M'+f(a0)+'A'+r+' '+r+' 0 0 1 '+f(a1);}
    function turbine(x,y,h,rot){var hy=y-h,L=h*.52,o='<path d="M'+x+' '+y+'V'+hy+'" stroke="#f6f8f6" stroke-width="'+Math.max(2,h/14)+'"/>';
      for(var k=0;k<3;k++){var a=(rot+k*120)*PI/180;o+='<path d="M'+x+' '+hy+'L'+Math.round(x+L*Math.cos(a))+' '+Math.round(hy+L*Math.sin(a))+'" stroke="#fff" stroke-width="'+Math.max(2,h/17)+'" stroke-linecap="round"/>';}
      return o+'<circle cx="'+x+'" cy="'+hy+'" r="'+Math.max(2.5,h/22)+'" fill="#e9eef0"/>';}
    function person(x,y,c){return '<circle cx="'+x+'" cy="'+(y-36)+'" r="7" fill="#0f1626"/><path d="M'+(x-11)+' '+y+'Q'+(x-12)+' '+(y-28)+' '+x+' '+(y-30)+'Q'+(x+12)+' '+(y-28)+' '+(x+11)+' '+y+'Z" fill="#0f1626"/><rect x="'+(x+9)+'" y="'+(y-14)+'" width="12" height="14" rx="2" fill="'+c+'"/>';}
    /* ---------- nine sector scenes ---------- */
    var S=[
     {t:['01 – BANKING &','FINANCIAL SERVICES'],g:'Secure payments and core banking',c1:'#e6c98e',c2:'#4d6486',p1:'#ffd56e',p2:'#c47608',bc:'#22314d',fc:'rgba(255,255,255,.2)',sd:11,far:1,near:1,
      pic:'<path d="M58 114 155 68 252 114Z" fill="url(#p)"/><path d="M58 114 155 68 252 114" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><circle cx="155" cy="100" r="8" fill="#fff" fill-opacity=".9"/><rect x="58" y="114" width="194" height="12" fill="#f4f6fa"/>'+cols(74,6,32,126,60,17,'#f4f6fa','#c5cedc')+'<rect x="52" y="186" width="206" height="9" fill="url(#p)"/><rect x="42" y="195" width="226" height="11" fill="#e8edf5"/><g stroke="#8a5a05" stroke-width="1"><ellipse cx="26" cy="204" rx="17" ry="6" fill="#e9a91c"/><ellipse cx="26" cy="198" rx="17" ry="6" fill="#f3bb35"/><ellipse cx="26" cy="192" rx="17" ry="6" fill="#ffd56e"/><ellipse cx="284" cy="204" rx="17" ry="6" fill="#e9a91c"/><ellipse cx="284" cy="198" rx="17" ry="6" fill="#f3bb35"/></g><path d="M190 58 212 44 228 52 262 26M262 26 252 28M262 26 260 36" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'},
     {t:['02 – HEALTHCARE'],g:'Connected care and clinical systems',c1:'#cfe9e3',c2:'#4a7f84',p1:'#69e592',p2:'#17884a',bc:'#2c5560',fc:'rgba(255,255,255,.22)',sd:23,far:1,near:0,
      pic:'<path d="M10 30H100L110 14 122 46 132 24 140 30H300" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.5" stroke-linejoin="round"/><rect x="62" y="92" width="186" height="114" fill="#eef4f6"/><rect x="62" y="92" width="186" height="14" fill="url(#p)"/>'+grid(74,114,6,3,28,24,16,14,'#8fc7d6')+'<rect x="136" y="170" width="38" height="36" fill="#6fa9bb"/><rect x="128" y="162" width="54" height="8" fill="url(#p)"/><circle cx="155" cy="72" r="26" fill="#fff"/><rect x="149" y="56" width="12" height="32" fill="url(#p)"/><rect x="139" y="66" width="32" height="12" fill="url(#p)"/><rect x="214" y="180" width="64" height="24" rx="4" fill="#fff"/><path d="M262 180H274L282 192V204H262Z" fill="#e3eaf1"/><rect x="214" y="192" width="64" height="5" fill="url(#p)"/><rect x="226" y="183" width="4" height="12" fill="#e03b3b"/><rect x="222" y="187" width="12" height="4" fill="#e03b3b"/><circle cx="222" cy="178" r="3" fill="#ff4b4b"/><circle cx="230" cy="206" r="6" fill="#10243f"/><circle cx="266" cy="206" r="6" fill="#10243f"/>'},
     {t:['03 – MANUFACTURING'],g:'Smart factories and predictive upkeep',c1:'#f0b27a',c2:'#3d4a60',p1:'#ff9a4d',p2:'#c0400c',bc:'#2a3446',fc:'rgba(255,255,255,.16)',sd:37,far:1,near:0,
      pic:'<g fill="#fff" fill-opacity=".33"><circle cx="158" cy="62" r="10"/><circle cx="170" cy="48" r="13"/><circle cx="186" cy="34" r="16"/></g><rect x="150" y="72" width="14" height="60" fill="#2c3646"/><rect x="176" y="86" width="12" height="46" fill="#2c3646"/><rect x="24" y="128" width="170" height="78" fill="#3a4658"/><path d="M24 128V104L64 128V104L104 128V104L144 128V104L184 128Z" fill="#2c3646"/>'+grid(36,142,7,2,23,26,12,12,'#ffcf7a')+'<circle cx="248" cy="62" r="22" fill="none" stroke="url(#p)" stroke-width="11" stroke-dasharray="9 8"/><circle cx="248" cy="62" r="11" fill="none" stroke="#fff" stroke-width="3"/><rect x="214" y="190" width="62" height="16" rx="3" fill="#e9eef5"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M244 190 226 150 262 124" stroke="url(#p)" stroke-width="12"/><path d="M262 124 280 118M262 124 276 138" stroke="#fff" stroke-width="5"/></g><circle cx="244" cy="188" r="9" fill="#fff"/><circle cx="226" cy="150" r="8" fill="#fff"/><circle cx="262" cy="124" r="7" fill="#fff"/><rect x="10" y="206" width="290" height="8" fill="#1d2735"/><rect x="40" y="190" width="24" height="16" fill="url(#p)"/><rect x="82" y="190" width="24" height="16" fill="#fff" fill-opacity=".92"/><rect x="124" y="190" width="24" height="16" fill="url(#p)"/>'},
     {t:['04 – RETAIL &','E-COMMERCE'],g:'Seamless omnichannel commerce',c1:'#e8cfe8',c2:'#5a4a83',p1:'#ff7dba',p2:'#aa1c68',bc:'#2a2140',fc:'rgba(255,255,255,.18)',sd:41,far:1,near:0,
      pic:'<rect x="34" y="104" width="242" height="102" fill="#2a2140"/><rect x="44" y="132" width="222" height="66" fill="url(#wm)"/><path d="M44 154H266M44 176H266" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>'+grid(52,141,9,1,24,0,13,12,'url(#p)')+grid(58,163,9,1,24,0,13,12,'#fff')+(function(){var o='';for(var i=0;i<12;i++)o+='<path d="M'+(34+i*20.2)+' 104h20.2l-3 26h-20.2z" fill="'+(i%2?'#fff':'url(#p)')+'"/>';return o;})()+'<rect x="96" y="74" width="118" height="24" rx="4" fill="url(#p)"/><circle cx="116" cy="86" r="6" fill="#fff"/><rect x="130" y="82" width="68" height="8" rx="2" fill="#fff" fill-opacity=".9"/>'+person(70,206,'#ff7dba')+person(150,206,'#ffd56e')+person(236,206,'#59deff')},
     {t:['05 – EDUCATION'],g:'Digital learning and campus tech',c1:'#e3d4f3',c2:'#4c5890',p1:'#c3a8ff',p2:'#5b36cc',bc:'#2a3160',fc:'rgba(255,255,255,.18)',sd:53,far:1,near:0,
      pic:'<path d="M108 100A47 44 0 0 1 202 100Z" fill="url(#p)"/><rect x="104" y="98" width="102" height="6" fill="#fff"/><path d="M155 58V44" stroke="#fff" stroke-width="2"/><path d="M155 44 170 49 155 54Z" fill="#ffe27a"/><path d="M44 132 155 98 266 132Z" fill="url(#p)"/><rect x="50" y="132" width="210" height="74" fill="#ece6f6"/>'+cols(62,7,30,134,54,14,'#fff','#cfc6e4')+'<rect x="44" y="188" width="222" height="8" fill="url(#p)"/><rect x="36" y="196" width="238" height="10" fill="#e8e1f3"/><g transform="rotate(-14 252 52)"><path d="M252 36 286 50 252 64 218 50Z" fill="#1a1530"/><path d="M234 58V70Q252 80 270 70V58" fill="#1a1530"/><path d="M280 52V70" stroke="#ffe27a" stroke-width="2.5"/><circle cx="280" cy="72" r="3" fill="#ffe27a"/></g><rect x="12" y="196" width="40" height="8" fill="#e04b4b"/><rect x="16" y="188" width="34" height="8" fill="#2f6fe0"/>'},
     {t:['06 –','TELECOMMUNICATIONS'],g:'Network automation and 5G services',c1:'#8db4e0',c2:'#1a3558',p1:'#7ef0d2',p2:'#0f8f7a',bc:'#0f2038',fc:'rgba(255,255,255,.16)',sd:67,far:1,near:1,
      pic:tower(58,112,208,18,'#0a1730',3)+tower(262,124,208,15,'#0a1730',2.5)+'<circle cx="58" cy="110" r="3" fill="#ff5a5a"/><circle cx="262" cy="122" r="3" fill="#ff5a5a"/>'+tower(155,46,208,42,'#0a1730',4)+'<rect x="137" y="56" width="9" height="24" rx="2" fill="#eef2f8"/><rect x="164" y="56" width="9" height="24" rx="2" fill="#eef2f8"/><rect x="150" y="62" width="10" height="20" rx="2" fill="#dfe6f0"/><g transform="rotate(-18 190 98)"><ellipse cx="190" cy="98" rx="9" ry="14" fill="#f4f7fb"/><ellipse cx="193" cy="98" rx="5" ry="9" fill="#b9c6d8"/></g><path d="M176 100 168 103" stroke="#0a1730" stroke-width="2"/><circle cx="155" cy="44" r="12" fill="#ff4b4b" fill-opacity=".28"/><circle cx="155" cy="44" r="4" fill="#ff5a5a"/><g fill="none" stroke="#fff" stroke-linecap="round"><path d="'+arc(155,66,34,-48,48)+'M'+arc(155,66,34,132,228).slice(1)+'" stroke-opacity=".9" stroke-width="3"/><path d="'+arc(155,66,52,-46,46)+'M'+arc(155,66,52,134,226).slice(1)+'" stroke-opacity=".62" stroke-width="2.6"/><path d="'+arc(155,66,70,-44,44)+'M'+arc(155,66,70,136,224).slice(1)+'" stroke-opacity=".38" stroke-width="2.2"/></g><path d="M0 216Q70 202 150 214T310 208" fill="none" stroke="url(#p)" stroke-width="3"/><path d="M0 216Q70 202 150 214T310 208" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1" stroke-dasharray="3 9"/><g transform="rotate(10 252 170)"><rect x="228" y="130" width="46" height="82" rx="9" fill="#0b1424" stroke="#d7e0ee" stroke-width="2.5"/><rect x="233" y="138" width="36" height="66" rx="5" fill="#123a6a"/><text x="251" y="162" text-anchor="middle" font-size="15" font-weight="700" fill="#7ef0d2" font-family="Arial,sans-serif">5G</text><g fill="#fff"><rect x="238" y="188" width="5" height="8"/><rect x="246" y="182" width="5" height="14"/><rect x="254" y="176" width="5" height="20"/><rect x="262" y="170" width="5" height="26"/></g></g>'},
     {t:['07 – GOVERNMENT &','PUBLIC SECTOR'],g:'Secure citizen services at scale',c1:'#f0d2bf',c2:'#5d5668',p1:'#ffb49e',p2:'#c24a2c',bc:'#2d2838',fc:'rgba(255,255,255,.2)',sd:79,far:1,near:0,
      pic:'<path d="M155 58V36" stroke="#fff" stroke-width="2.5"/><path d="M155 36 182 42 155 50Z" fill="url(#p)"/><path d="M115 98A40 38 0 0 1 195 98Z" fill="#f2f2f6"/><path d="M155 60A40 38 0 0 1 195 98H155Z" fill="#d6d6e2"/><rect x="110" y="98" width="90" height="12" fill="#fff"/><rect x="36" y="130" width="76" height="76" fill="#e9e6ec"/><rect x="198" y="130" width="76" height="76" fill="#e9e6ec"/>'+grid(46,142,3,2,24,28,12,16,'#6b7da0')+grid(208,142,3,2,24,28,12,16,'#6b7da0')+'<path d="M100 130 155 110 210 130Z" fill="url(#p)"/><rect x="100" y="130" width="110" height="76" fill="#f4f2f6"/>'+cols(106,5,22,134,52,12,'#fff','#cdc8d6')+'<rect x="92" y="188" width="126" height="8" fill="url(#p)"/><rect x="30" y="196" width="250" height="10" fill="#e8e5ec"/>'},
     {t:['08 – LOGISTICS &','SUPPLY CHAIN'],g:'Real-time tracking and routing',c1:'#f2c28f',c2:'#285a82',p1:'#59deff',p2:'#1170a8',bc:'#1d3350',fc:'rgba(255,255,255,.18)',sd:97,far:1,near:0,
      pic:'<path d="M30 70Q150 6 272 56" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 6"/><rect x="0" y="168" width="310" height="102" fill="url(#sea)"/><path d="M24 166H286L262 200H52Z" fill="#17283f"/><path d="M24 166H286V172H24Z" fill="#c0392b"/>'+(function(){var o='',C=['url(#p)','#fff','#f08a24','#2f6fe0','#d64545'],n=[8,7,5];for(var r=0;r<3;r++)for(var c=0;c<n[r];c++)o+='<rect x="'+(40+c*28+r*14)+'" y="'+(149-r*18)+'" width="26" height="17" fill="'+C[(r+c)%5]+'"/>';return o;})()+'<path d="M246 168V70H292M246 84 292 70M268 70V100" stroke="#e8552b" stroke-width="5" fill="none"/><path d="M268 100V118" stroke="#fff" stroke-width="2"/><rect x="258" y="118" width="20" height="14" fill="url(#p)"/><path d="M0 214Q40 208 80 214T160 214T240 214T310 214" stroke="#fff" stroke-opacity=".3" fill="none"/>'},
     {t:['09 – ENERGY &','UTILITIES'],g:'Smart grids and sustainable power',c1:'#f6c38a',c2:'#2c6a62',p1:'#d4f56a',p2:'#4f9b17',bc:'#1d4a3a',fc:'rgba(255,255,255,.2)',sd:5,far:0,near:0,
      pic:'<circle cx="245" cy="66" r="20" fill="#fff3b0"/><path d="M0 190Q70 150 140 180T310 160V270H0Z" fill="#2b5e3f"/>'+turbine(84,194,96,12)+turbine(168,190,128,52)+turbine(248,184,84,100)+'<path d="M0 210Q90 176 170 200T310 190V270H0Z" fill="#1f4a33"/>'+(function(){var o='';for(var i=0;i<7;i++)o+='<path d="M'+(10+i*42)+' 220 l14 -17 h30 l-14 17z" fill="#16335b" stroke="#7fb2ff" stroke-width="1"/>';return o;})()}
    ];
    var NC=S.length;
    function art(s){
      var tx='',n=s.t.length,b0=230-(n-1)*28;
      s.t.forEach(function(l,k){tx+='<text x="22" y="'+(b0+k*28)+'" font-size="21" font-weight="700" fill="#fff" font-family="Arial,Helvetica,sans-serif">'+l.replace(/&/g,'&amp;')+'</text>';});
      tx+='<text x="22" y="254" font-size="13" fill="#fff" fill-opacity=".92" font-family="Arial,Helvetica,sans-serif">'+s.g+'</text>';
      return '<svg xmlns="http://www.w3.org/2000/svg" width="310" height="270" viewBox="0 0 310 270"><defs>'+
        '<linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+s.c1+'"/><stop offset="1" stop-color="'+s.c2+'"/></linearGradient>'+
        '<radialGradient id="g"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'+
        '<linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+s.p1+'"/><stop offset="1" stop-color="'+s.p2+'"/></linearGradient>'+
        '<linearGradient id="wm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9bd"/><stop offset="1" stop-color="#ffb46a"/></linearGradient>'+
        '<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b7fae"/><stop offset="1" stop-color="#0b2a47"/></linearGradient>'+
        '<linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset=".52" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#020b1c" stop-opacity=".94"/></linearGradient>'+
        '<pattern id="wa" width="8" height="10" patternUnits="userSpaceOnUse"><rect width="8" height="10" fill="'+s.bc+'"/><rect x="2" y="3" width="3" height="4" fill="#ffe7a0" fill-opacity=".82"/></pattern>'+
        '<pattern id="wb" width="10" height="12" patternUnits="userSpaceOnUse"><rect width="10" height="12" fill="'+s.bc+'"/><rect x="3" y="4" width="3" height="4" fill="#ffe7a0" fill-opacity=".45"/></pattern>'+
        '</defs><rect width="310" height="270" fill="url(#b)"/><circle cx="235" cy="92" r="130" fill="url(#g)"/>'+
        (s.far?city(172,s.fc,34,84,s.sd):'')+(s.near?city(208,'w',40,112,s.sd+7):'')+s.pic+
        '<rect width="310" height="270" fill="url(#t)"/>'+tx+'</svg>';
    }
    /* ---------- cylinder: 5 physical slots, 9 textures, each built only when first needed ---------- */
    var R=235,NS=11,SH=270/NS,CARD=72,STEP=6,SL=5,ring=hero.querySelector('#ring'),sl=[],slotCard=[],made={};
    function ensure(c){if(made[c])return;var u='data:image/svg+xml;utf8,'+encodeURIComponent(art(S[c])),el=document.createElement('style');
      el.textContent='.s'+c+'{background-image:url("'+u+'")}';document.head.appendChild(el);styleEls.push(el);made[c]=1;(new Image()).src=u;}
    for(var s0=0;s0<SL;s0++){slotCard[s0]=-1;for(var j=0;j<NS;j++){
      var d=document.createElement('div'),phi=-s0*CARD+((NS-1)/2-j)*STEP;
      d.className='sl';d.style.transform='rotateX('+phi+'deg) translateZ('+R+'px)';d.style.backgroundPosition='0 '+(-j*SH)+'px';
      if(j===0)d.style.borderRadius='20px 20px 0 0';if(j===NS-1)d.style.borderRadius='0 0 20px 20px';
      var u2=document.createElement('u');d.appendChild(u2);ring.appendChild(d);sl.push({el:d,u:u2,phi:phi,slot:s0});}}
    function assign(k){for(var s=0;s<SL;s++){var m=(((s-k)%SL)+SL)%SL,dd=m>2?m-SL:m,c=(((k+dd)%NC)+NC)%NC;
      if(slotCard[s]!==c){ensure(c);slotCard[s]=c;for(var i=0;i<sl.length;i++)if(sl[i].slot===s)sl[i].el.className='sl s'+c;}}}
    var A=0,lastA=null,idx=0,goal=0,from=0,to=0,t0=0,dur=700,tw=false,prog=0,PERIOD=1100,live=hero.querySelector('#live');
    assign(0);
    (function warm(c){if(!alive||c>=NC)return;ensure(c);setTimeout(function(){warm(c+1);},120);})(0);
    function ease(p){return p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;}
    function shade(){for(var i=0;i<sl.length;i++){var w=(((sl[i].phi+A)%360)+540)%360-180;sl[i].u.style.opacity=Math.min(.82,Math.abs(w)/100*.8).toFixed(2);}}
      /* ================= scene manager and the four new scenes ================= */
    var $=function(i){return hero.querySelector('#'+i);},W=0,H=0,dpr=Math.min(devicePixelRatio||1,1.5);
    var D5='<path fill="#f5a623" d="M8 0H86V22H36V42C52 36 82 40 86 66C90 96 64 112 22 106L16 86C42 90 58 82 56 68C54 58 40 56 28 64L8 56Z"/><path fill="#f5a623" d="M70 78 98 54 84 88Z" opacity=".9"/>';
    var D9='<g fill="none" stroke="#f5a623" stroke-width="20"><ellipse cx="46" cy="36" rx="26" ry="24"/><path d="M72 38C74 80 64 102 34 102C22 102 14 98 8 92"/></g><path fill="#f5a623" d="M82 70 108 46 98 80Z" opacity=".9"/>';
    function logo(d,a,b){return '<svg class="logo" viewBox="0 0 300 176" role="img" aria-label="'+a+' '+b+'">'+d+'<polygon fill="#f5a623" points="0,138 40,138 20,172"/><text x="50" y="136" font-size="26">'+a+'</text><text x="50" y="166" font-size="26">'+b+'</text></svg>';}
    $('l2').innerHTML=logo(D9,'Key sectors of','our transformation');
    $('l3').innerHTML=logo(D9,'Key sector','journey');
    $('l4').innerHTML=logo(D9,'Sectors, one','technology stack');
    function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
    function eio(u){return u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;}

    /* ---- scene 1: wireframe city behind the opening statement ---- */
    var cc=$('cityCv'),cg=cc.getContext('2d'),BL=[],TT=0;
    function mkCity(){var r=7;function rnd(){r=(r*9301+49297)%233280;return r/233280;}BL=[];
      for(var L=0;L<2;L++){var x=-60;while(x<W+200){var w=36+rnd()*60,h=(L?150:90)+rnd()*(L?300:260);BL.push({L:L,x:x,w:w,h:h});x+=w+8+rnd()*26;}}}
    function drawCity(t){cg.clearRect(0,0,W,H);var tot=W+260;
      for(var L=0;L<2;L++){for(var i=0;i<BL.length;i++){var b=BL[i];if(b.L!==L)continue;
        var sh=(t*(L?14:7))%tot,xx=(((b.x+130-sh)%tot)+tot)%tot-130,base=H*(L?.9:.8),top=base-b.h,dx=b.w*.35,dy=b.w*.2,a=L?.36:.2;
        cg.strokeStyle='rgba(150,205,255,'+a+')';cg.lineWidth=1;cg.fillStyle='rgba(60,130,220,'+(L?.1:.06)+')';
        cg.fillRect(xx,top,b.w,b.h);cg.strokeRect(xx,top,b.w,b.h);
        cg.beginPath();cg.moveTo(xx+b.w,top);cg.lineTo(xx+b.w+dx,top-dy);cg.lineTo(xx+b.w+dx,base-dy);cg.lineTo(xx+b.w,base);cg.fill();cg.stroke();
        cg.beginPath();cg.moveTo(xx,top);cg.lineTo(xx+dx,top-dy);cg.lineTo(xx+b.w+dx,top-dy);cg.lineTo(xx+b.w,top);cg.stroke();
        cg.strokeStyle='rgba(150,205,255,'+(a*.45)+')';cg.beginPath();
        for(var y=top+16;y<base;y+=16){cg.moveTo(xx,y);cg.lineTo(xx+b.w,y);}cg.stroke();}}
      cg.fillStyle='rgba(170,215,255,.06)';
      for(var k=0;k<7;k++){cg.beginPath();cg.arc(k*W/7+Math.sin(t*.2+k)*40,H*(.25+.4*((k*37)%10)/10),20+(k%3)*14,0,PI*2);cg.fill();}
      cg.lineWidth=2;for(var q=0;q<8;q++){var sx=((q*190+t*(80+q*14))%(W+200))-100,sy=H*.9+(q%4)*10;
        cg.strokeStyle=q%2?'rgba(255,100,100,.5)':'rgba(255,255,255,.5)';cg.beginPath();cg.moveTo(sx,sy);cg.lineTo(sx+60,sy);cg.stroke();}}

    /* ---- ribbon (scenes 2 and 4) ---- */
    var rc=$('rib'),rx=rc.getContext('2d'),T=0,ribUntil=0;
    var PRE=[{N:40,wk:.105,amb:.82,P:[[0,.83],[.1,.8],[.23,.97],[.36,.8],[.46,.66],[.6,.4],[.72,.37],[.8,.33],[.88,.1],[.95,-.06],[1.05,-.1]]},
             {N:15,wk:.15,amb:.55,P:[[0,.55],[.1,.6],[.2,.78],[.3,.9],[.38,.7],[.46,.62],[.6,.58],[.72,.7],[.8,.75],[.9,.4],[.97,.2],[1.08,.1]]}];
    var RP=PRE[0];
    function cr(a,b,c,d,t){return .5*(2*b+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);}
    function cyp(u){var P=RP.P,n=P.length,i=0;while(i<n-2&&u>P[i+1][0])i++;var t=clamp((u-P[i][0])/(P[i+1][0]-P[i][0]),0,1);
      return cr(P[Math.max(i-1,0)][1],P[i][1],P[i+1][1],P[Math.min(i+2,n-1)][1],t);}
    function ribbon(){var N=RP.N,AMB=Math.round((N-1)*RP.amb),xs=[],cs=[],ws=[],x,n=0;
      var por=W<H*.9,Wv=Math.max(W,H*1.35);for(x=-10;x<=W+10;x+=12){var u=por?.2+x/W*.46:.5+(x-W/2)/Wv;xs[n]=x;cs[n]=por?H*(.6+(cyp(u)-.72)*.34)+6*Math.sin(u*6+T*.6):cyp(u)*H+10*Math.sin(u*6+T*.6);ws[n]=(por?H*.85:H)*RP.wk*(1+.4*Math.sin(u*3+1))*Math.cos(u*7.5-T*.45+1);n++;}
      for(var k=0;k<N;k++){var s=k/(N-1)*2-1;rx.beginPath();
        for(var i=0;i<n;i++){var y=cs[i]+ws[i]*s+ws[i]*.18*s*s;i?rx.lineTo(xs[i],y):rx.moveTo(xs[i],y);}
        if(k===AMB){rx.strokeStyle='#f5a623';rx.lineWidth=2.6;}else{rx.strokeStyle='rgba(75,155,240,'+(.2+.5*Math.abs(s)).toFixed(2)+')';rx.lineWidth=N>20?.9:1.4;}
        rx.stroke();}}

      var ICO=['<path d="M3 10 12 4l9 6H3zM5 12v6M9 12v6M15 12v6M19 12v6M3 20h18"/>','<circle cx="12" cy="12" r="9"/><path d="M12 7v10M7 12h10"/>','<circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>','<path d="M3 5h3l2 10h10l2-7H7"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>','<path d="M12 4 2 9l10 5 10-5zM6 12v4c3 2 9 2 12 0v-4"/>','<path d="M12 12v9M7 8a7 7 0 0 1 10 0M4 5a11 11 0 0 1 16 0"/><circle cx="12" cy="11" r="1.5"/>','<path d="M6 12a6 6 0 0 1 12 0zM4 12h16M6 12v7M10 12v7M14 12v7M18 12v7M3 20h18"/>','<path d="M2 7h12v9H2zM14 10h4l4 3v3h-8"/><circle cx="6" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/>','<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>'];
    /* ---- shared 3D helpers ---- */
    function cnv(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c;}
    function ctex(c){var t=new THREE.CanvasTexture(c);t.anisotropy=4;return t;}
    function mkR(canvas,alpha){try{var r=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:alpha});r.setPixelRatio(dpr);return r;}catch(e){return null;}}
    function drawIco(x,ico,px,py,s,col){x.save();x.translate(px,py);x.scale(s/24,s/24);x.strokeStyle=col;x.lineWidth=1.5;x.lineCap='round';x.lineJoin='round';
      (ico.match(/<path d="([^"]+)"/g)||[]).forEach(function(m){x.stroke(new Path2D(m.slice(9,-1)));});
      (ico.match(/<circle [^>]+>/g)||[]).forEach(function(m){var a=/cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/.exec(m);if(a){x.beginPath();x.arc(+a[1],+a[2],+a[3],0,6.283);x.stroke();}});x.restore();}
    function wrapT(x,text,maxW){var w=text.split(' '),l=[],cur='';w.forEach(function(t){var tt=cur?cur+' '+t:t;if(x.measureText(tt).width>maxW&&cur){l.push(cur);cur=t;}else cur=tt;});if(cur)l.push(cur);return l;}
    function glowTex(streak){var c=cnv(128,128),x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.18,'rgba(190,225,255,.75)');g.addColorStop(1,'rgba(60,140,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
      if(streak){x.fillStyle='rgba(220,238,255,.8)';x.fillRect(0,62,128,4);x.fillRect(62,0,4,128);}return ctex(c);}
    function lights(s){s.add(new THREE.AmbientLight(0x9cc4ff,.9));var a=new THREE.DirectionalLight(0xffffff,.9);a.position.set(4,9,6);s.add(a);var b=new THREE.PointLight(0x5ab0ff,1.2,60);b.position.set(-8,8,6);s.add(b);}

    /* ================= scene 3: pin journey over a glowing grid ================= */
    var g3={ok:false,pins:[],lbl:[],sp:[],side:7.5},NP=9;
    function initS3(){
      if(g3.ok)return;
      var r=mkR($('gl3'),false);if(!r)return;g3.r=r;
      var s=g3.s=new THREE.Scene(),c=g3.c=new THREE.PerspectiveCamera(40,1,.1,500);
      var bg=cnv(4,512),bx=bg.getContext('2d'),gr=bx.createLinearGradient(0,0,0,512);
      [[0,'#175287'],[.2,'#144b7d'],[.36,'#1c5a8f'],[.5,'#164772'],[.66,'#133a5d'],[.82,'#0d2a45'],[1,'#07101f']].forEach(function(a){gr.addColorStop(a[0],a[1]);});bx.fillStyle=gr;bx.fillRect(0,0,4,512);
      s.background=ctex(bg);s.fog=new THREE.Fog(0x1a5689,40,170);lights(s);
      /* path through the pins */
      var pts=[];for(var k=0;k<=NP+1;k++)pts.push(new THREE.Vector3((k-.5)*9.4,0,4.2*Math.sin((k-.5)*.95+.5)));
      g3.cv=new THREE.CatmullRomCurve3(pts);
      /* grid, turned like the reference */
      var gg=new THREE.Group();gg.rotation.y=.52;s.add(gg);
      var gc2=cnv(256,256),gx2=gc2.getContext('2d');gx2.strokeStyle='rgba(175,218,255,.95)';gx2.lineWidth=3;gx2.strokeRect(0,0,256,256);gx2.strokeStyle='rgba(120,180,255,.55)';gx2.lineWidth=2;gx2.beginPath();gx2.moveTo(128,0);gx2.lineTo(128,256);gx2.moveTo(0,128);gx2.lineTo(256,128);gx2.stroke();
      var gtx=ctex(gc2);gtx.wrapS=gtx.wrapT=THREE.RepeatWrapping;gtx.repeat.set(150,150);gtx.anisotropy=r.capabilities.getMaxAnisotropy();
      var pln=new THREE.Mesh(new THREE.PlaneGeometry(900,900),new THREE.MeshBasicMaterial({map:gtx,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));pln.rotation.x=-Math.PI/2;gg.add(pln);
      /* glowing ribbon path (wide soft layer + bright core) */
      function strip(w,col,op){var P=[],idx=[],n=260;for(var q=0;q<=n;q++){var t=q/n,p=g3.cv.getPoint(t),tg=g3.cv.getTangent(t),nx=-tg.z,nz=tg.x,tp=Math.min(1,Math.min(t,1-t)*14),hw=w*.5*(.25+.75*tp);
          P.push(p.x+nx*hw,.04,p.z+nz*hw,p.x-nx*hw,.04,p.z-nz*hw);if(q<n){var b=q*2;idx.push(b,b+1,b+2,b+1,b+3,b+2);}}
        var geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setIndex(idx);
        var m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending}));s.add(m);}
      strip(.9,0x4a9cff,.2);strip(.42,0x7fb8ff,.5);strip(.15,0xcfe6ff,.95);
      /* sparkles on grid intersections */
      var gt=glowTex(true);for(var q2=0;q2<16;q2++){var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
        var pp=g3.cv.getPoint(Math.random());sp.position.set(pp.x+(Math.random()-.5)*90,.05,pp.z+(Math.random()-.5)*90);var sc=1.4+Math.random()*2.4;sp.scale.set(sc,sc,1);sp.userData.ph=Math.random()*6;sp.userData.base=sc;s.add(sp);g3.sp.push(sp);}
      /* pins and labels */
      var prof=[new THREE.Vector2(0,0)];for(var j=1;j<=6;j++){var tt=j/6;prof.push(new THREE.Vector2(.415*tt*tt+.05*tt,.69*tt));}
      for(var ph=-48;ph<=90;ph+=6){var rd=ph*Math.PI/180;prof.push(new THREE.Vector2(Math.max(0,.62*Math.cos(rd)),1.15+.62*Math.sin(rd)));}
      var pinGeo=new THREE.LatheGeometry(prof,40);
      for(var i=1;i<=NP;i++){
        var t=i/(NP+1),p0=g3.cv.getPoint(t),grp=new THREE.Group();grp.position.copy(p0);grp.scale.setScalar(.8);
        var body=new THREE.Mesh(pinGeo,new THREE.MeshStandardMaterial({color:0x3f86d4,metalness:.6,roughness:.25,emissive:0x0f4a96,emissiveIntensity:.55}));grp.add(body);
        var face=new THREE.Group();face.position.y=1.15;grp.add(face);
        var rim=new THREE.Mesh(new THREE.TorusGeometry(.5,.05,12,48),new THREE.MeshStandardMaterial({color:0xe6f0ff,metalness:.8,roughness:.2,emissive:0x5c8ccc,emissiveIntensity:.4}));rim.position.z=.66;face.add(rim);
        var nc=cnv(256,256),nx=nc.getContext('2d'),ng=nx.createRadialGradient(128,110,10,128,128,120);ng.addColorStop(0,'#5aa2ee');ng.addColorStop(1,'#24609f');nx.fillStyle=ng;nx.beginPath();nx.arc(128,128,120,0,6.283);nx.fill();nx.strokeStyle='rgba(255,255,255,.65)';nx.lineWidth=7;nx.beginPath();nx.arc(128,128,100,0,6.283);nx.stroke();
        nx.fillStyle='#fff';nx.font='600 128px Outfit,Arial,sans-serif';nx.textAlign='center';nx.textBaseline='middle';nx.shadowColor='rgba(0,0,0,.4)';nx.shadowBlur=8;nx.fillText(String(i),128,138);
        var disc=new THREE.Mesh(new THREE.CircleGeometry(.5,40),new THREE.MeshBasicMaterial({map:ctex(nc)}));disc.position.z=.64;face.add(disc);
        /* label: sharp + blurred copies cross-fade by distance */
        var S_=S[i-1],ico=ICO[i-1],mats=[];
        var lg=new THREE.Group();lg.position.set(0,3.2,0);grp.add(lg);
        [false,true].forEach(function(bl){var cc=cnv(1024,512),x=cc.getContext('2d');if(bl&&('filter' in x))x.filter='blur(8px)';
          drawIco(x,ico,40,46,92,'#f5b52b');x.fillStyle='#fff';x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=12;x.font='500 58px Outfit,Arial,sans-serif';
          var tl=wrapT(x,S_.t.join(' '),780),yy=84;tl.forEach(function(l){x.fillText(l,160,yy);yy+=66;});
          x.font='400 42px Outfit,Arial,sans-serif';yy+=14;wrapT(x,S_.g,860).forEach(function(l){x.fillText(l,50,yy);yy+=52;});
          var m=new THREE.MeshBasicMaterial({map:ctex(cc),transparent:true,depthWrite:false,fog:false,opacity:0});mats.push(m);
          var pl=new THREE.Mesh(new THREE.PlaneGeometry(6.8,3.4),m);lg.add(pl);});
        grp.visible=false;s.add(grp);g3.pins.push({g:grp,face:face,lg:lg,mats:mats,shown:false,t:t});
      }
      /* flat ground captions */
      [['Today',.03,2.2],['Tomorrow + AI',.985,3.4]].forEach(function(a){var c2=cnv(1024,256),x=c2.getContext('2d');x.fillStyle='#fff';x.font='italic 500 130px Outfit,Arial,sans-serif';x.textAlign='center';x.shadowColor='rgba(120,190,255,.8)';x.shadowBlur=18;x.fillText(a[0].split('').join(' '),512,170);
        var pl=new THREE.Mesh(new THREE.PlaneGeometry(a[2]*2.6,a[2]*.65),new THREE.MeshBasicMaterial({map:ctex(c2),transparent:true,depthWrite:false,fog:false,opacity:0}));
        var p=g3.cv.getPoint(a[1]),tg=g3.cv.getTangent(a[1]);pl.position.set(p.x-tg.x*.2,.06,p.z+(a[1]<.5?1.6:1.8));pl.rotation.x=-Math.PI/2;pl.rotation.z=Math.atan2(tg.z,tg.x)*-1+.08;s.add(pl);g3.pins.push({cap:pl,shown:false,t:a[1]});});
      g3.ok=true;sizeGL();
    }
    function resetS3(){initS3();if(!g3.ok)return;g3.pins.forEach(function(p){p.shown=false;if(p.g){p.g.visible=false;p.g.position.y=0;}if(p.cap)p.cap.material.opacity=0;});$('l3').classList.remove('off');g3.u=0;}
    function updS3(){
      if(!g3.ok)return;var cvv=g3.cv,c=g3.c,tm=DUR[2];
      var tt=clamp((lt-1.6)/(tm-1.6-3.4),0,1),u=.03+.94*(tt*.78+eio(tt)*.22);
      var p=cvv.getPoint(clamp(u-.045,0,1)),q=cvv.getPoint(clamp(u+.05,0,1)),tg=cvv.getTangent(clamp(u,0,1));
      var nx=-tg.z,nz=tg.x;
      var cam=new THREE.Vector3(p.x-tg.x*3+nx*g3.side,3.8,p.z-tg.z*3+nz*g3.side);
      var look=new THREE.Vector3(q.x,.9,q.z);
      var zt=clamp((lt-(tm-3.0))/2.0,0,1),ze=eio(zt);
      if(ze>0){var m=cvv.getPoint(.5),ov=new THREE.Vector3(m.x-18,34,m.z+46),lk=new THREE.Vector3(m.x,0,m.z);cam.lerp(ov,ze);look.lerp(lk,ze);}
      c.position.copy(cam);c.lookAt(look);
      var T_=performance.now()/1000;
      g3.pins.forEach(function(pi){
        if(pi.g){var d=pi.g.position.distanceTo(cam);if(!pi.shown&&lt>2.1&&(u>pi.t-.115||ze>0)){pi.shown=true;pi.g.visible=true;pi.g.position.y=7;gsap.to(pi.g.position,{y:0,duration:1.1,ease:'bounce.out'});}
          pi.face.lookAt(cam.x,cam.y,cam.z);pi.lg.scale.setScalar(W<500?1.3:W<1024?.9:1);pi.lg.lookAt(cam.x,cam.y+1,cam.z);pi.lg.rotateY(.28);pi.lg.rotateX(-.06);
          var b=clamp((d-21)/9,0,1),vis=pi.shown?1:0;pi.mats[0].opacity=vis*(1-b);pi.mats[1].opacity=vis*b*clamp((46-d)/10,0,1)*.9;}
        else if(pi.cap){var on=lt>1.2+(pi.t>.5?(tm-5):0)&&(pi.t<.5?u<.4:u>.6);pi.cap.material.opacity+=((on?1:0)-pi.cap.material.opacity)*.08;}});
      g3.sp.forEach(function(s){var k=.55+.45*Math.sin(T_*1.8+s.userData.ph);s.material.opacity=k;s.scale.set(s.userData.base*(.8+.3*k),s.userData.base*(.8+.3*k),1);});
      $('l3').classList.toggle('off',lt>2.2);
      g3.r.render(g3.s,c);
    }

    /* ================= scene 4: exploded isometric stack of glass layers ================= */
    var g4={ok:false,slabs:[]},GAP=1.62;
    function circuitTex(seed,center){var c=cnv(512,512),x=c.getContext('2d'),r=seed*7919+13;function rn(){r=(r*9301+49297)%233280;return r/233280;}
      x.strokeStyle='rgba(120,210,255,.55)';x.lineWidth=2;x.fillStyle='rgba(150,225,255,.8)';
      for(var i=0;i<34;i++){var px=Math.floor(rn()*16)*32+16,py=Math.floor(rn()*16)*32+16,l=2+Math.floor(rn()*4),h=rn()<.5;x.beginPath();x.moveTo(px,py);if(h)x.lineTo(px+l*32,py);else x.lineTo(px,py+l*32);x.stroke();x.fillRect(px-3,py-3,6,6);}
      x.strokeStyle='rgba(160,230,255,.8)';x.lineWidth=2.5;for(var k=0;k<4;k++){x.strokeRect(190+k*14,190+k*14,132-k*28,132-k*28);}x.fillStyle='rgba(120,220,255,.35)';x.fillRect(236,236,40,40);
      return ctex(c);}
    function winTex(){var c=cnv(64,128),x=c.getContext('2d');x.fillStyle='#0a1a36';x.fillRect(0,0,64,128);for(var j=0;j<16;j++)for(var i=0;i<8;i++){if(Math.random()<.55){x.fillStyle=Math.random()<.2?'#ffd98a':'#6fd0ff';x.fillRect(i*8+2,j*8+2,4,5);}}return ctex(c);}
    function initS4(){
      if(g4.ok)return;var r=mkR($('gl4'),true);if(!r)return;g4.r=r;
      var s=g4.s=new THREE.Scene();lights(s);
      var cam=g4.c=new THREE.OrthographicCamera(-10,10,10,-10,.1,200);cam.position.set(16,15.5,16);cam.lookAt(0,5.6,0);
      var MD=new THREE.MeshStandardMaterial({color:0x0a1d3d,metalness:.5,roughness:.45,emissive:0x061a35}),
          MG=new THREE.MeshStandardMaterial({color:0x7fc2ff,transparent:true,opacity:.4,emissive:0x2a86d8,emissiveIntensity:.55,depthWrite:false}),
          MC=new THREE.MeshBasicMaterial({color:0x6fdcff}),
          MW=new THREE.MeshStandardMaterial({color:0xeaf3ff,emissive:0x2a5aa0,emissiveIntensity:.35,metalness:.2,roughness:.4}),
          MO=new THREE.MeshStandardMaterial({color:0xffb91f,emissive:0x8a5200,emissiveIntensity:.9,metalness:.5,roughness:.3}),
          MR=new THREE.MeshStandardMaterial({color:0x3fe39a,emissive:0x12a060,emissiveIntensity:.9});
      var WT=winTex(),MK=new THREE.MeshStandardMaterial({color:0xffffff,map:WT,emissive:0xffffff,emissiveMap:WT,emissiveIntensity:.8,metalness:.3,roughness:.5});
      function B(w,h,d,m,x,y,z,p,e){var o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);if(e)o.add(new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry),new THREE.LineBasicMaterial({color:0x8fe0ff,transparent:true,opacity:.75})));p.add(o);return o;}
      function Cy(rt,rb,h,m,x,y,z,p,seg){var o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||24),m);o.position.set(x,y,z);p.add(o);return o;}
      function Sp(r,m,x,y,z,p){var o=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),m);o.position.set(x,y,z);p.add(o);return o;}
      function Ln(a,col,p,op){var o=new THREE.Line(new THREE.BufferGeometry().setFromPoints(a.map(function(q){return new THREE.Vector3(q[0],q[1],q[2]);})),new THREE.LineBasicMaterial({color:col,transparent:true,opacity:op||.9}));p.add(o);return o;}
      function chip(x,z,p){B(.9,.06,.9,MC,x,.1,z,p);B(.55,.07,.55,MW,x,.14,z,p);}
      function node(x,y,z,p){var k=[];for(var i=0;i<6;i++){var a=i/6*6.283;k.push([x+Math.cos(a)*.5,y+Math.sin(a)*.5,z]);Sp(.07,MC,k[i][0],k[i][1],k[i][2],p);}Sp(.1,MW,x,y,z,p);for(var j=0;j<6;j++)Ln([[x,y,z],k[j]],0x7fe3ff,p,.8);Ln(k.concat([k[0]]),0x7fe3ff,p,.5);}
      var CON=[
      function(p){var g=new THREE.Group();   /* banking */
        var ped=new THREE.Mesh(new THREE.ExtrudeGeometry((function(){var h=new THREE.Shape();h.moveTo(-1.5,0);h.lineTo(1.5,0);h.lineTo(0,.7);h.lineTo(-1.5,0);return h;})(),{depth:.9,bevelEnabled:false}),MG);ped.position.set(-.5,1.3,-.45);g.add(ped);
        for(var i=0;i<5;i++)Cy(.1,.1,1.1,MW,-1.5+i*.55+.05,.75,.0,g);B(3.2,.16,1.1,MW,-.5+0,.15,0,g);B(3.2,.16,1.1,MW,-.5,1.2,0,g);
        for(var k=0;k<4;k++)Cy(.38,.38,.09,MO,1.6,.12+k*.1,-1.2,g,28);var cd=B(1.3,.05,.82,MG,1.5,.14,.9,g,true);B(.2,.06,.15,MO,1.1,.18,.9,g);chip(-1.6,1.4,g);return g;},
      function(p){var g=new THREE.Group();   /* healthcare */
        B(.45,1.6,.45,MR,0,.95,0,g);B(1.6,.45,.45,MR,0,.95,0,g);B(1.8,.2,1.8,MG,0,.15,0,g,true);
        Ln([[-2,.45,1.6],[-1.2,.45,1.6],[-1,.95,1.6],[-.8,.2,1.6],[-.5,1.3,1.6],[-.2,.1,1.6],[0,.45,1.6],[2,.45,1.6]],0xffb91f,g);
        for(var i=0;i<2;i++){Cy(.2,.2,.7,MW,1.7,.55,-.4+i*.9,g);Sp(.2,MW,1.7,.9,-.4+i*.9,g);}chip(-1.6,-1.3,g);return g;},
      function(p){var g=new THREE.Group();   /* manufacturing */
        B(1.6,.3,1.6,MD,-.7,.2,0,g,true);var a1=new THREE.Group();a1.position.set(-.7,.35,0);g.add(a1);B(.3,1.5,.3,MW,0,.75,0,a1);Sp(.25,MO,0,1.5,0,a1);var a2=new THREE.Group();a2.position.set(0,1.5,0);a2.rotation.z=-1;a1.add(a2);B(.26,1.2,.26,MC,0,.6,0,a2);B(.5,.12,.2,MO,0,1.25,0,a2);
        var gr=new THREE.Group();gr.position.set(1.3,.7,-.8);g.add(gr);var gc=Cy(.55,.55,.25,MO,0,0,0,gr);gc.rotation.x=1.5708;for(var i=0;i<10;i++){var a=i/10*6.283,t=B(.2,.2,.25,MO,Math.cos(a)*.62,Math.sin(a)*.62,0,gr);t.rotation.z=a;}
        B(3,.12,.7,MD,0,.15,1.5,g,true);B(.5,.4,.5,MC,-.8,.4,1.5,g);B(.5,.4,.5,MW,.4,.4,1.5,g);g.userData.up=function(t){a1.rotation.z=Math.sin(t)*.4;gr.rotation.z=t*.8;};return g;},
      function(p){var g=new THREE.Group();   /* retail */
        B(2.2,1.1,1.5,MD,-.7,.7,-.3,g,true);for(var i=0;i<6;i++)B(.37,.12,1.7,i%2?MW:MO,-1.65+i*.37,1.3,-.2,g);B(1.8,.6,.06,MK,-.7,.7,.5,g);
        var c=new THREE.Group();c.position.set(1.4,.2,1);g.add(c);B(1.1,.5,.8,MG,0,.65,0,c,true);[[-.4,.35],[.4,.35]].forEach(function(w){var o=Cy(.15,.15,.1,MD,w[0],.18,w[1],c);o.rotation.x=1.5708;});Ln([[-.55,1.2,0],[-.7,1.1,0],[-.55,.95,0]],0xffffff,c);
        B(.5,.45,.5,MO,1.5,.3,-1.2,g);B(.4,.35,.4,MC,.9,.28,-1.4,g);chip(-1.7,1.5,g);return g;},
      function(p){var g=new THREE.Group();   /* education */
        B(2,.2,1.4,MC,-.5,.2,.6,g,true);B(1.7,.2,1.2,MO,-.5,.4,.6,g,true);B(1.9,.2,1.3,MW,-.5,.6,.6,g,true);
        var cap=new THREE.Group();cap.position.set(-.5,1.5,.6);g.add(cap);var bd=B(1.7,.1,1.7,MD,0,.3,0,cap,true);bd.rotation.y=.785;Cy(.5,.55,.4,MD,0,0,0,cap);B(.06,.5,.06,MO,.8,.1,.55,cap);
        B(.12,1.4,1.7,MK,1.7,1,-.6,g,true);B(.12,1.1,1.2,MG,-1.8,.8,-.9,g,true);chip(1.4,1.3,g);g.userData.up=function(t){cap.rotation.y=Math.sin(t*.7)*.5;};return g;},
      function(p){var g=new THREE.Group();   /* telecom */
        var tw=Cy(.1,.6,2.6,MG,0,1.4,0,g,6);tw.add(new THREE.LineSegments(new THREE.EdgesGeometry(tw.geometry),new THREE.LineBasicMaterial({color:0x9fe8ff})));
        for(var i=0;i<3;i++){var ring=new THREE.Mesh(new THREE.TorusGeometry(.7+i*.4,.025,8,40),MC);ring.position.y=2.7;ring.rotation.x=1.5708;g.add(ring);}
        var d=Cy(.45,.45,.06,MW,.9,1.8,.5,g);d.rotation.x=1.1;Sp(.12,MO,0,2.8,0,g);node(-1.8,.9,1.2,g);node(1.8,.9,-1.2,g);chip(-1.5,-1.5,g);return g;},
      function(p){var g=new THREE.Group();   /* government */
        B(3.2,.2,2,MW,0,.2,0,g);B(2.8,.2,1.6,MG,0,.4,0,g,true);g.add(function(){var m=new THREE.Mesh(new THREE.SphereGeometry(.9,24,12,0,6.283,0,1.5708),MG);m.position.set(0,1.95,0);return m;}());
        Cy(.7,.75,.3,MW,0,1.75,0,g);B(2.2,.18,1.2,MW,0,1.1,0,g);for(var i=0;i<6;i++)Cy(.08,.08,.7,MW,-1.1+i*.44,.8,.4,g,12);
        B(.04,.8,.04,MW,0,3,0,g);B(.5,.3,.03,MO,.28,3.2,0,g);chip(1.8,1.4,g);return g;},
      function(p){var g=new THREE.Group();   /* logistics */
        B(1.6,.8,.8,MG,-.2,.65,.2,g,true);B(.7,.6,.78,MW,.9,.55,.2,g);[-.7,.3,.9].forEach(function(x){var o=Cy(.2,.2,.1,MD,x,.25,.62,g);o.rotation.x=1.5708;var o2=Cy(.2,.2,.1,MD,x,.25,-.22,g);o2.rotation.x=1.5708;});
        var cs=[MO,MC,MW,MR];for(var i=0;i<4;i++)B(.8,.45,.5,cs[i],-1.4+i*.05,.3+Math.floor(i/2)*.5,-1.3+(i%2)*.55,g,true);
        Ln([[-2,.15,1.5],[-.5,.15,1.6],[1,.15,1.2],[2,.15,1.5]],0xffb91f,g);Sp(.15,MO,1.9,.7,1.5,g);chip(1.6,-1.4,g);return g;},
      function(p){var g=new THREE.Group();   /* energy */
        var ts=[];[[-1.2,.5,1],[1.2,-.4,.7]].forEach(function(a){var t=new THREE.Group();t.position.set(a[0],.2,a[1]);t.scale.setScalar(a[2]);g.add(t);Cy(.05,.1,2.2,MW,0,1.1,0,t,10);var h=new THREE.Group();h.position.set(0,2.2,.1);t.add(h);Sp(.1,MC,0,0,0,h);for(var i=0;i<3;i++){var b=B(.1,1.1,.03,MW,0,.55,0,new THREE.Group());var pv=new THREE.Group();pv.rotation.z=i*2.094;pv.add(b);h.add(pv);}ts.push(h);});
        var sh=new THREE.Shape();sh.moveTo(.2,.9);sh.lineTo(-.4,-.1);sh.lineTo(-.05,-.1);sh.lineTo(-.25,-.9);sh.lineTo(.4,.1);sh.lineTo(.05,.1);sh.lineTo(.2,.9);
        var bo=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.1,bevelEnabled:false}),MO);bo.position.set(0,.9,-1.6);g.add(bo);chip(1.7,1.5,g);chip(-1.7,-1.5,g);g.userData.up=function(t){ts.forEach(function(h,i){h.rotation.z=-t*(1.2-i*.3);});};return g;}
      ];
      var gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(false),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.4,color:0x3a8fff}));gl.scale.set(13,13,1);gl.position.set(0,.2,0);s.add(gl);g4.glow=gl;
      for(var i=0;i<9;i++){
        var sl=new THREE.Group();sl.position.y=i*GAP;s.add(sl);
        var plate=new THREE.Mesh(new THREE.BoxGeometry(5.8,.14,5.8),new THREE.MeshStandardMaterial({color:0x6fb4ff,transparent:true,opacity:.22,emissive:0x1d63b8,emissiveIntensity:.45,depthWrite:false}));sl.add(plate);
        plate.add(new THREE.LineSegments(new THREE.EdgesGeometry(plate.geometry),new THREE.LineBasicMaterial({color:0xa8e4ff,transparent:true,opacity:.95})));
        var cc=new THREE.Mesh(new THREE.PlaneGeometry(5.5,5.5),new THREE.MeshBasicMaterial({map:circuitTex(i+1),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.65}));cc.rotation.x=-1.5708;cc.position.y=.09;sl.add(cc);
        var ct=CON[i](sl);ct.position.y=.1;sl.add(ct);sl.visible=false;g4.slabs.push({g:sl,ct:ct,shown:false});}
      g4.ok=true;sizeGL();
    }
    function resetS4(){initS4();if(!g4.ok)return;s4=-1;g4.slabs.forEach(function(o){o.shown=false;o.g.visible=false;o.g.position.y=9*GAP+8;});$('l4').classList.remove('off');lab4.style.opacity=0;lab4.classList.remove('f');}
    var s4=-1,lab4=$('lab4'),TI=[1.8,3.3,4.8,6.3,7.8,9.3,10.8,12.3,13.8],L4=S.map(function(s){return s.t.join(' ');});
    function setLab(t){lab4.textContent=t;lab4.classList.remove('f');void lab4.offsetWidth;lab4.classList.add('f');lab4.style.opacity=1;}
    function updS4(){
      if(!g4.ok)return;var T_=performance.now()/1000;
      for(var i=0;i<9;i++)if(lt>=TI[i]&&s4<i){s4=i;var o=g4.slabs[i];o.shown=true;o.g.visible=true;o.g.position.y=i*GAP+7;gsap.to(o.g.position,{y:i*GAP,duration:1.1,ease:'power3.out'});setLab(L4[i]);}
      if(lt>=15.4&&s4<9){s4=9;setLab('BUILDING WHAT\u2019S NEXT');}
      g4.slabs.forEach(function(o,i){if(o.shown&&o.g.position.y<i*GAP+.3)o.g.position.y=i*GAP+Math.sin(T_*1.3+i)*.06;if(o.ct.userData.up)o.ct.userData.up(T_);});
      var top=Math.min(8,Math.max(0,s4))*GAP+6.6,v=new THREE.Vector3(0,top,0).project(g4.c);
      lab4.style.top=(((1-v.y)/2)*H-34)+'px';lab4.style.left='50%';
      $('l4').classList.toggle('off',lt>2.2);
      g4.r.render(g4.s,g4.c);
    }
    function sizeGL(){
      if(g3.ok){var as=W/H;g3.r.setSize(W,H,false);g3.c.aspect=as;g3.c.fov=as<1.3?clamp(40*Math.pow(1.3/as,.36),40,64):40;g3.side=as<1.3?Math.max(5.2,7.5-(1.3/as-1)*1.6):7.5;g3.c.updateProjectionMatrix();}
      if(g4.ok){g4.r.setSize(W,H,false);var asp=W/H,hh=Math.max(H<700?10.4:9.6,8/asp);g4.c.left=-hh*asp;g4.c.right=hh*asp;var cy4=asp<1?4.2:6.4;g4.c.top=hh+cy4;g4.c.bottom=-hh+cy4;g4.c.updateProjectionMatrix();}
    }

    /* ---- timeline ---- */
    var DUR=[6.5,18,22,19],cur=-1,lt=0,sceneEls=[$('s1'),$('s2'),$('s3'),$('s4')];
    function enter(i){var prev=cur;if(cur===1||cur===3)ribUntil=performance.now()+900;
      cur=i;lt=0;sceneEls.forEach(function(e,k){e.classList.remove('warp-out','warp-in');e.classList.toggle('on',k===i);});
      var rb=$('rib');rb.classList.remove('wo');rb.classList.toggle('on',i===1||i===3);
      if(prev===1&&i===2){sceneEls[1].classList.add('warp-out');sceneEls[2].classList.add('warp-in');rb.classList.add('wo');}
      if(i===1){RP=PRE[0];prog=0;}
      if(i===2)resetS3();
      if(i===3){RP=PRE[1];resetS4();}}
    function fit(){W=hero.clientWidth;H=hero.clientHeight;
      [rc,cc].forEach(function(c){c.width=W*dpr;c.height=H*dpr;});
      rx.setTransform(dpr,0,0,dpr,0,0);cg.setTransform(dpr,0,0,dpr,0,0);sizeGL();
      mkCity();
      var avail=H-150-70-60,k=Math.max(.5,Math.min(1.35,avail/470,W<500?W/630:W/380));hero.style.setProperty('--k',k.toFixed(3));
      hero.style.setProperty('--k4',Math.max(.45,Math.min(1,H/900,W/520)).toFixed(3));}
    fit();window.addEventListener('resize',fit);
    var usedRIC=typeof window.requestIdleCallback==='function',idleId=(usedRIC?function(f){return window.requestIdleCallback(f);}:function(f){return setTimeout(f,1500);})(function(){if(!alive)return;initS3();idleT2=setTimeout(function(){if(alive)initS4();},900);});
    enter(reduce?1:0);
    var last=performance.now(),vis=true;
    var obs=new IntersectionObserver(function(e){vis=e[0].isIntersecting;});obs.observe(hero);
    (function frame(now){if(!alive)return;rafId=requestAnimationFrame(frame);if(!vis){last=now;return;}
      var dt=Math.min(now-last,60);last=now;
      if(!paused){lt+=dt/1000;T+=dt/1000;TT+=dt/1000;if(lt>=DUR[cur])enter((cur+1)%4);}
      if(cur===0)drawCity(TT);
      if(cur===1){
        if(!tw&&idx!==goal){idx+=goal>idx?1:-1;assign(idx);from=A;to=idx*CARD;t0=now;dur=idx===goal?700:280;tw=true;prog=0;live.textContent=S[((idx%NC)+NC)%NC].t.join(' ');}
        else if(!tw&&!paused){prog+=dt/PERIOD;if(prog>=1){goal=idx+1;prog=0;}}
        if(tw){var p=Math.min((now-t0)/dur,1);A=from+(to-from)*(dur<500?p:ease(p));if(p>=1)tw=false;}
        if(A!==lastA){lastA=A;ring.style.transform='translateZ(-'+R+'px) rotateX('+A+'deg)';shade();}
      }
      if(cur===2)updS3();
      if(cur===3)updS4();
      if(cur===1||cur===3||now<ribUntil){rx.clearRect(0,0,W,H);ribbon();}
    })(last);

    /* ---- controls ---- */
    var pb=$('pause');
    var onPause=function(){paused=!paused;document.body.classList.toggle('hero-paused',paused);pb.classList.toggle('off',paused);pb.setAttribute('aria-label',paused?'Play animation':'Pause animation');};
    pb.addEventListener('click',onPause);
    var sy=null,sceneEl=$('scene');
    var onDown=function(e){sy=e.clientY;};
    var onUp=function(e){if(sy!==null&&Math.abs(e.clientY-sy)>30)goal+=(e.clientY<sy?1:-1);sy=null;};
    var onKey=function(e){if(cur!==1)return;if(e.key==='ArrowDown'||e.key==='ArrowRight')goal++;if(e.key==='ArrowUp'||e.key==='ArrowLeft')goal--;};
    sceneEl.addEventListener('pointerdown',onDown);
    window.addEventListener('pointerup',onUp);
    window.addEventListener('keydown',onKey);

    /* ---- cleanup (React unmount / StrictMode re-run) ---- */
    return function(){
      alive=false;
      if(rafId)cancelAnimationFrame(rafId);
      if(idleId!==null){if(usedRIC&&window.cancelIdleCallback)window.cancelIdleCallback(idleId);else clearTimeout(idleId);}
      if(idleT2)clearTimeout(idleT2);
      obs.disconnect();
      window.removeEventListener('resize',fit);
      window.removeEventListener('pointerup',onUp);
      window.removeEventListener('keydown',onKey);
      pb.removeEventListener('click',onPause);
      sceneEl.removeEventListener('pointerdown',onDown);
      styleEls.forEach(function(el){el.remove();});
      document.body.classList.remove('hero-paused');
      if(g3.r)g3.r.dispose();
      if(g4.r)g4.r.dispose();
      ring.innerHTML='';
    };
    /* eslint-enable */
  }, []);

  return (
    <section className="hero-anim-root" aria-label="Byte Global Technologies Hero Showcase">
      <div ref={heroRef} className="hero">
        <canvas id="rib" aria-hidden="true"></canvas>

        <section className="sc on" id="s1" aria-label="Introduction">
          <canvas id="cityCv" aria-hidden="true"></canvas>
          <p className="stmt">
            <span className="ln" style={{ '--d': '.4s' }}>We will be</span>
            <span className="ln" style={{ '--d': '1.1s' }}>the most trusted</span>
            <span className="ln" style={{ '--d': '1.8s' }}>technology partner</span>
            <span className="ln" style={{ '--d': '2.5s' }}>for nine industries</span>
          </p>
        </section>

        <section className="sc" id="s2" aria-label="Nine industries">
          <div className="col">
            <div id="l2"></div>
            <div className="stage" id="stage">
              <div className="scene" id="scene">
                <div className="tilt">
                  <div className="ring" id="ring"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sc" id="s3" aria-label="Nine industries journey">
          <canvas id="gl3" aria-hidden="true"></canvas>
          <div className="lgc" id="l3"></div>
        </section>

        <section className="sc" id="s4" aria-label="Nine industries stack">
          <div className="lgc" id="l4"></div>
          <canvas id="gl4" aria-hidden="true"></canvas>
          <div className="lab4" id="lab4"></div>
        </section>

        <div className="ctrl">
          <button className="pause" id="pause" aria-label="Pause animation">
            <span><i></i><i></i></span>
          </button>
          <button className="hero-btn" onClick={() => navigate('/industries')}>
            Learn more
          </button>
        </div>
        <div className="sr" aria-live="polite" id="live"></div>
      </div>
    </section>
  );
}

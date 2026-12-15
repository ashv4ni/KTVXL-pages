(() => {
  'use strict';

  // Inline so the same filter works over HTTP and when opening the site from disk.
  // Shift the red lacquer to indigo, preserving the warm engraving in the highlights.
  document.body.insertAdjacentHTML('afterbegin', `
    <svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
      <filter id="midnight-ink" color-interpolation-filters="sRGB">
        <feComponentTransfer result="sky">
          <feFuncR type="table" tableValues="0.02 0.04 0.05 0.07 0.08 0.09 0.11 0.16 0.53 0.87 1"/>
          <feFuncG type="table" tableValues="0.09 0.17 0.22 0.3 0.4 0.5 0.6 0.7 0.8 0.9 1"/>
          <feFuncB type="table" tableValues="0.16 0.27 0.31 0.34 0.42 0.51 0.6 0.7 0.8 0.9 1"/>
        </feComponentTransfer>
        <feColorMatrix in="SourceGraphic" values="0 1.4 -.39 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"/>
        <feBlend in2="sky" mode="lighten"/>
      </filter>
    </svg>`);

  // React Bits ClickSpark (David Haz), adapted for small, self-removing DOM bursts.
  // https://reactbits.dev/animations/click-spark · vendor/react-bits-LICENSE.md
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function spark(anchor) {
    if (reduced.matches||!anchor?.animate) return;
    const count=10;
    const radius=38;
    const burst=document.createElement('span');
    burst.className='tet-spark';
    burst.setAttribute('aria-hidden','true');
    burst.style.left='50%';
    burst.style.top='50%';
    anchor.append(burst);
    for (let i=0;i<count;i++) {
      const star=document.createElement('i');
      const angle=(i+(Math.random()-.5)*.3)*360/count;
      const reach=radius*(.8+Math.random()*.4);
      const rotate=`rotate(${angle}deg)`;
      burst.append(star);
      star.animate([
        {transform:`${rotate} translateY(14px) scale(.3)`,opacity:0},
        {transform:`${rotate} translateY(${reach*.67}px) scale(1)`,opacity:1,offset:.28},
        {transform:`${rotate} translateY(${reach}px) scale(0)`,opacity:0}
      ],{duration:640+Math.random()*200,easing:'cubic-bezier(.22,.64,.35,1)',fill:'forwards'});
    }
    setTimeout(()=>burst.remove(),860);
  }

  // All paths follow the engraving in dinh-mui-2027.webp, in its original pixels.
  const W=2061, H=763, tau=2*Math.PI;
  const goat=new Path2D(`
    M954 210 L1026 163 Q1082 59 1220 110 C1304 113 1365 215 1393 134
    C1418 220 1319 191 1250 156 Q1160 114 1080 171 Q1125 161 1166 174
    L1114 199 Q1152 240 1208 277 L1160 287 Q1276 374 1385 344
    Q1433 330 1490 358 C1507 316 1548 332 1542 291 Q1630 376 1531 394
    Q1558 474 1615 447 L1746 563 L1766 573 L1785 613 L1731 598
    L1618 514 L1582 514 L1650 587 L1681 592 L1707 633 L1635 613
    L1560 546 Q1411 554 1367 471 Q1250 539 1132 493 L1130 517
    L963 432 Q918 417 846 500 L836 535 L779 554 L812 493 L915 405
    Q885 347 805 434 L782 461 L728 476 L780 415 L872 353
    Q890 337 932 361 L993 378 Q1010 328 1046 320 L1045 244 L1000 242
    Q1001 282 955 329 L975 248 Q947 242 954 210 Z`);
  const horn=new Path2D('M1058 165 C1110 100 1211 94 1292 151 Q1388 211 1395 141');
  const lamps=[{x:1769,y:182,r:87,bottom:403},{x:1896,y:284,r:57,bottom:437}];
  const starShape=new Path2D('M0 -1 Q.06 -.08 .86 0 Q.06 .08 0 1 Q-.06 .08 -.86 0 Q-.06 -.08 0 -1');

  function glow(c,x,y,r,color) {
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);
    g.addColorStop(1,'#ff9e2400');
    c.fillStyle=g;
    c.fillRect(x-r,y-r,2*r,2*r);
  }
  function glint(c,x,y,r) {
    glow(c,x,y,r*1.55,'#ffca57c9');
    c.save();
    c.translate(x,y);
    c.scale(r,r);
    c.fillStyle='#fffde1';
    c.fill(starShape);
    c.restore();
  }

  function gild(c,time,point) {
    // A single band of reflected light travels across the fur and gilded horns.
    c.save();
    c.clip(goat);
    const x=520+(time%2600)*.52;
    const silk=c.createLinearGradient(x,390,x+305,472);
    silk.addColorStop(0,'#ffedb000');
    silk.addColorStop(.42,'#fffde18c');
    silk.addColorStop(.63,'#ffefac4a');
    silk.addColorStop(1,'#fff5ca00');
    c.fillStyle=silk;
    c.fillRect(700,70,1100,570);
    glow(c,point.x,point.y,137,'#fff9c795');
    c.setLineDash([96,540]);
    c.lineDashOffset=95-time*.32;
    c.strokeStyle='#fff9bf';
    c.lineWidth=4;
    c.stroke(horn);
    c.restore();
    // Two short arcs radiate from the little bell, leaving the face unobstructed.
    for (const delay of [0,300]) {
      const t=((time+1300-delay)%1300)/940;
      if (t>=1) continue;
      c.lineWidth=4-t*2;
      c.strokeStyle=`rgba(255,237,147,${1-t})`;
      c.beginPath();
      c.arc(1032,352,32+t*70,2.16,3.7);
      c.stroke();
    }
    for (const [x,y,r,phase] of [[1145,108,26,0],[1019,342,22,2],[1438,421,26,4],[1034,189,8,1]]) {
      glint(c,x,y,r*(.72+.28*Math.cos(time*.005-phase)));
    }
  }

  function kindle(c,time,lamp) {
    c.save();
    c.translate(lamp.x,lamp.y);
    c.scale(lamp.r/87,lamp.r/87);
    const pulse=Math.sin(time*.004);
    glow(c,0,0,123+7*pulse,'#ff812090');
    c.save();
    c.beginPath();
    c.ellipse(0,0,86,58,0,0,tau);
    c.clip();
    glow(c,0,3,77+pulse*9,'#ffbd4edb');
    glow(c,0,3,42+pulse*5,'#fffad3ed');
    // Catch the gold wire ribs in the light from inside the lantern.
    c.lineWidth=1.8;
    c.strokeStyle='#ffe09fcc';
    for (const x of [-53,-23,23,53]) {
      c.beginPath();
      c.moveTo(x*.38,-56);
      c.bezierCurveTo(x*1.23,-45,x*1.23,45,x*.38,56);
      c.stroke();
    }
    c.restore();
    glint(c,0,72,14+4*pulse);
    glint(c,0,130,10-3*pulse);
    for (let i=0;i<12;i++) {
      const t=(time/1900+i*.381)%1;
      const x=(i%2===0?1:-1)*(84+18*Math.sin(i*7+t*3));
      glint(c,x,70-200*t,8*Math.sin(Math.PI*t));
    }
    c.restore();
  }

  function firework(x,y,start) {
    const radius=138+Math.random()*38;
    const rays=Array.from({length:42},(_,i)=>{
      const angle=tau*(i+Math.random()*.35)/42;
      const reach=radius*(i%2 ? .68 : 1)*(.88+Math.random()*.2);
      return {dx:Math.cos(angle)*reach,dy:Math.sin(angle)*reach,life:1280+Math.random()*510};
    });
    return {x,y,start,rays};
  }

  function bloom(c,burst,now) {
    const age=now-burst.start;
    c.save();
    c.translate(burst.x,burst.y);
    if (age<510) glint(c,0,0,32*(1-age/510));
    c.lineCap='round';
    for (const [i,ray] of burst.rays.entries()) {
      const t=age/ray.life;
      if (t>=1) continue;
      // Quadratic deceleration and gravity give each ember a curved, tapering trail.
      const tail=Math.max(0,t-.31), fall=92-ray.dy;
      const x=ray.dx*t*(2-t), y=2*ray.dy*t+fall*t*t;
      const tx=ray.dx*tail*(2-tail), ty=2*ray.dy*tail+fall*tail*tail;
      c.globalAlpha=Math.min(1,(1-t)*2.1);
      c.strokeStyle=i%2?'#ffad59':'#ffe495';
      c.lineWidth=2.9-1.8*t;
      c.beginPath();
      c.moveTo(tx,ty);
      c.quadraticCurveTo(tx+(t-tail)*ray.dx*(1-tail),ty+(t-tail)*(ray.dy+fall*tail),x,y);
      c.stroke();
      c.fillStyle='#fffad2';
      c.beginPath();
      c.arc(x,y,3.3-1.8*t,0,tau);
      c.fill();
      if (i%5===0) glint(c,x,y,7+4*Math.sin(t*21+i));
    }
    c.restore();
  }
  // Follow the actual size and crop of the CSS print, including the narrow lesson header.
  function printBounds(banner) {
    const art=getComputedStyle(banner,'::before');
    const height=parseFloat(art.height), boxWidth=parseFloat(art.width);
    const width=art.backgroundSize.startsWith('auto') ? height*W/H : boxWidth;
    const left=parseFloat(art.left)+(boxWidth-width)*parseFloat(art.backgroundPositionX)/100;
    return {left, top:parseFloat(art.top), sx:width/W, sy:height/H};
  }

  function overLamp(lamp,x,y) {
    const dx=Math.abs(x-lamp.x);
    if (y<lamp.y-lamp.r || y>lamp.bottom) return false;
    return dx<lamp.r*.28 || (dx/lamp.r)**2+((y-lamp.y)/(lamp.r*.74))**2<=1.1;
  }

  function mountBanner(banner) {
    if (!banner) return;
    const canvas=document.createElement('canvas');
    const c=canvas.getContext('2d');
    if (!c) return;
    canvas.className='tet-scene';
    canvas.setAttribute('aria-hidden','true');
    banner.prepend(canvas);
    let frame, pointer, art, bursts=[];
    const lights=new Map();
    const request=()=>{ if (!frame) frame=requestAnimationFrame(paint); };

    function locate(now) {
      const rect=canvas.getBoundingClientRect();
      const {left,top,sx,sy}=art;
      const x=(pointer.clientX-rect.left-left)/sx, y=(pointer.clientY-rect.top-top)/sy;
      const lamp=lamps.find(l=>overLamp(l,x,y));
      const target=lamp || (c.isPointInPath(goat,x,y) ? goat : null);
      for (const [key,light] of lights) {
        if (key!==target) light.until=Math.min(light.until,now);
      }
      if (target) {
        const start=lights.get(target)?.start??now;
        lights.set(target,{start,x,y,until:pointer.tap?now+1550:Infinity});
        return;
      }
      if (y<0||y>530||x>2000||(x>1250&&y<112)||(x>1470&&y>385)) return;
      const last=bursts.at(-1);
      if (last && (now-last.start<540 || Math.hypot(x-last.x,y-last.y)<135)) return;
      // Headings are full-width blocks. Exclude just the printed words and controls.
      const range=document.createRange();
      for (const el of banner.querySelectorAll('h1,.festival,#spring-meta,.course-catalog,.eyebrow,.meter,p,a,button')) {
        range.selectNodeContents(el);
        const box=range.getBoundingClientRect();
        if (pointer.clientX>=box.left-110*sx && pointer.clientX<=box.right+110*sx &&
            pointer.clientY>=box.top-95*sy && pointer.clientY<=box.bottom+95*sy) return;
      }
      bursts.push(firework(x,y,now));
    }

    function paint(now) {
      frame=0;
      c.clearRect(0,0,canvas.width,canvas.height);
      if (!canvas.isConnected || reduced.matches) {
        pointer=null;
        lights.clear();
        bursts=[];
        return;
      }
      const dpr=Math.min(2,devicePixelRatio);
      if (!art) {
        art=printBounds(banner);
        canvas.width=Math.round(canvas.clientWidth*dpr);
        canvas.height=Math.round(canvas.clientHeight*dpr);
      }
      if (pointer) {
        locate(now);
        pointer=null;
      }
      bursts=bursts.filter(b=>now-b.start<1800);
      if (!lights.size&&!bursts.length) return;
      c.save();
      c.setTransform(dpr*art.sx,0,0,dpr*art.sy,dpr*art.left,dpr*art.top);
      if (bursts.length) {
        for (const b of bursts) bloom(c,b,now);
        // Keep the fireworks behind the foreground silhouettes.
        c.globalCompositeOperation='destination-out';
        c.fillStyle='#fff';
        c.fill(goat);
        for (const l of lamps) {
          c.beginPath();
          c.ellipse(l.x,l.y,l.r,l.r*.7,0,0,tau);
          c.fill();
        }
        c.globalCompositeOperation='source-over';
      }
      for (const [target,light] of lights) {
        if (now>=light.until+360) {
          lights.delete(target);
          continue;
        }
        const t=now-light.start;
        c.globalAlpha=Math.min(1,t/200,(light.until+360-now)/360);
        if (target===goat) gild(c,t,light);
        else kindle(c,t,target);
      }
      c.restore();
      request();
    }

    function leave() {
      pointer=null;
      const now=performance.now();
      for (const light of lights.values()) light.until=Math.min(light.until,now);
    }
    function point(event) {
      const tap=event.type==='click' && event.pointerType!=='mouse';
      if (reduced.matches || (event.pointerType==='touch'&&!tap)) return;
      if (event.target.closest('button,a')) return leave();
      pointer={clientX:event.clientX,clientY:event.clientY,tap};
      request();
    }
    new ResizeObserver(()=>{ art=null; }).observe(banner);
    banner.addEventListener('pointermove',point,{passive:true});
    banner.addEventListener('click',point);
    banner.addEventListener('pointerleave',leave);
    banner.addEventListener('pointercancel',leave);
  }
  window.tetEffects={mountBanner,spark};
})();

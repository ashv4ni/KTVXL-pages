(function(root,factory){const config=factory();if(typeof module==='object'&&module.exports)module.exports=config;else root.KMA_NAME_STYLE_CONFIG=config;})(typeof window==='object'?window:globalThis,()=>{
'use strict';
const config = {
  fonts: [
    {id:'default',name:'Mặc định website',family:null,weight:600,sample:'Aa',factor:1},
    {id:'modern',name:'Hiện đại',family:'Space Grotesk',weight:700,sample:'Aa',factor:1.06},
    {id:'candy',name:'Kẹo dẻo',family:'Fredoka',vietnameseFamily:'Baloo 2',vietnameseFactor:1.10,vietnameseCompactFactor:1.15,weight:600,sample:'Aa',factor:1.08,compactFactor:1.12},
    {id:'sakura',name:'Hoa anh đào',family:'Dancing Script',weight:700,sample:'Aa',factor:1.35,compactFactor:1.40,uppercaseFactor:1.12,uppercaseCompactFactor:1.22},
    {id:'gothic',name:'Trung cổ',family:'Grenze Gotisch',weight:700,sample:'Aa',factor:1.24,compactFactor:1.42,tracking:.02,compactTracking:.035},
    {id:'pixel',name:'Pixel',family:'Press Start 2P',vietnameseFamily:'VT323',vietnameseFactor:1.34,vietnameseCompactFactor:1.48,weight:400,sample:'Aa',factor:.86,tracking:-.025},
    {id:'pirate',name:'U tối',family:'Pirata One',vietnameseFamily:'Grenze Gotisch',vietnameseWeight:600,vietnameseFactor:1.24,vietnameseCompactFactor:1.42,weight:400,sample:'Aa',factor:1.10,compactFactor:1.24,tracking:.015,compactTracking:.025},
    {id:'comic',name:'Truyện tranh',family:'Bangers',weight:400,sample:'Aa',factor:1.04,compactFactor:1.14,tracking:.02,compactTracking:.025},
    {id:'serif',name:'Thanh lịch',family:'Playfair Display',weight:700,sample:'Aa',factor:1.04,compactFactor:1.08}
  ],
  effects:[
    {id:'solid',name:'Màu đơn'}, {id:'grad',name:'Gradient',two:true},
    {id:'neon',name:'Neon',two:true}, {id:'toon',name:'Hoạt hình',two:true},
    {id:'pop',name:'Nổi khối',two:true}, {id:'glow',name:'Phát sáng',two:true},
    {id:'metal',name:'Vàng kim',two:true}, {id:'fire',name:'Ngọn lửa',two:true},
    {id:'ice',name:'Băng giá',two:true}, {id:'aurora',name:'Cực quang',two:true},
    {id:'rainbow',name:'Cầu vồng',two:true}, {id:'glitch',name:'Nhiễu sóng',two:true}
  ],
  presets:[
    {id:'gold',name:'Vàng kim',font:'serif',effect:'metal',c1:'#F5B301',c2:'#FFF6C8'},
    {id:'neon',name:'Neon thành phố',font:'modern',effect:'neon',c1:'#00E5FF',c2:'#FF2D95'},
    {id:'toon',name:'Hoạt hình',font:'comic',effect:'toon',c1:'#FFE066',c2:'#E5532A'},
    {id:'candy',name:'Kẹo ngọt',font:'candy',effect:'pop',c1:'#FFFFFF',c2:'#FF3D8A'},
    {id:'sakura',name:'Hoa anh đào',font:'sakura',effect:'grad',c1:'#FFB3D1',c2:'#FF5C8A'},
    {id:'ice',name:'Băng giá',font:'modern',effect:'ice',c1:'#9EE7FF',c2:'#2F8CFF'},
    {id:'fire',name:'Ngọn lửa',font:'pirate',effect:'fire',c1:'#FFC933',c2:'#FF2D00'},
    {id:'aurora',name:'Cực quang',font:'candy',effect:'aurora',c1:'#00FFA3',c2:'#7A5CFF'},
    {id:'glitch',name:'Nhiễu sóng',font:'pixel',effect:'glitch',c1:'#FFFFFF',c2:'#FF2D95'},
    {id:'gothic',name:'Trung cổ',font:'gothic',effect:'glow',c1:'#FFE9A0',c2:'#FFB000'},
    {id:'rainbow',name:'Cầu vồng',font:'default',effect:'rainbow',c1:'#FF4D4D',c2:'#7A5CFF'},
    {id:'galaxy',name:'Ngân hà',font:'serif',effect:'grad',c1:'#7A5CFF',c2:'#FF5CF0'}
  ],
  palettes:[
    {name:'Hoàng hôn',colors:['#FF5C8A','#FFB347']},
    {name:'Băng cực',colors:['#00E5FF','#7A5CFF']},
    {name:'Xuân non',colors:['#34D399','#FFE066']},
    {name:'Lửa trại',colors:['#FF4D4D','#FFD84D']},
    {name:'Tím mộng mơ',colors:['#B26BFF','#FF5CF0']},
    {name:'Trời trong',colors:['#4DA6FF','#BFEFFF']},
    {name:'Mật ong',colors:['#FFD84D','#FF8A3D']},
    {name:'Kẹo bông',colors:['#FF7AD9','#FFB3D1']},
    {name:'Biển ngọc',colors:['#A6FFD8','#00B8FF']},
    {name:'Bạc',colors:['#FFFFFF','#9AA9BC']},
    {name:'Cyberpunk',colors:['#FF2D95','#00E5FF']},
    {name:'Vàng đồng',colors:['#F5B301','#8A5A00']}
  ]
};
// Compact names need optical sizing of their own: a tall, narrow blackletter
// outline or a script flourish does not make its readable body prominent.
// The shop uses these same compact metrics for its leaderboard/presence samples.
// Pick a complete family for the entire name: never mix fallback accents into
// decorative Latin letters. The companion fonts all include Vietnamese glyphs.
function fontFor(id,text='',{compact=false}={}) {
  const font=config.fonts.find(f=>f.id===id)||config.fonts[0];
  const vietnamese=font.vietnameseFamily&&/[^\u0000-\u00ff]/u.test(String(text).normalize('NFC'));
  const letters=Array.from(String(text)).filter(c=>c.toLocaleLowerCase('vi')!==c.toLocaleUpperCase('vi'));
  const capitals=letters.length&&letters.filter(c=>c===c.toLocaleUpperCase('vi')).length/letters.length>=.75;
  const regular=capitals&&font.uppercaseFactor?font.uppercaseFactor:font.factor;
  let factor=compact?(capitals&&font.uppercaseCompactFactor||font.compactFactor||regular):regular;
  if(vietnamese)factor=compact?(font.vietnameseCompactFactor||font.vietnameseFactor||factor):(font.vietnameseFactor||factor);
  return {...font,family:vietnamese?font.vietnameseFamily:font.family,weight:vietnamese?(font.vietnameseWeight||font.weight):font.weight,factor,tracking:compact?(font.compactTracking??font.tracking??0):(font.tracking??0)};
}
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
function luminance(color){return color.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);}
function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
function readable(hex,dark){
  if(!/^#[\da-f]{6}$/i.test(hex||''))return 'currentColor';
  const color=rgb(hex),background=rgb(dark?'#3A3214':'#F5F0E5'),ink=rgb(dark?'#F4EEFF':'#21172E');
  // A little headroom also covers the cream inputs and tinted personal rows.
  if(contrast(color,background)>=5)return hex;
  let low=0,high=1;
  for(let i=0;i<15;i++){const mid=(low+high)/2,mix=color.map((v,j)=>Math.round(v+(ink[j]-v)*mid));if(contrast(mix,background)>=5)high=mid;else low=mid;}
  return '#'+color.map((v,j)=>Math.round(v+(ink[j]-v)*high).toString(16).padStart(2,'0')).join('');
}
const blend=(a,b,t)=>'#'+rgb(a).map((v,i)=>Math.round(v+(rgb(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
function hueColor(hex,turn){
  const values=rgb(hex).map(x=>x/255),max=Math.max(...values),min=Math.min(...values),delta=max-min;
  let hue=delta===0?0:max===values[0]?((values[1]-values[2])/delta)%6:max===values[1]?(values[2]-values[0])/delta+2:(values[0]-values[1])/delta+4;
  hue=((hue/6+turn)%1+1)%1;const chroma=.68,x=chroma*(1-Math.abs((hue*6)%2-1)),m=.18;
  const parts=[[chroma,x,0],[x,chroma,0],[0,chroma,x],[0,x,chroma],[x,0,chroma],[chroma,0,x]][Math.floor(hue*6)%6];
  return '#'+parts.map(v=>Math.round((v+m)*255).toString(16).padStart(2,'0')).join('');
}
const paintCache=new Map();
function paint(element,style){
  const defaults={metal:['#F5B301','#8A5A00'],fire:['#FFC933','#FF2D00'],ice:['#9EE7FF','#2F8CFF'],aurora:['#00FFA3','#7A5CFF'],rainbow:['#FF4D4D','#7A5CFF'],glitch:['#00E5FF','#FF2D95']};
  const pair=defaults[style.effect]||['#FF5C8A','#FFB347'],valid=v=>/^#[\da-f]{6}$/i.test(v||'');
  const c1=valid(style.c1)?style.c1:style.effect==='solid'?null:pair[0],c2=valid(style.c2)?style.c2:pair[1];
  const key=[style.effect,c1,c2].join('|'),cached=paintCache.get(key);
  if(cached){for(const [name,value]of cached)element.style.setProperty(name,value);return;}
  const properties=[];
  for(const dark of [false,true]){
    const prefix='--name-'+(dark?'dark':'light');
    for(const [i,color]of [[1,c1],[2,c2]])properties.push([prefix+'-c'+i,readable(color,dark)]);
    const a=c1||pair[0],b=c2,light=blend(a,'#FFFFFF',.6),mid=blend(a,b,.5);
    const tones={metal:[b,a,light,a,b],fire:[light,a,mid,b],ice:[light,a,b],aurora:[a,hueColor(a,.13),b,hueColor(b,.1),a],rainbow:[a,hueColor(a,1/6),hueColor(a,2/6),b,hueColor(a,4/6),hueColor(a,5/6),a]}[style.effect];
    properties.push([prefix+'-gradient',tones?'linear-gradient('+(style.effect==='fire'||style.effect==='ice'?'180deg':'100deg')+','+tones.map(c=>readable(c,dark)).join(',')+')':'none']);
  }
  if(paintCache.size>=256)paintCache.delete(paintCache.keys().next().value);
  paintCache.set(key,properties);for(const [name,value]of properties)element.style.setProperty(name,value);
}
return Object.assign(config,{fontFor,readable,paint});
});

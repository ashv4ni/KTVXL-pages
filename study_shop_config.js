(function(root,factory){const c=factory(typeof module==='object'&&module.exports?require('./avatar_ring_config.js'):root.KMA_AVATAR_RING_CONFIG,typeof module==='object'&&module.exports?require('./name_style_config.js'):root.KMA_NAME_STYLE_CONFIG);if(typeof module==='object'&&module.exports)module.exports=c;else root.KMA_SHOP_CONFIG=c;})(typeof window==='object'?window:globalThis,(R,N)=>{
  'use strict';
  const rarities={common:{name:'Thường',color:'#75D67B'},rare:{name:'Hiếm',color:'#62AAFF'},epic:{name:'Sử thi',color:'#BE8AFF'},legendary:{name:'Huyền thoại',color:'#FFC054'}};
  const prices={ring:{common:120,rare:360,epic:1200,legendary:2800},font:{common:0,rare:240,epic:600},effect:{common:0,rare:360,epic:900,legendary:1800}};
  const fontRarity={default:'common',modern:'common',candy:'rare',sakura:'epic',gothic:'epic',pixel:'epic',pirate:'epic',comic:'epic',serif:'rare'};
  const effectRarity={solid:'common',grad:'rare',neon:'epic',toon:'rare',pop:'rare',glow:'rare',metal:'legendary',fire:'legendary',ice:'epic',aurora:'legendary',rainbow:'epic',glitch:'epic'};
  const items=[...R.rings.map(r=>({kind:'ring',id:r.id,name:r.name,rarity:r.rarity})),...N.fonts.map(f=>({kind:'font',id:f.id,name:f.name,rarity:fontRarity[f.id]})),...N.effects.map(e=>({kind:'effect',id:e.id,name:e.name,rarity:effectRarity[e.id]}))].map(i=>Object.freeze({...i,key:i.kind+':'+i.id,basePrice:prices[i.kind][i.rarity]}));
  return Object.freeze({items:Object.freeze(items),rarities:Object.freeze(rarities),prices:Object.freeze(prices),byKey:key=>items.find(i=>i.key===key),defaultStyle:Object.freeze({font:'default',effect:'solid',c1:null,c2:null})});
});

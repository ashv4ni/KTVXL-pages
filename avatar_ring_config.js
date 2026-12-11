(function (root, factory) {
  const config = factory();
  if (typeof module === 'object' && module.exports) module.exports = config;
  else root.KMA_AVATAR_RING_CONFIG = config;
})(typeof window === 'object' ? window : globalThis, () => {
  'use strict';
  const rings = Object.freeze([
    { id: 'r1', name: 'Thường', rarity: 'common', color: '#6FD36F' },
    { id: 'r2', name: 'Hiếm', rarity: 'rare', color: '#4D8DFF' },
    { id: 'r3', name: 'Sử thi', rarity: 'epic', color: '#B26BFF' },
    { id: 'r4', name: 'Huyền thoại · tím-vàng', rarity: 'legendary', color: '#FFB020' },
    { id: 'r5', name: 'Huyền thoại · lam', rarity: 'legendary', color: '#2F7BFF' },
  ].map(Object.freeze));
  // A separate harvest roll uses the seed's existing rarity table. Scrap has no ring.
  const unlocks = Object.freeze({ common: Object.freeze(['r1']), rare: Object.freeze(['r2']),
    epic: Object.freeze(['r3']), legendary: Object.freeze(['r4', 'r5']) });
  const byId = id => rings.find(r => r.id === id) || null;
  function ownership(ids) {
    const owned = new Set(Array.isArray(ids) ? ids.filter(id => typeof id === 'string') : []);
    return rings.filter(r => owned.has(r.id)).map(r => r.id);
  }
  function draw(weights, roll) {
    if (!Number.isFinite(roll) || roll < 0 || roll >= 1) throw new Error('Không tạo được lượt rơi viền. Hãy thử lại.');
    let target = roll * weights.reduce((a, b) => a + b, 0);
    const tiers = ['scrap', 'common', 'rare', 'epic', 'legendary'];
    for (let i = 0; i < weights.length; i++) {
      if (target < weights[i]) {
        const choices = unlocks[tiers[i]] || [];
        return choices[Math.floor(target / weights[i] * choices.length)] || null;
      }
      target -= weights[i];
    }
    return null;
  }
  function equipment(id, owned) { return byId(id) && owned.includes(id) ? id : null; }
  return Object.freeze({ rings, unlocks, byId, ownership, draw, equipment });
});

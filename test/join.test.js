const test = require('node:test');
const assert = require('node:assert');
const dissolve = require('../index.js').default;
test('two separate squares stay two outlines', () => {
  const square = (x, y) => ({ type:'Feature', properties:{name:'s'}, geometry:{ type:'Polygon', coordinates:[[[x,y],[x+1,y],[x+1,y+1],[x,y+1],[x,y]]] } });
  const fc = { type:'FeatureCollection', features:[square(0,0), square(3,3)] };
  const out = dissolve(fc);
  assert.strictEqual(out.features.length, 2);
  assert.strictEqual(fc.features[0].properties.name, 's');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {meterPath,meterLocale,meterLocales,meterAlternates} from '../src/lib/meter-path.ts';
import {guide} from '../src/app/[locale]/solutions/gps-taximeter/copy.ts';

test('meter guides only match exact editorial paths with complete copy',()=>{
  const links=meterAlternates('https://jouww.com');
  assert.equal(links['x-default'],links.en);
  assert.equal(new Set(Object.values(links)).size,10);
  for(const lang of meterLocales){
    assert.equal(meterLocale(meterPath(lang)),lang);
    assert.equal(links[lang],'https://jouww.com'+meterPath(lang));
    assert.deepEqual(Object.keys(guide[lang]),Object.keys(guide.fr));
    assert.ok(Object.values(guide[lang]).every(s=>s.trim().length));
  }
  for(const path of ['/en','/taximeter','/en/solutions/gps-taximeter/private','/driver','/xx/solutions/gps-taximeter']){
    assert.equal(meterLocale(path),undefined);
  }
});

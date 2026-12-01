import test from 'node:test';
import assert from 'node:assert/strict';
import {convertWeeklySlot} from '../schedule-local-time.js';
import {getScheduledPresenters} from '../dj-showcase.js';
import {resolveDjShowcaseLogoFile} from '../dj-logo-filename-fix.js';
test('UK schedule converts winter, summer and midnight correctly',()=>{
 const row={day_of_week:'Monday',start_time:'0100',end_time:'0300'};
 let s=convertWeeklySlot(row,'America/New_York',new Date('2026-12-01T12:00Z'));assert.equal(s.day,'Sunday');assert.equal(s.start,'20:00');assert.equal(s.end,'22:00');
 s=convertWeeklySlot(row,'Asia/Tokyo',new Date('2026-07-01T12:00Z'));assert.equal(s.start,'09:00');assert.equal(s.end,'11:00');
 s=convertWeeklySlot({day_of_week:'Friday',start_time:'2300',end_time:'0100'},'Europe/London',new Date('2026-12-01T12:00Z'));assert.equal(s.endDay,'Saturday');
});
test('Alias deduplication retains every show and its full title',()=>{
 const rows=[{dj_name:'Milo',day_of_week:'Monday',start_time:'2000'},{dj_name:'Milo Medina Roots & Culture',day_of_week:'Wednesday',start_time:'1800'},{dj_name:'DJ Choice Live',day_of_week:'Friday',start_time:'1800'}];
 const cards=getScheduledPresenters(rows,resolveDjShowcaseLogoFile,'Europe/London',new Date('2026-12-01T12:00Z'));assert.equal(cards.length,1);assert.equal(cards[0].shows.length,2);assert.equal(cards[0].shows[1].title,'Roots & Culture');
});
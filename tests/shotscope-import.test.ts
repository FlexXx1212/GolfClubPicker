import { test } from 'node:test';
import { deepStrictEqual } from 'node:assert';
import { buildImportSessions, parseShotScopeExport } from '../lib/shotscope-import';

const extra = { '': null, Edit: null };
const speeds = { 'Club Speed (mph)': 79.4, 'Ball Speed (mph)': 102.1 };
const distances = { 'Carry Distance (m)': 121, 'Total Distance (m)': 125 };

for (const [format, fields] of Object.entries({
  legacy: { ...extra, 'Carry Distance (yds)': 121, 'Total Distance (yds)': 125 },
  metric: { ...extra, ...distances },
  compact: distances,
})) {
  test(format + ' preserves metric values through club mapping', () => {
    const groups = parseShotScopeExport({ shots: [{ Club: '8i', ...speeds, ...fields }] }, []);
    groups[0].mappedClubId = 'iron';
    const shots = buildImportSessions(groups).get('iron');
    deepStrictEqual(shots?.map(({ carry, total, clubSpeedKmh, ballSpeedKmh }) =>
      [carry, total, clubSpeedKmh, ballSpeedKmh]), [[121, 125, 79.4, 102.1]]);
  });
}

test('speeds are optional and explicit metric columns take priority', () => {
  const groups = parseShotScopeExport({ shots: [
    { Club: '8i', ...distances },
    { Club: '8i', ...distances, ...speeds, 'Carry Distance (yds)': 999,
      'Club Speed (km/h)': 90, 'Ball Speed (km/h)': 120 },
  ] }, []);
  deepStrictEqual(groups[0].shots, [
    { carry: 121, total: 125 },
    { carry: 121, total: 125, clubSpeedKmh: 90, ballSpeedKmh: 120 },
  ]);
});

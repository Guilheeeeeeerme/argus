import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

describe('argus guest fixture', () => {
  it('loads the municipal demo account, two units, six cameras and example cases', async () => {
    const { loadFixture } = await import('../fixture');
    const data = loadFixture();
    expect(data.account.name).toBe('Argus Demo Brasil');
    expect(data.units.map(u => u.name)).toEqual([
      'Distrito Vias — Trânsito',
      'Distrito Orla — Costa',
    ]);
    expect(data.cameras.map(c => c.name)).toEqual([
      'Via 101 Broad',
      'Via 101 Monterey',
      'Via 101 Madonna',
      'Praia Key West',
      'Praia Myrtle Beach',
      'Orla Ballina',
    ]);
    expect(data.cases.length).toBeGreaterThanOrEqual(4);
    for (const item of data.cases) {
      expect(['open', 'confirmed', 'dismissed', 'false_positive']).toContain(item.state);
      expect(item.summary.length).toBeGreaterThan(10);
    }
    expect(data.notice).toMatch(/demo estática/i);
    expect(data.notice).toMatch(/nada foi detectado ao vivo/i);
  });

  it('does not embed live camera, API, leftover Pages or retired hosts', () => {
    const blob = [
      readFileSync(join(root, 'fixture.json'), 'utf8'),
      readFileSync(join(root, 'App.tsx'), 'utf8'),
      readFileSync(join(root, 'main.tsx'), 'utf8'),
    ].join('\n');
    for (const banned of [
      'fetch(',
      'WebSocket',
      'latest-frame',
      'argus-app.pages.dev',
      'ferredemo.dev',
      'supabase',
      'm3u8',
    ]) {
      expect(blob).not.toContain(banned);
    }
  });
});

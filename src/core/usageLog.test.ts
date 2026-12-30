import { describe, expect, it } from 'vitest';
import {
  createEmptyUsageLog,
  formatUsageReport,
  normalizeUsageLog,
  recordUsageInLog,
  summarizeUsageLog,
} from './usageLog.ts';

describe('usageLog', () => {
  it('records keyboard and UI triggers with per-key breakdown and summarizes unused actions', () => {
    const day1 = new Date('2026-12-31T00:00:00.000Z');
    const day7 = new Date('2027-01-06T12:00:00.000Z');

    let log = createEmptyUsageLog(day1);
    log = recordUsageInLog(log, 'TURN_LEFT', 'keyboard', 'ArrowLeft', day1);
    log = recordUsageInLog(log, 'TURN_LEFT', 'keyboard', 'ArrowLeft', day1);
    log = recordUsageInLog(log, 'TURN_LEFT', 'keyboard', 'a', day7);
    log = recordUsageInLog(log, 'SHIFT_PAIRING', 'ui', 'middle-click', day7);
    log = recordUsageInLog(log, 'SHIFT_PAIRING', 'keyboard', '/', day7);

    const summary = summarizeUsageLog(
      log,
      ['TURN_LEFT', 'SHIFT_PAIRING', 'VIEW_MODE_GALLERY'],
      day7,
    );
    expect(summary.days).toBe(7);
    expect(summary.totalUses).toBe(5);
    expect(summary.used.map(r => [r.action, r.keyboard, r.ui, r.topKeys])).toEqual([
      ['TURN_LEFT', 3, 0, 'ArrowLeft (2), a (1)'],
      ['SHIFT_PAIRING', 1, 1, '/ (1), middle-click (1)'],
    ]);
    expect(summary.unused).toEqual(['VIEW_MODE_GALLERY']);

    const report = formatUsageReport(
      log,
      ['TURN_LEFT', 'SHIFT_PAIRING', 'VIEW_MODE_GALLERY'],
      day7,
    );
    expect(report).toContain('Tracking since: 2026-12-31 (7 days)');
    expect(report).toContain('| TURN_LEFT | 3 | 0 | ArrowLeft (2), a (1) | 2027-01-06 |');
    expect(report).toContain('Unused configured shortcuts (1)');
    expect(report).toContain('VIEW_MODE_GALLERY');
  });

  it('normalizes malformed stored data safely', () => {
    const empty = normalizeUsageLog(null, new Date('2026-12-31T00:00:00.000Z'));
    expect(empty.actions).toEqual({});

    const cleaned = normalizeUsageLog(
      {
        startedAt: '2026-12-20T00:00:00.000Z',
        actions: {
          GO_TO_PAGE: { keyboard: 4.9, ui: -2, keys: { p: 4, bad: -1 }, lastUsed: '2026-12-25' },
        },
      },
      new Date('2026-12-31T00:00:00.000Z'),
    );
    expect(cleaned.actions.GO_TO_PAGE).toEqual({
      keyboard: 4,
      ui: 0,
      keys: { p: 4 },
      lastUsed: '2026-12-25',
    });
  });
});

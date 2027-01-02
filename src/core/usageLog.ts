/**
 * Records keyboard and UI action usage in `usageLogState` with 1.5s debounced persistence
 * (`GM_setValue` or `localStorage`), `pagehide` flush, and `MOVShortcutUsage` / `MOVResetShortcutUsage`
 * window helpers. Corrupt stored payloads fall back cleanly to an empty log.
 */
import { atom } from 'nanostores';
import { getJsonGM, giveToWindow, setValueGM } from '../utils/tampermonkey.ts';

export type UsageSource = 'keyboard' | 'ui';

export type ActionUsageEntry = {
  keyboard: number;
  ui: number;
  keys: Record<string, number>;
  lastUsed: string;
};

export type ShortcutUsageLog = {
  startedAt: string;
  updatedAt: string;
  actions: Record<string, ActionUsageEntry>;
};

const STORAGE_KEY = 'shortcutUsage';
const LOCAL_STORAGE_KEY = 'mov_shortcut_usage';
const SAVE_DEBOUNCE_MS = 1500;

export function createEmptyUsageLog(now = new Date()): ShortcutUsageLog {
  const iso = now.toISOString();
  return {
    startedAt: iso,
    updatedAt: iso,
    actions: {},
  };
}

export function normalizeUsageLog(raw: unknown, now = new Date()): ShortcutUsageLog {
  if (!raw || typeof raw !== 'object') return createEmptyUsageLog(now);
  const data = raw as Partial<ShortcutUsageLog>;
  const actions: Record<string, ActionUsageEntry> = {};
  if (data.actions && typeof data.actions === 'object') {
    for (const [action, entry] of Object.entries(data.actions)) {
      if (!entry || typeof entry !== 'object') continue;
      const keys: Record<string, number> = {};
      if (entry.keys && typeof entry.keys === 'object') {
        for (const [k, count] of Object.entries(entry.keys)) {
          if (typeof count === 'number' && Number.isFinite(count) && count > 0) {
            keys[k] = Math.trunc(count);
          }
        }
      }
      actions[action] = {
        keyboard:
          typeof entry.keyboard === 'number' && Number.isFinite(entry.keyboard)
            ? Math.max(0, Math.trunc(entry.keyboard))
            : 0,
        ui:
          typeof entry.ui === 'number' && Number.isFinite(entry.ui)
            ? Math.max(0, Math.trunc(entry.ui))
            : 0,
        keys,
        lastUsed: typeof entry.lastUsed === 'string' ? entry.lastUsed : '',
      };
    }
  }
  const fallbackIso = now.toISOString();
  return {
    startedAt: typeof data.startedAt === 'string' ? data.startedAt : fallbackIso,
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : fallbackIso,
    actions,
  };
}

export function recordUsageInLog(
  log: ShortcutUsageLog,
  action: string,
  source: UsageSource,
  keyLabel?: string,
  now = new Date(),
): ShortcutUsageLog {
  const iso = now.toISOString();
  const day = iso.slice(0, 10);
  const prev = log.actions[action] ?? { keyboard: 0, ui: 0, keys: {}, lastUsed: day };
  const nextKeys = { ...prev.keys };
  if (keyLabel) {
    nextKeys[keyLabel] = (nextKeys[keyLabel] ?? 0) + 1;
  }
  return {
    startedAt: log.startedAt,
    updatedAt: iso,
    actions: {
      ...log.actions,
      [action]: {
        keyboard: prev.keyboard + (source === 'keyboard' ? 1 : 0),
        ui: prev.ui + (source === 'ui' ? 1 : 0),
        keys: nextKeys,
        lastUsed: day,
      },
    },
  };
}

export type UsageSummaryRow = {
  action: string;
  keyboard: number;
  ui: number;
  total: number;
  topKeys: string;
  lastUsed: string;
};

export function summarizeUsageLog(
  log: ShortcutUsageLog,
  knownActions: readonly string[] = [],
  now = new Date(),
): {
  days: number;
  totalUses: number;
  used: UsageSummaryRow[];
  unused: string[];
} {
  const startedMs = Date.parse(log.startedAt);
  const elapsedMs = Number.isFinite(startedMs) ? Math.max(0, now.getTime() - startedMs) : 0;
  const days = Math.max(1, Math.ceil(elapsedMs / 86_400_000));

  const used: UsageSummaryRow[] = [];
  let totalUses = 0;

  for (const [action, entry] of Object.entries(log.actions)) {
    const total = entry.keyboard + entry.ui;
    if (total <= 0) continue;
    totalUses += total;
    const topKeys = Object.entries(entry.keys)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 4)
      .map(([k, count]) => `${k} (${count})`)
      .join(', ');
    used.push({
      action,
      keyboard: entry.keyboard,
      ui: entry.ui,
      total,
      topKeys,
      lastUsed: entry.lastUsed,
    });
  }

  used.sort((a, b) => b.total - a.total || a.action.localeCompare(b.action));

  const unused = knownActions.filter(action => {
    const entry = log.actions[action];
    return !entry || entry.keyboard + entry.ui === 0;
  });

  return { days, totalUses, used, unused };
}

export function formatUsageReport(
  log: ShortcutUsageLog,
  knownActions: readonly string[] = [],
  now = new Date(),
): string {
  const { days, totalUses, used, unused } = summarizeUsageLog(log, knownActions, now);
  const lines = [
    `# MangaOnlineViewer Shortcut Usage Report`,
    `Tracking since: ${log.startedAt.slice(0, 10)} (${days} day${days === 1 ? '' : 's'}) · Total actions: ${totalUses}`,
    '',
    '| Action | Keyboard | UI | Keys / Triggers | Last Used |',
    '|---|---:|---:|---|---|',
  ];
  if (used.length === 0) {
    lines.push('| *(no actions recorded yet)* | 0 | 0 | — | — |');
  } else {
    for (const row of used) {
      lines.push(
        `| ${row.action} | ${row.keyboard} | ${row.ui} | ${row.topKeys || '—'} | ${row.lastUsed || '—'} |`,
      );
    }
  }
  if (unused.length > 0) {
    lines.push('', `**Unused configured shortcuts (${unused.length}):** ${unused.join(', ')}`);
  }
  return lines.join('\n');
}

function loadStoredUsageLog(): ShortcutUsageLog {
  try {
    if (typeof GM_getValue !== 'undefined') {
      const stored = getJsonGM<ShortcutUsageLog | null>(STORAGE_KEY, null);
      if (stored) return normalizeUsageLog(stored);
    } else if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
      const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) return normalizeUsageLog(JSON.parse(raw));
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return createEmptyUsageLog();
}

function persistUsageLog(log: ShortcutUsageLog): void {
  try {
    const serialized = JSON.stringify(log);
    if (typeof GM_setValue !== 'undefined') {
      setValueGM(STORAGE_KEY, serialized);
    } else if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, serialized);
    }
  } catch {
    // Ignore quota/storage errors
  }
}

let currentLog: ShortcutUsageLog = loadStoredUsageLog();
let saveTimer: ReturnType<typeof setTimeout> | undefined;
let dirty = false;

export const usageLogState = atom<ShortcutUsageLog>(currentLog);

export function getUsageLog(): ShortcutUsageLog {
  return currentLog;
}

export function flushUsageLog(): void {
  if (saveTimer !== undefined) {
    clearTimeout(saveTimer);
    saveTimer = undefined;
  }
  if (!dirty) return;
  dirty = false;
  persistUsageLog(currentLog);
}

export function recordActionUsage(action: string, source: UsageSource, keyLabel?: string): void {
  currentLog = recordUsageInLog(currentLog, action, source, keyLabel);
  usageLogState.set(currentLog);
  dirty = true;
  if (saveTimer === undefined) {
    saveTimer = setTimeout(() => {
      saveTimer = undefined;
      flushUsageLog();
    }, SAVE_DEBOUNCE_MS);
  }
}

export function resetUsageLog(): ShortcutUsageLog {
  if (saveTimer !== undefined) {
    clearTimeout(saveTimer);
    saveTimer = undefined;
  }
  dirty = false;
  currentLog = createEmptyUsageLog();
  usageLogState.set(currentLog);
  persistUsageLog(currentLog);
  return currentLog;
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', flushUsageLog);
  giveToWindow('MOVShortcutUsage', (knownActions?: string[]) => {
    const summary = summarizeUsageLog(currentLog, knownActions ?? []);
    if (summary.used.length > 0 && typeof console.table === 'function') {
      console.table(summary.used);
    }
    const report = formatUsageReport(currentLog, knownActions ?? []);
    console.log(report);
    return report;
  });
  giveToWindow('MOVResetShortcutUsage', resetUsageLog);
}

(function (global) {
  const { useState } = global.React;

  function useLocalStorage(key, init) {
    const [value, setValue] = useState(() => {
      try {
        const item = global.localStorage.getItem(key);
        return item ? JSON.parse(item) : init;
      } catch {
        return init;
      }
    });

    const set = nextValue => {
      try {
        setValue(prev => {
          const next = nextValue instanceof Function ? nextValue(prev) : nextValue;
          global.localStorage.setItem(key, JSON.stringify(next));
          return next;
        });
      } catch {}
    };

    return [value, set];
  }

  function collectBackupData() {
    const data = {};
    for (let i = 0; i < global.localStorage.length; i++) {
      const key = global.localStorage.key(i);
      if (key && key.startsWith("dd_")) {
        try {
          data[key] = JSON.parse(global.localStorage.getItem(key));
        } catch {
          data[key] = global.localStorage.getItem(key);
        }
      }
    }
    return data;
  }

  function buildBackupSummary(data) {
    return {
      keys: Object.keys(data || {}).filter(key => key.startsWith("dd_")).length,
      historyDays: ((data && data.dd_history) || []).length,
      goals: ((data && data.dd_goals) || []).length,
      savedMeals: ((data && data.dd_savedMeals) || []).length,
      habits: ((data && data.dd_habits) || []).length,
      templates: ((data && data.dd_templates) || []).length
    };
  }

  function formatBackupSummary(summary) {
    return `${summary.historyDays} days | ${summary.goals} goals | ${summary.savedMeals} meals | ${summary.habits} habits`;
  }

  function validateBackupPayload(parsed) {
    if (!parsed || typeof parsed !== "object") {
      return { ok: false, message: "Backup file is empty or unreadable." };
    }
    if (parsed.app !== "dailydial") {
      return { ok: false, message: "This file is not a Daily Dial backup." };
    }
    if (!parsed.data || typeof parsed.data !== "object" || Array.isArray(parsed.data)) {
      return { ok: false, message: "Backup data is missing or malformed." };
    }

    const keys = Object.keys(parsed.data).filter(key => key.startsWith("dd_"));
    if (keys.length === 0) {
      return { ok: false, message: "Backup file has no Daily Dial data keys." };
    }
    if (parsed.version && parsed.version > 2) {
      return { ok: false, message: `Backup version ${parsed.version} is newer than this app can safely import.` };
    }

    return {
      ok: true,
      keys,
      summary: buildBackupSummary(parsed.data)
    };
  }

  global.DailyDialStorage = {
    useLocalStorage,
    collectBackupData,
    buildBackupSummary,
    formatBackupSummary,
    validateBackupPayload
  };
})(window);

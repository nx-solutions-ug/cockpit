// The pinned apps the sidebar shows, from the config's `spaces`: cockpit's own apps by name, and blocks of your own as
// `{name, child, label, icon, key}`, where `child` is the id of a block in the cockpit layout's `center` stack.

/** cockpit's own apps, by space name: label, icon, and the screen when it is not the name; their key comes from the
 *  shown layout's keys. */
export const APPS = {
  inbox: { label: "Inbox", icon: "inbox" },
  runbook: { label: "Runbook", icon: "book" },
  "to-do": { child: "todo", label: "To-do", icon: "list-todo" },
  meetings: { label: "Meetings", icon: "calendar" },
  monitor: { label: "Monitor", icon: "activity" },
  routines: { label: "Routines", icon: "clock" },
  mail: { label: "Mail", icon: "mail" },
};

export const DEFAULT_SPACES = ["inbox", "terminal", "actions", "to-do", "runbook", "meetings"];

/** The pinned spaces' names, in order: a string, or an object's `name`. */
export function spaceNames(spaces) {
  return Array.isArray(spaces) ? spaces.map((s) => (typeof s === "string" ? s : s?.name)).filter((n) => typeof n === "string" && n) : DEFAULT_SPACES;
}

/** The blocks of your own among the pinned spaces, by name: the objects with a `child`. */
export function customApps(spaces) {
  const out = {};
  for (const s of Array.isArray(spaces) ? spaces : []) {
    if (!s || typeof s !== "object" || typeof s.name !== "string" || !s.name || typeof s.child !== "string" || !s.child) continue;
    out[s.name] = { child: s.child, label: s.label || s.name, icon: s.icon || "app-window", ...(s.key ? { key: s.key } : {}) };
  }
  return out;
}

/** The apps to show, in the given order of names: each `{name, child, label, icon, command, key?}`, `command` being what
 *  its key is bound to and `key` the one the config names for a block of your own; other spaces are left out. */
export function pinnedApps(names, custom = {}) {
  return names.flatMap((name) => {
    const app = APPS[name] ?? custom[name];
    if (!app) return [];
    const child = app.child ?? name;
    return [{ name, ...app, child, command: `cockpit.go:${child}` }];
  });
}

/** The pinned apps a layout shows: all of them in `cockpit`, elsewhere a block of your own only when `has(child)`. */
export function shownApps(apps, layout, has) {
  return layout === "cockpit" ? apps : apps.filter((a) => APPS[a.name] || has(a.child));
}

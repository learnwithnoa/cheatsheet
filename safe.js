/* Hibi · Dec 24 2026 (security check): what members save on Hibi (words, notes, progress…) is only ever TEXT on Noa's own pages.
   csSafe(value) goes through everything inside and breaks up anything that looks like a page tag ("<img…" becomes "‹img…"),
   so it can't run even if a place forgets to escape it. Used by members.html and private-students.html when they read a member's data
   to show it (never on data that is saved back). The same idea lives in build/cloud.js for "View as". */
(function () {
  const s1 = s => s.replace(/<(?=[a-z\/!?])/gi, "\u2039");
  window.csSafe = function f(v) {
    if (typeof v === "string") return s1(v);
    if (Array.isArray(v)) return v.map(f);
    if (v && typeof v === "object") { const o = {}; for (const k of Object.keys(v)) if (k !== "__proto__") o[s1(k)] = f(v[k]); return o; }
    return v;
  };
})();

import { jsx as p, Fragment as le, jsxs as N } from "react/jsx-runtime";
import * as $n from "react";
import ml, { forwardRef as Rs, createElement as nn, createContext as we, useRef as U, useLayoutEffect as gl, useEffect as B, useId as zs, useContext as Z, useInsertionEffect as Is, useMemo as $e, useCallback as X, Children as yl, isValidElement as vl, useState as A, Fragment as ir, Component as $l, memo as wl } from "react";
const rr = (...t) => t.filter((e, n, s) => !!e && e.trim() !== "" && s.indexOf(e) === n).join(" ").trim();
const xl = (t) => t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const Sl = (t) => t.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (e, n, s) => s ? s.toUpperCase() : n.toLowerCase()
);
const wo = (t) => {
  const e = Sl(t);
  return e.charAt(0).toUpperCase() + e.slice(1);
};
var bl = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const Cl = (t) => {
  for (const e in t)
    if (e.startsWith("aria-") || e === "role" || e === "title")
      return !0;
  return !1;
};
const Tl = Rs(
  ({
    color: t = "currentColor",
    size: e = 24,
    strokeWidth: n = 2,
    absoluteStrokeWidth: s,
    className: o = "",
    children: i,
    iconNode: r,
    ...a
  }, l) => nn(
    "svg",
    {
      ref: l,
      ...bl,
      width: e,
      height: e,
      stroke: t,
      strokeWidth: s ? Number(n) * 24 / Number(e) : n,
      className: rr("lucide", o),
      ...!i && !Cl(a) && { "aria-hidden": "true" },
      ...a
    },
    [
      ...r.map(([c, d]) => nn(c, d)),
      ...Array.isArray(i) ? i : [i]
    ]
  )
);
const j = (t, e) => {
  const n = Rs(
    ({ className: s, ...o }, i) => nn(Tl, {
      ref: i,
      iconNode: e,
      className: rr(
        `lucide-${xl(wo(t))}`,
        `lucide-${t}`,
        s
      ),
      ...o
    })
  );
  return n.displayName = wo(t), n;
};
const kl = [
  ["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" }],
  ["path", { d: "M4 8v11a2 2 0 0 0 2 2h2", key: "tvwodi" }],
  ["path", { d: "M20 8v11a2 2 0 0 1-2 2h-2", key: "1gkqxj" }],
  ["path", { d: "m9 15 3-3 3 3", key: "1pd0qc" }],
  ["path", { d: "M12 12v9", key: "192myk" }]
], ar = j("archive-restore", kl);
const Fl = [
  ["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" }],
  ["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8", key: "1s80jp" }],
  ["path", { d: "M10 12h4", key: "a56b0p" }]
], lr = j("archive", Fl);
const Pl = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Nl = j("check", Pl);
const Al = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], js = j("chevron-right", Al);
const El = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
], Ml = j("circle-check-big", El);
const Dl = [
  ["path", { d: "M11 14h10", key: "1w8e9d" }],
  ["path", { d: "M16 4h2a2 2 0 0 1 2 2v1.344", key: "1e62lh" }],
  ["path", { d: "m17 18 4-4-4-4", key: "z2g111" }],
  ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113", key: "bjbb7m" }],
  ["rect", { x: "8", y: "2", width: "8", height: "4", rx: "1", key: "ublpy" }]
], os = j("clipboard-paste", Dl);
const Ll = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], Vl = j("cloud-upload", Ll);
const Rl = [
  ["line", { x1: "15", x2: "15", y1: "12", y2: "18", key: "1p7wdc" }],
  ["line", { x1: "12", x2: "18", y1: "15", y2: "15", key: "1nscbv" }],
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], zl = j("copy-plus", Rl);
const Il = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], jl = j("copy", Il);
const Ol = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
], Os = j("download", Ol);
const Ul = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
], Bl = j("ellipsis", Ul);
const Hl = [
  [
    "path",
    {
      d: "M13.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v11.5",
      key: "4pqfef"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
  ["path", { d: "M8 12v-1", key: "1ej8lb" }],
  ["path", { d: "M8 18v-2", key: "qcmpov" }],
  ["path", { d: "M8 7V6", key: "1nbb54" }],
  ["circle", { cx: "8", cy: "20", r: "2", key: "ckkr5m" }]
], Kl = j("file-archive", Hl);
const Wl = [
  [
    "path",
    {
      d: "M15.941 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.704l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.512",
      key: "13hoie"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
  ["path", { d: "M4.017 11.512a6 6 0 1 0 8.466 8.475", key: "s6vs5t" }],
  [
    "path",
    {
      d: "M9 16a1 1 0 0 1-1-1v-4c0-.552.45-1.008.995-.917a6 6 0 0 1 4.922 4.922c.091.544-.365.995-.917.995z",
      key: "1dl6s6"
    }
  ]
], xo = j("file-chart-pie", Wl);
const _l = [
  [
    "path",
    {
      d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      key: "1oefj6"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
  ["path", { d: "M10 12.5 8 15l2 2.5", key: "1tg20x" }],
  ["path", { d: "m14 12.5 2 2.5-2 2.5", key: "yinavb" }]
], ue = j("file-code", _l);
const Yl = [
  [
    "path",
    {
      d: "M4 6.835V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-.343",
      key: "1vfytu"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
  [
    "path",
    {
      d: "M2 19a2 2 0 0 1 4 0v1a2 2 0 0 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 0 1-4 0v-1a2 2 0 0 1 4 0",
      key: "1etmh7"
    }
  ]
], So = j("file-headphone", Yl);
const Gl = [
  [
    "path",
    {
      d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      key: "1oefj6"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
  ["circle", { cx: "10", cy: "12", r: "2", key: "737tya" }],
  ["path", { d: "m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22", key: "wt3hpn" }]
], Vn = j("file-image", Gl);
const ql = [
  [
    "path",
    {
      d: "m18.226 5.226-2.52-2.52A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.351",
      key: "1k2beg"
    }
  ],
  [
    "path",
    {
      d: "M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
      key: "2t3380"
    }
  ],
  ["path", { d: "M8 18h1", key: "13wk12" }]
], cr = j("file-pen-line", ql);
const Xl = [
  [
    "path",
    {
      d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      key: "1oefj6"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
  [
    "path",
    {
      d: "M15.033 13.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56v-4.704a.645.645 0 0 1 .967-.56z",
      key: "1tzo1f"
    }
  ]
], bo = j("file-play", Xl);
const Zl = [
  [
    "path",
    {
      d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      key: "1oefj6"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
  ["path", { d: "M8 13h2", key: "yr2amv" }],
  ["path", { d: "M14 13h2", key: "un5t4a" }],
  ["path", { d: "M8 17h2", key: "2yhykz" }],
  ["path", { d: "M14 17h2", key: "10kma7" }]
], Rn = j("file-spreadsheet", Zl);
const Jl = [
  [
    "path",
    {
      d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      key: "1oefj6"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], ot = j("file-text", Jl);
const Ql = [
  [
    "path",
    {
      d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
      key: "1oefj6"
    }
  ],
  ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }]
], At = j("file", Ql);
const ec = [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
], sn = j("folder-open", ec);
const tc = [
  ["path", { d: "M12 10v6", key: "1bos4e" }],
  ["path", { d: "M9 13h6", key: "1uhe8q" }],
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
], dr = j("folder-plus", tc);
const nc = [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360"
    }
  ]
], sc = j("folder", nc);
const oc = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
], is = j("grid-3x3", oc);
const ic = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "r6nss1"
    }
  ]
], rc = j("house", ic);
const ac = [
  ["path", { d: "M3 5h.01", key: "18ugdj" }],
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 19h.01", key: "noohij" }],
  ["path", { d: "M8 5h13", key: "1pao27" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 19h13", key: "m83p4d" }]
], rs = j("list", ac);
const lc = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], cc = j("loader-circle", lc);
const dc = [
  ["path", { d: "M8 3H5a2 2 0 0 0-2 2v3", key: "1dcmit" }],
  ["path", { d: "M21 8V5a2 2 0 0 0-2-2h-3", key: "1e4gt3" }],
  ["path", { d: "M3 16v3a2 2 0 0 0 2 2h3", key: "wsl5sc" }],
  ["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3", key: "18trek" }]
], uc = j("maximize", dc);
const hc = [
  ["path", { d: "M8 3v3a2 2 0 0 1-2 2H3", key: "hohbtr" }],
  ["path", { d: "M21 8h-3a2 2 0 0 1-2-2V3", key: "5jw1f3" }],
  ["path", { d: "M3 16h3a2 2 0 0 1 2 2v3", key: "198tvr" }],
  ["path", { d: "M16 21v-3a2 2 0 0 1 2-2h3", key: "ph8mxp" }]
], fc = j("minimize", hc);
const pc = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "m16 15-3-3 3-3", key: "14y99z" }]
], mc = j("panel-left-close", pc);
const gc = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "m14 9 3 3-3 3", key: "8010ee" }]
], yc = j("panel-left-open", gc);
const vc = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], as = j("refresh-cw", vc);
const $c = [
  ["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }]
], wc = j("rotate-cw", $c);
const xc = [
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }],
  ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }]
], ur = j("scissors", xc);
const Sc = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
], bc = j("shield", Sc);
const Cc = [
  [
    "path",
    { d: "M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344", key: "2acyp4" }
  ],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
], Tc = j("square-check-big", Cc);
const kc = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
], hr = j("trash-2", kc);
const Fc = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], Pc = j("triangle-alert", Fc);
const Nc = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
], fr = j("upload", Nc);
const Ac = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Us = j("x", Ac), Bs = ({ loading: t = !1, className: e = "" }) => t ? /* @__PURE__ */ p("div", { className: `hdgrfm-loader-container ${e}`, children: /* @__PURE__ */ p(cc, { className: "hdgrfm-spinner" }) }) : null, Hs = we({});
function Ks(t) {
  const e = U(null);
  return e.current === null && (e.current = t()), e.current;
}
const Ec = typeof window < "u", Ws = Ec ? gl : B, wn = /* @__PURE__ */ we(null);
function _s(t, e) {
  t.indexOf(e) === -1 && t.push(e);
}
function on(t, e) {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}
const De = (t, e, n) => n > e ? e : n < t ? t : n;
function ls(t, e) {
  return e ? `${t}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${e}` : t;
}
let pt = () => {
}, Le = () => {
};
typeof process < "u" && process.env?.NODE_ENV !== "production" && (pt = (t, e, n) => {
  !t && typeof console < "u" && console.warn(ls(e, n));
}, Le = (t, e, n) => {
  if (!t)
    throw new Error(ls(e, n));
});
const Be = {}, pr = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t), mr = (t) => typeof t == "object" && t !== null, gr = (t) => /^0[^.\s]+$/u.test(t);
// @__NO_SIDE_EFFECTS__
function yr(t) {
  let e;
  return () => (e === void 0 && (e = t()), e);
}
const Se = /* @__NO_SIDE_EFFECTS__ */ (t) => t, Rt = (...t) => t.reduce((e, n) => (s) => n(e(s))), Et = /* @__NO_SIDE_EFFECTS__ */ (t, e, n) => {
  const s = e - t;
  return s ? (n - t) / s : 1;
};
class Ys {
  constructor() {
    this.subscriptions = [];
  }
  add(e) {
    return _s(this.subscriptions, e), () => on(this.subscriptions, e);
  }
  notify(e, n, s) {
    const o = this.subscriptions.length;
    if (o)
      if (o === 1)
        this.subscriptions[0](e, n, s);
      else
        for (let i = 0; i < o; i++) {
          const r = this.subscriptions[i];
          r && r(e, n, s);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const ge = /* @__NO_SIDE_EFFECTS__ */ (t) => t * 1e3, xe = /* @__NO_SIDE_EFFECTS__ */ (t) => t / 1e3, vr = /* @__NO_SIDE_EFFECTS__ */ (t, e) => e ? t * (1e3 / e) : 0, Co = /* @__PURE__ */ new Set();
function Gs(t, e, n) {
  t || Co.has(e) || (console.warn(ls(e, n)), Co.add(e));
}
const $r = (t, e, n) => (((1 - 3 * n + 3 * e) * t + (3 * n - 6 * e)) * t + 3 * e) * t, Mc = 1e-7, Dc = 12;
function Lc(t, e, n, s, o) {
  let i, r, a = 0;
  do
    r = e + (n - e) / 2, i = $r(r, s, o) - t, i > 0 ? n = r : e = r;
  while (Math.abs(i) > Mc && ++a < Dc);
  return r;
}
// @__NO_SIDE_EFFECTS__
function zt(t, e, n, s) {
  if (t === e && n === s)
    return Se;
  const o = (i) => Lc(i, 0, 1, t, n);
  return (i) => i === 0 || i === 1 ? i : $r(o(i), e, s);
}
const wr = /* @__NO_SIDE_EFFECTS__ */ (t) => (e) => e <= 0.5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2, xr = /* @__NO_SIDE_EFFECTS__ */ (t) => (e) => 1 - t(1 - e), Sr = /* @__PURE__ */ zt(0.33, 1.53, 0.69, 0.99), qs = /* @__PURE__ */ xr(Sr), br = /* @__PURE__ */ wr(qs), Cr = (t) => t >= 1 ? 1 : (t *= 2) < 1 ? 0.5 * qs(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))), Xs = (t) => 1 - Math.sin(Math.acos(t)), Tr = /* @__PURE__ */ xr(Xs), kr = /* @__PURE__ */ wr(Xs), Vc = /* @__PURE__ */ zt(0.42, 0, 1, 1), Rc = /* @__PURE__ */ zt(0, 0, 0.58, 1), Fr = /* @__PURE__ */ zt(0.42, 0, 0.58, 1), zc = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] != "number", Pr = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] == "number", To = {
  linear: Se,
  easeIn: Vc,
  easeInOut: Fr,
  easeOut: Rc,
  circIn: Xs,
  circInOut: kr,
  circOut: Tr,
  backIn: qs,
  backInOut: br,
  backOut: Sr,
  anticipate: Cr
}, Ic = (t) => typeof t == "string", ko = (t) => {
  if (/* @__PURE__ */ Pr(t)) {
    Le(t.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [e, n, s, o] = t;
    return /* @__PURE__ */ zt(e, n, s, o);
  } else if (Ic(t))
    return Le(To[t] !== void 0, `Invalid easing type '${t}'`, "invalid-easing-type"), To[t];
  return t;
}, Ut = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function jc(t) {
  let e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), s = !1, o = !1;
  const i = /* @__PURE__ */ new WeakSet();
  let r = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function a(c) {
    i.has(c) && (l.schedule(c), t()), c(r);
  }
  const l = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (c, d = !1, u = !1) => {
      const g = u && s ? e : n;
      return d && i.add(c), g.add(c), c;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (c) => {
      n.delete(c), i.delete(c);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (c) => {
      if (r = c, s) {
        o = !0;
        return;
      }
      s = !0;
      const d = e;
      e = n, n = d, e.forEach(a), e.clear(), s = !1, o && (o = !1, l.process(c));
    }
  };
  return l;
}
const Oc = 40;
function Nr(t, e) {
  let n = !1, s = !0;
  const o = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  }, i = () => n = !0, r = Ut.reduce((x, S) => (x[S] = jc(i), x), {}), { setup: a, read: l, resolveKeyframes: c, preUpdate: d, update: u, preRender: h, render: g, postRender: f } = r, m = () => {
    const x = Be.useManualTiming, S = x ? o.timestamp : performance.now();
    n = !1, x || (o.delta = s ? 1e3 / 60 : Math.max(Math.min(S - o.timestamp, Oc), 1)), o.timestamp = S, o.isProcessing = !0, a.process(o), l.process(o), c.process(o), d.process(o), u.process(o), h.process(o), g.process(o), f.process(o), o.isProcessing = !1, n && e && (s = !1, t(m));
  }, y = () => {
    n = !0, s = !0, o.isProcessing || t(m);
  };
  return { schedule: Ut.reduce((x, S) => {
    const k = r[S];
    return x[S] = (F, P = !1, w = !1) => (n || y(), k.schedule(F, P, w)), x;
  }, {}), cancel: (x) => {
    for (let S = 0; S < Ut.length; S++)
      r[Ut[S]].cancel(x);
  }, state: o, steps: r };
}
const { schedule: W, cancel: He, state: re, steps: zn } = /* @__PURE__ */ Nr(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Se, !0);
let Yt;
function Uc() {
  Yt = void 0;
}
const pe = {
  now: () => (Yt === void 0 && pe.set(re.isProcessing || Be.useManualTiming ? re.timestamp : performance.now()), Yt),
  set: (t) => {
    Yt = t, queueMicrotask(Uc);
  }
}, Ar = (t) => (e) => typeof e == "string" && e.startsWith(t), Er = /* @__PURE__ */ Ar("--"), Bc = /* @__PURE__ */ Ar("var(--"), Zs = (t) => Bc(t) ? Hc.test(t.split("/*")[0].trim()) : !1, Hc = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Fo(t) {
  return typeof t != "string" ? !1 : t.split("/*")[0].includes("var(--");
}
const mt = {
  test: (t) => typeof t == "number",
  parse: parseFloat,
  transform: (t) => t
}, Mt = {
  ...mt,
  transform: (t) => De(0, 1, t)
}, Bt = {
  ...mt,
  default: 1
}, Tt = (t) => Math.round(t * 1e5) / 1e5, Js = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Kc(t) {
  return t == null;
}
const Wc = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Qs = (t, e) => (n) => !!(typeof n == "string" && Wc.test(n) && n.startsWith(t) || e && !Kc(n) && Object.prototype.hasOwnProperty.call(n, e)), Mr = (t, e, n) => (s) => {
  if (typeof s != "string")
    return s;
  const [o, i, r, a] = s.match(Js);
  return {
    [t]: parseFloat(o),
    [e]: parseFloat(i),
    [n]: parseFloat(r),
    alpha: a !== void 0 ? parseFloat(a) : 1
  };
}, _c = (t) => De(0, 255, t), In = {
  ...mt,
  transform: (t) => Math.round(_c(t))
}, Xe = {
  test: /* @__PURE__ */ Qs("rgb", "red"),
  parse: /* @__PURE__ */ Mr("red", "green", "blue"),
  transform: ({ red: t, green: e, blue: n, alpha: s = 1 }) => "rgba(" + In.transform(t) + ", " + In.transform(e) + ", " + In.transform(n) + ", " + Tt(Mt.transform(s)) + ")"
};
function Yc(t) {
  let e = "", n = "", s = "", o = "";
  return t.length > 5 ? (e = t.substring(1, 3), n = t.substring(3, 5), s = t.substring(5, 7), o = t.substring(7, 9)) : (e = t.substring(1, 2), n = t.substring(2, 3), s = t.substring(3, 4), o = t.substring(4, 5), e += e, n += n, s += s, o += o), {
    red: parseInt(e, 16),
    green: parseInt(n, 16),
    blue: parseInt(s, 16),
    alpha: o ? parseInt(o, 16) / 255 : 1
  };
}
const cs = {
  test: /* @__PURE__ */ Qs("#"),
  parse: Yc,
  transform: Xe.transform
}, It = /* @__NO_SIDE_EFFECTS__ */ (t) => ({
  test: (e) => typeof e == "string" && e.endsWith(t) && e.split(" ").length === 1,
  parse: parseFloat,
  transform: (e) => `${e}${t}`
}), je = /* @__PURE__ */ It("deg"), Me = /* @__PURE__ */ It("%"), E = /* @__PURE__ */ It("px"), Gc = /* @__PURE__ */ It("vh"), qc = /* @__PURE__ */ It("vw"), Po = {
  ...Me,
  parse: (t) => Me.parse(t) / 100,
  transform: (t) => Me.transform(t * 100)
}, rt = {
  test: /* @__PURE__ */ Qs("hsl", "hue"),
  parse: /* @__PURE__ */ Mr("hue", "saturation", "lightness"),
  transform: ({ hue: t, saturation: e, lightness: n, alpha: s = 1 }) => "hsla(" + Math.round(t) + ", " + Me.transform(Tt(e)) + ", " + Me.transform(Tt(n)) + ", " + Tt(Mt.transform(s)) + ")"
}, ee = {
  test: (t) => Xe.test(t) || cs.test(t) || rt.test(t),
  parse: (t) => Xe.test(t) ? Xe.parse(t) : rt.test(t) ? rt.parse(t) : cs.parse(t),
  transform: (t) => typeof t == "string" ? t : t.hasOwnProperty("red") ? Xe.transform(t) : rt.transform(t),
  getAnimatableNone: (t) => {
    const e = ee.parse(t);
    return e.alpha = 0, ee.transform(e);
  }
}, Xc = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Zc(t) {
  return isNaN(t) && typeof t == "string" && (t.match(Js)?.length || 0) + (t.match(Xc)?.length || 0) > 0;
}
const Dr = "number", Lr = "color", Jc = "var", Qc = "var(", No = "${}", ed = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ht(t) {
  const e = t.toString(), n = [], s = {
    color: [],
    number: [],
    var: []
  }, o = [];
  let i = 0;
  const a = e.replace(ed, (l) => (ee.test(l) ? (s.color.push(i), o.push(Lr), n.push(ee.parse(l))) : l.startsWith(Qc) ? (s.var.push(i), o.push(Jc), n.push(l)) : (s.number.push(i), o.push(Dr), n.push(parseFloat(l))), ++i, No)).split(No);
  return { values: n, split: a, indexes: s, types: o };
}
function td(t) {
  return ht(t).values;
}
function Vr({ split: t, types: e }) {
  const n = t.length;
  return (s) => {
    let o = "";
    for (let i = 0; i < n; i++)
      if (o += t[i], s[i] !== void 0) {
        const r = e[i];
        r === Dr ? o += Tt(s[i]) : r === Lr ? o += ee.transform(s[i]) : o += s[i];
      }
    return o;
  };
}
function nd(t) {
  return Vr(ht(t));
}
const sd = (t) => typeof t == "number" ? 0 : ee.test(t) ? ee.getAnimatableNone(t) : t, od = (t, e) => typeof t == "number" ? e?.trim().endsWith("/") ? t : 0 : sd(t);
function id(t) {
  const e = ht(t);
  return Vr(e)(e.values.map((s, o) => od(s, e.split[o])));
}
const Pe = {
  test: Zc,
  parse: td,
  createTransformer: nd,
  getAnimatableNone: id
};
function jn(t, e, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + (e - t) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t;
}
function rd({ hue: t, saturation: e, lightness: n, alpha: s }) {
  t /= 360, e /= 100, n /= 100;
  let o = 0, i = 0, r = 0;
  if (!e)
    o = i = r = n;
  else {
    const a = n < 0.5 ? n * (1 + e) : n + e - n * e, l = 2 * n - a;
    o = jn(l, a, t + 1 / 3), i = jn(l, a, t), r = jn(l, a, t - 1 / 3);
  }
  return {
    red: Math.round(o * 255),
    green: Math.round(i * 255),
    blue: Math.round(r * 255),
    alpha: s
  };
}
function rn(t, e) {
  return (n) => n > 0 ? e : t;
}
const K = (t, e, n) => t + (e - t) * n, On = (t, e, n) => {
  const s = t * t, o = n * (e * e - s) + s;
  return o < 0 ? 0 : Math.sqrt(o);
}, ad = [cs, Xe, rt], ld = (t) => ad.find((e) => e.test(t));
function Ao(t) {
  const e = ld(t);
  if (pt(!!e, `'${t}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !e)
    return !1;
  let n = e.parse(t);
  return e === rt && (n = rd(n)), n;
}
const Eo = (t, e) => {
  const n = Ao(t), s = Ao(e);
  if (!n || !s)
    return rn(t, e);
  const o = { ...n };
  return (i) => (o.red = On(n.red, s.red, i), o.green = On(n.green, s.green, i), o.blue = On(n.blue, s.blue, i), o.alpha = K(n.alpha, s.alpha, i), Xe.transform(o));
}, ds = /* @__PURE__ */ new Set(["none", "hidden"]);
function cd(t, e) {
  return ds.has(t) ? (n) => n <= 0 ? t : e : (n) => n >= 1 ? e : t;
}
function dd(t, e) {
  return (n) => K(t, e, n);
}
function eo(t) {
  return typeof t == "number" ? dd : typeof t == "string" ? Zs(t) ? rn : ee.test(t) ? Eo : fd : Array.isArray(t) ? Rr : typeof t == "object" ? ee.test(t) ? Eo : ud : rn;
}
function Rr(t, e) {
  const n = [...t], s = n.length, o = t.map((i, r) => eo(i)(i, e[r]));
  return (i) => {
    for (let r = 0; r < s; r++)
      n[r] = o[r](i);
    return n;
  };
}
function ud(t, e) {
  const n = { ...t, ...e }, s = {};
  for (const o in n)
    t[o] !== void 0 && e[o] !== void 0 && (s[o] = eo(t[o])(t[o], e[o]));
  return (o) => {
    for (const i in s)
      n[i] = s[i](o);
    return n;
  };
}
function hd(t, e) {
  const n = [], s = { color: 0, var: 0, number: 0 };
  for (let o = 0; o < e.values.length; o++) {
    const i = e.types[o], r = t.indexes[i][s[i]], a = t.values[r] ?? 0;
    n[o] = a, s[i]++;
  }
  return n;
}
const fd = (t, e) => {
  const n = Pe.createTransformer(e), s = ht(t), o = ht(e);
  return s.indexes.var.length === o.indexes.var.length && s.indexes.color.length === o.indexes.color.length && s.indexes.number.length >= o.indexes.number.length ? ds.has(t) && !o.values.length || ds.has(e) && !s.values.length ? cd(t, e) : Rt(Rr(hd(s, o), o.values), n) : (pt(!0, `Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), rn(t, e));
};
function zr(t, e, n) {
  return typeof t == "number" && typeof e == "number" && typeof n == "number" ? K(t, e, n) : eo(t)(t, e);
}
const pd = (t) => {
  const e = ({ timestamp: n }) => t(n);
  return {
    start: (n = !0) => W.update(e, n),
    stop: () => He(e),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => re.isProcessing ? re.timestamp : pe.now()
  };
}, Ir = (t, e, n = 10) => {
  let s = "";
  const o = Math.max(Math.round(e / n), 2);
  for (let i = 0; i < o; i++)
    s += Math.round(t(i / (o - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${s.substring(0, s.length - 2)})`;
}, an = 2e4;
function to(t) {
  let e = 0;
  const n = 50;
  let s = t.next(e);
  for (; !s.done && e < an; )
    e += n, s = t.next(e);
  return e >= an ? 1 / 0 : e;
}
function md(t, e = 100, n) {
  const s = n({ ...t, keyframes: [0, e] }), o = Math.min(to(s), an);
  return {
    type: "keyframes",
    ease: (i) => s.next(o * i).value / e,
    duration: /* @__PURE__ */ xe(o)
  };
}
const q = {
  // Default spring physics
  stiffness: 100,
  damping: 10,
  mass: 1,
  velocity: 0,
  // Default duration/bounce-based options
  duration: 800,
  // in ms
  bounce: 0.3,
  visualDuration: 0.3,
  // in seconds
  // Rest thresholds
  restSpeed: {
    granular: 0.01,
    default: 2
  },
  restDelta: {
    granular: 5e-3,
    default: 0.5
  },
  // Limits
  minDuration: 0.01,
  // in seconds
  maxDuration: 10,
  // in seconds
  minDamping: 0.05,
  maxDamping: 1
};
function us(t, e) {
  return t * Math.sqrt(1 - e * e);
}
const gd = 12;
function yd(t, e, n) {
  let s = n;
  for (let o = 1; o < gd; o++)
    s = s - t(s) / e(s);
  return s;
}
const Un = 1e-3;
function vd({ duration: t = q.duration, bounce: e = q.bounce, velocity: n = q.velocity, mass: s = q.mass }) {
  let o, i;
  pt(t <= /* @__PURE__ */ ge(q.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let r = 1 - e;
  r = De(q.minDamping, q.maxDamping, r), t = De(q.minDuration, q.maxDuration, /* @__PURE__ */ xe(t)), r < 1 ? (o = (c) => {
    const d = c * r, u = d * t, h = d - n, g = us(c, r), f = Math.exp(-u);
    return Un - h / g * f;
  }, i = (c) => {
    const u = c * r * t, h = u * n + n, g = Math.pow(r, 2) * Math.pow(c, 2) * t, f = Math.exp(-u), m = us(Math.pow(c, 2), r);
    return (-o(c) + Un > 0 ? -1 : 1) * ((h - g) * f) / m;
  }) : (o = (c) => {
    const d = Math.exp(-c * t), u = (c - n) * t + 1;
    return -Un + d * u;
  }, i = (c) => {
    const d = Math.exp(-c * t), u = (n - c) * (t * t);
    return d * u;
  });
  const a = 5 / t, l = yd(o, i, a);
  if (t = /* @__PURE__ */ ge(t), isNaN(l))
    return {
      stiffness: q.stiffness,
      damping: q.damping,
      duration: t
    };
  {
    const c = Math.pow(l, 2) * s;
    return {
      stiffness: c,
      damping: r * 2 * Math.sqrt(s * c),
      duration: t
    };
  }
}
const $d = ["duration", "bounce"], wd = ["stiffness", "damping", "mass"];
function Mo(t, e) {
  return e.some((n) => t[n] !== void 0);
}
function xd(t) {
  let e = {
    velocity: q.velocity,
    stiffness: q.stiffness,
    damping: q.damping,
    mass: q.mass,
    isResolvedFromDuration: !1,
    ...t
  };
  if (!Mo(t, wd) && Mo(t, $d))
    if (e.velocity = 0, t.visualDuration) {
      const n = t.visualDuration, s = 2 * Math.PI / (n * 1.2), o = s * s, i = 2 * De(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(o);
      e = {
        ...e,
        mass: q.mass,
        stiffness: o,
        damping: i
      };
    } else {
      const n = vd({ ...t, velocity: 0 });
      e = {
        ...e,
        ...n,
        mass: q.mass
      }, e.isResolvedFromDuration = !0;
    }
  return e;
}
function ln(t = q.visualDuration, e = q.bounce) {
  const n = typeof t != "object" ? {
    visualDuration: t,
    keyframes: [0, 1],
    bounce: e
  } : t;
  let { restSpeed: s, restDelta: o } = n;
  const i = n.keyframes[0], r = n.keyframes[n.keyframes.length - 1], a = { done: !1, value: i }, { stiffness: l, damping: c, mass: d, duration: u, velocity: h, isResolvedFromDuration: g } = xd({
    ...n,
    velocity: -/* @__PURE__ */ xe(n.velocity || 0)
  }), f = h || 0, m = c / (2 * Math.sqrt(l * d)), y = r - i, v = /* @__PURE__ */ xe(Math.sqrt(l / d)), $ = Math.abs(y) < 5;
  s || (s = $ ? q.restSpeed.granular : q.restSpeed.default), o || (o = $ ? q.restDelta.granular : q.restDelta.default);
  let x, S, k, F, P, w;
  if (m < 1)
    k = us(v, m), F = (f + m * v * y) / k, x = (C) => {
      const T = Math.exp(-m * v * C);
      return r - T * (F * Math.sin(k * C) + y * Math.cos(k * C));
    }, P = m * v * F + y * k, w = m * v * y - F * k, S = (C) => Math.exp(-m * v * C) * (P * Math.sin(k * C) + w * Math.cos(k * C));
  else if (m === 1) {
    x = (T) => r - Math.exp(-v * T) * (y + (f + v * y) * T);
    const C = f + v * y;
    S = (T) => Math.exp(-v * T) * (v * C * T - f);
  } else {
    const C = v * Math.sqrt(m * m - 1);
    x = (I) => {
      const O = Math.exp(-m * v * I), D = Math.min(C * I, 300);
      return r - O * ((f + m * v * y) * Math.sinh(D) + C * y * Math.cosh(D)) / C;
    };
    const T = (f + m * v * y) / C, L = m * v * T - y * C, V = m * v * y - T * C;
    S = (I) => {
      const O = Math.exp(-m * v * I), D = Math.min(C * I, 300);
      return O * (L * Math.sinh(D) + V * Math.cosh(D));
    };
  }
  const b = {
    calculatedDuration: g && u || null,
    velocity: (C) => /* @__PURE__ */ ge(S(C)),
    next: (C) => {
      if (!g && m < 1) {
        const L = Math.exp(-m * v * C), V = Math.sin(k * C), I = Math.cos(k * C), O = r - L * (F * V + y * I), D = /* @__PURE__ */ ge(L * (P * V + w * I));
        return a.done = Math.abs(D) <= s && Math.abs(r - O) <= o, a.value = a.done ? r : O, a;
      }
      const T = x(C);
      if (g)
        a.done = C >= u;
      else {
        const L = /* @__PURE__ */ ge(S(C));
        a.done = Math.abs(L) <= s && Math.abs(r - T) <= o;
      }
      return a.value = a.done ? r : T, a;
    },
    toString: () => {
      const C = Math.min(to(b), an), T = Ir((L) => b.next(C * L).value, C, 30);
      return C + "ms " + T;
    },
    toTransition: () => {
    }
  };
  return b;
}
ln.applyToOptions = (t) => {
  const e = md(t, 100, ln);
  return t.ease = e.ease, t.duration = /* @__PURE__ */ ge(e.duration), t.type = "keyframes", t;
};
const Sd = 5;
function jr(t, e, n) {
  const s = Math.max(e - Sd, 0);
  return /* @__PURE__ */ vr(n - t(s), e - s);
}
function hs({ keyframes: t, velocity: e = 0, power: n = 0.8, timeConstant: s = 325, bounceDamping: o = 10, bounceStiffness: i = 500, modifyTarget: r, min: a, max: l, restDelta: c = 0.5, restSpeed: d }) {
  const u = t[0], h = {
    done: !1,
    value: u
  }, g = (w) => a !== void 0 && w < a || l !== void 0 && w > l, f = (w) => a === void 0 ? l : l === void 0 || Math.abs(a - w) < Math.abs(l - w) ? a : l;
  let m = n * e;
  const y = u + m, v = r === void 0 ? y : r(y);
  v !== y && (m = v - u);
  const $ = (w) => -m * Math.exp(-w / s), x = (w) => v + $(w), S = (w) => {
    const b = $(w), C = x(w);
    h.done = Math.abs(b) <= c, h.value = h.done ? v : C;
  };
  let k, F;
  const P = (w) => {
    g(h.value) && (k = w, F = ln({
      keyframes: [h.value, f(h.value)],
      velocity: jr(x, w, h.value),
      // TODO: This should be passing * 1000
      damping: o,
      stiffness: i,
      restDelta: c,
      restSpeed: d
    }));
  };
  return P(0), {
    calculatedDuration: null,
    next: (w) => {
      let b = !1;
      return !F && k === void 0 && (b = !0, S(w), P(w)), k !== void 0 && w >= k ? F.next(w - k) : (!b && S(w), h);
    }
  };
}
function bd(t, e, n) {
  const s = [], o = n || Be.mix || zr, i = t.length - 1;
  for (let r = 0; r < i; r++) {
    let a = o(t[r], t[r + 1]);
    if (e) {
      const l = Array.isArray(e) ? e[r] || Se : e;
      a = Rt(l, a);
    }
    s.push(a);
  }
  return s;
}
function Cd(t, e, { clamp: n = !0, ease: s, mixer: o } = {}) {
  const i = t.length;
  if (Le(i === e.length, "Both input and output ranges must be the same length", "range-length"), i === 1)
    return () => e[0];
  if (i === 2 && e[0] === e[1])
    return () => e[1];
  const r = t[0] === t[1];
  t[0] > t[i - 1] && (t = [...t].reverse(), e = [...e].reverse());
  const a = bd(e, s, o), l = a.length, c = (d) => {
    if (r && d < t[0])
      return e[0];
    let u = 0;
    if (l > 1)
      for (; u < t.length - 2 && !(d < t[u + 1]); u++)
        ;
    const h = /* @__PURE__ */ Et(t[u], t[u + 1], d);
    return a[u](h);
  };
  return n ? (d) => c(De(t[0], t[i - 1], d)) : c;
}
function Td(t, e) {
  const n = t[t.length - 1];
  for (let s = 1; s <= e; s++) {
    const o = /* @__PURE__ */ Et(0, e, s);
    t.push(K(n, 1, o));
  }
}
function kd(t) {
  const e = [0];
  return Td(e, t.length - 1), e;
}
function Fd(t, e) {
  return t.map((n) => n * e);
}
function Pd(t, e) {
  return t.map(() => e || Fr).splice(0, t.length - 1);
}
function at({ duration: t = 300, keyframes: e, times: n, ease: s = "easeInOut" }) {
  const o = /* @__PURE__ */ zc(s) ? s.map(ko) : ko(s), i = {
    done: !1,
    value: e[0]
  }, r = Fd(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === e.length ? n : kd(e),
    t
  ), a = Cd(r, e, {
    ease: Array.isArray(o) ? o : Pd(e, o)
  });
  return {
    calculatedDuration: t,
    next: (l) => (i.value = a(l), i.done = l >= t, i)
  };
}
const Nd = (t) => t !== null;
function xn(t, { repeat: e, repeatType: n = "loop" }, s, o = 1) {
  const i = t.filter(Nd), a = o < 0 || e && n !== "loop" && e % 2 === 1 ? 0 : i.length - 1;
  return !a || s === void 0 ? i[a] : s;
}
const Ad = {
  decay: hs,
  inertia: hs,
  tween: at,
  keyframes: at,
  spring: ln
};
function Or(t) {
  typeof t.type == "string" && (t.type = Ad[t.type]);
}
class no {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((e) => {
      this.resolve = e;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(e, n) {
    return this.finished.then(e, n);
  }
}
const Ed = (t) => t / 100;
class cn extends no {
  constructor(e) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      const { motionValue: n } = this.options;
      n && n.updatedAt !== pe.now() && this.tick(pe.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
    }, this.options = e, this.initAnimation(), this.play(), e.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: e } = this;
    Or(e);
    const { type: n = at, repeat: s = 0, repeatDelay: o = 0, repeatType: i, velocity: r = 0 } = e;
    let { keyframes: a } = e;
    const l = n || at;
    process.env.NODE_ENV !== "production" && l !== at && Le(a.length <= 2, `Only two keyframes currently supported with spring and inertia animations. Trying to animate ${a}`, "spring-two-frames"), l !== at && typeof a[0] != "number" && (this.mixKeyframes = Rt(Ed, zr(a[0], a[1])), a = [0, 100]);
    const c = l({ ...e, keyframes: a });
    i === "mirror" && (this.mirroredGenerator = l({
      ...e,
      keyframes: [...a].reverse(),
      velocity: -r
    })), c.calculatedDuration === null && (c.calculatedDuration = to(c));
    const { calculatedDuration: d } = c;
    this.calculatedDuration = d, this.resolvedDuration = d + o, this.totalDuration = this.resolvedDuration * (s + 1) - o, this.generator = c;
  }
  updateTime(e) {
    const n = Math.round(e - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n;
  }
  tick(e, n = !1) {
    const { generator: s, totalDuration: o, mixKeyframes: i, mirroredGenerator: r, resolvedDuration: a, calculatedDuration: l } = this;
    if (this.startTime === null)
      return s.next(0);
    const { delay: c = 0, keyframes: d, repeat: u, repeatType: h, repeatDelay: g, type: f, onUpdate: m, finalKeyframe: y } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - o / this.speed, this.startTime)), n ? this.currentTime = e : this.updateTime(e);
    const v = this.currentTime - c * (this.playbackSpeed >= 0 ? 1 : -1), $ = this.playbackSpeed >= 0 ? v < 0 : v > o;
    this.currentTime = Math.max(v, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = o);
    let x = this.currentTime, S = s;
    if (u) {
      const w = Math.min(this.currentTime, o) / a;
      let b = Math.floor(w), C = w % 1;
      !C && w >= 1 && (C = 1), C === 1 && b--, b = Math.min(b, u + 1), b % 2 && (h === "reverse" ? (C = 1 - C, g && (C -= g / a)) : h === "mirror" && (S = r)), x = De(0, 1, C) * a;
    }
    let k;
    $ ? (this.delayState.value = d[0], k = this.delayState) : k = S.next(x), i && !$ && (k.value = i(k.value));
    let { done: F } = k;
    !$ && l !== null && (F = this.playbackSpeed >= 0 ? this.currentTime >= o : this.currentTime <= 0);
    const P = this.holdTime === null && (this.state === "finished" || this.state === "running" && F);
    return P && f !== hs && (k.value = xn(d, this.options, y, this.speed)), m && m(k.value), P && this.finish(), k;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(e, n) {
    return this.finished.then(e, n);
  }
  get duration() {
    return /* @__PURE__ */ xe(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: e = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ xe(e);
  }
  get time() {
    return /* @__PURE__ */ xe(this.currentTime);
  }
  set time(e) {
    e = /* @__PURE__ */ ge(e), this.currentTime = e, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = e, this.tick(e));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    const e = this.currentTime;
    if (e <= 0)
      return this.options.velocity || 0;
    if (this.generator.velocity)
      return this.generator.velocity(e);
    const n = this.generator.next(e).value;
    return jr((s) => this.generator.next(s).value, e, n);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(e) {
    const n = this.playbackSpeed !== e;
    n && this.driver && this.updateTime(pe.now()), this.playbackSpeed = e, n && this.driver && (this.time = /* @__PURE__ */ xe(this.currentTime));
  }
  play() {
    if (this.isStopped)
      return;
    const { driver: e = pd, startTime: n } = this.options;
    this.driver || (this.driver = e((o) => this.tick(o))), this.options.onPlay?.();
    const s = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = s) : this.holdTime !== null ? this.startTime = s - this.holdTime : this.startTime || (this.startTime = n ?? s), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(pe.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
  }
  cancel() {
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(e) {
    return this.startTime = 0, this.tick(e, !0);
  }
  attachTimeline(e) {
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), e.observe(this);
  }
}
function Md(t) {
  for (let e = 1; e < t.length; e++)
    t[e] ?? (t[e] = t[e - 1]);
}
const Ze = (t) => t * 180 / Math.PI, fs = (t) => {
  const e = Ze(Math.atan2(t[1], t[0]));
  return ps(e);
}, Dd = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
  rotate: fs,
  rotateZ: fs,
  skewX: (t) => Ze(Math.atan(t[1])),
  skewY: (t) => Ze(Math.atan(t[2])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2
}, ps = (t) => (t = t % 360, t < 0 && (t += 360), t), Do = fs, Lo = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]), Vo = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]), Ld = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: Lo,
  scaleY: Vo,
  scale: (t) => (Lo(t) + Vo(t)) / 2,
  rotateX: (t) => ps(Ze(Math.atan2(t[6], t[5]))),
  rotateY: (t) => ps(Ze(Math.atan2(-t[2], t[0]))),
  rotateZ: Do,
  rotate: Do,
  skewX: (t) => Ze(Math.atan(t[4])),
  skewY: (t) => Ze(Math.atan(t[1])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2
};
function ms(t) {
  return t.includes("scale") ? 1 : 0;
}
function gs(t, e) {
  if (!t || t === "none")
    return ms(e);
  const n = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let s, o;
  if (n)
    s = Ld, o = n;
  else {
    const a = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    s = Dd, o = a;
  }
  if (!o)
    return ms(e);
  const i = s[e], r = o[1].split(",").map(Rd);
  return typeof i == "function" ? i(r) : r[i];
}
const Vd = (t, e) => {
  const { transform: n = "none" } = getComputedStyle(t);
  return gs(n, e);
};
function Rd(t) {
  return parseFloat(t.trim());
}
const gt = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], yt = /* @__PURE__ */ new Set([...gt, "pathRotation"]), Ro = (t) => t === mt || t === E, zd = /* @__PURE__ */ new Set(["x", "y", "z"]), Id = gt.filter((t) => !zd.has(t));
function jd(t) {
  const e = [];
  return Id.forEach((n) => {
    const s = t.getValue(n);
    s !== void 0 && (e.push([n, s.get()]), s.set(n.startsWith("scale") ? 1 : 0));
  }), e;
}
const Ue = {
  // Dimensions
  width: ({ x: t }, { paddingLeft: e = "0", paddingRight: n = "0", boxSizing: s }) => {
    const o = t.max - t.min;
    return s === "border-box" ? o : o - parseFloat(e) - parseFloat(n);
  },
  height: ({ y: t }, { paddingTop: e = "0", paddingBottom: n = "0", boxSizing: s }) => {
    const o = t.max - t.min;
    return s === "border-box" ? o : o - parseFloat(e) - parseFloat(n);
  },
  top: (t, { top: e }) => parseFloat(e),
  left: (t, { left: e }) => parseFloat(e),
  bottom: ({ y: t }, { top: e }) => parseFloat(e) + (t.max - t.min),
  right: ({ x: t }, { left: e }) => parseFloat(e) + (t.max - t.min),
  // Transform
  x: (t, { transform: e }) => gs(e, "x"),
  y: (t, { transform: e }) => gs(e, "y")
};
Ue.translateX = Ue.x;
Ue.translateY = Ue.y;
const Je = /* @__PURE__ */ new Set();
let ys = !1, vs = !1, $s = !1;
function Ur() {
  if (vs) {
    const t = Array.from(Je).filter((s) => s.needsMeasurement), e = new Set(t.map((s) => s.element)), n = /* @__PURE__ */ new Map();
    e.forEach((s) => {
      const o = jd(s);
      o.length && (n.set(s, o), s.render());
    }), t.forEach((s) => s.measureInitialState()), e.forEach((s) => {
      s.render();
      const o = n.get(s);
      o && o.forEach(([i, r]) => {
        s.getValue(i)?.set(r);
      });
    }), t.forEach((s) => s.measureEndState()), t.forEach((s) => {
      s.suspendedScrollY !== void 0 && window.scrollTo(0, s.suspendedScrollY);
    });
  }
  vs = !1, ys = !1, Je.forEach((t) => t.complete($s)), Je.clear();
}
function Br() {
  Je.forEach((t) => {
    t.readKeyframes(), t.needsMeasurement && (vs = !0);
  });
}
function Od() {
  $s = !0, Br(), Ur(), $s = !1;
}
class so {
  constructor(e, n, s, o, i, r = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = n, this.name = s, this.motionValue = o, this.element = i, this.isAsync = r;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Je.add(this), ys || (ys = !0, W.read(Br), W.resolveKeyframes(Ur))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, name: n, element: s, motionValue: o } = this;
    if (e[0] === null) {
      const i = o?.get(), r = e[e.length - 1];
      if (i !== void 0)
        e[0] = i;
      else if (s && n) {
        const a = s.readValue(n, r);
        a != null && (e[0] = a);
      }
      e[0] === void 0 && (e[0] = r), o && i === void 0 && o.set(e[0]);
    }
    Md(e);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(e = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), Je.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Je.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const Ud = (t) => t.startsWith("--");
function Hr(t, e, n) {
  Ud(e) ? t.style.setProperty(e, n) : t.style[e] = n;
}
const Bd = {};
function Kr(t, e) {
  const n = /* @__PURE__ */ yr(t);
  return () => Bd[e] ?? n();
}
const Hd = /* @__PURE__ */ Kr(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Wr = /* @__PURE__ */ Kr(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Ct = ([t, e, n, s]) => `cubic-bezier(${t}, ${e}, ${n}, ${s})`, zo = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Ct([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Ct([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Ct([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Ct([0.33, 1.53, 0.69, 0.99])
};
function _r(t, e) {
  if (t)
    return typeof t == "function" ? Wr() ? Ir(t, e) : "ease-out" : /* @__PURE__ */ Pr(t) ? Ct(t) : Array.isArray(t) ? t.map((n) => _r(n, e) || zo.easeOut) : zo[t];
}
function Kd(t, e, n, { delay: s = 0, duration: o = 300, repeat: i = 0, repeatType: r = "loop", ease: a = "easeOut", times: l } = {}, c = void 0) {
  const d = {
    [e]: n
  };
  l && (d.offset = l);
  const u = _r(a, o);
  Array.isArray(u) && (d.easing = u);
  const h = {
    delay: s,
    duration: o,
    easing: Array.isArray(u) ? "linear" : u,
    fill: "both",
    iterations: i + 1,
    direction: r === "reverse" ? "alternate" : "normal"
  };
  return c && (h.pseudoElement = c), t.animate(d, h);
}
function Yr(t) {
  return typeof t == "function" && "applyToOptions" in t;
}
function Wd({ type: t, ...e }) {
  return Yr(t) && Wr() ? t.applyToOptions(e) : (e.duration ?? (e.duration = 300), e.ease ?? (e.ease = "easeOut"), e);
}
class Gr extends no {
  constructor(e) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e)
      return;
    const { element: n, name: s, keyframes: o, pseudoElement: i, allowFlatten: r = !1, finalKeyframe: a, onComplete: l } = e;
    this.isPseudoElement = !!i, this.allowFlatten = r, this.options = e, Le(typeof e.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
    const c = Wd(e);
    this.animation = Kd(n, s, o, c, i), c.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !i) {
        const d = xn(o, this.options, a, this.speed);
        this.updateMotionValue && this.updateMotionValue(d), Hr(n, s, d), this.animation.cancel();
      }
      l?.(), this.notifyFinished();
    };
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {
    }
  }
  stop() {
    if (this.isStopped)
      return;
    this.isStopped = !0;
    const { state: e } = this;
    e === "idle" || e === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * In this method, we commit styles back to the DOM before cancelling
   * the animation.
   *
   * This is designed to be overridden by NativeAnimationExtended, which
   * will create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to also correctly calculate velocity for any subsequent animation
   * while deferring the commit until the next animation frame.
   */
  commitStyles() {
    const e = this.options?.element;
    !this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
  }
  get duration() {
    const e = this.animation.effect?.getComputedTiming?.().duration || 0;
    return /* @__PURE__ */ xe(Number(e));
  }
  get iterationDuration() {
    const { delay: e = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ xe(e);
  }
  get time() {
    return /* @__PURE__ */ xe(Number(this.animation.currentTime) || 0);
  }
  set time(e) {
    const n = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ ge(e), n && this.animation.pause();
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(e) {
    e < 0 && (this.finishedTime = null), this.animation.playbackRate = e;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(e) {
    this.manualStartTime = this.animation.startTime = e;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline: e, rangeStart: n, rangeEnd: s, observe: o }) {
    return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, e && Hd() ? (this.animation.timeline = e, n && (this.animation.rangeStart = n), s && (this.animation.rangeEnd = s), Se) : o(this);
  }
}
const qr = {
  anticipate: Cr,
  backInOut: br,
  circInOut: kr
};
function _d(t) {
  return t in qr;
}
function Yd(t) {
  typeof t.ease == "string" && _d(t.ease) && (t.ease = qr[t.ease]);
}
const Bn = 10;
class Gd extends Gr {
  constructor(e) {
    Yd(e), Or(e), super(e), e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime), this.options = e;
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read committed styles back out of the DOM, we can
   * create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to calculate velocity for any subsequent animation.
   */
  updateMotionValue(e) {
    const { motionValue: n, onUpdate: s, onComplete: o, element: i, ...r } = this.options;
    if (!n)
      return;
    if (e !== void 0) {
      n.set(e);
      return;
    }
    const a = new cn({
      ...r,
      autoplay: !1
    }), l = Math.max(Bn, pe.now() - this.startTime), c = De(0, Bn, l - Bn), d = a.sample(l).value, { name: u } = this.options;
    i && u && Hr(i, u, d), n.setWithVelocity(a.sample(Math.max(0, l - c)).value, d, c), a.stop();
  }
}
const Io = (t, e) => e === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && // It's animatable if we have a string
(Pe.test(t) || t === "0") && // And it contains numbers and/or colors
!t.startsWith("url("));
function qd(t) {
  const e = t[0];
  if (t.length === 1)
    return !0;
  for (let n = 0; n < t.length; n++)
    if (t[n] !== e)
      return !0;
}
function Xd(t, e, n, s) {
  const o = t[0];
  if (o === null)
    return !1;
  if (e === "display" || e === "visibility")
    return !0;
  const i = t[t.length - 1], r = Io(o, e), a = Io(i, e);
  return pt(r === a, `You are trying to animate ${e} from "${o}" to "${i}". "${r ? i : o}" is not an animatable value.`, "value-not-animatable"), !r || !a ? !1 : qd(t) || (n === "spring" || Yr(n)) && s;
}
function ws(t) {
  t.duration = 0, t.type = "keyframes";
}
const Xr = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), Zd = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function Jd(t) {
  for (let e = 0; e < t.length; e++)
    if (typeof t[e] == "string" && Zd.test(t[e]))
      return !0;
  return !1;
}
const Qd = /* @__PURE__ */ new Set([
  "color",
  "backgroundColor",
  "outlineColor",
  "fill",
  "stroke",
  "borderColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor"
]), eu = /* @__PURE__ */ yr(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function tu(t) {
  const { motionValue: e, name: n, repeatDelay: s, repeatType: o, damping: i, type: r, keyframes: a } = t, l = e?.owner?.current;
  if (!(l instanceof HTMLElement) && !(l instanceof SVGElement))
    return !1;
  const { onUpdate: c, transformTemplate: d } = e.owner.getProps();
  return eu() && n && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Xr.has(n) || Qd.has(n) && Jd(a)) && (n !== "transform" || !d) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !c && !s && o !== "mirror" && i !== 0 && r !== "inertia";
}
const nu = 40;
class su extends no {
  constructor({ autoplay: e = !0, delay: n = 0, type: s = "keyframes", repeat: o = 0, repeatDelay: i = 0, repeatType: r = "loop", keyframes: a, name: l, motionValue: c, element: d, ...u }) {
    super(), this.stop = () => {
      this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
    }, this.createdAt = pe.now();
    const h = {
      autoplay: e,
      delay: n,
      type: s,
      repeat: o,
      repeatDelay: i,
      repeatType: r,
      name: l,
      motionValue: c,
      element: d,
      ...u
    }, g = d?.KeyframeResolver || so;
    this.keyframeResolver = new g(a, (f, m, y) => this.onKeyframesResolved(f, m, h, !y), l, c, d), this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(e, n, s, o) {
    this.keyframeResolver = void 0;
    const { name: i, type: r, velocity: a, delay: l, isHandoff: c, onUpdate: d } = s;
    this.resolvedAt = pe.now();
    let u = !0;
    Xd(e, i, r, a) || (u = !1, (Be.instantAnimations || !l) && d?.(xn(e, s, n)), e[0] = e[e.length - 1], ws(s), s.repeat = 0);
    const g = {
      startTime: o ? this.resolvedAt ? this.resolvedAt - this.createdAt > nu ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
      finalKeyframe: n,
      ...s,
      keyframes: e
    }, f = u && !c && tu(g), m = g.motionValue?.owner?.current;
    let y;
    if (f)
      try {
        y = new Gd({
          ...g,
          element: m
        });
      } catch {
        y = new cn(g);
      }
    else
      y = new cn(g);
    y.finished.then(() => {
      this.notifyFinished();
    }).catch(Se), this.pendingTimeline && (this.stopTimeline = y.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = y;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(e, n) {
    return this.finished.finally(e).then(() => {
    });
  }
  get animation() {
    return this._animation || (this.keyframeResolver?.resume(), Od()), this._animation;
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(e) {
    this.animation.time = e;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(e) {
    this.animation.speed = e;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(e) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(e) : this.pendingTimeline = e, () => this.stop();
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
  }
}
function Zr(t, e, n, s = 0, o = 1) {
  const i = Array.from(t).sort((c, d) => c.sortNodePosition(d)).indexOf(e), r = t.size, a = (r - 1) * s;
  return typeof n == "function" ? n(i, r) : o === 1 ? i * s : a - i * s;
}
const jo = 30, ou = (t) => !isNaN(parseFloat(t));
class iu {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(e, n = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (s) => {
      const o = pe.now();
      if (this.updatedAt !== o && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(s), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents))
        for (const i of this.dependents)
          i.dirty();
    }, this.hasAnimated = !1, this.setCurrent(e), this.owner = n.owner;
  }
  setCurrent(e) {
    this.current = e, this.updatedAt = pe.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = ou(this.current));
  }
  setPrevFrameValue(e = this.current) {
    this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(e) {
    return process.env.NODE_ENV !== "production" && Gs(!1, 'value.onChange(callback) is deprecated. Switch to value.on("change", callback).'), this.on("change", e);
  }
  on(e, n) {
    this.events[e] || (this.events[e] = new Ys());
    const s = this.events[e].add(n);
    return e === "change" ? () => {
      s(), W.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : s;
  }
  clearListeners() {
    for (const e in this.events)
      this.events[e].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(e, n) {
    this.passiveEffect = e, this.stopPassiveEffect = n;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(e) {
    this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e);
  }
  setWithVelocity(e, n, s) {
    this.set(n), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - s;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(e, n = !0) {
    this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, n && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    this.events.change?.notify(this.current);
  }
  addDependent(e) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(e);
  }
  removeDependent(e) {
    this.dependents && this.dependents.delete(e);
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const e = pe.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > jo)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, jo);
    return /* @__PURE__ */ vr(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(e) {
    return this.stop(), new Promise((n) => {
      this.hasAnimated = !0, this.animation = e(n), this.events.animationStart && this.events.animationStart.notify();
    }).then(() => {
      this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
    });
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function ft(t, e) {
  return new iu(t, e);
}
function Jr(t, e) {
  if (t?.inherit && e) {
    const { inherit: n, ...s } = t;
    return { ...e, ...s };
  }
  return t;
}
function oo(t, e) {
  const n = t?.[e] ?? t?.default ?? t;
  return n !== t ? Jr(n, t) : n;
}
const ru = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, au = (t) => ({
  type: "spring",
  stiffness: 550,
  damping: t === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), lu = {
  type: "keyframes",
  duration: 0.8
}, cu = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, du = (t, { keyframes: e }) => e.length > 2 ? lu : yt.has(t) ? t.startsWith("scale") ? au(e[1]) : ru : cu, uu = /* @__PURE__ */ new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed"
]);
function hu(t) {
  for (const e in t)
    if (!uu.has(e))
      return !0;
  return !1;
}
const io = (t, e, n, s = {}, o, i) => (r) => {
  const a = oo(s, t) || {}, l = a.delay || s.delay || 0;
  let { elapsed: c = 0 } = s;
  c = c - /* @__PURE__ */ ge(l);
  const d = {
    keyframes: Array.isArray(n) ? n : [null, n],
    ease: "easeOut",
    velocity: e.getVelocity(),
    ...a,
    delay: -c,
    onUpdate: (h) => {
      e.set(h), a.onUpdate && a.onUpdate(h);
    },
    onComplete: () => {
      r(), a.onComplete && a.onComplete();
    },
    name: t,
    motionValue: e,
    element: i ? void 0 : o
  };
  hu(a) || Object.assign(d, du(t, d)), d.duration && (d.duration = /* @__PURE__ */ ge(d.duration)), d.repeatDelay && (d.repeatDelay = /* @__PURE__ */ ge(d.repeatDelay)), d.from !== void 0 && (d.keyframes[0] = d.from);
  let u = !1;
  if ((d.type === !1 || d.duration === 0 && !d.repeatDelay) && (ws(d), d.delay === 0 && (u = !0)), (Be.instantAnimations || Be.skipAnimations || o?.shouldSkipAnimations || a.skipAnimations) && (u = !0, ws(d), d.delay = 0), d.allowFlatten = !a.type && !a.ease, u && !i && e.get() !== void 0) {
    const h = xn(d.keyframes, a);
    if (h !== void 0) {
      W.update(() => {
        d.onUpdate(h), d.onComplete();
      });
      return;
    }
  }
  return a.isSync ? new cn(d) : new su(d);
}, fu = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function pu(t) {
  const e = fu.exec(t);
  if (!e)
    return [,];
  const [, n, s, o] = e;
  return [`--${n ?? s}`, o];
}
const mu = 4;
function Qr(t, e, n = 1) {
  Le(n <= mu, `Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [s, o] = pu(t);
  if (!s)
    return;
  const i = window.getComputedStyle(e).getPropertyValue(s);
  if (i) {
    const r = i.trim();
    return pr(r) ? parseFloat(r) : r;
  }
  return Zs(o) ? Qr(o, e, n + 1) : o;
}
function Oo(t) {
  const e = [{}, {}];
  return t?.values.forEach((n, s) => {
    e[0][s] = n.get(), e[1][s] = n.getVelocity();
  }), e;
}
function ro(t, e, n, s) {
  if (typeof e == "function") {
    const [o, i] = Oo(s);
    e = e(n !== void 0 ? n : t.custom, o, i);
  }
  if (typeof e == "string" && (e = t.variants && t.variants[e]), typeof e == "function") {
    const [o, i] = Oo(s);
    e = e(n !== void 0 ? n : t.custom, o, i);
  }
  return e;
}
function Qe(t, e, n) {
  const s = t.getProps();
  return ro(s, e, n !== void 0 ? n : s.custom, t);
}
const ea = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...gt
]), xs = (t) => Array.isArray(t);
function gu(t, e, n) {
  t.hasValue(e) ? t.getValue(e).set(n) : t.addValue(e, ft(n));
}
function yu(t) {
  return xs(t) ? t[t.length - 1] || 0 : t;
}
function vu(t, e) {
  const n = Qe(t, e);
  let { transitionEnd: s = {}, transition: o = {}, ...i } = n || {};
  i = { ...i, ...s };
  for (const r in i) {
    const a = yu(i[r]);
    gu(t, r, a);
  }
}
const ae = (t) => !!(t && t.getVelocity);
function $u(t) {
  return !!(ae(t) && t.add);
}
function Ss(t, e) {
  const n = t.getValue("willChange");
  if ($u(n))
    return n.add(e);
  if (!n && Be.WillChange) {
    const s = new Be.WillChange("auto");
    t.addValue("willChange", s), s.add(e);
  }
}
function ao(t) {
  return t.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
const wu = "framerAppearId", ta = "data-" + ao(wu);
function na(t) {
  return t.props[ta];
}
function xu({ protectedKeys: t, needsAnimating: e }, n) {
  const s = t.hasOwnProperty(n) && e[n] !== !0;
  return e[n] = !1, s;
}
function sa(t, e, { delay: n = 0, transitionOverride: s, type: o } = {}) {
  let { transition: i, transitionEnd: r, ...a } = e;
  const l = t.getDefaultTransition();
  i = i ? Jr(i, l) : l;
  const c = i?.reduceMotion, d = i?.skipAnimations;
  s && (i = s);
  const u = [], h = o && t.animationState && t.animationState.getState()[o], g = i?.path;
  g && g.animateVisualElement(t, a, i, n, u);
  for (const f in a) {
    const m = t.getValue(f, t.latestValues[f] ?? null), y = a[f];
    if (y === void 0 || h && xu(h, f))
      continue;
    const v = {
      delay: n,
      ...oo(i || {}, f)
    };
    d && (v.skipAnimations = !0);
    const $ = m.get();
    if ($ !== void 0 && !m.isAnimating() && !Array.isArray(y) && y === $ && !v.velocity) {
      W.update(() => m.set(y));
      continue;
    }
    let x = !1;
    if (window.MotionHandoffAnimation) {
      const F = na(t);
      if (F) {
        const P = window.MotionHandoffAnimation(F, f, W);
        P !== null && (v.startTime = P, x = !0);
      }
    }
    Ss(t, f);
    const S = c ?? t.shouldReduceMotion;
    m.start(io(f, m, y, S && ea.has(f) ? { type: !1 } : v, t, x));
    const k = m.animation;
    k && u.push(k);
  }
  if (r) {
    const f = () => W.update(() => {
      r && vu(t, r);
    });
    u.length ? Promise.all(u).then(f) : f();
  }
  return u;
}
function bs(t, e, n = {}) {
  const s = Qe(t, e, n.type === "exit" ? t.presenceContext?.custom : void 0);
  let { transition: o = t.getDefaultTransition() || {} } = s || {};
  n.transitionOverride && (o = n.transitionOverride);
  const i = s ? () => Promise.all(sa(t, s, n)) : () => Promise.resolve(), r = t.variantChildren && t.variantChildren.size ? (l = 0) => {
    const { delayChildren: c = 0, staggerChildren: d, staggerDirection: u } = o;
    return Su(t, e, l, c, d, u, n);
  } : () => Promise.resolve(), { when: a } = o;
  if (a) {
    const [l, c] = a === "beforeChildren" ? [i, r] : [r, i];
    return l().then(() => c());
  } else
    return Promise.all([i(), r(n.delay)]);
}
function Su(t, e, n = 0, s = 0, o = 0, i = 1, r) {
  const a = [];
  for (const l of t.variantChildren)
    l.notify("AnimationStart", e), a.push(bs(l, e, {
      ...r,
      delay: n + (typeof s == "function" ? 0 : s) + Zr(t.variantChildren, l, s, o, i)
    }).then(() => l.notify("AnimationComplete", e)));
  return Promise.all(a);
}
function bu(t, e, n = {}) {
  t.notify("AnimationStart", e);
  let s;
  if (Array.isArray(e)) {
    const o = e.map((i) => bs(t, i, n));
    s = Promise.all(o);
  } else if (typeof e == "string")
    s = bs(t, e, n);
  else {
    const o = typeof e == "function" ? Qe(t, e, n.custom) : e;
    s = Promise.all(sa(t, o, n));
  }
  return s.then(() => {
    t.notify("AnimationComplete", e);
  });
}
const Cu = {
  test: (t) => t === "auto",
  parse: (t) => t
}, oa = (t) => (e) => e.test(t), ia = [mt, E, Me, je, qc, Gc, Cu], Uo = (t) => ia.find(oa(t));
function Tu(t) {
  return typeof t == "number" ? t === 0 : t !== null ? t === "none" || t === "0" || gr(t) : !0;
}
const ku = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function Fu(t) {
  const [e, n] = t.slice(0, -1).split("(");
  if (e === "drop-shadow")
    return t;
  const [s] = n.match(Js) || [];
  if (!s)
    return t;
  const o = n.replace(s, "");
  let i = ku.has(e) ? 1 : 0;
  return s !== n && (i *= 100), e + "(" + i + o + ")";
}
const Pu = /\b([a-z-]*)\(.*?\)/gu, Cs = {
  ...Pe,
  getAnimatableNone: (t) => {
    const e = t.match(Pu);
    return e ? e.map(Fu).join(" ") : t;
  }
}, Ts = {
  ...Pe,
  getAnimatableNone: (t) => {
    const e = Pe.parse(t);
    return Pe.createTransformer(t)(e.map((s) => typeof s == "number" ? 0 : typeof s == "object" ? { ...s, alpha: 1 } : s));
  }
}, Bo = {
  ...mt,
  transform: Math.round
}, Nu = {
  rotate: je,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: je,
  rotateX: je,
  rotateY: je,
  rotateZ: je,
  scale: Bt,
  scaleX: Bt,
  scaleY: Bt,
  scaleZ: Bt,
  skew: je,
  skewX: je,
  skewY: je,
  distance: E,
  translateX: E,
  translateY: E,
  translateZ: E,
  x: E,
  y: E,
  z: E,
  perspective: E,
  transformPerspective: E,
  opacity: Mt,
  originX: Po,
  originY: Po,
  originZ: E
}, dn = {
  // Border props
  borderWidth: E,
  borderTopWidth: E,
  borderRightWidth: E,
  borderBottomWidth: E,
  borderLeftWidth: E,
  borderRadius: E,
  borderTopLeftRadius: E,
  borderTopRightRadius: E,
  borderBottomRightRadius: E,
  borderBottomLeftRadius: E,
  // Positioning props
  width: E,
  maxWidth: E,
  height: E,
  maxHeight: E,
  top: E,
  right: E,
  bottom: E,
  left: E,
  inset: E,
  insetBlock: E,
  insetBlockStart: E,
  insetBlockEnd: E,
  insetInline: E,
  insetInlineStart: E,
  insetInlineEnd: E,
  // Spacing props
  padding: E,
  paddingTop: E,
  paddingRight: E,
  paddingBottom: E,
  paddingLeft: E,
  paddingBlock: E,
  paddingBlockStart: E,
  paddingBlockEnd: E,
  paddingInline: E,
  paddingInlineStart: E,
  paddingInlineEnd: E,
  margin: E,
  marginTop: E,
  marginRight: E,
  marginBottom: E,
  marginLeft: E,
  marginBlock: E,
  marginBlockStart: E,
  marginBlockEnd: E,
  marginInline: E,
  marginInlineStart: E,
  marginInlineEnd: E,
  // Typography
  fontSize: E,
  // Misc
  backgroundPositionX: E,
  backgroundPositionY: E,
  ...Nu,
  zIndex: Bo,
  // SVG
  fillOpacity: Mt,
  strokeOpacity: Mt,
  numOctaves: Bo
}, Au = {
  ...dn,
  // Color props
  color: ee,
  backgroundColor: ee,
  outlineColor: ee,
  fill: ee,
  stroke: ee,
  // Border props
  borderColor: ee,
  borderTopColor: ee,
  borderRightColor: ee,
  borderBottomColor: ee,
  borderLeftColor: ee,
  filter: Cs,
  WebkitFilter: Cs,
  mask: Ts,
  WebkitMask: Ts
}, ra = (t) => Au[t], Eu = /* @__PURE__ */ new Set([Cs, Ts]);
function aa(t, e) {
  let n = ra(t);
  return Eu.has(n) || (n = Pe), n.getAnimatableNone ? n.getAnimatableNone(e) : void 0;
}
const Mu = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function Du(t, e, n) {
  let s = 0, o;
  for (; s < t.length && !o; ) {
    const i = t[s];
    typeof i == "string" && !Mu.has(i) && ht(i).values.length && (o = t[s]), s++;
  }
  if (o && n)
    for (const i of e)
      t[i] = aa(n, o);
}
class Lu extends so {
  constructor(e, n, s, o, i) {
    super(e, n, s, o, i, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, element: n, name: s } = this;
    if (!n || !n.current)
      return;
    super.readKeyframes();
    for (let d = 0; d < e.length; d++) {
      let u = e[d];
      if (typeof u == "string" && (u = u.trim(), Zs(u))) {
        const h = Qr(u, n.current);
        h !== void 0 && (e[d] = h), d === e.length - 1 && (this.finalKeyframe = u);
      }
    }
    if (this.resolveNoneKeyframes(), !ea.has(s) || e.length !== 2)
      return;
    const [o, i] = e, r = Uo(o), a = Uo(i), l = Fo(o), c = Fo(i);
    if (l !== c && Ue[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (r !== a)
      if (Ro(r) && Ro(a))
        for (let d = 0; d < e.length; d++) {
          const u = e[d];
          typeof u == "string" && (e[d] = parseFloat(u));
        }
      else Ue[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: e, name: n } = this, s = [];
    for (let o = 0; o < e.length; o++)
      (e[o] === null || Tu(e[o])) && s.push(o);
    s.length && Du(e, s, n);
  }
  measureInitialState() {
    const { element: e, unresolvedKeyframes: n, name: s } = this;
    if (!e || !e.current)
      return;
    s === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = Ue[s](e.measureViewportBox(), window.getComputedStyle(e.current)), n[0] = this.measuredOrigin;
    const o = n[n.length - 1];
    o !== void 0 && e.getValue(s, o).jump(o, !1);
  }
  measureEndState() {
    const { element: e, name: n, unresolvedKeyframes: s } = this;
    if (!e || !e.current)
      return;
    const o = e.getValue(n);
    o && o.jump(this.measuredOrigin, !1);
    const i = s.length - 1, r = s[i];
    s[i] = Ue[n](e.measureViewportBox(), window.getComputedStyle(e.current)), r !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = r), this.removedTransforms?.length && this.removedTransforms.forEach(([a, l]) => {
      e.getValue(a).set(l);
    }), this.resolveNoneKeyframes();
  }
}
const lo = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function la(t, e, n) {
  if (t == null)
    return [];
  if (t instanceof EventTarget)
    return [t];
  if (typeof t == "string") {
    let s = document;
    const o = n?.[t] ?? s.querySelectorAll(t);
    return o ? Array.from(o) : [];
  }
  return Array.from(t).filter((s) => s != null);
}
const ks = (t, e) => e && typeof t == "number" ? e.transform(t) : t;
function Gt(t) {
  return mr(t) && "offsetHeight" in t && !("ownerSVGElement" in t);
}
const { schedule: co } = /* @__PURE__ */ Nr(queueMicrotask, !1), Fe = {
  x: !1,
  y: !1
};
function ca() {
  return Fe.x || Fe.y;
}
function Vu(t) {
  return t === "x" || t === "y" ? Fe[t] ? null : (Fe[t] = !0, () => {
    Fe[t] = !1;
  }) : Fe.x || Fe.y ? null : (Fe.x = Fe.y = !0, () => {
    Fe.x = Fe.y = !1;
  });
}
function da(t, e) {
  const n = la(t), s = new AbortController(), o = {
    passive: !0,
    ...e,
    signal: s.signal
  };
  return [n, o, () => s.abort()];
}
function Ru(t) {
  return !(t.pointerType === "touch" || ca());
}
function zu(t, e, n = {}) {
  const [s, o, i] = da(t, n);
  return s.forEach((r) => {
    let a = !1, l = !1, c;
    const d = () => {
      r.removeEventListener("pointerleave", f);
    }, u = (y) => {
      c && (c(y), c = void 0), d();
    }, h = (y) => {
      a = !1, window.removeEventListener("pointerup", h), window.removeEventListener("pointercancel", h), l && (l = !1, u(y));
    }, g = () => {
      a = !0, window.addEventListener("pointerup", h, o), window.addEventListener("pointercancel", h, o);
    }, f = (y) => {
      if (y.pointerType !== "touch") {
        if (a) {
          l = !0;
          return;
        }
        u(y);
      }
    }, m = (y) => {
      if (!Ru(y))
        return;
      l = !1;
      const v = e(r, y);
      typeof v == "function" && (c = v, r.addEventListener("pointerleave", f, o));
    };
    r.addEventListener("pointerenter", m, o), r.addEventListener("pointerdown", g, o);
  }), i;
}
const ua = (t, e) => e ? t === e ? !0 : ua(t, e.parentElement) : !1, uo = (t) => t.pointerType === "mouse" ? typeof t.button != "number" || t.button <= 0 : t.isPrimary !== !1, Iu = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function ju(t) {
  return Iu.has(t.tagName) || t.isContentEditable === !0;
}
const Ou = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function Uu(t) {
  return Ou.has(t.tagName) || t.isContentEditable === !0;
}
const qt = /* @__PURE__ */ new WeakSet();
function Ho(t) {
  return (e) => {
    e.key === "Enter" && t(e);
  };
}
function Hn(t, e) {
  t.dispatchEvent(new PointerEvent("pointer" + e, { isPrimary: !0, bubbles: !0 }));
}
const Bu = (t, e) => {
  const n = t.currentTarget;
  if (!n)
    return;
  const s = Ho(() => {
    if (qt.has(n))
      return;
    Hn(n, "down");
    const o = Ho(() => {
      Hn(n, "up");
    }), i = () => Hn(n, "cancel");
    n.addEventListener("keyup", o, e), n.addEventListener("blur", i, e);
  });
  n.addEventListener("keydown", s, e), n.addEventListener("blur", () => n.removeEventListener("keydown", s), e);
};
function Ko(t) {
  return uo(t) && !ca();
}
const Wo = /* @__PURE__ */ new WeakSet();
function Hu(t, e, n = {}) {
  const [s, o, i] = da(t, n), r = (a) => {
    const l = a.currentTarget;
    if (!Ko(a) || Wo.has(a))
      return;
    qt.add(l), n.stopPropagation && Wo.add(a);
    const c = e(l, a), d = { ...o, capture: !0 }, u = (f, m) => {
      window.removeEventListener("pointerup", h, d), window.removeEventListener("pointercancel", g, d), qt.has(l) && qt.delete(l), Ko(f) && typeof c == "function" && c(f, { success: m });
    }, h = (f) => {
      u(f, l === window || l === document || n.useGlobalTarget || ua(l, f.target));
    }, g = (f) => {
      u(f, !1);
    };
    window.addEventListener("pointerup", h, d), window.addEventListener("pointercancel", g, d);
  };
  return s.forEach((a) => {
    (n.useGlobalTarget ? window : a).addEventListener("pointerdown", r, o), Gt(a) && (a.addEventListener("focus", (c) => Bu(c, o)), !ju(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0));
  }), i;
}
function ho(t) {
  return mr(t) && "ownerSVGElement" in t;
}
const Xt = /* @__PURE__ */ new WeakMap();
let Zt;
const ha = (t, e, n) => (s, o) => o && o[0] ? o[0][t + "Size"] : ho(s) && "getBBox" in s ? s.getBBox()[e] : s[n], Ku = /* @__PURE__ */ ha("inline", "width", "offsetWidth"), Wu = /* @__PURE__ */ ha("block", "height", "offsetHeight");
function _u({ target: t, borderBoxSize: e }) {
  Xt.get(t)?.forEach((n) => {
    n(t, {
      get width() {
        return Ku(t, e);
      },
      get height() {
        return Wu(t, e);
      }
    });
  });
}
function Yu(t) {
  t.forEach(_u);
}
function Gu() {
  typeof ResizeObserver > "u" || (Zt = new ResizeObserver(Yu));
}
function qu(t, e) {
  Zt || Gu();
  const n = la(t);
  return n.forEach((s) => {
    let o = Xt.get(s);
    o || (o = /* @__PURE__ */ new Set(), Xt.set(s, o)), o.add(e), Zt?.observe(s);
  }), () => {
    n.forEach((s) => {
      const o = Xt.get(s);
      o?.delete(e), o?.size || Zt?.unobserve(s);
    });
  };
}
const Jt = /* @__PURE__ */ new Set();
let lt;
function Xu() {
  lt = () => {
    const t = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Jt.forEach((e) => e(t));
  }, window.addEventListener("resize", lt);
}
function Zu(t) {
  return Jt.add(t), lt || Xu(), () => {
    Jt.delete(t), !Jt.size && typeof lt == "function" && (window.removeEventListener("resize", lt), lt = void 0);
  };
}
function _o(t, e) {
  return typeof t == "function" ? Zu(t) : qu(t, e);
}
function Ju(t) {
  return ho(t) && t.tagName === "svg";
}
const Qu = [...ia, ee, Pe], eh = (t) => Qu.find(oa(t)), Yo = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), ct = () => ({
  x: Yo(),
  y: Yo()
}), Go = () => ({ min: 0, max: 0 }), te = () => ({
  x: Go(),
  y: Go()
}), th = /* @__PURE__ */ new WeakMap();
function Sn(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
function Dt(t) {
  return typeof t == "string" || Array.isArray(t);
}
const fo = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], po = ["initial", ...fo];
function bn(t) {
  return Sn(t.animate) || po.some((e) => Dt(t[e]));
}
function fa(t) {
  return !!(bn(t) || t.variants);
}
function nh(t, e, n) {
  for (const s in e) {
    const o = e[s], i = n[s];
    if (ae(o))
      t.addValue(s, o);
    else if (ae(i))
      t.addValue(s, ft(o, { owner: t }));
    else if (i !== o)
      if (t.hasValue(s)) {
        const r = t.getValue(s);
        r.liveStyle === !0 ? r.jump(o) : r.hasAnimated || r.set(o);
      } else {
        const r = t.getStaticValue(s);
        t.addValue(s, ft(r !== void 0 ? r : o, { owner: t }));
      }
  }
  for (const s in n)
    e[s] === void 0 && t.removeValue(s);
  return e;
}
const Fs = { current: null }, pa = { current: !1 }, sh = typeof window < "u";
function oh() {
  if (pa.current = !0, !!sh)
    if (window.matchMedia) {
      const t = window.matchMedia("(prefers-reduced-motion)"), e = () => Fs.current = t.matches;
      t.addEventListener("change", e), e();
    } else
      Fs.current = !1;
}
const qo = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let un = {};
function ma(t) {
  un = t;
}
function ih() {
  return un;
}
class rh {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(e, n, s) {
    return {};
  }
  constructor({ parent: e, props: n, presenceContext: s, reducedMotionConfig: o, skipAnimations: i, blockInitialAnimation: r, visualState: a }, l = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = so, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const g = pe.now();
      this.renderScheduledAt < g && (this.renderScheduledAt = g, W.render(this.render, !1, !0));
    };
    const { latestValues: c, renderState: d } = a;
    this.latestValues = c, this.baseTarget = { ...c }, this.initialValues = n.initial ? { ...c } : {}, this.renderState = d, this.parent = e, this.props = n, this.presenceContext = s, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = o, this.skipAnimationsConfig = i, this.options = l, this.blockInitialAnimation = !!r, this.isControllingVariants = bn(n), this.isVariantNode = fa(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(e && e.current);
    const { willChange: u, ...h } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const g in h) {
      const f = h[g];
      c[g] !== void 0 && ae(f) && f.set(c[g]);
    }
  }
  mount(e) {
    if (this.hasBeenMounted)
      for (const n in this.initialValues)
        this.values.get(n)?.jump(this.initialValues[n]), this.latestValues[n] = this.initialValues[n];
    this.current = e, th.set(e, this), this.projection && !this.projection.instance && this.projection.mount(e), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((n, s) => this.bindToMotionValue(s, n)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (pa.current || oh(), this.shouldReduceMotion = Fs.current), process.env.NODE_ENV !== "production" && Gs(this.shouldReduceMotion !== !0, "You have Reduced Motion enabled on your device. Animations may not appear as expected.", "reduced-motion-disabled"), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    this.projection && this.projection.unmount(), He(this.notifyUpdate), He(this.render), this.valueSubscriptions.forEach((e) => e()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
    for (const e in this.events)
      this.events[e].clear();
    for (const e in this.features) {
      const n = this.features[e];
      n && (n.unmount(), n.isMounted = !1);
    }
    this.current = null;
  }
  addChild(e) {
    this.children.add(e), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(e);
  }
  removeChild(e) {
    this.children.delete(e), this.enteringChildren && this.enteringChildren.delete(e);
  }
  bindToMotionValue(e, n) {
    if (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(), n.accelerate && Xr.has(e) && this.current instanceof HTMLElement) {
      const { factory: r, keyframes: a, times: l, ease: c, duration: d } = n.accelerate, u = new Gr({
        element: this.current,
        name: e,
        keyframes: a,
        times: l,
        ease: c,
        duration: /* @__PURE__ */ ge(d)
      }), h = r(u);
      this.valueSubscriptions.set(e, () => {
        h(), u.cancel();
      });
      return;
    }
    const s = yt.has(e);
    s && this.onBindTransform && this.onBindTransform();
    const o = n.on("change", (r) => {
      this.latestValues[e] = r, this.props.onUpdate && W.preRender(this.notifyUpdate), s && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let i;
    typeof window < "u" && window.MotionCheckAppearSync && (i = window.MotionCheckAppearSync(this, e, n)), this.valueSubscriptions.set(e, () => {
      o(), i && i();
    });
  }
  sortNodePosition(e) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== e.type ? 0 : this.sortInstanceNodePosition(this.current, e.current);
  }
  updateFeatures() {
    let e = "animation";
    for (e in un) {
      const n = un[e];
      if (!n)
        continue;
      const { isEnabled: s, Feature: o } = n;
      if (!this.features[e] && o && s(this.props) && (this.features[e] = new o(this)), this.features[e]) {
        const i = this.features[e];
        i.isMounted ? i.update() : (i.mount(), i.isMounted = !0);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : te();
  }
  getStaticValue(e) {
    return this.latestValues[e];
  }
  setStaticValue(e, n) {
    this.latestValues[e] = n;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(e, n) {
    (e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = e, this.prevPresenceContext = this.presenceContext, this.presenceContext = n;
    for (let s = 0; s < qo.length; s++) {
      const o = qo[s];
      this.propEventSubscriptions[o] && (this.propEventSubscriptions[o](), delete this.propEventSubscriptions[o]);
      const i = "on" + o, r = e[i];
      r && (this.propEventSubscriptions[o] = this.on(o, r));
    }
    this.prevMotionValues = nh(this, this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(e) {
    return this.props.variants ? this.props.variants[e] : void 0;
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  /**
   * Add a child visual element to our set of children.
   */
  addVariantChild(e) {
    const n = this.getClosestVariantNode();
    if (n)
      return n.variantChildren && n.variantChildren.add(e), () => n.variantChildren.delete(e);
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(e, n) {
    const s = this.values.get(e);
    n !== s && (s && this.removeValue(e), this.bindToMotionValue(e, n), this.values.set(e, n), this.latestValues[e] = n.get());
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(e) {
    this.values.delete(e);
    const n = this.valueSubscriptions.get(e);
    n && (n(), this.valueSubscriptions.delete(e)), delete this.latestValues[e], this.removeValueFromRenderState(e, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(e) {
    return this.values.has(e);
  }
  getValue(e, n) {
    if (this.props.values && this.props.values[e])
      return this.props.values[e];
    let s = this.values.get(e);
    return s === void 0 && n !== void 0 && (s = ft(n === null ? void 0 : n, { owner: this }), this.addValue(e, s)), s;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(e, n) {
    let s = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
    return s != null && (typeof s == "string" && (pr(s) || gr(s)) ? s = parseFloat(s) : !eh(s) && Pe.test(n) && (s = aa(e, n)), this.setBaseTarget(e, ae(s) ? s.get() : s)), ae(s) ? s.get() : s;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(e, n) {
    this.baseTarget[e] = n;
  }
  /**
   * Find the base target for a value thats been removed from all animation
   * props.
   */
  getBaseTarget(e) {
    const { initial: n } = this.props;
    let s;
    if (typeof n == "string" || typeof n == "object") {
      const i = ro(this.props, n, this.presenceContext?.custom);
      i && (s = i[e]);
    }
    if (n && s !== void 0)
      return s;
    const o = this.getBaseTargetFromProps(this.props, e);
    return o !== void 0 && !ae(o) ? o : this.initialValues[e] !== void 0 && s === void 0 ? void 0 : this.baseTarget[e];
  }
  on(e, n) {
    return this.events[e] || (this.events[e] = new Ys()), this.events[e].add(n);
  }
  notify(e, ...n) {
    this.events[e] && this.events[e].notify(...n);
  }
  scheduleRenderMicrotask() {
    co.render(this.render);
  }
}
class ga extends rh {
  constructor() {
    super(...arguments), this.KeyframeResolver = Lu;
  }
  sortInstanceNodePosition(e, n) {
    return e.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(e, n) {
    const s = e.style;
    return s ? s[n] : void 0;
  }
  removeValueFromRenderState(e, { vars: n, style: s }) {
    delete n[e], delete s[e];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: e } = this.props;
    ae(e) && (this.childSubscription = e.on("change", (n) => {
      this.current && (this.current.textContent = `${n}`);
    }));
  }
}
class Ke {
  constructor(e) {
    this.isMounted = !1, this.node = e;
  }
  update() {
  }
}
function ya({ top: t, left: e, right: n, bottom: s }) {
  return {
    x: { min: e, max: n },
    y: { min: t, max: s }
  };
}
function ah({ x: t, y: e }) {
  return { top: e.min, right: t.max, bottom: e.max, left: t.min };
}
function lh(t, e) {
  if (!e)
    return t;
  const n = e({ x: t.left, y: t.top }), s = e({ x: t.right, y: t.bottom });
  return {
    top: n.y,
    left: n.x,
    bottom: s.y,
    right: s.x
  };
}
function Kn(t) {
  return t === void 0 || t === 1;
}
function Ps({ scale: t, scaleX: e, scaleY: n }) {
  return !Kn(t) || !Kn(e) || !Kn(n);
}
function qe(t) {
  return Ps(t) || va(t) || t.z || t.rotate || t.rotateX || t.rotateY || t.skewX || t.skewY;
}
function va(t) {
  return Xo(t.x) || Xo(t.y);
}
function Xo(t) {
  return t && t !== "0%";
}
function hn(t, e, n) {
  const s = t - n, o = e * s;
  return n + o;
}
function Zo(t, e, n, s, o) {
  return o !== void 0 && (t = hn(t, o, s)), hn(t, n, s) + e;
}
function Ns(t, e = 0, n = 1, s, o) {
  t.min = Zo(t.min, e, n, s, o), t.max = Zo(t.max, e, n, s, o);
}
function $a(t, { x: e, y: n }) {
  Ns(t.x, e.translate, e.scale, e.originPoint), Ns(t.y, n.translate, n.scale, n.originPoint);
}
const Jo = 0.999999999999, Qo = 1.0000000000001;
function ch(t, e, n, s = !1) {
  const o = n.length;
  if (!o)
    return;
  e.x = e.y = 1;
  let i, r;
  for (let a = 0; a < o; a++) {
    i = n[a], r = i.projectionDelta;
    const { visualElement: l } = i.options;
    l && l.props.style && l.props.style.display === "contents" || (s && i.options.layoutScroll && i.scroll && i !== i.root && (Ae(t.x, -i.scroll.offset.x), Ae(t.y, -i.scroll.offset.y)), r && (e.x *= r.x.scale, e.y *= r.y.scale, $a(t, r)), s && qe(i.latestValues) && Qt(t, i.latestValues, i.layout?.layoutBox));
  }
  e.x < Qo && e.x > Jo && (e.x = 1), e.y < Qo && e.y > Jo && (e.y = 1);
}
function Ae(t, e) {
  t.min += e, t.max += e;
}
function ei(t, e, n, s, o = 0.5) {
  const i = K(t.min, t.max, o);
  Ns(t, e, n, i, s);
}
function ti(t, e) {
  return typeof t == "string" ? parseFloat(t) / 100 * (e.max - e.min) : t;
}
function Qt(t, e, n) {
  const s = n ?? t;
  ei(t.x, ti(e.x, s.x), e.scaleX, e.scale, e.originX), ei(t.y, ti(e.y, s.y), e.scaleY, e.scale, e.originY);
}
function wa(t, e) {
  return ya(lh(t.getBoundingClientRect(), e));
}
function dh(t, e, n) {
  const s = wa(t, n), { scroll: o } = e;
  return o && (Ae(s.x, o.offset.x), Ae(s.y, o.offset.y)), s;
}
const uh = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, hh = gt.length;
function fh(t, e, n) {
  let s = "", o = !0;
  for (let r = 0; r < hh; r++) {
    const a = gt[r], l = t[a];
    if (l === void 0)
      continue;
    let c = !0;
    if (typeof l == "number")
      c = l === (a.startsWith("scale") ? 1 : 0);
    else {
      const d = parseFloat(l);
      c = a.startsWith("scale") ? d === 1 : d === 0;
    }
    if (!c || n) {
      const d = ks(l, dn[a]);
      if (!c) {
        o = !1;
        const u = uh[a] || a;
        s += `${u}(${d}) `;
      }
      n && (e[a] = d);
    }
  }
  const i = t.pathRotation;
  return i && (o = !1, s += `rotate(${ks(i, dn.pathRotation)}) `), s = s.trim(), n ? s = n(e, o ? "" : s) : o && (s = "none"), s;
}
function mo(t, e, n) {
  const { style: s, vars: o, transformOrigin: i } = t;
  let r = !1, a = !1;
  for (const l in e) {
    const c = e[l];
    if (yt.has(l)) {
      r = !0;
      continue;
    } else if (Er(l)) {
      o[l] = c;
      continue;
    } else {
      const d = ks(c, dn[l]);
      l.startsWith("origin") ? (a = !0, i[l] = d) : s[l] = d;
    }
  }
  if (e.transform || (r || n ? s.transform = fh(e, t.transform, n) : s.transform && (s.transform = "none")), a) {
    const { originX: l = "50%", originY: c = "50%", originZ: d = 0 } = i;
    s.transformOrigin = `${l} ${c} ${d}`;
  }
}
function xa(t, { style: e, vars: n }, s, o) {
  const i = t.style;
  let r;
  for (r in e)
    i[r] = e[r];
  o?.applyProjectionStyles(i, s);
  for (r in n)
    i.setProperty(r, n[r]);
}
function ni(t, e) {
  return e.max === e.min ? 0 : t / (e.max - e.min) * 100;
}
const St = {
  correct: (t, e) => {
    if (!e.target)
      return t;
    if (typeof t == "string")
      if (E.test(t))
        t = parseFloat(t);
      else
        return t;
    const n = ni(t, e.target.x), s = ni(t, e.target.y);
    return `${n}% ${s}%`;
  }
}, ph = {
  correct: (t, { treeScale: e, projectionDelta: n }) => {
    const s = t, o = Pe.parse(t);
    if (o.length > 5)
      return s;
    const i = Pe.createTransformer(t), r = typeof o[0] != "number" ? 1 : 0, a = n.x.scale * e.x, l = n.y.scale * e.y;
    o[0 + r] /= a, o[1 + r] /= l;
    const c = K(a, l, 0.5);
    return typeof o[2 + r] == "number" && (o[2 + r] /= c), typeof o[3 + r] == "number" && (o[3 + r] /= c), i(o);
  }
}, As = {
  borderRadius: {
    ...St,
    applyTo: [...lo]
  },
  borderTopLeftRadius: St,
  borderTopRightRadius: St,
  borderBottomLeftRadius: St,
  borderBottomRightRadius: St,
  boxShadow: ph
};
function Sa(t, { layout: e, layoutId: n }) {
  return yt.has(t) || t.startsWith("origin") || (e || n !== void 0) && (!!As[t] || t === "opacity");
}
function go(t, e, n) {
  const s = t.style, o = e?.style, i = {};
  if (!s)
    return i;
  for (const r in s)
    (ae(s[r]) || o && ae(o[r]) || Sa(r, t) || n?.getValue(r)?.liveStyle !== void 0) && (i[r] = s[r]);
  return i;
}
function mh(t) {
  return window.getComputedStyle(t);
}
class gh extends ga {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = xa;
  }
  mount(e) {
    Le(!!e.style, "motion.create() components must forward their ref to a HTML or SVG element", "custom-component-ref"), super.mount(e);
  }
  readValueFromInstance(e, n) {
    if (yt.has(n))
      return this.projection?.isProjecting ? ms(n) : Vd(e, n);
    {
      const s = mh(e), o = (Er(n) ? s.getPropertyValue(n) : s[n]) || 0;
      return typeof o == "string" ? o.trim() : o;
    }
  }
  measureInstanceViewportBox(e, { transformPagePoint: n }) {
    return wa(e, n);
  }
  build(e, n, s) {
    mo(e, n, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(e, n, s) {
    return go(e, n, s);
  }
}
const yh = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, vh = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function $h(t, e, n = 1, s = 0, o = !0) {
  t.pathLength = 1;
  const i = o ? yh : vh;
  t[i.offset] = `${-s}`, t[i.array] = `${e} ${n}`;
}
const wh = [
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function ba(t, {
  attrX: e,
  attrY: n,
  attrScale: s,
  pathLength: o,
  pathSpacing: i = 1,
  pathOffset: r = 0,
  // This is object creation, which we try to avoid per-frame.
  ...a
}, l, c, d) {
  if (mo(t, a, c), l) {
    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
    return;
  }
  t.attrs = t.style, t.style = {};
  const { attrs: u, style: h } = t;
  u.transform && (h.transform = u.transform, delete u.transform), (h.transform || u.transformOrigin) && (h.transformOrigin = u.transformOrigin ?? "50% 50%", delete u.transformOrigin), h.transform && (h.transformBox = d?.transformBox ?? "fill-box", delete u.transformBox);
  for (const g of wh)
    u[g] !== void 0 && (h[g] = u[g], delete u[g]);
  e !== void 0 && (u.x = e), n !== void 0 && (u.y = n), s !== void 0 && (u.scale = s), o !== void 0 && $h(u, o, i, r, !1);
}
const Ca = /* @__PURE__ */ new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust"
]), Ta = (t) => typeof t == "string" && t.toLowerCase() === "svg";
function xh(t, e, n, s) {
  xa(t, e, void 0, s);
  for (const o in e.attrs)
    t.setAttribute(Ca.has(o) ? o : ao(o), e.attrs[o]);
}
function ka(t, e, n) {
  const s = go(t, e, n);
  for (const o in t)
    if (ae(t[o]) || ae(e[o])) {
      const i = gt.indexOf(o) !== -1 ? "attr" + o.charAt(0).toUpperCase() + o.substring(1) : o;
      s[i] = t[o];
    }
  return s;
}
class Sh extends ga {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = te;
  }
  getBaseTargetFromProps(e, n) {
    return e[n];
  }
  readValueFromInstance(e, n) {
    if (yt.has(n)) {
      const s = ra(n);
      return s && s.default || 0;
    }
    return n = Ca.has(n) ? n : ao(n), e.getAttribute(n);
  }
  scrapeMotionValuesFromProps(e, n, s) {
    return ka(e, n, s);
  }
  build(e, n, s) {
    ba(e, n, this.isSVGTag, s.transformTemplate, s.style);
  }
  renderInstance(e, n, s, o) {
    xh(e, n, s, o);
  }
  mount(e) {
    this.isSVGTag = Ta(e.tagName), super.mount(e);
  }
}
const bh = po.length;
function Fa(t) {
  if (!t)
    return;
  if (!t.isControllingVariants) {
    const n = t.parent ? Fa(t.parent) || {} : {};
    return t.props.initial !== void 0 && (n.initial = t.props.initial), n;
  }
  const e = {};
  for (let n = 0; n < bh; n++) {
    const s = po[n], o = t.props[s];
    (Dt(o) || o === !1) && (e[s] = o);
  }
  return e;
}
function Pa(t, e) {
  if (!Array.isArray(e))
    return !1;
  const n = e.length;
  if (n !== t.length)
    return !1;
  for (let s = 0; s < n; s++)
    if (e[s] !== t[s])
      return !1;
  return !0;
}
const Ch = [...fo].reverse(), Th = fo.length;
function kh(t) {
  return (e) => Promise.all(e.map(({ animation: n, options: s }) => bu(t, n, s)));
}
function Fh(t) {
  let e = kh(t), n = si(), s = !0, o = !1;
  const i = (c) => (d, u) => {
    const h = Qe(t, u, c === "exit" ? t.presenceContext?.custom : void 0);
    if (h) {
      const { transition: g, transitionEnd: f, ...m } = h;
      d = { ...d, ...m, ...f };
    }
    return d;
  };
  function r(c) {
    e = c(t);
  }
  function a(c) {
    const { props: d } = t, u = Fa(t.parent) || {}, h = [], g = /* @__PURE__ */ new Set();
    let f = {}, m = 1 / 0;
    for (let v = 0; v < Th; v++) {
      const $ = Ch[v], x = n[$], S = d[$] !== void 0 ? d[$] : u[$], k = Dt(S), F = $ === c ? x.isActive : null;
      F === !1 && (m = v);
      let P = S === u[$] && S !== d[$] && k;
      if (P && (s || o) && t.manuallyAnimateOnMount && (P = !1), x.protectedKeys = { ...f }, // If it isn't active and hasn't *just* been set as inactive
      !x.isActive && F === null || // If we didn't and don't have any defined prop for this animation type
      !S && !x.prevProp || // Or if the prop doesn't define an animation
      Sn(S) || typeof S == "boolean")
        continue;
      if ($ === "exit" && x.isActive && F !== !0) {
        x.prevResolvedValues && (f = {
          ...f,
          ...x.prevResolvedValues
        });
        continue;
      }
      const w = Ph(x.prevProp, S);
      let b = w || // If we're making this variant active, we want to always make it active
      $ === c && x.isActive && !P && k || // If we removed a higher-priority variant (i is in reverse order)
      v > m && k, C = !1;
      const T = Array.isArray(S) ? S : [S];
      let L = T.reduce(i($), {});
      F === !1 && (L = {});
      const { prevResolvedValues: V = {} } = x, I = {
        ...V,
        ...L
      }, O = (H) => {
        b = !0, g.has(H) && (C = !0, g.delete(H)), x.needsAnimating[H] = !0;
        const G = t.getValue(H);
        G && (G.liveStyle = !1);
      };
      for (const H in I) {
        const G = L[H], ne = V[H];
        if (f.hasOwnProperty(H))
          continue;
        let _ = !1;
        xs(G) && xs(ne) ? _ = !Pa(G, ne) || w : _ = G !== ne, _ ? G != null ? O(H) : g.add(H) : G !== void 0 && g.has(H) ? O(H) : x.protectedKeys[H] = !0;
      }
      x.prevProp = S, x.prevResolvedValues = L, x.isActive && (f = { ...f, ...L }), (s || o) && t.blockInitialAnimation && (b = !1);
      const D = P && w;
      b && (!D || C) && h.push(...T.map((H) => {
        const G = { type: $ };
        if (typeof H == "string" && (s || o) && !D && t.manuallyAnimateOnMount && t.parent) {
          const { parent: ne } = t, _ = Qe(ne, H);
          if (ne.enteringChildren && _) {
            const { delayChildren: ce } = _.transition || {};
            G.delay = Zr(ne.enteringChildren, t, ce);
          }
        }
        return {
          animation: H,
          options: G
        };
      }));
    }
    if (g.size) {
      const v = {};
      if (typeof d.initial != "boolean") {
        const $ = Qe(t, Array.isArray(d.initial) ? d.initial[0] : d.initial);
        $ && $.transition && (v.transition = $.transition);
      }
      g.forEach(($) => {
        const x = t.getBaseTarget($), S = t.getValue($);
        S && (S.liveStyle = !0), v[$] = x ?? null;
      }), h.push({ animation: v });
    }
    let y = !!h.length;
    return s && (d.initial === !1 || d.initial === d.animate) && !t.manuallyAnimateOnMount && (y = !1), s = !1, o = !1, y ? e(h) : Promise.resolve();
  }
  function l(c, d) {
    if (n[c].isActive === d)
      return Promise.resolve();
    t.variantChildren?.forEach((h) => h.animationState?.setActive(c, d)), n[c].isActive = d;
    const u = a(c);
    for (const h in n)
      n[h].protectedKeys = {};
    return u;
  }
  return {
    animateChanges: a,
    setActive: l,
    setAnimateFunction: r,
    getState: () => n,
    reset: () => {
      n = si(), o = !0;
    }
  };
}
function Ph(t, e) {
  return typeof e == "string" ? e !== t : Array.isArray(e) ? !Pa(e, t) : !1;
}
function Ye(t = !1) {
  return {
    isActive: t,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function si() {
  return {
    animate: Ye(!0),
    whileInView: Ye(),
    whileHover: Ye(),
    whileTap: Ye(),
    whileDrag: Ye(),
    whileFocus: Ye(),
    exit: Ye()
  };
}
function Es(t, e) {
  t.min = e.min, t.max = e.max;
}
function ke(t, e) {
  Es(t.x, e.x), Es(t.y, e.y);
}
function oi(t, e) {
  t.translate = e.translate, t.scale = e.scale, t.originPoint = e.originPoint, t.origin = e.origin;
}
const Na = 1e-4, Nh = 1 - Na, Ah = 1 + Na, Aa = 0.01, Eh = 0 - Aa, Mh = 0 + Aa;
function me(t) {
  return t.max - t.min;
}
function Dh(t, e, n) {
  return Math.abs(t - e) <= n;
}
function ii(t, e, n, s = 0.5) {
  t.origin = s, t.originPoint = K(e.min, e.max, t.origin), t.scale = me(n) / me(e), t.translate = K(n.min, n.max, t.origin) - t.originPoint, (t.scale >= Nh && t.scale <= Ah || isNaN(t.scale)) && (t.scale = 1), (t.translate >= Eh && t.translate <= Mh || isNaN(t.translate)) && (t.translate = 0);
}
function kt(t, e, n, s) {
  ii(t.x, e.x, n.x, s ? s.originX : void 0), ii(t.y, e.y, n.y, s ? s.originY : void 0);
}
function ri(t, e, n, s = 0) {
  const o = s ? K(n.min, n.max, s) : n.min;
  t.min = o + e.min, t.max = t.min + me(e);
}
function Lh(t, e, n, s) {
  ri(t.x, e.x, n.x, s?.x), ri(t.y, e.y, n.y, s?.y);
}
function ai(t, e, n, s = 0) {
  const o = s ? K(n.min, n.max, s) : n.min;
  t.min = e.min - o, t.max = t.min + me(e);
}
function fn(t, e, n, s) {
  ai(t.x, e.x, n.x, s?.x), ai(t.y, e.y, n.y, s?.y);
}
function li(t, e, n, s, o) {
  return t -= e, t = hn(t, 1 / n, s), o !== void 0 && (t = hn(t, 1 / o, s)), t;
}
function Vh(t, e = 0, n = 1, s = 0.5, o, i = t, r = t) {
  if (Me.test(e) && (e = parseFloat(e), e = K(r.min, r.max, e / 100) - r.min), typeof e != "number")
    return;
  let a = K(i.min, i.max, s);
  t === i && (a -= e), t.min = li(t.min, e, n, a, o), t.max = li(t.max, e, n, a, o);
}
function ci(t, e, [n, s, o], i, r) {
  Vh(t, e[n], e[s], e[o], e.scale, i, r);
}
const Rh = ["x", "scaleX", "originX"], zh = ["y", "scaleY", "originY"];
function di(t, e, n, s) {
  ci(t.x, e, Rh, n ? n.x : void 0, s ? s.x : void 0), ci(t.y, e, zh, n ? n.y : void 0, s ? s.y : void 0);
}
function ui(t) {
  return t.translate === 0 && t.scale === 1;
}
function Ea(t) {
  return ui(t.x) && ui(t.y);
}
function hi(t, e) {
  return t.min === e.min && t.max === e.max;
}
function Ih(t, e) {
  return hi(t.x, e.x) && hi(t.y, e.y);
}
function fi(t, e) {
  return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max);
}
function Ma(t, e) {
  return fi(t.x, e.x) && fi(t.y, e.y);
}
function pi(t) {
  return me(t.x) / me(t.y);
}
function mi(t, e) {
  return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint;
}
function Ne(t) {
  return [t("x"), t("y")];
}
function jh(t, e, n) {
  let s = "";
  const o = t.x.translate / e.x, i = t.y.translate / e.y, r = n?.z || 0;
  if ((o || i || r) && (s = `translate3d(${o}px, ${i}px, ${r}px) `), (e.x !== 1 || e.y !== 1) && (s += `scale(${1 / e.x}, ${1 / e.y}) `), n) {
    const { transformPerspective: c, rotate: d, pathRotation: u, rotateX: h, rotateY: g, skewX: f, skewY: m } = n;
    c && (s = `perspective(${c}px) ${s}`), d && (s += `rotate(${d}deg) `), u && (s += `rotate(${u}deg) `), h && (s += `rotateX(${h}deg) `), g && (s += `rotateY(${g}deg) `), f && (s += `skewX(${f}deg) `), m && (s += `skewY(${m}deg) `);
  }
  const a = t.x.scale * e.x, l = t.y.scale * e.y;
  return (a !== 1 || l !== 1) && (s += `scale(${a}, ${l})`), s || "none";
}
const Oh = lo.length, gi = (t) => typeof t == "string" ? parseFloat(t) : t, yi = (t) => typeof t == "number" || E.test(t);
function Uh(t, e, n, s, o, i) {
  o ? (t.opacity = K(0, n.opacity ?? 1, Bh(s)), t.opacityExit = K(e.opacity ?? 1, 0, Hh(s))) : i && (t.opacity = K(e.opacity ?? 1, n.opacity ?? 1, s));
  for (let r = 0; r < Oh; r++) {
    const a = lo[r];
    let l = vi(e, a), c = vi(n, a);
    if (l === void 0 && c === void 0)
      continue;
    l || (l = 0), c || (c = 0), l === 0 || c === 0 || yi(l) === yi(c) ? (t[a] = Math.max(K(gi(l), gi(c), s), 0), (Me.test(c) || Me.test(l)) && (t[a] += "%")) : t[a] = c;
  }
  (e.rotate || n.rotate) && (t.rotate = K(e.rotate || 0, n.rotate || 0, s));
}
function vi(t, e) {
  return t[e] !== void 0 ? t[e] : t.borderRadius;
}
const Bh = /* @__PURE__ */ Da(0, 0.5, Tr), Hh = /* @__PURE__ */ Da(0.5, 0.95, Se);
function Da(t, e, n) {
  return (s) => s < t ? 0 : s > e ? 1 : n(/* @__PURE__ */ Et(t, e, s));
}
function Kh(t, e, n) {
  const s = ae(t) ? t : ft(t);
  return s.start(io("", s, e, n)), s.animation;
}
function Lt(t, e, n, s = { passive: !0 }) {
  return t.addEventListener(e, n, s), () => t.removeEventListener(e, n, s);
}
const Wh = (t, e) => t.depth - e.depth;
class _h {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(e) {
    _s(this.children, e), this.isDirty = !0;
  }
  remove(e) {
    on(this.children, e), this.isDirty = !0;
  }
  forEach(e) {
    this.isDirty && this.children.sort(Wh), this.isDirty = !1, this.children.forEach(e);
  }
}
function Yh(t, e) {
  const n = pe.now(), s = ({ timestamp: o }) => {
    const i = o - n;
    i >= e && (He(s), t(i - e));
  };
  return W.setup(s, !0), () => He(s);
}
function en(t) {
  return ae(t) ? t.get() : t;
}
class Gh {
  constructor() {
    this.members = [];
  }
  add(e) {
    _s(this.members, e);
    for (let n = this.members.length - 1; n >= 0; n--) {
      const s = this.members[n];
      if (s === e || s === this.lead || s === this.prevLead)
        continue;
      const o = s.instance;
      (!o || o.isConnected === !1) && !s.snapshot && (on(this.members, s), s.unmount());
    }
    e.scheduleRender();
  }
  remove(e) {
    if (on(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(e) {
    for (let n = this.members.indexOf(e) - 1; n >= 0; n--) {
      const s = this.members[n];
      if (s.isPresent !== !1 && s.instance?.isConnected !== !1)
        return this.promote(s), !0;
    }
    return !1;
  }
  promote(e, n) {
    const s = this.lead;
    if (e !== s && (this.prevLead = s, this.lead = e, e.show(), s)) {
      s.updateSnapshot(), e.scheduleRender();
      const { layoutDependency: o } = s.options, { layoutDependency: i } = e.options;
      (o === void 0 || o !== i) && (e.resumeFrom = s, n && (s.preserveOpacity = !0), s.snapshot && (e.snapshot = s.snapshot, e.snapshot.latestValues = s.animationValues || s.latestValues), e.root?.isUpdating && (e.isLayoutDirty = !0)), e.options.crossfade === !1 && s.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((e) => {
      e.options.onExitComplete?.(), e.resumingFrom?.options.onExitComplete?.();
    });
  }
  scheduleRender() {
    this.members.forEach((e) => e.instance && e.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    this.lead?.snapshot && (this.lead.snapshot = void 0);
  }
}
const tn = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
}, Wn = ["", "X", "Y", "Z"], qh = 1e3;
let Xh = 0;
function _n(t, e, n, s) {
  const { latestValues: o } = e;
  o[t] && (n[t] = o[t], e.setStaticValue(t, 0), s && (s[t] = 0));
}
function La(t) {
  if (t.hasCheckedOptimisedAppear = !0, t.root === t)
    return;
  const { visualElement: e } = t.options;
  if (!e)
    return;
  const n = na(e);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: o, layoutId: i } = t.options;
    window.MotionCancelOptimisedAnimation(n, "transform", W, !(o || i));
  }
  const { parent: s } = t;
  s && !s.hasCheckedOptimisedAppear && La(s);
}
function Va({ attachResizeListener: t, defaultParent: e, measureScroll: n, checkIsScrollRoot: s, resetTransform: o }) {
  return class {
    constructor(r = {}, a = e?.()) {
      this.id = Xh++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(Qh), this.nodes.forEach(rf), this.nodes.forEach(af), this.nodes.forEach(ef);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = r, this.root = a ? a.root || a : this, this.path = a ? [...a.path, a] : [], this.parent = a, this.depth = a ? a.depth + 1 : 0;
      for (let l = 0; l < this.path.length; l++)
        this.path[l].shouldResetTransform = !0;
      this.root === this && (this.nodes = new _h());
    }
    addEventListener(r, a) {
      return this.eventHandlers.has(r) || this.eventHandlers.set(r, new Ys()), this.eventHandlers.get(r).add(a);
    }
    notifyListeners(r, ...a) {
      const l = this.eventHandlers.get(r);
      l && l.notify(...a);
    }
    hasListeners(r) {
      return this.eventHandlers.has(r);
    }
    /**
     * Lifecycles
     */
    mount(r) {
      if (this.instance)
        return;
      this.isSVG = ho(r) && !Ju(r), this.instance = r;
      const { layoutId: a, layout: l, visualElement: c } = this.options;
      if (c && !c.current && c.mount(r), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0), t) {
        let d, u = 0;
        const h = () => this.root.updateBlockedByResize = !1;
        W.read(() => {
          u = window.innerWidth;
        }), t(r, () => {
          const g = window.innerWidth;
          g !== u && (u = g, this.root.updateBlockedByResize = !0, d && d(), d = Yh(h, 250), tn.hasAnimatedSinceResize && (tn.hasAnimatedSinceResize = !1, this.nodes.forEach(xi)));
        });
      }
      a && this.root.registerSharedNode(a, this), this.options.animate !== !1 && c && (a || l) && this.addEventListener("didUpdate", ({ delta: d, hasLayoutChanged: u, hasRelativeLayoutChanged: h, layout: g }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const f = this.options.transition || c.getDefaultTransition() || hf, { onLayoutAnimationStart: m, onLayoutAnimationComplete: y } = c.getProps(), v = !this.targetLayout || !Ma(this.targetLayout, g), $ = !u && h;
        if (this.options.layoutRoot || this.resumeFrom || $ || u && (v || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const x = {
            ...oo(f, "layout"),
            onPlay: m,
            onComplete: y
          };
          (c.shouldReduceMotion || this.options.layoutRoot) && (x.delay = 0, x.type = !1), this.startAnimation(x), this.setAnimationOrigin(d, $, x.path);
        } else
          u || xi(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = g;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const r = this.getStack();
      r && r.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), He(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
    }
    // Note: currently only running on root node
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(lf), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: r } = this.options;
      return r && r.getProps().transformTemplate;
    }
    willUpdate(r = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && La(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let d = 0; d < this.path.length; d++) {
        const u = this.path[d];
        u.shouldResetTransform = !0, (typeof u.latestValues.x == "string" || typeof u.latestValues.y == "string") && (u.isLayoutDirty = !0), u.updateScroll("snapshot"), u.options.layoutRoot && u.willUpdate(!1);
      }
      const { layoutId: a, layout: l } = this.options;
      if (a === void 0 && !l)
        return;
      const c = this.getTransformTemplate();
      this.prevTransformTemplateValue = c ? c(this.latestValues, "") : void 0, this.updateSnapshot(), r && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const l = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), l && this.nodes.forEach(nf), this.nodes.forEach($i);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(wi);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(sf), this.nodes.forEach(of), this.nodes.forEach(Zh), this.nodes.forEach(Jh)) : this.nodes.forEach(wi), this.clearAllSnapshots();
      const a = pe.now();
      re.delta = De(0, 1e3 / 60, a - re.timestamp), re.timestamp = a, re.isProcessing = !0, zn.update.process(re), zn.preRender.process(re), zn.render.process(re), re.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, co.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(tf), this.sharedNodes.forEach(cf);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, W.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      W.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !me(this.snapshot.measuredBox.x) && !me(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let l = 0; l < this.path.length; l++)
          this.path[l].updateScroll();
      const r = this.layout;
      this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = te()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: a } = this.options;
      a && a.notify("LayoutMeasure", this.layout.layoutBox, r ? r.layoutBox : void 0);
    }
    updateScroll(r = "measure") {
      let a = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === r && (a = !1), a && this.instance) {
        const l = s(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: r,
          isRoot: l,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : l
        };
      }
    }
    resetTransform() {
      if (!o)
        return;
      const r = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, a = this.projectionDelta && !Ea(this.projectionDelta), l = this.getTransformTemplate(), c = l ? l(this.latestValues, "") : void 0, d = c !== this.prevTransformTemplateValue;
      r && this.instance && (a || qe(this.latestValues) || d) && (o(this.instance, c), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(r = !0) {
      const a = this.measurePageBox();
      let l = this.removeElementScroll(a);
      return r && (l = this.removeTransform(l)), ff(l), {
        animationId: this.root.animationId,
        measuredBox: a,
        layoutBox: l,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      const { visualElement: r } = this.options;
      if (!r)
        return te();
      const a = r.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(pf))) {
        const { scroll: c } = this.root;
        c && (Ae(a.x, c.offset.x), Ae(a.y, c.offset.y));
      }
      return a;
    }
    removeElementScroll(r) {
      const a = te();
      if (ke(a, r), this.scroll?.wasRoot)
        return a;
      for (let l = 0; l < this.path.length; l++) {
        const c = this.path[l], { scroll: d, options: u } = c;
        c !== this.root && d && u.layoutScroll && (d.wasRoot && ke(a, r), Ae(a.x, d.offset.x), Ae(a.y, d.offset.y));
      }
      return a;
    }
    applyTransform(r, a = !1, l) {
      const c = l || te();
      ke(c, r);
      for (let d = 0; d < this.path.length; d++) {
        const u = this.path[d];
        !a && u.options.layoutScroll && u.scroll && u !== u.root && (Ae(c.x, -u.scroll.offset.x), Ae(c.y, -u.scroll.offset.y)), qe(u.latestValues) && Qt(c, u.latestValues, u.layout?.layoutBox);
      }
      return qe(this.latestValues) && Qt(c, this.latestValues, this.layout?.layoutBox), c;
    }
    removeTransform(r) {
      const a = te();
      ke(a, r);
      for (let l = 0; l < this.path.length; l++) {
        const c = this.path[l];
        if (!qe(c.latestValues))
          continue;
        let d;
        c.instance && (Ps(c.latestValues) && c.updateSnapshot(), d = te(), ke(d, c.measurePageBox())), di(a, c.latestValues, c.snapshot?.layoutBox, d);
      }
      return qe(this.latestValues) && di(a, this.latestValues), a;
    }
    setTargetDelta(r) {
      this.targetDelta = r, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(r) {
      this.options = {
        ...this.options,
        ...r,
        crossfade: r.crossfade !== void 0 ? r.crossfade : !0
      };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== re.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(r = !1) {
      const a = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
      const l = !!this.resumingFrom || this !== a;
      if (!(r || l && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: d, layoutId: u } = this.options;
      if (!this.layout || !(d || u))
        return;
      this.resolvedRelativeTargetAt = re.timestamp;
      const h = this.getClosestProjectingParent();
      h && this.linkedParentVersion !== h.layoutVersion && !h.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && h && h.layout ? this.createRelativeTarget(h, this.layout.layoutBox, h.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = te(), this.targetWithTransforms = te()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Lh(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : ke(this.target, this.layout.layoutBox), $a(this.target, this.targetDelta)) : ke(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && h && !!h.resumingFrom == !!this.resumingFrom && !h.options.layoutScroll && h.target && this.animationProgress !== 1 ? this.createRelativeTarget(h, this.target, h.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Ps(this.parent.latestValues) || va(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(r, a, l) {
      this.relativeParent = r, this.linkedParentVersion = r.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = te(), this.relativeTargetOrigin = te(), fn(this.relativeTargetOrigin, a, l, this.options.layoutAnchor || void 0), ke(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const r = this.getLead(), a = !!this.resumingFrom || this !== r;
      let l = !0;
      if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (l = !1), a && (this.isSharedProjectionDirty || this.isTransformDirty) && (l = !1), this.resolvedRelativeTargetAt === re.timestamp && (l = !1), l)
        return;
      const { layout: c, layoutId: d } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(c || d))
        return;
      ke(this.layoutCorrected, this.layout.layoutBox);
      const u = this.treeScale.x, h = this.treeScale.y;
      ch(this.layoutCorrected, this.treeScale, this.path, a), r.layout && !r.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (r.target = r.layout.layoutBox, r.targetWithTransforms = te());
      const { target: g } = r;
      if (!g) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (oi(this.prevProjectionDelta.x, this.projectionDelta.x), oi(this.prevProjectionDelta.y, this.projectionDelta.y)), kt(this.projectionDelta, this.layoutCorrected, g, this.latestValues), (this.treeScale.x !== u || this.treeScale.y !== h || !mi(this.projectionDelta.x, this.prevProjectionDelta.x) || !mi(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", g));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(r = !0) {
      if (this.options.visualElement?.scheduleRender(), r) {
        const a = this.getStack();
        a && a.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = ct(), this.projectionDelta = ct(), this.projectionDeltaWithTransform = ct();
    }
    setAnimationOrigin(r, a = !1, l) {
      const c = this.snapshot, d = c ? c.latestValues : {}, u = { ...this.latestValues }, h = ct();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !a;
      const g = te(), f = c ? c.source : void 0, m = this.layout ? this.layout.source : void 0, y = f !== m, v = this.getStack(), $ = !v || v.members.length <= 1, x = !!(y && !$ && this.options.crossfade === !0 && !this.path.some(uf));
      this.animationProgress = 0;
      let S;
      const k = l?.interpolateProjection(r);
      this.mixTargetDelta = (F) => {
        const P = F / 1e3, w = k?.(P);
        w ? (h.x.translate = w.x, h.x.scale = K(r.x.scale, 1, P), h.x.origin = r.x.origin, h.x.originPoint = r.x.originPoint, h.y.translate = w.y, h.y.scale = K(r.y.scale, 1, P), h.y.origin = r.y.origin, h.y.originPoint = r.y.originPoint) : (Si(h.x, r.x, P), Si(h.y, r.y, P)), this.setTargetDelta(h), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (fn(g, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), df(this.relativeTarget, this.relativeTargetOrigin, g, P), S && Ih(this.relativeTarget, S) && (this.isProjectionDirty = !1), S || (S = te()), ke(S, this.relativeTarget)), y && (this.animationValues = u, Uh(u, d, this.latestValues, P, x, $)), w && w.rotate !== void 0 && (this.animationValues || (this.animationValues = u), this.animationValues.pathRotation = w.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = P;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(r) {
      this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && (He(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = W.update(() => {
        tn.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = ft(0)), this.motionValue.jump(0, !1), this.currentAnimation = Kh(this.motionValue, [0, 1e3], {
          ...r,
          velocity: 0,
          isSync: !0,
          onUpdate: (a) => {
            this.mixTargetDelta(a), r.onUpdate && r.onUpdate(a);
          },
          onComplete: () => {
            r.onComplete && r.onComplete(), this.completeAnimation();
          }
        }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const r = this.getStack();
      r && r.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(qh), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const r = this.getLead();
      let { targetWithTransforms: a, target: l, layout: c, latestValues: d } = r;
      if (!(!a || !l || !c)) {
        if (this !== r && this.layout && c && Ra(this.options.animationType, this.layout.layoutBox, c.layoutBox)) {
          l = this.target || te();
          const u = me(this.layout.layoutBox.x);
          l.x.min = r.target.x.min, l.x.max = l.x.min + u;
          const h = me(this.layout.layoutBox.y);
          l.y.min = r.target.y.min, l.y.max = l.y.min + h;
        }
        ke(a, l), Qt(a, d), kt(this.projectionDeltaWithTransform, this.layoutCorrected, a, d);
      }
    }
    registerSharedNode(r, a) {
      this.sharedNodes.has(r) || this.sharedNodes.set(r, new Gh()), this.sharedNodes.get(r).add(a);
      const c = a.options.initialPromotionConfig;
      a.promote({
        transition: c ? c.transition : void 0,
        preserveFollowOpacity: c && c.shouldPreserveFollowOpacity ? c.shouldPreserveFollowOpacity(a) : void 0
      });
    }
    isLead() {
      const r = this.getStack();
      return r ? r.lead === this : !0;
    }
    getLead() {
      const { layoutId: r } = this.options;
      return r ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const { layoutId: r } = this.options;
      return r ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const { layoutId: r } = this.options;
      if (r)
        return this.root.sharedNodes.get(r);
    }
    promote({ needsReset: r, transition: a, preserveFollowOpacity: l } = {}) {
      const c = this.getStack();
      c && c.promote(this, l), r && (this.projectionDelta = void 0, this.needsReset = !0), a && this.setOptions({ transition: a });
    }
    relegate() {
      const r = this.getStack();
      return r ? r.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: r } = this.options;
      if (!r)
        return;
      let a = !1;
      const { latestValues: l } = r;
      if ((l.z || l.rotate || l.rotateX || l.rotateY || l.rotateZ || l.skewX || l.skewY) && (a = !0), !a)
        return;
      const c = {};
      l.z && _n("z", r, c, this.animationValues);
      for (let d = 0; d < Wn.length; d++)
        _n(`rotate${Wn[d]}`, r, c, this.animationValues), _n(`skew${Wn[d]}`, r, c, this.animationValues);
      r.render();
      for (const d in c)
        r.setStaticValue(d, c[d]), this.animationValues && (this.animationValues[d] = c[d]);
      r.scheduleRender();
    }
    applyProjectionStyles(r, a) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        r.visibility = "hidden";
        return;
      }
      const l = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, r.visibility = "", r.opacity = "", r.pointerEvents = en(a?.pointerEvents) || "", r.transform = l ? l(this.latestValues, "") : "none";
        return;
      }
      const c = this.getLead();
      if (!this.projectionDelta || !this.layout || !c.target) {
        this.options.layoutId && (r.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, r.pointerEvents = en(a?.pointerEvents) || ""), this.hasProjected && !qe(this.latestValues) && (r.transform = l ? l({}, "") : "none", this.hasProjected = !1);
        return;
      }
      r.visibility = "";
      const d = c.animationValues || c.latestValues;
      this.applyTransformsToTarget();
      let u = jh(this.projectionDeltaWithTransform, this.treeScale, d);
      l && (u = l(d, u)), r.transform = u;
      const { x: h, y: g } = this.projectionDelta;
      r.transformOrigin = `${h.origin * 100}% ${g.origin * 100}% 0`, c.animationValues ? r.opacity = c === this ? d.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : d.opacityExit : r.opacity = c === this ? d.opacity !== void 0 ? d.opacity : "" : d.opacityExit !== void 0 ? d.opacityExit : 0;
      for (const f in As) {
        if (d[f] === void 0)
          continue;
        const { correct: m, applyTo: y, isCSSVariable: v } = As[f], $ = u === "none" ? d[f] : m(d[f], c);
        if (y) {
          const x = y.length;
          for (let S = 0; S < x; S++)
            r[y[S]] = $;
        } else
          v ? this.options.visualElement.renderState.vars[f] = $ : r[f] = $;
      }
      this.options.layoutId && (r.pointerEvents = c === this ? en(a?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((r) => r.currentAnimation?.stop()), this.root.nodes.forEach($i), this.root.sharedNodes.clear();
    }
  };
}
function Zh(t) {
  t.updateLayout();
}
function Jh(t) {
  const e = t.resumeFrom?.snapshot || t.snapshot;
  if (t.isLead() && t.layout && e && t.hasListeners("didUpdate")) {
    const { layoutBox: n, measuredBox: s } = t.layout, { animationType: o } = t.options, i = e.source !== t.layout.source;
    if (o === "size")
      Ne((d) => {
        const u = i ? e.measuredBox[d] : e.layoutBox[d], h = me(u);
        u.min = n[d].min, u.max = u.min + h;
      });
    else if (o === "x" || o === "y") {
      const d = o === "x" ? "y" : "x";
      Es(i ? e.measuredBox[d] : e.layoutBox[d], n[d]);
    } else Ra(o, e.layoutBox, n) && Ne((d) => {
      const u = i ? e.measuredBox[d] : e.layoutBox[d], h = me(n[d]);
      u.max = u.min + h, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[d].max = t.relativeTarget[d].min + h);
    });
    const r = ct();
    kt(r, n, e.layoutBox);
    const a = ct();
    i ? kt(a, t.applyTransform(s, !0), e.measuredBox) : kt(a, n, e.layoutBox);
    const l = !Ea(r);
    let c = !1;
    if (!t.resumeFrom) {
      const d = t.getClosestProjectingParent();
      if (d && !d.resumeFrom) {
        const { snapshot: u, layout: h } = d;
        if (u && h) {
          const g = t.options.layoutAnchor || void 0, f = te();
          fn(f, e.layoutBox, u.layoutBox, g);
          const m = te();
          fn(m, n, h.layoutBox, g), Ma(f, m) || (c = !0), d.options.layoutRoot && (t.relativeTarget = m, t.relativeTargetOrigin = f, t.relativeParent = d);
        }
      }
    }
    t.notifyListeners("didUpdate", {
      layout: n,
      snapshot: e,
      delta: a,
      layoutDelta: r,
      hasLayoutChanged: l,
      hasRelativeLayoutChanged: c
    });
  } else if (t.isLead()) {
    const { onExitComplete: n } = t.options;
    n && n();
  }
  t.options.transition = void 0;
}
function Qh(t) {
  t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty));
}
function ef(t) {
  t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
}
function tf(t) {
  t.clearSnapshot();
}
function $i(t) {
  t.clearMeasurements();
}
function nf(t) {
  t.isLayoutDirty = !0, t.updateLayout();
}
function wi(t) {
  t.isLayoutDirty = !1;
}
function sf(t) {
  t.isAnimationBlocked && t.layout && !t.isLayoutDirty && (t.snapshot = t.layout, t.isLayoutDirty = !0);
}
function of(t) {
  const { visualElement: e } = t.options;
  e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform();
}
function xi(t) {
  t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0;
}
function rf(t) {
  t.resolveTargetDelta();
}
function af(t) {
  t.calcProjection();
}
function lf(t) {
  t.resetSkewAndRotation();
}
function cf(t) {
  t.removeLeadSnapshot();
}
function Si(t, e, n) {
  t.translate = K(e.translate, 0, n), t.scale = K(e.scale, 1, n), t.origin = e.origin, t.originPoint = e.originPoint;
}
function bi(t, e, n, s) {
  t.min = K(e.min, n.min, s), t.max = K(e.max, n.max, s);
}
function df(t, e, n, s) {
  bi(t.x, e.x, n.x, s), bi(t.y, e.y, n.y, s);
}
function uf(t) {
  return t.animationValues && t.animationValues.opacityExit !== void 0;
}
const hf = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, Ci = (t) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t), Ti = Ci("applewebkit/") && !Ci("chrome/") ? Math.round : Se;
function ki(t) {
  t.min = Ti(t.min), t.max = Ti(t.max);
}
function ff(t) {
  ki(t.x), ki(t.y);
}
function Ra(t, e, n) {
  return t === "position" || t === "preserve-aspect" && !Dh(pi(e), pi(n), 0.2);
}
function pf(t) {
  return t !== t.root && t.scroll?.wasRoot;
}
const mf = Va({
  attachResizeListener: (t, e) => Lt(t, "resize", e),
  measureScroll: () => ({
    x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
    y: document.documentElement.scrollTop || document.body?.scrollTop || 0
  }),
  checkIsScrollRoot: () => !0
}), Yn = {
  current: void 0
}, za = Va({
  measureScroll: (t) => ({
    x: t.scrollLeft,
    y: t.scrollTop
  }),
  defaultParent: () => {
    if (!Yn.current) {
      const t = new mf({});
      t.mount(window), t.setOptions({ layoutScroll: !0 }), Yn.current = t;
    }
    return Yn.current;
  },
  resetTransform: (t, e) => {
    t.style.transform = e !== void 0 ? e : "none";
  },
  checkIsScrollRoot: (t) => window.getComputedStyle(t).position === "fixed"
}), yo = we({
  transformPagePoint: (t) => t,
  isStatic: !1,
  reducedMotion: "never"
});
function Fi(t, e) {
  if (typeof t == "function")
    return t(e);
  t != null && (t.current = e);
}
function gf(...t) {
  return (e) => {
    let n = !1;
    const s = t.map((o) => {
      const i = Fi(o, e);
      return !n && typeof i == "function" && (n = !0), i;
    });
    if (n)
      return () => {
        for (let o = 0; o < s.length; o++) {
          const i = s[o];
          typeof i == "function" ? i() : Fi(t[o], null);
        }
      };
  };
}
function yf(...t) {
  return $n.useCallback(gf(...t), t);
}
class vf extends $n.Component {
  getSnapshotBeforeUpdate(e) {
    const n = this.props.childRef.current;
    if (Gt(n) && e.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const s = n.offsetParent, o = Gt(s) && s.offsetWidth || 0, i = Gt(s) && s.offsetHeight || 0, r = getComputedStyle(n), a = this.props.sizeRef.current;
      a.height = parseFloat(r.height), a.width = parseFloat(r.width), a.top = n.offsetTop, a.left = n.offsetLeft, a.right = o - a.width - a.left, a.bottom = i - a.height - a.top, a.direction = r.direction;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function $f({ children: t, isPresent: e, anchorX: n, anchorY: s, root: o, pop: i }) {
  const r = zs(), a = U(null), l = U({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: c } = Z(yo), d = i !== !1 ? t.props?.ref ?? t?.ref : void 0, u = yf(a, d);
  return Is(() => {
    const { width: h, height: g, top: f, left: m, right: y, bottom: v, direction: $ } = l.current;
    if (e || i === !1 || !a.current || !h || !g)
      return;
    const x = $ === "rtl", S = n === "left" ? x ? `right: ${y}` : `left: ${m}` : x ? `left: ${m}` : `right: ${y}`, k = s === "bottom" ? `bottom: ${v}` : `top: ${f}`;
    a.current.dataset.motionPopId = r;
    const F = document.createElement("style");
    c && (F.nonce = c);
    const P = o ?? document.head;
    return P.appendChild(F), F.sheet && F.sheet.insertRule(`
          [data-motion-pop-id="${r}"] {
            position: absolute !important;
            width: ${h}px !important;
            height: ${g}px !important;
            ${S}px !important;
            ${k}px !important;
          }
        `), () => {
      a.current?.removeAttribute("data-motion-pop-id"), P.contains(F) && P.removeChild(F);
    };
  }, [e]), p(vf, { isPresent: e, childRef: a, sizeRef: l, pop: i, children: i === !1 ? t : $n.cloneElement(t, { ref: u }) });
}
const wf = ({ children: t, initial: e, isPresent: n, onExitComplete: s, custom: o, presenceAffectsLayout: i, mode: r, anchorX: a, anchorY: l, root: c }) => {
  const d = Ks(xf), u = zs(), h = U(n), g = U(s);
  Ws(() => {
    h.current = n, g.current = s;
  });
  let f = !0, m = $e(() => (f = !1, {
    id: u,
    initial: e,
    isPresent: n,
    custom: o,
    onExitComplete: (y) => {
      d.set(y, !0);
      for (const v of d.values())
        if (!v)
          return;
      s && s();
    },
    register: (y) => (d.set(y, !1), () => {
      d.delete(y), !h.current && !d.size && g.current?.();
    })
  }), [n, d, s]);
  return i && f && (m = { ...m }), $e(() => {
    d.forEach((y, v) => d.set(v, !1));
  }, [n]), $n.useEffect(() => {
    !n && !d.size && s && s();
  }, [n]), t = p($f, { pop: r === "popLayout", isPresent: n, anchorX: a, anchorY: l, root: c, children: t }), p(wn.Provider, { value: m, children: t });
};
function xf() {
  return /* @__PURE__ */ new Map();
}
function Ia(t = !0) {
  const e = Z(wn);
  if (e === null)
    return [!0, null];
  const { isPresent: n, onExitComplete: s, register: o } = e, i = zs();
  B(() => {
    if (t)
      return o(i);
  }, [t]);
  const r = X(() => t && s && s(i), [i, s, t]);
  return !n && s ? [!1, r] : [!0];
}
const Ht = (t) => t.key || "";
function Pi(t) {
  const e = [];
  return yl.forEach(t, (n) => {
    vl(n) && e.push(n);
  }), e;
}
const Sf = ({ children: t, custom: e, initial: n = !0, onExitComplete: s, presenceAffectsLayout: o = !0, mode: i = "sync", propagate: r = !1, anchorX: a = "left", anchorY: l = "top", root: c }) => {
  const [d, u] = Ia(r), h = $e(() => Pi(t), [t]), g = r && !d ? [] : h.map(Ht), f = U(!0), m = U(h), y = Ks(() => /* @__PURE__ */ new Map()), v = U(/* @__PURE__ */ new Set()), [$, x] = A(h), [S, k] = A(h);
  Ws(() => {
    f.current = !1, m.current = h;
    for (let w = 0; w < S.length; w++) {
      const b = Ht(S[w]);
      g.includes(b) ? (y.delete(b), v.current.delete(b)) : y.get(b) !== !0 && y.set(b, !1);
    }
  }, [S, g.length, g.join("-")]);
  const F = [];
  if (h !== $) {
    let w = [...h];
    for (let b = 0; b < S.length; b++) {
      const C = S[b], T = Ht(C);
      g.includes(T) || (w.splice(b, 0, C), F.push(C));
    }
    return i === "wait" && F.length && (w = F), k(Pi(w)), x(h), null;
  }
  process.env.NODE_ENV !== "production" && i === "wait" && S.length > 1 && console.warn(`You're attempting to animate multiple children within AnimatePresence, but its mode is set to "wait". This will lead to odd visual behaviour.`);
  const { forceRender: P } = Z(Hs);
  return p(le, { children: S.map((w) => {
    const b = Ht(w), C = r && !d ? !1 : h === S || g.includes(b), T = () => {
      if (v.current.has(b))
        return;
      if (y.has(b))
        v.current.add(b), y.set(b, !0);
      else
        return;
      let L = !0;
      y.forEach((V) => {
        V || (L = !1);
      }), L && (P?.(), k(m.current), r && u?.(), s && s());
    };
    return p(wf, { isPresent: C, initial: !f.current || n ? void 0 : !1, custom: e, presenceAffectsLayout: o, mode: i, root: c, onExitComplete: C ? void 0 : T, anchorX: a, anchorY: l, children: w }, b);
  }) });
}, ja = we({ strict: !1 }), Ni = {
  animation: [
    "animate",
    "variants",
    "whileHover",
    "whileTap",
    "exit",
    "whileInView",
    "whileFocus",
    "whileDrag"
  ],
  exit: ["exit"],
  drag: ["drag", "dragControls"],
  focus: ["whileFocus"],
  hover: ["whileHover", "onHoverStart", "onHoverEnd"],
  tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
  pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
  inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
  layout: ["layout", "layoutId"]
};
let Ai = !1;
function bf() {
  if (Ai)
    return;
  const t = {};
  for (const e in Ni)
    t[e] = {
      isEnabled: (n) => Ni[e].some((s) => !!n[s])
    };
  ma(t), Ai = !0;
}
function Oa() {
  return bf(), ih();
}
function Cf(t) {
  const e = Oa();
  for (const n in t)
    e[n] = {
      ...e[n],
      ...t[n]
    };
  ma(e);
}
const Tf = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport"
]);
function pn(t) {
  return t.startsWith("while") || t.startsWith("drag") && t !== "draggable" || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || Tf.has(t);
}
let Ua = (t) => !pn(t);
function kf(t) {
  typeof t == "function" && (Ua = (e) => e.startsWith("on") ? !pn(e) : t(e));
}
try {
  kf(require("@emotion/is-prop-valid").default);
} catch {
}
function Ff(t, e, n) {
  const s = {};
  for (const o in t)
    o === "values" && typeof t.values == "object" || ae(t[o]) || (Ua(o) || n === !0 && pn(o) || !e && !pn(o) || // If trying to use native HTML drag events, forward drag listeners
    t.draggable && o.startsWith("onDrag")) && (s[o] = t[o]);
  return s;
}
const Cn = /* @__PURE__ */ we({});
function Pf(t, e) {
  if (bn(t)) {
    const { initial: n, animate: s } = t;
    return {
      initial: n === !1 || Dt(n) ? n : void 0,
      animate: Dt(s) ? s : void 0
    };
  }
  return t.inherit !== !1 ? e : {};
}
function Nf(t) {
  const { initial: e, animate: n } = Pf(t, Z(Cn));
  return $e(() => ({ initial: e, animate: n }), [Ei(e), Ei(n)]);
}
function Ei(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
const vo = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function Ba(t, e, n) {
  for (const s in e)
    !ae(e[s]) && !Sa(s, n) && (t[s] = e[s]);
}
function Af({ transformTemplate: t }, e) {
  return $e(() => {
    const n = vo();
    return mo(n, e, t), Object.assign({}, n.vars, n.style);
  }, [e]);
}
function Ef(t, e) {
  const n = t.style || {}, s = {};
  return Ba(s, n, t), Object.assign(s, Af(t, e)), s;
}
function Mf(t, e) {
  const n = {}, s = Ef(t, e);
  return t.drag && t.dragListener !== !1 && (n.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`), t.tabIndex === void 0 && (t.onTap || t.onTapStart || t.whileTap) && (n.tabIndex = 0), n.style = s, n;
}
const Ha = () => ({
  ...vo(),
  attrs: {}
});
function Df(t, e, n, s) {
  const o = $e(() => {
    const i = Ha();
    return ba(i, e, Ta(s), t.transformTemplate, t.style), {
      ...i.attrs,
      style: { ...i.style }
    };
  }, [e]);
  if (t.style) {
    const i = {};
    Ba(i, t.style, t), o.style = { ...i, ...o.style };
  }
  return o;
}
const Lf = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function $o(t) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof t != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    t.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(Lf.indexOf(t) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(t))
    )
  );
}
function Vf(t, e, n, { latestValues: s }, o, i = !1, r) {
  const l = (r ?? $o(t) ? Df : Mf)(e, s, o, t), c = Ff(e, typeof t == "string", i), d = t !== ir ? { ...c, ...l, ref: n } : {}, { children: u } = e, h = $e(() => ae(u) ? u.get() : u, [u]);
  return nn(t, {
    ...d,
    children: h
  });
}
function Rf({ scrapeMotionValuesFromProps: t, createRenderState: e }, n, s, o) {
  return {
    latestValues: zf(n, s, o, t),
    renderState: e()
  };
}
function zf(t, e, n, s) {
  const o = {}, i = s(t, {});
  for (const h in i)
    o[h] = en(i[h]);
  let { initial: r, animate: a } = t;
  const l = bn(t), c = fa(t);
  e && c && !l && t.inherit !== !1 && (r === void 0 && (r = e.initial), a === void 0 && (a = e.animate));
  let d = n ? n.initial === !1 : !1;
  d = d || r === !1;
  const u = d ? a : r;
  if (u && typeof u != "boolean" && !Sn(u)) {
    const h = Array.isArray(u) ? u : [u];
    for (let g = 0; g < h.length; g++) {
      const f = ro(t, h[g]);
      if (f) {
        const { transitionEnd: m, transition: y, ...v } = f;
        for (const $ in v) {
          let x = v[$];
          if (Array.isArray(x)) {
            const S = d ? x.length - 1 : 0;
            x = x[S];
          }
          x !== null && (o[$] = x);
        }
        for (const $ in m)
          o[$] = m[$];
      }
    }
  }
  return o;
}
const Ka = (t) => (e, n) => {
  const s = Z(Cn), o = Z(wn), i = () => Rf(t, e, s, o);
  return n ? i() : Ks(i);
}, If = /* @__PURE__ */ Ka({
  scrapeMotionValuesFromProps: go,
  createRenderState: vo
}), jf = /* @__PURE__ */ Ka({
  scrapeMotionValuesFromProps: ka,
  createRenderState: Ha
}), Of = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
function Uf(t, e, n) {
  const s = U(n);
  Is(() => {
    s.current = n;
  });
  const o = U(null);
  return X((i) => {
    i && t.onMount?.(i), e && (i ? e.mount(i) : e.unmount());
    const r = s.current;
    if (typeof r == "function")
      if (i) {
        const a = r(i);
        typeof a == "function" && (o.current = a);
      } else o.current ? (o.current(), o.current = null) : r(i);
    else r && (r.current = i);
  }, [e]);
}
const Wa = we({});
function it(t) {
  return t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, "current");
}
function Bf(t, e, n, s, o, i) {
  const { visualElement: r } = Z(Cn), a = Z(ja), l = Z(wn), c = Z(yo), d = c.reducedMotion, u = c.skipAnimations, h = U(null), g = U(!1);
  s = s || a.renderer, !h.current && s && (h.current = s(t, {
    visualState: e,
    parent: r,
    props: n,
    presenceContext: l,
    blockInitialAnimation: l ? l.initial === !1 : !1,
    reducedMotionConfig: d,
    skipAnimations: u,
    isSVG: i
  }), g.current && h.current && (h.current.manuallyAnimateOnMount = !0));
  const f = h.current, m = Z(Wa);
  f && !f.projection && o && (f.type === "html" || f.type === "svg") && Hf(h.current, n, o, m);
  const y = U(!1);
  Is(() => {
    f && y.current && f.update(n, l);
  });
  const v = n[ta], $ = U(!!v && typeof window < "u" && !window.MotionHandoffIsComplete?.(v) && window.MotionHasOptimisedAnimation?.(v));
  return Ws(() => {
    g.current = !0, f && (y.current = !0, window.MotionIsMounted = !0, f.updateFeatures(), f.scheduleRenderMicrotask(), $.current && f.animationState && f.animationState.animateChanges());
  }), B(() => {
    f && (!$.current && f.animationState && f.animationState.animateChanges(), $.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(v);
    }), $.current = !1), f.enteringChildren = void 0);
  }), f;
}
function Hf(t, e, n, s) {
  const { layoutId: o, layout: i, drag: r, dragConstraints: a, layoutScroll: l, layoutRoot: c, layoutAnchor: d, layoutCrossfade: u } = e;
  t.projection = new n(t.latestValues, e["data-framer-portal-id"] ? void 0 : _a(t.parent)), t.projection.setOptions({
    layoutId: o,
    layout: i,
    alwaysMeasureLayout: !!r || a && it(a),
    visualElement: t,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof i == "string" ? i : "both",
    initialPromotionConfig: s,
    crossfade: u,
    layoutScroll: l,
    layoutRoot: c,
    layoutAnchor: d
  });
}
function _a(t) {
  if (t)
    return t.options.allowProjection !== !1 ? t.projection : _a(t.parent);
}
function Gn(t, { forwardMotionProps: e = !1, type: n } = {}, s, o) {
  s && Cf(s);
  const i = n ? n === "svg" : $o(t), r = i ? jf : If;
  function a(c, d) {
    let u;
    const h = {
      ...Z(yo),
      ...c,
      layoutId: Kf(c)
    }, { isStatic: g } = h, f = Nf(c), m = r(c, g);
    if (!g && typeof window < "u") {
      Wf(h, s);
      const y = _f(h);
      u = y.MeasureLayout, f.visualElement = Bf(t, m, h, o, y.ProjectionNode, i);
    }
    return N(Cn.Provider, { value: f, children: [u && f.visualElement ? p(u, { visualElement: f.visualElement, ...h }) : null, Vf(t, c, Uf(m, f.visualElement, d), m, g, e, i)] });
  }
  a.displayName = `motion.${typeof t == "string" ? t : `create(${t.displayName ?? t.name ?? ""})`}`;
  const l = Rs(a);
  return l[Of] = t, l;
}
function Kf({ layoutId: t }) {
  const e = Z(Hs).id;
  return e && t !== void 0 ? e + "-" + t : t;
}
function Wf(t, e) {
  const n = Z(ja).strict;
  if (process.env.NODE_ENV !== "production" && e && n) {
    const s = "You have rendered a `motion` component within a `LazyMotion` component. This will break tree shaking. Import and render a `m` component instead.";
    t.ignoreStrict ? pt(!1, s, "lazy-strict-mode") : Le(!1, s, "lazy-strict-mode");
  }
}
function _f(t) {
  const e = Oa(), { drag: n, layout: s } = e;
  if (!n && !s)
    return {};
  const o = { ...n, ...s };
  return {
    MeasureLayout: n?.isEnabled(t) || s?.isEnabled(t) ? o.MeasureLayout : void 0,
    ProjectionNode: o.ProjectionNode
  };
}
function Yf(t, e) {
  if (typeof Proxy > "u")
    return Gn;
  const n = /* @__PURE__ */ new Map(), s = (i, r) => Gn(i, r, t, e), o = (i, r) => (process.env.NODE_ENV !== "production" && Gs(!1, "motion() is deprecated. Use motion.create() instead."), s(i, r));
  return new Proxy(o, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (i, r) => r === "create" ? s : (n.has(r) || n.set(r, Gn(r, void 0, t, e)), n.get(r))
  });
}
const Gf = (t, e) => e.isSVG ?? $o(t) ? new Sh(e) : new gh(e, {
  allowProjection: t !== ir
});
class qf extends Ke {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(e) {
    super(e), e.animationState || (e.animationState = Fh(e));
  }
  updateAnimationControlsSubscription() {
    const { animate: e } = this.node.getProps();
    Sn(e) && (this.unmountControls = e.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: e } = this.node.getProps(), { animate: n } = this.node.prevProps || {};
    e !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
let Xf = 0;
class Zf extends Ke {
  constructor() {
    super(...arguments), this.id = Xf++, this.isExitComplete = !1;
  }
  update() {
    if (!this.node.presenceContext)
      return;
    const { isPresent: e, onExitComplete: n } = this.node.presenceContext, { isPresent: s } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || e === s)
      return;
    if (e && s === !1) {
      if (this.isExitComplete) {
        const { initial: i, custom: r } = this.node.getProps();
        if (typeof i == "string" || typeof i == "object" && i !== null && !Array.isArray(i)) {
          const a = Qe(this.node, i, r);
          if (a) {
            const { transition: l, transitionEnd: c, ...d } = a;
            for (const u in d)
              this.node.getValue(u)?.jump(d[u]);
          }
        }
        this.node.animationState.reset(), this.node.animationState.animateChanges();
      } else
        this.node.animationState.setActive("exit", !1);
      this.isExitComplete = !1;
      return;
    }
    const o = this.node.animationState.setActive("exit", !e);
    n && !e && o.then(() => {
      this.isExitComplete = !0, n(this.id);
    });
  }
  mount() {
    const { register: e, onExitComplete: n } = this.node.presenceContext || {};
    n && n(this.id), e && (this.unmount = e(this.id));
  }
  unmount() {
  }
}
const Jf = {
  animation: {
    Feature: qf
  },
  exit: {
    Feature: Zf
  }
};
function jt(t) {
  return {
    point: {
      x: t.pageX,
      y: t.pageY
    }
  };
}
const Qf = (t) => (e) => uo(e) && t(e, jt(e));
function Ft(t, e, n, s) {
  return Lt(t, e, Qf(n), s);
}
const Ya = ({ current: t }) => t ? t.ownerDocument.defaultView : null, Mi = (t, e) => Math.abs(t - e);
function ep(t, e) {
  const n = Mi(t.x, e.x), s = Mi(t.y, e.y);
  return Math.sqrt(n ** 2 + s ** 2);
}
const Di = /* @__PURE__ */ new Set(["auto", "scroll"]);
class Ga {
  constructor(e, n, { transformPagePoint: s, contextWindow: o = window, dragSnapToOrigin: i = !1, distanceThreshold: r = 3, element: a } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (f) => {
      this.handleScroll(f.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Kt(this.lastRawMoveEventInfo, this.transformPagePoint));
      const f = qn(this.lastMoveEventInfo, this.history), m = this.startEvent !== null, y = ep(f.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!m && !y)
        return;
      const { point: v } = f, { timestamp: $ } = re;
      this.history.push({ ...v, timestamp: $ });
      const { onStart: x, onMove: S } = this.handlers;
      m || (x && x(this.lastMoveEvent, f), this.startEvent = this.lastMoveEvent), S && S(this.lastMoveEvent, f);
    }, this.handlePointerMove = (f, m) => {
      this.lastMoveEvent = f, this.lastRawMoveEventInfo = m, this.lastMoveEventInfo = Kt(m, this.transformPagePoint), W.update(this.updatePoint, !0);
    }, this.handlePointerUp = (f, m) => {
      this.end();
      const { onEnd: y, onSessionEnd: v, resumeAnimation: $ } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && $ && $(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const x = qn(f.type === "pointercancel" ? this.lastMoveEventInfo : Kt(m, this.transformPagePoint), this.history);
      this.startEvent && y && y(f, x), v && v(f, x);
    }, !uo(e))
      return;
    this.dragSnapToOrigin = i, this.handlers = n, this.transformPagePoint = s, this.distanceThreshold = r, this.contextWindow = o || window;
    const l = jt(e), c = Kt(l, this.transformPagePoint), { point: d } = c, { timestamp: u } = re;
    this.history = [{ ...d, timestamp: u }];
    const { onSessionStart: h } = n;
    h && h(e, qn(c, this.history));
    const g = { passive: !0, capture: !0 };
    this.removeListeners = Rt(Ft(this.contextWindow, "pointermove", this.handlePointerMove, g), Ft(this.contextWindow, "pointerup", this.handlePointerUp, g), Ft(this.contextWindow, "pointercancel", this.handlePointerUp, g)), a && this.startScrollTracking(a);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(e) {
    let n = e.parentElement;
    for (; n; ) {
      const s = getComputedStyle(n);
      (Di.has(s.overflowX) || Di.has(s.overflowY)) && this.scrollPositions.set(n, {
        x: n.scrollLeft,
        y: n.scrollTop
      }), n = n.parentElement;
    }
    this.scrollPositions.set(window, {
      x: window.scrollX,
      y: window.scrollY
    }), window.addEventListener("scroll", this.onElementScroll, {
      capture: !0
    }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
      window.removeEventListener("scroll", this.onElementScroll, {
        capture: !0
      }), window.removeEventListener("scroll", this.onWindowScroll);
    };
  }
  /**
   * Handle scroll compensation during drag.
   *
   * For element scroll: adjusts history origin since pageX/pageY doesn't change.
   * For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
   */
  handleScroll(e) {
    const n = this.scrollPositions.get(e);
    if (!n)
      return;
    const s = e === window, o = s ? { x: window.scrollX, y: window.scrollY } : {
      x: e.scrollLeft,
      y: e.scrollTop
    }, i = { x: o.x - n.x, y: o.y - n.y };
    i.x === 0 && i.y === 0 || (s ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += i.x, this.lastMoveEventInfo.point.y += i.y) : this.history.length > 0 && (this.history[0].x -= i.x, this.history[0].y -= i.y), this.scrollPositions.set(e, o), W.update(this.updatePoint, !0));
  }
  updateHandlers(e) {
    this.handlers = e;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), He(this.updatePoint);
  }
}
function Kt(t, e) {
  return e ? { point: e(t.point) } : t;
}
function Li(t, e) {
  return { x: t.x - e.x, y: t.y - e.y };
}
function qn({ point: t }, e) {
  return {
    point: t,
    delta: Li(t, qa(e)),
    offset: Li(t, tp(e)),
    velocity: np(e, 0.1)
  };
}
function tp(t) {
  return t[0];
}
function qa(t) {
  return t[t.length - 1];
}
function np(t, e) {
  if (t.length < 2)
    return { x: 0, y: 0 };
  let n = t.length - 1, s = null;
  const o = qa(t);
  for (; n >= 0 && (s = t[n], !(o.timestamp - s.timestamp > /* @__PURE__ */ ge(e))); )
    n--;
  if (!s)
    return { x: 0, y: 0 };
  s === t[0] && t.length > 2 && o.timestamp - s.timestamp > /* @__PURE__ */ ge(e) * 2 && (s = t[1]);
  const i = /* @__PURE__ */ xe(o.timestamp - s.timestamp);
  if (i === 0)
    return { x: 0, y: 0 };
  const r = {
    x: (o.x - s.x) / i,
    y: (o.y - s.y) / i
  };
  return r.x === 1 / 0 && (r.x = 0), r.y === 1 / 0 && (r.y = 0), r;
}
function sp(t, { min: e, max: n }, s) {
  return e !== void 0 && t < e ? t = s ? K(e, t, s.min) : Math.max(t, e) : n !== void 0 && t > n && (t = s ? K(n, t, s.max) : Math.min(t, n)), t;
}
function Vi(t, e, n) {
  return {
    min: e !== void 0 ? t.min + e : void 0,
    max: n !== void 0 ? t.max + n - (t.max - t.min) : void 0
  };
}
function op(t, { top: e, left: n, bottom: s, right: o }) {
  return {
    x: Vi(t.x, n, o),
    y: Vi(t.y, e, s)
  };
}
function Ri(t, e) {
  let n = e.min - t.min, s = e.max - t.max;
  return e.max - e.min < t.max - t.min && ([n, s] = [s, n]), { min: n, max: s };
}
function ip(t, e) {
  return {
    x: Ri(t.x, e.x),
    y: Ri(t.y, e.y)
  };
}
function rp(t, e) {
  let n = 0.5;
  const s = me(t), o = me(e);
  return o > s ? n = /* @__PURE__ */ Et(e.min, e.max - s, t.min) : s > o && (n = /* @__PURE__ */ Et(t.min, t.max - o, e.min)), De(0, 1, n);
}
function ap(t, e) {
  const n = {};
  return e.min !== void 0 && (n.min = e.min - t.min), e.max !== void 0 && (n.max = e.max - t.min), n;
}
const Ms = 0.35;
function lp(t = Ms) {
  return t === !1 ? t = 0 : t === !0 && (t = Ms), {
    x: zi(t, "left", "right"),
    y: zi(t, "top", "bottom")
  };
}
function zi(t, e, n) {
  return {
    min: Ii(t, e),
    max: Ii(t, n)
  };
}
function Ii(t, e) {
  return typeof t == "number" ? t : t[e] || 0;
}
const cp = /* @__PURE__ */ new WeakMap();
class dp {
  constructor(e) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = te(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = e;
  }
  start(e, { snapToCursor: n = !1, distanceThreshold: s } = {}) {
    const { presenceContext: o } = this.visualElement;
    if (o && o.isPresent === !1)
      return;
    const i = (u) => {
      n && this.snapToCursor(jt(u).point), this.stopAnimation();
    }, r = (u, h) => {
      const { drag: g, dragPropagation: f, onDragStart: m } = this.getProps();
      if (g && !f && (this.openDragLock && this.openDragLock(), this.openDragLock = Vu(g), !this.openDragLock))
        return;
      this.latestPointerEvent = u, this.latestPanInfo = h, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Ne((v) => {
        let $ = this.getAxisMotionValue(v).get() || 0;
        if (Me.test($)) {
          const { projection: x } = this.visualElement;
          if (x && x.layout) {
            const S = x.layout.layoutBox[v];
            S && ($ = me(S) * (parseFloat($) / 100));
          }
        }
        this.originPoint[v] = $;
      }), m && W.update(() => m(u, h), !1, !0), Ss(this.visualElement, "transform");
      const { animationState: y } = this.visualElement;
      y && y.setActive("whileDrag", !0);
    }, a = (u, h) => {
      this.latestPointerEvent = u, this.latestPanInfo = h;
      const { dragPropagation: g, dragDirectionLock: f, onDirectionLock: m, onDrag: y } = this.getProps();
      if (!g && !this.openDragLock)
        return;
      const { offset: v } = h;
      if (f && this.currentDirection === null) {
        this.currentDirection = hp(v), this.currentDirection !== null && m && m(this.currentDirection);
        return;
      }
      this.updateAxis("x", h.point, v), this.updateAxis("y", h.point, v), this.visualElement.render(), y && W.update(() => y(u, h), !1, !0);
    }, l = (u, h) => {
      this.latestPointerEvent = u, this.latestPanInfo = h, this.stop(u, h), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, c = () => {
      const { dragSnapToOrigin: u } = this.getProps();
      (u || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: d } = this.getProps();
    this.panSession = new Ga(e, {
      onSessionStart: i,
      onStart: r,
      onMove: a,
      onSessionEnd: l,
      resumeAnimation: c
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: d,
      distanceThreshold: s,
      contextWindow: Ya(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(e, n) {
    const s = e || this.latestPointerEvent, o = n || this.latestPanInfo, i = this.isDragging;
    if (this.cancel(), !i || !o || !s)
      return;
    const { velocity: r } = o;
    this.startAnimation(r);
    const { onDragEnd: a } = this.getProps();
    a && W.postRender(() => a(s, o));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: e, animationState: n } = this.visualElement;
    e && (e.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: s } = this.getProps();
    !s && this.openDragLock && (this.openDragLock(), this.openDragLock = null), n && n.setActive("whileDrag", !1);
  }
  /**
   * Clean up the pan session without modifying other drag state.
   * This is used during unmount to ensure event listeners are removed
   * without affecting projection animations or drag locks.
   * @internal
   */
  endPanSession() {
    this.panSession && this.panSession.end(), this.panSession = void 0;
  }
  updateAxis(e, n, s) {
    const { drag: o } = this.getProps();
    if (!s || !Wt(e, o, this.currentDirection))
      return;
    const i = this.getAxisMotionValue(e);
    let r = this.originPoint[e] + s[e];
    this.constraints && this.constraints[e] && (r = sp(r, this.constraints[e], this.elastic[e])), i.set(r);
  }
  resolveConstraints() {
    const { dragConstraints: e, dragElastic: n } = this.getProps(), s = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout, o = this.constraints;
    e && it(e) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : e && s ? this.constraints = op(s.layoutBox, e) : this.constraints = !1, this.elastic = lp(n), o !== this.constraints && !it(e) && s && this.constraints && !this.hasMutatedConstraints && Ne((i) => {
      this.constraints !== !1 && this.getAxisMotionValue(i) && (this.constraints[i] = ap(s.layoutBox[i], this.constraints[i]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: e, onMeasureDragConstraints: n } = this.getProps();
    if (!e || !it(e))
      return !1;
    const s = e.current;
    Le(s !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
    const { projection: o } = this.visualElement;
    if (!o || !o.layout)
      return !1;
    o.root && (o.root.scroll = void 0, o.root.updateScroll());
    const i = dh(s, o.root, this.visualElement.getTransformPagePoint());
    let r = ip(o.layout.layoutBox, i);
    if (n) {
      const a = n(ah(r));
      this.hasMutatedConstraints = !!a, a && (r = ya(a));
    }
    return r;
  }
  startAnimation(e) {
    const { drag: n, dragMomentum: s, dragElastic: o, dragTransition: i, dragSnapToOrigin: r, onDragTransitionEnd: a } = this.getProps(), l = this.constraints || {}, c = Ne((d) => {
      if (!Wt(d, n, this.currentDirection))
        return;
      let u = l && l[d] || {};
      (r === !0 || r === d) && (u = { min: 0, max: 0 });
      const h = o ? 200 : 1e6, g = o ? 40 : 1e7, f = {
        type: "inertia",
        velocity: s ? e[d] : 0,
        bounceStiffness: h,
        bounceDamping: g,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...i,
        ...u
      };
      return this.startAxisValueAnimation(d, f);
    });
    return Promise.all(c).then(a);
  }
  startAxisValueAnimation(e, n) {
    const s = this.getAxisMotionValue(e);
    return Ss(this.visualElement, e), s.start(io(e, s, 0, n, this.visualElement, !1));
  }
  stopAnimation() {
    Ne((e) => this.getAxisMotionValue(e).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(e) {
    const n = `_drag${e.toUpperCase()}`, o = this.visualElement.getProps()[n];
    return o || this.visualElement.getValue(e, this.visualElement.latestValues[e] ?? 0);
  }
  snapToCursor(e) {
    Ne((n) => {
      const { drag: s } = this.getProps();
      if (!Wt(n, s, this.currentDirection))
        return;
      const { projection: o } = this.visualElement, i = this.getAxisMotionValue(n);
      if (o && o.layout) {
        const { min: r, max: a } = o.layout.layoutBox[n], l = i.get() || 0;
        i.set(e[n] - K(r, a, 0.5) + l);
      }
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    if (!this.visualElement.current)
      return;
    const { drag: e, dragConstraints: n } = this.getProps(), { projection: s } = this.visualElement;
    if (!it(n) || !s || !this.constraints)
      return;
    this.stopAnimation();
    const o = { x: 0, y: 0 };
    Ne((r) => {
      const a = this.getAxisMotionValue(r);
      if (a && this.constraints !== !1) {
        const l = a.get();
        o[r] = rp({ min: l, max: l }, this.constraints[r]);
      }
    });
    const { transformTemplate: i } = this.visualElement.getProps();
    this.visualElement.current.style.transform = i ? i({}, "") : "none", s.root && s.root.updateScroll(), s.updateLayout(), this.constraints = !1, this.resolveConstraints(), Ne((r) => {
      if (!Wt(r, e, null))
        return;
      const a = this.getAxisMotionValue(r), { min: l, max: c } = this.constraints[r];
      a.set(K(l, c, o[r]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    cp.set(this.visualElement, this);
    const e = this.visualElement.current, n = Ft(e, "pointerdown", (c) => {
      const { drag: d, dragListener: u = !0 } = this.getProps(), h = c.target, g = h !== e && Uu(h);
      d && u && !g && this.start(c);
    });
    let s;
    const o = () => {
      const { dragConstraints: c } = this.getProps();
      it(c) && c.current && (this.constraints = this.resolveRefConstraints(), s || (s = up(e, c.current, () => this.scalePositionWithinConstraints())));
    }, { projection: i } = this.visualElement, r = i.addEventListener("measure", o);
    i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), W.read(o);
    const a = Lt(window, "resize", () => this.scalePositionWithinConstraints()), l = i.addEventListener("didUpdate", (({ delta: c, hasLayoutChanged: d }) => {
      this.isDragging && d && (Ne((u) => {
        const h = this.getAxisMotionValue(u);
        h && (this.originPoint[u] += c[u].translate, h.set(h.get() + c[u].translate));
      }), this.visualElement.render());
    }));
    return () => {
      a(), n(), r(), l && l(), s && s();
    };
  }
  getProps() {
    const e = this.visualElement.getProps(), { drag: n = !1, dragDirectionLock: s = !1, dragPropagation: o = !1, dragConstraints: i = !1, dragElastic: r = Ms, dragMomentum: a = !0 } = e;
    return {
      ...e,
      drag: n,
      dragDirectionLock: s,
      dragPropagation: o,
      dragConstraints: i,
      dragElastic: r,
      dragMomentum: a
    };
  }
}
function ji(t) {
  let e = !0;
  return () => {
    if (e) {
      e = !1;
      return;
    }
    t();
  };
}
function up(t, e, n) {
  const s = _o(t, ji(n)), o = _o(e, ji(n));
  return () => {
    s(), o();
  };
}
function Wt(t, e, n) {
  return (e === !0 || e === t) && (n === null || n === t);
}
function hp(t, e = 10) {
  let n = null;
  return Math.abs(t.y) > e ? n = "y" : Math.abs(t.x) > e && (n = "x"), n;
}
class fp extends Ke {
  constructor(e) {
    super(e), this.removeGroupControls = Se, this.removeListeners = Se, this.controls = new dp(e);
  }
  mount() {
    const { dragControls: e } = this.node.getProps();
    e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Se;
  }
  update() {
    const { dragControls: e } = this.node.getProps(), { dragControls: n } = this.node.prevProps || {};
    e !== n && (this.removeGroupControls(), e && (this.removeGroupControls = e.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const Xn = (t) => (e, n) => {
  t && W.update(() => t(e, n), !1, !0);
};
class pp extends Ke {
  constructor() {
    super(...arguments), this.removePointerDownListener = Se;
  }
  onPointerDown(e) {
    this.session = new Ga(e, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: Ya(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: e, onPanStart: n, onPan: s, onPanEnd: o } = this.node.getProps();
    return {
      onSessionStart: Xn(e),
      onStart: Xn(n),
      onMove: Xn(s),
      onEnd: (i, r) => {
        delete this.session, o && W.postRender(() => o(i, r));
      }
    };
  }
  mount() {
    this.removePointerDownListener = Ft(this.node.current, "pointerdown", (e) => this.onPointerDown(e));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let Zn = !1;
class mp extends $l {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: s, layoutId: o } = this.props, { projection: i } = e;
    i && (n.group && n.group.add(i), s && s.register && o && s.register(i), Zn && i.root.didUpdate(), i.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), i.setOptions({
      ...i.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), tn.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(e) {
    const { layoutDependency: n, visualElement: s, drag: o, isPresent: i } = this.props, { projection: r } = s;
    return r && (r.isPresent = i, e.layoutDependency !== n && r.setOptions({
      ...r.options,
      layoutDependency: n
    }), Zn = !0, o || e.layoutDependency !== n || n === void 0 || e.isPresent !== i ? r.willUpdate() : this.safeToRemove(), e.isPresent !== i && (i ? r.promote() : r.relegate() || W.postRender(() => {
      const a = r.getStack();
      (!a || !a.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: e, layoutAnchor: n } = this.props, { projection: s } = e;
    s && (s.options.layoutAnchor = n, s.root.didUpdate(), co.postRender(() => {
      !s.currentAnimation && s.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: s } = this.props, { projection: o } = e;
    Zn = !0, o && (o.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(o), s && s.deregister && s.deregister(o));
  }
  safeToRemove() {
    const { safeToRemove: e } = this.props;
    e && e();
  }
  render() {
    return null;
  }
}
function Xa(t) {
  const [e, n] = Ia(), s = Z(Hs);
  return p(mp, { ...t, layoutGroup: s, switchLayoutGroup: Z(Wa), isPresent: e, safeToRemove: n });
}
const gp = {
  pan: {
    Feature: pp
  },
  drag: {
    Feature: fp,
    ProjectionNode: za,
    MeasureLayout: Xa
  }
};
function Oi(t, e, n) {
  const { props: s } = t;
  t.animationState && s.whileHover && t.animationState.setActive("whileHover", n === "Start");
  const o = "onHover" + n, i = s[o];
  i && W.postRender(() => i(e, jt(e)));
}
class yp extends Ke {
  mount() {
    const { current: e } = this.node;
    e && (this.unmount = zu(e, (n, s) => (Oi(this.node, s, "Start"), (o) => Oi(this.node, o, "End"))));
  }
  unmount() {
  }
}
class vp extends Ke {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let e = !1;
    try {
      e = this.node.current.matches(":focus-visible");
    } catch {
      e = !0;
    }
    !e || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = Rt(Lt(this.node.current, "focus", () => this.onFocus()), Lt(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Ui(t, e, n) {
  const { props: s } = t;
  if (t.current instanceof HTMLButtonElement && t.current.disabled)
    return;
  t.animationState && s.whileTap && t.animationState.setActive("whileTap", n === "Start");
  const o = "onTap" + (n === "End" ? "" : n), i = s[o];
  i && W.postRender(() => i(e, jt(e)));
}
class $p extends Ke {
  mount() {
    const { current: e } = this.node;
    if (!e)
      return;
    const { globalTapTarget: n, propagate: s } = this.node.props;
    this.unmount = Hu(e, (o, i) => (Ui(this.node, i, "Start"), (r, { success: a }) => Ui(this.node, r, a ? "End" : "Cancel")), {
      useGlobalTarget: n,
      stopPropagation: s?.tap === !1
    });
  }
  unmount() {
  }
}
const Ds = /* @__PURE__ */ new WeakMap(), Jn = /* @__PURE__ */ new WeakMap(), wp = (t) => {
  const e = Ds.get(t.target);
  e && e(t);
}, xp = (t) => {
  t.forEach(wp);
};
function Sp({ root: t, ...e }) {
  const n = t || document;
  Jn.has(n) || Jn.set(n, {});
  const s = Jn.get(n), o = JSON.stringify(e);
  return s[o] || (s[o] = new IntersectionObserver(xp, { root: t, ...e })), s[o];
}
function bp(t, e, n) {
  const s = Sp(e);
  return Ds.set(t, n), s.observe(t), () => {
    Ds.delete(t), s.unobserve(t);
  };
}
const Cp = {
  some: 0,
  all: 1
};
class Tp extends Ke {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.stopObserver?.();
    const { viewport: e = {} } = this.node.getProps(), { root: n, margin: s, amount: o = "some", once: i } = e, r = {
      root: n ? n.current : void 0,
      rootMargin: s,
      threshold: typeof o == "number" ? o : Cp[o]
    }, a = (l) => {
      const { isIntersecting: c } = l;
      if (this.isInView === c || (this.isInView = c, i && !c && this.hasEnteredView))
        return;
      c && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", c);
      const { onViewportEnter: d, onViewportLeave: u } = this.node.getProps(), h = c ? d : u;
      h && h(l);
    };
    this.stopObserver = bp(this.node.current, r, a);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: e, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(kp(e, n)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function kp({ viewport: t = {} }, { viewport: e = {} } = {}) {
  return (n) => t[n] !== e[n];
}
const Fp = {
  inView: {
    Feature: Tp
  },
  tap: {
    Feature: $p
  },
  focus: {
    Feature: vp
  },
  hover: {
    Feature: yp
  }
}, Pp = {
  layout: {
    ProjectionNode: za,
    MeasureLayout: Xa
  }
}, Np = {
  ...Jf,
  ...Fp,
  ...gp,
  ...Pp
}, Za = /* @__PURE__ */ Yf(Np, Gf), Ap = {
  scale: {
    hover: { scale: 1.2 },
    tap: { scale: 0.9 }
  },
  rotate: {
    hover: { rotate: 90 },
    tap: { scale: 0.9, rotate: 90 }
  },
  shake: {
    hover: { x: [0, -3, 3, -3, 3, 0], transition: { duration: 0.4 } },
    tap: { scale: 0.9 }
  },
  wiggle: {
    hover: { rotate: [0, -10, 10, -10, 10, 0], transition: { duration: 0.4 } },
    tap: { scale: 0.9 }
  },
  spin: {
    hover: { rotate: 360, transition: { duration: 0.8, ease: "linear", repeat: 1 / 0 } },
    tap: { scale: 0.9 }
  },
  bounce: {
    hover: { y: [0, -5, 0], transition: { duration: 0.4, repeat: 1 / 0, repeatType: "reverse" } },
    tap: { scale: 0.9 }
  },
  slide: {
    hover: { x: 5 },
    tap: { scale: 0.9 }
  }
}, M = ({
  icon: t,
  size: e = 24,
  className: n = "",
  color: s,
  strokeWidth: o,
  animation: i = "scale",
  ...r
}) => /* @__PURE__ */ p(
  Za.div,
  {
    whileHover: "hover",
    whileTap: "tap",
    variants: Ap[i],
    style: { display: "inline-flex", alignItems: "center", justifyContent: "center" },
    ...r,
    children: /* @__PURE__ */ p(t, { size: e, className: n, color: s, strokeWidth: o })
  }
), Ja = we(void 0), Ep = ({
  children: t,
  filesData: e,
  onError: n
}) => {
  const [s, o] = A(e);
  B(() => {
    o(e);
  }, [e]);
  const i = (r) => r.isDirectory ? s.filter(
    (a) => a.path === `${r.path}/${a.name}`
  ) : [];
  return /* @__PURE__ */ p(Ja.Provider, { value: { files: s, setFiles: o, getChildren: i, onError: n }, children: t });
}, Tn = () => {
  const t = Z(Ja);
  if (!t)
    throw new Error("useFiles must be used within a FilesProvider");
  return t;
}, Mp = (t, e = "name", n = "asc") => {
  const s = t.filter((l) => l.isDirectory), o = t.filter((l) => !l.isDirectory), i = (l, c) => {
    let d = 0;
    switch (e) {
      case "name":
        d = l.name.localeCompare(c.name);
        break;
      case "size":
        d = (l.size || 0) - (c.size || 0);
        break;
      case "modified":
        d = (l.updatedAt ? new Date(l.updatedAt).getTime() : 0) - (c.updatedAt ? new Date(c.updatedAt).getTime() : 0);
        break;
      default:
        d = l.name.localeCompare(c.name);
    }
    return n === "asc" ? d : -d;
  }, r = [...s].sort(i), a = [...o].sort(i);
  return [...r, ...a];
}, Qa = we(
  void 0
), Dp = ({
  children: t,
  initialPath: e,
  onFolderChange: n
}) => {
  const { files: s } = Tn(), o = U(!1), [i, r] = A(""), [a, l] = A({
    key: "name",
    direction: "asc"
  }), [c, d] = A(null), [u, h] = A(null), g = $e(() => {
    if (!Array.isArray(s)) return [];
    const m = s.filter(
      ($) => $.path === `${i}/${$.name}`
    ), v = Mp(m, a.key, a.direction).map(($) => ({
      ...$,
      isEditing: $._id === c
    }));
    return u ? [{ ...u, isEditing: !0 }, ...v] : v;
  }, [s, i, a, c, u]), f = $e(() => Array.isArray(s) ? s.find((m) => m.path === i) ?? null : null, [s, i]);
  return B(() => {
    if (!o.current && Array.isArray(s) && s.length > 0) {
      const m = s.some(
        (y) => y.isDirectory && y.path === e
      ) ? e : "";
      r(m), o.current = !0;
    }
  }, [s, e]), B(() => {
    d(null), h(null);
  }, [i]), /* @__PURE__ */ p(
    Qa.Provider,
    {
      value: {
        currentPath: i,
        setCurrentPath: r,
        currentFolder: f,
        currentPathFiles: g,
        sortConfig: a,
        setSortConfig: l,
        onFolderChange: n,
        editingFileId: c,
        setEditingFileId: d,
        tempNewFolder: u,
        setTempNewFolder: h
      },
      children: t
    }
  );
}, be = () => {
  const t = Z(Qa);
  if (!t)
    throw new Error(
      "useFileNavigation must be used within a FileNavigationProvider"
    );
  return t;
}, et = (t, e, ...n) => {
  try {
    if (typeof t == "function")
      return t(...n);
    throw new Error(
      `<FileManager /> Missing prop: Callback function "${e}" is required.`
    );
  } catch (s) {
    console.error(s.message);
  }
}, el = we(void 0), Lp = ({
  children: t,
  onDownload: e,
  onSelectionChange: n
}) => {
  const [s, o] = A([]);
  B(() => {
    n?.(s);
  }, [s]);
  const i = () => {
    et(e, "onDownload", s);
  };
  return /* @__PURE__ */ p(
    el.Provider,
    {
      value: { selectedFiles: s, setSelectedFiles: o, handleDownload: i },
      children: t
    }
  );
}, Ce = () => {
  const t = Z(el);
  if (!t)
    throw new Error("useSelection must be used within a SelectionProvider");
  return t;
}, tl = we(void 0), Vp = ({
  children: t,
  onPaste: e,
  onCut: n,
  onCopy: s
}) => {
  const [o, i] = A(null), { selectedFiles: r, setSelectedFiles: a } = Ce(), l = (d) => {
    i({
      files: r,
      isMoving: d
    }), d ? n && n(r) : s && s(r);
  }, c = (d) => {
    if (!(d && !d.isDirectory) && o) {
      const u = o.files, h = o.isMoving ? "move" : "copy";
      et(
        e,
        "onPaste",
        u,
        d,
        h
      ), o.isMoving && i(null), a([]);
    }
  };
  return /* @__PURE__ */ p(
    tl.Provider,
    {
      value: { clipBoard: o, setClipBoard: i, handleCutCopy: l, handlePasting: c },
      children: t
    }
  );
}, kn = () => {
  const t = Z(tl);
  if (!t)
    throw new Error("useClipBoard must be used within a ClipBoardProvider");
  return t;
}, nl = we(void 0), Rp = ({ children: t, layout: e }) => {
  const [n, s] = A(
    () => o(e)
  );
  function o(i) {
    return ["list", "grid"].includes(i) ? i : "grid";
  }
  return /* @__PURE__ */ p(nl.Provider, { value: { activeLayout: n, setActiveLayout: s }, children: t });
}, tt = () => {
  const t = Z(nl);
  if (!t)
    throw new Error("useLayout must be used within a LayoutProvider");
  return t;
}, R = (t) => typeof t == "string", bt = () => {
  let t, e;
  const n = new Promise((s, o) => {
    t = s, e = o;
  });
  return n.resolve = t, n.reject = e, n;
}, Bi = (t) => t == null ? "" : "" + t, zp = (t, e, n) => {
  t.forEach((s) => {
    e[s] && (n[s] = e[s]);
  });
}, Ip = /###/g, Hi = (t) => t && t.indexOf("###") > -1 ? t.replace(Ip, ".") : t, Ki = (t) => !t || R(t), Pt = (t, e, n) => {
  const s = R(e) ? e.split(".") : e;
  let o = 0;
  for (; o < s.length - 1; ) {
    if (Ki(t)) return {};
    const i = Hi(s[o]);
    !t[i] && n && (t[i] = new n()), Object.prototype.hasOwnProperty.call(t, i) ? t = t[i] : t = {}, ++o;
  }
  return Ki(t) ? {} : {
    obj: t,
    k: Hi(s[o])
  };
}, Wi = (t, e, n) => {
  const {
    obj: s,
    k: o
  } = Pt(t, e, Object);
  if (s !== void 0 || e.length === 1) {
    s[o] = n;
    return;
  }
  let i = e[e.length - 1], r = e.slice(0, e.length - 1), a = Pt(t, r, Object);
  for (; a.obj === void 0 && r.length; )
    i = `${r[r.length - 1]}.${i}`, r = r.slice(0, r.length - 1), a = Pt(t, r, Object), a?.obj && typeof a.obj[`${a.k}.${i}`] < "u" && (a.obj = void 0);
  a.obj[`${a.k}.${i}`] = n;
}, jp = (t, e, n, s) => {
  const {
    obj: o,
    k: i
  } = Pt(t, e, Object);
  o[i] = o[i] || [], o[i].push(n);
}, mn = (t, e) => {
  const {
    obj: n,
    k: s
  } = Pt(t, e);
  if (n && Object.prototype.hasOwnProperty.call(n, s))
    return n[s];
}, Op = (t, e, n) => {
  const s = mn(t, n);
  return s !== void 0 ? s : mn(e, n);
}, sl = (t, e, n) => {
  for (const s in e)
    s !== "__proto__" && s !== "constructor" && (s in t ? R(t[s]) || t[s] instanceof String || R(e[s]) || e[s] instanceof String ? n && (t[s] = e[s]) : sl(t[s], e[s], n) : t[s] = e[s]);
  return t;
}, Ge = (t) => t.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&");
var Up = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "/": "&#x2F;"
};
const Bp = (t) => R(t) ? t.replace(/[&<>"'\/]/g, (e) => Up[e]) : t;
class Hp {
  constructor(e) {
    this.capacity = e, this.regExpMap = /* @__PURE__ */ new Map(), this.regExpQueue = [];
  }
  getRegExp(e) {
    const n = this.regExpMap.get(e);
    if (n !== void 0)
      return n;
    const s = new RegExp(e);
    return this.regExpQueue.length === this.capacity && this.regExpMap.delete(this.regExpQueue.shift()), this.regExpMap.set(e, s), this.regExpQueue.push(e), s;
  }
}
const Kp = [" ", ",", "?", "!", ";"], Wp = new Hp(20), _p = (t, e, n) => {
  e = e || "", n = n || "";
  const s = Kp.filter((r) => e.indexOf(r) < 0 && n.indexOf(r) < 0);
  if (s.length === 0) return !0;
  const o = Wp.getRegExp(`(${s.map((r) => r === "?" ? "\\?" : r).join("|")})`);
  let i = !o.test(t);
  if (!i) {
    const r = t.indexOf(n);
    r > 0 && !o.test(t.substring(0, r)) && (i = !0);
  }
  return i;
}, Ls = (t, e, n = ".") => {
  if (!t) return;
  if (t[e])
    return Object.prototype.hasOwnProperty.call(t, e) ? t[e] : void 0;
  const s = e.split(n);
  let o = t;
  for (let i = 0; i < s.length; ) {
    if (!o || typeof o != "object")
      return;
    let r, a = "";
    for (let l = i; l < s.length; ++l)
      if (l !== i && (a += n), a += s[l], r = o[a], r !== void 0) {
        if (["string", "number", "boolean"].indexOf(typeof r) > -1 && l < s.length - 1)
          continue;
        i += l - i + 1;
        break;
      }
    o = r;
  }
  return o;
}, Vt = (t) => t?.replace(/_/g, "-"), Yp = {
  type: "logger",
  log(t) {
    this.output("log", t);
  },
  warn(t) {
    this.output("warn", t);
  },
  error(t) {
    this.output("error", t);
  },
  output(t, e) {
    console?.[t]?.apply?.(console, e);
  }
};
class gn {
  constructor(e, n = {}) {
    this.init(e, n);
  }
  init(e, n = {}) {
    this.prefix = n.prefix || "i18next:", this.logger = e || Yp, this.options = n, this.debug = n.debug;
  }
  log(...e) {
    return this.forward(e, "log", "", !0);
  }
  warn(...e) {
    return this.forward(e, "warn", "", !0);
  }
  error(...e) {
    return this.forward(e, "error", "");
  }
  deprecate(...e) {
    return this.forward(e, "warn", "WARNING DEPRECATED: ", !0);
  }
  forward(e, n, s, o) {
    return o && !this.debug ? null : (R(e[0]) && (e[0] = `${s}${this.prefix} ${e[0]}`), this.logger[n](e));
  }
  create(e) {
    return new gn(this.logger, {
      prefix: `${this.prefix}:${e}:`,
      ...this.options
    });
  }
  clone(e) {
    return e = e || this.options, e.prefix = e.prefix || this.prefix, new gn(this.logger, e);
  }
}
var Ee = new gn();
class Fn {
  constructor() {
    this.observers = {};
  }
  on(e, n) {
    return e.split(" ").forEach((s) => {
      this.observers[s] || (this.observers[s] = /* @__PURE__ */ new Map());
      const o = this.observers[s].get(n) || 0;
      this.observers[s].set(n, o + 1);
    }), this;
  }
  off(e, n) {
    if (this.observers[e]) {
      if (!n) {
        delete this.observers[e];
        return;
      }
      this.observers[e].delete(n);
    }
  }
  emit(e, ...n) {
    this.observers[e] && Array.from(this.observers[e].entries()).forEach(([o, i]) => {
      for (let r = 0; r < i; r++)
        o(...n);
    }), this.observers["*"] && Array.from(this.observers["*"].entries()).forEach(([o, i]) => {
      for (let r = 0; r < i; r++)
        o.apply(o, [e, ...n]);
    });
  }
}
class _i extends Fn {
  constructor(e, n = {
    ns: ["translation"],
    defaultNS: "translation"
  }) {
    super(), this.data = e || {}, this.options = n, this.options.keySeparator === void 0 && (this.options.keySeparator = "."), this.options.ignoreJSONStructure === void 0 && (this.options.ignoreJSONStructure = !0);
  }
  addNamespaces(e) {
    this.options.ns.indexOf(e) < 0 && this.options.ns.push(e);
  }
  removeNamespaces(e) {
    const n = this.options.ns.indexOf(e);
    n > -1 && this.options.ns.splice(n, 1);
  }
  getResource(e, n, s, o = {}) {
    const i = o.keySeparator !== void 0 ? o.keySeparator : this.options.keySeparator, r = o.ignoreJSONStructure !== void 0 ? o.ignoreJSONStructure : this.options.ignoreJSONStructure;
    let a;
    e.indexOf(".") > -1 ? a = e.split(".") : (a = [e, n], s && (Array.isArray(s) ? a.push(...s) : R(s) && i ? a.push(...s.split(i)) : a.push(s)));
    const l = mn(this.data, a);
    return !l && !n && !s && e.indexOf(".") > -1 && (e = a[0], n = a[1], s = a.slice(2).join(".")), l || !r || !R(s) ? l : Ls(this.data?.[e]?.[n], s, i);
  }
  addResource(e, n, s, o, i = {
    silent: !1
  }) {
    const r = i.keySeparator !== void 0 ? i.keySeparator : this.options.keySeparator;
    let a = [e, n];
    s && (a = a.concat(r ? s.split(r) : s)), e.indexOf(".") > -1 && (a = e.split("."), o = n, n = a[1]), this.addNamespaces(n), Wi(this.data, a, o), i.silent || this.emit("added", e, n, s, o);
  }
  addResources(e, n, s, o = {
    silent: !1
  }) {
    for (const i in s)
      (R(s[i]) || Array.isArray(s[i])) && this.addResource(e, n, i, s[i], {
        silent: !0
      });
    o.silent || this.emit("added", e, n, s);
  }
  addResourceBundle(e, n, s, o, i, r = {
    silent: !1,
    skipCopy: !1
  }) {
    let a = [e, n];
    e.indexOf(".") > -1 && (a = e.split("."), o = s, s = n, n = a[1]), this.addNamespaces(n);
    let l = mn(this.data, a) || {};
    r.skipCopy || (s = JSON.parse(JSON.stringify(s))), o ? sl(l, s, i) : l = {
      ...l,
      ...s
    }, Wi(this.data, a, l), r.silent || this.emit("added", e, n, s);
  }
  removeResourceBundle(e, n) {
    this.hasResourceBundle(e, n) && delete this.data[e][n], this.removeNamespaces(n), this.emit("removed", e, n);
  }
  hasResourceBundle(e, n) {
    return this.getResource(e, n) !== void 0;
  }
  getResourceBundle(e, n) {
    return n || (n = this.options.defaultNS), this.getResource(e, n);
  }
  getDataByLanguage(e) {
    return this.data[e];
  }
  hasLanguageSomeTranslations(e) {
    const n = this.getDataByLanguage(e);
    return !!(n && Object.keys(n) || []).find((o) => n[o] && Object.keys(n[o]).length > 0);
  }
  toJSON() {
    return this.data;
  }
}
var ol = {
  processors: {},
  addPostProcessor(t) {
    this.processors[t.name] = t;
  },
  handle(t, e, n, s, o) {
    return t.forEach((i) => {
      e = this.processors[i]?.process(e, n, s, o) ?? e;
    }), e;
  }
};
const il = /* @__PURE__ */ Symbol("i18next/PATH_KEY");
function Gp() {
  const t = [], e = /* @__PURE__ */ Object.create(null);
  let n;
  return e.get = (s, o) => (n?.revoke?.(), o === il ? t : (t.push(o), n = Proxy.revocable(s, e), n.proxy)), Proxy.revocable(/* @__PURE__ */ Object.create(null), e).proxy;
}
function dt(t, e) {
  const {
    [il]: n
  } = t(Gp()), s = e?.keySeparator ?? ".", o = e?.nsSeparator ?? ":";
  if (n.length > 1 && o) {
    const i = e?.ns, r = Array.isArray(i) ? i : null;
    if (r && r.length > 1 && r.slice(1).includes(n[0]))
      return `${n[0]}${o}${n.slice(1).join(s)}`;
  }
  return n.join(s);
}
const Yi = {}, Qn = (t) => !R(t) && typeof t != "boolean" && typeof t != "number";
class yn extends Fn {
  constructor(e, n = {}) {
    super(), zp(["resourceStore", "languageUtils", "pluralResolver", "interpolator", "backendConnector", "i18nFormat", "utils"], e, this), this.options = n, this.options.keySeparator === void 0 && (this.options.keySeparator = "."), this.logger = Ee.create("translator");
  }
  changeLanguage(e) {
    e && (this.language = e);
  }
  exists(e, n = {
    interpolation: {}
  }) {
    const s = {
      ...n
    };
    if (e == null) return !1;
    const o = this.resolve(e, s);
    if (o?.res === void 0) return !1;
    const i = Qn(o.res);
    return !(s.returnObjects === !1 && i);
  }
  extractFromKey(e, n) {
    let s = n.nsSeparator !== void 0 ? n.nsSeparator : this.options.nsSeparator;
    s === void 0 && (s = ":");
    const o = n.keySeparator !== void 0 ? n.keySeparator : this.options.keySeparator;
    let i = n.ns || this.options.defaultNS || [];
    const r = s && e.indexOf(s) > -1, a = !this.options.userDefinedKeySeparator && !n.keySeparator && !this.options.userDefinedNsSeparator && !n.nsSeparator && !_p(e, s, o);
    if (r && !a) {
      const l = e.match(this.interpolator.nestingRegexp);
      if (l && l.length > 0)
        return {
          key: e,
          namespaces: R(i) ? [i] : i
        };
      const c = e.split(s);
      (s !== o || s === o && this.options.ns.indexOf(c[0]) > -1) && (i = c.shift()), e = c.join(o);
    }
    return {
      key: e,
      namespaces: R(i) ? [i] : i
    };
  }
  translate(e, n, s) {
    let o = typeof n == "object" ? {
      ...n
    } : n;
    if (typeof o != "object" && this.options.overloadTranslationOptionHandler && (o = this.options.overloadTranslationOptionHandler(arguments)), typeof o == "object" && (o = {
      ...o
    }), o || (o = {}), e == null) return "";
    typeof e == "function" && (e = dt(e, {
      ...this.options,
      ...o
    })), Array.isArray(e) || (e = [String(e)]), e = e.map((V) => typeof V == "function" ? dt(V, {
      ...this.options,
      ...o
    }) : String(V));
    const i = o.returnDetails !== void 0 ? o.returnDetails : this.options.returnDetails, r = o.keySeparator !== void 0 ? o.keySeparator : this.options.keySeparator, {
      key: a,
      namespaces: l
    } = this.extractFromKey(e[e.length - 1], o), c = l[l.length - 1];
    let d = o.nsSeparator !== void 0 ? o.nsSeparator : this.options.nsSeparator;
    d === void 0 && (d = ":");
    const u = o.lng || this.language, h = o.appendNamespaceToCIMode || this.options.appendNamespaceToCIMode;
    if (u?.toLowerCase() === "cimode")
      return h ? i ? {
        res: `${c}${d}${a}`,
        usedKey: a,
        exactUsedKey: a,
        usedLng: u,
        usedNS: c,
        usedParams: this.getUsedParamsDetails(o)
      } : `${c}${d}${a}` : i ? {
        res: a,
        usedKey: a,
        exactUsedKey: a,
        usedLng: u,
        usedNS: c,
        usedParams: this.getUsedParamsDetails(o)
      } : a;
    const g = this.resolve(e, o);
    let f = g?.res;
    const m = g?.usedKey || a, y = g?.exactUsedKey || a, v = ["[object Number]", "[object Function]", "[object RegExp]"], $ = o.joinArrays !== void 0 ? o.joinArrays : this.options.joinArrays, x = !this.i18nFormat || this.i18nFormat.handleAsObject, S = o.count !== void 0 && !R(o.count), k = yn.hasDefaultValue(o), F = S ? this.pluralResolver.getSuffix(u, o.count, o) : "", P = o.ordinal && S ? this.pluralResolver.getSuffix(u, o.count, {
      ordinal: !1
    }) : "", w = S && !o.ordinal && o.count === 0, b = w && o[`defaultValue${this.options.pluralSeparator}zero`] || o[`defaultValue${F}`] || o[`defaultValue${P}`] || o.defaultValue;
    let C = f;
    x && !f && k && (C = b);
    const T = Qn(C), L = Object.prototype.toString.apply(C);
    if (x && C && T && v.indexOf(L) < 0 && !(R($) && Array.isArray(C))) {
      if (!o.returnObjects && !this.options.returnObjects) {
        this.options.returnedObjectHandler || this.logger.warn("accessing an object - but returnObjects options is not enabled!");
        const V = this.options.returnedObjectHandler ? this.options.returnedObjectHandler(m, C, {
          ...o,
          ns: l
        }) : `key '${a} (${this.language})' returned an object instead of string.`;
        return i ? (g.res = V, g.usedParams = this.getUsedParamsDetails(o), g) : V;
      }
      if (r) {
        const V = Array.isArray(C), I = V ? [] : {}, O = V ? y : m;
        for (const D in C)
          if (Object.prototype.hasOwnProperty.call(C, D)) {
            const Y = `${O}${r}${D}`;
            k && !f ? I[D] = this.translate(Y, {
              ...o,
              defaultValue: Qn(b) ? b[D] : void 0,
              joinArrays: !1,
              ns: l
            }) : I[D] = this.translate(Y, {
              ...o,
              joinArrays: !1,
              ns: l
            }), I[D] === Y && (I[D] = C[D]);
          }
        f = I;
      }
    } else if (x && R($) && Array.isArray(f))
      f = f.join($), f && (f = this.extendTranslation(f, e, o, s));
    else {
      let V = !1, I = !1;
      !this.isValidLookup(f) && k && (V = !0, f = b), this.isValidLookup(f) || (I = !0, f = a);
      const D = (o.missingKeyNoValueFallbackToKey || this.options.missingKeyNoValueFallbackToKey) && I ? void 0 : f, Y = k && b !== f && this.options.updateMissing;
      if (I || V || Y) {
        if (this.logger.log(Y ? "updateKey" : "missingKey", u, c, a, Y ? b : f), r) {
          const _ = this.resolve(a, {
            ...o,
            keySeparator: !1
          });
          _ && _.res && this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.");
        }
        let H = [];
        const G = this.languageUtils.getFallbackCodes(this.options.fallbackLng, o.lng || this.language);
        if (this.options.saveMissingTo === "fallback" && G && G[0])
          for (let _ = 0; _ < G.length; _++)
            H.push(G[_]);
        else this.options.saveMissingTo === "all" ? H = this.languageUtils.toResolveHierarchy(o.lng || this.language) : H.push(o.lng || this.language);
        const ne = (_, ce, ye) => {
          const Ve = k && ye !== f ? ye : D;
          this.options.missingKeyHandler ? this.options.missingKeyHandler(_, c, ce, Ve, Y, o) : this.backendConnector?.saveMissing && this.backendConnector.saveMissing(_, c, ce, Ve, Y, o), this.emit("missingKey", _, c, ce, f);
        };
        this.options.saveMissing && (this.options.saveMissingPlurals && S ? H.forEach((_) => {
          const ce = this.pluralResolver.getSuffixes(_, o);
          w && o[`defaultValue${this.options.pluralSeparator}zero`] && ce.indexOf(`${this.options.pluralSeparator}zero`) < 0 && ce.push(`${this.options.pluralSeparator}zero`), ce.forEach((ye) => {
            ne([_], a + ye, o[`defaultValue${ye}`] || b);
          });
        }) : ne(H, a, b));
      }
      f = this.extendTranslation(f, e, o, g, s), I && f === a && this.options.appendNamespaceToMissingKey && (f = `${c}${d}${a}`), (I || V) && this.options.parseMissingKeyHandler && (f = this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey ? `${c}${d}${a}` : a, V ? f : void 0, o));
    }
    return i ? (g.res = f, g.usedParams = this.getUsedParamsDetails(o), g) : f;
  }
  extendTranslation(e, n, s, o, i) {
    if (this.i18nFormat?.parse)
      e = this.i18nFormat.parse(e, {
        ...this.options.interpolation.defaultVariables,
        ...s
      }, s.lng || this.language || o.usedLng, o.usedNS, o.usedKey, {
        resolved: o
      });
    else if (!s.skipInterpolation) {
      s.interpolation && this.interpolator.init({
        ...s,
        interpolation: {
          ...this.options.interpolation,
          ...s.interpolation
        }
      });
      const l = R(e) && (s?.interpolation?.skipOnVariables !== void 0 ? s.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables);
      let c;
      if (l) {
        const u = e.match(this.interpolator.nestingRegexp);
        c = u && u.length;
      }
      let d = s.replace && !R(s.replace) ? s.replace : s;
      if (this.options.interpolation.defaultVariables && (d = {
        ...this.options.interpolation.defaultVariables,
        ...d
      }), e = this.interpolator.interpolate(e, d, s.lng || this.language || o.usedLng, s), l) {
        const u = e.match(this.interpolator.nestingRegexp), h = u && u.length;
        c < h && (s.nest = !1);
      }
      !s.lng && o && o.res && (s.lng = this.language || o.usedLng), s.nest !== !1 && (e = this.interpolator.nest(e, (...u) => i?.[0] === u[0] && !s.context ? (this.logger.warn(`It seems you are nesting recursively key: ${u[0]} in key: ${n[0]}`), null) : this.translate(...u, n), s)), s.interpolation && this.interpolator.reset();
    }
    const r = s.postProcess || this.options.postProcess, a = R(r) ? [r] : r;
    return e != null && a?.length && s.applyPostProcessor !== !1 && (e = ol.handle(a, e, n, this.options && this.options.postProcessPassResolved ? {
      i18nResolved: {
        ...o,
        usedParams: this.getUsedParamsDetails(s)
      },
      ...s
    } : s, this)), e;
  }
  resolve(e, n = {}) {
    let s, o, i, r, a;
    return R(e) && (e = [e]), Array.isArray(e) && (e = e.map((l) => typeof l == "function" ? dt(l, {
      ...this.options,
      ...n
    }) : l)), e.forEach((l) => {
      if (this.isValidLookup(s)) return;
      const c = this.extractFromKey(l, n), d = c.key;
      o = d;
      let u = c.namespaces;
      this.options.fallbackNS && (u = u.concat(this.options.fallbackNS));
      const h = n.count !== void 0 && !R(n.count), g = h && !n.ordinal && n.count === 0, f = n.context !== void 0 && (R(n.context) || typeof n.context == "number") && n.context !== "", m = n.lngs ? n.lngs : this.languageUtils.toResolveHierarchy(n.lng || this.language, n.fallbackLng);
      u.forEach((y) => {
        this.isValidLookup(s) || (a = y, !Yi[`${m[0]}-${y}`] && this.utils?.hasLoadedNamespace && !this.utils?.hasLoadedNamespace(a) && (Yi[`${m[0]}-${y}`] = !0, this.logger.warn(`key "${o}" for languages "${m.join(", ")}" won't get resolved as namespace "${a}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")), m.forEach((v) => {
          if (this.isValidLookup(s)) return;
          r = v;
          const $ = [d];
          if (this.i18nFormat?.addLookupKeys)
            this.i18nFormat.addLookupKeys($, d, v, y, n);
          else {
            let S;
            h && (S = this.pluralResolver.getSuffix(v, n.count, n));
            const k = `${this.options.pluralSeparator}zero`, F = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
            if (h && (n.ordinal && S.indexOf(F) === 0 && $.push(d + S.replace(F, this.options.pluralSeparator)), $.push(d + S), g && $.push(d + k)), f) {
              const P = `${d}${this.options.contextSeparator || "_"}${n.context}`;
              $.push(P), h && (n.ordinal && S.indexOf(F) === 0 && $.push(P + S.replace(F, this.options.pluralSeparator)), $.push(P + S), g && $.push(P + k));
            }
          }
          let x;
          for (; x = $.pop(); )
            this.isValidLookup(s) || (i = x, s = this.getResource(v, y, x, n));
        }));
      });
    }), {
      res: s,
      usedKey: o,
      exactUsedKey: i,
      usedLng: r,
      usedNS: a
    };
  }
  isValidLookup(e) {
    return e !== void 0 && !(!this.options.returnNull && e === null) && !(!this.options.returnEmptyString && e === "");
  }
  getResource(e, n, s, o = {}) {
    return this.i18nFormat?.getResource ? this.i18nFormat.getResource(e, n, s, o) : this.resourceStore.getResource(e, n, s, o);
  }
  getUsedParamsDetails(e = {}) {
    const n = ["defaultValue", "ordinal", "context", "replace", "lng", "lngs", "fallbackLng", "ns", "keySeparator", "nsSeparator", "returnObjects", "returnDetails", "joinArrays", "postProcess", "interpolation"], s = e.replace && !R(e.replace);
    let o = s ? e.replace : e;
    if (s && typeof e.count < "u" && (o.count = e.count), this.options.interpolation.defaultVariables && (o = {
      ...this.options.interpolation.defaultVariables,
      ...o
    }), !s) {
      o = {
        ...o
      };
      for (const i of n)
        delete o[i];
    }
    return o;
  }
  static hasDefaultValue(e) {
    const n = "defaultValue";
    for (const s in e)
      if (Object.prototype.hasOwnProperty.call(e, s) && n === s.substring(0, n.length) && e[s] !== void 0)
        return !0;
    return !1;
  }
}
class Gi {
  constructor(e) {
    this.options = e, this.supportedLngs = this.options.supportedLngs || !1, this.logger = Ee.create("languageUtils");
  }
  getScriptPartFromCode(e) {
    if (e = Vt(e), !e || e.indexOf("-") < 0) return null;
    const n = e.split("-");
    return n.length === 2 || (n.pop(), n[n.length - 1].toLowerCase() === "x") ? null : this.formatLanguageCode(n.join("-"));
  }
  getLanguagePartFromCode(e) {
    if (e = Vt(e), !e || e.indexOf("-") < 0) return e;
    const n = e.split("-");
    return this.formatLanguageCode(n[0]);
  }
  formatLanguageCode(e) {
    if (R(e) && e.indexOf("-") > -1) {
      let n;
      try {
        n = Intl.getCanonicalLocales(e)[0];
      } catch {
      }
      return n && this.options.lowerCaseLng && (n = n.toLowerCase()), n || (this.options.lowerCaseLng ? e.toLowerCase() : e);
    }
    return this.options.cleanCode || this.options.lowerCaseLng ? e.toLowerCase() : e;
  }
  isSupportedCode(e) {
    return (this.options.load === "languageOnly" || this.options.nonExplicitSupportedLngs) && (e = this.getLanguagePartFromCode(e)), !this.supportedLngs || !this.supportedLngs.length || this.supportedLngs.indexOf(e) > -1;
  }
  getBestMatchFromCodes(e) {
    if (!e) return null;
    let n;
    return e.forEach((s) => {
      if (n) return;
      const o = this.formatLanguageCode(s);
      (!this.options.supportedLngs || this.isSupportedCode(o)) && (n = o);
    }), !n && this.options.supportedLngs && e.forEach((s) => {
      if (n) return;
      const o = this.getScriptPartFromCode(s);
      if (this.isSupportedCode(o)) return n = o;
      const i = this.getLanguagePartFromCode(s);
      if (this.isSupportedCode(i)) return n = i;
      n = this.options.supportedLngs.find((r) => {
        if (r === i) return r;
        if (!(r.indexOf("-") < 0 && i.indexOf("-") < 0) && (r.indexOf("-") > 0 && i.indexOf("-") < 0 && r.substring(0, r.indexOf("-")) === i || r.indexOf(i) === 0 && i.length > 1))
          return r;
      });
    }), n || (n = this.getFallbackCodes(this.options.fallbackLng)[0]), n;
  }
  getFallbackCodes(e, n) {
    if (!e) return [];
    if (typeof e == "function" && (e = e(n)), R(e) && (e = [e]), Array.isArray(e)) return e;
    if (!n) return e.default || [];
    let s = e[n];
    return s || (s = e[this.getScriptPartFromCode(n)]), s || (s = e[this.formatLanguageCode(n)]), s || (s = e[this.getLanguagePartFromCode(n)]), s || (s = e.default), s || [];
  }
  toResolveHierarchy(e, n) {
    const s = this.getFallbackCodes((n === !1 ? [] : n) || this.options.fallbackLng || [], e), o = [], i = (r) => {
      r && (this.isSupportedCode(r) ? o.push(r) : this.logger.warn(`rejecting language code not found in supportedLngs: ${r}`));
    };
    return R(e) && (e.indexOf("-") > -1 || e.indexOf("_") > -1) ? (this.options.load !== "languageOnly" && i(this.formatLanguageCode(e)), this.options.load !== "languageOnly" && this.options.load !== "currentOnly" && i(this.getScriptPartFromCode(e)), this.options.load !== "currentOnly" && i(this.getLanguagePartFromCode(e))) : R(e) && i(this.formatLanguageCode(e)), s.forEach((r) => {
      o.indexOf(r) < 0 && i(this.formatLanguageCode(r));
    }), o;
  }
}
const qi = {
  zero: 0,
  one: 1,
  two: 2,
  few: 3,
  many: 4,
  other: 5
}, Xi = {
  select: (t) => t === 1 ? "one" : "other",
  resolvedOptions: () => ({
    pluralCategories: ["one", "other"]
  })
};
class qp {
  constructor(e, n = {}) {
    this.languageUtils = e, this.options = n, this.logger = Ee.create("pluralResolver"), this.pluralRulesCache = {};
  }
  clearCache() {
    this.pluralRulesCache = {};
  }
  getRule(e, n = {}) {
    const s = Vt(e === "dev" ? "en" : e), o = n.ordinal ? "ordinal" : "cardinal", i = JSON.stringify({
      cleanedCode: s,
      type: o
    });
    if (i in this.pluralRulesCache)
      return this.pluralRulesCache[i];
    let r;
    try {
      r = new Intl.PluralRules(s, {
        type: o
      });
    } catch {
      if (typeof Intl > "u")
        return this.logger.error("No Intl support, please use an Intl polyfill!"), Xi;
      if (!e.match(/-|_/)) return Xi;
      const l = this.languageUtils.getLanguagePartFromCode(e);
      r = this.getRule(l, n);
    }
    return this.pluralRulesCache[i] = r, r;
  }
  needsPlural(e, n = {}) {
    let s = this.getRule(e, n);
    return s || (s = this.getRule("dev", n)), s?.resolvedOptions().pluralCategories.length > 1;
  }
  getPluralFormsOfKey(e, n, s = {}) {
    return this.getSuffixes(e, s).map((o) => `${n}${o}`);
  }
  getSuffixes(e, n = {}) {
    let s = this.getRule(e, n);
    return s || (s = this.getRule("dev", n)), s ? s.resolvedOptions().pluralCategories.sort((o, i) => qi[o] - qi[i]).map((o) => `${this.options.prepend}${n.ordinal ? `ordinal${this.options.prepend}` : ""}${o}`) : [];
  }
  getSuffix(e, n, s = {}) {
    const o = this.getRule(e, s);
    return o ? `${this.options.prepend}${s.ordinal ? `ordinal${this.options.prepend}` : ""}${o.select(n)}` : (this.logger.warn(`no plural rule found for: ${e}`), this.getSuffix("dev", n, s));
  }
}
const Zi = (t, e, n, s = ".", o = !0) => {
  let i = Op(t, e, n);
  return !i && o && R(n) && (i = Ls(t, n, s), i === void 0 && (i = Ls(e, n, s))), i;
}, es = (t) => t.replace(/\$/g, "$$$$");
class Ji {
  constructor(e = {}) {
    this.logger = Ee.create("interpolator"), this.options = e, this.format = e?.interpolation?.format || ((n) => n), this.init(e);
  }
  init(e = {}) {
    e.interpolation || (e.interpolation = {
      escapeValue: !0
    });
    const {
      escape: n,
      escapeValue: s,
      useRawValueToEscape: o,
      prefix: i,
      prefixEscaped: r,
      suffix: a,
      suffixEscaped: l,
      formatSeparator: c,
      unescapeSuffix: d,
      unescapePrefix: u,
      nestingPrefix: h,
      nestingPrefixEscaped: g,
      nestingSuffix: f,
      nestingSuffixEscaped: m,
      nestingOptionsSeparator: y,
      maxReplaces: v,
      alwaysFormat: $
    } = e.interpolation;
    this.escape = n !== void 0 ? n : Bp, this.escapeValue = s !== void 0 ? s : !0, this.useRawValueToEscape = o !== void 0 ? o : !1, this.prefix = i ? Ge(i) : r || "{{", this.suffix = a ? Ge(a) : l || "}}", this.formatSeparator = c || ",", this.unescapePrefix = d ? "" : u || "-", this.unescapeSuffix = this.unescapePrefix ? "" : d || "", this.nestingPrefix = h ? Ge(h) : g || Ge("$t("), this.nestingSuffix = f ? Ge(f) : m || Ge(")"), this.nestingOptionsSeparator = y || ",", this.maxReplaces = v || 1e3, this.alwaysFormat = $ !== void 0 ? $ : !1, this.resetRegExp();
  }
  reset() {
    this.options && this.init(this.options);
  }
  resetRegExp() {
    const e = (n, s) => n?.source === s ? (n.lastIndex = 0, n) : new RegExp(s, "g");
    this.regexp = e(this.regexp, `${this.prefix}(.+?)${this.suffix}`), this.regexpUnescape = e(this.regexpUnescape, `${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`), this.nestingRegexp = e(this.nestingRegexp, `${this.nestingPrefix}((?:[^()"']+|"[^"]*"|'[^']*'|\\((?:[^()]|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`);
  }
  interpolate(e, n, s, o) {
    let i, r, a;
    const l = this.options && this.options.interpolation && this.options.interpolation.defaultVariables || {}, c = (g) => {
      if (g.indexOf(this.formatSeparator) < 0) {
        const v = Zi(n, l, g, this.options.keySeparator, this.options.ignoreJSONStructure);
        return this.alwaysFormat ? this.format(v, void 0, s, {
          ...o,
          ...n,
          interpolationkey: g
        }) : v;
      }
      const f = g.split(this.formatSeparator), m = f.shift().trim(), y = f.join(this.formatSeparator).trim();
      return this.format(Zi(n, l, m, this.options.keySeparator, this.options.ignoreJSONStructure), y, s, {
        ...o,
        ...n,
        interpolationkey: m
      });
    };
    this.resetRegExp();
    const d = o?.missingInterpolationHandler || this.options.missingInterpolationHandler, u = o?.interpolation?.skipOnVariables !== void 0 ? o.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables;
    return [{
      regex: this.regexpUnescape,
      safeValue: (g) => es(g)
    }, {
      regex: this.regexp,
      safeValue: (g) => this.escapeValue ? es(this.escape(g)) : es(g)
    }].forEach((g) => {
      for (a = 0; i = g.regex.exec(e); ) {
        const f = i[1].trim();
        if (r = c(f), r === void 0)
          if (typeof d == "function") {
            const y = d(e, i, o);
            r = R(y) ? y : "";
          } else if (o && Object.prototype.hasOwnProperty.call(o, f))
            r = "";
          else if (u) {
            r = i[0];
            continue;
          } else
            this.logger.warn(`missed to pass in variable ${f} for interpolating ${e}`), r = "";
        else !R(r) && !this.useRawValueToEscape && (r = Bi(r));
        const m = g.safeValue(r);
        if (e = e.replace(i[0], m), u ? (g.regex.lastIndex += r.length, g.regex.lastIndex -= i[0].length) : g.regex.lastIndex = 0, a++, a >= this.maxReplaces)
          break;
      }
    }), e;
  }
  nest(e, n, s = {}) {
    let o, i, r;
    const a = (l, c) => {
      const d = this.nestingOptionsSeparator;
      if (l.indexOf(d) < 0) return l;
      const u = l.split(new RegExp(`${Ge(d)}[ ]*{`));
      let h = `{${u[1]}`;
      l = u[0], h = this.interpolate(h, r);
      const g = h.match(/'/g), f = h.match(/"/g);
      ((g?.length ?? 0) % 2 === 0 && !f || (f?.length ?? 0) % 2 !== 0) && (h = h.replace(/'/g, '"'));
      try {
        r = JSON.parse(h), c && (r = {
          ...c,
          ...r
        });
      } catch (m) {
        return this.logger.warn(`failed parsing options string in nesting for key ${l}`, m), `${l}${d}${h}`;
      }
      return r.defaultValue && r.defaultValue.indexOf(this.prefix) > -1 && delete r.defaultValue, l;
    };
    for (; o = this.nestingRegexp.exec(e); ) {
      let l = [];
      r = {
        ...s
      }, r = r.replace && !R(r.replace) ? r.replace : r, r.applyPostProcessor = !1, delete r.defaultValue;
      const c = /{.*}/.test(o[1]) ? o[1].lastIndexOf("}") + 1 : o[1].indexOf(this.formatSeparator);
      if (c !== -1 && (l = o[1].slice(c).split(this.formatSeparator).map((d) => d.trim()).filter(Boolean), o[1] = o[1].slice(0, c)), i = n(a.call(this, o[1].trim(), r), r), i && o[0] === e && !R(i)) return i;
      R(i) || (i = Bi(i)), i || (this.logger.warn(`missed to resolve ${o[1]} for nesting ${e}`), i = ""), l.length && (i = l.reduce((d, u) => this.format(d, u, s.lng, {
        ...s,
        interpolationkey: o[1].trim()
      }), i.trim())), e = e.replace(o[0], i), this.regexp.lastIndex = 0;
    }
    return e;
  }
}
const Xp = (t) => {
  let e = t.toLowerCase().trim();
  const n = {};
  if (t.indexOf("(") > -1) {
    const s = t.split("(");
    e = s[0].toLowerCase().trim();
    const o = s[1].substring(0, s[1].length - 1);
    e === "currency" && o.indexOf(":") < 0 ? n.currency || (n.currency = o.trim()) : e === "relativetime" && o.indexOf(":") < 0 ? n.range || (n.range = o.trim()) : o.split(";").forEach((r) => {
      if (r) {
        const [a, ...l] = r.split(":"), c = l.join(":").trim().replace(/^'+|'+$/g, ""), d = a.trim();
        n[d] || (n[d] = c), c === "false" && (n[d] = !1), c === "true" && (n[d] = !0), isNaN(c) || (n[d] = parseInt(c, 10));
      }
    });
  }
  return {
    formatName: e,
    formatOptions: n
  };
}, Qi = (t) => {
  const e = {};
  return (n, s, o) => {
    let i = o;
    o && o.interpolationkey && o.formatParams && o.formatParams[o.interpolationkey] && o[o.interpolationkey] && (i = {
      ...i,
      [o.interpolationkey]: void 0
    });
    const r = s + JSON.stringify(i);
    let a = e[r];
    return a || (a = t(Vt(s), o), e[r] = a), a(n);
  };
}, Zp = (t) => (e, n, s) => t(Vt(n), s)(e);
class Jp {
  constructor(e = {}) {
    this.logger = Ee.create("formatter"), this.options = e, this.init(e);
  }
  init(e, n = {
    interpolation: {}
  }) {
    this.formatSeparator = n.interpolation.formatSeparator || ",";
    const s = n.cacheInBuiltFormats ? Qi : Zp;
    this.formats = {
      number: s((o, i) => {
        const r = new Intl.NumberFormat(o, {
          ...i
        });
        return (a) => r.format(a);
      }),
      currency: s((o, i) => {
        const r = new Intl.NumberFormat(o, {
          ...i,
          style: "currency"
        });
        return (a) => r.format(a);
      }),
      datetime: s((o, i) => {
        const r = new Intl.DateTimeFormat(o, {
          ...i
        });
        return (a) => r.format(a);
      }),
      relativetime: s((o, i) => {
        const r = new Intl.RelativeTimeFormat(o, {
          ...i
        });
        return (a) => r.format(a, i.range || "day");
      }),
      list: s((o, i) => {
        const r = new Intl.ListFormat(o, {
          ...i
        });
        return (a) => r.format(a);
      })
    };
  }
  add(e, n) {
    this.formats[e.toLowerCase().trim()] = n;
  }
  addCached(e, n) {
    this.formats[e.toLowerCase().trim()] = Qi(n);
  }
  format(e, n, s, o = {}) {
    const i = n.split(this.formatSeparator);
    if (i.length > 1 && i[0].indexOf("(") > 1 && i[0].indexOf(")") < 0 && i.find((a) => a.indexOf(")") > -1)) {
      const a = i.findIndex((l) => l.indexOf(")") > -1);
      i[0] = [i[0], ...i.splice(1, a)].join(this.formatSeparator);
    }
    return i.reduce((a, l) => {
      const {
        formatName: c,
        formatOptions: d
      } = Xp(l);
      if (this.formats[c]) {
        let u = a;
        try {
          const h = o?.formatParams?.[o.interpolationkey] || {}, g = h.locale || h.lng || o.locale || o.lng || s;
          u = this.formats[c](a, g, {
            ...d,
            ...o,
            ...h
          });
        } catch (h) {
          this.logger.warn(h);
        }
        return u;
      } else
        this.logger.warn(`there was no format function for ${c}`);
      return a;
    }, e);
  }
}
const Qp = (t, e) => {
  t.pending[e] !== void 0 && (delete t.pending[e], t.pendingCount--);
};
class em extends Fn {
  constructor(e, n, s, o = {}) {
    super(), this.backend = e, this.store = n, this.services = s, this.languageUtils = s.languageUtils, this.options = o, this.logger = Ee.create("backendConnector"), this.waitingReads = [], this.maxParallelReads = o.maxParallelReads || 10, this.readingCalls = 0, this.maxRetries = o.maxRetries >= 0 ? o.maxRetries : 5, this.retryTimeout = o.retryTimeout >= 1 ? o.retryTimeout : 350, this.state = {}, this.queue = [], this.backend?.init?.(s, o.backend, o);
  }
  queueLoad(e, n, s, o) {
    const i = {}, r = {}, a = {}, l = {};
    return e.forEach((c) => {
      let d = !0;
      n.forEach((u) => {
        const h = `${c}|${u}`;
        !s.reload && this.store.hasResourceBundle(c, u) ? this.state[h] = 2 : this.state[h] < 0 || (this.state[h] === 1 ? r[h] === void 0 && (r[h] = !0) : (this.state[h] = 1, d = !1, r[h] === void 0 && (r[h] = !0), i[h] === void 0 && (i[h] = !0), l[u] === void 0 && (l[u] = !0)));
      }), d || (a[c] = !0);
    }), (Object.keys(i).length || Object.keys(r).length) && this.queue.push({
      pending: r,
      pendingCount: Object.keys(r).length,
      loaded: {},
      errors: [],
      callback: o
    }), {
      toLoad: Object.keys(i),
      pending: Object.keys(r),
      toLoadLanguages: Object.keys(a),
      toLoadNamespaces: Object.keys(l)
    };
  }
  loaded(e, n, s) {
    const o = e.split("|"), i = o[0], r = o[1];
    n && this.emit("failedLoading", i, r, n), !n && s && this.store.addResourceBundle(i, r, s, void 0, void 0, {
      skipCopy: !0
    }), this.state[e] = n ? -1 : 2, n && s && (this.state[e] = 0);
    const a = {};
    this.queue.forEach((l) => {
      jp(l.loaded, [i], r), Qp(l, e), n && l.errors.push(n), l.pendingCount === 0 && !l.done && (Object.keys(l.loaded).forEach((c) => {
        a[c] || (a[c] = {});
        const d = l.loaded[c];
        d.length && d.forEach((u) => {
          a[c][u] === void 0 && (a[c][u] = !0);
        });
      }), l.done = !0, l.errors.length ? l.callback(l.errors) : l.callback());
    }), this.emit("loaded", a), this.queue = this.queue.filter((l) => !l.done);
  }
  read(e, n, s, o = 0, i = this.retryTimeout, r) {
    if (!e.length) return r(null, {});
    if (this.readingCalls >= this.maxParallelReads) {
      this.waitingReads.push({
        lng: e,
        ns: n,
        fcName: s,
        tried: o,
        wait: i,
        callback: r
      });
      return;
    }
    this.readingCalls++;
    const a = (c, d) => {
      if (this.readingCalls--, this.waitingReads.length > 0) {
        const u = this.waitingReads.shift();
        this.read(u.lng, u.ns, u.fcName, u.tried, u.wait, u.callback);
      }
      if (c && d && o < this.maxRetries) {
        setTimeout(() => {
          this.read.call(this, e, n, s, o + 1, i * 2, r);
        }, i);
        return;
      }
      r(c, d);
    }, l = this.backend[s].bind(this.backend);
    if (l.length === 2) {
      try {
        const c = l(e, n);
        c && typeof c.then == "function" ? c.then((d) => a(null, d)).catch(a) : a(null, c);
      } catch (c) {
        a(c);
      }
      return;
    }
    return l(e, n, a);
  }
  prepareLoading(e, n, s = {}, o) {
    if (!this.backend)
      return this.logger.warn("No backend was added via i18next.use. Will not load resources."), o && o();
    R(e) && (e = this.languageUtils.toResolveHierarchy(e)), R(n) && (n = [n]);
    const i = this.queueLoad(e, n, s, o);
    if (!i.toLoad.length)
      return i.pending.length || o(), null;
    i.toLoad.forEach((r) => {
      this.loadOne(r);
    });
  }
  load(e, n, s) {
    this.prepareLoading(e, n, {}, s);
  }
  reload(e, n, s) {
    this.prepareLoading(e, n, {
      reload: !0
    }, s);
  }
  loadOne(e, n = "") {
    const s = e.split("|"), o = s[0], i = s[1];
    this.read(o, i, "read", void 0, void 0, (r, a) => {
      r && this.logger.warn(`${n}loading namespace ${i} for language ${o} failed`, r), !r && a && this.logger.log(`${n}loaded namespace ${i} for language ${o}`, a), this.loaded(e, r, a);
    });
  }
  saveMissing(e, n, s, o, i, r = {}, a = () => {
  }) {
    if (this.services?.utils?.hasLoadedNamespace && !this.services?.utils?.hasLoadedNamespace(n)) {
      this.logger.warn(`did not save key "${s}" as the namespace "${n}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!");
      return;
    }
    if (!(s == null || s === "")) {
      if (this.backend?.create) {
        const l = {
          ...r,
          isUpdate: i
        }, c = this.backend.create.bind(this.backend);
        if (c.length < 6)
          try {
            let d;
            c.length === 5 ? d = c(e, n, s, o, l) : d = c(e, n, s, o), d && typeof d.then == "function" ? d.then((u) => a(null, u)).catch(a) : a(null, d);
          } catch (d) {
            a(d);
          }
        else
          c(e, n, s, o, a, l);
      }
      !e || !e[0] || this.store.addResource(e[0], n, s, o);
    }
  }
}
const ts = () => ({
  debug: !1,
  initAsync: !0,
  ns: ["translation"],
  defaultNS: ["translation"],
  fallbackLng: ["dev"],
  fallbackNS: !1,
  supportedLngs: !1,
  nonExplicitSupportedLngs: !1,
  load: "all",
  preload: !1,
  simplifyPluralSuffix: !0,
  keySeparator: ".",
  nsSeparator: ":",
  pluralSeparator: "_",
  contextSeparator: "_",
  partialBundledLanguages: !1,
  saveMissing: !1,
  updateMissing: !1,
  saveMissingTo: "fallback",
  saveMissingPlurals: !0,
  missingKeyHandler: !1,
  missingInterpolationHandler: !1,
  postProcess: !1,
  postProcessPassResolved: !1,
  returnNull: !1,
  returnEmptyString: !0,
  returnObjects: !1,
  joinArrays: !1,
  returnedObjectHandler: !1,
  parseMissingKeyHandler: !1,
  appendNamespaceToMissingKey: !1,
  appendNamespaceToCIMode: !1,
  overloadTranslationOptionHandler: (t) => {
    let e = {};
    if (typeof t[1] == "object" && (e = t[1]), R(t[1]) && (e.defaultValue = t[1]), R(t[2]) && (e.tDescription = t[2]), typeof t[2] == "object" || typeof t[3] == "object") {
      const n = t[3] || t[2];
      Object.keys(n).forEach((s) => {
        e[s] = n[s];
      });
    }
    return e;
  },
  interpolation: {
    escapeValue: !0,
    format: (t) => t,
    prefix: "{{",
    suffix: "}}",
    formatSeparator: ",",
    unescapePrefix: "-",
    nestingPrefix: "$t(",
    nestingSuffix: ")",
    nestingOptionsSeparator: ",",
    maxReplaces: 1e3,
    skipOnVariables: !0
  },
  cacheInBuiltFormats: !0
}), er = (t) => (R(t.ns) && (t.ns = [t.ns]), R(t.fallbackLng) && (t.fallbackLng = [t.fallbackLng]), R(t.fallbackNS) && (t.fallbackNS = [t.fallbackNS]), t.supportedLngs?.indexOf?.("cimode") < 0 && (t.supportedLngs = t.supportedLngs.concat(["cimode"])), typeof t.initImmediate == "boolean" && (t.initAsync = t.initImmediate), t), _t = () => {
}, tm = (t) => {
  Object.getOwnPropertyNames(Object.getPrototypeOf(t)).forEach((n) => {
    typeof t[n] == "function" && (t[n] = t[n].bind(t));
  });
}, rl = "__i18next_supportNoticeShown", nm = () => !!(typeof globalThis < "u" && globalThis[rl] || typeof process < "u" && process.env && process.env.I18NEXT_NO_SUPPORT_NOTICE || typeof process < "u" && process.env && process.env.NODE_ENV === "production"), sm = () => {
  typeof globalThis < "u" && (globalThis[rl] = !0);
}, om = (t) => !!(t?.modules?.backend?.name?.indexOf("Locize") > 0 || t?.modules?.backend?.constructor?.name?.indexOf("Locize") > 0 || t?.options?.backend?.backends && t.options.backend.backends.some((e) => e?.name?.indexOf("Locize") > 0 || e?.constructor?.name?.indexOf("Locize") > 0) || t?.options?.backend?.projectId || t?.options?.backend?.backendOptions && t.options.backend.backendOptions.some((e) => e?.projectId));
class Nt extends Fn {
  constructor(e = {}, n) {
    if (super(), this.options = er(e), this.services = {}, this.logger = Ee, this.modules = {
      external: []
    }, tm(this), n && !this.isInitialized && !e.isClone) {
      if (!this.options.initAsync)
        return this.init(e, n), this;
      setTimeout(() => {
        this.init(e, n);
      }, 0);
    }
  }
  init(e = {}, n) {
    this.isInitializing = !0, typeof e == "function" && (n = e, e = {}), e.defaultNS == null && e.ns && (R(e.ns) ? e.defaultNS = e.ns : e.ns.indexOf("translation") < 0 && (e.defaultNS = e.ns[0]));
    const s = ts();
    this.options = {
      ...s,
      ...this.options,
      ...er(e)
    }, this.options.interpolation = {
      ...s.interpolation,
      ...this.options.interpolation
    }, e.keySeparator !== void 0 && (this.options.userDefinedKeySeparator = e.keySeparator), e.nsSeparator !== void 0 && (this.options.userDefinedNsSeparator = e.nsSeparator), typeof this.options.overloadTranslationOptionHandler != "function" && (this.options.overloadTranslationOptionHandler = s.overloadTranslationOptionHandler), this.options.showSupportNotice !== !1 && !om(this) && !nm() && (typeof console < "u" && typeof console.info < "u" && console.info("🌐 i18next is made possible by our own product, Locize — consider powering your project with managed localization (AI, CDN, integrations): https://locize.com 💙"), sm());
    const o = (c) => c ? typeof c == "function" ? new c() : c : null;
    if (!this.options.isClone) {
      this.modules.logger ? Ee.init(o(this.modules.logger), this.options) : Ee.init(null, this.options);
      let c;
      this.modules.formatter ? c = this.modules.formatter : c = Jp;
      const d = new Gi(this.options);
      this.store = new _i(this.options.resources, this.options);
      const u = this.services;
      u.logger = Ee, u.resourceStore = this.store, u.languageUtils = d, u.pluralResolver = new qp(d, {
        prepend: this.options.pluralSeparator,
        simplifyPluralSuffix: this.options.simplifyPluralSuffix
      }), this.options.interpolation.format && this.options.interpolation.format !== s.interpolation.format && this.logger.deprecate("init: you are still using the legacy format function, please use the new approach: https://www.i18next.com/translation-function/formatting"), c && (!this.options.interpolation.format || this.options.interpolation.format === s.interpolation.format) && (u.formatter = o(c), u.formatter.init && u.formatter.init(u, this.options), this.options.interpolation.format = u.formatter.format.bind(u.formatter)), u.interpolator = new Ji(this.options), u.utils = {
        hasLoadedNamespace: this.hasLoadedNamespace.bind(this)
      }, u.backendConnector = new em(o(this.modules.backend), u.resourceStore, u, this.options), u.backendConnector.on("*", (g, ...f) => {
        this.emit(g, ...f);
      }), this.modules.languageDetector && (u.languageDetector = o(this.modules.languageDetector), u.languageDetector.init && u.languageDetector.init(u, this.options.detection, this.options)), this.modules.i18nFormat && (u.i18nFormat = o(this.modules.i18nFormat), u.i18nFormat.init && u.i18nFormat.init(this)), this.translator = new yn(this.services, this.options), this.translator.on("*", (g, ...f) => {
        this.emit(g, ...f);
      }), this.modules.external.forEach((g) => {
        g.init && g.init(this);
      });
    }
    if (this.format = this.options.interpolation.format, n || (n = _t), this.options.fallbackLng && !this.services.languageDetector && !this.options.lng) {
      const c = this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);
      c.length > 0 && c[0] !== "dev" && (this.options.lng = c[0]);
    }
    !this.services.languageDetector && !this.options.lng && this.logger.warn("init: no languageDetector is used and no lng is defined"), ["getResource", "hasResourceBundle", "getResourceBundle", "getDataByLanguage"].forEach((c) => {
      this[c] = (...d) => this.store[c](...d);
    }), ["addResource", "addResources", "addResourceBundle", "removeResourceBundle"].forEach((c) => {
      this[c] = (...d) => (this.store[c](...d), this);
    });
    const a = bt(), l = () => {
      const c = (d, u) => {
        this.isInitializing = !1, this.isInitialized && !this.initializedStoreOnce && this.logger.warn("init: i18next is already initialized. You should call init just once!"), this.isInitialized = !0, this.options.isClone || this.logger.log("initialized", this.options), this.emit("initialized", this.options), a.resolve(u), n(d, u);
      };
      if (this.languages && !this.isInitialized) return c(null, this.t.bind(this));
      this.changeLanguage(this.options.lng, c);
    };
    return this.options.resources || !this.options.initAsync ? l() : setTimeout(l, 0), a;
  }
  loadResources(e, n = _t) {
    let s = n;
    const o = R(e) ? e : this.language;
    if (typeof e == "function" && (s = e), !this.options.resources || this.options.partialBundledLanguages) {
      if (o?.toLowerCase() === "cimode" && (!this.options.preload || this.options.preload.length === 0)) return s();
      const i = [], r = (a) => {
        if (!a || a === "cimode") return;
        this.services.languageUtils.toResolveHierarchy(a).forEach((c) => {
          c !== "cimode" && i.indexOf(c) < 0 && i.push(c);
        });
      };
      o ? r(o) : this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach((l) => r(l)), this.options.preload?.forEach?.((a) => r(a)), this.services.backendConnector.load(i, this.options.ns, (a) => {
        !a && !this.resolvedLanguage && this.language && this.setResolvedLanguage(this.language), s(a);
      });
    } else
      s(null);
  }
  reloadResources(e, n, s) {
    const o = bt();
    return typeof e == "function" && (s = e, e = void 0), typeof n == "function" && (s = n, n = void 0), e || (e = this.languages), n || (n = this.options.ns), s || (s = _t), this.services.backendConnector.reload(e, n, (i) => {
      o.resolve(), s(i);
    }), o;
  }
  use(e) {
    if (!e) throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");
    if (!e.type) throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");
    return e.type === "backend" && (this.modules.backend = e), (e.type === "logger" || e.log && e.warn && e.error) && (this.modules.logger = e), e.type === "languageDetector" && (this.modules.languageDetector = e), e.type === "i18nFormat" && (this.modules.i18nFormat = e), e.type === "postProcessor" && ol.addPostProcessor(e), e.type === "formatter" && (this.modules.formatter = e), e.type === "3rdParty" && this.modules.external.push(e), this;
  }
  setResolvedLanguage(e) {
    if (!(!e || !this.languages) && !(["cimode", "dev"].indexOf(e) > -1)) {
      for (let n = 0; n < this.languages.length; n++) {
        const s = this.languages[n];
        if (!(["cimode", "dev"].indexOf(s) > -1) && this.store.hasLanguageSomeTranslations(s)) {
          this.resolvedLanguage = s;
          break;
        }
      }
      !this.resolvedLanguage && this.languages.indexOf(e) < 0 && this.store.hasLanguageSomeTranslations(e) && (this.resolvedLanguage = e, this.languages.unshift(e));
    }
  }
  changeLanguage(e, n) {
    this.isLanguageChangingTo = e;
    const s = bt();
    this.emit("languageChanging", e);
    const o = (a) => {
      this.language = a, this.languages = this.services.languageUtils.toResolveHierarchy(a), this.resolvedLanguage = void 0, this.setResolvedLanguage(a);
    }, i = (a, l) => {
      l ? this.isLanguageChangingTo === e && (o(l), this.translator.changeLanguage(l), this.isLanguageChangingTo = void 0, this.emit("languageChanged", l), this.logger.log("languageChanged", l)) : this.isLanguageChangingTo = void 0, s.resolve((...c) => this.t(...c)), n && n(a, (...c) => this.t(...c));
    }, r = (a) => {
      !e && !a && this.services.languageDetector && (a = []);
      const l = R(a) ? a : a && a[0], c = this.store.hasLanguageSomeTranslations(l) ? l : this.services.languageUtils.getBestMatchFromCodes(R(a) ? [a] : a);
      c && (this.language || o(c), this.translator.language || this.translator.changeLanguage(c), this.services.languageDetector?.cacheUserLanguage?.(c)), this.loadResources(c, (d) => {
        i(d, c);
      });
    };
    return !e && this.services.languageDetector && !this.services.languageDetector.async ? r(this.services.languageDetector.detect()) : !e && this.services.languageDetector && this.services.languageDetector.async ? this.services.languageDetector.detect.length === 0 ? this.services.languageDetector.detect().then(r) : this.services.languageDetector.detect(r) : r(e), s;
  }
  getFixedT(e, n, s) {
    const o = (i, r, ...a) => {
      let l;
      typeof r != "object" ? l = this.options.overloadTranslationOptionHandler([i, r].concat(a)) : l = {
        ...r
      }, l.lng = l.lng || o.lng, l.lngs = l.lngs || o.lngs, l.ns = l.ns || o.ns, l.keyPrefix !== "" && (l.keyPrefix = l.keyPrefix || s || o.keyPrefix);
      const c = {
        ...this.options,
        ...l
      };
      typeof l.keyPrefix == "function" && (l.keyPrefix = dt(l.keyPrefix, c));
      const d = this.options.keySeparator || ".";
      let u;
      return l.keyPrefix && Array.isArray(i) ? u = i.map((h) => (typeof h == "function" && (h = dt(h, c)), `${l.keyPrefix}${d}${h}`)) : (typeof i == "function" && (i = dt(i, c)), u = l.keyPrefix ? `${l.keyPrefix}${d}${i}` : i), this.t(u, l);
    };
    return R(e) ? o.lng = e : o.lngs = e, o.ns = n, o.keyPrefix = s, o;
  }
  t(...e) {
    return this.translator?.translate(...e);
  }
  exists(...e) {
    return this.translator?.exists(...e);
  }
  setDefaultNamespace(e) {
    this.options.defaultNS = e;
  }
  hasLoadedNamespace(e, n = {}) {
    if (!this.isInitialized)
      return this.logger.warn("hasLoadedNamespace: i18next was not initialized", this.languages), !1;
    if (!this.languages || !this.languages.length)
      return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty", this.languages), !1;
    const s = n.lng || this.resolvedLanguage || this.languages[0], o = this.options ? this.options.fallbackLng : !1, i = this.languages[this.languages.length - 1];
    if (s.toLowerCase() === "cimode") return !0;
    const r = (a, l) => {
      const c = this.services.backendConnector.state[`${a}|${l}`];
      return c === -1 || c === 0 || c === 2;
    };
    if (n.precheck) {
      const a = n.precheck(this, r);
      if (a !== void 0) return a;
    }
    return !!(this.hasResourceBundle(s, e) || !this.services.backendConnector.backend || this.options.resources && !this.options.partialBundledLanguages || r(s, e) && (!o || r(i, e)));
  }
  loadNamespaces(e, n) {
    const s = bt();
    return this.options.ns ? (R(e) && (e = [e]), e.forEach((o) => {
      this.options.ns.indexOf(o) < 0 && this.options.ns.push(o);
    }), this.loadResources((o) => {
      s.resolve(), n && n(o);
    }), s) : (n && n(), Promise.resolve());
  }
  loadLanguages(e, n) {
    const s = bt();
    R(e) && (e = [e]);
    const o = this.options.preload || [], i = e.filter((r) => o.indexOf(r) < 0 && this.services.languageUtils.isSupportedCode(r));
    return i.length ? (this.options.preload = o.concat(i), this.loadResources((r) => {
      s.resolve(), n && n(r);
    }), s) : (n && n(), Promise.resolve());
  }
  dir(e) {
    if (e || (e = this.resolvedLanguage || (this.languages?.length > 0 ? this.languages[0] : this.language)), !e) return "rtl";
    try {
      const o = new Intl.Locale(e);
      if (o && o.getTextInfo) {
        const i = o.getTextInfo();
        if (i && i.direction) return i.direction;
      }
    } catch {
    }
    const n = ["ar", "shu", "sqr", "ssh", "xaa", "yhd", "yud", "aao", "abh", "abv", "acm", "acq", "acw", "acx", "acy", "adf", "ads", "aeb", "aec", "afb", "ajp", "apc", "apd", "arb", "arq", "ars", "ary", "arz", "auz", "avl", "ayh", "ayl", "ayn", "ayp", "bbz", "pga", "he", "iw", "ps", "pbt", "pbu", "pst", "prp", "prd", "ug", "ur", "ydd", "yds", "yih", "ji", "yi", "hbo", "men", "xmn", "fa", "jpr", "peo", "pes", "prs", "dv", "sam", "ckb"], s = this.services?.languageUtils || new Gi(ts());
    return e.toLowerCase().indexOf("-latn") > 1 ? "ltr" : n.indexOf(s.getLanguagePartFromCode(e)) > -1 || e.toLowerCase().indexOf("-arab") > 1 ? "rtl" : "ltr";
  }
  static createInstance(e = {}, n) {
    const s = new Nt(e, n);
    return s.createInstance = Nt.createInstance, s;
  }
  cloneInstance(e = {}, n = _t) {
    const s = e.forkResourceStore;
    s && delete e.forkResourceStore;
    const o = {
      ...this.options,
      ...e,
      isClone: !0
    }, i = new Nt(o);
    if ((e.debug !== void 0 || e.prefix !== void 0) && (i.logger = i.logger.clone(e)), ["store", "services", "language"].forEach((a) => {
      i[a] = this[a];
    }), i.services = {
      ...this.services
    }, i.services.utils = {
      hasLoadedNamespace: i.hasLoadedNamespace.bind(i)
    }, s) {
      const a = Object.keys(this.store.data).reduce((l, c) => (l[c] = {
        ...this.store.data[c]
      }, l[c] = Object.keys(l[c]).reduce((d, u) => (d[u] = {
        ...l[c][u]
      }, d), l[c]), l), {});
      i.store = new _i(a, o), i.services.resourceStore = i.store;
    }
    if (e.interpolation) {
      const l = {
        ...ts().interpolation,
        ...this.options.interpolation,
        ...e.interpolation
      }, c = {
        ...o,
        interpolation: l
      };
      i.services.interpolator = new Ji(c);
    }
    return i.translator = new yn(i.services, o), i.translator.on("*", (a, ...l) => {
      i.emit(a, ...l);
    }), i.init(o, n), i.translator.options = o, i.translator.backendConnector.services.utils = {
      hasLoadedNamespace: i.hasLoadedNamespace.bind(i)
    }, i;
  }
  toJSON() {
    return {
      options: this.options,
      store: this.store,
      language: this.language,
      languages: this.languages,
      resolvedLanguage: this.resolvedLanguage
    };
  }
}
const J = Nt.createInstance();
J.createInstance;
J.dir;
J.init;
J.loadResources;
J.reloadResources;
J.use;
J.changeLanguage;
J.getFixedT;
J.t;
J.exists;
J.setDefaultNamespace;
J.hasLoadedNamespace;
J.loadNamespaces;
J.loadLanguages;
const im = "مجلد جديد", rm = "رفع", am = "لصق", lm = "تغيير العرض", cm = "تحديث", dm = "قص", um = "نسخ", hm = "إعادة تسمية", fm = "تنزيل", pm = "نقل إلى سلة المهملات", mm = "تم تحديد العنصر", gm = "تم تحديد {{count}} عناصر", ym = "إلغاء", vm = "مسح التحديد", $m = "تم", wm = "إذا قمت بتغيير امتداد الملف، قد يصبح الملف غير قابل للاستخدام. هل أنت متأكد من أنك تريد تغييره؟", xm = "لا", Sm = "نعم", bm = "إغلاق", Cm = "نوع الملف غير مسموح به.", Tm = "الملف موجود بالفعل.", km = "أقصى حجم رفع هو", Fm = "اسحب الملفات للرفع", Pm = "اختيار ملف", Nm = "فشل الرفع.", Am = "جاري الرفع", Em = "تم الرفع", Mm = "إزالة", Dm = "إلغاء الرفع", Lm = "معاينة", Vm = "آسف! المعاينة غير متاحة لهذا الملف.", Rm = "عرض المزيد من المجلدات", zm = "نقل إلى", Im = "هذا المجلد فارغ.", jm = "تحديد الكل", Om = "عرض", Um = "شبكة", Bm = "قائمة", Hm = "فتح", Km = "لا شيء هنا بعد", Wm = "الاسم", _m = "تاريخ التعديل", Ym = "الحجم", Gm = 'هل أنت متأكد أنك تريد حذف "{{fileName}}"؟', qm = "هل أنت متأكد أنك تريد حذف هذه العناصر {{count}}؟", Xm = "{{percent}}% تم", Zm = "تم الإلغاء", Jm = 'لا يمكن أن يحتوي اسم الملف على أي من الحروف التالية: \\ / : * ? " < > |', Qm = 'هذا الموقع يحتوي بالفعل على مجلد باسم "{{renameFile}}".', eg = "طي لوحة التنقل", tg = "توسيع لوحة التنقل", ng = "ملء الشاشة", sg = "الخروج من ملء الشاشة", og = "تغيير الأذونات", ig = "قراءة", rg = "كتابة", ag = "تنفيذ", lg = "المالك", cg = "المجموعة", dg = "الآخرون", ug = "الإذن", hg = "الأذونات", fg = "تطبيق", pg = "ضغط", mg = "فك الضغط", gg = "مسار الوجهة", yg = {
  newFolder: im,
  upload: rm,
  paste: am,
  changeView: lm,
  refresh: cm,
  cut: dm,
  copy: um,
  rename: hm,
  download: fm,
  delete: "حذف",
  moveToTrash: pm,
  itemSelected: mm,
  itemsSelected: gm,
  cancel: ym,
  clearSelection: vm,
  completed: $m,
  fileNameChangeWarning: wm,
  no: xm,
  yes: Sm,
  close: bm,
  fileTypeNotAllowed: Cm,
  fileAlreadyExist: Tm,
  maxUploadSize: km,
  dragFileToUpload: Fm,
  chooseFile: Pm,
  uploadFail: Nm,
  uploading: Am,
  uploaded: Em,
  remove: Mm,
  abortUpload: Dm,
  preview: Lm,
  previewUnavailable: Vm,
  showMoreFolder: Rm,
  moveTo: zm,
  folderEmpty: Im,
  selectAll: jm,
  view: Om,
  grid: Um,
  list: Bm,
  open: Hm,
  nothingHereYet: Km,
  name: Wm,
  modified: _m,
  size: Ym,
  deleteItemConfirm: Gm,
  deleteItemsConfirm: qm,
  percentDone: Xm,
  canceled: Zm,
  invalidFileName: Jm,
  folderExists: Qm,
  collapseNavigationPane: eg,
  expandNavigationPane: tg,
  enterFullScreen: ng,
  exitFullScreen: sg,
  chmod: og,
  read: ig,
  write: rg,
  execute: ag,
  owner: lg,
  group: cg,
  others: dg,
  permission: ug,
  permissions: hg,
  apply: fg,
  compress: pg,
  decompress: mg,
  destinationPath: gg
}, vg = "Ny mappe", $g = "Upload", wg = "Indsæt", xg = "Skift visning", Sg = "Opdater", bg = "Klip", Cg = "Kopiér", Tg = "Omdøb", kg = "Download", Fg = "Flyt til papirkurven", Pg = "element valgt", Ng = "elementer valgt", Ag = "Annuller", Eg = "Ryd markering", Mg = "Fuldført", Dg = "Hvis du ændrer en filendelse, kan filen blive ubrugelig. Er du sikker på, at du vil ændre den?", Lg = "Nej", Vg = "Ja", Rg = "Luk", zg = "Filtypen er ikke tilladt.", Ig = "Fil findes allerede.", jg = "Maksimal uploadstørrelse er", Og = "Træk filer for at uploade", Ug = "Vælg fil", Bg = "Upload mislykkedes.", Hg = "Uploader", Kg = "Uploadet", Wg = "Fjern", _g = "Afbryd upload", Yg = "Forhåndsvisning", Gg = "Beklager! Forhåndsvisning er ikke tilgængelig for denne fil.", qg = "Vis flere mapper", Xg = "Flyt til", Zg = "Denne mappe er tom.", Jg = "Vælg alle", Qg = "Vis", ey = "Gitter", ty = "Liste", ny = "Åbn", sy = "Intet her endnu", oy = "Navn", iy = "Ændret", ry = "Størrelse", ay = 'Er du sikker på, at du vil slette "{{fileName}}"?', ly = "Er du sikker på, at du vil slette disse {{count}} elementer?", cy = "{{percent}}% færdig", dy = "Annulleret", uy = 'Et filnavn må ikke indeholde følgende tegn: \\ / : * ? " < > |', hy = 'Denne destination indeholder allerede en mappe med navnet "{{renameFile}}".', fy = "Skjul navigationsrude", py = "Udvid navigationsrude", my = "Fuld skærm", gy = "Afslut fuld skærm", yy = "Skift tilladelser", vy = "Læs", $y = "Skriv", wy = "Udfør", xy = "Ejer", Sy = "Gruppe", by = "Andre", Cy = "Tilladelse", Ty = "Tilladelser", ky = "Anvend", Fy = "Komprimer", Py = "Dekomprimer", Ny = "Destinationsti", Ay = {
  newFolder: vg,
  upload: $g,
  paste: wg,
  changeView: xg,
  refresh: Sg,
  cut: bg,
  copy: Cg,
  rename: Tg,
  download: kg,
  delete: "Slet",
  moveToTrash: Fg,
  itemSelected: Pg,
  itemsSelected: Ng,
  cancel: Ag,
  clearSelection: Eg,
  completed: Mg,
  fileNameChangeWarning: Dg,
  no: Lg,
  yes: Vg,
  close: Rg,
  fileTypeNotAllowed: zg,
  fileAlreadyExist: Ig,
  maxUploadSize: jg,
  dragFileToUpload: Og,
  chooseFile: Ug,
  uploadFail: Bg,
  uploading: Hg,
  uploaded: Kg,
  remove: Wg,
  abortUpload: _g,
  preview: Yg,
  previewUnavailable: Gg,
  showMoreFolder: qg,
  moveTo: Xg,
  folderEmpty: Zg,
  selectAll: Jg,
  view: Qg,
  grid: ey,
  list: ty,
  open: ny,
  nothingHereYet: sy,
  name: oy,
  modified: iy,
  size: ry,
  deleteItemConfirm: ay,
  deleteItemsConfirm: ly,
  percentDone: cy,
  canceled: dy,
  invalidFileName: uy,
  folderExists: hy,
  collapseNavigationPane: fy,
  expandNavigationPane: py,
  enterFullScreen: my,
  exitFullScreen: gy,
  chmod: yy,
  read: vy,
  write: $y,
  execute: wy,
  owner: xy,
  group: Sy,
  others: by,
  permission: Cy,
  permissions: Ty,
  apply: ky,
  compress: Fy,
  decompress: Py,
  destinationPath: Ny
}, Ey = "Neuer Ordner", My = "Hochladen", Dy = "Einfügen", Ly = "Ansicht ändern", Vy = "Aktualisieren", Ry = "Ausschneiden", zy = "Kopieren", Iy = "Umbenennen", jy = "Herunterladen", Oy = "In den Papierkorb verschieben", Uy = "Element ausgewählt", By = "Elemente ausgewählt", Hy = "Abbrechen", Ky = "Auswahl aufheben", Wy = "Abgeschlossen", _y = "Wenn Sie die Dateierweiterung ändern, kann die Datei unbrauchbar werden. Möchten Sie das wirklich tun?", Yy = "Nein", Gy = "Ja", qy = "Schließen", Xy = "Dateityp nicht erlaubt.", Zy = "Datei existiert bereits.", Jy = "Maximale Uploadgröße ist", Qy = "Dateien zum Hochladen ziehen", ev = "Datei auswählen", tv = "Hochladen fehlgeschlagen.", nv = "Wird hochgeladen", sv = "Hochgeladen", ov = "Entfernen", iv = "Upload abbrechen", rv = "Vorschau", av = "Leider ist keine Vorschau für diese Datei verfügbar.", lv = "Mehr Ordner anzeigen", cv = "Verschieben nach", dv = "Dieser Ordner ist leer.", uv = "Alle auswählen", hv = "Ansicht", fv = "Raster", pv = "Liste", mv = "Öffnen", gv = "Hier ist noch nichts", yv = "Name", vv = "Geändert", $v = "Größe", wv = 'Möchten Sie "{{fileName}}" wirklich löschen?', xv = "Möchten Sie diese {{count}} Elemente wirklich löschen?", Sv = "{{percent}}% erledigt", bv = "Abgebrochen", Cv = 'Ein Dateiname darf keines der folgenden Zeichen enthalten: \\ / : * ? " < > |', Tv = 'In diesem Zielordner gibt es bereits einen Ordner namens "{{renameFile}}".', kv = "Navigationsbereich einklappen", Fv = "Navigationsbereich erweitern", Pv = "Vollbild", Nv = "Vollbild beenden", Av = "Berechtigungen ändern", Ev = "Lesen", Mv = "Schreiben", Dv = "Ausführen", Lv = "Eigentümer", Vv = "Gruppe", Rv = "Andere", zv = "Berechtigung", Iv = "Berechtigungen", jv = "Anwenden", Ov = "Komprimieren", Uv = "Dekomprimieren", Bv = "Zielpfad", Hv = {
  newFolder: Ey,
  upload: My,
  paste: Dy,
  changeView: Ly,
  refresh: Vy,
  cut: Ry,
  copy: zy,
  rename: Iy,
  download: jy,
  delete: "Löschen",
  moveToTrash: Oy,
  itemSelected: Uy,
  itemsSelected: By,
  cancel: Hy,
  clearSelection: Ky,
  completed: Wy,
  fileNameChangeWarning: _y,
  no: Yy,
  yes: Gy,
  close: qy,
  fileTypeNotAllowed: Xy,
  fileAlreadyExist: Zy,
  maxUploadSize: Jy,
  dragFileToUpload: Qy,
  chooseFile: ev,
  uploadFail: tv,
  uploading: nv,
  uploaded: sv,
  remove: ov,
  abortUpload: iv,
  preview: rv,
  previewUnavailable: av,
  showMoreFolder: lv,
  moveTo: cv,
  folderEmpty: dv,
  selectAll: uv,
  view: hv,
  grid: fv,
  list: pv,
  open: mv,
  nothingHereYet: gv,
  name: yv,
  modified: vv,
  size: $v,
  deleteItemConfirm: wv,
  deleteItemsConfirm: xv,
  percentDone: Sv,
  canceled: bv,
  invalidFileName: Cv,
  folderExists: Tv,
  collapseNavigationPane: kv,
  expandNavigationPane: Fv,
  enterFullScreen: Pv,
  exitFullScreen: Nv,
  chmod: Av,
  read: Ev,
  write: Mv,
  execute: Dv,
  owner: Lv,
  group: Vv,
  others: Rv,
  permission: zv,
  permissions: Iv,
  apply: jv,
  compress: Ov,
  decompress: Uv,
  destinationPath: Bv
}, Kv = "New Folder", Wv = "Upload", _v = "Paste", Yv = "Change View", Gv = "Refresh", qv = "Cut", Xv = "Copy", Zv = "Rename", Jv = "Download", Qv = "Move to trash", e$ = "item selected", t$ = "items selected", n$ = "Cancel", s$ = "Clear Selection", o$ = "Completed", i$ = "If you change a file name extension, the file might become unusable. Are you sure you want to change it?", r$ = "No", a$ = "Yes", l$ = "Close", c$ = "File type is not allowed.", d$ = "File already exists.", u$ = "Maximum upload size is", h$ = "Drag files to upload", f$ = "Choose File", p$ = "Upload failed.", m$ = "Uploading", g$ = "Uploaded", y$ = "Remove", v$ = "Abort Upload", $$ = "Preview", w$ = "Sorry! Preview is not available for this file.", x$ = "Show more folders", S$ = "Move to", b$ = "This folder is empty.", C$ = "Select all", T$ = "View", k$ = "Grid", F$ = "List", P$ = "Open", N$ = "Nothing here yet", A$ = "Name", E$ = "Modified", M$ = "Size", D$ = 'Are you sure you want to delete "{{fileName}}"?', L$ = "Are you sure you want to delete these {{count}} items?", V$ = "{{percent}}% done", R$ = "Canceled", z$ = `A file name can't contain any of the following characters: \\ / : * ? " < > |`, I$ = 'This destination already contains a folder named "{{renameFile}}".', j$ = "Collapse Navigation Pane", O$ = "Expand Navigation Pane", U$ = "Full Screen", B$ = "Exit Full Screen", H$ = "Change Permissions", K$ = "Read", W$ = "Write", _$ = "Execute", Y$ = "Owner", G$ = "Group", q$ = "Others", X$ = "Permission", Z$ = "Permissions", J$ = "Apply", Q$ = "Compress", ew = "Decompress", tw = "Destination Path", nw = {
  newFolder: Kv,
  upload: Wv,
  paste: _v,
  changeView: Yv,
  refresh: Gv,
  cut: qv,
  copy: Xv,
  rename: Zv,
  download: Jv,
  delete: "Delete",
  moveToTrash: Qv,
  itemSelected: e$,
  itemsSelected: t$,
  cancel: n$,
  clearSelection: s$,
  completed: o$,
  fileNameChangeWarning: i$,
  no: r$,
  yes: a$,
  close: l$,
  fileTypeNotAllowed: c$,
  fileAlreadyExist: d$,
  maxUploadSize: u$,
  dragFileToUpload: h$,
  chooseFile: f$,
  uploadFail: p$,
  uploading: m$,
  uploaded: g$,
  remove: y$,
  abortUpload: v$,
  preview: $$,
  previewUnavailable: w$,
  showMoreFolder: x$,
  moveTo: S$,
  folderEmpty: b$,
  selectAll: C$,
  view: T$,
  grid: k$,
  list: F$,
  open: P$,
  nothingHereYet: N$,
  name: A$,
  modified: E$,
  size: M$,
  deleteItemConfirm: D$,
  deleteItemsConfirm: L$,
  percentDone: V$,
  canceled: R$,
  invalidFileName: z$,
  folderExists: I$,
  collapseNavigationPane: j$,
  expandNavigationPane: O$,
  enterFullScreen: U$,
  exitFullScreen: B$,
  chmod: H$,
  read: K$,
  write: W$,
  execute: _$,
  owner: Y$,
  group: G$,
  others: q$,
  permission: X$,
  permissions: Z$,
  apply: J$,
  compress: Q$,
  decompress: ew,
  destinationPath: tw
}, sw = "Nueva carpeta", ow = "Subir", iw = "Pegar", rw = "Cambiar vista", aw = "Actualizar", lw = "Cortar", cw = "Copiar", dw = "Renombrar", uw = "Descargar", hw = "Mover a la papelera", fw = "elemento seleccionado", pw = "elementos seleccionados", mw = "Cancelar", gw = "Borrar selección", yw = "Completado", vw = "Si cambia la extensión del archivo, es posible que no funcione. ¿Está seguro de que desea cambiarla?", $w = "No", ww = "Sí", xw = "Cerrar", Sw = "Tipo de archivo no permitido.", bw = "El archivo ya existe.", Cw = "El tamaño máximo de subida es", Tw = "Arrastre archivos para subir", kw = "Elegir archivo", Fw = "Error al subir.", Pw = "Subiendo", Nw = "Subido", Aw = "Eliminar", Ew = "Cancelar subida", Mw = "Vista previa", Dw = "¡Lo sentimos! No hay vista previa disponible para este archivo.", Lw = "Mostrar más carpetas", Vw = "Mover a", Rw = "Esta carpeta está vacía.", zw = "Seleccionar todo", Iw = "Vista", jw = "Cuadrícula", Ow = "Lista", Uw = "Abrir", Bw = "Nada por aquí aún", Hw = "Nombre", Kw = "Modificado", Ww = "Tamaño", _w = '¿Está seguro de que desea eliminar "{{fileName}}"?', Yw = "¿Está seguro de que desea eliminar estos {{count}} elementos?", Gw = "{{percent}}% completado", qw = "Cancelado", Xw = 'Un nombre de archivo no puede contener ninguno de los siguientes caracteres: \\ / : * ? " < > |', Zw = 'Ya existe una carpeta llamada "{{renameFile}}" en este destino.', Jw = "Contraer panel de navegación", Qw = "Expandir panel de navegación", e0 = "Pantalla completa", t0 = "Salir de pantalla completa", n0 = "Cambiar permisos", s0 = "Leer", o0 = "Escribir", i0 = "Ejecutar", r0 = "Propietario", a0 = "Grupo", l0 = "Otros", c0 = "Permiso", d0 = "Permisos", u0 = "Aplicar", h0 = "Comprimir", f0 = "Descomprimir", p0 = "Ruta de destino", m0 = {
  newFolder: sw,
  upload: ow,
  paste: iw,
  changeView: rw,
  refresh: aw,
  cut: lw,
  copy: cw,
  rename: dw,
  download: uw,
  delete: "Eliminar",
  moveToTrash: hw,
  itemSelected: fw,
  itemsSelected: pw,
  cancel: mw,
  clearSelection: gw,
  completed: yw,
  fileNameChangeWarning: vw,
  no: $w,
  yes: ww,
  close: xw,
  fileTypeNotAllowed: Sw,
  fileAlreadyExist: bw,
  maxUploadSize: Cw,
  dragFileToUpload: Tw,
  chooseFile: kw,
  uploadFail: Fw,
  uploading: Pw,
  uploaded: Nw,
  remove: Aw,
  abortUpload: Ew,
  preview: Mw,
  previewUnavailable: Dw,
  showMoreFolder: Lw,
  moveTo: Vw,
  folderEmpty: Rw,
  selectAll: zw,
  view: Iw,
  grid: jw,
  list: Ow,
  open: Uw,
  nothingHereYet: Bw,
  name: Hw,
  modified: Kw,
  size: Ww,
  deleteItemConfirm: _w,
  deleteItemsConfirm: Yw,
  percentDone: Gw,
  canceled: qw,
  invalidFileName: Xw,
  folderExists: Zw,
  collapseNavigationPane: Jw,
  expandNavigationPane: Qw,
  enterFullScreen: e0,
  exitFullScreen: t0,
  chmod: n0,
  read: s0,
  write: o0,
  execute: i0,
  owner: r0,
  group: a0,
  others: l0,
  permission: c0,
  permissions: d0,
  apply: u0,
  compress: h0,
  decompress: f0,
  destinationPath: p0
}, g0 = "پوشه جدید", y0 = "بارگذاری", v0 = "الحاق", $0 = "تغییر نمایش", w0 = "بازخوانی", x0 = "برش", S0 = "کپی", b0 = "تغییر نام", C0 = "دانلود", T0 = "انتقال به زباله‌دان", k0 = "مورد انتخاب شده", F0 = "مورد انتخاب شده", P0 = "لغو", N0 = "پاک کردن انتخاب", A0 = "تکمیل شد", E0 = "اگر پسوند نام فایل را تغییر دهید، ممکن است فایل غیرقابل استفاده شود. آیا مطمئن هستید که می‌خواهید آن را تغییر دهید؟", M0 = "خیر", D0 = "بله", L0 = "بستن", V0 = "نوع فایل مجاز نیست.", R0 = "فایل از قبل موجود است.", z0 = "حداکثر اندازه بارگذاری", I0 = "فایل‌ها را برای بارگذاری بکشید", j0 = "انتخاب فایل", O0 = "بارگذاری ناموفق بود.", U0 = "در حال بارگذاری", B0 = "بارگذاری شد", H0 = "حذف", K0 = "لغو بارگذاری", W0 = "پیش‌نمایش", _0 = "متأسفیم! پیش‌نمایش برای این فایل در دسترس نیست.", Y0 = "نمایش پوشه‌های بیشتر", G0 = "انتقال به", q0 = "این پوشه خالی است.", X0 = "انتخاب همه", Z0 = "نمایش", J0 = "شبکه‌ای", Q0 = "لیستی", ex = "باز کردن", tx = "هنوز چیزی اینجا نیست", nx = "نام", sx = "تغییر یافته", ox = "اندازه", ix = 'آیا مطمئن هستید که می‌خواهید "{{fileName}}" را حذف کنید؟', rx = "آیا مطمئن هستید که می‌خواهید این {{count}} مورد را حذف کنید؟", ax = "{{percent}}% انجام شد", lx = "لغو شد", cx = 'نام فایل نمی‌تواند شامل هیچ یک از کاراکترهای زیر باشد: \\ / : * ? " < > |', dx = 'این مقصد از قبل شامل پوشه‌ای به نام "{{renameFile}}" است.', ux = "بستن پنل ناوبری", hx = "باز کردن پنل ناوبری", fx = "تمام‌صفحه", px = "خروج از تمام‌صفحه", mx = "تغییر مجوزها", gx = "خواندن", yx = "نوشتن", vx = "اجرا", $x = "مالک", wx = "گروه", xx = "سایرین", Sx = "مجوز", bx = "مجوزها", Cx = "اعمال", Tx = "فشرده‌سازی", kx = "استخراج", Fx = "مسیر مقصد", Px = {
  newFolder: g0,
  upload: y0,
  paste: v0,
  changeView: $0,
  refresh: w0,
  cut: x0,
  copy: S0,
  rename: b0,
  download: C0,
  delete: "حذف",
  moveToTrash: T0,
  itemSelected: k0,
  itemsSelected: F0,
  cancel: P0,
  clearSelection: N0,
  completed: A0,
  fileNameChangeWarning: E0,
  no: M0,
  yes: D0,
  close: L0,
  fileTypeNotAllowed: V0,
  fileAlreadyExist: R0,
  maxUploadSize: z0,
  dragFileToUpload: I0,
  chooseFile: j0,
  uploadFail: O0,
  uploading: U0,
  uploaded: B0,
  remove: H0,
  abortUpload: K0,
  preview: W0,
  previewUnavailable: _0,
  showMoreFolder: Y0,
  moveTo: G0,
  folderEmpty: q0,
  selectAll: X0,
  view: Z0,
  grid: J0,
  list: Q0,
  open: ex,
  nothingHereYet: tx,
  name: nx,
  modified: sx,
  size: ox,
  deleteItemConfirm: ix,
  deleteItemsConfirm: rx,
  percentDone: ax,
  canceled: lx,
  invalidFileName: cx,
  folderExists: dx,
  collapseNavigationPane: ux,
  expandNavigationPane: hx,
  enterFullScreen: fx,
  exitFullScreen: px,
  chmod: mx,
  read: gx,
  write: yx,
  execute: vx,
  owner: $x,
  group: wx,
  others: xx,
  permission: Sx,
  permissions: bx,
  apply: Cx,
  compress: Tx,
  decompress: kx,
  destinationPath: Fx
}, Nx = "Uusi kansio", Ax = "Lataa", Ex = "Liitä", Mx = "Vaihda näkymää", Dx = "Päivitä", Lx = "Leikkaa", Vx = "Kopioi", Rx = "Nimeä uudelleen", zx = "Lataa", Ix = "Siirrä roskakoriin", jx = "kohde valittu", Ox = "kohdetta valittu", Ux = "Peruuta", Bx = "Tyhjennä valinta", Hx = "Valmis", Kx = "Jos muutat tiedostopäätettä, tiedosto ei ehkä enää toimi. Haluatko varmasti muuttaa sen?", Wx = "Ei", _x = "Kyllä", Yx = "Sulje", Gx = "Tiedostotyyppi ei sallittu.", qx = "Tiedosto on jo olemassa.", Xx = "Suurin sallittu tiedostokoko on", Zx = "Raahaa tiedostoja ladattavaksi", Jx = "Valitse tiedosto", Qx = "Lataus epäonnistui.", e1 = "Ladataan", t1 = "Ladattu", n1 = "Poista", s1 = "Keskeytä lataus", o1 = "Esikatsele", i1 = "Valitettavasti esikatselua ei ole saatavilla tälle tiedostolle.", r1 = "Näytä lisää kansioita", a1 = "Siirrä kohteeseen", l1 = "Tämä kansio on tyhjä.", c1 = "Valitse kaikki", d1 = "Näytä", u1 = "Ruudukko", h1 = "Lista", f1 = "Avaa", p1 = "Täällä ei ole vielä mitään", m1 = "Nimi", g1 = "Muokattu", y1 = "Koko", v1 = 'Haluatko varmasti poistaa tiedoston "{{fileName}}"?', $1 = "Haluatko varmasti poistaa nämä {{count}} kohdetta?", w1 = "{{percent}}% valmis", x1 = "Peruutettu", S1 = 'Tiedostonimessä ei voi olla seuraavia merkkejä: \\ / : * ? " < > |', b1 = 'Kohteessa on jo kansio nimeltä "{{renameFile}}".', C1 = "Pienennä navigointipaneeli", T1 = "Laajenna navigointipaneeli", k1 = "Koko näyttö", F1 = "Poistu koko näytöstä", P1 = "Muuta käyttöoikeuksia", N1 = "Luku", A1 = "Kirjoitus", E1 = "Suorita", M1 = "Omistaja", D1 = "Ryhmä", L1 = "Muut", V1 = "Käyttöoikeus", R1 = "Käyttöoikeudet", z1 = "Käytä", I1 = "Pakkaa", j1 = "Pura", O1 = "Kohdepolku", U1 = {
  newFolder: Nx,
  upload: Ax,
  paste: Ex,
  changeView: Mx,
  refresh: Dx,
  cut: Lx,
  copy: Vx,
  rename: Rx,
  download: zx,
  delete: "Poista",
  moveToTrash: Ix,
  itemSelected: jx,
  itemsSelected: Ox,
  cancel: Ux,
  clearSelection: Bx,
  completed: Hx,
  fileNameChangeWarning: Kx,
  no: Wx,
  yes: _x,
  close: Yx,
  fileTypeNotAllowed: Gx,
  fileAlreadyExist: qx,
  maxUploadSize: Xx,
  dragFileToUpload: Zx,
  chooseFile: Jx,
  uploadFail: Qx,
  uploading: e1,
  uploaded: t1,
  remove: n1,
  abortUpload: s1,
  preview: o1,
  previewUnavailable: i1,
  showMoreFolder: r1,
  moveTo: a1,
  folderEmpty: l1,
  selectAll: c1,
  view: d1,
  grid: u1,
  list: h1,
  open: f1,
  nothingHereYet: p1,
  name: m1,
  modified: g1,
  size: y1,
  deleteItemConfirm: v1,
  deleteItemsConfirm: $1,
  percentDone: w1,
  canceled: x1,
  invalidFileName: S1,
  folderExists: b1,
  collapseNavigationPane: C1,
  expandNavigationPane: T1,
  enterFullScreen: k1,
  exitFullScreen: F1,
  chmod: P1,
  read: N1,
  write: A1,
  execute: E1,
  owner: M1,
  group: D1,
  others: L1,
  permission: V1,
  permissions: R1,
  apply: z1,
  compress: I1,
  decompress: j1,
  destinationPath: O1
}, B1 = "Nouveau dossier", H1 = "Téléverser", K1 = "Coller", W1 = "Changer la vue", _1 = "Rafraîchir", Y1 = "Couper", G1 = "Copier", q1 = "Renommer", X1 = "Télécharger", Z1 = "Déplacer vers la corbeille", J1 = "élément sélectionné", Q1 = "éléments sélectionnés", eS = "Annuler", tS = "Effacer la sélection", nS = "Terminé", sS = "Si vous modifiez l'extension d'un fichier, celui-ci pourrait devenir inutilisable. Êtes-vous sûr de vouloir le modifier ?", oS = "Non", iS = "Oui", rS = "Fermer", aS = "Type de fichier non autorisé.", lS = "Le fichier existe déjà.", cS = "La taille maximale de téléversement est", dS = "Glissez les fichiers à téléverser", uS = "Choisir un fichier", hS = "Échec du téléversement.", fS = "Téléversement en cours", pS = "Téléversé", mS = "Supprimer", gS = "Annuler le téléversement", yS = "Aperçu", vS = "Désolé ! L'aperçu n'est pas disponible pour ce fichier.", $S = "Afficher plus de dossiers", wS = "Déplacer vers", xS = "Ce dossier est vide.", SS = "Tout sélectionner", bS = "Vue", CS = "Grille", TS = "Liste", kS = "Ouvrir", FS = "Rien ici pour le moment", PS = "Nom", NS = "Modifié", AS = "Taille", ES = 'Êtes-vous sûr de vouloir supprimer "{{fileName}}" ?', MS = "Êtes-vous sûr de vouloir supprimer ces {{count}} éléments ?", DS = "{{percent}}% terminé", LS = "Annulé", VS = 'Un nom de fichier ne peut pas contenir les caractères suivants : \\ / : * ? " < > |', RS = 'Cette destination contient déjà un dossier nommé "{{renameFile}}".', zS = "Réduire le panneau de navigation", IS = "Développer le panneau de navigation", jS = "Plein écran", OS = "Quitter le mode plein écran", US = "Modifier les permissions", BS = "Lire", HS = "Écrire", KS = "Exécuter", WS = "Propriétaire", _S = "Groupe", YS = "Autres", GS = "Permission", qS = "Permissions", XS = "Appliquer", ZS = "Compresser", JS = "Décompresser", QS = "Chemin de destination", eb = {
  newFolder: B1,
  upload: H1,
  paste: K1,
  changeView: W1,
  refresh: _1,
  cut: Y1,
  copy: G1,
  rename: q1,
  download: X1,
  delete: "Supprimer",
  moveToTrash: Z1,
  itemSelected: J1,
  itemsSelected: Q1,
  cancel: eS,
  clearSelection: tS,
  completed: nS,
  fileNameChangeWarning: sS,
  no: oS,
  yes: iS,
  close: rS,
  fileTypeNotAllowed: aS,
  fileAlreadyExist: lS,
  maxUploadSize: cS,
  dragFileToUpload: dS,
  chooseFile: uS,
  uploadFail: hS,
  uploading: fS,
  uploaded: pS,
  remove: mS,
  abortUpload: gS,
  preview: yS,
  previewUnavailable: vS,
  showMoreFolder: $S,
  moveTo: wS,
  folderEmpty: xS,
  selectAll: SS,
  view: bS,
  grid: CS,
  list: TS,
  open: kS,
  nothingHereYet: FS,
  name: PS,
  modified: NS,
  size: AS,
  deleteItemConfirm: ES,
  deleteItemsConfirm: MS,
  percentDone: DS,
  canceled: LS,
  invalidFileName: VS,
  folderExists: RS,
  collapseNavigationPane: zS,
  expandNavigationPane: IS,
  enterFullScreen: jS,
  exitFullScreen: OS,
  chmod: US,
  read: BS,
  write: HS,
  execute: KS,
  owner: WS,
  group: _S,
  others: YS,
  permission: GS,
  permissions: qS,
  apply: XS,
  compress: ZS,
  decompress: JS,
  destinationPath: QS
}, tb = "תיקייה חדשה", nb = "העלה", sb = "הדבק", ob = "שנה תצוגה", ib = "רענן", rb = "גזור", ab = "העתק", lb = "שנה שם", cb = "הורד", db = "העבר לאשפה", ub = "פריט נבחר", hb = "פריטים נבחרו", fb = "בטל", pb = "נקה בחירה", mb = "הושלם", gb = "אם תשנה את סיומת הקובץ, הקובץ עלול להפוך לבלתי שמיש. האם אתה בטוח שברצונך לשנות זאת?", yb = "לא", vb = "כן", $b = "סגור", wb = "סוג הקובץ אינו מורשה.", xb = "הקובץ כבר קיים.", Sb = "גודל העלאה מקסימלי הוא", bb = "גרור קבצים להעלאה", Cb = "בחר קובץ", Tb = "ההעלאה נכשלה.", kb = "מעלה...", Fb = "הועלה", Pb = "הסר", Nb = "בטל העלאה", Ab = "תצוגה מקדימה", Eb = "מצטערים! אין תצוגה מקדימה זמינה לקובץ זה.", Mb = "הצג תיקיות נוספות", Db = "העבר ל", Lb = "התיקייה ריקה.", Vb = "בחר הכל", Rb = "תצוגה", zb = "רשת", Ib = "רשימה", jb = "פתח", Ob = "אין כאן כלום עדיין", Ub = "שם", Bb = "שונה", Hb = "גודל", Kb = 'האם אתה בטוח שברצונך למחוק את "{{fileName}}"?', Wb = "האם אתה בטוח שברצונך למחוק את {{count}} הפריטים האלו?", _b = "{{percent}}% הושלמו", Yb = "בוטל", Gb = 'שם קובץ לא יכול להכיל את התווים הבאים: \\ / : * ? " < > |', qb = 'כבר קיימת תיקייה בשם "{{renameFile}}" במיקום זה.', Xb = "כווץ את לوح הניווט", Zb = "הרחב את לוח הניווט", Jb = "מסך מלא", Qb = "יציאה ממסך מלא", eC = "שנה הרשאות", tC = "קריאה", nC = "כתיבה", sC = "הרצה", oC = "בעלים", iC = "קבוצה", rC = "אחרים", aC = "הרשאה", lC = "הרשאות", cC = "החל", dC = "לדחוס", uC = "לחלץ", hC = "נתיב יעד", fC = {
  newFolder: tb,
  upload: nb,
  paste: sb,
  changeView: ob,
  refresh: ib,
  cut: rb,
  copy: ab,
  rename: lb,
  download: cb,
  delete: "מחק",
  moveToTrash: db,
  itemSelected: ub,
  itemsSelected: hb,
  cancel: fb,
  clearSelection: pb,
  completed: mb,
  fileNameChangeWarning: gb,
  no: yb,
  yes: vb,
  close: $b,
  fileTypeNotAllowed: wb,
  fileAlreadyExist: xb,
  maxUploadSize: Sb,
  dragFileToUpload: bb,
  chooseFile: Cb,
  uploadFail: Tb,
  uploading: kb,
  uploaded: Fb,
  remove: Pb,
  abortUpload: Nb,
  preview: Ab,
  previewUnavailable: Eb,
  showMoreFolder: Mb,
  moveTo: Db,
  folderEmpty: Lb,
  selectAll: Vb,
  view: Rb,
  grid: zb,
  list: Ib,
  open: jb,
  nothingHereYet: Ob,
  name: Ub,
  modified: Bb,
  size: Hb,
  deleteItemConfirm: Kb,
  deleteItemsConfirm: Wb,
  percentDone: _b,
  canceled: Yb,
  invalidFileName: Gb,
  folderExists: qb,
  collapseNavigationPane: Xb,
  expandNavigationPane: Zb,
  enterFullScreen: Jb,
  exitFullScreen: Qb,
  chmod: eC,
  read: tC,
  write: nC,
  execute: sC,
  owner: oC,
  group: iC,
  others: rC,
  permission: aC,
  permissions: lC,
  apply: cC,
  compress: dC,
  decompress: uC,
  destinationPath: hC
}, pC = "नया फ़ोल्डर", mC = "अपलोड करें", gC = "पेस्ट करें", yC = "दृश्य बदलें", vC = "रिफ्रेश करें", $C = "काटें", wC = "कॉपी करें", xC = "नाम बदलें", SC = "डाउनलोड करें", bC = "ट्रैश में ले जाएं", CC = "आइटम चुना गया", TC = "आइटम्स चुने गए", kC = "रद्द करें", FC = "चयन साफ़ करें", PC = "पूर्ण हुआ", NC = "यदि आप फ़ाइल नाम एक्सटेंशन बदलते हैं, तो फ़ाइल अनुपयोगी हो सकती है। क्या आप वाकई इसे बदलना चाहते हैं?", AC = "नहीं", EC = "हाँ", MC = "बंद करें", DC = "फ़ाइल प्रकार की अनुमति नहीं है।", LC = "फ़ाइल पहले से मौजूद है।", VC = "अधिकतम अपलोड आकार है", RC = "अपलोड करने के लिए फ़ाइलें खींचें", zC = "फ़ाइल चुनें", IC = "अपलोड विफल रहा।", jC = "अपलोड हो रहा है", OC = "अपलोड हो गया", UC = "हटाएं", BC = "अपलोड रोकें", HC = "पूर्वावलोकन", KC = "माफ़ कीजिए! इस फ़ाइल के लिए पूर्वावलोकन उपलब्ध नहीं है।", WC = "और फ़ोल्डर दिखाएँ", _C = "इसमें ले जाएँ", YC = "यह फ़ोल्डर खाली है।", GC = "सभी का चयन करें", qC = "दृश्य", XC = "ग्रिड", ZC = "सूची", JC = "खोलें", QC = "यहाँ अभी कुछ नहीं है", eT = "नाम", tT = "परिवर्तित", nT = "आकार", sT = 'क्या आप वाकई "{{fileName}}" को हटाना चाहते हैं?', oT = "क्या आप वाकई इन {{count}} आइटम्स को हटाना चाहते हैं?", iT = "{{percent}}% पूर्ण", rT = "रद्द किया गया", aT = 'फ़ाइल नाम में निम्नलिखित वर्ण नहीं हो सकते: \\ / : * ? " < > |', lT = 'इस स्थान पर "{{renameFile}}" नाम का एक फ़ोल्डर पहले से मौजूद है।', cT = "नेविगेशन पैन को संकुचित करें", dT = "नेविगेशन पैन को विस्तारित करें", uT = "पूर्ण स्क्रीन", hT = "पूर्ण स्क्रीन से बाहर निकलें", fT = "अनुमतियाँ बदलें", pT = "पढ़ें", mT = "लिखें", gT = "निष्पादित", yT = "मालिक", vT = "समूह", $T = "अन्य", wT = "अनुमति", xT = "अनुमतियाँ", ST = "लागू करें", bT = "संकुचित करें", CT = "विस्तारित करें", TT = "गंतव्य पथ", kT = {
  newFolder: pC,
  upload: mC,
  paste: gC,
  changeView: yC,
  refresh: vC,
  cut: $C,
  copy: wC,
  rename: xC,
  download: SC,
  delete: "हटाएं",
  moveToTrash: bC,
  itemSelected: CC,
  itemsSelected: TC,
  cancel: kC,
  clearSelection: FC,
  completed: PC,
  fileNameChangeWarning: NC,
  no: AC,
  yes: EC,
  close: MC,
  fileTypeNotAllowed: DC,
  fileAlreadyExist: LC,
  maxUploadSize: VC,
  dragFileToUpload: RC,
  chooseFile: zC,
  uploadFail: IC,
  uploading: jC,
  uploaded: OC,
  remove: UC,
  abortUpload: BC,
  preview: HC,
  previewUnavailable: KC,
  showMoreFolder: WC,
  moveTo: _C,
  folderEmpty: YC,
  selectAll: GC,
  view: qC,
  grid: XC,
  list: ZC,
  open: JC,
  nothingHereYet: QC,
  name: eT,
  modified: tT,
  size: nT,
  deleteItemConfirm: sT,
  deleteItemsConfirm: oT,
  percentDone: iT,
  canceled: rT,
  invalidFileName: aT,
  folderExists: lT,
  collapseNavigationPane: cT,
  expandNavigationPane: dT,
  enterFullScreen: uT,
  exitFullScreen: hT,
  chmod: fT,
  read: pT,
  write: mT,
  execute: gT,
  owner: yT,
  group: vT,
  others: $T,
  permission: wT,
  permissions: xT,
  apply: ST,
  compress: bT,
  decompress: CT,
  destinationPath: TT
}, FT = "Nuova cartella", PT = "Carica", NT = "Incolla", AT = "Cambia vista", ET = "Ricarica", MT = "Taglia", DT = "Copia", LT = "Rinomina", VT = "Scarica", RT = "Sposta nel cestino", zT = "elemento selezionato", IT = "elementi selezionati", jT = "Annulla", OT = "Pulisci selezione", UT = "Completato", BT = "Se cambi l'estensione del file, potrebbe diventare inutilizzabile. Sei sicuro di volerlo fare?", HT = "No", KT = "Sì", WT = "Chiudi", _T = "Tipo di file non consentito.", YT = "Il file esiste già.", GT = "La dimensione massima di caricamento è", qT = "Trascina i file per caricarli", XT = "Scegli file", ZT = "Caricamento fallito.", JT = "Caricamento in corso", QT = "Caricato", ek = "Rimuovi", tk = "Annulla caricamento", nk = "Anteprima", sk = "Spiacenti! L'anteprima non è disponibile per questo file.", ok = "Mostra altre cartelle", ik = "Sposta in", rk = "Questa cartella è vuota.", ak = "Seleziona tutto", lk = "Vista", ck = "Griglia", dk = "Lista", uk = "Apri", hk = "Niente qui per ora", fk = "Nome", pk = "Modificato", mk = "Dimensione", gk = 'Sei sicuro di voler eliminare "{{fileName}}"?', yk = "Sei sicuro di voler eliminare questi {{count}} elementi?", vk = "{{percent}}% completato", $k = "Annullato", wk = 'Un nome di file non può contenere nessuno dei seguenti caratteri: \\ / : * ? " < > |', xk = 'Questa destinazione contiene già una cartella chiamata "{{renameFile}}".', Sk = "Comprimi pannello di navigazione", bk = "Espandi pannello di navigazione", Ck = "Schermo intero", Tk = "Esci da schermo intero", kk = "Modifica permessi", Fk = "Lettura", Pk = "Scrittura", Nk = "Esecuzione", Ak = "Proprietario", Ek = "Gruppo", Mk = "Altri", Dk = "Permesso", Lk = "Permessi", Vk = "Applica", Rk = "Comprimi", zk = "Decomprimi", Ik = "Percorso di destinazione", jk = {
  newFolder: FT,
  upload: PT,
  paste: NT,
  changeView: AT,
  refresh: ET,
  cut: MT,
  copy: DT,
  rename: LT,
  download: VT,
  delete: "Elimina",
  moveToTrash: RT,
  itemSelected: zT,
  itemsSelected: IT,
  cancel: jT,
  clearSelection: OT,
  completed: UT,
  fileNameChangeWarning: BT,
  no: HT,
  yes: KT,
  close: WT,
  fileTypeNotAllowed: _T,
  fileAlreadyExist: YT,
  maxUploadSize: GT,
  dragFileToUpload: qT,
  chooseFile: XT,
  uploadFail: ZT,
  uploading: JT,
  uploaded: QT,
  remove: ek,
  abortUpload: tk,
  preview: nk,
  previewUnavailable: sk,
  showMoreFolder: ok,
  moveTo: ik,
  folderEmpty: rk,
  selectAll: ak,
  view: lk,
  grid: ck,
  list: dk,
  open: uk,
  nothingHereYet: hk,
  name: fk,
  modified: pk,
  size: mk,
  deleteItemConfirm: gk,
  deleteItemsConfirm: yk,
  percentDone: vk,
  canceled: $k,
  invalidFileName: wk,
  folderExists: xk,
  collapseNavigationPane: Sk,
  expandNavigationPane: bk,
  enterFullScreen: Ck,
  exitFullScreen: Tk,
  chmod: kk,
  read: Fk,
  write: Pk,
  execute: Nk,
  owner: Ak,
  group: Ek,
  others: Mk,
  permission: Dk,
  permissions: Lk,
  apply: Vk,
  compress: Rk,
  decompress: zk,
  destinationPath: Ik
}, Ok = "新しいフォルダー", Uk = "アップロード", Bk = "貼り付け", Hk = "ビューを変更", Kk = "更新", Wk = "切り取り", _k = "コピー", Yk = "名前変更", Gk = "ダウンロード", qk = "ゴミ箱に移動", Xk = "アイテムが選択されました", Zk = "{{count}} アイテムが選択されました", Jk = "キャンセル", Qk = "選択をクリア", eF = "完了", tF = "ファイル拡張子を変更すると、ファイルが使えなくなる場合があります。本当に変更しますか？", nF = "いいえ", sF = "はい", oF = "閉じる", iF = "ファイルタイプは許可されていません。", rF = "ファイルはすでに存在します。", aF = "最大アップロードサイズは", lF = "ファイルをドラッグしてアップロード", cF = "ファイルを選択", dF = "アップロード失敗。", uF = "アップロード中", hF = "アップロード済み", fF = "削除", pF = "アップロード中止", mF = "プレビュー", gF = "申し訳ありません！このファイルのプレビューは利用できません。", yF = "さらにフォルダーを表示", vF = "移動先", $F = "このフォルダーは空です。", wF = "すべて選択", xF = "ビュー", SF = "グリッド", bF = "リスト", CF = "開く", TF = "まだ何もありません", kF = "名前", FF = "修正日", PF = "サイズ", NF = '"{{fileName}}" を削除してもよろしいですか？', AF = "{{count}} 件のアイテムを削除してもよろしいですか？", EF = "{{percent}}% 完了", MF = "キャンセルしました", DF = 'ファイル名には以下の文字を含めることはできません：\\ / : * ? " < > |', LF = 'この宛先には "{{renameFile}}" という名前のフォルダーがすでに存在します。', VF = "ナビゲーションペインを折りたたむ", RF = "ナビゲーションペインを展開", zF = "全画面表示", IF = "全画面表示を終了", jF = "権限を変更", OF = "読み取り", UF = "書き込み", BF = "実行", HF = "所有者", KF = "グループ", WF = "その他", _F = "権限", YF = "権限", GF = "適用", qF = "圧縮", XF = "解凍", ZF = "転送先パス", JF = {
  newFolder: Ok,
  upload: Uk,
  paste: Bk,
  changeView: Hk,
  refresh: Kk,
  cut: Wk,
  copy: _k,
  rename: Yk,
  download: Gk,
  delete: "削除",
  moveToTrash: qk,
  itemSelected: Xk,
  itemsSelected: Zk,
  cancel: Jk,
  clearSelection: Qk,
  completed: eF,
  fileNameChangeWarning: tF,
  no: nF,
  yes: sF,
  close: oF,
  fileTypeNotAllowed: iF,
  fileAlreadyExist: rF,
  maxUploadSize: aF,
  dragFileToUpload: lF,
  chooseFile: cF,
  uploadFail: dF,
  uploading: uF,
  uploaded: hF,
  remove: fF,
  abortUpload: pF,
  preview: mF,
  previewUnavailable: gF,
  showMoreFolder: yF,
  moveTo: vF,
  folderEmpty: $F,
  selectAll: wF,
  view: xF,
  grid: SF,
  list: bF,
  open: CF,
  nothingHereYet: TF,
  name: kF,
  modified: FF,
  size: PF,
  deleteItemConfirm: NF,
  deleteItemsConfirm: AF,
  percentDone: EF,
  canceled: MF,
  invalidFileName: DF,
  folderExists: LF,
  collapseNavigationPane: VF,
  expandNavigationPane: RF,
  enterFullScreen: zF,
  exitFullScreen: IF,
  chmod: jF,
  read: OF,
  write: UF,
  execute: BF,
  owner: HF,
  group: KF,
  others: WF,
  permission: _F,
  permissions: YF,
  apply: GF,
  compress: qF,
  decompress: XF,
  destinationPath: ZF
}, QF = "새 폴더", eP = "업로드", tP = "붙여넣기", nP = "보기 변경", sP = "새로 고침", oP = "잘라내기", iP = "복사", rP = "이름 바꾸기", aP = "다운로드", lP = "휴지통으로 이동", cP = "항목 선택됨", dP = "개 항목 선택됨", uP = "취소", hP = "선택 지우기", fP = "완료됨", pP = "파일 확장자를 변경하면 사용할 수 없게 될 수 있습니다. 정말로 변경하시겠습니까?", mP = "아니오", gP = "예", yP = "닫기", vP = "허용되지 않는 파일 형식입니다.", $P = "파일이 이미 존재합니다.", wP = "최대 업로드 크기", xP = "업로드하려면 파일을 끌어오세요", SP = "파일 선택", bP = "업로드 실패", CP = "업로드 중", TP = "업로드 완료", kP = "제거", FP = "업로드 중단", PP = "미리보기", NP = "죄송합니다! 이 파일은 미리보기를 제공하지 않습니다.", AP = "더 많은 폴더 보기", EP = "이동", MP = "이 폴더는 비어 있습니다.", DP = "전체 선택", LP = "보기", VP = "그리드", RP = "목록", zP = "열기", IP = "아직 아무것도 없습니다", jP = "이름", OP = "수정됨", UP = "크기", BP = '"{{fileName}}" 파일을 삭제하시겠습니까?', HP = "{{count}}개의 항목을 삭제하시겠습니까?", KP = "{{percent}}% 완료", WP = "취소됨", _P = '파일 이름에는 다음 문자를 사용할 수 없습니다: \\ / : * ? " < > |', YP = '해당 위치에 "{{renameFile}}" 폴더가 이미 있습니다.', GP = "탐색 창 축소", qP = "탐색 창 확장", XP = "전체 화면", ZP = "전체 화면 종료", JP = "권한 변경", QP = "읽기", e2 = "쓰기", t2 = "실행", n2 = "소유자", s2 = "그룹", o2 = "기타", i2 = "권한", r2 = "권한", a2 = "적용", l2 = "압축", c2 = "압축 풀기", d2 = "대상 경로", u2 = {
  newFolder: QF,
  upload: eP,
  paste: tP,
  changeView: nP,
  refresh: sP,
  cut: oP,
  copy: iP,
  rename: rP,
  download: aP,
  delete: "삭제",
  moveToTrash: lP,
  itemSelected: cP,
  itemsSelected: dP,
  cancel: uP,
  clearSelection: hP,
  completed: fP,
  fileNameChangeWarning: pP,
  no: mP,
  yes: gP,
  close: yP,
  fileTypeNotAllowed: vP,
  fileAlreadyExist: $P,
  maxUploadSize: wP,
  dragFileToUpload: xP,
  chooseFile: SP,
  uploadFail: bP,
  uploading: CP,
  uploaded: TP,
  remove: kP,
  abortUpload: FP,
  preview: PP,
  previewUnavailable: NP,
  showMoreFolder: AP,
  moveTo: EP,
  folderEmpty: MP,
  selectAll: DP,
  view: LP,
  grid: VP,
  list: RP,
  open: zP,
  nothingHereYet: IP,
  name: jP,
  modified: OP,
  size: UP,
  deleteItemConfirm: BP,
  deleteItemsConfirm: HP,
  percentDone: KP,
  canceled: WP,
  invalidFileName: _P,
  folderExists: YP,
  collapseNavigationPane: GP,
  expandNavigationPane: qP,
  enterFullScreen: XP,
  exitFullScreen: ZP,
  chmod: JP,
  read: QP,
  write: e2,
  execute: t2,
  owner: n2,
  group: s2,
  others: o2,
  permission: i2,
  permissions: r2,
  apply: a2,
  compress: l2,
  decompress: c2,
  destinationPath: d2
}, h2 = "Ny mappe", f2 = "Last opp", p2 = "Lim inn", m2 = "Bytt visning", g2 = "Oppdater", y2 = "Klipp ut", v2 = "Kopier", $2 = "Gi nytt navn", w2 = "Last ned", x2 = "Flytt til papirkurven", S2 = "element valgt", b2 = "elementer valgt", C2 = "Avbryt", T2 = "Fjern utvalg", k2 = "Fullført", F2 = "Hvis du endrer en filendelse, kan filen bli ubrukelig. Er du sikker på at du vil endre den?", P2 = "Nei", N2 = "Ja", A2 = "Lukk", E2 = "Filtypen er ikke tillatt.", M2 = "Filen finnes allerede.", D2 = "Maksimal opplastingsstørrelse er", L2 = "Dra filer for å laste opp", V2 = "Velg fil", R2 = "Opplasting mislyktes.", z2 = "Laster opp", I2 = "Lastet opp", j2 = "Fjern", O2 = "Avbryt opplasting", U2 = "Forhåndsvis", B2 = "Beklager! Forhåndsvisning er ikke tilgjengelig for denne filen.", H2 = "Vis flere mapper", K2 = "Flytt til", W2 = "Denne mappen er tom.", _2 = "Velg alle", Y2 = "Vis", G2 = "Rutenett", q2 = "Liste", X2 = "Åpne", Z2 = "Ingenting her ennå", J2 = "Navn", Q2 = "Endret", eN = "Størrelse", tN = "Er du sikker på at du vil slette «{{fileName}}»?", nN = "Er du sikker på at du vil slette disse {{count}} elementene?", sN = "{{percent}}% ferdig", oN = "Avbrutt", iN = 'Et filnavn kan ikke inneholde noen av følgende tegn: \\ / : * ? " < > |', rN = "Denne destinasjonen inneholder allerede en mappe med navnet «{{renameFile}}».", aN = "Skjul navigasjonsrute", lN = "Utvid navigasjonsrute", cN = "Fullskjerm", dN = "Avslutt fullskjerm", uN = "Endre tillatelser", hN = "Les", fN = "Skriv", pN = "Kjør", mN = "Eier", gN = "Gruppe", yN = "Andre", vN = "Tillatelse", $N = "Tillatelser", wN = "Bruk", xN = "Komprimer", SN = "Dekomprimer", bN = "Destinasjonssti", CN = {
  newFolder: h2,
  upload: f2,
  paste: p2,
  changeView: m2,
  refresh: g2,
  cut: y2,
  copy: v2,
  rename: $2,
  download: w2,
  delete: "Slett",
  moveToTrash: x2,
  itemSelected: S2,
  itemsSelected: b2,
  cancel: C2,
  clearSelection: T2,
  completed: k2,
  fileNameChangeWarning: F2,
  no: P2,
  yes: N2,
  close: A2,
  fileTypeNotAllowed: E2,
  fileAlreadyExist: M2,
  maxUploadSize: D2,
  dragFileToUpload: L2,
  chooseFile: V2,
  uploadFail: R2,
  uploading: z2,
  uploaded: I2,
  remove: j2,
  abortUpload: O2,
  preview: U2,
  previewUnavailable: B2,
  showMoreFolder: H2,
  moveTo: K2,
  folderEmpty: W2,
  selectAll: _2,
  view: Y2,
  grid: G2,
  list: q2,
  open: X2,
  nothingHereYet: Z2,
  name: J2,
  modified: Q2,
  size: eN,
  deleteItemConfirm: tN,
  deleteItemsConfirm: nN,
  percentDone: sN,
  canceled: oN,
  invalidFileName: iN,
  folderExists: rN,
  collapseNavigationPane: aN,
  expandNavigationPane: lN,
  enterFullScreen: cN,
  exitFullScreen: dN,
  chmod: uN,
  read: hN,
  write: fN,
  execute: pN,
  owner: mN,
  group: gN,
  others: yN,
  permission: vN,
  permissions: $N,
  apply: wN,
  compress: xN,
  decompress: SN,
  destinationPath: bN
}, TN = "Nova pasta", kN = "Carregar", FN = "Colar", PN = "Alterar visualização", NN = "Atualizar", AN = "Cortar", EN = "Copiar", MN = "Renomear", DN = "Baixar", LN = "Mover para a lixeira", VN = "item selecionado", RN = "itens selecionados", zN = "Cancelar", IN = "Limpar seleção", jN = "Concluído", ON = "Se você alterar a extensão do arquivo, ele pode se tornar inutilizável. Tem certeza de que deseja fazer isso?", UN = "Não", BN = "Sim", HN = "Fechar", KN = "Tipo de arquivo não permitido.", WN = "Arquivo já existe.", _N = "Tamanho máximo de upload é", YN = "Arraste os arquivos para carregar", GN = "Escolher arquivo", qN = "Falha no upload.", XN = "Carregando", ZN = "Carregado", JN = "Remover", QN = "Abortar upload", eA = "Visualizar", tA = "Desculpe! Não há visualização disponível para este arquivo.", nA = "Mostrar mais pastas", sA = "Mover para", oA = "Esta pasta está vazia.", iA = "Selecionar tudo", rA = "Visualização", aA = "Grade", lA = "Lista", cA = "Abrir", dA = "Nada aqui ainda", uA = "Nome", hA = "Modificado", fA = "Tamanho", pA = 'Tem certeza de que deseja excluir "{{fileName}}"?', mA = "Tem certeza de que deseja excluir esses {{count}} itens?", gA = "{{percent}}% concluído", yA = "Cancelado", vA = 'Um nome de arquivo não pode conter nenhum dos seguintes caracteres: \\ / : * ? " < > |', $A = 'Já existe uma pasta com o nome "{{renameFile}}" neste local.', wA = "Recolher painel de navegação", xA = "Expandir painel de navegação", SA = "Tela cheia", bA = "Sair da tela cheia", CA = "Alterar permissões", TA = "Leitura", kA = "Escrita", FA = "Execução", PA = "Proprietário", NA = "Grupo", AA = "Outros", EA = "Permissão", MA = "Permissões", DA = "Aplicar", LA = "Comprimir", VA = "Descomprimir", RA = "Caminho de destino", zA = {
  newFolder: TN,
  upload: kN,
  paste: FN,
  changeView: PN,
  refresh: NN,
  cut: AN,
  copy: EN,
  rename: MN,
  download: DN,
  delete: "Excluir",
  moveToTrash: LN,
  itemSelected: VN,
  itemsSelected: RN,
  cancel: zN,
  clearSelection: IN,
  completed: jN,
  fileNameChangeWarning: ON,
  no: UN,
  yes: BN,
  close: HN,
  fileTypeNotAllowed: KN,
  fileAlreadyExist: WN,
  maxUploadSize: _N,
  dragFileToUpload: YN,
  chooseFile: GN,
  uploadFail: qN,
  uploading: XN,
  uploaded: ZN,
  remove: JN,
  abortUpload: QN,
  preview: eA,
  previewUnavailable: tA,
  showMoreFolder: nA,
  moveTo: sA,
  folderEmpty: oA,
  selectAll: iA,
  view: rA,
  grid: aA,
  list: lA,
  open: cA,
  nothingHereYet: dA,
  name: uA,
  modified: hA,
  size: fA,
  deleteItemConfirm: pA,
  deleteItemsConfirm: mA,
  percentDone: gA,
  canceled: yA,
  invalidFileName: vA,
  folderExists: $A,
  collapseNavigationPane: wA,
  expandNavigationPane: xA,
  enterFullScreen: SA,
  exitFullScreen: bA,
  chmod: CA,
  read: TA,
  write: kA,
  execute: FA,
  owner: PA,
  group: NA,
  others: AA,
  permission: EA,
  permissions: MA,
  apply: DA,
  compress: LA,
  decompress: VA,
  destinationPath: RA
}, IA = "Nova pasta", jA = "Carregar", OA = "Colar", UA = "Mudar vista", BA = "Atualizar", HA = "Cortar", KA = "Copiar", WA = "Renomear", _A = "Transferir", YA = "Mover para o lixo", GA = "item selecionado", qA = "itens selecionados", XA = "Cancelar", ZA = "Limpar seleção", JA = "Concluído", QA = "Se alterar a extensão de um ficheiro, este pode deixar de funcionar corretamente. Tem a certeza de que deseja alterá-la?", eE = "Não", tE = "Sim", nE = "Fechar", sE = "Tipo de ficheiro não permitido.", oE = "O ficheiro já existe.", iE = "O tamanho máximo de carregamento é", rE = "Arraste os ficheiros para carregar", aE = "Escolher ficheiro", lE = "Falha no carregamento.", cE = "A carregar", dE = "Carregado", uE = "Remover", hE = "Cancelar carregamento", fE = "Pré-visualizar", pE = "Lamentamos! A pré-visualização não está disponível para este ficheiro.", mE = "Mostrar mais pastas", gE = "Mover para", yE = "Esta pasta está vazia.", vE = "Selecionar tudo", $E = "Vista", wE = "Grelha", xE = "Lista", SE = "Abrir", bE = "Ainda não há nada aqui", CE = "Nome", TE = "Modificado", kE = "Tamanho", FE = 'Tem a certeza de que deseja eliminar "{{fileName}}"?', PE = "Tem a certeza de que deseja eliminar estes {{count}} itens?", NE = "{{percent}}% concluído", AE = "Cancelado", EE = 'O nome do ficheiro não pode conter nenhum dos seguintes caracteres: \\ / : * ? " < > |', ME = 'O destino já contém uma pasta chamada "{{renameFile}}".', DE = "Recolher painel de navegação", LE = "Expandir painel de navegação", VE = "Ecrã inteiro", RE = "Sair do ecrã inteiro", zE = "Alterar permissões", IE = "Leitura", jE = "Escrita", OE = "Execução", UE = "Proprietário", BE = "Grupo", HE = "Outros", KE = "Permissão", WE = "Permissões", _E = "Aplicar", YE = "Comprimir", GE = "Descomprimir", qE = "Caminho de destino", XE = {
  newFolder: IA,
  upload: jA,
  paste: OA,
  changeView: UA,
  refresh: BA,
  cut: HA,
  copy: KA,
  rename: WA,
  download: _A,
  delete: "Eliminar",
  moveToTrash: YA,
  itemSelected: GA,
  itemsSelected: qA,
  cancel: XA,
  clearSelection: ZA,
  completed: JA,
  fileNameChangeWarning: QA,
  no: eE,
  yes: tE,
  close: nE,
  fileTypeNotAllowed: sE,
  fileAlreadyExist: oE,
  maxUploadSize: iE,
  dragFileToUpload: rE,
  chooseFile: aE,
  uploadFail: lE,
  uploading: cE,
  uploaded: dE,
  remove: uE,
  abortUpload: hE,
  preview: fE,
  previewUnavailable: pE,
  showMoreFolder: mE,
  moveTo: gE,
  folderEmpty: yE,
  selectAll: vE,
  view: $E,
  grid: wE,
  list: xE,
  open: SE,
  nothingHereYet: bE,
  name: CE,
  modified: TE,
  size: kE,
  deleteItemConfirm: FE,
  deleteItemsConfirm: PE,
  percentDone: NE,
  canceled: AE,
  invalidFileName: EE,
  folderExists: ME,
  collapseNavigationPane: DE,
  expandNavigationPane: LE,
  enterFullScreen: VE,
  exitFullScreen: RE,
  chmod: zE,
  read: IE,
  write: jE,
  execute: OE,
  owner: UE,
  group: BE,
  others: HE,
  permission: KE,
  permissions: WE,
  apply: _E,
  compress: YE,
  decompress: GE,
  destinationPath: qE
}, ZE = "Новая папка", JE = "Загрузить", QE = "Вставить", eM = "Изменить вид", tM = "Обновить", nM = "Вырезать", sM = "Копировать", oM = "Переименовать", iM = "Скачать", rM = "Переместить в корзину", aM = "выбран элемент", lM = "выбрано {{count}} элементов", cM = "Отменить", dM = "Очистить выбор", uM = "Завершено", hM = "Если вы измените расширение файла, файл может стать неисправным. Вы уверены, что хотите изменить его?", fM = "Нет", pM = "Да", mM = "Закрыть", gM = "Тип файла не разрешен.", yM = "Файл уже существует.", vM = "Максимальный размер загрузки:", $M = "Перетащите файлы для загрузки", wM = "Выбрать файл", xM = "Загрузка не удалась.", SM = "Загрузка", bM = "Загружено", CM = "Удалить", TM = "Прервать загрузку", kM = "Предпросмотр", FM = "Извините! Предпросмотр для этого файла недоступен.", PM = "Показать больше папок", NM = "Переместить в", AM = "Эта папка пуста.", EM = "Выбрать все", MM = "Вид", DM = "Сетка", LM = "Список", VM = "Открыть", RM = "Здесь еще ничего нет", zM = "Имя", IM = "Изменено", jM = "Размер", OM = 'Вы уверены, что хотите удалить "{{fileName}}"?', UM = "Вы уверены, что хотите удалить эти {{count}} элементы?", BM = "{{percent}}% завершено", HM = "Отменено", KM = 'Имя файла не может содержать следующие символы: \\ / : * ? " < > |', WM = 'В этом местоположении уже существует папка с именем "{{renameFile}}".', _M = "Свернуть панель навигации", YM = "Развернуть панель навигации", GM = "Полноэкранный режим", qM = "Выйти из полноэкранного режима", XM = "Изменить права доступа", ZM = "Чтение", JM = "Запись", QM = "Выполнение", eD = "Владелец", tD = "Группа", nD = "Другие", sD = "Право доступа", oD = "Права доступа", iD = "Применить", rD = "Сжать", aD = "Распаковать", lD = "Путь назначения", cD = {
  newFolder: ZE,
  upload: JE,
  paste: QE,
  changeView: eM,
  refresh: tM,
  cut: nM,
  copy: sM,
  rename: oM,
  download: iM,
  delete: "Удалить",
  moveToTrash: rM,
  itemSelected: aM,
  itemsSelected: lM,
  cancel: cM,
  clearSelection: dM,
  completed: uM,
  fileNameChangeWarning: hM,
  no: fM,
  yes: pM,
  close: mM,
  fileTypeNotAllowed: gM,
  fileAlreadyExist: yM,
  maxUploadSize: vM,
  dragFileToUpload: $M,
  chooseFile: wM,
  uploadFail: xM,
  uploading: SM,
  uploaded: bM,
  remove: CM,
  abortUpload: TM,
  preview: kM,
  previewUnavailable: FM,
  showMoreFolder: PM,
  moveTo: NM,
  folderEmpty: AM,
  selectAll: EM,
  view: MM,
  grid: DM,
  list: LM,
  open: VM,
  nothingHereYet: RM,
  name: zM,
  modified: IM,
  size: jM,
  deleteItemConfirm: OM,
  deleteItemsConfirm: UM,
  percentDone: BM,
  canceled: HM,
  invalidFileName: KM,
  folderExists: WM,
  collapseNavigationPane: _M,
  expandNavigationPane: YM,
  enterFullScreen: GM,
  exitFullScreen: qM,
  chmod: XM,
  read: ZM,
  write: JM,
  execute: QM,
  owner: eD,
  group: tD,
  others: nD,
  permission: sD,
  permissions: oD,
  apply: iD,
  compress: rD,
  decompress: aD,
  destinationPath: lD
}, dD = "Ny mapp", uD = "Ladda upp", hD = "Klistra in", fD = "Byt vy", pD = "Uppdatera", mD = "Klipp ut", gD = "Kopiera", yD = "Byt namn", vD = "Ladda ner", $D = "Flytta till papperskorgen", wD = "post vald", xD = "poster valda", SD = "Avbryt", bD = "Rensa markering", CD = "Färdig", TD = "Om du ändrar filändelsen kan filen bli oanvändbar. Är du säker på att du vill ändra den?", kD = "Nej", FD = "Ja", PD = "Stäng", ND = "Filtypen är inte tillåten.", AD = "Filen finns redan.", ED = "Maximal uppladdningsstorlek är", MD = "Dra filer hit för uppladdning", DD = "Välj fil", LD = "Uppladdning misslyckades.", VD = "Laddar upp", RD = "Uppladdad", zD = "Ta bort", ID = "Avbryt uppladdning", jD = "Förhandsgranska", OD = "Förhandsgranskning är inte tillgänglig för denna fil.", UD = "Visa fler mappar", BD = "Flytta till", HD = "Den här mappen är tom.", KD = "Markera allt", WD = "Visa", _D = "Rutnät", YD = "Lista", GD = "Öppna", qD = "Inget här än", XD = "Namn", ZD = "Ändrad", JD = "Storlek", QD = 'Vill du verkligen radera "{{fileName}}"?', eL = "Vill du verkligen radera dessa {{count}} poster?", tL = "{{percent}}% klar", nL = "Avbruten", sL = 'Ett filnamn får inte innehålla något av följande tecken: \\ / : * ? " < > |', oL = 'Den här platsen innehåller redan en mapp med namnet "{{renameFile}}".', iL = "Dölj navigationsfönster", rL = "Visa navigationsfönster", aL = "Helskärm", lL = "Avsluta helskärm", cL = "Ändra behörigheter", dL = "Läs", uL = "Skriv", hL = "Kör", fL = "Ägare", pL = "Grupp", mL = "Andra", gL = "Behörighet", yL = "Behörigheter", vL = "Tillämpa", $L = "Komprimera", wL = "Extrahera", xL = "Målsökväg", SL = {
  newFolder: dD,
  upload: uD,
  paste: hD,
  changeView: fD,
  refresh: pD,
  cut: mD,
  copy: gD,
  rename: yD,
  download: vD,
  delete: "Radera",
  moveToTrash: $D,
  itemSelected: wD,
  itemsSelected: xD,
  cancel: SD,
  clearSelection: bD,
  completed: CD,
  fileNameChangeWarning: TD,
  no: kD,
  yes: FD,
  close: PD,
  fileTypeNotAllowed: ND,
  fileAlreadyExist: AD,
  maxUploadSize: ED,
  dragFileToUpload: MD,
  chooseFile: DD,
  uploadFail: LD,
  uploading: VD,
  uploaded: RD,
  remove: zD,
  abortUpload: ID,
  preview: jD,
  previewUnavailable: OD,
  showMoreFolder: UD,
  moveTo: BD,
  folderEmpty: HD,
  selectAll: KD,
  view: WD,
  grid: _D,
  list: YD,
  open: GD,
  nothingHereYet: qD,
  name: XD,
  modified: ZD,
  size: JD,
  deleteItemConfirm: QD,
  deleteItemsConfirm: eL,
  percentDone: tL,
  canceled: nL,
  invalidFileName: sL,
  folderExists: oL,
  collapseNavigationPane: iL,
  expandNavigationPane: rL,
  enterFullScreen: aL,
  exitFullScreen: lL,
  chmod: cL,
  read: dL,
  write: uL,
  execute: hL,
  owner: fL,
  group: pL,
  others: mL,
  permission: gL,
  permissions: yL,
  apply: vL,
  compress: $L,
  decompress: wL,
  destinationPath: xL
}, bL = "Yeni Klasör", CL = "Dosya Yükle", TL = "Yapıştır", kL = "Görünümü Değiştir", FL = "Yenile", PL = "Kes", NL = "Kopyala", AL = "Yeniden İsimlendir", EL = "İndir", ML = "Çöp kutusuna taşı", DL = "öğe seçildi", LL = "seçilen öğeler", VL = "İptal", RL = "Seçimi Temizle", zL = "Tamamlandı", IL = "Dosya adı aşağıdaki karakterlerden hiçbirini içeremez:", jL = "Bir dosya adı uzantısını değiştirirseniz, dosya kullanılamaz hale gelebilir. Bunu değiştirmek istediğinizden emin misiniz?", OL = "Hayır", UL = "Evet", BL = "Kapalı", HL = "Dosya türüne izin verilmiyor.", KL = "Dosya zaten mevcut.", WL = "Maksimum yükleme boyutu", _L = "Yüklemek için dosyaları sürükleyin", YL = "Dosya Seç", GL = "Yükleme hatası.", qL = "Yükleniyor", XL = "Yüklendi", ZL = "Kaldır", JL = "Yüklemeyi İptal Et", QL = "Görünüm", eV = "Üzgünüz! Bu dosya için önizleme mevcut değil.", tV = "Daha fazla klasör göster", nV = "Burya Taşı", sV = "Bu klasör boş.", oV = "Hepsini Seç", iV = "Görünüm", rV = "Izgara", aV = "Liste", lV = "Aç", cV = "Henüz hiçbir şey yok", dV = "Ad", uV = "Değiştirilme Tarihi", hV = "Boyut", fV = '"{{fileName}}" dosyasını silmek istediğinizden emin misiniz?', pV = "{{count}} öğeyi silmek istediğinizden emin misiniz?", mV = "%{{percent}} tamamlandı", gV = "İptal edildi", yV = 'Bir dosya adı aşağıdaki karakterlerden hiçbirini içeremez: \\ / : * ? " < > |', vV = 'Bu konumda "{{renameFile}}" adında bir klasör zaten var.', $V = "Gezinti Panelini Daralt", wV = "Gezinti Panelini Genişlet", xV = "Tam ekran", SV = "Tam ekrandan çık", bV = "İzinleri değiştir", CV = "Okuma", TV = "Yazma", kV = "Çalıştırma", FV = "Sahip", PV = "Grup", NV = "Diğerleri", AV = "İzin", EV = "İzinler", MV = "Uygula", DV = "Sıkıştır", LV = "Dışarı Aktar", VV = "Hedef Yol", RV = {
  newFolder: bL,
  upload: CL,
  paste: TL,
  changeView: kL,
  refresh: FL,
  cut: PL,
  copy: NL,
  rename: AL,
  download: EL,
  delete: "Sil",
  moveToTrash: ML,
  itemSelected: DL,
  itemsSelected: LL,
  cancel: VL,
  clearSelection: RL,
  completed: zL,
  folderErrorMessage: IL,
  fileNameChangeWarning: jL,
  no: OL,
  yes: UL,
  close: BL,
  fileTypeNotAllowed: HL,
  fileAlreadyExist: KL,
  maxUploadSize: WL,
  dragFileToUpload: _L,
  chooseFile: YL,
  uploadFail: GL,
  uploading: qL,
  uploaded: XL,
  remove: ZL,
  abortUpload: JL,
  preview: QL,
  previewUnavailable: eV,
  showMoreFolder: tV,
  moveTo: nV,
  folderEmpty: sV,
  selectAll: oV,
  view: iV,
  grid: rV,
  list: aV,
  open: lV,
  nothingHereYet: cV,
  name: dV,
  modified: uV,
  size: hV,
  deleteItemConfirm: fV,
  deleteItemsConfirm: pV,
  percentDone: mV,
  canceled: gV,
  invalidFileName: yV,
  folderExists: vV,
  collapseNavigationPane: $V,
  expandNavigationPane: wV,
  enterFullScreen: xV,
  exitFullScreen: SV,
  chmod: bV,
  read: CV,
  write: TV,
  execute: kV,
  owner: FV,
  group: PV,
  others: NV,
  permission: AV,
  permissions: EV,
  apply: MV,
  compress: DV,
  decompress: LV,
  destinationPath: VV
}, zV = "Нова папка", IV = "Завантажити", jV = "Вставити", OV = "Змінити вигляд", UV = "Оновити", BV = "Вирізати", HV = "Копіювати", KV = "Перейменувати", WV = "Завантажити", _V = "Перемістити в кошик", YV = "вибраний елемент", GV = "вибрані елементи", qV = "Скасувати", XV = "Очистити вибір", ZV = "Завершено", JV = "Якщо ви зміните розширення файлу, він може стати непридатним для використання. Ви впевнені, що хочете змінити його?", QV = "Ні", eR = "Так", tR = "Закрити", nR = "Тип файлу не дозволено.", sR = "Файл уже існує.", oR = "Максимальний розмір завантаження —", iR = "Перетягніть файли для завантаження", rR = "Вибрати файл", aR = "Помилка завантаження.", lR = "Завантаження", cR = "Завантажено", dR = "Видалити", uR = "Скасувати завантаження", hR = "Попередній перегляд", fR = "На жаль! Попередній перегляд для цього файлу недоступний.", pR = "Показати більше папок", mR = "Перемістити до", gR = "Ця папка порожня.", yR = "Вибрати все", vR = "Вигляд", $R = "Сітка", wR = "Список", xR = "Відкрити", SR = "Тут ще нічого немає", bR = "Назва", CR = "Змінено", TR = "Розмір", kR = 'Ви впевнені, що хочете видалити "{{fileName}}"?', FR = "Ви впевнені, що хочете видалити ці {{count}} елементи?", PR = "{{percent}}% завершено", NR = "Скасовано", AR = `Ім'я файлу не може містити такі символи: \\ / : * ? " < > |`, ER = 'У цьому місці вже існує папка з назвою "{{renameFile}}".', MR = "Згорнути панель навігації", DR = "Розгорнути панель навігації", LR = "Повний екран", VR = "Вийти з повного екрана", RR = "Змінити права доступу", zR = "Читання", IR = "Запис", jR = "Виконання", OR = "Власник", UR = "Група", BR = "Інші", HR = "Право доступу", KR = "Права доступу", WR = "Застосувати", _R = "Стиснути", YR = "Розархівувати", GR = "Шлях призначення", qR = {
  newFolder: zV,
  upload: IV,
  paste: jV,
  changeView: OV,
  refresh: UV,
  cut: BV,
  copy: HV,
  rename: KV,
  download: WV,
  delete: "Видалити",
  moveToTrash: _V,
  itemSelected: YV,
  itemsSelected: GV,
  cancel: qV,
  clearSelection: XV,
  completed: ZV,
  fileNameChangeWarning: JV,
  no: QV,
  yes: eR,
  close: tR,
  fileTypeNotAllowed: nR,
  fileAlreadyExist: sR,
  maxUploadSize: oR,
  dragFileToUpload: iR,
  chooseFile: rR,
  uploadFail: aR,
  uploading: lR,
  uploaded: cR,
  remove: dR,
  abortUpload: uR,
  preview: hR,
  previewUnavailable: fR,
  showMoreFolder: pR,
  moveTo: mR,
  folderEmpty: gR,
  selectAll: yR,
  view: vR,
  grid: $R,
  list: wR,
  open: xR,
  nothingHereYet: SR,
  name: bR,
  modified: CR,
  size: TR,
  deleteItemConfirm: kR,
  deleteItemsConfirm: FR,
  percentDone: PR,
  canceled: NR,
  invalidFileName: AR,
  folderExists: ER,
  collapseNavigationPane: MR,
  expandNavigationPane: DR,
  enterFullScreen: LR,
  exitFullScreen: VR,
  chmod: RR,
  read: zR,
  write: IR,
  execute: jR,
  owner: OR,
  group: UR,
  others: BR,
  permission: HR,
  permissions: KR,
  apply: WR,
  compress: _R,
  decompress: YR,
  destinationPath: GR
}, XR = "نیا فولڈر", ZR = "اپ لوڈ کریں", JR = "چسپاں کریں", QR = "دیکھنے کا طریقہ تبدیل کریں", ez = "تازہ کریں", tz = "کٹ کریں", nz = "کاپی کریں", sz = "نام تبدیل کریں", oz = "ڈاؤن لوڈ کریں", iz = "کوڑے دان میں منتقل کریں", rz = "آئٹم منتخب کیا گیا", az = "{{count}} آئٹمز منتخب کی گئیں", lz = "منسوخ کریں", cz = "انتخاب صاف کریں", dz = "مکمل ہوا", uz = "اگر آپ فائل کا ایکسٹینشن تبدیل کرتے ہیں، تو فائل ناقابل استعمال ہو سکتی ہے۔ کیا آپ واقعی اسے تبدیل کرنا چاہتے ہیں؟", hz = "نہیں", fz = "ہاں", pz = "بند کریں", mz = "فائل کی قسم کی اجازت نہیں ہے۔", gz = "فائل پہلے سے موجود ہے۔", yz = "زیادہ سے زیادہ اپ لوڈ سائز ہے", vz = "اپ لوڈ کرنے کے لیے فائلز گھسیٹیں", $z = "فائل منتخب کریں", wz = "اپ لوڈ میں ناکامی۔", xz = "اپ لوڈ ہو رہا ہے", Sz = "اپ لوڈ ہو گیا", bz = "ہٹائیں", Cz = "اپ لوڈ منسوخ کریں", Tz = "پریویو", kz = "معذرت! اس فائل کا پریویو دستیاب نہیں ہے۔", Fz = "مزید فولڈرز دکھائیں", Pz = "منتقل کریں", Nz = "یہ فولڈر خالی ہے۔", Az = "سبھی منتخب کریں", Ez = "دیکھیں", Mz = "گِریڈ", Dz = "فہرست", Lz = "کھولیں", Vz = "ابھی کچھ بھی نہیں ہے", Rz = "نام", zz = "ترمیم شدہ", Iz = "سائز", jz = 'کیا آپ واقعی "{{fileName}}" کو حذف کرنا چاہتے ہیں؟', Oz = "کیا آپ واقعی ان {{count}} آئٹمز کو حذف کرنا چاہتے ہیں؟", Uz = "{{percent}}% مکمل ہوا", Bz = "منسوخ کیا گیا", Hz = 'فائل کا نام درج ذیل میں سے کوئی بھی حرف نہیں رکھ سکتا: \\ / : * ? " < > |', Kz = 'اس منزل پر پہلے ہی "{{renameFile}}" کے نام کا فولڈر موجود ہے۔', Wz = "نیویگیشن پین کو بند کریں", _z = "نیویگیشن پین کو کھولیں", Yz = "پوری سکرین", Gz = "پوری سکرین سے باہر نکلیں", qz = "اجازتیں تبدیل کریں", Xz = "پڑھنا", Zz = "لکھنا", Jz = "چلانا", Qz = "مالک", eI = "گروپ", tI = "دوسرے", nI = "اجازت", sI = "اجازتیں", oI = "لاگو کریں", iI = "کمپریس کریں", rI = "ایکسٹریکٹ کریں", aI = "منزل کا راستہ", lI = {
  newFolder: XR,
  upload: ZR,
  paste: JR,
  changeView: QR,
  refresh: ez,
  cut: tz,
  copy: nz,
  rename: sz,
  download: oz,
  delete: "حذف کریں",
  moveToTrash: iz,
  itemSelected: rz,
  itemsSelected: az,
  cancel: lz,
  clearSelection: cz,
  completed: dz,
  fileNameChangeWarning: uz,
  no: hz,
  yes: fz,
  close: pz,
  fileTypeNotAllowed: mz,
  fileAlreadyExist: gz,
  maxUploadSize: yz,
  dragFileToUpload: vz,
  chooseFile: $z,
  uploadFail: wz,
  uploading: xz,
  uploaded: Sz,
  remove: bz,
  abortUpload: Cz,
  preview: Tz,
  previewUnavailable: kz,
  showMoreFolder: Fz,
  moveTo: Pz,
  folderEmpty: Nz,
  selectAll: Az,
  view: Ez,
  grid: Mz,
  list: Dz,
  open: Lz,
  nothingHereYet: Vz,
  name: Rz,
  modified: zz,
  size: Iz,
  deleteItemConfirm: jz,
  deleteItemsConfirm: Oz,
  percentDone: Uz,
  canceled: Bz,
  invalidFileName: Hz,
  folderExists: Kz,
  collapseNavigationPane: Wz,
  expandNavigationPane: _z,
  enterFullScreen: Yz,
  exitFullScreen: Gz,
  chmod: qz,
  read: Xz,
  write: Zz,
  execute: Jz,
  owner: Qz,
  group: eI,
  others: tI,
  permission: nI,
  permissions: sI,
  apply: oI,
  compress: iI,
  decompress: rI,
  destinationPath: aI
}, cI = "Thư mục mới", dI = "Tải lên", uI = "Dán", hI = "Thay đổi chế độ xem", fI = "Làm mới", pI = "Cắt", mI = "Sao chép", gI = "Đổi tên", yI = "Tải xuống", vI = "Bỏ vào thùng rác", $I = "mục đã chọn", wI = "mục được chọn", xI = "Hủy", SI = "Xóa lựa chọn", bI = "Hoàn thành", CI = "Nếu bạn thay đổi phần mở rộng tên tệp, tệp có thể không sử dụng được. Bạn có chắc chắn muốn thay đổi không?", TI = "Không", kI = "Có", FI = "Đóng", PI = "Loại tệp không được phép.", NI = "Tệp đã tồn tại.", AI = "Kích thước tải lên tối đa là", EI = "Kéo tệp vào để tải lên", MI = "Chọn tệp", DI = "Tải lên thất bại.", LI = "Đang tải lên", VI = "Đã tải lên", RI = "Gỡ bỏ", zI = "Hủy tải lên", II = "Xem trước", jI = "Rất tiếc! Không thể xem trước tệp này.", OI = "Hiển thị thêm thư mục", UI = "Chuyển đến", BI = "Thư mục này trống.", HI = "Chọn tất cả", KI = "Chế độ xem", WI = "Lưới", _I = "Danh sách", YI = "Mở", GI = "Chưa có gì ở đây", qI = "Tên", XI = "Đã chỉnh sửa", ZI = "Kích thước", JI = 'Bạn có chắc muốn xóa "{{fileName}}"?', QI = "Bạn có chắc muốn xóa {{count}} mục này không?", ej = "Hoàn thành {{percent}}%", tj = "Đã hủy", nj = 'Tên tệp không được chứa các ký tự sau: \\ / : * ? " < > |', sj = 'Đã có thư mục tên "{{renameFile}}" tại vị trí này.', oj = "Thu gọn ngăn điều hướng", ij = "Mở rộng ngăn điều hướng", rj = "Toàn màn hình", aj = "Thoát toàn màn hình", lj = "Đổi quyền", cj = "Đọc", dj = "Ghi", uj = "Thực thi", hj = "Chủ sở hữu", fj = "Nhóm", pj = "Khác", mj = "Quyền", gj = "Các quyền", yj = "Áp dụng", vj = "Nén", $j = "Giải nén", wj = "Đường dẫn đích", xj = {
  newFolder: cI,
  upload: dI,
  paste: uI,
  changeView: hI,
  refresh: fI,
  cut: pI,
  copy: mI,
  rename: gI,
  download: yI,
  delete: "Xóa",
  moveToTrash: vI,
  itemSelected: $I,
  itemsSelected: wI,
  cancel: xI,
  clearSelection: SI,
  completed: bI,
  fileNameChangeWarning: CI,
  no: TI,
  yes: kI,
  close: FI,
  fileTypeNotAllowed: PI,
  fileAlreadyExist: NI,
  maxUploadSize: AI,
  dragFileToUpload: EI,
  chooseFile: MI,
  uploadFail: DI,
  uploading: LI,
  uploaded: VI,
  remove: RI,
  abortUpload: zI,
  preview: II,
  previewUnavailable: jI,
  showMoreFolder: OI,
  moveTo: UI,
  folderEmpty: BI,
  selectAll: HI,
  view: KI,
  grid: WI,
  list: _I,
  open: YI,
  nothingHereYet: GI,
  name: qI,
  modified: XI,
  size: ZI,
  deleteItemConfirm: JI,
  deleteItemsConfirm: QI,
  percentDone: ej,
  canceled: tj,
  invalidFileName: nj,
  folderExists: sj,
  collapseNavigationPane: oj,
  expandNavigationPane: ij,
  enterFullScreen: rj,
  exitFullScreen: aj,
  chmod: lj,
  read: cj,
  write: dj,
  execute: uj,
  owner: hj,
  group: fj,
  others: pj,
  permission: mj,
  permissions: gj,
  apply: yj,
  compress: vj,
  decompress: $j,
  destinationPath: wj
}, Sj = "新建文件夹", bj = "上传", Cj = "粘贴", Tj = "更改视图", kj = "刷新", Fj = "剪切", Pj = "复制", Nj = "重命名", Aj = "下载", Ej = "移至回收站", Mj = "已选择项", Dj = "已选择{{count}}项", Lj = "取消", Vj = "清除选择", Rj = "完成", zj = "如果更改文件扩展名，文件可能会变得无法使用。您确定要更改吗？", Ij = "否", jj = "是", Oj = "关闭", Uj = "不允许的文件类型。", Bj = "文件已存在。", Hj = "最大上传大小为", Kj = "拖动文件上传", Wj = "选择文件", _j = "上传失败。", Yj = "上传中", Gj = "已上传", qj = "移除", Xj = "取消上传", Zj = "预览", Jj = "抱歉！该文件无法预览。", Qj = "显示更多文件夹", eO = "移动到", tO = "该文件夹为空。", nO = "全选", sO = "视图", oO = "网格", iO = "列表", rO = "打开", aO = "这里暂时没有内容", lO = "名称", cO = "修改时间", dO = "大小", uO = '您确定要删除 "{{fileName}}" 吗？', hO = "您确定要删除这些 {{count}} 项吗？", fO = "{{percent}}% 完成", pO = "已取消", mO = '文件名不能包含以下字符：\\ / : * ? " < > |', gO = '目标文件夹中已存在名为 "{{renameFile}}" 的文件夹。', yO = "折叠导航窗格", vO = "展开导航窗格", $O = "全屏", wO = "退出全屏", xO = "更改权限", SO = "读取", bO = "写入", CO = "执行", TO = "所有者", kO = "组", FO = "其他", PO = "权限", NO = "权限", AO = "应用", EO = "压缩", MO = "解压", DO = "目标路径", LO = {
  newFolder: Sj,
  upload: bj,
  paste: Cj,
  changeView: Tj,
  refresh: kj,
  cut: Fj,
  copy: Pj,
  rename: Nj,
  download: Aj,
  delete: "删除",
  moveToTrash: Ej,
  itemSelected: Mj,
  itemsSelected: Dj,
  cancel: Lj,
  clearSelection: Vj,
  completed: Rj,
  fileNameChangeWarning: zj,
  no: Ij,
  yes: jj,
  close: Oj,
  fileTypeNotAllowed: Uj,
  fileAlreadyExist: Bj,
  maxUploadSize: Hj,
  dragFileToUpload: Kj,
  chooseFile: Wj,
  uploadFail: _j,
  uploading: Yj,
  uploaded: Gj,
  remove: qj,
  abortUpload: Xj,
  preview: Zj,
  previewUnavailable: Jj,
  showMoreFolder: Qj,
  moveTo: eO,
  folderEmpty: tO,
  selectAll: nO,
  view: sO,
  grid: oO,
  list: iO,
  open: rO,
  nothingHereYet: aO,
  name: lO,
  modified: cO,
  size: dO,
  deleteItemConfirm: uO,
  deleteItemsConfirm: hO,
  percentDone: fO,
  canceled: pO,
  invalidFileName: mO,
  folderExists: gO,
  collapseNavigationPane: yO,
  expandNavigationPane: vO,
  enterFullScreen: $O,
  exitFullScreen: wO,
  chmod: xO,
  read: SO,
  write: bO,
  execute: CO,
  owner: TO,
  group: kO,
  others: FO,
  permission: PO,
  permissions: NO,
  apply: AO,
  compress: EO,
  decompress: MO,
  destinationPath: DO
}, VO = "Nowy folder", RO = "Prześlij", zO = "Wklej", IO = "Zmień widok", jO = "Odśwież", OO = "Wytnij", UO = "Kopiuj", BO = "Zmień nazwę", HO = "Pobierz", KO = "Przenieś do kosza", WO = "element zaznaczony", _O = "elementy zaznaczone", YO = "Anuluj", GO = "Wyczyść zaznaczenie", qO = "Zakończono", XO = "Jeśli zmienisz rozszerzenie pliku, może on stać się nieużyteczny. Czy na pewno chcesz to zrobić?", ZO = "Nie", JO = "Tak", QO = "Zamknij", eU = "Typ pliku nie jest dozwolony.", tU = "Plik już istnieje.", nU = "Maksymalny rozmiar przesyłanego pliku to", sU = "Przeciągnij pliki, aby je przesłać", oU = "Wybierz plik", iU = "Przesyłanie nie powiodło się.", rU = "Przesyłanie", aU = "Przesłano", lU = "Usuń", cU = "Przerwij przesyłanie", dU = "Podgląd", uU = "Przepraszamy! Podgląd tego pliku nie jest dostępny.", hU = "Pokaż więcej folderów", fU = "Przenieś do", pU = "Ten folder jest pusty.", mU = "Zaznacz wszystko", gU = "Widok", yU = "Siatka", vU = "Lista", $U = "Otwórz", wU = "Nic tu jeszcze nie ma", xU = "Nazwa", SU = "Zmodyfikowano", bU = "Rozmiar", CU = 'Czy na pewno chcesz usunąć "{{fileName}}"?', TU = "Czy na pewno chcesz usunąć te {{count}} elementy?", kU = "{{percent}}% ukończono", FU = "Anulowano", PU = 'Nazwa pliku nie może zawierać żadnego z następujących znaków: \\ / : * ? " < > |', NU = 'To miejsce docelowe zawiera już folder o nazwie "{{renameFile}}".', AU = "Zwiń panel nawigacyjny", EU = "Rozwiń panel nawigacyjny", MU = "Pełny ekran", DU = "Wyjdź z pełnego ekranu", LU = "Zmień uprawnienia", VU = "Odczyt", RU = "Zapis", zU = "Wykonaj", IU = "Właściciel", jU = "Grupa", OU = "Inni", UU = "Uprawnienie", BU = "Uprawnienia", HU = "Zastosuj", KU = "Kompresuj", WU = "Dekompresuj", _U = "Ścieżka docelowa", YU = {
  newFolder: VO,
  upload: RO,
  paste: zO,
  changeView: IO,
  refresh: jO,
  cut: OO,
  copy: UO,
  rename: BO,
  download: HO,
  delete: "Usuń",
  moveToTrash: KO,
  itemSelected: WO,
  itemsSelected: _O,
  cancel: YO,
  clearSelection: GO,
  completed: qO,
  fileNameChangeWarning: XO,
  no: ZO,
  yes: JO,
  close: QO,
  fileTypeNotAllowed: eU,
  fileAlreadyExist: tU,
  maxUploadSize: nU,
  dragFileToUpload: sU,
  chooseFile: oU,
  uploadFail: iU,
  uploading: rU,
  uploaded: aU,
  remove: lU,
  abortUpload: cU,
  preview: dU,
  previewUnavailable: uU,
  showMoreFolder: hU,
  moveTo: fU,
  folderEmpty: pU,
  selectAll: mU,
  view: gU,
  grid: yU,
  list: vU,
  open: $U,
  nothingHereYet: wU,
  name: xU,
  modified: SU,
  size: bU,
  deleteItemConfirm: CU,
  deleteItemsConfirm: TU,
  percentDone: kU,
  canceled: FU,
  invalidFileName: PU,
  folderExists: NU,
  collapseNavigationPane: AU,
  expandNavigationPane: EU,
  enterFullScreen: MU,
  exitFullScreen: DU,
  chmod: LU,
  read: VU,
  write: RU,
  execute: zU,
  owner: IU,
  group: jU,
  others: OU,
  permission: UU,
  permissions: BU,
  apply: HU,
  compress: KU,
  decompress: WU,
  destinationPath: _U
}, GU = {
  "ar-SA": { translation: yg },
  "da-DK": { translation: Ay },
  "de-DE": { translation: Hv },
  "en-US": { translation: nw },
  "es-ES": { translation: m0 },
  "fa-IR": { translation: Px },
  "fi-FI": { translation: U1 },
  "fr-FR": { translation: eb },
  "he-IL": { translation: fC },
  "hi-IN": { translation: kT },
  "it-IT": { translation: jk },
  "ja-JP": { translation: JF },
  "ko-KR": { translation: u2 },
  "nb-NO": { translation: CN },
  "pt-BR": { translation: zA },
  "pt-PT": { translation: XE },
  "ru-RU": { translation: cD },
  "sv-SE": { translation: SL },
  "tr-TR": { translation: RV },
  "uk-UA": { translation: qR },
  "ur-UR": { translation: lI },
  "vi-VN": { translation: xj },
  "zh-CN": { translation: LO },
  "pl-PL": { translation: YU }
}, qU = (t = "en-US") => {
  J.isInitialized ? J.changeLanguage(t) : J.init({
    resources: GU,
    lng: t,
    fallbackLng: "en-US",
    interpolation: {
      escapeValue: !1
    }
  });
}, al = we(J.t), XU = ({
  children: t,
  language: e
}) => {
  const [n, s] = A(() => J.t.bind(J));
  return B(() => {
    qU(e), s(() => J.t.bind(J));
  }, [e]), /* @__PURE__ */ p(al.Provider, { value: n, children: t });
}, oe = () => Z(al), ZU = ({
  onLayoutChange: t,
  onRefresh: e,
  triggerAction: n,
  permissions: s,
  isFullScreen: o,
  onFullScreenToggle: i,
  onCompress: r,
  onDecompress: a
}) => {
  const { currentFolder: l } = be(), { selectedFiles: c, setSelectedFiles: d, handleDownload: u } = Ce(), { clipBoard: h, setClipBoard: g, handleCutCopy: f, handlePasting: m } = kn(), { activeLayout: y, setActiveLayout: v } = tt(), $ = oe();
  function x() {
    m(l);
  }
  const S = [
    {
      icon: /* @__PURE__ */ p(
        M,
        {
          icon: dr,
          size: 18,
          animation: "bounce"
        }
      ),
      text: $("newFolder"),
      permission: s.create,
      onClick: () => n.show("createFolder")
    },
    {
      icon: /* @__PURE__ */ p(M, { icon: fr, size: 18, animation: "bounce" }),
      text: $("upload"),
      permission: s.upload,
      onClick: () => n.show("uploadFile")
    },
    {
      icon: /* @__PURE__ */ p(M, { icon: os, size: 18, animation: "scale" }),
      text: $("paste"),
      permission: !!h,
      onClick: x
    }
  ], k = [
    {
      icon: y === "grid" ? /* @__PURE__ */ p(M, { icon: rs, size: 18 }) : /* @__PURE__ */ p(M, { icon: is, size: 18 }),
      title: $("changeView"),
      text: $("view"),
      onClick: () => {
        const P = y === "grid" ? "list" : "grid";
        v(P), t(P);
      }
    },
    {
      icon: /* @__PURE__ */ p(M, { icon: as, size: 18, animation: "spin" }),
      title: $("refresh"),
      text: $("refresh"),
      onClick: () => {
        et(e, "onRefresh"), g(null), d([]);
      }
    },
    {
      icon: o ? /* @__PURE__ */ p(M, { icon: fc, size: 18, animation: "scale" }) : /* @__PURE__ */ p(M, { icon: uc, size: 18, animation: "scale" }),
      title: $(o ? "exitFullScreen" : "enterFullScreen"),
      text: $(o ? "exitFullScreen" : "enterFullScreen"),
      onClick: i
    }
  ], F = () => {
    u(), d([]);
  };
  return /* @__PURE__ */ p("div", { className: `hdgrfm-toolbar ${c.length > 0 ? "hdgrfm-file-selected" : ""}`, children: /* @__PURE__ */ N("div", { className: "hdgrfm-fm-toolbar", children: [
    c.length > 0 ? /* @__PURE__ */ N("div", { className: "hdgrfm-file-action-container", children: [
      /* @__PURE__ */ N("div", { children: [
        s.move && /* @__PURE__ */ N(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: () => f(!0),
            children: [
              /* @__PURE__ */ p(M, { icon: ur, size: 18, animation: "scale" }),
              /* @__PURE__ */ p("span", { children: $("cut") })
            ]
          }
        ),
        s.copy && /* @__PURE__ */ N(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: () => f(!1),
            children: [
              /* @__PURE__ */ p(
                M,
                {
                  icon: zl,
                  size: 18,
                  animation: "scale"
                }
              ),
              /* @__PURE__ */ p("span", { children: $("copy") })
            ]
          }
        ),
        h?.files && h.files.length > 0 && /* @__PURE__ */ N(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: x,
            children: [
              /* @__PURE__ */ p(
                M,
                {
                  icon: os,
                  size: 18,
                  animation: "scale"
                }
              ),
              /* @__PURE__ */ p("span", { children: $("paste") })
            ]
          }
        ),
        c.length === 1 && s.rename && /* @__PURE__ */ N(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: () => n.show("rename"),
            children: [
              /* @__PURE__ */ p(
                M,
                {
                  icon: cr,
                  size: 18,
                  animation: "wiggle"
                }
              ),
              /* @__PURE__ */ p("span", { children: $("rename") })
            ]
          }
        ),
        s.download && /* @__PURE__ */ N(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: F,
            children: [
              /* @__PURE__ */ p(M, { icon: Os, size: 18, animation: "bounce" }),
              /* @__PURE__ */ p("span", { children: $("download") })
            ]
          }
        ),
        s.compress && r && /* @__PURE__ */ N(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: () => n.show("compress"),
            children: [
              /* @__PURE__ */ p(M, { icon: lr, size: 18, animation: "bounce" }),
              /* @__PURE__ */ p("span", { children: $("compress") })
            ]
          }
        ),
        s.decompress && c.length === 1 && !c[0].isDirectory && a && /* @__PURE__ */ N(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: () => n.show("decompress"),
            children: [
              /* @__PURE__ */ p(
                M,
                {
                  icon: ar,
                  size: 18,
                  animation: "bounce"
                }
              ),
              /* @__PURE__ */ p("span", { children: $("decompress") })
            ]
          }
        ),
        s.delete && /* @__PURE__ */ N(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: () => n.show("delete"),
            children: [
              /* @__PURE__ */ p(M, { icon: hr, size: 18, animation: "shake" }),
              /* @__PURE__ */ p("span", { children: $("delete") })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ N(
        "button",
        {
          className: "hdgrfm-item-action hdgrfm-file-action",
          title: $("clearSelection"),
          onClick: () => d([]),
          children: [
            /* @__PURE__ */ N("span", { children: [
              c.length,
              " ",
              $(c.length > 1 ? "itemsSelected" : "itemSelected")
            ] }),
            /* @__PURE__ */ p(M, { icon: Us, size: 18, animation: "rotate" })
          ]
        }
      )
    ] }) : /* @__PURE__ */ p("div", { children: S.filter((P) => P.permission).map((P, w) => /* @__PURE__ */ N(
      "button",
      {
        className: "hdgrfm-item-action",
        onClick: P.onClick,
        children: [
          P.icon,
          /* @__PURE__ */ p("span", { children: P.text })
        ]
      },
      w
    )) }),
    /* @__PURE__ */ p("div", { className: "hdgrfm-toolbar-right-container", children: k.map((P, w) => /* @__PURE__ */ N("button", { className: "hdgrfm-item-action", onClick: P.onClick, title: P.title, children: [
      P.icon,
      /* @__PURE__ */ p("span", { children: P.text || P.title })
    ] }, w)) })
  ] }) });
}, JU = ({ open: t, children: e }) => /* @__PURE__ */ p(Sf, { initial: !1, children: t && /* @__PURE__ */ p(
  Za.div,
  {
    initial: "collapsed",
    animate: "open",
    exit: "collapsed",
    variants: {
      open: { opacity: 1, height: "auto" },
      collapsed: { opacity: 0, height: 0 }
    },
    transition: { duration: 0.3, ease: "easeInOut" },
    children: e
  }
) }), ll = ({ folder: t, onFileOpen: e }) => {
  const [n, s] = A(!1), [o, i] = A(!1), { currentPath: r, setCurrentPath: a, onFolderChange: l } = be(), c = () => {
    i(!0), e(t), a(t.path), l?.(t.path);
  }, d = (g) => {
    g.stopPropagation();
    const f = !n;
    s(f), f && c();
  };
  B(() => {
    i(r === t.path);
    const g = r.split("/");
    g.pop(), g.join("/") === t.path && s(!0);
  }, [r, t.path]);
  const u = t.subDirectories.length > 0, h = t.isDirectory;
  return /* @__PURE__ */ N(le, { children: [
    /* @__PURE__ */ N(
      "div",
      {
        className: `hdgrfm-sb-folders-list-item ${o ? "hdgrfm-active-list-item" : ""}`,
        onClick: c,
        children: [
          /* @__PURE__ */ p("span", { onClick: d, children: h ? /* @__PURE__ */ p(
            M,
            {
              icon: js,
              size: 20,
              className: `hdgrfm-folder-icon-default ${n ? "hdgrfm-folder-rotate-down" : ""}`
            }
          ) : /* @__PURE__ */ p("span", { className: "hdgrfm-non-expanable" }) }),
          /* @__PURE__ */ N("div", { className: "hdgrfm-sb-folder-details", children: [
            n || o ? /* @__PURE__ */ p(M, { icon: sn, size: 20, className: "hdgrfm-folder-open-icon" }) : /* @__PURE__ */ p(M, { icon: sc, size: 17, className: "hdgrfm-folder-close-icon" }),
            /* @__PURE__ */ p("span", { className: "hdgrfm-sb-folder-name", title: t.name, children: t.name })
          ] })
        ]
      }
    ),
    u && /* @__PURE__ */ p(JU, { open: n, children: /* @__PURE__ */ p("div", { className: "hdgrfm-folder-collapsible", children: t.subDirectories.map((g, f) => /* @__PURE__ */ p(ll, { folder: g, onFileOpen: e }, f)) }) })
  ] });
}, QU = (t) => t?.split("/").slice(0, -1).join("/") || "", e8 = ({ onFileOpen: t }) => {
  const [e, n] = A([]), { files: s } = Tn(), o = oe(), i = (a) => [...a].sort((l, c) => l.name.localeCompare(c.name)), r = (a, l) => {
    if (!l[a]) return [];
    const c = l[a]?.map((d) => ({
      ...d,
      subDirectories: r(d.path, l)
    }));
    return i(c);
  };
  return B(() => {
    if (Array.isArray(s)) {
      const l = s.filter((c) => c.isDirectory).reduce((c, d) => {
        const u = QU(d.path);
        return c[u] || (c[u] = []), c[u].push(d), c;
      }, {});
      n(() => r("", l));
    }
  }, [s]), /* @__PURE__ */ p("div", { className: "hdgrfm-sb-folders-list", children: e?.length > 0 ? /* @__PURE__ */ p(le, { children: e?.map((a, l) => /* @__PURE__ */ p(ll, { folder: a, onFileOpen: t }, l)) }) : /* @__PURE__ */ p("div", { className: "hdgrfm-empty-nav-pane", children: o("nothingHereYet") }) });
}, Pn = (t = () => {
}) => {
  const [e, n] = A(!1), s = U(null), o = U(t);
  return o.current = t, B(() => {
    const i = (r) => {
      s.current && r.target instanceof Node && !s.current.contains(r.target) ? (n(!0), o.current(r, s)) : n(!1);
    };
    return document.addEventListener("mousedown", i, !0), () => {
      document.removeEventListener("mousedown", i, !0);
    };
  }, []), { ref: s, isClicked: e, setIsClicked: n };
}, t8 = ({
  collapsibleNav: t,
  isNavigationPaneOpen: e,
  setNavigationPaneOpen: n
}) => {
  const [s, o] = A([]), [i, r] = A([]), [a, l] = A([]), [c, d] = A(!1), { currentPath: u, setCurrentPath: h, onFolderChange: g } = be(), f = U(null), m = U([]), y = U(null), v = U(null), $ = Pn((w) => {
    d(!1);
  }), x = oe();
  B(() => {
    o(() => {
      let w = "";
      return (u || "").split("/").map((b) => {
        const C = b === "" ? b : w += `/${b}`;
        return b === "" && w === "" && (w = ""), {
          name: b || "",
          path: C
        };
      });
    }), r([]), l([]);
  }, [u, x]);
  const S = (w) => {
    h(w), g?.(w);
  }, k = () => {
    if (!f.current) return 0;
    const w = f.current.clientWidth, b = getComputedStyle(f.current), C = parseFloat(b.paddingLeft), T = t ? 2 : 0, V = t ? (v.current?.clientWidth || 0) + 1 : 0, I = i.length > 0 ? 1 : 0, O = parseFloat(b.gap) * (s.length + I + T);
    return w - (C + O + V);
  }, F = () => {
    const w = k(), b = m.current.reduce((T, L) => L ? T + L.clientWidth : T, 0), C = y.current?.clientWidth || 0;
    return w - (b + C);
  }, P = () => f.current ? f.current.scrollWidth > f.current.clientWidth : !1;
  return B(() => {
    if (P()) {
      if (s.length > 1) {
        const w = s[1], C = m.current[1]?.clientWidth || 0;
        l((T) => [...T, C]), r((T) => [...T, w]), o((T) => T.filter((L, V) => V !== 1));
      }
    } else if (i.length > 0 && F() > (a[a.length - 1] || 0)) {
      const w = i[i.length - 1];
      if (w) {
        const b = [
          s[0],
          w,
          ...s.slice(1)
        ];
        o(b), r((C) => C.slice(0, -1)), l((C) => C.slice(0, -1));
      }
    }
  }, [s, i, a]), /* @__PURE__ */ N("div", { className: "hdgrfm-bread-crumb-container", children: [
    /* @__PURE__ */ N("div", { className: "hdgrfm-breadcrumb", ref: f, children: [
      t && /* @__PURE__ */ N(le, { children: [
        /* @__PURE__ */ p(
          "div",
          {
            ref: v,
            className: "hdgrfm-nav-toggler",
            title: `${x(e ? "collapseNavigationPane" : "expandNavigationPane")}`,
            children: /* @__PURE__ */ p(
              "span",
              {
                className: "hdgrfm-folder-name hdgrfm-folder-name-btn",
                onClick: () => n((w) => !w),
                children: e ? /* @__PURE__ */ p(M, { icon: mc }) : /* @__PURE__ */ p(M, { icon: yc })
              }
            )
          }
        ),
        /* @__PURE__ */ p("div", { className: "hdgrfm-divider" })
      ] }),
      s.map((w, b) => /* @__PURE__ */ N("div", { style: { display: "contents" }, children: [
        /* @__PURE__ */ N(
          "span",
          {
            className: "hdgrfm-folder-name",
            onClick: () => S(w.path),
            ref: (C) => {
              m.current[b] = C;
            },
            children: [
              b === 0 ? /* @__PURE__ */ p(M, { icon: rc }) : /* @__PURE__ */ p(M, { icon: js }),
              w.name
            ]
          }
        ),
        i?.length > 0 && b === 0 && /* @__PURE__ */ p(
          "button",
          {
            className: "hdgrfm-folder-name hdgrfm-folder-name-btn",
            onClick: () => d(!0),
            ref: y,
            title: x("showMoreFolder"),
            children: /* @__PURE__ */ p(M, { icon: Bl, size: 22, className: "hdgrfm-hidden-folders" })
          }
        )
      ] }, b))
    ] }),
    c && /* @__PURE__ */ p("ul", { ref: $.ref, className: "hdgrfm-hidden-folders-container", children: i.map((w, b) => /* @__PURE__ */ p(
      "li",
      {
        onClick: () => {
          S(w.path), d(!1);
        },
        children: w.name
      },
      b
    )) })
  ] });
}, n8 = 50, s8 = (t) => {
  const [e, n] = A(t), [s, o] = A(!1), i = U(null), r = U(0), a = U(0), l = X((u, h) => {
    u.preventDefault(), u.stopPropagation(), o(!0), i.current = h, r.current = u.clientX, a.current = e[h], document.body.style.cursor = "col-resize", document.body.style.userSelect = "none";
  }, [e]), c = X((u) => {
    if (!s || !i.current) return;
    const h = u.clientX - r.current, g = Math.max(n8, a.current + h);
    n((f) => ({
      ...f,
      [i.current]: g
    }));
  }, [s]), d = X(() => {
    o(!1), i.current = null, document.body.style.cursor = "", document.body.style.userSelect = "";
  }, []);
  return B(() => (s && (window.addEventListener("mousemove", c), window.addEventListener("mouseup", d)), () => {
    window.removeEventListener("mousemove", c), window.removeEventListener("mouseup", d);
  }), [s, c, d]), {
    columnWidths: e,
    handleMouseDown: l
  };
}, vn = (t) => {
  const e = (s, o) => /* @__PURE__ */ p(M, { icon: s, size: t, color: o });
  return {
    pdf: e(ot, "#ef4444"),
    // Red for PDF
    jpg: e(Vn, "#3b82f6"),
    jpeg: e(Vn, "#3b82f6"),
    png: e(Vn, "#3b82f6"),
    txt: e(ot, "#9ca3af"),
    doc: e(ot, "#2563eb"),
    docx: e(ot, "#2563eb"),
    mp4: e(bo, "#a855f7"),
    webm: e(bo, "#a855f7"),
    mp3: e(So, "#ec4899"),
    m4a: e(So, "#ec4899"),
    zip: e(Kl, "#f59e0b"),
    ppt: e(xo, "#f97316"),
    pptx: e(xo, "#f97316"),
    xls: e(Rn, "#10b981"),
    xlsx: e(Rn, "#10b981"),
    exe: e(At, "#6b7280"),
    html: e(ue, "#f97316"),
    css: e(ue, "#3b82f6"),
    js: e(ue, "#eab308"),
    php: e(ue, "#818cf8"),
    py: e(ue, "#3b82f6"),
    java: e(ue, "#ef4444"),
    cpp: e(ue, "#3b82f6"),
    c: e(ue, "#3b82f6"),
    ts: e(ue, "#3b82f6"),
    jsx: e(ue, "#61dafb"),
    tsx: e(ue, "#61dafb"),
    json: e(ue, "#f59e0b"),
    xml: e(ue, "#f59e0b"),
    sql: e(ue, "#3b82f6"),
    csv: e(Rn, "#10b981"),
    md: e(ot, "#fff"),
    svg: e(ue, "#f59e0b")
  };
}, cl = (t, e, n) => {
  if (n.find((s) => s.name === t)) {
    const o = t;
    let i = 0;
    const r = new RegExp(`${o} \\(\\d+\\)`);
    return n.forEach((a) => {
      const l = a.isDirectory ? a.name : a.name.split(".").slice(0, -1).join(".");
      if (r.test(l)) {
        const c = l.split(`${o} (`).pop()?.slice(0, -1), d = c ? parseInt(c) : NaN;
        !isNaN(d) && d > i && (i = d);
      }
    }), o + ` (${++i})`;
  } else
    return t;
}, dl = ({
  nameInputRef: t,
  id: e,
  maxLength: n,
  value: s,
  onChange: o,
  onKeyDown: i,
  onClick: r,
  rows: a
}) => /* @__PURE__ */ p(
  "textarea",
  {
    ref: t,
    id: e,
    className: "hdgrfm-rename-file",
    maxLength: n,
    value: s,
    onChange: o,
    onKeyDown: i,
    onClick: r,
    rows: a
  }
), ul = ({
  message: t,
  xPlacement: e = "",
  yPlacement: n = ""
}) => /* @__PURE__ */ p("p", { className: `hdgrfm-error-tooltip ${e} ${n}`, children: t }), o8 = 220, i8 = ({
  filesViewRef: t,
  file: e,
  onCreateFolder: n,
  triggerAction: s
}) => {
  const [o, i] = A(e.name), [r, a] = A(!1), [l, c] = A(""), [d, u] = A("hdgrfm-right"), [h, g] = A("hdgrfm-bottom"), f = Pn((w) => {
    w.preventDefault(), w.stopPropagation();
  }), { currentFolder: m, currentPathFiles: y, setTempNewFolder: v } = be(), { activeLayout: $ } = tt(), x = oe(), S = () => {
    v(null), s.close();
  }, k = (w) => {
    i(w.target.value), a(!1);
  }, F = (w) => {
    if (w.stopPropagation(), w.key === "Enter") {
      w.preventDefault(), P();
      return;
    }
    if (w.key === "Escape") {
      w.preventDefault(), S();
      return;
    }
    /[\\/:*?"<>|]/.test(w.key) ? (w.preventDefault(), c(x("invalidFileName")), a(!0)) : (a(!1), c(""));
  };
  B(() => {
    if (r) {
      const w = setTimeout(() => {
        a(!1), c("");
      }, 7e3);
      return () => clearTimeout(w);
    }
  }, [r]);
  async function P() {
    let w = o.trim();
    const b = y.filter(
      (T) => !T.key?.startsWith("temp-")
    );
    if (b.find((T) => T.name.toLowerCase() === w.toLowerCase())) {
      c(x("folderExists", { renameFile: w })), a(!0), f.ref.current?.focus(), f.ref.current?.select(), f.setIsClicked(!1);
      return;
    }
    w === "" && (w = cl(
      "New Folder",
      !0,
      b
    ));
    try {
      await et(
        n,
        "onCreateFolder",
        w,
        m
      ), v(null), s.close();
    } catch (T) {
      console.error("Error creating folder:", T), f.setIsClicked(!1), f.ref.current?.focus();
    }
  }
  return B(() => {
    if (f.ref.current?.focus(), f.ref.current?.select(), f.ref?.current && t.current) {
      const T = t.current.getBoundingClientRect(), L = f.ref.current, V = L.getBoundingClientRect();
      T.right - V.left > 313 ? u("hdgrfm-right") : u("hdgrfm-left"), T.bottom - (V.top + L.clientHeight) > 88 ? g("hdgrfm-bottom") : g("hdgrfm-top");
    }
  }, []), B(() => {
    f.isClicked && P();
  }, [f.isClicked]), /* @__PURE__ */ N(le, { children: [
    /* @__PURE__ */ p(
      dl,
      {
        id: "newFolder",
        nameInputRef: f.ref,
        maxLength: o8,
        value: o,
        onChange: k,
        onKeyDown: F,
        onClick: (w) => w.stopPropagation(),
        rows: $ === "list" ? 1 : void 0
      }
    ),
    r && /* @__PURE__ */ p(
      ul,
      {
        message: l,
        xPlacement: d,
        yPlacement: h
      }
    )
  ] });
}, ve = ({
  onClick: t,
  onKeyDown: e,
  type: n = "primary",
  padding: s = "0.4rem 0.8rem",
  children: o
}) => /* @__PURE__ */ p(
  "button",
  {
    onClick: t,
    onKeyDown: e,
    className: `hdgrfm-fm-button hdgrfm-fm-button-${n}`,
    style: { padding: s },
    children: o
  }
), hl = we("light"), r8 = ({ theme: t, children: e }) => /* @__PURE__ */ p(hl.Provider, { value: t, children: e }), a8 = () => Z(hl), fl = ({
  children: t,
  show: e,
  setShow: n,
  heading: s,
  dialogWidth: o = "25%",
  contentClassName: i = "",
  closeButton: r = !0
}) => {
  const a = U(null), l = oe(), c = a8(), d = (u) => {
    u.key === "Escape" && n(!1);
  };
  return B(() => {
    e && a.current ? a.current.showModal() : a.current && a.current.close();
  }, [e]), /* @__PURE__ */ N(
    "dialog",
    {
      ref: a,
      className: `hdgrfm-fm-modal dialog ${i}`,
      style: { width: o },
      onKeyDown: d,
      "data-theme": c,
      children: [
        /* @__PURE__ */ N("div", { className: "hdgrfm-fm-modal-header", children: [
          /* @__PURE__ */ p("span", { className: "hdgrfm-fm-modal-heading", children: s }),
          r && /* @__PURE__ */ p(
            M,
            {
              icon: Us,
              size: 18,
              className: "hdgrfm-close-icon",
              onClick: () => n(!1),
              title: l("close"),
              animation: "rotate"
            }
          )
        ] }),
        t
      ]
    }
  );
}, ut = (t) => t.split(".").pop() || "", l8 = 220, c8 = ({
  filesViewRef: t,
  file: e,
  onRename: n,
  triggerAction: s
}) => {
  const [o, i] = A(e?.name), [r, a] = A(!1), [l, c] = A(!1), [d, u] = A(""), [h, g] = A("hdgrfm-right"), [f, m] = A("hdgrfm-bottom"), { currentPath: y, currentPathFiles: v, setEditingFileId: $ } = be(), { activeLayout: x } = tt(), S = oe(), k = U(null), F = Pn((T) => {
    k.current && T.target instanceof Node && !k.current.contains(T.target) && (T.preventDefault(), T.stopPropagation());
  }), P = () => {
    $(null), s.close();
  }, w = (T) => {
    if (T.stopPropagation(), T.key === "Enter") {
      T.preventDefault(), F.setIsClicked(!0);
      return;
    }
    if (T.key === "Escape") {
      T.preventDefault(), P();
      return;
    }
    /[\\/:*?"<>|]/.test(T.key) ? (T.preventDefault(), u(S("invalidFileName")), c(!0)) : c(!1);
  };
  B(() => {
    if (l) {
      const T = setTimeout(() => {
        c(!1), u("");
      }, 7e3);
      return () => clearTimeout(T);
    }
  }, [l]);
  async function b(T) {
    if (o === "" || o === e.name) {
      P();
      return;
    } else if (v.some((L) => L.name === o && L._id !== e._id)) {
      c(!0), u(S("folderExists", { renameFile: o })), F.setIsClicked(!1);
      return;
    } else if (!e.isDirectory && !T) {
      const L = ut(e.name), V = ut(o);
      if (L !== V) {
        a(!0);
        return;
      }
    }
    c(!1);
    try {
      await et(n, "onRename", e, o, y), $(null), s.close();
    } catch (L) {
      console.error("Error renaming file:", L), F.setIsClicked(!1), F.ref.current?.focus();
    }
  }
  const C = () => {
    if (F.ref?.current?.focus(), e.isDirectory)
      F.ref?.current?.select();
    else {
      const T = ut(e.name), L = e.name.length - T.length - 1;
      F.ref?.current?.setSelectionRange(0, L);
    }
  };
  return B(() => {
    if (C(), F.ref?.current && t.current) {
      const I = t.current.getBoundingClientRect(), O = F.ref.current, D = O.getBoundingClientRect();
      I.right - D.left > 313 ? g("hdgrfm-right") : g("hdgrfm-left"), I.bottom - (D.top + O.clientHeight) > 88 ? m("hdgrfm-bottom") : m("hdgrfm-top");
    }
  }, []), B(() => {
    F.isClicked && b(!1), C();
  }, [F.isClicked]), /* @__PURE__ */ N(le, { children: [
    /* @__PURE__ */ p(
      dl,
      {
        id: e.name,
        nameInputRef: F.ref,
        maxLength: l8,
        value: o,
        onChange: (T) => {
          i(T.target.value), c(!1);
        },
        onKeyDown: w,
        onClick: (T) => T.stopPropagation(),
        rows: x === "list" ? 1 : void 0
      }
    ),
    l && /* @__PURE__ */ p(
      ul,
      {
        message: d,
        xPlacement: h,
        yPlacement: f
      }
    ),
    /* @__PURE__ */ p(
      fl,
      {
        heading: S("rename"),
        show: r,
        setShow: a,
        dialogWidth: "25vw",
        closeButton: !1,
        children: /* @__PURE__ */ N("div", { className: "hdgrfm-fm-rename-folder-container", ref: k, children: [
          /* @__PURE__ */ p("div", { className: "hdgrfm-fm-rename-folder-input", children: /* @__PURE__ */ N("div", { className: "hdgrfm-fm-rename-warning", children: [
            /* @__PURE__ */ p(M, { icon: Pc, size: 70, color: "orange" }),
            /* @__PURE__ */ p("div", { children: S("fileNameChangeWarning") })
          ] }) }),
          /* @__PURE__ */ N("div", { className: "hdgrfm-fm-rename-folder-action", children: [
            /* @__PURE__ */ p(
              ve,
              {
                type: "secondary",
                onClick: P,
                children: S("no")
              }
            ),
            /* @__PURE__ */ p(
              ve,
              {
                type: "danger",
                onClick: () => {
                  a(!1), b(!0);
                },
                children: S("yes")
              }
            )
          ] })
        ] })
      }
    )
  ] });
}, Nn = (t, e = 2) => {
  if (isNaN(t))
    return "";
  const n = t / 1024, s = n / 1024, o = s / 1024;
  return n < 1024 ? `${n.toFixed(e)} KB` : s < 1024 ? `${s.toFixed(e)} MB` : s >= 1024 ? `${o.toFixed(e)} GB` : "";
}, Vs = ({
  name: t,
  id: e,
  checked: n,
  onClick: s,
  onChange: o,
  className: i = "",
  title: r,
  disabled: a = !1
}) => /* @__PURE__ */ N("label", { className: `hdgrfm-fm-checkbox-wrapper ${i}`, title: r, children: [
  /* @__PURE__ */ p(
    "input",
    {
      type: "checkbox",
      name: t,
      id: e,
      checked: n,
      onClick: s,
      onChange: o,
      disabled: a
    }
  ),
  /* @__PURE__ */ p("span", { className: "hdgrfm-fm-checkbox-checkmark" })
] }), ns = 50, d8 = ({
  columns: t = [],
  index: e,
  file: n,
  onCreateFolder: s,
  onRename: o,
  enableFilePreview: i,
  onFileOpen: r,
  filesViewRef: a,
  selectedFileIndexes: l,
  triggerAction: c,
  handleContextMenu: d,
  setLastSelectedFile: u,
  draggable: h,
  formatDate: g,
  columnWidths: f
}) => {
  const [m, y] = A(!1), [v, $] = A(0), [x, S] = A("hdgrfm-hidden"), [k, F] = A(""), [P, w] = A(null), { activeLayout: b } = tt(), C = b === "grid" ? 48 : 20, T = vn(C), { setCurrentPath: L, currentPathFiles: V, onFolderChange: I } = be(), { setSelectedFiles: O } = Ce(), { clipBoard: D, handleCutCopy: Y, setClipBoard: H, handlePasting: G } = kn(), ne = U(null), _ = vn(ns), ce = D?.isMoving && D.files.find((z) => z.name === n.name && z.path === n.path), ye = () => {
    r(n), n.isDirectory ? (L(n.path), I?.(n.path), O([])) : i && c.show("previewFile");
  }, Ve = (z, se) => {
    if (l.length > 0 && z) {
      let ie = !1, Ie = l[0], Oe = e;
      if (Ie >= Oe) {
        const xt = Ie;
        Ie = Oe, Oe = xt, ie = !0;
      }
      const Ot = V.slice(Ie, Oe + 1);
      O(ie ? Ot.reverse() : Ot);
    } else l.length > 0 && se ? O((ie) => {
      const Ie = ie.filter((Oe) => Oe.path !== n.path);
      return ie.length === Ie.length ? [...ie, n] : Ie;
    }) : O([n]);
  }, vt = (z) => {
    if (z.stopPropagation(), n.isEditing) return;
    Ve(z.shiftKey, z.ctrlKey);
    const se = (/* @__PURE__ */ new Date()).getTime();
    if (se - v < 300) {
      ye();
      return;
    }
    $(se);
  }, We = (z) => {
    z.key === "Enter" && (z.stopPropagation(), O([n]), ye());
  }, $t = (z) => {
    z.stopPropagation(), z.preventDefault(), !n.isEditing && (m || O([n]), u(n), d(z, !0));
  }, wt = () => {
    S("hdgrfm-visible");
  }, Re = () => {
    !m && S("hdgrfm-hidden");
  }, ze = (z) => {
    z.target.checked ? O((se) => [...se, n]) : O(
      (se) => se.filter((ie) => ie.name !== n.name && ie.path !== n.path)
    ), y(z.target.checked);
  }, nt = (z) => {
    ne.current && z.dataTransfer.setDragImage(ne.current, 30, 50), z.dataTransfer.effectAllowed = "copy", Y(!0);
  }, st = () => H(null), Q = (z) => {
    z.preventDefault(), m || !n.isDirectory ? z.dataTransfer.dropEffect = "none" : (w({ x: z.clientX, y: z.clientY + 12 }), z.dataTransfer.dropEffect = "copy", F("hdgrfm-file-drop-zone"));
  }, Te = (z) => {
    const se = z.relatedTarget;
    z.currentTarget && se && !z.currentTarget.contains(se) && (F((ie) => ie && ""), w(null)), se || (F((ie) => ie && ""), w(null));
  }, An = (z) => {
    z.preventDefault(), !(m || !n.isDirectory) && (G(n), F((se) => se && ""), w(null));
  };
  return B(() => {
    y(l.includes(e)), S(
      l.includes(e) ? "hdgrfm-visible" : "hdgrfm-hidden"
    );
  }, [l]), /* @__PURE__ */ N(
    "div",
    {
      className: `hdgrfm-file-item-container ${k} ${m || n.isEditing ? "hdgrfm-file-selected" : ""} ${ce ? "hdgrfm-file-moving" : ""}`,
      tabIndex: 0,
      title: n.name,
      onClick: vt,
      onKeyDown: We,
      onContextMenu: $t,
      onMouseOver: wt,
      onMouseLeave: Re,
      draggable: m && h,
      onDragStart: nt,
      onDragEnd: st,
      onDragEnter: Q,
      onDragOver: Q,
      onDragLeave: Te,
      onDrop: An,
      children: [
        b === "list" && /* @__PURE__ */ p("div", { className: "hdgrfm-file-select", onClick: (z) => z.stopPropagation(), children: /* @__PURE__ */ p(
          Vs,
          {
            name: n.name,
            id: n.name,
            checked: m,
            className: `hdgrfm-selection-checkbox ${x}`,
            onChange: ze
          }
        ) }),
        /* @__PURE__ */ N("div", { className: "hdgrfm-file-item", style: b === "list" ? { width: f.name } : void 0, children: [
          b !== "list" && !n.isEditing && /* @__PURE__ */ p("div", { onClick: (z) => z.stopPropagation(), children: /* @__PURE__ */ p(
            Vs,
            {
              name: n.name,
              id: n.name,
              checked: m,
              className: `hdgrfm-selection-checkbox ${x}`,
              onChange: ze
            }
          ) }),
          n.isDirectory ? /* @__PURE__ */ p(M, { icon: sn, size: C }) : /* @__PURE__ */ p(le, { children: T[n.name?.split(".").pop()?.toLowerCase() || ""] ?? /* @__PURE__ */ p(M, { icon: At, size: C }) }),
          n.isEditing ? /* @__PURE__ */ p("div", { className: `hdgrfm-rename-file-container hdgrfm-${b}`, children: c.actionType === "createFolder" ? /* @__PURE__ */ p(
            i8,
            {
              filesViewRef: a,
              file: n,
              onCreateFolder: s,
              triggerAction: c
            }
          ) : /* @__PURE__ */ p(
            c8,
            {
              filesViewRef: a,
              file: n,
              onRename: o,
              triggerAction: c
            }
          ) }) : /* @__PURE__ */ p("span", { className: "hdgrfm-text-truncate hdgrfm-file-name", children: n.name })
        ] }),
        b === "list" && /* @__PURE__ */ N(le, { children: [
          /* @__PURE__ */ p(
            "div",
            {
              className: "hdgrfm-modified-date",
              style: { width: f.modified },
              children: g(n.updatedAt)
            }
          ),
          /* @__PURE__ */ p(
            "div",
            {
              className: "hdgrfm-file-permissions",
              style: { width: f.permissions },
              children: n.permissions || "-"
            }
          ),
          /* @__PURE__ */ p(
            "div",
            {
              className: "hdgrfm-size",
              style: { width: f.size },
              children: n?.size && n.size > 0 ? Nn(n?.size) : ""
            }
          ),
          t.map((z) => /* @__PURE__ */ p(
            "div",
            {
              className: "hdgrfm-custom-column-cell",
              style: { width: f[z.id] || z.width || 150 },
              children: z.render ? z.render(n, { index: e, selected: m }) : null
            },
            z.id
          ))
        ] }),
        P && /* @__PURE__ */ N(
          "div",
          {
            style: {
              top: `${P.y}px`,
              left: `${P.x}px`
            },
            className: "hdgrfm-drag-move-tooltip",
            children: [
              "Move to ",
              /* @__PURE__ */ p("span", { className: "hdgrfm-drop-zone-file-name", children: n.name })
            ]
          }
        ),
        /* @__PURE__ */ p("div", { ref: ne, className: "hdgrfm-drag-icon", children: n.isDirectory ? /* @__PURE__ */ p(M, { icon: sn, size: ns }) : /* @__PURE__ */ p(le, { children: _[n.name?.split(".").pop()?.toLowerCase() || ""] ?? /* @__PURE__ */ p(M, { icon: At, size: ns }) }) })
      ]
    }
  );
}, u8 = ({
  subMenuRef: t,
  list: e,
  position: n = "right"
}) => /* @__PURE__ */ p("ul", { ref: t, className: `hdgrfm-sub-menu hdgrfm-${n}`, children: e?.map((s) => /* @__PURE__ */ N("li", { onClick: s.onClick, children: [
  /* @__PURE__ */ p("span", { className: "hdgrfm-item-selected", children: s.selected && /* @__PURE__ */ p(M, { icon: Nl, size: 13 }) }),
  s.icon,
  /* @__PURE__ */ p("span", { children: s.title })
] }, s.title)) }), h8 = ({
  contextMenuRef: t,
  menuItems: e,
  visible: n,
  clickPosition: s
}) => {
  const [o, i] = A(0), [r, a] = A(0), [l, c] = A(
    null
  ), [d, u] = A("right"), h = U(null), g = () => {
    const { clickX: y, clickY: v } = s, $ = t.current;
    if (!$) return;
    const x = window.innerWidth, S = window.innerHeight, k = $.getBoundingClientRect(), F = k.width, P = k.height, w = x - y > F, b = S - v > P;
    w ? (i(`${y}px`), u("right")) : (i(`${y - F}px`), u("left")), a(b ? `${v}px` : `${v - P}px`);
  }, f = (y) => {
    y.preventDefault(), y.stopPropagation();
  }, m = (y) => {
    c(y);
  };
  return B(() => {
    n && t.current ? g() : (a(0), i(0), c(null));
  }, [n]), n ? /* @__PURE__ */ p(
    "div",
    {
      ref: t,
      onContextMenu: f,
      onClick: (y) => y.stopPropagation(),
      className: `hdgrfm-fm-context-menu ${r ? "hdgrfm-visible" : "hdgrfm-hidden"}`,
      style: {
        top: r,
        left: o
      },
      children: /* @__PURE__ */ p("div", { className: "hdgrfm-file-context-menu-list", children: /* @__PURE__ */ p("ul", { children: e.filter((y) => !y.hidden).map((y, v) => {
        const $ = y.children && y.children.length > 0, x = l === v && $;
        return /* @__PURE__ */ N("div", { children: [
          /* @__PURE__ */ N(
            "li",
            {
              onClick: y.onClick,
              className: `${y.className ?? ""} ${x ? "hdgrfm-active" : ""}`,
              onMouseOver: () => m(v),
              children: [
                y.icon,
                /* @__PURE__ */ p("span", { children: y.title }),
                $ && /* @__PURE__ */ N(le, { children: [
                  /* @__PURE__ */ p(
                    M,
                    {
                      icon: js,
                      size: 14,
                      className: "hdgrfm-list-expand-icon"
                    }
                  ),
                  x && /* @__PURE__ */ p(
                    u8,
                    {
                      subMenuRef: h,
                      list: y.children,
                      position: d
                    }
                  )
                ] })
              ]
            }
          ),
          y.divider && v !== e.filter((S) => !S.hidden).length - 1 && /* @__PURE__ */ p("div", { className: "hdgrfm-divider" })
        ] }, y.title);
      }) }) })
    }
  ) : null;
}, f8 = (t, e, n, s, o, i, r) => {
  const [a, l] = A([]), [c, d] = A(!1), [u, h] = A(!1), [g, f] = A({ clickX: 0, clickY: 0 }), [m, y] = A(null), { clipBoard: v, setClipBoard: $, handleCutCopy: x, handlePasting: S } = kn(), { selectedFiles: k, setSelectedFiles: F, handleDownload: P } = Ce(), {
    currentPath: w,
    setCurrentPath: b,
    currentPathFiles: C,
    onFolderChange: T,
    setTempNewFolder: L,
    setEditingFileId: V
  } = be(), { activeLayout: I, setActiveLayout: O } = tt(), D = oe(), Y = () => {
    m && (o(m), m.isDirectory ? (b(m.path), T?.(m.path), l([]), F([])) : e && n.show("previewFile"), d(!1));
  }, H = (Q) => {
    x(Q), d(!1);
  }, G = () => {
    S(m), d(!1);
  }, ne = () => {
    d(!1), n.show("rename");
  }, _ = () => {
    P(), d(!1);
  }, ce = () => {
    d(!1), n.show("chmod");
  }, ye = () => {
    d(!1), et(t, "onRefresh"), $(null), F([]);
  }, Ve = () => {
    n.show("createFolder"), d(!1);
  }, vt = () => {
    d(!1), n.show("uploadFile");
  }, We = () => {
    F(C), d(!1);
  }, $t = [
    {
      title: D("view"),
      icon: I === "grid" ? /* @__PURE__ */ p(M, { icon: is, size: 18 }) : /* @__PURE__ */ p(M, { icon: rs, size: 18 }),
      children: [
        {
          title: D("grid"),
          icon: /* @__PURE__ */ p(M, { icon: is, size: 18 }),
          selected: I === "grid",
          onClick: () => {
            O("grid"), d(!1);
          }
        },
        {
          title: D("list"),
          icon: /* @__PURE__ */ p(M, { icon: rs, size: 18 }),
          selected: I === "list",
          onClick: () => {
            O("list"), d(!1);
          }
        }
      ]
    },
    {
      title: D("refresh"),
      icon: /* @__PURE__ */ p(M, { icon: as, size: 18, animation: "spin" }),
      onClick: ye,
      divider: !0
    },
    {
      title: D("newFolder"),
      icon: /* @__PURE__ */ p(M, { icon: dr, size: 18, animation: "bounce" }),
      onClick: Ve,
      hidden: !s.create,
      divider: !s.upload
    },
    {
      title: D("upload"),
      icon: /* @__PURE__ */ p(M, { icon: fr, size: 18, animation: "bounce" }),
      onClick: vt,
      divider: !0,
      hidden: !s.upload
    },
    {
      title: D("selectAll"),
      icon: /* @__PURE__ */ p(M, { icon: Tc, size: 18, animation: "scale" }),
      onClick: We
    }
  ], wt = [
    {
      title: D("open"),
      icon: m?.isDirectory ? /* @__PURE__ */ p(M, { icon: sn, size: 20 }) : /* @__PURE__ */ p(M, { icon: At, size: 16 }),
      onClick: Y,
      divider: !0
    },
    {
      title: D("refresh"),
      icon: /* @__PURE__ */ p(M, { icon: as, size: 18, animation: "spin" }),
      onClick: ye,
      divider: !0
    },
    {
      title: D("cut"),
      icon: /* @__PURE__ */ p(M, { icon: ur, size: 19 }),
      onClick: () => H(!0),
      divider: !m?.isDirectory && !s.copy,
      hidden: !s.move
    },
    {
      title: D("copy"),
      icon: /* @__PURE__ */ p(M, { icon: jl, size: 18 }),
      onClick: () => H(!1),
      divider: !m?.isDirectory,
      hidden: !s.copy
    },
    {
      title: D("paste"),
      icon: /* @__PURE__ */ p(M, { icon: os, size: 18 }),
      onClick: G,
      className: `${v ? "" : "hdgrfm-disable-paste"}`,
      hidden: !m?.isDirectory || !s.move && !s.copy,
      divider: !0
    },
    {
      title: D("rename"),
      icon: /* @__PURE__ */ p(M, { icon: cr, size: 19, animation: "wiggle" }),
      onClick: ne,
      hidden: k.length > 1 || !s.rename
    },
    {
      title: D("chmod"),
      icon: /* @__PURE__ */ p(M, { icon: bc, size: 18 }),
      onClick: ce,
      hidden: !s.chmod
    },
    {
      title: D("download"),
      icon: /* @__PURE__ */ p(M, { icon: Os, size: 18, animation: "bounce" }),
      onClick: _,
      hidden: !s.download
    },
    {
      title: D("delete"),
      icon: /* @__PURE__ */ p(M, { icon: hr, size: 19, animation: "shake" }),
      onClick: () => {
        n.show("delete"), d(!1);
      },
      hidden: !s.delete
    },
    {
      title: D("compress"),
      icon: /* @__PURE__ */ p(M, { icon: lr, size: 18, animation: "bounce" }),
      onClick: () => {
        n.show("compress"), d(!1);
      },
      hidden: !s.compress || !i
    },
    {
      title: D("decompress"),
      icon: /* @__PURE__ */ p(M, { icon: ar, size: 18, animation: "bounce" }),
      onClick: () => {
        n.show("decompress"), d(!1);
      },
      hidden: !s.decompress || !r || k.length !== 1 || k[0].isDirectory
    }
  ], Re = X(() => {
    const Q = {
      _id: "temp-id-" + Date.now(),
      name: cl("New Folder", !0, C),
      isDirectory: !0,
      path: w,
      size: 0,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      isEditing: !0,
      key: "temp-" + (/* @__PURE__ */ new Date()).valueOf().toString()
    };
    L(Q);
  }, [C, w, L]), ze = X(() => {
    const Q = a[a.length - 1], Te = C[Q];
    if (Q === void 0 || !Te) {
      n.close();
      return;
    }
    V(Te._id), l([]), F([]);
  }, [a, C, n.close, V, F]), nt = () => {
    l([]), F((Q) => Q.length > 0 ? [] : Q);
  }, st = (Q, Te = !1) => {
    Q.preventDefault(), f({ clickX: Q.clientX, clickY: Q.clientY }), h(Te), Te || nt(), d(!0);
  };
  return B(() => {
    if (n.isActive)
      switch (n.actionType) {
        case "createFolder":
          Re();
          break;
        case "rename":
          ze();
          break;
      }
  }, [n.isActive, n.actionType, Re, ze]), B(() => {
    l([]), F([]);
  }, [w]), B(() => {
    k.length > 0 ? l(() => k.map((Q) => C.findIndex(
      (Te) => Te.path === Q.path
    ))) : l([]);
  }, [k, C]), {
    emptySelecCtxItems: $t,
    selecCtxItems: wt,
    handleContextMenu: st,
    unselectFiles: nt,
    visible: c,
    setVisible: d,
    setLastSelectedFile: y,
    selectedFileIndexes: a,
    clickPosition: g,
    isSelectionCtx: u
  };
}, p8 = ({
  columns: t = [],
  unselectFiles: e,
  onSort: n,
  sortConfig: s,
  columnWidths: o,
  onResizeStart: i
}) => {
  const r = oe(), [a, l] = A(!1), { selectedFiles: c, setSelectedFiles: d } = Ce(), { currentPathFiles: u } = be(), h = $e(() => u.length > 0 && c.length === u.length, [c, u]), g = (m) => {
    m.target.checked ? d(u) : e();
  }, f = (m) => {
    n && n(m);
  };
  return /* @__PURE__ */ N(
    "div",
    {
      className: "hdgrfm-files-header",
      onMouseOver: () => l(!0),
      onMouseLeave: () => l(!1),
      children: [
        /* @__PURE__ */ p("div", { className: "hdgrfm-file-select-all", children: (a || h) && /* @__PURE__ */ p(
          Vs,
          {
            id: "selectAll",
            checked: h,
            onChange: g,
            title: "Select all",
            disabled: u.length === 0
          }
        ) }),
        /* @__PURE__ */ N(
          "div",
          {
            className: `hdgrfm-file-name ${s?.key === "name" ? "hdgrfm-active" : ""}`,
            onClick: () => f("name"),
            style: { width: o.name },
            children: [
              r("name"),
              s?.key === "name" && /* @__PURE__ */ p("span", { className: "hdgrfm-sort-indicator", children: s.direction === "asc" ? " ▲" : " ▼" }),
              /* @__PURE__ */ p(
                "div",
                {
                  className: "hdgrfm-resize-handle",
                  onMouseDown: (m) => i(m, "name"),
                  onClick: (m) => m.stopPropagation()
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ N(
          "div",
          {
            className: `hdgrfm-file-date ${s?.key === "modified" ? "hdgrfm-active" : ""}`,
            onClick: () => f("modified"),
            style: { width: o.modified },
            children: [
              r("modified"),
              s?.key === "modified" && /* @__PURE__ */ p("span", { className: "hdgrfm-sort-indicator", children: s.direction === "asc" ? " ▲" : " ▼" }),
              /* @__PURE__ */ p(
                "div",
                {
                  className: "hdgrfm-resize-handle",
                  onMouseDown: (m) => i(m, "modified"),
                  onClick: (m) => m.stopPropagation()
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ N(
          "div",
          {
            className: `hdgrfm-file-permissions ${s?.key === "permissions" ? "hdgrfm-active" : ""}`,
            onClick: () => f("permissions"),
            style: { width: o.permissions },
            children: [
              r("permissions"),
              s?.key === "permissions" && /* @__PURE__ */ p("span", { className: "hdgrfm-sort-indicator", children: s.direction === "asc" ? " ▲" : " ▼" }),
              /* @__PURE__ */ p(
                "div",
                {
                  className: "hdgrfm-resize-handle",
                  onMouseDown: (m) => i(m, "permissions"),
                  onClick: (m) => m.stopPropagation()
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ N(
          "div",
          {
            className: `hdgrfm-file-size ${s?.key === "size" ? "hdgrfm-active" : ""}`,
            onClick: () => f("size"),
            style: { width: o.size },
            children: [
              r("size"),
              s?.key === "size" && /* @__PURE__ */ p("span", { className: "hdgrfm-sort-indicator", children: s.direction === "asc" ? " ▲" : " ▼" }),
              /* @__PURE__ */ p(
                "div",
                {
                  className: "hdgrfm-resize-handle",
                  onMouseDown: (m) => i(m, "size"),
                  onClick: (m) => m.stopPropagation()
                }
              )
            ]
          }
        ),
        t.map((m) => /* @__PURE__ */ N(
          "div",
          {
            className: `hdgrfm-custom-column-header ${m.sortable && s?.key === m.id ? "hdgrfm-active" : ""}`,
            onClick: () => m.sortable && f(m.id),
            style: { width: o[m.id] || m.width || 150, cursor: m.sortable ? "pointer" : "default" },
            children: [
              m.title,
              m.sortable && s?.key === m.id && /* @__PURE__ */ p("span", { className: "hdgrfm-sort-indicator", children: s.direction === "asc" ? " ▲" : " ▼" }),
              /* @__PURE__ */ p(
                "div",
                {
                  className: "hdgrfm-resize-handle",
                  onMouseDown: (y) => i(y, m.id),
                  onClick: (y) => y.stopPropagation(),
                  style: { cursor: "col-resize" }
                }
              )
            ]
          },
          m.id
        ))
      ]
    }
  );
}, m8 = ({
  columns: t = [],
  onCreateFolder: e,
  onRename: n,
  onFileOpen: s,
  onRefresh: o,
  enableFilePreview: i,
  triggerAction: r,
  permissions: a,
  formatDate: l,
  onCompress: c,
  onDecompress: d
}) => {
  const { currentPathFiles: u, sortConfig: h, setSortConfig: g } = be(), f = U(null), { activeLayout: m } = tt(), y = oe(), {
    emptySelecCtxItems: v,
    selecCtxItems: $,
    handleContextMenu: x,
    unselectFiles: S,
    visible: k,
    setVisible: F,
    setLastSelectedFile: P,
    selectedFileIndexes: w,
    clickPosition: b,
    isSelectionCtx: C
  } = f8(
    o,
    i,
    r,
    a,
    s,
    c,
    d
  ), T = Pn(() => F(!1)), L = {
    name: 300,
    modified: 150,
    size: 100,
    permissions: 100
  };
  t.forEach((D) => {
    L[D.id] = D.width || 150;
  });
  const { columnWidths: V, handleMouseDown: I } = s8(L), O = (D) => {
    let Y = "asc";
    h.key === D && h.direction === "asc" && (Y = "desc"), g({ key: D, direction: Y });
  };
  return /* @__PURE__ */ N(
    "div",
    {
      ref: f,
      className: `hdgrfm-files hdgrfm-${m}`,
      onContextMenu: (D) => x(D, !1),
      onClick: S,
      children: [
        m === "list" && /* @__PURE__ */ p(
          p8,
          {
            columns: t,
            unselectFiles: S,
            onSort: O,
            sortConfig: h,
            columnWidths: V,
            onResizeStart: I
          }
        ),
        u?.length > 0 ? /* @__PURE__ */ p(le, { children: u.map((D, Y) => /* @__PURE__ */ p(
          d8,
          {
            index: Y,
            file: D,
            columns: t,
            onCreateFolder: e,
            onRename: n,
            onFileOpen: s,
            enableFilePreview: i,
            triggerAction: r,
            filesViewRef: f,
            selectedFileIndexes: w,
            handleContextMenu: x,
            setLastSelectedFile: P,
            draggable: a.move,
            formatDate: l,
            columnWidths: V
          },
          D.key || Y
        )) }) : /* @__PURE__ */ p("div", { className: "hdgrfm-empty-folder", children: y("folderEmpty") }),
        /* @__PURE__ */ p(
          h8,
          {
            contextMenuRef: T.ref,
            menuItems: C ? $ : v,
            visible: k,
            clickPosition: b
          }
        )
      ]
    }
  );
}, g8 = ({
  triggerAction: t,
  onDelete: e,
  trash: n
}) => {
  const [s, o] = A(""), { selectedFiles: i, setSelectedFiles: r } = Ce(), a = oe();
  B(() => {
    o(() => i.length === 1 ? a("deleteItemConfirm", { fileName: i[0].name }) : i.length > 1 ? a("deleteItemsConfirm", { count: i.length }) : "");
  }, [a, i]);
  const l = (c) => {
    e(i, c), r([]), t.close();
  };
  return /* @__PURE__ */ N("div", { className: "hdgrfm-file-delete-confirm", children: [
    /* @__PURE__ */ p("p", { className: "hdgrfm-file-delete-confirm-text", children: s }),
    /* @__PURE__ */ N("div", { className: "hdgrfm-file-delete-confirm-actions", children: [
      n && /* @__PURE__ */ p(ve, { type: "primary", onClick: () => l(!0), children: a("moveToTrash") }),
      /* @__PURE__ */ p(ve, { type: "danger", onClick: () => l(!1), children: a("delete") }),
      /* @__PURE__ */ p(ve, { type: "secondary", onClick: () => t.close(), children: a("cancel") })
    ] })
  ] });
}, y8 = ({
  percent: t = 0,
  isCanceled: e = !1,
  isCompleted: n = !1,
  error: s
}) => {
  const o = oe();
  return /* @__PURE__ */ N("div", { role: "progressbar", className: "hdgrfm-fm-progress", children: [
    !s && /* @__PURE__ */ p("div", { className: "hdgrfm-fm-progress-bar", children: /* @__PURE__ */ p(
      "div",
      {
        className: "hdgrfm-fm-progress-bar-fill",
        style: { width: `${t}%` }
      }
    ) }),
    e ? /* @__PURE__ */ p("span", { className: "hdgrfm-fm-upload-canceled", children: o("canceled") }) : s ? /* @__PURE__ */ p("span", { className: "hdgrfm-fm-upload-canceled", children: s }) : /* @__PURE__ */ p("div", { className: "hdgrfm-fm-progress-status", children: /* @__PURE__ */ p("span", { children: n ? o("completed") : o("percentDone", { percent: t }) }) })
  ] });
}, pl = wl(({
  id: t,
  fileData: e,
  setFiles: n,
  setIsUploading: s,
  onUpload: o,
  onFileUploaded: i,
  handleFileRemove: r
}) => {
  const [a, l] = A(0), [c, d] = A(!1), [u, h] = A(!1), [g, f] = A(!1), m = vn(33), { onError: y } = Tn(), v = oe(), $ = U(!1), x = X((w) => {
    s((b) => ({ ...b, [t]: w }));
  }, [t, s]), S = X((w) => {
    l(0), x(!1);
    const b = {
      type: "upload",
      message: v("uploadFail"),
      response: {
        status: w.status || 500,
        statusText: w.statusText || "Error",
        data: w
      }
    };
    n(
      (C) => C.map((T) => T.id === t ? { ...T, error: b.message } : T)
    ), f(!0), y(b);
  }, [t, y, n, v, x]), k = X(async (w) => {
    if (!w.error)
      try {
        if (x(!0), !o)
          throw new Error("Upload handler not provided");
        const b = await o(w.file, (C) => {
          l(C);
        });
        return x(!1), l(100), d(!0), i(b), b;
      } catch (b) {
        throw x(!1), S(b), b.message || "Upload failed";
      }
  }, [S, i, o, x]);
  B(() => {
    $.current || ($.current = !0, k(e));
  }, []);
  const F = X(() => {
    x(!1), h(!0), l(0);
  }, [x]), P = X(() => {
    e?.file && (n(
      (w) => w.map((b) => b.id === t ? { ...b, error: void 0 } : b)
    ), k({ ...e, error: void 0 }), h(!1), f(!1));
  }, [e, k, t, n]);
  return e.removed ? null : /* @__PURE__ */ N("li", { children: [
    /* @__PURE__ */ p("div", { className: "hdgrfm-file-icon", children: m[ut(e.file?.name)] ?? /* @__PURE__ */ p(M, { icon: At, size: 33 }) }),
    /* @__PURE__ */ N("div", { className: "hdgrfm-file", children: [
      /* @__PURE__ */ N("div", { className: "hdgrfm-file-details", children: [
        /* @__PURE__ */ N("div", { className: "hdgrfm-file-info", children: [
          /* @__PURE__ */ p("span", { className: "hdgrfm-file-name hdgrfm-text-truncate", title: e.file?.name, children: e.file?.name }),
          /* @__PURE__ */ p("span", { className: "hdgrfm-file-size", children: Nn(e.file?.size) })
        ] }),
        c ? /* @__PURE__ */ p("div", { title: v("uploaded"), className: "hdgrfm-upload-success", children: /* @__PURE__ */ p(M, { icon: Ml }) }) : u || g ? /* @__PURE__ */ p("div", { className: "hdgrfm-retry-upload", title: "Retry", onClick: P, children: /* @__PURE__ */ p(M, { icon: wc }) }) : /* @__PURE__ */ p(
          "div",
          {
            className: "hdgrfm-rm-file",
            title: e.error ? v("remove") : v("abortUpload"),
            onClick: e.error ? () => r(t) : F,
            children: /* @__PURE__ */ p(M, { icon: Us })
          }
        )
      ] }),
      /* @__PURE__ */ p(
        y8,
        {
          percent: a,
          isCanceled: u,
          isCompleted: c,
          error: e.error
        }
      )
    ] })
  ] });
});
pl.displayName = "UploadItem";
const v8 = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`, $8 = ({
  onUpload: t,
  maxFileSize: e,
  acceptedFileTypes: n,
  onFileUploading: s,
  onFileUploaded: o
}) => {
  const [i, r] = A([]), [a, l] = A(!1), [c, d] = A({}), { currentFolder: u } = be(), { onError: h } = Tn(), g = U(null), f = oe(), m = X((b) => {
    b.key === "Enter" && g.current?.click();
  }, []), y = X((b) => {
    if (n && !n.includes(ut(b.name)))
      return f("fileTypeNotAllowed");
    if (e && b.size > e)
      return `${f("maxUploadSize")} ${Nn(e, 0)}.`;
  }, [n, e, f]), v = X((b) => {
    r((C) => {
      const T = b.filter(
        (V) => !C.some((I) => I.file.name.toLowerCase() === V.name.toLowerCase())
      );
      if (T.length === 0)
        return C;
      const L = T.map((V) => {
        const I = s(V, u), O = y(V);
        return O && h({ type: "upload", message: O }), {
          id: v8(),
          file: V,
          appendData: I,
          ...O && { error: O }
        };
      });
      return [...C, ...L];
    });
  }, [y, u, h, s]), $ = X((b) => {
    b.preventDefault(), l(!1), v(Array.from(b.dataTransfer.files));
  }, [v]), x = X((b) => {
    b.preventDefault();
  }, []), S = X(() => {
    l(!0);
  }, []), k = X(() => {
    l(!1);
  }, []), F = X((b) => {
    b.target.files && (v(Array.from(b.target.files)), b.target.value = "");
  }, [v]), P = X((b) => {
    r((C) => {
      const T = C.map((L) => L.id === b ? { ...L, removed: !0 } : L);
      return T.every((L) => !!L.removed) ? [] : T;
    });
  }, []), w = Object.values(c).some(Boolean);
  return /* @__PURE__ */ N("div", { className: `hdgrfm-fm-upload-file ${i.length > 0 ? "hdgrfm-file-selcted" : ""}`, children: [
    /* @__PURE__ */ N("div", { className: "hdgrfm-select-files", children: [
      /* @__PURE__ */ p(
        "div",
        {
          className: `hdgrfm-draggable-file-input ${a ? "hdgrfm-dragging" : ""}`,
          onDrop: $,
          onDragOver: x,
          onDragEnter: S,
          onDragLeave: k,
          children: /* @__PURE__ */ N("div", { className: "hdgrfm-input-text", children: [
            /* @__PURE__ */ p(M, { icon: Vl, size: 30, animation: "bounce" }),
            /* @__PURE__ */ p("span", { children: f("dragFileToUpload") })
          ] })
        }
      ),
      /* @__PURE__ */ p("div", { className: "hdgrfm-btn-choose-file", children: /* @__PURE__ */ N(ve, { padding: "0", onKeyDown: m, children: [
        /* @__PURE__ */ p("label", { htmlFor: "chooseFile", children: f("chooseFile") }),
        /* @__PURE__ */ p(
          "input",
          {
            ref: g,
            type: "file",
            id: "chooseFile",
            className: "hdgrfm-choose-file-input",
            onChange: F,
            multiple: !0,
            accept: n
          }
        )
      ] }) })
    ] }),
    i.length > 0 && /* @__PURE__ */ N("div", { className: "hdgrfm-files-progress", children: [
      /* @__PURE__ */ p("div", { className: "hdgrfm-heading", children: w ? /* @__PURE__ */ N(le, { children: [
        /* @__PURE__ */ p("h2", { children: f("uploading") }),
        /* @__PURE__ */ p(Bs, { loading: !0, className: "hdgrfm-upload-loading" })
      ] }) : /* @__PURE__ */ p("h2", { children: f("completed") }) }),
      /* @__PURE__ */ p("ul", { children: i.map((b) => /* @__PURE__ */ p(
        pl,
        {
          id: b.id,
          fileData: b,
          setFiles: r,
          onUpload: t,
          setIsUploading: d,
          onFileUploaded: o,
          handleFileRemove: P
        },
        b.id
      )) })
    ] })
  ] });
}, w8 = ({ triggerAction: t, onChmod: e }) => {
  const { selectedFiles: n } = Ce(), s = oe(), [o, i] = A({
    owner: { read: !0, write: !0, execute: !1 },
    group: { read: !0, write: !1, execute: !1 },
    others: { read: !0, write: !1, execute: !1 }
  }), [r, a] = A("644"), l = (y) => (y.read ? 4 : 0) + (y.write ? 2 : 0) + (y.execute ? 1 : 0), c = (y) => {
    const v = `${l(y.owner)}${l(y.group)}${l(y.others)}`;
    a(v);
  }, d = (y) => {
    if (!/^[0-7]{0,3}$/.test(y)) return;
    const v = { ...o }, $ = ["owner", "group", "others"];
    for (let x = 0; x < 3; x++) {
      const S = parseInt(y[x] || "0"), k = $[x];
      v[k] = {
        read: !!(S & 4),
        write: !!(S & 2),
        execute: !!(S & 1)
      };
    }
    i(v);
  }, u = (y, v) => {
    const $ = {
      ...o,
      [y]: { ...o[y], [v]: !o[y][v] }
    };
    i($), c($);
  }, h = (y) => {
    const v = y.target.value;
    v.length <= 3 && /^[0-7]*$/.test(v) && (a(v), v.length === 3 && d(v));
  }, g = () => {
    const y = r.padStart(3, "0");
    e(n, y), t.close();
  }, f = ["owner", "group", "others"], m = ["read", "write", "execute"];
  return /* @__PURE__ */ N("div", { className: "hdgrfm-fm-chmod-container", children: [
    /* @__PURE__ */ N("table", { className: "hdgrfm-fm-chmod-table", children: [
      /* @__PURE__ */ p("thead", { children: /* @__PURE__ */ N("tr", { children: [
        /* @__PURE__ */ p("th", {}),
        /* @__PURE__ */ p("th", { children: s("read") }),
        /* @__PURE__ */ p("th", { children: s("write") }),
        /* @__PURE__ */ p("th", { children: s("execute") })
      ] }) }),
      /* @__PURE__ */ p("tbody", { children: f.map((y) => /* @__PURE__ */ N("tr", { children: [
        /* @__PURE__ */ p("td", { children: s(y) }),
        m.map((v) => /* @__PURE__ */ p("td", { children: /* @__PURE__ */ p(
          "input",
          {
            type: "checkbox",
            className: "hdgrfm-fm-chmod-checkbox",
            checked: o[y][v],
            onChange: () => u(y, v)
          }
        ) }, v))
      ] }, y)) })
    ] }),
    /* @__PURE__ */ N("div", { className: "hdgrfm-fm-chmod-preview", children: [
      /* @__PURE__ */ p("span", { className: "hdgrfm-fm-chmod-preview-label", children: s("permission") }),
      /* @__PURE__ */ p(
        "input",
        {
          type: "text",
          className: "hdgrfm-fm-chmod-input",
          value: r,
          onChange: h,
          maxLength: 3,
          placeholder: "000"
        }
      )
    ] }),
    /* @__PURE__ */ N("div", { className: "hdgrfm-fm-chmod-action", children: [
      /* @__PURE__ */ p(ve, { type: "secondary", onClick: t.close, children: s("cancel") }),
      /* @__PURE__ */ p(ve, { type: "primary", onClick: g, children: s("apply") })
    ] })
  ] });
}, x8 = ({
  triggerAction: t,
  onCompress: e
}) => {
  const { selectedFiles: n } = Ce(), s = oe(), [o, i] = A("");
  B(() => {
    if (n.length > 0) {
      const l = n[0];
      let c = l.name;
      if (!l.isDirectory) {
        const d = c.lastIndexOf(".");
        d > 0 && (c = c.substring(0, d));
      }
      i(c);
    }
  }, [n]);
  const r = () => {
    o.trim() && (e(n, `${o}.zip`), t.close());
  }, a = (l) => {
    l.key === "Enter" && r();
  };
  return /* @__PURE__ */ N("div", { className: "hdgrfm-fm-compress-container", children: [
    /* @__PURE__ */ N("div", { className: "hdgrfm-fm-compress-input-group", children: [
      /* @__PURE__ */ p("label", { children: s("name") }),
      /* @__PURE__ */ N("div", { className: "hdgrfm-fm-compress-input-wrapper", children: [
        /* @__PURE__ */ p(
          "input",
          {
            type: "text",
            className: "hdgrfm-fm-compress-input",
            value: o,
            onChange: (l) => i(l.target.value),
            onKeyDown: a,
            autoFocus: !0
          }
        ),
        /* @__PURE__ */ p("span", { className: "hdgrfm-fm-compress-extension", children: ".zip" })
      ] })
    ] }),
    /* @__PURE__ */ N("div", { className: "hdgrfm-fm-compress-actions", children: [
      /* @__PURE__ */ p(ve, { type: "secondary", onClick: t.close, children: s("cancel") }),
      /* @__PURE__ */ p(ve, { type: "primary", onClick: r, children: s("compress") })
    ] })
  ] });
}, S8 = ({
  triggerAction: t,
  onDecompress: e
}) => {
  const { selectedFiles: n } = Ce(), { currentPath: s } = be(), o = oe(), [i, r] = A(s || "/");
  B(() => {
  }, [n]);
  const a = () => {
    e(n, i), t.close();
  }, l = (c) => {
    c.key === "Enter" && a();
  };
  return /* @__PURE__ */ N("div", { className: "hdgrfm-fm-decompress-container", children: [
    /* @__PURE__ */ N("div", { className: "hdgrfm-fm-decompress-input-group", children: [
      /* @__PURE__ */ p("label", { children: o("destinationPath") }),
      /* @__PURE__ */ p(
        "input",
        {
          type: "text",
          className: "hdgrfm-fm-decompress-input",
          value: i,
          onChange: (c) => r(c.target.value),
          onKeyDown: l,
          autoFocus: !0
        }
      )
    ] }),
    /* @__PURE__ */ N("div", { className: "hdgrfm-fm-decompress-actions", children: [
      /* @__PURE__ */ p(ve, { type: "secondary", onClick: t.close, children: o("cancel") }),
      /* @__PURE__ */ p(ve, { type: "primary", onClick: a, children: o("decompress") })
    ] })
  ] });
}, tr = ["jpg", "jpeg", "png"], nr = ["mp4", "mov", "avi"], sr = ["mp3", "wav", "m4a"], or = ["txt", "pdf"], b8 = ({
  filePreviewPath: t,
  filePreviewComponent: e
}) => {
  const [n, s] = A(!0), [o, i] = A(!1), { selectedFiles: r, handleDownload: a } = Ce(), l = vn(73), c = r[0], d = c ? ut(c.name)?.toLowerCase() : "", u = `${t}${c?.path}`, h = oe(), g = $e(() => {
    if (c)
      return e?.(c);
  }, [e, c]), f = () => {
    s(!1), i(!1);
  }, m = () => {
    s(!1), i(!0);
  }, y = () => {
    a();
  };
  return ml.isValidElement(g) ? g : c ? /* @__PURE__ */ N(
    "section",
    {
      className: `hdgrfm-file-previewer ${d === "pdf" ? "hdgrfm-pdf-previewer" : ""}`,
      children: [
        o || ![
          ...tr,
          ...nr,
          ...sr,
          ...or
        ].includes(d) && /* @__PURE__ */ N("div", { className: "hdgrfm-preview-error", children: [
          /* @__PURE__ */ p("span", { className: "hdgrfm-error-icon", children: l[d] ?? /* @__PURE__ */ p(M, { icon: ot, size: 73 }) }),
          /* @__PURE__ */ p("span", { className: "hdgrfm-error-msg", children: h("previewUnavailable") }),
          /* @__PURE__ */ N("div", { className: "hdgrfm-file-info", children: [
            /* @__PURE__ */ p("span", { className: "hdgrfm-file-name", children: c.name }),
            c.size && /* @__PURE__ */ p("span", { children: "-" }),
            /* @__PURE__ */ p("span", { className: "hdgrfm-file-size", children: Nn(c.size ?? 0) })
          ] }),
          /* @__PURE__ */ p(ve, { onClick: y, padding: "0.45rem .9rem", children: /* @__PURE__ */ N("div", { className: "hdgrfm-download-btn", children: [
            /* @__PURE__ */ p(M, { icon: Os, size: 18 }),
            /* @__PURE__ */ p("span", { children: h("download") })
          ] }) })
        ] }),
        tr.includes(d) && /* @__PURE__ */ N(le, { children: [
          /* @__PURE__ */ p(Bs, { loading: n }),
          /* @__PURE__ */ p(
            "img",
            {
              src: u,
              alt: "Preview Unavailable",
              className: `hdgrfm-photo-popup-image ${n ? "hdgrfm-img-loading" : ""}`,
              onLoad: f,
              onError: m,
              loading: "lazy"
            }
          )
        ] }),
        nr.includes(d) && /* @__PURE__ */ p("video", { src: u, className: "hdgrfm-video-preview", controls: !0, autoPlay: !0 }),
        sr.includes(d) && /* @__PURE__ */ p("audio", { src: u, controls: !0, autoPlay: !0, className: "hdgrfm-audio-preview" }),
        or.includes(d) && /* @__PURE__ */ p(le, { children: /* @__PURE__ */ p(
          "iframe",
          {
            src: u,
            onLoad: f,
            onError: m,
            frameBorder: "0",
            className: `hdgrfm-photo-popup-iframe ${n ? "hdgrfm-img-loading" : ""}`
          }
        ) })
      ]
    }
  ) : null;
}, ss = (t) => t.toLowerCase(), he = (t, e, n = !1) => {
  const s = U(/* @__PURE__ */ new Set([])), o = $e(() => new Set(t.map((l) => ss(l))), [t]), i = (l) => {
    if (l.repeat) return;
    if (s.current.add(ss(l.key)), Array.from(o).every(
      (d) => s.current.has(d)
    ) && !n) {
      l.preventDefault(), e(l);
      return;
    }
  }, r = (l) => {
    s.current.delete(ss(l.key));
  }, a = () => {
    s.current.clear();
  };
  B(() => (window.addEventListener("keydown", i), window.addEventListener("keyup", r), window.addEventListener("blur", a), () => {
    window.removeEventListener("keydown", i), window.removeEventListener("keyup", r), window.removeEventListener("blur", a);
  }), [o, e, n]);
}, fe = {
  createFolder: ["Alt", "Shift", "N"],
  uploadFiles: ["Control", "U"],
  cut: ["Control", "X"],
  copy: ["Control", "C"],
  paste: ["Control", "V"],
  rename: ["F2"],
  download: ["Control", "D"],
  delete: ["Delete"],
  selectAll: ["Control", "A"],
  // (pending)
  jumpToFirst: ["Home"],
  jumpToLast: ["End"],
  listLayout: ["Control", "Shift", "!"],
  // Act as Ctrl + Shift + 1 but could cause problems for QWERTZ or DVORAK etc. keyborad layouts.
  gridLayout: ["Control", "Shift", "@"],
  // Act as Ctrl + Shift + 2 but could cause problems for QWERTZ or DVORAK etc. keyborad layouts.
  refresh: ["F5"],
  clearSelection: ["Escape"]
}, C8 = (t, e, n) => {
  const { setClipBoard: s, handleCutCopy: o, handlePasting: i } = kn(), { currentFolder: r, currentPathFiles: a } = be(), { selectedFiles: l, setSelectedFiles: c, handleDownload: d } = Ce(), { setActiveLayout: u } = tt(), h = () => {
    n.create && t.show("createFolder");
  }, g = () => {
    n.upload && t.show("uploadFile");
  }, f = () => {
    n.move && o(!0);
  }, m = () => {
    n.copy && o(!1);
  }, y = () => {
    i(r);
  }, v = () => {
    n.rename && t.show("rename");
  }, $ = () => {
    n.download && d();
  }, x = () => {
    n.delete && l.length && t.show("delete");
  }, S = () => {
    a.length > 0 && c([a[0]]);
  }, k = () => {
    if (a.length > 0) {
      const T = a[a.length - 1];
      T && c([T]);
    }
  }, F = () => {
    c(a);
  }, P = () => {
    c((T) => T.length > 0 ? [] : T);
  }, w = () => {
    et(e, "onRefresh"), s(null), c([]);
  }, b = () => {
    u("grid");
  }, C = () => {
    u("list");
  };
  he(fe.createFolder, h, t.isActive), he(fe.uploadFiles, g, t.isActive), he(fe.cut, f, t.isActive), he(fe.copy, m, t.isActive), he(fe.paste, y, t.isActive), he(fe.rename, v, t.isActive), he(fe.download, $, t.isActive), he(fe.delete, x, t.isActive), he(fe.jumpToFirst, S, t.isActive), he(fe.jumpToLast, k, t.isActive), he(fe.selectAll, F, t.isActive), he(fe.clearSelection, P, t.isActive), he(fe.refresh, w, t.isActive), he(fe.gridLayout, b, t.isActive), he(fe.listLayout, C, t.isActive);
}, T8 = ({
  onUpload: t,
  onFileUploading: e,
  onFileUploaded: n,
  onDelete: s,
  onChmod: o = () => {
  },
  onCompress: i,
  onDecompress: r,
  onRefresh: a,
  maxFileSize: l,
  filePreviewPath: c,
  filePreviewComponent: d,
  acceptedFileTypes: u,
  triggerAction: h,
  permissions: g,
  trash: f
}) => {
  const [m, y] = A(null), { selectedFiles: v } = Ce(), $ = oe();
  C8(h, a, g);
  const x = {
    uploadFile: {
      title: $("upload"),
      component: /* @__PURE__ */ p(
        $8,
        {
          onUpload: t,
          maxFileSize: l,
          acceptedFileTypes: u,
          onFileUploading: e,
          onFileUploaded: n
        }
      ),
      width: "35%"
    },
    delete: {
      title: $("delete"),
      component: /* @__PURE__ */ p(
        g8,
        {
          triggerAction: h,
          onDelete: s,
          trash: f
        }
      ),
      width: "25%"
    },
    previewFile: {
      title: $("preview"),
      component: /* @__PURE__ */ p(
        b8,
        {
          filePreviewPath: c,
          filePreviewComponent: d
        }
      ),
      width: "50%"
    },
    chmod: {
      title: $("chmod"),
      component: /* @__PURE__ */ p(w8, { triggerAction: h, onChmod: o }),
      width: "30%"
    },
    compress: {
      title: $("compress"),
      component: i ? /* @__PURE__ */ p(x8, { triggerAction: h, onCompress: i }) : /* @__PURE__ */ p(le, {}),
      width: "30%"
    },
    decompress: {
      title: $("decompress"),
      component: r ? /* @__PURE__ */ p(
        S8,
        {
          triggerAction: h,
          onDecompress: r
        }
      ) : /* @__PURE__ */ p(le, {}),
      width: "30%"
    }
  };
  return B(() => {
    if (h.isActive && h.actionType) {
      const S = h.actionType;
      x[S] ? (S === "previewFile" && (x[S].title = v[0]?.name ?? $("preview")), y(x[S])) : y(null);
    } else
      y(null);
  }, [h.isActive, h.actionType, v, $]), m ? /* @__PURE__ */ p(
    fl,
    {
      heading: m.title,
      show: h.isActive,
      setShow: h.close,
      dialogWidth: m.width,
      children: m?.component
    }
  ) : null;
}, k8 = () => {
  const [t, e] = A(!1), [n, s] = A(null), o = X((r) => {
    e(!0), s(r);
  }, []), i = X(() => {
    e(!1), s(null);
  }, []);
  return {
    isActive: t,
    actionType: n,
    show: o,
    close: i
  };
}, F8 = (t, e) => {
  const [n, s] = A({
    col1: t,
    col2: e
  }), [o, i] = A(!1), r = U(null);
  return {
    containerRef: r,
    colSizes: n,
    isDragging: o,
    handleMouseDown: () => {
      i(!0);
    },
    handleMouseUp: () => {
      i(!1);
    },
    handleMouseMove: (d) => {
      if (!o) return;
      d.preventDefault();
      const u = r.current;
      if (u) {
        const h = u.getBoundingClientRect(), g = (d.clientX - h.left) / h.width * 100;
        g >= 15 && g <= 60 && s({ col1: g, col2: 100 - g });
      }
    }
  };
}, P8 = (t) => {
  if (!t || isNaN(Date.parse(t.toString())))
    return "";
  const e = new Date(t);
  let n = e.getHours();
  const s = e.getMinutes(), o = n >= 12 ? "PM" : "AM";
  n = n % 12, n = n || 12;
  const i = e.getMonth() + 1, r = e.getDate(), a = e.getFullYear();
  return `${i}/${r}/${a} ${n}:${s < 10 ? "0" + s : s} ${o}`;
}, N8 = {
  create: !0,
  upload: !0,
  move: !0,
  copy: !0,
  rename: !0,
  download: !0,
  delete: !0,
  chmod: !0,
  compress: !0,
  decompress: !0
}, D8 = ({
  files: t,
  columns: e,
  onUpload: n,
  isLoading: s,
  onCreateFolder: o,
  onFileUploading: i = () => {
  },
  onFileUploaded: r = () => {
  },
  onCut: a,
  onCopy: l,
  onPaste: c,
  onRename: d,
  onDownload: u,
  onDelete: h = () => null,
  onCompress: g,
  onDecompress: f,
  onChmod: m,
  onLayoutChange: y = () => {
  },
  onRefresh: v,
  onFileOpen: $ = () => {
  },
  onFolderChange: x = () => {
  },
  onSelectionChange: S,
  onError: k = () => {
  },
  layout: F = "list",
  enableFilePreview: P = !0,
  maxFileSize: w,
  filePreviewPath: b,
  acceptedFileTypes: C,
  height: T = "600px",
  width: L = "100%",
  initialPath: V = "",
  filePreviewComponent: I,
  primaryColor: O = "#6155b4",
  fontFamily: D = "inherit",
  language: Y = "en-US",
  permissions: H = {},
  collapsibleNav: G = !1,
  defaultNavExpanded: ne = !0,
  className: _ = "",
  style: ce = {},
  formatDate: ye = P8,
  theme: Ve = "dark",
  trash: vt = !1
}) => {
  const [We, $t] = A(ne), [wt, Re] = A(!1), ze = k8(), {
    containerRef: nt,
    colSizes: st,
    isDragging: Q,
    handleMouseMove: Te,
    handleMouseUp: An,
    handleMouseDown: z
  } = F8(20, 80), se = U(null), [ie, Ie] = A(!1);
  B(() => {
    const de = () => {
      Ie(!!document.fullscreenElement);
    };
    return document.addEventListener("fullscreenchange", de), () => {
      document.removeEventListener("fullscreenchange", de);
    };
  }, []);
  const Oe = async () => {
    const de = se.current;
    document.fullscreenElement ? document.exitFullscreen && await document.exitFullscreen() : de?.requestFullscreen ? await de.requestFullscreen() : de?.webkitRequestFullscreen ? await de.webkitRequestFullscreen() : de?.msRequestFullscreen && await de.msRequestFullscreen();
  }, Ot = {
    // @ts-ignore
    "--fm-font-family": D,
    "--fm-primary-color": O,
    height: T,
    width: L
  }, xt = $e(
    () => ({ ...N8, ...H }),
    [H]
  ), En = () => {
    v && v();
  }, Mn = (de, Ln) => {
    g && (Re(!0), g(de, Ln, (_e) => {
      Re(!1), !_e.status && _e.message && k({ type: "compress", message: _e.message });
    }));
  }, Dn = (de, Ln) => {
    f && (Re(!0), f(de, Ln, (_e) => {
      Re(!1), !_e.status && _e.message && k({ type: "decompress", message: _e.message });
    }));
  };
  return /* @__PURE__ */ N(
    "main",
    {
      ref: se,
      "data-theme": Ve,
      className: `hdgrfm-file-explorer ${_}`,
      onContextMenu: (de) => de.preventDefault(),
      style: { ...Ot, ...ce },
      children: [
        /* @__PURE__ */ p(Bs, { loading: s || wt }),
        /* @__PURE__ */ p(r8, { theme: Ve, children: /* @__PURE__ */ p(XU, { language: Y, children: /* @__PURE__ */ p(Ep, { filesData: t, onError: k, children: /* @__PURE__ */ p(
          Dp,
          {
            initialPath: V,
            onFolderChange: x,
            children: /* @__PURE__ */ p(
              Lp,
              {
                onDownload: u,
                onSelectionChange: S,
                children: /* @__PURE__ */ p(Vp, { onPaste: c, onCut: a, onCopy: l, children: /* @__PURE__ */ N(Rp, { layout: F, children: [
                  /* @__PURE__ */ p(
                    ZU,
                    {
                      onLayoutChange: y,
                      onRefresh: En,
                      triggerAction: ze,
                      permissions: xt,
                      isFullScreen: ie,
                      onFullScreenToggle: Oe,
                      onCompress: Mn,
                      onDecompress: Dn
                    }
                  ),
                  /* @__PURE__ */ N(
                    "section",
                    {
                      ref: nt,
                      onMouseMove: Te,
                      onMouseUp: An,
                      className: "hdgrfm-files-container",
                      children: [
                        /* @__PURE__ */ N(
                          "div",
                          {
                            className: `hdgrfm-navigation-pane ${We ? "hdgrfm-open" : "hdgrfm-closed"}`,
                            style: {
                              width: st.col1 + "%"
                            },
                            children: [
                              /* @__PURE__ */ p(e8, { onFileOpen: $ }),
                              /* @__PURE__ */ p(
                                "div",
                                {
                                  className: `hdgrfm-sidebar-resize ${Q ? "hdgrfm-sidebar-dragging" : ""}`,
                                  onMouseDown: z
                                }
                              )
                            ]
                          }
                        ),
                        /* @__PURE__ */ N(
                          "div",
                          {
                            className: "hdgrfm-folders-preview",
                            style: {
                              width: (We ? st.col2 : 100) + "%"
                            },
                            children: [
                              /* @__PURE__ */ p(
                                t8,
                                {
                                  collapsibleNav: G,
                                  isNavigationPaneOpen: We,
                                  setNavigationPaneOpen: $t
                                }
                              ),
                              /* @__PURE__ */ p(
                                m8,
                                {
                                  columns: e,
                                  onCreateFolder: o,
                                  onRename: d,
                                  onFileOpen: $,
                                  onRefresh: En,
                                  enableFilePreview: P,
                                  triggerAction: ze,
                                  permissions: xt,
                                  formatDate: ye,
                                  onCompress: Mn,
                                  onDecompress: Dn
                                }
                              )
                            ]
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ p(
                    T8,
                    {
                      onUpload: n,
                      onFileUploading: i,
                      onFileUploaded: r,
                      onDelete: h,
                      onChmod: m,
                      onCompress: Mn,
                      onDecompress: Dn,
                      onRefresh: En,
                      maxFileSize: w,
                      filePreviewPath: b,
                      filePreviewComponent: I,
                      acceptedFileTypes: C,
                      triggerAction: ze,
                      permissions: xt,
                      trash: vt
                    }
                  )
                ] }) })
              }
            )
          }
        ) }) }) })
      ]
    }
  );
};
export {
  D8 as FileManager
};

import { jsx as p, Fragment as de, jsxs as P } from "react/jsx-runtime";
import * as $n from "react";
import or, { forwardRef as Ls, createElement as nn, createContext as $e, useRef as B, useLayoutEffect as ml, useEffect as H, useId as Rs, useContext as Z, useInsertionEffect as zs, useMemo as ve, useCallback as X, Children as gl, isValidElement as yl, useState as A, Fragment as ir, Component as vl, memo as $l } from "react";
const rr = (...t) => t.filter((e, n, s) => !!e && e.trim() !== "" && s.indexOf(e) === n).join(" ").trim();
const wl = (t) => t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const xl = (t) => t.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (e, n, s) => s ? s.toUpperCase() : n.toLowerCase()
);
const $o = (t) => {
  const e = xl(t);
  return e.charAt(0).toUpperCase() + e.slice(1);
};
var Sl = {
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
const bl = (t) => {
  for (const e in t)
    if (e.startsWith("aria-") || e === "role" || e === "title")
      return !0;
  return !1;
};
const kl = Ls(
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
      ...Sl,
      width: e,
      height: e,
      stroke: t,
      strokeWidth: s ? Number(n) * 24 / Number(e) : n,
      className: rr("lucide", o),
      ...!i && !bl(a) && { "aria-hidden": "true" },
      ...a
    },
    [
      ...r.map(([c, d]) => nn(c, d)),
      ...Array.isArray(i) ? i : [i]
    ]
  )
);
const j = (t, e) => {
  const n = Ls(
    ({ className: s, ...o }, i) => nn(kl, {
      ref: i,
      iconNode: e,
      className: rr(
        `lucide-${wl($o(t))}`,
        `lucide-${t}`,
        s
      ),
      ...o
    })
  );
  return n.displayName = $o(t), n;
};
const Cl = [
  ["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" }],
  ["path", { d: "M4 8v11a2 2 0 0 0 2 2h2", key: "tvwodi" }],
  ["path", { d: "M20 8v11a2 2 0 0 1-2 2h-2", key: "1gkqxj" }],
  ["path", { d: "m9 15 3-3 3 3", key: "1pd0qc" }],
  ["path", { d: "M12 12v9", key: "192myk" }]
], ar = j("archive-restore", Cl);
const Tl = [
  ["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" }],
  ["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8", key: "1s80jp" }],
  ["path", { d: "M10 12h4", key: "a56b0p" }]
], lr = j("archive", Tl);
const Fl = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Pl = j("check", Fl);
const Nl = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], Is = j("chevron-right", Nl);
const Al = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
], El = j("circle-check-big", Al);
const Ml = [
  ["path", { d: "M11 14h10", key: "1w8e9d" }],
  ["path", { d: "M16 4h2a2 2 0 0 1 2 2v1.344", key: "1e62lh" }],
  ["path", { d: "m17 18 4-4-4-4", key: "z2g111" }],
  ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113", key: "bjbb7m" }],
  ["rect", { x: "8", y: "2", width: "8", height: "4", rx: "1", key: "ublpy" }]
], ss = j("clipboard-paste", Ml);
const Dl = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], Vl = j("cloud-upload", Dl);
const Ll = [
  ["line", { x1: "15", x2: "15", y1: "12", y2: "18", key: "1p7wdc" }],
  ["line", { x1: "12", x2: "18", y1: "15", y2: "15", key: "1nscbv" }],
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], Rl = j("copy-plus", Ll);
const zl = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], Il = j("copy", zl);
const jl = [
  ["path", { d: "M12 15V3", key: "m9g1x1" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
], js = j("download", jl);
const Ol = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
], Ul = j("ellipsis", Ol);
const Bl = [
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
], Hl = j("file-archive", Bl);
const Kl = [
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
], wo = j("file-chart-pie", Kl);
const Wl = [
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
], pe = j("file-code", Wl);
const _l = [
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
], xo = j("file-headphone", _l);
const Yl = [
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
], Vn = j("file-image", Yl);
const Gl = [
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
], cr = j("file-pen-line", Gl);
const ql = [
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
], So = j("file-play", ql);
const Xl = [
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
], Ln = j("file-spreadsheet", Xl);
const Zl = [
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
], Jl = j("file-text", Zl);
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
], os = j("grid-3x3", oc);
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
], is = j("list", ac);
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
], pc = j("minimize", hc);
const fc = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "m16 15-3-3 3-3", key: "14y99z" }]
], mc = j("panel-left-close", fc);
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
], rs = j("refresh-cw", vc);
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
const kc = [
  [
    "path",
    { d: "M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344", key: "2acyp4" }
  ],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
], Cc = j("square-check-big", kc);
const Tc = [
  ["path", { d: "M10 11v6", key: "nco0om" }],
  ["path", { d: "M14 11v6", key: "outv1u" }],
  ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
], hr = j("trash-2", Tc);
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
], pr = j("upload", Nc);
const Ac = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Os = j("x", Ac), Us = ({ loading: t = !1, className: e = "" }) => t ? /* @__PURE__ */ p("div", { className: `hdgrfm-loader-container ${e}`, children: /* @__PURE__ */ p(cc, { className: "hdgrfm-spinner" }) }) : null, Bs = $e({});
function Hs(t) {
  const e = B(null);
  return e.current === null && (e.current = t()), e.current;
}
const Ec = typeof window < "u", Ks = Ec ? ml : H, wn = /* @__PURE__ */ $e(null);
function Ws(t, e) {
  t.indexOf(e) === -1 && t.push(e);
}
function on(t, e) {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}
const Ve = (t, e, n) => n > e ? e : n < t ? t : n;
function as(t, e) {
  return e ? `${t}. For more information and steps for solving, visit https://motion.dev/troubleshooting/${e}` : t;
}
let ft = () => {
}, Le = () => {
};
typeof process < "u" && process.env?.NODE_ENV !== "production" && (ft = (t, e, n) => {
  !t && typeof console < "u" && console.warn(as(e, n));
}, Le = (t, e, n) => {
  if (!t)
    throw new Error(as(e, n));
});
const Be = {}, fr = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t), mr = (t) => typeof t == "object" && t !== null, gr = (t) => /^0[^.\s]+$/u.test(t);
// @__NO_SIDE_EFFECTS__
function yr(t) {
  let e;
  return () => (e === void 0 && (e = t()), e);
}
const Se = /* @__NO_SIDE_EFFECTS__ */ (t) => t, Rt = (...t) => t.reduce((e, n) => (s) => n(e(s))), Et = /* @__NO_SIDE_EFFECTS__ */ (t, e, n) => {
  const s = e - t;
  return s ? (n - t) / s : 1;
};
class _s {
  constructor() {
    this.subscriptions = [];
  }
  add(e) {
    return Ws(this.subscriptions, e), () => on(this.subscriptions, e);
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
const ge = /* @__NO_SIDE_EFFECTS__ */ (t) => t * 1e3, xe = /* @__NO_SIDE_EFFECTS__ */ (t) => t / 1e3, vr = /* @__NO_SIDE_EFFECTS__ */ (t, e) => e ? t * (1e3 / e) : 0, bo = /* @__PURE__ */ new Set();
function Ys(t, e, n) {
  t || bo.has(e) || (console.warn(as(e, n)), bo.add(e));
}
const $r = (t, e, n) => (((1 - 3 * n + 3 * e) * t + (3 * n - 6 * e)) * t + 3 * e) * t, Mc = 1e-7, Dc = 12;
function Vc(t, e, n, s, o) {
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
  const o = (i) => Vc(i, 0, 1, t, n);
  return (i) => i === 0 || i === 1 ? i : $r(o(i), e, s);
}
const wr = /* @__NO_SIDE_EFFECTS__ */ (t) => (e) => e <= 0.5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2, xr = /* @__NO_SIDE_EFFECTS__ */ (t) => (e) => 1 - t(1 - e), Sr = /* @__PURE__ */ zt(0.33, 1.53, 0.69, 0.99), Gs = /* @__PURE__ */ xr(Sr), br = /* @__PURE__ */ wr(Gs), kr = (t) => t >= 1 ? 1 : (t *= 2) < 1 ? 0.5 * Gs(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))), qs = (t) => 1 - Math.sin(Math.acos(t)), Cr = /* @__PURE__ */ xr(qs), Tr = /* @__PURE__ */ wr(qs), Lc = /* @__PURE__ */ zt(0.42, 0, 1, 1), Rc = /* @__PURE__ */ zt(0, 0, 0.58, 1), Fr = /* @__PURE__ */ zt(0.42, 0, 0.58, 1), zc = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] != "number", Pr = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] == "number", ko = {
  linear: Se,
  easeIn: Lc,
  easeInOut: Fr,
  easeOut: Rc,
  circIn: qs,
  circInOut: Tr,
  circOut: Cr,
  backIn: Gs,
  backInOut: br,
  backOut: Sr,
  anticipate: kr
}, Ic = (t) => typeof t == "string", Co = (t) => {
  if (/* @__PURE__ */ Pr(t)) {
    Le(t.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
    const [e, n, s, o] = t;
    return /* @__PURE__ */ zt(e, n, s, o);
  } else if (Ic(t))
    return Le(ko[t] !== void 0, `Invalid easing type '${t}'`, "invalid-easing-type"), ko[t];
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
    const T = r[S];
    return x[S] = (F, N = !1, w = !1) => (n || y(), T.schedule(F, N, w)), x;
  }, {}), cancel: (x) => {
    for (let S = 0; S < Ut.length; S++)
      r[Ut[S]].cancel(x);
  }, state: o, steps: r };
}
const { schedule: _, cancel: He, state: ae, steps: Rn } = /* @__PURE__ */ Nr(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Se, !0);
let Yt;
function Uc() {
  Yt = void 0;
}
const fe = {
  now: () => (Yt === void 0 && fe.set(ae.isProcessing || Be.useManualTiming ? ae.timestamp : performance.now()), Yt),
  set: (t) => {
    Yt = t, queueMicrotask(Uc);
  }
}, Ar = (t) => (e) => typeof e == "string" && e.startsWith(t), Er = /* @__PURE__ */ Ar("--"), Bc = /* @__PURE__ */ Ar("var(--"), Xs = (t) => Bc(t) ? Hc.test(t.split("/*")[0].trim()) : !1, Hc = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function To(t) {
  return typeof t != "string" ? !1 : t.split("/*")[0].includes("var(--");
}
const mt = {
  test: (t) => typeof t == "number",
  parse: parseFloat,
  transform: (t) => t
}, Mt = {
  ...mt,
  transform: (t) => Ve(0, 1, t)
}, Bt = {
  ...mt,
  default: 1
}, Ct = (t) => Math.round(t * 1e5) / 1e5, Zs = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Kc(t) {
  return t == null;
}
const Wc = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Js = (t, e) => (n) => !!(typeof n == "string" && Wc.test(n) && n.startsWith(t) || e && !Kc(n) && Object.prototype.hasOwnProperty.call(n, e)), Mr = (t, e, n) => (s) => {
  if (typeof s != "string")
    return s;
  const [o, i, r, a] = s.match(Zs);
  return {
    [t]: parseFloat(o),
    [e]: parseFloat(i),
    [n]: parseFloat(r),
    alpha: a !== void 0 ? parseFloat(a) : 1
  };
}, _c = (t) => Ve(0, 255, t), zn = {
  ...mt,
  transform: (t) => Math.round(_c(t))
}, Ze = {
  test: /* @__PURE__ */ Js("rgb", "red"),
  parse: /* @__PURE__ */ Mr("red", "green", "blue"),
  transform: ({ red: t, green: e, blue: n, alpha: s = 1 }) => "rgba(" + zn.transform(t) + ", " + zn.transform(e) + ", " + zn.transform(n) + ", " + Ct(Mt.transform(s)) + ")"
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
const ls = {
  test: /* @__PURE__ */ Js("#"),
  parse: Yc,
  transform: Ze.transform
}, It = /* @__NO_SIDE_EFFECTS__ */ (t) => ({
  test: (e) => typeof e == "string" && e.endsWith(t) && e.split(" ").length === 1,
  parse: parseFloat,
  transform: (e) => `${e}${t}`
}), Ie = /* @__PURE__ */ It("deg"), De = /* @__PURE__ */ It("%"), E = /* @__PURE__ */ It("px"), Gc = /* @__PURE__ */ It("vh"), qc = /* @__PURE__ */ It("vw"), Fo = {
  ...De,
  parse: (t) => De.parse(t) / 100,
  transform: (t) => De.transform(t * 100)
}, rt = {
  test: /* @__PURE__ */ Js("hsl", "hue"),
  parse: /* @__PURE__ */ Mr("hue", "saturation", "lightness"),
  transform: ({ hue: t, saturation: e, lightness: n, alpha: s = 1 }) => "hsla(" + Math.round(t) + ", " + De.transform(Ct(e)) + ", " + De.transform(Ct(n)) + ", " + Ct(Mt.transform(s)) + ")"
}, Q = {
  test: (t) => Ze.test(t) || ls.test(t) || rt.test(t),
  parse: (t) => Ze.test(t) ? Ze.parse(t) : rt.test(t) ? rt.parse(t) : ls.parse(t),
  transform: (t) => typeof t == "string" ? t : t.hasOwnProperty("red") ? Ze.transform(t) : rt.transform(t),
  getAnimatableNone: (t) => {
    const e = Q.parse(t);
    return e.alpha = 0, Q.transform(e);
  }
}, Xc = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Zc(t) {
  return isNaN(t) && typeof t == "string" && (t.match(Zs)?.length || 0) + (t.match(Xc)?.length || 0) > 0;
}
const Dr = "number", Vr = "color", Jc = "var", Qc = "var(", Po = "${}", ed = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ht(t) {
  const e = t.toString(), n = [], s = {
    color: [],
    number: [],
    var: []
  }, o = [];
  let i = 0;
  const a = e.replace(ed, (l) => (Q.test(l) ? (s.color.push(i), o.push(Vr), n.push(Q.parse(l))) : l.startsWith(Qc) ? (s.var.push(i), o.push(Jc), n.push(l)) : (s.number.push(i), o.push(Dr), n.push(parseFloat(l))), ++i, Po)).split(Po);
  return { values: n, split: a, indexes: s, types: o };
}
function td(t) {
  return ht(t).values;
}
function Lr({ split: t, types: e }) {
  const n = t.length;
  return (s) => {
    let o = "";
    for (let i = 0; i < n; i++)
      if (o += t[i], s[i] !== void 0) {
        const r = e[i];
        r === Dr ? o += Ct(s[i]) : r === Vr ? o += Q.transform(s[i]) : o += s[i];
      }
    return o;
  };
}
function nd(t) {
  return Lr(ht(t));
}
const sd = (t) => typeof t == "number" ? 0 : Q.test(t) ? Q.getAnimatableNone(t) : t, od = (t, e) => typeof t == "number" ? e?.trim().endsWith("/") ? t : 0 : sd(t);
function id(t) {
  const e = ht(t);
  return Lr(e)(e.values.map((s, o) => od(s, e.split[o])));
}
const Pe = {
  test: Zc,
  parse: td,
  createTransformer: nd,
  getAnimatableNone: id
};
function In(t, e, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + (e - t) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t;
}
function rd({ hue: t, saturation: e, lightness: n, alpha: s }) {
  t /= 360, e /= 100, n /= 100;
  let o = 0, i = 0, r = 0;
  if (!e)
    o = i = r = n;
  else {
    const a = n < 0.5 ? n * (1 + e) : n + e - n * e, l = 2 * n - a;
    o = In(l, a, t + 1 / 3), i = In(l, a, t), r = In(l, a, t - 1 / 3);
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
const W = (t, e, n) => t + (e - t) * n, jn = (t, e, n) => {
  const s = t * t, o = n * (e * e - s) + s;
  return o < 0 ? 0 : Math.sqrt(o);
}, ad = [ls, Ze, rt], ld = (t) => ad.find((e) => e.test(t));
function No(t) {
  const e = ld(t);
  if (ft(!!e, `'${t}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !e)
    return !1;
  let n = e.parse(t);
  return e === rt && (n = rd(n)), n;
}
const Ao = (t, e) => {
  const n = No(t), s = No(e);
  if (!n || !s)
    return rn(t, e);
  const o = { ...n };
  return (i) => (o.red = jn(n.red, s.red, i), o.green = jn(n.green, s.green, i), o.blue = jn(n.blue, s.blue, i), o.alpha = W(n.alpha, s.alpha, i), Ze.transform(o));
}, cs = /* @__PURE__ */ new Set(["none", "hidden"]);
function cd(t, e) {
  return cs.has(t) ? (n) => n <= 0 ? t : e : (n) => n >= 1 ? e : t;
}
function dd(t, e) {
  return (n) => W(t, e, n);
}
function Qs(t) {
  return typeof t == "number" ? dd : typeof t == "string" ? Xs(t) ? rn : Q.test(t) ? Ao : pd : Array.isArray(t) ? Rr : typeof t == "object" ? Q.test(t) ? Ao : ud : rn;
}
function Rr(t, e) {
  const n = [...t], s = n.length, o = t.map((i, r) => Qs(i)(i, e[r]));
  return (i) => {
    for (let r = 0; r < s; r++)
      n[r] = o[r](i);
    return n;
  };
}
function ud(t, e) {
  const n = { ...t, ...e }, s = {};
  for (const o in n)
    t[o] !== void 0 && e[o] !== void 0 && (s[o] = Qs(t[o])(t[o], e[o]));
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
const pd = (t, e) => {
  const n = Pe.createTransformer(e), s = ht(t), o = ht(e);
  return s.indexes.var.length === o.indexes.var.length && s.indexes.color.length === o.indexes.color.length && s.indexes.number.length >= o.indexes.number.length ? cs.has(t) && !o.values.length || cs.has(e) && !s.values.length ? cd(t, e) : Rt(Rr(hd(s, o), o.values), n) : (ft(!0, `Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), rn(t, e));
};
function zr(t, e, n) {
  return typeof t == "number" && typeof e == "number" && typeof n == "number" ? W(t, e, n) : Qs(t)(t, e);
}
const fd = (t) => {
  const e = ({ timestamp: n }) => t(n);
  return {
    start: (n = !0) => _.update(e, n),
    stop: () => He(e),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => ae.isProcessing ? ae.timestamp : fe.now()
  };
}, Ir = (t, e, n = 10) => {
  let s = "";
  const o = Math.max(Math.round(e / n), 2);
  for (let i = 0; i < o; i++)
    s += Math.round(t(i / (o - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${s.substring(0, s.length - 2)})`;
}, an = 2e4;
function eo(t) {
  let e = 0;
  const n = 50;
  let s = t.next(e);
  for (; !s.done && e < an; )
    e += n, s = t.next(e);
  return e >= an ? 1 / 0 : e;
}
function md(t, e = 100, n) {
  const s = n({ ...t, keyframes: [0, e] }), o = Math.min(eo(s), an);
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
function ds(t, e) {
  return t * Math.sqrt(1 - e * e);
}
const gd = 12;
function yd(t, e, n) {
  let s = n;
  for (let o = 1; o < gd; o++)
    s = s - t(s) / e(s);
  return s;
}
const On = 1e-3;
function vd({ duration: t = q.duration, bounce: e = q.bounce, velocity: n = q.velocity, mass: s = q.mass }) {
  let o, i;
  ft(t <= /* @__PURE__ */ ge(q.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
  let r = 1 - e;
  r = Ve(q.minDamping, q.maxDamping, r), t = Ve(q.minDuration, q.maxDuration, /* @__PURE__ */ xe(t)), r < 1 ? (o = (c) => {
    const d = c * r, u = d * t, h = d - n, g = ds(c, r), f = Math.exp(-u);
    return On - h / g * f;
  }, i = (c) => {
    const u = c * r * t, h = u * n + n, g = Math.pow(r, 2) * Math.pow(c, 2) * t, f = Math.exp(-u), m = ds(Math.pow(c, 2), r);
    return (-o(c) + On > 0 ? -1 : 1) * ((h - g) * f) / m;
  }) : (o = (c) => {
    const d = Math.exp(-c * t), u = (c - n) * t + 1;
    return -On + d * u;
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
function Eo(t, e) {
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
  if (!Eo(t, wd) && Eo(t, $d))
    if (e.velocity = 0, t.visualDuration) {
      const n = t.visualDuration, s = 2 * Math.PI / (n * 1.2), o = s * s, i = 2 * Ve(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(o);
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
  let x, S, T, F, N, w;
  if (m < 1)
    T = ds(v, m), F = (f + m * v * y) / T, x = (k) => {
      const C = Math.exp(-m * v * k);
      return r - C * (F * Math.sin(T * k) + y * Math.cos(T * k));
    }, N = m * v * F + y * T, w = m * v * y - F * T, S = (k) => Math.exp(-m * v * k) * (N * Math.sin(T * k) + w * Math.cos(T * k));
  else if (m === 1) {
    x = (C) => r - Math.exp(-v * C) * (y + (f + v * y) * C);
    const k = f + v * y;
    S = (C) => Math.exp(-v * C) * (v * k * C - f);
  } else {
    const k = v * Math.sqrt(m * m - 1);
    x = (I) => {
      const O = Math.exp(-m * v * I), z = Math.min(k * I, 300);
      return r - O * ((f + m * v * y) * Math.sinh(z) + k * y * Math.cosh(z)) / k;
    };
    const C = (f + m * v * y) / k, M = m * v * C - y * k, V = m * v * y - C * k;
    S = (I) => {
      const O = Math.exp(-m * v * I), z = Math.min(k * I, 300);
      return O * (M * Math.sinh(z) + V * Math.cosh(z));
    };
  }
  const b = {
    calculatedDuration: g && u || null,
    velocity: (k) => /* @__PURE__ */ ge(S(k)),
    next: (k) => {
      if (!g && m < 1) {
        const M = Math.exp(-m * v * k), V = Math.sin(T * k), I = Math.cos(T * k), O = r - M * (F * V + y * I), z = /* @__PURE__ */ ge(M * (N * V + w * I));
        return a.done = Math.abs(z) <= s && Math.abs(r - O) <= o, a.value = a.done ? r : O, a;
      }
      const C = x(k);
      if (g)
        a.done = k >= u;
      else {
        const M = /* @__PURE__ */ ge(S(k));
        a.done = Math.abs(M) <= s && Math.abs(r - C) <= o;
      }
      return a.value = a.done ? r : C, a;
    },
    toString: () => {
      const k = Math.min(eo(b), an), C = Ir((M) => b.next(k * M).value, k, 30);
      return k + "ms " + C;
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
function us({ keyframes: t, velocity: e = 0, power: n = 0.8, timeConstant: s = 325, bounceDamping: o = 10, bounceStiffness: i = 500, modifyTarget: r, min: a, max: l, restDelta: c = 0.5, restSpeed: d }) {
  const u = t[0], h = {
    done: !1,
    value: u
  }, g = (w) => a !== void 0 && w < a || l !== void 0 && w > l, f = (w) => a === void 0 ? l : l === void 0 || Math.abs(a - w) < Math.abs(l - w) ? a : l;
  let m = n * e;
  const y = u + m, v = r === void 0 ? y : r(y);
  v !== y && (m = v - u);
  const $ = (w) => -m * Math.exp(-w / s), x = (w) => v + $(w), S = (w) => {
    const b = $(w), k = x(w);
    h.done = Math.abs(b) <= c, h.value = h.done ? v : k;
  };
  let T, F;
  const N = (w) => {
    g(h.value) && (T = w, F = ln({
      keyframes: [h.value, f(h.value)],
      velocity: jr(x, w, h.value),
      // TODO: This should be passing * 1000
      damping: o,
      stiffness: i,
      restDelta: c,
      restSpeed: d
    }));
  };
  return N(0), {
    calculatedDuration: null,
    next: (w) => {
      let b = !1;
      return !F && T === void 0 && (b = !0, S(w), N(w)), T !== void 0 && w >= T ? F.next(w - T) : (!b && S(w), h);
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
function kd(t, e, { clamp: n = !0, ease: s, mixer: o } = {}) {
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
  return n ? (d) => c(Ve(t[0], t[i - 1], d)) : c;
}
function Cd(t, e) {
  const n = t[t.length - 1];
  for (let s = 1; s <= e; s++) {
    const o = /* @__PURE__ */ Et(0, e, s);
    t.push(W(n, 1, o));
  }
}
function Td(t) {
  const e = [0];
  return Cd(e, t.length - 1), e;
}
function Fd(t, e) {
  return t.map((n) => n * e);
}
function Pd(t, e) {
  return t.map(() => e || Fr).splice(0, t.length - 1);
}
function at({ duration: t = 300, keyframes: e, times: n, ease: s = "easeInOut" }) {
  const o = /* @__PURE__ */ zc(s) ? s.map(Co) : Co(s), i = {
    done: !1,
    value: e[0]
  }, r = Fd(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === e.length ? n : Td(e),
    t
  ), a = kd(r, e, {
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
  decay: us,
  inertia: us,
  tween: at,
  keyframes: at,
  spring: ln
};
function Or(t) {
  typeof t.type == "string" && (t.type = Ad[t.type]);
}
class to {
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
class cn extends to {
  constructor(e) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      const { motionValue: n } = this.options;
      n && n.updatedAt !== fe.now() && this.tick(fe.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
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
    })), c.calculatedDuration === null && (c.calculatedDuration = eo(c));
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
      let b = Math.floor(w), k = w % 1;
      !k && w >= 1 && (k = 1), k === 1 && b--, b = Math.min(b, u + 1), b % 2 && (h === "reverse" ? (k = 1 - k, g && (k -= g / a)) : h === "mirror" && (S = r)), x = Ve(0, 1, k) * a;
    }
    let T;
    $ ? (this.delayState.value = d[0], T = this.delayState) : T = S.next(x), i && !$ && (T.value = i(T.value));
    let { done: F } = T;
    !$ && l !== null && (F = this.playbackSpeed >= 0 ? this.currentTime >= o : this.currentTime <= 0);
    const N = this.holdTime === null && (this.state === "finished" || this.state === "running" && F);
    return N && f !== us && (T.value = xn(d, this.options, y, this.speed)), m && m(T.value), N && this.finish(), T;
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
    n && this.driver && this.updateTime(fe.now()), this.playbackSpeed = e, n && this.driver && (this.time = /* @__PURE__ */ xe(this.currentTime));
  }
  play() {
    if (this.isStopped)
      return;
    const { driver: e = fd, startTime: n } = this.options;
    this.driver || (this.driver = e((o) => this.tick(o))), this.options.onPlay?.();
    const s = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = s) : this.holdTime !== null ? this.startTime = s - this.holdTime : this.startTime || (this.startTime = n ?? s), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(fe.now()), this.holdTime = this.currentTime;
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
const Je = (t) => t * 180 / Math.PI, hs = (t) => {
  const e = Je(Math.atan2(t[1], t[0]));
  return ps(e);
}, Dd = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
  rotate: hs,
  rotateZ: hs,
  skewX: (t) => Je(Math.atan(t[1])),
  skewY: (t) => Je(Math.atan(t[2])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2
}, ps = (t) => (t = t % 360, t < 0 && (t += 360), t), Mo = hs, Do = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]), Vo = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]), Vd = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: Do,
  scaleY: Vo,
  scale: (t) => (Do(t) + Vo(t)) / 2,
  rotateX: (t) => ps(Je(Math.atan2(t[6], t[5]))),
  rotateY: (t) => ps(Je(Math.atan2(-t[2], t[0]))),
  rotateZ: Mo,
  rotate: Mo,
  skewX: (t) => Je(Math.atan(t[4])),
  skewY: (t) => Je(Math.atan(t[1])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2
};
function fs(t) {
  return t.includes("scale") ? 1 : 0;
}
function ms(t, e) {
  if (!t || t === "none")
    return fs(e);
  const n = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let s, o;
  if (n)
    s = Vd, o = n;
  else {
    const a = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    s = Dd, o = a;
  }
  if (!o)
    return fs(e);
  const i = s[e], r = o[1].split(",").map(Rd);
  return typeof i == "function" ? i(r) : r[i];
}
const Ld = (t, e) => {
  const { transform: n = "none" } = getComputedStyle(t);
  return ms(n, e);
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
], yt = /* @__PURE__ */ new Set([...gt, "pathRotation"]), Lo = (t) => t === mt || t === E, zd = /* @__PURE__ */ new Set(["x", "y", "z"]), Id = gt.filter((t) => !zd.has(t));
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
  x: (t, { transform: e }) => ms(e, "x"),
  y: (t, { transform: e }) => ms(e, "y")
};
Ue.translateX = Ue.x;
Ue.translateY = Ue.y;
const Qe = /* @__PURE__ */ new Set();
let gs = !1, ys = !1, vs = !1;
function Ur() {
  if (ys) {
    const t = Array.from(Qe).filter((s) => s.needsMeasurement), e = new Set(t.map((s) => s.element)), n = /* @__PURE__ */ new Map();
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
  ys = !1, gs = !1, Qe.forEach((t) => t.complete(vs)), Qe.clear();
}
function Br() {
  Qe.forEach((t) => {
    t.readKeyframes(), t.needsMeasurement && (ys = !0);
  });
}
function Od() {
  vs = !0, Br(), Ur(), vs = !1;
}
class no {
  constructor(e, n, s, o, i, r = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = n, this.name = s, this.motionValue = o, this.element = i, this.isAsync = r;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Qe.add(this), gs || (gs = !0, _.read(Br), _.resolveKeyframes(Ur))) : (this.readKeyframes(), this.complete());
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
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), Qe.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Qe.delete(this), this.state = "pending");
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
}, "linearEasing"), kt = ([t, e, n, s]) => `cubic-bezier(${t}, ${e}, ${n}, ${s})`, Ro = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ kt([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ kt([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ kt([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ kt([0.33, 1.53, 0.69, 0.99])
};
function _r(t, e) {
  if (t)
    return typeof t == "function" ? Wr() ? Ir(t, e) : "ease-out" : /* @__PURE__ */ Pr(t) ? kt(t) : Array.isArray(t) ? t.map((n) => _r(n, e) || Ro.easeOut) : Ro[t];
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
class Gr extends to {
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
  anticipate: kr,
  backInOut: br,
  circInOut: Tr
};
function _d(t) {
  return t in qr;
}
function Yd(t) {
  typeof t.ease == "string" && _d(t.ease) && (t.ease = qr[t.ease]);
}
const Un = 10;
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
    }), l = Math.max(Un, fe.now() - this.startTime), c = Ve(0, Un, l - Un), d = a.sample(l).value, { name: u } = this.options;
    i && u && Hr(i, u, d), n.setWithVelocity(a.sample(Math.max(0, l - c)).value, d, c), a.stop();
  }
}
const zo = (t, e) => e === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && // It's animatable if we have a string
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
  const i = t[t.length - 1], r = zo(o, e), a = zo(i, e);
  return ft(r === a, `You are trying to animate ${e} from "${o}" to "${i}". "${r ? i : o}" is not an animatable value.`, "value-not-animatable"), !r || !a ? !1 : qd(t) || (n === "spring" || Yr(n)) && s;
}
function $s(t) {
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
class su extends to {
  constructor({ autoplay: e = !0, delay: n = 0, type: s = "keyframes", repeat: o = 0, repeatDelay: i = 0, repeatType: r = "loop", keyframes: a, name: l, motionValue: c, element: d, ...u }) {
    super(), this.stop = () => {
      this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
    }, this.createdAt = fe.now();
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
    }, g = d?.KeyframeResolver || no;
    this.keyframeResolver = new g(a, (f, m, y) => this.onKeyframesResolved(f, m, h, !y), l, c, d), this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(e, n, s, o) {
    this.keyframeResolver = void 0;
    const { name: i, type: r, velocity: a, delay: l, isHandoff: c, onUpdate: d } = s;
    this.resolvedAt = fe.now();
    let u = !0;
    Xd(e, i, r, a) || (u = !1, (Be.instantAnimations || !l) && d?.(xn(e, s, n)), e[0] = e[e.length - 1], $s(s), s.repeat = 0);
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
const Io = 30, ou = (t) => !isNaN(parseFloat(t));
class iu {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(e, n = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (s) => {
      const o = fe.now();
      if (this.updatedAt !== o && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(s), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents))
        for (const i of this.dependents)
          i.dirty();
    }, this.hasAnimated = !1, this.setCurrent(e), this.owner = n.owner;
  }
  setCurrent(e) {
    this.current = e, this.updatedAt = fe.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = ou(this.current));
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
    return process.env.NODE_ENV !== "production" && Ys(!1, 'value.onChange(callback) is deprecated. Switch to value.on("change", callback).'), this.on("change", e);
  }
  on(e, n) {
    this.events[e] || (this.events[e] = new _s());
    const s = this.events[e].add(n);
    return e === "change" ? () => {
      s(), _.read(() => {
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
    const e = fe.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > Io)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, Io);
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
function pt(t, e) {
  return new iu(t, e);
}
function Jr(t, e) {
  if (t?.inherit && e) {
    const { inherit: n, ...s } = t;
    return { ...e, ...s };
  }
  return t;
}
function so(t, e) {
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
const oo = (t, e, n, s = {}, o, i) => (r) => {
  const a = so(s, t) || {}, l = a.delay || s.delay || 0;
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
  if ((d.type === !1 || d.duration === 0 && !d.repeatDelay) && ($s(d), d.delay === 0 && (u = !0)), (Be.instantAnimations || Be.skipAnimations || o?.shouldSkipAnimations || a.skipAnimations) && (u = !0, $s(d), d.delay = 0), d.allowFlatten = !a.type && !a.ease, u && !i && e.get() !== void 0) {
    const h = xn(d.keyframes, a);
    if (h !== void 0) {
      _.update(() => {
        d.onUpdate(h), d.onComplete();
      });
      return;
    }
  }
  return a.isSync ? new cn(d) : new su(d);
}, pu = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function fu(t) {
  const e = pu.exec(t);
  if (!e)
    return [,];
  const [, n, s, o] = e;
  return [`--${n ?? s}`, o];
}
const mu = 4;
function Qr(t, e, n = 1) {
  Le(n <= mu, `Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
  const [s, o] = fu(t);
  if (!s)
    return;
  const i = window.getComputedStyle(e).getPropertyValue(s);
  if (i) {
    const r = i.trim();
    return fr(r) ? parseFloat(r) : r;
  }
  return Xs(o) ? Qr(o, e, n + 1) : o;
}
function jo(t) {
  const e = [{}, {}];
  return t?.values.forEach((n, s) => {
    e[0][s] = n.get(), e[1][s] = n.getVelocity();
  }), e;
}
function io(t, e, n, s) {
  if (typeof e == "function") {
    const [o, i] = jo(s);
    e = e(n !== void 0 ? n : t.custom, o, i);
  }
  if (typeof e == "string" && (e = t.variants && t.variants[e]), typeof e == "function") {
    const [o, i] = jo(s);
    e = e(n !== void 0 ? n : t.custom, o, i);
  }
  return e;
}
function et(t, e, n) {
  const s = t.getProps();
  return io(s, e, n !== void 0 ? n : s.custom, t);
}
const ea = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...gt
]), ws = (t) => Array.isArray(t);
function gu(t, e, n) {
  t.hasValue(e) ? t.getValue(e).set(n) : t.addValue(e, pt(n));
}
function yu(t) {
  return ws(t) ? t[t.length - 1] || 0 : t;
}
function vu(t, e) {
  const n = et(t, e);
  let { transitionEnd: s = {}, transition: o = {}, ...i } = n || {};
  i = { ...i, ...s };
  for (const r in i) {
    const a = yu(i[r]);
    gu(t, r, a);
  }
}
const le = (t) => !!(t && t.getVelocity);
function $u(t) {
  return !!(le(t) && t.add);
}
function xs(t, e) {
  const n = t.getValue("willChange");
  if ($u(n))
    return n.add(e);
  if (!n && Be.WillChange) {
    const s = new Be.WillChange("auto");
    t.addValue("willChange", s), s.add(e);
  }
}
function ro(t) {
  return t.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
const wu = "framerAppearId", ta = "data-" + ro(wu);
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
      ...so(i || {}, f)
    };
    d && (v.skipAnimations = !0);
    const $ = m.get();
    if ($ !== void 0 && !m.isAnimating() && !Array.isArray(y) && y === $ && !v.velocity) {
      _.update(() => m.set(y));
      continue;
    }
    let x = !1;
    if (window.MotionHandoffAnimation) {
      const F = na(t);
      if (F) {
        const N = window.MotionHandoffAnimation(F, f, _);
        N !== null && (v.startTime = N, x = !0);
      }
    }
    xs(t, f);
    const S = c ?? t.shouldReduceMotion;
    m.start(oo(f, m, y, S && ea.has(f) ? { type: !1 } : v, t, x));
    const T = m.animation;
    T && u.push(T);
  }
  if (r) {
    const f = () => _.update(() => {
      r && vu(t, r);
    });
    u.length ? Promise.all(u).then(f) : f();
  }
  return u;
}
function Ss(t, e, n = {}) {
  const s = et(t, e, n.type === "exit" ? t.presenceContext?.custom : void 0);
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
    l.notify("AnimationStart", e), a.push(Ss(l, e, {
      ...r,
      delay: n + (typeof s == "function" ? 0 : s) + Zr(t.variantChildren, l, s, o, i)
    }).then(() => l.notify("AnimationComplete", e)));
  return Promise.all(a);
}
function bu(t, e, n = {}) {
  t.notify("AnimationStart", e);
  let s;
  if (Array.isArray(e)) {
    const o = e.map((i) => Ss(t, i, n));
    s = Promise.all(o);
  } else if (typeof e == "string")
    s = Ss(t, e, n);
  else {
    const o = typeof e == "function" ? et(t, e, n.custom) : e;
    s = Promise.all(sa(t, o, n));
  }
  return s.then(() => {
    t.notify("AnimationComplete", e);
  });
}
const ku = {
  test: (t) => t === "auto",
  parse: (t) => t
}, oa = (t) => (e) => e.test(t), ia = [mt, E, De, Ie, qc, Gc, ku], Oo = (t) => ia.find(oa(t));
function Cu(t) {
  return typeof t == "number" ? t === 0 : t !== null ? t === "none" || t === "0" || gr(t) : !0;
}
const Tu = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function Fu(t) {
  const [e, n] = t.slice(0, -1).split("(");
  if (e === "drop-shadow")
    return t;
  const [s] = n.match(Zs) || [];
  if (!s)
    return t;
  const o = n.replace(s, "");
  let i = Tu.has(e) ? 1 : 0;
  return s !== n && (i *= 100), e + "(" + i + o + ")";
}
const Pu = /\b([a-z-]*)\(.*?\)/gu, bs = {
  ...Pe,
  getAnimatableNone: (t) => {
    const e = t.match(Pu);
    return e ? e.map(Fu).join(" ") : t;
  }
}, ks = {
  ...Pe,
  getAnimatableNone: (t) => {
    const e = Pe.parse(t);
    return Pe.createTransformer(t)(e.map((s) => typeof s == "number" ? 0 : typeof s == "object" ? { ...s, alpha: 1 } : s));
  }
}, Uo = {
  ...mt,
  transform: Math.round
}, Nu = {
  rotate: Ie,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: Ie,
  rotateX: Ie,
  rotateY: Ie,
  rotateZ: Ie,
  scale: Bt,
  scaleX: Bt,
  scaleY: Bt,
  scaleZ: Bt,
  skew: Ie,
  skewX: Ie,
  skewY: Ie,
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
  originX: Fo,
  originY: Fo,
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
  zIndex: Uo,
  // SVG
  fillOpacity: Mt,
  strokeOpacity: Mt,
  numOctaves: Uo
}, Au = {
  ...dn,
  // Color props
  color: Q,
  backgroundColor: Q,
  outlineColor: Q,
  fill: Q,
  stroke: Q,
  // Border props
  borderColor: Q,
  borderTopColor: Q,
  borderRightColor: Q,
  borderBottomColor: Q,
  borderLeftColor: Q,
  filter: bs,
  WebkitFilter: bs,
  mask: ks,
  WebkitMask: ks
}, ra = (t) => Au[t], Eu = /* @__PURE__ */ new Set([bs, ks]);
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
class Vu extends no {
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
      if (typeof u == "string" && (u = u.trim(), Xs(u))) {
        const h = Qr(u, n.current);
        h !== void 0 && (e[d] = h), d === e.length - 1 && (this.finalKeyframe = u);
      }
    }
    if (this.resolveNoneKeyframes(), !ea.has(s) || e.length !== 2)
      return;
    const [o, i] = e, r = Oo(o), a = Oo(i), l = To(o), c = To(i);
    if (l !== c && Ue[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (r !== a)
      if (Lo(r) && Lo(a))
        for (let d = 0; d < e.length; d++) {
          const u = e[d];
          typeof u == "string" && (e[d] = parseFloat(u));
        }
      else Ue[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: e, name: n } = this, s = [];
    for (let o = 0; o < e.length; o++)
      (e[o] === null || Cu(e[o])) && s.push(o);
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
const ao = [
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
const Cs = (t, e) => e && typeof t == "number" ? e.transform(t) : t;
function Gt(t) {
  return mr(t) && "offsetHeight" in t && !("ownerSVGElement" in t);
}
const { schedule: lo } = /* @__PURE__ */ Nr(queueMicrotask, !1), Fe = {
  x: !1,
  y: !1
};
function ca() {
  return Fe.x || Fe.y;
}
function Lu(t) {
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
const ua = (t, e) => e ? t === e ? !0 : ua(t, e.parentElement) : !1, co = (t) => t.pointerType === "mouse" ? typeof t.button != "number" || t.button <= 0 : t.isPrimary !== !1, Iu = /* @__PURE__ */ new Set([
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
function Bo(t) {
  return (e) => {
    e.key === "Enter" && t(e);
  };
}
function Bn(t, e) {
  t.dispatchEvent(new PointerEvent("pointer" + e, { isPrimary: !0, bubbles: !0 }));
}
const Bu = (t, e) => {
  const n = t.currentTarget;
  if (!n)
    return;
  const s = Bo(() => {
    if (qt.has(n))
      return;
    Bn(n, "down");
    const o = Bo(() => {
      Bn(n, "up");
    }), i = () => Bn(n, "cancel");
    n.addEventListener("keyup", o, e), n.addEventListener("blur", i, e);
  });
  n.addEventListener("keydown", s, e), n.addEventListener("blur", () => n.removeEventListener("keydown", s), e);
};
function Ho(t) {
  return co(t) && !ca();
}
const Ko = /* @__PURE__ */ new WeakSet();
function Hu(t, e, n = {}) {
  const [s, o, i] = da(t, n), r = (a) => {
    const l = a.currentTarget;
    if (!Ho(a) || Ko.has(a))
      return;
    qt.add(l), n.stopPropagation && Ko.add(a);
    const c = e(l, a), d = { ...o, capture: !0 }, u = (f, m) => {
      window.removeEventListener("pointerup", h, d), window.removeEventListener("pointercancel", g, d), qt.has(l) && qt.delete(l), Ho(f) && typeof c == "function" && c(f, { success: m });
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
function uo(t) {
  return mr(t) && "ownerSVGElement" in t;
}
const Xt = /* @__PURE__ */ new WeakMap();
let Zt;
const ha = (t, e, n) => (s, o) => o && o[0] ? o[0][t + "Size"] : uo(s) && "getBBox" in s ? s.getBBox()[e] : s[n], Ku = /* @__PURE__ */ ha("inline", "width", "offsetWidth"), Wu = /* @__PURE__ */ ha("block", "height", "offsetHeight");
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
function Wo(t, e) {
  return typeof t == "function" ? Zu(t) : qu(t, e);
}
function Ju(t) {
  return uo(t) && t.tagName === "svg";
}
const Qu = [...ia, Q, Pe], eh = (t) => Qu.find(oa(t)), _o = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), ct = () => ({
  x: _o(),
  y: _o()
}), Yo = () => ({ min: 0, max: 0 }), te = () => ({
  x: Yo(),
  y: Yo()
}), th = /* @__PURE__ */ new WeakMap();
function Sn(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
function Dt(t) {
  return typeof t == "string" || Array.isArray(t);
}
const ho = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], po = ["initial", ...ho];
function bn(t) {
  return Sn(t.animate) || po.some((e) => Dt(t[e]));
}
function pa(t) {
  return !!(bn(t) || t.variants);
}
function nh(t, e, n) {
  for (const s in e) {
    const o = e[s], i = n[s];
    if (le(o))
      t.addValue(s, o);
    else if (le(i))
      t.addValue(s, pt(o, { owner: t }));
    else if (i !== o)
      if (t.hasValue(s)) {
        const r = t.getValue(s);
        r.liveStyle === !0 ? r.jump(o) : r.hasAnimated || r.set(o);
      } else {
        const r = t.getStaticValue(s);
        t.addValue(s, pt(r !== void 0 ? r : o, { owner: t }));
      }
  }
  for (const s in n)
    e[s] === void 0 && t.removeValue(s);
  return e;
}
const Ts = { current: null }, fa = { current: !1 }, sh = typeof window < "u";
function oh() {
  if (fa.current = !0, !!sh)
    if (window.matchMedia) {
      const t = window.matchMedia("(prefers-reduced-motion)"), e = () => Ts.current = t.matches;
      t.addEventListener("change", e), e();
    } else
      Ts.current = !1;
}
const Go = [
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
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = no, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const g = fe.now();
      this.renderScheduledAt < g && (this.renderScheduledAt = g, _.render(this.render, !1, !0));
    };
    const { latestValues: c, renderState: d } = a;
    this.latestValues = c, this.baseTarget = { ...c }, this.initialValues = n.initial ? { ...c } : {}, this.renderState = d, this.parent = e, this.props = n, this.presenceContext = s, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = o, this.skipAnimationsConfig = i, this.options = l, this.blockInitialAnimation = !!r, this.isControllingVariants = bn(n), this.isVariantNode = pa(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(e && e.current);
    const { willChange: u, ...h } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const g in h) {
      const f = h[g];
      c[g] !== void 0 && le(f) && f.set(c[g]);
    }
  }
  mount(e) {
    if (this.hasBeenMounted)
      for (const n in this.initialValues)
        this.values.get(n)?.jump(this.initialValues[n]), this.latestValues[n] = this.initialValues[n];
    this.current = e, th.set(e, this), this.projection && !this.projection.instance && this.projection.mount(e), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((n, s) => this.bindToMotionValue(s, n)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (fa.current || oh(), this.shouldReduceMotion = Ts.current), process.env.NODE_ENV !== "production" && Ys(this.shouldReduceMotion !== !0, "You have Reduced Motion enabled on your device. Animations may not appear as expected.", "reduced-motion-disabled"), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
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
      this.latestValues[e] = r, this.props.onUpdate && _.preRender(this.notifyUpdate), s && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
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
    for (let s = 0; s < Go.length; s++) {
      const o = Go[s];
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
    return s === void 0 && n !== void 0 && (s = pt(n === null ? void 0 : n, { owner: this }), this.addValue(e, s)), s;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(e, n) {
    let s = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
    return s != null && (typeof s == "string" && (fr(s) || gr(s)) ? s = parseFloat(s) : !eh(s) && Pe.test(n) && (s = aa(e, n)), this.setBaseTarget(e, le(s) ? s.get() : s)), le(s) ? s.get() : s;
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
      const i = io(this.props, n, this.presenceContext?.custom);
      i && (s = i[e]);
    }
    if (n && s !== void 0)
      return s;
    const o = this.getBaseTargetFromProps(this.props, e);
    return o !== void 0 && !le(o) ? o : this.initialValues[e] !== void 0 && s === void 0 ? void 0 : this.baseTarget[e];
  }
  on(e, n) {
    return this.events[e] || (this.events[e] = new _s()), this.events[e].add(n);
  }
  notify(e, ...n) {
    this.events[e] && this.events[e].notify(...n);
  }
  scheduleRenderMicrotask() {
    lo.render(this.render);
  }
}
class ga extends rh {
  constructor() {
    super(...arguments), this.KeyframeResolver = Vu;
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
    le(e) && (this.childSubscription = e.on("change", (n) => {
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
function Hn(t) {
  return t === void 0 || t === 1;
}
function Fs({ scale: t, scaleX: e, scaleY: n }) {
  return !Hn(t) || !Hn(e) || !Hn(n);
}
function Xe(t) {
  return Fs(t) || va(t) || t.z || t.rotate || t.rotateX || t.rotateY || t.skewX || t.skewY;
}
function va(t) {
  return qo(t.x) || qo(t.y);
}
function qo(t) {
  return t && t !== "0%";
}
function hn(t, e, n) {
  const s = t - n, o = e * s;
  return n + o;
}
function Xo(t, e, n, s, o) {
  return o !== void 0 && (t = hn(t, o, s)), hn(t, n, s) + e;
}
function Ps(t, e = 0, n = 1, s, o) {
  t.min = Xo(t.min, e, n, s, o), t.max = Xo(t.max, e, n, s, o);
}
function $a(t, { x: e, y: n }) {
  Ps(t.x, e.translate, e.scale, e.originPoint), Ps(t.y, n.translate, n.scale, n.originPoint);
}
const Zo = 0.999999999999, Jo = 1.0000000000001;
function ch(t, e, n, s = !1) {
  const o = n.length;
  if (!o)
    return;
  e.x = e.y = 1;
  let i, r;
  for (let a = 0; a < o; a++) {
    i = n[a], r = i.projectionDelta;
    const { visualElement: l } = i.options;
    l && l.props.style && l.props.style.display === "contents" || (s && i.options.layoutScroll && i.scroll && i !== i.root && (Ee(t.x, -i.scroll.offset.x), Ee(t.y, -i.scroll.offset.y)), r && (e.x *= r.x.scale, e.y *= r.y.scale, $a(t, r)), s && Xe(i.latestValues) && Qt(t, i.latestValues, i.layout?.layoutBox));
  }
  e.x < Jo && e.x > Zo && (e.x = 1), e.y < Jo && e.y > Zo && (e.y = 1);
}
function Ee(t, e) {
  t.min += e, t.max += e;
}
function Qo(t, e, n, s, o = 0.5) {
  const i = W(t.min, t.max, o);
  Ps(t, e, n, i, s);
}
function ei(t, e) {
  return typeof t == "string" ? parseFloat(t) / 100 * (e.max - e.min) : t;
}
function Qt(t, e, n) {
  const s = n ?? t;
  Qo(t.x, ei(e.x, s.x), e.scaleX, e.scale, e.originX), Qo(t.y, ei(e.y, s.y), e.scaleY, e.scale, e.originY);
}
function wa(t, e) {
  return ya(lh(t.getBoundingClientRect(), e));
}
function dh(t, e, n) {
  const s = wa(t, n), { scroll: o } = e;
  return o && (Ee(s.x, o.offset.x), Ee(s.y, o.offset.y)), s;
}
const uh = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, hh = gt.length;
function ph(t, e, n) {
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
      const d = Cs(l, dn[a]);
      if (!c) {
        o = !1;
        const u = uh[a] || a;
        s += `${u}(${d}) `;
      }
      n && (e[a] = d);
    }
  }
  const i = t.pathRotation;
  return i && (o = !1, s += `rotate(${Cs(i, dn.pathRotation)}) `), s = s.trim(), n ? s = n(e, o ? "" : s) : o && (s = "none"), s;
}
function fo(t, e, n) {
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
      const d = Cs(c, dn[l]);
      l.startsWith("origin") ? (a = !0, i[l] = d) : s[l] = d;
    }
  }
  if (e.transform || (r || n ? s.transform = ph(e, t.transform, n) : s.transform && (s.transform = "none")), a) {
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
function ti(t, e) {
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
    const n = ti(t, e.target.x), s = ti(t, e.target.y);
    return `${n}% ${s}%`;
  }
}, fh = {
  correct: (t, { treeScale: e, projectionDelta: n }) => {
    const s = t, o = Pe.parse(t);
    if (o.length > 5)
      return s;
    const i = Pe.createTransformer(t), r = typeof o[0] != "number" ? 1 : 0, a = n.x.scale * e.x, l = n.y.scale * e.y;
    o[0 + r] /= a, o[1 + r] /= l;
    const c = W(a, l, 0.5);
    return typeof o[2 + r] == "number" && (o[2 + r] /= c), typeof o[3 + r] == "number" && (o[3 + r] /= c), i(o);
  }
}, Ns = {
  borderRadius: {
    ...St,
    applyTo: [...ao]
  },
  borderTopLeftRadius: St,
  borderTopRightRadius: St,
  borderBottomLeftRadius: St,
  borderBottomRightRadius: St,
  boxShadow: fh
};
function Sa(t, { layout: e, layoutId: n }) {
  return yt.has(t) || t.startsWith("origin") || (e || n !== void 0) && (!!Ns[t] || t === "opacity");
}
function mo(t, e, n) {
  const s = t.style, o = e?.style, i = {};
  if (!s)
    return i;
  for (const r in s)
    (le(s[r]) || o && le(o[r]) || Sa(r, t) || n?.getValue(r)?.liveStyle !== void 0) && (i[r] = s[r]);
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
      return this.projection?.isProjecting ? fs(n) : Ld(e, n);
    {
      const s = mh(e), o = (Er(n) ? s.getPropertyValue(n) : s[n]) || 0;
      return typeof o == "string" ? o.trim() : o;
    }
  }
  measureInstanceViewportBox(e, { transformPagePoint: n }) {
    return wa(e, n);
  }
  build(e, n, s) {
    fo(e, n, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(e, n, s) {
    return mo(e, n, s);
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
  if (fo(t, a, c), l) {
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
const ka = /* @__PURE__ */ new Set([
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
]), Ca = (t) => typeof t == "string" && t.toLowerCase() === "svg";
function xh(t, e, n, s) {
  xa(t, e, void 0, s);
  for (const o in e.attrs)
    t.setAttribute(ka.has(o) ? o : ro(o), e.attrs[o]);
}
function Ta(t, e, n) {
  const s = mo(t, e, n);
  for (const o in t)
    if (le(t[o]) || le(e[o])) {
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
    return n = ka.has(n) ? n : ro(n), e.getAttribute(n);
  }
  scrapeMotionValuesFromProps(e, n, s) {
    return Ta(e, n, s);
  }
  build(e, n, s) {
    ba(e, n, this.isSVGTag, s.transformTemplate, s.style);
  }
  renderInstance(e, n, s, o) {
    xh(e, n, s, o);
  }
  mount(e) {
    this.isSVGTag = Ca(e.tagName), super.mount(e);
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
const kh = [...ho].reverse(), Ch = ho.length;
function Th(t) {
  return (e) => Promise.all(e.map(({ animation: n, options: s }) => bu(t, n, s)));
}
function Fh(t) {
  let e = Th(t), n = ni(), s = !0, o = !1;
  const i = (c) => (d, u) => {
    const h = et(t, u, c === "exit" ? t.presenceContext?.custom : void 0);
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
    for (let v = 0; v < Ch; v++) {
      const $ = kh[v], x = n[$], S = d[$] !== void 0 ? d[$] : u[$], T = Dt(S), F = $ === c ? x.isActive : null;
      F === !1 && (m = v);
      let N = S === u[$] && S !== d[$] && T;
      if (N && (s || o) && t.manuallyAnimateOnMount && (N = !1), x.protectedKeys = { ...f }, // If it isn't active and hasn't *just* been set as inactive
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
      $ === c && x.isActive && !N && T || // If we removed a higher-priority variant (i is in reverse order)
      v > m && T, k = !1;
      const C = Array.isArray(S) ? S : [S];
      let M = C.reduce(i($), {});
      F === !1 && (M = {});
      const { prevResolvedValues: V = {} } = x, I = {
        ...V,
        ...M
      }, O = (K) => {
        b = !0, g.has(K) && (k = !0, g.delete(K)), x.needsAnimating[K] = !0;
        const G = t.getValue(K);
        G && (G.liveStyle = !1);
      };
      for (const K in I) {
        const G = M[K], ne = V[K];
        if (f.hasOwnProperty(K))
          continue;
        let Y = !1;
        ws(G) && ws(ne) ? Y = !Pa(G, ne) || w : Y = G !== ne, Y ? G != null ? O(K) : g.add(K) : G !== void 0 && g.has(K) ? O(K) : x.protectedKeys[K] = !0;
      }
      x.prevProp = S, x.prevResolvedValues = M, x.isActive && (f = { ...f, ...M }), (s || o) && t.blockInitialAnimation && (b = !1);
      const z = N && w;
      b && (!z || k) && h.push(...C.map((K) => {
        const G = { type: $ };
        if (typeof K == "string" && (s || o) && !z && t.manuallyAnimateOnMount && t.parent) {
          const { parent: ne } = t, Y = et(ne, K);
          if (ne.enteringChildren && Y) {
            const { delayChildren: ue } = Y.transition || {};
            G.delay = Zr(ne.enteringChildren, t, ue);
          }
        }
        return {
          animation: K,
          options: G
        };
      }));
    }
    if (g.size) {
      const v = {};
      if (typeof d.initial != "boolean") {
        const $ = et(t, Array.isArray(d.initial) ? d.initial[0] : d.initial);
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
      n = ni(), o = !0;
    }
  };
}
function Ph(t, e) {
  return typeof e == "string" ? e !== t : Array.isArray(e) ? !Pa(e, t) : !1;
}
function Ge(t = !1) {
  return {
    isActive: t,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function ni() {
  return {
    animate: Ge(!0),
    whileInView: Ge(),
    whileHover: Ge(),
    whileTap: Ge(),
    whileDrag: Ge(),
    whileFocus: Ge(),
    exit: Ge()
  };
}
function As(t, e) {
  t.min = e.min, t.max = e.max;
}
function Te(t, e) {
  As(t.x, e.x), As(t.y, e.y);
}
function si(t, e) {
  t.translate = e.translate, t.scale = e.scale, t.originPoint = e.originPoint, t.origin = e.origin;
}
const Na = 1e-4, Nh = 1 - Na, Ah = 1 + Na, Aa = 0.01, Eh = 0 - Aa, Mh = 0 + Aa;
function me(t) {
  return t.max - t.min;
}
function Dh(t, e, n) {
  return Math.abs(t - e) <= n;
}
function oi(t, e, n, s = 0.5) {
  t.origin = s, t.originPoint = W(e.min, e.max, t.origin), t.scale = me(n) / me(e), t.translate = W(n.min, n.max, t.origin) - t.originPoint, (t.scale >= Nh && t.scale <= Ah || isNaN(t.scale)) && (t.scale = 1), (t.translate >= Eh && t.translate <= Mh || isNaN(t.translate)) && (t.translate = 0);
}
function Tt(t, e, n, s) {
  oi(t.x, e.x, n.x, s ? s.originX : void 0), oi(t.y, e.y, n.y, s ? s.originY : void 0);
}
function ii(t, e, n, s = 0) {
  const o = s ? W(n.min, n.max, s) : n.min;
  t.min = o + e.min, t.max = t.min + me(e);
}
function Vh(t, e, n, s) {
  ii(t.x, e.x, n.x, s?.x), ii(t.y, e.y, n.y, s?.y);
}
function ri(t, e, n, s = 0) {
  const o = s ? W(n.min, n.max, s) : n.min;
  t.min = e.min - o, t.max = t.min + me(e);
}
function pn(t, e, n, s) {
  ri(t.x, e.x, n.x, s?.x), ri(t.y, e.y, n.y, s?.y);
}
function ai(t, e, n, s, o) {
  return t -= e, t = hn(t, 1 / n, s), o !== void 0 && (t = hn(t, 1 / o, s)), t;
}
function Lh(t, e = 0, n = 1, s = 0.5, o, i = t, r = t) {
  if (De.test(e) && (e = parseFloat(e), e = W(r.min, r.max, e / 100) - r.min), typeof e != "number")
    return;
  let a = W(i.min, i.max, s);
  t === i && (a -= e), t.min = ai(t.min, e, n, a, o), t.max = ai(t.max, e, n, a, o);
}
function li(t, e, [n, s, o], i, r) {
  Lh(t, e[n], e[s], e[o], e.scale, i, r);
}
const Rh = ["x", "scaleX", "originX"], zh = ["y", "scaleY", "originY"];
function ci(t, e, n, s) {
  li(t.x, e, Rh, n ? n.x : void 0, s ? s.x : void 0), li(t.y, e, zh, n ? n.y : void 0, s ? s.y : void 0);
}
function di(t) {
  return t.translate === 0 && t.scale === 1;
}
function Ea(t) {
  return di(t.x) && di(t.y);
}
function ui(t, e) {
  return t.min === e.min && t.max === e.max;
}
function Ih(t, e) {
  return ui(t.x, e.x) && ui(t.y, e.y);
}
function hi(t, e) {
  return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max);
}
function Ma(t, e) {
  return hi(t.x, e.x) && hi(t.y, e.y);
}
function pi(t) {
  return me(t.x) / me(t.y);
}
function fi(t, e) {
  return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint;
}
function Ae(t) {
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
const Oh = ao.length, mi = (t) => typeof t == "string" ? parseFloat(t) : t, gi = (t) => typeof t == "number" || E.test(t);
function Uh(t, e, n, s, o, i) {
  o ? (t.opacity = W(0, n.opacity ?? 1, Bh(s)), t.opacityExit = W(e.opacity ?? 1, 0, Hh(s))) : i && (t.opacity = W(e.opacity ?? 1, n.opacity ?? 1, s));
  for (let r = 0; r < Oh; r++) {
    const a = ao[r];
    let l = yi(e, a), c = yi(n, a);
    if (l === void 0 && c === void 0)
      continue;
    l || (l = 0), c || (c = 0), l === 0 || c === 0 || gi(l) === gi(c) ? (t[a] = Math.max(W(mi(l), mi(c), s), 0), (De.test(c) || De.test(l)) && (t[a] += "%")) : t[a] = c;
  }
  (e.rotate || n.rotate) && (t.rotate = W(e.rotate || 0, n.rotate || 0, s));
}
function yi(t, e) {
  return t[e] !== void 0 ? t[e] : t.borderRadius;
}
const Bh = /* @__PURE__ */ Da(0, 0.5, Cr), Hh = /* @__PURE__ */ Da(0.5, 0.95, Se);
function Da(t, e, n) {
  return (s) => s < t ? 0 : s > e ? 1 : n(/* @__PURE__ */ Et(t, e, s));
}
function Kh(t, e, n) {
  const s = le(t) ? t : pt(t);
  return s.start(oo("", s, e, n)), s.animation;
}
function Vt(t, e, n, s = { passive: !0 }) {
  return t.addEventListener(e, n, s), () => t.removeEventListener(e, n, s);
}
const Wh = (t, e) => t.depth - e.depth;
class _h {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(e) {
    Ws(this.children, e), this.isDirty = !0;
  }
  remove(e) {
    on(this.children, e), this.isDirty = !0;
  }
  forEach(e) {
    this.isDirty && this.children.sort(Wh), this.isDirty = !1, this.children.forEach(e);
  }
}
function Yh(t, e) {
  const n = fe.now(), s = ({ timestamp: o }) => {
    const i = o - n;
    i >= e && (He(s), t(i - e));
  };
  return _.setup(s, !0), () => He(s);
}
function en(t) {
  return le(t) ? t.get() : t;
}
class Gh {
  constructor() {
    this.members = [];
  }
  add(e) {
    Ws(this.members, e);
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
}, Kn = ["", "X", "Y", "Z"], qh = 1e3;
let Xh = 0;
function Wn(t, e, n, s) {
  const { latestValues: o } = e;
  o[t] && (n[t] = o[t], e.setStaticValue(t, 0), s && (s[t] = 0));
}
function Va(t) {
  if (t.hasCheckedOptimisedAppear = !0, t.root === t)
    return;
  const { visualElement: e } = t.options;
  if (!e)
    return;
  const n = na(e);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: o, layoutId: i } = t.options;
    window.MotionCancelOptimisedAnimation(n, "transform", _, !(o || i));
  }
  const { parent: s } = t;
  s && !s.hasCheckedOptimisedAppear && Va(s);
}
function La({ attachResizeListener: t, defaultParent: e, measureScroll: n, checkIsScrollRoot: s, resetTransform: o }) {
  return class {
    constructor(r = {}, a = e?.()) {
      this.id = Xh++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(Qh), this.nodes.forEach(ip), this.nodes.forEach(rp), this.nodes.forEach(ep);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = r, this.root = a ? a.root || a : this, this.path = a ? [...a.path, a] : [], this.parent = a, this.depth = a ? a.depth + 1 : 0;
      for (let l = 0; l < this.path.length; l++)
        this.path[l].shouldResetTransform = !0;
      this.root === this && (this.nodes = new _h());
    }
    addEventListener(r, a) {
      return this.eventHandlers.has(r) || this.eventHandlers.set(r, new _s()), this.eventHandlers.get(r).add(a);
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
      this.isSVG = uo(r) && !Ju(r), this.instance = r;
      const { layoutId: a, layout: l, visualElement: c } = this.options;
      if (c && !c.current && c.mount(r), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0), t) {
        let d, u = 0;
        const h = () => this.root.updateBlockedByResize = !1;
        _.read(() => {
          u = window.innerWidth;
        }), t(r, () => {
          const g = window.innerWidth;
          g !== u && (u = g, this.root.updateBlockedByResize = !0, d && d(), d = Yh(h, 250), tn.hasAnimatedSinceResize && (tn.hasAnimatedSinceResize = !1, this.nodes.forEach(wi)));
        });
      }
      a && this.root.registerSharedNode(a, this), this.options.animate !== !1 && c && (a || l) && this.addEventListener("didUpdate", ({ delta: d, hasLayoutChanged: u, hasRelativeLayoutChanged: h, layout: g }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const f = this.options.transition || c.getDefaultTransition() || up, { onLayoutAnimationStart: m, onLayoutAnimationComplete: y } = c.getProps(), v = !this.targetLayout || !Ma(this.targetLayout, g), $ = !u && h;
        if (this.options.layoutRoot || this.resumeFrom || $ || u && (v || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const x = {
            ...so(f, "layout"),
            onPlay: m,
            onComplete: y
          };
          (c.shouldReduceMotion || this.options.layoutRoot) && (x.delay = 0, x.type = !1), this.startAnimation(x), this.setAnimationOrigin(d, $, x.path);
        } else
          u || wi(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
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
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(ap), this.animationId++);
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
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Va(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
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
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), l && this.nodes.forEach(np), this.nodes.forEach(vi);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach($i);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(sp), this.nodes.forEach(op), this.nodes.forEach(Zh), this.nodes.forEach(Jh)) : this.nodes.forEach($i), this.clearAllSnapshots();
      const a = fe.now();
      ae.delta = Ve(0, 1e3 / 60, a - ae.timestamp), ae.timestamp = a, ae.isProcessing = !0, Rn.update.process(ae), Rn.preRender.process(ae), Rn.render.process(ae), ae.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, lo.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(tp), this.sharedNodes.forEach(lp);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, _.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      _.postRender(() => {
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
      r && this.instance && (a || Xe(this.latestValues) || d) && (o(this.instance, c), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(r = !0) {
      const a = this.measurePageBox();
      let l = this.removeElementScroll(a);
      return r && (l = this.removeTransform(l)), hp(l), {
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
      if (!(this.scroll?.wasRoot || this.path.some(pp))) {
        const { scroll: c } = this.root;
        c && (Ee(a.x, c.offset.x), Ee(a.y, c.offset.y));
      }
      return a;
    }
    removeElementScroll(r) {
      const a = te();
      if (Te(a, r), this.scroll?.wasRoot)
        return a;
      for (let l = 0; l < this.path.length; l++) {
        const c = this.path[l], { scroll: d, options: u } = c;
        c !== this.root && d && u.layoutScroll && (d.wasRoot && Te(a, r), Ee(a.x, d.offset.x), Ee(a.y, d.offset.y));
      }
      return a;
    }
    applyTransform(r, a = !1, l) {
      const c = l || te();
      Te(c, r);
      for (let d = 0; d < this.path.length; d++) {
        const u = this.path[d];
        !a && u.options.layoutScroll && u.scroll && u !== u.root && (Ee(c.x, -u.scroll.offset.x), Ee(c.y, -u.scroll.offset.y)), Xe(u.latestValues) && Qt(c, u.latestValues, u.layout?.layoutBox);
      }
      return Xe(this.latestValues) && Qt(c, this.latestValues, this.layout?.layoutBox), c;
    }
    removeTransform(r) {
      const a = te();
      Te(a, r);
      for (let l = 0; l < this.path.length; l++) {
        const c = this.path[l];
        if (!Xe(c.latestValues))
          continue;
        let d;
        c.instance && (Fs(c.latestValues) && c.updateSnapshot(), d = te(), Te(d, c.measurePageBox())), ci(a, c.latestValues, c.snapshot?.layoutBox, d);
      }
      return Xe(this.latestValues) && ci(a, this.latestValues), a;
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
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== ae.timestamp && this.relativeParent.resolveTargetDelta(!0);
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
      this.resolvedRelativeTargetAt = ae.timestamp;
      const h = this.getClosestProjectingParent();
      h && this.linkedParentVersion !== h.layoutVersion && !h.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && h && h.layout ? this.createRelativeTarget(h, this.layout.layoutBox, h.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = te(), this.targetWithTransforms = te()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Vh(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : Te(this.target, this.layout.layoutBox), $a(this.target, this.targetDelta)) : Te(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && h && !!h.resumingFrom == !!this.resumingFrom && !h.options.layoutScroll && h.target && this.animationProgress !== 1 ? this.createRelativeTarget(h, this.target, h.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Fs(this.parent.latestValues) || va(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(r, a, l) {
      this.relativeParent = r, this.linkedParentVersion = r.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = te(), this.relativeTargetOrigin = te(), pn(this.relativeTargetOrigin, a, l, this.options.layoutAnchor || void 0), Te(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const r = this.getLead(), a = !!this.resumingFrom || this !== r;
      let l = !0;
      if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (l = !1), a && (this.isSharedProjectionDirty || this.isTransformDirty) && (l = !1), this.resolvedRelativeTargetAt === ae.timestamp && (l = !1), l)
        return;
      const { layout: c, layoutId: d } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(c || d))
        return;
      Te(this.layoutCorrected, this.layout.layoutBox);
      const u = this.treeScale.x, h = this.treeScale.y;
      ch(this.layoutCorrected, this.treeScale, this.path, a), r.layout && !r.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (r.target = r.layout.layoutBox, r.targetWithTransforms = te());
      const { target: g } = r;
      if (!g) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (si(this.prevProjectionDelta.x, this.projectionDelta.x), si(this.prevProjectionDelta.y, this.projectionDelta.y)), Tt(this.projectionDelta, this.layoutCorrected, g, this.latestValues), (this.treeScale.x !== u || this.treeScale.y !== h || !fi(this.projectionDelta.x, this.prevProjectionDelta.x) || !fi(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", g));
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
      const g = te(), f = c ? c.source : void 0, m = this.layout ? this.layout.source : void 0, y = f !== m, v = this.getStack(), $ = !v || v.members.length <= 1, x = !!(y && !$ && this.options.crossfade === !0 && !this.path.some(dp));
      this.animationProgress = 0;
      let S;
      const T = l?.interpolateProjection(r);
      this.mixTargetDelta = (F) => {
        const N = F / 1e3, w = T?.(N);
        w ? (h.x.translate = w.x, h.x.scale = W(r.x.scale, 1, N), h.x.origin = r.x.origin, h.x.originPoint = r.x.originPoint, h.y.translate = w.y, h.y.scale = W(r.y.scale, 1, N), h.y.origin = r.y.origin, h.y.originPoint = r.y.originPoint) : (xi(h.x, r.x, N), xi(h.y, r.y, N)), this.setTargetDelta(h), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (pn(g, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), cp(this.relativeTarget, this.relativeTargetOrigin, g, N), S && Ih(this.relativeTarget, S) && (this.isProjectionDirty = !1), S || (S = te()), Te(S, this.relativeTarget)), y && (this.animationValues = u, Uh(u, d, this.latestValues, N, x, $)), w && w.rotate !== void 0 && (this.animationValues || (this.animationValues = u), this.animationValues.pathRotation = w.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = N;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(r) {
      this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && (He(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = _.update(() => {
        tn.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = pt(0)), this.motionValue.jump(0, !1), this.currentAnimation = Kh(this.motionValue, [0, 1e3], {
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
        Te(a, l), Qt(a, d), Tt(this.projectionDeltaWithTransform, this.layoutCorrected, a, d);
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
      l.z && Wn("z", r, c, this.animationValues);
      for (let d = 0; d < Kn.length; d++)
        Wn(`rotate${Kn[d]}`, r, c, this.animationValues), Wn(`skew${Kn[d]}`, r, c, this.animationValues);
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
        this.options.layoutId && (r.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, r.pointerEvents = en(a?.pointerEvents) || ""), this.hasProjected && !Xe(this.latestValues) && (r.transform = l ? l({}, "") : "none", this.hasProjected = !1);
        return;
      }
      r.visibility = "";
      const d = c.animationValues || c.latestValues;
      this.applyTransformsToTarget();
      let u = jh(this.projectionDeltaWithTransform, this.treeScale, d);
      l && (u = l(d, u)), r.transform = u;
      const { x: h, y: g } = this.projectionDelta;
      r.transformOrigin = `${h.origin * 100}% ${g.origin * 100}% 0`, c.animationValues ? r.opacity = c === this ? d.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : d.opacityExit : r.opacity = c === this ? d.opacity !== void 0 ? d.opacity : "" : d.opacityExit !== void 0 ? d.opacityExit : 0;
      for (const f in Ns) {
        if (d[f] === void 0)
          continue;
        const { correct: m, applyTo: y, isCSSVariable: v } = Ns[f], $ = u === "none" ? d[f] : m(d[f], c);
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
      this.root.nodes.forEach((r) => r.currentAnimation?.stop()), this.root.nodes.forEach(vi), this.root.sharedNodes.clear();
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
      Ae((d) => {
        const u = i ? e.measuredBox[d] : e.layoutBox[d], h = me(u);
        u.min = n[d].min, u.max = u.min + h;
      });
    else if (o === "x" || o === "y") {
      const d = o === "x" ? "y" : "x";
      As(i ? e.measuredBox[d] : e.layoutBox[d], n[d]);
    } else Ra(o, e.layoutBox, n) && Ae((d) => {
      const u = i ? e.measuredBox[d] : e.layoutBox[d], h = me(n[d]);
      u.max = u.min + h, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[d].max = t.relativeTarget[d].min + h);
    });
    const r = ct();
    Tt(r, n, e.layoutBox);
    const a = ct();
    i ? Tt(a, t.applyTransform(s, !0), e.measuredBox) : Tt(a, n, e.layoutBox);
    const l = !Ea(r);
    let c = !1;
    if (!t.resumeFrom) {
      const d = t.getClosestProjectingParent();
      if (d && !d.resumeFrom) {
        const { snapshot: u, layout: h } = d;
        if (u && h) {
          const g = t.options.layoutAnchor || void 0, f = te();
          pn(f, e.layoutBox, u.layoutBox, g);
          const m = te();
          pn(m, n, h.layoutBox, g), Ma(f, m) || (c = !0), d.options.layoutRoot && (t.relativeTarget = m, t.relativeTargetOrigin = f, t.relativeParent = d);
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
function ep(t) {
  t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
}
function tp(t) {
  t.clearSnapshot();
}
function vi(t) {
  t.clearMeasurements();
}
function np(t) {
  t.isLayoutDirty = !0, t.updateLayout();
}
function $i(t) {
  t.isLayoutDirty = !1;
}
function sp(t) {
  t.isAnimationBlocked && t.layout && !t.isLayoutDirty && (t.snapshot = t.layout, t.isLayoutDirty = !0);
}
function op(t) {
  const { visualElement: e } = t.options;
  e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform();
}
function wi(t) {
  t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0;
}
function ip(t) {
  t.resolveTargetDelta();
}
function rp(t) {
  t.calcProjection();
}
function ap(t) {
  t.resetSkewAndRotation();
}
function lp(t) {
  t.removeLeadSnapshot();
}
function xi(t, e, n) {
  t.translate = W(e.translate, 0, n), t.scale = W(e.scale, 1, n), t.origin = e.origin, t.originPoint = e.originPoint;
}
function Si(t, e, n, s) {
  t.min = W(e.min, n.min, s), t.max = W(e.max, n.max, s);
}
function cp(t, e, n, s) {
  Si(t.x, e.x, n.x, s), Si(t.y, e.y, n.y, s);
}
function dp(t) {
  return t.animationValues && t.animationValues.opacityExit !== void 0;
}
const up = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, bi = (t) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t), ki = bi("applewebkit/") && !bi("chrome/") ? Math.round : Se;
function Ci(t) {
  t.min = ki(t.min), t.max = ki(t.max);
}
function hp(t) {
  Ci(t.x), Ci(t.y);
}
function Ra(t, e, n) {
  return t === "position" || t === "preserve-aspect" && !Dh(pi(e), pi(n), 0.2);
}
function pp(t) {
  return t !== t.root && t.scroll?.wasRoot;
}
const fp = La({
  attachResizeListener: (t, e) => Vt(t, "resize", e),
  measureScroll: () => ({
    x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
    y: document.documentElement.scrollTop || document.body?.scrollTop || 0
  }),
  checkIsScrollRoot: () => !0
}), _n = {
  current: void 0
}, za = La({
  measureScroll: (t) => ({
    x: t.scrollLeft,
    y: t.scrollTop
  }),
  defaultParent: () => {
    if (!_n.current) {
      const t = new fp({});
      t.mount(window), t.setOptions({ layoutScroll: !0 }), _n.current = t;
    }
    return _n.current;
  },
  resetTransform: (t, e) => {
    t.style.transform = e !== void 0 ? e : "none";
  },
  checkIsScrollRoot: (t) => window.getComputedStyle(t).position === "fixed"
}), go = $e({
  transformPagePoint: (t) => t,
  isStatic: !1,
  reducedMotion: "never"
});
function Ti(t, e) {
  if (typeof t == "function")
    return t(e);
  t != null && (t.current = e);
}
function mp(...t) {
  return (e) => {
    let n = !1;
    const s = t.map((o) => {
      const i = Ti(o, e);
      return !n && typeof i == "function" && (n = !0), i;
    });
    if (n)
      return () => {
        for (let o = 0; o < s.length; o++) {
          const i = s[o];
          typeof i == "function" ? i() : Ti(t[o], null);
        }
      };
  };
}
function gp(...t) {
  return $n.useCallback(mp(...t), t);
}
class yp extends $n.Component {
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
function vp({ children: t, isPresent: e, anchorX: n, anchorY: s, root: o, pop: i }) {
  const r = Rs(), a = B(null), l = B({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: c } = Z(go), d = i !== !1 ? t.props?.ref ?? t?.ref : void 0, u = gp(a, d);
  return zs(() => {
    const { width: h, height: g, top: f, left: m, right: y, bottom: v, direction: $ } = l.current;
    if (e || i === !1 || !a.current || !h || !g)
      return;
    const x = $ === "rtl", S = n === "left" ? x ? `right: ${y}` : `left: ${m}` : x ? `left: ${m}` : `right: ${y}`, T = s === "bottom" ? `bottom: ${v}` : `top: ${f}`;
    a.current.dataset.motionPopId = r;
    const F = document.createElement("style");
    c && (F.nonce = c);
    const N = o ?? document.head;
    return N.appendChild(F), F.sheet && F.sheet.insertRule(`
          [data-motion-pop-id="${r}"] {
            position: absolute !important;
            width: ${h}px !important;
            height: ${g}px !important;
            ${S}px !important;
            ${T}px !important;
          }
        `), () => {
      a.current?.removeAttribute("data-motion-pop-id"), N.contains(F) && N.removeChild(F);
    };
  }, [e]), p(yp, { isPresent: e, childRef: a, sizeRef: l, pop: i, children: i === !1 ? t : $n.cloneElement(t, { ref: u }) });
}
const $p = ({ children: t, initial: e, isPresent: n, onExitComplete: s, custom: o, presenceAffectsLayout: i, mode: r, anchorX: a, anchorY: l, root: c }) => {
  const d = Hs(wp), u = Rs(), h = B(n), g = B(s);
  Ks(() => {
    h.current = n, g.current = s;
  });
  let f = !0, m = ve(() => (f = !1, {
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
  return i && f && (m = { ...m }), ve(() => {
    d.forEach((y, v) => d.set(v, !1));
  }, [n]), $n.useEffect(() => {
    !n && !d.size && s && s();
  }, [n]), t = p(vp, { pop: r === "popLayout", isPresent: n, anchorX: a, anchorY: l, root: c, children: t }), p(wn.Provider, { value: m, children: t });
};
function wp() {
  return /* @__PURE__ */ new Map();
}
function Ia(t = !0) {
  const e = Z(wn);
  if (e === null)
    return [!0, null];
  const { isPresent: n, onExitComplete: s, register: o } = e, i = Rs();
  H(() => {
    if (t)
      return o(i);
  }, [t]);
  const r = X(() => t && s && s(i), [i, s, t]);
  return !n && s ? [!1, r] : [!0];
}
const Ht = (t) => t.key || "";
function Fi(t) {
  const e = [];
  return gl.forEach(t, (n) => {
    yl(n) && e.push(n);
  }), e;
}
const xp = ({ children: t, custom: e, initial: n = !0, onExitComplete: s, presenceAffectsLayout: o = !0, mode: i = "sync", propagate: r = !1, anchorX: a = "left", anchorY: l = "top", root: c }) => {
  const [d, u] = Ia(r), h = ve(() => Fi(t), [t]), g = r && !d ? [] : h.map(Ht), f = B(!0), m = B(h), y = Hs(() => /* @__PURE__ */ new Map()), v = B(/* @__PURE__ */ new Set()), [$, x] = A(h), [S, T] = A(h);
  Ks(() => {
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
      const k = S[b], C = Ht(k);
      g.includes(C) || (w.splice(b, 0, k), F.push(k));
    }
    return i === "wait" && F.length && (w = F), T(Fi(w)), x(h), null;
  }
  process.env.NODE_ENV !== "production" && i === "wait" && S.length > 1 && console.warn(`You're attempting to animate multiple children within AnimatePresence, but its mode is set to "wait". This will lead to odd visual behaviour.`);
  const { forceRender: N } = Z(Bs);
  return p(de, { children: S.map((w) => {
    const b = Ht(w), k = r && !d ? !1 : h === S || g.includes(b), C = () => {
      if (v.current.has(b))
        return;
      if (y.has(b))
        v.current.add(b), y.set(b, !0);
      else
        return;
      let M = !0;
      y.forEach((V) => {
        V || (M = !1);
      }), M && (N?.(), T(m.current), r && u?.(), s && s());
    };
    return p($p, { isPresent: k, initial: !f.current || n ? void 0 : !1, custom: e, presenceAffectsLayout: o, mode: i, root: c, onExitComplete: k ? void 0 : C, anchorX: a, anchorY: l, children: w }, b);
  }) });
}, ja = $e({ strict: !1 }), Pi = {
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
let Ni = !1;
function Sp() {
  if (Ni)
    return;
  const t = {};
  for (const e in Pi)
    t[e] = {
      isEnabled: (n) => Pi[e].some((s) => !!n[s])
    };
  ma(t), Ni = !0;
}
function Oa() {
  return Sp(), ih();
}
function bp(t) {
  const e = Oa();
  for (const n in t)
    e[n] = {
      ...e[n],
      ...t[n]
    };
  ma(e);
}
const kp = /* @__PURE__ */ new Set([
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
function fn(t) {
  return t.startsWith("while") || t.startsWith("drag") && t !== "draggable" || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || kp.has(t);
}
let Ua = (t) => !fn(t);
function Cp(t) {
  typeof t == "function" && (Ua = (e) => e.startsWith("on") ? !fn(e) : t(e));
}
try {
  Cp(require("@emotion/is-prop-valid").default);
} catch {
}
function Tp(t, e, n) {
  const s = {};
  for (const o in t)
    o === "values" && typeof t.values == "object" || le(t[o]) || (Ua(o) || n === !0 && fn(o) || !e && !fn(o) || // If trying to use native HTML drag events, forward drag listeners
    t.draggable && o.startsWith("onDrag")) && (s[o] = t[o]);
  return s;
}
const kn = /* @__PURE__ */ $e({});
function Fp(t, e) {
  if (bn(t)) {
    const { initial: n, animate: s } = t;
    return {
      initial: n === !1 || Dt(n) ? n : void 0,
      animate: Dt(s) ? s : void 0
    };
  }
  return t.inherit !== !1 ? e : {};
}
function Pp(t) {
  const { initial: e, animate: n } = Fp(t, Z(kn));
  return ve(() => ({ initial: e, animate: n }), [Ai(e), Ai(n)]);
}
function Ai(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
const yo = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function Ba(t, e, n) {
  for (const s in e)
    !le(e[s]) && !Sa(s, n) && (t[s] = e[s]);
}
function Np({ transformTemplate: t }, e) {
  return ve(() => {
    const n = yo();
    return fo(n, e, t), Object.assign({}, n.vars, n.style);
  }, [e]);
}
function Ap(t, e) {
  const n = t.style || {}, s = {};
  return Ba(s, n, t), Object.assign(s, Np(t, e)), s;
}
function Ep(t, e) {
  const n = {}, s = Ap(t, e);
  return t.drag && t.dragListener !== !1 && (n.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`), t.tabIndex === void 0 && (t.onTap || t.onTapStart || t.whileTap) && (n.tabIndex = 0), n.style = s, n;
}
const Ha = () => ({
  ...yo(),
  attrs: {}
});
function Mp(t, e, n, s) {
  const o = ve(() => {
    const i = Ha();
    return ba(i, e, Ca(s), t.transformTemplate, t.style), {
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
const Dp = [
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
function vo(t) {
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
      !!(Dp.indexOf(t) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(t))
    )
  );
}
function Vp(t, e, n, { latestValues: s }, o, i = !1, r) {
  const l = (r ?? vo(t) ? Mp : Ep)(e, s, o, t), c = Tp(e, typeof t == "string", i), d = t !== ir ? { ...c, ...l, ref: n } : {}, { children: u } = e, h = ve(() => le(u) ? u.get() : u, [u]);
  return nn(t, {
    ...d,
    children: h
  });
}
function Lp({ scrapeMotionValuesFromProps: t, createRenderState: e }, n, s, o) {
  return {
    latestValues: Rp(n, s, o, t),
    renderState: e()
  };
}
function Rp(t, e, n, s) {
  const o = {}, i = s(t, {});
  for (const h in i)
    o[h] = en(i[h]);
  let { initial: r, animate: a } = t;
  const l = bn(t), c = pa(t);
  e && c && !l && t.inherit !== !1 && (r === void 0 && (r = e.initial), a === void 0 && (a = e.animate));
  let d = n ? n.initial === !1 : !1;
  d = d || r === !1;
  const u = d ? a : r;
  if (u && typeof u != "boolean" && !Sn(u)) {
    const h = Array.isArray(u) ? u : [u];
    for (let g = 0; g < h.length; g++) {
      const f = io(t, h[g]);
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
  const s = Z(kn), o = Z(wn), i = () => Lp(t, e, s, o);
  return n ? i() : Hs(i);
}, zp = /* @__PURE__ */ Ka({
  scrapeMotionValuesFromProps: mo,
  createRenderState: yo
}), Ip = /* @__PURE__ */ Ka({
  scrapeMotionValuesFromProps: Ta,
  createRenderState: Ha
}), jp = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
function Op(t, e, n) {
  const s = B(n);
  zs(() => {
    s.current = n;
  });
  const o = B(null);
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
const Wa = $e({});
function it(t) {
  return t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, "current");
}
function Up(t, e, n, s, o, i) {
  const { visualElement: r } = Z(kn), a = Z(ja), l = Z(wn), c = Z(go), d = c.reducedMotion, u = c.skipAnimations, h = B(null), g = B(!1);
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
  f && !f.projection && o && (f.type === "html" || f.type === "svg") && Bp(h.current, n, o, m);
  const y = B(!1);
  zs(() => {
    f && y.current && f.update(n, l);
  });
  const v = n[ta], $ = B(!!v && typeof window < "u" && !window.MotionHandoffIsComplete?.(v) && window.MotionHasOptimisedAnimation?.(v));
  return Ks(() => {
    g.current = !0, f && (y.current = !0, window.MotionIsMounted = !0, f.updateFeatures(), f.scheduleRenderMicrotask(), $.current && f.animationState && f.animationState.animateChanges());
  }), H(() => {
    f && (!$.current && f.animationState && f.animationState.animateChanges(), $.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(v);
    }), $.current = !1), f.enteringChildren = void 0);
  }), f;
}
function Bp(t, e, n, s) {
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
function Yn(t, { forwardMotionProps: e = !1, type: n } = {}, s, o) {
  s && bp(s);
  const i = n ? n === "svg" : vo(t), r = i ? Ip : zp;
  function a(c, d) {
    let u;
    const h = {
      ...Z(go),
      ...c,
      layoutId: Hp(c)
    }, { isStatic: g } = h, f = Pp(c), m = r(c, g);
    if (!g && typeof window < "u") {
      Kp(h, s);
      const y = Wp(h);
      u = y.MeasureLayout, f.visualElement = Up(t, m, h, o, y.ProjectionNode, i);
    }
    return P(kn.Provider, { value: f, children: [u && f.visualElement ? p(u, { visualElement: f.visualElement, ...h }) : null, Vp(t, c, Op(m, f.visualElement, d), m, g, e, i)] });
  }
  a.displayName = `motion.${typeof t == "string" ? t : `create(${t.displayName ?? t.name ?? ""})`}`;
  const l = Ls(a);
  return l[jp] = t, l;
}
function Hp({ layoutId: t }) {
  const e = Z(Bs).id;
  return e && t !== void 0 ? e + "-" + t : t;
}
function Kp(t, e) {
  const n = Z(ja).strict;
  if (process.env.NODE_ENV !== "production" && e && n) {
    const s = "You have rendered a `motion` component within a `LazyMotion` component. This will break tree shaking. Import and render a `m` component instead.";
    t.ignoreStrict ? ft(!1, s, "lazy-strict-mode") : Le(!1, s, "lazy-strict-mode");
  }
}
function Wp(t) {
  const e = Oa(), { drag: n, layout: s } = e;
  if (!n && !s)
    return {};
  const o = { ...n, ...s };
  return {
    MeasureLayout: n?.isEnabled(t) || s?.isEnabled(t) ? o.MeasureLayout : void 0,
    ProjectionNode: o.ProjectionNode
  };
}
function _p(t, e) {
  if (typeof Proxy > "u")
    return Yn;
  const n = /* @__PURE__ */ new Map(), s = (i, r) => Yn(i, r, t, e), o = (i, r) => (process.env.NODE_ENV !== "production" && Ys(!1, "motion() is deprecated. Use motion.create() instead."), s(i, r));
  return new Proxy(o, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (i, r) => r === "create" ? s : (n.has(r) || n.set(r, Yn(r, void 0, t, e)), n.get(r))
  });
}
const Yp = (t, e) => e.isSVG ?? vo(t) ? new Sh(e) : new gh(e, {
  allowProjection: t !== ir
});
class Gp extends Ke {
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
let qp = 0;
class Xp extends Ke {
  constructor() {
    super(...arguments), this.id = qp++, this.isExitComplete = !1;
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
          const a = et(this.node, i, r);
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
const Zp = {
  animation: {
    Feature: Gp
  },
  exit: {
    Feature: Xp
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
const Jp = (t) => (e) => co(e) && t(e, jt(e));
function Ft(t, e, n, s) {
  return Vt(t, e, Jp(n), s);
}
const Ya = ({ current: t }) => t ? t.ownerDocument.defaultView : null, Ei = (t, e) => Math.abs(t - e);
function Qp(t, e) {
  const n = Ei(t.x, e.x), s = Ei(t.y, e.y);
  return Math.sqrt(n ** 2 + s ** 2);
}
const Mi = /* @__PURE__ */ new Set(["auto", "scroll"]);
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
      const f = Gn(this.lastMoveEventInfo, this.history), m = this.startEvent !== null, y = Qp(f.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!m && !y)
        return;
      const { point: v } = f, { timestamp: $ } = ae;
      this.history.push({ ...v, timestamp: $ });
      const { onStart: x, onMove: S } = this.handlers;
      m || (x && x(this.lastMoveEvent, f), this.startEvent = this.lastMoveEvent), S && S(this.lastMoveEvent, f);
    }, this.handlePointerMove = (f, m) => {
      this.lastMoveEvent = f, this.lastRawMoveEventInfo = m, this.lastMoveEventInfo = Kt(m, this.transformPagePoint), _.update(this.updatePoint, !0);
    }, this.handlePointerUp = (f, m) => {
      this.end();
      const { onEnd: y, onSessionEnd: v, resumeAnimation: $ } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && $ && $(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const x = Gn(f.type === "pointercancel" ? this.lastMoveEventInfo : Kt(m, this.transformPagePoint), this.history);
      this.startEvent && y && y(f, x), v && v(f, x);
    }, !co(e))
      return;
    this.dragSnapToOrigin = i, this.handlers = n, this.transformPagePoint = s, this.distanceThreshold = r, this.contextWindow = o || window;
    const l = jt(e), c = Kt(l, this.transformPagePoint), { point: d } = c, { timestamp: u } = ae;
    this.history = [{ ...d, timestamp: u }];
    const { onSessionStart: h } = n;
    h && h(e, Gn(c, this.history));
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
      (Mi.has(s.overflowX) || Mi.has(s.overflowY)) && this.scrollPositions.set(n, {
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
    i.x === 0 && i.y === 0 || (s ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += i.x, this.lastMoveEventInfo.point.y += i.y) : this.history.length > 0 && (this.history[0].x -= i.x, this.history[0].y -= i.y), this.scrollPositions.set(e, o), _.update(this.updatePoint, !0));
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
function Di(t, e) {
  return { x: t.x - e.x, y: t.y - e.y };
}
function Gn({ point: t }, e) {
  return {
    point: t,
    delta: Di(t, qa(e)),
    offset: Di(t, ef(e)),
    velocity: tf(e, 0.1)
  };
}
function ef(t) {
  return t[0];
}
function qa(t) {
  return t[t.length - 1];
}
function tf(t, e) {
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
function nf(t, { min: e, max: n }, s) {
  return e !== void 0 && t < e ? t = s ? W(e, t, s.min) : Math.max(t, e) : n !== void 0 && t > n && (t = s ? W(n, t, s.max) : Math.min(t, n)), t;
}
function Vi(t, e, n) {
  return {
    min: e !== void 0 ? t.min + e : void 0,
    max: n !== void 0 ? t.max + n - (t.max - t.min) : void 0
  };
}
function sf(t, { top: e, left: n, bottom: s, right: o }) {
  return {
    x: Vi(t.x, n, o),
    y: Vi(t.y, e, s)
  };
}
function Li(t, e) {
  let n = e.min - t.min, s = e.max - t.max;
  return e.max - e.min < t.max - t.min && ([n, s] = [s, n]), { min: n, max: s };
}
function of(t, e) {
  return {
    x: Li(t.x, e.x),
    y: Li(t.y, e.y)
  };
}
function rf(t, e) {
  let n = 0.5;
  const s = me(t), o = me(e);
  return o > s ? n = /* @__PURE__ */ Et(e.min, e.max - s, t.min) : s > o && (n = /* @__PURE__ */ Et(t.min, t.max - o, e.min)), Ve(0, 1, n);
}
function af(t, e) {
  const n = {};
  return e.min !== void 0 && (n.min = e.min - t.min), e.max !== void 0 && (n.max = e.max - t.min), n;
}
const Es = 0.35;
function lf(t = Es) {
  return t === !1 ? t = 0 : t === !0 && (t = Es), {
    x: Ri(t, "left", "right"),
    y: Ri(t, "top", "bottom")
  };
}
function Ri(t, e, n) {
  return {
    min: zi(t, e),
    max: zi(t, n)
  };
}
function zi(t, e) {
  return typeof t == "number" ? t : t[e] || 0;
}
const cf = /* @__PURE__ */ new WeakMap();
class df {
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
      if (g && !f && (this.openDragLock && this.openDragLock(), this.openDragLock = Lu(g), !this.openDragLock))
        return;
      this.latestPointerEvent = u, this.latestPanInfo = h, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Ae((v) => {
        let $ = this.getAxisMotionValue(v).get() || 0;
        if (De.test($)) {
          const { projection: x } = this.visualElement;
          if (x && x.layout) {
            const S = x.layout.layoutBox[v];
            S && ($ = me(S) * (parseFloat($) / 100));
          }
        }
        this.originPoint[v] = $;
      }), m && _.update(() => m(u, h), !1, !0), xs(this.visualElement, "transform");
      const { animationState: y } = this.visualElement;
      y && y.setActive("whileDrag", !0);
    }, a = (u, h) => {
      this.latestPointerEvent = u, this.latestPanInfo = h;
      const { dragPropagation: g, dragDirectionLock: f, onDirectionLock: m, onDrag: y } = this.getProps();
      if (!g && !this.openDragLock)
        return;
      const { offset: v } = h;
      if (f && this.currentDirection === null) {
        this.currentDirection = hf(v), this.currentDirection !== null && m && m(this.currentDirection);
        return;
      }
      this.updateAxis("x", h.point, v), this.updateAxis("y", h.point, v), this.visualElement.render(), y && _.update(() => y(u, h), !1, !0);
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
    a && _.postRender(() => a(s, o));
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
    this.constraints && this.constraints[e] && (r = nf(r, this.constraints[e], this.elastic[e])), i.set(r);
  }
  resolveConstraints() {
    const { dragConstraints: e, dragElastic: n } = this.getProps(), s = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout, o = this.constraints;
    e && it(e) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : e && s ? this.constraints = sf(s.layoutBox, e) : this.constraints = !1, this.elastic = lf(n), o !== this.constraints && !it(e) && s && this.constraints && !this.hasMutatedConstraints && Ae((i) => {
      this.constraints !== !1 && this.getAxisMotionValue(i) && (this.constraints[i] = af(s.layoutBox[i], this.constraints[i]));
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
    let r = of(o.layout.layoutBox, i);
    if (n) {
      const a = n(ah(r));
      this.hasMutatedConstraints = !!a, a && (r = ya(a));
    }
    return r;
  }
  startAnimation(e) {
    const { drag: n, dragMomentum: s, dragElastic: o, dragTransition: i, dragSnapToOrigin: r, onDragTransitionEnd: a } = this.getProps(), l = this.constraints || {}, c = Ae((d) => {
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
    return xs(this.visualElement, e), s.start(oo(e, s, 0, n, this.visualElement, !1));
  }
  stopAnimation() {
    Ae((e) => this.getAxisMotionValue(e).stop());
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
    Ae((n) => {
      const { drag: s } = this.getProps();
      if (!Wt(n, s, this.currentDirection))
        return;
      const { projection: o } = this.visualElement, i = this.getAxisMotionValue(n);
      if (o && o.layout) {
        const { min: r, max: a } = o.layout.layoutBox[n], l = i.get() || 0;
        i.set(e[n] - W(r, a, 0.5) + l);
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
    Ae((r) => {
      const a = this.getAxisMotionValue(r);
      if (a && this.constraints !== !1) {
        const l = a.get();
        o[r] = rf({ min: l, max: l }, this.constraints[r]);
      }
    });
    const { transformTemplate: i } = this.visualElement.getProps();
    this.visualElement.current.style.transform = i ? i({}, "") : "none", s.root && s.root.updateScroll(), s.updateLayout(), this.constraints = !1, this.resolveConstraints(), Ae((r) => {
      if (!Wt(r, e, null))
        return;
      const a = this.getAxisMotionValue(r), { min: l, max: c } = this.constraints[r];
      a.set(W(l, c, o[r]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    cf.set(this.visualElement, this);
    const e = this.visualElement.current, n = Ft(e, "pointerdown", (c) => {
      const { drag: d, dragListener: u = !0 } = this.getProps(), h = c.target, g = h !== e && Uu(h);
      d && u && !g && this.start(c);
    });
    let s;
    const o = () => {
      const { dragConstraints: c } = this.getProps();
      it(c) && c.current && (this.constraints = this.resolveRefConstraints(), s || (s = uf(e, c.current, () => this.scalePositionWithinConstraints())));
    }, { projection: i } = this.visualElement, r = i.addEventListener("measure", o);
    i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), _.read(o);
    const a = Vt(window, "resize", () => this.scalePositionWithinConstraints()), l = i.addEventListener("didUpdate", (({ delta: c, hasLayoutChanged: d }) => {
      this.isDragging && d && (Ae((u) => {
        const h = this.getAxisMotionValue(u);
        h && (this.originPoint[u] += c[u].translate, h.set(h.get() + c[u].translate));
      }), this.visualElement.render());
    }));
    return () => {
      a(), n(), r(), l && l(), s && s();
    };
  }
  getProps() {
    const e = this.visualElement.getProps(), { drag: n = !1, dragDirectionLock: s = !1, dragPropagation: o = !1, dragConstraints: i = !1, dragElastic: r = Es, dragMomentum: a = !0 } = e;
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
function Ii(t) {
  let e = !0;
  return () => {
    if (e) {
      e = !1;
      return;
    }
    t();
  };
}
function uf(t, e, n) {
  const s = Wo(t, Ii(n)), o = Wo(e, Ii(n));
  return () => {
    s(), o();
  };
}
function Wt(t, e, n) {
  return (e === !0 || e === t) && (n === null || n === t);
}
function hf(t, e = 10) {
  let n = null;
  return Math.abs(t.y) > e ? n = "y" : Math.abs(t.x) > e && (n = "x"), n;
}
class pf extends Ke {
  constructor(e) {
    super(e), this.removeGroupControls = Se, this.removeListeners = Se, this.controls = new df(e);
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
const qn = (t) => (e, n) => {
  t && _.update(() => t(e, n), !1, !0);
};
class ff extends Ke {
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
      onSessionStart: qn(e),
      onStart: qn(n),
      onMove: qn(s),
      onEnd: (i, r) => {
        delete this.session, o && _.postRender(() => o(i, r));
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
let Xn = !1;
class mf extends vl {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: s, layoutId: o } = this.props, { projection: i } = e;
    i && (n.group && n.group.add(i), s && s.register && o && s.register(i), Xn && i.root.didUpdate(), i.addEventListener("animationComplete", () => {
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
    }), Xn = !0, o || e.layoutDependency !== n || n === void 0 || e.isPresent !== i ? r.willUpdate() : this.safeToRemove(), e.isPresent !== i && (i ? r.promote() : r.relegate() || _.postRender(() => {
      const a = r.getStack();
      (!a || !a.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: e, layoutAnchor: n } = this.props, { projection: s } = e;
    s && (s.options.layoutAnchor = n, s.root.didUpdate(), lo.postRender(() => {
      !s.currentAnimation && s.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: s } = this.props, { projection: o } = e;
    Xn = !0, o && (o.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(o), s && s.deregister && s.deregister(o));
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
  const [e, n] = Ia(), s = Z(Bs);
  return p(mf, { ...t, layoutGroup: s, switchLayoutGroup: Z(Wa), isPresent: e, safeToRemove: n });
}
const gf = {
  pan: {
    Feature: ff
  },
  drag: {
    Feature: pf,
    ProjectionNode: za,
    MeasureLayout: Xa
  }
};
function ji(t, e, n) {
  const { props: s } = t;
  t.animationState && s.whileHover && t.animationState.setActive("whileHover", n === "Start");
  const o = "onHover" + n, i = s[o];
  i && _.postRender(() => i(e, jt(e)));
}
class yf extends Ke {
  mount() {
    const { current: e } = this.node;
    e && (this.unmount = zu(e, (n, s) => (ji(this.node, s, "Start"), (o) => ji(this.node, o, "End"))));
  }
  unmount() {
  }
}
class vf extends Ke {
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
    this.unmount = Rt(Vt(this.node.current, "focus", () => this.onFocus()), Vt(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Oi(t, e, n) {
  const { props: s } = t;
  if (t.current instanceof HTMLButtonElement && t.current.disabled)
    return;
  t.animationState && s.whileTap && t.animationState.setActive("whileTap", n === "Start");
  const o = "onTap" + (n === "End" ? "" : n), i = s[o];
  i && _.postRender(() => i(e, jt(e)));
}
class $f extends Ke {
  mount() {
    const { current: e } = this.node;
    if (!e)
      return;
    const { globalTapTarget: n, propagate: s } = this.node.props;
    this.unmount = Hu(e, (o, i) => (Oi(this.node, i, "Start"), (r, { success: a }) => Oi(this.node, r, a ? "End" : "Cancel")), {
      useGlobalTarget: n,
      stopPropagation: s?.tap === !1
    });
  }
  unmount() {
  }
}
const Ms = /* @__PURE__ */ new WeakMap(), Zn = /* @__PURE__ */ new WeakMap(), wf = (t) => {
  const e = Ms.get(t.target);
  e && e(t);
}, xf = (t) => {
  t.forEach(wf);
};
function Sf({ root: t, ...e }) {
  const n = t || document;
  Zn.has(n) || Zn.set(n, {});
  const s = Zn.get(n), o = JSON.stringify(e);
  return s[o] || (s[o] = new IntersectionObserver(xf, { root: t, ...e })), s[o];
}
function bf(t, e, n) {
  const s = Sf(e);
  return Ms.set(t, n), s.observe(t), () => {
    Ms.delete(t), s.unobserve(t);
  };
}
const kf = {
  some: 0,
  all: 1
};
class Cf extends Ke {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.stopObserver?.();
    const { viewport: e = {} } = this.node.getProps(), { root: n, margin: s, amount: o = "some", once: i } = e, r = {
      root: n ? n.current : void 0,
      rootMargin: s,
      threshold: typeof o == "number" ? o : kf[o]
    }, a = (l) => {
      const { isIntersecting: c } = l;
      if (this.isInView === c || (this.isInView = c, i && !c && this.hasEnteredView))
        return;
      c && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", c);
      const { onViewportEnter: d, onViewportLeave: u } = this.node.getProps(), h = c ? d : u;
      h && h(l);
    };
    this.stopObserver = bf(this.node.current, r, a);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: e, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(Tf(e, n)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function Tf({ viewport: t = {} }, { viewport: e = {} } = {}) {
  return (n) => t[n] !== e[n];
}
const Ff = {
  inView: {
    Feature: Cf
  },
  tap: {
    Feature: $f
  },
  focus: {
    Feature: vf
  },
  hover: {
    Feature: yf
  }
}, Pf = {
  layout: {
    ProjectionNode: za,
    MeasureLayout: Xa
  }
}, Nf = {
  ...Zp,
  ...Ff,
  ...gf,
  ...Pf
}, Za = /* @__PURE__ */ _p(Nf, Yp), Af = {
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
}, D = ({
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
    variants: Af[i],
    style: { display: "inline-flex", alignItems: "center", justifyContent: "center" },
    ...r,
    children: /* @__PURE__ */ p(t, { size: e, className: n, color: s, strokeWidth: o })
  }
), Ja = $e(void 0), Ef = ({
  children: t,
  filesData: e,
  onError: n
}) => {
  const [s, o] = A(e);
  H(() => {
    o(e);
  }, [e]);
  const i = (r) => r.isDirectory ? s.filter(
    (a) => a.path === `${r.path}/${a.name}`
  ) : [];
  return /* @__PURE__ */ p(Ja.Provider, { value: { files: s, setFiles: o, getChildren: i, onError: n }, children: t });
}, Cn = () => {
  const t = Z(Ja);
  if (!t)
    throw new Error("useFiles must be used within a FilesProvider");
  return t;
}, Mf = (t, e = "name", n = "asc") => {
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
}, Qa = $e(
  void 0
), Df = ({
  children: t,
  initialPath: e,
  onFolderChange: n
}) => {
  const { files: s } = Cn(), o = B(!1), [i, r] = A(""), [a, l] = A({
    key: "name",
    direction: "asc"
  }), [c, d] = A(null), [u, h] = A(null), g = ve(() => {
    if (!Array.isArray(s)) return [];
    const m = s.filter(
      ($) => $.path === `${i}/${$.name}`
    ), v = Mf(m, a.key, a.direction).map(($) => ({
      ...$,
      isEditing: $._id === c
    }));
    return u ? [{ ...u, isEditing: !0 }, ...v] : v;
  }, [s, i, a, c, u]), f = ve(() => Array.isArray(s) ? s.find((m) => m.path === i) ?? null : null, [s, i]);
  return H(() => {
    if (!o.current && Array.isArray(s) && s.length > 0) {
      const m = s.some(
        (y) => y.isDirectory && y.path === e
      ) ? e : "";
      r(m), o.current = !0;
    }
  }, [s, e]), H(() => {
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
}, tt = (t, e, ...n) => {
  try {
    if (typeof t == "function")
      return t(...n);
    throw new Error(
      `<FileManager /> Missing prop: Callback function "${e}" is required.`
    );
  } catch (s) {
    console.error(s.message);
  }
}, el = $e(void 0), Vf = ({
  children: t,
  onDownload: e,
  onSelectionChange: n
}) => {
  const [s, o] = A([]);
  H(() => {
    n?.(s);
  }, [s]);
  const i = () => {
    tt(e, "onDownload", s);
  };
  return /* @__PURE__ */ p(
    el.Provider,
    {
      value: { selectedFiles: s, setSelectedFiles: o, handleDownload: i },
      children: t
    }
  );
}, ke = () => {
  const t = Z(el);
  if (!t)
    throw new Error("useSelection must be used within a SelectionProvider");
  return t;
}, tl = $e(void 0), Lf = ({
  children: t,
  onPaste: e,
  onCut: n,
  onCopy: s
}) => {
  const [o, i] = A(null), { selectedFiles: r, setSelectedFiles: a } = ke(), l = (d) => {
    i({
      files: r,
      isMoving: d
    }), d ? n && n(r) : s && s(r);
  }, c = (d) => {
    if (!(d && !d.isDirectory) && o) {
      const u = o.files, h = o.isMoving ? "move" : "copy";
      tt(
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
}, Tn = () => {
  const t = Z(tl);
  if (!t)
    throw new Error("useClipBoard must be used within a ClipBoardProvider");
  return t;
}, nl = $e(void 0), Rf = ({ children: t, layout: e }) => {
  const [n, s] = A(
    () => o(e)
  );
  function o(i) {
    return ["list", "grid"].includes(i) ? i : "grid";
  }
  return /* @__PURE__ */ p(nl.Provider, { value: { activeLayout: n, setActiveLayout: s }, children: t });
}, nt = () => {
  const t = Z(nl);
  if (!t)
    throw new Error("useLayout must be used within a LayoutProvider");
  return t;
}, L = (t) => typeof t == "string", bt = () => {
  let t, e;
  const n = new Promise((s, o) => {
    t = s, e = o;
  });
  return n.resolve = t, n.reject = e, n;
}, Ui = (t) => t == null ? "" : "" + t, zf = (t, e, n) => {
  t.forEach((s) => {
    e[s] && (n[s] = e[s]);
  });
}, If = /###/g, Bi = (t) => t && t.indexOf("###") > -1 ? t.replace(If, ".") : t, Hi = (t) => !t || L(t), Pt = (t, e, n) => {
  const s = L(e) ? e.split(".") : e;
  let o = 0;
  for (; o < s.length - 1; ) {
    if (Hi(t)) return {};
    const i = Bi(s[o]);
    !t[i] && n && (t[i] = new n()), Object.prototype.hasOwnProperty.call(t, i) ? t = t[i] : t = {}, ++o;
  }
  return Hi(t) ? {} : {
    obj: t,
    k: Bi(s[o])
  };
}, Ki = (t, e, n) => {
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
}, jf = (t, e, n, s) => {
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
}, Of = (t, e, n) => {
  const s = mn(t, n);
  return s !== void 0 ? s : mn(e, n);
}, sl = (t, e, n) => {
  for (const s in e)
    s !== "__proto__" && s !== "constructor" && (s in t ? L(t[s]) || t[s] instanceof String || L(e[s]) || e[s] instanceof String ? n && (t[s] = e[s]) : sl(t[s], e[s], n) : t[s] = e[s]);
  return t;
}, qe = (t) => t.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g, "\\$&");
var Uf = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
  "/": "&#x2F;"
};
const Bf = (t) => L(t) ? t.replace(/[&<>"'\/]/g, (e) => Uf[e]) : t;
class Hf {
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
const Kf = [" ", ",", "?", "!", ";"], Wf = new Hf(20), _f = (t, e, n) => {
  e = e || "", n = n || "";
  const s = Kf.filter((r) => e.indexOf(r) < 0 && n.indexOf(r) < 0);
  if (s.length === 0) return !0;
  const o = Wf.getRegExp(`(${s.map((r) => r === "?" ? "\\?" : r).join("|")})`);
  let i = !o.test(t);
  if (!i) {
    const r = t.indexOf(n);
    r > 0 && !o.test(t.substring(0, r)) && (i = !0);
  }
  return i;
}, Ds = (t, e, n = ".") => {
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
}, Lt = (t) => t?.replace(/_/g, "-"), Yf = {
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
    this.prefix = n.prefix || "i18next:", this.logger = e || Yf, this.options = n, this.debug = n.debug;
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
    return o && !this.debug ? null : (L(e[0]) && (e[0] = `${s}${this.prefix} ${e[0]}`), this.logger[n](e));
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
var Me = new gn();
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
class Wi extends Fn {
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
    e.indexOf(".") > -1 ? a = e.split(".") : (a = [e, n], s && (Array.isArray(s) ? a.push(...s) : L(s) && i ? a.push(...s.split(i)) : a.push(s)));
    const l = mn(this.data, a);
    return !l && !n && !s && e.indexOf(".") > -1 && (e = a[0], n = a[1], s = a.slice(2).join(".")), l || !r || !L(s) ? l : Ds(this.data?.[e]?.[n], s, i);
  }
  addResource(e, n, s, o, i = {
    silent: !1
  }) {
    const r = i.keySeparator !== void 0 ? i.keySeparator : this.options.keySeparator;
    let a = [e, n];
    s && (a = a.concat(r ? s.split(r) : s)), e.indexOf(".") > -1 && (a = e.split("."), o = n, n = a[1]), this.addNamespaces(n), Ki(this.data, a, o), i.silent || this.emit("added", e, n, s, o);
  }
  addResources(e, n, s, o = {
    silent: !1
  }) {
    for (const i in s)
      (L(s[i]) || Array.isArray(s[i])) && this.addResource(e, n, i, s[i], {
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
    }, Ki(this.data, a, l), r.silent || this.emit("added", e, n, s);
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
function Gf() {
  const t = [], e = /* @__PURE__ */ Object.create(null);
  let n;
  return e.get = (s, o) => (n?.revoke?.(), o === il ? t : (t.push(o), n = Proxy.revocable(s, e), n.proxy)), Proxy.revocable(/* @__PURE__ */ Object.create(null), e).proxy;
}
function dt(t, e) {
  const {
    [il]: n
  } = t(Gf()), s = e?.keySeparator ?? ".", o = e?.nsSeparator ?? ":";
  if (n.length > 1 && o) {
    const i = e?.ns, r = Array.isArray(i) ? i : null;
    if (r && r.length > 1 && r.slice(1).includes(n[0]))
      return `${n[0]}${o}${n.slice(1).join(s)}`;
  }
  return n.join(s);
}
const _i = {}, Jn = (t) => !L(t) && typeof t != "boolean" && typeof t != "number";
class yn extends Fn {
  constructor(e, n = {}) {
    super(), zf(["resourceStore", "languageUtils", "pluralResolver", "interpolator", "backendConnector", "i18nFormat", "utils"], e, this), this.options = n, this.options.keySeparator === void 0 && (this.options.keySeparator = "."), this.logger = Me.create("translator");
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
    const i = Jn(o.res);
    return !(s.returnObjects === !1 && i);
  }
  extractFromKey(e, n) {
    let s = n.nsSeparator !== void 0 ? n.nsSeparator : this.options.nsSeparator;
    s === void 0 && (s = ":");
    const o = n.keySeparator !== void 0 ? n.keySeparator : this.options.keySeparator;
    let i = n.ns || this.options.defaultNS || [];
    const r = s && e.indexOf(s) > -1, a = !this.options.userDefinedKeySeparator && !n.keySeparator && !this.options.userDefinedNsSeparator && !n.nsSeparator && !_f(e, s, o);
    if (r && !a) {
      const l = e.match(this.interpolator.nestingRegexp);
      if (l && l.length > 0)
        return {
          key: e,
          namespaces: L(i) ? [i] : i
        };
      const c = e.split(s);
      (s !== o || s === o && this.options.ns.indexOf(c[0]) > -1) && (i = c.shift()), e = c.join(o);
    }
    return {
      key: e,
      namespaces: L(i) ? [i] : i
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
    const m = g?.usedKey || a, y = g?.exactUsedKey || a, v = ["[object Number]", "[object Function]", "[object RegExp]"], $ = o.joinArrays !== void 0 ? o.joinArrays : this.options.joinArrays, x = !this.i18nFormat || this.i18nFormat.handleAsObject, S = o.count !== void 0 && !L(o.count), T = yn.hasDefaultValue(o), F = S ? this.pluralResolver.getSuffix(u, o.count, o) : "", N = o.ordinal && S ? this.pluralResolver.getSuffix(u, o.count, {
      ordinal: !1
    }) : "", w = S && !o.ordinal && o.count === 0, b = w && o[`defaultValue${this.options.pluralSeparator}zero`] || o[`defaultValue${F}`] || o[`defaultValue${N}`] || o.defaultValue;
    let k = f;
    x && !f && T && (k = b);
    const C = Jn(k), M = Object.prototype.toString.apply(k);
    if (x && k && C && v.indexOf(M) < 0 && !(L($) && Array.isArray(k))) {
      if (!o.returnObjects && !this.options.returnObjects) {
        this.options.returnedObjectHandler || this.logger.warn("accessing an object - but returnObjects options is not enabled!");
        const V = this.options.returnedObjectHandler ? this.options.returnedObjectHandler(m, k, {
          ...o,
          ns: l
        }) : `key '${a} (${this.language})' returned an object instead of string.`;
        return i ? (g.res = V, g.usedParams = this.getUsedParamsDetails(o), g) : V;
      }
      if (r) {
        const V = Array.isArray(k), I = V ? [] : {}, O = V ? y : m;
        for (const z in k)
          if (Object.prototype.hasOwnProperty.call(k, z)) {
            const U = `${O}${r}${z}`;
            T && !f ? I[z] = this.translate(U, {
              ...o,
              defaultValue: Jn(b) ? b[z] : void 0,
              joinArrays: !1,
              ns: l
            }) : I[z] = this.translate(U, {
              ...o,
              joinArrays: !1,
              ns: l
            }), I[z] === U && (I[z] = k[z]);
          }
        f = I;
      }
    } else if (x && L($) && Array.isArray(f))
      f = f.join($), f && (f = this.extendTranslation(f, e, o, s));
    else {
      let V = !1, I = !1;
      !this.isValidLookup(f) && T && (V = !0, f = b), this.isValidLookup(f) || (I = !0, f = a);
      const z = (o.missingKeyNoValueFallbackToKey || this.options.missingKeyNoValueFallbackToKey) && I ? void 0 : f, U = T && b !== f && this.options.updateMissing;
      if (I || V || U) {
        if (this.logger.log(U ? "updateKey" : "missingKey", u, c, a, U ? b : f), r) {
          const Y = this.resolve(a, {
            ...o,
            keySeparator: !1
          });
          Y && Y.res && this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.");
        }
        let K = [];
        const G = this.languageUtils.getFallbackCodes(this.options.fallbackLng, o.lng || this.language);
        if (this.options.saveMissingTo === "fallback" && G && G[0])
          for (let Y = 0; Y < G.length; Y++)
            K.push(G[Y]);
        else this.options.saveMissingTo === "all" ? K = this.languageUtils.toResolveHierarchy(o.lng || this.language) : K.push(o.lng || this.language);
        const ne = (Y, ue, we) => {
          const Ne = T && we !== f ? we : z;
          this.options.missingKeyHandler ? this.options.missingKeyHandler(Y, c, ue, Ne, U, o) : this.backendConnector?.saveMissing && this.backendConnector.saveMissing(Y, c, ue, Ne, U, o), this.emit("missingKey", Y, c, ue, f);
        };
        this.options.saveMissing && (this.options.saveMissingPlurals && S ? K.forEach((Y) => {
          const ue = this.pluralResolver.getSuffixes(Y, o);
          w && o[`defaultValue${this.options.pluralSeparator}zero`] && ue.indexOf(`${this.options.pluralSeparator}zero`) < 0 && ue.push(`${this.options.pluralSeparator}zero`), ue.forEach((we) => {
            ne([Y], a + we, o[`defaultValue${we}`] || b);
          });
        }) : ne(K, a, b));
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
      const l = L(e) && (s?.interpolation?.skipOnVariables !== void 0 ? s.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables);
      let c;
      if (l) {
        const u = e.match(this.interpolator.nestingRegexp);
        c = u && u.length;
      }
      let d = s.replace && !L(s.replace) ? s.replace : s;
      if (this.options.interpolation.defaultVariables && (d = {
        ...this.options.interpolation.defaultVariables,
        ...d
      }), e = this.interpolator.interpolate(e, d, s.lng || this.language || o.usedLng, s), l) {
        const u = e.match(this.interpolator.nestingRegexp), h = u && u.length;
        c < h && (s.nest = !1);
      }
      !s.lng && o && o.res && (s.lng = this.language || o.usedLng), s.nest !== !1 && (e = this.interpolator.nest(e, (...u) => i?.[0] === u[0] && !s.context ? (this.logger.warn(`It seems you are nesting recursively key: ${u[0]} in key: ${n[0]}`), null) : this.translate(...u, n), s)), s.interpolation && this.interpolator.reset();
    }
    const r = s.postProcess || this.options.postProcess, a = L(r) ? [r] : r;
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
    return L(e) && (e = [e]), Array.isArray(e) && (e = e.map((l) => typeof l == "function" ? dt(l, {
      ...this.options,
      ...n
    }) : l)), e.forEach((l) => {
      if (this.isValidLookup(s)) return;
      const c = this.extractFromKey(l, n), d = c.key;
      o = d;
      let u = c.namespaces;
      this.options.fallbackNS && (u = u.concat(this.options.fallbackNS));
      const h = n.count !== void 0 && !L(n.count), g = h && !n.ordinal && n.count === 0, f = n.context !== void 0 && (L(n.context) || typeof n.context == "number") && n.context !== "", m = n.lngs ? n.lngs : this.languageUtils.toResolveHierarchy(n.lng || this.language, n.fallbackLng);
      u.forEach((y) => {
        this.isValidLookup(s) || (a = y, !_i[`${m[0]}-${y}`] && this.utils?.hasLoadedNamespace && !this.utils?.hasLoadedNamespace(a) && (_i[`${m[0]}-${y}`] = !0, this.logger.warn(`key "${o}" for languages "${m.join(", ")}" won't get resolved as namespace "${a}" was not yet loaded`, "This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")), m.forEach((v) => {
          if (this.isValidLookup(s)) return;
          r = v;
          const $ = [d];
          if (this.i18nFormat?.addLookupKeys)
            this.i18nFormat.addLookupKeys($, d, v, y, n);
          else {
            let S;
            h && (S = this.pluralResolver.getSuffix(v, n.count, n));
            const T = `${this.options.pluralSeparator}zero`, F = `${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;
            if (h && (n.ordinal && S.indexOf(F) === 0 && $.push(d + S.replace(F, this.options.pluralSeparator)), $.push(d + S), g && $.push(d + T)), f) {
              const N = `${d}${this.options.contextSeparator || "_"}${n.context}`;
              $.push(N), h && (n.ordinal && S.indexOf(F) === 0 && $.push(N + S.replace(F, this.options.pluralSeparator)), $.push(N + S), g && $.push(N + T));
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
    const n = ["defaultValue", "ordinal", "context", "replace", "lng", "lngs", "fallbackLng", "ns", "keySeparator", "nsSeparator", "returnObjects", "returnDetails", "joinArrays", "postProcess", "interpolation"], s = e.replace && !L(e.replace);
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
class Yi {
  constructor(e) {
    this.options = e, this.supportedLngs = this.options.supportedLngs || !1, this.logger = Me.create("languageUtils");
  }
  getScriptPartFromCode(e) {
    if (e = Lt(e), !e || e.indexOf("-") < 0) return null;
    const n = e.split("-");
    return n.length === 2 || (n.pop(), n[n.length - 1].toLowerCase() === "x") ? null : this.formatLanguageCode(n.join("-"));
  }
  getLanguagePartFromCode(e) {
    if (e = Lt(e), !e || e.indexOf("-") < 0) return e;
    const n = e.split("-");
    return this.formatLanguageCode(n[0]);
  }
  formatLanguageCode(e) {
    if (L(e) && e.indexOf("-") > -1) {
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
    if (typeof e == "function" && (e = e(n)), L(e) && (e = [e]), Array.isArray(e)) return e;
    if (!n) return e.default || [];
    let s = e[n];
    return s || (s = e[this.getScriptPartFromCode(n)]), s || (s = e[this.formatLanguageCode(n)]), s || (s = e[this.getLanguagePartFromCode(n)]), s || (s = e.default), s || [];
  }
  toResolveHierarchy(e, n) {
    const s = this.getFallbackCodes((n === !1 ? [] : n) || this.options.fallbackLng || [], e), o = [], i = (r) => {
      r && (this.isSupportedCode(r) ? o.push(r) : this.logger.warn(`rejecting language code not found in supportedLngs: ${r}`));
    };
    return L(e) && (e.indexOf("-") > -1 || e.indexOf("_") > -1) ? (this.options.load !== "languageOnly" && i(this.formatLanguageCode(e)), this.options.load !== "languageOnly" && this.options.load !== "currentOnly" && i(this.getScriptPartFromCode(e)), this.options.load !== "currentOnly" && i(this.getLanguagePartFromCode(e))) : L(e) && i(this.formatLanguageCode(e)), s.forEach((r) => {
      o.indexOf(r) < 0 && i(this.formatLanguageCode(r));
    }), o;
  }
}
const Gi = {
  zero: 0,
  one: 1,
  two: 2,
  few: 3,
  many: 4,
  other: 5
}, qi = {
  select: (t) => t === 1 ? "one" : "other",
  resolvedOptions: () => ({
    pluralCategories: ["one", "other"]
  })
};
class qf {
  constructor(e, n = {}) {
    this.languageUtils = e, this.options = n, this.logger = Me.create("pluralResolver"), this.pluralRulesCache = {};
  }
  clearCache() {
    this.pluralRulesCache = {};
  }
  getRule(e, n = {}) {
    const s = Lt(e === "dev" ? "en" : e), o = n.ordinal ? "ordinal" : "cardinal", i = JSON.stringify({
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
        return this.logger.error("No Intl support, please use an Intl polyfill!"), qi;
      if (!e.match(/-|_/)) return qi;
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
    return s || (s = this.getRule("dev", n)), s ? s.resolvedOptions().pluralCategories.sort((o, i) => Gi[o] - Gi[i]).map((o) => `${this.options.prepend}${n.ordinal ? `ordinal${this.options.prepend}` : ""}${o}`) : [];
  }
  getSuffix(e, n, s = {}) {
    const o = this.getRule(e, s);
    return o ? `${this.options.prepend}${s.ordinal ? `ordinal${this.options.prepend}` : ""}${o.select(n)}` : (this.logger.warn(`no plural rule found for: ${e}`), this.getSuffix("dev", n, s));
  }
}
const Xi = (t, e, n, s = ".", o = !0) => {
  let i = Of(t, e, n);
  return !i && o && L(n) && (i = Ds(t, n, s), i === void 0 && (i = Ds(e, n, s))), i;
}, Qn = (t) => t.replace(/\$/g, "$$$$");
class Zi {
  constructor(e = {}) {
    this.logger = Me.create("interpolator"), this.options = e, this.format = e?.interpolation?.format || ((n) => n), this.init(e);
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
    this.escape = n !== void 0 ? n : Bf, this.escapeValue = s !== void 0 ? s : !0, this.useRawValueToEscape = o !== void 0 ? o : !1, this.prefix = i ? qe(i) : r || "{{", this.suffix = a ? qe(a) : l || "}}", this.formatSeparator = c || ",", this.unescapePrefix = d ? "" : u || "-", this.unescapeSuffix = this.unescapePrefix ? "" : d || "", this.nestingPrefix = h ? qe(h) : g || qe("$t("), this.nestingSuffix = f ? qe(f) : m || qe(")"), this.nestingOptionsSeparator = y || ",", this.maxReplaces = v || 1e3, this.alwaysFormat = $ !== void 0 ? $ : !1, this.resetRegExp();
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
        const v = Xi(n, l, g, this.options.keySeparator, this.options.ignoreJSONStructure);
        return this.alwaysFormat ? this.format(v, void 0, s, {
          ...o,
          ...n,
          interpolationkey: g
        }) : v;
      }
      const f = g.split(this.formatSeparator), m = f.shift().trim(), y = f.join(this.formatSeparator).trim();
      return this.format(Xi(n, l, m, this.options.keySeparator, this.options.ignoreJSONStructure), y, s, {
        ...o,
        ...n,
        interpolationkey: m
      });
    };
    this.resetRegExp();
    const d = o?.missingInterpolationHandler || this.options.missingInterpolationHandler, u = o?.interpolation?.skipOnVariables !== void 0 ? o.interpolation.skipOnVariables : this.options.interpolation.skipOnVariables;
    return [{
      regex: this.regexpUnescape,
      safeValue: (g) => Qn(g)
    }, {
      regex: this.regexp,
      safeValue: (g) => this.escapeValue ? Qn(this.escape(g)) : Qn(g)
    }].forEach((g) => {
      for (a = 0; i = g.regex.exec(e); ) {
        const f = i[1].trim();
        if (r = c(f), r === void 0)
          if (typeof d == "function") {
            const y = d(e, i, o);
            r = L(y) ? y : "";
          } else if (o && Object.prototype.hasOwnProperty.call(o, f))
            r = "";
          else if (u) {
            r = i[0];
            continue;
          } else
            this.logger.warn(`missed to pass in variable ${f} for interpolating ${e}`), r = "";
        else !L(r) && !this.useRawValueToEscape && (r = Ui(r));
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
      const u = l.split(new RegExp(`${qe(d)}[ ]*{`));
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
      }, r = r.replace && !L(r.replace) ? r.replace : r, r.applyPostProcessor = !1, delete r.defaultValue;
      const c = /{.*}/.test(o[1]) ? o[1].lastIndexOf("}") + 1 : o[1].indexOf(this.formatSeparator);
      if (c !== -1 && (l = o[1].slice(c).split(this.formatSeparator).map((d) => d.trim()).filter(Boolean), o[1] = o[1].slice(0, c)), i = n(a.call(this, o[1].trim(), r), r), i && o[0] === e && !L(i)) return i;
      L(i) || (i = Ui(i)), i || (this.logger.warn(`missed to resolve ${o[1]} for nesting ${e}`), i = ""), l.length && (i = l.reduce((d, u) => this.format(d, u, s.lng, {
        ...s,
        interpolationkey: o[1].trim()
      }), i.trim())), e = e.replace(o[0], i), this.regexp.lastIndex = 0;
    }
    return e;
  }
}
const Xf = (t) => {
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
}, Ji = (t) => {
  const e = {};
  return (n, s, o) => {
    let i = o;
    o && o.interpolationkey && o.formatParams && o.formatParams[o.interpolationkey] && o[o.interpolationkey] && (i = {
      ...i,
      [o.interpolationkey]: void 0
    });
    const r = s + JSON.stringify(i);
    let a = e[r];
    return a || (a = t(Lt(s), o), e[r] = a), a(n);
  };
}, Zf = (t) => (e, n, s) => t(Lt(n), s)(e);
class Jf {
  constructor(e = {}) {
    this.logger = Me.create("formatter"), this.options = e, this.init(e);
  }
  init(e, n = {
    interpolation: {}
  }) {
    this.formatSeparator = n.interpolation.formatSeparator || ",";
    const s = n.cacheInBuiltFormats ? Ji : Zf;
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
    this.formats[e.toLowerCase().trim()] = Ji(n);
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
      } = Xf(l);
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
const Qf = (t, e) => {
  t.pending[e] !== void 0 && (delete t.pending[e], t.pendingCount--);
};
class em extends Fn {
  constructor(e, n, s, o = {}) {
    super(), this.backend = e, this.store = n, this.services = s, this.languageUtils = s.languageUtils, this.options = o, this.logger = Me.create("backendConnector"), this.waitingReads = [], this.maxParallelReads = o.maxParallelReads || 10, this.readingCalls = 0, this.maxRetries = o.maxRetries >= 0 ? o.maxRetries : 5, this.retryTimeout = o.retryTimeout >= 1 ? o.retryTimeout : 350, this.state = {}, this.queue = [], this.backend?.init?.(s, o.backend, o);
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
      jf(l.loaded, [i], r), Qf(l, e), n && l.errors.push(n), l.pendingCount === 0 && !l.done && (Object.keys(l.loaded).forEach((c) => {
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
    L(e) && (e = this.languageUtils.toResolveHierarchy(e)), L(n) && (n = [n]);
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
const es = () => ({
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
    if (typeof t[1] == "object" && (e = t[1]), L(t[1]) && (e.defaultValue = t[1]), L(t[2]) && (e.tDescription = t[2]), typeof t[2] == "object" || typeof t[3] == "object") {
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
}), Qi = (t) => (L(t.ns) && (t.ns = [t.ns]), L(t.fallbackLng) && (t.fallbackLng = [t.fallbackLng]), L(t.fallbackNS) && (t.fallbackNS = [t.fallbackNS]), t.supportedLngs?.indexOf?.("cimode") < 0 && (t.supportedLngs = t.supportedLngs.concat(["cimode"])), typeof t.initImmediate == "boolean" && (t.initAsync = t.initImmediate), t), _t = () => {
}, tm = (t) => {
  Object.getOwnPropertyNames(Object.getPrototypeOf(t)).forEach((n) => {
    typeof t[n] == "function" && (t[n] = t[n].bind(t));
  });
}, rl = "__i18next_supportNoticeShown", nm = () => !!(typeof globalThis < "u" && globalThis[rl] || typeof process < "u" && process.env && process.env.I18NEXT_NO_SUPPORT_NOTICE || typeof process < "u" && process.env && process.env.NODE_ENV === "production"), sm = () => {
  typeof globalThis < "u" && (globalThis[rl] = !0);
}, om = (t) => !!(t?.modules?.backend?.name?.indexOf("Locize") > 0 || t?.modules?.backend?.constructor?.name?.indexOf("Locize") > 0 || t?.options?.backend?.backends && t.options.backend.backends.some((e) => e?.name?.indexOf("Locize") > 0 || e?.constructor?.name?.indexOf("Locize") > 0) || t?.options?.backend?.projectId || t?.options?.backend?.backendOptions && t.options.backend.backendOptions.some((e) => e?.projectId));
class Nt extends Fn {
  constructor(e = {}, n) {
    if (super(), this.options = Qi(e), this.services = {}, this.logger = Me, this.modules = {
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
    this.isInitializing = !0, typeof e == "function" && (n = e, e = {}), e.defaultNS == null && e.ns && (L(e.ns) ? e.defaultNS = e.ns : e.ns.indexOf("translation") < 0 && (e.defaultNS = e.ns[0]));
    const s = es();
    this.options = {
      ...s,
      ...this.options,
      ...Qi(e)
    }, this.options.interpolation = {
      ...s.interpolation,
      ...this.options.interpolation
    }, e.keySeparator !== void 0 && (this.options.userDefinedKeySeparator = e.keySeparator), e.nsSeparator !== void 0 && (this.options.userDefinedNsSeparator = e.nsSeparator), typeof this.options.overloadTranslationOptionHandler != "function" && (this.options.overloadTranslationOptionHandler = s.overloadTranslationOptionHandler), this.options.showSupportNotice !== !1 && !om(this) && !nm() && (typeof console < "u" && typeof console.info < "u" && console.info("🌐 i18next is made possible by our own product, Locize — consider powering your project with managed localization (AI, CDN, integrations): https://locize.com 💙"), sm());
    const o = (c) => c ? typeof c == "function" ? new c() : c : null;
    if (!this.options.isClone) {
      this.modules.logger ? Me.init(o(this.modules.logger), this.options) : Me.init(null, this.options);
      let c;
      this.modules.formatter ? c = this.modules.formatter : c = Jf;
      const d = new Yi(this.options);
      this.store = new Wi(this.options.resources, this.options);
      const u = this.services;
      u.logger = Me, u.resourceStore = this.store, u.languageUtils = d, u.pluralResolver = new qf(d, {
        prepend: this.options.pluralSeparator,
        simplifyPluralSuffix: this.options.simplifyPluralSuffix
      }), this.options.interpolation.format && this.options.interpolation.format !== s.interpolation.format && this.logger.deprecate("init: you are still using the legacy format function, please use the new approach: https://www.i18next.com/translation-function/formatting"), c && (!this.options.interpolation.format || this.options.interpolation.format === s.interpolation.format) && (u.formatter = o(c), u.formatter.init && u.formatter.init(u, this.options), this.options.interpolation.format = u.formatter.format.bind(u.formatter)), u.interpolator = new Zi(this.options), u.utils = {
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
    const o = L(e) ? e : this.language;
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
      const l = L(a) ? a : a && a[0], c = this.store.hasLanguageSomeTranslations(l) ? l : this.services.languageUtils.getBestMatchFromCodes(L(a) ? [a] : a);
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
    return L(e) ? o.lng = e : o.lngs = e, o.ns = n, o.keyPrefix = s, o;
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
    return this.options.ns ? (L(e) && (e = [e]), e.forEach((o) => {
      this.options.ns.indexOf(o) < 0 && this.options.ns.push(o);
    }), this.loadResources((o) => {
      s.resolve(), n && n(o);
    }), s) : (n && n(), Promise.resolve());
  }
  loadLanguages(e, n) {
    const s = bt();
    L(e) && (e = [e]);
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
    const n = ["ar", "shu", "sqr", "ssh", "xaa", "yhd", "yud", "aao", "abh", "abv", "acm", "acq", "acw", "acx", "acy", "adf", "ads", "aeb", "aec", "afb", "ajp", "apc", "apd", "arb", "arq", "ars", "ary", "arz", "auz", "avl", "ayh", "ayl", "ayn", "ayp", "bbz", "pga", "he", "iw", "ps", "pbt", "pbu", "pst", "prp", "prd", "ug", "ur", "ydd", "yds", "yih", "ji", "yi", "hbo", "men", "xmn", "fa", "jpr", "peo", "pes", "prs", "dv", "sam", "ckb"], s = this.services?.languageUtils || new Yi(es());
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
      i.store = new Wi(a, o), i.services.resourceStore = i.store;
    }
    if (e.interpolation) {
      const l = {
        ...es().interpolation,
        ...this.options.interpolation,
        ...e.interpolation
      }, c = {
        ...o,
        interpolation: l
      };
      i.services.interpolator = new Zi(c);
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
const im = "مجلد جديد", rm = "رفع", am = "لصق", lm = "تغيير العرض", cm = "تحديث", dm = "قص", um = "نسخ", hm = "إعادة تسمية", pm = "تنزيل", fm = "نقل إلى سلة المهملات", mm = "تم تحديد العنصر", gm = "تم تحديد {{count}} عناصر", ym = "إلغاء", vm = "مسح التحديد", $m = "تم", wm = "إذا قمت بتغيير امتداد الملف، قد يصبح الملف غير قابل للاستخدام. هل أنت متأكد من أنك تريد تغييره؟", xm = "لا", Sm = "نعم", bm = "إغلاق", km = "نوع الملف غير مسموح به.", Cm = "الملف موجود بالفعل.", Tm = "أقصى حجم رفع هو", Fm = "اسحب الملفات للرفع", Pm = "اختيار ملف", Nm = "فشل الرفع.", Am = "جاري الرفع", Em = "تم الرفع", Mm = "إزالة", Dm = "إلغاء الرفع", Vm = "معاينة", Lm = "آسف! المعاينة غير متاحة لهذا الملف.", Rm = "عرض المزيد من المجلدات", zm = "نقل إلى", Im = "هذا المجلد فارغ.", jm = "تحديد الكل", Om = "عرض", Um = "شبكة", Bm = "قائمة", Hm = "فتح", Km = "لا شيء هنا بعد", Wm = "الاسم", _m = "تاريخ التعديل", Ym = "الحجم", Gm = 'هل أنت متأكد أنك تريد حذف "{{fileName}}"؟', qm = "هل أنت متأكد أنك تريد حذف هذه العناصر {{count}}؟", Xm = "{{percent}}% تم", Zm = "تم الإلغاء", Jm = 'لا يمكن أن يحتوي اسم الملف على أي من الحروف التالية: \\ / : * ? " < > |', Qm = 'هذا الموقع يحتوي بالفعل على مجلد باسم "{{renameFile}}".', eg = "طي لوحة التنقل", tg = "توسيع لوحة التنقل", ng = "ملء الشاشة", sg = "الخروج من ملء الشاشة", og = "تغيير الأذونات", ig = "قراءة", rg = "كتابة", ag = "تنفيذ", lg = "المالك", cg = "المجموعة", dg = "الآخرون", ug = "الإذن", hg = "الأذونات", pg = "تطبيق", fg = "ضغط", mg = "فك الضغط", gg = "مسار الوجهة", yg = {
  newFolder: im,
  upload: rm,
  paste: am,
  changeView: lm,
  refresh: cm,
  cut: dm,
  copy: um,
  rename: hm,
  download: pm,
  delete: "حذف",
  moveToTrash: fm,
  itemSelected: mm,
  itemsSelected: gm,
  cancel: ym,
  clearSelection: vm,
  completed: $m,
  fileNameChangeWarning: wm,
  no: xm,
  yes: Sm,
  close: bm,
  fileTypeNotAllowed: km,
  fileAlreadyExist: Cm,
  maxUploadSize: Tm,
  dragFileToUpload: Fm,
  chooseFile: Pm,
  uploadFail: Nm,
  uploading: Am,
  uploaded: Em,
  remove: Mm,
  abortUpload: Dm,
  preview: Vm,
  previewUnavailable: Lm,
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
  apply: pg,
  compress: fg,
  decompress: mg,
  destinationPath: gg
}, vg = "Ny mappe", $g = "Upload", wg = "Indsæt", xg = "Skift visning", Sg = "Opdater", bg = "Klip", kg = "Kopiér", Cg = "Omdøb", Tg = "Download", Fg = "Flyt til papirkurven", Pg = "element valgt", Ng = "elementer valgt", Ag = "Annuller", Eg = "Ryd markering", Mg = "Fuldført", Dg = "Hvis du ændrer en filendelse, kan filen blive ubrugelig. Er du sikker på, at du vil ændre den?", Vg = "Nej", Lg = "Ja", Rg = "Luk", zg = "Filtypen er ikke tilladt.", Ig = "Fil findes allerede.", jg = "Maksimal uploadstørrelse er", Og = "Træk filer for at uploade", Ug = "Vælg fil", Bg = "Upload mislykkedes.", Hg = "Uploader", Kg = "Uploadet", Wg = "Fjern", _g = "Afbryd upload", Yg = "Forhåndsvisning", Gg = "Beklager! Forhåndsvisning er ikke tilgængelig for denne fil.", qg = "Vis flere mapper", Xg = "Flyt til", Zg = "Denne mappe er tom.", Jg = "Vælg alle", Qg = "Vis", ey = "Gitter", ty = "Liste", ny = "Åbn", sy = "Intet her endnu", oy = "Navn", iy = "Ændret", ry = "Størrelse", ay = 'Er du sikker på, at du vil slette "{{fileName}}"?', ly = "Er du sikker på, at du vil slette disse {{count}} elementer?", cy = "{{percent}}% færdig", dy = "Annulleret", uy = 'Et filnavn må ikke indeholde følgende tegn: \\ / : * ? " < > |', hy = 'Denne destination indeholder allerede en mappe med navnet "{{renameFile}}".', py = "Skjul navigationsrude", fy = "Udvid navigationsrude", my = "Fuld skærm", gy = "Afslut fuld skærm", yy = "Skift tilladelser", vy = "Læs", $y = "Skriv", wy = "Udfør", xy = "Ejer", Sy = "Gruppe", by = "Andre", ky = "Tilladelse", Cy = "Tilladelser", Ty = "Anvend", Fy = "Komprimer", Py = "Dekomprimer", Ny = "Destinationsti", Ay = {
  newFolder: vg,
  upload: $g,
  paste: wg,
  changeView: xg,
  refresh: Sg,
  cut: bg,
  copy: kg,
  rename: Cg,
  download: Tg,
  delete: "Slet",
  moveToTrash: Fg,
  itemSelected: Pg,
  itemsSelected: Ng,
  cancel: Ag,
  clearSelection: Eg,
  completed: Mg,
  fileNameChangeWarning: Dg,
  no: Vg,
  yes: Lg,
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
  collapseNavigationPane: py,
  expandNavigationPane: fy,
  enterFullScreen: my,
  exitFullScreen: gy,
  chmod: yy,
  read: vy,
  write: $y,
  execute: wy,
  owner: xy,
  group: Sy,
  others: by,
  permission: ky,
  permissions: Cy,
  apply: Ty,
  compress: Fy,
  decompress: Py,
  destinationPath: Ny
}, Ey = "Neuer Ordner", My = "Hochladen", Dy = "Einfügen", Vy = "Ansicht ändern", Ly = "Aktualisieren", Ry = "Ausschneiden", zy = "Kopieren", Iy = "Umbenennen", jy = "Herunterladen", Oy = "In den Papierkorb verschieben", Uy = "Element ausgewählt", By = "Elemente ausgewählt", Hy = "Abbrechen", Ky = "Auswahl aufheben", Wy = "Abgeschlossen", _y = "Wenn Sie die Dateierweiterung ändern, kann die Datei unbrauchbar werden. Möchten Sie das wirklich tun?", Yy = "Nein", Gy = "Ja", qy = "Schließen", Xy = "Dateityp nicht erlaubt.", Zy = "Datei existiert bereits.", Jy = "Maximale Uploadgröße ist", Qy = "Dateien zum Hochladen ziehen", e0 = "Datei auswählen", t0 = "Hochladen fehlgeschlagen.", n0 = "Wird hochgeladen", s0 = "Hochgeladen", o0 = "Entfernen", i0 = "Upload abbrechen", r0 = "Vorschau", a0 = "Leider ist keine Vorschau für diese Datei verfügbar.", l0 = "Mehr Ordner anzeigen", c0 = "Verschieben nach", d0 = "Dieser Ordner ist leer.", u0 = "Alle auswählen", h0 = "Ansicht", p0 = "Raster", f0 = "Liste", m0 = "Öffnen", g0 = "Hier ist noch nichts", y0 = "Name", v0 = "Geändert", $0 = "Größe", w0 = 'Möchten Sie "{{fileName}}" wirklich löschen?', x0 = "Möchten Sie diese {{count}} Elemente wirklich löschen?", S0 = "{{percent}}% erledigt", b0 = "Abgebrochen", k0 = 'Ein Dateiname darf keines der folgenden Zeichen enthalten: \\ / : * ? " < > |', C0 = 'In diesem Zielordner gibt es bereits einen Ordner namens "{{renameFile}}".', T0 = "Navigationsbereich einklappen", F0 = "Navigationsbereich erweitern", P0 = "Vollbild", N0 = "Vollbild beenden", A0 = "Berechtigungen ändern", E0 = "Lesen", M0 = "Schreiben", D0 = "Ausführen", V0 = "Eigentümer", L0 = "Gruppe", R0 = "Andere", z0 = "Berechtigung", I0 = "Berechtigungen", j0 = "Anwenden", O0 = "Komprimieren", U0 = "Dekomprimieren", B0 = "Zielpfad", H0 = {
  newFolder: Ey,
  upload: My,
  paste: Dy,
  changeView: Vy,
  refresh: Ly,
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
  chooseFile: e0,
  uploadFail: t0,
  uploading: n0,
  uploaded: s0,
  remove: o0,
  abortUpload: i0,
  preview: r0,
  previewUnavailable: a0,
  showMoreFolder: l0,
  moveTo: c0,
  folderEmpty: d0,
  selectAll: u0,
  view: h0,
  grid: p0,
  list: f0,
  open: m0,
  nothingHereYet: g0,
  name: y0,
  modified: v0,
  size: $0,
  deleteItemConfirm: w0,
  deleteItemsConfirm: x0,
  percentDone: S0,
  canceled: b0,
  invalidFileName: k0,
  folderExists: C0,
  collapseNavigationPane: T0,
  expandNavigationPane: F0,
  enterFullScreen: P0,
  exitFullScreen: N0,
  chmod: A0,
  read: E0,
  write: M0,
  execute: D0,
  owner: V0,
  group: L0,
  others: R0,
  permission: z0,
  permissions: I0,
  apply: j0,
  compress: O0,
  decompress: U0,
  destinationPath: B0
}, K0 = "New Folder", W0 = "Upload", _0 = "Paste", Y0 = "Change View", G0 = "Refresh", q0 = "Cut", X0 = "Copy", Z0 = "Rename", J0 = "Download", Q0 = "Move to trash", ev = "item selected", tv = "items selected", nv = "Cancel", sv = "Clear Selection", ov = "Completed", iv = "If you change a file name extension, the file might become unusable. Are you sure you want to change it?", rv = "No", av = "Yes", lv = "Close", cv = "File type is not allowed.", dv = "File already exists.", uv = "Maximum upload size is", hv = "Drag files to upload", pv = "Choose File", fv = "Upload failed.", mv = "Uploading", gv = "Uploaded", yv = "Remove", vv = "Abort Upload", $v = "Preview", wv = "Sorry! Preview is not available for this file.", xv = "Show more folders", Sv = "Move to", bv = "This folder is empty.", kv = "Select all", Cv = "View", Tv = "Grid", Fv = "List", Pv = "Open", Nv = "Nothing here yet", Av = "Name", Ev = "Modified", Mv = "Size", Dv = 'Are you sure you want to delete "{{fileName}}"?', Vv = "Are you sure you want to delete these {{count}} items?", Lv = "{{percent}}% done", Rv = "Canceled", zv = `A file name can't contain any of the following characters: \\ / : * ? " < > |`, Iv = 'This destination already contains a folder named "{{renameFile}}".', jv = "Collapse Navigation Pane", Ov = "Expand Navigation Pane", Uv = "Full Screen", Bv = "Exit Full Screen", Hv = "Change Permissions", Kv = "Read", Wv = "Write", _v = "Execute", Yv = "Owner", Gv = "Group", qv = "Others", Xv = "Permission", Zv = "Permissions", Jv = "Apply", Qv = "Compress", e1 = "Decompress", t1 = "Destination Path", n1 = {
  newFolder: K0,
  upload: W0,
  paste: _0,
  changeView: Y0,
  refresh: G0,
  cut: q0,
  copy: X0,
  rename: Z0,
  download: J0,
  delete: "Delete",
  moveToTrash: Q0,
  itemSelected: ev,
  itemsSelected: tv,
  cancel: nv,
  clearSelection: sv,
  completed: ov,
  fileNameChangeWarning: iv,
  no: rv,
  yes: av,
  close: lv,
  fileTypeNotAllowed: cv,
  fileAlreadyExist: dv,
  maxUploadSize: uv,
  dragFileToUpload: hv,
  chooseFile: pv,
  uploadFail: fv,
  uploading: mv,
  uploaded: gv,
  remove: yv,
  abortUpload: vv,
  preview: $v,
  previewUnavailable: wv,
  showMoreFolder: xv,
  moveTo: Sv,
  folderEmpty: bv,
  selectAll: kv,
  view: Cv,
  grid: Tv,
  list: Fv,
  open: Pv,
  nothingHereYet: Nv,
  name: Av,
  modified: Ev,
  size: Mv,
  deleteItemConfirm: Dv,
  deleteItemsConfirm: Vv,
  percentDone: Lv,
  canceled: Rv,
  invalidFileName: zv,
  folderExists: Iv,
  collapseNavigationPane: jv,
  expandNavigationPane: Ov,
  enterFullScreen: Uv,
  exitFullScreen: Bv,
  chmod: Hv,
  read: Kv,
  write: Wv,
  execute: _v,
  owner: Yv,
  group: Gv,
  others: qv,
  permission: Xv,
  permissions: Zv,
  apply: Jv,
  compress: Qv,
  decompress: e1,
  destinationPath: t1
}, s1 = "Nueva carpeta", o1 = "Subir", i1 = "Pegar", r1 = "Cambiar vista", a1 = "Actualizar", l1 = "Cortar", c1 = "Copiar", d1 = "Renombrar", u1 = "Descargar", h1 = "Mover a la papelera", p1 = "elemento seleccionado", f1 = "elementos seleccionados", m1 = "Cancelar", g1 = "Borrar selección", y1 = "Completado", v1 = "Si cambia la extensión del archivo, es posible que no funcione. ¿Está seguro de que desea cambiarla?", $1 = "No", w1 = "Sí", x1 = "Cerrar", S1 = "Tipo de archivo no permitido.", b1 = "El archivo ya existe.", k1 = "El tamaño máximo de subida es", C1 = "Arrastre archivos para subir", T1 = "Elegir archivo", F1 = "Error al subir.", P1 = "Subiendo", N1 = "Subido", A1 = "Eliminar", E1 = "Cancelar subida", M1 = "Vista previa", D1 = "¡Lo sentimos! No hay vista previa disponible para este archivo.", V1 = "Mostrar más carpetas", L1 = "Mover a", R1 = "Esta carpeta está vacía.", z1 = "Seleccionar todo", I1 = "Vista", j1 = "Cuadrícula", O1 = "Lista", U1 = "Abrir", B1 = "Nada por aquí aún", H1 = "Nombre", K1 = "Modificado", W1 = "Tamaño", _1 = '¿Está seguro de que desea eliminar "{{fileName}}"?', Y1 = "¿Está seguro de que desea eliminar estos {{count}} elementos?", G1 = "{{percent}}% completado", q1 = "Cancelado", X1 = 'Un nombre de archivo no puede contener ninguno de los siguientes caracteres: \\ / : * ? " < > |', Z1 = 'Ya existe una carpeta llamada "{{renameFile}}" en este destino.', J1 = "Contraer panel de navegación", Q1 = "Expandir panel de navegación", e$ = "Pantalla completa", t$ = "Salir de pantalla completa", n$ = "Cambiar permisos", s$ = "Leer", o$ = "Escribir", i$ = "Ejecutar", r$ = "Propietario", a$ = "Grupo", l$ = "Otros", c$ = "Permiso", d$ = "Permisos", u$ = "Aplicar", h$ = "Comprimir", p$ = "Descomprimir", f$ = "Ruta de destino", m$ = {
  newFolder: s1,
  upload: o1,
  paste: i1,
  changeView: r1,
  refresh: a1,
  cut: l1,
  copy: c1,
  rename: d1,
  download: u1,
  delete: "Eliminar",
  moveToTrash: h1,
  itemSelected: p1,
  itemsSelected: f1,
  cancel: m1,
  clearSelection: g1,
  completed: y1,
  fileNameChangeWarning: v1,
  no: $1,
  yes: w1,
  close: x1,
  fileTypeNotAllowed: S1,
  fileAlreadyExist: b1,
  maxUploadSize: k1,
  dragFileToUpload: C1,
  chooseFile: T1,
  uploadFail: F1,
  uploading: P1,
  uploaded: N1,
  remove: A1,
  abortUpload: E1,
  preview: M1,
  previewUnavailable: D1,
  showMoreFolder: V1,
  moveTo: L1,
  folderEmpty: R1,
  selectAll: z1,
  view: I1,
  grid: j1,
  list: O1,
  open: U1,
  nothingHereYet: B1,
  name: H1,
  modified: K1,
  size: W1,
  deleteItemConfirm: _1,
  deleteItemsConfirm: Y1,
  percentDone: G1,
  canceled: q1,
  invalidFileName: X1,
  folderExists: Z1,
  collapseNavigationPane: J1,
  expandNavigationPane: Q1,
  enterFullScreen: e$,
  exitFullScreen: t$,
  chmod: n$,
  read: s$,
  write: o$,
  execute: i$,
  owner: r$,
  group: a$,
  others: l$,
  permission: c$,
  permissions: d$,
  apply: u$,
  compress: h$,
  decompress: p$,
  destinationPath: f$
}, g$ = "پوشه جدید", y$ = "بارگذاری", v$ = "الحاق", $$ = "تغییر نمایش", w$ = "بازخوانی", x$ = "برش", S$ = "کپی", b$ = "تغییر نام", k$ = "دانلود", C$ = "انتقال به زباله‌دان", T$ = "مورد انتخاب شده", F$ = "مورد انتخاب شده", P$ = "لغو", N$ = "پاک کردن انتخاب", A$ = "تکمیل شد", E$ = "اگر پسوند نام فایل را تغییر دهید، ممکن است فایل غیرقابل استفاده شود. آیا مطمئن هستید که می‌خواهید آن را تغییر دهید؟", M$ = "خیر", D$ = "بله", V$ = "بستن", L$ = "نوع فایل مجاز نیست.", R$ = "فایل از قبل موجود است.", z$ = "حداکثر اندازه بارگذاری", I$ = "فایل‌ها را برای بارگذاری بکشید", j$ = "انتخاب فایل", O$ = "بارگذاری ناموفق بود.", U$ = "در حال بارگذاری", B$ = "بارگذاری شد", H$ = "حذف", K$ = "لغو بارگذاری", W$ = "پیش‌نمایش", _$ = "متأسفیم! پیش‌نمایش برای این فایل در دسترس نیست.", Y$ = "نمایش پوشه‌های بیشتر", G$ = "انتقال به", q$ = "این پوشه خالی است.", X$ = "انتخاب همه", Z$ = "نمایش", J$ = "شبکه‌ای", Q$ = "لیستی", ew = "باز کردن", tw = "هنوز چیزی اینجا نیست", nw = "نام", sw = "تغییر یافته", ow = "اندازه", iw = 'آیا مطمئن هستید که می‌خواهید "{{fileName}}" را حذف کنید؟', rw = "آیا مطمئن هستید که می‌خواهید این {{count}} مورد را حذف کنید؟", aw = "{{percent}}% انجام شد", lw = "لغو شد", cw = 'نام فایل نمی‌تواند شامل هیچ یک از کاراکترهای زیر باشد: \\ / : * ? " < > |', dw = 'این مقصد از قبل شامل پوشه‌ای به نام "{{renameFile}}" است.', uw = "بستن پنل ناوبری", hw = "باز کردن پنل ناوبری", pw = "تمام‌صفحه", fw = "خروج از تمام‌صفحه", mw = "تغییر مجوزها", gw = "خواندن", yw = "نوشتن", vw = "اجرا", $w = "مالک", ww = "گروه", xw = "سایرین", Sw = "مجوز", bw = "مجوزها", kw = "اعمال", Cw = "فشرده‌سازی", Tw = "استخراج", Fw = "مسیر مقصد", Pw = {
  newFolder: g$,
  upload: y$,
  paste: v$,
  changeView: $$,
  refresh: w$,
  cut: x$,
  copy: S$,
  rename: b$,
  download: k$,
  delete: "حذف",
  moveToTrash: C$,
  itemSelected: T$,
  itemsSelected: F$,
  cancel: P$,
  clearSelection: N$,
  completed: A$,
  fileNameChangeWarning: E$,
  no: M$,
  yes: D$,
  close: V$,
  fileTypeNotAllowed: L$,
  fileAlreadyExist: R$,
  maxUploadSize: z$,
  dragFileToUpload: I$,
  chooseFile: j$,
  uploadFail: O$,
  uploading: U$,
  uploaded: B$,
  remove: H$,
  abortUpload: K$,
  preview: W$,
  previewUnavailable: _$,
  showMoreFolder: Y$,
  moveTo: G$,
  folderEmpty: q$,
  selectAll: X$,
  view: Z$,
  grid: J$,
  list: Q$,
  open: ew,
  nothingHereYet: tw,
  name: nw,
  modified: sw,
  size: ow,
  deleteItemConfirm: iw,
  deleteItemsConfirm: rw,
  percentDone: aw,
  canceled: lw,
  invalidFileName: cw,
  folderExists: dw,
  collapseNavigationPane: uw,
  expandNavigationPane: hw,
  enterFullScreen: pw,
  exitFullScreen: fw,
  chmod: mw,
  read: gw,
  write: yw,
  execute: vw,
  owner: $w,
  group: ww,
  others: xw,
  permission: Sw,
  permissions: bw,
  apply: kw,
  compress: Cw,
  decompress: Tw,
  destinationPath: Fw
}, Nw = "Uusi kansio", Aw = "Lataa", Ew = "Liitä", Mw = "Vaihda näkymää", Dw = "Päivitä", Vw = "Leikkaa", Lw = "Kopioi", Rw = "Nimeä uudelleen", zw = "Lataa", Iw = "Siirrä roskakoriin", jw = "kohde valittu", Ow = "kohdetta valittu", Uw = "Peruuta", Bw = "Tyhjennä valinta", Hw = "Valmis", Kw = "Jos muutat tiedostopäätettä, tiedosto ei ehkä enää toimi. Haluatko varmasti muuttaa sen?", Ww = "Ei", _w = "Kyllä", Yw = "Sulje", Gw = "Tiedostotyyppi ei sallittu.", qw = "Tiedosto on jo olemassa.", Xw = "Suurin sallittu tiedostokoko on", Zw = "Raahaa tiedostoja ladattavaksi", Jw = "Valitse tiedosto", Qw = "Lataus epäonnistui.", e2 = "Ladataan", t2 = "Ladattu", n2 = "Poista", s2 = "Keskeytä lataus", o2 = "Esikatsele", i2 = "Valitettavasti esikatselua ei ole saatavilla tälle tiedostolle.", r2 = "Näytä lisää kansioita", a2 = "Siirrä kohteeseen", l2 = "Tämä kansio on tyhjä.", c2 = "Valitse kaikki", d2 = "Näytä", u2 = "Ruudukko", h2 = "Lista", p2 = "Avaa", f2 = "Täällä ei ole vielä mitään", m2 = "Nimi", g2 = "Muokattu", y2 = "Koko", v2 = 'Haluatko varmasti poistaa tiedoston "{{fileName}}"?', $2 = "Haluatko varmasti poistaa nämä {{count}} kohdetta?", w2 = "{{percent}}% valmis", x2 = "Peruutettu", S2 = 'Tiedostonimessä ei voi olla seuraavia merkkejä: \\ / : * ? " < > |', b2 = 'Kohteessa on jo kansio nimeltä "{{renameFile}}".', k2 = "Pienennä navigointipaneeli", C2 = "Laajenna navigointipaneeli", T2 = "Koko näyttö", F2 = "Poistu koko näytöstä", P2 = "Muuta käyttöoikeuksia", N2 = "Luku", A2 = "Kirjoitus", E2 = "Suorita", M2 = "Omistaja", D2 = "Ryhmä", V2 = "Muut", L2 = "Käyttöoikeus", R2 = "Käyttöoikeudet", z2 = "Käytä", I2 = "Pakkaa", j2 = "Pura", O2 = "Kohdepolku", U2 = {
  newFolder: Nw,
  upload: Aw,
  paste: Ew,
  changeView: Mw,
  refresh: Dw,
  cut: Vw,
  copy: Lw,
  rename: Rw,
  download: zw,
  delete: "Poista",
  moveToTrash: Iw,
  itemSelected: jw,
  itemsSelected: Ow,
  cancel: Uw,
  clearSelection: Bw,
  completed: Hw,
  fileNameChangeWarning: Kw,
  no: Ww,
  yes: _w,
  close: Yw,
  fileTypeNotAllowed: Gw,
  fileAlreadyExist: qw,
  maxUploadSize: Xw,
  dragFileToUpload: Zw,
  chooseFile: Jw,
  uploadFail: Qw,
  uploading: e2,
  uploaded: t2,
  remove: n2,
  abortUpload: s2,
  preview: o2,
  previewUnavailable: i2,
  showMoreFolder: r2,
  moveTo: a2,
  folderEmpty: l2,
  selectAll: c2,
  view: d2,
  grid: u2,
  list: h2,
  open: p2,
  nothingHereYet: f2,
  name: m2,
  modified: g2,
  size: y2,
  deleteItemConfirm: v2,
  deleteItemsConfirm: $2,
  percentDone: w2,
  canceled: x2,
  invalidFileName: S2,
  folderExists: b2,
  collapseNavigationPane: k2,
  expandNavigationPane: C2,
  enterFullScreen: T2,
  exitFullScreen: F2,
  chmod: P2,
  read: N2,
  write: A2,
  execute: E2,
  owner: M2,
  group: D2,
  others: V2,
  permission: L2,
  permissions: R2,
  apply: z2,
  compress: I2,
  decompress: j2,
  destinationPath: O2
}, B2 = "Nouveau dossier", H2 = "Téléverser", K2 = "Coller", W2 = "Changer la vue", _2 = "Rafraîchir", Y2 = "Couper", G2 = "Copier", q2 = "Renommer", X2 = "Télécharger", Z2 = "Déplacer vers la corbeille", J2 = "élément sélectionné", Q2 = "éléments sélectionnés", ex = "Annuler", tx = "Effacer la sélection", nx = "Terminé", sx = "Si vous modifiez l'extension d'un fichier, celui-ci pourrait devenir inutilisable. Êtes-vous sûr de vouloir le modifier ?", ox = "Non", ix = "Oui", rx = "Fermer", ax = "Type de fichier non autorisé.", lx = "Le fichier existe déjà.", cx = "La taille maximale de téléversement est", dx = "Glissez les fichiers à téléverser", ux = "Choisir un fichier", hx = "Échec du téléversement.", px = "Téléversement en cours", fx = "Téléversé", mx = "Supprimer", gx = "Annuler le téléversement", yx = "Aperçu", vx = "Désolé ! L'aperçu n'est pas disponible pour ce fichier.", $x = "Afficher plus de dossiers", wx = "Déplacer vers", xx = "Ce dossier est vide.", Sx = "Tout sélectionner", bx = "Vue", kx = "Grille", Cx = "Liste", Tx = "Ouvrir", Fx = "Rien ici pour le moment", Px = "Nom", Nx = "Modifié", Ax = "Taille", Ex = 'Êtes-vous sûr de vouloir supprimer "{{fileName}}" ?', Mx = "Êtes-vous sûr de vouloir supprimer ces {{count}} éléments ?", Dx = "{{percent}}% terminé", Vx = "Annulé", Lx = 'Un nom de fichier ne peut pas contenir les caractères suivants : \\ / : * ? " < > |', Rx = 'Cette destination contient déjà un dossier nommé "{{renameFile}}".', zx = "Réduire le panneau de navigation", Ix = "Développer le panneau de navigation", jx = "Plein écran", Ox = "Quitter le mode plein écran", Ux = "Modifier les permissions", Bx = "Lire", Hx = "Écrire", Kx = "Exécuter", Wx = "Propriétaire", _x = "Groupe", Yx = "Autres", Gx = "Permission", qx = "Permissions", Xx = "Appliquer", Zx = "Compresser", Jx = "Décompresser", Qx = "Chemin de destination", eS = {
  newFolder: B2,
  upload: H2,
  paste: K2,
  changeView: W2,
  refresh: _2,
  cut: Y2,
  copy: G2,
  rename: q2,
  download: X2,
  delete: "Supprimer",
  moveToTrash: Z2,
  itemSelected: J2,
  itemsSelected: Q2,
  cancel: ex,
  clearSelection: tx,
  completed: nx,
  fileNameChangeWarning: sx,
  no: ox,
  yes: ix,
  close: rx,
  fileTypeNotAllowed: ax,
  fileAlreadyExist: lx,
  maxUploadSize: cx,
  dragFileToUpload: dx,
  chooseFile: ux,
  uploadFail: hx,
  uploading: px,
  uploaded: fx,
  remove: mx,
  abortUpload: gx,
  preview: yx,
  previewUnavailable: vx,
  showMoreFolder: $x,
  moveTo: wx,
  folderEmpty: xx,
  selectAll: Sx,
  view: bx,
  grid: kx,
  list: Cx,
  open: Tx,
  nothingHereYet: Fx,
  name: Px,
  modified: Nx,
  size: Ax,
  deleteItemConfirm: Ex,
  deleteItemsConfirm: Mx,
  percentDone: Dx,
  canceled: Vx,
  invalidFileName: Lx,
  folderExists: Rx,
  collapseNavigationPane: zx,
  expandNavigationPane: Ix,
  enterFullScreen: jx,
  exitFullScreen: Ox,
  chmod: Ux,
  read: Bx,
  write: Hx,
  execute: Kx,
  owner: Wx,
  group: _x,
  others: Yx,
  permission: Gx,
  permissions: qx,
  apply: Xx,
  compress: Zx,
  decompress: Jx,
  destinationPath: Qx
}, tS = "תיקייה חדשה", nS = "העלה", sS = "הדבק", oS = "שנה תצוגה", iS = "רענן", rS = "גזור", aS = "העתק", lS = "שנה שם", cS = "הורד", dS = "העבר לאשפה", uS = "פריט נבחר", hS = "פריטים נבחרו", pS = "בטל", fS = "נקה בחירה", mS = "הושלם", gS = "אם תשנה את סיומת הקובץ, הקובץ עלול להפוך לבלתי שמיש. האם אתה בטוח שברצונך לשנות זאת?", yS = "לא", vS = "כן", $S = "סגור", wS = "סוג הקובץ אינו מורשה.", xS = "הקובץ כבר קיים.", SS = "גודל העלאה מקסימלי הוא", bS = "גרור קבצים להעלאה", kS = "בחר קובץ", CS = "ההעלאה נכשלה.", TS = "מעלה...", FS = "הועלה", PS = "הסר", NS = "בטל העלאה", AS = "תצוגה מקדימה", ES = "מצטערים! אין תצוגה מקדימה זמינה לקובץ זה.", MS = "הצג תיקיות נוספות", DS = "העבר ל", VS = "התיקייה ריקה.", LS = "בחר הכל", RS = "תצוגה", zS = "רשת", IS = "רשימה", jS = "פתח", OS = "אין כאן כלום עדיין", US = "שם", BS = "שונה", HS = "גודל", KS = 'האם אתה בטוח שברצונך למחוק את "{{fileName}}"?', WS = "האם אתה בטוח שברצונך למחוק את {{count}} הפריטים האלו?", _S = "{{percent}}% הושלמו", YS = "בוטל", GS = 'שם קובץ לא יכול להכיל את התווים הבאים: \\ / : * ? " < > |', qS = 'כבר קיימת תיקייה בשם "{{renameFile}}" במיקום זה.', XS = "כווץ את לوح הניווט", ZS = "הרחב את לוח הניווט", JS = "מסך מלא", QS = "יציאה ממסך מלא", eb = "שנה הרשאות", tb = "קריאה", nb = "כתיבה", sb = "הרצה", ob = "בעלים", ib = "קבוצה", rb = "אחרים", ab = "הרשאה", lb = "הרשאות", cb = "החל", db = "לדחוס", ub = "לחלץ", hb = "נתיב יעד", pb = {
  newFolder: tS,
  upload: nS,
  paste: sS,
  changeView: oS,
  refresh: iS,
  cut: rS,
  copy: aS,
  rename: lS,
  download: cS,
  delete: "מחק",
  moveToTrash: dS,
  itemSelected: uS,
  itemsSelected: hS,
  cancel: pS,
  clearSelection: fS,
  completed: mS,
  fileNameChangeWarning: gS,
  no: yS,
  yes: vS,
  close: $S,
  fileTypeNotAllowed: wS,
  fileAlreadyExist: xS,
  maxUploadSize: SS,
  dragFileToUpload: bS,
  chooseFile: kS,
  uploadFail: CS,
  uploading: TS,
  uploaded: FS,
  remove: PS,
  abortUpload: NS,
  preview: AS,
  previewUnavailable: ES,
  showMoreFolder: MS,
  moveTo: DS,
  folderEmpty: VS,
  selectAll: LS,
  view: RS,
  grid: zS,
  list: IS,
  open: jS,
  nothingHereYet: OS,
  name: US,
  modified: BS,
  size: HS,
  deleteItemConfirm: KS,
  deleteItemsConfirm: WS,
  percentDone: _S,
  canceled: YS,
  invalidFileName: GS,
  folderExists: qS,
  collapseNavigationPane: XS,
  expandNavigationPane: ZS,
  enterFullScreen: JS,
  exitFullScreen: QS,
  chmod: eb,
  read: tb,
  write: nb,
  execute: sb,
  owner: ob,
  group: ib,
  others: rb,
  permission: ab,
  permissions: lb,
  apply: cb,
  compress: db,
  decompress: ub,
  destinationPath: hb
}, fb = "नया फ़ोल्डर", mb = "अपलोड करें", gb = "पेस्ट करें", yb = "दृश्य बदलें", vb = "रिफ्रेश करें", $b = "काटें", wb = "कॉपी करें", xb = "नाम बदलें", Sb = "डाउनलोड करें", bb = "ट्रैश में ले जाएं", kb = "आइटम चुना गया", Cb = "आइटम्स चुने गए", Tb = "रद्द करें", Fb = "चयन साफ़ करें", Pb = "पूर्ण हुआ", Nb = "यदि आप फ़ाइल नाम एक्सटेंशन बदलते हैं, तो फ़ाइल अनुपयोगी हो सकती है। क्या आप वाकई इसे बदलना चाहते हैं?", Ab = "नहीं", Eb = "हाँ", Mb = "बंद करें", Db = "फ़ाइल प्रकार की अनुमति नहीं है।", Vb = "फ़ाइल पहले से मौजूद है।", Lb = "अधिकतम अपलोड आकार है", Rb = "अपलोड करने के लिए फ़ाइलें खींचें", zb = "फ़ाइल चुनें", Ib = "अपलोड विफल रहा।", jb = "अपलोड हो रहा है", Ob = "अपलोड हो गया", Ub = "हटाएं", Bb = "अपलोड रोकें", Hb = "पूर्वावलोकन", Kb = "माफ़ कीजिए! इस फ़ाइल के लिए पूर्वावलोकन उपलब्ध नहीं है।", Wb = "और फ़ोल्डर दिखाएँ", _b = "इसमें ले जाएँ", Yb = "यह फ़ोल्डर खाली है।", Gb = "सभी का चयन करें", qb = "दृश्य", Xb = "ग्रिड", Zb = "सूची", Jb = "खोलें", Qb = "यहाँ अभी कुछ नहीं है", ek = "नाम", tk = "परिवर्तित", nk = "आकार", sk = 'क्या आप वाकई "{{fileName}}" को हटाना चाहते हैं?', ok = "क्या आप वाकई इन {{count}} आइटम्स को हटाना चाहते हैं?", ik = "{{percent}}% पूर्ण", rk = "रद्द किया गया", ak = 'फ़ाइल नाम में निम्नलिखित वर्ण नहीं हो सकते: \\ / : * ? " < > |', lk = 'इस स्थान पर "{{renameFile}}" नाम का एक फ़ोल्डर पहले से मौजूद है।', ck = "नेविगेशन पैन को संकुचित करें", dk = "नेविगेशन पैन को विस्तारित करें", uk = "पूर्ण स्क्रीन", hk = "पूर्ण स्क्रीन से बाहर निकलें", pk = "अनुमतियाँ बदलें", fk = "पढ़ें", mk = "लिखें", gk = "निष्पादित", yk = "मालिक", vk = "समूह", $k = "अन्य", wk = "अनुमति", xk = "अनुमतियाँ", Sk = "लागू करें", bk = "संकुचित करें", kk = "विस्तारित करें", Ck = "गंतव्य पथ", Tk = {
  newFolder: fb,
  upload: mb,
  paste: gb,
  changeView: yb,
  refresh: vb,
  cut: $b,
  copy: wb,
  rename: xb,
  download: Sb,
  delete: "हटाएं",
  moveToTrash: bb,
  itemSelected: kb,
  itemsSelected: Cb,
  cancel: Tb,
  clearSelection: Fb,
  completed: Pb,
  fileNameChangeWarning: Nb,
  no: Ab,
  yes: Eb,
  close: Mb,
  fileTypeNotAllowed: Db,
  fileAlreadyExist: Vb,
  maxUploadSize: Lb,
  dragFileToUpload: Rb,
  chooseFile: zb,
  uploadFail: Ib,
  uploading: jb,
  uploaded: Ob,
  remove: Ub,
  abortUpload: Bb,
  preview: Hb,
  previewUnavailable: Kb,
  showMoreFolder: Wb,
  moveTo: _b,
  folderEmpty: Yb,
  selectAll: Gb,
  view: qb,
  grid: Xb,
  list: Zb,
  open: Jb,
  nothingHereYet: Qb,
  name: ek,
  modified: tk,
  size: nk,
  deleteItemConfirm: sk,
  deleteItemsConfirm: ok,
  percentDone: ik,
  canceled: rk,
  invalidFileName: ak,
  folderExists: lk,
  collapseNavigationPane: ck,
  expandNavigationPane: dk,
  enterFullScreen: uk,
  exitFullScreen: hk,
  chmod: pk,
  read: fk,
  write: mk,
  execute: gk,
  owner: yk,
  group: vk,
  others: $k,
  permission: wk,
  permissions: xk,
  apply: Sk,
  compress: bk,
  decompress: kk,
  destinationPath: Ck
}, Fk = "Nuova cartella", Pk = "Carica", Nk = "Incolla", Ak = "Cambia vista", Ek = "Ricarica", Mk = "Taglia", Dk = "Copia", Vk = "Rinomina", Lk = "Scarica", Rk = "Sposta nel cestino", zk = "elemento selezionato", Ik = "elementi selezionati", jk = "Annulla", Ok = "Pulisci selezione", Uk = "Completato", Bk = "Se cambi l'estensione del file, potrebbe diventare inutilizzabile. Sei sicuro di volerlo fare?", Hk = "No", Kk = "Sì", Wk = "Chiudi", _k = "Tipo di file non consentito.", Yk = "Il file esiste già.", Gk = "La dimensione massima di caricamento è", qk = "Trascina i file per caricarli", Xk = "Scegli file", Zk = "Caricamento fallito.", Jk = "Caricamento in corso", Qk = "Caricato", eC = "Rimuovi", tC = "Annulla caricamento", nC = "Anteprima", sC = "Spiacenti! L'anteprima non è disponibile per questo file.", oC = "Mostra altre cartelle", iC = "Sposta in", rC = "Questa cartella è vuota.", aC = "Seleziona tutto", lC = "Vista", cC = "Griglia", dC = "Lista", uC = "Apri", hC = "Niente qui per ora", pC = "Nome", fC = "Modificato", mC = "Dimensione", gC = 'Sei sicuro di voler eliminare "{{fileName}}"?', yC = "Sei sicuro di voler eliminare questi {{count}} elementi?", vC = "{{percent}}% completato", $C = "Annullato", wC = 'Un nome di file non può contenere nessuno dei seguenti caratteri: \\ / : * ? " < > |', xC = 'Questa destinazione contiene già una cartella chiamata "{{renameFile}}".', SC = "Comprimi pannello di navigazione", bC = "Espandi pannello di navigazione", kC = "Schermo intero", CC = "Esci da schermo intero", TC = "Modifica permessi", FC = "Lettura", PC = "Scrittura", NC = "Esecuzione", AC = "Proprietario", EC = "Gruppo", MC = "Altri", DC = "Permesso", VC = "Permessi", LC = "Applica", RC = "Comprimi", zC = "Decomprimi", IC = "Percorso di destinazione", jC = {
  newFolder: Fk,
  upload: Pk,
  paste: Nk,
  changeView: Ak,
  refresh: Ek,
  cut: Mk,
  copy: Dk,
  rename: Vk,
  download: Lk,
  delete: "Elimina",
  moveToTrash: Rk,
  itemSelected: zk,
  itemsSelected: Ik,
  cancel: jk,
  clearSelection: Ok,
  completed: Uk,
  fileNameChangeWarning: Bk,
  no: Hk,
  yes: Kk,
  close: Wk,
  fileTypeNotAllowed: _k,
  fileAlreadyExist: Yk,
  maxUploadSize: Gk,
  dragFileToUpload: qk,
  chooseFile: Xk,
  uploadFail: Zk,
  uploading: Jk,
  uploaded: Qk,
  remove: eC,
  abortUpload: tC,
  preview: nC,
  previewUnavailable: sC,
  showMoreFolder: oC,
  moveTo: iC,
  folderEmpty: rC,
  selectAll: aC,
  view: lC,
  grid: cC,
  list: dC,
  open: uC,
  nothingHereYet: hC,
  name: pC,
  modified: fC,
  size: mC,
  deleteItemConfirm: gC,
  deleteItemsConfirm: yC,
  percentDone: vC,
  canceled: $C,
  invalidFileName: wC,
  folderExists: xC,
  collapseNavigationPane: SC,
  expandNavigationPane: bC,
  enterFullScreen: kC,
  exitFullScreen: CC,
  chmod: TC,
  read: FC,
  write: PC,
  execute: NC,
  owner: AC,
  group: EC,
  others: MC,
  permission: DC,
  permissions: VC,
  apply: LC,
  compress: RC,
  decompress: zC,
  destinationPath: IC
}, OC = "新しいフォルダー", UC = "アップロード", BC = "貼り付け", HC = "ビューを変更", KC = "更新", WC = "切り取り", _C = "コピー", YC = "名前変更", GC = "ダウンロード", qC = "ゴミ箱に移動", XC = "アイテムが選択されました", ZC = "{{count}} アイテムが選択されました", JC = "キャンセル", QC = "選択をクリア", eT = "完了", tT = "ファイル拡張子を変更すると、ファイルが使えなくなる場合があります。本当に変更しますか？", nT = "いいえ", sT = "はい", oT = "閉じる", iT = "ファイルタイプは許可されていません。", rT = "ファイルはすでに存在します。", aT = "最大アップロードサイズは", lT = "ファイルをドラッグしてアップロード", cT = "ファイルを選択", dT = "アップロード失敗。", uT = "アップロード中", hT = "アップロード済み", pT = "削除", fT = "アップロード中止", mT = "プレビュー", gT = "申し訳ありません！このファイルのプレビューは利用できません。", yT = "さらにフォルダーを表示", vT = "移動先", $T = "このフォルダーは空です。", wT = "すべて選択", xT = "ビュー", ST = "グリッド", bT = "リスト", kT = "開く", CT = "まだ何もありません", TT = "名前", FT = "修正日", PT = "サイズ", NT = '"{{fileName}}" を削除してもよろしいですか？', AT = "{{count}} 件のアイテムを削除してもよろしいですか？", ET = "{{percent}}% 完了", MT = "キャンセルしました", DT = 'ファイル名には以下の文字を含めることはできません：\\ / : * ? " < > |', VT = 'この宛先には "{{renameFile}}" という名前のフォルダーがすでに存在します。', LT = "ナビゲーションペインを折りたたむ", RT = "ナビゲーションペインを展開", zT = "全画面表示", IT = "全画面表示を終了", jT = "権限を変更", OT = "読み取り", UT = "書き込み", BT = "実行", HT = "所有者", KT = "グループ", WT = "その他", _T = "権限", YT = "権限", GT = "適用", qT = "圧縮", XT = "解凍", ZT = "転送先パス", JT = {
  newFolder: OC,
  upload: UC,
  paste: BC,
  changeView: HC,
  refresh: KC,
  cut: WC,
  copy: _C,
  rename: YC,
  download: GC,
  delete: "削除",
  moveToTrash: qC,
  itemSelected: XC,
  itemsSelected: ZC,
  cancel: JC,
  clearSelection: QC,
  completed: eT,
  fileNameChangeWarning: tT,
  no: nT,
  yes: sT,
  close: oT,
  fileTypeNotAllowed: iT,
  fileAlreadyExist: rT,
  maxUploadSize: aT,
  dragFileToUpload: lT,
  chooseFile: cT,
  uploadFail: dT,
  uploading: uT,
  uploaded: hT,
  remove: pT,
  abortUpload: fT,
  preview: mT,
  previewUnavailable: gT,
  showMoreFolder: yT,
  moveTo: vT,
  folderEmpty: $T,
  selectAll: wT,
  view: xT,
  grid: ST,
  list: bT,
  open: kT,
  nothingHereYet: CT,
  name: TT,
  modified: FT,
  size: PT,
  deleteItemConfirm: NT,
  deleteItemsConfirm: AT,
  percentDone: ET,
  canceled: MT,
  invalidFileName: DT,
  folderExists: VT,
  collapseNavigationPane: LT,
  expandNavigationPane: RT,
  enterFullScreen: zT,
  exitFullScreen: IT,
  chmod: jT,
  read: OT,
  write: UT,
  execute: BT,
  owner: HT,
  group: KT,
  others: WT,
  permission: _T,
  permissions: YT,
  apply: GT,
  compress: qT,
  decompress: XT,
  destinationPath: ZT
}, QT = "새 폴더", eF = "업로드", tF = "붙여넣기", nF = "보기 변경", sF = "새로 고침", oF = "잘라내기", iF = "복사", rF = "이름 바꾸기", aF = "다운로드", lF = "휴지통으로 이동", cF = "항목 선택됨", dF = "개 항목 선택됨", uF = "취소", hF = "선택 지우기", pF = "완료됨", fF = "파일 확장자를 변경하면 사용할 수 없게 될 수 있습니다. 정말로 변경하시겠습니까?", mF = "아니오", gF = "예", yF = "닫기", vF = "허용되지 않는 파일 형식입니다.", $F = "파일이 이미 존재합니다.", wF = "최대 업로드 크기", xF = "업로드하려면 파일을 끌어오세요", SF = "파일 선택", bF = "업로드 실패", kF = "업로드 중", CF = "업로드 완료", TF = "제거", FF = "업로드 중단", PF = "미리보기", NF = "죄송합니다! 이 파일은 미리보기를 제공하지 않습니다.", AF = "더 많은 폴더 보기", EF = "이동", MF = "이 폴더는 비어 있습니다.", DF = "전체 선택", VF = "보기", LF = "그리드", RF = "목록", zF = "열기", IF = "아직 아무것도 없습니다", jF = "이름", OF = "수정됨", UF = "크기", BF = '"{{fileName}}" 파일을 삭제하시겠습니까?', HF = "{{count}}개의 항목을 삭제하시겠습니까?", KF = "{{percent}}% 완료", WF = "취소됨", _F = '파일 이름에는 다음 문자를 사용할 수 없습니다: \\ / : * ? " < > |', YF = '해당 위치에 "{{renameFile}}" 폴더가 이미 있습니다.', GF = "탐색 창 축소", qF = "탐색 창 확장", XF = "전체 화면", ZF = "전체 화면 종료", JF = "권한 변경", QF = "읽기", eP = "쓰기", tP = "실행", nP = "소유자", sP = "그룹", oP = "기타", iP = "권한", rP = "권한", aP = "적용", lP = "압축", cP = "압축 풀기", dP = "대상 경로", uP = {
  newFolder: QT,
  upload: eF,
  paste: tF,
  changeView: nF,
  refresh: sF,
  cut: oF,
  copy: iF,
  rename: rF,
  download: aF,
  delete: "삭제",
  moveToTrash: lF,
  itemSelected: cF,
  itemsSelected: dF,
  cancel: uF,
  clearSelection: hF,
  completed: pF,
  fileNameChangeWarning: fF,
  no: mF,
  yes: gF,
  close: yF,
  fileTypeNotAllowed: vF,
  fileAlreadyExist: $F,
  maxUploadSize: wF,
  dragFileToUpload: xF,
  chooseFile: SF,
  uploadFail: bF,
  uploading: kF,
  uploaded: CF,
  remove: TF,
  abortUpload: FF,
  preview: PF,
  previewUnavailable: NF,
  showMoreFolder: AF,
  moveTo: EF,
  folderEmpty: MF,
  selectAll: DF,
  view: VF,
  grid: LF,
  list: RF,
  open: zF,
  nothingHereYet: IF,
  name: jF,
  modified: OF,
  size: UF,
  deleteItemConfirm: BF,
  deleteItemsConfirm: HF,
  percentDone: KF,
  canceled: WF,
  invalidFileName: _F,
  folderExists: YF,
  collapseNavigationPane: GF,
  expandNavigationPane: qF,
  enterFullScreen: XF,
  exitFullScreen: ZF,
  chmod: JF,
  read: QF,
  write: eP,
  execute: tP,
  owner: nP,
  group: sP,
  others: oP,
  permission: iP,
  permissions: rP,
  apply: aP,
  compress: lP,
  decompress: cP,
  destinationPath: dP
}, hP = "Ny mappe", pP = "Last opp", fP = "Lim inn", mP = "Bytt visning", gP = "Oppdater", yP = "Klipp ut", vP = "Kopier", $P = "Gi nytt navn", wP = "Last ned", xP = "Flytt til papirkurven", SP = "element valgt", bP = "elementer valgt", kP = "Avbryt", CP = "Fjern utvalg", TP = "Fullført", FP = "Hvis du endrer en filendelse, kan filen bli ubrukelig. Er du sikker på at du vil endre den?", PP = "Nei", NP = "Ja", AP = "Lukk", EP = "Filtypen er ikke tillatt.", MP = "Filen finnes allerede.", DP = "Maksimal opplastingsstørrelse er", VP = "Dra filer for å laste opp", LP = "Velg fil", RP = "Opplasting mislyktes.", zP = "Laster opp", IP = "Lastet opp", jP = "Fjern", OP = "Avbryt opplasting", UP = "Forhåndsvis", BP = "Beklager! Forhåndsvisning er ikke tilgjengelig for denne filen.", HP = "Vis flere mapper", KP = "Flytt til", WP = "Denne mappen er tom.", _P = "Velg alle", YP = "Vis", GP = "Rutenett", qP = "Liste", XP = "Åpne", ZP = "Ingenting her ennå", JP = "Navn", QP = "Endret", e5 = "Størrelse", t5 = "Er du sikker på at du vil slette «{{fileName}}»?", n5 = "Er du sikker på at du vil slette disse {{count}} elementene?", s5 = "{{percent}}% ferdig", o5 = "Avbrutt", i5 = 'Et filnavn kan ikke inneholde noen av følgende tegn: \\ / : * ? " < > |', r5 = "Denne destinasjonen inneholder allerede en mappe med navnet «{{renameFile}}».", a5 = "Skjul navigasjonsrute", l5 = "Utvid navigasjonsrute", c5 = "Fullskjerm", d5 = "Avslutt fullskjerm", u5 = "Endre tillatelser", h5 = "Les", p5 = "Skriv", f5 = "Kjør", m5 = "Eier", g5 = "Gruppe", y5 = "Andre", v5 = "Tillatelse", $5 = "Tillatelser", w5 = "Bruk", x5 = "Komprimer", S5 = "Dekomprimer", b5 = "Destinasjonssti", k5 = {
  newFolder: hP,
  upload: pP,
  paste: fP,
  changeView: mP,
  refresh: gP,
  cut: yP,
  copy: vP,
  rename: $P,
  download: wP,
  delete: "Slett",
  moveToTrash: xP,
  itemSelected: SP,
  itemsSelected: bP,
  cancel: kP,
  clearSelection: CP,
  completed: TP,
  fileNameChangeWarning: FP,
  no: PP,
  yes: NP,
  close: AP,
  fileTypeNotAllowed: EP,
  fileAlreadyExist: MP,
  maxUploadSize: DP,
  dragFileToUpload: VP,
  chooseFile: LP,
  uploadFail: RP,
  uploading: zP,
  uploaded: IP,
  remove: jP,
  abortUpload: OP,
  preview: UP,
  previewUnavailable: BP,
  showMoreFolder: HP,
  moveTo: KP,
  folderEmpty: WP,
  selectAll: _P,
  view: YP,
  grid: GP,
  list: qP,
  open: XP,
  nothingHereYet: ZP,
  name: JP,
  modified: QP,
  size: e5,
  deleteItemConfirm: t5,
  deleteItemsConfirm: n5,
  percentDone: s5,
  canceled: o5,
  invalidFileName: i5,
  folderExists: r5,
  collapseNavigationPane: a5,
  expandNavigationPane: l5,
  enterFullScreen: c5,
  exitFullScreen: d5,
  chmod: u5,
  read: h5,
  write: p5,
  execute: f5,
  owner: m5,
  group: g5,
  others: y5,
  permission: v5,
  permissions: $5,
  apply: w5,
  compress: x5,
  decompress: S5,
  destinationPath: b5
}, C5 = "Nova pasta", T5 = "Carregar", F5 = "Colar", P5 = "Alterar visualização", N5 = "Atualizar", A5 = "Cortar", E5 = "Copiar", M5 = "Renomear", D5 = "Baixar", V5 = "Mover para a lixeira", L5 = "item selecionado", R5 = "itens selecionados", z5 = "Cancelar", I5 = "Limpar seleção", j5 = "Concluído", O5 = "Se você alterar a extensão do arquivo, ele pode se tornar inutilizável. Tem certeza de que deseja fazer isso?", U5 = "Não", B5 = "Sim", H5 = "Fechar", K5 = "Tipo de arquivo não permitido.", W5 = "Arquivo já existe.", _5 = "Tamanho máximo de upload é", Y5 = "Arraste os arquivos para carregar", G5 = "Escolher arquivo", q5 = "Falha no upload.", X5 = "Carregando", Z5 = "Carregado", J5 = "Remover", Q5 = "Abortar upload", e4 = "Visualizar", t4 = "Desculpe! Não há visualização disponível para este arquivo.", n4 = "Mostrar mais pastas", s4 = "Mover para", o4 = "Esta pasta está vazia.", i4 = "Selecionar tudo", r4 = "Visualização", a4 = "Grade", l4 = "Lista", c4 = "Abrir", d4 = "Nada aqui ainda", u4 = "Nome", h4 = "Modificado", p4 = "Tamanho", f4 = 'Tem certeza de que deseja excluir "{{fileName}}"?', m4 = "Tem certeza de que deseja excluir esses {{count}} itens?", g4 = "{{percent}}% concluído", y4 = "Cancelado", v4 = 'Um nome de arquivo não pode conter nenhum dos seguintes caracteres: \\ / : * ? " < > |', $4 = 'Já existe uma pasta com o nome "{{renameFile}}" neste local.', w4 = "Recolher painel de navegação", x4 = "Expandir painel de navegação", S4 = "Tela cheia", b4 = "Sair da tela cheia", k4 = "Alterar permissões", C4 = "Leitura", T4 = "Escrita", F4 = "Execução", P4 = "Proprietário", N4 = "Grupo", A4 = "Outros", E4 = "Permissão", M4 = "Permissões", D4 = "Aplicar", V4 = "Comprimir", L4 = "Descomprimir", R4 = "Caminho de destino", z4 = {
  newFolder: C5,
  upload: T5,
  paste: F5,
  changeView: P5,
  refresh: N5,
  cut: A5,
  copy: E5,
  rename: M5,
  download: D5,
  delete: "Excluir",
  moveToTrash: V5,
  itemSelected: L5,
  itemsSelected: R5,
  cancel: z5,
  clearSelection: I5,
  completed: j5,
  fileNameChangeWarning: O5,
  no: U5,
  yes: B5,
  close: H5,
  fileTypeNotAllowed: K5,
  fileAlreadyExist: W5,
  maxUploadSize: _5,
  dragFileToUpload: Y5,
  chooseFile: G5,
  uploadFail: q5,
  uploading: X5,
  uploaded: Z5,
  remove: J5,
  abortUpload: Q5,
  preview: e4,
  previewUnavailable: t4,
  showMoreFolder: n4,
  moveTo: s4,
  folderEmpty: o4,
  selectAll: i4,
  view: r4,
  grid: a4,
  list: l4,
  open: c4,
  nothingHereYet: d4,
  name: u4,
  modified: h4,
  size: p4,
  deleteItemConfirm: f4,
  deleteItemsConfirm: m4,
  percentDone: g4,
  canceled: y4,
  invalidFileName: v4,
  folderExists: $4,
  collapseNavigationPane: w4,
  expandNavigationPane: x4,
  enterFullScreen: S4,
  exitFullScreen: b4,
  chmod: k4,
  read: C4,
  write: T4,
  execute: F4,
  owner: P4,
  group: N4,
  others: A4,
  permission: E4,
  permissions: M4,
  apply: D4,
  compress: V4,
  decompress: L4,
  destinationPath: R4
}, I4 = "Nova pasta", j4 = "Carregar", O4 = "Colar", U4 = "Mudar vista", B4 = "Atualizar", H4 = "Cortar", K4 = "Copiar", W4 = "Renomear", _4 = "Transferir", Y4 = "Mover para o lixo", G4 = "item selecionado", q4 = "itens selecionados", X4 = "Cancelar", Z4 = "Limpar seleção", J4 = "Concluído", Q4 = "Se alterar a extensão de um ficheiro, este pode deixar de funcionar corretamente. Tem a certeza de que deseja alterá-la?", e8 = "Não", t8 = "Sim", n8 = "Fechar", s8 = "Tipo de ficheiro não permitido.", o8 = "O ficheiro já existe.", i8 = "O tamanho máximo de carregamento é", r8 = "Arraste os ficheiros para carregar", a8 = "Escolher ficheiro", l8 = "Falha no carregamento.", c8 = "A carregar", d8 = "Carregado", u8 = "Remover", h8 = "Cancelar carregamento", p8 = "Pré-visualizar", f8 = "Lamentamos! A pré-visualização não está disponível para este ficheiro.", m8 = "Mostrar mais pastas", g8 = "Mover para", y8 = "Esta pasta está vazia.", v8 = "Selecionar tudo", $8 = "Vista", w8 = "Grelha", x8 = "Lista", S8 = "Abrir", b8 = "Ainda não há nada aqui", k8 = "Nome", C8 = "Modificado", T8 = "Tamanho", F8 = 'Tem a certeza de que deseja eliminar "{{fileName}}"?', P8 = "Tem a certeza de que deseja eliminar estes {{count}} itens?", N8 = "{{percent}}% concluído", A8 = "Cancelado", E8 = 'O nome do ficheiro não pode conter nenhum dos seguintes caracteres: \\ / : * ? " < > |', M8 = 'O destino já contém uma pasta chamada "{{renameFile}}".', D8 = "Recolher painel de navegação", V8 = "Expandir painel de navegação", L8 = "Ecrã inteiro", R8 = "Sair do ecrã inteiro", z8 = "Alterar permissões", I8 = "Leitura", j8 = "Escrita", O8 = "Execução", U8 = "Proprietário", B8 = "Grupo", H8 = "Outros", K8 = "Permissão", W8 = "Permissões", _8 = "Aplicar", Y8 = "Comprimir", G8 = "Descomprimir", q8 = "Caminho de destino", X8 = {
  newFolder: I4,
  upload: j4,
  paste: O4,
  changeView: U4,
  refresh: B4,
  cut: H4,
  copy: K4,
  rename: W4,
  download: _4,
  delete: "Eliminar",
  moveToTrash: Y4,
  itemSelected: G4,
  itemsSelected: q4,
  cancel: X4,
  clearSelection: Z4,
  completed: J4,
  fileNameChangeWarning: Q4,
  no: e8,
  yes: t8,
  close: n8,
  fileTypeNotAllowed: s8,
  fileAlreadyExist: o8,
  maxUploadSize: i8,
  dragFileToUpload: r8,
  chooseFile: a8,
  uploadFail: l8,
  uploading: c8,
  uploaded: d8,
  remove: u8,
  abortUpload: h8,
  preview: p8,
  previewUnavailable: f8,
  showMoreFolder: m8,
  moveTo: g8,
  folderEmpty: y8,
  selectAll: v8,
  view: $8,
  grid: w8,
  list: x8,
  open: S8,
  nothingHereYet: b8,
  name: k8,
  modified: C8,
  size: T8,
  deleteItemConfirm: F8,
  deleteItemsConfirm: P8,
  percentDone: N8,
  canceled: A8,
  invalidFileName: E8,
  folderExists: M8,
  collapseNavigationPane: D8,
  expandNavigationPane: V8,
  enterFullScreen: L8,
  exitFullScreen: R8,
  chmod: z8,
  read: I8,
  write: j8,
  execute: O8,
  owner: U8,
  group: B8,
  others: H8,
  permission: K8,
  permissions: W8,
  apply: _8,
  compress: Y8,
  decompress: G8,
  destinationPath: q8
}, Z8 = "Новая папка", J8 = "Загрузить", Q8 = "Вставить", eN = "Изменить вид", tN = "Обновить", nN = "Вырезать", sN = "Копировать", oN = "Переименовать", iN = "Скачать", rN = "Переместить в корзину", aN = "выбран элемент", lN = "выбрано {{count}} элементов", cN = "Отменить", dN = "Очистить выбор", uN = "Завершено", hN = "Если вы измените расширение файла, файл может стать неисправным. Вы уверены, что хотите изменить его?", pN = "Нет", fN = "Да", mN = "Закрыть", gN = "Тип файла не разрешен.", yN = "Файл уже существует.", vN = "Максимальный размер загрузки:", $N = "Перетащите файлы для загрузки", wN = "Выбрать файл", xN = "Загрузка не удалась.", SN = "Загрузка", bN = "Загружено", kN = "Удалить", CN = "Прервать загрузку", TN = "Предпросмотр", FN = "Извините! Предпросмотр для этого файла недоступен.", PN = "Показать больше папок", NN = "Переместить в", AN = "Эта папка пуста.", EN = "Выбрать все", MN = "Вид", DN = "Сетка", VN = "Список", LN = "Открыть", RN = "Здесь еще ничего нет", zN = "Имя", IN = "Изменено", jN = "Размер", ON = 'Вы уверены, что хотите удалить "{{fileName}}"?', UN = "Вы уверены, что хотите удалить эти {{count}} элементы?", BN = "{{percent}}% завершено", HN = "Отменено", KN = 'Имя файла не может содержать следующие символы: \\ / : * ? " < > |', WN = 'В этом местоположении уже существует папка с именем "{{renameFile}}".', _N = "Свернуть панель навигации", YN = "Развернуть панель навигации", GN = "Полноэкранный режим", qN = "Выйти из полноэкранного режима", XN = "Изменить права доступа", ZN = "Чтение", JN = "Запись", QN = "Выполнение", e3 = "Владелец", t3 = "Группа", n3 = "Другие", s3 = "Право доступа", o3 = "Права доступа", i3 = "Применить", r3 = "Сжать", a3 = "Распаковать", l3 = "Путь назначения", c3 = {
  newFolder: Z8,
  upload: J8,
  paste: Q8,
  changeView: eN,
  refresh: tN,
  cut: nN,
  copy: sN,
  rename: oN,
  download: iN,
  delete: "Удалить",
  moveToTrash: rN,
  itemSelected: aN,
  itemsSelected: lN,
  cancel: cN,
  clearSelection: dN,
  completed: uN,
  fileNameChangeWarning: hN,
  no: pN,
  yes: fN,
  close: mN,
  fileTypeNotAllowed: gN,
  fileAlreadyExist: yN,
  maxUploadSize: vN,
  dragFileToUpload: $N,
  chooseFile: wN,
  uploadFail: xN,
  uploading: SN,
  uploaded: bN,
  remove: kN,
  abortUpload: CN,
  preview: TN,
  previewUnavailable: FN,
  showMoreFolder: PN,
  moveTo: NN,
  folderEmpty: AN,
  selectAll: EN,
  view: MN,
  grid: DN,
  list: VN,
  open: LN,
  nothingHereYet: RN,
  name: zN,
  modified: IN,
  size: jN,
  deleteItemConfirm: ON,
  deleteItemsConfirm: UN,
  percentDone: BN,
  canceled: HN,
  invalidFileName: KN,
  folderExists: WN,
  collapseNavigationPane: _N,
  expandNavigationPane: YN,
  enterFullScreen: GN,
  exitFullScreen: qN,
  chmod: XN,
  read: ZN,
  write: JN,
  execute: QN,
  owner: e3,
  group: t3,
  others: n3,
  permission: s3,
  permissions: o3,
  apply: i3,
  compress: r3,
  decompress: a3,
  destinationPath: l3
}, d3 = "Ny mapp", u3 = "Ladda upp", h3 = "Klistra in", p3 = "Byt vy", f3 = "Uppdatera", m3 = "Klipp ut", g3 = "Kopiera", y3 = "Byt namn", v3 = "Ladda ner", $3 = "Flytta till papperskorgen", w3 = "post vald", x3 = "poster valda", S3 = "Avbryt", b3 = "Rensa markering", k3 = "Färdig", C3 = "Om du ändrar filändelsen kan filen bli oanvändbar. Är du säker på att du vill ändra den?", T3 = "Nej", F3 = "Ja", P3 = "Stäng", N3 = "Filtypen är inte tillåten.", A3 = "Filen finns redan.", E3 = "Maximal uppladdningsstorlek är", M3 = "Dra filer hit för uppladdning", D3 = "Välj fil", V3 = "Uppladdning misslyckades.", L3 = "Laddar upp", R3 = "Uppladdad", z3 = "Ta bort", I3 = "Avbryt uppladdning", j3 = "Förhandsgranska", O3 = "Förhandsgranskning är inte tillgänglig för denna fil.", U3 = "Visa fler mappar", B3 = "Flytta till", H3 = "Den här mappen är tom.", K3 = "Markera allt", W3 = "Visa", _3 = "Rutnät", Y3 = "Lista", G3 = "Öppna", q3 = "Inget här än", X3 = "Namn", Z3 = "Ändrad", J3 = "Storlek", Q3 = 'Vill du verkligen radera "{{fileName}}"?', eA = "Vill du verkligen radera dessa {{count}} poster?", tA = "{{percent}}% klar", nA = "Avbruten", sA = 'Ett filnamn får inte innehålla något av följande tecken: \\ / : * ? " < > |', oA = 'Den här platsen innehåller redan en mapp med namnet "{{renameFile}}".', iA = "Dölj navigationsfönster", rA = "Visa navigationsfönster", aA = "Helskärm", lA = "Avsluta helskärm", cA = "Ändra behörigheter", dA = "Läs", uA = "Skriv", hA = "Kör", pA = "Ägare", fA = "Grupp", mA = "Andra", gA = "Behörighet", yA = "Behörigheter", vA = "Tillämpa", $A = "Komprimera", wA = "Extrahera", xA = "Målsökväg", SA = {
  newFolder: d3,
  upload: u3,
  paste: h3,
  changeView: p3,
  refresh: f3,
  cut: m3,
  copy: g3,
  rename: y3,
  download: v3,
  delete: "Radera",
  moveToTrash: $3,
  itemSelected: w3,
  itemsSelected: x3,
  cancel: S3,
  clearSelection: b3,
  completed: k3,
  fileNameChangeWarning: C3,
  no: T3,
  yes: F3,
  close: P3,
  fileTypeNotAllowed: N3,
  fileAlreadyExist: A3,
  maxUploadSize: E3,
  dragFileToUpload: M3,
  chooseFile: D3,
  uploadFail: V3,
  uploading: L3,
  uploaded: R3,
  remove: z3,
  abortUpload: I3,
  preview: j3,
  previewUnavailable: O3,
  showMoreFolder: U3,
  moveTo: B3,
  folderEmpty: H3,
  selectAll: K3,
  view: W3,
  grid: _3,
  list: Y3,
  open: G3,
  nothingHereYet: q3,
  name: X3,
  modified: Z3,
  size: J3,
  deleteItemConfirm: Q3,
  deleteItemsConfirm: eA,
  percentDone: tA,
  canceled: nA,
  invalidFileName: sA,
  folderExists: oA,
  collapseNavigationPane: iA,
  expandNavigationPane: rA,
  enterFullScreen: aA,
  exitFullScreen: lA,
  chmod: cA,
  read: dA,
  write: uA,
  execute: hA,
  owner: pA,
  group: fA,
  others: mA,
  permission: gA,
  permissions: yA,
  apply: vA,
  compress: $A,
  decompress: wA,
  destinationPath: xA
}, bA = "Yeni Klasör", kA = "Dosya Yükle", CA = "Yapıştır", TA = "Görünümü Değiştir", FA = "Yenile", PA = "Kes", NA = "Kopyala", AA = "Yeniden İsimlendir", EA = "İndir", MA = "Çöp kutusuna taşı", DA = "öğe seçildi", VA = "seçilen öğeler", LA = "İptal", RA = "Seçimi Temizle", zA = "Tamamlandı", IA = "Dosya adı aşağıdaki karakterlerden hiçbirini içeremez:", jA = "Bir dosya adı uzantısını değiştirirseniz, dosya kullanılamaz hale gelebilir. Bunu değiştirmek istediğinizden emin misiniz?", OA = "Hayır", UA = "Evet", BA = "Kapalı", HA = "Dosya türüne izin verilmiyor.", KA = "Dosya zaten mevcut.", WA = "Maksimum yükleme boyutu", _A = "Yüklemek için dosyaları sürükleyin", YA = "Dosya Seç", GA = "Yükleme hatası.", qA = "Yükleniyor", XA = "Yüklendi", ZA = "Kaldır", JA = "Yüklemeyi İptal Et", QA = "Görünüm", eE = "Üzgünüz! Bu dosya için önizleme mevcut değil.", tE = "Daha fazla klasör göster", nE = "Burya Taşı", sE = "Bu klasör boş.", oE = "Hepsini Seç", iE = "Görünüm", rE = "Izgara", aE = "Liste", lE = "Aç", cE = "Henüz hiçbir şey yok", dE = "Ad", uE = "Değiştirilme Tarihi", hE = "Boyut", pE = '"{{fileName}}" dosyasını silmek istediğinizden emin misiniz?', fE = "{{count}} öğeyi silmek istediğinizden emin misiniz?", mE = "%{{percent}} tamamlandı", gE = "İptal edildi", yE = 'Bir dosya adı aşağıdaki karakterlerden hiçbirini içeremez: \\ / : * ? " < > |', vE = 'Bu konumda "{{renameFile}}" adında bir klasör zaten var.', $E = "Gezinti Panelini Daralt", wE = "Gezinti Panelini Genişlet", xE = "Tam ekran", SE = "Tam ekrandan çık", bE = "İzinleri değiştir", kE = "Okuma", CE = "Yazma", TE = "Çalıştırma", FE = "Sahip", PE = "Grup", NE = "Diğerleri", AE = "İzin", EE = "İzinler", ME = "Uygula", DE = "Sıkıştır", VE = "Dışarı Aktar", LE = "Hedef Yol", RE = {
  newFolder: bA,
  upload: kA,
  paste: CA,
  changeView: TA,
  refresh: FA,
  cut: PA,
  copy: NA,
  rename: AA,
  download: EA,
  delete: "Sil",
  moveToTrash: MA,
  itemSelected: DA,
  itemsSelected: VA,
  cancel: LA,
  clearSelection: RA,
  completed: zA,
  folderErrorMessage: IA,
  fileNameChangeWarning: jA,
  no: OA,
  yes: UA,
  close: BA,
  fileTypeNotAllowed: HA,
  fileAlreadyExist: KA,
  maxUploadSize: WA,
  dragFileToUpload: _A,
  chooseFile: YA,
  uploadFail: GA,
  uploading: qA,
  uploaded: XA,
  remove: ZA,
  abortUpload: JA,
  preview: QA,
  previewUnavailable: eE,
  showMoreFolder: tE,
  moveTo: nE,
  folderEmpty: sE,
  selectAll: oE,
  view: iE,
  grid: rE,
  list: aE,
  open: lE,
  nothingHereYet: cE,
  name: dE,
  modified: uE,
  size: hE,
  deleteItemConfirm: pE,
  deleteItemsConfirm: fE,
  percentDone: mE,
  canceled: gE,
  invalidFileName: yE,
  folderExists: vE,
  collapseNavigationPane: $E,
  expandNavigationPane: wE,
  enterFullScreen: xE,
  exitFullScreen: SE,
  chmod: bE,
  read: kE,
  write: CE,
  execute: TE,
  owner: FE,
  group: PE,
  others: NE,
  permission: AE,
  permissions: EE,
  apply: ME,
  compress: DE,
  decompress: VE,
  destinationPath: LE
}, zE = "Нова папка", IE = "Завантажити", jE = "Вставити", OE = "Змінити вигляд", UE = "Оновити", BE = "Вирізати", HE = "Копіювати", KE = "Перейменувати", WE = "Завантажити", _E = "Перемістити в кошик", YE = "вибраний елемент", GE = "вибрані елементи", qE = "Скасувати", XE = "Очистити вибір", ZE = "Завершено", JE = "Якщо ви зміните розширення файлу, він може стати непридатним для використання. Ви впевнені, що хочете змінити його?", QE = "Ні", eM = "Так", tM = "Закрити", nM = "Тип файлу не дозволено.", sM = "Файл уже існує.", oM = "Максимальний розмір завантаження —", iM = "Перетягніть файли для завантаження", rM = "Вибрати файл", aM = "Помилка завантаження.", lM = "Завантаження", cM = "Завантажено", dM = "Видалити", uM = "Скасувати завантаження", hM = "Попередній перегляд", pM = "На жаль! Попередній перегляд для цього файлу недоступний.", fM = "Показати більше папок", mM = "Перемістити до", gM = "Ця папка порожня.", yM = "Вибрати все", vM = "Вигляд", $M = "Сітка", wM = "Список", xM = "Відкрити", SM = "Тут ще нічого немає", bM = "Назва", kM = "Змінено", CM = "Розмір", TM = 'Ви впевнені, що хочете видалити "{{fileName}}"?', FM = "Ви впевнені, що хочете видалити ці {{count}} елементи?", PM = "{{percent}}% завершено", NM = "Скасовано", AM = `Ім'я файлу не може містити такі символи: \\ / : * ? " < > |`, EM = 'У цьому місці вже існує папка з назвою "{{renameFile}}".', MM = "Згорнути панель навігації", DM = "Розгорнути панель навігації", VM = "Повний екран", LM = "Вийти з повного екрана", RM = "Змінити права доступу", zM = "Читання", IM = "Запис", jM = "Виконання", OM = "Власник", UM = "Група", BM = "Інші", HM = "Право доступу", KM = "Права доступу", WM = "Застосувати", _M = "Стиснути", YM = "Розархівувати", GM = "Шлях призначення", qM = {
  newFolder: zE,
  upload: IE,
  paste: jE,
  changeView: OE,
  refresh: UE,
  cut: BE,
  copy: HE,
  rename: KE,
  download: WE,
  delete: "Видалити",
  moveToTrash: _E,
  itemSelected: YE,
  itemsSelected: GE,
  cancel: qE,
  clearSelection: XE,
  completed: ZE,
  fileNameChangeWarning: JE,
  no: QE,
  yes: eM,
  close: tM,
  fileTypeNotAllowed: nM,
  fileAlreadyExist: sM,
  maxUploadSize: oM,
  dragFileToUpload: iM,
  chooseFile: rM,
  uploadFail: aM,
  uploading: lM,
  uploaded: cM,
  remove: dM,
  abortUpload: uM,
  preview: hM,
  previewUnavailable: pM,
  showMoreFolder: fM,
  moveTo: mM,
  folderEmpty: gM,
  selectAll: yM,
  view: vM,
  grid: $M,
  list: wM,
  open: xM,
  nothingHereYet: SM,
  name: bM,
  modified: kM,
  size: CM,
  deleteItemConfirm: TM,
  deleteItemsConfirm: FM,
  percentDone: PM,
  canceled: NM,
  invalidFileName: AM,
  folderExists: EM,
  collapseNavigationPane: MM,
  expandNavigationPane: DM,
  enterFullScreen: VM,
  exitFullScreen: LM,
  chmod: RM,
  read: zM,
  write: IM,
  execute: jM,
  owner: OM,
  group: UM,
  others: BM,
  permission: HM,
  permissions: KM,
  apply: WM,
  compress: _M,
  decompress: YM,
  destinationPath: GM
}, XM = "نیا فولڈر", ZM = "اپ لوڈ کریں", JM = "چسپاں کریں", QM = "دیکھنے کا طریقہ تبدیل کریں", e6 = "تازہ کریں", t6 = "کٹ کریں", n6 = "کاپی کریں", s6 = "نام تبدیل کریں", o6 = "ڈاؤن لوڈ کریں", i6 = "کوڑے دان میں منتقل کریں", r6 = "آئٹم منتخب کیا گیا", a6 = "{{count}} آئٹمز منتخب کی گئیں", l6 = "منسوخ کریں", c6 = "انتخاب صاف کریں", d6 = "مکمل ہوا", u6 = "اگر آپ فائل کا ایکسٹینشن تبدیل کرتے ہیں، تو فائل ناقابل استعمال ہو سکتی ہے۔ کیا آپ واقعی اسے تبدیل کرنا چاہتے ہیں؟", h6 = "نہیں", p6 = "ہاں", f6 = "بند کریں", m6 = "فائل کی قسم کی اجازت نہیں ہے۔", g6 = "فائل پہلے سے موجود ہے۔", y6 = "زیادہ سے زیادہ اپ لوڈ سائز ہے", v6 = "اپ لوڈ کرنے کے لیے فائلز گھسیٹیں", $6 = "فائل منتخب کریں", w6 = "اپ لوڈ میں ناکامی۔", x6 = "اپ لوڈ ہو رہا ہے", S6 = "اپ لوڈ ہو گیا", b6 = "ہٹائیں", k6 = "اپ لوڈ منسوخ کریں", C6 = "پریویو", T6 = "معذرت! اس فائل کا پریویو دستیاب نہیں ہے۔", F6 = "مزید فولڈرز دکھائیں", P6 = "منتقل کریں", N6 = "یہ فولڈر خالی ہے۔", A6 = "سبھی منتخب کریں", E6 = "دیکھیں", M6 = "گِریڈ", D6 = "فہرست", V6 = "کھولیں", L6 = "ابھی کچھ بھی نہیں ہے", R6 = "نام", z6 = "ترمیم شدہ", I6 = "سائز", j6 = 'کیا آپ واقعی "{{fileName}}" کو حذف کرنا چاہتے ہیں؟', O6 = "کیا آپ واقعی ان {{count}} آئٹمز کو حذف کرنا چاہتے ہیں؟", U6 = "{{percent}}% مکمل ہوا", B6 = "منسوخ کیا گیا", H6 = 'فائل کا نام درج ذیل میں سے کوئی بھی حرف نہیں رکھ سکتا: \\ / : * ? " < > |', K6 = 'اس منزل پر پہلے ہی "{{renameFile}}" کے نام کا فولڈر موجود ہے۔', W6 = "نیویگیشن پین کو بند کریں", _6 = "نیویگیشن پین کو کھولیں", Y6 = "پوری سکرین", G6 = "پوری سکرین سے باہر نکلیں", q6 = "اجازتیں تبدیل کریں", X6 = "پڑھنا", Z6 = "لکھنا", J6 = "چلانا", Q6 = "مالک", eD = "گروپ", tD = "دوسرے", nD = "اجازت", sD = "اجازتیں", oD = "لاگو کریں", iD = "کمپریس کریں", rD = "ایکسٹریکٹ کریں", aD = "منزل کا راستہ", lD = {
  newFolder: XM,
  upload: ZM,
  paste: JM,
  changeView: QM,
  refresh: e6,
  cut: t6,
  copy: n6,
  rename: s6,
  download: o6,
  delete: "حذف کریں",
  moveToTrash: i6,
  itemSelected: r6,
  itemsSelected: a6,
  cancel: l6,
  clearSelection: c6,
  completed: d6,
  fileNameChangeWarning: u6,
  no: h6,
  yes: p6,
  close: f6,
  fileTypeNotAllowed: m6,
  fileAlreadyExist: g6,
  maxUploadSize: y6,
  dragFileToUpload: v6,
  chooseFile: $6,
  uploadFail: w6,
  uploading: x6,
  uploaded: S6,
  remove: b6,
  abortUpload: k6,
  preview: C6,
  previewUnavailable: T6,
  showMoreFolder: F6,
  moveTo: P6,
  folderEmpty: N6,
  selectAll: A6,
  view: E6,
  grid: M6,
  list: D6,
  open: V6,
  nothingHereYet: L6,
  name: R6,
  modified: z6,
  size: I6,
  deleteItemConfirm: j6,
  deleteItemsConfirm: O6,
  percentDone: U6,
  canceled: B6,
  invalidFileName: H6,
  folderExists: K6,
  collapseNavigationPane: W6,
  expandNavigationPane: _6,
  enterFullScreen: Y6,
  exitFullScreen: G6,
  chmod: q6,
  read: X6,
  write: Z6,
  execute: J6,
  owner: Q6,
  group: eD,
  others: tD,
  permission: nD,
  permissions: sD,
  apply: oD,
  compress: iD,
  decompress: rD,
  destinationPath: aD
}, cD = "Thư mục mới", dD = "Tải lên", uD = "Dán", hD = "Thay đổi chế độ xem", pD = "Làm mới", fD = "Cắt", mD = "Sao chép", gD = "Đổi tên", yD = "Tải xuống", vD = "Bỏ vào thùng rác", $D = "mục đã chọn", wD = "mục được chọn", xD = "Hủy", SD = "Xóa lựa chọn", bD = "Hoàn thành", kD = "Nếu bạn thay đổi phần mở rộng tên tệp, tệp có thể không sử dụng được. Bạn có chắc chắn muốn thay đổi không?", CD = "Không", TD = "Có", FD = "Đóng", PD = "Loại tệp không được phép.", ND = "Tệp đã tồn tại.", AD = "Kích thước tải lên tối đa là", ED = "Kéo tệp vào để tải lên", MD = "Chọn tệp", DD = "Tải lên thất bại.", VD = "Đang tải lên", LD = "Đã tải lên", RD = "Gỡ bỏ", zD = "Hủy tải lên", ID = "Xem trước", jD = "Rất tiếc! Không thể xem trước tệp này.", OD = "Hiển thị thêm thư mục", UD = "Chuyển đến", BD = "Thư mục này trống.", HD = "Chọn tất cả", KD = "Chế độ xem", WD = "Lưới", _D = "Danh sách", YD = "Mở", GD = "Chưa có gì ở đây", qD = "Tên", XD = "Đã chỉnh sửa", ZD = "Kích thước", JD = 'Bạn có chắc muốn xóa "{{fileName}}"?', QD = "Bạn có chắc muốn xóa {{count}} mục này không?", e7 = "Hoàn thành {{percent}}%", t7 = "Đã hủy", n7 = 'Tên tệp không được chứa các ký tự sau: \\ / : * ? " < > |', s7 = 'Đã có thư mục tên "{{renameFile}}" tại vị trí này.', o7 = "Thu gọn ngăn điều hướng", i7 = "Mở rộng ngăn điều hướng", r7 = "Toàn màn hình", a7 = "Thoát toàn màn hình", l7 = "Đổi quyền", c7 = "Đọc", d7 = "Ghi", u7 = "Thực thi", h7 = "Chủ sở hữu", p7 = "Nhóm", f7 = "Khác", m7 = "Quyền", g7 = "Các quyền", y7 = "Áp dụng", v7 = "Nén", $7 = "Giải nén", w7 = "Đường dẫn đích", x7 = {
  newFolder: cD,
  upload: dD,
  paste: uD,
  changeView: hD,
  refresh: pD,
  cut: fD,
  copy: mD,
  rename: gD,
  download: yD,
  delete: "Xóa",
  moveToTrash: vD,
  itemSelected: $D,
  itemsSelected: wD,
  cancel: xD,
  clearSelection: SD,
  completed: bD,
  fileNameChangeWarning: kD,
  no: CD,
  yes: TD,
  close: FD,
  fileTypeNotAllowed: PD,
  fileAlreadyExist: ND,
  maxUploadSize: AD,
  dragFileToUpload: ED,
  chooseFile: MD,
  uploadFail: DD,
  uploading: VD,
  uploaded: LD,
  remove: RD,
  abortUpload: zD,
  preview: ID,
  previewUnavailable: jD,
  showMoreFolder: OD,
  moveTo: UD,
  folderEmpty: BD,
  selectAll: HD,
  view: KD,
  grid: WD,
  list: _D,
  open: YD,
  nothingHereYet: GD,
  name: qD,
  modified: XD,
  size: ZD,
  deleteItemConfirm: JD,
  deleteItemsConfirm: QD,
  percentDone: e7,
  canceled: t7,
  invalidFileName: n7,
  folderExists: s7,
  collapseNavigationPane: o7,
  expandNavigationPane: i7,
  enterFullScreen: r7,
  exitFullScreen: a7,
  chmod: l7,
  read: c7,
  write: d7,
  execute: u7,
  owner: h7,
  group: p7,
  others: f7,
  permission: m7,
  permissions: g7,
  apply: y7,
  compress: v7,
  decompress: $7,
  destinationPath: w7
}, S7 = "新建文件夹", b7 = "上传", k7 = "粘贴", C7 = "更改视图", T7 = "刷新", F7 = "剪切", P7 = "复制", N7 = "重命名", A7 = "下载", E7 = "移至回收站", M7 = "已选择项", D7 = "已选择{{count}}项", V7 = "取消", L7 = "清除选择", R7 = "完成", z7 = "如果更改文件扩展名，文件可能会变得无法使用。您确定要更改吗？", I7 = "否", j7 = "是", O7 = "关闭", U7 = "不允许的文件类型。", B7 = "文件已存在。", H7 = "最大上传大小为", K7 = "拖动文件上传", W7 = "选择文件", _7 = "上传失败。", Y7 = "上传中", G7 = "已上传", q7 = "移除", X7 = "取消上传", Z7 = "预览", J7 = "抱歉！该文件无法预览。", Q7 = "显示更多文件夹", eV = "移动到", tV = "该文件夹为空。", nV = "全选", sV = "视图", oV = "网格", iV = "列表", rV = "打开", aV = "这里暂时没有内容", lV = "名称", cV = "修改时间", dV = "大小", uV = '您确定要删除 "{{fileName}}" 吗？', hV = "您确定要删除这些 {{count}} 项吗？", pV = "{{percent}}% 完成", fV = "已取消", mV = '文件名不能包含以下字符：\\ / : * ? " < > |', gV = '目标文件夹中已存在名为 "{{renameFile}}" 的文件夹。', yV = "折叠导航窗格", vV = "展开导航窗格", $V = "全屏", wV = "退出全屏", xV = "更改权限", SV = "读取", bV = "写入", kV = "执行", CV = "所有者", TV = "组", FV = "其他", PV = "权限", NV = "权限", AV = "应用", EV = "压缩", MV = "解压", DV = "目标路径", VV = {
  newFolder: S7,
  upload: b7,
  paste: k7,
  changeView: C7,
  refresh: T7,
  cut: F7,
  copy: P7,
  rename: N7,
  download: A7,
  delete: "删除",
  moveToTrash: E7,
  itemSelected: M7,
  itemsSelected: D7,
  cancel: V7,
  clearSelection: L7,
  completed: R7,
  fileNameChangeWarning: z7,
  no: I7,
  yes: j7,
  close: O7,
  fileTypeNotAllowed: U7,
  fileAlreadyExist: B7,
  maxUploadSize: H7,
  dragFileToUpload: K7,
  chooseFile: W7,
  uploadFail: _7,
  uploading: Y7,
  uploaded: G7,
  remove: q7,
  abortUpload: X7,
  preview: Z7,
  previewUnavailable: J7,
  showMoreFolder: Q7,
  moveTo: eV,
  folderEmpty: tV,
  selectAll: nV,
  view: sV,
  grid: oV,
  list: iV,
  open: rV,
  nothingHereYet: aV,
  name: lV,
  modified: cV,
  size: dV,
  deleteItemConfirm: uV,
  deleteItemsConfirm: hV,
  percentDone: pV,
  canceled: fV,
  invalidFileName: mV,
  folderExists: gV,
  collapseNavigationPane: yV,
  expandNavigationPane: vV,
  enterFullScreen: $V,
  exitFullScreen: wV,
  chmod: xV,
  read: SV,
  write: bV,
  execute: kV,
  owner: CV,
  group: TV,
  others: FV,
  permission: PV,
  permissions: NV,
  apply: AV,
  compress: EV,
  decompress: MV,
  destinationPath: DV
}, LV = "Nowy folder", RV = "Prześlij", zV = "Wklej", IV = "Zmień widok", jV = "Odśwież", OV = "Wytnij", UV = "Kopiuj", BV = "Zmień nazwę", HV = "Pobierz", KV = "Przenieś do kosza", WV = "element zaznaczony", _V = "elementy zaznaczone", YV = "Anuluj", GV = "Wyczyść zaznaczenie", qV = "Zakończono", XV = "Jeśli zmienisz rozszerzenie pliku, może on stać się nieużyteczny. Czy na pewno chcesz to zrobić?", ZV = "Nie", JV = "Tak", QV = "Zamknij", eL = "Typ pliku nie jest dozwolony.", tL = "Plik już istnieje.", nL = "Maksymalny rozmiar przesyłanego pliku to", sL = "Przeciągnij pliki, aby je przesłać", oL = "Wybierz plik", iL = "Przesyłanie nie powiodło się.", rL = "Przesyłanie", aL = "Przesłano", lL = "Usuń", cL = "Przerwij przesyłanie", dL = "Podgląd", uL = "Przepraszamy! Podgląd tego pliku nie jest dostępny.", hL = "Pokaż więcej folderów", pL = "Przenieś do", fL = "Ten folder jest pusty.", mL = "Zaznacz wszystko", gL = "Widok", yL = "Siatka", vL = "Lista", $L = "Otwórz", wL = "Nic tu jeszcze nie ma", xL = "Nazwa", SL = "Zmodyfikowano", bL = "Rozmiar", kL = 'Czy na pewno chcesz usunąć "{{fileName}}"?', CL = "Czy na pewno chcesz usunąć te {{count}} elementy?", TL = "{{percent}}% ukończono", FL = "Anulowano", PL = 'Nazwa pliku nie może zawierać żadnego z następujących znaków: \\ / : * ? " < > |', NL = 'To miejsce docelowe zawiera już folder o nazwie "{{renameFile}}".', AL = "Zwiń panel nawigacyjny", EL = "Rozwiń panel nawigacyjny", ML = "Pełny ekran", DL = "Wyjdź z pełnego ekranu", VL = "Zmień uprawnienia", LL = "Odczyt", RL = "Zapis", zL = "Wykonaj", IL = "Właściciel", jL = "Grupa", OL = "Inni", UL = "Uprawnienie", BL = "Uprawnienia", HL = "Zastosuj", KL = "Kompresuj", WL = "Dekompresuj", _L = "Ścieżka docelowa", YL = {
  newFolder: LV,
  upload: RV,
  paste: zV,
  changeView: IV,
  refresh: jV,
  cut: OV,
  copy: UV,
  rename: BV,
  download: HV,
  delete: "Usuń",
  moveToTrash: KV,
  itemSelected: WV,
  itemsSelected: _V,
  cancel: YV,
  clearSelection: GV,
  completed: qV,
  fileNameChangeWarning: XV,
  no: ZV,
  yes: JV,
  close: QV,
  fileTypeNotAllowed: eL,
  fileAlreadyExist: tL,
  maxUploadSize: nL,
  dragFileToUpload: sL,
  chooseFile: oL,
  uploadFail: iL,
  uploading: rL,
  uploaded: aL,
  remove: lL,
  abortUpload: cL,
  preview: dL,
  previewUnavailable: uL,
  showMoreFolder: hL,
  moveTo: pL,
  folderEmpty: fL,
  selectAll: mL,
  view: gL,
  grid: yL,
  list: vL,
  open: $L,
  nothingHereYet: wL,
  name: xL,
  modified: SL,
  size: bL,
  deleteItemConfirm: kL,
  deleteItemsConfirm: CL,
  percentDone: TL,
  canceled: FL,
  invalidFileName: PL,
  folderExists: NL,
  collapseNavigationPane: AL,
  expandNavigationPane: EL,
  enterFullScreen: ML,
  exitFullScreen: DL,
  chmod: VL,
  read: LL,
  write: RL,
  execute: zL,
  owner: IL,
  group: jL,
  others: OL,
  permission: UL,
  permissions: BL,
  apply: HL,
  compress: KL,
  decompress: WL,
  destinationPath: _L
}, GL = {
  "ar-SA": { translation: yg },
  "da-DK": { translation: Ay },
  "de-DE": { translation: H0 },
  "en-US": { translation: n1 },
  "es-ES": { translation: m$ },
  "fa-IR": { translation: Pw },
  "fi-FI": { translation: U2 },
  "fr-FR": { translation: eS },
  "he-IL": { translation: pb },
  "hi-IN": { translation: Tk },
  "it-IT": { translation: jC },
  "ja-JP": { translation: JT },
  "ko-KR": { translation: uP },
  "nb-NO": { translation: k5 },
  "pt-BR": { translation: z4 },
  "pt-PT": { translation: X8 },
  "ru-RU": { translation: c3 },
  "sv-SE": { translation: SA },
  "tr-TR": { translation: RE },
  "uk-UA": { translation: qM },
  "ur-UR": { translation: lD },
  "vi-VN": { translation: x7 },
  "zh-CN": { translation: VV },
  "pl-PL": { translation: YL }
}, qL = (t = "en-US") => {
  J.isInitialized ? J.changeLanguage(t) : J.init({
    resources: GL,
    lng: t,
    fallbackLng: "en-US",
    interpolation: {
      escapeValue: !1
    }
  });
}, al = $e(J.t), XL = ({
  children: t,
  language: e
}) => {
  const [n, s] = A(() => J.t.bind(J));
  return H(() => {
    qL(e), s(() => J.t.bind(J));
  }, [e]), /* @__PURE__ */ p(al.Provider, { value: n, children: t });
}, oe = () => Z(al), ZL = ({
  onLayoutChange: t,
  onRefresh: e,
  triggerAction: n,
  permissions: s,
  isFullScreen: o,
  onFullScreenToggle: i,
  onCompress: r,
  onDecompress: a
}) => {
  const { currentFolder: l } = be(), { selectedFiles: c, setSelectedFiles: d, handleDownload: u } = ke(), { clipBoard: h, setClipBoard: g, handleCutCopy: f, handlePasting: m } = Tn(), { activeLayout: y, setActiveLayout: v } = nt(), $ = oe();
  function x() {
    m(l);
  }
  const S = [
    {
      icon: /* @__PURE__ */ p(
        D,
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
      icon: /* @__PURE__ */ p(D, { icon: pr, size: 18, animation: "bounce" }),
      text: $("upload"),
      permission: s.upload,
      onClick: () => n.show("uploadFile")
    },
    {
      icon: /* @__PURE__ */ p(D, { icon: ss, size: 18, animation: "scale" }),
      text: $("paste"),
      permission: !!h,
      onClick: x
    }
  ], T = [
    {
      icon: y === "grid" ? /* @__PURE__ */ p(D, { icon: is, size: 18 }) : /* @__PURE__ */ p(D, { icon: os, size: 18 }),
      title: $("changeView"),
      text: $("view"),
      onClick: () => {
        const N = y === "grid" ? "list" : "grid";
        v(N), t(N);
      }
    },
    {
      icon: /* @__PURE__ */ p(D, { icon: rs, size: 18, animation: "spin" }),
      title: $("refresh"),
      text: $("refresh"),
      onClick: () => {
        tt(e, "onRefresh"), g(null), d([]);
      }
    },
    {
      icon: o ? /* @__PURE__ */ p(D, { icon: pc, size: 18, animation: "scale" }) : /* @__PURE__ */ p(D, { icon: uc, size: 18, animation: "scale" }),
      title: $(o ? "exitFullScreen" : "enterFullScreen"),
      text: $(o ? "exitFullScreen" : "enterFullScreen"),
      onClick: i
    }
  ], F = () => {
    u(), d([]);
  };
  return /* @__PURE__ */ p("div", { className: `hdgrfm-toolbar ${c.length > 0 ? "hdgrfm-file-selected" : ""}`, children: /* @__PURE__ */ P("div", { className: "hdgrfm-fm-toolbar", children: [
    c.length > 0 ? /* @__PURE__ */ P("div", { className: "hdgrfm-file-action-container", children: [
      /* @__PURE__ */ P("div", { children: [
        s.move && /* @__PURE__ */ P(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: () => f(!0),
            children: [
              /* @__PURE__ */ p(D, { icon: ur, size: 18, animation: "scale" }),
              /* @__PURE__ */ p("span", { children: $("cut") })
            ]
          }
        ),
        s.copy && /* @__PURE__ */ P(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: () => f(!1),
            children: [
              /* @__PURE__ */ p(
                D,
                {
                  icon: Rl,
                  size: 18,
                  animation: "scale"
                }
              ),
              /* @__PURE__ */ p("span", { children: $("copy") })
            ]
          }
        ),
        h?.files && h.files.length > 0 && /* @__PURE__ */ P(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: x,
            children: [
              /* @__PURE__ */ p(
                D,
                {
                  icon: ss,
                  size: 18,
                  animation: "scale"
                }
              ),
              /* @__PURE__ */ p("span", { children: $("paste") })
            ]
          }
        ),
        c.length === 1 && s.rename && /* @__PURE__ */ P(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: () => n.show("rename"),
            children: [
              /* @__PURE__ */ p(
                D,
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
        s.download && /* @__PURE__ */ P(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: F,
            children: [
              /* @__PURE__ */ p(D, { icon: js, size: 18, animation: "bounce" }),
              /* @__PURE__ */ p("span", { children: $("download") })
            ]
          }
        ),
        s.compress && r && /* @__PURE__ */ P(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: () => n.show("compress"),
            children: [
              /* @__PURE__ */ p(D, { icon: lr, size: 18, animation: "bounce" }),
              /* @__PURE__ */ p("span", { children: $("compress") })
            ]
          }
        ),
        s.decompress && c.length === 1 && !c[0].isDirectory && a && /* @__PURE__ */ P(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: () => n.show("decompress"),
            children: [
              /* @__PURE__ */ p(
                D,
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
        s.delete && /* @__PURE__ */ P(
          "button",
          {
            className: "hdgrfm-item-action hdgrfm-file-action",
            onClick: () => n.show("delete"),
            children: [
              /* @__PURE__ */ p(D, { icon: hr, size: 18, animation: "shake" }),
              /* @__PURE__ */ p("span", { children: $("delete") })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ P(
        "button",
        {
          className: "hdgrfm-item-action hdgrfm-file-action",
          title: $("clearSelection"),
          onClick: () => d([]),
          children: [
            /* @__PURE__ */ P("span", { children: [
              c.length,
              " ",
              $(c.length > 1 ? "itemsSelected" : "itemSelected")
            ] }),
            /* @__PURE__ */ p(D, { icon: Os, size: 18, animation: "rotate" })
          ]
        }
      )
    ] }) : /* @__PURE__ */ p("div", { children: S.filter((N) => N.permission).map((N, w) => /* @__PURE__ */ P(
      "button",
      {
        className: "hdgrfm-item-action",
        onClick: N.onClick,
        children: [
          N.icon,
          /* @__PURE__ */ p("span", { children: N.text })
        ]
      },
      w
    )) }),
    /* @__PURE__ */ p("div", { className: "hdgrfm-toolbar-right-container", children: T.map((N, w) => /* @__PURE__ */ P("button", { className: "hdgrfm-item-action", onClick: N.onClick, title: N.title, children: [
      N.icon,
      /* @__PURE__ */ p("span", { children: N.text || N.title })
    ] }, w)) })
  ] }) });
}, JL = ({ open: t, children: e }) => /* @__PURE__ */ p(xp, { initial: !1, children: t && /* @__PURE__ */ p(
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
  H(() => {
    i(r === t.path);
    const g = r.split("/");
    g.pop(), g.join("/") === t.path && s(!0);
  }, [r, t.path]);
  const u = t.subDirectories.length > 0, h = t.isDirectory;
  return /* @__PURE__ */ P(de, { children: [
    /* @__PURE__ */ P(
      "div",
      {
        className: `hdgrfm-sb-folders-list-item ${o ? "hdgrfm-active-list-item" : ""}`,
        onClick: c,
        children: [
          /* @__PURE__ */ p("span", { onClick: d, children: h ? /* @__PURE__ */ p(
            D,
            {
              icon: Is,
              size: 20,
              className: `hdgrfm-folder-icon-default ${n ? "hdgrfm-folder-rotate-down" : ""}`
            }
          ) : /* @__PURE__ */ p("span", { className: "hdgrfm-non-expanable" }) }),
          /* @__PURE__ */ P("div", { className: "hdgrfm-sb-folder-details", children: [
            n || o ? /* @__PURE__ */ p(D, { icon: sn, size: 20, className: "hdgrfm-folder-open-icon" }) : /* @__PURE__ */ p(D, { icon: sc, size: 17, className: "hdgrfm-folder-close-icon" }),
            /* @__PURE__ */ p("span", { className: "hdgrfm-sb-folder-name", title: t.name, children: t.name })
          ] })
        ]
      }
    ),
    u && /* @__PURE__ */ p(JL, { open: n, children: /* @__PURE__ */ p("div", { className: "hdgrfm-folder-collapsible", children: t.subDirectories.map((g, f) => /* @__PURE__ */ p(ll, { folder: g, onFileOpen: e }, f)) }) })
  ] });
}, QL = (t) => t?.split("/").slice(0, -1).join("/") || "", eR = ({ onFileOpen: t }) => {
  const [e, n] = A([]), { files: s } = Cn(), o = oe(), i = (a) => [...a].sort((l, c) => l.name.localeCompare(c.name)), r = (a, l) => {
    if (!l[a]) return [];
    const c = l[a]?.map((d) => ({
      ...d,
      subDirectories: r(d.path, l)
    }));
    return i(c);
  };
  return H(() => {
    if (Array.isArray(s)) {
      const l = s.filter((c) => c.isDirectory).reduce((c, d) => {
        const u = QL(d.path);
        return c[u] || (c[u] = []), c[u].push(d), c;
      }, {});
      n(() => r("", l));
    }
  }, [s]), /* @__PURE__ */ p("div", { className: "hdgrfm-sb-folders-list", children: e?.length > 0 ? /* @__PURE__ */ p(de, { children: e?.map((a, l) => /* @__PURE__ */ p(ll, { folder: a, onFileOpen: t }, l)) }) : /* @__PURE__ */ p("div", { className: "hdgrfm-empty-nav-pane", children: o("nothingHereYet") }) });
}, Pn = (t = () => {
}) => {
  const [e, n] = A(!1), s = B(null), o = B(t);
  return o.current = t, H(() => {
    const i = (r) => {
      s.current && r.target instanceof Node && !s.current.contains(r.target) ? (n(!0), o.current(r, s)) : n(!1);
    };
    return document.addEventListener("mousedown", i, !0), () => {
      document.removeEventListener("mousedown", i, !0);
    };
  }, []), { ref: s, isClicked: e, setIsClicked: n };
}, tR = ({
  collapsibleNav: t,
  isNavigationPaneOpen: e,
  setNavigationPaneOpen: n
}) => {
  const [s, o] = A([]), [i, r] = A([]), [a, l] = A([]), [c, d] = A(!1), { currentPath: u, setCurrentPath: h, onFolderChange: g } = be(), f = B(null), m = B([]), y = B(null), v = B(null), $ = Pn((w) => {
    d(!1);
  }), x = oe();
  H(() => {
    o(() => {
      let w = "";
      return (u || "").split("/").map((b) => {
        const k = b === "" ? b : w += `/${b}`;
        return b === "" && w === "" && (w = ""), {
          name: b || "",
          path: k
        };
      });
    }), r([]), l([]);
  }, [u, x]);
  const S = (w) => {
    h(w), g?.(w);
  }, T = () => {
    if (!f.current) return 0;
    const w = f.current.clientWidth, b = getComputedStyle(f.current), k = parseFloat(b.paddingLeft), C = t ? 2 : 0, V = t ? (v.current?.clientWidth || 0) + 1 : 0, I = i.length > 0 ? 1 : 0, O = parseFloat(b.gap) * (s.length + I + C);
    return w - (k + O + V);
  }, F = () => {
    const w = T(), b = m.current.reduce((C, M) => M ? C + M.clientWidth : C, 0), k = y.current?.clientWidth || 0;
    return w - (b + k);
  }, N = () => f.current ? f.current.scrollWidth > f.current.clientWidth : !1;
  return H(() => {
    if (N()) {
      if (s.length > 1) {
        const w = s[1], k = m.current[1]?.clientWidth || 0;
        l((C) => [...C, k]), r((C) => [...C, w]), o((C) => C.filter((M, V) => V !== 1));
      }
    } else if (i.length > 0 && F() > (a[a.length - 1] || 0)) {
      const w = i[i.length - 1];
      if (w) {
        const b = [
          s[0],
          w,
          ...s.slice(1)
        ];
        o(b), r((k) => k.slice(0, -1)), l((k) => k.slice(0, -1));
      }
    }
  }, [s, i, a]), /* @__PURE__ */ P("div", { className: "hdgrfm-bread-crumb-container", children: [
    /* @__PURE__ */ P("div", { className: "hdgrfm-breadcrumb", ref: f, children: [
      t && /* @__PURE__ */ P(de, { children: [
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
                children: e ? /* @__PURE__ */ p(D, { icon: mc }) : /* @__PURE__ */ p(D, { icon: yc })
              }
            )
          }
        ),
        /* @__PURE__ */ p("div", { className: "hdgrfm-divider" })
      ] }),
      s.map((w, b) => /* @__PURE__ */ P("div", { style: { display: "contents" }, children: [
        /* @__PURE__ */ P(
          "span",
          {
            className: "hdgrfm-folder-name",
            onClick: () => S(w.path),
            ref: (k) => {
              m.current[b] = k;
            },
            children: [
              b === 0 ? /* @__PURE__ */ p(D, { icon: rc }) : /* @__PURE__ */ p(D, { icon: Is }),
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
            children: /* @__PURE__ */ p(D, { icon: Ul, size: 22, className: "hdgrfm-hidden-folders" })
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
}, nR = 50, sR = (t) => {
  const [e, n] = A(t), [s, o] = A(!1), i = B(null), r = B(0), a = B(0), l = X((u, h) => {
    u.preventDefault(), u.stopPropagation(), o(!0), i.current = h, r.current = u.clientX, a.current = e[h], document.body.style.cursor = "col-resize", document.body.style.userSelect = "none";
  }, [e]), c = X((u) => {
    if (!s || !i.current) return;
    const h = u.clientX - r.current, g = Math.max(nR, a.current + h);
    n((f) => ({
      ...f,
      [i.current]: g
    }));
  }, [s]), d = X(() => {
    o(!1), i.current = null, document.body.style.cursor = "", document.body.style.userSelect = "";
  }, []);
  return H(() => (s && (window.addEventListener("mousemove", c), window.addEventListener("mouseup", d)), () => {
    window.removeEventListener("mousemove", c), window.removeEventListener("mouseup", d);
  }), [s, c, d]), {
    columnWidths: e,
    handleMouseDown: l
  };
}, vn = (t = 24) => {
  const e = (i, r) => /* @__PURE__ */ p(D, { icon: i, size: t, color: r }), n = {
    textFile: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="100%" height="100%" viewBox="0 0 256 256" xml:space="preserve">
<g style="stroke: none; stroke-width: 0; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: none; fill-rule: nonzero; opacity: 1;" transform="translate(1.4065934065934016 1.4065934065934016) scale(2.81 2.81)">
	<path d="M 77.474 17.28 L 61.526 1.332 C 60.668 0.473 59.525 0 58.311 0 H 15.742 c -2.508 0 -4.548 2.04 -4.548 4.548 v 80.904 c 0 2.508 2.04 4.548 4.548 4.548 h 58.516 c 2.508 0 4.549 -2.04 4.549 -4.548 V 20.496 C 78.807 19.281 78.333 18.138 77.474 17.28 z M 61.073 5.121 l 12.611 12.612 H 62.35 c -0.704 0 -1.276 -0.573 -1.276 -1.277 V 5.121 z M 15.742 3 h 42.332 v 13.456 c 0 2.358 1.918 4.277 4.276 4.277 h 13.457 v 33.2 H 14.194 V 4.548 C 14.194 3.694 14.888 3 15.742 3 z M 74.258 87 H 15.742 c -0.854 0 -1.548 -0.694 -1.548 -1.548 V 56.934 h 61.613 v 28.519 C 75.807 86.306 75.112 87 74.258 87 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 34.604 62.687 h -8.816 c -0.829 0 -1.5 0.672 -1.5 1.5 s 0.671 1.5 1.5 1.5 h 2.908 v 15.164 c 0 0.828 0.671 1.5 1.5 1.5 s 1.5 -0.672 1.5 -1.5 V 65.687 h 2.908 c 0.829 0 1.5 -0.672 1.5 -1.5 S 35.432 62.687 34.604 62.687 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 46.69 72.519 l 4.021 -7.599 c 0.387 -0.731 0.107 -1.64 -0.625 -2.027 c -0.729 -0.385 -1.639 -0.107 -2.027 0.625 l -3.065 5.794 l -3.066 -5.794 c -0.388 -0.732 -1.294 -1.012 -2.027 -0.625 c -0.732 0.388 -1.012 1.296 -0.624 2.027 l 4.02 7.599 l -4.02 7.599 c -0.388 0.731 -0.108 1.64 0.624 2.027 c 0.224 0.118 0.464 0.174 0.7 0.174 c 0.538 0 1.058 -0.29 1.327 -0.799 l 3.066 -5.794 l 3.065 5.794 c 0.27 0.509 0.789 0.799 1.327 0.799 c 0.237 0 0.477 -0.056 0.7 -0.174 c 0.732 -0.388 1.012 -1.296 0.625 -2.027 L 46.69 72.519 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 64.212 62.687 h -8.815 c -0.828 0 -1.5 0.672 -1.5 1.5 s 0.672 1.5 1.5 1.5 h 2.908 v 15.164 c 0 0.828 0.672 1.5 1.5 1.5 s 1.5 -0.672 1.5 -1.5 V 65.687 h 2.907 c 0.828 0 1.5 -0.672 1.5 -1.5 S 65.04 62.687 64.212 62.687 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
</g>
</svg>`,
    pdfFile: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="100%" height="100%" viewBox="0 0 256 256" xml:space="preserve">
<g style="stroke: none; stroke-width: 0; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: none; fill-rule: nonzero; opacity: 1;" transform="translate(1.4065934065934016 1.4065934065934016) scale(2.81 2.81)">
	<path d="M 77.474 17.28 L 61.526 1.332 C 60.668 0.473 59.525 0 58.311 0 H 15.742 c -2.508 0 -4.548 2.04 -4.548 4.548 v 80.904 c 0 2.508 2.04 4.548 4.548 4.548 h 58.516 c 2.508 0 4.549 -2.04 4.549 -4.548 V 20.496 C 78.807 19.281 78.333 18.138 77.474 17.28 z M 61.073 5.121 l 12.611 12.612 H 62.35 c -0.704 0 -1.276 -0.573 -1.276 -1.277 V 5.121 z M 15.742 3 h 42.332 v 13.456 c 0 2.358 1.918 4.277 4.276 4.277 h 13.457 v 33.2 H 14.194 V 4.548 C 14.194 3.694 14.888 3 15.742 3 z M 74.258 87 H 15.742 c -0.854 0 -1.548 -0.694 -1.548 -1.548 V 56.934 h 61.613 v 28.519 C 75.807 86.306 75.112 87 74.258 87 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 32.116 62.679 h -5.944 c -0.829 0 -1.5 0.672 -1.5 1.5 v 9.854 v 6.748 c 0 0.828 0.671 1.5 1.5 1.5 s 1.5 -0.672 1.5 -1.5 v -5.248 h 4.444 c 2.392 0 4.338 -1.946 4.338 -4.338 v -4.177 C 36.454 64.625 34.508 62.679 32.116 62.679 z M 33.454 71.194 c 0 0.737 -0.6 1.338 -1.338 1.338 h -4.444 v -6.854 h 4.444 c 0.738 0 1.338 0.601 1.338 1.339 V 71.194 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 46.109 82.28 h -5.652 c -0.829 0 -1.5 -0.672 -1.5 -1.5 V 64.179 c 0 -0.828 0.671 -1.5 1.5 -1.5 h 5.652 c 2.553 0 4.63 2.077 4.63 4.63 V 77.65 C 50.739 80.203 48.662 82.28 46.109 82.28 z M 41.957 79.28 h 4.152 c 0.898 0 1.63 -0.731 1.63 -1.63 V 67.309 c 0 -0.898 -0.731 -1.63 -1.63 -1.63 h -4.152 V 79.28 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 63.828 62.679 h -8.782 c -0.828 0 -1.5 0.672 -1.5 1.5 V 80.78 c 0 0.828 0.672 1.5 1.5 1.5 s 1.5 -0.672 1.5 -1.5 v -6.801 h 4.251 c 0.828 0 1.5 -0.672 1.5 -1.5 s -0.672 -1.5 -1.5 -1.5 h -4.251 v -5.301 h 7.282 c 0.828 0 1.5 -0.672 1.5 -1.5 S 64.656 62.679 63.828 62.679 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
</g>
</svg>`,
    mdFile: `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 256 256">
  <g fill="currentColor">
    <path d="M77.474 17.28 61.526 1.332A4.54 4.54 0 0 0 58.311 0H15.742a4.548 4.548 0 0 0-4.548 4.548v80.904A4.548 4.548 0 0 0 15.742 90h58.516a4.549 4.549 0 0 0 4.549-4.548V20.496a4.54 4.54 0 0 0-1.333-3.216ZM61.073 5.121l12.611 12.612H62.35a1.276 1.276 0 0 1-1.276-1.277V5.121ZM15.742 3h42.332v13.456a4.277 4.277 0 0 0 4.276 4.277h13.457v33.2H14.194V4.548A1.548 1.548 0 0 1 15.742 3ZM74.258 87H15.742a1.548 1.548 0 0 1-1.548-1.548V56.934h61.613v28.519A1.548 1.548 0 0 1 74.258 87Z" transform="translate(1.4 1.4) scale(2.81)"/>
    <g transform="translate(42 83) scale(0.185)">
      <path d="M145 464v327h96V603l96 120 96-120v188h96V464h-96l-96 120-96-120h-96zM697 464v168h-96l144 159 144-159h-96V464h-96z"/>
    </g>
  </g>
</svg>
`,
    docFile: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="100%" height="100%" viewBox="0 0 256 256" xml:space="preserve">
<g style="stroke: none; stroke-width: 0; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: none; fill-rule: nonzero; opacity: 1;" transform="translate(1.4065934065934016 1.4065934065934016) scale(2.81 2.81)">
	<path d="M 77.474 17.28 L 61.526 1.332 C 60.668 0.473 59.525 0 58.311 0 H 15.742 c -2.508 0 -4.548 2.04 -4.548 4.548 v 80.904 c 0 2.508 2.04 4.548 4.548 4.548 h 58.516 c 2.508 0 4.549 -2.04 4.549 -4.548 V 20.496 C 78.807 19.281 78.333 18.138 77.474 17.28 z M 61.073 5.121 l 12.611 12.612 H 62.35 c -0.704 0 -1.276 -0.573 -1.276 -1.277 V 5.121 z M 15.742 3 h 42.332 v 13.456 c 0 2.358 1.918 4.277 4.276 4.277 h 13.457 v 33.2 H 14.194 V 4.548 C 14.194 3.694 14.888 3 15.742 3 z M 74.258 87 H 15.742 c -0.854 0 -1.548 -0.694 -1.548 -1.548 V 56.934 h 61.613 v 28.519 C 75.807 86.306 75.112 87 74.258 87 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 47.085 82.28 h -4.082 c -2.123 0 -3.85 -1.728 -3.85 -3.851 v -11.9 c 0 -2.123 1.727 -3.851 3.85 -3.851 h 4.082 c 2.123 0 3.851 1.728 3.851 3.851 v 11.9 C 50.936 80.553 49.208 82.28 47.085 82.28 z M 43.003 65.679 c -0.469 0 -0.85 0.382 -0.85 0.851 v 11.9 c 0 0.469 0.381 0.851 0.85 0.851 h 4.082 c 0.469 0 0.851 -0.382 0.851 -0.851 v -11.9 c 0 -0.469 -0.382 -0.851 -0.851 -0.851 H 43.003 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 31.02 82.28 h -5.653 c -0.829 0 -1.5 -0.672 -1.5 -1.5 V 64.179 c 0 -0.828 0.671 -1.5 1.5 -1.5 h 5.653 c 2.553 0 4.63 2.077 4.63 4.63 V 77.65 C 35.65 80.203 33.573 82.28 31.02 82.28 z M 26.867 79.28 h 4.153 c 0.899 0 1.63 -0.731 1.63 -1.63 V 67.309 c 0 -0.898 -0.731 -1.63 -1.63 -1.63 h -4.153 V 79.28 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 64.633 82.28 h -5.947 c -2.391 0 -4.336 -1.945 -4.336 -4.336 v -10.93 c 0 -2.391 1.945 -4.336 4.336 -4.336 h 5.947 c 0.828 0 1.5 0.672 1.5 1.5 s -0.672 1.5 -1.5 1.5 h -5.947 c -0.736 0 -1.336 0.6 -1.336 1.336 v 10.93 c 0 0.736 0.6 1.336 1.336 1.336 h 5.947 c 0.828 0 1.5 0.672 1.5 1.5 S 65.461 82.28 64.633 82.28 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
</g>
</svg>`,
    docxFile: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="100%" height="100%" viewBox="0 0 256 256" xml:space="preserve">
<g style="stroke: none; stroke-width: 0; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: none; fill-rule: nonzero; opacity: 1;" transform="translate(1.4065934065934016 1.4065934065934016) scale(2.81 2.81)">
	<path d="M 77.474 17.28 L 61.526 1.332 C 60.668 0.473 59.525 0 58.311 0 H 15.742 c -2.508 0 -4.548 2.04 -4.548 4.548 v 80.904 c 0 2.508 2.04 4.548 4.548 4.548 h 58.516 c 2.508 0 4.549 -2.04 4.549 -4.548 V 20.496 C 78.807 19.281 78.333 18.138 77.474 17.28 z M 61.073 5.121 l 12.611 12.612 H 62.35 c -0.704 0 -1.276 -0.573 -1.276 -1.277 V 5.121 z M 15.742 3 h 42.332 v 13.456 c 0 2.358 1.918 4.277 4.276 4.277 h 13.457 v 33.2 H 14.194 V 4.548 C 14.194 3.694 14.888 3 15.742 3 z M 74.258 87 H 15.742 c -0.854 0 -1.548 -0.694 -1.548 -1.548 V 56.934 h 61.613 v 28.519 C 75.807 86.306 75.112 87 74.258 87 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 40.373 63.315 h -3.409 c -2.123 0 -3.85 1.727 -3.85 3.85 v 10.629 c 0 2.123 1.727 3.85 3.85 3.85 h 3.409 c 2.123 0 3.851 -1.727 3.851 -3.85 V 67.165 C 44.223 65.042 42.496 63.315 40.373 63.315 z M 41.223 77.794 c 0 0.469 -0.381 0.85 -0.851 0.85 h -3.409 c -0.469 0 -0.85 -0.381 -0.85 -0.85 V 67.165 c 0 -0.469 0.381 -0.85 0.85 -0.85 h 3.409 c 0.469 0 0.851 0.381 0.851 0.85 V 77.794 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 25.479 63.315 H 20.5 c -0.829 0 -1.5 0.672 -1.5 1.5 v 15.328 c 0 0.828 0.671 1.5 1.5 1.5 h 4.979 c 2.553 0 4.63 -2.077 4.63 -4.63 v -9.068 C 30.109 65.393 28.032 63.315 25.479 63.315 z M 27.109 77.014 c 0 0.898 -0.731 1.63 -1.63 1.63 H 22 V 66.315 h 3.479 c 0.899 0 1.63 0.731 1.63 1.63 V 77.014 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 51.265 66.315 h 4.567 c 0.828 0 1.5 -0.672 1.5 -1.5 s -0.672 -1.5 -1.5 -1.5 h -4.567 c -2.271 0 -4.119 1.848 -4.119 4.118 v 10.092 c 0 2.271 1.848 4.118 4.119 4.118 h 4.567 c 0.828 0 1.5 -0.672 1.5 -1.5 s -0.672 -1.5 -1.5 -1.5 h -4.567 c -0.617 0 -1.119 -0.502 -1.119 -1.118 V 67.434 C 50.146 66.817 50.647 66.315 51.265 66.315 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
	<path d="M 70.201 63.489 c -0.729 -0.385 -1.638 -0.107 -2.027 0.625 l -2.729 5.157 l -2.729 -5.157 c -0.388 -0.732 -1.294 -1.012 -2.027 -0.625 c -0.732 0.388 -1.012 1.295 -0.625 2.027 l 3.684 6.963 l -3.684 6.963 c -0.387 0.732 -0.107 1.64 0.625 2.027 c 0.224 0.118 0.463 0.174 0.7 0.174 c 0.538 0 1.058 -0.29 1.327 -0.799 l 2.729 -5.157 l 2.729 5.157 c 0.27 0.509 0.789 0.799 1.327 0.799 c 0.236 0 0.477 -0.056 0.7 -0.174 c 0.732 -0.388 1.012 -1.295 0.625 -2.027 l -3.684 -6.963 l 3.684 -6.963 C 71.213 64.784 70.934 63.877 70.201 63.489 z" style="stroke: none; stroke-width: 1; stroke-dasharray: none; stroke-linecap: butt; stroke-linejoin: miter; stroke-miterlimit: 10; fill: rgb(0,0,0); fill-rule: nonzero; opacity: 1;" transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round"/>
</g>`,
    default: `<svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
 <path d="M14 2.26953V6.40007C14 6.96012 14 7.24015 14.109 7.45406C14.2049 7.64222 14.3578 7.7952 14.546 7.89108C14.7599 8.00007 15.0399 8.00007 15.6 8.00007H19.7305M9.84998 12.0022C10.0262 11.5014 10.3739 11.079 10.8317 10.81C11.2895 10.5409 11.8277 10.4426 12.351 10.5324C12.8743 10.6221 13.349 10.8942 13.6909 11.3004C14.0329 11.7066 14.22 12.2207 14.2192 12.7517C14.2192 14.2506 11.9709 15 11.9709 15M12 18H12.01M14 2H8.8C7.11984 2 6.27976 2 5.63803 2.32698C5.07354 2.6146 4.6146 3.07354 4.32698 3.63803C4 4.27976 4 5.11984 4 6.8V17.2C4 18.8802 4 19.7202 4.32698 20.362C4.6146 20.9265 5.07354 21.3854 5.63803 21.673C6.27976 22 7.11984 22 8.8 22H15.2C16.8802 22 17.7202 22 18.362 21.673C18.9265 21.3854 19.3854 20.9265 19.673 20.362C20 19.7202 20 18.8802 20 17.2V8L14 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
 </svg>`
  }, s = (i, r) => /* @__PURE__ */ p(
    "div",
    {
      style: { display: "inline-flex", width: t, height: t, alignItems: "center", justifyContent: "center", color: r },
      dangerouslySetInnerHTML: { __html: i }
    }
  ), o = {
    jpg: e(Vn, "#3b82f6"),
    jpeg: e(Vn, "#3b82f6"),
    png: e(Vn, "#3b82f6"),
    mp4: e(So, "#a855f7"),
    webm: e(So, "#a855f7"),
    mp3: e(xo, "#ec4899"),
    m4a: e(xo, "#ec4899"),
    zip: e(Hl, "#f59e0b"),
    ppt: e(wo, "#f97316"),
    pptx: e(wo, "#f97316"),
    xls: e(Ln, "#10b981"),
    xlsx: e(Ln, "#10b981"),
    exe: e(At, "#6b7280"),
    html: e(pe, "#f97316"),
    css: e(pe, "#3b82f6"),
    js: e(pe, "#eab308"),
    php: e(pe, "#818cf8"),
    py: e(pe, "#3b82f6"),
    java: e(pe, "#ef4444"),
    cpp: e(pe, "#3b82f6"),
    c: e(pe, "#3b82f6"),
    ts: e(pe, "#3b82f6"),
    jsx: e(pe, "#61dafb"),
    tsx: e(pe, "#61dafb"),
    json: e(pe, "#f59e0b"),
    xml: e(pe, "#f59e0b"),
    sql: e(pe, "#3b82f6"),
    csv: e(Ln, "#10b981"),
    svg: e(pe, "#f59e0b"),
    txt: s(n.textFile),
    pdf: s(n.pdfFile),
    md: s(n.mdFile, "#6155b4"),
    doc: s(n.docFile),
    docx: s(n.docxFile),
    default: s(n.default, "#6155b4")
  };
  return new Proxy(o, {
    get: (i, r) => i[r] || i.default
  });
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
}) => /* @__PURE__ */ p("p", { className: `hdgrfm-error-tooltip ${e} ${n}`, children: t }), oR = 220, iR = ({
  filesViewRef: t,
  file: e,
  onCreateFolder: n,
  triggerAction: s
}) => {
  const [o, i] = A(e.name), [r, a] = A(!1), [l, c] = A(""), [d, u] = A("hdgrfm-right"), [h, g] = A("hdgrfm-bottom"), f = Pn((w) => {
    w.preventDefault(), w.stopPropagation();
  }), { currentFolder: m, currentPathFiles: y, setTempNewFolder: v } = be(), { activeLayout: $ } = nt(), x = oe(), S = () => {
    v(null), s.close();
  }, T = (w) => {
    i(w.target.value), a(!1);
  }, F = (w) => {
    if (w.stopPropagation(), w.key === "Enter") {
      w.preventDefault(), N();
      return;
    }
    if (w.key === "Escape") {
      w.preventDefault(), S();
      return;
    }
    /[\\/:*?"<>|]/.test(w.key) ? (w.preventDefault(), c(x("invalidFileName")), a(!0)) : (a(!1), c(""));
  };
  H(() => {
    if (r) {
      const w = setTimeout(() => {
        a(!1), c("");
      }, 7e3);
      return () => clearTimeout(w);
    }
  }, [r]);
  async function N() {
    let w = o.trim();
    const b = y.filter(
      (C) => !C.key?.startsWith("temp-")
    );
    if (b.find((C) => C.name.toLowerCase() === w.toLowerCase())) {
      c(x("folderExists", { renameFile: w })), a(!0), f.ref.current?.focus(), f.ref.current?.select(), f.setIsClicked(!1);
      return;
    }
    w === "" && (w = cl(
      "New Folder",
      !0,
      b
    ));
    try {
      await tt(
        n,
        "onCreateFolder",
        w,
        m
      ), v(null), s.close();
    } catch (C) {
      console.error("Error creating folder:", C), f.setIsClicked(!1), f.ref.current?.focus();
    }
  }
  return H(() => {
    if (f.ref.current?.focus(), f.ref.current?.select(), f.ref?.current && t.current) {
      const C = t.current.getBoundingClientRect(), M = f.ref.current, V = M.getBoundingClientRect();
      C.right - V.left > 313 ? u("hdgrfm-right") : u("hdgrfm-left"), C.bottom - (V.top + M.clientHeight) > 88 ? g("hdgrfm-bottom") : g("hdgrfm-top");
    }
  }, []), H(() => {
    f.isClicked && N();
  }, [f.isClicked]), /* @__PURE__ */ P(de, { children: [
    /* @__PURE__ */ p(
      dl,
      {
        id: "newFolder",
        nameInputRef: f.ref,
        maxLength: oR,
        value: o,
        onChange: T,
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
}, ye = ({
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
), hl = $e("light"), rR = ({ theme: t, children: e }) => /* @__PURE__ */ p(hl.Provider, { value: t, children: e }), aR = () => Z(hl), pl = ({
  children: t,
  show: e,
  setShow: n,
  heading: s,
  dialogWidth: o = "25%",
  contentClassName: i = "",
  closeButton: r = !0
}) => {
  const a = B(null), l = oe(), c = aR(), d = (u) => {
    u.key === "Escape" && n(!1);
  };
  return H(() => {
    e && a.current ? a.current.showModal() : a.current && a.current.close();
  }, [e]), /* @__PURE__ */ P(
    "dialog",
    {
      ref: a,
      className: `hdgrfm-fm-modal dialog ${i}`,
      style: { width: o },
      onKeyDown: d,
      "data-theme": c,
      children: [
        /* @__PURE__ */ P("div", { className: "hdgrfm-fm-modal-header", children: [
          /* @__PURE__ */ p("span", { className: "hdgrfm-fm-modal-heading", children: s }),
          r && /* @__PURE__ */ p(
            D,
            {
              icon: Os,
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
}, ut = (t) => t.split(".").pop() || "", lR = 220, cR = ({
  filesViewRef: t,
  file: e,
  onRename: n,
  triggerAction: s
}) => {
  const [o, i] = A(e?.name), [r, a] = A(!1), [l, c] = A(!1), [d, u] = A(""), [h, g] = A("hdgrfm-right"), [f, m] = A("hdgrfm-bottom"), { currentPath: y, currentPathFiles: v, setEditingFileId: $ } = be(), { activeLayout: x } = nt(), S = oe(), T = B(null), F = Pn((C) => {
    T.current && C.target instanceof Node && !T.current.contains(C.target) && (C.preventDefault(), C.stopPropagation());
  }), N = () => {
    $(null), s.close();
  }, w = (C) => {
    if (C.stopPropagation(), C.key === "Enter") {
      C.preventDefault(), F.setIsClicked(!0);
      return;
    }
    if (C.key === "Escape") {
      C.preventDefault(), N();
      return;
    }
    /[\\/:*?"<>|]/.test(C.key) ? (C.preventDefault(), u(S("invalidFileName")), c(!0)) : c(!1);
  };
  H(() => {
    if (l) {
      const C = setTimeout(() => {
        c(!1), u("");
      }, 7e3);
      return () => clearTimeout(C);
    }
  }, [l]);
  async function b(C) {
    if (o === "" || o === e.name) {
      N();
      return;
    } else if (v.some((M) => M.name === o && M._id !== e._id)) {
      c(!0), u(S("folderExists", { renameFile: o })), F.setIsClicked(!1);
      return;
    } else if (!e.isDirectory && !C) {
      const M = ut(e.name), V = ut(o);
      if (M !== V) {
        a(!0);
        return;
      }
    }
    c(!1);
    try {
      await tt(n, "onRename", e, o, y), $(null), s.close();
    } catch (M) {
      console.error("Error renaming file:", M), F.setIsClicked(!1), F.ref.current?.focus();
    }
  }
  const k = () => {
    if (F.ref?.current?.focus(), e.isDirectory)
      F.ref?.current?.select();
    else {
      const C = ut(e.name), M = e.name.length - C.length - 1;
      F.ref?.current?.setSelectionRange(0, M);
    }
  };
  return H(() => {
    if (k(), F.ref?.current && t.current) {
      const I = t.current.getBoundingClientRect(), O = F.ref.current, z = O.getBoundingClientRect();
      I.right - z.left > 313 ? g("hdgrfm-right") : g("hdgrfm-left"), I.bottom - (z.top + O.clientHeight) > 88 ? m("hdgrfm-bottom") : m("hdgrfm-top");
    }
  }, []), H(() => {
    F.isClicked && b(!1), k();
  }, [F.isClicked]), /* @__PURE__ */ P(de, { children: [
    /* @__PURE__ */ p(
      dl,
      {
        id: e.name,
        nameInputRef: F.ref,
        maxLength: lR,
        value: o,
        onChange: (C) => {
          i(C.target.value), c(!1);
        },
        onKeyDown: w,
        onClick: (C) => C.stopPropagation(),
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
      pl,
      {
        heading: S("rename"),
        show: r,
        setShow: a,
        dialogWidth: "25vw",
        closeButton: !1,
        children: /* @__PURE__ */ P("div", { className: "hdgrfm-fm-rename-folder-container", ref: T, children: [
          /* @__PURE__ */ p("div", { className: "hdgrfm-fm-rename-folder-input", children: /* @__PURE__ */ P("div", { className: "hdgrfm-fm-rename-warning", children: [
            /* @__PURE__ */ p(D, { icon: Pc, size: 70, color: "orange" }),
            /* @__PURE__ */ p("div", { children: S("fileNameChangeWarning") })
          ] }) }),
          /* @__PURE__ */ P("div", { className: "hdgrfm-fm-rename-folder-action", children: [
            /* @__PURE__ */ p(
              ye,
              {
                type: "secondary",
                onClick: N,
                children: S("no")
              }
            ),
            /* @__PURE__ */ p(
              ye,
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
}) => /* @__PURE__ */ P("label", { className: `hdgrfm-fm-checkbox-wrapper ${i}`, title: r, children: [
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
] }), ts = 50, dR = ({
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
  const [m, y] = A(!1), [v, $] = A(0), [x, S] = A("hdgrfm-hidden"), [T, F] = A(""), [N, w] = A(null), { activeLayout: b } = nt(), k = b === "grid" ? 48 : 20, C = vn(k), { setCurrentPath: M, currentPathFiles: V, onFolderChange: I } = be(), { setSelectedFiles: O } = ke(), { clipBoard: z, handleCutCopy: U, setClipBoard: K, handlePasting: G } = Tn(), ne = B(null), Y = vn(ts), ue = z?.isMoving && z.files.find((R) => R.name === n.name && R.path === n.path), we = () => {
    r(n), n.isDirectory ? (M(n.path), I?.(n.path), O([])) : i && c.show("previewFile");
  }, Ne = (R, se) => {
    if (l.length > 0 && R) {
      let ie = !1, ze = l[0], Oe = e;
      if (ze >= Oe) {
        const xt = ze;
        ze = Oe, Oe = xt, ie = !0;
      }
      const Ot = V.slice(ze, Oe + 1);
      O(ie ? Ot.reverse() : Ot);
    } else l.length > 0 && se ? O((ie) => {
      const ze = ie.filter((Oe) => Oe.path !== n.path);
      return ie.length === ze.length ? [...ie, n] : ze;
    }) : O([n]);
  }, vt = (R) => {
    if (R.stopPropagation(), n.isEditing) return;
    Ne(R.shiftKey, R.ctrlKey);
    const se = (/* @__PURE__ */ new Date()).getTime();
    if (se - v < 300) {
      we();
      return;
    }
    $(se);
  }, We = (R) => {
    R.key === "Enter" && (R.stopPropagation(), O([n]), we());
  }, $t = (R) => {
    R.stopPropagation(), R.preventDefault(), !n.isEditing && (m || O([n]), u(n), d(R, !0));
  }, wt = () => {
    S("hdgrfm-visible");
  }, je = () => {
    !m && S("hdgrfm-hidden");
  }, Re = (R) => {
    R.target.checked ? O((se) => [...se, n]) : O(
      (se) => se.filter((ie) => ie.name !== n.name && ie.path !== n.path)
    ), y(R.target.checked);
  }, st = (R) => {
    ne.current && R.dataTransfer.setDragImage(ne.current, 30, 50), R.dataTransfer.effectAllowed = "copy", U(!0);
  }, _e = () => K(null), ot = (R) => {
    R.preventDefault(), m || !n.isDirectory ? R.dataTransfer.dropEffect = "none" : (w({ x: R.clientX, y: R.clientY + 12 }), R.dataTransfer.dropEffect = "copy", F("hdgrfm-file-drop-zone"));
  }, ee = (R) => {
    const se = R.relatedTarget;
    R.currentTarget && se && !R.currentTarget.contains(se) && (F((ie) => ie && ""), w(null)), se || (F((ie) => ie && ""), w(null));
  }, Ce = (R) => {
    R.preventDefault(), !(m || !n.isDirectory) && (G(n), F((se) => se && ""), w(null));
  };
  return H(() => {
    y(l.includes(e)), S(
      l.includes(e) ? "hdgrfm-visible" : "hdgrfm-hidden"
    );
  }, [l]), /* @__PURE__ */ P(
    "div",
    {
      className: `hdgrfm-file-item-container ${T} ${m || n.isEditing ? "hdgrfm-file-selected" : ""} ${ue ? "hdgrfm-file-moving" : ""}`,
      tabIndex: 0,
      title: n.name,
      onClick: vt,
      onKeyDown: We,
      onContextMenu: $t,
      onMouseOver: wt,
      onMouseLeave: je,
      draggable: m && h,
      onDragStart: st,
      onDragEnd: _e,
      onDragEnter: ot,
      onDragOver: ot,
      onDragLeave: ee,
      onDrop: Ce,
      children: [
        b === "list" && /* @__PURE__ */ p("div", { className: "hdgrfm-file-select", onClick: (R) => R.stopPropagation(), children: /* @__PURE__ */ p(
          Vs,
          {
            name: n.name,
            id: n.name,
            checked: m,
            className: `hdgrfm-selection-checkbox ${x}`,
            onChange: Re
          }
        ) }),
        /* @__PURE__ */ P("div", { className: "hdgrfm-file-item", style: b === "list" ? { width: f.name } : void 0, children: [
          b !== "list" && !n.isEditing && /* @__PURE__ */ p("div", { onClick: (R) => R.stopPropagation(), children: /* @__PURE__ */ p(
            Vs,
            {
              name: n.name,
              id: n.name,
              checked: m,
              className: `hdgrfm-selection-checkbox ${x}`,
              onChange: Re
            }
          ) }),
          n.isDirectory ? /* @__PURE__ */ p(D, { icon: sn, size: k }) : /* @__PURE__ */ p(de, { children: C[n.name?.split(".").pop()?.toLowerCase() || ""] ?? /* @__PURE__ */ p(D, { icon: At, size: k }) }),
          n.isEditing ? /* @__PURE__ */ p("div", { className: `hdgrfm-rename-file-container hdgrfm-${b}`, children: c.actionType === "createFolder" ? /* @__PURE__ */ p(
            iR,
            {
              filesViewRef: a,
              file: n,
              onCreateFolder: s,
              triggerAction: c
            }
          ) : /* @__PURE__ */ p(
            cR,
            {
              filesViewRef: a,
              file: n,
              onRename: o,
              triggerAction: c
            }
          ) }) : /* @__PURE__ */ p("span", { className: "hdgrfm-text-truncate hdgrfm-file-name", children: n.name })
        ] }),
        b === "list" && /* @__PURE__ */ P(de, { children: [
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
          t.map((R) => /* @__PURE__ */ p(
            "div",
            {
              className: "hdgrfm-custom-column-cell",
              style: { width: f[R.id] || R.width || 150 },
              children: R.render ? R.render(n, { index: e, selected: m }) : null
            },
            R.id
          ))
        ] }),
        N && /* @__PURE__ */ P(
          "div",
          {
            style: {
              top: `${N.y}px`,
              left: `${N.x}px`
            },
            className: "hdgrfm-drag-move-tooltip",
            children: [
              "Move to ",
              /* @__PURE__ */ p("span", { className: "hdgrfm-drop-zone-file-name", children: n.name })
            ]
          }
        ),
        /* @__PURE__ */ p("div", { ref: ne, className: "hdgrfm-drag-icon", children: n.isDirectory ? /* @__PURE__ */ p(D, { icon: sn, size: ts }) : /* @__PURE__ */ p(de, { children: Y[n.name?.split(".").pop()?.toLowerCase() || ""] ?? /* @__PURE__ */ p(D, { icon: At, size: ts }) }) })
      ]
    }
  );
}, uR = ({
  subMenuRef: t,
  list: e,
  position: n = "right"
}) => /* @__PURE__ */ p("ul", { ref: t, className: `hdgrfm-sub-menu hdgrfm-${n}`, children: e?.map((s) => /* @__PURE__ */ P("li", { onClick: s.onClick, children: [
  /* @__PURE__ */ p("span", { className: "hdgrfm-item-selected", children: s.selected && /* @__PURE__ */ p(D, { icon: Pl, size: 13 }) }),
  s.icon,
  /* @__PURE__ */ p("span", { children: s.title })
] }, s.title)) }), hR = ({
  contextMenuRef: t,
  menuItems: e,
  visible: n,
  clickPosition: s
}) => {
  const [o, i] = A(0), [r, a] = A(0), [l, c] = A(
    null
  ), [d, u] = A("right"), h = B(null), g = () => {
    const { clickX: y, clickY: v } = s, $ = t.current;
    if (!$) return;
    const x = window.innerWidth, S = window.innerHeight, T = $.getBoundingClientRect(), F = T.width, N = T.height, w = x - y > F, b = S - v > N;
    w ? (i(`${y}px`), u("right")) : (i(`${y - F}px`), u("left")), a(b ? `${v}px` : `${v - N}px`);
  }, f = (y) => {
    y.preventDefault(), y.stopPropagation();
  }, m = (y) => {
    c(y);
  };
  return H(() => {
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
        return /* @__PURE__ */ P("div", { children: [
          /* @__PURE__ */ P(
            "li",
            {
              onClick: y.onClick,
              className: `${y.className ?? ""} ${x ? "hdgrfm-active" : ""}`,
              onMouseOver: () => m(v),
              children: [
                y.icon,
                /* @__PURE__ */ p("span", { children: y.title }),
                $ && /* @__PURE__ */ P(de, { children: [
                  /* @__PURE__ */ p(
                    D,
                    {
                      icon: Is,
                      size: 14,
                      className: "hdgrfm-list-expand-icon"
                    }
                  ),
                  x && /* @__PURE__ */ p(
                    uR,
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
}, pR = (t, e, n, s, o, i, r) => {
  const [a, l] = A([]), [c, d] = A(!1), [u, h] = A(!1), [g, f] = A({ clickX: 0, clickY: 0 }), [m, y] = A(null), { clipBoard: v, setClipBoard: $, handleCutCopy: x, handlePasting: S } = Tn(), { selectedFiles: T, setSelectedFiles: F, handleDownload: N } = ke(), {
    currentPath: w,
    setCurrentPath: b,
    currentPathFiles: k,
    onFolderChange: C,
    setTempNewFolder: M,
    setEditingFileId: V,
    tempNewFolder: I
  } = be(), { activeLayout: O, setActiveLayout: z } = nt(), U = oe(), K = () => {
    m && (o(m), m.isDirectory ? (b(m.path), C?.(m.path), l([]), F([])) : e && n.show("previewFile"), d(!1));
  }, G = (ee) => {
    x(ee), d(!1);
  }, ne = () => {
    S(m), d(!1);
  }, Y = () => {
    d(!1), n.show("rename");
  }, ue = () => {
    N(), d(!1);
  }, we = () => {
    d(!1), n.show("chmod");
  }, Ne = () => {
    d(!1), tt(t, "onRefresh"), $(null), F([]);
  }, vt = () => {
    n.show("createFolder"), d(!1);
  }, We = () => {
    d(!1), n.show("uploadFile");
  }, $t = () => {
    F(k), d(!1);
  }, wt = [
    {
      title: U("view"),
      icon: O === "grid" ? /* @__PURE__ */ p(D, { icon: os, size: 18 }) : /* @__PURE__ */ p(D, { icon: is, size: 18 }),
      children: [
        {
          title: U("grid"),
          icon: /* @__PURE__ */ p(D, { icon: os, size: 18 }),
          selected: O === "grid",
          onClick: () => {
            z("grid"), d(!1);
          }
        },
        {
          title: U("list"),
          icon: /* @__PURE__ */ p(D, { icon: is, size: 18 }),
          selected: O === "list",
          onClick: () => {
            z("list"), d(!1);
          }
        }
      ]
    },
    {
      title: U("refresh"),
      icon: /* @__PURE__ */ p(D, { icon: rs, size: 18, animation: "spin" }),
      onClick: Ne,
      divider: !0
    },
    {
      title: U("newFolder"),
      icon: /* @__PURE__ */ p(D, { icon: dr, size: 18, animation: "bounce" }),
      onClick: vt,
      hidden: !s.create,
      divider: !s.upload
    },
    {
      title: U("upload"),
      icon: /* @__PURE__ */ p(D, { icon: pr, size: 18, animation: "bounce" }),
      onClick: We,
      divider: !0,
      hidden: !s.upload
    },
    {
      title: U("selectAll"),
      icon: /* @__PURE__ */ p(D, { icon: Cc, size: 18, animation: "scale" }),
      onClick: $t
    }
  ], je = [
    {
      title: U("open"),
      icon: m?.isDirectory ? /* @__PURE__ */ p(D, { icon: sn, size: 20 }) : /* @__PURE__ */ p(D, { icon: At, size: 16 }),
      onClick: K,
      divider: !0
    },
    {
      title: U("refresh"),
      icon: /* @__PURE__ */ p(D, { icon: rs, size: 18, animation: "spin" }),
      onClick: Ne,
      divider: !0
    },
    {
      title: U("cut"),
      icon: /* @__PURE__ */ p(D, { icon: ur, size: 19 }),
      onClick: () => G(!0),
      divider: !m?.isDirectory && !s.copy,
      hidden: !s.move
    },
    {
      title: U("copy"),
      icon: /* @__PURE__ */ p(D, { icon: Il, size: 18 }),
      onClick: () => G(!1),
      divider: !m?.isDirectory,
      hidden: !s.copy
    },
    {
      title: U("paste"),
      icon: /* @__PURE__ */ p(D, { icon: ss, size: 18 }),
      onClick: ne,
      className: `${v ? "" : "hdgrfm-disable-paste"}`,
      hidden: !m?.isDirectory || !s.move && !s.copy,
      divider: !0
    },
    {
      title: U("rename"),
      icon: /* @__PURE__ */ p(D, { icon: cr, size: 19, animation: "wiggle" }),
      onClick: Y,
      hidden: T.length > 1 || !s.rename
    },
    {
      title: U("chmod"),
      icon: /* @__PURE__ */ p(D, { icon: bc, size: 18 }),
      onClick: we,
      hidden: !s.chmod
    },
    {
      title: U("download"),
      icon: /* @__PURE__ */ p(D, { icon: js, size: 18, animation: "bounce" }),
      onClick: ue,
      hidden: !s.download
    },
    {
      title: U("delete"),
      icon: /* @__PURE__ */ p(D, { icon: hr, size: 19, animation: "shake" }),
      onClick: () => {
        n.show("delete"), d(!1);
      },
      hidden: !s.delete
    },
    {
      title: U("compress"),
      icon: /* @__PURE__ */ p(D, { icon: lr, size: 18, animation: "bounce" }),
      onClick: () => {
        n.show("compress"), d(!1);
      },
      hidden: !s.compress || !i
    },
    {
      title: U("decompress"),
      icon: /* @__PURE__ */ p(D, { icon: ar, size: 18, animation: "bounce" }),
      onClick: () => {
        n.show("decompress"), d(!1);
      },
      hidden: !s.decompress || !r || T.length !== 1 || T[0].isDirectory
    }
  ], Re = X(() => {
    if (I) return;
    const ee = {
      _id: "temp-id-" + Date.now(),
      name: cl("New Folder", !0, k),
      isDirectory: !0,
      path: w,
      size: 0,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      isEditing: !0,
      key: "temp-" + (/* @__PURE__ */ new Date()).valueOf().toString()
    };
    M(ee);
  }, [k, w, M, I]), st = X(() => {
    const ee = a[a.length - 1], Ce = k[ee];
    if (ee === void 0 || !Ce) {
      n.close();
      return;
    }
    V(Ce._id), l([]), F([]);
  }, [a, k, n.close, V, F]), _e = () => {
    l([]), F((ee) => ee.length > 0 ? [] : ee);
  }, ot = (ee, Ce = !1) => {
    ee.preventDefault(), f({ clickX: ee.clientX, clickY: ee.clientY }), h(Ce), Ce || _e(), d(!0);
  };
  return H(() => {
    if (n.isActive)
      switch (n.actionType) {
        case "createFolder":
          Re();
          break;
        case "rename":
          st();
          break;
      }
  }, [n.isActive, n.actionType, Re, st]), H(() => {
    l([]), F([]);
  }, [w]), H(() => {
    T.length > 0 ? l(() => T.map((ee) => k.findIndex(
      (Ce) => Ce.path === ee.path
    ))) : l([]);
  }, [T, k]), {
    emptySelecCtxItems: wt,
    selecCtxItems: je,
    handleContextMenu: ot,
    unselectFiles: _e,
    visible: c,
    setVisible: d,
    setLastSelectedFile: y,
    selectedFileIndexes: a,
    clickPosition: g,
    isSelectionCtx: u
  };
}, fR = ({
  columns: t = [],
  unselectFiles: e,
  onSort: n,
  sortConfig: s,
  columnWidths: o,
  onResizeStart: i
}) => {
  const r = oe(), [a, l] = A(!1), { selectedFiles: c, setSelectedFiles: d } = ke(), { currentPathFiles: u } = be(), h = ve(() => u.length > 0 && c.length === u.length, [c, u]), g = (m) => {
    m.target.checked ? d(u) : e();
  }, f = (m) => {
    n && n(m);
  };
  return /* @__PURE__ */ P(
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
        /* @__PURE__ */ P(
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
        /* @__PURE__ */ P(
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
        /* @__PURE__ */ P(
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
        /* @__PURE__ */ P(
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
        t.map((m) => /* @__PURE__ */ P(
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
}, mR = ({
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
  const { currentPathFiles: u, sortConfig: h, setSortConfig: g } = be(), f = B(null), { activeLayout: m } = nt(), y = oe(), {
    emptySelecCtxItems: v,
    selecCtxItems: $,
    handleContextMenu: x,
    unselectFiles: S,
    visible: T,
    setVisible: F,
    setLastSelectedFile: N,
    selectedFileIndexes: w,
    clickPosition: b,
    isSelectionCtx: k
  } = pR(
    o,
    i,
    r,
    a,
    s,
    c,
    d
  ), C = Pn(() => F(!1)), M = {
    name: 300,
    modified: 150,
    size: 100,
    permissions: 100
  };
  t.forEach((z) => {
    M[z.id] = z.width || 150;
  });
  const { columnWidths: V, handleMouseDown: I } = sR(M), O = (z) => {
    let U = "asc";
    h.key === z && h.direction === "asc" && (U = "desc"), g({ key: z, direction: U });
  };
  return /* @__PURE__ */ P(
    "div",
    {
      ref: f,
      className: `hdgrfm-files hdgrfm-${m}`,
      onContextMenu: (z) => x(z, !1),
      onClick: S,
      children: [
        m === "list" && /* @__PURE__ */ p(
          fR,
          {
            columns: t,
            unselectFiles: S,
            onSort: O,
            sortConfig: h,
            columnWidths: V,
            onResizeStart: I
          }
        ),
        u?.length > 0 ? /* @__PURE__ */ p(de, { children: u.map((z, U) => /* @__PURE__ */ p(
          dR,
          {
            index: U,
            file: z,
            columns: t,
            onCreateFolder: e,
            onRename: n,
            onFileOpen: s,
            enableFilePreview: i,
            triggerAction: r,
            filesViewRef: f,
            selectedFileIndexes: w,
            handleContextMenu: x,
            setLastSelectedFile: N,
            draggable: a.move,
            formatDate: l,
            columnWidths: V
          },
          z.key || U
        )) }) : /* @__PURE__ */ p("div", { className: "hdgrfm-empty-folder", children: y("folderEmpty") }),
        /* @__PURE__ */ p(
          hR,
          {
            contextMenuRef: C.ref,
            menuItems: k ? $ : v,
            visible: T,
            clickPosition: b
          }
        )
      ]
    }
  );
}, gR = ({
  triggerAction: t,
  onDelete: e,
  trash: n
}) => {
  const [s, o] = A(""), { selectedFiles: i, setSelectedFiles: r } = ke(), a = oe();
  H(() => {
    o(() => i.length === 1 ? a("deleteItemConfirm", { fileName: i[0].name }) : i.length > 1 ? a("deleteItemsConfirm", { count: i.length }) : "");
  }, [a, i]);
  const l = (c) => {
    e(i, c), r([]), t.close();
  };
  return /* @__PURE__ */ P("div", { className: "hdgrfm-file-delete-confirm", children: [
    /* @__PURE__ */ p("p", { className: "hdgrfm-file-delete-confirm-text", children: s }),
    /* @__PURE__ */ P("div", { className: "hdgrfm-file-delete-confirm-actions", children: [
      n && /* @__PURE__ */ p(ye, { type: "primary", onClick: () => l(!0), children: a("moveToTrash") }),
      /* @__PURE__ */ p(ye, { type: "danger", onClick: () => l(!1), children: a("delete") }),
      /* @__PURE__ */ p(ye, { type: "secondary", onClick: () => t.close(), children: a("cancel") })
    ] })
  ] });
}, yR = ({
  percent: t = 0,
  isCanceled: e = !1,
  isCompleted: n = !1,
  error: s
}) => {
  const o = oe();
  return /* @__PURE__ */ P("div", { role: "progressbar", className: "hdgrfm-fm-progress", children: [
    !s && /* @__PURE__ */ p("div", { className: "hdgrfm-fm-progress-bar", children: /* @__PURE__ */ p(
      "div",
      {
        className: "hdgrfm-fm-progress-bar-fill",
        style: { width: `${t}%` }
      }
    ) }),
    e ? /* @__PURE__ */ p("span", { className: "hdgrfm-fm-upload-canceled", children: o("canceled") }) : s ? /* @__PURE__ */ p("span", { className: "hdgrfm-fm-upload-canceled", children: s }) : /* @__PURE__ */ p("div", { className: "hdgrfm-fm-progress-status", children: /* @__PURE__ */ p("span", { children: n ? o("completed") : o("percentDone", { percent: t }) }) })
  ] });
}, fl = $l(({
  id: t,
  fileData: e,
  setFiles: n,
  setIsUploading: s,
  onUpload: o,
  onFileUploaded: i,
  handleFileRemove: r
}) => {
  const [a, l] = A(0), [c, d] = A(!1), [u, h] = A(!1), [g, f] = A(!1), m = vn(33), { onError: y } = Cn(), v = oe(), $ = B(!1), x = X((w) => {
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
      (k) => k.map((C) => C.id === t ? { ...C, error: b.message } : C)
    ), f(!0), y(b);
  }, [t, y, n, v, x]), T = X(async (w) => {
    if (!w.error)
      try {
        if (x(!0), !o)
          throw new Error("Upload handler not provided");
        const b = await o(w.file, (k) => {
          l(k);
        });
        return x(!1), l(100), d(!0), i(b), b;
      } catch (b) {
        throw x(!1), S(b), b.message || "Upload failed";
      }
  }, [S, i, o, x]);
  H(() => {
    $.current || ($.current = !0, T(e));
  }, []);
  const F = X(() => {
    x(!1), h(!0), l(0);
  }, [x]), N = X(() => {
    e?.file && (n(
      (w) => w.map((b) => b.id === t ? { ...b, error: void 0 } : b)
    ), T({ ...e, error: void 0 }), h(!1), f(!1));
  }, [e, T, t, n]);
  return e.removed ? null : /* @__PURE__ */ P("li", { children: [
    /* @__PURE__ */ p("div", { className: "hdgrfm-file-icon", children: m[ut(e.file?.name)] ?? /* @__PURE__ */ p(D, { icon: At, size: 33 }) }),
    /* @__PURE__ */ P("div", { className: "hdgrfm-file", children: [
      /* @__PURE__ */ P("div", { className: "hdgrfm-file-details", children: [
        /* @__PURE__ */ P("div", { className: "hdgrfm-file-info", children: [
          /* @__PURE__ */ p("span", { className: "hdgrfm-file-name hdgrfm-text-truncate", title: e.file?.name, children: e.file?.name }),
          /* @__PURE__ */ p("span", { className: "hdgrfm-file-size", children: Nn(e.file?.size) })
        ] }),
        c ? /* @__PURE__ */ p("div", { title: v("uploaded"), className: "hdgrfm-upload-success", children: /* @__PURE__ */ p(D, { icon: El }) }) : u || g ? /* @__PURE__ */ p("div", { className: "hdgrfm-retry-upload", title: "Retry", onClick: N, children: /* @__PURE__ */ p(D, { icon: wc }) }) : /* @__PURE__ */ p(
          "div",
          {
            className: "hdgrfm-rm-file",
            title: e.error ? v("remove") : v("abortUpload"),
            onClick: e.error ? () => r(t) : F,
            children: /* @__PURE__ */ p(D, { icon: Os })
          }
        )
      ] }),
      /* @__PURE__ */ p(
        yR,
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
fl.displayName = "UploadItem";
const vR = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`, $R = ({
  onUpload: t,
  maxFileSize: e,
  acceptedFileTypes: n,
  onFileUploading: s,
  onFileUploaded: o
}) => {
  const [i, r] = A([]), [a, l] = A(!1), [c, d] = A({}), { currentFolder: u } = be(), { onError: h } = Cn(), g = B(null), f = oe(), m = X((b) => {
    b.key === "Enter" && g.current?.click();
  }, []), y = X((b) => {
    if (n && !n.includes(ut(b.name)))
      return f("fileTypeNotAllowed");
    if (e && b.size > e)
      return `${f("maxUploadSize")} ${Nn(e, 0)}.`;
  }, [n, e, f]), v = X((b) => {
    r((k) => {
      const C = b.filter(
        (V) => !k.some((I) => I.file.name.toLowerCase() === V.name.toLowerCase())
      );
      if (C.length === 0)
        return k;
      const M = C.map((V) => {
        const I = s(V, u), O = y(V);
        return O && h({ type: "upload", message: O }), {
          id: vR(),
          file: V,
          appendData: I,
          ...O && { error: O }
        };
      });
      return [...k, ...M];
    });
  }, [y, u, h, s]), $ = X((b) => {
    b.preventDefault(), l(!1), v(Array.from(b.dataTransfer.files));
  }, [v]), x = X((b) => {
    b.preventDefault();
  }, []), S = X(() => {
    l(!0);
  }, []), T = X(() => {
    l(!1);
  }, []), F = X((b) => {
    b.target.files && (v(Array.from(b.target.files)), b.target.value = "");
  }, [v]), N = X((b) => {
    r((k) => {
      const C = k.map((M) => M.id === b ? { ...M, removed: !0 } : M);
      return C.every((M) => !!M.removed) ? [] : C;
    });
  }, []), w = Object.values(c).some(Boolean);
  return /* @__PURE__ */ P("div", { className: `hdgrfm-fm-upload-file ${i.length > 0 ? "hdgrfm-file-selcted" : ""}`, children: [
    /* @__PURE__ */ P("div", { className: "hdgrfm-select-files", children: [
      /* @__PURE__ */ p(
        "div",
        {
          className: `hdgrfm-draggable-file-input ${a ? "hdgrfm-dragging" : ""}`,
          onDrop: $,
          onDragOver: x,
          onDragEnter: S,
          onDragLeave: T,
          children: /* @__PURE__ */ P("div", { className: "hdgrfm-input-text", children: [
            /* @__PURE__ */ p(D, { icon: Vl, size: 30, animation: "bounce" }),
            /* @__PURE__ */ p("span", { children: f("dragFileToUpload") })
          ] })
        }
      ),
      /* @__PURE__ */ p("div", { className: "hdgrfm-btn-choose-file", children: /* @__PURE__ */ P(ye, { padding: "0", onKeyDown: m, children: [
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
    i.length > 0 && /* @__PURE__ */ P("div", { className: "hdgrfm-files-progress", children: [
      /* @__PURE__ */ p("div", { className: "hdgrfm-heading", children: w ? /* @__PURE__ */ P(de, { children: [
        /* @__PURE__ */ p("h2", { children: f("uploading") }),
        /* @__PURE__ */ p(Us, { loading: !0, className: "hdgrfm-upload-loading" })
      ] }) : /* @__PURE__ */ p("h2", { children: f("completed") }) }),
      /* @__PURE__ */ p("ul", { children: i.map((b) => /* @__PURE__ */ p(
        fl,
        {
          id: b.id,
          fileData: b,
          setFiles: r,
          onUpload: t,
          setIsUploading: d,
          onFileUploaded: o,
          handleFileRemove: N
        },
        b.id
      )) })
    ] })
  ] });
}, wR = ({ triggerAction: t, onChmod: e }) => {
  const { selectedFiles: n } = ke(), s = oe(), [o, i] = A({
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
      const S = parseInt(y[x] || "0"), T = $[x];
      v[T] = {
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
  return /* @__PURE__ */ P("div", { className: "hdgrfm-fm-chmod-container", children: [
    /* @__PURE__ */ P("table", { className: "hdgrfm-fm-chmod-table", children: [
      /* @__PURE__ */ p("thead", { children: /* @__PURE__ */ P("tr", { children: [
        /* @__PURE__ */ p("th", {}),
        /* @__PURE__ */ p("th", { children: s("read") }),
        /* @__PURE__ */ p("th", { children: s("write") }),
        /* @__PURE__ */ p("th", { children: s("execute") })
      ] }) }),
      /* @__PURE__ */ p("tbody", { children: f.map((y) => /* @__PURE__ */ P("tr", { children: [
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
    /* @__PURE__ */ P("div", { className: "hdgrfm-fm-chmod-preview", children: [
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
    /* @__PURE__ */ P("div", { className: "hdgrfm-fm-chmod-action", children: [
      /* @__PURE__ */ p(ye, { type: "secondary", onClick: t.close, children: s("cancel") }),
      /* @__PURE__ */ p(ye, { type: "primary", onClick: g, children: s("apply") })
    ] })
  ] });
}, xR = ({
  triggerAction: t,
  onCompress: e
}) => {
  const { selectedFiles: n } = ke(), s = oe(), [o, i] = A("");
  H(() => {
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
  return /* @__PURE__ */ P("div", { className: "hdgrfm-fm-compress-container", children: [
    /* @__PURE__ */ P("div", { className: "hdgrfm-fm-compress-input-group", children: [
      /* @__PURE__ */ p("label", { children: s("name") }),
      /* @__PURE__ */ P("div", { className: "hdgrfm-fm-compress-input-wrapper", children: [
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
    /* @__PURE__ */ P("div", { className: "hdgrfm-fm-compress-actions", children: [
      /* @__PURE__ */ p(ye, { type: "secondary", onClick: t.close, children: s("cancel") }),
      /* @__PURE__ */ p(ye, { type: "primary", onClick: r, children: s("compress") })
    ] })
  ] });
}, SR = ({
  triggerAction: t,
  onDecompress: e
}) => {
  const { selectedFiles: n } = ke(), { currentPath: s } = be(), o = oe(), [i, r] = A(s || "/");
  H(() => {
  }, [n]);
  const a = () => {
    e(n, i), t.close();
  }, l = (c) => {
    c.key === "Enter" && a();
  };
  return /* @__PURE__ */ P("div", { className: "hdgrfm-fm-decompress-container", children: [
    /* @__PURE__ */ P("div", { className: "hdgrfm-fm-decompress-input-group", children: [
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
    /* @__PURE__ */ P("div", { className: "hdgrfm-fm-decompress-actions", children: [
      /* @__PURE__ */ p(ye, { type: "secondary", onClick: t.close, children: o("cancel") }),
      /* @__PURE__ */ p(ye, { type: "primary", onClick: a, children: o("decompress") })
    ] })
  ] });
}, er = ["jpg", "jpeg", "png"], tr = ["mp4", "mov", "avi"], nr = ["mp3", "wav", "m4a"], sr = ["txt", "pdf"], bR = ({
  filePreviewPath: t,
  filePreviewComponent: e
}) => {
  const [n, s] = A(!0), [o, i] = A(!1), { selectedFiles: r, handleDownload: a } = ke(), l = vn(73), c = r[0], d = c ? ut(c.name)?.toLowerCase() : "", u = `${t}${c?.path}`, h = oe(), g = ve(() => {
    if (c)
      return e?.(c);
  }, [e, c]), f = () => {
    s(!1), i(!1);
  }, m = () => {
    s(!1), i(!0);
  }, y = () => {
    a();
  };
  return or.isValidElement(g) ? g : c ? /* @__PURE__ */ P(
    "section",
    {
      className: `hdgrfm-file-previewer ${d === "pdf" ? "hdgrfm-pdf-previewer" : ""}`,
      children: [
        o || ![
          ...er,
          ...tr,
          ...nr,
          ...sr
        ].includes(d) && /* @__PURE__ */ P("div", { className: "hdgrfm-preview-error", children: [
          /* @__PURE__ */ p("span", { className: "hdgrfm-error-icon", children: l[d] ?? /* @__PURE__ */ p(D, { icon: Jl, size: 73 }) }),
          /* @__PURE__ */ p("span", { className: "hdgrfm-error-msg", children: h("previewUnavailable") }),
          /* @__PURE__ */ P("div", { className: "hdgrfm-file-info", children: [
            /* @__PURE__ */ p("span", { className: "hdgrfm-file-name", children: c.name }),
            c.size && /* @__PURE__ */ p("span", { children: "-" }),
            /* @__PURE__ */ p("span", { className: "hdgrfm-file-size", children: Nn(c.size ?? 0) })
          ] }),
          /* @__PURE__ */ p(ye, { onClick: y, padding: "0.45rem .9rem", children: /* @__PURE__ */ P("div", { className: "hdgrfm-download-btn", children: [
            /* @__PURE__ */ p(D, { icon: js, size: 18 }),
            /* @__PURE__ */ p("span", { children: h("download") })
          ] }) })
        ] }),
        er.includes(d) && /* @__PURE__ */ P(de, { children: [
          /* @__PURE__ */ p(Us, { loading: n }),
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
        tr.includes(d) && /* @__PURE__ */ p("video", { src: u, className: "hdgrfm-video-preview", controls: !0, autoPlay: !0 }),
        nr.includes(d) && /* @__PURE__ */ p("audio", { src: u, controls: !0, autoPlay: !0, className: "hdgrfm-audio-preview" }),
        sr.includes(d) && /* @__PURE__ */ p(de, { children: /* @__PURE__ */ p(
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
}, re = {
  createFolder: ["Alt", "Shift", "N"],
  uploadFiles: ["Control", "U"],
  cut: ["Control", "X"],
  copy: ["Control", "C"],
  paste: ["Control", "V"],
  rename: ["F2"],
  download: ["Control", "D"],
  delete: ["Delete"],
  selectAll: ["Control", "A"],
  selectArrows: ["Shift", "Arrows"],
  // (pending)
  navigation: ["Arrows"],
  // (pending)
  jumpToFirst: ["Home"],
  jumpToLast: ["End"],
  listLayout: ["Control", "Shift", "!"],
  // Act as Ctrl + Shift + 1 but could cause problems for QWERTZ or DVORAK etc. keyborad layouts.
  gridLayout: ["Control", "Shift", "@"],
  // Act as Ctrl + Shift + 2 but could cause problems for QWERTZ or DVORAK etc. keyborad layouts.
  refresh: ["F5"],
  clearSelection: ["Escape"],
  showShortcuts: ["?"]
}, kR = () => /* @__PURE__ */ p("div", { className: "hdgrfm-shortcuts-modal", style: { maxHeight: "60vh", overflowY: "auto", padding: "0px 10px" }, children: /* @__PURE__ */ p("ul", { style: { listStyle: "none", padding: 0, margin: 0 }, children: Object.entries(re).map(([t, e]) => /* @__PURE__ */ P("li", { style: { display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #e5e7eb" }, children: [
  /* @__PURE__ */ p("span", { style: { color: "#374151", fontWeight: 500 }, children: t.replace(/([A-Z])/g, " $1").replace(/^./, (n) => n.toUpperCase()).trim() }),
  /* @__PURE__ */ p("span", { style: { display: "flex", gap: "4px", alignItems: "center" }, children: e.map((n, s) => /* @__PURE__ */ P(or.Fragment, { children: [
    /* @__PURE__ */ p("kbd", { style: {
      backgroundColor: "#f3f4f6",
      padding: "4px 8px",
      borderRadius: "4px",
      fontSize: "12px",
      border: "1px solid #d1d5db",
      boxShadow: "0 1px 1px rgba(0,0,0,0.1)"
    }, children: n }),
    s < e.length - 1 && /* @__PURE__ */ p("span", { style: { color: "#9ca3af" }, children: "+" })
  ] }, n)) })
] }, t)) }) }), ns = (t) => t.toLowerCase(), ce = (t, e, n = !1) => {
  const s = B(/* @__PURE__ */ new Set([])), o = ve(() => new Set(t.map((l) => ns(l))), [t]), i = (l) => {
    if (l.repeat) return;
    if (s.current.add(ns(l.key)), Array.from(o).every(
      (d) => s.current.has(d)
    ) && !n) {
      l.preventDefault(), e(l);
      return;
    }
  }, r = (l) => {
    s.current.delete(ns(l.key));
  }, a = () => {
    s.current.clear();
  };
  H(() => (window.addEventListener("keydown", i), window.addEventListener("keyup", r), window.addEventListener("blur", a), () => {
    window.removeEventListener("keydown", i), window.removeEventListener("keyup", r), window.removeEventListener("blur", a);
  }), [o, e, n]);
}, CR = (t, e, n) => {
  const { setClipBoard: s, handleCutCopy: o, handlePasting: i } = Tn(), { currentFolder: r, currentPathFiles: a } = be(), { selectedFiles: l, setSelectedFiles: c, handleDownload: d } = ke(), { setActiveLayout: u } = nt(), h = () => {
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
  }, T = () => {
    if (a.length > 0) {
      const M = a[a.length - 1];
      M && c([M]);
    }
  }, F = () => {
    c(a);
  }, N = () => {
    c((M) => M.length > 0 ? [] : M);
  }, w = () => {
    tt(e, "onRefresh"), s(null), c([]);
  }, b = () => {
    u("grid");
  }, k = () => {
    u("list");
  }, C = () => {
    t.show("shortcuts");
  };
  ce(re.showShortcuts, C, t.isActive), ce(re.createFolder, h, t.isActive), ce(re.uploadFiles, g, t.isActive), ce(re.cut, f, t.isActive), ce(re.copy, m, t.isActive), ce(re.paste, y, t.isActive), ce(re.rename, v, t.isActive), ce(re.download, $, t.isActive), ce(re.delete, x, t.isActive), ce(re.jumpToFirst, S, t.isActive), ce(re.jumpToLast, T, t.isActive), ce(re.selectAll, F, t.isActive), ce(re.clearSelection, N, t.isActive), ce(re.refresh, w, t.isActive), ce(re.gridLayout, b, t.isActive), ce(re.listLayout, k, t.isActive);
}, TR = ({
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
  const [m, y] = A(null), { selectedFiles: v } = ke(), $ = oe();
  CR(h, a, g);
  const x = {
    uploadFile: {
      title: $("upload"),
      component: /* @__PURE__ */ p(
        $R,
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
        gR,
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
        bR,
        {
          filePreviewPath: c,
          filePreviewComponent: d
        }
      ),
      width: "50%"
    },
    chmod: {
      title: $("chmod"),
      component: /* @__PURE__ */ p(wR, { triggerAction: h, onChmod: o }),
      width: "30%"
    },
    compress: {
      title: $("compress"),
      component: i ? /* @__PURE__ */ p(xR, { triggerAction: h, onCompress: i }) : /* @__PURE__ */ p(de, {}),
      width: "30%"
    },
    decompress: {
      title: $("decompress"),
      component: r ? /* @__PURE__ */ p(
        SR,
        {
          triggerAction: h,
          onDecompress: r
        }
      ) : /* @__PURE__ */ p(de, {}),
      width: "30%"
    },
    shortcuts: {
      title: "Keyboard Shortcuts",
      component: /* @__PURE__ */ p(kR, {}),
      width: "400px"
    }
  };
  return H(() => {
    if (h.isActive && h.actionType) {
      const S = h.actionType;
      x[S] ? (S === "previewFile" && (x[S].title = v[0]?.name ?? $("preview")), y(x[S])) : y(null);
    } else
      y(null);
  }, [h.isActive, h.actionType, v, $]), m ? /* @__PURE__ */ p(
    pl,
    {
      heading: m.title,
      show: h.isActive,
      setShow: h.close,
      dialogWidth: m.width,
      children: m?.component
    }
  ) : null;
}, FR = () => {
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
}, PR = (t, e) => {
  const [n, s] = A({
    col1: t,
    col2: e
  }), [o, i] = A(!1), r = B(null);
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
}, NR = (t) => {
  if (!t || isNaN(Date.parse(t.toString())))
    return "";
  const e = new Date(t);
  let n = e.getHours();
  const s = e.getMinutes(), o = n >= 12 ? "PM" : "AM";
  n = n % 12, n = n || 12;
  const i = e.getMonth() + 1, r = e.getDate(), a = e.getFullYear();
  return `${i}/${r}/${a} ${n}:${s < 10 ? "0" + s : s} ${o}`;
}, AR = {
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
}, VR = ({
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
  onError: T = () => {
  },
  layout: F = "list",
  enableFilePreview: N = !0,
  maxFileSize: w,
  filePreviewPath: b,
  acceptedFileTypes: k,
  height: C = "600px",
  width: M = "100%",
  initialPath: V = "",
  filePreviewComponent: I,
  primaryColor: O = "#6155b4",
  fontFamily: z = "inherit",
  language: U = "en-US",
  permissions: K = {},
  collapsibleNav: G = !1,
  defaultNavExpanded: ne = !0,
  className: Y = "",
  style: ue = {},
  formatDate: we = NR,
  theme: Ne = "dark",
  trash: vt = !1
}) => {
  const [We, $t] = A(ne), [wt, je] = A(!1), Re = FR(), {
    containerRef: st,
    colSizes: _e,
    isDragging: ot,
    handleMouseMove: ee,
    handleMouseUp: Ce,
    handleMouseDown: R
  } = PR(20, 80), se = B(null), [ie, ze] = A(!1);
  H(() => {
    const he = () => {
      ze(!!document.fullscreenElement);
    };
    return document.addEventListener("fullscreenchange", he), () => {
      document.removeEventListener("fullscreenchange", he);
    };
  }, []);
  const Oe = async () => {
    const he = se.current;
    document.fullscreenElement ? document.exitFullscreen && await document.exitFullscreen() : he?.requestFullscreen ? await he.requestFullscreen() : he?.webkitRequestFullscreen ? await he.webkitRequestFullscreen() : he?.msRequestFullscreen && await he.msRequestFullscreen();
  }, Ot = {
    // @ts-ignore
    "--fm-font-family": z,
    "--fm-primary-color": O,
    height: C,
    width: M
  }, xt = ve(
    () => ({ ...AR, ...K }),
    [K]
  ), An = () => {
    v && v();
  }, En = (he, Dn) => {
    g && (je(!0), g(he, Dn, (Ye) => {
      je(!1), !Ye.status && Ye.message && T({ type: "compress", message: Ye.message });
    }));
  }, Mn = (he, Dn) => {
    f && (je(!0), f(he, Dn, (Ye) => {
      je(!1), !Ye.status && Ye.message && T({ type: "decompress", message: Ye.message });
    }));
  };
  return /* @__PURE__ */ P(
    "main",
    {
      ref: se,
      "data-theme": Ne,
      className: `hdgrfm-file-explorer ${Y}`,
      onContextMenu: (he) => he.preventDefault(),
      style: { ...Ot, ...ue },
      children: [
        /* @__PURE__ */ p(Us, { loading: s || wt }),
        /* @__PURE__ */ p(rR, { theme: Ne, children: /* @__PURE__ */ p(XL, { language: U, children: /* @__PURE__ */ p(Ef, { filesData: t, onError: T, children: /* @__PURE__ */ p(
          Df,
          {
            initialPath: V,
            onFolderChange: x,
            children: /* @__PURE__ */ p(
              Vf,
              {
                onDownload: u,
                onSelectionChange: S,
                children: /* @__PURE__ */ p(Lf, { onPaste: c, onCut: a, onCopy: l, children: /* @__PURE__ */ P(Rf, { layout: F, children: [
                  /* @__PURE__ */ p(
                    ZL,
                    {
                      onLayoutChange: y,
                      onRefresh: An,
                      triggerAction: Re,
                      permissions: xt,
                      isFullScreen: ie,
                      onFullScreenToggle: Oe,
                      onCompress: En,
                      onDecompress: Mn
                    }
                  ),
                  /* @__PURE__ */ P(
                    "section",
                    {
                      ref: st,
                      onMouseMove: ee,
                      onMouseUp: Ce,
                      className: "hdgrfm-files-container",
                      children: [
                        /* @__PURE__ */ P(
                          "div",
                          {
                            className: `hdgrfm-navigation-pane ${We ? "hdgrfm-open" : "hdgrfm-closed"}`,
                            style: {
                              width: _e.col1 + "%"
                            },
                            children: [
                              /* @__PURE__ */ p(eR, { onFileOpen: $ }),
                              /* @__PURE__ */ p(
                                "div",
                                {
                                  className: `hdgrfm-sidebar-resize ${ot ? "hdgrfm-sidebar-dragging" : ""}`,
                                  onMouseDown: R
                                }
                              )
                            ]
                          }
                        ),
                        /* @__PURE__ */ P(
                          "div",
                          {
                            className: "hdgrfm-folders-preview",
                            style: {
                              width: (We ? _e.col2 : 100) + "%"
                            },
                            children: [
                              /* @__PURE__ */ p(
                                tR,
                                {
                                  collapsibleNav: G,
                                  isNavigationPaneOpen: We,
                                  setNavigationPaneOpen: $t
                                }
                              ),
                              /* @__PURE__ */ p(
                                mR,
                                {
                                  columns: e,
                                  onCreateFolder: o,
                                  onRename: d,
                                  onFileOpen: $,
                                  onRefresh: An,
                                  enableFilePreview: N,
                                  triggerAction: Re,
                                  permissions: xt,
                                  formatDate: we,
                                  onCompress: En,
                                  onDecompress: Mn
                                }
                              )
                            ]
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ p(
                    TR,
                    {
                      onUpload: n,
                      onFileUploading: i,
                      onFileUploaded: r,
                      onDelete: h,
                      onChmod: m,
                      onCompress: En,
                      onDecompress: Mn,
                      onRefresh: An,
                      maxFileSize: w,
                      filePreviewPath: b,
                      filePreviewComponent: I,
                      acceptedFileTypes: k,
                      triggerAction: Re,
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
  VR as FileManager
};

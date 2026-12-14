import { j as e, H as B, as as U, a0 as V, at as W, au as $, av as O, aw as Q, ax as I, ay as D, X as G, az as H, ad as X, F as K, M as A, aA as J, aB as Y } from "./ui-vendor-Lnawd-40.js";
import { r as x, b as Z } from "./react-vendor-C54eoJNz.js";
import { R } from "./index-DE0T3gwS.js";
import "./syntax-highlighter-aNFqcRiR.js";
const ee = "/quick-interview/assets/answer-sample-DmfEWHCo.wav", se = [{ label: "\u81EA\u4FE1\u5EA6", value: "82%" }, { label: "\u6E05\u6670\u5EA6", value: "91%" }, { label: "\u8BC1\u636E", value: "7 \u9879" }, { label: "\u8282\u594F", value: "1.08x" }], v = [4, 3322, 2887, 2660, 2052, 836, 2438, 2609, 3716, 1048, 1568, 972, 1978, 466, 3659, 391, 1998, 1751, 3666, 5141, 384, 2743, 2619, 718, 573, 532, 4019, 944, 3730, 2050, 39, 0, 0, 4, 6991, 5917, 459, 2186, 849, 2071, 476, 5865, 4090, 659, 1019, 997, 716, 1860, 1063, 2515, 312, 2416, 1505, 2670, 2957, 406, 1371, 1289, 761, 420, 5644, 3092, 4473, 198], g = 7;
function ne({ audio: a }) {
  const s = x.useRef(null);
  return x.useEffect(() => {
    const r = s.current, i = r == null ? void 0 : r.getContext("2d"), o = a.current;
    if (!r || !i || !o) return;
    const m = getComputedStyle(r), d = i.createLinearGradient(-250, 180, 220, -190);
    d.addColorStop(0, m.getPropertyValue("--signal-shadow")), d.addColorStop(0.52, m.getPropertyValue("--color-accent")), d.addColorStop(1, m.getPropertyValue("--signal-core"));
    const t = window.matchMedia("(prefers-reduced-motion: reduce)"), c = window.matchMedia("(max-width: 40rem)");
    let j = 0, n = true;
    const h = () => {
      const u = t.matches || o.ended ? 0 : o.currentTime, _ = u / g * v.length, f = Math.floor(_), F = ((v[f] || 0) * (1 - _ + f) + (v[f + 1] || 0) * (_ - f)) / 7e3;
      i.clearRect(-340, -280, 700, 560), i.strokeStyle = d;
      const w = c.matches ? 68 : 132;
      i.lineWidth = c.matches ? 1.7 : 0.95;
      const C = Math.PI * 2;
      for (let b = 0; b < w; b++) {
        const M = b / w * C;
        i.globalAlpha = 0.22 + 0.48 * (0.5 + 0.5 * Math.cos(M - 0.65)), i.beginPath();
        for (let N = 0; N <= 240; N++) {
          const p = N / 240 * C, S = M + p * 2 + 0.55 * Math.sin(3 * p + u * 0.6) + u * 0.32, E = 72 + 14 * Math.cos(3 * p - 0.5 + u) + 12 * F, L = 153 + E * Math.cos(S) + 18 * Math.sin(3 * p + u * 0.45), T = L * Math.cos(p), P = L * Math.sin(p), q = E * Math.sin(S) + 52 * Math.sin(2 * p + 1.2 + u * 0.62);
          i.lineTo((T + 0.19 * P) * 1.1, P * 0.69 + q * 0.76 - 0.2 * T);
        }
        i.stroke();
      }
    }, l = () => {
      cancelAnimationFrame(j), n && (h(), !t.matches && !o.paused && !o.ended && (j = requestAnimationFrame(l)));
    }, k = new IntersectionObserver(([u]) => {
      n = u.isIntersecting, l();
    });
    return k.observe(r), i.setTransform(2, 0, 0, 1.9, 610, 488), l(), t.addEventListener("change", l), c.addEventListener("change", l), o.addEventListener("playing", l), o.addEventListener("ended", l), () => {
      cancelAnimationFrame(j), k.disconnect(), t.removeEventListener("change", l), c.removeEventListener("change", l), o.removeEventListener("playing", l), o.removeEventListener("ended", l);
    };
  }, [a]), e.jsx("canvas", { ref: s, className: "signal-room__visual", width: 1280, height: 960, "aria-hidden": "true" });
}
function ae() {
  const a = x.useRef(null), [s, r] = x.useState("idle"), [i, o] = x.useState(0), m = s === "playing", d = s === "ended", t = { idle: "\u64AD\u653E\u8BAD\u7EC3\u6F14\u793A", playing: "\u6682\u505C\u8BAD\u7EC3\u6F14\u793A", paused: "\u7EE7\u7EED\u8BAD\u7EC3\u6F14\u793A", ended: "\u91CD\u65B0\u64AD\u653E\u8BAD\u7EC3\u6F14\u793A", error: "\u91CD\u8BD5\u64AD\u653E" }[s], c = (n) => {
    const h = n.currentTarget, l = (n.clientX - h.getBoundingClientRect().left) / h.clientWidth;
    h.title = `\u56DE\u7B54\u7247\u6BB5 00:0${Math.floor(Math.max(0, Math.min(1, l)) * g)}`;
  }, j = () => {
    const n = a.current;
    if (n) {
      if (!n.paused) {
        n.pause();
        return;
      }
      s === "error" && n.load(), d && (n.currentTime = 0), n.play().catch((h) => {
        h.name !== "AbortError" && r("error");
      });
    }
  };
  return e.jsxs("figure", { className: "signal-room", "aria-label": "\u4EA7\u54C1\u8BBE\u8BA1\u5E08\u6A21\u62DF\u9762\u8BD5\u793A\u4F8B", children: [e.jsx("audio", { ref: a, src: ee, preload: "none", onPlay: () => r("playing"), onPause: ({ currentTarget: n }) => {
    !n.ended && !n.error && r("paused");
  }, onTimeUpdate: (n) => o(n.currentTarget.currentTime), onEnded: () => r("ended"), onError: () => r("error") }), e.jsxs("div", { className: "signal-room__stage", children: [e.jsx(ne, { audio: a }), s !== "idle" && e.jsxs("div", { className: "signal-room__caption", role: "status", children: [s === "error" ? e.jsx("p", { children: "\u793A\u4F8B\u97F3\u9891\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002" }) : d ? e.jsxs(e.Fragment, { children: [e.jsx("strong", { children: "\u793A\u4F8B\u5F97\u5206 87 / 100" }), e.jsx("p", { children: "\u4F60\u8BB2\u6E05\u4E86\u65B9\u6CD5\uFF0C\u4E0B\u6B21\u8BD5\u7740\u8865\u4E0A\u4E00\u4E2A\u5177\u4F53\u7684\u7ED3\u679C\u3002" })] }) : e.jsx("p", { children: "\u201C\u6211\u4F1A\u5148\u628A\u7528\u6237\u53CD\u9988\u6309\u573A\u666F\u62C6\u5F00\uFF0C\u518D\u548C\u7814\u53D1\u4E00\u8D77\u786E\u8BA4\u6700\u5C0F\u53EF\u884C\u65B9\u6848\u3002\u201D" }), (s === "error" || d) && e.jsx("dl", { className: "signal-room__metrics", "aria-label": "\u793A\u4F8B\u6570\u636E", children: se.map((n) => e.jsxs("div", { children: [e.jsx("dt", { children: n.label }), e.jsx("dd", { children: n.value })] }, n.label)) })] })] }), e.jsxs("figcaption", { className: "signal-room__player", children: [e.jsxs("button", { type: "button", className: "signal-room__control", onClick: j, "aria-label": t, children: [e.jsx("span", { className: "signal-room__play-icon", "aria-hidden": "true", children: d ? e.jsx(B, { size: 20 }) : m ? e.jsx(U, { size: 16, fill: "currentColor" }) : e.jsx(V, { size: 16, fill: "currentColor" }) }), e.jsxs("span", { children: [t, e.jsx("small", { children: "\u4EA7\u54C1\u8BBE\u8BA1\u5E08\u56DE\u7B54\u7247\u6BB5" })] })] }), e.jsx("div", { className: "signal-room__waveform", onPointerMove: c, "aria-hidden": "true", children: v.map((n, h) => e.jsx("i", { className: h / v.length < i / g ? "is-played" : "", style: { height: `${Math.max(8, Math.sqrt(n / 7e3) * 100)}%` } }, h)) }), e.jsxs("span", { className: "signal-room__time", children: ["0:", String(s === "idle" ? g : Math.floor(i)).padStart(2, "0")] })] })] });
}
const re = [{ index: "01", title: "\u5BF9\u7167\u5C97\u4F4D\uFF0C\u6311\u9009\u7ECF\u5386", description: "\u4E0A\u4F20\u7B80\u5386\uFF0C\u7ED3\u5408\u5C97\u4F4D\u8981\u6C42\u751F\u6210\u8BAD\u7EC3\u8BA1\u5212\uFF0C\u627E\u51FA\u6700\u80FD\u8BF4\u660E\u4F60\u7B26\u5408\u8981\u6C42\u7684\u9879\u76EE\u7ECF\u5386\u3002", icon: W }, { index: "02", title: "\u7EC3\u4E60\u5E94\u5BF9\u8FFD\u95EE", description: "\u7528\u8BED\u97F3\u6216\u6587\u5B57\u56DE\u7B54 AI \u9762\u8BD5\u5B98\u7684\u8FFD\u95EE\uFF0C\u7EC3\u4E60\u5728\u538B\u529B\u4E0B\u8BB2\u6E05\u601D\u8DEF\uFF0C\u628A\u63E1\u8282\u594F\u3002", icon: $ }, { index: "03", title: "\u7528\u9879\u76EE\u7EC6\u8282\u652F\u6491\u56DE\u7B54", description: "\u56DE\u770B\u6BCF\u6B21\u56DE\u7B54\uFF0C\u68C0\u67E5\u8868\u8FBE\u662F\u5426\u6E05\u6670\u3001\u9879\u76EE\u7EC6\u8282\u662F\u5426\u5177\u4F53\u3001\u7ECF\u5386\u662F\u5426\u7B26\u5408\u5C97\u4F4D\u8981\u6C42\u3002", icon: O }, { index: "04", title: "\u590D\u76D8\u540E\u518D\u7B54\u4E00\u6B21", description: "\u627E\u5230\u8BA9\u4F60\u5361\u4F4F\u7684\u90A3\u53E5\u8BDD\uFF0C\u53C2\u8003\u6559\u7EC3\u5EFA\u8BAE\u91CD\u65B0\u4F5C\u7B54\uFF0C\u5BF9\u6BD4\u6BCF\u4E00\u8F6E\u7684\u8FDB\u6B65\u3002", icon: Q }];
function ie({ icon: a }) {
  return e.jsx(a, { size: 24, strokeWidth: 1.7, "aria-hidden": "true" });
}
function te({ step: a }) {
  return e.jsxs("li", { className: "training-step", children: [e.jsx("span", { className: "training-step__index", "aria-hidden": "true", children: a.index }), e.jsxs("div", { children: [e.jsx("h3", { children: a.title }), e.jsx("p", { children: a.description })] }), e.jsx(ie, { icon: a.icon })] });
}
function ce({ onStartTraining: a }) {
  return e.jsxs("section", { className: "training-path commercial-container", id: "method", children: [e.jsxs("div", { className: "training-path__heading", children: [e.jsxs("h2", { children: ["\u628A\u9762\u8BD5\u62C6\u5F00\uFF0C", e.jsx("br", {}), "\u4E00\u6BB5\u4E00\u6BB5\u7EC3\u3002"] }), e.jsx("p", { children: "\u4ECE\u76EE\u6807\u5C97\u4F4D\u51FA\u53D1\uFF0C\u627E\u5230\u8BA9\u4F60\u5361\u4F4F\u7684\u95EE\u9898\uFF0C\u7EC3\u5230\u4E0B\u6B21\u8FFD\u95EE\u65F6\u4E5F\u80FD\u4ECE\u5BB9\u56DE\u7B54\u3002" }), e.jsx("button", { type: "button", onClick: a, className: "commercial-button commercial-button--outline", children: "\u8FDB\u5165\u8BAD\u7EC3\u5DE5\u4F5C\u53F0" })] }), e.jsx("ol", { className: "training-path__steps", children: re.map((s) => e.jsx(te, { step: s }, s.index)) })] });
}
const oe = [{ label: "\u6E05\u6670\u5EA6", score: 91 }, { label: "\u8BC1\u636E", score: 78 }, { label: "\u7ED3\u6784", score: 86 }, { label: "\u8282\u594F", score: 72 }];
function le({ onStartTraining: a }) {
  return e.jsx("section", { className: "report-preview", id: "report", children: e.jsxs("div", { className: "commercial-container", children: [e.jsxs("div", { className: "report-preview__intro", children: [e.jsxs("div", { children: [e.jsxs("h2", { children: ["\u65B9\u6CD5\u8BB2\u6E05\u4E86\uFF0C", e.jsx("span", { children: "\u7ED3\u679C\u5462\uFF1F" })] }), e.jsx("p", { children: "AI \u9762\u8BD5\u6559\u7EC3\u9010\u9898\u590D\u76D8\uFF0C\u6307\u51FA\u4F60\u9057\u6F0F\u7684\u7EC6\u8282\uFF0C\u7ED9\u51FA\u4E0B\u4E00\u8F6E\u7684\u7EC3\u4E60\u5EFA\u8BAE\u3002" })] }), e.jsx("button", { type: "button", className: "commercial-button commercial-button--acid", onClick: a, children: "\u5F00\u59CB\u8BAD\u7EC3\uFF0C\u751F\u6210\u4F60\u7684\u62A5\u544A" })] }), e.jsxs("figure", { className: "report-card", "aria-label": "\u6A21\u62DF\u9762\u8BD5\u62A5\u544A\u793A\u4F8B", children: [e.jsxs("figcaption", { className: "report-card__topline", children: [e.jsx("strong", { children: "\u793A\u4F8B\u9762\u8BD5\u62A5\u544A" }), e.jsx("span", { children: "\u4EA7\u54C1\u8BBE\u8BA1\u5E08" }), e.jsx("span", { children: "\u5355\u9898\u8BAD\u7EC3 60 \u79D2" })] }), e.jsxs("div", { className: "report-card__body", children: [e.jsxs("div", { className: "report-card__overview", children: [e.jsxs("div", { className: "report-card__scores", children: [e.jsxs("div", { children: [e.jsx("span", { children: "\u8BAD\u7EC3\u5F97\u5206" }), e.jsxs("p", { children: [e.jsx("strong", { children: "87" }), " / 100"] })] }), e.jsxs("div", { children: [e.jsx("span", { children: "\u51C6\u5907\u5EA6" }), e.jsx("p", { children: e.jsx("strong", { children: "82" }) })] })] }), e.jsx("dl", { className: "report-card__metrics", children: oe.map(({ label: s, score: r }) => e.jsxs("div", { children: [e.jsx("dt", { children: s }), e.jsxs("dd", { children: [e.jsx("span", { "aria-hidden": "true", children: e.jsx("i", { style: { width: `${r}%` } }) }), r] })] }, s)) })] }), e.jsxs("div", { className: "report-card__answer", children: [e.jsxs("div", { className: "report-card__caption", children: [e.jsx(I, { size: 20, "aria-hidden": "true" }), e.jsx("span", { children: "\u7B2C 4 \u9898\uFF0C\u5171 8 \u9898" }), e.jsx("span", { children: "\u56DE\u7B54\u7528\u65F6 00:48" })] }), e.jsx("blockquote", { children: "\u201C\u6211\u4F1A\u5148\u628A\u7528\u6237\u53CD\u9988\u6309\u573A\u666F\u62C6\u5F00\uFF0C\u518D\u548C\u7814\u53D1\u4E00\u8D77\u786E\u8BA4\u6700\u5C0F\u53EF\u884C\u65B9\u6848\u3002\u201D" }), e.jsxs("div", { className: "report-card__advice", children: [e.jsxs("div", { className: "report-card__caption", children: [e.jsx(D, { size: 20, "aria-hidden": "true" }), e.jsx("strong", { children: "\u6559\u7EC3\u5EFA\u8BAE" })] }), e.jsx("p", { children: "\u8865\u4E0A\u4E00\u6B21\u5177\u4F53\u7ED3\u679C\u3002\u4F60\u5DF2\u7ECF\u8BB2\u6E05\u65B9\u6CD5\uFF0C\u518D\u52A0\u4E00\u4E2A\u6570\u5B57\uFF0C\u53EF\u4FE1\u5EA6\u4F1A\u660E\u663E\u4E0A\u5347\u3002" })] })] })] })] })] }) });
}
function z() {
  return e.jsxs("span", { className: "commercial-brand-mark", "aria-hidden": "true", children: [e.jsx("span", {}), e.jsx("span", {}), e.jsx("span", {})] });
}
function y({ children: a, onClick: s, variant: r = "acid" }) {
  return e.jsxs("button", { type: "button", className: `commercial-button commercial-button--${r}`, onClick: s, children: [r === "acid" ? e.jsx(A, { size: 20, "aria-hidden": "true" }) : e.jsx(Y, { size: 20, "aria-hidden": "true" }), e.jsx("span", { children: a })] });
}
function ue() {
  const a = Z(), [s, r] = x.useState(false), i = x.useRef(null), o = x.useRef(null), m = () => a(R.targets), d = () => a(R.resumeUpload), t = () => r(false);
  return x.useEffect(() => {
    if (!s) return;
    function c(j) {
      var _a;
      ((_a = o.current) == null ? void 0 : _a.contains(j.target)) || t();
    }
    return document.addEventListener("pointerdown", c), document.addEventListener("focusin", c), () => {
      document.removeEventListener("pointerdown", c), document.removeEventListener("focusin", c);
    };
  }, [s]), e.jsxs("div", { id: "top", className: "commercial-page", "data-theme": "quick-interview", children: [e.jsxs("header", { className: "commercial-nav commercial-container", ref: o, onKeyDown: (c) => {
    var _a;
    c.key === "Escape" && s && (t(), (_a = i.current) == null ? void 0 : _a.focus());
  }, children: [e.jsxs("a", { className: "commercial-brand", href: "#top", onClick: t, "aria-label": "Quick Interview \u9996\u9875", children: [e.jsx(z, {}), e.jsx("span", { children: "Quick Interview" })] }), e.jsx("button", { ref: i, type: "button", className: "commercial-nav__menu", "aria-label": s ? "\u5173\u95ED\u5BFC\u822A" : "\u6253\u5F00\u5BFC\u822A", "aria-expanded": s, "aria-controls": "home-nav", onClick: () => r((c) => !c), children: s ? e.jsx(G, { size: 24 }) : e.jsx(H, { size: 24 }) }), e.jsxs("nav", { id: "home-nav", className: `commercial-nav__links ${s ? "is-open" : ""}`, "aria-label": "\u4E3B\u5BFC\u822A", children: [e.jsx("a", { href: "#product", onClick: t, children: "\u4EA7\u54C1\u80FD\u529B" }), e.jsx("a", { href: "#method", onClick: t, children: "\u8BAD\u7EC3\u65B9\u6CD5" }), e.jsx("a", { href: "#report", onClick: t, children: "\u9762\u8BD5\u62A5\u544A" }), e.jsxs("button", { type: "button", onClick: () => {
    t(), m();
  }, children: [e.jsx(X, { size: 16, "aria-hidden": "true" }), "\u8FDB\u5165\u5DE5\u4F5C\u53F0"] })] })] }), e.jsxs("main", { children: [e.jsxs("section", { className: "commercial-hero commercial-container", id: "product", children: [e.jsxs("div", { className: "commercial-hero__stage", children: [e.jsxs("div", { className: "commercial-hero__content", children: [e.jsxs("h1", { children: ["\u9762\u8BD5\u4E4B\u524D\uFF0C", e.jsx("br", {}), "\u5148\u8FDB\u5165\u72B6\u6001\u3002"] }), e.jsxs("p", { className: "commercial-hero__summary", children: ["AI \u56F4\u7ED5\u76EE\u6807\u5C97\u4F4D\u8FFD\u95EE\uFF0C\u9010\u9898\u5206\u6790\u56DE\u7B54\uFF0C", e.jsx("br", {}), "\u5E2E\u4F60\u627E\u5230\u4E0B\u4E00\u8F6E\u7EC3\u4E60\u7684\u91CD\u70B9\u3002"] }), e.jsxs("div", { className: "commercial-actions", children: [e.jsx(y, { onClick: m, children: "\u5F00\u59CB\u5C97\u4F4D\u8BAD\u7EC3" }), e.jsx(y, { onClick: d, variant: "outline", children: "\u4E0A\u4F20\u7B80\u5386" })] })] }), e.jsx(ae, {})] }), e.jsxs("div", { className: "commercial-topics", "aria-label": "\u8BAD\u7EC3\u65B9\u6CD5\u6982\u89C8", children: [e.jsxs("span", { children: [e.jsx(K, { "aria-hidden": "true" }), "\u6309\u7B80\u5386\u751F\u6210\u8BAD\u7EC3\u8BA1\u5212"] }), e.jsxs("span", { children: [e.jsx(A, { "aria-hidden": "true" }), "\u5C97\u4F4D\u6A21\u62DF\u9762\u8BD5"] }), e.jsxs("span", { children: [e.jsx(I, { "aria-hidden": "true" }), "\u8BED\u97F3\u4E0E\u6587\u5B57\u7EC3\u4E60"] }), e.jsxs("span", { children: [e.jsx(J, { "aria-hidden": "true" }), "\u9010\u9898\u590D\u76D8"] }), e.jsx("a", { href: "#method", children: "\u4E86\u89E3\u8BAD\u7EC3\u65B9\u6CD5" })] })] }), e.jsx(ce, { onStartTraining: m }), e.jsx(le, { onStartTraining: m }), e.jsxs("section", { className: "commercial-final-cta commercial-container", children: [e.jsxs("h2", { children: ["\u4E0B\u4E00\u6B21\u9762\u8BD5\uFF0C", e.jsx("br", {}), "\u5148\u5728\u8FD9\u91CC\u7EC3\u4E00\u904D\u3002"] }), e.jsxs("div", { children: [e.jsx("p", { children: "\u4ECA\u5929\u7EC3\u4E00\u9898\uFF0C\u660E\u5929\u5C11\u4E00\u70B9\u7D27\u5F20\u3002" }), e.jsxs("div", { className: "commercial-actions", children: [e.jsx(y, { onClick: m, children: "\u5F00\u59CB\u7B2C\u4E00\u8F6E\u8BAD\u7EC3" }), e.jsx("button", { type: "button", className: "commercial-final-cta__link", onClick: d, children: "\u5148\u4E0A\u4F20\u7B80\u5386" })] })] })] })] }), e.jsxs("footer", { className: "commercial-footer commercial-container", children: [e.jsxs("div", { className: "commercial-footer__brand", children: [e.jsx(z, {}), e.jsx("span", { children: "Quick Interview" })] }), e.jsxs("div", { className: "commercial-footer__meta", children: [e.jsx("span", { children: "\u6BCF\u5929\u7EC3\u4E60\u4E00\u70B9\uFF0C\u79EF\u7D2F\u9762\u8BD5\u4F18\u52BF\u3002" }), e.jsx("span", { children: "\xA9 2026 Quick Interview" })] })] })] });
}
export {
  ue as default
};

// Copyright (c) 2026 The Stdlib Authors. License is Apache-2.0: http://www.apache.org/licenses/LICENSE-2.0
/// <reference types="./index.d.ts" />
import t from"https://cdn.jsdelivr.net/gh/stdlib-js/utils-define-nonenumerable-read-only-property@esm/index.mjs";import e from"https://cdn.jsdelivr.net/gh/stdlib-js/complex-float64-ctor@esm/index.mjs";import s from"https://cdn.jsdelivr.net/gh/stdlib-js/complex-float64-real@esm/index.mjs";import n from"https://cdn.jsdelivr.net/gh/stdlib-js/complex-float64-imag@esm/index.mjs";function r(t,r){return new e(s(r)*t,n(r)*t)}function i(t,e,s,n,r,i){return n[i]=e*t,n[i+r]=s*t,n}function o(t,e,s,n,r,i,o){return r[o]=t*e[n],r[o+i]=t*e[n+s],r}t(r,"assign",i),t(r,"strided",o);export{i as assign,r as default,o as strided};
//# sourceMappingURL=index.mjs.map

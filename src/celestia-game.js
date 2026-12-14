var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e2, t2) => () => (t2 || (e2((t2 = { exports: {} }).exports, t2, t2.exports), e2 = null), t2.exports), s = (e2, i2, o2, s2) => {
  if (i2 && typeof i2 == `object` || typeof i2 == `function`) for (let c2 of r(i2)) !a.call(e2, c2) && c2 !== o2 && (s2 = n(i2, c2), t(e2, c2, { get: s2 && s2.get && !s2.configurable ? s2.get : () => i2[c2], enumerable: !s2 || s2.enumerable }));
  return e2;
}, c = (n2, r2, o2) => (o2 = n2 == null ? {} : e(i(n2)), s(r2 || !n2 || !n2.__esModule || !a.call(n2, `default`) ? t(o2, `default`, { value: n2, enumerable: true }) : o2, n2));
(function() {
  let e2 = document.createElement(`link`).relList;
  if (e2 && e2.supports && e2.supports(`modulepreload`)) return;
  for (let e3 of document.querySelectorAll(`link[rel="modulepreload"]`)) n2(e3);
  new MutationObserver((e3) => {
    for (let t3 of e3) if (t3.type === `childList`) for (let e4 of t3.addedNodes) e4.tagName === `LINK` && e4.rel === `modulepreload` && n2(e4);
  }).observe(document, { childList: true, subtree: true });
  function t2(e3) {
    let t3 = {};
    return e3.integrity && (t3.integrity = e3.integrity), e3.referrerPolicy && (t3.referrerPolicy = e3.referrerPolicy), t3.credentials = e3.crossOrigin === `use-credentials` ? `include` : e3.crossOrigin === `anonymous` ? `omit` : `same-origin`, t3;
  }
  function n2(e3) {
    if (e3.ep) return;
    e3.ep = true;
    let n3 = t2(e3);
    fetch(e3.href, n3);
  }
})();
var l = o(((e2) => {
  function t2(e3, t3) {
    var n3 = e3.length;
    for (e3.push(t3); 0 < n3; ) {
      var r3 = n3 - 1 >>> 1, a3 = e3[r3];
      if (0 < i2(a3, t3)) e3[r3] = t3, e3[n3] = a3, n3 = r3;
      else break;
    }
  }
  function n2(e3) {
    return e3.length === 0 ? null : e3[0];
  }
  function r2(e3) {
    if (e3.length === 0) return null;
    var t3 = e3[0], n3 = e3.pop();
    if (n3 !== t3) {
      e3[0] = n3;
      for (var r3 = 0, a3 = e3.length, o3 = a3 >>> 1; r3 < o3; ) {
        var s3 = 2 * (r3 + 1) - 1, c3 = e3[s3], l3 = s3 + 1, u3 = e3[l3];
        if (0 > i2(c3, n3)) l3 < a3 && 0 > i2(u3, c3) ? (e3[r3] = u3, e3[l3] = n3, r3 = l3) : (e3[r3] = c3, e3[s3] = n3, r3 = s3);
        else if (l3 < a3 && 0 > i2(u3, n3)) e3[r3] = u3, e3[l3] = n3, r3 = l3;
        else break;
      }
    }
    return t3;
  }
  function i2(e3, t3) {
    var n3 = e3.sortIndex - t3.sortIndex;
    return n3 === 0 ? e3.id - t3.id : n3;
  }
  if (e2.unstable_now = void 0, typeof performance == `object` && typeof performance.now == `function`) {
    var a2 = performance;
    e2.unstable_now = function() {
      return a2.now();
    };
  } else {
    var o2 = Date, s2 = o2.now();
    e2.unstable_now = function() {
      return o2.now() - s2;
    };
  }
  var c2 = [], l2 = [], u2 = 1, d2 = null, f2 = 3, p2 = false, m2 = false, h2 = false, g2 = false, _2 = typeof setTimeout == `function` ? setTimeout : null, v2 = typeof clearTimeout == `function` ? clearTimeout : null, y2 = typeof setImmediate < `u` ? setImmediate : null;
  function b2(e3) {
    for (var i3 = n2(l2); i3 !== null; ) {
      if (i3.callback === null) r2(l2);
      else if (i3.startTime <= e3) r2(l2), i3.sortIndex = i3.expirationTime, t2(c2, i3);
      else break;
      i3 = n2(l2);
    }
  }
  function x2(e3) {
    if (h2 = false, b2(e3), !m2) {
      if (n2(c2) !== null) m2 = true, S2 || (S2 = true, O2());
      else {
        var t3 = n2(l2);
        t3 !== null && j2(x2, t3.startTime - e3);
      }
    }
  }
  var S2 = false, C2 = -1, w2 = 5, T2 = -1;
  function E2() {
    return g2 ? true : !(e2.unstable_now() - T2 < w2);
  }
  function D2() {
    if (g2 = false, S2) {
      var t3 = e2.unstable_now();
      T2 = t3;
      var i3 = true;
      try {
        e: {
          m2 = false, h2 && (h2 = false, v2(C2), C2 = -1), p2 = true;
          var a3 = f2;
          try {
            t: {
              for (b2(t3), d2 = n2(c2); d2 !== null && !(d2.expirationTime > t3 && E2()); ) {
                var o3 = d2.callback;
                if (typeof o3 == `function`) {
                  d2.callback = null, f2 = d2.priorityLevel;
                  var s3 = o3(d2.expirationTime <= t3);
                  if (t3 = e2.unstable_now(), typeof s3 == `function`) {
                    d2.callback = s3, b2(t3), i3 = true;
                    break t;
                  }
                  d2 === n2(c2) && r2(c2), b2(t3);
                } else r2(c2);
                d2 = n2(c2);
              }
              if (d2 !== null) i3 = true;
              else {
                var u3 = n2(l2);
                u3 !== null && j2(x2, u3.startTime - t3), i3 = false;
              }
            }
            break e;
          } finally {
            d2 = null, f2 = a3, p2 = false;
          }
          i3 = void 0;
        }
      } finally {
        i3 ? O2() : S2 = false;
      }
    }
  }
  var O2;
  if (typeof y2 == `function`) O2 = function() {
    y2(D2);
  };
  else if (typeof MessageChannel < `u`) {
    var k2 = new MessageChannel(), A2 = k2.port2;
    k2.port1.onmessage = D2, O2 = function() {
      A2.postMessage(null);
    };
  } else O2 = function() {
    _2(D2, 0);
  };
  function j2(t3, n3) {
    C2 = _2(function() {
      t3(e2.unstable_now());
    }, n3);
  }
  e2.unstable_IdlePriority = 5, e2.unstable_ImmediatePriority = 1, e2.unstable_LowPriority = 4, e2.unstable_NormalPriority = 3, e2.unstable_Profiling = null, e2.unstable_UserBlockingPriority = 2, e2.unstable_cancelCallback = function(e3) {
    e3.callback = null;
  }, e2.unstable_forceFrameRate = function(e3) {
    0 > e3 || 125 < e3 ? console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`) : w2 = 0 < e3 ? Math.floor(1e3 / e3) : 5;
  }, e2.unstable_getCurrentPriorityLevel = function() {
    return f2;
  }, e2.unstable_next = function(e3) {
    switch (f2) {
      case 1:
      case 2:
      case 3:
        var t3 = 3;
        break;
      default:
        t3 = f2;
    }
    var n3 = f2;
    f2 = t3;
    try {
      return e3();
    } finally {
      f2 = n3;
    }
  }, e2.unstable_requestPaint = function() {
    g2 = true;
  }, e2.unstable_runWithPriority = function(e3, t3) {
    switch (e3) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        e3 = 3;
    }
    var n3 = f2;
    f2 = e3;
    try {
      return t3();
    } finally {
      f2 = n3;
    }
  }, e2.unstable_scheduleCallback = function(r3, i3, a3) {
    var o3 = e2.unstable_now();
    switch (typeof a3 == `object` && a3 ? (a3 = a3.delay, a3 = typeof a3 == `number` && 0 < a3 ? o3 + a3 : o3) : a3 = o3, r3) {
      case 1:
        var s3 = -1;
        break;
      case 2:
        s3 = 250;
        break;
      case 5:
        s3 = 1073741823;
        break;
      case 4:
        s3 = 1e4;
        break;
      default:
        s3 = 5e3;
    }
    return s3 = a3 + s3, r3 = { id: u2++, callback: i3, priorityLevel: r3, startTime: a3, expirationTime: s3, sortIndex: -1 }, a3 > o3 ? (r3.sortIndex = a3, t2(l2, r3), n2(c2) === null && r3 === n2(l2) && (h2 ? (v2(C2), C2 = -1) : h2 = true, j2(x2, a3 - o3))) : (r3.sortIndex = s3, t2(c2, r3), m2 || p2 || (m2 = true, S2 || (S2 = true, O2()))), r3;
  }, e2.unstable_shouldYield = E2, e2.unstable_wrapCallback = function(e3) {
    var t3 = f2;
    return function() {
      var n3 = f2;
      f2 = t3;
      try {
        return e3.apply(this, arguments);
      } finally {
        f2 = n3;
      }
    };
  };
})), u = o(((e2, t2) => {
  t2.exports = l();
})), d = o(((e2) => {
  var t2 = Symbol.for(`react.transitional.element`), n2 = Symbol.for(`react.portal`), r2 = Symbol.for(`react.fragment`), i2 = Symbol.for(`react.strict_mode`), a2 = Symbol.for(`react.profiler`), o2 = Symbol.for(`react.consumer`), s2 = Symbol.for(`react.context`), c2 = Symbol.for(`react.forward_ref`), l2 = Symbol.for(`react.suspense`), u2 = Symbol.for(`react.memo`), d2 = Symbol.for(`react.lazy`), f2 = Symbol.for(`react.activity`), p2 = Symbol.for(`react.view_transition`), m2 = Symbol.iterator;
  function h2(e3) {
    return typeof e3 != `object` || !e3 ? null : (e3 = m2 && e3[m2] || e3[`@@iterator`], typeof e3 == `function` ? e3 : null);
  }
  var g2 = { isMounted: function() {
    return false;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, _2 = Object.assign, v2 = {};
  function y2(e3, t3, n3) {
    this.props = e3, this.context = t3, this.refs = v2, this.updater = n3 || g2;
  }
  y2.prototype.isReactComponent = {}, y2.prototype.setState = function(e3, t3) {
    if (typeof e3 != `object` && typeof e3 != `function` && e3 != null) throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);
    this.updater.enqueueSetState(this, e3, t3, `setState`);
  }, y2.prototype.forceUpdate = function(e3) {
    this.updater.enqueueForceUpdate(this, e3, `forceUpdate`);
  };
  function b2() {
  }
  b2.prototype = y2.prototype;
  function x2(e3, t3, n3) {
    this.props = e3, this.context = t3, this.refs = v2, this.updater = n3 || g2;
  }
  var S2 = x2.prototype = new b2();
  S2.constructor = x2, _2(S2, y2.prototype), S2.isPureReactComponent = true;
  var C2 = Array.isArray;
  function w2() {
  }
  var T2 = { H: null, A: null, T: null, S: null }, E2 = Object.prototype.hasOwnProperty;
  function D2(e3, n3, r3) {
    var i3 = r3.ref;
    return { $$typeof: t2, type: e3, key: n3, ref: i3 === void 0 ? null : i3, props: r3 };
  }
  function O2(e3, t3) {
    return D2(e3.type, t3, e3.props);
  }
  function k2(e3) {
    return typeof e3 == `object` && !!e3 && e3.$$typeof === t2;
  }
  function A2(e3) {
    var t3 = { "=": `=0`, ":": `=2` };
    return `$` + e3.replace(/[=:]/g, function(e4) {
      return t3[e4];
    });
  }
  var j2 = /\/+/g;
  function M2(e3, t3) {
    return typeof e3 == `object` && e3 && e3.key != null ? A2(`` + e3.key) : t3.toString(36);
  }
  function ee2(e3) {
    switch (e3.status) {
      case `fulfilled`:
        return e3.value;
      case `rejected`:
        throw e3.reason;
      default:
        switch (typeof e3.status == `string` ? e3.then(w2, w2) : (e3.status = `pending`, e3.then(function(t3) {
          e3.status === `pending` && (e3.status = `fulfilled`, e3.value = t3);
        }, function(t3) {
          e3.status === `pending` && (e3.status = `rejected`, e3.reason = t3);
        })), e3.status) {
          case `fulfilled`:
            return e3.value;
          case `rejected`:
            throw e3.reason;
        }
    }
    throw e3;
  }
  function N2(e3, r3, i3, a3, o3) {
    var s3 = typeof e3;
    (s3 === `undefined` || s3 === `boolean`) && (e3 = null);
    var c3 = false;
    if (e3 === null) c3 = true;
    else switch (s3) {
      case `bigint`:
      case `string`:
      case `number`:
        c3 = true;
        break;
      case `object`:
        switch (e3.$$typeof) {
          case t2:
          case n2:
            c3 = true;
            break;
          case d2:
            return c3 = e3._init, N2(c3(e3._payload), r3, i3, a3, o3);
        }
    }
    if (c3) return o3 = o3(e3), c3 = a3 === `` ? `.` + M2(e3, 0) : a3, C2(o3) ? (i3 = ``, c3 != null && (i3 = c3.replace(j2, `$&/`) + `/`), N2(o3, r3, i3, ``, function(e4) {
      return e4;
    })) : o3 != null && (k2(o3) && (o3 = O2(o3, i3 + (o3.key == null || e3 && e3.key === o3.key ? `` : (`` + o3.key).replace(j2, `$&/`) + `/`) + c3)), r3.push(o3)), 1;
    c3 = 0;
    var l3 = a3 === `` ? `.` : a3 + `:`;
    if (C2(e3)) for (var u3 = 0; u3 < e3.length; u3++) a3 = e3[u3], s3 = l3 + M2(a3, u3), c3 += N2(a3, r3, i3, s3, o3);
    else if (u3 = h2(e3), typeof u3 == `function`) for (e3 = u3.call(e3), u3 = 0; !(a3 = e3.next()).done; ) a3 = a3.value, s3 = l3 + M2(a3, u3++), c3 += N2(a3, r3, i3, s3, o3);
    else if (s3 === `object`) {
      if (typeof e3.then == `function`) return N2(ee2(e3), r3, i3, a3, o3);
      throw r3 = String(e3), Error(`Objects are not valid as a React child (found: ` + (r3 === `[object Object]` ? `object with keys {` + Object.keys(e3).join(`, `) + `}` : r3) + `). If you meant to render a collection of children, use an array instead.`);
    }
    return c3;
  }
  function P2(e3, t3, n3) {
    if (e3 == null) return e3;
    var r3 = [], i3 = 0;
    return N2(e3, r3, ``, ``, function(e4) {
      return t3.call(n3, e4, i3++);
    }), r3;
  }
  function te2(e3) {
    if (e3._status === -1) {
      var t3 = (0, e3._result)();
      t3.then(function(n3) {
        (e3._status === 0 || e3._status === -1) && (e3._status = 1, e3._result = n3, t3.status === void 0 && (t3.status = `fulfilled`, t3.value = n3));
      }, function(n3) {
        (e3._status === 0 || e3._status === -1) && (e3._status = 2, e3._result = n3, t3.status === void 0 && (t3.status = `rejected`, t3.reason = n3));
      }), e3._status === -1 && (e3._status = 0, e3._result = t3);
    }
    if (e3._status === 1) return e3._result.default;
    throw e3._result;
  }
  var ne2 = typeof reportError == `function` ? reportError : function(e3) {
    if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
      var t3 = new window.ErrorEvent(`error`, { bubbles: true, cancelable: true, message: typeof e3 == `object` && e3 && typeof e3.message == `string` ? String(e3.message) : String(e3), error: e3 });
      if (!window.dispatchEvent(t3)) return;
    } else if (typeof process == `object` && typeof process.emit == `function`) {
      process.emit(`uncaughtException`, e3);
      return;
    }
    console.error(e3);
  };
  function F2(e3) {
    var t3 = T2.T, n3 = {};
    n3.types = t3 === null ? null : t3.types, T2.T = n3;
    try {
      var r3 = e3(), i3 = T2.S;
      i3 !== null && i3(n3, r3), typeof r3 == `object` && r3 && typeof r3.then == `function` && r3.then(w2, ne2);
    } catch (e4) {
      ne2(e4);
    } finally {
      t3 !== null && n3.types !== null && (t3.types = n3.types), T2.T = t3;
    }
  }
  function re2(e3) {
    var t3 = T2.T;
    if (t3 !== null) {
      var n3 = t3.types;
      n3 === null ? t3.types = [e3] : n3.indexOf(e3) === -1 && n3.push(e3);
    } else F2(re2.bind(null, e3));
  }
  var ie2 = { map: P2, forEach: function(e3, t3, n3) {
    P2(e3, function() {
      t3.apply(this, arguments);
    }, n3);
  }, count: function(e3) {
    var t3 = 0;
    return P2(e3, function() {
      t3++;
    }), t3;
  }, toArray: function(e3) {
    return P2(e3, function(e4) {
      return e4;
    }) || [];
  }, only: function(e3) {
    if (!k2(e3)) throw Error(`React.Children.only expected to receive a single React element child.`);
    return e3;
  } };
  e2.Activity = f2, e2.Children = ie2, e2.Component = y2, e2.Fragment = r2, e2.Profiler = a2, e2.PureComponent = x2, e2.StrictMode = i2, e2.Suspense = l2, e2.ViewTransition = p2, e2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T2, e2.__COMPILER_RUNTIME = { __proto__: null, c: function(e3) {
    return T2.H.useMemoCache(e3);
  } }, e2.addTransitionType = re2, e2.cache = function(e3) {
    return function() {
      return e3.apply(null, arguments);
    };
  }, e2.cacheSignal = function() {
    return null;
  }, e2.cloneElement = function(e3, t3, n3) {
    if (e3 == null) throw Error(`The argument must be a React element, but you passed ` + e3 + `.`);
    var r3 = _2({}, e3.props), i3 = e3.key;
    if (t3 != null) for (a3 in t3.key !== void 0 && (i3 = `` + t3.key), t3) !E2.call(t3, a3) || a3 === `key` || a3 === `__self` || a3 === `__source` || a3 === `ref` && t3.ref === void 0 || (r3[a3] = t3[a3]);
    var a3 = arguments.length - 2;
    if (a3 === 1) r3.children = n3;
    else if (1 < a3) {
      for (var o3 = Array(a3), s3 = 0; s3 < a3; s3++) o3[s3] = arguments[s3 + 2];
      r3.children = o3;
    }
    return D2(e3.type, i3, r3);
  }, e2.createContext = function(e3) {
    return e3 = { $$typeof: s2, _currentValue: e3, _currentValue2: e3, _threadCount: 0, Provider: null, Consumer: null }, e3.Provider = e3, e3.Consumer = { $$typeof: o2, _context: e3 }, e3;
  }, e2.createElement = function(e3, t3, n3) {
    var r3, i3 = {}, a3 = null;
    if (t3 != null) for (r3 in t3.key !== void 0 && (a3 = `` + t3.key), t3) E2.call(t3, r3) && r3 !== `key` && r3 !== `__self` && r3 !== `__source` && (i3[r3] = t3[r3]);
    var o3 = arguments.length - 2;
    if (o3 === 1) i3.children = n3;
    else if (1 < o3) {
      for (var s3 = Array(o3), c3 = 0; c3 < o3; c3++) s3[c3] = arguments[c3 + 2];
      i3.children = s3;
    }
    if (e3 && e3.defaultProps) for (r3 in o3 = e3.defaultProps, o3) i3[r3] === void 0 && (i3[r3] = o3[r3]);
    return D2(e3, a3, i3);
  }, e2.createRef = function() {
    return { current: null };
  }, e2.forwardRef = function(e3) {
    return { $$typeof: c2, render: e3 };
  }, e2.isValidElement = k2, e2.lazy = function(e3) {
    return { $$typeof: d2, _payload: { _status: -1, _result: e3 }, _init: te2 };
  }, e2.memo = function(e3, t3) {
    return { $$typeof: u2, type: e3, compare: t3 === void 0 ? null : t3 };
  }, e2.startTransition = F2, e2.unstable_useCacheRefresh = function() {
    return T2.H.useCacheRefresh();
  }, e2.use = function(e3) {
    return T2.H.use(e3);
  }, e2.useActionState = function(e3, t3, n3) {
    return T2.H.useActionState(e3, t3, n3);
  }, e2.useCallback = function(e3, t3) {
    return T2.H.useCallback(e3, t3);
  }, e2.useContext = function(e3) {
    return T2.H.useContext(e3);
  }, e2.useDebugValue = function() {
  }, e2.useDeferredValue = function(e3, t3) {
    return T2.H.useDeferredValue(e3, t3);
  }, e2.useEffect = function(e3, t3) {
    return T2.H.useEffect(e3, t3);
  }, e2.useEffectEvent = function(e3) {
    return T2.H.useEffectEvent(e3);
  }, e2.useId = function() {
    return T2.H.useId();
  }, e2.useImperativeHandle = function(e3, t3, n3) {
    return T2.H.useImperativeHandle(e3, t3, n3);
  }, e2.useInsertionEffect = function(e3, t3) {
    return T2.H.useInsertionEffect(e3, t3);
  }, e2.useLayoutEffect = function(e3, t3) {
    return T2.H.useLayoutEffect(e3, t3);
  }, e2.useMemo = function(e3, t3) {
    return T2.H.useMemo(e3, t3);
  }, e2.useOptimistic = function(e3, t3) {
    return T2.H.useOptimistic(e3, t3);
  }, e2.useReducer = function(e3, t3, n3) {
    return T2.H.useReducer(e3, t3, n3);
  }, e2.useRef = function(e3) {
    return T2.H.useRef(e3);
  }, e2.useState = function(e3) {
    return T2.H.useState(e3);
  }, e2.useSyncExternalStore = function(e3, t3, n3) {
    return T2.H.useSyncExternalStore(e3, t3, n3);
  }, e2.useTransition = function() {
    return T2.H.useTransition();
  }, e2.version = `19.3.1`;
})), f = o(((e2, t2) => {
  t2.exports = d();
})), p = o(((e2) => {
  var t2 = f();
  function n2(e3) {
    var t3 = `https://react.dev/errors/` + e3;
    if (1 < arguments.length) {
      t3 += `?args[]=` + encodeURIComponent(arguments[1]);
      for (var n3 = 2; n3 < arguments.length; n3++) t3 += `&args[]=` + encodeURIComponent(arguments[n3]);
    }
    return `Minified React error #` + e3 + `; visit ` + t3 + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
  }
  function r2() {
  }
  var i2 = { d: { f: r2, r: function() {
    throw Error(n2(522));
  }, D: r2, C: r2, L: r2, m: r2, X: r2, S: r2, M: r2 }, p: 0, findDOMNode: null }, a2 = Symbol.for(`react.portal`), o2 = Symbol.for(`react.recoverable`), s2 = Symbol.for(`react.optimistic_key`);
  function c2(e3, t3, n3) {
    var r3 = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: a2, key: r3 == null ? null : r3 === s2 ? s2 : `` + r3, children: e3, containerInfo: t3, implementation: n3 };
  }
  var l2 = t2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function u2(e3, t3) {
    if (e3 === `font`) return ``;
    if (typeof t3 == `string`) return t3 === `use-credentials` ? t3 : ``;
  }
  e2.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i2, e2.browser = function(e3) {
    return { $$typeof: o2, _reason: e3 };
  }, e2.createPortal = function(e3, t3) {
    var r3 = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!t3 || t3.nodeType !== 1 && t3.nodeType !== 9 && t3.nodeType !== 11) throw Error(n2(299));
    return c2(e3, t3, null, r3);
  }, e2.flushSync = function(e3) {
    var t3 = l2.T, n3 = i2.p;
    try {
      if (l2.T = null, i2.p = 2, e3) return e3();
    } finally {
      l2.T = t3, i2.p = n3, i2.d.f();
    }
  }, e2.preconnect = function(e3, t3) {
    typeof e3 == `string` && (t3 ? (t3 = t3.crossOrigin, t3 = typeof t3 == `string` ? t3 === `use-credentials` ? t3 : `` : void 0) : t3 = null, i2.d.C(e3, t3));
  }, e2.prefetchDNS = function(e3) {
    typeof e3 == `string` && i2.d.D(e3);
  }, e2.preinit = function(e3, t3) {
    if (typeof e3 == `string` && t3 && typeof t3.as == `string`) {
      var n3 = t3.as, r3 = u2(n3, t3.crossOrigin), a3 = typeof t3.integrity == `string` ? t3.integrity : void 0, o3 = typeof t3.fetchPriority == `string` ? t3.fetchPriority : void 0;
      n3 === `style` ? i2.d.S(e3, typeof t3.precedence == `string` ? t3.precedence : void 0, { crossOrigin: r3, integrity: a3, fetchPriority: o3 }) : n3 === `script` && i2.d.X(e3, { crossOrigin: r3, integrity: a3, fetchPriority: o3, nonce: typeof t3.nonce == `string` ? t3.nonce : void 0 });
    }
  }, e2.preinitModule = function(e3, t3) {
    if (typeof e3 == `string`) {
      if (typeof t3 == `object` && t3) {
        if (t3.as == null || t3.as === `script`) {
          var n3 = u2(t3.as, t3.crossOrigin);
          i2.d.M(e3, { crossOrigin: n3, integrity: typeof t3.integrity == `string` ? t3.integrity : void 0, nonce: typeof t3.nonce == `string` ? t3.nonce : void 0, fetchPriority: typeof t3.fetchPriority == `string` ? t3.fetchPriority : void 0 });
        }
      } else t3 ?? i2.d.M(e3);
    }
  }, e2.preload = function(e3, t3) {
    if (typeof e3 == `string` && typeof t3 == `object` && t3 && typeof t3.as == `string`) {
      var n3 = t3.as, r3 = u2(n3, t3.crossOrigin);
      i2.d.L(e3, n3, { crossOrigin: r3, integrity: typeof t3.integrity == `string` ? t3.integrity : void 0, nonce: typeof t3.nonce == `string` ? t3.nonce : void 0, type: typeof t3.type == `string` ? t3.type : void 0, fetchPriority: typeof t3.fetchPriority == `string` ? t3.fetchPriority : void 0, referrerPolicy: typeof t3.referrerPolicy == `string` ? t3.referrerPolicy : void 0, imageSrcSet: typeof t3.imageSrcSet == `string` ? t3.imageSrcSet : void 0, imageSizes: typeof t3.imageSizes == `string` ? t3.imageSizes : void 0, media: typeof t3.media == `string` ? t3.media : void 0 });
    }
  }, e2.preloadModule = function(e3, t3) {
    if (typeof e3 == `string`) {
      if (t3) {
        var n3 = u2(t3.as, t3.crossOrigin);
        i2.d.m(e3, { as: typeof t3.as == `string` && t3.as !== `script` ? t3.as : void 0, crossOrigin: n3, integrity: typeof t3.integrity == `string` ? t3.integrity : void 0, nonce: typeof t3.nonce == `string` ? t3.nonce : void 0, fetchPriority: typeof t3.fetchPriority == `string` ? t3.fetchPriority : void 0 });
      } else i2.d.m(e3);
    }
  }, e2.requestFormReset = function(e3) {
    i2.d.r(e3);
  }, e2.unstable_batchedUpdates = function(e3, t3) {
    return e3(t3);
  }, e2.useFormState = function(e3, t3, n3) {
    return l2.H.useFormState(e3, t3, n3);
  }, e2.useFormStatus = function() {
    return l2.H.useHostTransitionStatus();
  }, e2.version = `19.3.1`;
})), m = o(((e2, t2) => {
  function n2() {
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n2);
    } catch (e3) {
      console.error(e3);
    }
  }
  n2(), t2.exports = p();
})), h = o(((e2) => {
  var t2 = u(), n2 = f(), r2 = m();
  function i2(e3) {
    var t3 = `https://react.dev/errors/` + e3;
    if (1 < arguments.length) {
      t3 += `?args[]=` + encodeURIComponent(arguments[1]);
      for (var n3 = 2; n3 < arguments.length; n3++) t3 += `&args[]=` + encodeURIComponent(arguments[n3]);
    }
    return `Minified React error #` + e3 + `; visit ` + t3 + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
  }
  function a2(e3) {
    return !(!e3 || e3.nodeType !== 1 && e3.nodeType !== 9 && e3.nodeType !== 11);
  }
  function o2(e3) {
    for (var t3 = e3, n3 = t3; n3 && !n3.alternate; ) t3 = n3, t3.flags & 4098 && (e3 = t3.return), n3 = t3.return;
    for (; t3.return; ) t3 = t3.return;
    return t3.tag === 3 ? e3 : null;
  }
  function s2(e3) {
    if (e3.tag === 13) {
      var t3 = e3.memoizedState;
      if (t3 === null && (e3 = e3.alternate, e3 !== null && (t3 = e3.memoizedState)), t3 !== null) return t3.dehydrated;
    }
    return null;
  }
  function c2(e3) {
    if (e3.tag === 31) {
      var t3 = e3.memoizedState;
      if (t3 === null && (e3 = e3.alternate, e3 !== null && (t3 = e3.memoizedState)), t3 !== null) return t3.dehydrated;
    }
    return null;
  }
  function l2(e3) {
    if (o2(e3) !== e3) throw Error(i2(188));
  }
  function d2(e3) {
    var t3 = e3.alternate;
    if (!t3) {
      if (t3 = o2(e3), t3 === null) throw Error(i2(188));
      return t3 === e3 ? e3 : null;
    }
    for (var n3 = e3, r3 = t3; ; ) {
      var a3 = n3.return;
      if (a3 === null) break;
      var s3 = a3.alternate;
      if (s3 === null) {
        if (r3 = a3.return, r3 !== null) {
          n3 = r3;
          continue;
        }
        break;
      }
      if (a3.child === s3.child) {
        for (s3 = a3.child; s3; ) {
          if (s3 === n3) return l2(a3), e3;
          if (s3 === r3) return l2(a3), t3;
          s3 = s3.sibling;
        }
        throw Error(i2(188));
      }
      if (n3.return !== r3.return) n3 = a3, r3 = s3;
      else {
        for (var c3 = false, u2 = a3.child; u2; ) {
          if (u2 === n3) {
            c3 = true, n3 = a3, r3 = s3;
            break;
          }
          if (u2 === r3) {
            c3 = true, r3 = a3, n3 = s3;
            break;
          }
          u2 = u2.sibling;
        }
        if (!c3) {
          for (u2 = s3.child; u2; ) {
            if (u2 === n3) {
              c3 = true, n3 = s3, r3 = a3;
              break;
            }
            if (u2 === r3) {
              c3 = true, r3 = s3, n3 = a3;
              break;
            }
            u2 = u2.sibling;
          }
          if (!c3) throw Error(i2(189));
        }
      }
      if (n3.alternate !== r3) throw Error(i2(190));
    }
    if (n3.tag !== 3) throw Error(i2(188));
    return n3.stateNode.current === n3 ? e3 : t3;
  }
  function p2(e3) {
    var t3 = e3.tag;
    if (t3 === 5 || t3 === 26 || t3 === 27 || t3 === 6) return e3;
    for (e3 = e3.child; e3 !== null; ) {
      if (t3 = p2(e3), t3 !== null) return t3;
      e3 = e3.sibling;
    }
    return null;
  }
  function h2(e3, t3, n3, r3, i3, a3) {
    for (; e3 !== null; ) {
      if ((e3.tag === 5 || e3.tag === 27 || e3.tag === 6) && n3(e3, r3, i3, a3) || (e3.tag !== 22 || e3.memoizedState === null) && (t3 || e3.tag !== 5 && e3.tag !== 27) && h2(e3.child, t3, n3, r3, i3, a3)) return true;
      e3 = e3.sibling;
    }
    return false;
  }
  function g2(e3) {
    for (e3 = e3.return; e3 !== null; ) {
      if (e3.tag === 3 || e3.tag === 5 || e3.tag === 27) return e3;
      e3 = e3.return;
    }
    return null;
  }
  function _2(e3) {
    var t3 = false;
    for (e3 = e3.return; e3 !== null && (e3.tag === 4 && (t3 = true), e3.tag !== 3 && e3.tag !== 5 && e3.tag !== 27); ) e3 = e3.return;
    return t3;
  }
  function v2(e3) {
    var t3 = [null, null], n3 = g2(e3);
    return n3 === null || y2(t3, e3, n3.child, { foundSelf: false }), t3;
  }
  function y2(e3, t3, n3, r3) {
    for (; n3 !== null; ) {
      if (n3 === t3) r3.foundSelf = true;
      else if (n3.tag === 5 || n3.tag === 27 || n3.tag === 6) {
        if (r3.foundSelf) return e3[1] = n3, true;
        e3[0] = n3;
      } else if ((n3.tag !== 22 || n3.memoizedState === null) && y2(e3, t3, n3.child, r3)) return true;
      n3 = n3.sibling;
    }
    return false;
  }
  function b2(e3) {
    switch (e3.tag) {
      case 5:
      case 27:
      case 6:
        return e3.stateNode;
      case 3:
        return e3.stateNode.containerInfo;
      default:
        throw Error(i2(559));
    }
  }
  var x2 = null, S2 = null;
  function C2(e3, t3, n3) {
    return e3 === n3 || e3 === t3 && (x2 = e3, true);
  }
  function w2(e3, t3, n3) {
    return e3 === n3 ? (S2 = e3, false) : e3 === t3 && (S2 !== null && (x2 = e3), true);
  }
  function T2(e3) {
    if (e3 === null) return null;
    do
      e3 = e3 === null ? null : e3.return;
    while (e3 && e3.tag !== 5 && e3.tag !== 27 && e3.tag !== 3);
    return e3 || null;
  }
  function E2(e3, t3, n3) {
    for (var r3 = 0, i3 = e3; i3; i3 = n3(i3)) r3++;
    i3 = 0;
    for (var a3 = t3; a3; a3 = n3(a3)) i3++;
    for (; 0 < r3 - i3; ) e3 = n3(e3), r3--;
    for (; 0 < i3 - r3; ) t3 = n3(t3), i3--;
    for (; r3--; ) {
      if (e3 === t3 || t3 !== null && e3 === t3.alternate) return e3;
      e3 = n3(e3), t3 = n3(t3);
    }
    return null;
  }
  var D2 = Object.assign, O2 = Symbol.for(`react.element`), k2 = Symbol.for(`react.transitional.element`), A2 = Symbol.for(`react.portal`), j2 = Symbol.for(`react.fragment`), M2 = Symbol.for(`react.strict_mode`), ee2 = Symbol.for(`react.profiler`), N2 = Symbol.for(`react.consumer`), P2 = Symbol.for(`react.context`), te2 = Symbol.for(`react.forward_ref`), ne2 = Symbol.for(`react.suspense`), F2 = Symbol.for(`react.suspense_list`), re2 = Symbol.for(`react.memo`), ie2 = Symbol.for(`react.lazy`), ae2 = Symbol.for(`react.activity`), oe2 = Symbol.for(`react.legacy_hidden`), se2 = Symbol.for(`react.memo_cache_sentinel`), I2 = Symbol.for(`react.view_transition`), L2 = Symbol.for(`react.recoverable`), ce2 = Symbol.iterator;
  function le2(e3) {
    return typeof e3 != `object` || !e3 ? null : (e3 = ce2 && e3[ce2] || e3[`@@iterator`], typeof e3 == `function` ? e3 : null);
  }
  var ue2 = Symbol.for(`react.client.reference`);
  function de2(e3) {
    if (e3 == null) return null;
    if (typeof e3 == `function`) return e3.$$typeof === ue2 ? null : e3.displayName || e3.name || null;
    if (typeof e3 == `string`) return e3;
    switch (e3) {
      case j2:
        return `Fragment`;
      case ee2:
        return `Profiler`;
      case M2:
        return `StrictMode`;
      case ne2:
        return `Suspense`;
      case F2:
        return `SuspenseList`;
      case ae2:
        return `Activity`;
      case I2:
        return `ViewTransition`;
    }
    if (typeof e3 == `object`) switch (e3.$$typeof) {
      case A2:
        return `Portal`;
      case P2:
        return e3.displayName || `Context`;
      case N2:
        return (e3._context.displayName || `Context`) + `.Consumer`;
      case te2:
        var t3 = e3.render;
        return e3 = e3.displayName, e3 ||= (e3 = t3.displayName || t3.name || ``, e3 === `` ? `ForwardRef` : `ForwardRef(` + e3 + `)`), e3;
      case re2:
        return t3 = e3.displayName || null, t3 === null ? de2(e3.type) || `Memo` : t3;
      case ie2:
        t3 = e3._payload, e3 = e3._init;
        try {
          return de2(e3(t3));
        } catch {
        }
    }
    return null;
  }
  var fe2 = Array.isArray, R2 = n2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, pe2 = r2.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, me2 = { pending: false, data: null, method: null, action: null }, he2 = [], ge2 = -1;
  function _e2(e3) {
    return { current: e3 };
  }
  function ve2(e3) {
    0 > ge2 || (e3.current = he2[ge2], he2[ge2] = null, ge2--);
  }
  function ye2(e3, t3) {
    ge2++, he2[ge2] = e3.current, e3.current = t3;
  }
  var be2 = _e2(null), xe2 = _e2(null), Se2 = _e2(null), Ce2 = _e2(null);
  function we2(e3, t3) {
    switch (ye2(Se2, t3), ye2(xe2, e3), ye2(be2, null), t3.nodeType) {
      case 9:
      case 11:
        e3 = (e3 = t3.documentElement) && (e3 = e3.namespaceURI) ? up(e3) : 0;
        break;
      default:
        if (e3 = t3.tagName, t3 = t3.namespaceURI) t3 = up(t3), e3 = dp(t3, e3);
        else switch (e3) {
          case `svg`:
            e3 = 1;
            break;
          case `math`:
            e3 = 2;
            break;
          default:
            e3 = 0;
        }
    }
    ve2(be2), ye2(be2, e3);
  }
  function Te2() {
    ve2(be2), ve2(xe2), ve2(Se2);
  }
  function Ee2(e3) {
    var t3 = e3.memoizedState;
    t3 !== null && (sh._currentValue = t3.memoizedState, ye2(Ce2, e3)), t3 = be2.current;
    var n3 = dp(t3, e3.type);
    t3 !== n3 && (ye2(xe2, e3), ye2(be2, n3));
  }
  function De2(e3) {
    xe2.current === e3 && (ve2(be2), ve2(xe2)), Ce2.current === e3 && (ve2(Ce2), sh._currentValue = me2);
  }
  var Oe2, ke2;
  function Ae2(e3) {
    if (Oe2 === void 0) try {
      throw Error();
    } catch (e4) {
      var t3 = e4.stack.trim().match(/\n( *(at )?)/);
      Oe2 = t3 && t3[1] || ``, ke2 = -1 < e4.stack.indexOf(`
    at`) ? ` (<anonymous>)` : -1 < e4.stack.indexOf(`@`) ? `@unknown:0:0` : ``;
    }
    return `
` + Oe2 + e3 + ke2;
  }
  var je2 = false;
  function Me2(e3, t3) {
    if (!e3 || je2) return ``;
    je2 = true;
    var n3 = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var r3 = { DetermineComponentFrameRoot: function() {
        try {
          if (t3) {
            var n4 = function() {
              throw Error();
            };
            if (Object.defineProperty(n4.prototype, "props", { set: function() {
              throw Error();
            } }), typeof Reflect == `object` && Reflect.construct) {
              try {
                Reflect.construct(n4, []);
              } catch (e4) {
                var r4 = e4;
              }
              Reflect.construct(e3, [], n4);
            } else {
              try {
                n4.call();
              } catch (e4) {
                r4 = e4;
              }
              n4 = false;
              try {
                var i4 = Object.getOwnPropertyDescriptor(e3.prototype, `props`);
                Object.defineProperty(e3.prototype, "props", { configurable: true, set: function() {
                  throw Error();
                } }), n4 = true, new e3();
              } finally {
                n4 && (i4 === void 0 ? delete e3.prototype.props : Object.defineProperty(e3.prototype, "props", i4));
              }
            }
          } else {
            try {
              throw Error();
            } catch (e4) {
              r4 = e4;
            }
            (n4 = e3()) && typeof n4.catch == `function` && n4.catch(function() {
            });
          }
        } catch (e4) {
          if (e4 && r4 && typeof e4.stack == `string`) return [e4.stack, r4.stack];
        }
        return [null, null];
      } };
      r3.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
      var i3 = Object.getOwnPropertyDescriptor(r3.DetermineComponentFrameRoot, `name`);
      i3 && i3.configurable && Object.defineProperty(r3.DetermineComponentFrameRoot, "name", { value: `DetermineComponentFrameRoot` });
      var a3 = r3.DetermineComponentFrameRoot(), o3 = a3[0], s3 = a3[1];
      if (o3 && s3) {
        var c3 = o3.split(`
`), l3 = s3.split(`
`);
        for (i3 = r3 = 0; r3 < c3.length && !c3[r3].includes(`DetermineComponentFrameRoot`); ) r3++;
        for (; i3 < l3.length && !l3[i3].includes(`DetermineComponentFrameRoot`); ) i3++;
        if (r3 === c3.length || i3 === l3.length) for (r3 = c3.length - 1, i3 = l3.length - 1; 1 <= r3 && 0 <= i3 && c3[r3] !== l3[i3]; ) i3--;
        for (; 1 <= r3 && 0 <= i3; r3--, i3--) if (c3[r3] !== l3[i3]) {
          if (r3 !== 1 || i3 !== 1) do
            if (r3--, i3--, 0 > i3 || c3[r3] !== l3[i3]) {
              var u2 = `
` + c3[r3].replace(` at new `, ` at `);
              return e3.displayName && u2.includes(`<anonymous>`) && (u2 = u2.replace(`<anonymous>`, e3.displayName)), u2;
            }
          while (1 <= r3 && 0 <= i3);
          break;
        }
      }
    } finally {
      je2 = false, Error.prepareStackTrace = n3;
    }
    return (n3 = e3 ? e3.displayName || e3.name : ``) ? Ae2(n3) : ``;
  }
  function Ne2(e3, t3) {
    switch (e3.tag) {
      case 26:
      case 27:
      case 5:
        return Ae2(e3.type);
      case 16:
        return Ae2(`Lazy`);
      case 13:
        return e3.child !== t3 && t3 !== null ? Ae2(`Suspense Fallback`) : Ae2(`Suspense`);
      case 19:
        return Ae2(`SuspenseList`);
      case 0:
      case 15:
        return Me2(e3.type, false);
      case 11:
        return Me2(e3.type.render, false);
      case 1:
        return Me2(e3.type, true);
      case 31:
        return Ae2(`Activity`);
      case 30:
        return Ae2(`ViewTransition`);
      default:
        return ``;
    }
  }
  function Pe2(e3) {
    try {
      var t3 = ``, n3 = null;
      do
        t3 += Ne2(e3, n3), n3 = e3, e3 = e3.return;
      while (e3);
      return t3;
    } catch (e4) {
      return `
Error generating stack: ` + e4.message + `
` + e4.stack;
    }
  }
  var Fe2 = Object.prototype.hasOwnProperty, Ie2 = t2.unstable_scheduleCallback, Le2 = t2.unstable_cancelCallback, z2 = t2.unstable_shouldYield, Re2 = t2.unstable_requestPaint, ze2 = t2.unstable_now, Be2 = t2.unstable_getCurrentPriorityLevel, Ve2 = t2.unstable_ImmediatePriority, He2 = t2.unstable_UserBlockingPriority, Ue2 = t2.unstable_NormalPriority, B2 = t2.unstable_LowPriority, We2 = t2.unstable_IdlePriority, V2 = t2.log, Ge2 = t2.unstable_setDisableYieldValue, Ke2 = null, qe2 = null;
  function Je2(e3) {
    if (typeof V2 == `function` && Ge2(e3), qe2 && typeof qe2.setStrictMode == `function`) try {
      qe2.setStrictMode(Ke2, e3);
    } catch {
    }
  }
  var Ye2 = Math.clz32 ? Math.clz32 : Qe2, Xe2 = Math.log, Ze2 = Math.LN2;
  function Qe2(e3) {
    return e3 >>>= 0, e3 === 0 ? 32 : 31 - (Xe2(e3) / Ze2 | 0) | 0;
  }
  var $e2 = 256, et2 = 262144, tt2 = 4194304;
  function nt2(e3) {
    var t3 = e3 & 42;
    if (t3 !== 0) return t3;
    switch (e3 & -e3) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e3 & -e3;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e3 & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e3 & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e3;
    }
  }
  function rt2(e3, t3, n3) {
    var r3 = e3.pendingLanes;
    if (r3 === 0) return 0;
    var i3 = 0, a3 = e3.suspendedLanes, o3 = e3.pingedLanes;
    e3 = e3.warmLanes;
    var s3 = r3 & 134217727;
    return s3 === 0 ? (s3 = r3 & ~a3, s3 === 0 ? o3 === 0 ? n3 || (n3 = r3 & ~e3, n3 !== 0 && (i3 = nt2(n3))) : i3 = nt2(o3) : i3 = nt2(s3)) : (r3 = s3 & ~a3, r3 === 0 ? (o3 &= s3, o3 === 0 ? n3 || (n3 = s3 & ~e3, n3 !== 0 && (i3 = nt2(n3))) : i3 = nt2(o3)) : i3 = nt2(r3)), i3 === 0 ? 0 : t3 !== 0 && t3 !== i3 && (t3 & a3) === 0 && (a3 = i3 & -i3, n3 = t3 & -t3, a3 >= n3 || a3 === 32 && n3 & 4194048) ? t3 : i3;
  }
  function it2(e3, t3) {
    return (e3.pendingLanes & ~(e3.suspendedLanes & ~e3.pingedLanes) & t3) === 0;
  }
  function at2(e3, t3) {
    t3 & 8 && (t3 |= t3 & 32);
    var n3 = e3.entangledLanes;
    if (n3 !== 0) for (e3 = e3.entanglements, n3 &= t3; 0 < n3; ) {
      var r3 = 31 - Ye2(n3), i3 = 1 << r3;
      t3 |= e3[r3], n3 &= ~i3;
    }
    return t3;
  }
  function ot2(e3, t3) {
    switch (e3) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t3 + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t3 + 5e3;
      default:
        return -1;
    }
  }
  function st2() {
    var e3 = tt2;
    return tt2 <<= 1, !(tt2 & 62914560) && (tt2 = 4194304), e3;
  }
  function ct2(e3) {
    for (var t3 = [], n3 = 0; 31 > n3; n3++) t3.push(e3);
    return t3;
  }
  function lt2(e3, t3) {
    e3.pendingLanes |= t3, t3 !== 268435456 && (e3.suspendedLanes = 0, e3.pingedLanes = 0, e3.warmLanes = 0);
  }
  function ut2(e3, t3, n3, r3, i3, a3) {
    var o3 = e3.pendingLanes;
    e3.pendingLanes = n3, e3.suspendedLanes = 0, e3.pingedLanes = 0, e3.warmLanes = 0, e3.expiredLanes &= n3, e3.entangledLanes &= n3, e3.errorRecoveryDisabledLanes &= n3, e3.shellSuspendCounter = 0;
    var s3 = e3.entanglements, c3 = e3.expirationTimes, l3 = e3.hiddenUpdates;
    for (n3 = o3 & ~n3; 0 < n3; ) {
      var u2 = 31 - Ye2(n3), d3 = 1 << u2;
      s3[u2] = 0, c3[u2] = -1;
      var f2 = l3[u2];
      if (f2 !== null) for (l3[u2] = null, u2 = 0; u2 < f2.length; u2++) {
        var p3 = f2[u2];
        p3 !== null && (p3.lane &= -536870913);
      }
      n3 &= ~d3;
    }
    r3 !== 0 && dt2(e3, r3, 0), a3 !== 0 && i3 === 0 && e3.tag !== 0 && (e3.suspendedLanes |= a3 & ~(o3 & ~t3));
  }
  function dt2(e3, t3, n3) {
    e3.pendingLanes |= t3, e3.suspendedLanes &= ~t3;
    var r3 = 31 - Ye2(t3);
    e3.entangledLanes |= t3, e3.entanglements[r3] = e3.entanglements[r3] | 1073741824 | n3 & 261930;
  }
  function ft2(e3, t3) {
    var n3 = e3.entangledLanes |= t3;
    for (e3 = e3.entanglements; n3; ) {
      var r3 = 31 - Ye2(n3), i3 = 1 << r3;
      i3 & t3 | e3[r3] & t3 && (e3[r3] |= t3), n3 &= ~i3;
    }
  }
  function pt2(e3, t3) {
    var n3 = t3 & -t3;
    return n3 = n3 & 42 ? 1 : mt2(n3), (n3 & (e3.suspendedLanes | t3)) === 0 ? n3 : 0;
  }
  function mt2(e3) {
    switch (e3) {
      case 2:
        e3 = 1;
        break;
      case 8:
        e3 = 4;
        break;
      case 32:
        e3 = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e3 = 128;
        break;
      case 268435456:
        e3 = 134217728;
        break;
      default:
        e3 = 0;
    }
    return e3;
  }
  function ht2(e3) {
    return e3 &= -e3, 2 < e3 ? 8 < e3 ? e3 & 134217727 ? 32 : 268435456 : 8 : 2;
  }
  function gt2() {
    var e3 = pe2.p;
    return e3 === 0 ? (e3 = window.event, e3 === void 0 ? 32 : Ch(e3.type)) : e3;
  }
  function _t2(e3, t3) {
    var n3 = pe2.p;
    try {
      return pe2.p = e3, t3();
    } finally {
      pe2.p = n3;
    }
  }
  var vt2 = Math.random().toString(36).slice(2), yt2 = `__reactFiber$` + vt2, bt2 = `__reactProps$` + vt2, xt2 = `__reactContainer$` + vt2, St2 = `__reactEvents$` + vt2, Ct2 = `__reactListeners$` + vt2, wt2 = `__reactHandles$` + vt2, Tt2 = `__reactResources$` + vt2, Et2 = `__reactMarker$` + vt2, Dt2 = `__reactLoad$` + vt2;
  function Ot2(e3) {
    delete e3[yt2], delete e3[bt2], delete e3[Ct2], delete e3[wt2];
  }
  function kt2(e3) {
    var t3;
    if (t3 = e3[yt2]) return t3;
    for (var n3 = e3.parentNode; n3; ) {
      if (t3 = n3[xt2] || n3[yt2]) {
        if (n3 = t3.alternate, t3.child !== null || n3 !== null && n3.child !== null) for (e3 = fm(e3); e3 !== null; ) {
          if (n3 = e3[yt2]) return n3;
          e3 = fm(e3);
        }
        return t3;
      }
      e3 = n3, n3 = e3.parentNode;
    }
    return null;
  }
  function At2(e3) {
    if (e3 = e3[yt2] || e3[xt2]) {
      var t3 = e3.tag;
      if (t3 === 5 || t3 === 6 || t3 === 13 || t3 === 31 || t3 === 26 || t3 === 27 || t3 === 3) return e3;
    }
    return null;
  }
  function jt2(e3) {
    var t3 = e3.tag;
    if (t3 === 5 || t3 === 26 || t3 === 27 || t3 === 6) return e3.stateNode;
    throw Error(i2(33));
  }
  function Mt2(e3) {
    var t3 = e3[Tt2];
    return t3 ||= e3[Tt2] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }, t3;
  }
  function Nt2(e3) {
    e3[Et2] = true;
  }
  function Pt2(e3) {
    e3[Dt2] = void 0;
  }
  var Ft2 = /* @__PURE__ */ new Set(), It2 = {};
  function Lt2(e3, t3) {
    Rt2(e3, t3), Rt2(e3 + `Capture`, t3);
  }
  function Rt2(e3, t3) {
    for (It2[e3] = t3, e3 = 0; e3 < t3.length; e3++) Ft2.add(t3[e3]);
  }
  var zt2 = RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`), Bt2 = {}, Vt2 = {};
  function Ht2(e3) {
    return Fe2.call(Vt2, e3) ? true : Fe2.call(Bt2, e3) ? false : zt2.test(e3) ? Vt2[e3] = true : (Bt2[e3] = true, false);
  }
  var Ut2 = false;
  function Wt2() {
    var e3 = Ut2;
    return Ut2 = false, e3;
  }
  function Gt2(e3, t3, n3) {
    if (Ht2(t3)) {
      if (n3 === null) e3.removeAttribute(t3);
      else {
        switch (typeof n3) {
          case `undefined`:
          case `function`:
          case `symbol`:
            e3.removeAttribute(t3);
            return;
          case `boolean`:
            var r3 = t3.toLowerCase().slice(0, 5);
            if (r3 !== `data-` && r3 !== `aria-`) {
              e3.removeAttribute(t3);
              return;
            }
        }
        e3.setAttribute(t3, n3);
      }
    }
  }
  function Kt2(e3, t3, n3) {
    if (n3 === null) e3.removeAttribute(t3);
    else {
      switch (typeof n3) {
        case `undefined`:
        case `function`:
        case `symbol`:
        case `boolean`:
          e3.removeAttribute(t3);
          return;
      }
      e3.setAttribute(t3, n3);
    }
  }
  function qt2(e3, t3, n3, r3) {
    if (r3 === null) e3.removeAttribute(n3);
    else {
      switch (typeof r3) {
        case `undefined`:
        case `function`:
        case `symbol`:
        case `boolean`:
          e3.removeAttribute(n3);
          return;
      }
      e3.setAttributeNS(t3, n3, r3);
    }
  }
  function Jt2(e3) {
    switch (typeof e3) {
      case `bigint`:
      case `boolean`:
      case `number`:
      case `string`:
      case `undefined`:
      case `object`:
        return e3;
      default:
        return ``;
    }
  }
  function Yt2(e3) {
    var t3 = e3.type;
    return (e3 = e3.nodeName) && e3.toLowerCase() === `input` && (t3 === `checkbox` || t3 === `radio`);
  }
  function Xt2(e3, t3, n3) {
    var r3 = Object.getOwnPropertyDescriptor(e3.constructor.prototype, t3);
    if (!e3.hasOwnProperty(t3) && r3 !== void 0 && typeof r3.get == `function` && typeof r3.set == `function`) {
      var i3 = r3.get, a3 = r3.set;
      return Object.defineProperty(e3, t3, { configurable: true, get: function() {
        return i3.call(this);
      }, set: function(e4) {
        n3 = `` + e4, a3.call(this, e4);
      } }), Object.defineProperty(e3, t3, { enumerable: r3.enumerable }), { getValue: function() {
        return n3;
      }, setValue: function(e4) {
        n3 = `` + e4;
      }, stopTracking: function() {
        e3._valueTracker = null, delete e3[t3];
      } };
    }
  }
  function Zt2(e3) {
    if (!e3._valueTracker) {
      var t3 = Yt2(e3) ? `checked` : `value`;
      e3._valueTracker = Xt2(e3, t3, `` + e3[t3]);
    }
  }
  function Qt2(e3) {
    if (!e3) return false;
    var t3 = e3._valueTracker;
    if (!t3) return true;
    var n3 = t3.getValue(), r3 = ``;
    return e3 && (r3 = Yt2(e3) ? e3.checked ? `true` : `false` : e3.value), e3 = r3, e3 !== n3 && (t3.setValue(e3), true);
  }
  var $t2 = /[\n"\\]/g;
  function en2(e3) {
    return e3.replace($t2, function(e4) {
      return `\\` + e4.charCodeAt(0).toString(16) + ` `;
    });
  }
  function tn2(e3, t3, n3, r3, i3, a3, o3, s3) {
    e3.name = ``, o3 != null && typeof o3 != `function` && typeof o3 != `symbol` && typeof o3 != `boolean` ? e3.type = o3 : e3.removeAttribute(`type`), t3 == null ? o3 !== `submit` && o3 !== `reset` || e3.removeAttribute(`value`) : o3 === `number` ? (t3 === 0 && e3.value === `` || e3.value != t3) && (e3.value = `` + Jt2(t3)) : e3.value !== `` + Jt2(t3) && (e3.value = `` + Jt2(t3)), t3 == null ? n3 == null ? r3 != null && e3.removeAttribute(`value`) : rn2(e3, Jt2(n3)) : o3 === `number` && e3.value == t3 ? rn2(e3, Jt2(e3.value)) : rn2(e3, Jt2(t3)), i3 == null && a3 != null && (e3.defaultChecked = !!a3), i3 != null && (e3.checked = i3 && typeof i3 != `function` && typeof i3 != `symbol`), s3 != null && typeof s3 != `function` && typeof s3 != `symbol` && typeof s3 != `boolean` ? e3.name = `` + Jt2(s3) : e3.removeAttribute(`name`);
  }
  function nn2(e3, t3, n3, r3, i3, a3, o3, s3) {
    if (a3 != null && typeof a3 != `function` && typeof a3 != `symbol` && typeof a3 != `boolean` && (e3.type = a3), t3 != null || n3 != null) {
      if (!(a3 !== `submit` && a3 !== `reset` || t3 != null)) {
        Zt2(e3);
        return;
      }
      n3 = n3 == null ? `` : `` + Jt2(n3), t3 = t3 == null ? n3 : `` + Jt2(t3), s3 || t3 === e3.value || (e3.value = t3), e3.defaultValue = t3;
    }
    r3 ??= i3, r3 = typeof r3 != `function` && typeof r3 != `symbol` && !!r3, e3.checked = s3 ? e3.checked : !!r3, e3.defaultChecked = !!r3, o3 != null && typeof o3 != `function` && typeof o3 != `symbol` && typeof o3 != `boolean` && (e3.name = o3), Zt2(e3);
  }
  function rn2(e3, t3) {
    e3.defaultValue !== `` + t3 && (e3.defaultValue = `` + t3);
  }
  function an2(e3, t3, n3, r3) {
    if (e3 = e3.options, t3) {
      t3 = {};
      for (var i3 = 0; i3 < n3.length; i3++) t3[`$` + n3[i3]] = true;
      for (n3 = 0; n3 < e3.length; n3++) i3 = t3.hasOwnProperty(`$` + e3[n3].value), e3[n3].selected !== i3 && (e3[n3].selected = i3), i3 && r3 && (e3[n3].defaultSelected = true);
    } else {
      for (n3 = `` + Jt2(n3), t3 = null, i3 = 0; i3 < e3.length; i3++) {
        if (e3[i3].value === n3) {
          e3[i3].selected = true, r3 && (e3[i3].defaultSelected = true);
          return;
        }
        t3 !== null || e3[i3].disabled || (t3 = e3[i3]);
      }
      t3 !== null && (t3.selected = true);
    }
  }
  function on2(e3, t3, n3) {
    t3 != null && (t3 = `` + Jt2(t3), t3 !== e3.value && (e3.value = t3), n3 == null) ? e3.defaultValue !== t3 && (e3.defaultValue = t3) : e3.defaultValue = n3 == null ? `` : `` + Jt2(n3);
  }
  function sn2(e3, t3, n3, r3) {
    if (t3 == null) {
      if (r3 != null) {
        if (n3 != null) throw Error(i2(92));
        if (fe2(r3)) {
          if (1 < r3.length) throw Error(i2(93));
          r3 = r3[0];
        }
        n3 = r3;
      }
      n3 ??= ``, t3 = n3;
    }
    n3 = Jt2(t3), e3.defaultValue = n3, r3 = e3.textContent, r3 === n3 && r3 !== `` && r3 !== null && (e3.value = r3), Zt2(e3);
  }
  function cn2(e3, t3) {
    if (t3) {
      var n3 = e3.firstChild;
      if (n3 && n3 === e3.lastChild && n3.nodeType === 3) {
        n3.nodeValue = t3;
        return;
      }
    }
    e3.textContent = t3;
  }
  var ln2 = new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));
  function un2(e3, t3, n3) {
    var r3 = t3.indexOf(`--`) === 0;
    n3 == null || typeof n3 == `boolean` || n3 === `` ? r3 ? e3.setProperty(t3, ``) : t3 === `float` ? e3.cssFloat = `` : e3[t3] = `` : r3 ? e3.setProperty(t3, n3) : typeof n3 != `number` || n3 === 0 || ln2.has(t3) ? t3 === `float` ? e3.cssFloat = n3 : e3[t3] = (`` + n3).trim() : e3[t3] = n3 + `px`;
  }
  function dn2(e3, t3, n3) {
    if (t3 != null && typeof t3 != `object`) throw Error(i2(62));
    if (e3 = e3.style, n3 != null) {
      for (var r3 in n3) !n3.hasOwnProperty(r3) || t3 != null && t3.hasOwnProperty(r3) || (r3.indexOf(`--`) === 0 ? e3.setProperty(r3, ``) : r3 === `float` ? e3.cssFloat = `` : e3[r3] = ``, Ut2 = true);
      for (var a3 in t3) r3 = t3[a3], t3.hasOwnProperty(a3) && n3[a3] !== r3 && (un2(e3, a3, r3), Ut2 = true);
    } else for (var o3 in t3) t3.hasOwnProperty(o3) && un2(e3, o3, t3[o3]);
  }
  function fn2(e3) {
    if (e3.indexOf(`-`) === -1) return false;
    switch (e3) {
      case `annotation-xml`:
      case `color-profile`:
      case `font-face`:
      case `font-face-src`:
      case `font-face-uri`:
      case `font-face-format`:
      case `font-face-name`:
      case `missing-glyph`:
        return false;
      default:
        return true;
    }
  }
  var pn2 = /* @__PURE__ */ new Map([[`acceptCharset`, `accept-charset`], [`htmlFor`, `for`], [`httpEquiv`, `http-equiv`], [`crossOrigin`, `crossorigin`], [`accentHeight`, `accent-height`], [`alignmentBaseline`, `alignment-baseline`], [`arabicForm`, `arabic-form`], [`baselineShift`, `baseline-shift`], [`capHeight`, `cap-height`], [`clipPath`, `clip-path`], [`clipRule`, `clip-rule`], [`colorInterpolation`, `color-interpolation`], [`colorInterpolationFilters`, `color-interpolation-filters`], [`colorProfile`, `color-profile`], [`colorRendering`, `color-rendering`], [`dominantBaseline`, `dominant-baseline`], [`enableBackground`, `enable-background`], [`fillOpacity`, `fill-opacity`], [`fillRule`, `fill-rule`], [`floodColor`, `flood-color`], [`floodOpacity`, `flood-opacity`], [`fontFamily`, `font-family`], [`fontSize`, `font-size`], [`fontSizeAdjust`, `font-size-adjust`], [`fontStretch`, `font-stretch`], [`fontStyle`, `font-style`], [`fontVariant`, `font-variant`], [`fontWeight`, `font-weight`], [`glyphName`, `glyph-name`], [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`], [`glyphOrientationVertical`, `glyph-orientation-vertical`], [`horizAdvX`, `horiz-adv-x`], [`horizOriginX`, `horiz-origin-x`], [`imageRendering`, `image-rendering`], [`letterSpacing`, `letter-spacing`], [`lightingColor`, `lighting-color`], [`markerEnd`, `marker-end`], [`markerMid`, `marker-mid`], [`markerStart`, `marker-start`], [`maskType`, `mask-type`], [`overlinePosition`, `overline-position`], [`overlineThickness`, `overline-thickness`], [`paintOrder`, `paint-order`], [`panose-1`, `panose-1`], [`pointerEvents`, `pointer-events`], [`renderingIntent`, `rendering-intent`], [`shapeRendering`, `shape-rendering`], [`stopColor`, `stop-color`], [`stopOpacity`, `stop-opacity`], [`strikethroughPosition`, `strikethrough-position`], [`strikethroughThickness`, `strikethrough-thickness`], [`strokeDasharray`, `stroke-dasharray`], [`strokeDashoffset`, `stroke-dashoffset`], [`strokeLinecap`, `stroke-linecap`], [`strokeLinejoin`, `stroke-linejoin`], [`strokeMiterlimit`, `stroke-miterlimit`], [`strokeOpacity`, `stroke-opacity`], [`strokeWidth`, `stroke-width`], [`textAnchor`, `text-anchor`], [`textDecoration`, `text-decoration`], [`textRendering`, `text-rendering`], [`transformOrigin`, `transform-origin`], [`underlinePosition`, `underline-position`], [`underlineThickness`, `underline-thickness`], [`unicodeBidi`, `unicode-bidi`], [`unicodeRange`, `unicode-range`], [`unitsPerEm`, `units-per-em`], [`vAlphabetic`, `v-alphabetic`], [`vHanging`, `v-hanging`], [`vIdeographic`, `v-ideographic`], [`vMathematical`, `v-mathematical`], [`vectorEffect`, `vector-effect`], [`vertAdvY`, `vert-adv-y`], [`vertOriginX`, `vert-origin-x`], [`vertOriginY`, `vert-origin-y`], [`wordSpacing`, `word-spacing`], [`writingMode`, `writing-mode`], [`xmlnsXlink`, `xmlns:xlink`], [`xHeight`, `x-height`]]), mn2 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function hn2(e3) {
    return mn2.test(`` + e3) ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')` : e3;
  }
  function gn2() {
  }
  var _n2 = null;
  function vn2(e3) {
    return e3 = e3.target || e3.srcElement || window, e3.correspondingUseElement && (e3 = e3.correspondingUseElement), e3.nodeType === 3 ? e3.parentNode : e3;
  }
  var yn2 = null, bn2 = null;
  function xn2(e3) {
    var t3 = At2(e3);
    if (t3 && (e3 = t3.stateNode)) {
      var n3 = e3[bt2] || null;
      switch (e3 = t3.stateNode, t3.type) {
        case `input`:
          if (tn2(e3, n3.value, n3.defaultValue, n3.defaultValue, n3.checked, n3.defaultChecked, n3.type, n3.name), t3 = n3.name, n3.type === `radio` && t3 != null) {
            for (n3 = e3; n3.parentNode; ) n3 = n3.parentNode;
            for (n3 = n3.querySelectorAll(`input[name="` + en2(`` + t3) + `"][type="radio"]`), t3 = 0; t3 < n3.length; t3++) {
              var r3 = n3[t3];
              if (r3 !== e3 && r3.form === e3.form) {
                var a3 = r3[bt2] || null;
                if (!a3) throw Error(i2(90));
                tn2(r3, a3.value, a3.defaultValue, a3.defaultValue, a3.checked, a3.defaultChecked, a3.type, a3.name);
              }
            }
            for (t3 = 0; t3 < n3.length; t3++) r3 = n3[t3], r3.form === e3.form && Qt2(r3);
          }
          break;
        case `textarea`:
          on2(e3, n3.value, n3.defaultValue);
          break;
        case `select`:
          t3 = n3.value, t3 != null && an2(e3, !!n3.multiple, t3, false);
      }
    }
  }
  var Sn2 = false;
  function Cn2(e3, t3, n3) {
    if (Sn2) return e3(t3, n3);
    Sn2 = true;
    try {
      return e3(t3);
    } finally {
      if (Sn2 = false, (yn2 !== null || bn2 !== null) && (Id(), yn2 && (t3 = yn2, e3 = bn2, bn2 = yn2 = null, xn2(t3), e3))) for (t3 = 0; t3 < e3.length; t3++) xn2(e3[t3]);
    }
  }
  function wn2(e3, t3) {
    var n3 = e3.stateNode;
    if (n3 === null) return null;
    var r3 = n3[bt2] || null;
    if (r3 === null) return null;
    switch (n3 = r3[t3], t3) {
      case `onClick`:
      case `onClickCapture`:
      case `onDoubleClick`:
      case `onDoubleClickCapture`:
      case `onMouseDown`:
      case `onMouseDownCapture`:
      case `onMouseMove`:
      case `onMouseMoveCapture`:
      case `onMouseUp`:
      case `onMouseUpCapture`:
      case `onMouseEnter`:
        (r3 = !r3.disabled) || (e3 = e3.type, r3 = e3 !== `button` && e3 !== `input` && e3 !== `select` && e3 !== `textarea`), e3 = !r3;
        break;
      default:
        e3 = false;
    }
    if (e3) return null;
    if (n3 && typeof n3 != `function`) throw Error(i2(231, t3, typeof n3));
    return n3;
  }
  var Tn2 = typeof window < `u` && window.document !== void 0 && window.document.createElement !== void 0, En2 = false;
  if (Tn2) try {
    var Dn2 = {};
    Object.defineProperty(Dn2, "passive", { get: function() {
      En2 = true;
    } }), window.addEventListener(`test`, Dn2, Dn2), window.removeEventListener(`test`, Dn2, Dn2);
  } catch {
    En2 = false;
  }
  var On2 = null, kn2 = null, An2 = null;
  function jn2() {
    if (An2) return An2;
    var e3, t3 = kn2, n3 = t3.length, r3, i3 = `value` in On2 ? On2.value : On2.textContent, a3 = i3.length;
    for (e3 = 0; e3 < n3 && t3[e3] === i3[e3]; e3++) ;
    var o3 = n3 - e3;
    for (r3 = 1; r3 <= o3 && t3[n3 - r3] === i3[a3 - r3]; r3++) ;
    return An2 = i3.slice(e3, 1 < r3 ? 1 - r3 : void 0);
  }
  function Mn2(e3) {
    var t3 = e3.keyCode;
    return `charCode` in e3 ? (e3 = e3.charCode, e3 === 0 && t3 === 13 && (e3 = 13)) : e3 = t3, e3 === 10 && (e3 = 13), 32 <= e3 || e3 === 13 ? e3 : 0;
  }
  function Nn2() {
    return true;
  }
  function Pn2() {
    return false;
  }
  function Fn2(e3) {
    function t3(t4, n3, r3, i3, a3) {
      for (var o3 in this._reactName = t4, this._targetInst = r3, this.type = n3, this.nativeEvent = i3, this.target = a3, this.currentTarget = null, e3) e3.hasOwnProperty(o3) && (t4 = e3[o3], this[o3] = t4 ? t4(i3) : i3[o3]);
      return this.isDefaultPrevented = (i3.defaultPrevented == null ? false === i3.returnValue : i3.defaultPrevented) ? Nn2 : Pn2, this.isPropagationStopped = Pn2, this;
    }
    return D2(t3.prototype, { preventDefault: function() {
      this.defaultPrevented = true;
      var e4 = this.nativeEvent;
      e4 && (e4.preventDefault ? e4.preventDefault() : typeof e4.returnValue != `unknown` && (e4.returnValue = false), this.isDefaultPrevented = Nn2);
    }, stopPropagation: function() {
      var e4 = this.nativeEvent;
      e4 && (e4.stopPropagation ? e4.stopPropagation() : typeof e4.cancelBubble != `unknown` && (e4.cancelBubble = true), this.isPropagationStopped = Nn2);
    }, persist: function() {
    }, isPersistent: Nn2 }), t3;
  }
  var In2 = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e3) {
    return e3.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Ln2 = Fn2(In2), Rn2 = D2({}, In2, { view: 0, detail: 0 }), zn2 = Fn2(Rn2), Bn2, Vn2, Hn2, Un2 = D2({}, Rn2, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: er2, button: 0, buttons: 0, relatedTarget: function(e3) {
    return e3.relatedTarget === void 0 ? e3.fromElement === e3.srcElement ? e3.toElement : e3.fromElement : e3.relatedTarget;
  }, movementX: function(e3) {
    return `movementX` in e3 ? e3.movementX : (e3 !== Hn2 && (Hn2 && e3.type === `mousemove` ? (Bn2 = e3.screenX - Hn2.screenX, Vn2 = e3.screenY - Hn2.screenY) : Vn2 = Bn2 = 0, Hn2 = e3), Bn2);
  }, movementY: function(e3) {
    return `movementY` in e3 ? e3.movementY : Vn2;
  } }), Wn2 = Fn2(Un2), Gn2 = Fn2(D2({}, Un2, { dataTransfer: 0 })), Kn2 = Fn2(D2({}, Rn2, { relatedTarget: 0 })), qn2 = Fn2(D2({}, In2, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })), Jn2 = Fn2(D2({}, In2, { clipboardData: function(e3) {
    return `clipboardData` in e3 ? e3.clipboardData : window.clipboardData;
  } })), Yn2 = Fn2(D2({}, In2, { data: 0 })), Xn2 = { Esc: `Escape`, Spacebar: ` `, Left: `ArrowLeft`, Up: `ArrowUp`, Right: `ArrowRight`, Down: `ArrowDown`, Del: `Delete`, Win: `OS`, Menu: `ContextMenu`, Apps: `ContextMenu`, Scroll: `ScrollLock`, MozPrintableKey: `Unidentified` }, Zn2 = { 8: `Backspace`, 9: `Tab`, 12: `Clear`, 13: `Enter`, 16: `Shift`, 17: `Control`, 18: `Alt`, 19: `Pause`, 20: `CapsLock`, 27: `Escape`, 32: ` `, 33: `PageUp`, 34: `PageDown`, 35: `End`, 36: `Home`, 37: `ArrowLeft`, 38: `ArrowUp`, 39: `ArrowRight`, 40: `ArrowDown`, 45: `Insert`, 46: `Delete`, 112: `F1`, 113: `F2`, 114: `F3`, 115: `F4`, 116: `F5`, 117: `F6`, 118: `F7`, 119: `F8`, 120: `F9`, 121: `F10`, 122: `F11`, 123: `F12`, 144: `NumLock`, 145: `ScrollLock`, 224: `Meta` }, Qn2 = { Alt: `altKey`, Control: `ctrlKey`, Meta: `metaKey`, Shift: `shiftKey` };
  function $n2(e3) {
    var t3 = this.nativeEvent;
    return t3.getModifierState ? t3.getModifierState(e3) : (e3 = Qn2[e3]) ? !!t3[e3] : false;
  }
  function er2() {
    return $n2;
  }
  var tr2 = Fn2(D2({}, Rn2, { key: function(e3) {
    if (e3.key) {
      var t3 = Xn2[e3.key] || e3.key;
      if (t3 !== `Unidentified`) return t3;
    }
    return e3.type === `keypress` ? (e3 = Mn2(e3), e3 === 13 ? `Enter` : String.fromCharCode(e3)) : e3.type === `keydown` || e3.type === `keyup` ? Zn2[e3.keyCode] || `Unidentified` : ``;
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: er2, charCode: function(e3) {
    return e3.type === `keypress` ? Mn2(e3) : 0;
  }, keyCode: function(e3) {
    return e3.type === `keydown` || e3.type === `keyup` ? e3.keyCode : 0;
  }, which: function(e3) {
    return e3.type === `keypress` ? Mn2(e3) : e3.type === `keydown` || e3.type === `keyup` ? e3.keyCode : 0;
  } })), nr2 = Fn2(D2({}, Un2, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 })), rr2 = Fn2(D2({}, In2, { submitter: 0 })), ir2 = Fn2(D2({}, Rn2, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: er2 })), ar2 = Fn2(D2({}, In2, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })), or2 = Fn2(D2({}, Un2, { deltaX: function(e3) {
    return `deltaX` in e3 ? e3.deltaX : `wheelDeltaX` in e3 ? -e3.wheelDeltaX : 0;
  }, deltaY: function(e3) {
    return `deltaY` in e3 ? e3.deltaY : `wheelDeltaY` in e3 ? -e3.wheelDeltaY : `wheelDelta` in e3 ? -e3.wheelDelta : 0;
  }, deltaZ: 0, deltaMode: 0 })), sr2 = Fn2(D2({}, In2, { newState: 0, oldState: 0, source: 0 })), cr2 = [9, 13, 27, 32], lr2 = Tn2 && `CompositionEvent` in window, ur2 = null;
  Tn2 && `documentMode` in document && (ur2 = document.documentMode);
  var dr2 = Tn2 && `TextEvent` in window && !ur2, fr2 = Tn2 && (!lr2 || ur2 && 8 < ur2 && 11 >= ur2), pr2 = ` `, mr2 = false;
  function H2(e3, t3) {
    switch (e3) {
      case `keyup`:
        return cr2.indexOf(t3.keyCode) !== -1;
      case `keydown`:
        return t3.keyCode !== 229;
      case `keypress`:
      case `mousedown`:
      case `focusout`:
        return true;
      default:
        return false;
    }
  }
  function hr2(e3) {
    return e3 = e3.detail, typeof e3 == `object` && `data` in e3 ? e3.data : null;
  }
  var gr2 = false;
  function _r2(e3, t3) {
    switch (e3) {
      case `compositionend`:
        return hr2(t3);
      case `keypress`:
        return t3.which === 32 ? (mr2 = true, pr2) : null;
      case `textInput`:
        return e3 = t3.data, e3 === pr2 && mr2 ? null : e3;
      default:
        return null;
    }
  }
  function vr2(e3, t3) {
    if (gr2) return e3 === `compositionend` || !lr2 && H2(e3, t3) ? (e3 = jn2(), An2 = kn2 = On2 = null, gr2 = false, e3) : null;
    switch (e3) {
      case `paste`:
        return null;
      case `keypress`:
        if (!(t3.ctrlKey || t3.altKey || t3.metaKey) || t3.ctrlKey && t3.altKey) {
          if (t3.char && 1 < t3.char.length) return t3.char;
          if (t3.which) return String.fromCharCode(t3.which);
        }
        return null;
      case `compositionend`:
        return fr2 && t3.locale !== `ko` ? null : t3.data;
      default:
        return null;
    }
  }
  var yr2 = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
  function br2(e3) {
    var t3 = e3 && e3.nodeName && e3.nodeName.toLowerCase();
    return t3 === `input` ? !!yr2[e3.type] : t3 === `textarea`;
  }
  function xr2(e3, t3, n3, r3) {
    yn2 ? bn2 ? bn2.push(r3) : bn2 = [r3] : yn2 = r3, t3 = qf(t3, `onChange`), 0 < t3.length && (n3 = new Ln2(`onChange`, `change`, null, n3, r3), e3.push({ event: n3, listeners: t3 }));
  }
  var Sr2 = null, Cr2 = null;
  function wr2(e3) {
    zf(e3, 0);
  }
  function Tr2(e3) {
    if (Qt2(jt2(e3))) return e3;
  }
  function Er2(e3, t3) {
    if (e3 === `change`) return t3;
  }
  var Dr2 = false;
  if (Tn2) {
    var Or2;
    if (Tn2) {
      var kr2 = `oninput` in document;
      if (!kr2) {
        var Ar2 = document.createElement(`div`);
        Ar2.setAttribute(`oninput`, `return;`), kr2 = typeof Ar2.oninput == `function`;
      }
      Or2 = kr2;
    } else Or2 = false;
    Dr2 = Or2 && (!document.documentMode || 9 < document.documentMode);
  }
  function jr2() {
    Sr2 && (Sr2.detachEvent(`onpropertychange`, Mr2), Cr2 = Sr2 = null);
  }
  function Mr2(e3) {
    if (e3.propertyName === `value` && Tr2(Cr2)) {
      var t3 = [];
      xr2(t3, Cr2, e3, vn2(e3)), Cn2(wr2, t3);
    }
  }
  function Nr2(e3, t3, n3) {
    e3 === `focusin` ? (jr2(), Sr2 = t3, Cr2 = n3, Sr2.attachEvent(`onpropertychange`, Mr2)) : e3 === `focusout` && jr2();
  }
  function Pr2(e3) {
    if (e3 === `selectionchange` || e3 === `keyup` || e3 === `keydown`) return Tr2(Cr2);
  }
  function Fr2(e3, t3) {
    if (e3 === `click`) return Tr2(t3);
  }
  function Ir2(e3, t3) {
    if (e3 === `input` || e3 === `change`) return Tr2(t3);
  }
  function Lr2(e3, t3) {
    return e3 === t3 && (e3 !== 0 || 1 / e3 == 1 / t3) || e3 !== e3 && t3 !== t3;
  }
  var Rr2 = typeof Object.is == `function` ? Object.is : Lr2;
  function zr2(e3, t3) {
    if (Rr2(e3, t3)) return true;
    if (typeof e3 != `object` || !e3 || typeof t3 != `object` || !t3) return false;
    var n3 = Object.keys(e3), r3 = Object.keys(t3);
    if (n3.length !== r3.length) return false;
    for (r3 = 0; r3 < n3.length; r3++) {
      var i3 = n3[r3];
      if (!Fe2.call(t3, i3) || !Rr2(e3[i3], t3[i3])) return false;
    }
    return true;
  }
  function Br2(e3) {
    if (e3 ||= typeof document < `u` ? document : void 0, e3 === void 0) return null;
    try {
      return e3.activeElement || e3.body;
    } catch {
      return e3.body;
    }
  }
  function Vr2(e3) {
    for (; e3 && e3.firstChild; ) e3 = e3.firstChild;
    return e3;
  }
  function Hr2(e3, t3) {
    var n3 = Vr2(e3);
    e3 = 0;
    for (var r3; n3; ) {
      if (n3.nodeType === 3) {
        if (r3 = e3 + n3.textContent.length, e3 <= t3 && r3 >= t3) return { node: n3, offset: t3 - e3 };
        e3 = r3;
      }
      e: {
        for (; n3; ) {
          if (n3.nextSibling) {
            n3 = n3.nextSibling;
            break e;
          }
          n3 = n3.parentNode;
        }
        n3 = void 0;
      }
      n3 = Vr2(n3);
    }
  }
  function Ur2(e3, t3) {
    return e3 && t3 ? e3 === t3 ? true : e3 && e3.nodeType === 3 ? false : t3 && t3.nodeType === 3 ? Ur2(e3, t3.parentNode) : `contains` in e3 ? e3.contains(t3) : e3.compareDocumentPosition ? !!(e3.compareDocumentPosition(t3) & 16) : false : false;
  }
  function Wr2(e3) {
    e3 = e3 != null && e3.ownerDocument != null && e3.ownerDocument.defaultView != null ? e3.ownerDocument.defaultView : window;
    for (var t3 = Br2(e3.document); t3 instanceof e3.HTMLIFrameElement; ) {
      try {
        var n3 = typeof t3.contentWindow.location.href == `string`;
      } catch {
        n3 = false;
      }
      if (n3) e3 = t3.contentWindow;
      else break;
      t3 = Br2(e3.document);
    }
    return t3;
  }
  function U2(e3) {
    var t3 = e3 && e3.nodeName && e3.nodeName.toLowerCase();
    return t3 && (t3 === `input` && (e3.type === `text` || e3.type === `search` || e3.type === `tel` || e3.type === `url` || e3.type === `password`) || t3 === `textarea` || e3.contentEditable === `true`);
  }
  var Gr2 = Tn2 && `documentMode` in document && 11 >= document.documentMode, Kr2 = null, qr2 = null, Jr2 = null, Yr2 = false;
  function Xr2(e3, t3, n3) {
    var r3 = n3.window === n3 ? n3.document : n3.nodeType === 9 ? n3 : n3.ownerDocument;
    Yr2 || Kr2 == null || Kr2 !== Br2(r3) || (r3 = Kr2, `selectionStart` in r3 && U2(r3) ? r3 = { start: r3.selectionStart, end: r3.selectionEnd } : (r3 = (r3.ownerDocument && r3.ownerDocument.defaultView || window).getSelection(), r3 = { anchorNode: r3.anchorNode, anchorOffset: r3.anchorOffset, focusNode: r3.focusNode, focusOffset: r3.focusOffset }), Jr2 && zr2(Jr2, r3) || (Jr2 = r3, r3 = qf(qr2, `onSelect`), 0 < r3.length && (t3 = new Ln2(`onSelect`, `select`, null, t3, n3), e3.push({ event: t3, listeners: r3 }), t3.target = Kr2)));
  }
  function Zr2(e3, t3) {
    var n3 = {};
    return n3[e3.toLowerCase()] = t3.toLowerCase(), n3[`Webkit` + e3] = `webkit` + t3, n3[`Moz` + e3] = `moz` + t3, n3;
  }
  var Qr2 = { animationend: Zr2(`Animation`, `AnimationEnd`), animationiteration: Zr2(`Animation`, `AnimationIteration`), animationstart: Zr2(`Animation`, `AnimationStart`), transitionrun: Zr2(`Transition`, `TransitionRun`), transitionstart: Zr2(`Transition`, `TransitionStart`), transitioncancel: Zr2(`Transition`, `TransitionCancel`), transitionend: Zr2(`Transition`, `TransitionEnd`) }, $r2 = {}, ei2 = {};
  Tn2 && (ei2 = document.createElement(`div`).style, `AnimationEvent` in window || (delete Qr2.animationend.animation, delete Qr2.animationiteration.animation, delete Qr2.animationstart.animation), `TransitionEvent` in window || delete Qr2.transitionend.transition);
  function ti2(e3) {
    if ($r2[e3]) return $r2[e3];
    if (!Qr2[e3]) return e3;
    var t3 = Qr2[e3], n3;
    for (n3 in t3) if (t3.hasOwnProperty(n3) && n3 in ei2) return $r2[e3] = t3[n3];
    return e3;
  }
  var ni2 = ti2(`animationend`), W2 = ti2(`animationiteration`), ri2 = ti2(`animationstart`), ii2 = ti2(`transitionrun`), ai2 = ti2(`transitionstart`), oi2 = ti2(`transitioncancel`), si2 = ti2(`transitionend`), ci2 = /* @__PURE__ */ new Map(), li2 = `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);
  li2.push(`scrollEnd`);
  function ui2(e3, t3) {
    ci2.set(e3, t3), Lt2(t3, [e3]);
  }
  var di2 = 0;
  function fi2(e3, t3) {
    if (e3.name != null && e3.name !== `auto`) return e3.name;
    if (t3.autoName !== null) return t3.autoName;
    e3 = _d.identifierPrefix;
    var n3 = di2++;
    return e3 = `_` + e3 + `t_` + n3.toString(32) + `_`, t3.autoName = e3;
  }
  function pi2(e3) {
    if (e3 == null || typeof e3 == `string`) return e3;
    var t3 = null, n3 = Td;
    if (n3 !== null) for (var r3 = 0; r3 < n3.length; r3++) {
      var i3 = e3[n3[r3]];
      if (i3 != null) {
        if (i3 === `none`) return `none`;
        t3 = t3 == null ? i3 : t3 + (` ` + i3);
      }
    }
    return t3 ?? e3.default;
  }
  function G2(e3, t3) {
    return e3 = pi2(e3), t3 = pi2(t3), t3 == null ? e3 === `auto` ? null : e3 : t3 === `auto` ? null : t3;
  }
  var mi2 = typeof reportError == `function` ? reportError : function(e3) {
    if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
      var t3 = new window.ErrorEvent(`error`, { bubbles: true, cancelable: true, message: typeof e3 == `object` && e3 && typeof e3.message == `string` ? String(e3.message) : String(e3), error: e3 });
      if (!window.dispatchEvent(t3)) return;
    } else if (typeof process == `object` && typeof process.emit == `function`) {
      process.emit(`uncaughtException`, e3);
      return;
    }
    console.error(e3);
  }, hi2 = [], gi2 = 0, _i2 = 0;
  function vi2() {
    for (var e3 = gi2, t3 = _i2 = gi2 = 0; t3 < e3; ) {
      var n3 = hi2[t3];
      hi2[t3++] = null;
      var r3 = hi2[t3];
      hi2[t3++] = null;
      var i3 = hi2[t3];
      hi2[t3++] = null;
      var a3 = hi2[t3];
      if (hi2[t3++] = null, r3 !== null && i3 !== null) {
        var o3 = r3.pending;
        o3 === null ? i3.next = i3 : (i3.next = o3.next, o3.next = i3), r3.pending = i3;
      }
      a3 !== 0 && Si2(n3, i3, a3);
    }
  }
  function yi2(e3, t3, n3, r3) {
    hi2[gi2++] = e3, hi2[gi2++] = t3, hi2[gi2++] = n3, hi2[gi2++] = r3, _i2 |= r3, e3.lanes |= r3, e3 = e3.alternate, e3 !== null && (e3.lanes |= r3);
  }
  function bi2(e3, t3, n3, r3) {
    return yi2(e3, t3, n3, r3), Ci2(e3);
  }
  function xi2(e3, t3) {
    return yi2(e3, null, null, t3), Ci2(e3);
  }
  function Si2(e3, t3, n3) {
    e3.lanes |= n3;
    var r3 = e3.alternate;
    r3 !== null && (r3.lanes |= n3);
    for (var i3 = false, a3 = e3.return; a3 !== null; ) a3.childLanes |= n3, r3 = a3.alternate, r3 !== null && (r3.childLanes |= n3), a3.tag === 22 && (e3 = a3.stateNode, e3 === null || e3._visibility & 1 || (i3 = true)), e3 = a3, a3 = a3.return;
    return e3.tag === 3 ? (a3 = e3.stateNode, i3 && t3 !== null && (i3 = 31 - Ye2(n3), e3 = a3.hiddenUpdates, r3 = e3[i3], r3 === null ? e3[i3] = [t3] : r3.push(t3), t3.lane = n3 | 536870912), a3) : null;
  }
  function Ci2(e3) {
    if (50 < Ed) throw Ed = 0, Dd = null, Error(i2(185));
    for (var t3 = e3.return; t3 !== null; ) e3 = t3, t3 = e3.return;
    return e3.tag === 3 ? e3.stateNode : null;
  }
  var wi2 = {};
  function Ti2(e3, t3, n3, r3) {
    this.tag = e3, this.key = n3, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t3, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r3, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ei2(e3, t3, n3, r3) {
    return new Ti2(e3, t3, n3, r3);
  }
  function K2(e3) {
    return e3 = e3.prototype, !(!e3 || !e3.isReactComponent);
  }
  function Di2(e3, t3) {
    var n3 = e3.alternate;
    return n3 === null ? (n3 = Ei2(e3.tag, t3, e3.key, e3.mode), n3.elementType = e3.elementType, n3.type = e3.type, n3.stateNode = e3.stateNode, n3.alternate = e3, e3.alternate = n3) : (n3.pendingProps = t3, n3.type = e3.type, n3.flags = 0, n3.subtreeFlags = 0, n3.deletions = null), n3.flags = e3.flags & 1206910976, n3.childLanes = e3.childLanes, n3.lanes = e3.lanes, n3.child = e3.child, n3.memoizedProps = e3.memoizedProps, n3.memoizedState = e3.memoizedState, n3.updateQueue = e3.updateQueue, t3 = e3.dependencies, n3.dependencies = t3 === null ? null : { lanes: t3.lanes, firstContext: t3.firstContext }, n3.sibling = e3.sibling, n3.index = e3.index, n3.ref = e3.ref, n3.refCleanup = e3.refCleanup, n3;
  }
  function Oi2(e3, t3) {
    e3.flags &= 1206910978;
    var n3 = e3.alternate;
    return n3 === null ? (e3.childLanes = 0, e3.lanes = t3, e3.child = null, e3.subtreeFlags = 0, e3.memoizedProps = null, e3.memoizedState = null, e3.updateQueue = null, e3.dependencies = null, e3.stateNode = null) : (e3.childLanes = n3.childLanes, e3.lanes = n3.lanes, e3.child = n3.child, e3.subtreeFlags = 0, e3.deletions = null, e3.memoizedProps = n3.memoizedProps, e3.memoizedState = n3.memoizedState, e3.updateQueue = n3.updateQueue, e3.type = n3.type, t3 = n3.dependencies, e3.dependencies = t3 === null ? null : { lanes: t3.lanes, firstContext: t3.firstContext }), e3;
  }
  function ki2(e3, t3, n3, r3, a3, o3) {
    var s3 = 0;
    if (r3 = e3, typeof r3 == `function`) K2(r3) && (s3 = 1);
    else if (typeof r3 == `string`) s3 = qm(e3, n3, be2.current) ? 26 : e3 === `html` || e3 === `head` || e3 === `body` ? 27 : 5;
    else e: switch (r3) {
      case ae2:
        return e3 = Ei2(31, n3, t3, a3), e3.elementType = ae2, e3.lanes = o3, e3;
      case j2:
        return Ai2(n3.children, a3, o3, t3);
      case M2:
        s3 = 8, a3 |= 24;
        break;
      case ee2:
        return e3 = Ei2(12, n3, t3, a3 | 2), e3.elementType = ee2, e3.lanes = o3, e3;
      case ne2:
        return e3 = Ei2(13, n3, t3, a3), e3.elementType = ne2, e3.lanes = o3, e3;
      case F2:
        return e3 = Ei2(19, n3, t3, a3), e3.elementType = F2, e3.lanes = o3, e3;
      case oe2:
      case I2:
        return e3 = a3 | 32, e3 = Ei2(30, n3, t3, e3), e3.elementType = I2, e3.lanes = o3, e3.stateNode = { autoName: null, paired: null, clones: null, ref: null }, e3;
      default:
        if (typeof r3 == `object` && r3) switch (r3.$$typeof) {
          case P2:
            s3 = 10;
            break e;
          case N2:
            s3 = 9;
            break e;
          case te2:
            s3 = 11;
            break e;
          case re2:
            s3 = 14;
            break e;
          case ie2:
            s3 = 16, r3 = null;
            break e;
        }
        s3 = 29, n3 = Error(i2(130, e3 === null ? `null` : typeof e3, ``)), r3 = null;
    }
    return t3 = Ei2(s3, n3, t3, a3), t3.elementType = e3, t3.type = r3, t3.lanes = o3, t3;
  }
  function Ai2(e3, t3, n3, r3) {
    return e3 = Ei2(7, e3, r3, t3), e3.lanes = n3, e3;
  }
  function ji2(e3, t3, n3) {
    return e3 = Ei2(6, e3, null, t3), e3.lanes = n3, e3;
  }
  function Mi2(e3) {
    var t3 = Ei2(18, null, null, 0);
    return t3.stateNode = e3, t3;
  }
  function Ni2(e3, t3, n3) {
    return t3 = Ei2(4, e3.children === null ? [] : e3.children, e3.key, t3), t3.lanes = n3, t3.stateNode = { containerInfo: e3.containerInfo, pendingChildren: null, implementation: e3.implementation }, t3;
  }
  var Pi2 = /* @__PURE__ */ new WeakMap();
  function Fi2(e3, t3) {
    if (typeof e3 == `object` && e3) {
      var n3 = Pi2.get(e3);
      return n3 === void 0 ? (t3 = { value: e3, source: t3, stack: Pe2(t3) }, Pi2.set(e3, t3), t3) : n3;
    }
    return { value: e3, source: t3, stack: Pe2(t3) };
  }
  var Ii2 = [], Li2 = 0, Ri2 = null, zi2 = 0, q2 = [], Bi2 = 0, Vi2 = null, Hi2 = 1, Ui2 = ``;
  function Wi2(e3, t3) {
    Ii2[Li2++] = zi2, Ii2[Li2++] = Ri2, Ri2 = e3, zi2 = t3;
  }
  function J2(e3, t3, n3) {
    q2[Bi2++] = Hi2, q2[Bi2++] = Ui2, q2[Bi2++] = Vi2, Vi2 = e3;
    var r3 = Hi2;
    e3 = Ui2;
    var i3 = 32 - Ye2(r3) - 1;
    r3 &= ~(1 << i3), n3 += 1;
    var a3 = 32 - Ye2(t3) + i3;
    if (30 < a3) {
      var o3 = i3 - i3 % 5;
      a3 = (r3 & (1 << o3) - 1).toString(32), r3 >>= o3, i3 -= o3, Hi2 = 1 << 32 - Ye2(t3) + i3 | n3 << i3 | r3, Ui2 = a3 + e3;
    } else Hi2 = 1 << a3 | n3 << i3 | r3, Ui2 = e3;
  }
  function Gi2(e3) {
    e3.return !== null && (Wi2(e3, 1), J2(e3, 1, 0));
  }
  function Ki2(e3) {
    for (; e3 === Ri2; ) Ri2 = Ii2[--Li2], Ii2[Li2] = null, zi2 = Ii2[--Li2], Ii2[Li2] = null;
    for (; e3 === Vi2; ) Vi2 = q2[--Bi2], q2[Bi2] = null, Ui2 = q2[--Bi2], q2[Bi2] = null, Hi2 = q2[--Bi2], q2[Bi2] = null;
  }
  function qi2(e3, t3) {
    q2[Bi2++] = Hi2, q2[Bi2++] = Ui2, q2[Bi2++] = Vi2, Hi2 = t3.id, Ui2 = t3.overflow, Vi2 = e3;
  }
  var Y2 = null, Ji2 = null, X2 = false, Yi2 = null, Xi2 = false, Zi2 = Error(i2(519));
  function Qi2(e3) {
    throw Z2(Fi2(Error(i2(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? `text` : `HTML`, ``)), e3)), Zi2;
  }
  function $i2(e3) {
    var t3 = e3.stateNode, n3 = e3.type, r3 = e3.memoizedProps;
    switch (t3[yt2] = e3, t3[bt2] = r3, n3) {
      case `dialog`:
        Bf(`cancel`, t3), Bf(`close`, t3);
        break;
      case `iframe`:
      case `object`:
      case `embed`:
        Bf(`load`, t3);
        break;
      case `video`:
      case `audio`:
        for (n3 = 0; n3 < Lf.length; n3++) Bf(Lf[n3], t3);
        break;
      case `source`:
        Bf(`error`, t3);
        break;
      case `img`:
      case `image`:
      case `link`:
        Bf(`error`, t3), Bf(`load`, t3);
        break;
      case `details`:
        Bf(`toggle`, t3);
        break;
      case `input`:
        Bf(`invalid`, t3), nn2(t3, r3.value, r3.defaultValue, r3.checked, r3.defaultChecked, r3.type, r3.name, true);
        break;
      case `select`:
        Bf(`invalid`, t3);
        break;
      case `textarea`:
        Bf(`invalid`, t3), sn2(t3, r3.value, r3.defaultValue, r3.children);
    }
    n3 = r3.children, typeof n3 != `string` && typeof n3 != `number` && typeof n3 != `bigint` || t3.textContent === `` + n3 || true === r3.suppressHydrationWarning || $f(t3.textContent, n3) ? (r3.popover != null && (Bf(`beforetoggle`, t3), Bf(`toggle`, t3)), r3.onScroll != null && Bf(`scroll`, t3), r3.onScrollEnd != null && Bf(`scrollend`, t3), r3.onClick != null && (t3.onclick = gn2), t3 = true) : t3 = false, t3 || Qi2(e3, true);
  }
  function ea2(e3) {
    for (Y2 = e3.return; Y2; ) switch (Y2.tag) {
      case 5:
      case 31:
      case 13:
        Xi2 = false;
        return;
      case 27:
      case 3:
        Xi2 = true;
        return;
      default:
        Y2 = Y2.return;
    }
  }
  function ta2(e3) {
    if (e3 !== Y2) return false;
    if (!X2) return ea2(e3), X2 = true, false;
    var t3 = e3.tag, n3;
    if ((n3 = t3 !== 3 && t3 !== 27) && ((n3 = t3 === 5) && (n3 = e3.type, n3 = n3 === `form` || n3 === `button` || pp(e3.type, e3.memoizedProps)), n3 = !n3), n3 && Ji2 && Qi2(e3), ea2(e3), t3 === 13) {
      if (e3 = e3.memoizedState, e3 = e3 === null ? null : e3.dehydrated, !e3) throw Error(i2(317));
      Ji2 = dm(e3);
    } else if (t3 === 31) {
      if (e3 = e3.memoizedState, e3 = e3 === null ? null : e3.dehydrated, !e3) throw Error(i2(317));
      Ji2 = dm(e3);
    } else t3 === 27 ? (t3 = Ji2, Sp(e3.type) ? (e3 = um, um = null, Ji2 = e3) : Ji2 = t3) : Ji2 = Y2 ? lm(e3.stateNode.nextSibling) : null;
    return true;
  }
  function na2() {
    Ji2 = Y2 = null, X2 = false;
  }
  function ra2() {
    var e3 = Yi2;
    return e3 !== null && (ld === null ? ld = e3 : ld.push.apply(ld, e3), Yi2 = null), e3;
  }
  function Z2(e3) {
    Yi2 === null ? Yi2 = [e3] : Yi2.push(e3);
  }
  var ia2 = _e2(null), aa2 = null, oa2 = null;
  function sa2(e3, t3, n3) {
    ye2(ia2, t3._currentValue), t3._currentValue = n3;
  }
  function ca2(e3) {
    e3._currentValue = ia2.current, ve2(ia2);
  }
  function la2(e3, t3, n3) {
    for (; e3 !== null; ) {
      var r3 = e3.alternate;
      if ((e3.childLanes & t3) === t3 ? r3 !== null && (r3.childLanes & t3) !== t3 && (r3.childLanes |= t3) : (e3.childLanes |= t3, r3 !== null && (r3.childLanes |= t3)), e3 === n3) break;
      e3 = e3.return;
    }
  }
  function ua2(e3, t3, n3, r3) {
    var a3 = e3.child;
    for (a3 !== null && (a3.return = e3); a3 !== null; ) {
      var o3 = a3.dependencies;
      if (o3 !== null) {
        var s3 = a3.child;
        o3 = o3.firstContext;
        e: for (; o3 !== null; ) {
          var c3 = o3;
          o3 = a3;
          for (var l3 = 0; l3 < t3.length; l3++) if (c3.context === t3[l3]) {
            o3.lanes |= n3, c3 = o3.alternate, c3 !== null && (c3.lanes |= n3), la2(o3.return, n3, e3), r3 || (s3 = null);
            break e;
          }
          o3 = c3.next;
        }
      } else if (a3.tag === 18) {
        if (s3 = a3.return, s3 === null) throw Error(i2(341));
        s3.lanes |= n3, o3 = s3.alternate, o3 !== null && (o3.lanes |= n3), la2(s3, n3, e3), s3 = null;
      } else a3.tag === 13 && a3.memoizedState !== null && a3.memoizedState.dehydrated === null ? (a3.lanes |= n3, s3 = a3.alternate, s3 !== null && (s3.lanes |= n3), la2(a3.return, n3, e3), s3 = a3.child, s3 = s3 === null ? null : s3.sibling) : s3 = a3.child;
      if (s3 !== null) s3.return = a3;
      else for (s3 = a3; s3 !== null; ) {
        if (s3 === e3) {
          s3 = null;
          break;
        }
        if (a3 = s3.sibling, a3 !== null) {
          a3.return = s3.return, s3 = a3;
          break;
        }
        s3 = s3.return;
      }
      a3 = s3;
    }
  }
  function da2(e3, t3, n3, r3) {
    e3 = null;
    for (var a3 = t3, o3 = false; a3 !== null; ) {
      if (!o3) {
        if (a3.flags & 524288) o3 = true;
        else if (a3.flags & 262144) break;
      }
      if (a3.tag === 10) {
        var s3 = a3.alternate;
        if (s3 === null) throw Error(i2(387));
        if (s3 = s3.memoizedProps, s3 !== null) {
          var c3 = a3.type;
          Rr2(a3.pendingProps.value, s3.value) || (e3 === null ? e3 = [c3] : e3.push(c3));
        }
      } else if (a3 === Ce2.current) {
        if (s3 = a3.alternate, s3 === null) throw Error(i2(387));
        s3.memoizedState.memoizedState !== a3.memoizedState.memoizedState && (e3 === null ? e3 = [sh] : e3.push(sh));
      }
      a3 = a3.return;
    }
    return e3 !== null && ua2(t3, e3, n3, r3), t3.flags |= 262144, e3 !== null;
  }
  function fa2(e3) {
    for (e3 = e3.firstContext; e3 !== null; ) {
      if (!Rr2(e3.context._currentValue, e3.memoizedValue)) return true;
      e3 = e3.next;
    }
    return false;
  }
  function pa2(e3) {
    aa2 = e3, oa2 = null, e3 = e3.dependencies, e3 !== null && (e3.firstContext = null);
  }
  function ma(e3) {
    return ga(aa2, e3);
  }
  function ha(e3, t3) {
    return aa2 === null && pa2(e3), ga(e3, t3);
  }
  function ga(e3, t3) {
    var n3 = t3._currentValue;
    if (t3 = { context: t3, memoizedValue: n3, next: null }, oa2 === null) {
      if (e3 === null) throw Error(i2(308));
      oa2 = t3, e3.dependencies = { lanes: 0, firstContext: t3 }, e3.flags |= 524288;
    } else oa2 = oa2.next = t3;
    return n3;
  }
  var _a = typeof AbortController < `u` ? AbortController : function() {
    var e3 = [], t3 = this.signal = { aborted: false, addEventListener: function(t4, n3) {
      e3.push(n3);
    } };
    this.abort = function() {
      t3.aborted = true, e3.forEach(function(e4) {
        return e4();
      });
    };
  }, va = t2.unstable_scheduleCallback, ya = t2.unstable_NormalPriority, ba = { $$typeof: P2, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
  function xa() {
    return { controller: new _a(), data: /* @__PURE__ */ new Map(), refCount: 0 };
  }
  function Sa(e3) {
    e3.refCount--, e3.refCount === 0 && va(ya, function() {
      e3.controller.abort();
    });
  }
  function Ca(e3, t3) {
    if (e3.pendingLanes & 4194048) {
      var n3 = e3.transitionTypes;
      for (n3 === null && (n3 = e3.transitionTypes = []), e3 = 0; e3 < t3.length; e3++) {
        var r3 = t3[e3];
        n3.indexOf(r3) === -1 && n3.push(r3);
      }
    }
  }
  var wa = null;
  function Ta(e3) {
    var t3 = e3.transitionTypes;
    return e3.transitionTypes = null, t3;
  }
  var Ea = null, Da = 0, Oa = 0, ka = null;
  function Aa(e3, t3) {
    if (Ea === null) {
      var n3 = Ea = [];
      Da = 0, Oa = Mf(), ka = { status: `pending`, value: void 0, then: function(e4) {
        n3.push(e4);
      } };
    }
    return Da++, t3.then(ja, ja), t3;
  }
  function ja() {
    if (--Da === 0 && (wa = null, Ea !== null)) {
      ka !== null && (ka.status = `fulfilled`);
      var e3 = Ea;
      Ea = null, Oa = 0, ka = null;
      for (var t3 = 0; t3 < e3.length; t3++) (0, e3[t3])();
    }
  }
  function Ma(e3, t3) {
    var n3 = [], r3 = { status: `pending`, value: null, reason: null, then: function(e4) {
      n3.push(e4);
    } };
    return e3.then(function() {
      r3.status = `fulfilled`, r3.value = t3;
      for (var e4 = 0; e4 < n3.length; e4++) (0, n3[e4])(t3);
    }, function(e4) {
      for (r3.status = `rejected`, r3.reason = e4, e4 = 0; e4 < n3.length; e4++) (0, n3[e4])(void 0);
    }), r3;
  }
  var Na = R2.S;
  R2.S = function(e3, t3) {
    if (fd = ze2(), typeof t3 == `object` && t3 && typeof t3.then == `function` && Aa(e3, t3), wa !== null) for (var n3 = vf; n3 !== null; ) Ca(n3, wa), n3 = n3.next;
    if (n3 = e3.types, n3 !== null) {
      for (var r3 = vf; r3 !== null; ) Ca(r3, n3), r3 = r3.next;
      if (Oa !== 0) {
        r3 = wa, r3 === null && (r3 = wa = []);
        for (var i3 = 0; i3 < n3.length; i3++) {
          var a3 = n3[i3];
          r3.indexOf(a3) === -1 && r3.push(a3);
        }
      }
    }
    Na !== null && Na(e3, t3);
  };
  var Pa = _e2(null);
  function Fa() {
    var e3 = Pa.current;
    return e3 === null ? Ju.pooledCache : e3;
  }
  function Ia(e3, t3) {
    t3 === null ? ye2(Pa, Pa.current) : ye2(Pa, t3.pool);
  }
  function La() {
    var e3 = Fa();
    return e3 === null ? null : { parent: ba._currentValue, pool: e3 };
  }
  var Ra = Error(i2(460)), za = Error(i2(474)), Ba = Error(i2(542)), Va = { then: function() {
  } };
  function Ha(e3) {
    return e3 = e3.status, e3 === `fulfilled` || e3 === `rejected`;
  }
  function Ua(e3, t3, n3) {
    switch (n3 = e3[n3], n3 === void 0 ? e3.push(t3) : n3 !== t3 && (t3.then(gn2, gn2), t3 = n3), t3.status) {
      case `fulfilled`:
        return t3.value;
      case `rejected`:
        throw e3 = t3.reason, qa(e3), e3 === void 0 && !(`reason` in t3) ? Error(i2(600)) : e3;
      default:
        if (typeof t3.status == `string`) t3.then(gn2, gn2);
        else {
          if (e3 = Ju, e3 !== null && 100 < e3.shellSuspendCounter) throw Error(i2(482));
          e3 = t3, e3.status = `pending`, e3.then(function(e4) {
            if (t3.status === `pending`) {
              var n4 = t3;
              n4.status = `fulfilled`, n4.value = e4;
            }
          }, function(e4) {
            if (t3.status === `pending`) {
              var n4 = t3;
              n4.status = `rejected`, n4.reason = e4;
            }
          });
        }
        switch (t3.status) {
          case `fulfilled`:
            return t3.value;
          case `rejected`:
            throw e3 = t3.reason, qa(e3), e3;
        }
        throw Ga = t3, Ra;
    }
  }
  function Wa(e3) {
    try {
      return (0, e3._init)(e3._payload);
    } catch (e4) {
      throw typeof e4 == `object` && e4 && typeof e4.then == `function` ? (Ga = e4, Ra) : e4;
    }
  }
  var Ga = null;
  function Ka() {
    if (Ga === null) throw Error(i2(459));
    var e3 = Ga;
    return Ga = null, e3;
  }
  function qa(e3) {
    if (e3 === Ra || e3 === Ba) throw Error(i2(483));
  }
  var Ja = null, Ya = 0;
  function Xa(e3) {
    var t3 = Ya;
    return Ya += 1, Ja === null && (Ja = []), Ua(Ja, e3, t3);
  }
  function Za(e3, t3) {
    t3 = t3.props.ref, e3.ref = t3 === void 0 ? null : t3;
  }
  function Qa(e3, t3) {
    throw t3.$$typeof === O2 ? Error(i2(525)) : (e3 = Object.prototype.toString.call(t3), Error(i2(31, e3 === `[object Object]` ? `object with keys {` + Object.keys(t3).join(`, `) + `}` : e3)));
  }
  function $a(e3) {
    function t3(t4, n4) {
      if (e3) {
        var r4 = t4.deletions;
        r4 === null ? (t4.deletions = [n4], t4.flags |= 16) : r4.push(n4);
      }
    }
    function n3(n4, r4) {
      if (!e3) return null;
      for (; r4 !== null; ) t3(n4, r4), r4 = r4.sibling;
      return null;
    }
    function r3(e4) {
      for (var t4 = /* @__PURE__ */ new Map(); e4 !== null; ) e4.key === null ? t4.set(e4.index, e4) : t4.set(e4.key, e4), e4 = e4.sibling;
      return t4;
    }
    function a3(e4, t4) {
      return e4 = Di2(e4, t4), e4.index = 0, e4.sibling = null, e4;
    }
    function o3(t4, n4, r4) {
      return t4.index = r4, e3 ? (r4 = t4.alternate, r4 === null ? (t4.flags |= 134217730, n4) : (r4 = r4.index, r4 < n4 ? (t4.flags |= 2, n4) : r4)) : (t4.flags |= 1048576, n4);
    }
    function s3(t4) {
      return e3 && t4.alternate === null && (t4.flags |= 134217730), t4;
    }
    function c3(e4, t4, n4, r4) {
      return t4 === null || t4.tag !== 6 ? (t4 = ji2(n4, e4.mode, r4), t4.return = e4, t4) : (t4 = a3(t4, n4), t4.return = e4, t4);
    }
    function l3(e4, t4, n4, r4) {
      var i3 = n4.type;
      return i3 === j2 ? (e4 = d3(e4, t4, n4.props.children, r4, n4.key), Za(e4, n4), e4) : t4 !== null && (t4.elementType === i3 || typeof i3 == `object` && i3 && i3.$$typeof === ie2 && Wa(i3) === t4.type) ? (t4 = a3(t4, n4.props), Za(t4, n4), t4.return = e4, t4) : (t4 = ki2(n4.type, n4.key, n4.props, null, e4.mode, r4), Za(t4, n4), t4.return = e4, t4);
    }
    function u2(e4, t4, n4, r4) {
      return t4 === null || t4.tag !== 4 || t4.stateNode.containerInfo !== n4.containerInfo || t4.stateNode.implementation !== n4.implementation ? (t4 = Ni2(n4, e4.mode, r4), t4.return = e4, t4) : (t4 = a3(t4, n4.children || []), t4.return = e4, t4);
    }
    function d3(e4, t4, n4, r4, i3) {
      return t4 === null || t4.tag !== 7 ? (t4 = Ai2(n4, e4.mode, r4, i3), t4.return = e4, t4) : (t4 = a3(t4, n4), t4.return = e4, t4);
    }
    function f2(e4, t4, n4) {
      if (typeof t4 == `string` && t4 !== `` || typeof t4 == `number` || typeof t4 == `bigint`) return t4 = ji2(`` + t4, e4.mode, n4), t4.return = e4, t4;
      if (typeof t4 == `object` && t4) {
        switch (t4.$$typeof) {
          case k2:
            return n4 = ki2(t4.type, t4.key, t4.props, null, e4.mode, n4), Za(n4, t4), n4.return = e4, n4;
          case A2:
            return t4 = Ni2(t4, e4.mode, n4), t4.return = e4, t4;
          case ie2:
            return t4 = Wa(t4), f2(e4, t4, n4);
        }
        if (fe2(t4) || le2(t4)) return t4 = Ai2(t4, e4.mode, n4, null), t4.return = e4, t4;
        if (typeof t4.then == `function`) return f2(e4, Xa(t4), n4);
        if (t4.$$typeof === P2) return f2(e4, ha(e4, t4), n4);
        Qa(e4, t4);
      }
      return null;
    }
    function p3(e4, t4, n4, r4) {
      var i3 = t4 === null ? null : t4.key;
      if (typeof n4 == `string` && n4 !== `` || typeof n4 == `number` || typeof n4 == `bigint`) return i3 === null ? c3(e4, t4, `` + n4, r4) : null;
      if (typeof n4 == `object` && n4) {
        switch (n4.$$typeof) {
          case k2:
            return n4.key === i3 ? l3(e4, t4, n4, r4) : null;
          case A2:
            return n4.key === i3 ? u2(e4, t4, n4, r4) : null;
          case ie2:
            return n4 = Wa(n4), p3(e4, t4, n4, r4);
        }
        if (fe2(n4) || le2(n4)) return i3 === null ? d3(e4, t4, n4, r4, null) : null;
        if (typeof n4.then == `function`) return p3(e4, t4, Xa(n4), r4);
        if (n4.$$typeof === P2) return p3(e4, t4, ha(e4, n4), r4);
        Qa(e4, n4);
      }
      return null;
    }
    function m2(e4, t4, n4, r4, i3) {
      if (typeof r4 == `string` && r4 !== `` || typeof r4 == `number` || typeof r4 == `bigint`) return e4 = e4.get(n4) || null, c3(t4, e4, `` + r4, i3);
      if (typeof r4 == `object` && r4) {
        switch (r4.$$typeof) {
          case k2:
            return e4 = e4.get(r4.key === null ? n4 : r4.key) || null, l3(t4, e4, r4, i3);
          case A2:
            return e4 = e4.get(r4.key === null ? n4 : r4.key) || null, u2(t4, e4, r4, i3);
          case ie2:
            return r4 = Wa(r4), m2(e4, t4, n4, r4, i3);
        }
        if (fe2(r4) || le2(r4)) return e4 = e4.get(n4) || null, d3(t4, e4, r4, i3, null);
        if (typeof r4.then == `function`) return m2(e4, t4, n4, Xa(r4), i3);
        if (r4.$$typeof === P2) return m2(e4, t4, n4, ha(t4, r4), i3);
        Qa(t4, r4);
      }
      return null;
    }
    function h3(i3, a4, s4, c4) {
      for (var l4 = null, u3 = null, d4 = a4, h4 = a4 = 0, g4 = null; d4 !== null && h4 < s4.length; h4++) {
        d4.index > h4 ? (g4 = d4, d4 = null) : g4 = d4.sibling;
        var _4 = p3(i3, d4, s4[h4], c4);
        if (_4 === null) {
          d4 === null && (d4 = g4);
          break;
        }
        e3 && d4 && _4.alternate === null && t3(i3, d4), a4 = o3(_4, a4, h4), u3 === null ? l4 = _4 : u3.sibling = _4, u3 = _4, d4 = g4;
      }
      if (h4 === s4.length) return n3(i3, d4), X2 && Wi2(i3, h4), l4;
      if (d4 === null) {
        for (; h4 < s4.length; h4++) d4 = f2(i3, s4[h4], c4), d4 !== null && (a4 = o3(d4, a4, h4), u3 === null ? l4 = d4 : u3.sibling = d4, u3 = d4);
        return X2 && Wi2(i3, h4), l4;
      }
      for (d4 = r3(d4); h4 < s4.length; h4++) g4 = m2(d4, i3, h4, s4[h4], c4), g4 !== null && (e3 && (_4 = g4.alternate, _4 !== null && d4.delete(_4.key === null ? h4 : _4.key)), a4 = o3(g4, a4, h4), u3 === null ? l4 = g4 : u3.sibling = g4, u3 = g4);
      return e3 && d4.forEach(function(e4) {
        return t3(i3, e4);
      }), X2 && Wi2(i3, h4), l4;
    }
    function g3(a4, s4, c4, l4) {
      if (c4 == null) throw Error(i2(151));
      for (var u3 = null, d4 = null, h4 = s4, g4 = s4 = 0, _4 = null, v3 = c4.next(); h4 !== null && !v3.done; g4++, v3 = c4.next()) {
        h4.index > g4 ? (_4 = h4, h4 = null) : _4 = h4.sibling;
        var y3 = p3(a4, h4, v3.value, l4);
        if (y3 === null) {
          h4 === null && (h4 = _4);
          break;
        }
        e3 && h4 && y3.alternate === null && t3(a4, h4), s4 = o3(y3, s4, g4), d4 === null ? u3 = y3 : d4.sibling = y3, d4 = y3, h4 = _4;
      }
      if (v3.done) return n3(a4, h4), X2 && Wi2(a4, g4), u3;
      if (h4 === null) {
        for (; !v3.done; g4++, v3 = c4.next()) v3 = f2(a4, v3.value, l4), v3 !== null && (s4 = o3(v3, s4, g4), d4 === null ? u3 = v3 : d4.sibling = v3, d4 = v3);
        return X2 && Wi2(a4, g4), u3;
      }
      for (h4 = r3(h4); !v3.done; g4++, v3 = c4.next()) v3 = m2(h4, a4, g4, v3.value, l4), v3 !== null && (e3 && (_4 = v3.alternate, _4 !== null && h4.delete(_4.key === null ? g4 : _4.key)), s4 = o3(v3, s4, g4), d4 === null ? u3 = v3 : d4.sibling = v3, d4 = v3);
      return e3 && h4.forEach(function(e4) {
        return t3(a4, e4);
      }), X2 && Wi2(a4, g4), u3;
    }
    function _3(e4, r4, o4, c4) {
      if (typeof o4 == `object` && o4 && o4.type === j2 && o4.key === null && o4.props.ref === void 0 && (o4 = o4.props.children), typeof o4 == `object` && o4) {
        switch (o4.$$typeof) {
          case k2:
            e: {
              for (var l4 = o4.key; r4 !== null; ) {
                if (r4.key === l4) {
                  if (l4 = o4.type, l4 === j2) {
                    if (r4.tag === 7) {
                      n3(e4, r4.sibling), c4 = a3(r4, o4.props.children), Za(c4, o4), c4.return = e4, e4 = c4;
                      break e;
                    }
                  } else if (r4.elementType === l4 || typeof l4 == `object` && l4 && l4.$$typeof === ie2 && Wa(l4) === r4.type) {
                    n3(e4, r4.sibling), c4 = a3(r4, o4.props), Za(c4, o4), c4.return = e4, e4 = c4;
                    break e;
                  }
                  n3(e4, r4);
                  break;
                }
                t3(e4, r4), r4 = r4.sibling;
              }
              o4.type === j2 ? (c4 = Ai2(o4.props.children, e4.mode, c4, o4.key), Za(c4, o4), c4.return = e4, e4 = c4) : (c4 = ki2(o4.type, o4.key, o4.props, null, e4.mode, c4), Za(c4, o4), c4.return = e4, e4 = c4);
            }
            return s3(e4);
          case A2:
            e: {
              for (l4 = o4.key; r4 !== null; ) {
                if (r4.key === l4) {
                  if (r4.tag === 4 && r4.stateNode.containerInfo === o4.containerInfo && r4.stateNode.implementation === o4.implementation) {
                    n3(e4, r4.sibling), c4 = a3(r4, o4.children || []), c4.return = e4, e4 = c4;
                    break e;
                  }
                  n3(e4, r4);
                  break;
                }
                t3(e4, r4), r4 = r4.sibling;
              }
              c4 = Ni2(o4, e4.mode, c4), c4.return = e4, e4 = c4;
            }
            return s3(e4);
          case ie2:
            return o4 = Wa(o4), _3(e4, r4, o4, c4);
        }
        if (fe2(o4)) return h3(e4, r4, o4, c4);
        if (le2(o4)) {
          if (l4 = le2(o4), typeof l4 != `function`) throw Error(i2(150));
          return o4 = l4.call(o4), g3(e4, r4, o4, c4);
        }
        if (typeof o4.then == `function`) return _3(e4, r4, Xa(o4), c4);
        if (o4.$$typeof === P2) return _3(e4, r4, ha(e4, o4), c4);
        Qa(e4, o4);
      }
      return typeof o4 == `string` && o4 !== `` || typeof o4 == `number` || typeof o4 == `bigint` ? (o4 = `` + o4, r4 !== null && r4.tag === 6 ? (n3(e4, r4.sibling), c4 = a3(r4, o4), c4.return = e4, e4 = c4) : (n3(e4, r4), c4 = ji2(o4, e4.mode, c4), c4.return = e4, e4 = c4), s3(e4)) : n3(e4, r4);
    }
    return function(e4, t4, n4, r4) {
      try {
        Ya = 0;
        var i3 = _3(e4, t4, n4, r4);
        return Ja = null, i3;
      } catch (t5) {
        if (t5 === Ra || t5 === Ba) throw t5;
        var a4 = Ei2(29, t5, null, e4.mode);
        return a4.lanes = r4, a4.return = e4, a4;
      }
    };
  }
  var eo = $a(true), to = $a(false), no = false;
  function ro(e3) {
    e3.updateQueue = { baseState: e3.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null };
  }
  function io(e3, t3) {
    e3 = e3.updateQueue, t3.updateQueue === e3 && (t3.updateQueue = { baseState: e3.baseState, firstBaseUpdate: e3.firstBaseUpdate, lastBaseUpdate: e3.lastBaseUpdate, shared: e3.shared, callbacks: null });
  }
  function ao(e3) {
    return { lane: e3, tag: 0, payload: null, callback: null, next: null };
  }
  function oo(e3, t3, n3) {
    var r3 = e3.updateQueue;
    if (r3 === null) return null;
    if (r3 = r3.shared, qu & 2) {
      var i3 = r3.pending;
      return i3 === null ? t3.next = t3 : (t3.next = i3.next, i3.next = t3), r3.pending = t3, t3 = Ci2(e3), Si2(e3, null, n3), t3;
    }
    return yi2(e3, r3, t3, n3), Ci2(e3);
  }
  function so(e3, t3, n3) {
    if (t3 = t3.updateQueue, t3 !== null && (t3 = t3.shared, n3 & 4194048)) {
      var r3 = t3.lanes;
      r3 &= e3.pendingLanes, n3 |= r3, t3.lanes = n3, ft2(e3, n3);
    }
  }
  function co(e3, t3) {
    var n3 = e3.updateQueue, r3 = e3.alternate;
    if (r3 !== null && (r3 = r3.updateQueue, n3 === r3)) {
      var i3 = null, a3 = null;
      if (n3 = n3.firstBaseUpdate, n3 !== null) {
        do {
          var o3 = { lane: n3.lane, tag: n3.tag, payload: n3.payload, callback: null, next: null };
          a3 === null ? i3 = a3 = o3 : a3 = a3.next = o3, n3 = n3.next;
        } while (n3 !== null);
        a3 === null ? i3 = a3 = t3 : a3 = a3.next = t3;
      } else i3 = a3 = t3;
      n3 = { baseState: r3.baseState, firstBaseUpdate: i3, lastBaseUpdate: a3, shared: r3.shared, callbacks: r3.callbacks }, e3.updateQueue = n3;
    } else e3 = n3.lastBaseUpdate, e3 === null ? n3.firstBaseUpdate = t3 : e3.next = t3, n3.lastBaseUpdate = t3;
  }
  var lo = false;
  function uo() {
    if (lo) {
      var e3 = ka;
      if (e3 !== null) throw e3;
    }
  }
  function fo(e3, t3, n3, r3) {
    lo = false;
    var i3 = e3.updateQueue;
    no = false;
    var a3 = i3.firstBaseUpdate, o3 = i3.lastBaseUpdate, s3 = i3.shared.pending;
    if (s3 !== null) {
      i3.shared.pending = null;
      var c3 = s3, l3 = c3.next;
      c3.next = null, o3 === null ? a3 = l3 : o3.next = l3, o3 = c3;
      var u2 = e3.alternate;
      u2 !== null && (u2 = u2.updateQueue, s3 = u2.lastBaseUpdate, s3 !== o3 && (s3 === null ? u2.firstBaseUpdate = l3 : s3.next = l3, u2.lastBaseUpdate = c3));
    }
    if (a3 !== null) {
      var d3 = i3.baseState;
      o3 = 0, u2 = l3 = c3 = null, s3 = a3;
      do {
        var f2 = s3.lane & -536870913, p3 = f2 !== s3.lane;
        if (p3 ? (Yu & f2) === f2 : (r3 & f2) === f2) {
          f2 !== 0 && f2 === Oa && (lo = true), u2 !== null && (u2 = u2.next = { lane: 0, tag: s3.tag, payload: s3.payload, callback: null, next: null });
          e: {
            var m2 = e3, h3 = s3;
            f2 = t3;
            var g3 = n3;
            switch (h3.tag) {
              case 1:
                if (m2 = h3.payload, typeof m2 == `function`) {
                  d3 = m2.call(g3, d3, f2);
                  break e;
                }
                d3 = m2;
                break e;
              case 3:
                m2.flags = m2.flags & -65537 | 128;
              case 0:
                if (m2 = h3.payload, f2 = typeof m2 == `function` ? m2.call(g3, d3, f2) : m2, f2 == null) break e;
                d3 = D2({}, d3, f2);
                break e;
              case 2:
                no = true;
            }
          }
          f2 = s3.callback, f2 !== null && (e3.flags |= 64, p3 && (e3.flags |= 8192), p3 = i3.callbacks, p3 === null ? i3.callbacks = [f2] : p3.push(f2));
        } else p3 = { lane: f2, tag: s3.tag, payload: s3.payload, callback: s3.callback, next: null }, u2 === null ? (l3 = u2 = p3, c3 = d3) : u2 = u2.next = p3, o3 |= f2;
        if (s3 = s3.next, s3 === null) {
          if (s3 = i3.shared.pending, s3 === null) break;
          p3 = s3, s3 = p3.next, p3.next = null, i3.lastBaseUpdate = p3, i3.shared.pending = null;
        }
      } while (1);
      u2 === null && (c3 = d3), i3.baseState = c3, i3.firstBaseUpdate = l3, i3.lastBaseUpdate = u2, a3 === null && (i3.shared.lanes = 0), rd |= o3, e3.lanes = o3, e3.memoizedState = d3;
    }
  }
  function po(e3, t3) {
    if (typeof e3 != `function`) throw Error(i2(191, e3));
    e3.call(t3);
  }
  function mo(e3, t3) {
    var n3 = e3.callbacks;
    if (n3 !== null) for (e3.callbacks = null, e3 = 0; e3 < n3.length; e3++) po(n3[e3], t3);
  }
  var ho = _e2(null), go = _e2(0);
  function _o(e3, t3) {
    e3 = td, ye2(go, e3), ye2(ho, t3), td = e3 | t3.baseLanes;
  }
  function vo() {
    ye2(go, td), ye2(ho, ho.current);
  }
  function yo() {
    td = go.current, ve2(ho), ve2(go);
  }
  var bo = _e2(null), xo = null;
  function So(e3) {
    var t3 = e3.alternate;
    ye2(Do, Do.current & 1), ye2(bo, e3), xo === null && (t3 === null || ho.current !== null || t3.memoizedState !== null) && (xo = e3);
  }
  function Co(e3) {
    ye2(Do, Do.current), ye2(bo, e3), xo === null && (xo = e3);
  }
  function wo(e3) {
    e3.tag === 22 ? (ye2(Do, Do.current), ye2(bo, e3), xo === null && (xo = e3)) : To();
  }
  function To() {
    ye2(Do, Do.current), ye2(bo, bo.current);
  }
  function Eo(e3) {
    ve2(bo), xo === e3 && (xo = null), ve2(Do);
  }
  var Do = _e2(0);
  function Oo(e3, t3) {
    ye2(bo, bo.current), ye2(Do, t3);
  }
  function ko(e3) {
    ve2(Do), ve2(bo), xo === e3 && (xo = null);
  }
  function Ao(e3) {
    for (var t3 = e3; t3 !== null; ) {
      if (t3.tag === 13) {
        var n3 = t3.memoizedState;
        if (n3 !== null && (n3 = n3.dehydrated, n3 === null || om(n3) || sm(n3))) return t3;
      } else if (t3.tag === 19 && t3.memoizedProps.revealOrder !== `independent`) {
        if (t3.flags & 128) return t3;
      } else if (t3.child !== null) {
        t3.child.return = t3, t3 = t3.child;
        continue;
      }
      if (t3 === e3) break;
      for (; t3.sibling === null; ) {
        if (t3.return === null || t3.return === e3) return null;
        t3 = t3.return;
      }
      t3.sibling.return = t3.return, t3 = t3.sibling;
    }
    return null;
  }
  var jo = 0, Q = null, Mo = null, No = null, Po = false, Fo = false, Io = false, Lo = 0, Ro = 0, zo = null, Bo = 0;
  function Vo() {
    throw Error(i2(321));
  }
  function Ho(e3, t3) {
    if (t3 === null) return false;
    for (var n3 = 0; n3 < t3.length && n3 < e3.length; n3++) if (!Rr2(e3[n3], t3[n3])) return false;
    return true;
  }
  function Uo(e3, t3, n3, r3, i3, a3) {
    return jo = a3, Q = t3, t3.memoizedState = null, t3.updateQueue = null, t3.lanes = 0, R2.H = e3 === null || e3.memoizedState === null ? oc : sc, Io = false, a3 = n3(r3, i3), Io = false, Fo && (a3 = Go(t3, n3, r3, i3)), Wo(e3), a3;
  }
  function Wo(e3) {
    R2.H = ac;
    var t3 = Mo !== null && Mo.next !== null;
    if (jo = 0, No = Mo = Q = null, Po = false, Ro = 0, zo = null, t3) throw Error(i2(300));
    e3 === null || wc || (e3 = e3.dependencies, e3 !== null && fa2(e3) && (wc = true));
  }
  function Go(e3, t3, n3, r3) {
    Q = e3;
    var a3 = 0;
    do {
      if (Fo && (zo = null), Ro = 0, Fo = false, 25 <= a3) throw Error(i2(301));
      if (a3 += 1, No = Mo = null, e3.updateQueue != null) {
        var o3 = e3.updateQueue;
        o3.lastEffect = null, o3.events = null, o3.stores = null, o3.memoCache != null && (o3.memoCache.index = 0);
      }
      R2.H = cc, o3 = t3(n3, r3);
    } while (Fo);
    return o3;
  }
  function Ko() {
    var e3 = R2.H, t3 = e3.useState()[0];
    return t3 = typeof t3.then == `function` ? $o(t3) : t3, e3 = e3.useState()[0], (Mo === null ? null : Mo.memoizedState) !== e3 && (Q.flags |= 1024), t3;
  }
  function qo() {
    var e3 = Lo !== 0;
    return Lo = 0, e3;
  }
  function Jo(e3, t3, n3) {
    t3.updateQueue = e3.updateQueue, t3.flags &= -2053, e3.lanes &= ~n3;
  }
  function Yo(e3) {
    if (Po) {
      for (e3 = e3.memoizedState; e3 !== null; ) {
        var t3 = e3.queue;
        t3 !== null && (t3.pending = null), e3 = e3.next;
      }
      Po = false;
    }
    jo = 0, No = Mo = Q = null, Fo = false, Ro = Lo = 0, zo = null;
  }
  function Xo() {
    var e3 = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return No === null ? Q.memoizedState = No = e3 : No = No.next = e3, No;
  }
  function Zo() {
    if (Mo === null) {
      var e3 = Q.alternate;
      e3 = e3 === null ? null : e3.memoizedState;
    } else e3 = Mo.next;
    var t3 = No === null ? Q.memoizedState : No.next;
    if (t3 !== null) No = t3, Mo = e3;
    else {
      if (e3 === null) throw Q.alternate === null ? Error(i2(467)) : Error(i2(310));
      Mo = e3, e3 = { memoizedState: Mo.memoizedState, baseState: Mo.baseState, baseQueue: Mo.baseQueue, queue: Mo.queue, next: null }, No === null ? Q.memoizedState = No = e3 : No = No.next = e3;
    }
    return No;
  }
  function Qo() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function $o(e3) {
    var t3 = Ro;
    return Ro += 1, zo === null && (zo = []), e3 = Ua(zo, e3, t3), t3 = Q, (No === null ? t3.memoizedState : No.next) === null && (t3 = t3.alternate, R2.H = t3 === null || t3.memoizedState === null ? oc : sc), e3;
  }
  function es(e3) {
    if (typeof e3 == `object` && e3) {
      if (typeof e3.then == `function`) return $o(e3);
      if (e3.$$typeof === L2) return;
      if (e3.$$typeof === P2) return ma(e3);
    }
    throw Error(i2(438, String(e3)));
  }
  function ts(e3) {
    var t3 = null, n3 = Q.updateQueue;
    if (n3 !== null && (t3 = n3.memoCache), t3 == null) {
      var r3 = Q.alternate;
      r3 !== null && (r3 = r3.updateQueue, r3 !== null && (r3 = r3.memoCache, r3 != null && (t3 = { data: r3.data.map(function(e4) {
        return e4.slice();
      }), index: 0 })));
    }
    if (t3 ??= { data: [], index: 0 }, n3 === null && (n3 = Qo(), Q.updateQueue = n3), n3.memoCache = t3, n3 = t3.data[t3.index], n3 === void 0) for (n3 = t3.data[t3.index] = Array(e3), r3 = 0; r3 < e3; r3++) n3[r3] = se2;
    return t3.index++, n3;
  }
  function ns(e3, t3) {
    return typeof t3 == `function` ? t3(e3) : t3;
  }
  function rs(e3) {
    return is(Zo(), Mo, e3);
  }
  function is(e3, t3, n3) {
    var r3 = e3.queue;
    if (r3 === null) throw Error(i2(311));
    r3.lastRenderedReducer = n3;
    var a3 = e3.baseQueue, o3 = r3.pending;
    if (o3 !== null) {
      if (a3 !== null) {
        var s3 = a3.next;
        a3.next = o3.next, o3.next = s3;
      }
      t3.baseQueue = a3 = o3, r3.pending = null;
    }
    if (o3 = e3.baseState, a3 === null) e3.memoizedState = o3;
    else {
      t3 = a3.next;
      var c3 = s3 = null, l3 = null, u2 = t3, d3 = false;
      do {
        var f2 = u2.lane & -536870913;
        if (f2 === u2.lane ? (jo & f2) === f2 : (Yu & f2) === f2) {
          var p3 = u2.revertLane;
          if (p3 === 0) l3 !== null && (l3 = l3.next = { lane: 0, revertLane: 0, gesture: null, action: u2.action, hasEagerState: u2.hasEagerState, eagerState: u2.eagerState, next: null }), f2 === Oa && (d3 = true);
          else if ((jo & p3) === p3) {
            u2 = u2.next, p3 === Oa && (d3 = true);
            continue;
          } else f2 = { lane: 0, revertLane: u2.revertLane, gesture: null, action: u2.action, hasEagerState: u2.hasEagerState, eagerState: u2.eagerState, next: null }, l3 === null ? (c3 = l3 = f2, s3 = o3) : l3 = l3.next = f2, Q.lanes |= p3, rd |= p3;
          f2 = u2.action, Io && n3(o3, f2), o3 = u2.hasEagerState ? u2.eagerState : n3(o3, f2);
        } else p3 = { lane: f2, revertLane: u2.revertLane, gesture: u2.gesture, action: u2.action, hasEagerState: u2.hasEagerState, eagerState: u2.eagerState, next: null }, l3 === null ? (c3 = l3 = p3, s3 = o3) : l3 = l3.next = p3, Q.lanes |= f2, rd |= f2;
        u2 = u2.next;
      } while (u2 !== null && u2 !== t3);
      if (l3 === null ? s3 = o3 : l3.next = c3, !Rr2(o3, e3.memoizedState) && (wc = true, d3 && (n3 = ka, n3 !== null))) throw n3;
      e3.memoizedState = o3, e3.baseState = s3, e3.baseQueue = l3, r3.lastRenderedState = o3;
    }
    return a3 === null && (r3.lanes = 0), [e3.memoizedState, r3.dispatch];
  }
  function as(e3) {
    var t3 = Zo(), n3 = t3.queue;
    if (n3 === null) throw Error(i2(311));
    n3.lastRenderedReducer = e3;
    var r3 = n3.dispatch, a3 = n3.pending, o3 = t3.memoizedState;
    if (a3 !== null) {
      n3.pending = null;
      var s3 = a3 = a3.next;
      do
        o3 = e3(o3, s3.action), s3 = s3.next;
      while (s3 !== a3);
      Rr2(o3, t3.memoizedState) || (wc = true), t3.memoizedState = o3, t3.baseQueue === null && (t3.baseState = o3), n3.lastRenderedState = o3;
    }
    return [o3, r3];
  }
  function os(e3, t3, n3) {
    var r3 = Q, a3 = Zo(), o3 = X2;
    if (o3) {
      if (n3 === void 0) throw Error(i2(407));
      n3 = n3();
    } else n3 = t3();
    var s3 = !Rr2((Mo || a3).memoizedState, n3);
    if (s3 && (a3.memoizedState = n3, wc = true), a3 = a3.queue, js(ls.bind(null, r3, a3, e3), [e3]), e3 = a3.getSnapshot !== t3 || s3 || No !== null && !!(No.memoizedState.tag & 1), Es(e3 ? 9 : 8, { destroy: void 0 }, cs.bind(null, r3, a3, n3, t3), null), e3) {
      if (r3.flags |= 2048, Ju === null) throw Error(i2(349));
      o3 || jo & 127 || ss(r3, t3, n3);
    }
    return n3;
  }
  function ss(e3, t3, n3) {
    e3.flags |= 16384, e3 = { getSnapshot: t3, value: n3 }, t3 = Q.updateQueue, t3 === null ? (t3 = Qo(), Q.updateQueue = t3, t3.stores = [e3]) : (n3 = t3.stores, n3 === null ? t3.stores = [e3] : n3.push(e3));
  }
  function cs(e3, t3, n3, r3) {
    t3.value = n3, t3.getSnapshot = r3, us(t3) && ds(e3);
  }
  function ls(e3, t3, n3) {
    return n3(function() {
      us(t3) && ds(e3);
    });
  }
  function us(e3) {
    var t3 = e3.getSnapshot;
    e3 = e3.value;
    try {
      var n3 = t3();
      return !Rr2(e3, n3);
    } catch {
      return true;
    }
  }
  function ds(e3) {
    var t3 = xi2(e3, 2);
    t3 !== null && jd(t3, e3, 2);
  }
  function fs(e3) {
    var t3 = Xo();
    if (typeof e3 == `function`) {
      var n3 = e3;
      if (e3 = n3(), Io) {
        Je2(true);
        try {
          n3();
        } finally {
          Je2(false);
        }
      }
    }
    return t3.memoizedState = t3.baseState = e3, t3.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: ns, lastRenderedState: e3 }, t3;
  }
  function ps(e3, t3, n3, r3) {
    return e3.baseState = n3, is(e3, Mo, typeof r3 == `function` ? r3 : ns);
  }
  function ms(e3, t3, n3, r3, a3) {
    if (nc(e3)) throw Error(i2(485));
    if (e3 = t3.action, e3 !== null) {
      var o3 = { payload: a3, action: e3, next: null, isTransition: true, status: `pending`, value: null, reason: null, listeners: [], then: function(e4) {
        o3.listeners.push(e4);
      } };
      R2.T === null ? o3.isTransition = false : n3(true), r3(o3), n3 = t3.pending, n3 === null ? (o3.next = t3.pending = o3, hs(t3, o3)) : (o3.next = n3.next, t3.pending = n3.next = o3);
    }
  }
  function hs(e3, t3) {
    var n3 = t3.action, r3 = t3.payload, i3 = e3.state;
    if (t3.isTransition) {
      var a3 = R2.T, o3 = {};
      o3.types = a3 === null ? null : a3.types, R2.T = o3;
      try {
        var s3 = n3(i3, r3), c3 = R2.S;
        c3 !== null && c3(o3, s3), gs(e3, t3, s3);
      } catch (n4) {
        vs(e3, t3, n4);
      } finally {
        a3 !== null && o3.types !== null && (a3.types = o3.types), R2.T = a3;
      }
    } else try {
      a3 = n3(i3, r3), gs(e3, t3, a3);
    } catch (n4) {
      vs(e3, t3, n4);
    }
  }
  function gs(e3, t3, n3) {
    typeof n3 == `object` && n3 && typeof n3.then == `function` ? n3.then(function(n4) {
      _s(e3, t3, n4);
    }, function(n4) {
      return vs(e3, t3, n4);
    }) : _s(e3, t3, n3);
  }
  function _s(e3, t3, n3) {
    t3.status = `fulfilled`, t3.value = n3, ys(t3), e3.state = n3, t3 = e3.pending, t3 !== null && (n3 = t3.next, n3 === t3 ? e3.pending = null : (n3 = n3.next, t3.next = n3, hs(e3, n3)));
  }
  function vs(e3, t3, n3) {
    var r3 = e3.pending;
    if (e3.pending = null, r3 !== null) {
      r3 = r3.next;
      do
        t3.status = `rejected`, t3.reason = n3, ys(t3), t3 = t3.next;
      while (t3 !== r3);
    }
    e3.action = null;
  }
  function ys(e3) {
    e3 = e3.listeners;
    for (var t3 = 0; t3 < e3.length; t3++) (0, e3[t3])();
  }
  function bs(e3, t3) {
    return t3;
  }
  function xs(e3, t3) {
    if (X2) {
      var n3 = Ju.formState;
      if (n3 !== null) {
        e: {
          var r3 = Q;
          if (X2) {
            if (Ji2) {
              t: {
                for (var i3 = Ji2, a3 = Xi2; i3.nodeType !== 8; ) if (!a3 || (i3 = lm(i3.nextSibling), i3 === null)) {
                  i3 = null;
                  break t;
                }
                a3 = i3.data, i3 = a3 === `F!` || a3 === `F` ? i3 : null;
              }
              if (i3) {
                Ji2 = lm(i3.nextSibling), r3 = i3.data === `F!`;
                break e;
              }
            }
            Qi2(r3);
          }
          r3 = false;
        }
        r3 && (t3 = n3[0]);
      }
    }
    return n3 = Xo(), n3.memoizedState = n3.baseState = t3, r3 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: bs, lastRenderedState: t3 }, n3.queue = r3, n3 = $s.bind(null, Q, r3), r3.dispatch = n3, r3 = fs(false), a3 = tc.bind(null, Q, false, r3.queue), r3 = Xo(), i3 = { state: t3, dispatch: null, action: e3, pending: null }, r3.queue = i3, n3 = ms.bind(null, Q, i3, a3, n3), i3.dispatch = n3, r3.memoizedState = e3, [t3, n3, false];
  }
  function Ss(e3) {
    return Cs(Zo(), Mo, e3);
  }
  function Cs(e3, t3, n3) {
    if (t3 = is(e3, t3, bs)[0], e3 = rs(ns)[0], typeof t3 == `object` && t3 && typeof t3.then == `function`) try {
      var r3 = $o(t3);
    } catch (e4) {
      throw e4 === Ra ? Ba : e4;
    }
    else r3 = t3;
    t3 = Zo();
    var i3 = t3.queue, a3 = i3.dispatch;
    return n3 !== t3.memoizedState && (Q.flags |= 2048, Es(9, { destroy: void 0 }, ws.bind(null, i3, n3), null)), [r3, a3, e3];
  }
  function ws(e3, t3) {
    e3.action = t3;
  }
  function Ts(e3) {
    var t3 = Zo(), n3 = Mo;
    if (n3 !== null) return Cs(t3, n3, e3);
    Zo(), t3 = t3.memoizedState, n3 = Zo();
    var r3 = n3.queue.dispatch;
    return n3.memoizedState = e3, [t3, r3, false];
  }
  function Es(e3, t3, n3, r3) {
    return e3 = { tag: e3, create: n3, deps: r3, inst: t3, next: null }, t3 = Q.updateQueue, t3 === null && (t3 = Qo(), Q.updateQueue = t3), n3 = t3.lastEffect, n3 === null ? t3.lastEffect = e3.next = e3 : (r3 = n3.next, n3.next = e3, e3.next = r3, t3.lastEffect = e3), e3;
  }
  function Ds() {
    return Zo().memoizedState;
  }
  function Os(e3, t3, n3, r3) {
    var i3 = Xo();
    Q.flags |= e3, i3.memoizedState = Es(1 | t3, { destroy: void 0 }, n3, r3 === void 0 ? null : r3);
  }
  function ks(e3, t3, n3, r3) {
    var i3 = Zo();
    r3 = r3 === void 0 ? null : r3;
    var a3 = i3.memoizedState.inst;
    Mo !== null && r3 !== null && Ho(r3, Mo.memoizedState.deps) ? i3.memoizedState = Es(t3, a3, n3, r3) : (Q.flags |= e3, i3.memoizedState = Es(1 | t3, a3, n3, r3));
  }
  function As(e3, t3) {
    Os(8390656, 8, e3, t3);
  }
  function js(e3, t3) {
    ks(2048, 8, e3, t3);
  }
  function Ms(e3) {
    Q.flags |= 4;
    var t3 = Q.updateQueue;
    if (t3 === null) t3 = Qo(), Q.updateQueue = t3, t3.events = [e3];
    else {
      var n3 = t3.events;
      n3 === null ? t3.events = [e3] : n3.push(e3);
    }
  }
  function Ns(e3) {
    var t3 = Zo().memoizedState;
    return Ms({ ref: t3, nextImpl: e3 }), function() {
      if (qu & 2) throw Error(i2(440));
      return t3.impl.apply(void 0, arguments);
    };
  }
  function Ps(e3, t3) {
    return ks(4, 2, e3, t3);
  }
  function Fs(e3, t3) {
    return ks(4, 4, e3, t3);
  }
  function Is(e3, t3) {
    if (typeof t3 == `function`) {
      e3 = e3();
      var n3 = t3(e3);
      return function() {
        typeof n3 == `function` ? n3() : t3(null);
      };
    }
    if (t3 != null) return e3 = e3(), t3.current = e3, function() {
      t3.current = null;
    };
  }
  function Ls(e3, t3, n3) {
    n3 = n3 == null ? null : n3.concat([e3]), ks(4, 4, Is.bind(null, t3, e3), n3);
  }
  function Rs() {
  }
  function zs(e3, t3) {
    var n3 = Zo();
    t3 = t3 === void 0 ? null : t3;
    var r3 = n3.memoizedState;
    return t3 !== null && Ho(t3, r3[1]) ? r3[0] : (n3.memoizedState = [e3, t3], e3);
  }
  function Bs(e3, t3) {
    var n3 = Zo();
    t3 = t3 === void 0 ? null : t3;
    var r3 = n3.memoizedState;
    if (t3 !== null && Ho(t3, r3[1])) return r3[0];
    if (r3 = e3(), Io) {
      Je2(true);
      try {
        e3();
      } finally {
        Je2(false);
      }
    }
    return n3.memoizedState = [r3, t3], r3;
  }
  function Vs(e3, t3, n3) {
    return n3 === void 0 || jo & 1073741824 && !(Yu & 261930) ? e3.memoizedState = t3 : (e3.memoizedState = n3, e3 = kd(), Q.lanes |= e3, rd |= e3, n3);
  }
  function Hs(e3, t3, n3, r3) {
    return Rr2(n3, t3) ? n3 : ho.current === null ? !(jo & 106) || jo & 1073741824 && !(Yu & 261930) ? (wc = true, e3.memoizedState = n3) : (e3 = kd(), Q.lanes |= e3, rd |= e3, t3) : (e3 = Vs(e3, n3, r3), Rr2(e3, t3) || (wc = true), e3);
  }
  function Us(e3, t3, n3, r3, i3) {
    var a3 = pe2.p;
    pe2.p = a3 !== 0 && 8 > a3 ? a3 : 8;
    var o3 = R2.T, s3 = {};
    s3.types = o3 === null ? null : o3.types, R2.T = s3, tc(e3, false, t3, n3);
    try {
      var c3 = i3(), l3 = R2.S;
      l3 !== null && l3(s3, c3), typeof c3 == `object` && c3 && typeof c3.then == `function` ? ec(e3, t3, Ma(c3, r3), Od(e3)) : ec(e3, t3, r3, Od(e3));
    } catch (n4) {
      ec(e3, t3, { then: function() {
      }, status: `rejected`, reason: n4 }, Od());
    } finally {
      pe2.p = a3, o3 !== null && s3.types !== null && (o3.types = s3.types), R2.T = o3;
    }
  }
  function Ws() {
  }
  function Gs(e3, t3, n3, r3) {
    if (e3.tag !== 5) throw Error(i2(476));
    Us(e3, Ks(e3).queue, t3, me2, n3 === null ? Ws : function() {
      return qs(e3), n3(r3);
    });
  }
  function Ks(e3) {
    var t3 = e3.memoizedState;
    if (t3 !== null) return t3;
    t3 = { memoizedState: me2, baseState: me2, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: ns, lastRenderedState: me2 }, next: null };
    var n3 = {};
    return t3.next = { memoizedState: n3, baseState: n3, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: ns, lastRenderedState: n3 }, next: null }, e3.memoizedState = t3, e3 = e3.alternate, e3 !== null && (e3.memoizedState = t3), t3;
  }
  function qs(e3) {
    var t3 = Ks(e3);
    t3.next === null && (t3 = e3.alternate.memoizedState), ec(e3, t3.next.queue, {}, Od());
  }
  function Js() {
    return ma(sh);
  }
  function Ys() {
    return Zo().memoizedState;
  }
  function Xs() {
    return Zo().memoizedState;
  }
  function Zs(e3) {
    for (var t3 = e3.return; t3 !== null; ) {
      switch (t3.tag) {
        case 24:
        case 3:
          var n3 = Od();
          e3 = ao(n3);
          var r3 = oo(t3, e3, n3);
          r3 !== null && (jd(r3, t3, n3), so(r3, t3, n3)), t3 = { cache: xa() }, e3.payload = t3;
          return;
      }
      t3 = t3.return;
    }
  }
  function Qs(e3, t3, n3) {
    var r3 = Od();
    n3 = { lane: r3, revertLane: 0, gesture: null, action: n3, hasEagerState: false, eagerState: null, next: null }, nc(e3) ? rc(t3, n3) : (n3 = bi2(e3, t3, n3, r3), n3 !== null && (jd(n3, e3, r3), ic(n3, t3, r3)));
  }
  function $s(e3, t3, n3) {
    ec(e3, t3, n3, Od());
  }
  function ec(e3, t3, n3, r3) {
    var i3 = { lane: r3, revertLane: 0, gesture: null, action: n3, hasEagerState: false, eagerState: null, next: null };
    if (nc(e3)) rc(t3, i3);
    else {
      var a3 = e3.alternate;
      if (e3.lanes === 0 && (a3 === null || a3.lanes === 0) && (a3 = t3.lastRenderedReducer, a3 !== null)) try {
        var o3 = t3.lastRenderedState, s3 = a3(o3, n3);
        if (i3.hasEagerState = true, i3.eagerState = s3, Rr2(s3, o3)) return yi2(e3, t3, i3, 0), Ju === null && vi2(), false;
      } catch {
      }
      if (n3 = bi2(e3, t3, i3, r3), n3 !== null) return jd(n3, e3, r3), ic(n3, t3, r3), true;
    }
    return false;
  }
  function tc(e3, t3, n3, r3) {
    if (r3 = { lane: 2, revertLane: Mf(), gesture: null, action: r3, hasEagerState: false, eagerState: null, next: null }, nc(e3)) {
      if (t3) throw Error(i2(479));
    } else t3 = bi2(e3, n3, r3, 2), t3 !== null && jd(t3, e3, 2);
  }
  function nc(e3) {
    var t3 = e3.alternate;
    return e3 === Q || t3 !== null && t3 === Q;
  }
  function rc(e3, t3) {
    Fo = Po = true;
    var n3 = e3.pending;
    n3 === null ? t3.next = t3 : (t3.next = n3.next, n3.next = t3), e3.pending = t3;
  }
  function ic(e3, t3, n3) {
    if (n3 & 4194048) {
      var r3 = t3.lanes;
      r3 &= e3.pendingLanes, n3 |= r3, t3.lanes = n3, ft2(e3, n3);
    }
  }
  var ac = { readContext: ma, use: es, useCallback: Vo, useContext: Vo, useEffect: Vo, useImperativeHandle: Vo, useLayoutEffect: Vo, useInsertionEffect: Vo, useMemo: Vo, useReducer: Vo, useRef: Vo, useState: Vo, useDebugValue: Vo, useDeferredValue: Vo, useTransition: Vo, useSyncExternalStore: Vo, useId: Vo, useHostTransitionStatus: Vo, useFormState: Vo, useActionState: Vo, useOptimistic: Vo, useMemoCache: Vo, useCacheRefresh: Vo, useEffectEvent: Vo }, oc = { readContext: ma, use: es, useCallback: function(e3, t3) {
    return Xo().memoizedState = [e3, t3 === void 0 ? null : t3], e3;
  }, useContext: ma, useEffect: As, useImperativeHandle: function(e3, t3, n3) {
    n3 = n3 == null ? null : n3.concat([e3]), Os(4194308, 4, Is.bind(null, t3, e3), n3);
  }, useLayoutEffect: function(e3, t3) {
    return Os(4194308, 4, e3, t3);
  }, useInsertionEffect: function(e3, t3) {
    Os(4, 2, e3, t3);
  }, useMemo: function(e3, t3) {
    var n3 = Xo();
    t3 = t3 === void 0 ? null : t3;
    var r3 = e3();
    if (Io) {
      Je2(true);
      try {
        e3();
      } finally {
        Je2(false);
      }
    }
    return n3.memoizedState = [r3, t3], r3;
  }, useReducer: function(e3, t3, n3) {
    var r3 = Xo();
    if (n3 !== void 0) {
      var i3 = n3(t3);
      if (Io) {
        Je2(true);
        try {
          n3(t3);
        } finally {
          Je2(false);
        }
      }
    } else i3 = t3;
    return r3.memoizedState = r3.baseState = i3, e3 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: e3, lastRenderedState: i3 }, r3.queue = e3, e3 = e3.dispatch = Qs.bind(null, Q, e3), [r3.memoizedState, e3];
  }, useRef: function(e3) {
    var t3 = Xo();
    return e3 = { current: e3 }, t3.memoizedState = e3;
  }, useState: function(e3) {
    e3 = fs(e3);
    var t3 = e3.queue, n3 = $s.bind(null, Q, t3);
    return t3.dispatch = n3, [e3.memoizedState, n3];
  }, useDebugValue: Rs, useDeferredValue: function(e3, t3) {
    return Vs(Xo(), e3, t3);
  }, useTransition: function() {
    var e3 = fs(false);
    return e3 = Us.bind(null, Q, e3.queue, true, false), Xo().memoizedState = e3, [false, e3];
  }, useSyncExternalStore: function(e3, t3, n3) {
    var r3 = Q, a3 = Xo();
    if (X2) {
      if (n3 === void 0) throw Error(i2(407));
      n3 = n3();
    } else {
      if (n3 = t3(), Ju === null) throw Error(i2(349));
      Yu & 127 || ss(r3, t3, n3);
    }
    a3.memoizedState = n3;
    var o3 = { value: n3, getSnapshot: t3 };
    return a3.queue = o3, As(ls.bind(null, r3, o3, e3), [e3]), r3.flags |= 2048, Es(9, { destroy: void 0 }, cs.bind(null, r3, o3, n3, t3), null), n3;
  }, useId: function() {
    var e3 = Xo(), t3 = Ju.identifierPrefix;
    if (X2) {
      var n3 = Ui2, r3 = Hi2;
      n3 = (r3 & ~(1 << 32 - Ye2(r3) - 1)).toString(32) + n3, t3 = `_` + t3 + `R_` + n3, n3 = Lo++, 0 < n3 && (t3 += `H` + n3.toString(32)), t3 += `_`;
    } else n3 = Bo++, t3 = `_` + t3 + `r_` + n3.toString(32) + `_`;
    return e3.memoizedState = t3;
  }, useHostTransitionStatus: Js, useFormState: xs, useActionState: xs, useOptimistic: function(e3) {
    var t3 = Xo();
    t3.memoizedState = t3.baseState = e3;
    var n3 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
    return t3.queue = n3, t3 = tc.bind(null, Q, true, n3), n3.dispatch = t3, [e3, t3];
  }, useMemoCache: ts, useCacheRefresh: function() {
    return Xo().memoizedState = Zs.bind(null, Q);
  }, useEffectEvent: function(e3) {
    var t3 = Xo(), n3 = { impl: e3 };
    return t3.memoizedState = n3, function() {
      if (qu & 2) throw Error(i2(440));
      return n3.impl.apply(void 0, arguments);
    };
  } }, sc = { readContext: ma, use: es, useCallback: zs, useContext: ma, useEffect: js, useImperativeHandle: Ls, useInsertionEffect: Ps, useLayoutEffect: Fs, useMemo: Bs, useReducer: rs, useRef: Ds, useState: function() {
    return rs(ns);
  }, useDebugValue: Rs, useDeferredValue: function(e3, t3) {
    return Hs(Zo(), Mo.memoizedState, e3, t3);
  }, useTransition: function() {
    var e3 = rs(ns)[0], t3 = Zo().memoizedState;
    return [typeof e3 == `boolean` ? e3 : $o(e3), t3];
  }, useSyncExternalStore: os, useId: Ys, useHostTransitionStatus: Js, useFormState: Ss, useActionState: Ss, useOptimistic: function(e3, t3) {
    return ps(Zo(), Mo, e3, t3);
  }, useMemoCache: ts, useCacheRefresh: Xs, useEffectEvent: Ns }, cc = { readContext: ma, use: es, useCallback: zs, useContext: ma, useEffect: js, useImperativeHandle: Ls, useInsertionEffect: Ps, useLayoutEffect: Fs, useMemo: Bs, useReducer: as, useRef: Ds, useState: function() {
    return as(ns);
  }, useDebugValue: Rs, useDeferredValue: function(e3, t3) {
    var n3 = Zo();
    return Mo === null ? Vs(n3, e3, t3) : Hs(n3, Mo.memoizedState, e3, t3);
  }, useTransition: function() {
    var e3 = as(ns)[0], t3 = Zo().memoizedState;
    return [typeof e3 == `boolean` ? e3 : $o(e3), t3];
  }, useSyncExternalStore: os, useId: Ys, useHostTransitionStatus: Js, useFormState: Ts, useActionState: Ts, useOptimistic: function(e3, t3) {
    var n3 = Zo();
    return Mo === null ? (n3.baseState = e3, [e3, n3.queue.dispatch]) : ps(n3, Mo, e3, t3);
  }, useMemoCache: ts, useCacheRefresh: Xs, useEffectEvent: Ns };
  function lc(e3, t3, n3, r3) {
    t3 = e3.memoizedState, n3 = n3(r3, t3), n3 = n3 == null ? t3 : D2({}, t3, n3), e3.memoizedState = n3, e3.lanes === 0 && (e3.updateQueue.baseState = n3);
  }
  var uc = { enqueueSetState: function(e3, t3, n3) {
    e3 = e3._reactInternals;
    var r3 = Od(), i3 = ao(r3);
    i3.payload = t3, n3 != null && (i3.callback = n3), t3 = oo(e3, i3, r3), t3 !== null && (jd(t3, e3, r3), so(t3, e3, r3));
  }, enqueueReplaceState: function(e3, t3, n3) {
    e3 = e3._reactInternals;
    var r3 = Od(), i3 = ao(r3);
    i3.tag = 1, i3.payload = t3, n3 != null && (i3.callback = n3), t3 = oo(e3, i3, r3), t3 !== null && (jd(t3, e3, r3), so(t3, e3, r3));
  }, enqueueForceUpdate: function(e3, t3) {
    e3 = e3._reactInternals;
    var n3 = Od(), r3 = ao(n3);
    r3.tag = 2, t3 != null && (r3.callback = t3), t3 = oo(e3, r3, n3), t3 !== null && (jd(t3, e3, n3), so(t3, e3, n3));
  } };
  function dc(e3, t3, n3, r3, i3, a3, o3) {
    return e3 = e3.stateNode, typeof e3.shouldComponentUpdate == `function` ? e3.shouldComponentUpdate(r3, a3, o3) : t3.prototype && t3.prototype.isPureReactComponent ? !zr2(n3, r3) || !zr2(i3, a3) : true;
  }
  function fc(e3, t3, n3, r3) {
    e3 = t3.state, typeof t3.componentWillReceiveProps == `function` && t3.componentWillReceiveProps(n3, r3), typeof t3.UNSAFE_componentWillReceiveProps == `function` && t3.UNSAFE_componentWillReceiveProps(n3, r3), t3.state !== e3 && uc.enqueueReplaceState(t3, t3.state, null);
  }
  function pc(e3, t3) {
    var n3 = t3;
    if (`ref` in t3) for (var r3 in n3 = {}, t3) r3 !== `ref` && (n3[r3] = t3[r3]);
    if (e3 = e3.defaultProps) for (var i3 in n3 === t3 && (n3 = D2({}, n3)), e3) n3[i3] === void 0 && (n3[i3] = e3[i3]);
    return n3;
  }
  function mc(e3) {
    mi2(e3);
  }
  function hc(e3) {
    console.error(e3);
  }
  function gc(e3) {
    mi2(e3);
  }
  function _c(e3, t3) {
    try {
      (0, e3.onUncaughtError)(t3.value, { componentStack: t3.stack });
    } catch (e4) {
      setTimeout(function() {
        throw e4;
      });
    }
  }
  function vc(e3, t3, n3) {
    try {
      (0, e3.onCaughtError)(n3.value, { componentStack: n3.stack, errorBoundary: t3.tag === 1 ? t3.stateNode : null });
    } catch (e4) {
      setTimeout(function() {
        throw e4;
      });
    }
  }
  function yc(e3, t3, n3) {
    return n3 = ao(n3), n3.tag = 3, n3.payload = { element: null }, n3.callback = function() {
      _c(e3, t3);
    }, n3;
  }
  function bc(e3) {
    return e3 = ao(e3), e3.tag = 3, e3;
  }
  function xc(e3, t3, n3, r3) {
    var i3 = n3.type.getDerivedStateFromError;
    if (typeof i3 == `function`) {
      var a3 = r3.value;
      e3.payload = function() {
        return i3(a3);
      }, e3.callback = function() {
        vc(t3, n3, r3);
      };
    }
    var o3 = n3.stateNode;
    o3 !== null && typeof o3.componentDidCatch == `function` && (e3.callback = function() {
      vc(t3, n3, r3), typeof i3 != `function` && (hd === null ? hd = /* @__PURE__ */ new Set([this]) : hd.add(this));
      var e4 = r3.stack;
      this.componentDidCatch(r3.value, { componentStack: e4 === null ? `` : e4 });
    });
  }
  function Sc(e3, t3, n3, r3, a3) {
    if (n3.flags |= 32768, typeof r3 == `object` && r3 && typeof r3.then == `function`) {
      if (t3 = n3.alternate, t3 !== null && da2(t3, n3, a3, true), n3 = bo.current, n3 !== null) {
        switch (n3.tag) {
          case 31:
          case 13:
          case 19:
            return xo === null ? Ud() : n3.alternate === null && nd === 0 && (nd = 3), n3.flags &= -257, n3.flags |= 65536, n3.lanes = a3, r3 === Va ? n3.flags |= 16384 : (t3 = n3.updateQueue, t3 === null ? n3.updateQueue = /* @__PURE__ */ new Set([r3]) : t3.add(r3), ff(e3, r3, a3)), false;
          case 22:
            return n3.flags |= 65536, r3 === Va ? n3.flags |= 16384 : (t3 = n3.updateQueue, t3 === null ? (t3 = { transitions: null, markerInstances: null, retryQueue: /* @__PURE__ */ new Set([r3]) }, n3.updateQueue = t3) : (n3 = t3.retryQueue, n3 === null ? t3.retryQueue = /* @__PURE__ */ new Set([r3]) : n3.add(r3)), ff(e3, r3, a3)), false;
        }
        throw Error(i2(435, n3.tag));
      }
      return ff(e3, r3, a3), Ud(), false;
    }
    if (X2) return t3 = bo.current, t3 === null ? (r3 !== Zi2 && (t3 = Error(i2(423), { cause: r3 }), Z2(Fi2(t3, n3))), e3 = e3.current.alternate, e3.flags |= 65536, a3 &= -a3, e3.lanes |= a3, r3 = Fi2(r3, n3), a3 = yc(e3.stateNode, r3, a3), co(e3, a3), nd !== 4 && (nd = 2)) : (!(t3.flags & 65536) && (t3.flags |= 256), t3.flags |= 65536, t3.lanes = a3, r3 !== Zi2 && (e3 = Error(i2(422), { cause: r3 }), Z2(Fi2(e3, n3)))), false;
    var o3 = Error(i2(520), { cause: r3 });
    if (o3 = Fi2(o3, n3), cd === null ? cd = [o3] : cd.push(o3), nd !== 4 && (nd = 2), t3 === null) return true;
    r3 = Fi2(r3, n3), n3 = t3;
    do {
      switch (n3.tag) {
        case 3:
          return n3.flags |= 65536, e3 = a3 & -a3, n3.lanes |= e3, e3 = yc(n3.stateNode, r3, e3), co(n3, e3), false;
        case 1:
          if (t3 = n3.type, o3 = n3.stateNode, !(n3.flags & 128) && (typeof t3.getDerivedStateFromError == `function` || o3 !== null && typeof o3.componentDidCatch == `function` && (hd === null || !hd.has(o3)))) return n3.flags |= 65536, a3 &= -a3, n3.lanes |= a3, a3 = bc(a3), xc(a3, e3, n3, r3), co(n3, a3), false;
          break;
        case 22:
          if (n3.memoizedState !== null) return n3.flags |= 65536, false;
      }
      n3 = n3.return;
    } while (n3 !== null);
    return false;
  }
  var Cc = Error(i2(461)), wc = false;
  function Tc(e3, t3, n3, r3) {
    t3.child = e3 === null ? to(t3, null, n3, r3) : eo(t3, e3.child, n3, r3);
  }
  function Ec(e3, t3, n3, r3, i3) {
    n3 = n3.render;
    var a3 = t3.ref;
    if (`ref` in r3) {
      var o3 = {};
      for (var s3 in r3) s3 !== `ref` && (o3[s3] = r3[s3]);
    } else o3 = r3;
    return pa2(t3), r3 = Uo(e3, t3, n3, o3, a3, i3), s3 = qo(), e3 !== null && !wc ? (Jo(e3, t3, i3), el(e3, t3, i3)) : (X2 && s3 && Gi2(t3), t3.flags |= 1, Tc(e3, t3, r3, i3), t3.child);
  }
  function Dc(e3, t3, n3, r3, i3) {
    if (e3 === null) {
      var a3 = n3.type;
      return typeof a3 == `function` && !K2(a3) && a3.defaultProps === void 0 && n3.compare === null ? (t3.tag = 15, t3.type = a3, Oc(e3, t3, a3, r3, i3)) : (e3 = ki2(n3.type, null, r3, t3, t3.mode, i3), e3.ref = t3.ref, e3.return = t3, t3.child = e3);
    }
    if (a3 = e3.child, !tl(e3, i3)) {
      var o3 = a3.memoizedProps;
      if (n3 = n3.compare, n3 = n3 === null ? zr2 : n3, n3(o3, r3) && e3.ref === t3.ref) return el(e3, t3, i3);
    }
    return t3.flags |= 1, e3 = Di2(a3, r3), e3.ref = t3.ref, e3.return = t3, t3.child = e3;
  }
  function Oc(e3, t3, n3, r3, i3) {
    if (e3 !== null) {
      var a3 = e3.memoizedProps;
      if (zr2(a3, r3) && e3.ref === t3.ref) {
        if (wc = false, t3.pendingProps = r3 = a3, tl(e3, i3)) e3.flags & 131072 && (wc = true);
        else return t3.lanes = e3.lanes, el(e3, t3, i3);
      }
    }
    return Ic(e3, t3, n3, r3, i3);
  }
  function kc(e3, t3, n3, r3) {
    var i3 = r3.children, a3 = e3 === null ? null : e3.memoizedState;
    if (e3 === null && t3.stateNode === null && (t3.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), r3.mode === `hidden`) {
      if (t3.flags & 128) {
        if (a3 = a3 === null ? n3 : a3.baseLanes | n3, e3 !== null) {
          for (r3 = t3.child = e3.child, i3 = 0; r3 !== null; ) i3 = i3 | r3.lanes | r3.childLanes, r3 = r3.sibling;
          r3 = i3 & ~a3;
        } else r3 = 0, t3.child = null;
        return jc(e3, t3, a3, n3, r3);
      }
      if (n3 & 536870912) t3.memoizedState = { baseLanes: 0, cachePool: null }, e3 !== null && Ia(t3, a3 === null ? null : a3.cachePool), a3 === null ? vo() : _o(t3, a3), wo(t3);
      else return r3 = t3.lanes = 536870912, jc(e3, t3, a3 === null ? n3 : a3.baseLanes | n3, n3, r3);
    } else a3 === null ? (e3 !== null && Ia(t3, null), vo(), To()) : (Ia(t3, a3.cachePool), _o(t3, a3), To(), t3.memoizedState = null);
    return Tc(e3, t3, i3, n3), t3.child;
  }
  function Ac(e3, t3) {
    return e3 !== null && e3.tag === 22 || t3.stateNode !== null || (t3.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), t3.sibling;
  }
  function jc(e3, t3, n3, r3, i3) {
    var a3 = Fa();
    return a3 = a3 === null ? null : { parent: ba._currentValue, pool: a3 }, t3.memoizedState = { baseLanes: n3, cachePool: a3 }, e3 !== null && Ia(t3, null), vo(), wo(t3), e3 !== null && da2(e3, t3, r3, true), t3.childLanes = i3, null;
  }
  function Mc(e3, t3) {
    return t3 = Gc({ mode: t3.mode, children: t3.children }, e3.mode), t3.ref = e3.ref, e3.child = t3, t3.return = e3, t3;
  }
  function Nc(e3, t3, n3) {
    return eo(t3, e3.child, null, n3), e3 = Mc(t3, t3.pendingProps), e3.flags |= 2, Eo(t3), t3.memoizedState = null, e3;
  }
  function Pc(e3, t3, n3) {
    var r3 = t3.pendingProps, a3 = !!(t3.flags & 128);
    if (t3.flags &= -129, e3 === null) {
      if (X2) {
        if (r3.mode === `hidden`) return e3 = Mc(t3, r3), t3.lanes = 536870912, e3.memoizedState = { baseLanes: 0, cachePool: null }, Ac(null, e3);
        if (Co(t3), (e3 = Ji2) ? (e3 = am(e3, Xi2), e3 = e3 !== null && e3.data === `&` ? e3 : null, e3 !== null && (t3.memoizedState = { dehydrated: e3, treeContext: Vi2 === null ? null : { id: Hi2, overflow: Ui2 }, retryLane: 536870912, hydrationErrors: null }, n3 = Mi2(e3), n3.return = t3, t3.child = n3, Y2 = t3, Ji2 = null)) : e3 = null, e3 === null) throw Qi2(t3);
        return t3.lanes = 536870912, null;
      }
      return Mc(t3, r3);
    }
    var o3 = e3.memoizedState;
    if (o3 !== null) {
      var s3 = o3.dehydrated;
      if (Co(t3), a3) {
        if (t3.flags & 256) t3.flags &= -257, t3 = Nc(e3, t3, n3);
        else if (t3.memoizedState !== null) t3.child = e3.child, t3.flags |= 128, t3 = null;
        else throw Error(i2(558));
      } else if (wc || da2(e3, t3, n3, false), a3 = (n3 & e3.childLanes) !== 0, wc || a3) {
        if (ho.current === null) {
          if (r3 = Ju, r3 !== null && (s3 = pt2(r3, n3), s3 !== 0 && s3 !== o3.retryLane)) throw o3.retryLane = s3, xi2(e3, s3), jd(r3, e3, s3), Cc;
          Ud();
        }
        t3 = Nc(e3, t3, n3);
      } else e3 = o3.treeContext, Ji2 = lm(s3.nextSibling), Y2 = t3, X2 = true, Yi2 = null, Xi2 = false, e3 !== null && qi2(t3, e3), t3 = Mc(t3, r3), t3.flags |= 134221824;
      return t3;
    }
    return e3 = Di2(e3.child, { mode: r3.mode, children: r3.children }), e3.ref = t3.ref, t3.child = e3, e3.return = t3, e3;
  }
  function Fc(e3, t3) {
    var n3 = t3.ref;
    if (n3 === null) e3 !== null && e3.ref !== null && (t3.flags |= 4194816);
    else {
      if (typeof n3 != `function` && typeof n3 != `object`) throw Error(i2(284));
      (e3 === null || e3.ref !== n3) && (t3.flags |= 4194816);
    }
  }
  function Ic(e3, t3, n3, r3, i3) {
    return pa2(t3), n3 = Uo(e3, t3, n3, r3, void 0, i3), r3 = qo(), e3 !== null && !wc ? (Jo(e3, t3, i3), el(e3, t3, i3)) : (X2 && r3 && Gi2(t3), t3.flags |= 1, Tc(e3, t3, n3, i3), t3.child);
  }
  function Lc(e3, t3, n3, r3, i3, a3) {
    return pa2(t3), t3.updateQueue = null, n3 = Go(t3, r3, n3, i3), Wo(e3), r3 = qo(), e3 !== null && !wc ? (Jo(e3, t3, a3), el(e3, t3, a3)) : (X2 && r3 && Gi2(t3), t3.flags |= 1, Tc(e3, t3, n3, a3), t3.child);
  }
  function Rc(e3, t3, n3, r3, i3) {
    if (pa2(t3), t3.stateNode === null) {
      var a3 = wi2, o3 = n3.contextType;
      typeof o3 == `object` && o3 && (a3 = ma(o3)), a3 = new n3(r3, a3), t3.memoizedState = a3.state !== null && a3.state !== void 0 ? a3.state : null, a3.updater = uc, t3.stateNode = a3, a3._reactInternals = t3, a3 = t3.stateNode, a3.props = r3, a3.state = t3.memoizedState, a3.refs = {}, ro(t3), o3 = n3.contextType, a3.context = typeof o3 == `object` && o3 ? ma(o3) : wi2, a3.state = t3.memoizedState, o3 = n3.getDerivedStateFromProps, typeof o3 == `function` && (lc(t3, n3, o3, r3), a3.state = t3.memoizedState), typeof n3.getDerivedStateFromProps == `function` || typeof a3.getSnapshotBeforeUpdate == `function` || typeof a3.UNSAFE_componentWillMount != `function` && typeof a3.componentWillMount != `function` || (o3 = a3.state, typeof a3.componentWillMount == `function` && a3.componentWillMount(), typeof a3.UNSAFE_componentWillMount == `function` && a3.UNSAFE_componentWillMount(), o3 !== a3.state && uc.enqueueReplaceState(a3, a3.state, null), fo(t3, r3, a3, i3), uo(), a3.state = t3.memoizedState), typeof a3.componentDidMount == `function` && (t3.flags |= 4194308), r3 = true;
    } else if (e3 === null) {
      a3 = t3.stateNode;
      var s3 = t3.memoizedProps, c3 = pc(n3, s3);
      a3.props = c3;
      var l3 = a3.context, u2 = n3.contextType;
      o3 = wi2, typeof u2 == `object` && u2 && (o3 = ma(u2));
      var d3 = n3.getDerivedStateFromProps;
      u2 = typeof d3 == `function` || typeof a3.getSnapshotBeforeUpdate == `function`, s3 = t3.pendingProps !== s3, u2 || typeof a3.UNSAFE_componentWillReceiveProps != `function` && typeof a3.componentWillReceiveProps != `function` || (s3 || l3 !== o3) && fc(t3, a3, r3, o3), no = false;
      var f2 = t3.memoizedState;
      a3.state = f2, fo(t3, r3, a3, i3), uo(), l3 = t3.memoizedState, s3 || f2 !== l3 || no ? (typeof d3 == `function` && (lc(t3, n3, d3, r3), l3 = t3.memoizedState), (c3 = no || dc(t3, n3, c3, r3, f2, l3, o3)) ? (u2 || typeof a3.UNSAFE_componentWillMount != `function` && typeof a3.componentWillMount != `function` || (typeof a3.componentWillMount == `function` && a3.componentWillMount(), typeof a3.UNSAFE_componentWillMount == `function` && a3.UNSAFE_componentWillMount()), typeof a3.componentDidMount == `function` && (t3.flags |= 4194308)) : (typeof a3.componentDidMount == `function` && (t3.flags |= 4194308), t3.memoizedProps = r3, t3.memoizedState = l3), a3.props = r3, a3.state = l3, a3.context = o3, r3 = c3) : (typeof a3.componentDidMount == `function` && (t3.flags |= 4194308), r3 = false);
    } else {
      a3 = t3.stateNode, io(e3, t3), o3 = t3.memoizedProps, u2 = pc(n3, o3), a3.props = u2, d3 = t3.pendingProps, f2 = a3.context, l3 = n3.contextType, c3 = wi2, typeof l3 == `object` && l3 && (c3 = ma(l3)), s3 = n3.getDerivedStateFromProps, (l3 = typeof s3 == `function` || typeof a3.getSnapshotBeforeUpdate == `function`) || typeof a3.UNSAFE_componentWillReceiveProps != `function` && typeof a3.componentWillReceiveProps != `function` || (o3 !== d3 || f2 !== c3) && fc(t3, a3, r3, c3), no = false, f2 = t3.memoizedState, a3.state = f2, fo(t3, r3, a3, i3), uo();
      var p3 = t3.memoizedState;
      o3 !== d3 || f2 !== p3 || no || e3 !== null && e3.dependencies !== null && fa2(e3.dependencies) ? (typeof s3 == `function` && (lc(t3, n3, s3, r3), p3 = t3.memoizedState), (u2 = no || dc(t3, n3, u2, r3, f2, p3, c3) || e3 !== null && e3.dependencies !== null && fa2(e3.dependencies)) ? (l3 || typeof a3.UNSAFE_componentWillUpdate != `function` && typeof a3.componentWillUpdate != `function` || (typeof a3.componentWillUpdate == `function` && a3.componentWillUpdate(r3, p3, c3), typeof a3.UNSAFE_componentWillUpdate == `function` && a3.UNSAFE_componentWillUpdate(r3, p3, c3)), typeof a3.componentDidUpdate == `function` && (t3.flags |= 4), typeof a3.getSnapshotBeforeUpdate == `function` && (t3.flags |= 1024)) : (typeof a3.componentDidUpdate != `function` || o3 === e3.memoizedProps && f2 === e3.memoizedState || (t3.flags |= 4), typeof a3.getSnapshotBeforeUpdate != `function` || o3 === e3.memoizedProps && f2 === e3.memoizedState || (t3.flags |= 1024), t3.memoizedProps = r3, t3.memoizedState = p3), a3.props = r3, a3.state = p3, a3.context = c3, r3 = u2) : (typeof a3.componentDidUpdate != `function` || o3 === e3.memoizedProps && f2 === e3.memoizedState || (t3.flags |= 4), typeof a3.getSnapshotBeforeUpdate != `function` || o3 === e3.memoizedProps && f2 === e3.memoizedState || (t3.flags |= 1024), r3 = false);
    }
    return a3 = r3, Fc(e3, t3), r3 = !!(t3.flags & 128), a3 || r3 ? (a3 = t3.stateNode, n3 = r3 && typeof n3.getDerivedStateFromError != `function` ? null : a3.render(), t3.flags |= 1, e3 !== null && r3 ? (t3.child = eo(t3, e3.child, null, i3), t3.child = eo(t3, null, n3, i3)) : Tc(e3, t3, n3, i3), t3.memoizedState = a3.state, e3 = t3.child) : e3 = el(e3, t3, i3), e3;
  }
  function zc(e3, t3, n3, r3) {
    return na2(), t3.flags |= 256, Tc(e3, t3, n3, r3), t3.child;
  }
  var Bc = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
  function Vc(e3) {
    return { baseLanes: e3, cachePool: La() };
  }
  function Hc(e3, t3, n3) {
    return e3 = e3 === null ? 0 : e3.childLanes & ~n3, t3 && (e3 |= od), e3;
  }
  function Uc(e3, t3, n3) {
    var r3 = t3.pendingProps, i3 = false, a3 = !!(t3.flags & 128), o3;
    if ((o3 = a3) || (o3 = e3 !== null && e3.memoizedState === null ? false : !!(Do.current & 2)), o3 && (i3 = true, t3.flags &= -129), o3 = !!(t3.flags & 32), t3.flags &= -33, e3 === null) {
      if (X2) {
        if (i3 ? So(t3) : To(), (e3 = Ji2) ? (e3 = am(e3, Xi2), e3 = e3 !== null && e3.data !== `&` ? e3 : null, e3 !== null && (t3.memoizedState = { dehydrated: e3, treeContext: Vi2 === null ? null : { id: Hi2, overflow: Ui2 }, retryLane: 536870912, hydrationErrors: null }, n3 = Mi2(e3), n3.return = t3, t3.child = n3, Y2 = t3, Ji2 = null)) : e3 = null, e3 === null) throw Qi2(t3);
        return t3.lanes = sm(e3) ? 32 : 536870912, null;
      }
      return a3 = r3.children, r3 = r3.fallback, i3 ? (To(), i3 = t3.mode, a3 = Gc({ mode: `hidden`, children: a3 }, i3), r3 = Ai2(r3, i3, n3, null), a3.return = t3, r3.return = t3, a3.sibling = r3, t3.child = a3, r3 = t3.child, r3.memoizedState = Vc(n3), r3.childLanes = Hc(e3, o3, n3), t3.memoizedState = Bc, Ac(null, r3)) : (So(t3), Wc(t3, a3));
    }
    var s3 = e3.memoizedState;
    if (s3 !== null) {
      var c3 = s3.dehydrated;
      if (c3 !== null) return qc(e3, t3, a3, o3, r3, c3, s3, n3);
    }
    return i3 ? (To(), i3 = r3.fallback, a3 = t3.mode, s3 = e3.child, c3 = s3.sibling, r3 = Di2(s3, { mode: `hidden`, children: r3.children }), r3.subtreeFlags = s3.subtreeFlags & 1206910976, c3 === null ? (i3 = Ai2(i3, a3, n3, null), i3.flags |= 2) : i3 = Di2(c3, i3), i3.return = t3, r3.return = t3, r3.sibling = i3, t3.child = r3, Ac(null, r3), r3 = t3.child, i3 = e3.child.memoizedState, i3 === null ? i3 = Vc(n3) : (a3 = i3.cachePool, a3 === null ? a3 = La() : (s3 = ba._currentValue, a3 = a3.parent === s3 ? a3 : { parent: s3, pool: s3 }), i3 = { baseLanes: i3.baseLanes | n3, cachePool: a3 }), r3.memoizedState = i3, r3.childLanes = Hc(e3, o3, n3), t3.memoizedState = Bc, Ac(e3.child, r3)) : (So(t3), n3 = e3.child, e3 = n3.sibling, n3 = Di2(n3, { mode: `visible`, children: r3.children }), n3.return = t3, n3.sibling = null, e3 !== null && (o3 = t3.deletions, o3 === null ? (t3.deletions = [e3], t3.flags |= 16) : o3.push(e3)), t3.child = n3, t3.memoizedState = null, n3);
  }
  function Wc(e3, t3) {
    return t3 = Gc({ mode: `visible`, children: t3 }, e3.mode), t3.return = e3, e3.child = t3;
  }
  function Gc(e3, t3) {
    return e3 = Ei2(22, e3, null, t3), e3.lanes = 0, e3;
  }
  function Kc(e3, t3, n3) {
    return eo(t3, e3.child, null, n3), e3 = Wc(t3, t3.pendingProps.children), e3.flags |= 2, t3.memoizedState = null, e3;
  }
  function qc(e3, t3, n3, r3, a3, o3, s3, c3) {
    if (n3) return t3.flags & 256 ? (So(t3), t3.flags &= -257, Kc(e3, t3, c3)) : t3.memoizedState === null ? (To(), o3 = a3.fallback, s3 = t3.mode, a3 = Gc({ mode: `visible`, children: a3.children }, s3), o3 = Ai2(o3, s3, c3, null), o3.flags |= 2, a3.return = t3, o3.return = t3, a3.sibling = o3, t3.child = a3, eo(t3, e3.child, null, c3), a3 = t3.child, a3.memoizedState = Vc(c3), a3.childLanes = Hc(e3, r3, c3), t3.memoizedState = Bc, Ac(null, a3)) : (To(), t3.child = e3.child, t3.flags |= 128, null);
    if (So(t3), sm(o3)) {
      if (r3 = o3.nextSibling && o3.nextSibling.dataset, r3) var l3 = r3.dgst;
      return r3 = l3, r3 !== `` && (a3 = Error(i2(419)), a3.stack = ``, a3.digest = r3, Z2({ value: a3, source: null, stack: null })), Kc(e3, t3, c3);
    }
    if (wc || da2(e3, t3, c3, false), r3 = (c3 & e3.childLanes) !== 0, wc || r3) {
      if (ho.current !== null) return Kc(e3, t3, c3);
      if (r3 = Ju, r3 !== null && (a3 = pt2(r3, c3), a3 !== 0 && a3 !== s3.retryLane)) throw s3.retryLane = a3, xi2(e3, a3), jd(r3, e3, a3), Cc;
      return om(o3) || Ud(), Kc(e3, t3, c3);
    }
    return om(o3) ? (t3.flags |= 192, t3.child = e3.child, null) : (e3 = s3.treeContext, Ji2 = lm(o3.nextSibling), Y2 = t3, X2 = true, Yi2 = null, Xi2 = false, e3 !== null && qi2(t3, e3), t3 = Wc(t3, a3.children), t3.flags |= 134221824, t3);
  }
  function Jc(e3, t3, n3) {
    e3.lanes |= t3;
    var r3 = e3.alternate;
    r3 !== null && (r3.lanes |= t3), la2(e3.return, t3, n3);
  }
  function Yc(e3) {
    for (var t3 = null; e3 !== null; ) {
      var n3 = e3.alternate;
      n3 !== null && Ao(n3) === null && (t3 = e3), e3 = e3.sibling;
    }
    return t3;
  }
  function Xc(e3, t3, n3, r3, i3, a3) {
    var o3 = e3.memoizedState;
    o3 === null ? e3.memoizedState = { isBackwards: t3, rendering: null, renderingStartTime: 0, last: r3, tail: n3, tailMode: i3, treeForkCount: a3 } : (o3.isBackwards = t3, o3.rendering = null, o3.renderingStartTime = 0, o3.last = r3, o3.tail = n3, o3.tailMode = i3, o3.treeForkCount = a3);
  }
  function Zc(e3) {
    var t3 = e3.child;
    for (e3.child = null; t3 !== null; ) {
      var n3 = t3.sibling;
      t3.sibling = e3.child, e3.child = t3, t3 = n3;
    }
  }
  function Qc(e3, t3, n3) {
    var r3 = t3.pendingProps, i3 = r3.revealOrder, a3 = r3.tail;
    r3 = r3.children;
    var o3 = Do.current;
    if (t3.flags & 128) return Oo(t3, o3), null;
    var s3 = !!(o3 & 2);
    if (s3 ? (o3 = o3 & 1 | 2, t3.flags |= 128) : o3 &= 1, Oo(t3, o3), i3 === `backwards` && e3 !== null ? (Zc(e3), Tc(e3, t3, r3, n3), Zc(e3)) : Tc(e3, t3, r3, n3), r3 = X2 ? zi2 : 0, !s3 && e3 !== null && e3.flags & 128) e: for (e3 = t3.child; e3 !== null; ) {
      if (e3.tag === 13) e3.memoizedState !== null && Jc(e3, n3, t3);
      else if (e3.tag === 19) Jc(e3, n3, t3);
      else if (e3.child !== null) {
        e3.child.return = e3, e3 = e3.child;
        continue;
      }
      if (e3 === t3) break;
      for (; e3.sibling === null; ) {
        if (e3.return === null || e3.return === t3) break e;
        e3 = e3.return;
      }
      e3.sibling.return = e3.return, e3 = e3.sibling;
    }
    switch (i3) {
      case `backwards`:
        n3 = Yc(t3.child), n3 === null ? (i3 = t3.child, t3.child = null) : (i3 = n3.sibling, n3.sibling = null, Zc(t3)), Xc(t3, true, i3, null, a3, r3);
        break;
      case `unstable_legacy-backwards`:
        for (n3 = null, i3 = t3.child, t3.child = null; i3 !== null; ) {
          if (e3 = i3.alternate, e3 !== null && Ao(e3) === null) {
            t3.child = i3;
            break;
          }
          e3 = i3.sibling, i3.sibling = n3, n3 = i3, i3 = e3;
        }
        Xc(t3, true, n3, null, a3, r3);
        break;
      case `together`:
        Xc(t3, false, null, null, void 0, r3);
        break;
      case `independent`:
        t3.memoizedState = null;
        break;
      default:
        n3 = Yc(t3.child), n3 === null ? (i3 = t3.child, t3.child = null) : (i3 = n3.sibling, n3.sibling = null), Xc(t3, false, i3, n3, a3, r3);
    }
    return t3.child;
  }
  function $c(e3, t3, n3) {
    var r3 = t3.pendingProps;
    return sa2(t3, t3.type, r3.value), Tc(e3, t3, r3.children, n3), t3.child;
  }
  function el(e3, t3, n3) {
    if (e3 !== null && (t3.dependencies = e3.dependencies), rd |= t3.lanes, (n3 & t3.childLanes) === 0) {
      if (e3 !== null) {
        if (da2(e3, t3, n3, false), (n3 & t3.childLanes) === 0) return null;
      } else return null;
    }
    if (e3 !== null && t3.child !== e3.child) throw Error(i2(153));
    if (t3.child !== null) {
      for (e3 = t3.child, n3 = Di2(e3, e3.pendingProps), t3.child = n3, n3.return = t3; e3.sibling !== null; ) e3 = e3.sibling, n3 = n3.sibling = Di2(e3, e3.pendingProps), n3.return = t3;
      n3.sibling = null;
    }
    return t3.child;
  }
  function tl(e3, t3) {
    return (e3.lanes & t3) !== 0 || (e3 = e3.dependencies, !!(e3 !== null && fa2(e3)));
  }
  function nl(e3, t3, n3) {
    switch (t3.tag) {
      case 3:
        we2(t3, t3.stateNode.containerInfo), sa2(t3, ba, e3.memoizedState.cache), na2();
        break;
      case 27:
      case 5:
        Ee2(t3);
        break;
      case 4:
        we2(t3, t3.stateNode.containerInfo);
        break;
      case 10:
        sa2(t3, t3.type, t3.memoizedProps.value);
        break;
      case 31:
        if (t3.memoizedState !== null) return t3.flags |= 128, Co(t3), null;
        break;
      case 13:
        var r3 = t3.memoizedState;
        if (r3 !== null) {
          if (r3.dehydrated !== null) return So(t3), t3.flags |= 128, null;
          r3 = da2(e3, t3, n3, false);
          var i3 = t3.child.childLanes;
          return r3 || (n3 & i3) !== 0 ? Uc(e3, t3, n3) : (So(t3), e3 = el(e3, t3, n3), e3 === null ? null : e3.sibling);
        }
        So(t3);
        break;
      case 19:
        if (t3.flags & 128) return Qc(e3, t3, n3);
        if (i3 = !!(e3.flags & 128), r3 = (n3 & t3.childLanes) !== 0, r3 ||= (da2(e3, t3, n3, false), (n3 & t3.childLanes) !== 0), i3) {
          if (r3) return Qc(e3, t3, n3);
          t3.flags |= 128;
        }
        if (i3 = t3.memoizedState, i3 !== null && (i3.rendering = null, i3.tail = null, i3.lastEffect = null), Oo(t3, Do.current), r3) break;
        return null;
      case 22:
        return t3.lanes = 0, kc(e3, t3, n3, t3.pendingProps);
      case 24:
        sa2(t3, ba, e3.memoizedState.cache);
    }
    return el(e3, t3, n3);
  }
  function rl(e3, t3, n3) {
    if (e3 !== null) {
      if (e3.memoizedProps !== t3.pendingProps) wc = true;
      else {
        if (!tl(e3, n3) && !(t3.flags & 128)) return wc = false, nl(e3, t3, n3);
        wc = !!(e3.flags & 131072);
      }
    } else wc = false, X2 && t3.flags & 1048576 && J2(t3, zi2, t3.index);
    switch (t3.lanes = 0, t3.tag) {
      case 16:
        e: {
          var r3 = t3.pendingProps;
          if (e3 = Wa(t3.elementType), t3.type = e3, typeof e3 == `function`) K2(e3) ? (r3 = pc(e3, r3), t3.tag = 1, t3 = Rc(null, t3, e3, r3, n3)) : (t3.tag = 0, t3 = Ic(null, t3, e3, r3, n3));
          else {
            if (e3 != null) {
              var a3 = e3.$$typeof;
              if (a3 === te2) {
                t3.tag = 11, t3 = Ec(null, t3, e3, r3, n3);
                break e;
              }
              if (a3 === re2) {
                t3.tag = 14, t3 = Dc(null, t3, e3, r3, n3);
                break e;
              }
              if (a3 === P2) {
                t3.tag = 10, t3.type = e3, t3 = $c(null, t3, n3);
                break e;
              }
            }
            throw t3 = de2(e3) || e3, Error(i2(306, t3, ``));
          }
        }
        return t3;
      case 0:
        return Ic(e3, t3, t3.type, t3.pendingProps, n3);
      case 1:
        return r3 = t3.type, a3 = pc(r3, t3.pendingProps), Rc(e3, t3, r3, a3, n3);
      case 3:
        e: {
          if (we2(t3, t3.stateNode.containerInfo), e3 === null) throw Error(i2(387));
          r3 = t3.pendingProps;
          var o3 = t3.memoizedState;
          a3 = o3.element, io(e3, t3), fo(t3, r3, null, n3);
          var s3 = t3.memoizedState;
          if (r3 = s3.cache, sa2(t3, ba, r3), r3 !== o3.cache && ua2(t3, [ba], n3, true), uo(), r3 = s3.element, o3.isDehydrated) {
            if (o3 = { element: r3, isDehydrated: false, cache: s3.cache }, t3.updateQueue.baseState = o3, t3.memoizedState = o3, t3.flags & 256) {
              t3 = zc(e3, t3, r3, n3);
              break e;
            }
            if (r3 !== a3) {
              a3 = Fi2(Error(i2(424)), t3), Z2(a3), t3 = zc(e3, t3, r3, n3);
              break e;
            }
            for (e3 = t3.stateNode.containerInfo, e3 = e3.nodeType === 9 ? e3.body : e3.nodeName === `HTML` ? e3.ownerDocument.body : e3, Ji2 = lm(e3.firstChild), Y2 = t3, X2 = true, Yi2 = null, Xi2 = true, n3 = to(t3, null, r3, n3), t3.child = n3; n3; ) n3.flags = n3.flags & -3 | 134221824, n3 = n3.sibling;
          } else {
            if (na2(), r3 === a3) {
              t3 = el(e3, t3, n3);
              break e;
            }
            Tc(e3, t3, r3, n3);
          }
          t3 = t3.child;
        }
        return t3;
      case 26:
        return Fc(e3, t3), e3 === null ? (n3 = Nm(t3.type, null, t3.pendingProps, null)) ? t3.memoizedState = n3 : X2 || (t3.stateNode = fp(t3.type, t3.pendingProps, Se2.current, t3)) : t3.memoizedState = Nm(t3.type, e3.memoizedProps, t3.pendingProps, e3.memoizedState), null;
      case 27:
        return Ee2(t3), e3 === null && X2 && (r3 = t3.stateNode = hm(t3.type, t3.pendingProps, Se2.current), Y2 = t3, Xi2 = true, a3 = Ji2, Sp(t3.type) ? (um = a3, Ji2 = lm(r3.firstChild)) : Ji2 = a3), Tc(e3, t3, t3.pendingProps.children, n3), Fc(e3, t3), e3 === null && (t3.flags |= 4194304), t3.child;
      case 5:
        return e3 === null && X2 && ((a3 = r3 = Ji2) && (r3 = rm(r3, t3.type, t3.pendingProps, Xi2), r3 === null ? a3 = false : (t3.stateNode = r3, Y2 = t3, Ji2 = lm(r3.firstChild), Xi2 = false, a3 = true)), a3 || Qi2(t3)), Ee2(t3), a3 = t3.type, o3 = t3.pendingProps, s3 = e3 === null ? null : e3.memoizedProps, r3 = o3.children, pp(a3, o3) ? r3 = null : s3 !== null && pp(a3, s3) && (t3.flags |= 32), t3.memoizedState !== null && (a3 = Uo(e3, t3, Ko, null, null, n3), sh._currentValue = a3), Fc(e3, t3), Tc(e3, t3, r3, n3), t3.child;
      case 6:
        return e3 === null && X2 && ((e3 = n3 = Ji2) && (n3 = im(n3, t3.pendingProps, Xi2), n3 === null ? e3 = false : (t3.stateNode = n3, Y2 = t3, Ji2 = null, e3 = true)), e3 || Qi2(t3)), null;
      case 13:
        return Uc(e3, t3, n3);
      case 4:
        return we2(t3, t3.stateNode.containerInfo), r3 = t3.pendingProps, e3 === null ? t3.child = eo(t3, null, r3, n3) : Tc(e3, t3, r3, n3), t3.child;
      case 11:
        return Ec(e3, t3, t3.type, t3.pendingProps, n3);
      case 7:
        return r3 = t3.pendingProps, Fc(e3, t3), Tc(e3, t3, r3, n3), t3.child;
      case 8:
      case 12:
        return Tc(e3, t3, t3.pendingProps.children, n3), t3.child;
      case 10:
        return $c(e3, t3, n3);
      case 9:
        return a3 = t3.type._context, r3 = t3.pendingProps.children, pa2(t3), a3 = ma(a3), r3 = r3(a3), t3.flags |= 1, Tc(e3, t3, r3, n3), t3.child;
      case 14:
        return Dc(e3, t3, t3.type, t3.pendingProps, n3);
      case 15:
        return Oc(e3, t3, t3.type, t3.pendingProps, n3);
      case 19:
        return Qc(e3, t3, n3);
      case 31:
        return Pc(e3, t3, n3);
      case 22:
        return kc(e3, t3, n3, t3.pendingProps);
      case 24:
        return pa2(t3), r3 = ma(ba), e3 === null ? (a3 = Fa(), a3 === null && (a3 = Ju, o3 = xa(), a3.pooledCache = o3, o3.refCount++, o3 !== null && (a3.pooledCacheLanes |= n3), a3 = o3), t3.memoizedState = { parent: r3, cache: a3 }, ro(t3), sa2(t3, ba, a3)) : ((e3.lanes & n3) !== 0 && (io(e3, t3), fo(t3, null, null, n3), uo()), a3 = e3.memoizedState, o3 = t3.memoizedState, a3.parent === r3 ? (r3 = o3.cache, sa2(t3, ba, r3), r3 !== a3.cache && ua2(t3, [ba], n3, true)) : (a3 = { parent: r3, cache: r3 }, t3.memoizedState = a3, t3.lanes === 0 && (t3.memoizedState = t3.updateQueue.baseState = a3), sa2(t3, ba, r3))), Tc(e3, t3, t3.pendingProps.children, n3), t3.child;
      case 30:
        return t3.stateNode === null && (t3.stateNode = { autoName: null, paired: null, clones: null, ref: null }), r3 = t3.pendingProps, r3.name != null && r3.name !== `auto` ? t3.flags |= e3 === null ? 18882560 : 18874368 : X2 && Gi2(t3), e3 !== null && e3.memoizedProps.name !== r3.name ? t3.flags |= 4194816 : Fc(e3, t3), Tc(e3, t3, r3.children, n3), t3.child;
      case 29:
        throw t3.pendingProps;
    }
    throw Error(i2(156, t3.tag));
  }
  function il(e3) {
    e3.flags |= 4;
  }
  function al(e3, t3, n3, r3, i3) {
    var a3;
    if ((a3 = !!(e3.mode & 32)) && (a3 = n3 === null ? Jm(t3, r3) : Jm(t3, r3) && (r3.src !== n3.src || r3.srcSet !== n3.srcSet)), a3) {
      if (e3.flags |= 16777216, (i3 & 335544128) === i3) {
        if (e3.stateNode.complete) e3.flags |= 8192;
        else if (Bd()) e3.flags |= 8192;
        else throw Ga = Va, za;
      }
    } else e3.flags &= -16777217;
  }
  function ol(e3, t3) {
    if (t3.type !== `stylesheet` || t3.state.loading & 4) e3.flags &= -16777217;
    else if (e3.flags |= 16777216, !Ym(t3)) {
      if (Bd()) e3.flags |= 8192;
      else throw Ga = Va, za;
    }
  }
  function sl(e3, t3) {
    t3 !== null && (e3.flags |= 4), e3.flags & 16384 && (t3 = e3.tag === 22 ? 536870912 : st2(), e3.lanes |= t3, sd |= t3);
  }
  function cl(e3, t3) {
    if (!X2) switch (e3.tailMode) {
      case `visible`:
        break;
      case `collapsed`:
        for (var n3 = e3.tail, r3 = null; n3 !== null; ) n3.alternate !== null && (r3 = n3), n3 = n3.sibling;
        r3 === null ? t3 || e3.tail === null ? e3.tail = null : e3.tail.sibling = null : r3.sibling = null;
        break;
      default:
        for (t3 = e3.tail, n3 = null; t3 !== null; ) t3.alternate !== null && (n3 = t3), t3 = t3.sibling;
        n3 === null ? e3.tail = null : n3.sibling = null;
    }
  }
  function ll(e3) {
    var t3 = e3.alternate !== null && e3.alternate.child === e3.child, n3 = 0, r3 = 0;
    if (t3) for (var i3 = e3.child; i3 !== null; ) n3 |= i3.lanes | i3.childLanes, r3 |= i3.subtreeFlags & 1206910976, r3 |= i3.flags & 1206910976, i3.return = e3, i3 = i3.sibling;
    else for (i3 = e3.child; i3 !== null; ) n3 |= i3.lanes | i3.childLanes, r3 |= i3.subtreeFlags, r3 |= i3.flags, i3.return = e3, i3 = i3.sibling;
    return e3.subtreeFlags |= r3, e3.childLanes = n3, t3;
  }
  function ul(e3, t3, n3) {
    var r3 = t3.pendingProps;
    switch (Ki2(t3), t3.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
      case 1:
        return ll(t3), null;
      case 3:
        return n3 = t3.stateNode, r3 = null, e3 !== null && (r3 = e3.memoizedState.cache), t3.memoizedState.cache !== r3 && (t3.flags |= 2048), ca2(ba), Te2(), n3.pendingContext && (n3.context = n3.pendingContext, n3.pendingContext = null), (e3 === null || e3.child === null) && (ta2(t3) ? il(t3) : e3 === null || e3.memoizedState.isDehydrated && !(t3.flags & 256) || (t3.flags |= 1024, ra2())), ll(t3), null;
      case 26:
        var a3 = t3.type, o3 = t3.memoizedState;
        return e3 === null ? (il(t3), o3 === null ? (ll(t3), al(t3, a3, null, r3, n3)) : (ll(t3), ol(t3, o3))) : o3 ? o3 === e3.memoizedState ? (ll(t3), t3.flags &= -16777217) : (il(t3), ll(t3), ol(t3, o3)) : (e3 = e3.memoizedProps, e3 !== r3 && il(t3), ll(t3), al(t3, a3, e3, r3, n3)), null;
      case 27:
        if (De2(t3), n3 = Se2.current, a3 = t3.type, e3 !== null && t3.stateNode != null) e3.memoizedProps !== r3 && il(t3);
        else {
          if (!r3) {
            if (t3.stateNode === null) throw Error(i2(166));
            return ll(t3), t3.subtreeFlags &= -33554433, null;
          }
          e3 = be2.current, ta2(t3) ? $i2(t3, e3) : (e3 = hm(a3, r3, n3), t3.stateNode = e3, il(t3));
        }
        return ll(t3), t3.subtreeFlags &= -33554433, null;
      case 5:
        if (De2(t3), a3 = t3.type, e3 !== null && t3.stateNode != null) e3.memoizedProps !== r3 && il(t3);
        else {
          if (!r3) {
            if (t3.stateNode === null) throw Error(i2(166));
            return ll(t3), t3.subtreeFlags &= -33554433, null;
          }
          if (o3 = be2.current, ta2(t3)) $i2(t3, o3);
          else {
            var s3 = lp(Se2.current);
            switch (o3) {
              case 1:
                o3 = s3.createElementNS(`http://www.w3.org/2000/svg`, a3);
                break;
              case 2:
                o3 = s3.createElementNS(`http://www.w3.org/1998/Math/MathML`, a3);
                break;
              default:
                switch (a3) {
                  case `svg`:
                    o3 = s3.createElementNS(`http://www.w3.org/2000/svg`, a3);
                    break;
                  case `math`:
                    o3 = s3.createElementNS(`http://www.w3.org/1998/Math/MathML`, a3);
                    break;
                  case `script`:
                    o3 = s3.createElement(`div`), o3.innerHTML = `<script><\/script>`, o3 = o3.removeChild(o3.firstChild);
                    break;
                  case `select`:
                    o3 = typeof r3.is == `string` ? s3.createElement(`select`, { is: r3.is }) : s3.createElement(`select`), r3.multiple ? o3.multiple = true : r3.size && (o3.size = r3.size);
                    break;
                  default:
                    o3 = typeof r3.is == `string` ? s3.createElement(a3, { is: r3.is }) : s3.createElement(a3);
                }
            }
            o3[yt2] = t3, o3[bt2] = r3;
            e: for (s3 = t3.child; s3 !== null; ) {
              if (s3.tag === 5 || s3.tag === 6) o3.appendChild(s3.stateNode);
              else if (s3.tag !== 4 && s3.tag !== 27 && s3.child !== null) {
                s3.child.return = s3, s3 = s3.child;
                continue;
              }
              if (s3 === t3) break;
              for (; s3.sibling === null; ) {
                if (s3.return === null || s3.return === t3) break e;
                s3 = s3.return;
              }
              s3.sibling.return = s3.return, s3 = s3.sibling;
            }
            switch (t3.stateNode = o3, np(o3, a3, r3), a3) {
              case `button`:
              case `input`:
              case `select`:
              case `textarea`:
                r3 = !!r3.autoFocus;
                break;
              case `img`:
                r3 = true;
                break;
              default:
                r3 = false;
            }
            r3 && il(t3);
          }
        }
        return ll(t3), t3.subtreeFlags &= -33554433, al(t3, t3.type, e3 === null ? null : e3.memoizedProps, t3.pendingProps, n3), null;
      case 6:
        if (e3 && t3.stateNode != null) e3.memoizedProps !== r3 && il(t3);
        else {
          if (typeof r3 != `string` && t3.stateNode === null) throw Error(i2(166));
          if (e3 = Se2.current, ta2(t3)) {
            if (e3 = t3.stateNode, n3 = t3.memoizedProps, r3 = null, a3 = Y2, a3 !== null) switch (a3.tag) {
              case 27:
              case 5:
                r3 = a3.memoizedProps;
            }
            e3[yt2] = t3, e3 = !!(e3.nodeValue === n3 || r3 !== null && true === r3.suppressHydrationWarning || $f(e3.nodeValue, n3)), e3 || Qi2(t3, true);
          } else e3 = lp(e3).createTextNode(r3), e3[yt2] = t3, t3.stateNode = e3;
        }
        return ll(t3), null;
      case 31:
        if (n3 = t3.memoizedState, e3 === null || e3.memoizedState !== null) {
          if (r3 = ta2(t3), n3 !== null) {
            if (e3 === null) {
              if (!r3) throw Error(i2(318));
              if (e3 = t3.memoizedState, e3 = e3 === null ? null : e3.dehydrated, !e3) throw Error(i2(557));
              e3[yt2] = t3;
            } else na2(), !(t3.flags & 128) && (t3.memoizedState = null), t3.flags |= 4;
            ll(t3), e3 = false;
          } else n3 = ra2(), e3 !== null && e3.memoizedState !== null && (e3.memoizedState.hydrationErrors = n3), e3 = true;
          if (!e3) return t3.flags & 256 ? (Eo(t3), t3) : (Eo(t3), null);
          if (t3.flags & 128) throw Error(i2(558));
        }
        return ll(t3), null;
      case 13:
        if (r3 = t3.memoizedState, e3 === null || e3.memoizedState !== null && e3.memoizedState.dehydrated !== null) {
          if (a3 = ta2(t3), r3 !== null && r3.dehydrated !== null) {
            if (e3 === null) {
              if (!a3) throw Error(i2(318));
              if (a3 = t3.memoizedState, a3 = a3 === null ? null : a3.dehydrated, !a3) throw Error(i2(317));
              a3[yt2] = t3;
            } else na2(), !(t3.flags & 128) && (t3.memoizedState = null), t3.flags |= 4;
            ll(t3), a3 = false;
          } else a3 = ra2(), e3 !== null && e3.memoizedState !== null && (e3.memoizedState.hydrationErrors = a3), a3 = true;
          if (!a3) return t3.flags & 256 ? (Eo(t3), t3) : (Eo(t3), null);
        }
        return Eo(t3), t3.flags & 128 ? (t3.lanes = n3, t3) : (n3 = r3 !== null, e3 = e3 !== null && e3.memoizedState !== null, n3 && (r3 = t3.child, a3 = null, r3.alternate !== null && r3.alternate.memoizedState !== null && r3.alternate.memoizedState.cachePool !== null && (a3 = r3.alternate.memoizedState.cachePool.pool), o3 = null, r3.memoizedState !== null && r3.memoizedState.cachePool !== null && (o3 = r3.memoizedState.cachePool.pool), o3 !== a3 && (r3.flags |= 2048)), n3 !== e3 && n3 && (t3.child.flags |= 8192), sl(t3, t3.updateQueue), ll(t3), null);
      case 4:
        return Te2(), e3 === null && Uf(t3.stateNode.containerInfo), t3.flags |= 67108864, ll(t3), null;
      case 10:
        return ca2(t3.type), ll(t3), null;
      case 19:
        if (ko(t3), r3 = t3.memoizedState, r3 === null) return ll(t3), null;
        if (a3 = !!(t3.flags & 128), o3 = r3.rendering, o3 === null) {
          if (a3) cl(r3, false);
          else {
            if (nd !== 0 || e3 !== null && e3.flags & 128) for (e3 = t3.child; e3 !== null; ) {
              if (o3 = Ao(e3), o3 !== null) {
                for (t3.flags |= 128, cl(r3, false), e3 = o3.updateQueue, t3.updateQueue = e3, sl(t3, e3), t3.subtreeFlags = 0, e3 = n3, n3 = t3.child; n3 !== null; ) Oi2(n3, e3), n3 = n3.sibling;
                return Oo(t3, Do.current & 1 | 2), X2 && Wi2(t3, r3.treeForkCount), t3.child;
              }
              e3 = e3.sibling;
            }
            r3.tail !== null && ze2() > pd && (t3.flags |= 128, a3 = true, cl(r3, false), t3.lanes = 4194304);
          }
        } else {
          if (!a3) {
            if (e3 = Ao(o3), e3 !== null) {
              if (t3.flags |= 128, a3 = true, e3 = e3.updateQueue, t3.updateQueue = e3, sl(t3, e3), cl(r3, true), r3.tail === null && r3.tailMode !== `collapsed` && r3.tailMode !== `visible` && !o3.alternate && !X2) return ll(t3), null;
            } else 2 * ze2() - r3.renderingStartTime > pd && n3 !== 536870912 && (t3.flags |= 128, a3 = true, cl(r3, false), t3.lanes = 4194304);
          }
          r3.isBackwards ? (o3.sibling = t3.child, t3.child = o3) : (e3 = r3.last, e3 === null ? t3.child = o3 : e3.sibling = o3, r3.last = o3);
        }
        if (r3.tail !== null) {
          e3 = r3.tail;
          e: {
            for (n3 = e3; n3 !== null; ) {
              if (n3.alternate !== null) {
                n3 = false;
                break e;
              }
              n3 = n3.sibling;
            }
            n3 = true;
          }
          return r3.rendering = e3, r3.tail = e3.sibling, r3.renderingStartTime = ze2(), e3.sibling = null, o3 = Do.current, o3 = a3 ? o3 & 1 | 2 : o3 & 1, r3.tailMode === `visible` || r3.tailMode === `collapsed` || !n3 || X2 ? Oo(t3, o3) : (n3 = o3, ye2(bo, t3), ye2(Do, n3), xo === null && (xo = t3)), X2 && Wi2(t3, r3.treeForkCount), e3;
        }
        return ll(t3), null;
      case 22:
      case 23:
        return Eo(t3), yo(), r3 = t3.memoizedState !== null, e3 === null ? r3 && (t3.flags |= 8192) : e3.memoizedState !== null !== r3 && (t3.flags |= 8192), r3 ? n3 & 536870912 && !(t3.flags & 128) && (ll(t3), t3.subtreeFlags & 6 && (t3.flags |= 8192)) : ll(t3), n3 = t3.updateQueue, n3 !== null && sl(t3, n3.retryQueue), n3 = null, e3 !== null && e3.memoizedState !== null && e3.memoizedState.cachePool !== null && (n3 = e3.memoizedState.cachePool.pool), r3 = null, t3.memoizedState !== null && t3.memoizedState.cachePool !== null && (r3 = t3.memoizedState.cachePool.pool), r3 !== n3 && (t3.flags |= 2048), e3 !== null && ve2(Pa), null;
      case 24:
        return n3 = null, e3 !== null && (n3 = e3.memoizedState.cache), t3.memoizedState.cache !== n3 && (t3.flags |= 2048), ca2(ba), ll(t3), null;
      case 25:
        return null;
      case 30:
        return t3.flags |= 33554432, ll(t3), null;
    }
    throw Error(i2(156, t3.tag));
  }
  function dl(e3, t3) {
    switch (Ki2(t3), t3.tag) {
      case 1:
        return e3 = t3.flags, e3 & 65536 ? (t3.flags = e3 & -65537 | 128, t3) : null;
      case 3:
        return ca2(ba), Te2(), e3 = t3.flags, e3 & 65536 && !(e3 & 128) ? (t3.flags = e3 & -65537 | 128, t3) : null;
      case 26:
      case 27:
      case 5:
        return De2(t3), null;
      case 31:
        if (t3.memoizedState !== null) {
          if (Eo(t3), t3.alternate === null) throw Error(i2(340));
          na2();
        }
        return e3 = t3.flags, e3 & 65536 ? (t3.flags = e3 & -65537 | 128, t3) : null;
      case 13:
        if (Eo(t3), e3 = t3.memoizedState, e3 !== null && e3.dehydrated !== null) {
          if (t3.alternate === null) throw Error(i2(340));
          na2();
        }
        return e3 = t3.flags, e3 & 65536 ? (t3.flags = e3 & -65537 | 128, t3) : null;
      case 19:
        return ko(t3), e3 = t3.flags, e3 & 65536 ? (t3.flags = e3 & -65537 | 128, e3 = t3.memoizedState, e3 !== null && (e3.rendering = null, e3.tail = null), t3.flags |= 4, t3) : null;
      case 4:
        return Te2(), null;
      case 10:
        return ca2(t3.type), null;
      case 22:
      case 23:
        return Eo(t3), yo(), e3 !== null && ve2(Pa), e3 = t3.flags, e3 & 65536 ? (t3.flags = e3 & -65537 | 128, t3) : null;
      case 24:
        return ca2(ba), null;
      default:
        return null;
    }
  }
  function fl(e3, t3) {
    switch (Ki2(t3), t3.tag) {
      case 3:
        ca2(ba), Te2();
        break;
      case 26:
      case 27:
      case 5:
        De2(t3);
        break;
      case 4:
        Te2();
        break;
      case 31:
        t3.memoizedState !== null && Eo(t3);
        break;
      case 13:
        Eo(t3);
        break;
      case 19:
        ko(t3);
        break;
      case 10:
        ca2(t3.type);
        break;
      case 22:
      case 23:
        Eo(t3), yo(), e3 !== null && ve2(Pa);
        break;
      case 24:
        ca2(ba);
    }
  }
  function pl(e3, t3) {
    try {
      var n3 = t3.updateQueue, r3 = n3 === null ? null : n3.lastEffect;
      if (r3 !== null) {
        var i3 = r3.next;
        n3 = i3;
        do {
          if ((n3.tag & e3) === e3) {
            r3 = void 0;
            var a3 = n3.create, o3 = n3.inst;
            r3 = a3(), o3.destroy = r3;
          }
          n3 = n3.next;
        } while (n3 !== i3);
      }
    } catch (e4) {
      df(t3, t3.return, e4);
    }
  }
  function ml(e3, t3, n3) {
    try {
      var r3 = t3.updateQueue, i3 = r3 === null ? null : r3.lastEffect;
      if (i3 !== null) {
        var a3 = i3.next;
        r3 = a3;
        do {
          if ((r3.tag & e3) === e3) {
            var o3 = r3.inst, s3 = o3.destroy;
            if (s3 !== void 0) {
              o3.destroy = void 0, i3 = t3;
              var c3 = n3, l3 = s3;
              try {
                l3();
              } catch (e4) {
                df(i3, c3, e4);
              }
            }
          }
          r3 = r3.next;
        } while (r3 !== a3);
      }
    } catch (e4) {
      df(t3, t3.return, e4);
    }
  }
  function hl(e3) {
    var t3 = e3.updateQueue;
    if (t3 !== null) {
      var n3 = e3.stateNode;
      try {
        mo(t3, n3);
      } catch (t4) {
        df(e3, e3.return, t4);
      }
    }
  }
  function gl(e3, t3, n3) {
    n3.props = pc(e3.type, e3.memoizedProps), n3.state = e3.memoizedState;
    try {
      n3.componentWillUnmount();
    } catch (n4) {
      df(e3, t3, n4);
    }
  }
  function _l(e3, t3) {
    try {
      var n3 = e3.ref;
      if (n3 !== null) {
        switch (e3.tag) {
          case 26:
          case 27:
          case 5:
            var r3 = e3.stateNode;
            break;
          case 30:
            var i3 = e3.stateNode, a3 = fi2(e3.memoizedProps, i3);
            (i3.ref === null || i3.ref.name !== a3) && (i3.ref = Pp(a3)), r3 = i3.ref;
            break;
          case 7:
            if (e3.stateNode === null) {
              var o3 = new Fp(e3);
              h2(e3.child, false, Qp, o3, void 0, void 0), e3.stateNode = o3;
            }
            r3 = e3.stateNode;
            break;
          default:
            r3 = e3.stateNode;
        }
        typeof n3 == `function` ? e3.refCleanup = n3(r3) : n3.current = r3;
      }
    } catch (n4) {
      df(e3, t3, n4);
    }
  }
  function vl(e3, t3) {
    var n3 = e3.ref, r3 = e3.refCleanup;
    if (n3 !== null) {
      if (typeof r3 == `function`) try {
        r3();
      } catch (n4) {
        df(e3, t3, n4);
      } finally {
        e3.refCleanup = null, e3 = e3.alternate, e3 != null && (e3.refCleanup = null);
      }
      else if (typeof n3 == `function`) try {
        n3(null);
      } catch (n4) {
        df(e3, t3, n4);
      }
      else n3.current = null;
    }
  }
  function yl(e3, t3) {
    if ((e3.tag === 5 || e3.tag === 27 || e3.tag === 6) && e3.alternate === null && t3 !== null) for (var n3 = 0; n3 < t3.length; n3++) em(e3.stateNode, t3[n3]);
  }
  function bl(e3) {
    for (var t3 = e3.return; t3 !== null && (Cl(t3) && em(e3.stateNode, t3.stateNode), !Sl(t3)); ) t3 = t3.return;
  }
  function xl(e3) {
    for (var t3 = e3.return; t3 !== null && (Cl(t3) && tm(e3.stateNode, t3.stateNode), !Sl(t3)); ) t3 = t3.return;
  }
  function Sl(e3) {
    return e3.tag === 5 || e3.tag === 3 || e3.tag === 27;
  }
  function Cl(e3) {
    return e3 && e3.tag === 7 && e3.stateNode !== null;
  }
  function wl(e3) {
    var t3 = e3.type, n3 = e3.memoizedProps, r3 = e3.stateNode;
    try {
      switch (t3) {
        case `button`:
        case `input`:
        case `select`:
        case `textarea`:
          n3.autoFocus && r3.focus();
          break;
        case `img`:
          n3.src ? r3.src = n3.src : n3.srcSet && (r3.srcset = n3.srcSet);
      }
    } catch (t4) {
      df(e3, e3.return, t4);
    }
  }
  function Tl(e3, t3, n3) {
    try {
      var r3 = e3.stateNode;
      ip(r3, e3.type, n3, t3), r3[bt2] = t3;
    } catch (t4) {
      df(e3, e3.return, t4);
    }
  }
  function El(e3) {
    return e3.tag === 5 || e3.tag === 3 || e3.tag === 26 || e3.tag === 27 && Sp(e3.type) || e3.tag === 4;
  }
  function Dl(e3) {
    e: for (; ; ) {
      for (; e3.sibling === null; ) {
        if (e3.return === null || El(e3.return)) return null;
        e3 = e3.return;
      }
      for (e3.sibling.return = e3.return, e3 = e3.sibling; e3.tag !== 5 && e3.tag !== 6 && e3.tag !== 18; ) {
        if (e3.tag === 27 && Sp(e3.type) || e3.flags & 2 || e3.child === null || e3.tag === 4) continue e;
        e3.child.return = e3, e3 = e3.child;
      }
      if (!(e3.flags & 2)) return e3.stateNode;
    }
  }
  function Ol(e3, t3, n3, r3) {
    var i3 = e3.tag;
    if (i3 === 5 || i3 === 6) i3 = e3.stateNode, t3 ? (n3.nodeType === 9 ? n3.body : n3.nodeName === `HTML` ? n3.ownerDocument.body : n3).insertBefore(i3, t3) : (t3 = n3.nodeType === 9 ? n3.body : n3.nodeName === `HTML` ? n3.ownerDocument.body : n3, t3.appendChild(i3), n3 = n3._reactRootContainer, n3 != null || t3.onclick !== null || (t3.onclick = gn2)), yl(e3, r3), Ut2 = true;
    else if (i3 !== 4 && (i3 === 27 && (yl(e3, r3), r3 = null, Sp(e3.type) && (n3 = e3.stateNode, t3 = null)), e3 = e3.child, e3 !== null)) for (Ol(e3, t3, n3, r3), e3 = e3.sibling; e3 !== null; ) Ol(e3, t3, n3, r3), e3 = e3.sibling;
  }
  function kl(e3, t3, n3, r3) {
    var i3 = e3.tag;
    if (i3 === 5 || i3 === 6) i3 = e3.stateNode, t3 ? n3.insertBefore(i3, t3) : n3.appendChild(i3), yl(e3, r3), Ut2 = true;
    else if (i3 !== 4 && (i3 === 27 && (yl(e3, r3), r3 = null, Sp(e3.type) && (n3 = e3.stateNode)), e3 = e3.child, e3 !== null)) for (kl(e3, t3, n3, r3), e3 = e3.sibling; e3 !== null; ) kl(e3, t3, n3, r3), e3 = e3.sibling;
  }
  function Al(e3) {
    var t3 = e3.stateNode, n3 = e3.memoizedProps;
    try {
      for (var r3 = e3.type, i3 = t3.attributes; i3.length; ) t3.removeAttributeNode(i3[0]);
      np(t3, r3, n3), t3[yt2] = e3, t3[bt2] = n3;
    } catch (t4) {
      df(e3, e3.return, t4);
    }
  }
  var jl = false, Ml = null;
  function Nl(e3) {
    (e3.tag === 30 || e3.subtreeFlags & 33554432) && (jl = true);
  }
  var Pl = null;
  function Fl() {
    var e3 = Pl;
    return Pl = null, e3;
  }
  var Il = 0;
  function Ll(e3, t3, n3, r3, i3) {
    return Il = 0, Rl(e3.child, t3, n3, r3, i3);
  }
  function Rl(e3, t3, n3, r3, i3) {
    for (var a3 = false; e3 !== null; ) {
      if (e3.tag === 5) {
        var o3 = e3.stateNode;
        if (r3 !== null) {
          var s3 = Op(o3);
          r3.push(s3), s3.view && (a3 = true);
        } else a3 || Op(o3).view && (a3 = true);
        jl = true, Tp(o3, Il === 0 ? t3 : t3 + `_` + Il, n3), Il++;
      } else e3.tag === 22 && e3.memoizedState !== null || e3.tag === 30 && i3 || Rl(e3.child, t3, n3, r3, i3) && (a3 = true);
      e3 = e3.sibling;
    }
    return a3;
  }
  function zl(e3, t3) {
    for (; e3 !== null; ) e3.tag === 5 ? Ep(e3.stateNode, e3.memoizedProps) : e3.tag === 22 && e3.memoizedState !== null || e3.tag === 30 && t3 || zl(e3.child, t3), e3 = e3.sibling;
  }
  function Bl(e3) {
    if (e3.subtreeFlags & 18874368) for (e3 = e3.child; e3 !== null; ) {
      if ((e3.tag !== 22 || e3.memoizedState === null) && (Bl(e3), e3.tag === 30 && e3.flags & 18874368 && e3.stateNode.paired)) {
        var t3 = e3.memoizedProps;
        if (t3.name == null || t3.name === `auto`) throw Error(i2(544));
        var n3 = t3.name;
        t3 = G2(t3.default, t3.share), t3 !== `none` && (Ll(e3, n3, t3, null, false) || zl(e3.child, false));
      }
      e3 = e3.sibling;
    }
  }
  function Vl(e3, t3) {
    if (e3.tag === 30) {
      var n3 = e3.stateNode, r3 = e3.memoizedProps, i3 = fi2(r3, n3), a3 = G2(r3.default, n3.paired ? r3.share : r3.enter);
      a3 === `none` ? Bl(e3) : Ll(e3, i3, a3, null, false) ? (Bl(e3), n3.paired || t3 || Ad(e3, r3.onEnter)) : zl(e3.child, false);
    } else if (e3.subtreeFlags & 33554432) for (e3 = e3.child; e3 !== null; ) Vl(e3, t3), e3 = e3.sibling;
    else Bl(e3);
  }
  function Hl(e3) {
    if (Ml !== null && Ml.size !== 0) {
      var t3 = Ml;
      if (e3.subtreeFlags & 18874368) for (e3 = e3.child; e3 !== null; ) {
        if (e3.tag !== 22 || e3.memoizedState === null) {
          if (e3.tag === 30 && e3.flags & 18874368) {
            var n3 = e3.memoizedProps, r3 = n3.name;
            if (r3 != null && r3 !== `auto`) {
              var i3 = t3.get(r3);
              if (i3 !== void 0) {
                var a3 = G2(n3.default, n3.share);
                if (a3 !== `none` && (Ll(e3, r3, a3, null, false) ? (a3 = e3.stateNode, i3.paired = a3, a3.paired = i3, Ad(e3, n3.onShare)) : zl(e3.child, false)), t3.delete(r3), t3.size === 0) break;
              }
            }
          }
          Hl(e3);
        }
        e3 = e3.sibling;
      }
    }
  }
  function Ul(e3) {
    if (e3.tag === 30) {
      var t3 = e3.memoizedProps, n3 = fi2(t3, e3.stateNode), r3 = Ml === null ? void 0 : Ml.get(n3), i3 = G2(t3.default, r3 === void 0 ? t3.exit : t3.share);
      i3 !== `none` && (Ll(e3, n3, i3, null, false) ? r3 === void 0 ? Ad(e3, t3.onExit) : (i3 = e3.stateNode, r3.paired = i3, i3.paired = r3, Ml.delete(n3), Ad(e3, t3.onShare)) : zl(e3.child, false)), Ml !== null && Hl(e3);
    } else if (e3.subtreeFlags & 33554432) for (e3 = e3.child; e3 !== null; ) Ul(e3), e3 = e3.sibling;
    else Ml !== null && Hl(e3);
  }
  function Wl(e3) {
    for (e3 = e3.child; e3 !== null; ) {
      if (e3.tag === 30) {
        var t3 = e3.memoizedProps, n3 = fi2(t3, e3.stateNode);
        t3 = G2(t3.default, t3.update), e3.flags &= -5, t3 !== `none` && Ll(e3, n3, t3, e3.memoizedState = [], false);
      } else e3.subtreeFlags & 33554432 && Wl(e3);
      e3 = e3.sibling;
    }
  }
  function Gl(e3) {
    if (e3.subtreeFlags & 18874368) for (e3 = e3.child; e3 !== null; ) {
      if (e3.tag !== 22 || e3.memoizedState === null) {
        if (e3.tag === 30 && e3.flags & 18874368) {
          var t3 = e3.stateNode;
          t3.paired !== null && (t3.paired = null, zl(e3.child, false));
        }
        Gl(e3);
      }
      e3 = e3.sibling;
    }
  }
  function Kl(e3) {
    if (e3.tag === 30) e3.stateNode.paired = null, zl(e3.child, false), Gl(e3);
    else if (e3.subtreeFlags & 33554432) for (e3 = e3.child; e3 !== null; ) Kl(e3), e3 = e3.sibling;
    else Gl(e3);
  }
  function ql(e3) {
    for (e3 = e3.child; e3 !== null; ) e3.tag === 30 ? zl(e3.child, false) : e3.subtreeFlags & 33554432 && ql(e3), e3 = e3.sibling;
  }
  function Jl(e3, t3, n3, r3, i3, a3, o3) {
    for (var s3 = false; t3 !== null; ) {
      if (t3.tag === 5) {
        var c3 = t3.stateNode;
        if (a3 !== null && Il < a3.length) {
          var l3 = a3[Il], u2 = Op(c3);
          (l3.view || u2.view) && (s3 = true);
          var d3;
          if (d3 = !(e3.flags & 4)) {
            if (u2.clip) d3 = true;
            else {
              d3 = l3.rect;
              var f2 = u2.rect;
              d3 = d3.y !== f2.y || d3.x !== f2.x || d3.height !== f2.height || d3.width !== f2.width;
            }
          }
          d3 && (e3.flags |= 4), u2.abs ? u2 = !l3.abs : (l3 = l3.rect, u2 = u2.rect, u2 = l3.height !== u2.height || l3.width !== u2.width), u2 && (e3.flags |= 32);
        } else e3.flags |= 32;
        e3.flags & 4 && Tp(c3, Il === 0 ? n3 : n3 + `_` + Il, i3), s3 && e3.flags & 4 || (Pl === null && (Pl = []), Pl.push(c3, Il === 0 ? r3 : r3 + `_` + Il, t3.memoizedProps)), Il++;
      } else (t3.tag !== 22 || t3.memoizedState === null) && (t3.tag === 30 && o3 ? e3.flags |= t3.flags & 32 : Jl(e3, t3.child, n3, r3, i3, a3, o3) && (s3 = true));
      t3 = t3.sibling;
    }
    return s3;
  }
  function Yl(e3, t3) {
    for (e3 = e3.child; e3 !== null; ) {
      if (e3.tag === 30) {
        var n3 = e3.memoizedProps, r3 = e3.stateNode, i3 = fi2(n3, r3), a3 = G2(n3.default, n3.update);
        if (t3) {
          r3 = r3.clones;
          var o3 = r3 === null ? null : r3.map(kp);
        } else o3 = e3.memoizedState, e3.memoizedState = null;
        r3 = e3;
        var s3 = e3.child;
        Il = 0, i3 = Jl(r3, s3, i3, i3, a3, o3, false), e3.flags & 4 && i3 && (t3 || Ad(e3, n3.onUpdate));
      } else e3.subtreeFlags & 33554432 && Yl(e3, t3);
      e3 = e3.sibling;
    }
  }
  var Xl = false, Zl = false, Ql = false, $l = false, eu = typeof WeakSet == `function` ? WeakSet : Set, tu = null, nu = false, ru = false, iu = false, au = false;
  function ou(e3, t3, n3) {
    if (e3 = e3.containerInfo, sp = gh, e3 = Wr2(e3), U2(e3)) {
      if (`selectionStart` in e3) var r3 = { start: e3.selectionStart, end: e3.selectionEnd };
      else e: {
        r3 = (r3 = e3.ownerDocument) && r3.defaultView || window;
        var i3 = r3.getSelection && r3.getSelection();
        if (i3 && i3.rangeCount !== 0) {
          r3 = i3.anchorNode;
          var a3 = i3.anchorOffset, o3 = i3.focusNode;
          i3 = i3.focusOffset;
          try {
            r3.nodeType, o3.nodeType;
          } catch {
            r3 = null;
            break e;
          }
          var s3 = 0, c3 = -1, l3 = -1, u2 = 0, d3 = 0, f2 = e3, p3 = null;
          t: for (; ; ) {
            for (var m2; f2 !== r3 || a3 !== 0 && f2.nodeType !== 3 || (c3 = s3 + a3), f2 !== o3 || i3 !== 0 && f2.nodeType !== 3 || (l3 = s3 + i3), f2.nodeType === 3 && (s3 += f2.nodeValue.length), (m2 = f2.firstChild) !== null; ) p3 = f2, f2 = m2;
            for (; ; ) {
              if (f2 === e3) break t;
              if (p3 === r3 && ++u2 === a3 && (c3 = s3), p3 === o3 && ++d3 === i3 && (l3 = s3), (m2 = f2.nextSibling) !== null) break;
              f2 = p3, p3 = f2.parentNode;
            }
            f2 = m2;
          }
          r3 = c3 === -1 || l3 === -1 ? null : { start: c3, end: l3 };
        } else r3 = null;
      }
      r3 ||= { start: 0, end: 0 };
    } else r3 = null;
    for (cp = { focusedElem: e3, selectionRange: r3 }, gh = false, n3 = (n3 & 335544064) === n3, tu = t3, t3 = n3 ? 9270 : 1024; tu !== null; ) {
      if (e3 = tu, n3 && (r3 = e3.deletions, r3 !== null)) for (a3 = 0; a3 < r3.length; a3++) n3 && Ul(r3[a3]);
      if (e3.alternate === null && e3.flags & 2) n3 && Nl(e3), su(n3);
      else {
        if (e3.tag === 22) {
          if (r3 = e3.alternate, e3.memoizedState !== null) {
            r3 !== null && r3.memoizedState === null && n3 && Ul(r3), su(n3);
            continue;
          }
          if (r3 !== null && r3.memoizedState !== null) {
            n3 && Nl(e3), su(n3);
            continue;
          }
        }
        r3 = e3.child, (e3.subtreeFlags & t3) !== 0 && r3 !== null ? (r3.return = e3, tu = r3) : (n3 && Wl(e3), su(n3));
      }
    }
    Ml = null;
  }
  function su(e3) {
    for (; tu !== null; ) {
      var t3 = tu, n3 = e3, r3 = t3.alternate, a3 = t3.flags;
      switch (t3.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (a3 & 1024 && r3 !== null) {
            n3 = void 0, a3 = r3.memoizedProps, r3 = r3.memoizedState;
            var o3 = t3.stateNode;
            try {
              var s3 = pc(t3.type, a3);
              n3 = o3.getSnapshotBeforeUpdate(s3, r3), o3.__reactInternalSnapshotBeforeUpdate = n3;
            } catch (e4) {
              df(t3, t3.return, e4);
            }
          }
          break;
        case 3:
          if (a3 & 1024) {
            if (r3 = t3.stateNode.containerInfo, n3 = r3.nodeType, n3 === 9) nm(r3);
            else if (n3 === 1) switch (r3.nodeName) {
              case `HEAD`:
              case `HTML`:
              case `BODY`:
                nm(r3);
                break;
              default:
                r3.textContent = ``;
            }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          n3 && r3 !== null && (n3 = fi2(r3.memoizedProps, r3.stateNode), a3 = t3.memoizedProps, a3 = G2(a3.default, a3.update), a3 !== `none` && Ll(r3, n3, a3, r3.memoizedState = [], true));
          break;
        default:
          if (a3 & 1024) throw Error(i2(163));
      }
      if (r3 = t3.sibling, r3 !== null) {
        r3.return = t3.return, tu = r3;
        break;
      }
      tu = t3.return;
    }
  }
  function cu(e3, t3, n3) {
    var r3 = n3.flags;
    switch (n3.tag) {
      case 0:
      case 11:
      case 15:
        Ou(e3, n3), r3 & 4 && pl(5, n3);
        break;
      case 1:
        if (Ou(e3, n3), r3 & 4) {
          if (e3 = n3.stateNode, t3 === null) try {
            e3.componentDidMount();
          } catch (e4) {
            df(n3, n3.return, e4);
          }
          else {
            var i3 = pc(n3.type, t3.memoizedProps);
            t3 = t3.memoizedState;
            try {
              e3.componentDidUpdate(i3, t3, e3.__reactInternalSnapshotBeforeUpdate);
            } catch (e4) {
              df(n3, n3.return, e4);
            }
          }
        }
        r3 & 64 && hl(n3), r3 & 512 && _l(n3, n3.return);
        break;
      case 3:
        if (Ou(e3, n3), r3 & 64 && (e3 = n3.updateQueue, e3 !== null)) {
          if (t3 = null, n3.child !== null) switch (n3.child.tag) {
            case 27:
            case 5:
            case 1:
              t3 = n3.child.stateNode;
          }
          try {
            mo(e3, t3);
          } catch (e4) {
            df(n3, n3.return, e4);
          }
        }
        break;
      case 27:
        t3 === null && r3 & 4 && Al(n3);
      case 26:
      case 5:
        Ou(e3, n3), t3 === null && r3 & 4 && wl(n3), r3 & 512 && _l(n3, n3.return);
        break;
      case 12:
        Ou(e3, n3);
        break;
      case 31:
        Ou(e3, n3), r3 & 4 && _u(e3, n3);
        break;
      case 13:
        Ou(e3, n3), r3 & 4 && vu(e3, n3), r3 & 64 && (e3 = n3.memoizedState, e3 !== null && (e3 = e3.dehydrated, e3 !== null && (n3 = hf.bind(null, n3), cm(e3, n3))));
        break;
      case 22:
        if (r3 = n3.memoizedState !== null || Xl, !r3) {
          var a3 = t3 !== null && t3.memoizedState !== null || Zl;
          t3 = Xl, i3 = Zl, Xl = r3, (Zl = a3) && !i3 ? (r3 = 2, n3.subtreeFlags & 8772 && (r3 |= 1), Au(e3, n3, r3)) : Ou(e3, n3), Xl = t3, Zl = i3;
        }
        break;
      case 30:
        Ou(e3, n3), r3 & 512 && _l(n3, n3.return);
        break;
      case 7:
        r3 & 512 && _l(n3, n3.return);
      default:
        Ou(e3, n3);
    }
  }
  function lu(e3, t3) {
    for (e3 = e3.child; e3 !== null; ) uu(e3, t3), e3 = e3.sibling;
  }
  function uu(e3, t3) {
    switch (e3.tag) {
      case 5:
      case 26:
        try {
          var n3 = e3.stateNode;
          if (t3) {
            var r3 = n3.style;
            typeof r3.setProperty == `function` ? r3.setProperty(`display`, `none`, `important`) : r3.display = `none`;
          } else {
            var i3 = e3.stateNode, a3 = e3.memoizedProps.style, o3 = a3 != null && a3.hasOwnProperty(`display`) ? a3.display : null;
            i3.style.display = o3 == null || typeof o3 == `boolean` ? `` : (`` + o3).trim();
          }
        } catch (t4) {
          df(e3, e3.return, t4);
        }
        du(e3, t3);
        break;
      case 6:
        try {
          e3.stateNode.nodeValue = t3 ? `` : e3.memoizedProps, Ut2 = true;
        } catch (t4) {
          df(e3, e3.return, t4);
        }
        break;
      case 18:
        try {
          var s3 = e3.stateNode;
          t3 ? wp(s3, true) : wp(e3.stateNode, false);
        } catch (t4) {
          df(e3, e3.return, t4);
        }
        break;
      case 22:
      case 23:
        e3.memoizedState === null && lu(e3, t3);
        break;
      default:
        lu(e3, t3);
    }
  }
  function du(e3, t3) {
    if (e3.subtreeFlags & 67108864) for (e3 = e3.child; e3 !== null; ) {
      e: {
        var n3 = e3, r3 = t3;
        switch (n3.tag) {
          case 4:
            uu(n3, r3);
            break e;
          case 22:
            n3.memoizedState === null && du(n3, r3);
            break e;
          default:
            du(n3, r3);
        }
      }
      e3 = e3.sibling;
    }
  }
  function fu(e3) {
    var t3 = e3.alternate;
    t3 !== null && (e3.alternate = null, fu(t3)), e3.child = null, e3.deletions = null, e3.sibling = null, e3.tag === 5 && (t3 = e3.stateNode, t3 !== null && Ot2(t3)), e3.stateNode = null, e3.return = null, e3.dependencies = null, e3.memoizedProps = null, e3.memoizedState = null, e3.pendingProps = null, e3.stateNode = null, e3.updateQueue = null;
  }
  var pu = null, mu = false;
  function hu(e3, t3, n3) {
    for (n3 = n3.child; n3 !== null; ) gu(e3, t3, n3), n3 = n3.sibling;
  }
  function gu(e3, t3, n3) {
    if (qe2 && typeof qe2.onCommitFiberUnmount == `function`) try {
      qe2.onCommitFiberUnmount(Ke2, n3);
    } catch {
    }
    switch (n3.tag) {
      case 26:
        Zl || vl(n3, t3), hu(e3, t3, n3), n3.memoizedState ? n3.memoizedState.count-- : n3.stateNode && !Zl && (n3 = n3.stateNode, n3.parentNode.removeChild(n3));
        break;
      case 27:
        Zl || vl(n3, t3), xl(n3);
        var r3 = pu, i3 = mu;
        Sp(n3.type) && (pu = n3.stateNode, mu = false), hu(e3, t3, n3), gm(n3.stateNode, n3.type, n3.memoizedProps), pu = r3, mu = i3;
        break;
      case 5:
        Zl || vl(n3, t3), xl(n3);
      case 6:
        if (n3.tag === 6 && xl(n3), r3 = pu, i3 = mu, pu = null, hu(e3, t3, n3), pu = r3, mu = i3, pu !== null) {
          if (mu) try {
            (pu.nodeType === 9 ? pu.body : pu.nodeName === `HTML` ? pu.ownerDocument.body : pu).removeChild(n3.stateNode), Ut2 = true;
          } catch (e4) {
            df(n3, t3, e4);
          }
          else try {
            pu.removeChild(n3.stateNode), Ut2 = true;
          } catch (e4) {
            df(n3, t3, e4);
          }
        }
        break;
      case 18:
        pu !== null && (mu ? (e3 = pu, Cp(e3.nodeType === 9 ? e3.body : e3.nodeName === `HTML` ? e3.ownerDocument.body : e3, n3.stateNode), Hh(e3)) : Cp(pu, n3.stateNode));
        break;
      case 4:
        r3 = pu, i3 = mu, pu = n3.stateNode.containerInfo, mu = true, hu(e3, t3, n3), pu = r3, mu = i3;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ml(2, n3, t3), Zl || ml(4, n3, t3), hu(e3, t3, n3);
        break;
      case 1:
        Zl || (vl(n3, t3), r3 = n3.stateNode, typeof r3.componentWillUnmount == `function` && gl(n3, t3, r3)), hu(e3, t3, n3);
        break;
      case 21:
        hu(e3, t3, n3);
        break;
      case 22:
        Zl = (r3 = Zl) || n3.memoizedState !== null, hu(e3, t3, n3), Zl = r3;
        break;
      case 30:
        vl(n3, t3), hu(e3, t3, n3);
        break;
      case 7:
        Zl || vl(n3, t3), hu(e3, t3, n3);
        break;
      default:
        hu(e3, t3, n3);
    }
  }
  function _u(e3, t3) {
    if (t3.memoizedState === null && (e3 = t3.alternate, e3 !== null && (e3 = e3.memoizedState, e3 !== null))) {
      e3 = e3.dehydrated;
      try {
        Hh(e3);
      } catch (e4) {
        df(t3, t3.return, e4);
      }
    }
  }
  function vu(e3, t3) {
    if (t3.memoizedState === null && (e3 = t3.alternate, e3 !== null && (e3 = e3.memoizedState, e3 !== null && (e3 = e3.dehydrated, e3 !== null)))) try {
      Hh(e3);
    } catch (e4) {
      df(t3, t3.return, e4);
    }
  }
  function yu(e3) {
    switch (e3.tag) {
      case 31:
      case 13:
      case 19:
        var t3 = e3.stateNode;
        return t3 === null && (t3 = e3.stateNode = new eu()), t3;
      case 22:
        return e3 = e3.stateNode, t3 = e3._retryCache, t3 === null && (t3 = e3._retryCache = new eu()), t3;
      default:
        throw Error(i2(435, e3.tag));
    }
  }
  function bu(e3, t3) {
    var n3 = yu(e3);
    t3.forEach(function(t4) {
      if (!n3.has(t4)) {
        n3.add(t4);
        var r3 = gf.bind(null, e3, t4);
        t4.then(r3, r3);
      }
    });
  }
  function xu(e3, t3, n3) {
    var r3 = t3.deletions;
    if (r3 !== null) for (var a3 = 0; a3 < r3.length; a3++) {
      var o3 = r3[a3], s3 = e3, c3 = t3, l3 = c3;
      e: for (; l3 !== null; ) {
        switch (l3.tag) {
          case 27:
            if (Sp(l3.type)) {
              pu = l3.stateNode, mu = false;
              break e;
            }
            break;
          case 5:
            pu = l3.stateNode, mu = false;
            break e;
          case 3:
          case 4:
            pu = l3.stateNode.containerInfo, mu = true;
            break e;
        }
        l3 = l3.return;
      }
      if (pu === null) throw Error(i2(160));
      gu(s3, c3, o3), pu = null, mu = false, s3 = o3.alternate, s3 !== null && (s3.return = null), o3.return = null;
    }
    if (t3.subtreeFlags & 13886) for (t3 = t3.child; t3 !== null; ) Cu(t3, e3, n3), t3 = t3.sibling;
  }
  var Su = null;
  function Cu(e3, t3, n3) {
    var r3 = e3.alternate, a3 = e3.flags;
    switch (e3.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (a3 & 4 && (r3 = e3.updateQueue, r3 = r3 === null ? null : r3.events, r3 !== null)) for (var o3 = 0; o3 < r3.length; o3++) {
          var s3 = r3[o3];
          s3.ref.impl = s3.nextImpl;
        }
        xu(t3, e3, n3), wu(e3), a3 & 4 && (ml(3, e3, e3.return), pl(3, e3), ml(5, e3, e3.return));
        break;
      case 1:
        xu(t3, e3, n3), wu(e3), a3 & 512 && (Zl || r3 === null || vl(r3, r3.return)), a3 & 64 && Xl && (e3 = e3.updateQueue, e3 !== null && (t3 = e3.callbacks, t3 !== null && (n3 = e3.shared.hiddenCallbacks, e3.shared.hiddenCallbacks = n3 === null ? t3 : n3.concat(t3))));
        break;
      case 26:
        if (o3 = Su, xu(t3, e3, n3), wu(e3), a3 & 512 && (Zl || r3 === null || vl(r3, r3.return)), a3 & 4) {
          if (a3 = r3 === null ? null : r3.memoizedState, n3 = e3.memoizedState, r3 === null) {
            if (n3 === null) {
              if (e3.stateNode === null) {
                if (Xl) e3.stateNode = fp(e3.type, e3.memoizedProps, t3.containerInfo, e3);
                else {
                  e: {
                    t3 = e3.type, n3 = e3.memoizedProps, a3 = o3.ownerDocument || o3;
                    t: switch (t3) {
                      case `title`:
                        r3 = a3.getElementsByTagName(`title`)[0], (!r3 || r3[Et2] || r3[yt2] || r3.namespaceURI === `http://www.w3.org/2000/svg` || r3.hasAttribute(`itemprop`)) && (r3 = a3.createElement(t3), a3.head.insertBefore(r3, a3.querySelector(`head > title`))), np(r3, t3, n3), r3[yt2] = e3, Nt2(r3), t3 = r3;
                        break e;
                      case `link`:
                        if (o3 = Gm(`link`, `href`, a3).get(t3 + (n3.href || ``))) {
                          for (s3 = 0; s3 < o3.length; s3++) if (r3 = o3[s3], r3.getAttribute(`href`) === (n3.href == null || n3.href === `` ? null : n3.href) && r3.getAttribute(`rel`) === (n3.rel == null ? null : n3.rel) && r3.getAttribute(`title`) === (n3.title == null ? null : n3.title) && r3.getAttribute(`crossorigin`) === (n3.crossOrigin == null ? null : n3.crossOrigin)) {
                            o3.splice(s3, 1);
                            break t;
                          }
                        }
                        r3 = a3.createElement(t3), np(r3, t3, n3), a3.head.appendChild(r3);
                        break;
                      case `meta`:
                        if (o3 = Gm(`meta`, `content`, a3).get(t3 + (n3.content || ``))) {
                          for (s3 = 0; s3 < o3.length; s3++) if (r3 = o3[s3], r3.getAttribute(`content`) === (n3.content == null ? null : `` + n3.content) && r3.getAttribute(`name`) === (n3.name == null ? null : n3.name) && r3.getAttribute(`property`) === (n3.property == null ? null : n3.property) && r3.getAttribute(`http-equiv`) === (n3.httpEquiv == null ? null : n3.httpEquiv) && r3.getAttribute(`charset`) === (n3.charSet == null ? null : n3.charSet)) {
                            o3.splice(s3, 1);
                            break t;
                          }
                        }
                        r3 = a3.createElement(t3), np(r3, t3, n3), a3.head.appendChild(r3);
                        break;
                      default:
                        throw Error(i2(468, t3));
                    }
                    r3[yt2] = e3, Nt2(r3), t3 = r3;
                  }
                  e3.stateNode = t3;
                }
              } else Xl || Km(o3, e3.type, e3.stateNode);
            } else e3.stateNode = Bm(o3, n3, e3.memoizedProps);
          } else a3 === n3 ? n3 === null && e3.stateNode !== null && Tl(e3, e3.memoizedProps, r3.memoizedProps) : (a3 === null ? (t3 = r3.stateNode, t3 === null || Zl || t3.parentNode.removeChild(t3)) : a3.count--, n3 === null ? Xl || Km(o3, e3.type, e3.stateNode) : Bm(o3, n3, e3.memoizedProps));
        }
        break;
      case 27:
        xu(t3, e3, n3), wu(e3), a3 & 512 && (Zl || r3 === null || vl(r3, r3.return)), r3 !== null && a3 & 4 && Tl(e3, e3.memoizedProps, r3.memoizedProps);
        break;
      case 5:
        if (o3 = Ql, Ql = false, xu(t3, e3, n3), Ql = o3, wu(e3), a3 & 512 && (Zl || r3 === null || vl(r3, r3.return)), e3.flags & 32) {
          t3 = e3.stateNode;
          try {
            cn2(t3, ``), Ut2 = true;
          } catch (t4) {
            df(e3, e3.return, t4);
          }
        }
        a3 & 4 && e3.stateNode != null && (t3 = e3.memoizedProps, Tl(e3, t3, r3 === null ? t3 : r3.memoizedProps)), a3 & 1024 && ($l = true);
        break;
      case 6:
        if (xu(t3, e3, n3), wu(e3), a3 & 4) {
          if (e3.stateNode === null) throw Error(i2(162));
          t3 = e3.memoizedProps, n3 = e3.stateNode;
          try {
            n3.nodeValue = t3, Ut2 = true;
          } catch (t4) {
            df(e3, e3.return, t4);
          }
        }
        break;
      case 3:
        if (Ut2 = false, Wm = null, o3 = Su, Su = bm(t3.containerInfo), xu(t3, e3, n3), Su = o3, wu(e3), a3 & 4 && r3 !== null && r3.memoizedState.isDehydrated) try {
          Hh(t3.containerInfo);
        } catch (t4) {
          df(e3, e3.return, t4);
        }
        $l && ($l = false, Tu(e3)), Ut2 = false;
        break;
      case 4:
        a3 = Ql, Ql = Xl, r3 = Wt2(), o3 = Su, Su = bm(e3.stateNode.containerInfo), xu(t3, e3, n3), wu(e3), Su = o3, Ut2 && ru && (iu = true), Ut2 = r3, Ql = a3;
        break;
      case 12:
        xu(t3, e3, n3), wu(e3);
        break;
      case 31:
        xu(t3, e3, n3), wu(e3), a3 & 4 && (t3 = e3.updateQueue, t3 !== null && (e3.updateQueue = null, bu(e3, t3)));
        break;
      case 13:
        xu(t3, e3, n3), wu(e3), e3.child.flags & 8192 && e3.memoizedState !== null != (r3 !== null && r3.memoizedState !== null) && (dd = ze2()), a3 & 4 && (t3 = e3.updateQueue, t3 !== null && (e3.updateQueue = null, bu(e3, t3)));
        break;
      case 22:
        o3 = e3.memoizedState !== null, s3 = r3 !== null && r3.memoizedState !== null;
        var c3 = Xl, l3 = Zl, u2 = Ql;
        Xl = c3 || o3, Ql = u2 || o3, Zl = l3 || s3, xu(t3, e3, n3), Zl = l3, Ql = u2, Xl = c3, wu(e3), a3 & 8192 && (t3 = e3.stateNode, t3._visibility = o3 ? t3._visibility & -2 : t3._visibility | 1, !o3 || r3 === null || s3 || Xl || Zl || (t3 = s3 || Zl, n3 = Xl, r3 = Zl, Xl = o3 || Xl, Zl = t3, ku(e3, 2), Xl = n3, Zl = r3), !o3 && Ql || lu(e3, o3)), a3 & 4 && (t3 = e3.updateQueue, t3 !== null && (n3 = t3.retryQueue, n3 !== null && (t3.retryQueue = null, bu(e3, n3))));
        break;
      case 19:
        xu(t3, e3, n3), wu(e3), a3 & 4 && (t3 = e3.updateQueue, t3 !== null && (e3.updateQueue = null, bu(e3, t3)));
        break;
      case 30:
        a3 & 512 && (Zl || r3 === null || vl(r3, r3.return)), a3 = Wt2(), o3 = ru, s3 = (n3 & 335544064) === n3, c3 = e3.memoizedProps, ru = s3 && G2(c3.default, c3.update) !== `none`, xu(t3, e3, n3), wu(e3), s3 && r3 !== null && Ut2 && (e3.flags |= 4), ru = o3, Ut2 = a3;
        break;
      case 21:
        break;
      case 7:
        a3 & 512 && (Zl || r3 === null || vl(r3, r3.return)), r3 && r3.stateNode !== null && (r3.stateNode._fragmentFiber = e3);
      default:
        xu(t3, e3, n3), wu(e3);
    }
  }
  function wu(e3) {
    var t3 = e3.flags;
    if (t3 & 2) {
      try {
        for (var n3, r3 = e3.return; r3 !== null; ) {
          if (El(r3)) {
            n3 = r3;
            break;
          }
          r3 = r3.return;
        }
        r3 = null;
        for (var a3 = e3.return; a3 !== null; ) {
          if (Cl(a3)) {
            var o3 = a3.stateNode;
            r3 === null ? r3 = [o3] : r3.push(o3);
          }
          if (Sl(a3)) break;
          a3 = a3.return;
        }
        var s3 = r3;
        if (n3 == null) throw Error(i2(160));
        switch (n3.tag) {
          case 27:
            var c3 = n3.stateNode;
            kl(e3, Dl(e3), c3, s3);
            break;
          case 5:
            var l3 = n3.stateNode;
            n3.flags & 32 && (cn2(l3, ``), n3.flags &= -33), kl(e3, Dl(e3), l3, s3);
            break;
          case 3:
          case 4:
            var u2 = n3.stateNode.containerInfo;
            Ol(e3, Dl(e3), u2, s3);
            break;
          default:
            throw Error(i2(161));
        }
      } catch (t4) {
        df(e3, e3.return, t4);
      }
      e3.flags &= -3;
    }
    t3 & 4096 && (e3.flags &= -4097);
  }
  function Tu(e3) {
    if (e3.subtreeFlags & 1024) for (e3 = e3.child; e3 !== null; ) {
      var t3 = e3;
      Tu(t3), t3.tag === 5 && t3.flags & 1024 && (t3 = t3.stateNode, gh = true, t3.reset(), gh = false), e3 = e3.sibling;
    }
  }
  function Eu(e3, t3) {
    if (t3.subtreeFlags & 9270) for (t3 = t3.child; t3 !== null; ) Du(t3, e3), t3 = t3.sibling;
    else Yl(t3, false);
  }
  function Du(e3, t3) {
    var n3 = e3.alternate;
    if (n3 === null) Vl(e3, false);
    else switch (e3.tag) {
      case 3:
        if (au = nu = false, Fl(), Eu(t3, e3), !nu && !iu) {
          if (e3 = Pl, e3 !== null) for (var r3 = 0; r3 < e3.length; r3 += 3) {
            n3 = e3[r3];
            var i3 = e3[r3 + 1];
            Ep(n3, e3[r3 + 2]), n3 = n3.ownerDocument.documentElement, n3 !== null && n3.animate({ opacity: [0, 0], pointerEvents: [`none`, `none`] }, { duration: 0, fill: `forwards`, pseudoElement: `::view-transition-group(` + i3 + `)` });
          }
          e3 = t3.containerInfo, e3 = e3.nodeType === 9 ? e3.documentElement : e3.ownerDocument.documentElement, e3 !== null && e3.style.viewTransitionName === `` && (e3.style.viewTransitionName = `none`, e3.animate({ opacity: [0, 0], pointerEvents: [`none`, `none`] }, { duration: 0, fill: `forwards`, pseudoElement: `::view-transition-group(root)` }), e3.animate({ width: [0, 0], height: [0, 0] }, { duration: 0, fill: `forwards`, pseudoElement: `::view-transition` })), au = true;
        }
        Pl = null;
        break;
      case 5:
        Eu(t3, e3);
        break;
      case 4:
        r3 = nu, nu = false, Eu(t3, e3), nu && (iu = true), nu = r3;
        break;
      case 22:
        e3.memoizedState === null && (n3.memoizedState === null ? Eu(t3, e3) : Vl(e3, false));
        break;
      case 30:
        r3 = nu, i3 = Fl(), nu = false, Eu(t3, e3), nu && (e3.flags |= 4);
        var a3 = e3.memoizedProps, o3 = e3.stateNode;
        t3 = fi2(a3, o3), o3 = fi2(n3.memoizedProps, o3);
        var s3 = G2(a3.default, a3.update);
        s3 === `none` ? t3 = false : (a3 = n3.memoizedState, n3.memoizedState = null, n3 = e3.child, Il = 0, t3 = Jl(e3, n3, t3, o3, s3, a3, true), Il !== (a3 === null ? 0 : a3.length) && (e3.flags |= 32)), e3.flags & 4 && t3 ? (Ad(e3, e3.memoizedProps.onUpdate), Pl = i3) : i3 !== null && (i3.push.apply(i3, Pl), Pl = i3), nu = e3.flags & 32 ? true : r3;
        break;
      default:
        Eu(t3, e3);
    }
  }
  function Ou(e3, t3) {
    if (t3.subtreeFlags & 8772) for (t3 = t3.child; t3 !== null; ) cu(e3, t3.alternate, t3), t3 = t3.sibling;
  }
  function ku(e3, t3) {
    for (e3 = e3.child; e3 !== null; ) {
      var n3 = e3, r3 = t3;
      switch (n3.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ml(4, n3, n3.return), ku(n3, r3);
          break;
        case 1:
          vl(n3, n3.return);
          var i3 = n3.stateNode;
          typeof i3.componentWillUnmount == `function` && gl(n3, n3.return, i3), ku(n3, r3);
          break;
        case 27:
          r3 & 2 && gm(n3.stateNode, n3.type, n3.memoizedProps);
        case 5:
          vl(n3, n3.return), n3.tag !== 5 && n3.tag !== 27 || xl(n3), ku(n3, r3);
          break;
        case 6:
          xl(n3);
          break;
        case 26:
          vl(n3, n3.return), i3 = n3.stateNode, n3.memoizedState !== null || i3 === null || Zl || i3.parentNode.removeChild(i3), ku(n3, r3);
          break;
        case 22:
          n3.memoizedState === null && ku(n3, r3);
          break;
        case 30:
          vl(n3, n3.return), ku(n3, r3);
          break;
        case 7:
          vl(n3, n3.return);
        default:
          ku(n3, r3);
      }
      e3 = e3.sibling;
    }
  }
  function Au(e3, t3, n3) {
    for (n3 = t3.subtreeFlags & 8772 ? n3 : n3 & -2, t3 = t3.child; t3 !== null; ) {
      var r3 = t3.alternate, i3 = e3, a3 = t3, o3 = a3.flags, s3 = !!(n3 & 1);
      switch (a3.tag) {
        case 0:
        case 11:
        case 15:
          Au(i3, a3, n3), pl(4, a3);
          break;
        case 1:
          if (Au(i3, a3, n3), r3 = a3, i3 = r3.stateNode, typeof i3.componentDidMount == `function`) try {
            i3.componentDidMount();
          } catch (e4) {
            df(r3, r3.return, e4);
          }
          if (r3 = a3, i3 = r3.updateQueue, i3 !== null) {
            var c3 = r3.stateNode;
            try {
              var l3 = i3.shared.hiddenCallbacks;
              if (l3 !== null) for (i3.shared.hiddenCallbacks = null, i3 = 0; i3 < l3.length; i3++) po(l3[i3], c3);
            } catch (e4) {
              df(r3, r3.return, e4);
            }
          }
          s3 && o3 & 64 && hl(a3), _l(a3, a3.return);
          break;
        case 27:
          n3 & 2 && Al(a3);
        case 5:
          a3.tag !== 5 && a3.tag !== 27 || bl(a3), Au(i3, a3, n3), s3 && r3 === null && o3 & 4 && wl(a3), _l(a3, a3.return);
          break;
        case 6:
          bl(a3);
          break;
        case 26:
          c3 = a3.stateNode, a3.memoizedState !== null || c3 === null || Xl || Km(bm(c3.ownerDocument), a3.type, c3), Au(i3, a3, n3), s3 && r3 === null && o3 & 4 && wl(a3), _l(a3, a3.return);
          break;
        case 12:
          Au(i3, a3, n3);
          break;
        case 31:
          Au(i3, a3, n3), s3 && o3 & 4 && _u(i3, a3);
          break;
        case 13:
          Au(i3, a3, n3), s3 && o3 & 4 && vu(i3, a3);
          break;
        case 22:
          a3.memoizedState === null && Au(i3, a3, n3), _l(a3, a3.return);
          break;
        case 30:
          Au(i3, a3, n3), _l(a3, a3.return);
          break;
        case 7:
          _l(a3, a3.return);
        default:
          Au(i3, a3, n3);
      }
      t3 = t3.sibling;
    }
  }
  function ju(e3, t3) {
    var n3 = null;
    e3 !== null && e3.memoizedState !== null && e3.memoizedState.cachePool !== null && (n3 = e3.memoizedState.cachePool.pool), e3 = null, t3.memoizedState !== null && t3.memoizedState.cachePool !== null && (e3 = t3.memoizedState.cachePool.pool), e3 !== n3 && (e3 != null && e3.refCount++, n3 != null && Sa(n3));
  }
  function Mu(e3, t3) {
    e3 = null, t3.alternate !== null && (e3 = t3.alternate.memoizedState.cache), t3 = t3.memoizedState.cache, t3 !== e3 && (t3.refCount++, e3 != null && Sa(e3));
  }
  function Nu(e3, t3, n3, r3) {
    var i3 = (n3 & 335544064) === n3;
    if (t3.subtreeFlags & (i3 ? 10262 : 10256)) for (t3 = t3.child; t3 !== null; ) Pu(e3, t3, n3, r3), t3 = t3.sibling;
    else i3 && ql(t3);
  }
  function Pu(e3, t3, n3, r3) {
    var i3 = (n3 & 335544064) === n3;
    i3 && t3.alternate === null && t3.return !== null && t3.return.alternate !== null && Kl(t3);
    var a3 = t3.flags;
    switch (t3.tag) {
      case 0:
      case 11:
      case 15:
        Nu(e3, t3, n3, r3), a3 & 2048 && pl(9, t3);
        break;
      case 1:
        Nu(e3, t3, n3, r3);
        break;
      case 3:
        Nu(e3, t3, n3, r3), i3 && au && (e3 = e3.containerInfo, e3 = e3.nodeType === 9 ? e3.body : e3.nodeName === `HTML` ? e3.ownerDocument.body : e3, e3.style.viewTransitionName === `root` && (e3.style.viewTransitionName = ``), e3 = e3.ownerDocument.documentElement, e3 !== null && e3.style.viewTransitionName === `none` && (e3.style.viewTransitionName = ``)), a3 & 2048 && (a3 = null, t3.alternate !== null && (a3 = t3.alternate.memoizedState.cache), t3 = t3.memoizedState.cache, t3 !== a3 && (t3.refCount++, a3 != null && Sa(a3)));
        break;
      case 12:
        if (a3 & 2048) {
          Nu(e3, t3, n3, r3), a3 = t3.stateNode;
          try {
            var o3 = t3.memoizedProps, s3 = o3.id, c3 = o3.onPostCommit;
            typeof c3 == `function` && c3(s3, t3.alternate === null ? `mount` : `update`, a3.passiveEffectDuration, -0);
          } catch (e4) {
            df(t3, t3.return, e4);
          }
        } else Nu(e3, t3, n3, r3);
        break;
      case 31:
      case 13:
        Nu(e3, t3, n3, r3);
        break;
      case 23:
        break;
      case 22:
        o3 = t3.stateNode, s3 = t3.alternate, t3.memoizedState === null ? (i3 && s3 !== null && s3.memoizedState !== null && Kl(t3), o3._visibility & 2 ? Nu(e3, t3, n3, r3) : (o3._visibility |= 2, Fu(e3, t3, n3, r3, !!(t3.subtreeFlags & 10256) || false))) : (i3 && s3 !== null && s3.memoizedState === null && Kl(s3), o3._visibility & 2 ? Nu(e3, t3, n3, r3) : Iu(e3, t3)), a3 & 2048 && ju(s3, t3);
        break;
      case 24:
        Nu(e3, t3, n3, r3), a3 & 2048 && Mu(t3.alternate, t3);
        break;
      case 30:
        i3 && (a3 = t3.alternate, a3 !== null && (zl(a3.child, true), zl(t3.child, true))), Nu(e3, t3, n3, r3);
        break;
      default:
        Nu(e3, t3, n3, r3);
    }
  }
  function Fu(e3, t3, n3, r3, i3) {
    for (i3 &&= !!(t3.subtreeFlags & 10256) || false, t3 = t3.child; t3 !== null; ) {
      var a3 = e3, o3 = t3, s3 = n3, c3 = r3, l3 = o3.flags;
      switch (o3.tag) {
        case 0:
        case 11:
        case 15:
          Fu(a3, o3, s3, c3, i3), pl(8, o3);
          break;
        case 23:
          break;
        case 22:
          var u2 = o3.stateNode;
          o3.memoizedState === null ? (u2._visibility |= 2, Fu(a3, o3, s3, c3, i3)) : u2._visibility & 2 ? Fu(a3, o3, s3, c3, i3) : Iu(a3, o3), i3 && l3 & 2048 && ju(o3.alternate, o3);
          break;
        case 24:
          Fu(a3, o3, s3, c3, i3), i3 && l3 & 2048 && Mu(o3.alternate, o3);
          break;
        default:
          Fu(a3, o3, s3, c3, i3);
      }
      t3 = t3.sibling;
    }
  }
  function Iu(e3, t3) {
    if (t3.subtreeFlags & 10256) for (t3 = t3.child; t3 !== null; ) {
      var n3 = e3, r3 = t3, i3 = r3.flags;
      switch (r3.tag) {
        case 22:
          Iu(n3, r3), i3 & 2048 && ju(r3.alternate, r3);
          break;
        case 24:
          Iu(n3, r3), i3 & 2048 && Mu(r3.alternate, r3);
          break;
        default:
          Iu(n3, r3);
      }
      t3 = t3.sibling;
    }
  }
  var Lu = 8192;
  function Ru(e3, t3, n3) {
    if (e3.subtreeFlags & Lu) for (e3 = e3.child; e3 !== null; ) zu(e3, t3, n3), e3 = e3.sibling;
  }
  function zu(e3, t3, n3) {
    switch (e3.tag) {
      case 26:
        Ru(e3, t3, n3), e3.flags & Lu && (e3.memoizedState === null ? (e3 = e3.stateNode, (t3 & 335544128) === t3 && Zm(n3, e3)) : Qm(n3, Su, e3.memoizedState, e3.memoizedProps));
        break;
      case 5:
        Ru(e3, t3, n3), e3.flags & Lu && (e3 = e3.stateNode, (t3 & 335544128) === t3 && Zm(n3, e3));
        break;
      case 3:
      case 4:
        var r3 = Su;
        Su = bm(e3.stateNode.containerInfo), Ru(e3, t3, n3), Su = r3;
        break;
      case 22:
        e3.memoizedState === null && (r3 = e3.alternate, r3 !== null && r3.memoizedState !== null ? (r3 = Lu, Lu = 16777216, Ru(e3, t3, n3), Lu = r3) : Ru(e3, t3, n3));
        break;
      case 30:
        if ((e3.flags & Lu) !== 0 && (r3 = e3.memoizedProps.name, r3 != null && r3 !== `auto`)) {
          var i3 = e3.stateNode;
          i3.paired = null, Ml === null && (Ml = /* @__PURE__ */ new Map()), Ml.set(r3, i3);
        }
        Ru(e3, t3, n3);
        break;
      default:
        Ru(e3, t3, n3);
    }
  }
  function Bu(e3) {
    var t3 = e3.alternate;
    if (t3 !== null && (e3 = t3.child, e3 !== null)) {
      t3.child = null;
      do
        t3 = e3.sibling, e3.sibling = null, e3 = t3;
      while (e3 !== null);
    }
  }
  function Vu(e3) {
    var t3 = e3.deletions;
    if (e3.flags & 16) {
      if (t3 !== null) for (var n3 = 0; n3 < t3.length; n3++) {
        var r3 = t3[n3];
        tu = r3, Wu(r3, e3);
      }
      Bu(e3);
    }
    if (e3.subtreeFlags & 10256) for (e3 = e3.child; e3 !== null; ) Hu(e3), e3 = e3.sibling;
  }
  function Hu(e3) {
    switch (e3.tag) {
      case 0:
      case 11:
      case 15:
        Vu(e3), e3.flags & 2048 && ml(9, e3, e3.return);
        break;
      case 3:
      case 12:
        Vu(e3);
        break;
      case 22:
        var t3 = e3.stateNode;
        e3.memoizedState !== null && t3._visibility & 2 && (e3.return === null || e3.return.tag !== 13) ? (t3._visibility &= -3, Uu(e3)) : Vu(e3);
        break;
      default:
        Vu(e3);
    }
  }
  function Uu(e3) {
    var t3 = e3.deletions;
    if (e3.flags & 16) {
      if (t3 !== null) for (var n3 = 0; n3 < t3.length; n3++) {
        var r3 = t3[n3];
        tu = r3, Wu(r3, e3);
      }
      Bu(e3);
    }
    for (e3 = e3.child; e3 !== null; ) {
      switch (t3 = e3, t3.tag) {
        case 0:
        case 11:
        case 15:
          ml(8, t3, t3.return), Uu(t3);
          break;
        case 22:
          n3 = t3.stateNode, n3._visibility & 2 && (n3._visibility &= -3, Uu(t3));
          break;
        default:
          Uu(t3);
      }
      e3 = e3.sibling;
    }
  }
  function Wu(e3, t3) {
    for (; tu !== null; ) {
      var n3 = tu;
      switch (n3.tag) {
        case 0:
        case 11:
        case 15:
          ml(8, n3, t3);
          break;
        case 23:
        case 22:
          if (n3.memoizedState !== null && n3.memoizedState.cachePool !== null) {
            var r3 = n3.memoizedState.cachePool.pool;
            r3 != null && r3.refCount++;
          }
          break;
        case 24:
          Sa(n3.memoizedState.cache);
      }
      if (r3 = n3.child, r3 !== null) r3.return = n3, tu = r3;
      else for (n3 = e3; tu !== null; ) {
        r3 = tu;
        var i3 = r3.sibling, a3 = r3.return;
        if (fu(r3), r3 === n3) {
          tu = null;
          break;
        }
        if (i3 !== null) {
          i3.return = a3, tu = i3;
          break;
        }
        tu = a3;
      }
    }
  }
  var Gu = { getCacheForType: function(e3) {
    var t3 = ma(ba), n3 = t3.data.get(e3);
    return n3 === void 0 && (n3 = e3(), t3.data.set(e3, n3)), n3;
  }, cacheSignal: function() {
    return ma(ba).controller.signal;
  } }, Ku = typeof WeakMap == `function` ? WeakMap : Map, qu = 0, Ju = null, $ = null, Yu = 0, Xu = 0, Zu = null, Qu = false, $u = false, ed = false, td = 0, nd = 0, rd = 0, id = 0, ad = 0, od = 0, sd = 0, cd = null, ld = null, ud = false, dd = 0, fd = 0, pd = 1 / 0, md = null, hd = null, gd = 0, _d = null, vd = null, yd = 0, bd = 0, xd = null, Sd = null, Cd = null, wd = null, Td = null, Ed = 0, Dd = null;
  function Od() {
    return qu & 2 && Yu !== 0 ? Yu & -Yu : R2.T === null ? gt2() : Mf();
  }
  function kd() {
    if (od === 0) {
      if (!(Yu & 536870912) || X2) {
        var e3 = et2;
        et2 <<= 1, !(et2 & 3932160) && (et2 = 262144), od = e3;
      } else od = 536870912;
    }
    return e3 = bo.current, e3 !== null && (e3.flags |= 32), od;
  }
  function Ad(e3, t3) {
    if (t3 != null) {
      var n3 = e3.stateNode, r3 = n3.ref;
      r3 === null && (r3 = n3.ref = Pp(fi2(e3.memoizedProps, n3))), wd === null && (wd = []), wd.push(t3.bind(null, r3));
    }
  }
  function jd(e3, t3, n3) {
    (e3 === Ju && (Xu === 2 || Xu === 9) || e3.cancelPendingCommit !== null) && (Rd(e3, 0), Fd(e3, Yu, od, false)), lt2(e3, n3), qu & 2 && e3 === Ju || (e3 === Ju && (!(qu & 2) && (id |= n3), nd === 4 && Fd(e3, Yu, od, false)), wf(e3));
  }
  function Md(e3, t3, n3) {
    if (qu & 6) throw Error(i2(327));
    var r3 = !n3 && !(t3 & 127) && (t3 & e3.expiredLanes) === 0 || it2(e3, t3), a3 = r3 ? Kd(e3, t3) : Wd(e3, t3, true), o3 = r3;
    do {
      if (a3 === 0) {
        $u && !r3 && Fd(e3, t3, 0, false);
        break;
      }
      if (n3 = e3.current.alternate, o3 && !Pd(n3)) a3 = Wd(e3, t3, false), o3 = false;
      else {
        if (a3 === 2) {
          if (o3 = t3, e3.errorRecoveryDisabledLanes & o3) var s3 = 0;
          else s3 = e3.pendingLanes & -536870913, s3 = s3 === 0 ? s3 & 536870912 ? 536870912 : 0 : s3;
          if (s3 !== 0) {
            t3 = s3;
            e: {
              var c3 = e3;
              a3 = cd;
              var l3 = c3.current.memoizedState.isDehydrated;
              if (l3 && (Rd(c3, s3).flags |= 256), s3 = Wd(c3, s3, false), s3 !== 2 && s3 !== 6) {
                if (ed && !l3) {
                  c3.errorRecoveryDisabledLanes |= o3, id |= o3, a3 = 4;
                  break e;
                }
                o3 = ld, ld = a3, o3 !== null && (ld === null ? ld = o3 : ld.push.apply(ld, o3));
              }
              a3 = s3;
            }
            if (o3 = false, a3 !== 2) continue;
          }
        }
        if (a3 === 1) {
          Rd(e3, 0), Fd(e3, t3, 0, true);
          break;
        }
        e: {
          switch (r3 = e3, o3 = a3, o3) {
            case 0:
            case 1:
              throw Error(i2(345));
            case 4:
              if ((t3 & 4194048) !== t3 && (t3 & 62914560) !== t3) break;
            case 6:
              Fd(r3, t3, od, !Qu);
              break e;
            case 2:
              ld = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(i2(329));
          }
          if ((t3 & 62914560) === t3 && (a3 = dd + 300 - ze2(), 10 < a3)) {
            if (Fd(r3, t3, od, !Qu), rt2(r3, 0, true) !== 0) break e;
            yd = t3, r3.timeoutHandle = gp(Nd.bind(null, r3, n3, ld, md, ud, t3, od, id, sd, Qu, o3, `Throttled`, -0, 0), a3);
            break e;
          }
          Nd(r3, n3, ld, md, ud, t3, od, id, sd, Qu, o3, null, -0, 0);
        }
        break;
      }
    } while (1);
    wf(e3);
  }
  function Nd(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u2, d3, f2, p3) {
    e3.timeoutHandle = -1;
    var m2 = t3.subtreeFlags, h3 = (a3 & 335544064) === a3;
    d3 = null, (h3 || m2 & 8192 || (m2 & 16785408) == 16785408) && (d3 = { stylesheets: null, count: 0, imgCount: 0, imgBytes: 0, suspenseyImages: [], waitingForImages: true, waitingForViewTransition: false, unsuspend: gn2 }, Ml = null, zu(t3, a3, d3), h3 && (m2 = d3, h3 = e3.containerInfo, h3 = (h3.nodeType === 9 ? h3 : h3.ownerDocument).__reactViewTransition, h3 != null && (m2.count++, m2.waitingForViewTransition = true, m2 = nh.bind(m2), h3.finished.then(m2, m2))), m2 = (a3 & 62914560) === a3 ? dd - ze2() : (a3 & 4194048) === a3 ? fd - ze2() : 0, m2 = eh(d3, m2), m2 !== null) ? (yd = a3, e3.cancelPendingCommit = m2($d.bind(null, e3, t3, a3, n3, r3, i3, o3, s3, c3, l3, u2, d3, null, f2, p3)), Fd(e3, a3, o3, !l3)) : $d(e3, t3, a3, n3, r3, i3, o3, s3, c3, l3, u2, d3);
  }
  function Pd(e3) {
    for (var t3 = e3; ; ) {
      var n3 = t3.tag;
      if ((n3 === 0 || n3 === 11 || n3 === 15) && t3.flags & 16384 && (n3 = t3.updateQueue, n3 !== null && (n3 = n3.stores, n3 !== null))) for (var r3 = 0; r3 < n3.length; r3++) {
        var i3 = n3[r3], a3 = i3.getSnapshot;
        i3 = i3.value;
        try {
          if (!Rr2(a3(), i3)) return false;
        } catch {
          return false;
        }
      }
      if (n3 = t3.child, t3.subtreeFlags & 16384 && n3 !== null) n3.return = t3, t3 = n3;
      else {
        if (t3 === e3) break;
        for (; t3.sibling === null; ) {
          if (t3.return === null || t3.return === e3) return true;
          t3 = t3.return;
        }
        t3.sibling.return = t3.return, t3 = t3.sibling;
      }
    }
    return true;
  }
  function Fd(e3, t3, n3, r3) {
    t3 = at2(e3, t3), t3 &= ~ad, t3 &= ~id, e3.suspendedLanes |= t3, e3.pingedLanes &= ~t3, r3 && (e3.warmLanes |= t3), r3 = e3.expirationTimes;
    for (var i3 = t3; 0 < i3; ) {
      var a3 = 31 - Ye2(i3), o3 = 1 << a3;
      r3[a3] = -1, i3 &= ~o3;
    }
    n3 !== 0 && dt2(e3, n3, t3);
  }
  function Id() {
    return qu & 6 ? true : (Tf(0, false), false);
  }
  function Ld() {
    if ($ !== null) {
      if (Xu === 0) var e3 = $.return;
      else e3 = $, oa2 = aa2 = null, Yo(e3), Ja = null, Ya = 0, e3 = $;
      for (; e3 !== null; ) fl(e3.alternate, e3), e3 = e3.return;
      $ = null;
    }
  }
  function Rd(e3, t3) {
    var n3 = e3.timeoutHandle;
    return n3 !== -1 && (e3.timeoutHandle = -1, _p(n3)), n3 = e3.cancelPendingCommit, n3 !== null && (e3.cancelPendingCommit = null, n3()), yd = 0, Ld(), Ju = e3, $ = n3 = Di2(e3.current, null), Yu = t3, Xu = 0, Zu = null, Qu = false, $u = it2(e3, t3), ed = false, sd = od = ad = id = rd = nd = 0, ld = cd = null, ud = false, td = at2(e3, t3), vi2(), n3;
  }
  function zd(e3, t3) {
    Q = null, R2.H = ac, t3 === Ra || t3 === Ba ? (t3 = Ka(), Xu = 3) : t3 === za ? (t3 = Ka(), Xu = 4) : Xu = t3 === Cc ? 8 : typeof t3 == `object` && t3 && typeof t3.then == `function` ? 6 : 1, Zu = t3, $ === null && (nd = 1, _c(e3, Fi2(t3, e3.current)));
  }
  function Bd() {
    var e3 = bo.current;
    return e3 === null ? true : (Yu & 4194048) === Yu ? xo === null : (Yu & 62914560) === Yu || Yu & 536870912 ? e3 === xo : false;
  }
  function Vd() {
    var e3 = R2.H;
    return R2.H = ac, e3 === null ? ac : e3;
  }
  function Hd() {
    var e3 = R2.A;
    return R2.A = Gu, e3;
  }
  function Ud() {
    nd = 4, Qu || (Yu & 4194048) !== Yu && bo.current !== null || ($u = true), !(rd & 134217727) && !(id & 134217727) || Ju === null || Fd(Ju, Yu, od, false);
  }
  function Wd(e3, t3, n3) {
    var r3 = qu;
    qu |= 2;
    var i3 = Vd(), a3 = Hd();
    (Ju !== e3 || Yu !== t3) && (md = null, Rd(e3, t3)), t3 = false;
    var o3 = nd;
    e: do
      try {
        if (Xu !== 0 && $ !== null) {
          var s3 = $, c3 = Zu;
          switch (Xu) {
            case 8:
              Ld(), o3 = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              bo.current === null && (t3 = true);
              var l3 = Xu;
              if (Xu = 0, Zu = null, Xd(e3, s3, c3, l3), n3 && $u) {
                o3 = 0;
                break e;
              }
              break;
            default:
              l3 = Xu, Xu = 0, Zu = null, Xd(e3, s3, c3, l3);
          }
        }
        Gd(), o3 = nd;
        break;
      } catch (t4) {
        zd(e3, t4);
      }
    while (1);
    return t3 && e3.shellSuspendCounter++, oa2 = aa2 = null, qu = r3, R2.H = i3, R2.A = a3, $ === null && (Ju = null, Yu = 0, vi2()), o3;
  }
  function Gd() {
    for (; $ !== null; ) Jd($);
  }
  function Kd(e3, t3) {
    var n3 = qu;
    qu |= 2;
    var r3 = Vd(), a3 = Hd();
    Ju !== e3 || Yu !== t3 ? (md = null, pd = ze2() + 500, Rd(e3, t3)) : $u = it2(e3, t3);
    e: do
      try {
        if (Xu !== 0 && $ !== null) {
          t3 = $;
          var o3 = Zu;
          t: switch (Xu) {
            case 1:
              Xu = 0, Zu = null, Xd(e3, t3, o3, 1);
              break;
            case 2:
            case 9:
              if (Ha(o3)) {
                Xu = 0, Zu = null, Yd(t3);
                break;
              }
              t3 = function() {
                Xu !== 2 && Xu !== 9 || Ju !== e3 || (Xu = 7), wf(e3);
              }, o3.then(t3, t3);
              break e;
            case 3:
              Xu = 7;
              break e;
            case 4:
              Xu = 5;
              break e;
            case 7:
              Ha(o3) ? (Xu = 0, Zu = null, Yd(t3)) : (Xu = 0, Zu = null, Xd(e3, t3, o3, 7));
              break;
            case 5:
              var s3 = null;
              switch ($.tag) {
                case 26:
                  s3 = $.memoizedState;
                case 5:
                case 27:
                  var c3 = $;
                  if (s3 ? Ym(s3) : c3.stateNode.complete) {
                    Xu = 0, Zu = null;
                    var l3 = c3.sibling;
                    if (l3 !== null) $ = l3;
                    else {
                      var u2 = c3.return;
                      u2 === null ? $ = null : ($ = u2, Zd(u2));
                    }
                    break t;
                  }
              }
              Xu = 0, Zu = null, Xd(e3, t3, o3, 5);
              break;
            case 6:
              Xu = 0, Zu = null, Xd(e3, t3, o3, 6);
              break;
            case 8:
              Ld(), nd = 6;
              break e;
            default:
              throw Error(i2(462));
          }
        }
        qd();
        break;
      } catch (t4) {
        zd(e3, t4);
      }
    while (1);
    return oa2 = aa2 = null, R2.H = r3, R2.A = a3, qu = n3, $ === null ? (Ju = null, Yu = 0, vi2(), nd) : 0;
  }
  function qd() {
    for (; $ !== null && !z2(); ) Jd($);
  }
  function Jd(e3) {
    var t3 = rl(e3.alternate, e3, td);
    e3.memoizedProps = e3.pendingProps, t3 === null ? Zd(e3) : $ = t3;
  }
  function Yd(e3) {
    var t3 = e3, n3 = t3.alternate;
    switch (t3.tag) {
      case 15:
      case 0:
        t3 = Lc(n3, t3, t3.pendingProps, t3.type, void 0, Yu);
        break;
      case 11:
        t3 = Lc(n3, t3, t3.pendingProps, t3.type.render, t3.ref, Yu);
        break;
      case 5:
        Yo(t3);
        var r3 = t3;
        r3 === Y2 && (X2 ? (ea2(r3), r3.tag === 5 && r3.stateNode != null && (Ji2 = r3.stateNode)) : (ea2(r3), X2 = true));
      default:
        fl(n3, t3), t3 = $ = Oi2(t3, td), t3 = rl(n3, t3, td);
    }
    e3.memoizedProps = e3.pendingProps, t3 === null ? Zd(e3) : $ = t3;
  }
  function Xd(e3, t3, n3, r3) {
    oa2 = aa2 = null, Yo(t3), Ja = null, Ya = 0;
    var i3 = t3.return;
    try {
      if (Sc(e3, i3, t3, n3, Yu)) {
        nd = 1, _c(e3, Fi2(n3, e3.current)), $ = null;
        return;
      }
    } catch (t4) {
      if (i3 !== null) throw $ = i3, t4;
      nd = 1, _c(e3, Fi2(n3, e3.current)), $ = null;
      return;
    }
    t3.flags & 32768 ? (X2 || r3 === 1 ? e3 = true : $u || Yu & 536870912 ? e3 = false : (Qu = e3 = true, (r3 === 2 || r3 === 9 || r3 === 3 || r3 === 6) && (r3 = bo.current, r3 !== null && r3.tag === 13 && (r3.flags |= 16384))), Qd(t3, e3)) : Zd(t3);
  }
  function Zd(e3) {
    var t3 = e3;
    do {
      if (t3.flags & 32768) {
        Qd(t3, Qu);
        return;
      }
      e3 = t3.return;
      var n3 = ul(t3.alternate, t3, td);
      if (n3 !== null) {
        $ = n3;
        return;
      }
      if (t3 = t3.sibling, t3 !== null) {
        $ = t3;
        return;
      }
      $ = t3 = e3;
    } while (t3 !== null);
    nd === 0 && (nd = 5);
  }
  function Qd(e3, t3) {
    do {
      var n3 = dl(e3.alternate, e3);
      if (n3 !== null) {
        n3.flags &= 32767, $ = n3;
        return;
      }
      if (n3 = e3.return, n3 !== null && (n3.flags |= 32768, n3.subtreeFlags = 0, n3.deletions = null), !t3 && (e3 = e3.sibling, e3 !== null)) {
        $ = e3;
        return;
      }
      $ = e3 = n3;
    } while (e3 !== null);
    nd = 6, $ = null;
  }
  function $d(e3, t3, n3, r3, a3, o3, s3, c3, l3, u2, d3, f2) {
    e3.cancelPendingCommit = null;
    do
      cf();
    while (gd !== 0);
    if (qu & 6) throw Error(i2(327));
    if (t3 !== null) {
      if (t3 === e3.current) throw Error(i2(177));
      e3 === Ju && ($ = Ju = null, Yu = 0), vd = t3, _d = e3, yd = n3, xd = a3, Sd = r3, ef(e3, t3, n3, s3, c3, l3, f2);
    }
  }
  function ef(e3, t3, n3, r3, i3, a3, o3) {
    var s3 = t3.lanes | t3.childLanes;
    if (bd = s3, s3 |= _i2, ut2(e3, n3, s3, r3, i3, a3), wd = null, (n3 & 335544064) === n3 ? (Td = Ta(e3), r3 = 10262) : (Td = null, r3 = 10256), (t3.subtreeFlags & r3) !== 0 || (t3.flags & r3) !== 0 ? (e3.callbackNode = null, e3.callbackPriority = 0, _f(Ue2, function() {
      return lf(), null;
    })) : (e3.callbackNode = null, e3.callbackPriority = 0), jl = false, r3 = !!(t3.flags & 13878), t3.subtreeFlags & 13878 || r3) {
      r3 = R2.T, R2.T = null, i3 = pe2.p, pe2.p = 2, a3 = qu, qu |= 4;
      try {
        ou(e3, t3, n3);
      } finally {
        qu = a3, pe2.p = i3, R2.T = r3;
      }
    }
    gd = 1, jl ? Cd = Mp(o3, e3.containerInfo, Td, rf, af, nf, of, lf, tf, null, null) : (rf(), af(), of());
  }
  function tf(e3) {
    gd !== 0 && (0, _d.onRecoverableError)(e3, { componentStack: null });
  }
  function nf() {
    gd === 3 && (gd = 0, Du(vd, _d), gd = 4);
  }
  function rf() {
    if (gd === 1) {
      gd = 0;
      var e3 = _d, t3 = vd, n3 = yd, r3 = !!(t3.flags & 13878);
      if (t3.subtreeFlags & 13878 || r3) {
        r3 = R2.T, R2.T = null;
        var i3 = pe2.p;
        pe2.p = 2;
        var a3 = qu;
        qu |= 4;
        try {
          ru = iu = false, Cu(t3, e3, n3), n3 = cp;
          var o3 = Wr2(e3.containerInfo), s3 = n3.focusedElem, c3 = n3.selectionRange;
          if (o3 !== s3 && s3 && s3.ownerDocument && Ur2(s3.ownerDocument.documentElement, s3)) {
            if (c3 !== null && U2(s3)) {
              var l3 = c3.start, u2 = c3.end;
              if (u2 === void 0 && (u2 = l3), `selectionStart` in s3) s3.selectionStart = l3, s3.selectionEnd = Math.min(u2, s3.value.length);
              else {
                var d3 = s3.ownerDocument || document, f2 = d3 && d3.defaultView || window;
                if (f2.getSelection) {
                  var p3 = f2.getSelection(), m2 = s3.textContent.length, h3 = Math.min(c3.start, m2), g3 = c3.end === void 0 ? h3 : Math.min(c3.end, m2);
                  !p3.extend && h3 > g3 && (o3 = g3, g3 = h3, h3 = o3);
                  var _3 = Hr2(s3, h3), v3 = Hr2(s3, g3);
                  if (_3 && v3 && (p3.rangeCount !== 1 || p3.anchorNode !== _3.node || p3.anchorOffset !== _3.offset || p3.focusNode !== v3.node || p3.focusOffset !== v3.offset)) {
                    var y3 = d3.createRange();
                    y3.setStart(_3.node, _3.offset), p3.removeAllRanges(), h3 > g3 ? (p3.addRange(y3), p3.extend(v3.node, v3.offset)) : (y3.setEnd(v3.node, v3.offset), p3.addRange(y3));
                  }
                }
              }
            }
            for (d3 = [], p3 = s3; p3 = p3.parentNode; ) p3.nodeType === 1 && d3.push({ element: p3, left: p3.scrollLeft, top: p3.scrollTop });
            for (typeof s3.focus == `function` && s3.focus(), s3 = 0; s3 < d3.length; s3++) {
              var b3 = d3[s3];
              b3.element.scrollLeft = b3.left, b3.element.scrollTop = b3.top;
            }
          }
          gh = !!sp, cp = sp = null;
        } finally {
          qu = a3, pe2.p = i3, R2.T = r3;
        }
      }
      e3.current = t3, gd = 2;
    }
  }
  function af() {
    if (gd === 2) {
      gd = 0;
      var e3 = _d, t3 = vd, n3 = !!(t3.flags & 8772);
      if (t3.subtreeFlags & 8772 || n3) {
        n3 = R2.T, R2.T = null;
        var r3 = pe2.p;
        pe2.p = 2;
        var i3 = qu;
        qu |= 4;
        try {
          cu(e3, t3.alternate, t3);
        } finally {
          qu = i3, pe2.p = r3, R2.T = n3;
        }
      }
      gd = 3;
    }
  }
  function of() {
    if (gd === 4 || gd === 3) {
      gd = 0;
      var e3 = Cd;
      Cd = null, Re2();
      var t3 = _d, n3 = vd, r3 = yd, i3 = Sd, a3 = (r3 & 335544064) === r3 ? 10262 : 10256;
      if ((n3.subtreeFlags & a3) !== 0 || (n3.flags & a3) !== 0 ? gd = 5 : (gd = 0, vd = _d = null, sf(t3, t3.pendingLanes)), a3 = t3.pendingLanes, a3 === 0 && (hd = null), ht2(r3), n3 = n3.stateNode, qe2 && typeof qe2.onCommitFiberRoot == `function`) try {
        qe2.onCommitFiberRoot(Ke2, n3, void 0, (n3.current.flags & 128) == 128);
      } catch {
      }
      if (i3 !== null) {
        n3 = R2.T, a3 = pe2.p, pe2.p = 2, R2.T = null;
        try {
          for (var o3 = t3.onRecoverableError, s3 = 0; s3 < i3.length; s3++) {
            var c3 = i3[s3];
            o3(c3.value, { componentStack: c3.stack });
          }
        } finally {
          R2.T = n3, pe2.p = a3;
        }
      }
      if (i3 = wd, o3 = Td, Td = null, i3 !== null && (wd = null, o3 === null && (o3 = []), e3 !== null)) for (c3 = 0; c3 < i3.length; c3++) n3 = (0, i3[c3])(o3), n3 !== void 0 && e3.finished.finally(n3);
      yd & 3 && cf(), wf(t3), a3 = t3.pendingLanes, r3 & 261930 && a3 & 42 ? t3 === Dd ? Ed++ : (Ed = 0, Dd = t3) : (Ed = 0, Dd = null), Tf(0, false);
    }
  }
  function sf(e3, t3) {
    (e3.pooledCacheLanes &= t3) === 0 && (t3 = e3.pooledCache, t3 != null && (e3.pooledCache = null, Sa(t3)));
  }
  function cf() {
    return Cd !== null && (Cd.skipTransition(), Cd = null), rf(), af(), of(), lf();
  }
  function lf() {
    if (gd !== 5) return false;
    var e3 = _d, t3 = bd;
    bd = 0;
    var n3 = ht2(yd), r3 = R2.T, a3 = pe2.p;
    try {
      pe2.p = 32 > n3 ? 32 : n3, R2.T = null, n3 = xd, xd = null;
      var o3 = _d, s3 = yd;
      if (gd = 0, vd = _d = null, yd = 0, qu & 6) throw Error(i2(331));
      var c3 = qu;
      if (qu |= 4, Hu(o3.current), Pu(o3, o3.current, s3, n3), qu = c3, Tf(0, false), qe2 && typeof qe2.onPostCommitFiberRoot == `function`) try {
        qe2.onPostCommitFiberRoot(Ke2, o3);
      } catch {
      }
      return true;
    } finally {
      pe2.p = a3, R2.T = r3, sf(e3, t3);
    }
  }
  function uf(e3, t3, n3) {
    t3 = Fi2(n3, t3), t3 = yc(e3.stateNode, t3, 2), e3 = oo(e3, t3, 2), e3 !== null && (lt2(e3, 2), wf(e3));
  }
  function df(e3, t3, n3) {
    if (e3.tag === 3) uf(e3, e3, n3);
    else for (; t3 !== null; ) {
      if (t3.tag === 3) {
        uf(t3, e3, n3);
        break;
      }
      if (t3.tag === 1) {
        var r3 = t3.stateNode;
        if (typeof t3.type.getDerivedStateFromError == `function` || typeof r3.componentDidCatch == `function` && (hd === null || !hd.has(r3))) {
          e3 = Fi2(n3, e3), n3 = bc(2), r3 = oo(t3, n3, 2), r3 !== null && (xc(n3, r3, t3, e3), lt2(r3, 2), wf(r3));
          break;
        }
      }
      t3 = t3.return;
    }
  }
  function ff(e3, t3, n3) {
    var r3 = e3.pingCache;
    if (r3 === null) {
      r3 = e3.pingCache = new Ku();
      var i3 = /* @__PURE__ */ new Set();
      r3.set(t3, i3);
    } else i3 = r3.get(t3), i3 === void 0 && (i3 = /* @__PURE__ */ new Set(), r3.set(t3, i3));
    i3.has(n3) || (ed = true, i3.add(n3), e3 = pf.bind(null, e3, t3, n3), t3.then(e3, e3));
  }
  function pf(e3, t3, n3) {
    var r3 = e3.pingCache;
    r3 !== null && r3.delete(t3), e3.pingedLanes |= e3.suspendedLanes & n3, e3.warmLanes &= ~n3, Ju === e3 && (Yu & n3) === n3 && (nd === 4 || nd === 3 && (Yu & 62914560) === Yu && 300 > ze2() - dd ? qu & 2 ? ad |= n3 : Rd(e3, 0) : ad |= n3, sd === Yu && (sd = 0)), wf(e3);
  }
  function mf(e3, t3) {
    t3 === 0 && (t3 = st2()), e3 = xi2(e3, t3), e3 !== null && (lt2(e3, t3), wf(e3));
  }
  function hf(e3) {
    var t3 = e3.memoizedState, n3 = 0;
    t3 !== null && (n3 = t3.retryLane), mf(e3, n3);
  }
  function gf(e3, t3) {
    var n3 = 0;
    switch (e3.tag) {
      case 31:
      case 13:
        var r3 = e3.stateNode, a3 = e3.memoizedState;
        a3 !== null && (n3 = a3.retryLane);
        break;
      case 19:
        r3 = e3.stateNode;
        break;
      case 22:
        r3 = e3.stateNode._retryCache;
        break;
      default:
        throw Error(i2(314));
    }
    r3 !== null && r3.delete(t3), mf(e3, n3);
  }
  function _f(e3, t3) {
    return Ie2(e3, t3);
  }
  var vf = null, yf = null, bf = false, xf = false, Sf = false, Cf = 0;
  function wf(e3) {
    e3 !== yf && e3.next === null && (yf === null ? vf = yf = e3 : yf = yf.next = e3), xf = true, bf || (bf = true, jf());
  }
  function Tf(e3, t3) {
    if (!Sf && xf) {
      Sf = true;
      do
        for (var n3 = false, r3 = vf; r3 !== null; ) {
          if (!t3) {
            if (e3 !== 0) {
              var i3 = r3.pendingLanes;
              if (i3 === 0) var a3 = 0;
              else {
                var o3 = r3.suspendedLanes, s3 = r3.pingedLanes;
                a3 = (1 << 31 - Ye2(42 | e3) + 1) - 1, a3 &= i3 & ~(o3 & ~s3), a3 = a3 & 201326741 ? a3 & 201326741 | 1 : a3 ? a3 | 2 : 0;
              }
              a3 !== 0 && (n3 = true, Af(r3, a3));
            } else a3 = Yu, a3 = rt2(r3, r3 === Ju ? a3 : 0, r3.cancelPendingCommit !== null || r3.timeoutHandle !== -1), !(a3 & 3) || it2(r3, a3) || (n3 = true, Af(r3, a3));
          }
          r3 = r3.next;
        }
      while (n3);
      Sf = false;
    }
  }
  function Ef() {
    Df();
  }
  function Df() {
    xf = bf = false;
    var e3 = 0;
    Cf !== 0 && hp() && (e3 = Cf);
    for (var t3 = ze2(), n3 = null, r3 = vf; r3 !== null; ) {
      var i3 = r3.next, a3 = Of(r3, t3);
      a3 === 0 ? (r3.next = null, n3 === null ? vf = i3 : n3.next = i3, i3 === null && (yf = n3)) : (n3 = r3, (e3 !== 0 || a3 & 3) && (xf = true)), r3 = i3;
    }
    gd !== 0 && gd !== 5 || Tf(e3, false), Cf !== 0 && (Cf = 0);
  }
  function Of(e3, t3) {
    for (var n3 = e3.suspendedLanes, r3 = e3.pingedLanes, i3 = e3.expirationTimes, a3 = e3.pendingLanes & -62914561; 0 < a3; ) {
      var o3 = 31 - Ye2(a3), s3 = 1 << o3, c3 = i3[o3];
      c3 === -1 ? ((s3 & n3) === 0 || (s3 & r3) !== 0) && (i3[o3] = ot2(s3, t3)) : c3 <= t3 && (e3.expiredLanes |= s3), a3 &= ~s3;
    }
    if (t3 = Ju, n3 = Yu, n3 = rt2(e3, e3 === t3 ? n3 : 0, e3.cancelPendingCommit !== null || e3.timeoutHandle !== -1), r3 = e3.callbackNode, n3 === 0 || e3 === t3 && (Xu === 2 || Xu === 9) || e3.cancelPendingCommit !== null) return r3 !== null && r3 !== null && Le2(r3), e3.callbackNode = null, e3.callbackPriority = 0;
    if (!(n3 & 3) || it2(e3, n3)) {
      if (t3 = n3 & -n3, t3 === e3.callbackPriority) return t3;
      switch (r3 !== null && Le2(r3), ht2(n3)) {
        case 2:
        case 8:
          n3 = He2;
          break;
        case 32:
          n3 = Ue2;
          break;
        case 268435456:
          n3 = We2;
          break;
        default:
          n3 = Ue2;
      }
      return r3 = kf.bind(null, e3), n3 = Ie2(n3, r3), e3.callbackPriority = t3, e3.callbackNode = n3, t3;
    }
    return r3 !== null && r3 !== null && Le2(r3), e3.callbackPriority = 2, e3.callbackNode = null, 2;
  }
  function kf(e3, t3) {
    if (gd !== 0 && gd !== 5) return e3.callbackNode = null, e3.callbackPriority = 0, null;
    var n3 = e3.callbackNode;
    if (cf() && e3.callbackNode !== n3) return null;
    var r3 = Yu;
    return r3 = rt2(e3, e3 === Ju ? r3 : 0, e3.cancelPendingCommit !== null || e3.timeoutHandle !== -1), r3 === 0 ? null : (Md(e3, r3, t3), Of(e3, ze2()), e3.callbackNode != null && e3.callbackNode === n3 ? kf.bind(null, e3) : null);
  }
  function Af(e3, t3) {
    if (cf()) return null;
    Md(e3, t3, true);
  }
  function jf() {
    bp(function() {
      qu & 6 ? Ie2(Ve2, Ef) : Df();
    });
  }
  function Mf() {
    if (Cf === 0) {
      var e3 = Oa;
      e3 === 0 && (e3 = $e2, $e2 <<= 1, !($e2 & 261888) && ($e2 = 256)), Cf = e3;
    }
    return Cf;
  }
  function Nf(e3) {
    return e3 == null || typeof e3 == `symbol` || typeof e3 == `boolean` ? null : typeof e3 == `function` ? e3 : hn2(e3);
  }
  function Pf(e3, t3, n3, r3, i3) {
    if (t3 === `submit` && n3 && n3.stateNode === i3) {
      var a3 = Nf((i3[bt2] || null).action), o3 = r3.submitter;
      o3 && (t3 = (t3 = o3[bt2] || null) ? Nf(t3.formAction) : o3.getAttribute(`formAction`), t3 !== null && (a3 = t3, o3 = null));
      var s3 = new Ln2(`action`, `action`, null, r3, i3);
      e3.push({ event: s3, listeners: [{ instance: null, listener: function() {
        if (r3.defaultPrevented) {
          if (Cf !== 0) {
            var e4 = new FormData(i3, o3);
            Gs(n3, { pending: true, data: e4, method: i3.method, action: a3 }, null, e4);
          }
        } else typeof a3 == `function` && (s3.preventDefault(), e4 = new FormData(i3, o3), Gs(n3, { pending: true, data: e4, method: i3.method, action: a3 }, a3, e4));
      }, currentTarget: i3 }] });
    }
  }
  for (var Ff = 0; Ff < li2.length; Ff++) {
    var If = li2[Ff];
    ui2(If.toLowerCase(), `on` + (If[0].toUpperCase() + If.slice(1)));
  }
  ui2(ni2, `onAnimationEnd`), ui2(W2, `onAnimationIteration`), ui2(ri2, `onAnimationStart`), ui2(`dblclick`, `onDoubleClick`), ui2(`focusin`, `onFocus`), ui2(`focusout`, `onBlur`), ui2(ii2, `onTransitionRun`), ui2(ai2, `onTransitionStart`), ui2(oi2, `onTransitionCancel`), ui2(si2, `onTransitionEnd`), Rt2(`onMouseEnter`, [`mouseout`, `mouseover`]), Rt2(`onMouseLeave`, [`mouseout`, `mouseover`]), Rt2(`onPointerEnter`, [`pointerout`, `pointerover`]), Rt2(`onPointerLeave`, [`pointerout`, `pointerover`]), Lt2(`onChange`, `change click focusin focusout input keydown keyup selectionchange`.split(` `)), Lt2(`onSelect`, `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)), Lt2(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]), Lt2(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)), Lt2(`onCompositionStart`, `compositionstart focusout keydown keypress keyup mousedown`.split(` `)), Lt2(`onCompositionUpdate`, `compositionupdate focusout keydown keypress keyup mousedown`.split(` `));
  var Lf = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `), Rf = new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(Lf));
  function zf(e3, t3) {
    t3 = !!(t3 & 4);
    for (var n3 = 0; n3 < e3.length; n3++) {
      var r3 = e3[n3], i3 = r3.event;
      r3 = r3.listeners;
      e: {
        var a3 = void 0;
        if (t3) for (var o3 = r3.length - 1; 0 <= o3; o3--) {
          var s3 = r3[o3], c3 = s3.instance, l3 = s3.currentTarget;
          if (s3 = s3.listener, c3 !== a3 && i3.isPropagationStopped()) break e;
          a3 = s3, i3.currentTarget = l3;
          try {
            a3(i3);
          } catch (e4) {
            mi2(e4);
          }
          i3.currentTarget = null, a3 = c3;
        }
        else for (o3 = 0; o3 < r3.length; o3++) {
          if (s3 = r3[o3], c3 = s3.instance, l3 = s3.currentTarget, s3 = s3.listener, c3 !== a3 && i3.isPropagationStopped()) break e;
          a3 = s3, i3.currentTarget = l3;
          try {
            a3(i3);
          } catch (e4) {
            mi2(e4);
          }
          i3.currentTarget = null, a3 = c3;
        }
      }
    }
  }
  function Bf(e3, t3) {
    var n3 = t3[St2];
    n3 === void 0 && (n3 = t3[St2] = /* @__PURE__ */ new Set());
    var r3 = e3 + `__bubble`;
    n3.has(r3) || (Wf(t3, e3, 2, false), n3.add(r3));
  }
  function Vf(e3, t3, n3) {
    var r3 = 0;
    t3 && (r3 |= 4), Wf(n3, e3, r3, t3);
  }
  var Hf = `_reactListening` + Math.random().toString(36).slice(2);
  function Uf(e3) {
    if (!e3[Hf]) {
      e3[Hf] = true, Ft2.forEach(function(t4) {
        t4 !== `selectionchange` && (Rf.has(t4) || Vf(t4, false, e3), Vf(t4, true, e3));
      });
      var t3 = e3.nodeType === 9 ? e3 : e3.ownerDocument;
      t3 === null || t3[Hf] || (t3[Hf] = true, Vf(`selectionchange`, false, t3));
    }
  }
  function Wf(e3, t3, n3, r3) {
    switch (Ch(t3)) {
      case 2:
        var i3 = _h;
        break;
      case 8:
        i3 = vh;
        break;
      default:
        i3 = yh;
    }
    n3 = i3.bind(null, t3, n3, e3), i3 = void 0, !En2 || t3 !== `touchstart` && t3 !== `touchmove` && t3 !== `wheel` || (i3 = true), r3 ? i3 === void 0 ? e3.addEventListener(t3, n3, true) : e3.addEventListener(t3, n3, { capture: true, passive: i3 }) : i3 === void 0 ? e3.addEventListener(t3, n3, false) : e3.addEventListener(t3, n3, { passive: i3 });
  }
  function Gf(e3, t3, n3, r3, i3) {
    var a3 = r3;
    if (!(t3 & 1) && !(t3 & 2) && r3 !== null) e: for (; ; ) {
      if (r3 === null) return;
      var s3 = r3.tag;
      if (s3 === 3 || s3 === 4) {
        var c3 = r3.stateNode.containerInfo;
        if (c3 === i3) break;
        if (s3 === 4) for (s3 = r3.return; s3 !== null; ) {
          var l3 = s3.tag;
          if ((l3 === 3 || l3 === 4) && s3.stateNode.containerInfo === i3) return;
          s3 = s3.return;
        }
        for (; c3 !== null; ) {
          if (s3 = kt2(c3), s3 === null) return;
          if (l3 = s3.tag, l3 === 5 || l3 === 6 || l3 === 26 || l3 === 27) {
            r3 = a3 = s3;
            continue e;
          }
          c3 = c3.parentNode;
        }
      }
      r3 = r3.return;
    }
    Cn2(function() {
      var r4 = a3, i4 = vn2(n3), s4 = [];
      e: {
        var c4 = ci2.get(e3);
        if (c4 !== void 0) {
          var l4 = Ln2, u2 = e3;
          switch (e3) {
            case `keypress`:
              if (Mn2(n3) === 0) break e;
            case `keydown`:
            case `keyup`:
              l4 = tr2;
              break;
            case `focusin`:
              u2 = `focus`, l4 = Kn2;
              break;
            case `focusout`:
              u2 = `blur`, l4 = Kn2;
              break;
            case `beforeblur`:
            case `afterblur`:
              l4 = Kn2;
              break;
            case `click`:
              if (n3.button === 2) break e;
            case `auxclick`:
            case `dblclick`:
            case `mousedown`:
            case `mousemove`:
            case `mouseup`:
            case `mouseout`:
            case `mouseover`:
            case `contextmenu`:
              l4 = Wn2;
              break;
            case `drag`:
            case `dragend`:
            case `dragenter`:
            case `dragexit`:
            case `dragleave`:
            case `dragover`:
            case `dragstart`:
            case `drop`:
              l4 = Gn2;
              break;
            case `touchcancel`:
            case `touchend`:
            case `touchmove`:
            case `touchstart`:
              l4 = ir2;
              break;
            case ni2:
            case W2:
            case ri2:
              l4 = qn2;
              break;
            case si2:
              l4 = ar2;
              break;
            case `scroll`:
            case `scrollend`:
              l4 = zn2;
              break;
            case `wheel`:
              l4 = or2;
              break;
            case `copy`:
            case `cut`:
            case `paste`:
              l4 = Jn2;
              break;
            case `gotpointercapture`:
            case `lostpointercapture`:
            case `pointercancel`:
            case `pointerdown`:
            case `pointermove`:
            case `pointerout`:
            case `pointerover`:
            case `pointerup`:
              l4 = nr2;
              break;
            case `submit`:
              l4 = rr2;
              break;
            case `toggle`:
            case `beforetoggle`:
              l4 = sr2;
          }
          var d3 = !!(t3 & 4), f2 = !d3 && (e3 === `scroll` || e3 === `scrollend`), p3 = d3 ? c4 === null ? null : c4 + `Capture` : c4;
          d3 = [];
          for (var m2 = r4, h3; m2 !== null; ) {
            var g3 = m2;
            if (h3 = g3.stateNode, g3 = g3.tag, g3 !== 5 && g3 !== 26 && g3 !== 27 || h3 === null || p3 === null || (g3 = wn2(m2, p3), g3 != null && d3.push(Kf(m2, g3, h3))), f2) break;
            m2 = m2.return;
          }
          0 < d3.length && (c4 = new l4(c4, u2, null, n3, i4), s4.push({ event: c4, listeners: d3 }));
        }
      }
      if (!(t3 & 7)) {
        e: {
          if (l4 = e3 === `mouseover` || e3 === `pointerover`, c4 = e3 === `mouseout` || e3 === `pointerout`, l4 && n3 !== _n2 && (u2 = n3.relatedTarget || n3.fromElement) && (kt2(u2) || u2[xt2])) break e;
          (c4 || l4) && (u2 = i4.window === i4 ? i4 : (l4 = i4.ownerDocument) ? l4.defaultView || l4.parentWindow : window, c4 ? (l4 = n3.relatedTarget || n3.toElement, c4 = r4, l4 = l4 ? kt2(l4) : null, l4 !== null && (f2 = o2(l4), d3 = l4.tag, l4 !== f2 || d3 !== 5 && d3 !== 27 && d3 !== 6) && (l4 = null)) : (c4 = null, l4 = r4), c4 !== l4 && (d3 = Wn2, g3 = `onMouseLeave`, p3 = `onMouseEnter`, m2 = `mouse`, (e3 === `pointerout` || e3 === `pointerover`) && (d3 = nr2, g3 = `onPointerLeave`, p3 = `onPointerEnter`, m2 = `pointer`), f2 = c4 == null ? u2 : jt2(c4), h3 = l4 == null ? u2 : jt2(l4), u2 = new d3(g3, m2 + `leave`, c4, n3, i4), u2.target = f2, u2.relatedTarget = h3, g3 = null, kt2(i4) === r4 && (d3 = new d3(p3, m2 + `enter`, l4, n3, i4), d3.target = h3, d3.relatedTarget = f2, g3 = d3), f2 = g3, d3 = c4 && l4 ? E2(c4, l4, Jf) : null, c4 !== null && Yf(s4, u2, c4, d3, false), l4 !== null && f2 !== null && Yf(s4, f2, l4, d3, true)));
        }
        e: {
          if (c4 = r4 ? jt2(r4) : window, l4 = c4.nodeName && c4.nodeName.toLowerCase(), l4 === `select` || l4 === `input` && c4.type === `file`) var _3 = Er2;
          else if (br2(c4)) {
            if (Dr2) _3 = Ir2;
            else {
              _3 = Pr2;
              var v3 = Nr2;
            }
          } else l4 = c4.nodeName, !l4 || l4.toLowerCase() !== `input` || c4.type !== `checkbox` && c4.type !== `radio` ? r4 && fn2(r4.elementType) && (_3 = Er2) : _3 = Fr2;
          if (_3 &&= _3(e3, r4)) {
            xr2(s4, _3, n3, i4);
            break e;
          }
          v3 && v3(e3, c4, r4);
        }
        switch (v3 = r4 ? jt2(r4) : window, e3) {
          case `focusin`:
            (br2(v3) || v3.contentEditable === `true`) && (Kr2 = v3, qr2 = r4, Jr2 = null);
            break;
          case `focusout`:
            Jr2 = qr2 = Kr2 = null;
            break;
          case `mousedown`:
            Yr2 = true;
            break;
          case `contextmenu`:
          case `mouseup`:
          case `dragend`:
            Yr2 = false, Xr2(s4, n3, i4);
            break;
          case `selectionchange`:
            if (Gr2) break;
          case `keydown`:
          case `keyup`:
            Xr2(s4, n3, i4);
        }
        var y3;
        if (lr2) e: {
          switch (e3) {
            case `compositionstart`:
              var b3 = `onCompositionStart`;
              break e;
            case `compositionend`:
              b3 = `onCompositionEnd`;
              break e;
            case `compositionupdate`:
              b3 = `onCompositionUpdate`;
              break e;
          }
          b3 = void 0;
        }
        else gr2 ? H2(e3, n3) && (b3 = `onCompositionEnd`) : e3 === `keydown` && n3.keyCode === 229 && (b3 = `onCompositionStart`);
        b3 && (fr2 && n3.locale !== `ko` && (gr2 || b3 !== `onCompositionStart` ? b3 === `onCompositionEnd` && gr2 && (y3 = jn2()) : (On2 = i4, kn2 = `value` in On2 ? On2.value : On2.textContent, gr2 = true)), v3 = qf(r4, b3), 0 < v3.length && (b3 = new Yn2(b3, e3, null, n3, i4), s4.push({ event: b3, listeners: v3 }), y3 ? b3.data = y3 : (y3 = hr2(n3), y3 !== null && (b3.data = y3)))), (y3 = dr2 ? _r2(e3, n3) : vr2(e3, n3)) && (b3 = qf(r4, `onBeforeInput`), 0 < b3.length && (v3 = new Yn2(`onBeforeInput`, `beforeinput`, null, n3, i4), s4.push({ event: v3, listeners: b3 }), v3.data = y3)), Pf(s4, e3, r4, n3, i4);
      }
      zf(s4, t3);
    });
  }
  function Kf(e3, t3, n3) {
    return { instance: e3, listener: t3, currentTarget: n3 };
  }
  function qf(e3, t3) {
    for (var n3 = t3 + `Capture`, r3 = []; e3 !== null; ) {
      var i3 = e3, a3 = i3.stateNode;
      if (i3 = i3.tag, i3 !== 5 && i3 !== 26 && i3 !== 27 || a3 === null || (i3 = wn2(e3, n3), i3 != null && r3.unshift(Kf(e3, i3, a3)), i3 = wn2(e3, t3), i3 != null && r3.push(Kf(e3, i3, a3))), e3.tag === 3) return r3;
      e3 = e3.return;
    }
    return [];
  }
  function Jf(e3) {
    if (e3 === null) return null;
    do
      e3 = e3.return;
    while (e3 && e3.tag !== 5 && e3.tag !== 27);
    return e3 || null;
  }
  function Yf(e3, t3, n3, r3, i3) {
    for (var a3 = t3._reactName, o3 = []; n3 !== null && n3 !== r3; ) {
      var s3 = n3, c3 = s3.alternate, l3 = s3.stateNode;
      if (s3 = s3.tag, c3 !== null && c3 === r3) break;
      s3 !== 5 && s3 !== 26 && s3 !== 27 || l3 === null || (c3 = l3, i3 ? (l3 = wn2(n3, a3), l3 != null && o3.unshift(Kf(n3, l3, c3))) : i3 || (l3 = wn2(n3, a3), l3 != null && o3.push(Kf(n3, l3, c3)))), n3 = n3.return;
    }
    o3.length !== 0 && e3.push({ event: t3, listeners: o3 });
  }
  var Xf = /\r\n?/g, Zf = /\u0000|\uFFFD/g;
  function Qf(e3) {
    return (typeof e3 == `string` ? e3 : `` + e3).replace(Xf, `
`).replace(Zf, ``);
  }
  function $f(e3, t3) {
    return t3 = Qf(t3), Qf(e3) === t3;
  }
  function ep(e3, t3, n3, r3, a3, o3) {
    switch (n3) {
      case `children`:
        if (typeof r3 == `string`) t3 === `body` || t3 === `textarea` && r3 === `` || cn2(e3, r3);
        else if (typeof r3 == `number` || typeof r3 == `bigint`) t3 !== `body` && cn2(e3, `` + r3);
        else return;
        break;
      case `className`:
        Kt2(e3, `class`, r3);
        break;
      case `tabIndex`:
        Kt2(e3, `tabindex`, r3);
        break;
      case `dir`:
      case `role`:
      case `viewBox`:
      case `width`:
      case `height`:
        Kt2(e3, n3, r3);
        break;
      case `style`:
        dn2(e3, r3, o3);
        return;
      case `data`:
        if (t3 !== `object`) {
          Kt2(e3, `data`, r3);
          break;
        }
      case `src`:
      case `href`:
        if (r3 === `` && (t3 !== `a` || n3 !== `href`) || r3 == null || typeof r3 == `function` || typeof r3 == `symbol` || typeof r3 == `boolean`) {
          e3.removeAttribute(n3);
          break;
        }
        r3 = hn2(r3), e3.setAttribute(n3, r3);
        break;
      case `action`:
      case `formAction`:
        if (typeof r3 == `function`) {
          e3.setAttribute(n3, `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);
          break;
        }
        if (typeof o3 == `function` && (n3 === `formAction` ? (t3 !== `input` && ep(e3, t3, `name`, a3.name, a3, null), ep(e3, t3, `formEncType`, a3.formEncType, a3, null), ep(e3, t3, `formMethod`, a3.formMethod, a3, null), ep(e3, t3, `formTarget`, a3.formTarget, a3, null)) : (ep(e3, t3, `encType`, a3.encType, a3, null), ep(e3, t3, `method`, a3.method, a3, null), ep(e3, t3, `target`, a3.target, a3, null))), r3 == null || typeof r3 == `symbol` || typeof r3 == `boolean`) {
          e3.removeAttribute(n3);
          break;
        }
        r3 = hn2(r3), e3.setAttribute(n3, r3);
        break;
      case `onClick`:
        r3 != null && (e3.onclick = gn2);
        return;
      case `onScroll`:
        r3 != null && Bf(`scroll`, e3);
        return;
      case `onScrollEnd`:
        r3 != null && Bf(`scrollend`, e3);
        return;
      case `dangerouslySetInnerHTML`:
        if (r3 != null) {
          if (typeof r3 != `object` || !(`__html` in r3)) throw Error(i2(61));
          if (n3 = r3.__html, n3 != null) {
            if (a3.children != null) throw Error(i2(60));
            o3?.__html !== n3 && (e3.innerHTML = n3);
          }
        }
        break;
      case `multiple`:
        e3.multiple = r3 && typeof r3 != `function` && typeof r3 != `symbol`;
        break;
      case `muted`:
        e3.muted = r3 && typeof r3 != `function` && typeof r3 != `symbol`;
        break;
      case `suppressContentEditableWarning`:
      case `suppressHydrationWarning`:
      case `defaultValue`:
      case `defaultChecked`:
      case `innerHTML`:
      case `ref`:
      case `autoFocus`:
        break;
      case `xlinkHref`:
        if (r3 == null || typeof r3 == `function` || typeof r3 == `boolean` || typeof r3 == `symbol`) {
          e3.removeAttribute(`xlink:href`);
          break;
        }
        n3 = hn2(r3), e3.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n3);
        break;
      case `contentEditable`:
      case `spellCheck`:
      case `draggable`:
      case `value`:
      case `autoReverse`:
      case `externalResourcesRequired`:
      case `focusable`:
      case `preserveAlpha`:
        r3 != null && typeof r3 != `function` && typeof r3 != `symbol` ? e3.setAttribute(n3, r3) : e3.removeAttribute(n3);
        break;
      case `inert`:
      case `allowFullScreen`:
      case `async`:
      case `autoPlay`:
      case `controls`:
      case `credentialless`:
      case `default`:
      case `defer`:
      case `disabled`:
      case `disablePictureInPicture`:
      case `disableRemotePlayback`:
      case `formNoValidate`:
      case `hidden`:
      case `loop`:
      case `noModule`:
      case `noValidate`:
      case `open`:
      case `playsInline`:
      case `readOnly`:
      case `required`:
      case `reversed`:
      case `scoped`:
      case `seamless`:
      case `itemScope`:
        r3 && typeof r3 != `function` && typeof r3 != `symbol` ? e3.setAttribute(n3, ``) : e3.removeAttribute(n3);
        break;
      case `capture`:
      case `download`:
        true === r3 ? e3.setAttribute(n3, ``) : false !== r3 && r3 != null && typeof r3 != `function` && typeof r3 != `symbol` ? e3.setAttribute(n3, r3) : e3.removeAttribute(n3);
        break;
      case `cols`:
      case `rows`:
      case `size`:
      case `span`:
        r3 != null && typeof r3 != `function` && typeof r3 != `symbol` && !isNaN(r3) && 1 <= r3 ? e3.setAttribute(n3, r3) : e3.removeAttribute(n3);
        break;
      case `rowSpan`:
      case `start`:
        r3 == null || typeof r3 == `function` || typeof r3 == `symbol` || isNaN(r3) ? e3.removeAttribute(n3) : e3.setAttribute(n3, r3);
        break;
      case `popover`:
        Bf(`beforetoggle`, e3), Bf(`toggle`, e3), Gt2(e3, `popover`, r3);
        break;
      case `xlinkActuate`:
        qt2(e3, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r3);
        break;
      case `xlinkArcrole`:
        qt2(e3, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r3);
        break;
      case `xlinkRole`:
        qt2(e3, `http://www.w3.org/1999/xlink`, `xlink:role`, r3);
        break;
      case `xlinkShow`:
        qt2(e3, `http://www.w3.org/1999/xlink`, `xlink:show`, r3);
        break;
      case `xlinkTitle`:
        qt2(e3, `http://www.w3.org/1999/xlink`, `xlink:title`, r3);
        break;
      case `xlinkType`:
        qt2(e3, `http://www.w3.org/1999/xlink`, `xlink:type`, r3);
        break;
      case `xmlBase`:
        qt2(e3, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r3);
        break;
      case `xmlLang`:
        qt2(e3, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r3);
        break;
      case `xmlSpace`:
        qt2(e3, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r3);
        break;
      case `is`:
        Gt2(e3, `is`, r3);
        break;
      case `innerText`:
      case `textContent`:
        return;
      default:
        if (!(2 < n3.length) || n3[0] !== `o` && n3[0] !== `O` || n3[1] !== `n` && n3[1] !== `N`) n3 = pn2.get(n3) || n3, Gt2(e3, n3, r3);
        else return;
    }
    Ut2 = true;
  }
  function tp(e3, t3, n3, r3, a3, o3) {
    switch (n3) {
      case `style`:
        dn2(e3, r3, o3);
        return;
      case `dangerouslySetInnerHTML`:
        if (r3 != null) {
          if (typeof r3 != `object` || !(`__html` in r3)) throw Error(i2(61));
          if (n3 = r3.__html, n3 != null) {
            if (a3.children != null) throw Error(i2(60));
            o3?.__html !== n3 && (e3.innerHTML = n3);
          }
        }
        break;
      case `children`:
        if (typeof r3 == `string`) cn2(e3, r3);
        else if (typeof r3 == `number` || typeof r3 == `bigint`) cn2(e3, `` + r3);
        else return;
        break;
      case `onScroll`:
        r3 != null && Bf(`scroll`, e3);
        return;
      case `onScrollEnd`:
        r3 != null && Bf(`scrollend`, e3);
        return;
      case `onClick`:
        r3 != null && (e3.onclick = gn2);
        return;
      case `suppressContentEditableWarning`:
      case `suppressHydrationWarning`:
      case `innerHTML`:
      case `ref`:
      case `innerText`:
      case `textContent`:
        return;
      default:
        if (!It2.hasOwnProperty(n3)) e: {
          if (n3[0] === `o` && n3[1] === `n` && (a3 = n3.endsWith(`Capture`), o3 = n3.slice(2, a3 ? n3.length - 7 : void 0), t3 = e3[bt2] || null, t3 = t3 == null ? null : t3[n3], typeof t3 == `function` && e3.removeEventListener(o3, t3, a3), typeof r3 == `function`)) {
            typeof t3 != `function` && t3 !== null && (n3 in e3 ? e3[n3] = null : e3.hasAttribute(n3) && e3.removeAttribute(n3)), e3.addEventListener(o3, r3, a3);
            break e;
          }
          Ut2 = true, n3 in e3 ? e3[n3] = r3 : true === r3 ? e3.setAttribute(n3, ``) : Gt2(e3, n3, r3);
        }
        return;
    }
    Ut2 = true;
  }
  function np(e3, t3, n3) {
    switch (t3) {
      case `div`:
      case `span`:
      case `svg`:
      case `path`:
      case `a`:
      case `g`:
      case `p`:
      case `li`:
        break;
      case `img`:
        Bf(`error`, e3), Bf(`load`, e3);
        var r3 = false, a3 = false, o3;
        for (o3 in n3) if (n3.hasOwnProperty(o3)) {
          var s3 = n3[o3];
          if (s3 != null) switch (o3) {
            case `src`:
              r3 = true;
              break;
            case `srcSet`:
              a3 = true;
              break;
            case `children`:
            case `dangerouslySetInnerHTML`:
              throw Error(i2(137, t3));
            default:
              ep(e3, t3, o3, s3, n3, null);
          }
        }
        a3 && ep(e3, t3, `srcSet`, n3.srcSet, n3, null), r3 && ep(e3, t3, `src`, n3.src, n3, null);
        return;
      case `input`:
        Bf(`invalid`, e3);
        var c3 = o3 = s3 = a3 = null, l3 = null, u2 = null;
        for (r3 in n3) if (n3.hasOwnProperty(r3)) {
          var d3 = n3[r3];
          if (d3 != null) switch (r3) {
            case `name`:
              a3 = d3;
              break;
            case `type`:
              s3 = d3;
              break;
            case `checked`:
              l3 = d3;
              break;
            case `defaultChecked`:
              u2 = d3;
              break;
            case `value`:
              o3 = d3;
              break;
            case `defaultValue`:
              c3 = d3;
              break;
            case `children`:
            case `dangerouslySetInnerHTML`:
              if (d3 != null) throw Error(i2(137, t3));
              break;
            default:
              ep(e3, t3, r3, d3, n3, null);
          }
        }
        nn2(e3, o3, c3, l3, u2, s3, a3, false);
        return;
      case `select`:
        for (a3 in Bf(`invalid`, e3), r3 = s3 = o3 = null, n3) if (n3.hasOwnProperty(a3) && (c3 = n3[a3], c3 != null)) switch (a3) {
          case `value`:
            o3 = c3;
            break;
          case `defaultValue`:
            s3 = c3;
            break;
          case `multiple`:
            r3 = c3;
          default:
            ep(e3, t3, a3, c3, n3, null);
        }
        t3 = o3, n3 = s3, e3.multiple = !!r3, t3 == null ? n3 != null && an2(e3, !!r3, n3, true) : an2(e3, !!r3, t3, false);
        return;
      case `textarea`:
        for (s3 in Bf(`invalid`, e3), o3 = a3 = r3 = null, n3) if (n3.hasOwnProperty(s3) && (c3 = n3[s3], c3 != null)) switch (s3) {
          case `value`:
            r3 = c3;
            break;
          case `defaultValue`:
            a3 = c3;
            break;
          case `children`:
            o3 = c3;
            break;
          case `dangerouslySetInnerHTML`:
            if (c3 != null) throw Error(i2(91));
            break;
          default:
            ep(e3, t3, s3, c3, n3, null);
        }
        sn2(e3, r3, a3, o3);
        return;
      case `option`:
        for (l3 in n3) n3.hasOwnProperty(l3) && (r3 = n3[l3], r3 != null) && (l3 === `selected` ? e3.selected = r3 && typeof r3 != `function` && typeof r3 != `symbol` : ep(e3, t3, l3, r3, n3, null));
        return;
      case `dialog`:
        Bf(`beforetoggle`, e3), Bf(`toggle`, e3), Bf(`cancel`, e3), Bf(`close`, e3);
        break;
      case `iframe`:
      case `object`:
        Bf(`load`, e3);
        break;
      case `video`:
      case `audio`:
        for (r3 = 0; r3 < Lf.length; r3++) Bf(Lf[r3], e3);
        break;
      case `image`:
        Bf(`error`, e3), Bf(`load`, e3);
        break;
      case `details`:
        Bf(`toggle`, e3);
        break;
      case `embed`:
      case `source`:
      case `link`:
        Bf(`error`, e3), Bf(`load`, e3);
      case `area`:
      case `base`:
      case `br`:
      case `col`:
      case `hr`:
      case `keygen`:
      case `meta`:
      case `param`:
      case `track`:
      case `wbr`:
      case `menuitem`:
        for (u2 in n3) if (n3.hasOwnProperty(u2) && (r3 = n3[u2], r3 != null)) switch (u2) {
          case `children`:
          case `dangerouslySetInnerHTML`:
            throw Error(i2(137, t3));
          default:
            ep(e3, t3, u2, r3, n3, null);
        }
        return;
      default:
        if (fn2(t3)) {
          for (d3 in n3) n3.hasOwnProperty(d3) && (r3 = n3[d3], r3 !== void 0 && tp(e3, t3, d3, r3, n3, void 0));
          return;
        }
    }
    for (c3 in n3) n3.hasOwnProperty(c3) && (r3 = n3[c3], r3 != null && ep(e3, t3, c3, r3, n3, null));
  }
  var rp = {};
  function ip(e3, t3, n3, r3) {
    switch (t3) {
      case `div`:
      case `span`:
      case `svg`:
      case `path`:
      case `a`:
      case `g`:
      case `p`:
      case `li`:
        break;
      case `input`:
        var a3 = null, o3 = null, s3 = null, c3 = null, l3 = null, u2 = null, d3 = null;
        for (m2 in n3) {
          var f2 = n3[m2];
          if (n3.hasOwnProperty(m2) && f2 != null) switch (m2) {
            case `checked`:
            case `value`:
              break;
            case `defaultValue`:
              l3 = f2;
            default:
              r3.hasOwnProperty(m2) || ep(e3, t3, m2, null, r3, f2);
          }
        }
        for (var p3 in r3) {
          var m2 = r3[p3];
          if (f2 = n3[p3], r3.hasOwnProperty(p3) && (m2 != null || f2 != null)) switch (p3) {
            case `type`:
              m2 !== f2 && (Ut2 = true), o3 = m2;
              break;
            case `name`:
              m2 !== f2 && (Ut2 = true), a3 = m2;
              break;
            case `checked`:
              m2 !== f2 && (Ut2 = true), u2 = m2;
              break;
            case `defaultChecked`:
              m2 !== f2 && (Ut2 = true), d3 = m2;
              break;
            case `value`:
              m2 !== f2 && (Ut2 = true), s3 = m2;
              break;
            case `defaultValue`:
              m2 !== f2 && (Ut2 = true), c3 = m2;
              break;
            case `children`:
            case `dangerouslySetInnerHTML`:
              if (m2 != null) throw Error(i2(137, t3));
              break;
            default:
              m2 !== f2 && ep(e3, t3, p3, m2, r3, f2);
          }
        }
        tn2(e3, s3, c3, l3, u2, d3, o3, a3);
        return;
      case `select`:
        for (o3 in m2 = s3 = c3 = p3 = null, n3) if (l3 = n3[o3], n3.hasOwnProperty(o3) && l3 != null) switch (o3) {
          case `value`:
            break;
          case `multiple`:
            m2 = l3;
          default:
            r3.hasOwnProperty(o3) || ep(e3, t3, o3, null, r3, l3);
        }
        for (a3 in r3) if (o3 = r3[a3], l3 = n3[a3], r3.hasOwnProperty(a3) && (o3 != null || l3 != null)) switch (a3) {
          case `value`:
            o3 !== l3 && (Ut2 = true), p3 = o3;
            break;
          case `defaultValue`:
            o3 !== l3 && (Ut2 = true), c3 = o3;
            break;
          case `multiple`:
            o3 !== l3 && (Ut2 = true), s3 = o3;
          default:
            o3 !== l3 && ep(e3, t3, a3, o3, r3, l3);
        }
        t3 = c3, n3 = s3, r3 = m2, p3 == null ? !!r3 != !!n3 && (t3 == null ? an2(e3, !!n3, n3 ? [] : ``, false) : an2(e3, !!n3, t3, true)) : an2(e3, !!n3, p3, false);
        return;
      case `textarea`:
        for (c3 in m2 = p3 = null, n3) if (a3 = n3[c3], n3.hasOwnProperty(c3) && a3 != null && !r3.hasOwnProperty(c3)) switch (c3) {
          case `value`:
          case `children`:
            break;
          default:
            ep(e3, t3, c3, null, r3, a3);
        }
        for (s3 in r3) if (a3 = r3[s3], o3 = n3[s3], r3.hasOwnProperty(s3) && (a3 != null || o3 != null)) switch (s3) {
          case `value`:
            a3 !== o3 && (Ut2 = true), p3 = a3;
            break;
          case `defaultValue`:
            a3 !== o3 && (Ut2 = true), m2 = a3;
            break;
          case `children`:
            break;
          case `dangerouslySetInnerHTML`:
            if (a3 != null) throw Error(i2(91));
            break;
          default:
            a3 !== o3 && ep(e3, t3, s3, a3, r3, o3);
        }
        on2(e3, p3, m2);
        return;
      case `option`:
        for (var h3 in n3) p3 = n3[h3], n3.hasOwnProperty(h3) && p3 != null && !r3.hasOwnProperty(h3) && (h3 === `selected` ? e3.selected = false : ep(e3, t3, h3, null, r3, p3));
        for (l3 in r3) p3 = r3[l3], m2 = n3[l3], r3.hasOwnProperty(l3) && p3 !== m2 && (p3 != null || m2 != null) && (l3 === `selected` ? (p3 !== m2 && (Ut2 = true), e3.selected = p3 && typeof p3 != `function` && typeof p3 != `symbol`) : ep(e3, t3, l3, p3, r3, m2));
        return;
      case `img`:
      case `link`:
      case `area`:
      case `base`:
      case `br`:
      case `col`:
      case `embed`:
      case `hr`:
      case `keygen`:
      case `meta`:
      case `param`:
      case `source`:
      case `track`:
      case `wbr`:
      case `menuitem`:
        for (var g3 in n3) p3 = n3[g3], n3.hasOwnProperty(g3) && p3 != null && !r3.hasOwnProperty(g3) && ep(e3, t3, g3, null, r3, p3);
        for (u2 in r3) if (p3 = r3[u2], m2 = n3[u2], r3.hasOwnProperty(u2) && p3 !== m2 && (p3 != null || m2 != null)) switch (u2) {
          case `children`:
          case `dangerouslySetInnerHTML`:
            if (p3 != null) throw Error(i2(137, t3));
            break;
          default:
            ep(e3, t3, u2, p3, r3, m2);
        }
        return;
      default:
        if (fn2(t3)) {
          for (var _3 in n3) p3 = n3[_3], n3.hasOwnProperty(_3) && p3 !== void 0 && !r3.hasOwnProperty(_3) && tp(e3, t3, _3, void 0, r3, p3);
          for (d3 in r3) p3 = r3[d3], m2 = n3[d3], !r3.hasOwnProperty(d3) || p3 === m2 || p3 === void 0 && m2 === void 0 || tp(e3, t3, d3, p3, r3, m2);
          return;
        }
    }
    for (var v3 in n3) p3 = n3[v3], n3.hasOwnProperty(v3) && p3 != null && !r3.hasOwnProperty(v3) && ep(e3, t3, v3, null, r3, p3);
    for (f2 in r3) p3 = r3[f2], m2 = n3[f2], !r3.hasOwnProperty(f2) || p3 === m2 || p3 == null && m2 == null || ep(e3, t3, f2, p3, r3, m2);
  }
  function ap(e3) {
    switch (e3) {
      case `css`:
      case `script`:
      case `font`:
      case `img`:
      case `image`:
      case `input`:
      case `link`:
        return true;
      default:
        return false;
    }
  }
  function op() {
    if (typeof performance.getEntriesByType == `function`) {
      for (var e3 = 0, t3 = 0, n3 = performance.getEntriesByType(`resource`), r3 = 0; r3 < n3.length; r3++) {
        var i3 = n3[r3], a3 = i3.transferSize, o3 = i3.initiatorType, s3 = i3.duration;
        if (a3 && s3 && ap(o3)) {
          for (o3 = 0, s3 = i3.responseEnd, r3 += 1; r3 < n3.length; r3++) {
            var c3 = n3[r3], l3 = c3.startTime;
            if (l3 > s3) break;
            var u2 = c3.transferSize, d3 = c3.initiatorType;
            u2 && ap(d3) && (c3 = c3.responseEnd, o3 += u2 * (c3 < s3 ? 1 : (s3 - l3) / (c3 - l3)));
          }
          if (--r3, t3 += 8 * (a3 + o3) / (i3.duration / 1e3), e3++, 10 < e3) break;
        }
      }
      if (0 < e3) return t3 / e3 / 1e6;
    }
    return navigator.connection && (e3 = navigator.connection.downlink, typeof e3 == `number`) ? e3 : 5;
  }
  var sp = null, cp = null;
  function lp(e3) {
    return e3.nodeType === 9 ? e3 : e3.ownerDocument;
  }
  function up(e3) {
    switch (e3) {
      case `http://www.w3.org/2000/svg`:
        return 1;
      case `http://www.w3.org/1998/Math/MathML`:
        return 2;
      default:
        return 0;
    }
  }
  function dp(e3, t3) {
    if (e3 === 0) switch (t3) {
      case `svg`:
        return 1;
      case `math`:
        return 2;
      default:
        return 0;
    }
    return e3 === 1 && t3 === `foreignObject` ? 0 : e3;
  }
  function fp(e3, t3, n3, r3) {
    return n3 = lp(n3).createElement(e3), n3[yt2] = r3, n3[bt2] = t3, np(n3, e3, t3), Nt2(n3), n3;
  }
  function pp(e3, t3) {
    return e3 === `textarea` || e3 === `noscript` || typeof t3.children == `string` || typeof t3.children == `number` || typeof t3.children == `bigint` || typeof t3.dangerouslySetInnerHTML == `object` && t3.dangerouslySetInnerHTML !== null && t3.dangerouslySetInnerHTML.__html != null;
  }
  var mp = null;
  function hp() {
    var e3 = window.event;
    return e3 && e3.type === `popstate` ? e3 !== mp && (mp = e3, true) : (mp = null, false);
  }
  var gp = typeof setTimeout == `function` ? setTimeout : void 0, _p = typeof clearTimeout == `function` ? clearTimeout : void 0, vp = typeof Promise == `function` ? Promise : void 0, yp = typeof requestAnimationFrame == `function` ? requestAnimationFrame : gp, bp = typeof queueMicrotask == `function` ? queueMicrotask : vp === void 0 ? gp : function(e3) {
    return vp.resolve(null).then(e3).catch(xp);
  };
  function xp(e3) {
    setTimeout(function() {
      throw e3;
    });
  }
  function Sp(e3) {
    return e3 === `head`;
  }
  function Cp(e3, t3) {
    var n3 = t3, r3 = 0;
    do {
      var i3 = n3.nextSibling;
      if (e3.removeChild(n3), i3 && i3.nodeType === 8) {
        if (n3 = i3.data, n3 === `/$` || n3 === `/&`) {
          if (r3 === 0) {
            e3.removeChild(i3), Hh(t3);
            return;
          }
          r3--;
        } else if (n3 === `$` || n3 === `$?` || n3 === `$~` || n3 === `$!` || n3 === `&`) r3++;
        else if (n3 === `html`) _m(e3.ownerDocument.documentElement);
        else if (n3 === `head`) {
          n3 = e3.ownerDocument.head, _m(n3);
          for (var a3 = n3.firstChild; a3; ) {
            var o3 = a3.nextSibling, s3 = a3.nodeName;
            a3[Et2] || s3 === `SCRIPT` || s3 === `STYLE` || s3 === `LINK` && a3.rel.toLowerCase() === `stylesheet` || n3.removeChild(a3), a3 = o3;
          }
        } else n3 === `body` && _m(e3.ownerDocument.body);
      }
      n3 = i3;
    } while (n3);
    Hh(t3);
  }
  function wp(e3, t3) {
    var n3 = e3;
    e3 = 0;
    do {
      var r3 = n3.nextSibling;
      if (n3.nodeType === 1 ? t3 ? (n3._stashedDisplay = n3.style.display, n3.style.display = `none`) : (n3.style.display = n3._stashedDisplay || ``, n3.getAttribute(`style`) === `` && n3.removeAttribute(`style`)) : n3.nodeType === 3 && (t3 ? (n3._stashedText = n3.nodeValue, n3.nodeValue = ``) : n3.nodeValue = n3._stashedText || ``), r3 && r3.nodeType === 8) {
        if (n3 = r3.data, n3 === `/$`) {
          if (e3 === 0) break;
          e3--;
        } else n3 !== `$` && n3 !== `$?` && n3 !== `$~` && n3 !== `$!` || e3++;
      }
      n3 = r3;
    } while (n3);
  }
  function Tp(e3, t3, n3) {
    if (t3 = CSS.escape(t3) === t3 ? t3 : `r-` + btoa(t3).replace(/=/g, ``), e3.style.viewTransitionName = t3, n3 != null && (e3.style.viewTransitionClass = n3), n3 = getComputedStyle(e3), n3.display === `inline`) {
      if (t3 = e3.getClientRects(), t3.length === 1) var r3 = 1;
      else for (var i3 = r3 = 0; i3 < t3.length; i3++) {
        var a3 = t3[i3];
        0 < a3.width && 0 < a3.height && r3++;
      }
      r3 === 1 && (e3 = e3.style, e3.display = t3.length === 1 ? `inline-block` : `block`, e3.marginTop = `-` + n3.paddingTop, e3.marginBottom = `-` + n3.paddingBottom);
    }
  }
  function Ep(e3, t3) {
    e3 = e3.style, t3 = t3.style;
    var n3 = t3 == null ? null : t3.hasOwnProperty(`viewTransitionName`) ? t3.viewTransitionName : t3.hasOwnProperty(`view-transition-name`) ? t3[`view-transition-name`] : null;
    e3.viewTransitionName = n3 == null || typeof n3 == `boolean` ? `` : (`` + n3).trim(), n3 = t3 == null ? null : t3.hasOwnProperty(`viewTransitionClass`) ? t3.viewTransitionClass : t3.hasOwnProperty(`view-transition-class`) ? t3[`view-transition-class`] : null, e3.viewTransitionClass = n3 == null || typeof n3 == `boolean` ? `` : (`` + n3).trim(), e3.display === `inline-block` && (t3 == null ? e3.display = e3.margin = `` : (n3 = t3.display, e3.display = n3 == null || typeof n3 == `boolean` ? `` : n3, n3 = t3.margin, n3 == null ? (n3 = t3.hasOwnProperty(`marginTop`) ? t3.marginTop : t3[`margin-top`], e3.marginTop = n3 == null || typeof n3 == `boolean` ? `` : n3, t3 = t3.hasOwnProperty(`marginBottom`) ? t3.marginBottom : t3[`margin-bottom`], e3.marginBottom = t3 == null || typeof t3 == `boolean` ? `` : t3) : e3.margin = n3));
  }
  function Dp(e3, t3, n3) {
    return n3 = n3.ownerDocument.defaultView, { rect: e3, abs: t3.position === `absolute` || t3.position === `fixed`, clip: t3.clipPath !== `none` || t3.overflow !== `visible` || t3.filter !== `none` || t3.mask !== `none` || t3.mask !== `none` || t3.borderRadius !== `0px`, view: 0 <= e3.bottom && 0 <= e3.right && e3.top <= n3.innerHeight && e3.left <= n3.innerWidth };
  }
  function Op(e3) {
    return Dp(e3.getBoundingClientRect(), getComputedStyle(e3), e3);
  }
  function kp(e3) {
    var t3 = e3.getBoundingClientRect();
    t3 = new DOMRect(t3.x + 2e4, t3.y + 2e4, t3.width, t3.height);
    var n3 = getComputedStyle(e3);
    return Dp(t3, n3, e3);
  }
  function Ap(e3) {
    return e3.documentElement.clientHeight;
  }
  function jp(e3) {
    this.addEventListener(`load`, e3), this.addEventListener(`error`, e3);
  }
  function Mp(e3, t3, n3, r3, i3, a3, o3, s3, c3) {
    var l3 = t3.nodeType === 9 ? t3 : t3.ownerDocument;
    try {
      var u2 = l3.startViewTransition({ update: function() {
        var t4 = l3.defaultView, n4 = t4.navigation && t4.navigation.transition, o4 = l3.fonts.status;
        r3();
        var s4 = [];
        if (o4 === `loaded` && (Ap(l3), l3.fonts.status === `loading` && s4.push(l3.fonts.ready)), o4 = s4.length, e3 !== null) for (var c4 = e3.suspenseyImages, u3 = 0, d4 = 0; d4 < c4.length; d4++) {
          var f2 = c4[d4];
          if (!f2.complete) {
            var p3 = f2.getBoundingClientRect();
            if (0 < p3.bottom && 0 < p3.right && p3.top < t4.innerHeight && p3.left < t4.innerWidth) {
              if (u3 += Xm(f2), u3 > $m) {
                s4.length = o4;
                break;
              }
              f2 = new Promise(jp.bind(f2)), s4.push(f2);
            }
          }
        }
        if (0 < s4.length) return t4 = Promise.race([Promise.all(s4), new Promise(function(e4) {
          return setTimeout(e4, 500);
        })]).then(i3, i3), (n4 ? Promise.allSettled([n4.finished, t4]) : t4).then(a3, a3);
        if (i3(), n4) return n4.finished.then(a3, a3);
        a3();
      }, types: n3 });
      l3.__reactViewTransition = u2;
      var d3 = [];
      return u2.ready.then(function() {
        for (var e4 = l3.documentElement.getAnimations({ subtree: true }), t4 = 0; t4 < e4.length; t4++) {
          var n4 = e4[t4], r4 = n4.effect, i4 = r4.pseudoElement;
          if (i4 != null && i4.startsWith(`::view-transition`)) {
            d3.push(n4), n4 = r4.getKeyframes();
            for (var a4 = i4 = void 0, s4 = true, c4 = 0; c4 < n4.length; c4++) {
              var u3 = n4[c4], f2 = u3.width;
              if (i4 === void 0) i4 = f2;
              else if (i4 !== f2) {
                s4 = false;
                break;
              }
              if (f2 = u3.height, a4 === void 0) a4 = f2;
              else if (a4 !== f2) {
                s4 = false;
                break;
              }
              delete u3.width, delete u3.height, u3.transform === `none` && delete u3.transform;
            }
            s4 && i4 !== void 0 && a4 !== void 0 && (r4.setKeyframes(n4), s4 = getComputedStyle(r4.target, r4.pseudoElement), s4.width !== i4 || s4.height !== a4) && (s4 = n4[0], s4.width = i4, s4.height = a4, s4 = n4[n4.length - 1], s4.width = i4, s4.height = a4, r4.setKeyframes(n4));
          }
        }
        o3();
      }, function(e4) {
        l3.__reactViewTransition === u2 && (l3.__reactViewTransition = null);
        try {
          if (typeof e4 == `object` && e4) switch (e4.name) {
            case `InvalidStateError`:
              (e4.message === `View transition was skipped because document visibility state is hidden.` || e4.message === `Skipping view transition because document visibility state has become hidden.` || e4.message === `Skipping view transition because viewport size changed.` || e4.message === `Transition was aborted because of invalid state`) && (e4 = null);
          }
          e4 !== null && c3(e4);
        } finally {
          r3(), i3(), o3();
        }
      }), u2.finished.finally(function() {
        for (var e4 = 0; e4 < d3.length; e4++) d3[e4].cancel();
        l3.__reactViewTransition === u2 && (l3.__reactViewTransition = null), s3();
      }), u2;
    } catch {
      return r3(), i3(), o3(), null;
    }
  }
  function Np(e3, t3) {
    this._scope = document.documentElement, this._selector = `::view-transition-` + e3 + `(` + t3 + `)`;
  }
  Np.prototype.animate = function(e3, t3) {
    return t3 = typeof t3 == `number` ? { duration: t3 } : D2({}, t3), t3.pseudoElement = this._selector, this._scope.animate(e3, t3);
  }, Np.prototype.getAnimations = function() {
    for (var e3 = this._scope, t3 = this._selector, n3 = e3.getAnimations({ subtree: true }), r3 = [], i3 = 0; i3 < n3.length; i3++) {
      var a3 = n3[i3].effect;
      a3 !== null && a3.target === e3 && a3.pseudoElement === t3 && r3.push(n3[i3]);
    }
    return r3;
  }, Np.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Pp(e3) {
    return { name: e3, group: new Np(`group`, e3), imagePair: new Np(`image-pair`, e3), old: new Np(`old`, e3), new: new Np(`new`, e3) };
  }
  function Fp(e3) {
    this._fragmentFiber = e3, this._observers = this._eventListeners = null;
  }
  Fp.prototype.addEventListener = function(e3, t3, n3) {
    var r3 = null, i3 = null;
    if (!(n3 != null && typeof n3 != `boolean` && (r3 = n3.signal || null, r3 !== null && r3.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var a3 = this._eventListeners;
      if (Bp(a3, e3, t3, n3) === -1) {
        var o3 = this, s3 = t3;
        n3 != null && typeof n3 != `boolean` && true === n3.once && (s3 = function(r4) {
          o3.removeEventListener(e3, t3, n3), typeof t3 == `function` ? t3.call(this, r4) : t3.handleEvent(r4);
        }), r3 !== null && (i3 = o3.removeEventListener.bind(o3, e3, t3, n3), r3.addEventListener(`abort`, i3, { once: true }), i3 = r3.removeEventListener.bind(r3, `abort`, i3)), r3 = Rp(n3), a3.push({ type: e3, listener: t3, optionsOrUseCapture: n3, attachedListener: s3, cleanup: i3 }), h2(this._fragmentFiber.child, false, Ip, e3, s3, r3);
      }
      this._eventListeners = a3;
    }
  };
  function Ip(e3, t3, n3, r3) {
    return b2(e3).addEventListener(t3, n3, r3), false;
  }
  Fp.prototype.removeEventListener = function(e3, t3, n3) {
    var r3 = this._eventListeners;
    if (r3 !== null && (t3 = Bp(r3, e3, t3, n3), t3 !== -1)) {
      var i3 = r3[t3];
      n3 = i3.attachedListener;
      var a3 = i3.cleanup;
      i3 = Rp(i3.optionsOrUseCapture), h2(this._fragmentFiber.child, false, Lp, e3, n3, i3), r3.splice(t3, 1), a3 !== null && a3();
    }
  };
  function Lp(e3, t3, n3, r3) {
    return b2(e3).removeEventListener(t3, n3, r3), false;
  }
  function Rp(e3) {
    return e3 != null && typeof e3 != `boolean` && (true === e3.once || e3.signal instanceof AbortSignal) ? { capture: e3.capture, passive: e3.passive } : e3;
  }
  function zp(e3) {
    return e3 == null ? `c=0` : typeof e3 == `boolean` ? `c=` + (e3 ? `1` : `0`) : `c=` + (e3.capture ? `1` : `0`);
  }
  function Bp(e3, t3, n3, r3) {
    if (e3.length === 0) return -1;
    r3 = zp(r3);
    for (var i3 = 0; i3 < e3.length; i3++) {
      var a3 = e3[i3];
      if (a3.type === t3 && a3.listener === n3 && zp(a3.optionsOrUseCapture) === r3) return i3;
    }
    return -1;
  }
  Fp.prototype.dispatchEvent = function(e3) {
    var t3 = g2(this._fragmentFiber);
    if (t3 === null) return true;
    t3 = b2(t3);
    var n3 = this._eventListeners;
    if (n3 !== null && 0 < n3.length || !e3.bubbles) {
      var r3 = t3.nodeType === 9 ? t3.createComment(``) : document.createTextNode(``);
      if (n3) for (var i3 = 0; i3 < n3.length; i3++) {
        var a3 = n3[i3];
        r3.addEventListener(a3.type, a3.attachedListener, Rp(a3.optionsOrUseCapture));
      }
      if (t3.appendChild(r3), e3 = r3.dispatchEvent(e3), n3) for (i3 = 0; i3 < n3.length; i3++) a3 = n3[i3], r3.removeEventListener(a3.type, a3.attachedListener, Rp(a3.optionsOrUseCapture));
      return t3.removeChild(r3), e3;
    }
    return t3.dispatchEvent(e3);
  }, Fp.prototype.focus = function(e3) {
    h2(this._fragmentFiber.child, true, Vp, e3, void 0, void 0);
  };
  function Vp(e3, t3) {
    return e3.tag !== 6 && (e3 = b2(e3), pm(e3, t3));
  }
  Fp.prototype.focusLast = function(e3) {
    var t3 = [];
    h2(this._fragmentFiber.child, true, Hp, t3, void 0, void 0);
    for (var n3 = t3.length - 1; 0 <= n3 && !Vp(t3[n3], e3); n3--) ;
  };
  function Hp(e3, t3) {
    return t3.push(e3), false;
  }
  Fp.prototype.blur = function() {
    var e3 = g2(this._fragmentFiber);
    e3 !== null && (e3 = b2(e3), e3 = lp(e3).activeElement, e3 !== null && h2(this._fragmentFiber.child, false, Up, e3, void 0, void 0));
  };
  function Up(e3, t3) {
    return e3.tag !== 6 && (e3 = b2(e3), e3 === t3 || e3.contains(t3) ? (t3.blur(), true) : false);
  }
  Fp.prototype.observeUsing = function(e3) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e3), h2(this._fragmentFiber.child, false, Wp, e3, void 0, void 0);
  };
  function Wp(e3, t3) {
    return e3.tag === 6 || (e3 = b2(e3), t3.observe(e3)), false;
  }
  Fp.prototype.unobserveUsing = function(e3) {
    var t3 = this._observers;
    if (t3 !== null && t3.has(e3)) {
      t3.delete(e3), h2(this._fragmentFiber.child, false, Gp, e3, void 0, void 0);
      for (var n3 = t3 = 0; n3 < Kp.length; n3++) {
        var r3 = Kp[n3];
        r3.fragmentInstance === this && r3.observer === e3 ? e3.unobserve(r3.instance) : Kp[t3++] = r3;
      }
      Kp.length = t3;
    }
  };
  function Gp(e3, t3) {
    return e3.tag === 6 || (e3 = b2(e3), t3.unobserve(e3)), false;
  }
  var Kp = [], qp = false;
  function Jp(e3, t3, n3) {
    Kp.push({ fragmentInstance: e3, observer: t3, instance: n3 }), qp || (qp = true, mm(function() {
      qp = false;
      var e4 = Kp;
      Kp = [];
      for (var t4 = 0; t4 < e4.length; t4++) {
        var n4 = e4[t4];
        n4.observer.unobserve(n4.instance);
      }
    }));
  }
  Fp.prototype.getClientRects = function() {
    var e3 = [];
    return h2(this._fragmentFiber.child, false, Yp, e3, void 0, void 0), e3;
  };
  function Yp(e3, t3) {
    if (e3.tag === 6) {
      e3 = e3.stateNode;
      var n3 = e3.ownerDocument.createRange();
      n3.selectNodeContents(e3), t3.push.apply(t3, n3.getClientRects());
    } else e3 = b2(e3), t3.push.apply(t3, e3.getClientRects());
    return false;
  }
  Fp.prototype.getRootNode = function(e3) {
    var t3 = g2(this._fragmentFiber);
    return t3 === null ? this : b2(t3).getRootNode(e3);
  }, Fp.prototype.compareDocumentPosition = function(e3) {
    var t3 = g2(this._fragmentFiber);
    if (t3 === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n3 = [];
    h2(this._fragmentFiber.child, false, Hp, n3, void 0, void 0);
    var r3 = b2(t3);
    if (n3.length === 0) {
      if (n3 = r3, _2(this._fragmentFiber)) {
        e: {
          for (t3 = this._fragmentFiber.return; t3 !== null; ) {
            if (t3.tag === 4) {
              t3 = t3.stateNode.containerInfo;
              break e;
            }
            if (t3.tag === 3 || t3.tag === 5 || t3.tag === 27) break;
            t3 = t3.return;
          }
          t3 = null;
        }
        t3 != null && (n3 = t3);
      }
      t3 = this._fragmentFiber;
      var i3 = r3 = n3.compareDocumentPosition(e3);
      return n3 === e3 ? i3 = Node.DOCUMENT_POSITION_CONTAINS : r3 & Node.DOCUMENT_POSITION_CONTAINED_BY && (n3 = v2(t3)[1], n3 === null ? i3 = Node.DOCUMENT_POSITION_PRECEDING : (e3 = b2(n3).compareDocumentPosition(e3), i3 = e3 === 0 || e3 & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i3 |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t3 = b2(n3[0]), i3 = b2(n3[n3.length - 1]);
    var a3 = _2(this._fragmentFiber) ? t3.parentElement : r3;
    if (a3 == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    r3 = a3.compareDocumentPosition(t3) & Node.DOCUMENT_POSITION_CONTAINED_BY, a3 = a3.compareDocumentPosition(i3) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o3 = t3.compareDocumentPosition(e3), s3 = i3.compareDocumentPosition(e3), c3 = o3 & Node.DOCUMENT_POSITION_CONTAINED_BY || s3 & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s3 = r3 && a3 && o3 & Node.DOCUMENT_POSITION_FOLLOWING && s3 & Node.DOCUMENT_POSITION_PRECEDING, t3 = r3 && t3 === e3 || a3 && i3 === e3 || c3 || s3 ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r3 && t3 === e3 || !a3 && i3 === e3 ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o3, t3 & Node.DOCUMENT_POSITION_DISCONNECTED || t3 & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xp(t3, this._fragmentFiber, n3[0], n3[n3.length - 1], e3) ? t3 : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Xp(e3, t3, n3, r3, i3) {
    var a3 = kt2(i3);
    if (e3 & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n3 = !!a3) e: {
        for (; a3 !== null; ) {
          if (a3.tag === 7 && (a3 === t3 || a3.alternate === t3)) {
            n3 = true;
            break e;
          }
          a3 = a3.return;
        }
        n3 = false;
      }
      return n3;
    }
    if (e3 & Node.DOCUMENT_POSITION_CONTAINS) {
      if (a3 === null) return a3 = i3.ownerDocument, i3 === a3 || i3 === a3.documentElement || i3 === a3.body;
      e: {
        for (a3 = t3, t3 = g2(t3); a3 !== null; ) {
          if (!(a3.tag !== 5 && a3.tag !== 3 && a3.tag !== 27 || a3 !== t3 && a3.alternate !== t3)) {
            a3 = true;
            break e;
          }
          a3 = a3.return;
        }
        a3 = false;
      }
      return a3;
    }
    return e3 & Node.DOCUMENT_POSITION_PRECEDING ? ((t3 = !!a3) && !(t3 = a3 === n3) && (t3 = E2(n3, a3, T2), t3 === null ? t3 = false : (h2(t3, true, C2, a3, n3), a3 = x2, x2 = null, t3 = a3 !== null)), t3) : e3 & Node.DOCUMENT_POSITION_FOLLOWING ? ((t3 = !!a3) && !(t3 = a3 === r3) && (t3 = E2(r3, a3, T2), t3 === null ? t3 = false : (h2(t3, true, w2, a3, r3), a3 = x2, S2 = x2 = null, t3 = a3 !== null)), t3) : false;
  }
  function Zp(e3, t3) {
    var n3 = e3.ownerDocument.createRange();
    n3.selectNodeContents(e3), e3 = n3.getBoundingClientRect(), window.scrollTo(window.scrollX + e3.left, t3 ? window.scrollY + e3.top : window.scrollY + e3.bottom - window.innerHeight);
  }
  Fp.prototype.scrollIntoView = function(e3) {
    if (typeof e3 == `object`) throw Error(i2(566));
    var t3 = [];
    h2(this._fragmentFiber.child, false, Hp, t3, void 0, void 0);
    var n3 = false !== e3;
    if (t3.length === 0) {
      var r3 = v2(this._fragmentFiber);
      if (r3 = n3 ? r3[1] || r3[0] || g2(this._fragmentFiber) : r3[0] || r3[1], r3 === null) return;
      if (r3.tag === 6) {
        e3 = b2(r3), Zp(e3, n3);
        return;
      }
      if (r3 = b2(r3), r3.nodeType !== 9) {
        if (r3.nodeType === 11) {
          n3 = `host` in r3 ? r3.host : null, n3 !== null && n3.scrollIntoView(e3);
          return;
        }
        r3.scrollIntoView(e3);
      }
    }
    for (r3 = n3 ? t3.length - 1 : 0; r3 !== (n3 ? -1 : t3.length); ) {
      var a3 = t3[r3];
      a3.tag === 6 ? (a3 = b2(a3), Zp(a3, n3)) : b2(a3).scrollIntoView(e3), r3 += n3 ? -1 : 1;
    }
  };
  function Qp(e3, t3) {
    return e3 = b2(e3), $p(e3, t3), false;
  }
  function $p(e3, t3) {
    e3.reactFragments ??= /* @__PURE__ */ new Set(), e3.reactFragments.add(t3);
  }
  function em(e3, t3) {
    var n3 = t3._eventListeners;
    if (n3 !== null) for (var r3 = 0; r3 < n3.length; r3++) {
      var i3 = n3[r3];
      e3.addEventListener(i3.type, i3.attachedListener, Rp(i3.optionsOrUseCapture));
    }
    e3.nodeType !== 3 && (n3 = t3._observers, n3 !== null && n3.forEach(function(n4) {
      for (var r4 = 0, i4 = 0; i4 < Kp.length; i4++) {
        var a3 = Kp[i4];
        (a3.fragmentInstance !== t3 || a3.observer !== n4 || a3.instance !== e3) && (Kp[r4++] = a3);
      }
      Kp.length = r4, n4.observe(e3);
    }), $p(e3, t3));
  }
  function tm(e3, t3) {
    var n3 = t3._eventListeners;
    if (n3 !== null) for (var r3 = 0; r3 < n3.length; r3++) {
      var i3 = n3[r3];
      e3.removeEventListener(i3.type, i3.attachedListener, Rp(i3.optionsOrUseCapture));
    }
    e3.nodeType !== 3 && (n3 = t3._observers, n3 !== null && n3.forEach(function(n4) {
      typeof n4.rootMargin == `string` ? Jp(t3, n4, e3) : n4.unobserve(e3);
    }), e3.reactFragments != null && e3.reactFragments.delete(t3));
  }
  function nm(e3) {
    var t3 = e3.firstChild;
    for (t3 && t3.nodeType === 10 && (t3 = t3.nextSibling); t3; ) {
      var n3 = t3;
      switch (t3 = t3.nextSibling, n3.nodeName) {
        case `HTML`:
        case `HEAD`:
        case `BODY`:
          nm(n3), Ot2(n3);
          continue;
        case `SCRIPT`:
        case `STYLE`:
          continue;
        case `LINK`:
          if (n3.rel.toLowerCase() === `stylesheet`) continue;
      }
      e3.removeChild(n3);
    }
  }
  function rm(e3, t3, n3, r3) {
    for (; e3.nodeType === 1; ) {
      var i3 = n3;
      if (e3.nodeName.toLowerCase() !== t3.toLowerCase()) {
        if (!r3 && (e3.nodeName !== `INPUT` || e3.type !== `hidden`)) break;
      } else if (!r3) {
        if (t3 === `input` && e3.type === `hidden`) {
          var a3 = i3.name == null ? null : `` + i3.name;
          if (i3.type === `hidden` && e3.getAttribute(`name`) === a3) return e3;
        } else return e3;
      } else if (!e3[Et2]) switch (t3) {
        case `meta`:
          if (!e3.hasAttribute(`itemprop`)) break;
          return e3;
        case `link`:
          if (a3 = e3.getAttribute(`rel`), a3 === `stylesheet` && e3.hasAttribute(`data-precedence`) || a3 !== i3.rel || e3.getAttribute(`href`) !== (i3.href == null || i3.href === `` ? null : i3.href) || e3.getAttribute(`crossorigin`) !== (i3.crossOrigin == null ? null : i3.crossOrigin) || e3.getAttribute(`title`) !== (i3.title == null ? null : i3.title)) break;
          return e3;
        case `style`:
          if (e3.hasAttribute(`data-precedence`)) break;
          return e3;
        case `script`:
          if (a3 = e3.getAttribute(`src`), (a3 !== (i3.src == null ? null : i3.src) || e3.getAttribute(`type`) !== (i3.type == null ? null : i3.type) || e3.getAttribute(`crossorigin`) !== (i3.crossOrigin == null ? null : i3.crossOrigin)) && a3 && e3.hasAttribute(`async`) && !e3.hasAttribute(`itemprop`)) break;
          return e3;
        default:
          return e3;
      }
      if (e3 = lm(e3.nextSibling), e3 === null) break;
    }
    return null;
  }
  function im(e3, t3, n3) {
    if (t3 === ``) return null;
    for (; e3.nodeType !== 3; ) if ((e3.nodeType !== 1 || e3.nodeName !== `INPUT` || e3.type !== `hidden`) && !n3 || (e3 = lm(e3.nextSibling), e3 === null)) return null;
    return e3;
  }
  function am(e3, t3) {
    for (; e3.nodeType !== 8; ) if ((e3.nodeType !== 1 || e3.nodeName !== `INPUT` || e3.type !== `hidden`) && !t3 || (e3 = lm(e3.nextSibling), e3 === null)) return null;
    return e3;
  }
  function om(e3) {
    return e3.data === `$?` || e3.data === `$~`;
  }
  function sm(e3) {
    return e3.data === `$!` || e3.data === `$?` && e3.ownerDocument.readyState !== `loading`;
  }
  function cm(e3, t3) {
    var n3 = e3.ownerDocument;
    if (e3.data === `$~`) e3._reactRetry = t3;
    else if (e3.data !== `$?` || n3.readyState !== `loading`) t3();
    else {
      var r3 = function() {
        t3(), n3.removeEventListener(`DOMContentLoaded`, r3);
      };
      n3.addEventListener(`DOMContentLoaded`, r3), e3._reactRetry = r3;
    }
  }
  function lm(e3) {
    for (; e3 != null; e3 = e3.nextSibling) {
      var t3 = e3.nodeType;
      if (t3 === 1 || t3 === 3) break;
      if (t3 === 8) {
        if (t3 = e3.data, t3 === `$` || t3 === `$!` || t3 === `$?` || t3 === `$~` || t3 === `&` || t3 === `F!` || t3 === `F`) break;
        if (t3 === `/$` || t3 === `/&`) return null;
      }
    }
    return e3;
  }
  var um = null;
  function dm(e3) {
    e3 = e3.nextSibling;
    for (var t3 = 0; e3; ) {
      if (e3.nodeType === 8) {
        var n3 = e3.data;
        if (n3 === `/$` || n3 === `/&`) {
          if (t3 === 0) return lm(e3.nextSibling);
          t3--;
        } else n3 !== `$` && n3 !== `$!` && n3 !== `$?` && n3 !== `$~` && n3 !== `&` || t3++;
      }
      e3 = e3.nextSibling;
    }
    return null;
  }
  function fm(e3) {
    e3 = e3.previousSibling;
    for (var t3 = 0; e3; ) {
      if (e3.nodeType === 8) {
        var n3 = e3.data;
        if (n3 === `$` || n3 === `$!` || n3 === `$?` || n3 === `$~` || n3 === `&`) {
          if (t3 === 0) return e3;
          t3--;
        } else n3 !== `/$` && n3 !== `/&` || t3++;
      }
      e3 = e3.previousSibling;
    }
    return null;
  }
  function pm(e3, t3) {
    function n3() {
      r3 = true;
    }
    if (e3.ownerDocument.activeElement === e3) return true;
    var r3 = false;
    try {
      e3.ownerDocument.addEventListener(`focus`, n3, true), (e3.focus || HTMLElement.prototype.focus).call(e3, t3);
    } finally {
      e3.ownerDocument.removeEventListener(`focus`, n3, true);
    }
    return r3;
  }
  function mm(e3) {
    yp(function() {
      yp(function(t3) {
        return e3(t3);
      });
    });
  }
  function hm(e3, t3, n3) {
    switch (t3 = lp(n3), e3) {
      case `html`:
        if (e3 = t3.documentElement, !e3) throw Error(i2(452));
        return e3;
      case `head`:
        if (e3 = t3.head, !e3) throw Error(i2(453));
        return e3;
      case `body`:
        if (e3 = t3.body, !e3) throw Error(i2(454));
        return e3;
      default:
        throw Error(i2(451));
    }
  }
  function gm(e3, t3, n3) {
    for (var r3 in n3) {
      var i3 = n3[r3];
      n3.hasOwnProperty(r3) && i3 != null && ep(e3, t3, r3, null, rp, i3);
    }
    n3.dangerouslySetInnerHTML != null && (e3.textContent = ``), e3.onclick === gn2 && (e3.onclick = null), Ot2(e3);
  }
  function _m(e3) {
    for (var t3 = e3.attributes; t3.length; ) e3.removeAttributeNode(t3[0]);
    Ot2(e3);
  }
  var vm = /* @__PURE__ */ new Map(), ym = /* @__PURE__ */ new Set();
  function bm(e3) {
    if (typeof e3.getRootNode == `function`) {
      var t3 = e3.getRootNode();
      if (t3.nodeType === 9 || t3.nodeType === 11) return t3;
    }
    return e3.nodeType === 9 ? e3 : e3.ownerDocument;
  }
  var xm = pe2.d;
  pe2.d = { f: Sm, r: Cm, D: Em, C: Dm, L: Om, m: km, X: jm, S: Am, M: Mm };
  function Sm() {
    var e3 = xm.f(), t3 = Id();
    return e3 || t3;
  }
  function Cm(e3) {
    var t3 = At2(e3);
    t3 !== null && t3.tag === 5 && t3.type === `form` ? qs(t3) : xm.r(e3);
  }
  var wm = typeof document > `u` ? null : document;
  function Tm(e3, t3, n3) {
    var r3 = wm;
    if (r3 && typeof t3 == `string` && t3) {
      var i3 = en2(t3);
      i3 = `link[rel="` + e3 + `"][href="` + i3 + `"]`, typeof n3 == `string` && (i3 += `[crossorigin="` + n3 + `"]`), ym.has(i3) || (ym.add(i3), e3 = { rel: e3, crossOrigin: n3, href: t3 }, r3.querySelector(i3) === null && (t3 = r3.createElement(`link`), np(t3, `link`, e3), Nt2(t3), r3.head.appendChild(t3)));
    }
  }
  function Em(e3) {
    xm.D(e3), Tm(`dns-prefetch`, e3, null);
  }
  function Dm(e3, t3) {
    xm.C(e3, t3), Tm(`preconnect`, e3, t3);
  }
  function Om(e3, t3, n3) {
    xm.L(e3, t3, n3);
    var r3 = wm;
    if (r3 && e3 && t3) {
      var i3 = `link[rel="preload"][as="` + en2(t3) + `"]`;
      t3 === `image` && n3 && n3.imageSrcSet ? (i3 += `[imagesrcset="` + en2(n3.imageSrcSet) + `"]`, typeof n3.imageSizes == `string` && (i3 += `[imagesizes="` + en2(n3.imageSizes) + `"]`)) : i3 += `[href="` + en2(e3) + `"]`;
      var a3 = i3;
      switch (t3) {
        case `style`:
          a3 = Pm(e3);
          break;
        case `script`:
          a3 = Rm(e3);
      }
      if (!(vm.has(a3) || (e3 = D2({ rel: `preload`, href: t3 === `image` && n3 && n3.imageSrcSet ? void 0 : e3, as: t3 }, n3), vm.set(a3, e3), r3.querySelector(i3) !== null || t3 === `style` && r3.querySelector(Fm(a3)) || t3 === `script` && r3.querySelector(zm(a3))))) {
        var o3 = r3.createElement(`link`);
        np(o3, `link`, e3), t3 === `style` && (o3[Dt2] = true, o3.onload = o3.onerror = function() {
          Pt2(o3);
        }), Nt2(o3), r3.head.appendChild(o3);
      }
    }
  }
  function km(e3, t3) {
    xm.m(e3, t3);
    var n3 = wm;
    if (n3 && e3) {
      var r3 = t3 && typeof t3.as == `string` ? t3.as : `script`, i3 = `link[rel="modulepreload"][as="` + en2(r3) + `"][href="` + en2(e3) + `"]`, a3 = i3;
      switch (r3) {
        case `audioworklet`:
        case `paintworklet`:
        case `serviceworker`:
        case `sharedworker`:
        case `worker`:
        case `script`:
          a3 = Rm(e3);
      }
      if (!vm.has(a3) && (e3 = D2({ rel: `modulepreload`, href: e3 }, t3), vm.set(a3, e3), n3.querySelector(i3) === null)) {
        switch (r3) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            if (n3.querySelector(zm(a3))) return;
        }
        r3 = n3.createElement(`link`), np(r3, `link`, e3), Nt2(r3), n3.head.appendChild(r3);
      }
    }
  }
  function Am(e3, t3, n3) {
    xm.S(e3, t3, n3);
    var r3 = wm;
    if (r3 && e3) {
      var i3 = Mt2(r3).hoistableStyles, a3 = Pm(e3);
      t3 ||= `default`;
      var o3 = i3.get(a3);
      if (!o3) {
        var s3 = { loading: 0, preload: null };
        if (o3 = r3.querySelector(Fm(a3))) s3.loading = 5;
        else {
          e3 = D2({ rel: `stylesheet`, href: e3, "data-precedence": t3 }, n3), (n3 = vm.get(a3)) && Hm(e3, n3);
          var c3 = o3 = r3.createElement(`link`);
          Nt2(c3), np(c3, `link`, e3), c3._p = new Promise(function(e4, t4) {
            c3.onload = e4, c3.onerror = t4;
          }), c3.addEventListener(`load`, function() {
            s3.loading |= 1;
          }), c3.addEventListener(`error`, function() {
            s3.loading |= 2;
          }), s3.loading |= 4, Vm(o3, t3, r3);
        }
        o3 = { type: `stylesheet`, instance: o3, count: 1, state: s3 }, i3.set(a3, o3);
      }
    }
  }
  function jm(e3, t3) {
    xm.X(e3, t3);
    var n3 = wm;
    if (n3 && e3) {
      var r3 = Mt2(n3).hoistableScripts, i3 = Rm(e3), a3 = r3.get(i3);
      a3 || (a3 = n3.querySelector(zm(i3)), a3 || (e3 = D2({ src: e3, async: true }, t3), (t3 = vm.get(i3)) && Um(e3, t3), a3 = n3.createElement(`script`), Nt2(a3), np(a3, `link`, e3), n3.head.appendChild(a3)), a3 = { type: `script`, instance: a3, count: 1, state: null }, r3.set(i3, a3));
    }
  }
  function Mm(e3, t3) {
    xm.M(e3, t3);
    var n3 = wm;
    if (n3 && e3) {
      var r3 = Mt2(n3).hoistableScripts, i3 = Rm(e3), a3 = r3.get(i3);
      a3 || (a3 = n3.querySelector(zm(i3)), a3 || (e3 = D2({ src: e3, async: true, type: `module` }, t3), (t3 = vm.get(i3)) && Um(e3, t3), a3 = n3.createElement(`script`), Nt2(a3), np(a3, `link`, e3), n3.head.appendChild(a3)), a3 = { type: `script`, instance: a3, count: 1, state: null }, r3.set(i3, a3));
    }
  }
  function Nm(e3, t3, n3, r3) {
    var a3 = (a3 = Se2.current) ? bm(a3) : null;
    if (!a3) throw Error(i2(446));
    switch (e3) {
      case `meta`:
      case `title`:
        return null;
      case `style`:
        return typeof n3.precedence == `string` && typeof n3.href == `string` ? (n3 = Pm(n3.href), t3 = Mt2(a3).hoistableStyles, r3 = t3.get(n3), r3 || (r3 = { type: `style`, instance: null, count: 0, state: null }, t3.set(n3, r3)), r3) : { type: `void`, instance: null, count: 0, state: null };
      case `link`:
        if (n3.rel === `stylesheet` && typeof n3.href == `string` && typeof n3.precedence == `string`) {
          e3 = Pm(n3.href);
          var o3 = Mt2(a3).hoistableStyles, s3 = o3.get(e3);
          if (s3 || (a3 = a3.ownerDocument || a3, s3 = { type: `stylesheet`, instance: null, count: 0, state: { loading: 0, preload: null } }, o3.set(e3, s3), (o3 = a3.querySelector(Fm(e3))) ? o3._p || (s3.instance = o3, s3.state.loading = 5) : (o3 = vm.get(e3), o3 || (o3 = { rel: `preload`, as: `style`, href: n3.href, crossOrigin: n3.crossOrigin, integrity: n3.integrity, media: n3.media, hrefLang: n3.hrefLang, referrerPolicy: n3.referrerPolicy }, vm.set(e3, o3)), Lm(a3, e3, o3, s3.state))), t3 && r3 === null) throw Error(i2(528, ``));
          return s3;
        }
        if (t3 && r3 !== null) throw Error(i2(529, ``));
        return null;
      case `script`:
        return t3 = n3.async, n3 = n3.src, typeof n3 == `string` && t3 && typeof t3 != `function` && typeof t3 != `symbol` ? (n3 = Rm(n3), t3 = Mt2(a3).hoistableScripts, r3 = t3.get(n3), r3 || (r3 = { type: `script`, instance: null, count: 0, state: null }, t3.set(n3, r3)), r3) : { type: `void`, instance: null, count: 0, state: null };
      default:
        throw Error(i2(444, e3));
    }
  }
  function Pm(e3) {
    return `href="` + en2(e3) + `"`;
  }
  function Fm(e3) {
    return `link[rel="stylesheet"][` + e3 + `]`;
  }
  function Im(e3) {
    return D2({}, e3, { "data-precedence": e3.precedence, precedence: null });
  }
  function Lm(e3, t3, n3, r3) {
    if (t3 = e3.querySelector(`link[rel="preload"][as="style"][` + t3 + `]`)) {
      if (true !== t3[Dt2]) {
        r3.loading = 1;
        return;
      }
    } else t3 = e3.createElement(`link`), t3[Dt2] = true, t3.onload = t3.onerror = Pt2.bind(null, t3), np(t3, `link`, n3), Nt2(t3), e3.head.appendChild(t3);
    r3.preload = t3, t3.addEventListener(`load`, function() {
      return r3.loading |= 1;
    }), t3.addEventListener(`error`, function() {
      return r3.loading |= 2;
    });
  }
  function Rm(e3) {
    return `[src="` + en2(e3) + `"]`;
  }
  function zm(e3) {
    return `script[async]` + e3;
  }
  function Bm(e3, t3, n3) {
    if (t3.count++, t3.instance === null) switch (t3.type) {
      case `style`:
        var r3 = e3.querySelector(`style[data-href~="` + en2(n3.href) + `"]`);
        if (r3) return t3.instance = r3, Nt2(r3), r3;
        var a3 = D2({}, n3, { "data-href": n3.href, "data-precedence": n3.precedence, href: null, precedence: null });
        return r3 = (e3.ownerDocument || e3).createElement(`style`), Nt2(r3), np(r3, `style`, a3), Vm(r3, n3.precedence, e3), t3.instance = r3;
      case `stylesheet`:
        a3 = Pm(n3.href);
        var o3 = e3.querySelector(Fm(a3));
        if (o3) return t3.state.loading |= 4, t3.instance = o3, Nt2(o3), o3;
        r3 = Im(n3), (a3 = vm.get(a3)) && Hm(r3, a3), o3 = (e3.ownerDocument || e3).createElement(`link`), Nt2(o3);
        var s3 = o3;
        return s3._p = new Promise(function(e4, t4) {
          s3.onload = e4, s3.onerror = t4;
        }), np(o3, `link`, r3), t3.state.loading |= 4, Vm(o3, n3.precedence, e3), t3.instance = o3;
      case `script`:
        return o3 = Rm(n3.src), (a3 = e3.querySelector(zm(o3))) ? (t3.instance = a3, Nt2(a3), a3) : (r3 = n3, (a3 = vm.get(o3)) && (r3 = D2({}, n3), Um(r3, a3)), e3 = e3.ownerDocument || e3, a3 = e3.createElement(`script`), Nt2(a3), np(a3, `link`, r3), e3.head.appendChild(a3), t3.instance = a3);
      case `void`:
        return null;
      default:
        throw Error(i2(443, t3.type));
    }
    else t3.type === `stylesheet` && !(t3.state.loading & 4) && (r3 = t3.instance, t3.state.loading |= 4, Vm(r3, n3.precedence, e3));
    return t3.instance;
  }
  function Vm(e3, t3, n3) {
    for (var r3 = n3.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`), i3 = r3.length ? r3[r3.length - 1] : null, a3 = i3, o3 = 0; o3 < r3.length; o3++) {
      var s3 = r3[o3];
      if (s3.dataset.precedence === t3) a3 = s3;
      else if (a3 !== i3) break;
    }
    a3 ? a3.parentNode.insertBefore(e3, a3.nextSibling) : (t3 = n3.nodeType === 9 ? n3.head : n3, t3.insertBefore(e3, t3.firstChild));
  }
  function Hm(e3, t3) {
    e3.crossOrigin ??= t3.crossOrigin, e3.referrerPolicy ??= t3.referrerPolicy, e3.title ??= t3.title;
  }
  function Um(e3, t3) {
    e3.crossOrigin ??= t3.crossOrigin, e3.referrerPolicy ??= t3.referrerPolicy, e3.integrity ??= t3.integrity;
  }
  var Wm = null;
  function Gm(e3, t3, n3) {
    if (Wm === null) {
      var r3 = /* @__PURE__ */ new Map(), i3 = Wm = /* @__PURE__ */ new Map();
      i3.set(n3, r3);
    } else i3 = Wm, r3 = i3.get(n3), r3 || (r3 = /* @__PURE__ */ new Map(), i3.set(n3, r3));
    if (r3.has(e3)) return r3;
    for (r3.set(e3, null), n3 = n3.getElementsByTagName(e3), i3 = 0; i3 < n3.length; i3++) {
      var a3 = n3[i3];
      if (!(a3[Et2] || a3[yt2] || e3 === `link` && a3.getAttribute(`rel`) === `stylesheet`) && a3.namespaceURI !== `http://www.w3.org/2000/svg`) {
        var o3 = a3.getAttribute(t3) || ``;
        o3 = e3 + o3;
        var s3 = r3.get(o3);
        s3 ? s3.push(a3) : r3.set(o3, [a3]);
      }
    }
    return r3;
  }
  function Km(e3, t3, n3) {
    e3 = e3.ownerDocument || e3, e3.head.insertBefore(n3, t3 === `title` ? e3.querySelector(`head > title`) : null);
  }
  function qm(e3, t3, n3) {
    if (n3 === 1 || t3.itemProp != null) return false;
    switch (e3) {
      case `meta`:
      case `title`:
        return true;
      case `style`:
        if (typeof t3.precedence != `string` || typeof t3.href != `string` || t3.href === ``) break;
        return true;
      case `link`:
        if (typeof t3.rel != `string` || typeof t3.href != `string` || t3.href === `` || t3.onLoad || t3.onError) break;
        return t3.rel !== `stylesheet` || (e3 = t3.disabled, typeof t3.precedence == `string` && e3 == null);
      case `script`:
        if (t3.async && typeof t3.async != `function` && typeof t3.async != `symbol` && !t3.onLoad && !t3.onError && t3.src && typeof t3.src == `string`) return true;
    }
    return false;
  }
  function Jm(e3, t3) {
    return e3 === `img` && t3.src != null && t3.src !== `` && t3.onLoad == null && t3.loading !== `lazy`;
  }
  function Ym(e3) {
    return !(e3.type === `stylesheet` && !(e3.state.loading & 3));
  }
  function Xm(e3) {
    return (e3.width || 100) * (e3.height || 100) * (typeof devicePixelRatio == `number` ? devicePixelRatio : 1) * 0.25;
  }
  function Zm(e3, t3) {
    typeof t3.decode == `function` && (e3.imgCount++, t3.complete || (e3.imgBytes += Xm(t3), e3.suspenseyImages.push(t3)), e3 = rh.bind(e3), t3.decode().then(e3, e3));
  }
  function Qm(e3, t3, n3, r3) {
    if (n3.type === `stylesheet` && (typeof r3.media != `string` || false !== matchMedia(r3.media).matches) && !(n3.state.loading & 4)) {
      if (n3.instance === null) {
        var i3 = Pm(r3.href), a3 = t3.querySelector(Fm(i3));
        if (a3) {
          t3 = a3._p, typeof t3 == `object` && t3 && typeof t3.then == `function` && (e3.count++, e3 = nh.bind(e3), t3.then(e3, e3)), n3.state.loading |= 4, n3.instance = a3, Nt2(a3);
          return;
        }
        a3 = t3.ownerDocument || t3, r3 = Im(r3), (i3 = vm.get(i3)) && Hm(r3, i3), a3 = a3.createElement(`link`), Nt2(a3);
        var o3 = a3;
        o3._p = new Promise(function(e4, t4) {
          o3.onload = e4, o3.onerror = t4;
        }), np(a3, `link`, r3), n3.instance = a3;
      }
      e3.stylesheets === null && (e3.stylesheets = /* @__PURE__ */ new Map()), e3.stylesheets.set(n3, t3), (t3 = n3.state.preload) && !(n3.state.loading & 3) && (e3.count++, n3 = nh.bind(e3), t3.addEventListener(`load`, n3), t3.addEventListener(`error`, n3));
    }
  }
  var $m = 0;
  function eh(e3, t3) {
    return e3.stylesheets && e3.count === 0 && ah(e3, e3.stylesheets), 0 < e3.count || 0 < e3.imgCount ? function(n3) {
      var r3 = setTimeout(function() {
        if (e3.stylesheets && ah(e3, e3.stylesheets), e3.unsuspend) {
          var t4 = e3.unsuspend;
          e3.unsuspend = null, t4();
        }
      }, 6e4 + t3);
      0 < e3.imgBytes && $m === 0 && ($m = 62500 * op());
      var i3 = setTimeout(function() {
        if (e3.waitingForImages = false, e3.count === 0 && (e3.stylesheets && ah(e3, e3.stylesheets), e3.unsuspend)) {
          var t4 = e3.unsuspend;
          e3.unsuspend = null, t4();
        }
      }, (e3.imgBytes > $m ? 50 : 800) + t3);
      return e3.unsuspend = n3, function() {
        e3.unsuspend = null, clearTimeout(r3), clearTimeout(i3);
      };
    } : null;
  }
  function th(e3) {
    if (e3.count === 0 && (e3.imgCount === 0 || !e3.waitingForImages)) {
      if (e3.stylesheets) ah(e3, e3.stylesheets);
      else if (e3.unsuspend) {
        var t3 = e3.unsuspend;
        e3.unsuspend = null, t3();
      }
    }
  }
  function nh() {
    this.count--, th(this);
  }
  function rh() {
    this.imgCount--, th(this);
  }
  var ih = null;
  function ah(e3, t3) {
    e3.stylesheets = null, e3.unsuspend !== null && (e3.count++, ih = /* @__PURE__ */ new Map(), t3.forEach(oh, e3), ih = null, nh.call(e3));
  }
  function oh(e3, t3) {
    if (!(t3.state.loading & 4)) {
      var n3 = ih.get(e3);
      if (n3) var r3 = n3.get(null);
      else {
        n3 = /* @__PURE__ */ new Map(), ih.set(e3, n3);
        for (var i3 = e3.querySelectorAll(`link[data-precedence],style[data-precedence]`), a3 = 0; a3 < i3.length; a3++) {
          var o3 = i3[a3];
          (o3.nodeName === `LINK` || o3.getAttribute(`media`) !== `not all`) && (n3.set(o3.dataset.precedence, o3), r3 = o3);
        }
        r3 && n3.set(null, r3);
      }
      i3 = t3.instance, o3 = i3.getAttribute(`data-precedence`), a3 = n3.get(o3) || r3, a3 === r3 && n3.set(null, i3), n3.set(o3, i3), this.count++, r3 = nh.bind(this), i3.addEventListener(`load`, r3), i3.addEventListener(`error`, r3), a3 ? a3.parentNode.insertBefore(i3, a3.nextSibling) : (e3 = e3.nodeType === 9 ? e3.head : e3, e3.insertBefore(i3, e3.firstChild)), t3.state.loading |= 4;
    }
  }
  var sh = { $$typeof: P2, Provider: null, Consumer: null, _currentValue: me2, _currentValue2: me2, _threadCount: 0 };
  function ch(e3, t3, n3, r3, i3, a3, o3, s3, c3) {
    this.tag = 1, this.containerInfo = e3, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ct2(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ct2(0), this.hiddenUpdates = ct2(null), this.identifierPrefix = r3, this.onUncaughtError = i3, this.onCaughtError = a3, this.onRecoverableError = o3, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c3, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function lh(e3, t3, n3, r3, i3, a3, o3, s3, c3, l3, u2, d3) {
    return e3 = new ch(e3, t3, n3, o3, c3, l3, u2, d3, s3), t3 = 1, true === a3 && (t3 |= 24), a3 = Ei2(3, null, null, t3), e3.current = a3, a3.stateNode = e3, t3 = xa(), t3.refCount++, e3.pooledCache = t3, t3.refCount++, a3.memoizedState = { element: r3, isDehydrated: n3, cache: t3 }, ro(a3), e3;
  }
  function uh(e3) {
    return e3 ? (e3 = wi2, e3) : wi2;
  }
  function dh(e3, t3, n3, r3, i3, a3) {
    i3 = uh(i3), r3.context === null ? r3.context = i3 : r3.pendingContext = i3, r3 = ao(t3), r3.payload = { element: n3 }, a3 = a3 === void 0 ? null : a3, a3 !== null && (r3.callback = a3), n3 = oo(e3, r3, t3), n3 !== null && (jd(n3, e3, t3), so(n3, e3, t3));
  }
  function fh(e3, t3) {
    if (e3 = e3.memoizedState, e3 !== null && e3.dehydrated !== null) {
      var n3 = e3.retryLane;
      e3.retryLane = n3 !== 0 && n3 < t3 ? n3 : t3;
    }
  }
  function ph(e3, t3) {
    fh(e3, t3), (e3 = e3.alternate) && fh(e3, t3);
  }
  function mh(e3) {
    if (e3.tag === 13 || e3.tag === 31) {
      var t3 = xi2(e3, 67108864);
      t3 !== null && jd(t3, e3, 67108864), ph(e3, 67108864);
    }
  }
  function hh(e3) {
    if (e3.tag === 13 || e3.tag === 31) {
      var t3 = Od();
      t3 = mt2(t3);
      var n3 = xi2(e3, t3);
      n3 !== null && jd(n3, e3, t3), ph(e3, t3);
    }
  }
  var gh = true;
  function _h(e3, t3, n3, r3) {
    var i3 = R2.T;
    R2.T = null;
    var a3 = pe2.p;
    try {
      pe2.p = 2, yh(e3, t3, n3, r3);
    } finally {
      pe2.p = a3, R2.T = i3;
    }
  }
  function vh(e3, t3, n3, r3) {
    var i3 = R2.T;
    R2.T = null;
    var a3 = pe2.p;
    try {
      pe2.p = 8, yh(e3, t3, n3, r3);
    } finally {
      pe2.p = a3, R2.T = i3;
    }
  }
  function yh(e3, t3, n3, r3) {
    if (gh) {
      var i3 = bh(r3);
      if (i3 === null) Gf(e3, t3, r3, xh, n3), Mh(e3, r3);
      else if (Ph(i3, e3, t3, n3, r3)) r3.stopPropagation();
      else if (Mh(e3, r3), t3 & 4 && -1 < jh.indexOf(e3)) {
        for (; i3 !== null; ) {
          var a3 = At2(i3);
          if (a3 !== null) switch (a3.tag) {
            case 3:
              if (a3 = a3.stateNode, a3.current.memoizedState.isDehydrated) {
                var o3 = nt2(a3.pendingLanes);
                if (o3 !== 0) {
                  var s3 = a3;
                  for (s3.pendingLanes |= 2, s3.entangledLanes |= 2; o3; ) {
                    var c3 = 1 << 31 - Ye2(o3);
                    s3.entanglements[1] |= c3, o3 &= ~c3;
                  }
                  wf(a3), !(qu & 6) && (pd = ze2() + 500, Tf(0, false));
                }
              }
              break;
            case 31:
            case 13:
              s3 = xi2(a3, 2), s3 !== null && jd(s3, a3, 2), Id(), ph(a3, 2);
          }
          if (a3 = bh(r3), a3 === null && Gf(e3, t3, r3, xh, n3), a3 === i3) break;
          i3 = a3;
        }
        i3 !== null && r3.stopPropagation();
      } else Gf(e3, t3, r3, null, n3);
    }
  }
  function bh(e3) {
    return e3 = vn2(e3), Sh(e3);
  }
  var xh = null;
  function Sh(e3) {
    if (xh = null, e3 = kt2(e3), e3 !== null) {
      var t3 = o2(e3);
      if (t3 === null) e3 = null;
      else {
        var n3 = t3.tag;
        if (n3 === 13) {
          if (e3 = s2(t3), e3 !== null) return e3;
          e3 = null;
        } else if (n3 === 31) {
          if (e3 = c2(t3), e3 !== null) return e3;
          e3 = null;
        } else if (n3 === 3) {
          if (t3.stateNode.current.memoizedState.isDehydrated) return t3.tag === 3 ? t3.stateNode.containerInfo : null;
          e3 = null;
        } else t3 !== e3 && (e3 = null);
      }
    }
    return xh = e3, null;
  }
  function Ch(e3) {
    switch (e3) {
      case `beforetoggle`:
      case `cancel`:
      case `click`:
      case `close`:
      case `contextmenu`:
      case `copy`:
      case `cut`:
      case `auxclick`:
      case `dblclick`:
      case `dragend`:
      case `dragstart`:
      case `drop`:
      case `focusin`:
      case `focusout`:
      case `input`:
      case `invalid`:
      case `keydown`:
      case `keypress`:
      case `keyup`:
      case `mousedown`:
      case `mouseup`:
      case `paste`:
      case `pause`:
      case `play`:
      case `pointercancel`:
      case `pointerdown`:
      case `pointerup`:
      case `ratechange`:
      case `reset`:
      case `seeked`:
      case `submit`:
      case `toggle`:
      case `touchcancel`:
      case `touchend`:
      case `touchstart`:
      case `volumechange`:
      case `change`:
      case `selectionchange`:
      case `textInput`:
      case `compositionstart`:
      case `compositionend`:
      case `compositionupdate`:
      case `beforeblur`:
      case `afterblur`:
      case `beforeinput`:
      case `blur`:
      case `fullscreenchange`:
      case `fullscreenerror`:
      case `focus`:
      case `hashchange`:
      case `popstate`:
      case `select`:
      case `selectstart`:
        return 2;
      case `drag`:
      case `dragenter`:
      case `dragexit`:
      case `dragleave`:
      case `dragover`:
      case `mousemove`:
      case `mouseout`:
      case `mouseover`:
      case `pointermove`:
      case `pointerout`:
      case `pointerover`:
      case `resize`:
      case `scroll`:
      case `touchmove`:
      case `wheel`:
      case `mouseenter`:
      case `mouseleave`:
      case `pointerenter`:
      case `pointerleave`:
        return 8;
      case `message`:
        switch (Be2()) {
          case Ve2:
            return 2;
          case He2:
            return 8;
          case Ue2:
          case B2:
            return 32;
          case We2:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var wh = false, Th = null, Eh = null, Dh = null, Oh = /* @__PURE__ */ new Map(), kh = /* @__PURE__ */ new Map(), Ah = [], jh = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);
  function Mh(e3, t3) {
    switch (e3) {
      case `focusin`:
      case `focusout`:
        Th = null;
        break;
      case `dragenter`:
      case `dragleave`:
        Eh = null;
        break;
      case `mouseover`:
      case `mouseout`:
        Dh = null;
        break;
      case `pointerover`:
      case `pointerout`:
        Oh.delete(t3.pointerId);
        break;
      case `gotpointercapture`:
      case `lostpointercapture`:
        kh.delete(t3.pointerId);
    }
  }
  function Nh(e3, t3, n3, r3, i3, a3) {
    return e3 === null || e3.nativeEvent !== a3 ? (e3 = { blockedOn: t3, domEventName: n3, eventSystemFlags: r3, nativeEvent: a3, targetContainers: [i3] }, t3 !== null && (t3 = At2(t3), t3 !== null && mh(t3)), e3) : (e3.eventSystemFlags |= r3, t3 = e3.targetContainers, i3 !== null && t3.indexOf(i3) === -1 && t3.push(i3), e3);
  }
  function Ph(e3, t3, n3, r3, i3) {
    switch (t3) {
      case `focusin`:
        return Th = Nh(Th, e3, t3, n3, r3, i3), true;
      case `dragenter`:
        return Eh = Nh(Eh, e3, t3, n3, r3, i3), true;
      case `mouseover`:
        return Dh = Nh(Dh, e3, t3, n3, r3, i3), true;
      case `pointerover`:
        var a3 = i3.pointerId;
        return Oh.set(a3, Nh(Oh.get(a3) || null, e3, t3, n3, r3, i3)), true;
      case `gotpointercapture`:
        return a3 = i3.pointerId, kh.set(a3, Nh(kh.get(a3) || null, e3, t3, n3, r3, i3)), true;
    }
    return false;
  }
  function Fh(e3) {
    var t3 = kt2(e3.target);
    if (t3 !== null) {
      var n3 = o2(t3);
      if (n3 !== null) {
        if (t3 = n3.tag, t3 === 13) {
          if (t3 = s2(n3), t3 !== null) {
            e3.blockedOn = t3, _t2(e3.priority, function() {
              hh(n3);
            });
            return;
          }
        } else if (t3 === 31) {
          if (t3 = c2(n3), t3 !== null) {
            e3.blockedOn = t3, _t2(e3.priority, function() {
              hh(n3);
            });
            return;
          }
        } else if (t3 === 3 && n3.stateNode.current.memoizedState.isDehydrated) {
          e3.blockedOn = n3.tag === 3 ? n3.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e3.blockedOn = null;
  }
  function Ih(e3) {
    if (e3.blockedOn !== null) return false;
    for (var t3 = e3.targetContainers; 0 < t3.length; ) {
      var n3 = bh(e3.nativeEvent);
      if (n3 === null) {
        n3 = e3.nativeEvent;
        var r3 = new n3.constructor(n3.type, n3);
        _n2 = r3, n3.target.dispatchEvent(r3), _n2 = null;
      } else return t3 = At2(n3), t3 !== null && mh(t3), e3.blockedOn = n3, false;
      t3.shift();
    }
    return true;
  }
  function Lh(e3, t3, n3) {
    Ih(e3) && n3.delete(t3);
  }
  function Rh() {
    wh = false, Th !== null && Ih(Th) && (Th = null), Eh !== null && Ih(Eh) && (Eh = null), Dh !== null && Ih(Dh) && (Dh = null), Oh.forEach(Lh), kh.forEach(Lh);
  }
  function zh(e3, n3) {
    e3.blockedOn === n3 && (e3.blockedOn = null, wh || (wh = true, t2.unstable_scheduleCallback(t2.unstable_NormalPriority, Rh)));
  }
  var Bh = null;
  function Vh(e3) {
    Bh !== e3 && (Bh = e3, t2.unstable_scheduleCallback(t2.unstable_NormalPriority, function() {
      Bh === e3 && (Bh = null);
      for (var t3 = 0; t3 < e3.length; t3 += 3) {
        var n3 = e3[t3], r3 = e3[t3 + 1], i3 = e3[t3 + 2];
        if (typeof r3 != `function`) {
          if (Sh(r3 || n3) === null) continue;
          break;
        }
        var a3 = At2(n3);
        a3 !== null && (e3.splice(t3, 3), t3 -= 3, Gs(a3, { pending: true, data: i3, method: n3.method, action: r3 }, r3, i3));
      }
    }));
  }
  function Hh(e3) {
    function t3(t4) {
      return zh(t4, e3);
    }
    Th !== null && zh(Th, e3), Eh !== null && zh(Eh, e3), Dh !== null && zh(Dh, e3), Oh.forEach(t3), kh.forEach(t3);
    for (var n3 = 0; n3 < Ah.length; n3++) {
      var r3 = Ah[n3];
      r3.blockedOn === e3 && (r3.blockedOn = null);
    }
    for (; 0 < Ah.length && (n3 = Ah[0], n3.blockedOn === null); ) Fh(n3), n3.blockedOn === null && Ah.shift();
    if (n3 = (e3.ownerDocument || e3).$$reactFormReplay, n3 != null) for (r3 = 0; r3 < n3.length; r3 += 3) {
      var i3 = n3[r3], a3 = n3[r3 + 1], o3 = i3[bt2] || null;
      if (typeof a3 == `function`) o3 || Vh(n3);
      else if (o3) {
        var s3 = null;
        if (a3 && a3.hasAttribute(`formAction`)) {
          if (i3 = a3, o3 = a3[bt2] || null) s3 = o3.formAction;
          else if (Sh(i3) !== null) continue;
        } else s3 = o3.action;
        typeof s3 == `function` ? n3[r3 + 1] = s3 : (n3.splice(r3, 3), r3 -= 3), Vh(n3);
      }
    }
  }
  function Uh() {
    function e3(e4) {
      e4.canIntercept && e4.info === `react-transition` && e4.intercept({ handler: function() {
        return new Promise(function(e5) {
          return i3 = e5;
        });
      }, focusReset: `manual`, scroll: `manual` });
    }
    function t3() {
      i3 !== null && (i3(), i3 = null), r3 || setTimeout(n3, 20);
    }
    function n3() {
      if (!r3 && !navigation.transition) {
        var e4 = navigation.currentEntry;
        e4 && e4.url != null && navigation.navigate(e4.url, { state: e4.getState(), info: `react-transition`, history: `replace` });
      }
    }
    if (typeof navigation == `object`) {
      var r3 = false, i3 = null;
      return navigation.addEventListener(`navigate`, e3), navigation.addEventListener(`navigatesuccess`, t3), navigation.addEventListener(`navigateerror`, t3), setTimeout(n3, 100), function() {
        r3 = true, navigation.removeEventListener(`navigate`, e3), navigation.removeEventListener(`navigatesuccess`, t3), navigation.removeEventListener(`navigateerror`, t3), i3 !== null && (i3(), i3 = null);
      };
    }
  }
  function Wh(e3) {
    this._internalRoot = e3;
  }
  Gh.prototype.render = Wh.prototype.render = function(e3) {
    var t3 = this._internalRoot;
    if (t3 === null) throw Error(i2(409));
    dh(t3.current, Od(), e3, t3, null, null);
  }, Gh.prototype.unmount = Wh.prototype.unmount = function() {
    var e3 = this._internalRoot;
    if (e3 !== null) {
      this._internalRoot = null;
      var t3 = e3.containerInfo;
      dh(e3.current, 2, null, e3, null, null), Id(), t3[xt2] = null;
    }
  };
  function Gh(e3) {
    this._internalRoot = e3;
  }
  Gh.prototype.unstable_scheduleHydration = function(e3) {
    if (e3) {
      var t3 = gt2();
      e3 = { blockedOn: null, target: e3, priority: t3 };
      for (var n3 = 0; n3 < Ah.length && t3 !== 0 && t3 < Ah[n3].priority; n3++) ;
      Ah.splice(n3, 0, e3), n3 === 0 && Fh(e3);
    }
  };
  var Kh = n2.version;
  if (Kh !== `19.3.1`) throw Error(i2(527, Kh, `19.3.1`));
  pe2.findDOMNode = function(e3) {
    var t3 = e3._reactInternals;
    if (t3 === void 0) throw typeof e3.render == `function` ? Error(i2(188)) : (e3 = Object.keys(e3).join(`,`), Error(i2(268, e3)));
    return e3 = d2(t3), e3 = e3 === null ? null : p2(e3), e3 = e3 === null ? null : e3.stateNode, e3;
  };
  var qh = { bundleType: 0, version: `19.3.1`, rendererPackageName: `react-dom`, currentDispatcherRef: R2, reconcilerVersion: `19.3.1` };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
    var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Jh.isDisabled && Jh.supportsFiber) try {
      Ke2 = Jh.inject(qh), qe2 = Jh;
    } catch {
    }
  }
  e2.createRoot = function(e3, t3) {
    if (!a2(e3)) throw Error(i2(299));
    var n3 = false, r3 = ``, o3 = mc, s3 = hc, c3 = gc;
    return t3 != null && (true === t3.unstable_strictMode && (n3 = true), t3.identifierPrefix !== void 0 && (r3 = t3.identifierPrefix), t3.onUncaughtError !== void 0 && (o3 = t3.onUncaughtError), t3.onCaughtError !== void 0 && (s3 = t3.onCaughtError), t3.onRecoverableError !== void 0 && (c3 = t3.onRecoverableError)), t3 = lh(e3, 1, false, null, null, n3, r3, null, o3, s3, c3, Uh), e3[xt2] = t3.current, Uf(e3), new Wh(t3);
  };
})), g = o(((e2, t2) => {
  function n2() {
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n2);
    } catch (e3) {
      console.error(e3);
    }
  }
  n2(), t2.exports = h();
})), _ = (e2) => e2.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(), v = (e2) => e2.replace(/^([A-Z])|[\s-_]+(\w)/g, (e3, t2, n2) => n2 ? n2.toUpperCase() : t2.toLowerCase()), y = (e2) => {
  let t2 = v(e2);
  return t2.charAt(0).toUpperCase() + t2.slice(1);
}, b = (...e2) => e2.filter((e3, t2, n2) => !!e3 && e3.trim() !== `` && n2.indexOf(e3) === t2).join(` `).trim(), x = (e2) => {
  for (let t2 in e2) if (t2.startsWith(`aria-`) || t2 === `role` || t2 === `title`) return true;
}, S = { xmlns: `http://www.w3.org/2000/svg`, width: 24, height: 24, viewBox: `0 0 24 24`, fill: `none`, stroke: `currentColor`, strokeWidth: 2, strokeLinecap: `round`, strokeLinejoin: `round` }, C = c(f()), w = (0, C.forwardRef)(({ color: e2 = `currentColor`, size: t2 = 24, strokeWidth: n2 = 2, absoluteStrokeWidth: r2, className: i2 = ``, children: a2, iconNode: o2, ...s2 }, c2) => (0, C.createElement)(`svg`, { ref: c2, ...S, width: t2, height: t2, stroke: e2, strokeWidth: r2 ? Number(n2) * 24 / Number(t2) : n2, className: b(`lucide`, i2), ...!a2 && !x(s2) && { "aria-hidden": `true` }, ...s2 }, [...o2.map(([e3, t3]) => (0, C.createElement)(e3, t3)), ...Array.isArray(a2) ? a2 : [a2]])), T = (e2, t2) => {
  let n2 = (0, C.forwardRef)(({ className: n3, ...r2 }, i2) => (0, C.createElement)(w, { ref: i2, iconNode: t2, className: b(`lucide-${_(y(e2))}`, `lucide-${e2}`, n3), ...r2 }));
  return n2.displayName = y(e2), n2;
}, E = T(`arrow-up`, [[`path`, { d: `m5 12 7-7 7 7`, key: `hav0vg` }], [`path`, { d: `M12 19V5`, key: `x0mq9r` }]]), D = T(`axe`, [[`path`, { d: `m14 12-8.381 8.38a1 1 0 0 1-3.001-3L11 9`, key: `5z9253` }], [`path`, { d: `M15 15.5a.5.5 0 0 0 .5.5A6.5 6.5 0 0 0 22 9.5a.5.5 0 0 0-.5-.5h-1.672a2 2 0 0 1-1.414-.586l-5.062-5.062a1.205 1.205 0 0 0-1.704 0L9.352 5.648a1.205 1.205 0 0 0 0 1.704l5.062 5.062A2 2 0 0 1 15 13.828z`, key: `19zklq` }]]), O = T(`backpack`, [[`path`, { d: `M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z`, key: `1ol0lm` }], [`path`, { d: `M8 10h8`, key: `c7uz4u` }], [`path`, { d: `M8 18h8`, key: `1no2b1` }], [`path`, { d: `M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6`, key: `1fr6do` }], [`path`, { d: `M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2`, key: `donm21` }]]), k = T(`book-open`, [[`path`, { d: `M12 7v14`, key: `1akyts` }], [`path`, { d: `M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z`, key: `ruj8y` }]]), A = T(`chevron-left`, [[`path`, { d: `m15 18-6-6 6-6`, key: `1wnfg3` }]]), j = T(`coins`, [[`circle`, { cx: `8`, cy: `8`, r: `6`, key: `3yglwk` }], [`path`, { d: `M18.09 10.37A6 6 0 1 1 10.34 18`, key: `t5s6rm` }], [`path`, { d: `M7 6h1v4`, key: `1obek4` }], [`path`, { d: `m16.71 13.88.7.71-2.82 2.82`, key: `1rbuyh` }]]), M = T(`compass`, [[`path`, { d: `m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z`, key: `9ktpf1` }], [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }]]), ee = T(`crosshair`, [[`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }], [`line`, { x1: `22`, x2: `18`, y1: `12`, y2: `12`, key: `l9bcsi` }], [`line`, { x1: `6`, x2: `2`, y1: `12`, y2: `12`, key: `13hhkx` }], [`line`, { x1: `12`, x2: `12`, y1: `6`, y2: `2`, key: `10w3f3` }], [`line`, { x1: `12`, x2: `12`, y1: `22`, y2: `18`, key: `15g9kq` }]]), N = T(`earth`, [[`path`, { d: `M21.54 15H17a2 2 0 0 0-2 2v4.54`, key: `1djwo0` }], [`path`, { d: `M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17`, key: `1tzkfa` }], [`path`, { d: `M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05`, key: `14pb5j` }], [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }]]), P = T(`eye-off`, [[`path`, { d: `M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49`, key: `ct8e1f` }], [`path`, { d: `M14.084 14.158a3 3 0 0 1-4.242-4.242`, key: `151rxh` }], [`path`, { d: `M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`, key: `13bj9a` }], [`path`, { d: `m2 2 20 20`, key: `1ooewy` }]]), te = T(`eye`, [[`path`, { d: `M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`, key: `1nclc0` }], [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }]]), ne = T(`flame`, [[`path`, { d: `M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4`, key: `1slcih` }]]), F = T(`flask-conical`, [[`path`, { d: `M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2`, key: `18mbvz` }], [`path`, { d: `M6.453 15h11.094`, key: `3shlmq` }], [`path`, { d: `M8.5 2h7`, key: `csnxdl` }]]), re = T(`footprints`, [[`path`, { d: `M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z`, key: `1dudjm` }], [`path`, { d: `M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z`, key: `l2t8xc` }], [`path`, { d: `M16 17h4`, key: `1dejxt` }], [`path`, { d: `M4 13h4`, key: `1bwh8b` }]]), ie = T(`gem`, [[`path`, { d: `M10.5 3 8 9l4 13 4-13-2.5-6`, key: `b3dvk1` }], [`path`, { d: `M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z`, key: `7w4byz` }], [`path`, { d: `M2 9h20`, key: `16fsjt` }]]), ae = T(`hammer`, [[`path`, { d: `m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9`, key: `1hayfq` }], [`path`, { d: `m18 15 4-4`, key: `16gjal` }], [`path`, { d: `m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5`, key: `15ts47` }]]), oe = T(`hand`, [[`path`, { d: `M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2`, key: `1fvzgz` }], [`path`, { d: `M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2`, key: `1kc0my` }], [`path`, { d: `M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8`, key: `10h0bg` }], [`path`, { d: `M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15`, key: `1s1gnw` }]]), se = T(`hard-hat`, [[`path`, { d: `M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5`, key: `1p9q5i` }], [`path`, { d: `M14 6a6 6 0 0 1 6 6v3`, key: `1hnv84` }], [`path`, { d: `M4 15v-3a6 6 0 0 1 6-6`, key: `9ciidu` }], [`rect`, { x: `2`, y: `15`, width: `20`, height: `4`, rx: `1`, key: `g3x8cw` }]]), I = T(`heart`, [[`path`, { d: `M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`, key: `mvr1a0` }]]), L = T(`key-round`, [[`path`, { d: `M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z`, key: `1s6t7t` }], [`circle`, { cx: `16.5`, cy: `7.5`, r: `.5`, fill: `currentColor`, key: `w0ekpg` }]]), ce = T(`layers`, [[`path`, { d: `M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`, key: `zw3jo` }], [`path`, { d: `M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`, key: `1wduqc` }], [`path`, { d: `M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`, key: `kqbvx6` }]]), le = T(`leaf`, [[`path`, { d: `M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z`, key: `nnexq3` }], [`path`, { d: `M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12`, key: `mt58a7` }]]), ue = T(`locate-fixed`, [[`line`, { x1: `2`, x2: `5`, y1: `12`, y2: `12`, key: `bvdh0s` }], [`line`, { x1: `19`, x2: `22`, y1: `12`, y2: `12`, key: `1tbv5k` }], [`line`, { x1: `12`, x2: `12`, y1: `2`, y2: `5`, key: `11lu5j` }], [`line`, { x1: `12`, x2: `12`, y1: `19`, y2: `22`, key: `x3vr5v` }], [`circle`, { cx: `12`, cy: `12`, r: `7`, key: `fim9np` }], [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }]]), de = T(`map`, [[`path`, { d: `M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z`, key: `169xi5` }], [`path`, { d: `M15 5.764v15`, key: `1pn4in` }], [`path`, { d: `M9 3.236v15`, key: `1uimfh` }]]), fe = T(`maximize-2`, [[`path`, { d: `M15 3h6v6`, key: `1q9fwt` }], [`path`, { d: `m21 3-7 7`, key: `1l2asr` }], [`path`, { d: `m3 21 7-7`, key: `tjx5ai` }], [`path`, { d: `M9 21H3v-6`, key: `wtvkvv` }]]), R = T(`megaphone`, [[`path`, { d: `M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z`, key: `q8bfy3` }], [`path`, { d: `M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14`, key: `1853fq` }], [`path`, { d: `M8 6v8`, key: `15ugcq` }]]), pe = T(`moon`, [[`path`, { d: `M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`, key: `kfwtm` }]]), me = T(`play`, [[`path`, { d: `M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`, key: `10ikf1` }]]), he = T(`plus`, [[`path`, { d: `M5 12h14`, key: `1ays0h` }], [`path`, { d: `M12 5v14`, key: `s699le` }]]), ge = T(`rotate-ccw`, [[`path`, { d: `M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`, key: `1357e3` }], [`path`, { d: `M3 3v5h5`, key: `1xhq8a` }]]), _e = T(`scroll-text`, [[`path`, { d: `M15 12h-5`, key: `r7krc0` }], [`path`, { d: `M15 8h-5`, key: `1khuty` }], [`path`, { d: `M19 17V5a2 2 0 0 0-2-2H4`, key: `zz82l3` }], [`path`, { d: `M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3`, key: `1ph1d7` }]]), ve = T(`shield-alert`, [[`path`, { d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`, key: `oel41y` }], [`path`, { d: `M12 8v4`, key: `1got3b` }], [`path`, { d: `M12 16h.01`, key: `1drbdi` }]]), ye = T(`shield`, [[`path`, { d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`, key: `oel41y` }]]), be = T(`smartphone`, [[`rect`, { width: `14`, height: `20`, x: `5`, y: `2`, rx: `2`, ry: `2`, key: `1yt0o3` }], [`path`, { d: `M12 18h.01`, key: `mhygvu` }]]), xe = T(`snowflake`, [[`path`, { d: `m10 20-1.25-2.5L6 18`, key: `18frcb` }], [`path`, { d: `M10 4 8.75 6.5 6 6`, key: `7mghy3` }], [`path`, { d: `m14 20 1.25-2.5L18 18`, key: `1chtki` }], [`path`, { d: `m14 4 1.25 2.5L18 6`, key: `1b4wsy` }], [`path`, { d: `m17 21-3-6h-4`, key: `15hhxa` }], [`path`, { d: `m17 3-3 6 1.5 3`, key: `11697g` }], [`path`, { d: `M2 12h6.5L10 9`, key: `kv9z4n` }], [`path`, { d: `m20 10-1.5 2 1.5 2`, key: `1swlpi` }], [`path`, { d: `M22 12h-6.5L14 15`, key: `1mxi28` }], [`path`, { d: `m4 10 1.5 2L4 14`, key: `k9enpj` }], [`path`, { d: `m7 21 3-6-1.5-3`, key: `j8hb9u` }], [`path`, { d: `m7 3 3 6h4`, key: `1otusx` }]]), Se = T(`sparkles`, [[`path`, { d: `M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`, key: `1s2grr` }], [`path`, { d: `M20 2v4`, key: `1rf3ol` }], [`path`, { d: `M22 4h-4`, key: `gwowj6` }], [`circle`, { cx: `4`, cy: `20`, r: `2`, key: `6kqj1y` }]]), Ce = T(`sun`, [[`circle`, { cx: `12`, cy: `12`, r: `4`, key: `4exip2` }], [`path`, { d: `M12 2v2`, key: `tus03m` }], [`path`, { d: `M12 20v2`, key: `1lh1kg` }], [`path`, { d: `m4.93 4.93 1.41 1.41`, key: `149t6j` }], [`path`, { d: `m17.66 17.66 1.41 1.41`, key: `ptbguv` }], [`path`, { d: `M2 12h2`, key: `1t8f8n` }], [`path`, { d: `M20 12h2`, key: `1q8mjw` }], [`path`, { d: `m6.34 17.66-1.41 1.41`, key: `1m8zz5` }], [`path`, { d: `m19.07 4.93-1.41 1.41`, key: `1shlcs` }]]), we = T(`sword`, [[`path`, { d: `m11 19-6-6`, key: `s7kpr` }], [`path`, { d: `m5 21-2-2`, key: `1kw20b` }], [`path`, { d: `m8 16-4 4`, key: `1oqv8h` }], [`path`, { d: `M9.5 17.5 21 6V3h-3L6.5 14.5`, key: `pkxemp` }]]), Te = T(`trash-2`, [[`path`, { d: `M10 11v6`, key: `nco0om` }], [`path`, { d: `M14 11v6`, key: `outv1u` }], [`path`, { d: `M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`, key: `miytrc` }], [`path`, { d: `M3 6h18`, key: `d0wm0j` }], [`path`, { d: `M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`, key: `e791ji` }]]), Ee = T(`user`, [[`path`, { d: `M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`, key: `975kel` }], [`circle`, { cx: `12`, cy: `7`, r: `4`, key: `17ys0d` }]]), De = T(`volume-2`, [[`path`, { d: `M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`, key: `uqj9uw` }], [`path`, { d: `M16 9a5 5 0 0 1 0 6`, key: `1q6k2b` }], [`path`, { d: `M19.364 18.364a9 9 0 0 0 0-12.728`, key: `ijwkga` }]]), Oe = T(`volume-x`, [[`path`, { d: `M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`, key: `uqj9uw` }], [`line`, { x1: `22`, x2: `16`, y1: `9`, y2: `15`, key: `1ewh16` }], [`line`, { x1: `16`, x2: `22`, y1: `9`, y2: `15`, key: `5ykzw1` }]]), ke = T(`waves`, [[`path`, { d: `M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1`, key: `knzxuh` }], [`path`, { d: `M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1`, key: `2jd2cc` }], [`path`, { d: `M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1`, key: `rd2r6e` }]]), Ae = T(`wind`, [[`path`, { d: `M12.8 19.6A2 2 0 1 0 14 16H2`, key: `148xed` }], [`path`, { d: `M17.5 8a2.5 2.5 0 1 1 2 4H2`, key: `1u4tom` }], [`path`, { d: `M9.8 4.4A2 2 0 1 1 11 8H2`, key: `75valh` }]]), je = T(`wrench`, [[`path`, { d: `M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z`, key: `1ngwbx` }]]), Me = T(`x`, [[`path`, { d: `M18 6 6 18`, key: `1bl5f8` }], [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }]]), Ne = T(`zap`, [[`path`, { d: `M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z`, key: `1xq2db` }]]), Pe = T(`zoom-in`, [[`circle`, { cx: `11`, cy: `11`, r: `8`, key: `4ej97u` }], [`line`, { x1: `21`, x2: `16.65`, y1: `21`, y2: `16.65`, key: `13gj7c` }], [`line`, { x1: `11`, x2: `11`, y1: `8`, y2: `14`, key: `1vmskp` }], [`line`, { x1: `8`, x2: `14`, y1: `11`, y2: `11`, key: `durymu` }]]), Fe = T(`zoom-out`, [[`circle`, { cx: `11`, cy: `11`, r: `8`, key: `4ej97u` }], [`line`, { x1: `21`, x2: `16.65`, y1: `21`, y2: `16.65`, key: `13gj7c` }], [`line`, { x1: `8`, x2: `14`, y1: `11`, y2: `11`, key: `durymu` }]]), Ie = g(), Le = { daggerford: { id: `daggerford`, name: `Reino de Daggerford`, subtitle: `Plan\xEDcies Reais e Lagos de Iliac`, primaryFaction: `ordem_vigilia`, wallTile: 12, houseTile: 10, shopTile: 11, ruinTile: 1, dungeonTheme: `catacomb`, weatherPool: [`clear`, `clear`, `mist`, `rain`, `storm`], cityNames: [`Alderwick`, `Valverde`, `Ponte Real`, `Vila do Carvalho`, `Oakhaven`], templeNames: [`Capela de Stendarr`, `Santu\xE1rio da Luz`, `Abadia de Kynareth`], ruinNames: [`Ru\xEDnas de Ashfort`, `Vig\xEDlia Quebrada`, `Torre dos Antigos`, `Arco Ca\xEDdo`], dungeonNames: [`Catacumbas Antigas`, `Tumba dos Lordes`, `Cripta da Vig\xEDlia`], palette: `gold`, enemyPool: [{ archetype: `skeleton_knight`, name: `Guardi\xE3o Esqueleto`, palette: `bone`, hp: 46, dmg: 9 }, { archetype: `blood_guard`, name: `Salteador da Estrada`, palette: `crimson`, hp: 54, dmg: 11 }, { archetype: `ash_warlock`, name: `Ac\xF3lito das Cinzas`, palette: `violet`, hp: 44, dmg: 12 }], npcNames: [`Cedric`, `Rowena`, `Halvor`, `Mirabel`, `Otis`, `Beatriz`], npcTitles: [`Ferreiro Real`, `Botic\xE1ria da Pra\xE7a`, `Batedor da Fronteira`, `Taberneira`, `Cronista`] }, wayrest: { id: `wayrest`, name: `Principado de Wayrest`, subtitle: `Colinas Esmeralda e Claustros Arcanos`, primaryFaction: `circulo_arcano`, wallTile: 2, houseTile: 11, shopTile: 10, ruinTile: 2, dungeonTheme: `bone_sanctum`, weatherPool: [`clear`, `mist`, `rain`, `clear`], cityNames: [`Portorosa`, `Menevia`, `Kambria`, `Claustro Real`, `Alcaire`], templeNames: [`Templo de Julianos`, `Claustro de Mara`, `Santu\xE1rio das Mar\xE9s`], ruinNames: [`Observat\xF3rio Antigo`, `Claustro Arruinado`, `Basti\xE3o Arcano`, `Orat\xF3rio Perdido`], dungeonNames: [`Santu\xE1rio de Wayrest`, `Claustro Submerso`, `C\xE2mara dos Magos`], palette: `cobalt`, enemyPool: [{ archetype: `ash_warlock`, name: `Feiticeiro Renegado`, palette: `cobalt`, hp: 52, dmg: 14 }, { archetype: `skeleton_knight`, name: `Sentinela R\xFAnico`, palette: `bone`, hp: 50, dmg: 11 }, { archetype: `blood_guard`, name: `Mercen\xE1rio de Alcaire`, palette: `crimson`, hp: 58, dmg: 12 }], npcNames: [`Archibald`, `Selene`, `Cassian`, `Lyra`, `Theron`, `Val\xE9ria`], npcTitles: [`Arquimago Itinerante`, `Alquimista do C\xEDrculo`, `Escriba Nobre`, `Mercadora de Rel\xEDquias`] }, wrothgar: { id: `wrothgar`, name: `Marcas de Wrothgar`, subtitle: `Picos Nevados e Fortalezas N\xF3rdicas`, primaryFaction: `ordem_vigilia`, wallTile: 12, houseTile: 10, shopTile: 11, ruinTile: 2, dungeonTheme: `bone_sanctum`, weatherPool: [`snow`, `snow`, `mist`, `clear`, `storm`], cityNames: [`Forte Geada`, `Pico Branco`, `Estalagem do Norte`, `Orsinium`, `Vigia Gelada`], templeNames: [`Templo de Kyne`, `Altar do Lobo Branco`, `Santu\xE1rio de Geada`], ruinNames: [`Cidadela Congelada`, `Mon\xF3lito da Neve`, `Altar de Ysmir`, `Muralha Partida`], dungeonNames: [`Fornalha do Gelo`, `Oss\xE1rio N\xF3rdico`, `Abismo Branco`], palette: `bone`, enemyPool: [{ archetype: `skeleton_knight`, name: `Draugr Blindado`, palette: `bone`, hp: 62, dmg: 13 }, { archetype: `blood_guard`, name: `Saqueador da Neve`, palette: `crimson`, hp: 66, dmg: 14 }, { archetype: `ash_warlock`, name: `Xam\xE3 da Geada`, palette: `cobalt`, hp: 54, dmg: 15 }], npcNames: [`Torvald`, `Astrid`, `Balgruuf`, `Freya`, `Ulfrik`, `Sigrid`], npcTitles: [`Forjador de A\xE7o Frio`, `Ca\xE7adora das Montanhas`, `Escaldo do Norte`, `Guarda Real`] }, alikr: { id: `alikr`, name: `Sultanato de Alik'r`, subtitle: `Dunas Douradas e O\xE1sis de Sentinel`, primaryFaction: `mercadores_iliac`, wallTile: 11, houseTile: 11, shopTile: 10, ruinTile: 1, dungeonTheme: `catacomb`, weatherPool: [`clear`, `clear`, `clear`, `mist`], cityNames: [`Bergama`, `Kozanset`, `O\xE1sis de Sentinel`, `Bazar Dourado`, `Tava`], templeNames: [`Templo de Tu'whacca`, `Santu\xE1rio do O\xE1sis`, `Capela Solar de Akatosh`], ruinNames: [`Templo das Dunas`, `Obelisco Enterrado`, `Ru\xEDnas Yokudanas`, `Colunata Solar`], dungeonNames: [`Cripta de Areia`, `Catacumba Antiga`, `Santu\xE1rio Solar`], palette: `gold`, enemyPool: [{ archetype: `blood_guard`, name: `Cors\xE1rio das Dunas`, palette: `gold`, hp: 58, dmg: 13 }, { archetype: `skeleton_knight`, name: `Guardi\xE3o Mumificado`, palette: `bone`, hp: 54, dmg: 12 }, { archetype: `ash_warlock`, name: `M\xEDstico da Miragem`, palette: `violet`, hp: 50, dmg: 15 }], npcNames: [`Zahir`, `Nadia`, `Tariq`, `Samira`, `Khalid`, `Yasmin`], npcTitles: [`Mestre de Caravanas`, `Alquimista do O\xE1sis`, `Mercadora de Especiarias`, `Espadachim`] }, glenumbra: { id: `glenumbra`, name: `P\xE2ntanos de Glenumbra`, subtitle: `Banhados Enevoados e Ru\xEDnas Sombrias`, primaryFaction: `guilda_sombras`, wallTile: 1, houseTile: 10, shopTile: 11, ruinTile: 1, dungeonTheme: `catacomb`, weatherPool: [`mist`, `rain`, `mist`, `storm`], cityNames: [`Camloen`, `Aldcroft`, `Porto Nevoeiro`, `Vila da Bruma`, `Crosswych`], templeNames: [`Capela de Arkay`, `Abadia da Bruma`, `Santu\xE1rio do Salgueiro`], ruinNames: [`Abadia Afogada`, `Torre do Corvo`, `Ru\xEDnas da N\xE9voa`, `Sepulcro Verde`], dungeonNames: [`Covil das Sombras`, `Catacumbas do Lodo`, `Cripta do Corvo`], palette: `emerald`, enemyPool: [{ archetype: `ash_warlock`, name: `Bruxo do P\xE2ntano`, palette: `emerald`, hp: 52, dmg: 14 }, { archetype: `skeleton_knight`, name: `Cavaleiro Afogado`, palette: `bone`, hp: 56, dmg: 12 }, { archetype: `blood_guard`, name: `Assassino da Bruma`, palette: `violet`, hp: 60, dmg: 14 }], npcNames: [`Morwen`, `Garrett`, `Vesper`, `Isolde`, `Corbin`, `Nyx`], npcTitles: [`Batedora das Sombras`, `Herborista do Brejo`, `Contrabandista`, `Erudito Oculto`] }, dragontail: { id: `dragontail`, name: `Terras de Dragontail`, subtitle: `Serra de Basalto e Cidadelas Rubras`, primaryFaction: `culto_cinzas`, wallTile: 3, houseTile: 3, shopTile: 9, ruinTile: 9, dungeonTheme: `obsidian_abyss`, weatherPool: [`storm`, `mist`, `clear`], cityNames: [`Forte Escarlate`, `Pedra Negra`, `Basti\xE3o Rubro`, `Vigia do Drag\xE3o`, `Elinhir`], templeNames: [`Templo do Fogo Eterno`, `Altar de Basalto`, `Santu\xE1rio dos Antigos`], ruinNames: [`Templo de Obsidiana`, `Arena Quebrada`, `Ru\xEDnas das Cinzas`, `Trono Calcinado`], dungeonNames: [`Abismo Vulc\xE2nico`, `Forja da Cinza`, `Cidadela Profunda`], palette: `crimson`, enemyPool: [{ archetype: `blood_guard`, name: `Templ\xE1rio das Cinzas`, palette: `crimson`, hp: 68, dmg: 15 }, { archetype: `ash_warlock`, name: `Piromante Sombrio`, palette: `violet`, hp: 58, dmg: 16 }, { archetype: `skeleton_knight`, name: `Sentinela de Obsidiana`, palette: `bone`, hp: 64, dmg: 14 }], npcNames: [`Kaelos`, `Valkiria`, `Darius`, `Morgana`, `Draven`, `Soren`], npcTitles: [`Ferreiro de Obsidiana`, `Mercen\xE1rio Veterano`, `Desertor da Ordem`, `Arcanista`] } };
function z(e2, t2, n2) {
  let r2 = Math.imul((e2 | 0) ^ n2, 668265261);
  return r2 = Math.imul(r2 ^ r2 >>> 15 ^ t2, 2246822507), r2 = Math.imul(r2 ^ r2 >>> 13, 3266489909), ((r2 ^ r2 >>> 16) >>> 0) / 4294967295;
}
function Re(e2, t2, n2) {
  let r2 = Math.floor(e2), i2 = Math.floor(t2), a2 = e2 - r2, o2 = t2 - i2, s2 = a2 * a2 * (3 - 2 * a2), c2 = o2 * o2 * (3 - 2 * o2), l2 = z(r2, i2, n2), u2 = z(r2 + 1, i2, n2), d2 = z(r2, i2 + 1, n2), f2 = z(r2 + 1, i2 + 1, n2);
  return l2 + (u2 - l2) * s2 + (d2 - l2) * c2 + (l2 - u2 - d2 + f2) * s2 * c2;
}
function ze(e2, t2, n2) {
  let r2 = 0, i2 = 0.55, a2 = 1;
  for (let o2 = 0; o2 < 4; o2++) r2 += Re(e2 * a2, t2 * a2, n2 + o2 * 31) * i2, a2 *= 2.05, i2 *= 0.48;
  return r2;
}
var Be = [`wayrest`, `wrothgar`, `alikr`, `glenumbra`, `dragontail`, `daggerford`];
function Ve(e2, t2, n2) {
  if (t2 >= -10 && t2 <= 74 && n2 >= -10 && n2 <= 74) return `daggerford`;
  let r2 = Math.floor((t2 - 32) / 104), i2 = Math.floor((n2 - 32) / 104), a2 = 1e12, o2 = `daggerford`, s2 = (Re(t2 * 0.015, n2 * 0.015, e2 + 511) - 0.5) * 28, c2 = (Re(t2 * 0.015 + 7, n2 * 0.015 - 3, e2 + 619) - 0.5) * 28, l2 = t2 + s2, u2 = n2 + c2;
  for (let t3 = -1; t3 <= 1; t3++) for (let n3 = -1; n3 <= 1; n3++) {
    let s3 = r2 + n3, c3 = i2 + t3;
    if (s3 === 0 && c3 === 0) {
      let e3 = Math.hypot(l2 - 32, u2 - 32);
      e3 < a2 && (a2 = e3, o2 = `daggerford`);
      continue;
    }
    let d2 = 32 + s3 * 104 + (z(s3, c3, e2 + 17) - 0.5) * 46, f2 = 32 + c3 * 104 + (z(s3, c3, e2 + 39) - 0.5) * 46, p2 = Math.hypot(l2 - d2, u2 - f2);
    if (p2 < a2) {
      a2 = p2;
      let t4 = Math.floor(z(s3, c3, e2 + 93) * Be.length);
      o2 = c3 <= -2 && z(s3, c3, e2 + 101) > 0.35 ? `wrothgar` : c3 >= 2 && z(s3, c3, e2 + 103) > 0.35 ? `alikr` : Be[t4 % Be.length];
    }
  }
  return o2;
}
function He(e2, t2, n2, r2) {
  let i2 = ze(t2 * 0.052, n2 * 0.052, e2 + 11), a2 = ze(t2 * 0.13 + 5.2, n2 * 0.13 - 3.4, e2 + 29), o2 = 1 - Math.abs(ze(t2 * 0.065 + 12, n2 * 0.065 - 7, e2 + 55) - 0.5) * 2, s2 = Math.max(0, o2) ** 1.55, c2 = Math.sin(t2 * 0.085) * Math.cos(n2 * 0.085) * 0.16, l2 = 0.35 + i2 * 0.88 + (a2 - 0.5) * 0.28 + c2, u2 = ze(t2 * 0.028 - 4.5, n2 * 0.028 + 8.1, e2 + 333);
  if (u2 > 0.5) {
    let e3 = (u2 - 0.5) * 2.55;
    l2 += e3 ** 1.12 * 1.25 + Math.max(0, e3 - 0.2) ** 1.55 * (0.95 + s2 * 1.85);
  }
  let d2 = Math.abs(ze(t2 * 0.022 + 19, n2 * 0.022 - 14, e2 + 701) - 0.5);
  d2 < 0.042 && l2 < 1.35 && (l2 -= (0.042 - d2) * 16.5), r2 === `wrothgar` ? l2 += 0.34 + Math.max(0, u2 - 0.38) * 1.05 : r2 === `dragontail` ? l2 += 0.28 + s2 * 0.58 : r2 === `alikr` ? (l2 = 0.42 + Math.sin(t2 * 0.16 + n2 * 0.08) * 0.2 + i2 * 0.58, d2 < 0.032 && (l2 = 0.12)) : r2 === `glenumbra` && (l2 = l2 * 0.76 + 0.16);
  let f2 = Math.abs(t2 - (32.5 + Math.sin(n2 * 0.06) * 4.5)) < 1.65, p2 = Math.abs(n2 - (32.5 + Math.cos(t2 * 0.06) * 4.5)) < 1.65;
  (f2 || p2) && l2 < 0.34 ? l2 = 0.4 : (f2 || p2) && l2 > 1.35 && (l2 = 1.05);
  let m2 = `plains`;
  if (l2 < 0.28) m2 = `water`;
  else if (l2 >= 1.55) m2 = `mountain`;
  else if (r2 === `alikr`) m2 = l2 >= 1.25 ? `hills` : `desert`;
  else if (r2 === `wrothgar`) m2 = l2 >= 0.44 ? `tundra` : `hills`;
  else if (r2 === `glenumbra`) m2 = l2 >= 0.92 ? `hills` : `swamp`;
  else if (r2 === `dragontail`) m2 = l2 >= 0.88 ? `mountain` : `volcanic`;
  else if (l2 >= 0.88) m2 = `hills`;
  else {
    let r3 = ze(t2 * 0.11 + 4.1, n2 * 0.11 - 2.7, e2 + 202);
    m2 = !f2 && !p2 && r3 > 0.46 ? `forest` : `plains`;
  }
  return { h: Number(l2.toFixed(3)), biome: m2 };
}
var Ue = o(((e2) => {
  var t2 = Symbol.for(`react.transitional.element`), n2 = Symbol.for(`react.fragment`);
  function r2(e3, n3, r3) {
    var i2 = null;
    if (r3 !== void 0 && (i2 = `` + r3), n3.key !== void 0 && (i2 = `` + n3.key), `key` in n3) for (var a2 in r3 = {}, n3) a2 !== `key` && (r3[a2] = n3[a2]);
    else r3 = n3;
    return n3 = r3.ref, { $$typeof: t2, type: e3, key: i2, ref: n3 === void 0 ? null : n3, props: r3 };
  }
  e2.Fragment = n2, e2.jsx = r2, e2.jsxs = r2;
})), B = o(((e2, t2) => {
  t2.exports = Ue();
}))(), We = 560, V = 310, Ge = { daggerford: `#e8b968`, wayrest: `#7cb5ec`, wrothgar: `#d8e3ed`, alikr: `#f0b85c`, glenumbra: `#7bc48a`, dragontail: `#e27268` };
function Ke({ floor: e2, player: t2, revealedSecrets: n2, discoveredLocations: r2 = [], quests: i2 = [], worldSeed: a2 = 77421, onFastTravel: o2, onClose: s2 }) {
  let c2 = (0, C.useRef)(null), [l2, u2] = (0, C.useState)(1.35), [d2, f2] = (0, C.useState)({ x: t2.x, y: t2.y }), [p2, m2] = (0, C.useState)(null);
  return (0, C.useEffect)(() => {
    let e3 = c2.current;
    if (!e3) return;
    let o3 = e3.getContext(`2d`);
    if (!o3) return;
    let s3 = o3.createImageData(We, V), u3 = s3.data, f3 = We / 2, m3 = V / 2;
    for (let e4 = 0; e4 < V; e4 += 2) {
      let t3 = d2.y + (e4 - m3) * l2;
      for (let n3 = 0; n3 < We; n3 += 2) {
        let r3 = d2.x + (n3 - f3) * l2, i3 = 34, o4 = 48, s4 = 30;
        if (r3 >= 10 && r3 <= 54 && t3 >= 10 && t3 <= 54) i3 = 68, o4 = 56, s4 = 42;
        else {
          let e5 = Ve(a2, r3, t3), { biome: n4, h: c4 } = He(a2, r3, t3, e5);
          if (n4 === `water`) i3 = 26, o4 = 68, s4 = 98;
          else if (n4 === `mountain`) {
            let e6 = Math.min(255, Math.floor(82 + c4 * 18));
            i3 = e6, o4 = e6 - 4, s4 = e6 - 8;
          } else n4 === `hills` ? (i3 = 76, o4 = 78, s4 = 52) : n4 === `forest` ? (i3 = 36, o4 = 64, s4 = 38) : n4 === `desert` ? (i3 = 166, o4 = 128, s4 = 70) : n4 === `tundra` ? (i3 = 148, o4 = 162, s4 = 176) : n4 === `swamp` ? (i3 = 42, o4 = 66, s4 = 52) : n4 === `volcanic` ? (i3 = 68, o4 = 40, s4 = 36) : (i3 = 56, o4 = 76, s4 = 42);
          let u4 = Math.abs(r3 - (32.5 + Math.sin(t3 * 0.06) * 4.5)) < 1.8, d3 = Math.abs(t3 - (32.5 + Math.cos(r3 * 0.06) * 4.5)) < 1.8;
          (u4 || d3) && n4 !== `water` && (i3 = Math.min(225, i3 + 48), o4 = Math.min(200, o4 + 38), s4 = Math.min(165, s4 + 22));
          let f4 = Ve(a2, r3 + l2 * 2, t3), p3 = Ve(a2, r3, t3 + l2 * 2);
          (f4 !== e5 || p3 !== e5) && (i3 = Math.max(12, Math.floor(i3 * 0.45)), o4 = Math.max(12, Math.floor(o4 * 0.45)), s4 = Math.max(12, Math.floor(s4 * 0.45)));
        }
        let c3 = Math.max(Math.abs(n3 - f3) / f3, Math.abs(e4 - m3) / m3);
        if (c3 > 0.85) {
          let e5 = 1 - (c3 - 0.85) * 2.2;
          i3 = Math.max(10, Math.floor(i3 * e5)), o4 = Math.max(9, Math.floor(o4 * e5)), s4 = Math.max(8, Math.floor(s4 * e5));
        }
        for (let t4 = 0; t4 < 2; t4++) for (let r4 = 0; r4 < 2; r4++) {
          let a3 = ((e4 + t4) * We + (n3 + r4)) * 4;
          u3[a3] = i3, u3[a3 + 1] = o4, u3[a3 + 2] = s4, u3[a3 + 3] = 255;
        }
      }
    }
    o3.putImageData(s3, 0, 0), o3.strokeStyle = `rgba(212, 163, 89, 0.08)`, o3.lineWidth = 1;
    for (let e4 = 64; e4 < We; e4 += 64) o3.beginPath(), o3.moveTo(e4, 0), o3.lineTo(e4, V), o3.stroke();
    for (let e4 = 64; e4 < V; e4 += 64) o3.beginPath(), o3.moveTo(0, e4), o3.lineTo(We, e4), o3.stroke();
    let h2 = (e4) => f3 + (e4 - d2.x) / l2, g2 = (e4) => m3 + (e4 - d2.y) / l2, _2 = {};
    for (let e4 = 28; e4 < 290; e4 += 36) for (let t3 = 40; t3 < 520; t3 += 48) {
      let n3 = Ve(a2, d2.x + (t3 - f3) * l2, d2.y + (e4 - m3) * l2);
      _2[n3] || (_2[n3] = { sumX: 0, sumY: 0, count: 0 }), _2[n3].sumX += t3, _2[n3].sumY += e4, _2[n3].count += 1;
    }
    o3.font = `bold 11px Cinzel, Georgia, serif`, o3.textAlign = `center`, Object.keys(_2).forEach((e4) => {
      let t3 = _2[e4];
      if (!t3 || t3.count < 2) return;
      let n3 = t3.sumX / t3.count, r3 = t3.sumY / t3.count, i3 = Le[e4].name.toUpperCase();
      o3.fillStyle = `rgba(10, 8, 6, 0.72)`, o3.fillText(i3, n3 + 1, r3 + 1), o3.fillStyle = Ge[e4], o3.fillText(i3, n3, r3);
    });
    for (let e4 of n2) {
      let t3 = h2(e4.x), n3 = g2(e4.y);
      t3 < 0 || t3 > We || n3 < 0 || n3 > V || (o3.fillStyle = `#f0cf6e`, o3.beginPath(), o3.arc(t3, n3, 3.5, 0, Math.PI * 2), o3.fill());
    }
    for (let e4 of i2) {
      if (e4.status !== `active` || e4.targetX === void 0 || e4.targetY === void 0) continue;
      let t3 = h2(e4.targetX), n3 = g2(e4.targetY);
      t3 < 6 || t3 > 554 || n3 < 6 || n3 > 304 || (o3.strokeStyle = `#ffdf7a`, o3.lineWidth = 1.5, o3.beginPath(), o3.arc(t3, n3, 7, 0, Math.PI * 2), o3.stroke());
    }
    for (let e4 of r2) {
      let t3 = h2(e4.x), n3 = g2(e4.y);
      if (t3 < -10 || t3 > 570 || n3 < -10 || n3 > 320) continue;
      let r3 = p2?.id === e4.id;
      o3.save(), o3.translate(t3, n3), e4.kind === `city` ? (o3.fillStyle = `#e8b968`, o3.strokeStyle = `#120e0b`, o3.lineWidth = 1.5, o3.fillRect(-5, -5, 10, 10), o3.strokeRect(-5, -5, 10, 10)) : e4.kind === `temple` ? (o3.fillStyle = `#fbf5ea`, o3.strokeStyle = `#120e0b`, o3.lineWidth = 1.5, o3.beginPath(), o3.moveTo(0, -6), o3.lineTo(6, 0), o3.lineTo(0, 6), o3.lineTo(-6, 0), o3.closePath(), o3.fill(), o3.stroke()) : e4.kind === `ruins` ? (o3.fillStyle = `#a89a84`, o3.strokeStyle = `#120e0b`, o3.lineWidth = 1.5, o3.beginPath(), o3.moveTo(0, -6), o3.lineTo(5.5, 4.5), o3.lineTo(-5.5, 4.5), o3.closePath(), o3.fill(), o3.stroke()) : (o3.fillStyle = `#d9534f`, o3.strokeStyle = `#120e0b`, o3.lineWidth = 1.5, o3.beginPath(), o3.arc(0, 0, 5, 0, Math.PI * 2), o3.fill(), o3.stroke()), r3 && (o3.strokeStyle = `#fbf5ea`, o3.lineWidth = 1.5, o3.beginPath(), o3.arc(0, 0, 9, 0, Math.PI * 2), o3.stroke()), o3.font = `10px Lora, Georgia, serif`, o3.textAlign = `center`, o3.fillStyle = `rgba(0, 0, 0, 0.85)`, o3.fillText(e4.name, 1, -8), o3.fillStyle = `#f2e7d5`, o3.fillText(e4.name, 0, -9), o3.restore();
    }
    let v2 = h2(t2.x), y2 = g2(t2.y);
    v2 >= 0 && v2 <= We && y2 >= 0 && y2 <= V && (o3.save(), o3.translate(v2, y2), o3.rotate(t2.angle), o3.fillStyle = `#ffffff`, o3.strokeStyle = `#0e0b08`, o3.lineWidth = 1.6, o3.beginPath(), o3.moveTo(8, 0), o3.lineTo(-5, -5), o3.lineTo(-2.5, 0), o3.lineTo(-5, 5), o3.closePath(), o3.fill(), o3.stroke(), o3.restore());
  }, [d2, r2, t2.angle, t2.x, t2.y, i2, n2, p2, a2, l2]), (0, B.jsx)(`div`, { className: `fixed inset-0 z-40 bg-black/80 flex items-center justify-center p-3 sm:p-4`, children: (0, B.jsxs)(`div`, { className: `rpg-panel rounded-md max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden`, children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between px-4 sm:px-5 py-3 border-b border-[#34291f] bg-[#14100d]`, children: [(0, B.jsxs)(`div`, { className: `flex items-center gap-2.5 min-w-0`, children: [(0, B.jsx)(N, { className: `w-5 h-5 text-[#d4a359] shrink-0` }), (0, B.jsxs)(`div`, { className: `min-w-0`, children: [(0, B.jsx)(`h2`, { className: `font-display text-base sm:text-lg font-semibold text-[#f2e7d5] truncate`, children: `Mapa do Mundo \xB7 Ba\xEDa de Iliac` }), (0, B.jsxs)(`p`, { className: `text-[11px] text-[#8f806b] font-mono-tabular truncate`, children: [Le[t2.kingdomId ?? `daggerford`].name, ` \xB7 Posi\xE7\xE3o (`, Math.floor(t2.x), `,`, ` `, Math.floor(t2.y), `)`, e2.depth > 0 ? ` \xB7 Subsolo: ${e2.name}` : ``] })] })] }), (0, B.jsx)(`button`, { type: `button`, onClick: s2, className: `rpg-btn p-2 rounded-sm cursor-pointer shrink-0`, "aria-label": `Fechar mapa do mundo`, children: (0, B.jsx)(Me, { className: `w-4 h-4` }) })] }), (0, B.jsxs)(`div`, { className: `p-4 flex flex-col gap-3 bg-[#0d0b09] overflow-y-auto`, children: [(0, B.jsxs)(`div`, { className: `flex flex-wrap items-center justify-between gap-2 text-xs`, children: [(0, B.jsxs)(`div`, { className: `flex items-center gap-1.5`, children: [(0, B.jsxs)(`button`, { type: `button`, onClick: () => u2((e3) => Math.max(0.55, Number((e3 * 0.65).toFixed(2)))), className: `rpg-btn px-2.5 py-1 rounded-sm flex items-center gap-1 cursor-pointer`, title: `Aproximar mapa`, children: [(0, B.jsx)(Pe, { className: `w-3.5 h-3.5 text-[#d4a359]` }), (0, B.jsx)(`span`, { children: `Aproximar` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => u2((e3) => Math.min(3.5, Number((e3 * 1.45).toFixed(2)))), className: `rpg-btn px-2.5 py-1 rounded-sm flex items-center gap-1 cursor-pointer`, title: `Afastar mapa`, children: [(0, B.jsx)(Fe, { className: `w-3.5 h-3.5 text-[#d4a359]` }), (0, B.jsx)(`span`, { children: `Afastar` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    f2({ x: t2.x, y: t2.y }), m2(null);
  }, className: `rpg-btn px-2.5 py-1 rounded-sm flex items-center gap-1 cursor-pointer`, children: [(0, B.jsx)(ue, { className: `w-3.5 h-3.5 text-[#d4a359]` }), (0, B.jsx)(`span`, { children: `Centralizar` })] })] }), p2 && o2 && (0, B.jsxs)(`div`, { className: `flex items-center gap-2 bg-[#16120e] border border-[#c5954b]/60 rounded-sm px-2.5 py-1`, children: [(0, B.jsx)(`span`, { className: `text-[#f2e7d5] font-medium`, children: p2.name }), (0, B.jsx)(`button`, { type: `button`, disabled: e2.depth > 0, onClick: () => o2(p2), className: `rpg-btn-primary px-2 py-0.5 text-[11px] rounded-xs cursor-pointer disabled:opacity-40`, children: `Viajar` })] })] }), (0, B.jsx)(`div`, { className: `relative rounded-sm border-2 border-[#4d3d2c] bg-[#0a0806] overflow-hidden shadow-inner`, children: (0, B.jsx)(`canvas`, { ref: c2, width: We, height: V, onClick: (e3) => {
    let t3 = c2.current;
    if (!t3) return;
    let n3 = t3.getBoundingClientRect(), i3 = (e3.clientX - n3.left) / n3.width * We, a3 = (e3.clientY - n3.top) / n3.height * V, o3 = We / 2, s3 = V / 2, u3 = null, p3 = 16;
    for (let e4 of r2) {
      let t4 = o3 + (e4.x - d2.x) / l2, n4 = s3 + (e4.y - d2.y) / l2, r3 = Math.hypot(i3 - t4, a3 - n4);
      r3 < p3 && (p3 = r3, u3 = e4);
    }
    if (u3) m2(u3), f2({ x: u3.x, y: u3.y });
    else {
      let e4 = d2.x + (i3 - o3) * l2, t4 = d2.y + (a3 - s3) * l2;
      f2({ x: e4, y: t4 });
    }
  }, className: `w-full h-auto block cursor-crosshair`, title: `Clique para mover o foco do mapa ou selecionar um local descoberto` }) }), (0, B.jsxs)(`div`, { className: `flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] text-[#a5967f]`, children: [(0, B.jsx)(`span`, { className: `text-[#fbf5ea]`, children: `Seta Branca: Voc\xEA` }), (0, B.jsx)(`span`, { className: `text-[#e8b968]`, children: `Quadrado: Cidade` }), (0, B.jsx)(`span`, { className: `text-[#fbf5ea]`, children: `Losango: Templo` }), (0, B.jsx)(`span`, { className: `text-[#b5a792]`, children: `Tri\xE2ngulo: Ru\xEDnas` }), (0, B.jsx)(`span`, { className: `text-[#d9534f]`, children: `C\xEDrculo: Masmorra` }), (0, B.jsx)(`span`, { className: `text-[#ffdf7a]`, children: `Anel: Miss\xE3o Ativa` })] }), r2.length > 0 && o2 && (0, B.jsxs)(`div`, { className: `w-full border-t border-[#2b2219] pt-3`, children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between mb-2`, children: [(0, B.jsxs)(`span`, { className: `font-display text-xs text-[#b59767] flex items-center gap-1.5`, children: [(0, B.jsx)(M, { className: `w-3.5 h-3.5 text-[#d4a359]` }), `Viagem R\xE1pida (Locais Descobertos: `, r2.length, `)`] }), e2.depth > 0 && (0, B.jsx)(`span`, { className: `text-[11px] text-[#e07b72]`, children: `Saia da masmorra para viajar pelo mapa` })] }), (0, B.jsx)(`div`, { className: `grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-h-36 overflow-y-auto pr-1`, children: r2.map((t3) => {
    let n3 = Le[t3.kingdomId]?.name || `Ba\xEDa de Iliac`, r3 = t3.kind === `city` ? `Cidade` : t3.kind === `temple` ? `Templo` : t3.kind === `ruins` ? `Ru\xEDnas` : `Masmorra`;
    return (0, B.jsxs)(`div`, { className: `rpg-subpanel p-2 rounded-sm flex items-center justify-between gap-2`, children: [(0, B.jsxs)(`div`, { className: `min-w-0`, children: [(0, B.jsx)(`div`, { className: `text-xs font-medium text-[#f2e7d5] truncate`, children: t3.name }), (0, B.jsxs)(`div`, { className: `text-[10px] text-[#8f806b] truncate`, children: [r3, ` \xB7 `, n3] })] }), (0, B.jsx)(`button`, { type: `button`, disabled: e2.depth > 0, onClick: () => o2(t3), className: `rpg-btn px-2 py-1 text-[11px] rounded-sm shrink-0 cursor-pointer disabled:opacity-40`, children: `Viajar` })] }, t3.id);
  }) })] })] })] }) });
}
var qe = [{ archetype: `skeleton_knight`, name: `Guardi\xE3o Esqueleto`, title: `Sentinela das Criptas Ancestrais`, category: `Mortos-Vivos`, spriteKind: `warrior`, palette: `bone`, danger: `Comum`, lore: `Antigos guerreiros sepultados nos sal\xF5es subterr\xE2neos de Iliac, reanimados por profana\xE7\xE3o arcana. Seus ossos secos mant\xEAm a postura marcial da vida terrena, empunhando espadas de ferro corro\xEDdas.`, weaknesses: [{ element: `Sagrado`, desc: `+50% dano contra ossadas \xEDmpias` }, { element: `Esmagamento (Machados)`, desc: `Golpes pesados fraturam o escudo e estilha\xE7am a armadura` }, { element: `Fogo`, desc: `Queima o miasma que mant\xE9m os ossos articulados` }], resistances: [{ element: `Perfura\xE7\xE3o (Flechas)`, desc: `Flechas passam facilmente entre as costelas sem causar dano pleno` }, { element: `Sangramento / Veneno`, desc: `Totalmente imune por n\xE3o possuir carne nem sangue` }], rewards: [{ item: `Moedas de Ouro`, desc: `Moedas antigas do Imp\xE9rio` }, { item: `Min\xE9rio de Ferro`, desc: `Res\xEDduos de a\xE7o temperado` }, { item: `Ess\xEAncia da Morte`, desc: `Utilizada em encantamentos arcanos` }], baseXp: 35, baseGold: 22 }, { archetype: `blood_guard`, name: `Salteador das Cinzas`, title: `Guerreiro Fan\xE1tico do Culto Rubro`, category: `Mercen\xE1rios & Bandidos`, spriteKind: `warrior`, palette: `crimson`, danger: `Perigoso`, lore: `Mercen\xE1rios desalmados que juraram lealdade \xE0s ordens sombrias das montanhas. Usam mantos escarlates e atacam em investidas brutais com l\xE2minas forjadas em sangue.`, weaknesses: [{ element: `Ataque Furtivo`, desc: `Vulner\xE1veis a golpes pelas costas com adagas e arco longo` }, { element: `Gelo`, desc: `Reduz a velocidade de ataque e diminui o vigor dos seus golpes` }, { element: `Contra-golpe de Escudo`, desc: `Aparar no momento exato desequilibra suas investidas` }], resistances: [{ element: `Fogo`, desc: `Mantos tratados resistem a queimaduras leves` }], rewards: [{ item: `Cota de Malha / Placas`, desc: `Pe\xE7as de armadura com boa prote\xE7\xE3o` }, { item: `Po\xE7\xF5es de Vitalidade`, desc: `Frascos mantidos nos cintos para combate` }, { item: `Ouro dos Saques`, desc: `Gemas e moedas roubadas dos viajantes` }], baseXp: 45, baseGold: 38 }, { archetype: `ash_warlock`, name: `Ac\xF3lito das Cinzas`, title: `Feiticeiro das Artes Ocultas`, category: `Cultistas das Cinzas`, spriteKind: `townsfolk_elder`, palette: `violet`, danger: `Perigoso`, lore: `Eruditos renegados que abandonaram os templos para pactuar com esp\xEDritos necrom\xE2nticos. Lan\xE7am orbes de fogo e proj\xE9teis sombrios \xE0 dist\xE2ncia enquanto evitam o combate corpo a corpo.`, weaknesses: [{ element: `Combate Pr\xF3ximo`, desc: `Defesa f\xEDsica baix\xEDssima quando encurralados por l\xE2minas` }, { element: `Sagrado`, desc: `Dispersa as correntes necrom\xE2nticas de seus feiti\xE7os` }, { element: `Arco e Flecha`, desc: `Pode ser abatido \xE0 dist\xE2ncia antes de conjurar orbes` }], resistances: [{ element: `Dano Sombrio / Magicka`, desc: `Absorve parte do dano m\xE1gico elemental` }], rewards: [{ item: `Elixires de Magicka`, desc: `Restauram grandes reservas de mana` }, { item: `Ess\xEAncia Arcana`, desc: `Ess\xEAncia pura para encantar cajados e diademas` }, { item: `Gemas Polidas`, desc: `Gemas de safira e ametista de alto valor` }], baseXp: 55, baseGold: 45 }, { archetype: `crypt_champion`, name: `Lorde da Cripta`, title: `Comandante Sepulcral dos Abismos`, category: `Campe\xF5es das Trevas`, spriteKind: `warrior`, palette: `gold`, danger: `Chefe`, lore: `Antigo general senhor da guerra que dominava o reino antes da queda da dinastia. Desperto em sua c\xE2mara mortu\xE1ria, sua presen\xE7a gelada congela o ar e seu machado pode partir escudos em dois.`, weaknesses: [{ element: `Luz Sagrada & Fogo Concentrado`, desc: `Causa dano massivo cont\xEDnuo e quebra sua aura` }, { element: `Esquiva e Dist\xE2ncia`, desc: `Seus golpes t\xEAm longo alcance por\xE9m recupera\xE7\xE3o lenta` }], resistances: [{ element: `Dano F\xEDsico Leve`, desc: `Armadura pesada de placas anula golpes fracos` }, { element: `Veneno e Gelo`, desc: `Totalmente imune a congelamento e toxinas` }], rewards: [{ item: `L\xE2minas Raras de Iliac`, desc: `Armas \xFAnicas de alto poder ofensivo` }, { item: `Elmo Real Dourado`, desc: `Pe\xE7a de vestimenta nobre com alta defesa` }, { item: `Ba\xFA do Tesouro do Lorde`, desc: `Grandes sacos de moedas e joias lend\xE1rias` }], baseXp: 180, baseGold: 160 }], Je = { knight: [{ id: `knight_charge`, slotIndex: 0, slotKey: `4`, name: `Investida Real`, shortName: `Investida`, description: `Avan\xE7a rapidamente contra o alvo e desfere um golpe pesado de vanguarda.`, resource: `stamina`, cost: 20, icon: `charge`, colorClass: `text-[#e8b968]`, vfxKind: `heavy_slash`, behavior: `dash_strike` }, { id: `knight_vow`, slotIndex: 2, slotKey: `7`, name: `Voto da Vig\xEDlia`, shortName: `Voto`, description: `Restaura Vida e revigora o Vigor com a disciplina dos cavaleiros.`, resource: `mp`, cost: 18, icon: `holy_vow`, colorClass: `text-[#f0cf6e]`, vfxKind: `holy`, behavior: `heal_stamina` }, { id: `knight_aegis`, slotIndex: 3, slotKey: `8`, name: `\xC9gide Radiante`, shortName: `\xC9gide`, description: `Onda defensiva em \xE1rea que repele inimigos ao redor e fortalece sua guarda.`, resource: `stamina`, cost: 24, icon: `aegis`, colorClass: `text-[#78dcff]`, vfxKind: `shockwave`, behavior: `aoe_wave` }], battlemage: [{ id: `bm_fire`, slotIndex: 0, slotKey: `4`, name: `Chama Arcana`, shortName: `Chama`, description: `Lan\xE7a um proj\xE9til flamejante de Destrui\xE7\xE3o de alto impacto.`, resource: `mp`, cost: 18, icon: `fire`, colorClass: `text-[#f28b30]`, vfxKind: `fire_burst`, behavior: `projectile_fire` }, { id: `bm_frost`, slotIndex: 1, slotKey: `6`, name: `Lan\xE7a G\xE9lida`, shortName: `Gelo`, description: `Dispara estilha\xE7o glacial veloz que retarda o contra-ataque inimigo.`, resource: `mp`, cost: 20, icon: `frost`, colorClass: `text-[#78dcff]`, vfxKind: `frost_burst`, behavior: `projectile_frost` }, { id: `bm_runic`, slotIndex: 2, slotKey: `7`, name: `Raio Celestial`, shortName: `Raio`, description: `Consome toda a Magicka para lan\xE7ar um raio no inimigo mais pr\xF3ximo. Quanto mais Magicka, mais forte o dano.`, resource: `mp`, cost: 10, icon: `arcane_shield`, colorClass: `text-[#f0cf6e]`, vfxKind: `lightning_strike`, behavior: `lightning_nearest` }, { id: `bm_storm`, slotIndex: 3, slotKey: `8`, name: `Tempestade Arcana`, shortName: `Tormenta`, description: `Detona energia elemental em grande \xE1rea ao redor do conjurador.`, resource: `mp`, cost: 28, icon: `storm`, colorClass: `text-[#ff9c42]`, vfxKind: `fire_burst`, behavior: `aoe_arcane` }], ranger: [{ id: `rng_pierce`, slotIndex: 0, slotKey: `4`, name: `Flecha Perfurante`, shortName: `Perfurante`, description: `Dispara uma flecha de alta velocidade com dano aumentado de Arqueirismo.`, resource: `stamina`, cost: 16, icon: `pierce_arrow`, colorClass: `text-[#87c29b]`, vfxKind: `slash`, behavior: `projectile_arrow` }, { id: `rng_volley`, slotIndex: 1, slotKey: `6`, name: `Rajada de Flechas`, shortName: `Rajada`, description: `Dispara tr\xEAs flechas em leque para cobrir corredores e grupos.`, resource: `stamina`, cost: 24, icon: `arrow_volley`, colorClass: `text-[#a8e079]`, vfxKind: `slash`, behavior: `arrow_fan` }, { id: `rng_herbs`, slotIndex: 2, slotKey: `7`, name: `Ervas da Floresta`, shortName: `Ervas`, description: `Infus\xE3o natural que cura ferimentos e recupera f\xF4lego nas trilhas.`, resource: `mp`, cost: 16, icon: `forest_herbs`, colorClass: `text-[#6ec27c]`, vfxKind: `holy`, behavior: `nature_heal` }, { id: `rng_trap`, slotIndex: 3, slotKey: `8`, name: `Armadilha de Espinhos`, shortName: `Espinhos`, description: `Detona estrepes e espinhos ao redor, ferindo e empurrando perseguidores.`, resource: `stamina`, cost: 22, icon: `thorn_trap`, colorClass: `text-[#e8a33a]`, vfxKind: `shockwave`, behavior: `thorn_burst` }] };
function Ye(e2) {
  return Je[e2] || Je.knight;
}
var Xe = { ordem_vigilia: `Ordem da Vig\xEDlia`, guilda_sombras: `Guilda das Sombras`, circulo_arcano: `C\xEDrculo de Wayrest`, mercadores_iliac: `Cons\xF3rcio da Ba\xEDa de Iliac`, culto_cinzas: `Culto das Cinzas` }, Ze = { id: `w_hunting_bow_init`, name: `Arco de Ca\xE7a de Freixo`, kind: `weapon`, weaponKind: `bow`, description: `Arco leve de madeira flex\xEDvel com aljava de flechas para disparos \xE0 dist\xE2ncia.`, value: 85, power: 13, qty: 1 }, Qe = [{ id: `knight`, name: `Warrior`, subtitle: `Vanguarda blindada \xB7 Espada e Escudo`, description: `Veterano das fortalezas de Highrock. Resiste a golpes brutais, domina l\xE2minas longas e imp\xF5e respeito pela Etiqueta nobre.`, attributes: { strength: 62, intelligence: 34, willpower: 48, agility: 44, endurance: 64, personality: 52, speed: 42, luck: 40 }, skills: { longBlade: 54, heavyArms: 36, archery: 24, blocking: 52, destruction: 18, restoration: 28, stealth: 18, acrobatics: 26, etiquette: 45, streetwise: 22, mercantile: 30, lockpicking: 20 }, startingWeapon: { id: `w_broadsword`, name: `Espada Larga da Vig\xEDlia`, kind: `weapon`, weaponKind: `sword`, description: `L\xE2mina de a\xE7o temperado equilibrada para cortes r\xE1pidos.`, value: 95, power: 16, qty: 1 }, startingArmor: { id: `a_brigandine`, name: `Cota de Malha Dourada`, kind: `armor`, armorStyle: `brigandine`, description: `Armadura tradicional dos guardas das criptas reais.`, value: 110, power: 8, qty: 1 }, startingHelmet: { id: `h_knight_vigil`, name: `Elmo da Vig\xEDlia`, kind: `helmet`, helmetStyle: `knight_helm`, description: `Elmo fechado com viseira refor\xE7ada e detalhes em lat\xE3o.`, value: 75, power: 4, qty: 1 }, startingGold: 90, bonusItems: [{ ...Ze }, { id: `pot_hp_init`, name: `Po\xE7\xE3o de Vitalidade`, kind: `potion_hp`, description: `Restaura 45 pontos de Vida instantaneamente.`, value: 35, power: 45, qty: 3 }, { id: `lockpick_init`, name: `Gazua de Ferro`, kind: `lockpick`, description: `Permite tentar destrancar portas e ba\xFAs selados.`, value: 18, power: 1, qty: 2 }] }, { id: `battlemage`, name: `Mago`, subtitle: `Arcanista marcial \xB7 Chamas e A\xE7o`, description: `Treinado nos claustros de Wayrest. Lan\xE7a proj\xE9teis de Chama Arcana \xE0 dist\xE2ncia enquanto sustenta combates de perto.`, attributes: { strength: 44, intelligence: 66, willpower: 58, agility: 42, endurance: 44, personality: 46, speed: 46, luck: 44 }, skills: { longBlade: 36, heavyArms: 22, archery: 20, blocking: 30, destruction: 60, restoration: 38, stealth: 22, acrobatics: 28, etiquette: 40, streetwise: 26, mercantile: 34, lockpicking: 24 }, startingWeapon: { id: `w_sapphire_staff`, name: `Cajado R\xFAnico de Safira`, kind: `weapon`, weaponKind: `staff`, description: `Cajado arcano entalhado que amplifica magia e drena mana ao golpear.`, value: 115, power: 14, qty: 1 }, startingArmor: { id: `a_battlerobe`, name: `Manto Refor\xE7ado Arcano`, kind: `armor`, armorStyle: `robe`, description: `Tecido encantado com placas leves nos ombros.`, value: 95, power: 6, qty: 1 }, startingHelmet: { id: `h_wayrest_circlet`, name: `Diadema de Wayrest`, kind: `helmet`, helmetStyle: `arcane_circlet`, description: `Tiara de bronze com gema safira dos magos da Ba\xEDa.`, value: 80, power: 3, qty: 1 }, startingGold: 85, bonusItems: [{ id: `w_runeblade`, name: `Espada R\xFAnica de Bronze`, kind: `weapon`, weaponKind: `sword`, description: `Entalhada com glifos que canalizam mana.`, value: 105, power: 13, qty: 1 }, { ...Ze }, { id: `pot_hp_init`, name: `Po\xE7\xE3o de Vitalidade`, kind: `potion_hp`, description: `Restaura 45 pontos de Vida instantaneamente.`, value: 35, power: 45, qty: 2 }, { id: `pot_mp_init`, name: `Elixir de Magicka`, kind: `potion_mp`, description: `Restaura 45 pontos de Mana arcana.`, value: 38, power: 45, qty: 3 }] }, { id: `ranger`, name: `Patrulheiro de Iliac`, subtitle: `Arqueiro das Florestas \xB7 Arco e Furtividade`, description: `Guardi\xE3o das trilhas selvagens e bosques antigos. Dispara flechas letais \xE0 dist\xE2ncia, escala penhascos com agilidade e vive da ca\xE7a.`, attributes: { strength: 46, intelligence: 42, willpower: 46, agility: 68, endurance: 48, personality: 44, speed: 62, luck: 50 }, skills: { longBlade: 36, heavyArms: 22, archery: 64, blocking: 24, destruction: 20, restoration: 32, stealth: 54, acrobatics: 56, etiquette: 28, streetwise: 42, mercantile: 36, lockpicking: 44 }, startingWeapon: { id: `w_yew_recurve_bow`, name: `Arco Recurvo de Teixo`, kind: `weapon`, weaponKind: `bow`, description: `Arco longo entalhado pelos rastreadores da Ba\xEDa, dispara flechas velozes.`, value: 120, power: 17, qty: 1 }, startingArmor: { id: `a_ranger_leather`, name: `Gib\xE3o Verde de Patrulheiro`, kind: `armor`, armorStyle: `leather`, description: `Couro macio com manto florestal camuflado.`, value: 95, power: 6, qty: 1 }, startingHelmet: { id: `h_ranger_hood`, name: `Capuz do Rastreador`, kind: `helmet`, helmetStyle: `hood`, description: `Capuz leve que protege da chuva e da neve nas trilhas.`, value: 68, power: 3, qty: 1 }, startingGold: 105, bonusItems: [{ id: `w_hunting_dagger_init`, name: `Adaga de Ca\xE7a \xC9lfica`, kind: `weapon`, weaponKind: `dagger`, description: `L\xE2mina curta para combate pr\xF3ximo quando os inimigos se aproximam.`, value: 75, power: 13, qty: 1 }, { id: `pot_hp_init`, name: `Po\xE7\xE3o de Vitalidade`, kind: `potion_hp`, description: `Restaura 45 pontos de Vida instantaneamente.`, value: 35, power: 45, qty: 3 }, { id: `lockpick_init`, name: `Gazua de Ferro`, kind: `lockpick`, description: `Permite tentar destrancar portas e ba\xFAs selados.`, value: 18, power: 1, qty: 2 }] }];
function $e(e2, t2, n2) {
  let r2 = Qe.find((e3) => e3.id === t2) || Qe[0], i2 = 75 + r2.attributes.endurance, a2 = 40 + r2.attributes.intelligence, o2 = 70 + Math.round((r2.attributes.endurance + r2.attributes.agility) * 0.5), s2 = n2 ? { ...n2, portraitId: n2.portraitId ?? (n2.race === `dark_elf` ? n2.gender === `mulher` ? 104 : 102 : n2.race === `elfo` ? n2.gender === `mulher` ? 86 : 69 : n2.gender === `mulher` ? 35 : 1) } : { gender: `homem`, race: `humano`, hairStyle: `curto`, hairColor: `castanho`, skinTone: `claro`, eyeColor: `castanho`, portraitId: 1 }, c2 = (e3) => e3 ? { ...e3, durability: e3.durability ?? 100, maxDurability: e3.maxDurability ?? 100 } : null;
  return { name: e2.trim() || `Sir Kaelen`, classId: r2.id, className: r2.name, level: 1, xp: 0, xpNext: 120, hp: i2, maxHp: i2, mp: a2, maxMp: a2, stamina: o2, maxStamina: o2, gold: r2.startingGold, torchFuel: 100, breath: 100, maxBreath: 100, diving: false, inWater: false, waterBuffTimer: 0, x: 2.5, y: 2.5, z: 0, angle: 0, pitch: 0, bobPhase: 0, jumpZ: 0, jumpVel: 0, sneaking: false, blocking: false, cameraMode: `third`, kingdomId: `daggerford`, moveStrafe: 0, weaponDrawn: true, lastFacingView: `front`, lastFlipX: false, attackSide: `right`, defeatedEnemies: {}, appearance: s2, anim: `IDLE`, animTimer: 0, actionLock: 0, hurtFlash: 0, attributes: { ...r2.attributes }, skills: { ...r2.skills }, factionRep: { ordem_vigilia: r2.id === `knight` || r2.id === `templar` ? 14 : 4, guilda_sombras: r2.id === `nightblade` || r2.id === `ranger` ? 10 : 0, circulo_arcano: r2.id === `battlemage` ? 14 : 2, mercadores_iliac: r2.id === `pilgrim` || r2.id === `ranger` ? 10 : 4, culto_cinzas: r2.id === `barbarian` ? -8 : -15 }, equippedWeapon: c2(r2.startingWeapon), equippedArmor: c2(r2.startingArmor), equippedHelmet: null, equippedAmulet: null, inventory: [...r2.startingHelmet ? [c2(r2.startingHelmet)] : [], ...r2.bonusItems.map((e3) => ({ ...e3, durability: e3.kind === `weapon` || e3.kind === `armor` || e3.kind === `helmet` ? e3.durability ?? 100 : void 0, maxDurability: e3.kind === `weapon` || e3.kind === `armor` || e3.kind === `helmet` ? e3.maxDurability ?? 100 : void 0 }))] };
}
function et(e2, t2) {
  let n2 = t2.kind === `potion_hp` || t2.kind === `potion_mp` || t2.kind === `potion_breath` || t2.kind === `reagent` || t2.kind === `lockpick` || t2.kind === `torch`, r2 = e2.map((e3) => ({ ...e3 }));
  if (n2) {
    let e3 = r2.find((e4) => e4.kind === t2.kind && e4.name === t2.name);
    if (e3) return e3.qty += t2.qty, r2;
  }
  return r2.push({ ...t2 }), r2;
}
var tt = { longBlade: `L\xE2mina Longa`, heavyArms: `Machados e Clavas`, archery: `Arqueirismo`, blocking: `Bloqueio`, destruction: `Destrui\xE7\xE3o`, restoration: `Restaura\xE7\xE3o`, stealth: `Furtividade`, acrobatics: `Acrobacia`, etiquette: `Etiqueta`, streetwise: `G\xEDria das Ruas`, mercantile: `Mercantil`, lockpicking: `Arrombamento` };
function nt(e2) {
  return e2 < 20 ? { label: `Hostil`, colorClass: `text-[#d9534f]` } : e2 < 42 ? { label: `Desconfiado`, colorClass: `text-[#d98c4a]` } : e2 < 62 ? { label: `Neutro`, colorClass: `text-[#c9bfa8]` } : e2 < 82 ? { label: `Cordial`, colorClass: `text-[#73b87e]` } : { label: `Aliado Devoto`, colorClass: `text-[#e8b968]` };
}
function rt(e2, t2) {
  let n2 = Math.round((t2.factionRep[e2.faction] || 0) * 0.5), r2 = Math.round((t2.attributes.personality - 45) * 0.25);
  return Math.max(0, Math.min(100, e2.disposition + n2 + r2));
}
function it(e2, t2, n2) {
  if (e2.memory.persuadedCooldown > 0) return { success: false, delta: -2, npcReply: `J\xE1 ouvi suas palavras agora h\xE1 pouco. N\xE3o force a minha paci\xEAncia repetindo o mesmo discurso.`, anim: `SHOUT`, detailLog: `NPC impaciente com tentativas repetidas.`, becameHostile: false };
  let r2 = t2.skills.etiquette, i2 = t2.attributes.personality, a2 = 0;
  n2 === `etiquette` ? (r2 = t2.skills.etiquette, i2 = t2.attributes.personality, (e2.temperament === `nobre` || e2.temperament === `erudito`) && (a2 = 18), e2.temperament === `ladino` && (a2 = -16)) : n2 === `streetwise` ? (r2 = t2.skills.streetwise, i2 = t2.attributes.personality, (e2.temperament === `ladino` || e2.temperament === `mercenario`) && (a2 = 18), e2.temperament === `nobre` && (a2 = -15)) : (r2 = t2.skills.longBlade, i2 = Math.round((t2.attributes.strength + t2.attributes.willpower) * 0.5), e2.temperament === `mercenario` && (a2 = 6), (e2.temperament === `nobre` || e2.temperament === `fanatico`) && (a2 = -12));
  let o2 = Math.floor(Math.random() * 100) + 1, s2 = Math.max(15, Math.min(92, Math.round(r2 * 0.65 + i2 * 0.35 + a2))), c2 = o2 <= s2;
  if (e2.memory.persuadedCooldown = 2, c2) {
    let t3 = n2 === `intimidate` ? 11 : 14;
    return e2.disposition = Math.min(100, e2.disposition + t3), n2 === `intimidate` && (e2.memory.intimidated = true), { success: true, delta: t3, npcReply: { etiquette: `Suas maneiras demonstram educa\xE7\xE3o rara nestas profundezas. Aceite meu respeito \u2014 o que deseja saber?`, streetwise: `Hah! Voc\xEA fala a l\xEDngua de quem realmente conhece os becos da Ba\xEDa. Gostei do seu estilo.`, intimidate: `Certo, certo! Guarde essa l\xE2mina. N\xE3o h\xE1 motivo para derramarmos sangue \xE0 toa.` }[n2], anim: n2 === `intimidate` ? `PAIN` : `CHEER`, detailLog: `Sucesso (${o2} \u2264 ${s2}) \xB7 Disposi\xE7\xE3o +${t3}`, becameHostile: false };
  }
  let l2 = n2 === `intimidate` ? -18 : -10;
  e2.disposition = Math.max(0, e2.disposition + l2), e2.memory.insulted = true;
  let u2 = { etiquette: `Cortesia vazia e pomposa... poupe-me dessa encena\xE7\xE3o aristocr\xE1tica.`, streetwise: `Que insol\xEAncia \xE9 essa? Modere essa l\xEDngua vulgar ao dirigir-se a mim!`, intimidate: `Acha que pode me amea\xE7ar no meu pr\xF3prio territ\xF3rio? Teste minha l\xE2mina se tiver coragem!` }, d2 = e2.disposition <= 12;
  return d2 && (e2.hostile = true), { success: false, delta: l2, npcReply: u2[n2], anim: `SHOUT`, detailLog: `Falha (${o2} > ${s2}) \xB7 Disposi\xE7\xE3o ${l2}`, becameHostile: d2 };
}
function at(e2, t2, n2) {
  let r2 = rt(n2, t2), i2 = t2.skills.mercantile * 4e-3, a2 = (50 - r2) * 5e-3, o2 = Math.max(0.55, Math.min(1.5, 1.15 - i2 + a2));
  return Math.max(5, Math.round(e2 * o2));
}
function ot(e2, t2, n2) {
  let r2 = rt(n2, t2), i2 = t2.skills.mercantile * 4e-3, a2 = (r2 - 50) * 3e-3, o2 = Math.max(0.25, Math.min(0.85, 0.45 + i2 + a2));
  return Math.max(2, Math.round(e2 * o2));
}
function st(e2, t2) {
  return e2.status === `completed` ? `Conclu\xEDda` : e2.kind === `relic` ? t2.inventory.some((t3) => t3.questId === e2.id) ? `Rel\xEDquia em sua mochila \u2014 entregue ao contratante` : `Procure ${e2.targetName} nos ba\xFAs do N\xEDvel ${e2.floorDepth}` : e2.kind === `bounty` ? e2.progress >= e2.goal ? `${e2.targetName} derrotado \u2014 retorne para receber` : `Derrote ${e2.targetName} no N\xEDvel ${e2.floorDepth}` : e2.kind === `shrine` ? e2.progress >= e2.goal ? `${e2.targetName} purificado \u2014 retorne ao contratante` : `Purifique ${e2.targetName} no N\xEDvel ${e2.floorDepth}` : `${e2.progress}/${e2.goal}`;
}
function ct(e2, t2) {
  let n2 = Xe[e2];
  return t2 >= 20 ? `${n2} (Honrado: +${t2})` : t2 >= 5 ? `${n2} (Favor\xE1vel: +${t2})` : t2 <= -10 ? `${n2} (Inimigo: ${t2})` : `${n2} (Neutro: ${t2})`;
}
function lt(e2, t2) {
  if (t2 <= 0) return 0;
  let n2 = Math.floor(t2 / 2) + 1, r2 = 0;
  for (let t3 = 0; t3 < 256; t3++) if (r2 += e2[t3], r2 >= n2) return t3;
  return 255;
}
function ut(e2, t2, n2, r2, i2, a2) {
  if (i2 < 8 || a2 < 8) return;
  let o2 = new Uint32Array(256), s2 = new Uint32Array(256), c2 = new Uint32Array(256), l2 = 0, u2 = (n3, r3) => {
    let i3 = (r3 * t2 + n3) * 4;
    o2[e2[i3]]++, s2[e2[i3 + 1]]++, c2[e2[i3 + 2]]++, l2++;
  };
  for (let e3 = 0; e3 < 3; e3++) {
    let t3 = r2 + e3, o3 = r2 + a2 - 1 - e3, s3 = n2 + e3, c3 = n2 + i2 - 1 - e3;
    for (let e4 = s3; e4 <= c3; e4++) u2(e4, t3), u2(e4, o3);
    for (let e4 = t3 + 1; e4 <= o3 - 1; e4++) u2(s3, e4), u2(c3, e4);
  }
  let d2 = lt(o2, l2), f2 = lt(s2, l2), p2 = lt(c2, l2), m2 = new Uint32Array(256), h2 = new Uint32Array(256), g2 = new Uint32Array(256), _2 = (n3, r3) => {
    let i3 = (r3 * t2 + n3) * 4;
    m2[Math.abs(e2[i3] - d2)]++, h2[Math.abs(e2[i3 + 1] - f2)]++, g2[Math.abs(e2[i3 + 2] - p2)]++;
  };
  for (let e3 = 0; e3 < 3; e3++) {
    let t3 = r2 + e3, o3 = r2 + a2 - 1 - e3, s3 = n2 + e3, c3 = n2 + i2 - 1 - e3;
    for (let e4 = s3; e4 <= c3; e4++) _2(e4, t3), _2(e4, o3);
    for (let e4 = t3 + 1; e4 <= o3 - 1; e4++) _2(s3, e4), _2(c3, e4);
  }
  let v2 = Math.min(18, Math.max(9, (lt(m2, l2) + 1) * 3)), y2 = Math.min(18, Math.max(9, (lt(h2, l2) + 1) * 3)), b2 = Math.min(18, Math.max(9, (lt(g2, l2) + 1) * 3)), x2 = p2 - d2 >= 4, S2 = (n3, r3) => {
    let i3 = (r3 * t2 + n3) * 4, a3 = e2[i3], o3 = e2[i3 + 1], s3 = e2[i3 + 2];
    return !(Math.abs(a3 - d2) > v2 || Math.abs(o3 - f2) > y2 || Math.abs(s3 - p2) > b2 || 0.299 * a3 + 0.587 * o3 + 0.114 * s3 >= 48 || x2 && (s3 - a3 < 3 || s3 - o3 < 2));
  }, C2 = (n3, r3) => {
    let i3 = (r3 * t2 + n3) * 4, a3 = e2[i3], o3 = e2[i3 + 1], s3 = e2[i3 + 2];
    return !(Math.abs(a3 - d2) > v2 * 0.6 + 3 || Math.abs(o3 - f2) > y2 * 0.6 + 3 || Math.abs(s3 - p2) > b2 * 0.6 + 4 || 0.299 * a3 + 0.587 * o3 + 0.114 * s3 >= 48 || x2 && (s3 - a3 < 3 || s3 - o3 < 2));
  }, w2 = new Uint8Array(i2 * a2), T2 = new Int32Array(i2 * a2), E2 = 0, D2 = 0, O2 = (e3, t3) => {
    if (e3 < 0 || t3 < 0 || e3 >= i2 || t3 >= a2) return;
    let o3 = t3 * i2 + e3;
    w2[o3] || S2(n2 + e3, r2 + t3) && (w2[o3] = 1, T2[D2++] = o3);
  };
  for (let e3 = 0; e3 < i2; e3++) O2(e3, 0), O2(e3, a2 - 1);
  for (let e3 = 1; e3 < a2 - 1; e3++) O2(0, e3), O2(i2 - 1, e3);
  for (; E2 < D2; ) {
    let a3 = T2[E2++], o3 = a3 % i2, s3 = a3 / i2 | 0;
    e2[((r2 + s3) * t2 + (n2 + o3)) * 4 + 3] = 0, O2(o3 + 1, s3), O2(o3 - 1, s3), O2(o3, s3 + 1), O2(o3, s3 - 1);
  }
  let k2 = new Uint8Array(i2 * a2), A2 = new Int32Array(i2 * a2);
  for (let o3 = 0; o3 < a2; o3++) for (let s3 = 0; s3 < i2; s3++) {
    let c3 = o3 * i2 + s3;
    if (k2[c3] || w2[c3] || e2[((r2 + o3) * t2 + (n2 + s3)) * 4 + 3] === 0 || !S2(n2 + s3, r2 + o3)) continue;
    let l3 = 0, u3 = 0;
    A2[u3++] = c3, k2[c3] = 1;
    let d3 = [];
    for (; l3 < u3; ) {
      let o4 = A2[l3++];
      d3.push(o4);
      let s4 = o4 % i2, c4 = o4 / i2 | 0;
      for (let o5 = 0; o5 < 4; o5++) {
        let l4 = s4 + (o5 === 0 ? -1 : +(o5 === 1)), d4 = c4 + (o5 === 2 ? -1 : +(o5 === 3));
        if (l4 < 0 || d4 < 0 || l4 >= i2 || d4 >= a2) continue;
        let f3 = d4 * i2 + l4;
        k2[f3] || e2[((r2 + d4) * t2 + (n2 + l4)) * 4 + 3] !== 0 && S2(n2 + l4, r2 + d4) && (k2[f3] = 1, A2[u3++] = f3);
      }
    }
    if (d3.length >= 4) {
      let a3 = 0;
      for (let e3 of d3) C2(n2 + e3 % i2, r2 + (e3 / i2 | 0)) && a3++;
      if (a3 / d3.length >= 0.85) for (let a4 of d3) {
        let o4 = ((r2 + (a4 / i2 | 0)) * t2 + (n2 + a4 % i2)) * 4;
        e2[o4 + 3] = 0;
      }
    }
  }
  for (let o3 = 0; o3 < 3; o3++) {
    let o4 = [];
    for (let s3 = 0; s3 < a2; s3++) for (let c3 = 0; c3 < i2; c3++) {
      let l3 = ((r2 + s3) * t2 + (n2 + c3)) * 4;
      if (e2[l3 + 3] !== 0) continue;
      let u3 = 0;
      for (let o5 = -1; o5 <= 1; o5++) for (let l4 = -1; l4 <= 1; l4++) {
        if (l4 === 0 && o5 === 0) continue;
        let d3 = c3 + l4, f3 = s3 + o5;
        d3 < 0 || f3 < 0 || d3 >= i2 || f3 >= a2 || e2[((r2 + f3) * t2 + (n2 + d3)) * 4 + 3] > 0 && u3++;
      }
      u3 >= 5 && o4.push(l3);
    }
    if (!o4.length) break;
    for (let t3 of o4) e2[t3 + 3] = 255;
  }
}
function dt(e2, t2, n2, r2, i2, a2) {
  let o2 = i2 * a2, s2 = new Int32Array(o2), c2 = new Int32Array(o2), l2 = [], u2 = [], d2 = 0, f2 = (i3, a3) => e2[((r2 + a3) * t2 + (n2 + i3)) * 4 + 3] > 20;
  for (let e3 = 0; e3 < o2; e3++) {
    if (s2[e3] !== 0 || !f2(e3 % i2, e3 / i2 | 0)) continue;
    d2++;
    let t3 = 0, n3 = 0, r3 = 0, o3 = i2, p3 = -1, m2 = a2, h2 = -1;
    for (c2[r3++] = e3, s2[e3] = d2; n3 < r3; ) {
      let e4 = c2[n3++];
      t3++;
      let l3 = e4 % i2, u3 = e4 / i2 | 0;
      l3 < o3 && (o3 = l3), l3 > p3 && (p3 = l3), u3 < m2 && (m2 = u3), u3 > h2 && (h2 = u3), l3 > 0 && s2[e4 - 1] === 0 && f2(l3 - 1, u3) && (s2[e4 - 1] = d2, c2[r3++] = e4 - 1), l3 < i2 - 1 && s2[e4 + 1] === 0 && f2(l3 + 1, u3) && (s2[e4 + 1] = d2, c2[r3++] = e4 + 1), u3 > 0 && s2[e4 - i2] === 0 && f2(l3, u3 - 1) && (s2[e4 - i2] = d2, c2[r3++] = e4 - i2), u3 < a2 - 1 && s2[e4 + i2] === 0 && f2(l3, u3 + 1) && (s2[e4 + i2] = d2, c2[r3++] = e4 + i2);
    }
    l2.push(t3), u2.push(o3, p3, m2, h2);
  }
  if (!l2.length) return;
  let p2 = (i3, a3) => {
    let o3 = ((r2 + a3) * t2 + (n2 + i3)) * 4;
    return 0.299 * e2[o3] + 0.587 * e2[o3 + 1] + 0.114 * e2[o3 + 2];
  };
  for (let c3 = 0; c3 < l2.length; c3++) {
    let d3 = l2[c3], f3 = u2[c3 * 4], m2 = u2[c3 * 4 + 1], h2 = u2[c3 * 4 + 2], g2 = u2[c3 * 4 + 3], _2 = g2 - h2 + 1;
    if (d3 < 40 || d3 >= 2e3 || _2 >= 32 || h2 < a2 * 0.88) continue;
    let v2 = 0, y2 = 0;
    for (let e3 = h2; e3 <= g2; e3++) for (let t3 = f3; t3 <= m2; t3++) s2[e3 * i2 + t3] === c3 + 1 && (y2++, p2(t3, e3) > 95 && v2++);
    if (!(y2 === 0 || v2 / y2 < 0.4)) {
      for (let a3 = 0; a3 < o2; a3++) if (s2[a3] === c3 + 1) {
        let o3 = ((r2 + (a3 / i2 | 0)) * t2 + (n2 + a3 % i2)) * 4;
        e2[o3 + 3] = 0;
      }
    }
  }
}
function ft(e2, t2, n2, r2, i2, a2, o2 = 0.015) {
  let s2 = i2 * a2, c2 = new Int32Array(s2), l2 = new Int32Array(s2), u2 = [], d2 = 0, f2 = (i3, a3) => e2[((r2 + a3) * t2 + (n2 + i3)) * 4 + 3] > 20;
  for (let e3 = 0; e3 < s2; e3++) {
    if (c2[e3] !== 0 || !f2(e3 % i2, e3 / i2 | 0)) continue;
    d2++;
    let t3 = 0, n3 = 0, r3 = 0;
    for (l2[r3++] = e3, c2[e3] = d2; n3 < r3; ) {
      let e4 = l2[n3++];
      t3++;
      let o3 = e4 % i2, s3 = e4 / i2 | 0;
      o3 > 0 && c2[e4 - 1] === 0 && f2(o3 - 1, s3) && (c2[e4 - 1] = d2, l2[r3++] = e4 - 1), o3 < i2 - 1 && c2[e4 + 1] === 0 && f2(o3 + 1, s3) && (c2[e4 + 1] = d2, l2[r3++] = e4 + 1), s3 > 0 && c2[e4 - i2] === 0 && f2(o3, s3 - 1) && (c2[e4 - i2] = d2, l2[r3++] = e4 - i2), s3 < a2 - 1 && c2[e4 + i2] === 0 && f2(o3, s3 + 1) && (c2[e4 + i2] = d2, l2[r3++] = e4 + i2);
    }
    u2.push(t3);
  }
  if (!u2.length) return;
  let p2 = 0;
  for (let e3 of u2) e3 > p2 && (p2 = e3);
  let m2 = Math.max(12, Math.floor(p2 * o2));
  for (let a3 = 0; a3 < s2; a3++) {
    let o3 = c2[a3];
    if (o3 !== 0 && u2[o3 - 1] < m2) {
      let o4 = ((r2 + (a3 / i2 | 0)) * t2 + (n2 + a3 % i2)) * 4;
      e2[o4 + 3] = 0;
    }
  }
}
var pt = `./assets/npc_peasant_man_1795385284554-BvY1Ujb_.jpg`, mt = `./assets/npc_peasant_woman_1795385284699-CixUEyNR.jpg`, ht = `./assets/hero_man_back_sheet-CFIqsyCk.jpg`, gt = `./assets/hero_man_side_sheet-DmQoLmB6.jpg`, _t = `./assets/hero_woman_back_sheet-D1Ps9-KR.jpg`, vt = `./assets/hero_woman_side_sheet-BMK-Z2CP.jpg`, yt = 128, bt = 96, xt = 140, St = null, Ct = null;
function wt(e2) {
  return new Promise((t2, n2) => {
    if (typeof window > `u`) return n2(Error(`no window`));
    let r2 = new Image();
    r2.crossOrigin = `anonymous`, r2.onload = () => t2(r2), r2.onerror = (e3) => n2(e3), r2.src = e2;
  });
}
var Tt = { man: [{ x: 51, y: 77, w: 242, h: 603 }, { x: 372, y: 83, w: 299, h: 600 }, { x: 717, y: 83, w: 287, h: 596 }, { x: 1078, y: 77, w: 275, h: 606 }], woman: [{ x: 63, y: 54, w: 218, h: 623 }, { x: 388, y: 54, w: 260, h: 623 }, { x: 714, y: 54, w: 287, h: 619 }, { x: 1089, y: 54, w: 267, h: 623 }] }, Et = { man: [{ x: 45, y: 84, w: 236, h: 589 }, { x: 381, y: 94, w: 246, h: 574 }, { x: 712, y: 96, w: 239, h: 572 }, { x: 1025, y: 70, w: 288, h: 601 }], woman: [{ x: 54, y: 76, w: 209, h: 598 }, { x: 367, y: 80, w: 220, h: 593 }, { x: 682, y: 80, w: 257, h: 593 }, { x: 1006, y: 72, w: 307, h: 607 }] }, Dt = { man: [{ x: 93, y: 78, w: 127, h: 607 }, { x: 312, y: 78, w: 320, h: 601 }, { x: 669, y: 78, w: 257, h: 606 }, { x: 1058, y: 63, w: 232, h: 622 }], woman: [{ x: 86, y: 59, w: 139, h: 612 }, { x: 328, y: 59, w: 299, h: 609 }, { x: 661, y: 58, w: 307, h: 614 }, { x: 1028, y: 59, w: 293, h: 619 }] };
function Ot(e2, t2) {
  let n2 = document.createElement(`canvas`);
  n2.width = t2.w, n2.height = t2.h;
  let r2 = n2.getContext(`2d`);
  return r2.imageSmoothingEnabled = false, r2.drawImage(e2, t2.x, t2.y, t2.w, t2.h, 0, 0, t2.w, t2.h), n2;
}
function kt(e2, t2) {
  return t2.map((t3) => Ot(e2, t3));
}
function At(e2) {
  let t2 = document.createElement(`canvas`);
  t2.width = e2.width, t2.height = e2.height;
  let n2 = t2.getContext(`2d`);
  return n2.imageSmoothingEnabled = false, n2.translate(t2.width, 0), n2.scale(-1, 1), n2.drawImage(e2, 0, 0), t2;
}
function jt() {
  return St ? Promise.resolve(St) : Ct || (Ct = (async () => {
    try {
      let [e2, t2, n2, r2, i2, a2] = await Promise.all([wt(pt), wt(mt), wt(ht), wt(gt), wt(_t), wt(vt)]), o2 = kt(n2, Et.man), s2 = kt(r2, Dt.man).map(At), c2 = kt(i2, Et.woman), l2 = kt(a2, Dt.woman).map(At);
      return c2[2] = At(c2[1]), St = { man: { front: kt(e2, Tt.man), back: o2, side: s2 }, woman: { front: kt(t2, Tt.woman), back: c2, side: l2 } }, Wt.clear(), St;
    } catch (e2) {
      return console.warn(`Falha ao pr\xE9-carregar folhas do her\xF3i:`, e2), null;
    }
  })(), Ct);
}
typeof window < `u` && jt();
var Mt = { castanho: [92, 56, 34], preto: [28, 23, 22], loiro: [216, 176, 86], ruivo: [168, 66, 28], grisalho: [158, 166, 173], prateado: [228, 235, 242], azul: [43, 83, 125] }, Nt = { claro: [236, 200, 166], bronzeado: [201, 145, 99], palido: [240, 222, 212], escuro: [110, 69, 40], elfico: [242, 224, 194], dark_elf: [86, 93, 110] };
function Pt(e2, t2, n2) {
  let r2 = t2, i2 = n2, a2 = -1, o2 = -1;
  for (let s3 = 0; s3 < n2; s3++) for (let n3 = 0; n3 < t2; n3++) e2[(s3 * t2 + n3) * 4 + 3] > 20 && (n3 < r2 && (r2 = n3), n3 > a2 && (a2 = n3), s3 < i2 && (i2 = s3), s3 > o2 && (o2 = s3));
  if (a2 < r2 || o2 < i2) return null;
  let s2 = (n3) => {
    let i3 = t2, o3 = -1;
    for (let s3 = r2; s3 <= a2; s3++) e2[(n3 * t2 + s3) * 4 + 3] > 20 && (s3 < i3 && (i3 = s3), s3 > o3 && (o3 = s3));
    return o3 >= i3 ? o3 - i3 + 1 : 0;
  }, c2 = Math.min(o2, i2 + 48), l2 = [];
  for (let e3 = i2; e3 <= c2; e3++) l2.push(s2(e3));
  let u2 = l2.filter((e3) => e3 >= 4).slice(0, 4), d2 = [...u2.length ? u2 : [10]].sort((e3, t3) => e3 - t3), f2 = d2[Math.floor(d2.length / 2)], p2 = -1;
  for (let e3 = 0; e3 < l2.length; e3++) if (l2[e3] >= Math.max(5, f2 * 0.45)) {
    p2 = i2 + e3;
    break;
  }
  p2 === -1 && (p2 = i2);
  let m2 = Math.max(f2 * 2.6, 30), h2 = -1;
  for (let e3 = 0; e3 < l2.length; e3++) if (l2[e3] >= m2) {
    h2 = i2 + e3;
    break;
  }
  let g2 = Math.max(14, Math.round(n2 * 0.13)), _2 = p2 + g2;
  h2 > 0 && h2 - 1 >= p2 + Math.round(g2 * 0.55) && (_2 = Math.min(h2 - 1, _2)), _2 = Math.max(p2 + 12, Math.min(n2 - 1, _2));
  let v2 = 0, y2 = 0, b2 = 8;
  for (let n3 = p2; n3 <= _2; n3++) {
    let i3 = t2, o3 = -1;
    for (let s3 = r2; s3 <= a2; s3++) e2[(n3 * t2 + s3) * 4 + 3] > 20 && (s3 < i3 && (i3 = s3), s3 > o3 && (o3 = s3));
    o3 >= i3 && (v2 += (i3 + o3) / 2, y2++, b2 = Math.max(b2, o3 - i3 + 1));
  }
  return { cx: Math.round(y2 ? v2 / y2 : (r2 + a2) / 2), top: p2, bottom: _2, w: Math.max(8, b2) };
}
function Ft(e2) {
  return e2 > 255 ? 255 : e2 < 0 ? 0 : e2;
}
function It(e2, t2, n2, r2, i2, a2) {
  let o2 = i2.race === `dark_elf` ? Nt.dark_elf : i2.skinTone === `elfico` ? Nt.elfico : i2.skinTone && Nt[i2.skinTone] ? Nt[i2.skinTone] : Nt.claro, s2 = i2.hairColor && Mt[i2.hairColor] ? Mt[i2.hairColor] : Mt.castanho, c2 = r2 ? r2.top : Math.floor(n2 * 0.05), l2 = r2 ? r2.bottom : Math.floor(n2 * 0.13), u2 = r2 ? r2.cx : Math.floor(t2 / 2), d2 = Math.max(0, c2 - 2), f2 = i2.gender === `mulher`, p2 = Math.min(n2 - 1, c2 + Math.round(n2 * (f2 ? 0.27 : 0.16))), m2 = r2 ? Math.max(11, Math.round(r2.w / 2) + 2) : 11, h2 = l2 + 3, g2 = Math.floor(n2 * 0.62), _2 = (e3, t3, n3) => e3 > 110 && t3 > 62 && n3 > 38 && e3 > t3 && t3 > n3 && e3 - n3 < 120 && e3 - t3 < 90 && e3 - t3 >= 45, v2 = Math.floor(n2 * 0.72);
  let SN = 0, SX = 0, OP = 0;
  for (let q2 = d2; q2 <= p2; q2++) for (let w2 = u2 - m2; w2 <= u2 + m2; w2++) {
    if (w2 < 0 || w2 >= t2) continue;
    let z2 = (q2 * t2 + w2) * 4;
    if (e2[z2 + 3] === 0) continue;
    OP++;
    if (_2(e2[z2], e2[z2 + 1], e2[z2 + 2])) {
      SN++;
      SX += w2;
    }
  }
  let BK = OP > 0 && SN < OP * 0.12, DIR = SN ? SX / SN - u2 : 0, HB = c2 + Math.max(3, Math.round((l2 - c2) * 0.4));
  for (let r3 = 0; r3 < n2; r3++) for (let n3 = 0; n3 < t2; n3++) {
    let i3 = (r3 * t2 + n3) * 4;
    if (e2[i3 + 3] === 0) continue;
    let c3 = e2[i3], l3 = e2[i3 + 1], f3 = e2[i3 + 2], y2 = 0.299 * c3 + 0.587 * l3 + 0.114 * f3, b2 = r3 >= d2 && r3 <= p2 && Math.abs(n3 - u2) <= m2, x2 = r3 >= h2 && r3 <= g2;
    if (r3 <= v2 && (_2(c3, l3, f3) || !BK && r3 > HB && r3 <= h2 + 8 && (Math.abs(DIR) <= 2 || DIR * (n3 - u2) >= -1) && c3 > l3 && l3 > f3 && c3 - l3 >= 22 && l3 - f3 >= 10)) {
      let t3 = o2, n4 = Math.min(1.04, Math.max(0.5, y2 / 165));
      e2[i3] = Ft(Math.round(t3[0] * n4)), e2[i3 + 1] = Ft(Math.round(t3[1] * n4)), e2[i3 + 2] = Ft(Math.round(t3[2] * n4));
    } else if (b2 && !_2(c3, l3, f3) && (BK || r3 <= HB || Math.abs(DIR) > 2 && DIR * (n3 - u2) < -1)) {
      let t3 = Math.min(1.15, Math.max(0.62, y2 / 110));
      e2[i3] = Ft(Math.round(s2[0] * t3)), e2[i3 + 1] = Ft(Math.round(s2[1] * t3)), e2[i3 + 2] = Ft(Math.round(s2[2] * t3));
    } else if (x2 && !_2(c3, l3, f3) && y2 > 26) {
      let t3 = Math.min(1.2, Math.max(0.5, y2 / 150)), n4;
      switch (a2) {
        case `knight`:
          n4 = [138, 145, 162];
          break;
        case `nightblade`:
          n4 = [72, 76, 92];
          break;
        case `battlemage`:
          n4 = [102, 76, 128];
          break;
        case `ranger`:
          n4 = [78, 104, 66];
          break;
        case `templar`:
          n4 = [190, 158, 98];
          break;
        case `pilgrim`:
          n4 = [138, 118, 86];
          break;
        default:
          n4 = [128, 104, 76];
      }
      e2[i3] = Ft(Math.round(n4[0] * t3)), e2[i3 + 1] = Ft(Math.round(n4[1] * t3)), e2[i3 + 2] = Ft(Math.round(n4[2] * t3));
    }
  }
}
function Lt(e2, t2, n2, r2, i2, a2) {
  if (!t2) return;
  let o2 = i2.hairColor && Mt[i2.hairColor] ? Mt[i2.hairColor] : Mt.castanho, s2 = i2.hairStyle || `curto`, c2 = t2.cx, l2 = Math.max(8, t2.w), u2 = Math.max(0, Math.round(c2 - l2 / 2)), d2 = Math.min(n2 - 1, Math.round(c2 + l2 / 2)), f2 = Math.max(8, t2.bottom - t2.top), p2 = Math.max(0, t2.top - 1);
  Math.min(r2 - 1, t2.top + Math.max(3, Math.round(f2 * 0.45)));
  let m2 = Math.min(r2 - 1, t2.bottom + Math.max(3, Math.round(f2 * 0.45))), h2 = e2.getImageData(0, 0, n2, r2), g2 = h2.data, _2 = (e3) => {
    let t3 = g2[e3], n3 = g2[e3 + 1], r3 = g2[e3 + 2];
    return t3 > 110 && n3 > 62 && r3 > 38 && t3 > n3 && n3 > r3 && t3 - r3 < 120 && t3 - n3 < 90 && t3 - n3 >= 45;
  }, v2 = (e3, i3) => {
    if (e3 < u2 || e3 > d2 || i3 < p2 || i3 > Math.min(r2 - 1, t2.bottom + 3)) return false;
    let a3 = (i3 * n2 + e3) * 4;
    return g2[a3 + 3] < 20 || _2(a3) ? false : 0.299 * g2[a3] + 0.587 * g2[a3 + 1] + 0.114 * g2[a3 + 2] < 170;
  }, y2 = (e3, t3, r3) => {
    let i3 = (t3 * n2 + e3) * 4;
    g2[i3] = Ft(Math.round(g2[i3] * r3)), g2[i3 + 1] = Ft(Math.round(g2[i3 + 1] * r3)), g2[i3 + 2] = Ft(Math.round(g2[i3 + 2] * r3));
  }, b2 = (e3, t3, r3) => {
    let i3 = (t3 * n2 + e3) * 4;
    g2[i3] = Ft(Math.round(o2[0] * r3)), g2[i3 + 1] = Ft(Math.round(o2[1] * r3)), g2[i3 + 2] = Ft(Math.round(o2[2] * r3)), g2[i3 + 3] = 255;
  };
  switch (s2) {
    case `rapado`:
      for (let e3 = p2 + 2; e3 <= Math.min(r2 - 1, t2.bottom + 3); e3++) for (let t3 = u2; t3 <= d2; t3++) v2(t3, e3) && y2(t3, e3, 0.42);
      break;
    case `curto`:
      break;
    case `moicano`: {
      let e3 = Math.max(2, Math.round(l2 * 0.22));
      for (let n3 = p2; n3 <= Math.min(r2 - 1, t2.bottom + 3); n3++) for (let t3 = u2; t3 <= d2; t3++) v2(t3, n3) && (Math.abs(t3 - c2) <= e3 ? y2(t3, n3, 1.35) : y2(t3, n3, 0.42));
      break;
    }
    case `longo`: {
      let e3 = a2 === `back`;
      for (let n3 = u2; n3 <= d2; n3++) {
        let i3 = Math.abs(n3 - c2) / Math.max(1, l2 / 2), a3 = -1;
        for (let e4 = Math.min(r2 - 1, t2.bottom + 3); e4 >= p2; e4--) if (v2(n3, e4)) {
          a3 = e4;
          break;
        }
        if (a3 < 0) continue;
        let o3;
        o3 = i3 > 0.55 ? Math.max(3, m2 - a3) : i3 > 0.3 ? Math.round(Math.max(2, (m2 - a3) * 0.6)) : e3 ? 2 : 1;
        let s3 = Math.min(r2 - 1, a3 + o3);
        for (let e4 = a3 + 1; e4 <= s3; e4++) b2(n3, e4, (e4 - a3) % 3 == 0 ? 0.72 : 1);
      }
      break;
    }
    case `tranca`: {
      let e3 = a2 === `front` ? -1 : Math.max(1, Math.round(c2 - l2 * 0.25));
      if (e3 >= 0) {
        let n3 = Math.min(r2 - 4, t2.bottom), i3 = 0, a3 = Math.min(r2 - 3, t2.bottom + Math.round(f2 * 1.7));
        for (; n3 < a3; ) {
          let t3 = i3 % 2 == 0 ? 0 : 1;
          for (let r3 = 0; r3 < 3; r3++) b2(e3 + t3 + r3, n3, 1);
          b2(e3 + t3, n3, 0.72), b2(e3 + t3 + 2, n3, 0.72), n3 += 2, i3++;
        }
      } else for (let e4 = 0; e4 < 3; e4++) for (let n3 = 0; n3 < 4; n3++) {
        let i3 = Math.min(r2 - 1, t2.bottom + n3);
        b2(u2 + e4, i3, e4 === 2 ? 0.72 : 1), b2(d2 - 2 + e4, i3, e4 === 0 ? 0.72 : 1);
      }
      break;
    }
  }
  e2.putImageData(h2, 0, 0);
}
function Rt(e2, t2, n2) {
  if (!t2 || n2.race !== `elfo` && n2.race !== `dark_elf`) return;
  let r2 = n2.race === `dark_elf` ? `rgb(86,93,110)` : `rgb(236,200,166)`, i2 = t2.top + Math.round((t2.bottom - t2.top) * 0.45), a2 = Math.max(0, t2.cx - Math.round(t2.w / 2) - 1), o2 = Math.min(e2.canvas.width - 3, t2.cx + Math.round(t2.w / 2) - 1);
  e2.fillStyle = r2, e2.fillRect(a2 - 1, i2, 2, 3), e2.fillRect(a2 - 2, i2 + 1, 2, 1), e2.fillRect(o2 + 1, i2, 2, 3), e2.fillRect(o2 + 2, i2 + 1, 2, 1);
}
function zt(e2, t2, n2, r2) {
  if (n2.race !== `dark_elf` || r2 || !t2) return;
  let i2 = t2.top + Math.round((t2.bottom - t2.top) * 0.55);
  e2.fillStyle = `rgb(220,38,38)`, e2.fillRect(t2.cx - 3, i2, 2, 1), e2.fillRect(t2.cx + 2, i2, 2, 1);
}
function Bt(e2, t2, n2, r2, i2) {
  let a2 = e2.width, o2 = e2.height, s2 = document.createElement(`canvas`);
  s2.width = a2, s2.height = o2;
  let c2 = s2.getContext(`2d`);
  c2.imageSmoothingEnabled = false, c2.drawImage(e2, 0, 0);
  let l2 = c2.getImageData(0, 0, a2, o2), u2 = l2.data;
  ut(u2, a2, 0, 0, a2, o2), ft(u2, a2, 0, 0, a2, o2, 0.02);
  let d2 = Pt(u2, a2, o2), f2 = r2 === `back`;
  It(u2, a2, o2, d2, t2, n2), c2.putImageData(l2, 0, 0);
  let p2 = a2, m2 = o2, h2 = -1, g2 = -1;
  for (let e3 = 0; e3 < o2; e3++) for (let t3 = 0; t3 < a2; t3++) u2[(e3 * a2 + t3) * 4 + 3] > 20 && (t3 < p2 && (p2 = t3), t3 > h2 && (h2 = t3), e3 < m2 && (m2 = e3), e3 > g2 && (g2 = e3));
  if (h2 < p2) return { canvas: s2, head: null };
  let _2 = h2 - p2 + 1, v2 = g2 - m2 + 1, y2 = Math.max(8, Math.round(_2 * i2)), b2 = Math.max(8, Math.round(v2 * i2)), x2 = document.createElement(`canvas`);
  x2.width = y2, x2.height = b2;
  let S2 = x2.getContext(`2d`);
  S2.imageSmoothingEnabled = false, S2.drawImage(s2, p2, m2, _2, v2, 0, 0, y2, b2);
  let C2 = Pt(S2.getImageData(0, 0, y2, b2).data, y2, b2);
  return Rt(S2, C2, t2), zt(S2, C2, t2, f2), { canvas: x2, head: C2 };
}
function Vt(e2, t2, n2) {
  e2.save(), e2.fillStyle = `#d0d8e4`, e2.fillRect(t2 + 68, n2 + 28, 3, 32), e2.fillStyle = `#ffffff`, e2.fillRect(t2 + 69, n2 + 28, 1, 30), e2.fillStyle = `#d4a359`, e2.fillRect(t2 + 64, n2 + 58, 11, 3), e2.fillStyle = `#5c3822`, e2.fillRect(t2 + 68, n2 + 61, 3, 7), e2.fillStyle = `#d4a359`, e2.fillRect(t2 + 67, n2 + 68, 5, 3), e2.restore();
}
function Ht(e2, t2, n2) {
  e2.save(), e2.fillStyle = `#4a5460`, e2.beginPath(), e2.moveTo(t2 + 18, n2 + 48), e2.lineTo(t2 + 42, n2 + 48), e2.lineTo(t2 + 38, n2 + 82), e2.lineTo(t2 + 30, n2 + 92), e2.lineTo(t2 + 22, n2 + 82), e2.closePath(), e2.fill(), e2.strokeStyle = `#c5954b`, e2.lineWidth = 1.5, e2.stroke(), e2.fillStyle = `#e8b968`, e2.beginPath(), e2.arc(t2 + 30, n2 + 66, 4, 0, Math.PI * 2), e2.fill(), e2.restore();
}
function Ut(e2, t2, n2, r2, i2, a2, o2, s2, c2) {
  let l2 = e2.getImageData(t2, n2, r2, i2), u2 = l2.data;
  for (let e3 = 0; e3 < u2.length; e3 += 4) u2[e3 + 3] !== 0 && (u2[e3] = Ft(Math.round(u2[e3] * (1 - c2) + a2 * c2)), u2[e3 + 1] = Ft(Math.round(u2[e3 + 1] * (1 - c2) + o2 * c2)), u2[e3 + 2] = Ft(Math.round(u2[e3 + 2] * (1 - c2) + s2 * c2)));
  e2.putImageData(l2, t2, n2);
}
var Wt = /* @__PURE__ */ new Map();
function Gt(e2, t2, n2) {
  let r2 = e2.gender === `mulher`, i2 = `${r2 ? `f` : `m`}_${e2.race || `hum`}_${e2.hairStyle}_${e2.hairColor}_${e2.skinTone}_${e2.eyeColor || `cas`}_${t2}_${n2 || `none`}`, a2 = Wt.get(i2);
  if (a2) return a2;
  let o2 = St, s2 = document.createElement(`canvas`);
  s2.width = 384, s2.height = 560;
  let c2 = s2.getContext(`2d`);
  c2.imageSmoothingEnabled = false;
  let l2 = (e3, t3) => ({ x: e3 * bt, y: t3 * xt, w: bt, h: xt, baselineOffset: -4 }), u2 = (e3, t3, n3, r3 = 0) => {
    if (!e3) return;
    let i3 = t3 * bt + Math.floor((bt - e3.canvas.width) / 2), a3 = n3 * xt + (xt - e3.canvas.height - 4) + r3;
    a3 < n3 * xt && (a3 = n3 * xt), c2.drawImage(e3.canvas, i3, a3);
  };
  if (o2) {
    let n3 = r2 ? o2.woman : o2.man, i3 = (e3) => yt / e3[0].height, a3 = i3(n3.front), s3 = i3(n3.back), l3 = i3(n3.side), d3 = Bt(n3.front[0], e2, t2, `front`, a3), f3 = Bt(n3.front[1], e2, t2, `front`, a3), p3 = Bt(n3.front[2], e2, t2, `front`, a3), m3 = Bt(n3.front[3], e2, t2, `front`, a3);
    u2(d3, 0, 0, 0), u2(d3, 1, 0, -1), u2(f3, 2, 0, 0), u2(p3, 3, 0, 0);
    let h3 = Bt(n3.front[3], e2, t2, `front`, a3);
    u2(m3, 0, 1, 0), u2(h3, 1, 1, -2), u2(d3, 2, 1, 0), u2(d3, 3, 1, 0), Vt(c2, 0, 140), Vt(c2, 96, 140), Ht(c2, 192, 140), Ut(c2, 288, 140, bt, xt, 178, 34, 34, 0.5);
    let g3 = Bt(n3.back[0], e2, t2, `back`, s3), _3 = Bt(n3.back[1], e2, t2, `back`, s3), v3 = Bt(n3.back[2], e2, t2, `back`, s3);
    u2(g3, 0, 2, 0), u2(_3, 1, 2, 0), u2(v3, 2, 2, 0), u2(_3, 3, 2, 0);
    let y3 = Bt(n3.side[0], e2, t2, `side`, l3), b3 = Bt(n3.side[1], e2, t2, `side`, l3), x3 = Bt(n3.side[2], e2, t2, `side`, l3), S3 = Bt(n3.side[3], e2, t2, `side`, l3);
    u2(y3, 0, 3, 0), u2(b3, 1, 3, 0), u2(x3 && (() => {
      let K2 = document.createElement(`canvas`);
      K2.width = x3.canvas.width, K2.height = x3.canvas.height;
      let G2 = K2.getContext(`2d`);
      G2.imageSmoothingEnabled = false, G2.translate(K2.width, 0), G2.scale(-1, 1), G2.drawImage(x3.canvas, 0, 0);
      return { canvas: K2 };
    })(), 2, 3, 0), u2(S3, 3, 3, 0);
  } else {
    c2.fillStyle = `#6b5c44`;
    for (let e3 = 0; e3 < 4; e3++) for (let t3 = 0; t3 < 4; t3++) {
      let n3 = t3 * bt + bt / 2, r3 = e3 * xt + 10;
      c2.fillRect(n3 - 5, r3, 10, 10), c2.fillRect(n3 - 8, r3 + 10, 16, 56), c2.fillRect(n3 - 7, r3 + 66, 6, 44), c2.fillRect(n3 + 1, r3 + 66, 6, 44);
    }
    jt().then(() => {
      Wt.clear();
    });
  }
  let d2 = [l2(0, 0), l2(1, 0)], f2 = [l2(2, 0), l2(0, 0), l2(3, 0), l2(0, 0)], p2 = [l2(0, 1), l2(1, 1), l2(0, 0)], m2 = [l2(0, 2)], h2 = [l2(1, 2), l2(0, 2), l2(2, 2), l2(0, 2)], g2 = [l2(0, 3)], _2 = [l2(1, 3), l2(0, 3), l2(2, 3), l2(0, 3)], v2 = [l2(3, 3), l2(0, 3)], y2 = [l2(2, 1)], b2 = [l2(3, 1)], x2 = [l2(3, 1)], S2 = { canvas: s2, frontIdle: d2, frontWalk: f2, frontAttack: p2, backIdle: m2, backWalk: h2, sideIdle: g2, sideWalk: _2, sideAttack: v2, sneak: [l2(1, 3), l2(0, 3)], defend: y2, hurt: b2, die: x2 };
  return Wt.set(i2, S2), S2;
}
var Kt = `./assets/knight_player_sheet_1795477279710-CtXWcv0o.jpg`, qt = `./assets/nightblade_sprite_sheet_1795476773482-2nA793xT.jpg`, Jt = `./assets/battlemage_sheet_v10_c118.png`, Yt = `./assets/pilgrim_sprite_sheet_1795476775077-xaiEcoD_.jpg`, Xt = `./assets/ranger_sprite_sheet_1795476777024-CjY1BYgO.jpg`, Zt = `./assets/templar_sprite_sheet_1795476778306-B0FO6OQN.jpg`, Qt = `./assets/barbarian_sprite_sheet_1795476779547-DLZZ5MiX.jpg`;
function $t(e2) {
  if (!e2) return `sword`;
  if (e2.weaponKind) return e2.weaponKind;
  let t2 = e2.name.toLowerCase();
  return t2.includes(`arco`) ? `bow` : t2.includes(`cajado`) || t2.includes(`bord\xE3o`) ? `staff` : t2.includes(`machado`) ? `axe` : t2.includes(`adaga`) || t2.includes(`sabre curto`) || t2.includes(`estilete`) ? `dagger` : `sword`;
}
function en(e2, t2) {
  if (e2?.armorStyle) return e2.armorStyle;
  let n2 = (e2?.name || ``).toLowerCase();
  return n2.includes(`manto`) || n2.includes(`t\xFAnica`) || n2.includes(`arcano`) ? `robe` : n2.includes(`couro`) || n2.includes(`gib\xE3o`) ? `leather` : n2.includes(`placas`) || n2.includes(`coura\xE7a`) || n2.includes(`a\xE7o`) ? `plate` : n2.includes(`malha`) || n2.includes(`escamas`) ? `brigandine` : t2 === `nightblade` || t2 === `ranger` ? `leather` : t2 === `battlemage` ? `robe` : t2 === `templar` ? `plate` : `brigandine`;
}
function tn(e2) {
  if (!e2) return null;
  if (e2.helmetStyle) return e2.helmetStyle;
  let t2 = e2.name.toLowerCase();
  return t2.includes(`capuz`) ? `hood` : t2.includes(`diadema`) || t2.includes(`coroa`) || t2.includes(`tiara`) ? `arcane_circlet` : t2.includes(`real`) || t2.includes(`dourad`) ? `royal_helm` : t2.includes(`vig\xEDlia`) || t2.includes(`cavaleiro`) || t2.includes(`fechado`) || t2.includes(`alado`) ? `knight_helm` : `iron_helm`;
}
function nn(e2) {
  return { classId: e2.classId, weaponKind: $t(e2.equippedWeapon), weaponDrawn: e2.weaponDrawn, helmetStyle: tn(e2.equippedHelmet), armorStyle: en(e2.equippedArmor, e2.classId), blocking: e2.blocking, sneaking: e2.sneaking, appearance: e2.appearance };
}
var rn = 128, an = /* @__PURE__ */ new Map(), on = null;
function sn(e2) {
  return new Promise((t2, n2) => {
    let r2 = new Image();
    r2.crossOrigin = `anonymous`, r2.onload = () => t2(r2), r2.onerror = (e3) => n2(e3), r2.src = e2;
  });
}
function cn(e2, t2, n2) {
  let r2 = t2 * n2, i2 = new Uint8Array(r2), a2 = new Int32Array(r2), o2 = 0, s2 = 0, c2 = (n3, r3) => {
    let i3 = (r3 * t2 + n3) * 4, a3 = e2[i3], o3 = e2[i3 + 1], s3 = e2[i3 + 2];
    return o3 > 88 && o3 - Math.max(a3, s3) > 34;
  }, l2 = (e3, r3) => {
    if (e3 < 0 || r3 < 0 || e3 >= t2 || r3 >= n2) return;
    let o3 = r3 * t2 + e3;
    !i2[o3] && c2(e3, r3) && (i2[o3] = 1, a2[s2++] = o3);
  };
  for (let e3 = 0; e3 < t2; e3++) l2(e3, 0), l2(e3, n2 - 1);
  for (let e3 = 0; e3 < n2; e3++) l2(0, e3), l2(t2 - 1, e3);
  for (; o2 < s2; ) {
    let n3 = a2[o2++], r3 = n3 % t2, i3 = n3 / t2 | 0;
    e2[n3 * 4 + 3] = 0, l2(r3 + 1, i3), l2(r3 - 1, i3), l2(r3, i3 + 1), l2(r3, i3 - 1);
  }
  for (let r3 = 0; r3 < 2; r3++) {
    let r4 = [];
    for (let i3 = 1; i3 < n2 - 1; i3++) for (let n3 = 1; n3 < t2 - 1; n3++) {
      let a3 = i3 * t2 + n3, o3 = a3 * 4;
      if (e2[o3 + 3] === 0 || e2[((i3 - 1) * t2 + n3) * 4 + 3] !== 0 && e2[((i3 + 1) * t2 + n3) * 4 + 3] !== 0 && e2[(i3 * t2 + n3 - 1) * 4 + 3] !== 0 && e2[(i3 * t2 + n3 + 1) * 4 + 3] !== 0) continue;
      let s3 = e2[o3], c3 = e2[o3 + 1], l3 = e2[o3 + 2], u2 = c3 - Math.max(s3, l3);
      u2 > 20 && s3 < 70 && l3 < 70 ? r4.push(a3) : u2 > 4 && (e2[o3 + 1] = Math.min(c3, Math.round((s3 + l3) * 0.52)));
    }
    for (let t3 of r4) e2[t3 * 4 + 3] = 0;
  }
}
function ln(e2, t2, n2, r2, i2) {
  let a2 = t2 * n2, o2 = new Uint8Array(a2), s2 = new Int32Array(a2), c2 = 0, l2 = 0, u2 = (n3, r3) => {
    let i3 = (r3 * t2 + n3) * 4, a3 = e2[i3], o3 = e2[i3 + 1], s3 = e2[i3 + 2], c3 = Math.max(a3, o3, s3);
    return c3 <= 11 && c3 - Math.min(a3, o3, s3) <= 6;
  }, d2 = (r3, i3) => !(!u2(r3, i3) || r3 > 0 && Math.max(e2[(i3 * t2 + r3 - 1) * 4], e2[(i3 * t2 + r3 - 1) * 4 + 1], e2[(i3 * t2 + r3 - 1) * 4 + 2]) > 15 || r3 < t2 - 1 && Math.max(e2[(i3 * t2 + r3 + 1) * 4], e2[(i3 * t2 + r3 + 1) * 4 + 1], e2[(i3 * t2 + r3 + 1) * 4 + 2]) > 15 || i3 > 0 && Math.max(e2[((i3 - 1) * t2 + r3) * 4], e2[((i3 - 1) * t2 + r3) * 4 + 1], e2[((i3 - 1) * t2 + r3) * 4 + 2]) > 15 || i3 < n2 - 1 && Math.max(e2[((i3 + 1) * t2 + r3) * 4], e2[((i3 + 1) * t2 + r3) * 4 + 1], e2[((i3 + 1) * t2 + r3) * 4 + 2]) > 15), f2 = (e3, r3) => {
    if (e3 < 0 || r3 < 0 || e3 >= t2 || r3 >= n2) return;
    let i3 = r3 * t2 + e3;
    !o2[i3] && d2(e3, r3) && (o2[i3] = 1, s2[l2++] = i3);
  };
  for (let e3 = 0; e3 < t2; e3++) {
    f2(e3, 0), f2(e3, n2 - 1);
    for (let t3 = 1; t3 < i2; t3++) f2(e3, Math.round(t3 * n2 / i2));
  }
  for (let e3 = 0; e3 < n2; e3++) {
    f2(0, e3), f2(t2 - 1, e3);
    for (let n3 = 1; n3 < r2; n3++) f2(Math.round(n3 * t2 / r2), e3);
  }
  for (; c2 < l2; ) {
    let n3 = s2[c2++], r3 = n3 % t2, i3 = n3 / t2 | 0;
    e2[n3 * 4 + 3] = 0, f2(r3 + 1, i3), f2(r3 - 1, i3), f2(r3, i3 + 1), f2(r3, i3 - 1);
  }
  let p2 = [];
  for (let r3 = 1; r3 < n2 - 1; r3++) for (let n3 = 1; n3 < t2 - 1; n3++) {
    let i3 = r3 * t2 + n3, a3 = i3 * 4;
    e2[a3 + 3] !== 0 && (Math.max(e2[a3], e2[a3 + 1], e2[a3 + 2]) > 9 || (e2[((r3 - 1) * t2 + n3) * 4 + 3] === 0 || e2[((r3 + 1) * t2 + n3) * 4 + 3] === 0 || e2[(r3 * t2 + n3 - 1) * 4 + 3] === 0 || e2[(r3 * t2 + n3 + 1) * 4 + 3] === 0) && p2.push(i3));
  }
  for (let t3 of p2) e2[t3 * 4 + 3] = 0;
}
function un(e2, t2, n2, r2, i2, a2) {
  let o2 = n2 + i2, s2 = r2 + a2, c2 = n2 - 1, l2 = r2 - 1;
  for (let u2 = r2; u2 < r2 + a2; u2++) for (let r3 = n2; r3 < n2 + i2; r3++) e2[(u2 * t2 + r3) * 4 + 3] > 25 && (r3 < o2 && (o2 = r3), r3 > c2 && (c2 = r3), u2 < s2 && (s2 = u2), u2 > l2 && (l2 = u2));
  return c2 < o2 || l2 < s2 ? null : { x: o2, y: s2, w: c2 - o2 + 1, h: l2 - s2 + 1 };
}
function dn(e2, t2, n2, r2, i2) {
  let a2 = i2.map((e3) => t2[e3]?.h ?? 0).filter((e3) => e3 > 20).sort((e3, t3) => e3 - t3), o2 = a2.length > 0 ? a2[Math.floor(a2.length / 2)] : Math.round(e2.height / r2), s2 = rn / Math.max(20, o2), c2 = document.createElement(`canvas`);
  c2.width = n2 * 224, c2.height = r2 * 168;
  let l2 = c2.getContext(`2d`), srcCtx = e2.getContext(`2d`), srcImg = srcCtx ? srcCtx.getImageData(0, 0, e2.width, e2.height) : null, srcPx = srcImg?.data, srcW = e2.width;
  return l2.imageSmoothingEnabled = false, l2.imageSmoothingQuality = `medium`, { canvas: c2, frames: t2.map((t3, r3) => {
    if (!t3) return null;
    let i3 = r3 % n2, a3 = Math.floor(r3 / n2), o3 = Math.min(s2, 218 / Math.max(1, t3.w), 162 / Math.max(1, t3.h)), c3 = Math.max(16, Math.round(t3.w * o3)), u2 = Math.max(16, Math.round(t3.h * o3));
    let headCx = t3.x + t3.w * 0.5;
    if (srcPx) {
      let y0 = t3.y + Math.floor(t3.h * 0.04), y1 = Math.min(t3.y + t3.h, t3.y + Math.max(8, Math.floor(t3.h * 0.21))), wSum = 0, xSum = 0;
      for (let yy = y0; yy < y1; yy++) {
        let bestLen = 0, bestMid = 0, runStart = -1;
        for (let xx = t3.x; xx <= t3.x + t3.w; xx++) {
          let opaque = xx < t3.x + t3.w && srcPx[(yy * srcW + xx) * 4 + 3] > 25;
          if (opaque) { if (runStart < 0) runStart = xx; }
          else if (runStart >= 0) {
            let rl = xx - runStart;
            if (rl > bestLen) { bestLen = rl; bestMid = runStart + rl * 0.5; }
            runStart = -1;
          }
        }
        if (bestLen >= 6) { wSum += bestLen; xSum += bestMid * bestLen; }
      }
      if (wSum > 0) headCx = xSum / wSum;
    }
    let cellMid = i3 * 224 + 112, headScaled = Math.round((headCx - t3.x) * o3), d2 = Math.max(i3 * 224 + 1, Math.min((i3 + 1) * 224 - c3 - 1, cellMid - headScaled)), f2 = (a3 + 1) * 168 - u2 - 4;
    l2.drawImage(e2, t3.x, t3.y, t3.w, t3.h, d2, f2, c3, u2);
    let halfW = Math.min(111, Math.max(12, cellMid - d2, d2 + c3 - cellMid)), symX = cellMid - halfW, symW = halfW * 2;
    return { x: symX, y: f2, w: symW, h: u2, baselineOffset: 0 };
  }) };
}
function fn(e2, t2, n2, r2) {
  let i2 = e2.naturalWidth, a2 = e2.naturalHeight, o2 = document.createElement(`canvas`);
  o2.width = i2, o2.height = a2;
  let s2 = o2.getContext(`2d`);
  s2.drawImage(e2, 0, 0);
  let c2 = s2.getImageData(0, 0, i2, a2);
  c2.data[3] > 20 && (ln(c2.data, i2, a2, t2, n2), s2.putImageData(c2, 0, 0));
  let l2 = [];
  for (let e3 = 0; e3 < n2; e3++) for (let r3 = 0; r3 < t2; r3++) {
    let o3 = Math.round(r3 * i2 / t2), s3 = Math.round(e3 * a2 / n2), u2 = Math.round((r3 + 1) * i2 / t2), d2 = Math.round((e3 + 1) * a2 / n2);
    l2.push(un(c2.data, i2, o3, s3, u2 - o3, d2 - s3));
  }
  return dn(o2, l2, t2, n2, r2);
}
function pn(e2, t2) {
  let n2 = e2.naturalWidth, r2 = e2.naturalHeight, i2 = document.createElement(`canvas`);
  i2.width = n2, i2.height = r2;
  let a2 = i2.getContext(`2d`);
  a2.drawImage(e2, 0, 0);
  let o2 = a2.getImageData(0, 0, n2, r2), s2 = o2.data;
  cn(s2, n2, r2), a2.putImageData(o2, 0, 0);
  let c2 = new Uint8Array(r2);
  for (let e3 = 0; e3 < r2; e3++) {
    let t3 = 0;
    for (let r3 = 0; r3 < n2; r3++) s2[(e3 * n2 + r3) * 4 + 3] > 25 && t3++;
    c2[e3] = +(t3 > 4);
  }
  let l2 = [], u2 = false, d2 = 0;
  for (let e3 = 0; e3 < r2; e3++) c2[e3] && !u2 ? (u2 = true, d2 = e3) : !c2[e3] && u2 && (e3 - d2 > 20 && l2.push({ y0: d2, y1: e3 - 1 }), u2 = false);
  u2 && r2 - d2 > 20 && l2.push({ y0: d2, y1: r2 - 1 });
  let f2 = [];
  for (let e3 of l2) {
    let t3 = new Uint8Array(n2);
    for (let r4 = 0; r4 < n2; r4++) {
      let i4 = 0;
      for (let t4 = e3.y0; t4 <= e3.y1; t4++) s2[(t4 * n2 + r4) * 4 + 3] > 25 && i4++;
      t3[r4] = +(i4 > 2);
    }
    let r3 = false, i3 = 0, a3 = 0;
    for (let o3 = 0; o3 < n2; o3++) if (t3[o3]) r3 || (r3 = true, i3 = o3), a3 = 0;
    else if (r3 && (a3++, a3 >= 8)) {
      let t4 = o3 - a3;
      if (t4 - i3 > 16) {
        let r4 = un(s2, n2, i3, e3.y0, t4 - i3 + 1, e3.y1 - e3.y0 + 1);
        r4 && f2.push(r4);
      }
      r3 = false, a3 = 0;
    }
    if (r3 && n2 - 1 - i3 > 16) {
      let t4 = un(s2, n2, i3, e3.y0, n2 - i3, e3.y1 - e3.y0 + 1);
      t4 && f2.push(t4);
    }
  }
  let p2 = dn(i2, f2, 5, Math.max(1, Math.ceil(f2.length / 5)), t2);
  return { canvas: p2.canvas, frames: p2.frames.filter((e3) => e3 !== null) };
}
function mn(e2) {
  let { canvas: t2, frames: n2 } = fn(e2, 4, 3, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), r2 = (e3, t3 = 0) => {
    let r3 = e3.map((e4) => n2[e4]).filter((e4) => e4 !== null && e4 !== void 0);
    return r3.length > 0 ? r3 : [n2[t3] || n2.find((e4) => e4 !== null)];
  };
  return { canvas: t2, frames: n2, frontIdle: r2([0]), frontWalk: r2([5, 6]), frontAttack: r2([3]), backIdle: r2([9]), backWalk: r2([1, 4]), sideIdle: r2([2]), sideWalk: r2([7, 8]), sideAttack: r2([8]), sneak: r2([9]), defend: r2([9]), hurt: r2([10]), die: r2([11]) };
}
function hn(e2) {
  let { canvas: t2, frames: n2 } = pn(e2, [0, 1, 5, 6, 7]), r2 = (e3) => {
    let t3 = e3.map((e4) => n2[e4]).filter((e4) => !!e4);
    return t3.length > 0 ? t3 : [n2[0]];
  };
  return { canvas: t2, frontIdle: r2([0]), frontWalk: r2([1, 0]), frontAttack: r2([3, 4]), backIdle: r2([5]), backWalk: r2([6, 5, 7, 5]), sideIdle: r2([2]), sideWalk: r2([2, 8]), sideAttack: r2([10, 3]), sneak: r2([9]), defend: r2([11]), hurt: r2([12]), die: r2([13]) };
}
async function gn() {
  return on || (on = (async () => {
    let e2 = [[`knight`, `./assets/warrior_sheet_v1_c118.png`], [`battlemage`, Jt], [`battlemage_unarmed`, `./assets/battlemage_unarmed_v7_c118.png`], [`battlemage_male`, `./assets/battlemage_male_sheet_v21.png`], [`battlemage_male_unarmed`, `./assets/battlemage_male_unarmed_v21.png`], [`battlemage_male_atk`, `./assets/battlemage_male_atk_v2_c118.png`], [`ranger`, Xt]];
    let bindFrames = (sheetObj, indices) => indices.map((idx) => {
      let fr2 = sheetObj.frames[idx];
      return fr2 && (fr2.canvas = sheetObj.canvas), fr2;
    }).filter(Boolean);
    await Promise.all(e2.map(async ([e3, t2]) => {
      try {
        let n2 = await sn(t2), r2 = mn(n2);
        if (e3 === `battlemage`) {
          let fw = fn(await sn(`./assets/battlemage_female_front_walk_v1.png`), 4, 1, [0, 1, 2, 3]);
          r2.frontWalk = bindFrames(fw, [0, 1, 2, 3]);
          r2.sideWalk = [2, 10, 7, 10].map((idx) => r2.frames[idx]).filter(Boolean);
          r2.sideAttack = [r2.frames[10] || r2.frames[7]].filter(Boolean);
          r2.backWalk = [1, 9, 4, 9].map((idx) => r2.frames[idx]).filter(Boolean);
        } else if (e3 === `battlemage_unarmed`) {
          let fw = fn(await sn(`./assets/battlemage_female_unarmed_front_walk_v1.png`), 4, 1, [0, 1, 2, 3]);
          let sw = fn(await sn(`./assets/battlemage_female_unarmed_side_v1.png`), 4, 1, [0, 1, 2, 3]);
          r2.frontWalk = bindFrames(fw, [0, 1, 2, 3]);
          r2.sideWalk = bindFrames(sw, [0, 1, 2, 3]);
          r2.sideAttack = [r2.frames[7] || r2.frames[2]].filter(Boolean);
          r2.backWalk = [1, 9, 4, 9].map((idx) => r2.frames[idx]).filter(Boolean);
        } else if (e3 === `battlemage_male`) {
          let [fwImg, swImg, bwImg] = await Promise.all([sn(`./assets/battlemage_male_front_walk_v1.png`), sn(`./assets/battlemage_male_side_v1_c118.png`), sn(`./assets/battlemage_male_back_v1_c118.png`)]);
          r2.frontWalk = bindFrames(fn(fwImg, 4, 1, [0, 1, 2, 3]), [0, 1, 2, 3]);
          r2.sideWalk = bindFrames(fn(swImg, 4, 3, [0, 1, 2]), [0, 1, 2, 1]);
          r2.backWalk = bindFrames(fn(bwImg, 4, 3, [0, 1, 2]), [0, 1, 2, 1]);
        } else if (e3 === `battlemage_male_unarmed`) {
          let [fwImg, swImg] = await Promise.all([sn(`./assets/battlemage_male_unarmed_front_walk_v1.png`), sn(`./assets/battlemage_male_unarmed_side_v1.png`)]);
          r2.frontWalk = bindFrames(fn(fwImg, 4, 1, [0, 1, 2, 3]), [0, 1, 2, 3]);
          r2.sideWalk = bindFrames(fn(swImg, 4, 1, [0, 1, 2, 3]), [0, 1, 2, 3]);
          r2.backWalk = [1, 9, 4, 9].map((idx) => r2.frames[idx]).filter(Boolean);
        } else if (e3 === `knight`) {
          let [fwImg, swImg, bwImg] = await Promise.all([sn(`./assets/warrior_front_walk_v3.png`), sn(`./assets/warrior_side_v2_c118.png`), sn(`./assets/warrior_back_v2_c118.png`)]);
          r2.frontWalk = bindFrames(fn(fwImg, 4, 1, [0, 1, 2, 3]), [0, 1, 2, 3]);
          r2.sideWalk = bindFrames(fn(swImg, 4, 3, [0, 2, 3]), [0, 3, 2, 3]);
          r2.backWalk = bindFrames(fn(bwImg, 4, 3, [0, 1, 2]), [0, 1, 2, 1]);
        }
        an.set(e3, r2);
      } catch (t3) {
        console.warn(`Falha ao carregar spritesheet da classe ${e3}:`, t3);
      }
    }));
  })(), on);
}
typeof window < `u` && gn();
function _n(e2, t2, n2, r2, i2, a2) {
  let o2 = e2.frontIdle, s2 = 4, c2 = true, l2 = t2 === `ATTACK_SWORD` || t2 === `ATTACK_OVERHEAD` || t2 === `ATTACK_BOW` || t2 === `CAST`, u2 = t2 === `WALK` || t2 === `WALK_FORWARD` || t2 === `WALK_BACK` || t2 === `RUN`;
  t2 === `DIE` ? (o2 = e2.die, s2 = 6, c2 = false) : t2 === `HURT` || t2 === `PAIN` ? (o2 = e2.hurt, s2 = 8, c2 = false) : t2 === `SNEAK` || t2 === `PICK_UP` || a2.sneaking ? (o2 = e2.sneak, s2 = 5) : t2 === `DEFEND` || a2.blocking ? (o2 = r2 === `back` ? e2.backIdle : e2.defend, s2 = 5) : l2 ? a2.weaponDrawn ? (o2 = r2 === `front` ? e2.frontAttack : r2 === `side` ? e2.sideAttack : r2 === `back` && e2.backAttack ? e2.backAttack : e2.frontAttack.length > 1 ? e2.frontAttack : e2.sideAttack, s2 = o2.length > 1 ? 12 : 7, c2 = false) : (o2 = e2.sneak.length > 0 ? e2.sneak : e2.frontIdle, s2 = 8, c2 = false) : r2 === `back` ? u2 || t2 === `JUMP` ? (o2 = e2.backWalk, s2 = t2 === `RUN` ? 9 : 6.5) : (o2 = e2.backIdle, s2 = 3) : r2 === `side` ? u2 || t2 === `JUMP` ? (o2 = e2.sideWalk, s2 = t2 === `RUN` ? 9 : 6.5) : t2 === `TURN_LEFT` || t2 === `TURN_RIGHT` ? (o2 = [e2.sideIdle[0], e2.sideWalk[e2.sideWalk.length - 1] ?? e2.sideIdle[0]], s2 = 4) : t2 === `TALK` || t2 === `CHEER` || t2 === `SHOUT` ? (o2 = [e2.sideIdle[0], e2.sideWalk[0] ?? e2.sideIdle[0]], s2 = 3.5) : (o2 = e2.sideIdle, s2 = 3) : u2 || t2 === `JUMP` ? (o2 = e2.frontWalk, s2 = t2 === `RUN` ? 9 : 6) : t2 === `TALK` || t2 === `CHEER` || t2 === `SHOUT` ? (o2 = [e2.frontIdle[0], e2.frontWalk[0] ?? e2.frontIdle[0]], s2 = 3.5) : (o2 = e2.frontIdle, s2 = 3.5);
  let d2 = Math.floor(n2 * s2);
  return d2 = c2 ? (d2 % o2.length + o2.length) % o2.length : Math.min(o2.length - 1, Math.max(0, d2)), { canvas: (o2[d2] || e2.frontIdle[0]).canvas || e2.canvas, frame: o2[d2] || e2.frontIdle[0], flipX: i2 };
}
var vn = 96, yn = 128, bn = { x: 0, y: 0, w: vn, h: yn, baselineOffset: 0 };
function xn(e2) {
  return e2 < 0 ? 0 : e2 > 255 ? 255 : e2 | 0;
}
function Sn(e2, t2, n2 = 17) {
  let r2 = Math.imul(e2 + 374761393, 668265263) ^ Math.imul(t2 + 1274126177, 2246822519) ^ Math.imul(n2, 3266489917);
  return r2 = Math.imul(r2 ^ r2 >>> 13, 1274126177), ((r2 ^ r2 >>> 16) >>> 0) / 4294967295;
}
function Cn(e2, t2 = 0) {
  let [n2, r2, i2] = e2;
  return { shadow: [xn(n2 * 0.34), xn(r2 * 0.32), xn(i2 * 0.35)], dark: [xn(n2 * 0.62), xn(r2 * 0.6), xn(i2 * 0.63)], mid: [n2, r2, i2], light: [xn(n2 * 1.24 + 12 + t2), xn(r2 * 1.22 + 10 + t2 * 0.5), xn(i2 * 1.18 + 8)], hi: [xn(n2 * 1.46 + 28 + t2), xn(r2 * 1.44 + 24 + t2 * 0.6), xn(i2 * 1.38 + 20)] };
}
function wn(e2, t2) {
  let n2 = t2 < 0 ? 0 : t2 > 1 ? 1 : t2, r2 = [e2.shadow, e2.dark, e2.mid, e2.light, e2.hi], i2 = n2 * 4, a2 = Math.min(3, Math.floor(i2)), o2 = i2 - a2, s2 = r2[a2], c2 = r2[a2 + 1];
  return [xn(s2[0] + (c2[0] - s2[0]) * o2), xn(s2[1] + (c2[1] - s2[1]) * o2), xn(s2[2] + (c2[2] - s2[2]) * o2)];
}
var Tn = class {
  constructor() {
    this.data = new Uint8ClampedArray(49152);
  }
  setRaw(e2, t2, n2, r2 = 255) {
    let i2 = Math.round(e2), a2 = Math.round(t2);
    if (i2 < 0 || a2 < 0 || i2 >= vn || a2 >= yn) return;
    let o2 = (a2 * vn + i2) * 4;
    this.data[o2] = n2[0], this.data[o2 + 1] = n2[1], this.data[o2 + 2] = n2[2], this.data[o2 + 3] = r2;
  }
  shadePixel(e2, t2, n2, r2, i2) {
    let a2 = r2, o2 = Math.round(e2), s2 = Math.round(t2);
    if (i2 === `cloth`) {
      let e3 = o2 + s2 & 1 ? -0.02 : 0.03;
      a2 += e3 + (Sn(o2, s2, 11) - 0.5) * 0.07;
    } else i2 === `leather` ? a2 += (Sn(o2, s2, 23) - 0.5) * 0.11 : i2 === `plate` ? (a2 > 0.72 ? a2 += 0.16 : a2 < 0.3 && (a2 -= 0.08), a2 += (Sn(o2, s2, 41) - 0.5) * 0.04) : i2 === `fur` ? a2 += Math.sin(o2 * 1.4 + Sn(o2 >> 1, s2 >> 1, 53) * 4) * 0.12 + (Sn(o2, s2, 59) - 0.5) * 0.16 : i2 === `hair` ? a2 += Math.sin(o2 * 1.9 + s2 * 0.18) * 0.11 + (Sn(o2, s2, 67) - 0.5) * 0.08 : i2 === `gold` && (a2 > 0.65 && (a2 += 0.22), a2 += (Sn(o2, s2, 79) - 0.5) * 0.05);
    this.setRaw(o2, s2, wn(n2, a2));
  }
  fillOval(e2, t2, n2, r2, i2, a2 = `cloth`, o2 = 0.52) {
    let s2 = Math.floor(e2 - n2 - 1), c2 = Math.ceil(e2 + n2 + 1), l2 = Math.floor(t2 - r2 - 1), u2 = Math.ceil(t2 + r2 + 1);
    for (let d2 = l2; d2 <= u2; d2++) for (let l3 = s2; l3 <= c2; l3++) {
      let s3 = (l3 - e2) / Math.max(0.5, n2), c3 = (d2 - t2) / Math.max(0.5, r2), u3 = s3 * s3 + c3 * c3;
      if (u3 <= 1) {
        let e3 = Math.sqrt(Math.max(0, 1 - u3)), t3 = o2 + (-s3 * 0.42 - c3 * 0.45 + e3 * 0.55) * 0.52 - (u3 > 0.78 ? 0.16 : 0);
        this.shadePixel(l3, d2, i2, t3, a2);
      }
    }
  }
  fillCapsule(e2, t2, n2, r2, i2, a2, o2, s2 = `cloth`, c2 = 0) {
    let l2 = Math.ceil(Math.max(n2, a2)) + 2, u2 = Math.floor(Math.min(e2, r2) - l2), d2 = Math.ceil(Math.max(e2, r2) + l2), f2 = Math.floor(Math.min(t2, i2) - l2), p2 = Math.ceil(Math.max(t2, i2) + l2), m2 = r2 - e2, h2 = i2 - t2, g2 = m2 * m2 + h2 * h2 || 1, _2 = Math.sqrt(g2), v2 = -h2 / _2, y2 = m2 / _2;
    for (let r3 = f2; r3 <= p2; r3++) for (let i3 = u2; i3 <= d2; i3++) {
      let l3 = i3 - e2, u3 = r3 - t2, d3 = Math.max(0, Math.min(1, (l3 * m2 + u3 * h2) / g2)), f3 = e2 + m2 * d3, p3 = t2 + h2 * d3, _3 = n2 + (a2 - n2) * d3, b2 = i3 - f3, x2 = r3 - p3, S2 = Math.hypot(b2, x2);
      if (S2 <= _3) {
        let e3 = (b2 * v2 + x2 * y2) / Math.max(0.5, _3), t3 = S2 / Math.max(0.5, _3), n3 = Math.sqrt(Math.max(0, 1 - t3 * t3)), a3 = 0.5 + c2 - e3 * 0.28 + n3 * 0.26 - t3 * 0.14;
        this.shadePixel(i3, r3, o2, a3, s2);
      }
    }
  }
  fillClothTrapezoid(e2, t2, n2, r2, i2, a2, o2 = `cloth`, s2 = 4) {
    let c2 = Math.round(e2), l2 = Math.round(t2), u2 = Math.max(1, l2 - c2);
    for (let e3 = c2; e3 <= l2; e3++) {
      let t3 = (e3 - c2) / u2, l3 = n2 + (r2 - n2) * t3, d2 = Math.round(i2 - l3), f2 = Math.round(i2 + l3);
      for (let n3 = d2; n3 <= f2; n3++) {
        let r3 = (n3 - i2) / Math.max(1, l3), c3 = Math.sin(r3 * Math.PI * s2 + t3 * 1.4) * 0.13 * (0.4 + t3 * 0.6), u3 = Math.sqrt(Math.max(0, 1 - r3 * r3 * 0.72)), d3 = Math.abs(r3) > 0.85 ? -0.18 : 0, f3 = 0.34 + u3 * 0.34 - r3 * 0.16 + c3 + d3;
        this.shadePixel(n3, e3, a2, f3, o2);
      }
    }
  }
  drawLine(e2, t2, n2, r2, i2, a2, o2 = `wood`) {
    this.fillCapsule(e2, t2, i2 * 0.5, n2, r2, i2 * 0.5, a2, o2);
  }
  applyCrispOutline(e2 = [20, 15, 12]) {
    let t2 = new Uint8ClampedArray(this.data);
    for (let n2 = 0; n2 < yn; n2++) for (let r2 = 0; r2 < vn; r2++) {
      let i2 = (n2 * vn + r2) * 4;
      t2[i2 + 3] > 20 || (r2 > 0 && t2[(n2 * vn + (r2 - 1)) * 4 + 3] > 20 || r2 < 95 && t2[(n2 * vn + (r2 + 1)) * 4 + 3] > 20 || n2 > 0 && t2[((n2 - 1) * vn + r2) * 4 + 3] > 20 || n2 < 127 && t2[((n2 + 1) * vn + r2) * 4 + 3] > 20) && (this.data[i2] = e2[0], this.data[i2 + 1] = e2[1], this.data[i2 + 2] = e2[2], this.data[i2 + 3] = 255);
    }
  }
  toCanvas() {
    let e2 = document.createElement(`canvas`);
    return e2.width = vn, e2.height = yn, e2.getContext(`2d`).putImageData(new ImageData(this.data, vn, yn), 0, 0), e2;
  }
}, En = Cn([198, 144, 108], 10), Dn = Cn([136, 145, 158]), On = Cn([74, 80, 90]), kn = Cn([198, 152, 64], 14), An = Cn([104, 68, 42], 6), jn = Cn([68, 46, 30]), Mn = { gold: Cn([146, 114, 58], 8), crimson: Cn([142, 48, 44]), cobalt: Cn([56, 86, 134]), emerald: Cn([56, 108, 66]), violet: Cn([96, 62, 122]), bone: Cn([138, 132, 118]) };
function zkBlankCanvas() {
  if (!globalThis.zkBlank) {
    globalThis.zkBlank = document.createElement(`canvas`);
    globalThis.zkBlank.width = 1;
    globalThis.zkBlank.height = 1;
  }
  return globalThis.zkBlank;
}
function Nn(e2, t2, n2, r2, i2 = false) {
  if (e2.appearance && e2.classId !== `battlemage` && e2.classId !== `knight` && (!e2.helmetStyle || e2.helmetStyle === `arcane_circlet`)) return _n(Gt(e2.appearance, e2.classId, e2.helmetStyle), t2, n2, r2, i2, e2);
  let bmk = e2.classId === `battlemage` && e2.appearance && e2.appearance.gender === `homem` ? `battlemage_male` : e2.classId, a2 = an.get(bmk);
  if (a2 && e2.classId === `battlemage` && e2.weaponDrawn === false) {
    let u2 = an.get(bmk === `battlemage_male` ? `battlemage_male_unarmed` : `battlemage_unarmed`);
    u2 && (a2 = { ...a2, canvas: u2.canvas, frontIdle: u2.frontIdle, frontWalk: u2.frontWalk, backIdle: u2.backIdle, backWalk: u2.backWalk, sideIdle: u2.sideIdle, sideWalk: u2.sideWalk });
  }
  let k2 = an.get(`battlemage_male_atk`);
  if (a2 && k2 && bmk === `battlemage_male` && e2.weaponDrawn && /ATTACK|CAST/.test(t2)) {
    let f2 = k2.frames;
    a2 = { ...a2, canvas: k2.canvas, frontAttack: [f2[0], f2[1]].filter(Boolean), sideAttack: [f2[2], f2[3]].filter(Boolean), backAttack: [f2[4], f2[5]].filter(Boolean) };
  }
  if (!a2 && (e2.classId === `battlemage` || e2.classId === `knight`)) return { canvas: zkBlankCanvas(), frame: { x: 0, y: 0, w: 1, h: 1, baselineOffset: 0 }, flipX: !!i2 };
  if (a2) return _n(a2, t2, n2, r2, i2, e2);
  let o2 = new Tn(), s2 = Mn.gold;
  return o2.fillCapsule(42, 70, 5.2, 41, 118, 4, jn, `leather`), o2.fillCapsule(54, 70, 5.2, 55, 118, 4, jn, `leather`), o2.fillClothTrapezoid(34, 72, 13, 12, 48, s2, `cloth`, 4), o2.fillOval(48, 20, 6.5, 8.2, En, `skin`, 0.54), o2.applyCrispOutline(), { canvas: o2.toCanvas(), frame: bn, flipX: i2 };
}
var Pn = /* @__PURE__ */ new Map();
function Fn(e2, t2, n2, r2) {
  let i2 = Math.floor(r2 * 7) % 4, a2 = `npc_back_hd|${e2}|${t2}|${n2}|${i2}`, o2 = Pn.get(a2);
  if (o2) return { canvas: o2, frame: bn, flipX: false };
  Pn.size > 200 && Pn.clear();
  let s2 = new Tn(), c2 = Mn[t2] || Mn.gold, l2 = n2 === `WALK` || n2 === `WALK_FORWARD` || n2 === `WALK_BACK` || n2 === `RUN`, u2 = l2 && i2 % 4 == 0 ? -4 : l2 && i2 % 4 == 2 ? 1 : 0, d2 = l2 && i2 % 4 == 2 ? -4 : l2 && i2 % 4 == 0 ? 1 : 0, f2 = 20 + (l2 && i2 % 2 == 0 ? -2 : 0), p2 = f2 + 14, m2 = p2 + 23, h2 = m2 + 7, g2 = h2 + 19;
  if (e2 === `warrior`) s2.fillCapsule(42, h2, 5.2, 41, g2 + u2, 4.4, On, `plate`, -0.05), s2.fillCapsule(41, g2 + u2, 4.3, 40.5, 119 + u2, 3.8, jn, `leather`), s2.fillCapsule(54, h2, 5.2, 55, g2 + d2, 4.4, On, `plate`, 0.05), s2.fillCapsule(55, g2 + d2, 4.3, 55.5, 119 + d2, 3.8, jn, `leather`), s2.fillClothTrapezoid(p2, m2 + 16, 13.5, 17, 48, c2, `cloth`, 5), s2.fillOval(36, p2 + 2, 4.8, 3.8, Dn, `plate`, 0.56), s2.fillOval(60, p2 + 2, 4.8, 3.8, Dn, `plate`, 0.58), s2.fillCapsule(35, p2 + 3, 3.6, 32, p2 + 24 + u2 * 0.8, 2.7, Dn, `plate`), s2.fillCapsule(61, p2 + 3, 3.6, 64, p2 + 24 + d2 * 0.8, 2.7, Dn, `plate`), s2.fillOval(48, f2 - 1, 7.2, 8.2, Dn, `plate`, 0.55), s2.fillOval(48, f2 - 9, 2.2, 3.8, c2, `fur`, 0.58);
  else if (e2 === `peasant_woman` || e2 === `noble_woman`) {
    let t3 = e2 === `noble_woman`;
    s2.fillOval(42, 117 + u2, 3.8, 2.6, jn, `leather`, 0.44), s2.fillOval(54, 117 + d2, 3.8, 2.6, jn, `leather`, 0.48), s2.fillClothTrapezoid(m2, 115, 11.5, 16.5, 48, c2, `cloth`, 6), t3 ? s2.drawLine(38, m2 + 1, 58, m2 + 1, 2.6, kn, `gold`) : (s2.drawLine(40, m2 + 1, 56, m2 + 1, 2.8, Cn([204, 194, 172]), `cloth`), s2.fillOval(48, m2 + 2, 3.4, 2.2, Cn([204, 194, 172]), `cloth`, 0.6), s2.drawLine(46.5, m2 + 3, 45, m2 + 12, 1.8, Cn([190, 180, 158]), `cloth`), s2.drawLine(49.5, m2 + 3, 51, m2 + 12, 1.8, Cn([190, 180, 158]), `cloth`));
    let n3 = t3 ? c2 : Cn([202, 192, 172]);
    s2.fillClothTrapezoid(p2, m2, 11.5, 10, 48, n3, `cloth`, 4), s2.fillClothTrapezoid(p2 + 1, p2 + 11, 12.2, 11, 48, c2, `cloth`, 4), s2.fillCapsule(36.5, p2 + 3, 3, 33.5, p2 + 22 + u2 * 0.8, 2.3, n3, `cloth`), s2.fillCapsule(59.5, p2 + 3, 3, 62.5, p2 + 22 + d2 * 0.8, 2.3, n3, `cloth`), s2.fillOval(33.5, p2 + 24 + u2 * 0.8, 2.2, 2.4, En, `skin`, 0.52), s2.fillOval(62.5, p2 + 24 + d2 * 0.8, 2.2, 2.4, En, `skin`, 0.56);
    let r3 = Cn(t3 ? [74, 44, 30] : [112, 68, 40]);
    s2.fillCapsule(48, f2 + 6, 2.8, 48, f2 + 12, 3.2, En, `skin`), s2.fillOval(48, f2 - 1, 6.6, 7.6, r3, `hair`, 0.52), s2.fillOval(48, f2 + 2, 4.2, 3.8, r3, `hair`, 0.44), s2.fillOval(48, f2 + 1, 1.8, 1.8, t3 ? kn : Cn([216, 206, 184]), `cloth`, 0.7);
  } else {
    let t3 = e2 === `townsfolk_elder`, n3 = t3 ? c2 : Cn([96, 102, 48]), r3 = Cn(t3 ? [58, 58, 54] : [94, 72, 54]), i3 = Cn(t3 ? [172, 178, 184] : [82, 54, 34]);
    s2.fillCapsule(42, h2, 5.2, 41, g2 + u2, 4.3, r3, `cloth`, -0.04), s2.fillCapsule(41, g2 + u2, 4.1, 40.5, 119 + u2, 3.6, An, `leather`), s2.fillCapsule(54, h2, 5.2, 55, g2 + d2, 4.3, r3, `cloth`, 0.04), s2.fillCapsule(55, g2 + d2, 4.1, 55.5, 119 + d2, 3.6, An, `leather`), s2.fillClothTrapezoid(p2, m2, 12.8, 11, 48, n3, `cloth`, 4), s2.fillClothTrapezoid(m2, m2 + (t3 ? 22 : 14), 11, 12.8, 48, n3, `cloth`, 5), s2.drawLine(37.5, m2, 58.5, m2, 2.8, jn, `leather`), t3 && s2.drawLine(40, p2 + 1, 57, m2 + 4, 2.4, An, `leather`), s2.fillCapsule(35.5, p2 + 3, 3.5, 32.5, p2 + 23 + u2 * 0.8, 2.6, n3, `cloth`), s2.fillCapsule(60.5, p2 + 3, 3.5, 63.5, p2 + 23 + d2 * 0.8, 2.6, n3, `cloth`), s2.fillOval(32.5, p2 + 25 + u2 * 0.8, 2.4, 2.6, En, `skin`, 0.52), s2.fillOval(63.5, p2 + 25 + d2 * 0.8, 2.4, 2.6, En, `skin`, 0.56), s2.fillCapsule(48, f2 + 6, 3, 48, f2 + 12, 3.6, En, `skin`), s2.fillOval(41.8, f2 + 1, 1.3, 2, En, `skin`, 0.36), s2.fillOval(54.2, f2 + 1, 1.3, 2, En, `skin`, 0.42), s2.fillOval(48, f2 - 0.5, 6.8, 8, i3, `hair`, 0.54);
  }
  return s2.applyCrispOutline(), o2 = s2.toCanvas(), Pn.set(a2, o2), { canvas: o2, frame: bn, flipX: false };
}
function In({ icon: e2, className: t2 = `w-4 h-4` }) {
  switch (e2) {
    case `charge`:
    case `axe_cleave`:
    case `judgment`:
    case `shadow_dagger`:
      return (0, B.jsx)(we, { className: t2 });
    case `shield_bash`:
    case `aegis`:
    case `arcane_shield`:
      return (0, B.jsx)(ye, { className: t2 });
    case `holy_vow`:
    case `traveler_prayer`:
    case `divine_heal`:
      return (0, B.jsx)(I, { className: t2 });
    case `shadow_step`:
    case `wind_dash`:
      return (0, B.jsx)(Ae, { className: t2 });
    case `veil`:
      return (0, B.jsx)(P, { className: t2 });
    case `umbral_burst`:
    case `storm`:
    case `seismic_slam`:
    case `thorn_trap`:
      return (0, B.jsx)(Ne, { className: t2 });
    case `fire`:
      return (0, B.jsx)(ne, { className: t2 });
    case `frost`:
      return (0, B.jsx)(xe, { className: t2 });
    case `solar_bolt`:
    case `solar_lance`:
    case `divine_wrath`:
      return (0, B.jsx)(Ce, { className: t2 });
    case `fortune_seal`:
      return (0, B.jsx)(M, { className: t2 });
    case `pierce_arrow`:
    case `arrow_volley`:
      return (0, B.jsx)(ee, { className: t2 });
    case `forest_herbs`:
      return (0, B.jsx)(le, { className: t2 });
    case `axe_throw`:
      return (0, B.jsx)(D, { className: t2 });
    case `war_cry`:
      return (0, B.jsx)(R, { className: t2 });
    default:
      return (0, B.jsx)(Se, { className: t2 });
  }
}
var Ln = `./assets/woodland_prey_sheet_1796017031330-TXsUxrqY.jpg`, Rn = `./assets/wild_beasts_sheet_1796017032684-DRoOUXpW.jpg`, zn = `./assets/wolf_beast_sheet_1796075956703-CJLG3nRT.jpg`, Bn = `./assets/skeleton_knight_sheet_1796017033078-NuDKXcHA.jpg`, Vn = `./assets/blood_guard_sheet_1796017034386-C7iynEmM.jpg`, Hn = `./assets/ash_warlock_sheet_1796017035748-v9CYfiVt.jpg`, Un = `./assets/crypt_champion_sheet_1796017036029-CZfiFGBp.jpg`, Wn = 128, Gn = /* @__PURE__ */ new Map(), Kn = /* @__PURE__ */ new Map(), qn = null;
function Jn(e2) {
  return new Promise((t2, n2) => {
    let r2 = new Image();
    r2.crossOrigin = `anonymous`, r2.onload = () => t2(r2), r2.onerror = (e3) => n2(e3), r2.src = e2;
  });
}
function Yn(e2, t2, n2, r2, i2, a2) {
  ut(e2, t2, n2, r2, i2, a2), ft(e2, t2, n2, r2, i2, a2, 0.015);
}
function Xn(e2) {
  let t2 = e2.getContext(`2d`);
  if (!t2 || e2.width < 3 || e2.height < 3) return;
  let n2 = t2.getImageData(0, 0, e2.width, e2.height), r2 = n2.data, i2 = e2.width, a2 = e2.height;
  for (let e3 = 0; e3 < 3; e3++) {
    let e4 = [];
    for (let t3 = 1; t3 < a2 - 1; t3++) for (let n3 = 1; n3 < i2 - 1; n3++) {
      let a3 = (t3 * i2 + n3) * 4;
      if (r2[a3 + 3] > 20) continue;
      let o2 = 0;
      for (let e5 = -1; e5 <= 1; e5++) for (let a4 = -1; a4 <= 1; a4++) (a4 !== 0 || e5 !== 0) && r2[((t3 + e5) * i2 + (n3 + a4)) * 4 + 3] > 20 && o2++;
      o2 >= 5 && e4.push(a3);
    }
    if (!e4.length) break;
    for (let t3 of e4) r2[t3 + 3] = 255;
  }
  t2.putImageData(n2, 0, 0);
}
function Zn(e2, t2, n2, r2, i2, a2, o2) {
  let s2 = a2;
  if (o2) {
    let o3 = r2 + Math.floor(a2 * 0.72), c3 = r2 + a2 - 1, l3 = 0, u3 = false;
    for (let a3 = c3; a3 >= o3; a3--) {
      let o4 = 0;
      for (let r3 = n2; r3 < n2 + i2; r3++) e2[(a3 * t2 + r3) * 4 + 3] > 28 && o4++;
      if (o4 > 2) u3 = true, l3 = 0;
      else if (u3 && (l3++, l3 >= 4)) {
        s2 = a3 - r2 + 1;
        break;
      }
    }
  }
  let c2 = n2 + i2, l2 = r2 + s2, u2 = n2 - 1, d2 = r2 - 1;
  for (let a3 = r2; a3 < r2 + s2; a3++) for (let r3 = n2; r3 < n2 + i2; r3++) e2[(a3 * t2 + r3) * 4 + 3] > 28 && (r3 < c2 && (c2 = r3), r3 > u2 && (u2 = r3), a3 < l2 && (l2 = a3), a3 > d2 && (d2 = a3));
  return u2 < c2 || d2 < l2 ? null : { x: c2, y: l2, w: u2 - c2 + 1, h: d2 - l2 + 1 };
}
function Qn(e2, t2, n2, r2) {
  let i2 = e2.naturalWidth, a2 = e2.naturalHeight, o2 = document.createElement(`canvas`);
  o2.width = i2, o2.height = a2;
  let s2 = o2.getContext(`2d`);
  s2.drawImage(e2, 0, 0);
  let c2 = s2.getImageData(0, 0, i2, a2);
  for (let e3 = 0; e3 < n2; e3++) {
    let r3 = Math.round(e3 * a2 / n2), o3 = Math.round((e3 + 1) * a2 / n2);
    for (let e4 = 0; e4 < t2; e4++) {
      let n3 = Math.round(e4 * i2 / t2), a3 = Math.round((e4 + 1) * i2 / t2);
      Yn(c2.data, i2, n3, r3, a3 - n3, o3 - r3);
    }
  }
  s2.putImageData(c2, 0, 0);
  let l2 = (e3, r3, s3 = 96) => {
    let l3 = Math.round(r3 * i2 / t2), u2 = Math.round(e3 * a2 / n2), d2 = Math.round((r3 + 1) * i2 / t2), f2 = Math.round((e3 + 1) * a2 / n2), p2 = Zn(c2.data, i2, l3, u2, d2 - l3, f2 - u2, false), m2 = document.createElement(`canvas`);
    if (!p2) return m2.width = 32, m2.height = 32, m2;
    let h2 = p2.h > s3 ? s3 / p2.h : 1;
    m2.width = Math.max(12, Math.round(p2.w * h2)), m2.height = Math.max(12, Math.round(p2.h * h2));
    let g2 = m2.getContext(`2d`);
    return g2.imageSmoothingEnabled = false, g2.drawImage(o2, p2.x, p2.y, p2.w, p2.h, 0, 0, m2.width, m2.height), Xn(m2), m2;
  };
  for (let e3 of r2) Gn.set(e3.kind, { f0: l2(e3.row, 0, 96), f1: l2(e3.row, 1, 96), dead: l2(e3.row, 2, 72) });
}
function $n(e2, t2, kind = ``) {
  let n2 = e2.naturalWidth, r2 = e2.naturalHeight, i2 = document.createElement(`canvas`);
  i2.width = n2, i2.height = r2;
  let a2 = i2.getContext(`2d`);
  a2.drawImage(e2, 0, 0);
  let o2 = a2.getImageData(0, 0, n2, r2);
  for (let e3 = 0; e3 < 3; e3++) {
    let t3 = Math.round(e3 * r2 / 3), i3 = Math.round((e3 + 1) * r2 / 3);
    for (let e4 = 0; e4 < 4; e4++) {
      let r3 = Math.round(e4 * n2 / 4), a3 = Math.round((e4 + 1) * n2 / 4);
      Yn(o2.data, n2, r3, t3, a3 - r3, i3 - t3), dt(o2.data, n2, r3, t3, a3 - r3, i3 - t3);
    }
  }
  a2.putImageData(o2, 0, 0);
  let s2 = [];
  for (let e3 = 0; e3 < 3; e3++) for (let i3 = 0; i3 < 4; i3++) {
    let a3 = Math.round(i3 * n2 / 4), c3 = Math.round(e3 * r2 / 3), l3 = Math.round((i3 + 1) * n2 / 4), u3 = Math.round((e3 + 1) * r2 / 3);
    s2.push(Zn(o2.data, n2, a3, c3, l3 - a3, u3 - c3, t2));
  }
  let c2 = [0, 1, 2, 4, 5, 6].map((e3) => s2[e3]?.h ?? 0).filter((e3) => e3 > 20).sort((e3, t3) => e3 - t3), l2 = c2.length > 0 ? c2[Math.floor(c2.length / 2)] : Math.round(r2 / 3), u2 = Wn / Math.max(20, l2), d2 = document.createElement(`canvas`);
  d2.width = 896, d2.height = 504;
  let f2 = d2.getContext(`2d`), ePx = o2.data;
  f2.imageSmoothingEnabled = true, f2.imageSmoothingQuality = `medium`;
  let p2 = s2.map((e3, t3) => {
    if (!e3) return null;
    let n3 = t3 % 4, r3 = Math.floor(t3 / 4), a3 = Math.min(u2, 218 / Math.max(1, e3.w), 162 / Math.max(1, e3.h)), o3 = Math.max(16, Math.round(e3.w * a3)), s3 = Math.max(16, Math.round(e3.h * a3));
    let headCx = e3.x + e3.w * 0.5;
    if (t3 !== 11) {
      let y0 = e3.y + Math.floor(e3.h * 0.04), y1 = Math.min(e3.y + e3.h, e3.y + Math.max(8, Math.floor(e3.h * 0.22))), wSum = 0, xSum = 0;
      for (let yy = y0; yy < y1; yy++) {
        let bestLen = 0, bestMid = 0, runStart = -1;
        for (let xx = e3.x; xx <= e3.x + e3.w; xx++) {
          let opaque = xx < e3.x + e3.w && ePx[(yy * n2 + xx) * 4 + 3] > 28;
          if (opaque) { if (runStart < 0) runStart = xx; }
          else if (runStart >= 0) {
            let rl = xx - runStart;
            if (rl > bestLen) { bestLen = rl; bestMid = runStart + rl * 0.5; }
            runStart = -1;
          }
        }
        if (bestLen >= 6) { wSum += bestLen; xSum += bestMid * bestLen; }
      }
      if (wSum > 0) headCx = xSum / wSum;
    }
    let cellMid = n3 * 224 + 112, headScaled = Math.round((headCx - e3.x) * a3), c3 = Math.max(n3 * 224 + 1, Math.min((n3 + 1) * 224 - o3 - 1, cellMid - headScaled)), l3 = (r3 + 1) * 168 - s3 - 4;
    f2.drawImage(i2, e3.x, e3.y, e3.w, e3.h, c3, l3, o3, s3);
    let halfW = Math.min(111, Math.max(12, cellMid - c3, c3 + o3 - cellMid)), symX = cellMid - halfW, symW = halfW * 2;
    return { x: symX, y: l3, w: symW, h: s3, baselineOffset: 0 };
  });
  Xn(d2);
  let m2 = (e3) => {
    let t3 = e3.map((e4) => p2[e4]).filter((e4) => e4 !== null);
    if (t3.length > 0) return t3;
    let n3 = p2.find((e4) => e4 !== null);
    return n3 ? [n3] : [{ x: 0, y: 0, w: 64, h: 128, baselineOffset: 0 }];
  };
  let swIdx = kind === `crypt_champion` || kind === `skeleton_knight` ? [2, 9] : [2, 7];
  return { canvas: d2, frontIdle: m2([0]), frontWalk: m2([1, 0]), backIdle: m2([4]), backWalk: m2([5, 4, 6, 4]), sideIdle: m2([2]), sideWalk: m2(swIdx), attack: m2([3, 8]), defend: m2([9]), hurt: m2([10]), die: m2([11]) };
}
function er(e2) {
  let t2 = e2.naturalWidth, n2 = e2.naturalHeight, r2 = document.createElement(`canvas`);
  r2.width = t2, r2.height = n2;
  let i2 = r2.getContext(`2d`);
  i2.drawImage(e2, 0, 0);
  let a2 = i2.getImageData(0, 0, t2, n2);
  for (let e3 = 0; e3 < 4; e3++) {
    let r3 = Math.round(e3 * t2 / 4), i3 = Math.round((e3 + 1) * t2 / 4);
    Yn(a2.data, t2, r3, 0, i3 - r3, n2);
  }
  i2.putImageData(a2, 0, 0);
  let o2 = (e3, i3 = 96) => {
    let o3 = Math.round(e3 * t2 / 4), s2 = Math.round((e3 + 1) * t2 / 4), c2 = Zn(a2.data, t2, o3, 0, s2 - o3, n2, false), l2 = document.createElement(`canvas`);
    if (!c2) return l2.width = 32, l2.height = 32, l2;
    let u2 = c2.h > i3 ? i3 / c2.h : 1;
    l2.width = Math.max(12, Math.round(c2.w * u2)), l2.height = Math.max(12, Math.round(c2.h * u2));
    let d2 = l2.getContext(`2d`);
    return d2.imageSmoothingEnabled = false, d2.drawImage(r2, c2.x, c2.y, c2.w, c2.h, 0, 0, l2.width, l2.height), Xn(l2), l2;
  };
  Gn.set(`wolf`, { f0: o2(0, 96), f1: o2(1, 96), fAttack: o2(2, 96), dead: o2(3, 72) });
}
function zkDragonSprite(img) {
  let w2 = img.naturalWidth || img.width || 1024, h2 = img.naturalHeight || img.height || 1920;
  let cw = Math.floor(w2 / 4), ch = Math.floor(h2 / 15);
  let cv = document.createElement(`canvas`);
  cv.width = w2; cv.height = h2;
  let ctx = cv.getContext(`2d`);
  ctx.drawImage(img, 0, 0);
  let px = ctx.getImageData(0, 0, w2, h2).data;
  const cropCell = (r2, c2, baseline = 0) => {
    let x0 = c2 * cw, y0 = r2 * ch, bx = un(px, w2, x0, y0, cw, ch);
    return bx ? { x: bx.x, y: bx.y, w: bx.w, h: bx.h, baselineOffset: baseline } : null;
  };
  const R2 = (r2, baseline = 0) => [0, 1, 2, 3].map((c2) => cropCell(r2, c2, baseline)).filter(Boolean);
  const rw = Array.from({ length: 15 }, (_2, r2) => R2(r2, r2 === 0 || r2 === 1 || r2 === 13 ? 22 : 0));
  return {
    canvas: img,
    frontIdle: [rw[4][0]],
    backIdle: [rw[5][0]],
    sideIdle: [rw[6][0]],
    frontWalk: rw[4],
    backWalk: rw[5],
    sideWalk: rw[6],
    frontFly: rw[0],
    backFly: rw[1],
    sideFly: [rw[13][0], rw[13][1], rw[13][2], rw[13][1]].filter(Boolean),
    frontAttack: rw[8],
    backAttack: rw[9],
    attack: rw[10],
    hurt: [rw[4][0]],
    die: rw[12],
    defend: [rw[4][1] || rw[4][0]]
  };
}
function zkCityTile(x2, y2) {
  const i2 = Math.floor(x2), j2 = Math.floor(y2);
  return i2 >= 16 && i2 <= 48 && j2 >= 16 && j2 <= 48;
}
function zkDragonGuard(e2) {
  if (zkCityTile(e2.x, e2.y)) {
    if (e2.zkPX !== void 0) {
      e2.x = e2.zkPX;
      e2.y = e2.zkPY;
    }
  } else {
    e2.zkPX = e2.x;
    e2.zkPY = e2.y;
  }
}
function zkDragonHome(e2, c2) {
  if (e2.homeX === void 0) return;
  const dx = e2.homeX - e2.x, dy = e2.homeY - e2.y, d2 = Math.hypot(dx, dy);
  if (d2 < 0.6) {
    e2.anim = `IDLE`;
    return;
  }
  const st2 = Math.min(d2, 2 * c2);
  const nx = e2.x + dx / d2 * st2, ny = e2.y + dy / d2 * st2;
  if (zkCityTile(nx, ny)) return;
  e2.x = nx;
  e2.y = ny;
  e2.facingAngle = Math.atan2(dy, dx);
  e2.anim = `WALK`;
}
function zkDragonSpawn(b2) {
  const seen = /* @__PURE__ */ new Set(), out = [];
  let zkNear = 0;
  for (let y2 = 2; y2 < 62; y2++) for (let x2 = 2; x2 < 62; x2++) {
    const k2 = y2 * 64 + x2;
    if (seen.has(k2) || b2?.[y2]?.[x2] !== `mountain`) continue;
    const cl = [], st2 = [[x2, y2]];
    seen.add(k2);
    while (st2.length) {
      const [cx, cy] = st2.pop();
      cl.push([cx, cy]);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy;
        if (nx < 2 || ny < 2 || nx >= 62 || ny >= 62) continue;
        const nk = ny * 64 + nx;
        if (seen.has(nk) || b2?.[ny]?.[nx] !== `mountain`) continue;
        seen.add(nk);
        st2.push([nx, ny]);
      }
    }
    if (cl.length < 6) continue;
    const far = cl.filter(([cx, cy]) => Math.hypot(cx - 32, cy - 36) > 16);
    const near = cl.filter(([cx, cy]) => {
      const dd = Math.hypot(cx - 32, cy - 36);
      return dd >= 9 && dd <= 16;
    });
    let pick = null;
    if (near.length && zkNear < 3 && Math.random() < 0.5) {
      pick = near[Math.floor(Math.random() * near.length)];
      zkNear++;
    } else if (far.length) {
      pick = far[Math.floor(Math.random() * far.length)];
    }
    if (!pick) continue;
    const [px, py] = pick;
    if (out.every((d2) => Math.hypot(d2.x - px - 0.5, d2.y - py - 0.5) >= 14)) out.push({ id: G(`dragon`), name: `Drag\xE3o Sombrio (N\xEDvel 10)`, archetype: `dragon`, palette: `crimson`, x: px + 0.5, y: py + 0.5, homeX: px + 0.5, homeY: py + 0.5, vx: 0, vy: 0, hp: 420, maxHp: 420, damage: 26, xpValue: 600, goldValue: 420, level: 10, state: `PATROL`, anim: `IDLE`, animTime: 0, stateTimer: 0, attackCooldown: 0, patrolAngle: Math.random() * Math.PI * 2, faction: `dragoes` });
  }
  return out;
}
async function tr() {
  return qn || (qn = (async () => {
    try {
      let [e2, t2, n2, r2, i2, a2, o2] = await Promise.all([Jn(Ln), Jn(Rn), Jn(zn), Jn(Bn), Jn(Vn), Jn(Hn), Jn(Un)]);
      Qn(e2, 3, 2, [{ kind: `deer`, row: 0 }, { kind: `rabbit`, row: 1 }]), Qn(t2, 3, 3, [{ kind: `boar`, row: 0 }]), er(n2), Kn.set(`skeleton_knight`, $n(r2, true, `skeleton_knight`)), Kn.set(`blood_guard`, $n(i2, true, `blood_guard`)), Kn.set(`ash_warlock`, $n(a2, true, `ash_warlock`)), Kn.set(`crypt_champion`, $n(o2, true, `crypt_champion`));
      Jn(`./assets/dragon_sheet_v6.png`).then((zkI) => Kn.set(`dragon`, zkDragonSprite(zkI))).catch((zkE) => console.warn(`Falha ao carregar drag\xE3o`, zkE));
    } catch (e2) {
      console.warn(`Falha ao carregar sprites de animais e inimigos:`, e2);
    }
  })(), qn);
}
typeof window < `u` && tr();
function nr(e2) {
  return Gn.get(e2) || null;
}
function rr(e2, t2, n2, r2 = false) {
  if (!e2) return null;
  let i2 = Kn.get(e2);
  if (!i2) return null;
  let a2 = i2.frontIdle, o2 = 4, s2 = true;
  t2 === `DIE` ? (a2 = i2.die, o2 = 6, s2 = false)
    : (t2 === `HURT` || t2 === `PAIN`) && e2 !== `dragon` ? (a2 = i2.hurt, o2 = 8, s2 = false)
    : t2 === `ATTACK_FORWARD` && i2.frontAttack ? (a2 = i2.frontAttack, o2 = 7, s2 = false)
    : t2 === `ATTACK_BACK` && i2.backAttack ? (a2 = i2.backAttack, o2 = 7, s2 = false)
    : t2 === `ATTACK_SWORD` || t2 === `ATTACK_OVERHEAD` || t2 === `ATTACK_BOW` || t2 === `CAST` ? (a2 = i2.attack, o2 = 7, s2 = false)
    : t2 === `DEFEND` ? (a2 = i2.defend, o2 = 5)
    : t2 === `FLY_FORWARD` ? (a2 = i2.frontFly || i2.frontWalk, o2 = 7)
    : t2 === `FLY_BACK` ? (a2 = i2.backFly || i2.backWalk, o2 = 7)
    : t2 === `FLY` ? (a2 = i2.sideFly || i2.sideWalk, o2 = 7)
    : t2 === `WALK_FORWARD` ? (a2 = i2.frontWalk, o2 = 6.5)
    : t2 === `WALK_BACK` ? (a2 = i2.backWalk, o2 = 6.5)
    : t2 === `WALK` || t2 === `RUN` ? (a2 = i2.sideWalk, o2 = t2 === `RUN` ? 8.5 : 6.5)
    : t2 === `IDLE_BACK` && i2.backIdle ? (a2 = i2.backIdle, o2 = 3.5)
    : t2 === `IDLE_SIDE` && i2.sideIdle ? (a2 = i2.sideIdle, o2 = 3.5)
    : (a2 = i2.frontIdle, o2 = 3.5);
  let c2 = Math.floor(n2 * o2);
  return c2 = s2 ? (c2 % a2.length + a2.length) % a2.length : Math.min(a2.length - 1, Math.max(0, c2)), { canvas: i2.canvas, frame: a2[c2] || i2.frontIdle[0], flipX: r2 };
}
var ir = `./assets/skill_vfx_sheet_1795477280285-wL21lt8P.jpg`, ar = `./assets/elemental_vfx_sheet_1795477281101-_qSy7_m6.jpg`, or = null, sr = null, cr = null;
function lr(e2) {
  return new Promise((t2, n2) => {
    let r2 = new Image();
    r2.crossOrigin = `anonymous`, r2.onload = () => t2(r2), r2.onerror = (e3) => n2(e3), r2.src = e2;
  });
}
function ur(e2, t2, n2) {
  let r2 = e2.naturalWidth, i2 = e2.naturalHeight, a2 = document.createElement(`canvas`);
  a2.width = r2, a2.height = i2;
  let o2 = a2.getContext(`2d`);
  o2.drawImage(e2, 0, 0);
  let s2 = o2.getImageData(0, 0, r2, i2), c2 = s2.data;
  for (let e3 = 0; e3 < c2.length; e3 += 4) {
    let t3 = c2[e3], n3 = c2[e3 + 1], r3 = c2[e3 + 2], i3 = Math.max(t3, n3, r3);
    if (i3 <= 14) c2[e3 + 3] = 0;
    else {
      let a3 = i3 * 0.72 + (t3 + n3 + r3) / 3 * 0.28, o3 = Math.min(255, Math.max(0, Math.round((a3 - 12) / 118 * 255)));
      if (c2[e3 + 3] = o3, i3 < 120 && o3 > 0) {
        let a4 = Math.min(2.1, 145 / Math.max(16, i3));
        c2[e3] = Math.min(255, Math.round(t3 * a4)), c2[e3 + 1] = Math.min(255, Math.round(n3 * a4)), c2[e3 + 2] = Math.min(255, Math.round(r3 * a4));
      }
    }
  }
  o2.putImageData(s2, 0, 0);
  let l2 = document.createElement(`canvas`);
  l2.width = t2 * 148, l2.height = n2 * 148;
  let u2 = l2.getContext(`2d`);
  u2.imageSmoothingEnabled = true, u2.imageSmoothingQuality = `medium`;
  let d2 = [];
  for (let e3 = 0; e3 < n2; e3++) {
    let o3 = [], s3 = Math.round(e3 * i2 / n2), l3 = Math.round((e3 + 1) * i2 / n2);
    for (let n3 = 0; n3 < t2; n3++) {
      let i3 = Math.round(n3 * r2 / t2), d3 = Math.round((n3 + 1) * r2 / t2), f2 = d3, p2 = l3, m2 = i3 - 1, h2 = s3 - 1;
      for (let e4 = s3; e4 < l3; e4++) for (let t3 = i3; t3 < d3; t3++) c2[(e4 * r2 + t3) * 4 + 3] > 20 && (t3 < f2 && (f2 = t3), t3 > m2 && (m2 = t3), e4 < p2 && (p2 = e4), e4 > h2 && (h2 = e4));
      if (m2 >= f2 && h2 >= p2) {
        let t3 = m2 - f2 + 1, r3 = h2 - p2 + 1, i4 = Math.min(136 / t3, 136 / r3), s4 = Math.max(12, Math.round(t3 * i4)), c3 = Math.max(12, Math.round(r3 * i4)), l4 = n3 * 148 + Math.floor((148 - s4) / 2), d4 = e3 * 148 + Math.floor((148 - c3) / 2);
        u2.drawImage(a2, f2, p2, t3, r3, l4, d4, s4, c3), o3.push({ x: l4, y: d4, w: s4, h: c3, baselineOffset: 0 });
      }
    }
    d2.push(o3);
  }
  return { canvas: l2, rows: d2 };
}
async function dr() {
  return cr || (cr = (async () => {
    try {
      lr(`./assets/lightning_vfx_v1_c118.png`).then((lg) => {
        globalThis.__lightS = { canvas: lg, rows: [Array.from({ length: 8 }, (_2, i2) => ({ x: i2 * 180, y: 0, w: 180, h: 216, baselineOffset: 0 }))] };
      }).catch(() => {
      });
      let [e2, t2] = await Promise.all([lr(ir), lr(ar)]);
      or = ur(e2, 4, 3), sr = ur(t2, 4, 3);
    } catch (e2) {
      console.warn(`Falha ao carregar spritesheets de efeitos:`, e2);
    }
  })(), cr);
}
typeof window < `u` && dr();
function fr(e2, t2) {
  let n2 = Math.max(0, Math.min(0.999, t2)), r2 = (e3, t3, r3) => {
    if (!e3) return null;
    let i2 = e3.rows[t3];
    if (!i2 || i2.length === 0) return null;
    let a2 = r3[Math.min(r3.length - 1, Math.floor(n2 * r3.length))], o2 = i2[Math.min(i2.length - 1, a2)];
    return o2 ? { canvas: e3.canvas, frame: o2 } : null;
  };
  switch (e2) {
    case `lightning_strike`:
      return r2(globalThis.__lightS, 0, [0, 1, 2, 3, 4, 5, 6, 7]);
    case `fire_proj`:
      return r2(or, 0, [0, 1]);
    case `fire_burst`:
      return r2(or, 0, [2, 2, 3]);
    case `slash`:
      return r2(or, 1, [0, 3]);
    case `heavy_slash`:
      return r2(or, 1, [1, 2, 3]);
    case `holy`:
      return r2(or, 2, [0, 1, 2, 3]);
    case `frost_proj`:
      return r2(sr, 0, [0, 1]);
    case `frost_burst`:
      return r2(sr, 0, [2, 2, 3]);
    case `shockwave`:
      return r2(sr, 1, [0, 1, 2, 3]);
    case `shadow_proj`:
      return r2(sr, 2, [0, 1]);
    case `shadow_burst`:
      return r2(sr, 2, [2, 2, 3]);
    default:
      return null;
  }
}
var pr = `./assets/aistudio/Sprite_Sheet_de_Guerreiro_Medieval_Pixelado_3a19a773.jpg`, mr = { peasant_woman: `./src/assets/images/npc_peasant_woman_1795385284699.jpg`, peasant_man: `./src/assets/images/npc_peasant_man_1795385284554.jpg`, noble_woman: `./src/assets/images/npc_noble_woman_1795385284367.jpg`, townsfolk_elder: `./src/assets/images/npc_townsfolk_elder_1795385285164.jpg`, blacksmith: `./src/assets/images/npc_blacksmith_rpg_1797183972485.jpg`, innkeeper: `./src/assets/images/npc_innkeeper_rpg_1797183973206.jpg`, alchemist: `./src/assets/images/npc_alchemist_rpg_1797183975375.jpg`, scribe: `./src/assets/images/npc_scribe_rpg_1797183976076.jpg`, hunter: `./src/assets/images/npc_hunter_rpg_1797183975300.jpg`, priestess: `./src/assets/images/npc_priestess_rpg_1797183975395.jpg` }, H = (e2, t2, n2, r2, i2, a2 = false) => ({ x: e2, y: t2, w: n2, h: r2, baselineOffset: Math.max(0, i2 - (t2 + r2)), flipX: a2 }), hr = 172, gr = 376, _r = 563, vr = 764, yr = 978, br = 1170, xr = { IDLE: { fps: 4, loop: true, frames: [H(39, 48, 58, 124, hr), H(124, 46, 66, 126, hr), H(227, 46, 59, 124, hr), H(325, 46, 58, 123, hr)] }, WALK: { fps: 8, loop: true, frames: [H(453, 50, 63, 122, hr), H(552, 51, 53, 121, hr), H(637, 51, 68, 119, hr), H(724, 51, 67, 120, hr), H(812, 51, 64, 120, hr), H(895, 52, 66, 119, hr)] }, WALK_FORWARD: { fps: 7, loop: true, frames: [H(40, 1044, 66, 126, br), H(140, 1044, 66, 126, br), H(240, 1044, 66, 126, br), H(340, 1044, 66, 126, br)] }, WALK_BACK: { fps: 7, loop: true, frames: [H(460, 1040, 56, 130, br), H(550, 1040, 56, 130, br), H(640, 1040, 56, 130, br), H(730, 1040, 56, 130, br)] }, RUN: { fps: 11, loop: true, frames: [H(1035, 53, 89, 114, hr), H(1143, 56, 72, 114, hr), H(1231, 53, 79, 114, hr), H(1326, 54, 82, 116, hr), H(1428, 54, 73, 117, hr)] }, TURN_LEFT: { fps: 8, loop: true, frames: [H(28, 249, 62, 127, gr), H(128, 246, 49, 124, gr), H(219, 245, 51, 130, gr), H(304, 248, 60, 124, gr)] }, TURN_RIGHT: { fps: 8, loop: true, frames: [H(405, 254, 44, 121, gr), H(474, 250, 55, 125, gr), H(552, 250, 49, 125, gr), H(625, 249, 54, 127, gr), H(724, 250, 58, 125, gr)] }, ATTACK_SWORD: { fps: 12, loop: false, frames: [H(819, 265, 55, 110, gr), H(906, 264, 50, 112, gr), H(982, 248, 62, 128, gr), H(1064, 264, 48, 112, gr), H(1134, 267, 56, 111, gr)] }, ATTACK_OVERHEAD: { fps: 10, loop: false, frames: [H(1222, 236, 56, 139, gr), H(1302, 267, 52, 107, gr), H(1378, 239, 50, 135, gr), H(1448, 275, 55, 100, gr)] }, ATTACK_BOW: { fps: 10, loop: false, frames: [H(819, 265, 55, 110, gr), H(906, 264, 50, 112, gr), H(982, 248, 62, 128, gr), H(1064, 264, 48, 112, gr)] }, DEFEND: { fps: 7, loop: true, frames: [H(26, 440, 61, 123, _r), H(118, 436, 57, 126, _r), H(211, 437, 69, 127, _r), H(303, 436, 58, 128, _r)] }, HURT: { fps: 9, loop: false, frames: [H(445, 445, 59, 119, _r), H(532, 436, 59, 126, _r), H(632, 448, 92, 115, _r)] }, DIE: { fps: 6, loop: false, frames: [H(808, 461, 73, 102, _r), H(916, 477, 76, 85, _r), H(1009, 503, 104, 60, _r), H(1126, 523, 99, 34, _r)] }, CAST: { fps: 8, loop: false, frames: [H(1257, 444, 56, 120, _r), H(1348, 444, 61, 118, _r), H(1450, 448, 53, 114, _r)] }, ITEM_USE: { fps: 7, loop: false, frames: [H(34, 636, 56, 126, vr), H(119, 637, 59, 122, vr), H(203, 637, 73, 126, vr), H(306, 637, 61, 124, vr)] }, PICK_UP: { fps: 7, loop: false, frames: [H(432, 647, 70, 114, vr), H(534, 649, 74, 112, vr), H(648, 642, 60, 116, vr)] }, TALK: { fps: 6, loop: true, frames: [H(821, 637, 61, 128, vr), H(916, 637, 69, 128, vr), H(1008, 637, 68, 128, vr), H(1102, 649, 56, 116, vr)] }, CHEER: { fps: 6, loop: true, frames: [H(1255, 642, 60, 123, vr), H(1350, 642, 51, 120, vr), H(1438, 641, 57, 121, vr)] }, SNEAK: { fps: 6, loop: true, frames: [H(35, 870, 68, 109, yr), H(143, 872, 76, 106, yr), H(269, 873, 67, 106, yr)] }, JUMP: { fps: 7, loop: false, frames: [H(414, 858, 70, 118, yr), H(518, 829, 75, 115, yr), H(623, 829, 75, 118, yr)] }, PAIN: { fps: 7, loop: false, frames: [H(809, 857, 70, 122, yr), H(929, 841, 67, 138, yr), H(1046, 843, 77, 136, yr)] }, SHOUT: { fps: 6, loop: true, frames: [H(1198, 861, 71, 118, yr), H(1314, 855, 67, 124, yr), H(1421, 852, 67, 127, yr)] } }, Sr = { peasant_woman: [{ x: 63, y: 54, w: 218, h: 623 }, { x: 388, y: 54, w: 260, h: 623 }, { x: 714, y: 54, w: 287, h: 619 }, { x: 1089, y: 54, w: 267, h: 623 }], peasant_man: [{ x: 51, y: 77, w: 242, h: 603 }, { x: 372, y: 83, w: 299, h: 600 }, { x: 717, y: 83, w: 287, h: 596 }, { x: 1078, y: 77, w: 275, h: 606 }], noble_woman: [{ x: 72, y: 126, w: 204, h: 522 }, { x: 413, y: 129, w: 215, h: 524 }, { x: 757, y: 129, w: 215, h: 522 }, { x: 1049, y: 129, w: 259, h: 519 }], townsfolk_elder: [{ x: 40, y: 111, w: 281, h: 568 }, { x: 372, y: 111, w: 299, h: 574 }, { x: 722, y: 111, w: 293, h: 574 }, { x: 1066, y: 111, w: 276, h: 568 }] }, Cr = null, wr = null;
function Tr(e2, t2, n2, r2) {
  if (r2 === `gold`) return [e2, t2, n2];
  let i2 = e2 > 110 && t2 > 70 && n2 < 95 && e2 - n2 > 35, a2 = e2 > 100 && e2 > t2 * 1.45 && e2 > n2 * 1.6;
  if (r2 === `bone`) {
    let r3 = Math.round(e2 * 0.35 + t2 * 0.45 + n2 * 0.2);
    return a2 ? [Math.min(255, Math.round(r3 * 0.7)), Math.round(r3 * 0.55), Math.round(r3 * 0.55)] : i2 ? [Math.min(255, r3 + 35), Math.min(255, r3 + 32), Math.min(255, r3 + 22)] : [r3, r3, Math.min(255, r3 + 10)];
  }
  return r2 === `crimson` ? i2 ? [Math.min(255, Math.round(e2 * 1.05)), Math.round(t2 * 0.45), Math.round(n2 * 0.45)] : a2 ? [Math.round(e2 * 0.4), Math.round(t2 * 0.35), Math.round(n2 * 0.35)] : [e2, t2, n2] : r2 === `cobalt` ? i2 ? [Math.round(n2 * 1.2 + 40), Math.round(t2 * 0.95), Math.min(255, Math.round(e2 * 1.15))] : a2 ? [Math.round(n2 * 0.9 + 25), Math.round(t2 * 0.7 + 20), Math.min(255, e2)] : [e2, t2, n2] : r2 === `emerald` ? i2 ? [Math.round(t2 * 0.55), Math.min(255, Math.round(e2 * 0.85)), Math.round(n2 * 0.7 + 35)] : a2 ? [Math.round(t2 * 0.6), Math.round(e2 * 0.55), Math.round(n2 * 0.5)] : [e2, t2, n2] : r2 === `violet` ? i2 ? [Math.round(e2 * 0.78), Math.round(t2 * 0.45), Math.min(255, Math.round(e2 * 0.95))] : a2 ? [Math.round(e2 * 0.75), Math.round(n2 * 0.7 + 15), Math.min(255, e2)] : [e2, t2, n2] : [e2, t2, n2];
}
function Er(e2, t2, n2, r2) {
  return r2 === `gold` || e2 > 135 && t2 > 85 && n2 > 55 && e2 > t2 && t2 > n2 && e2 - n2 < 95 || e2 < 40 && t2 < 40 && n2 < 40 ? [e2, t2, n2] : r2 === `cobalt` ? [Math.round(e2 * 0.78), Math.round(t2 * 0.88), Math.min(255, Math.round(n2 * 1.25 + 18))] : r2 === `emerald` ? [Math.round(e2 * 0.78), Math.min(255, Math.round(t2 * 1.18 + 12)), Math.round(n2 * 0.85)] : r2 === `crimson` ? [Math.min(255, Math.round(e2 * 1.2 + 15)), Math.round(t2 * 0.78), Math.round(n2 * 0.78)] : r2 === `violet` ? [Math.min(255, Math.round(e2 * 1.05 + 8)), Math.round(t2 * 0.75), Math.min(255, Math.round(n2 * 1.2 + 16))] : r2 === `bone` ? [Math.min(255, Math.round(e2 * 1.1)), Math.min(255, Math.round(t2 * 1.08)), Math.min(255, Math.round(n2 * 1.05))] : [e2, t2, n2];
}
function Dr(e2, t2, n2, r2 = 24) {
  let { x: i2, y: a2, w: o2, h: s2 } = n2, c2 = new Uint8Array(o2 * s2), l2 = new Int32Array(o2 * s2), u2 = 0, d2 = 0, f2 = (n3, o3) => {
    let s3 = ((a2 + o3) * t2 + (i2 + n3)) * 4;
    return e2[s3] < r2 && e2[s3 + 1] < r2 && e2[s3 + 2] < r2;
  }, p2 = (e3, t3) => {
    if (e3 < 0 || t3 < 0 || e3 >= o2 || t3 >= s2) return;
    let n3 = t3 * o2 + e3;
    c2[n3] || f2(e3, t3) && (c2[n3] = 1, l2[d2++] = n3);
  };
  for (let e3 = 0; e3 < o2; e3++) p2(e3, 0), p2(e3, s2 - 1);
  for (let e3 = 0; e3 < s2; e3++) p2(0, e3), p2(o2 - 1, e3);
  for (; u2 < d2; ) {
    let n3 = l2[u2++], r3 = n3 % o2, s3 = n3 / o2 | 0, c3 = ((a2 + s3) * t2 + (i2 + r3)) * 4;
    e2[c3 + 3] = 0, p2(r3 + 1, s3), p2(r3 - 1, s3), p2(r3, s3 + 1), p2(r3, s3 - 1);
  }
}
function Or(e2) {
  let t2 = xr.IDLE.frames[0], n2 = xr.IDLE.frames[1], r2 = xr.IDLE.frames[2], i2 = xr.IDLE.frames[3], a2 = (t3, n3, r3, i3, a3) => {
    let o3 = br - t3.h, s3 = Math.floor(t3.h * 0.58), c2 = Math.floor(t3.w / 2), l2 = Math.floor((66 - t3.w) / 2);
    e2.drawImage(e2.canvas, t3.x, t3.y, t3.w, s3, n3 + l2, o3 + a3, t3.w, s3), e2.drawImage(e2.canvas, t3.x, t3.y + s3, c2, t3.h - s3, n3 + l2, o3 + s3 + r3, c2, t3.h - s3 - Math.max(0, r3)), e2.drawImage(e2.canvas, t3.x + c2, t3.y + s3, t3.w - c2, t3.h - s3, n3 + l2 + c2, o3 + s3 + i3, t3.w - c2, t3.h - s3 - Math.max(0, i3));
  };
  a2(t2, 40, 2, -4, -1), a2(n2, 140, 0, 0, 0), a2(r2, 240, -4, 2, -1), a2(i2, 340, 0, 0, 0);
  let o2 = xr.TURN_LEFT.frames[2], s2 = (t3, n3, r3, i3, a3) => {
    let s3 = br - o2.h, c2 = Math.floor(o2.h * 0.58), l2 = Math.floor(o2.w / 2);
    e2.save(), a3 ? (e2.translate(t3 + o2.w, 0), e2.scale(-1, 1), e2.drawImage(e2.canvas, o2.x, o2.y, o2.w, c2, 0, s3 + i3, o2.w, c2), e2.drawImage(e2.canvas, o2.x, o2.y + c2, l2, o2.h - c2, 0, s3 + c2 + n3, l2, o2.h - c2 - Math.max(0, n3)), e2.drawImage(e2.canvas, o2.x + l2, o2.y + c2, o2.w - l2, o2.h - c2, l2, s3 + c2 + r3, o2.w - l2, o2.h - c2 - Math.max(0, r3))) : (e2.drawImage(e2.canvas, o2.x, o2.y, o2.w, c2, t3, s3 + i3, o2.w, c2), e2.drawImage(e2.canvas, o2.x, o2.y + c2, l2, o2.h - c2, t3, s3 + c2 + n3, l2, o2.h - c2 - Math.max(0, n3)), e2.drawImage(e2.canvas, o2.x + l2, o2.y + c2, o2.w - l2, o2.h - c2, t3 + l2, s3 + c2 + r3, o2.w - l2, o2.h - c2 - Math.max(0, r3))), e2.restore();
  };
  s2(460, 2, -4, -1, false), s2(550, 0, 0, 0, false), s2(640, -4, 2, -1, true), s2(730, 0, 0, 0, true);
}
function kr(e2) {
  return new Promise((t2, n2) => {
    let r2 = new Image();
    r2.crossOrigin = `anonymous`, r2.onload = () => t2(r2), r2.onerror = (e3) => n2(e3), r2.src = e2;
  });
}
function Ar(e2, t2) {
  let n2 = Sr[t2], r2 = document.createElement(`canvas`);
  r2.width = 384, r2.height = 140;
  let i2 = r2.getContext(`2d`);
  i2.imageSmoothingEnabled = false, i2.imageSmoothingQuality = `low`;
  let a2 = [];
  if (n2) {
    n2.forEach((t3, n3) => {
      let r3 = Math.min(92, Math.max(24, Math.round(t3.w / t3.h * 128))), o3 = n3 * 96 + Math.floor((96 - r3) / 2);
      i2.drawImage(e2, t3.x, t3.y, t3.w, t3.h, o3, 8, r3, 128), a2.push({ x: o3, y: 8, w: r3, h: 128, baselineOffset: 0 });
    });
    let o2 = i2.getImageData(0, 0, 384, 140), s2 = o2.data;
    for (let e3 = 0; e3 < 4; e3++) Dr(s2, 384, { x: e3 * 96, y: 0, w: 96, h: 140 }, 34);
    i2.putImageData(o2, 0, 0);
  } else {
    let w = e2.naturalWidth || 384, h = e2.naturalHeight || 140, sc = document.createElement(`canvas`);
    sc.width = w, sc.height = h;
    let sx = sc.getContext(`2d`);
    sx.drawImage(e2, 0, 0);
    let img = sx.getImageData(0, 0, w, h), d = img.data;
    let isLight = d[0] > 215 && d[1] > 215 && d[2] > 215;
    if (!isLight) {
      let g1 = Math.round(w * 0.25), g2 = Math.round(w * 0.5), g3 = Math.round(w * 0.75);
      for (let y = Math.max(0, h - 18); y < h; y++) {
        let p1 = (y * w + g1) * 4, p2 = (y * w + g2) * 4, p3 = (y * w + g3) * 4;
        if ((d[p1] > 35 || d[p1 + 1] > 35 || d[p1 + 2] > 35) && (d[p2] > 35 || d[p2 + 1] > 35 || d[p2 + 2] > 35) && (d[p3] > 35 || d[p3 + 1] > 35 || d[p3 + 2] > 35)) {
          for (let x = 0; x < w; x++) {
            let p4 = (y * w + x) * 4;
            d[p4] = 0, d[p4 + 1] = 0, d[p4 + 2] = 0, d[p4 + 3] = 0;
          }
        }
      }
    }
    let vis = new Uint8Array(w * h), q = new Int32Array(w * h), qh = 0, qt = 0;
    let isBg = (x, y) => {
      let p4 = (y * w + x) * 4;
      if (d[p4 + 3] === 0) return true;
      let r3 = d[p4], g3 = d[p4 + 1], b3 = d[p4 + 2], mx = Math.max(r3, g3, b3), mn = Math.min(r3, g3, b3);
      if (isLight) return r3 > 224 && g3 > 224 && b3 > 224 && mx - mn < 34;
      return r3 < 36 && g3 < 36 && b3 < 36 || y > h * 0.88 && r3 < 86 && g3 < 86 && b3 < 86 && mx - mn < 18;
    };
    let push = (x, y) => {
      if (x < 0 || y < 0 || x >= w || y >= h) return;
      let idx = y * w + x;
      !vis[idx] && isBg(x, y) && (vis[idx] = 1, q[qt++] = idx);
    };
    for (let x = 0; x < w; x++) push(x, 0), push(x, h - 1);
    for (let y = 0; y < h; y++) push(0, y), push(w - 1, y);
    while (qh < qt) {
      let idx = q[qh++], x = idx % w, y = idx / w | 0, p4 = idx * 4;
      d[p4 + 3] = 0, push(x + 1, y), push(x - 1, y), push(x, y + 1), push(x, y - 1);
    }
    if (isLight) {
      let kill = [];
      for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
        let p4 = (y * w + x) * 4;
        if (d[p4 + 3] === 0) continue;
        let r3 = d[p4], g3 = d[p4 + 1], b3 = d[p4 + 2];
        if (r3 > 208 && g3 > 208 && b3 > 208 && Math.max(r3, g3, b3) - Math.min(r3, g3, b3) < 28) {
          if (d[((y - 1) * w + x) * 4 + 3] === 0 || d[((y + 1) * w + x) * 4 + 3] === 0 || d[(y * w + x - 1) * 4 + 3] === 0 || d[(y * w + x + 1) * 4 + 3] === 0) kill.push(p4 + 3);
        }
      }
      for (let k3 of kill) d[k3] = 0;
    }
    sx.putImageData(img, 0, 0);
    for (let f = 0; f < 4; f++) {
      let qx0 = Math.floor(f * w / 4), qx1 = Math.floor((f + 1) * w / 4), minX = qx1, minY = h, maxX = qx0 - 1, maxY = -1;
      for (let y = 0; y < h; y++) for (let x = qx0; x < qx1; x++) {
        if (d[(y * w + x) * 4 + 3] > 20) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
      if (maxX < minX || maxY < minY) minX = qx0 + 8, maxX = qx1 - 8, minY = 8, maxY = h - 8;
      let bw = Math.max(1, maxX - minX + 1), bh = Math.max(1, maxY - minY + 1), sc2 = Math.min(90 / bw, 126 / bh), dw = Math.max(20, Math.round(bw * sc2)), dh = Math.max(24, Math.round(bh * sc2)), dx = f * 96 + Math.floor((96 - dw) / 2), dy = 8 + (128 - dh);
      i2.drawImage(sc, minX, minY, bw, bh, dx, dy, dw, dh), a2.push({ x: dx, y: dy, w: dw, h: dh, baselineOffset: 0 });
    }
  }
  let s2 = i2.getImageData(0, 0, 384, 140).data;
  let c2 = [`gold`, `crimson`, `cobalt`, `emerald`, `violet`, `bone`], l2 = {};
  for (let e3 of c2) {
    if (e3 === `gold`) {
      l2[e3] = r2;
      continue;
    }
    let t3 = document.createElement(`canvas`);
    t3.width = 384, t3.height = 140;
    let n3 = t3.getContext(`2d`), i3 = new ImageData(new Uint8ClampedArray(s2), 384, 140), a3 = i3.data;
    for (let t4 = 0; t4 < a3.length; t4 += 4) {
      if (a3[t4 + 3] === 0) continue;
      let [n4, r3, i4] = Er(a3[t4], a3[t4 + 1], a3[t4 + 2], e3);
      a3[t4] = n4, a3[t4 + 1] = r3, a3[t4 + 2] = i4;
    }
    n3.putImageData(i3, 0, 0), l2[e3] = t3;
  }
  return { variants: l2, frames: a2 };
}
async function jr() {
  return Cr || wr || (wr = (async () => {
    let e2 = await kr(pr), t2 = e2.naturalWidth, n2 = Math.max(e2.naturalHeight, 1200), r2 = document.createElement(`canvas`);
    r2.width = t2, r2.height = n2;
    let i2 = r2.getContext(`2d`);
    i2.drawImage(e2, 0, 0);
    let a2 = i2.getImageData(0, 0, t2, e2.naturalHeight), o2 = a2.data;
    for (let [n3, r3] of Object.entries(xr)) if (n3 !== `WALK_FORWARD` && n3 !== `WALK_BACK`) for (let n4 of r3.frames) Dr(o2, t2, { x: Math.max(0, n4.x - 2), y: Math.max(0, n4.y - 2), w: Math.min(t2 - Math.max(0, n4.x - 2), n4.w + 4), h: Math.min(e2.naturalHeight - Math.max(0, n4.y - 2), n4.h + 4) }, 24);
    i2.putImageData(a2, 0, 0), Or(i2);
    let s2 = i2.getImageData(0, 0, t2, n2).data, c2 = [`gold`, `crimson`, `cobalt`, `emerald`, `violet`, `bone`], l2 = {};
    for (let e3 of c2) {
      if (e3 === `gold`) {
        l2[e3] = r2;
        continue;
      }
      let i3 = document.createElement(`canvas`);
      i3.width = t2, i3.height = n2;
      let a3 = i3.getContext(`2d`), o3 = new ImageData(new Uint8ClampedArray(s2), t2, n2), c3 = o3.data;
      for (let t3 = 0; t3 < c3.length; t3 += 4) {
        if (c3[t3 + 3] === 0) continue;
        let [n3, r3, i4] = Tr(c3[t3], c3[t3 + 1], c3[t3 + 2], e3);
        c3[t3] = n3, c3[t3 + 1] = r3, c3[t3 + 2] = i4;
      }
      a3.putImageData(o3, 0, 0), l2[e3] = i3;
    }
    let u2 = {}, d2 = Object.entries(mr);
    return await Promise.all([gn(), dr(), ...d2.map(async ([e3, t3]) => {
      try {
        let n3 = await kr(t3);
        u2[e3] = Ar(n3, e3);
      } catch (t4) {
        console.warn(`Falha ao carregar spritesheet NPC ${e3}:`, t4);
      }
    })]), Cr = { ready: true, variants: l2, npcSheets: u2 }, Cr;
  })(), wr);
}
function Mr(e2, t2) {
  let n2 = xr[e2] || xr.IDLE, r2 = n2.frames.length, i2 = Math.floor(t2 * n2.fps);
  return i2 = n2.loop ? (i2 % r2 + r2) % r2 : Math.min(r2 - 1, Math.max(0, i2)), n2.frames[i2];
}
function Nr(e2, t2, n2, r2, i2, a2 = false) {
  if (t2 !== `warrior`) {
    let o3 = e2.npcSheets[t2];
    if (o3) {
      let e3 = o3.variants[n2] || o3.variants.gold, [t3, s3, c2, l2] = o3.frames, u2 = t3, d2 = a2;
      if (r2 === `WALK` || r2 === `WALK_FORWARD` || r2 === `WALK_BACK` || r2 === `RUN`) {
        let e4 = Math.floor(i2 * 6) % 4;
        e4 === 0 ? u2 = s3 : e4 === 1 ? u2 = c2 : e4 === 2 ? (u2 = s3, d2 = !a2) : (u2 = c2, d2 = !a2);
      } else (r2 === `TALK` || r2 === `CHEER` || r2 === `SHOUT`) && (u2 = Math.floor(i2 * 3.5) % 2 == 0 ? l2 : t3);
      return { canvas: e3, frame: u2, flipX: d2 };
    }
  }
  let o2 = e2.variants[n2] || e2.variants.gold, s2 = Mr(r2, i2);
  return { canvas: o2, frame: s2, flipX: !!s2.flipX !== a2 };
}
function Pr({ atlas: e2, anim: t2, spriteKind: n2 = `warrior`, enemyArchetype: r2, palette: i2 = `gold`, playerLook: a2, view: o2 = `front`, width: s2 = 128, height: c2 = 148, className: l2 = `` }) {
  let u2 = (0, C.useRef)(null), d2 = (0, C.useRef)(performance.now()), f2 = (0, C.useRef)(t2);
  return (0, C.useEffect)(() => {
    f2.current !== t2 && (f2.current = t2, d2.current = performance.now());
  }, [t2]), (0, C.useEffect)(() => {
    let l3 = 0, lt2 = 0, f3 = (p2) => {
      if (p2 - lt2 < 80) {
        l3 = requestAnimationFrame(f3);
        return;
      }
      lt2 = p2;
      let m2 = u2.current;
      if (m2 && (a2 || r2 || e2 && e2.ready)) {
        let l4 = m2.getContext(`2d`);
        if (l4) {
          l4.imageSmoothingEnabled = false, l4.clearRect(0, 0, s2, c2);
          let u3 = (p2 - d2.current) / 1e3, f4 = r2 ? rr(r2, t2, u3, false) : null, { canvas: m3, frame: h2, flipX: g2 } = a2 ? Nn(a2, t2, u3, o2) : f4 ?? Nr(e2, n2, i2, t2, u3), _2 = c2 - 20, v2 = s2 - 20, y2 = Math.min(_2 / 128, v2 / 104), b2 = Math.round(h2.w * y2), x2 = Math.round(h2.h * y2), S2 = Math.round(h2.baselineOffset * y2), C2 = Math.round((s2 - b2) / 2), w2 = Math.round(c2 - 10 - x2 - S2);
          l4.fillStyle = `rgba(0, 0, 0, 0.45)`, l4.beginPath(), l4.ellipse(s2 / 2, c2 - 10 + 2, Math.max(14, b2 * 0.42), 5, 0, 0, Math.PI * 2), l4.fill(), l4.save(), g2 ? (l4.translate(C2 + b2, w2), l4.scale(-1, 1), l4.drawImage(m3, h2.x, h2.y, h2.w, h2.h, 0, 0, b2, x2)) : l4.drawImage(m3, h2.x, h2.y, h2.w, h2.h, C2, w2, b2, x2), l4.restore();
        }
      }
      l3 = requestAnimationFrame(f3);
    };
    return l3 = requestAnimationFrame(f3), () => cancelAnimationFrame(l3);
  }, [e2, t2, n2, r2, i2, a2, o2, s2, c2]), (0, B.jsx)(`canvas`, { ref: u2, width: s2, height: c2, className: `pixelated block ${l2}` });
}
var Fr = { gender: `homem`, race: `humano`, hairStyle: `curto`, hairColor: `castanho`, skinTone: `claro`, eyeColor: `castanho` }, Ir = ({ classId: e2 = `knight`, appearance: t2, helmetStyle: n2 = null, size: r2 = 56, className: i2 = `` }) => {
  let a2 = (0, C.useRef)(null), o2 = t2 ?? Fr, s2 = JSON.stringify(o2);
  return (0, C.useEffect)(() => {
    let t3 = false, i3 = () => {
      let t4 = a2.current;
      if (!t4) return;
      let i4 = t4.getContext(`2d`);
      if (i4) {
        i4.imageSmoothingEnabled = false, i4.clearRect(0, 0, r2, r2);
        try {
          let t5 = (e2 === `battlemage` || e2 === `knight`) && an.get(e2 === `knight` ? `knight` : o2 && o2.gender === `homem` ? `battlemage_male` : e2) || Gt(o2, e2, n2), a3 = t5.frontIdle[0], s3 = t5.canvas.getContext(`2d`);
          if (!s3) return;
          let c2 = s3.getImageData(a3.x, a3.y, a3.w, a3.h).data, l2 = a3.w, u2 = a3.h, d2 = -1, f2 = -1;
          for (let e3 = 0; e3 < a3.h; e3++) for (let t6 = 0; t6 < a3.w; t6++) c2[(e3 * a3.w + t6) * 4 + 3] > 20 && (t6 < l2 && (l2 = t6), t6 > d2 && (d2 = t6), e3 < u2 && (u2 = e3), e3 > f2 && (f2 = e3));
          if (d2 < l2 || f2 < u2) return;
          let p2 = d2 - l2 + 1, m2 = (l2 + d2) / 2, h2 = Math.min(a3.w, Math.max(30, p2 + 10)), g2 = Math.max(0, Math.min(a3.w - h2, Math.round(m2 - h2 / 2))), _2 = Math.max(0, u2 - 2), v2 = Math.min(a3.h - _2, h2);
          i4.drawImage(t5.canvas, a3.x + g2, a3.y + _2, h2, v2, 0, 0, r2, r2);
        } catch {
        }
      }
    };
    return i3(), jt().then(() => {
      t3 || i3();
    }), gn().then(() => {
      t3 || i3();
    }), () => {
      t3 = true;
    };
  }, [s2, e2, n2, r2]), (0, B.jsx)(`canvas`, { ref: a2, width: r2, height: r2, className: `pixelated block ${i2}`, style: { width: r2, height: r2 } });
};
function Lr({ atlas: e2, player: t2, quests: n2, initialTab: r2 = `stats`, onUnequipSlot: i2, onToggleWeaponDrawn: a2, onClose: o2 }) {
  let [s2, c2] = (0, C.useState)(r2), [l2, u2] = (0, C.useState)(0), [d2, f2] = (0, C.useState)(`front`), p2 = nn(t2), m2 = Ye(t2.classId), h2 = Object.values(t2.defeatedEnemies || {}).reduce((e3, t3) => e3 + t3, 0);
  return (0, B.jsx)(`div`, { className: `fixed inset-0 z-40 bg-black/75 flex items-center justify-center p-4`, children: (0, B.jsxs)(`div`, { className: `rpg-panel rounded-md max-w-4xl w-full max-h-[88vh] flex flex-col overflow-hidden`, children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between px-5 py-3.5 border-b border-[#34291f] bg-[#14100d]`, children: [(0, B.jsxs)(`div`, { className: `flex items-center gap-3`, children: [s2 === `quests` ? (0, B.jsx)(_e, { className: `w-5 h-5 text-[#e8b968]` }) : s2 === `bestiary` ? (0, B.jsx)(k, { className: `w-5 h-5 text-[#c43e33]` }) : (0, B.jsx)(Ee, { className: `w-5 h-5 text-[#d4a359]` }), (0, B.jsx)(`h2`, { className: `font-display text-lg font-semibold text-[#f2e7d5]`, children: s2 === `quests` ? `Di\xE1rio de Miss\xF5es \xB7 ${t2.name}` : s2 === `bestiary` ? `Besti\xE1rio de Iliac \xB7 Criaturas & Pontos Fracos` : `${t2.name} \xB7 ${t2.className} (N\xEDvel ${t2.level})` })] }), (0, B.jsx)(`button`, { type: `button`, onClick: o2, className: `rpg-btn p-2 rounded-sm cursor-pointer`, "aria-label": `Fechar janela`, children: (0, B.jsx)(Me, { className: `w-4 h-4` }) })] }), (0, B.jsxs)(`div`, { className: `flex items-center justify-between px-5 py-2.5 border-b border-[#2b2219] bg-[#120f0c]`, children: [(0, B.jsxs)(`div`, { className: `flex gap-1.5`, children: [(0, B.jsx)(`button`, { type: `button`, onClick: () => c2(`stats`), className: `px-3 py-1.5 text-xs rounded-sm cursor-pointer ${s2 === `stats` ? `bg-[#8c6228] text-[#fbf5ea]` : `bg-[#1a1510] text-[#b4a58d]`}`, children: `Atributos e Per\xEDcias` }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => c2(`quests`), className: `px-3 py-1.5 text-xs rounded-sm cursor-pointer ${s2 === `quests` ? `bg-[#8c6228] text-[#fbf5ea]` : `bg-[#1a1510] text-[#b4a58d]`}`, children: [`Di\xE1rio de Miss\xF5es (`, n2.filter((e3) => e3.status === `active`).length, `)`] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => c2(`bestiary`), className: `px-3 py-1.5 text-xs rounded-sm cursor-pointer ${s2 === `bestiary` ? `bg-[#8c6228] text-[#fbf5ea]` : `bg-[#1a1510] text-[#b4a58d]`}`, children: [`Besti\xE1rio (`, h2, ` abatidos)`] })] }), (0, B.jsxs)(`div`, { className: `text-xs font-mono-tabular text-[#e8b968]`, children: [`XP `, t2.xp, `/`, t2.xpNext, ` \xB7 `, t2.gold, ` moedas`] })] }), (0, B.jsxs)(`div`, { className: `p-5 overflow-y-auto flex-1`, children: [s2 === `stats` && (0, B.jsxs)(`div`, { className: `grid grid-cols-1 md:grid-cols-12 gap-5`, children: [(0, B.jsxs)(`div`, { className: `md:col-span-4 rpg-subpanel rounded-sm p-4 flex flex-col items-center gap-2.5`, children: [(0, B.jsxs)(`div`, { className: `flex items-center gap-3 w-full justify-center pb-2 border-b border-[#2d2218]`, children: [(0, B.jsx)(Ir, { classId: t2.classId, appearance: t2.appearance, size: 48 }), (0, B.jsxs)(`div`, { className: `min-w-0`, children: [(0, B.jsx)(`h3`, { className: `font-display text-sm font-semibold text-[#f2e7d5] truncate`, children: t2.name }), (0, B.jsxs)(`p`, { className: `text-[11px] text-[#b59767] truncate`, children: [t2.className, ` \xB7 Nv `, t2.level] })] })] }), (0, B.jsx)(Pr, { atlas: e2, anim: t2.anim, playerLook: p2, view: d2, width: 132, height: 146 }), (0, B.jsx)(`div`, { className: `flex items-center gap-1.5`, children: [`front`, `back`, `side`].map((e3) => (0, B.jsx)(`button`, { type: `button`, onClick: () => f2(e3), className: `px-2 py-0.5 text-[11px] rounded-sm border cursor-pointer ${d2 === e3 ? `bg-[#8c6228] border-[#c5954b] text-[#fbf5ea]` : `bg-[#17130f] border-[#32281e] text-[#b4a58d]`}`, children: e3 === `front` ? `Frente` : e3 === `back` ? `Costas` : `Lado` }, e3)) }), (0, B.jsx)(`button`, { type: `button`, onClick: a2, className: `rpg-btn w-full py-1.5 px-3 text-xs rounded-sm cursor-pointer`, children: t2.weaponDrawn ? `Guardar Arma [X]` : `Sacar Arma [X]` }), (0, B.jsxs)(`div`, { className: `w-full text-xs space-y-2 border-t border-[#292017] pt-3`, children: [(0, B.jsxs)(`div`, { className: `flex justify-between gap-2`, children: [(0, B.jsx)(`span`, { className: `text-[#8f806b]`, children: `Arma:` }), (0, B.jsx)(`span`, { className: `text-[#e8b968] text-right`, children: t2.equippedWeapon.name })] }), (0, B.jsxs)(`div`, { className: `flex justify-between gap-2`, children: [(0, B.jsx)(`span`, { className: `text-[#8f806b]`, children: `Armadura:` }), (0, B.jsx)(`span`, { className: `text-right`, children: t2.equippedArmor.name })] }), (0, B.jsxs)(`div`, { className: `flex items-center justify-between gap-2`, children: [(0, B.jsx)(`span`, { className: `text-[#8f806b]`, children: `Capacete:` }), (0, B.jsxs)(`div`, { className: `flex items-center gap-1.5`, children: [(0, B.jsx)(`span`, { className: `text-right truncate max-w-[115px]`, children: t2.equippedHelmet?.name || `Sem Capacete` }), t2.equippedHelmet && (0, B.jsx)(`button`, { type: `button`, onClick: () => i2(`helmet`), className: `rpg-btn px-1.5 py-0.5 text-[10px] rounded-sm text-[#e07b72] cursor-pointer`, children: `Remover` })] })] }), (0, B.jsxs)(`div`, { className: `flex items-center justify-between gap-2`, children: [(0, B.jsx)(`span`, { className: `text-[#8f806b]`, children: `Amuleto:` }), (0, B.jsxs)(`div`, { className: `flex items-center gap-1.5`, children: [(0, B.jsx)(`span`, { className: `text-right truncate max-w-[115px]`, children: t2.equippedAmulet?.name || `Nenhum` }), t2.equippedAmulet && (0, B.jsx)(`button`, { type: `button`, onClick: () => i2(`amulet`), className: `rpg-btn px-1.5 py-0.5 text-[10px] rounded-sm text-[#e07b72] cursor-pointer`, children: `Remover` })] })] })] })] }), (0, B.jsxs)(`div`, { className: `md:col-span-8 flex flex-col gap-4`, children: [(0, B.jsxs)(`div`, { children: [(0, B.jsxs)(`h3`, { className: `font-display text-xs text-[#b59767] mb-2`, children: [`Habilidades Exclusivas da Classe (`, t2.className, `)`] }), (0, B.jsx)(`div`, { className: `grid grid-cols-1 sm:grid-cols-2 gap-2`, children: m2.map((e3) => (0, B.jsxs)(`div`, { className: `rpg-subpanel p-2.5 rounded-sm flex items-start gap-2.5`, children: [(0, B.jsx)(`div`, { className: `w-8 h-8 rounded-sm bg-[#16120e] border border-[#3c3024] flex items-center justify-center shrink-0`, children: (0, B.jsx)(In, { icon: e3.icon, className: `w-4 h-4 ${e3.colorClass}` }) }), (0, B.jsxs)(`div`, { className: `min-w-0`, children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between gap-2`, children: [(0, B.jsxs)(`span`, { className: `text-xs font-semibold text-[#f2e7d5] truncate`, children: [`[`, e3.slotKey, `] `, e3.name] }), (0, B.jsxs)(`span`, { className: `text-[10px] font-mono-tabular shrink-0 ${e3.resource === `mp` ? `text-[#8ab5d9]` : `text-[#87c29b]`}`, children: [e3.cost, ` `, e3.resource === `mp` ? `MP` : `Vig`] })] }), (0, B.jsx)(`p`, { className: `text-[11px] text-[#a5967f] mt-0.5 leading-snug`, children: e3.description })] })] }, e3.id)) })] }), (0, B.jsxs)(`div`, { children: [(0, B.jsx)(`h3`, { className: `font-display text-xs text-[#b59767] mb-2`, children: `Atributos Principais` }), (0, B.jsx)(`div`, { className: `grid grid-cols-4 gap-2 text-xs font-mono-tabular`, children: [[`FOR`, t2.attributes.strength], [`INT`, t2.attributes.intelligence], [`VON`, t2.attributes.willpower], [`AGI`, t2.attributes.agility], [`RES`, t2.attributes.endurance], [`PER`, t2.attributes.personality], [`VEL`, t2.attributes.speed], [`SOR`, t2.attributes.luck]].map(([e3, t3]) => (0, B.jsxs)(`div`, { className: `rpg-subpanel p-2 rounded-sm flex justify-between`, children: [(0, B.jsx)(`span`, { className: `text-[#8f806b]`, children: e3 }), (0, B.jsx)(`span`, { className: `text-[#f2e7d5] font-semibold`, children: t3 })] }, String(e3))) })] }), (0, B.jsxs)(`div`, { children: [(0, B.jsx)(`h3`, { className: `font-display text-xs text-[#b59767] mb-2`, children: `Per\xEDcias de Combate, Magia e Diplomacia` }), (0, B.jsx)(`div`, { className: `grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs font-mono-tabular`, children: Object.keys(t2.skills).map((e3) => (0, B.jsxs)(`div`, { className: `rpg-subpanel p-2 rounded-sm flex justify-between gap-2`, children: [(0, B.jsx)(`span`, { className: `text-[#c7baa4] truncate`, children: tt[e3] }), (0, B.jsx)(`span`, { className: `text-[#e8b968] font-semibold`, children: t2.skills[e3] })] }, e3)) })] }), (0, B.jsxs)(`div`, { children: [(0, B.jsx)(`h3`, { className: `font-display text-xs text-[#b59767] mb-2`, children: `Reputa\xE7\xE3o com Fac\xE7\xF5es` }), (0, B.jsx)(`div`, { className: `grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs`, children: Object.keys(t2.factionRep).map((e3) => (0, B.jsx)(`div`, { className: `rpg-subpanel p-2 rounded-sm text-[#d6cab6]`, children: ct(e3, t2.factionRep[e3]) }, e3)) })] })] })] }), s2 === `quests` && (0, B.jsxs)(`div`, { className: `flex flex-col gap-3`, children: [n2.length === 0 && (0, B.jsx)(`div`, { className: `text-sm text-[#8f806b]`, children: `Nenhuma miss\xE3o registrada ainda. Converse com NPCs nas cidades ou masmorras para obter contratos.` }), n2.map((e3) => (0, B.jsxs)(`div`, { className: `rpg-subpanel p-4 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3`, children: [(0, B.jsxs)(`div`, { children: [(0, B.jsx)(`div`, { className: `font-display text-sm font-semibold text-[#f2e7d5]`, children: e3.title }), (0, B.jsx)(`p`, { className: `text-xs text-[#a5967f] mt-1`, children: e3.description }), (0, B.jsx)(`div`, { className: `text-xs font-mono-tabular text-[#d4a359] mt-1.5`, children: st(e3, t2) })] }), (0, B.jsxs)(`div`, { className: `text-xs font-mono-tabular text-right shrink-0`, children: [(0, B.jsx)(`div`, { className: e3.status === `completed` ? `text-[#73b87e]` : `text-[#e8b968]`, children: e3.status === `completed` ? `Conclu\xEDda` : `Em Andamento` }), (0, B.jsxs)(`div`, { className: `text-[#8f806b] mt-1`, children: [`+`, e3.rewardGold, `o \xB7 +`, e3.rewardXp, ` XP`] })] })] }, e3.id))] }), s2 === `bestiary` && (0, B.jsxs)(`div`, { className: `grid grid-cols-1 md:grid-cols-12 gap-5`, children: [(0, B.jsxs)(`div`, { className: `md:col-span-5 flex flex-col gap-2`, children: [(0, B.jsxs)(`div`, { className: `text-xs font-mono-tabular text-[#a5967f] uppercase tracking-wider mb-1`, children: [`Cat\xE1logo de Amea\xE7as (`, qe.length, `)`] }), qe.map((e3, n3) => {
    let r3 = t2.defeatedEnemies?.[e3.archetype] || 0;
    return (0, B.jsxs)(`button`, { type: `button`, onClick: () => u2(n3), className: `p-3 rounded-sm border text-left transition-all cursor-pointer flex items-center justify-between ${l2 === n3 ? `bg-[#2a1c12] border-[#d4a359] shadow-[0_0_12px_rgba(212,163,89,0.18)]` : r3 > 0 ? `bg-[#15110e] border-[#3a2c20] hover:border-[#6a533f]` : `bg-[#100c0a] border-[#221a14] opacity-75 hover:opacity-100`}`, children: [(0, B.jsxs)(`div`, { className: `flex items-center gap-2.5`, children: [(0, B.jsx)(`div`, { className: `w-3 h-3 rounded-full ${e3.danger === `Chefe` ? `bg-[#c43e33]` : e3.danger === `Perigoso` ? `bg-[#d4a359]` : `bg-[#5c8a6f]`}` }), (0, B.jsxs)(`div`, { children: [(0, B.jsx)(`div`, { className: `font-display text-xs font-semibold text-[#f2e7d5]`, children: e3.name }), (0, B.jsx)(`div`, { className: `text-[10px] text-[#8f806b]`, children: e3.category })] })] }), (0, B.jsxs)(`div`, { className: `text-right`, children: [(0, B.jsx)(`div`, { className: `text-xs font-mono-tabular font-bold ${r3 > 0 ? `text-[#73b87e]` : `text-[#6d5b4a]`}`, children: r3 > 0 ? `${r3} abatidos` : `N\xE3o avistado` }), (0, B.jsx)(`div`, { className: `text-[9px] text-[#9c8b74]`, children: e3.danger })] })] }, e3.archetype);
  })] }), (() => {
    let n3 = qe[l2] || qe[0], r3 = t2.defeatedEnemies?.[n3.archetype] || 0;
    return (0, B.jsxs)(`div`, { className: `md:col-span-7 rpg-subpanel p-5 rounded-sm flex flex-col gap-4`, children: [(0, B.jsxs)(`div`, { className: `border-b border-[#36291e] pb-3 flex items-start justify-between gap-3`, children: [(0, B.jsxs)(`div`, { className: `flex items-center gap-3`, children: [(0, B.jsx)(`div`, { className: `bg-[#0e0b08] border border-[#3d2e20] rounded-xs p-1 shrink-0`, children: (0, B.jsx)(Pr, { atlas: e2, anim: `IDLE`, enemyArchetype: n3.archetype, spriteKind: n3.spriteKind, palette: n3.palette, width: 68, height: 78 }) }), (0, B.jsxs)(`div`, { children: [(0, B.jsxs)(`div`, { className: `flex items-center gap-2`, children: [(0, B.jsx)(`h3`, { className: `font-display text-base font-bold text-[#f2e7d5]`, children: n3.name }), (0, B.jsx)(`span`, { className: `text-[10px] font-mono-tabular px-1.5 py-0.5 rounded-xs border font-semibold ${n3.danger === `Chefe` ? `border-[#b9382c] bg-[#2a100d] text-[#ff7b6b]` : n3.danger === `Perigoso` ? `border-[#b58133] bg-[#251808] text-[#f0cf78]` : `border-[#456b50] bg-[#0c1c11] text-[#9de0a8]`}`, children: n3.danger })] }), (0, B.jsx)(`div`, { className: `text-xs text-[#a5967f] italic mt-0.5`, children: n3.title })] })] }), (0, B.jsxs)(`div`, { className: `text-right shrink-0`, children: [(0, B.jsxs)(`span`, { className: `text-xs font-mono-tabular font-bold text-[#e8b968]`, children: [r3, ` derrotados`] }), (0, B.jsxs)(`div`, { className: `text-[10px] text-[#7d6c59]`, children: [`XP base: +`, n3.baseXp, ` \xB7 Ouro: ~`, n3.baseGold] })] })] }), (0, B.jsx)(`div`, { className: `bg-[#120e0b] border border-[#2b2118] p-3 rounded-xs text-xs text-[#dcd2be] leading-relaxed`, children: n3.lore }), (0, B.jsxs)(`div`, { children: [(0, B.jsxs)(`div`, { className: `text-xs font-display font-semibold text-[#e8b968] flex items-center gap-1.5 mb-2`, children: [(0, B.jsx)(`span`, { className: `text-[#e25345]`, children: `\u2694` }), ` Pontos Fracos & Vulnerabilidades`] }), (0, B.jsx)(`div`, { className: `space-y-1.5`, children: n3.weaknesses.map((e3, t3) => (0, B.jsxs)(`div`, { className: `bg-[#1c120e] border border-[#4a261a] p-2 rounded-xs flex items-baseline justify-between gap-2 text-xs`, children: [(0, B.jsx)(`span`, { className: `font-semibold text-[#f58476]`, children: e3.element }), (0, B.jsx)(`span`, { className: `text-[#c7baa4] text-[11px] text-right`, children: e3.desc })] }, t3)) })] }), (0, B.jsxs)(`div`, { children: [(0, B.jsxs)(`div`, { className: `text-xs font-display font-semibold text-[#9fb8cf] flex items-center gap-1.5 mb-2`, children: [(0, B.jsx)(`span`, { children: `\u{1F6E1}` }), ` Resist\xEAncias & Imunidades`] }), (0, B.jsx)(`div`, { className: `space-y-1.5`, children: n3.resistances.map((e3, t3) => (0, B.jsxs)(`div`, { className: `bg-[#0f151c] border border-[#233547] p-2 rounded-xs flex items-baseline justify-between gap-2 text-xs`, children: [(0, B.jsx)(`span`, { className: `font-semibold text-[#78aed9]`, children: e3.element }), (0, B.jsx)(`span`, { className: `text-[#a5b9cb] text-[11px] text-right`, children: e3.desc })] }, t3)) })] }), (0, B.jsxs)(`div`, { children: [(0, B.jsxs)(`div`, { className: `text-xs font-display font-semibold text-[#d4a359] flex items-center gap-1.5 mb-2`, children: [(0, B.jsx)(`span`, { children: `\u{1F4B0}` }), ` Recompensas & Despojos T\xEDpicos`] }), (0, B.jsx)(`div`, { className: `grid grid-cols-1 sm:grid-cols-3 gap-2`, children: n3.rewards.map((e3, t3) => (0, B.jsxs)(`div`, { className: `bg-[#14100c] border border-[#33261a] p-2 rounded-xs text-xs`, children: [(0, B.jsx)(`div`, { className: `font-semibold text-[#f2e7d5]`, children: e3.item }), (0, B.jsx)(`div`, { className: `text-[10px] text-[#8f806b] mt-0.5`, children: e3.desc })] }, t3)) })] })] });
  })()] })] })] }) });
}
var Rr = [{ id: `craft_potion_hp`, station: `alchemy`, result: { name: `Po\xE7\xE3o de Vitalidade`, kind: `potion_hp`, description: `Restaura 45 pontos de Vida instantaneamente.`, value: 35, power: 45, qty: 1 }, ingredients: [{ name: `Erva Carmesim`, qty: 2 }], goldCost: 0 }, { id: `craft_potion_mp`, station: `alchemy`, result: { name: `Elixir de Magicka`, kind: `potion_mp`, description: `Restaura 45 pontos de Mana arcana.`, value: 38, power: 45, qty: 1 }, ingredients: [{ name: `Flor de Luar`, qty: 2 }], goldCost: 0 }, { id: `craft_potion_greater_hp`, station: `alchemy`, result: { name: `Elixir Maior de Restaura\xE7\xE3o`, kind: `potion_hp`, description: `Po\xE7\xE3o alqu\xEDmica concentrada (+90 Vida).`, value: 78, power: 90, qty: 1 }, ingredients: [{ name: `Erva Carmesim`, qty: 2 }, { name: `Cogumelo Azul`, qty: 1 }], goldCost: 10 }, { id: `craft_potion_lily`, station: `alchemy`, result: { name: `Elixir Solar de L\xEDrio`, kind: `potion_hp`, description: `Infus\xE3o dourada de flores silvestres (+65 Vida).`, value: 54, power: 65, qty: 1 }, ingredients: [{ name: `L\xEDrio Dourado`, qty: 2 }, { name: `Erva Carmesim`, qty: 1 }], goldCost: 5 }, { id: `craft_potion_breath`, station: `alchemy`, result: { name: `Po\xE7\xE3o de F\xF4lego Aqu\xE1tico`, kind: `potion_breath`, description: `Permite mergulhar profundamente sem perder f\xF4lego por 60s.`, value: 60, power: 60, qty: 1 }, ingredients: [{ name: `Flor de Luar`, qty: 1 }, { name: `P\xE9rola Abissal`, qty: 1 }], goldCost: 5 }, { id: `craft_torch_oil`, station: `alchemy`, result: { name: `\xD3leo de Tocha`, kind: `torch`, description: `Recarrega 60% da chama da sua tocha.`, value: 20, power: 60, qty: 1 }, ingredients: [{ name: `Cogumelo Azul`, qty: 1 }], goldCost: 5 }, { id: `craft_forged_blade`, station: `forge`, result: { name: `Espada Temperada de Daggerford`, kind: `weapon`, weaponKind: `sword`, description: `Forjada com min\xE9rio das montanhas e t\xEAmpera dupla.`, value: 210, power: 24, qty: 1 }, ingredients: [{ name: `Min\xE9rio de Ferro`, qty: 3 }], goldCost: 35 }, { id: `craft_forged_axe`, station: `forge`, result: { name: `Machado de Batalha Forjado`, kind: `weapon`, weaponKind: `axe`, description: `Machado duplo de a\xE7o n\xF3rdico capaz de rachar escudos e armaduras.`, value: 225, power: 26, qty: 1 }, ingredients: [{ name: `Min\xE9rio de Ferro`, qty: 3 }], goldCost: 38 }, { id: `craft_forged_bow`, station: `forge`, result: { name: `Arco Composto de Ca\xE7ador`, kind: `weapon`, weaponKind: `bow`, description: `Arco laminado com hastes de ferro e madeira envergada para disparos letais.`, value: 205, power: 22, qty: 1 }, ingredients: [{ name: `Min\xE9rio de Ferro`, qty: 2 }, { name: `L\xEDrio Dourado`, qty: 1 }], goldCost: 30 }, { id: `craft_iron_helmet`, station: `forge`, result: { name: `Elmo de A\xE7o Forjado`, kind: `helmet`, helmetStyle: `knight_helm`, description: `Elmo de batalha com viseira refor\xE7ada contra golpes.`, value: 160, power: 6, qty: 1 }, ingredients: [{ name: `Min\xE9rio de Ferro`, qty: 2 }], goldCost: 25 }, { id: `craft_royal_helmet`, station: `forge`, result: { name: `Elmo Real da Ordem`, kind: `helmet`, helmetStyle: `royal_helm`, description: `Elmo cerimonial dourado com penacho escarlate e alta prote\xE7\xE3o.`, value: 265, power: 9, qty: 1 }, ingredients: [{ name: `Min\xE9rio de Ferro`, qty: 3 }, { name: `P\xE9rola Abissal`, qty: 1 }], goldCost: 50 }, { id: `craft_lockpick_bundle`, station: `forge`, result: { name: `Gazua de Ferro`, kind: `lockpick`, description: `Par de gazuas forjadas \xE0 m\xE3o.`, value: 18, power: 1, qty: 2 }, ingredients: [{ name: `Min\xE9rio de Ferro`, qty: 1 }], goldCost: 8 }, { id: `craft_repair_kit`, station: `forge`, result: { name: `Kit de Reparo do Ferreiro`, kind: `consumable`, description: `Conjunto de pedras de amolar, rebites de a\xE7o e \xF3leo de t\xEAmpera. Restaura 45 pontos de durabilidade de uma pe\xE7a de equipamento.`, value: 65, power: 45, qty: 1 }, ingredients: [{ name: `Min\xE9rio de Ferro`, qty: 2 }], goldCost: 15 }];
function zr(e2, t2) {
  return e2.inventory.filter((e3) => e3.name === t2).reduce((e3, t3) => e3 + t3.qty, 0);
}
function Br(e2, t2) {
  return e2.gold < t2.goldCost ? false : t2.ingredients.every((t3) => zr(e2, t3.name) >= t3.qty);
}
function Vr(e2, t2) {
  if (!Br(e2, t2)) return null;
  let n2 = e2.inventory.map((e3) => ({ ...e3 }));
  for (let e3 of t2.ingredients) {
    let t3 = e3.qty;
    for (let r3 of n2) if (r3.name === e3.name && t3 > 0) {
      let e4 = Math.min(r3.qty, t3);
      r3.qty -= e4, t3 -= e4;
    }
    n2 = n2.filter((e4) => e4.qty > 0);
  }
  let r2 = { ...t2.result, id: `crafted_${t2.id}_${Date.now()}` };
  return n2 = et(n2, r2), { ...e2, gold: e2.gold - t2.goldCost, inventory: n2 };
}
function Hr(e2) {
  let t2 = e2.durability ?? 100, n2 = e2.maxDurability ?? 100;
  if (t2 >= n2) return 0;
  let r2 = n2 - t2;
  return Math.max(1, Math.ceil(r2 * 0.45));
}
var Ur = [{ id: `enc_fire`, name: `Encanto \xCDgneo das Cinzas`, statBonus: `+6 Dano de Fogo`, description: `Imbui a l\xE2mina com fogo elemental que queima carne e ossos profanos.`, essenceName: `Cogumelo Azul`, goldCost: 65, bonusDamage: 6 }, { id: `enc_frost`, name: `Encanto Glacial das Montanhas`, statBonus: `+5 Dano de Gelo`, description: `Envolve o a\xE7o em geada eterna que reduz o vigor e retalha os inimigos.`, essenceName: `Flor de Luar`, goldCost: 60, bonusDamage: 5 }, { id: `enc_holy`, name: `B\xEAn\xE7\xE3o Sagrada da Vig\xEDlia`, statBonus: `+8 Dano Sagrado`, description: `Consagra a arma nos templos dos Divinos; causa dano letal a mortos-vivos.`, essenceName: `P\xE9rola Abissal`, goldCost: 75, bonusDamage: 8 }, { id: `enc_defense`, name: `T\xEAmpera de A\xE7o R\xFAnico`, statBonus: `+5 Armadura & +15 Vida`, description: `Fortalece placas e cotas de malha com encantamento de absor\xE7\xE3o r\xFAnica.`, essenceName: `Min\xE9rio de Ferro`, goldCost: 70, bonusArmor: 5, bonusMaxHp: 15 }, { id: `enc_mana`, name: `Selo Arcano dos Magos de Iliac`, statBonus: `+25 Magicka & +2 Regen/s`, description: `Sintoniza vestimentas e diademas com o fluxo et\xE9reo dos c\xE9us.`, essenceName: `L\xEDrio Dourado`, goldCost: 80, bonusMaxMp: 25, bonusRegen: 2 }];
function Wr({ player: e2, initialStation: t2 = `alchemy`, onCraft: n2, onRepairItem: r2, onEnchantItem: i2, onClose: a2 }) {
  let [o2, s2] = (0, C.useState)(t2), [c2, l2] = (0, C.useState)(`weapon`), u2 = Rr.filter((e3) => e3.station === o2), d2 = [`Erva Carmesim`, `Flor de Luar`, `L\xEDrio Dourado`, `Cogumelo Azul`, `Min\xE9rio de Ferro`, `P\xE9rola Abissal`], f2 = e2.inventory.filter((e3) => e3.name.includes(`Kit de Reparo`)).reduce((e3, t3) => e3 + t3.qty, 0), p2 = [{ slot: `weapon`, label: `Arma Equipada`, item: e2.equippedWeapon }, { slot: `armor`, label: `Armadura Equipada`, item: e2.equippedArmor }, { slot: `helmet`, label: `Elmo Equipado`, item: e2.equippedHelmet || null }, ...e2.inventory.filter((e3) => e3.kind === `weapon` || e3.kind === `armor` || e3.kind === `helmet`).map((e3) => ({ slot: e3.id, label: `Na Mochila`, item: e3 }))];
  return (0, B.jsx)(`div`, { className: `fixed inset-0 z-40 bg-black/80 flex items-center justify-center p-4`, children: (0, B.jsxs)(`div`, { className: `rpg-panel rounded-md max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden`, children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between px-5 py-3.5 border-b border-[#34291f] bg-[#14100d]`, children: [(0, B.jsxs)(`div`, { children: [(0, B.jsx)(`h2`, { className: `font-display text-lg font-semibold text-[#f2e7d5]`, children: o2 === `repair` ? `Oficina do Mestre Ferreiro \xB7 Reparos & Manuten\xE7\xE3o` : o2 === `enchant` ? `Altar do Encantador de Artefatos \xB7 B\xF4nus Arcanos` : `Oficina de Alquimia e Forja` }), (0, B.jsx)(`p`, { className: `text-xs text-[#8f806b]`, children: o2 === `repair` ? `Restaure a durabilidade de suas armas e armaduras gastando ouro ou usando Kits de Reparo.` : o2 === `enchant` ? `Gaste ouro e ess\xEAncias raras colhidas em Iliac para imbuir b\xF4nus passivos permanentes em seu equipamento.` : `Combine ervas das florestas, min\xE9rios das montanhas e p\xE9rolas do lago submerso.` })] }), (0, B.jsx)(`button`, { type: `button`, onClick: a2, className: `rpg-btn p-2 rounded-sm cursor-pointer`, "aria-label": `Fechar oficina`, children: (0, B.jsx)(Me, { className: `w-4 h-4` }) })] }), (0, B.jsxs)(`div`, { className: `flex flex-wrap items-center justify-between gap-3 px-5 py-2.5 border-b border-[#2b2219] bg-[#120f0c]`, children: [(0, B.jsxs)(`div`, { className: `flex flex-wrap gap-1.5`, children: [(0, B.jsxs)(`button`, { type: `button`, onClick: () => s2(`alchemy`), className: `px-3 py-1.5 text-xs rounded-sm flex items-center gap-1.5 cursor-pointer ${o2 === `alchemy` ? `bg-[#8c6228] text-[#fbf5ea]` : `bg-[#1a1510] text-[#b4a58d] hover:text-[#e6dccb]`}`, children: [(0, B.jsx)(F, { className: `w-3.5 h-3.5` }), (0, B.jsx)(`span`, { children: `Alquimia` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => s2(`forge`), className: `px-3 py-1.5 text-xs rounded-sm flex items-center gap-1.5 cursor-pointer ${o2 === `forge` ? `bg-[#8c6228] text-[#fbf5ea]` : `bg-[#1a1510] text-[#b4a58d] hover:text-[#e6dccb]`}`, children: [(0, B.jsx)(ae, { className: `w-3.5 h-3.5` }), (0, B.jsx)(`span`, { children: `Forja` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => s2(`repair`), className: `px-3 py-1.5 text-xs rounded-sm flex items-center gap-1.5 cursor-pointer ${o2 === `repair` ? `bg-[#8c6228] text-[#fbf5ea]` : `bg-[#1a1510] text-[#b4a58d] hover:text-[#e6dccb]`}`, children: [(0, B.jsx)(je, { className: `w-3.5 h-3.5 text-[#e8b968]` }), (0, B.jsx)(`span`, { children: `Ferraria (Reparos)` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => s2(`enchant`), className: `px-3 py-1.5 text-xs rounded-sm flex items-center gap-1.5 cursor-pointer ${o2 === `enchant` ? `bg-[#8c6228] text-[#fbf5ea]` : `bg-[#1a1510] text-[#b4a58d] hover:text-[#e6dccb]`}`, children: [(0, B.jsx)(Se, { className: `w-3.5 h-3.5 text-[#73a8e8]` }), (0, B.jsx)(`span`, { children: `Encantar Artefatos` })] })] }), (0, B.jsxs)(`div`, { className: `text-xs font-mono-tabular text-[#e8b968]`, children: [`Ouro: `, e2.gold, ` moedas`] })] }), (0, B.jsxs)(`div`, { className: `px-5 py-2.5 border-b border-[#241c15] bg-[#100d0b] flex flex-wrap items-center justify-between gap-3 text-xs font-mono-tabular`, children: [(0, B.jsx)(`div`, { className: `flex flex-wrap gap-3`, children: d2.map((t3) => (0, B.jsxs)(`div`, { className: `text-[#c7baa4]`, children: [(0, B.jsxs)(`span`, { className: `text-[#8f806b]`, children: [t3, `:`] }), ` `, (0, B.jsx)(`span`, { className: `text-[#f2e7d5] font-semibold`, children: zr(e2, t3) })] }, t3)) }), f2 > 0 && (0, B.jsxs)(`div`, { className: `text-[#73b87e] font-semibold`, children: [`Kits de Reparo: `, f2] })] }), (o2 === `alchemy` || o2 === `forge`) && (0, B.jsx)(`div`, { className: `p-5 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2 gap-3`, children: u2.map((t3) => {
    let r3 = Br(e2, t3);
    return (0, B.jsxs)(`div`, { className: `rpg-subpanel p-4 rounded-sm flex flex-col justify-between gap-3`, children: [(0, B.jsxs)(`div`, { children: [(0, B.jsxs)(`div`, { className: `font-display text-sm font-semibold text-[#f2e7d5]`, children: [t3.result.name, t3.result.qty > 1 ? ` (x${t3.result.qty})` : ``] }), (0, B.jsx)(`p`, { className: `text-xs text-[#a5967f] mt-1`, children: t3.result.description }), (0, B.jsxs)(`div`, { className: `mt-2.5 space-y-1 text-xs font-mono-tabular`, children: [t3.ingredients.map((t4) => {
      let n3 = zr(e2, t4.name), r4 = n3 >= t4.qty;
      return (0, B.jsxs)(`div`, { className: r4 ? `text-[#87c29b]` : `text-[#c98b82]`, children: [`\u2022 `, t4.name, `: `, n3, `/`, t4.qty] }, t4.name);
    }), t3.goldCost > 0 && (0, B.jsxs)(`div`, { className: e2.gold >= t3.goldCost ? `text-[#e8b968]` : `text-[#c98b82]`, children: [`\u2022 Taxa de preparo: `, t3.goldCost, ` moedas`] })] })] }), (0, B.jsx)(`button`, { type: `button`, disabled: !r3, onClick: () => n2(t3), className: `w-full py-2 text-xs font-semibold rounded-sm cursor-pointer ${r3 ? `rpg-btn-primary` : `bg-[#191512] text-[#665b4c] border border-[#2a2219] cursor-not-allowed`}`, children: o2 === `alchemy` ? `Preparar Po\xE7\xE3o` : `Forjar Item` })] }, t3.id);
  }) }), o2 === `repair` && (0, B.jsxs)(`div`, { className: `p-5 overflow-y-auto flex-1 flex flex-col gap-4`, children: [(0, B.jsxs)(`div`, { className: `bg-[#14100c] border border-[#34271c] p-3.5 rounded-sm flex items-center justify-between text-xs`, children: [(0, B.jsx)(`div`, { className: `text-[#dcd2be]`, children: `O Ferreiro da vila repara equipamentos gastos e danificados em combate. Armas e armaduras perdem durabilidade com o uso intenso e precisam de afia\xE7\xE3o e refor\xE7o nas juntas.` }), (0, B.jsxs)(`div`, { className: `shrink-0 ml-3 text-right font-mono-tabular`, children: [(0, B.jsx)(`span`, { className: `text-[#a5967f]`, children: `Kits de Reparo: ` }), (0, B.jsx)(`span`, { className: `text-[#f2e7d5] font-bold`, children: f2 })] })] }), (0, B.jsx)(`div`, { className: `space-y-3`, children: p2.map((t3) => {
    let n3 = t3.item;
    if (!n3) return (0, B.jsxs)(`div`, { className: `rpg-subpanel p-3.5 rounded-sm opacity-50 text-xs text-[#8f806b] italic`, children: [t3.label, `: Nenhum item equipado neste espa\xE7o.`] }, t3.slot);
    let i3 = n3.durability ?? 100, a3 = n3.maxDurability ?? 100, o3 = Math.max(0, Math.min(100, i3 / a3 * 100)), s3 = Hr(n3), c3 = i3 < a3;
    return (0, B.jsxs)(`div`, { className: `rpg-subpanel p-4 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4`, children: [(0, B.jsxs)(`div`, { className: `flex-1`, children: [(0, B.jsxs)(`div`, { className: `flex items-center gap-2`, children: [(0, B.jsx)(`span`, { className: `font-display text-sm font-semibold text-[#f2e7d5]`, children: n3.name }), (0, B.jsxs)(`span`, { className: `text-[10px] text-[#b59767] uppercase font-mono-tabular`, children: [`(`, t3.label, `)`] })] }), (0, B.jsx)(`p`, { className: `text-xs text-[#a5967f] mt-0.5`, children: n3.description }), (0, B.jsxs)(`div`, { className: `mt-3`, children: [(0, B.jsxs)(`div`, { className: `flex justify-between text-xs font-mono-tabular mb-1`, children: [(0, B.jsx)(`span`, { className: `text-[#a5967f]`, children: `Durabilidade:` }), (0, B.jsxs)(`span`, { className: o3 > 50 ? `text-[#73b87e]` : o3 > 20 ? `text-[#e8b968]` : `text-[#e07b72] font-bold`, children: [Math.round(i3), ` / `, a3, ` (`, Math.round(o3), `%)`] })] }), (0, B.jsx)(`div`, { className: `h-2 bg-[#0c0907] rounded-xs border border-[#33261a] overflow-hidden`, children: (0, B.jsx)(`div`, { className: `h-full transition-all duration-200 ${o3 > 50 ? `bg-[#5c8a6f]` : o3 > 20 ? `bg-[#b58133]` : `bg-[#b9382c]`}`, style: { width: `${o3}%` } }) })] })] }), (0, B.jsxs)(`div`, { className: `flex sm:flex-col gap-2 shrink-0`, children: [(0, B.jsx)(`button`, { type: `button`, disabled: !c3 || e2.gold < s3, onClick: () => r2?.(t3.slot, false), className: `px-3 py-2 text-xs rounded-sm font-semibold cursor-pointer ${c3 && e2.gold >= s3 ? `rpg-btn-primary` : `bg-[#191512] text-[#665b4c] border border-[#2a2219] cursor-not-allowed`}`, children: c3 ? `Consertar (${s3} ouro)` : `\xCDntegro (100%)` }), f2 > 0 && c3 && (0, B.jsx)(`button`, { type: `button`, onClick: () => r2?.(t3.slot, true), className: `px-3 py-1.5 text-[11px] rounded-sm bg-[#1e2a1f] border border-[#456b50] text-[#9de0a8] hover:bg-[#283d2a] cursor-pointer`, children: `Usar Kit (+45 durab.)` })] })] }, t3.slot);
  }) })] }), o2 === `enchant` && (0, B.jsxs)(`div`, { className: `p-5 overflow-y-auto flex-1 flex flex-col gap-4`, children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between border-b border-[#2b2219] pb-3`, children: [(0, B.jsx)(`div`, { className: `text-xs text-[#a5967f]`, children: `Selecione o equipamento a ser aprimorado com b\xEAn\xE7\xE3os m\xE1gicas:` }), (0, B.jsxs)(`div`, { className: `flex gap-2`, children: [(0, B.jsxs)(`button`, { type: `button`, onClick: () => l2(`weapon`), className: `px-3 py-1 text-xs rounded-sm cursor-pointer ${c2 === `weapon` ? `bg-[#8c6228] text-[#fbf5ea]` : `bg-[#1a1510] text-[#b4a58d]`}`, children: [`Arma (`, e2.equippedWeapon.name, `)`] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => l2(`armor`), className: `px-3 py-1 text-xs rounded-sm cursor-pointer ${c2 === `armor` ? `bg-[#8c6228] text-[#fbf5ea]` : `bg-[#1a1510] text-[#b4a58d]`}`, children: [`Armadura (`, e2.equippedArmor.name, `)`] })] })] }), (0, B.jsx)(`div`, { className: `grid grid-cols-1 md:grid-cols-2 gap-3`, children: Ur.map((t3) => {
    let n3 = c2 === `weapon` ? e2.equippedWeapon : e2.equippedArmor, r3 = zr(e2, t3.essenceName) >= 1, a3 = e2.gold >= t3.goldCost, o3 = r3 && a3, s3 = n3.enchantments?.some((e3) => e3.id === t3.id);
    return (0, B.jsxs)(`div`, { className: `rpg-subpanel p-4 rounded-sm flex flex-col justify-between gap-3 border-[#3b2b1d]`, children: [(0, B.jsxs)(`div`, { children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between`, children: [(0, B.jsx)(`span`, { className: `font-display text-sm font-semibold text-[#f2e7d5]`, children: t3.name }), (0, B.jsx)(`span`, { className: `text-xs font-mono-tabular font-bold text-[#e8b968]`, children: t3.statBonus })] }), (0, B.jsx)(`p`, { className: `text-xs text-[#a5967f] mt-1`, children: t3.description }), (0, B.jsxs)(`div`, { className: `mt-3 space-y-1 text-xs font-mono-tabular`, children: [(0, B.jsxs)(`div`, { className: r3 ? `text-[#87c29b]` : `text-[#c98b82]`, children: [`\u2022 Ess\xEAncia: 1x `, t3.essenceName, ` (`, zr(e2, t3.essenceName), ` dispon\xEDvel)`] }), (0, B.jsxs)(`div`, { className: a3 ? `text-[#e8b968]` : `text-[#c98b82]`, children: [`\u2022 Custo: `, t3.goldCost, ` moedas de ouro`] })] })] }), (0, B.jsx)(`button`, { type: `button`, disabled: !o3 || s3, onClick: () => i2?.(c2, t3), className: `w-full py-2 text-xs font-semibold rounded-sm cursor-pointer ${s3 ? `bg-[#141d16] text-[#73b87e] border border-[#2b422e] cursor-default` : o3 ? `rpg-btn-primary` : `bg-[#191512] text-[#665b4c] border border-[#2a2219] cursor-not-allowed`}`, children: s3 ? `\u2713 J\xE1 Imbu\xEDdo` : o3 ? `Encantar ${c2 === `weapon` ? `Arma` : `Armadura`}` : `Reagentes ou Ouro Insuficientes` })] }, t3.id);
  }) })] })] }) });
}
var U = new class {
  constructor() {
    this.ctx = null, this.muted = false;
  }
  ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx && typeof window < `u`) {
      let e2 = window.AudioContext || window.webkitAudioContext;
      e2 && (this.ctx = new e2());
    }
    return this.ctx && this.ctx.state === `suspended` && this.ctx.resume().catch(() => {
    }), this.ctx;
  }
  playTone(e2, t2, n2, r2 = `triangle`, i2 = 0.08) {
    let a2 = this.ensureCtx();
    if (!a2) return;
    let o2 = a2.currentTime, s2 = a2.createOscillator(), c2 = a2.createGain();
    s2.type = r2, s2.frequency.setValueAtTime(e2, o2), s2.frequency.exponentialRampToValueAtTime(Math.max(20, t2), o2 + n2), c2.gain.setValueAtTime(i2, o2), c2.gain.exponentialRampToValueAtTime(1e-3, o2 + n2), s2.connect(c2), c2.connect(a2.destination), s2.start(o2), s2.stop(o2 + n2);
  }
  playStep(e2 = false) {
    this.playTone(e2 ? 85 : 115, 55, 0.06, `sine`, e2 ? 0.02 : 0.045);
  }
  playSwing(e2 = false) {
  }
  playBow(e2 = false) {
    this.playTone(e2 ? 310 : 390, e2 ? 140 : 190, e2 ? 0.19 : 0.13, `triangle`, 0.08), setTimeout(() => this.playTone(680, 260, 0.09, `sine`, 0.045), 35);
  }
  playSheathe(e2) {
    this.playTone(e2 ? 420 : 580, e2 ? 640 : 280, 0.12, `triangle`, 0.055);
  }
  playHit() {
  }
  playBlock() {
    this.playTone(620, 410, 0.16, `triangle`, 0.09);
  }
  playHurt() {
    this.playTone(140, 62, 0.19, `sawtooth`, 0.1);
  }
  playCast() {
    this.playTone(320, 740, 0.25, `sine`, 0.08);
  }
  playDoor() {
    this.playTone(125, 82, 0.26, `triangle`, 0.07);
  }
  playSecret() {
    this.playTone(92, 62, 0.45, `sawtooth`, 0.07);
  }
  playPickup() {
    this.playTone(480, 720, 0.11, `sine`, 0.06);
  }
  playChime() {
    this.playTone(523, 659, 0.16, `sine`, 0.07), setTimeout(() => this.playTone(659, 784, 0.22, `sine`, 0.07), 90);
  }
  playUiClick() {
    this.playTone(410, 310, 0.045, `triangle`, 0.035);
  }
}(), Gr = { nobre: `Nobre / Formal`, ladino: `Ladino / Pragm\xE1tico`, erudito: `Erudito / Anal\xEDtico`, fanatico: `Zelote / Dogm\xE1tico`, mercenario: `Mercen\xE1rio / Realista` };
function Kr({ atlas: e2, npc: t2, player: n2, quests: r2, onClose: i2, onUpdatePlayer: a2, onUpdateQuests: o2, onRevealSecretOnMap: s2, onOpenCraftStation: c2, onLog: l2 }) {
  let [u2, d2] = (0, C.useState)(`talk`), [f2, p2] = (0, C.useState)(`etiquette`), [m2, h2] = (0, C.useState)(t2.memory.metCount === 0 ? t2.greeting : t2.disposition < 30 ? `Voc\xEA de novo? Fale o que quer e mantenha dist\xE2ncia da minha bolsa.` : `Bom v\xEA-lo inteiro nestas pedras. Em que posso ajudar desta vez?`), [g2, _2] = (0, C.useState)(`TALK`), [v2, y2] = (0, C.useState)(t2.memory.lastReaction), [, b2] = (0, C.useState)(0), x2 = rt(t2, n2), S2 = nt(x2), w2 = r2.find((e3) => e3.id === t2.questId), T2 = !w2 || w2.status !== `active` ? false : w2.kind === `relic` ? n2.inventory.some((e3) => e3.questId === w2.id) : w2.progress >= w2.goal, E2 = () => {
    U.playUiClick();
    let e3 = it(t2, n2, f2);
    h2(e3.npcReply), _2(e3.anim), y2(e3.detailLog), t2.memory.lastReaction = e3.detailLog, l2(`${t2.name}: ${e3.detailLog}`, e3.becameHostile ? `danger` : `dialogue`), a2((t3) => {
      let n3 = { ...t3.skills };
      return f2 === `etiquette` && e3.success ? n3.etiquette = Math.min(99, n3.etiquette + 1) : f2 === `streetwise` && e3.success && (n3.streetwise = Math.min(99, n3.streetwise + 1)), { ...t3, skills: n3 };
    }), e3.becameHostile && (U.playHurt(), setTimeout(i2, 900)), b2((e4) => e4 + 1);
  }, D2 = () => {
    n2.gold < 25 ? y2(`Ouro insuficiente para oferecer suborno (25 moedas).`) : (U.playPickup(), t2.disposition = Math.min(100, t2.disposition + 12), t2.memory.bribed = true, a2((e3) => ({ ...e3, gold: e3.gold - 25 })), _2(`CHEER`), h2(t2.temperament === `nobre` ? `Hmm... aceitarei esta "contribui\xE7\xE3o" para a vig\xEDlia. Prossiga.` : `Agora sim estamos falando a mesma l\xEDngua, camarada! O que deseja?`), y2(`Presente de 25 moedas \xB7 Disposi\xE7\xE3o +12`), l2(`Voc\xEA ofereceu 25 moedas a ${t2.name}.`, `dialogue`), b2((e3) => e3 + 1));
  }, O2 = () => {
    U.playUiClick(), x2 < 28 ? (_2(`SHOUT`), h2(`N\xE3o compartilho informa\xE7\xF5es com quem n\xE3o confio.`)) : (_2(`TALK`), h2(t2.rumor));
  }, k2 = () => {
    U.playUiClick(), x2 < 62 ? (_2(`IDLE`), h2(`Segredos reais n\xE3o s\xE3o entregues a estranhos. Conquiste minha confian\xE7a primeiro (Disposi\xE7\xE3o atual: ${x2}/62 necess\xE1ria).`), y2(`Requer Disposi\xE7\xE3o 62+ (atual ${x2})`)) : (_2(`TALK`), h2(t2.secretHint), t2.secretTarget && !t2.memory.secretShared && (t2.memory.secretShared = true, s2(t2.secretTarget.x, t2.secretTarget.y, t2.secretTarget.label), U.playChime(), y2(`Localiza\xE7\xE3o marcada em seu Mapa do Mundo.`), l2(`${t2.name} revelou a localiza\xE7\xE3o: ${t2.secretTarget.label}.`, `quest`)), b2((e3) => e3 + 1));
  }, A2 = () => {
    w2 && (t2.memory.questOffered ? T2 ? (U.playChime(), _2(`CHEER`), t2.disposition = Math.min(100, t2.disposition + 18), o2((e3) => e3.map((e4) => e4.id === w2.id ? { ...e4, status: `completed` } : e4)), a2((e3) => {
      let n3 = e3.inventory.filter((e4) => e4.questId !== w2.id);
      w2.rewardItem && (n3 = et(n3, w2.rewardItem));
      let r3 = { ...e3.factionRep, [t2.faction]: (e3.factionRep[t2.faction] || 0) + 12 }, i3 = e3.xp + w2.rewardXp, a3 = e3.level, o3 = e3.xpNext, s3 = e3.maxHp, c3 = e3.maxMp;
      for (; i3 >= o3; ) i3 -= o3, a3 += 1, o3 = Math.round(o3 * 1.35), s3 += 15, c3 += 10;
      return { ...e3, gold: e3.gold + w2.rewardGold, xp: i3, level: a3, xpNext: o3, maxHp: s3, hp: Math.min(s3, e3.hp + 15), maxMp: c3, mp: Math.min(c3, e3.mp + 10), factionRep: r3, inventory: n3 };
    }), h2(`Trabalho impec\xE1vel! Tome suas ${w2.rewardGold} moedas de ouro${w2.rewardItem ? ` e ${w2.rewardItem.name}` : ``}. A ${Xe[t2.faction]} honra seus aliados.`), y2(`Miss\xE3o conclu\xEDda \xB7 +${w2.rewardGold} ouro \xB7 +${w2.rewardXp} XP`), l2(`Miss\xE3o "${w2.title}" conclu\xEDda! +${w2.rewardGold} ouro.`, `quest`), b2((e3) => e3 + 1)) : (_2(`TALK`), h2(`Ainda aguardando: ${st(w2, n2)}.`)) : (U.playChime(), t2.memory.questOffered = true, _2(`TALK`), h2(`${w2.description} Se cumprir o acordo, pagarei ${w2.rewardGold} moedas de ouro e minha fac\xE7\xE3o lembrar\xE1 de voc\xEA.`), l2(`Novo contrato aceito: ${w2.title}`, `quest`), b2((e3) => e3 + 1)));
  }, M2 = (e3) => {
    let r3 = at(e3.value, n2, t2);
    if (n2.gold < r3) {
      y2(`Ouro insuficiente para esta compra.`);
      return;
    }
    U.playPickup();
    let i3 = { ...e3, qty: 1 };
    e3.qty > 1 ? --e3.qty : t2.shopItems = t2.shopItems.filter((t3) => t3.id !== e3.id), a2((e4) => ({ ...e4, gold: e4.gold - r3, skills: { ...e4.skills, mercantile: Math.min(99, e4.skills.mercantile + +(Math.random() < 0.35)) }, inventory: et(e4.inventory, i3) })), _2(`CHEER`), h2(`Neg\xF3cio fechado! Cuide bem de ${e3.name}.`), y2(`Comprou ${e3.name} por ${r3} moedas.`), l2(`Comprou ${e3.name} por ${r3} moedas.`, `loot`), b2((e4) => e4 + 1);
  }, ee2 = (e3) => {
    if (e3.kind === `relic`) {
      y2(`Rel\xEDquias de miss\xE3o n\xE3o podem ser vendidas.`);
      return;
    }
    let r3 = ot(e3.value, n2, t2);
    U.playPickup(), a2((t3) => {
      let n3 = [];
      for (let r4 of t3.inventory) r4.id === e3.id ? r4.qty > 1 && n3.push({ ...r4, qty: r4.qty - 1 }) : n3.push(r4);
      return { ...t3, gold: t3.gold + r3, inventory: n3 };
    }), _2(`TALK`), y2(`Vendeu ${e3.name} por ${r3} moedas.`), b2((e4) => e4 + 1);
  };
  return (0, B.jsx)(`div`, { className: `fixed inset-0 z-40 bg-black/75 flex items-center justify-center p-4`, children: (0, B.jsxs)(`div`, { className: `rpg-panel rounded-md max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden`, children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between px-5 py-3.5 border-b border-[#34291f] bg-[#14100d]`, children: [(0, B.jsxs)(`div`, { children: [(0, B.jsx)(`h2`, { className: `font-display text-lg font-semibold text-[#f2e7d5]`, children: t2.name }), (0, B.jsxs)(`div`, { className: `text-xs text-[#a5967f] flex flex-wrap items-center gap-2`, children: [(0, B.jsx)(`span`, { children: t2.title }), (0, B.jsx)(`span`, { "aria-hidden": `true`, children: `\xB7` }), (0, B.jsx)(`span`, { children: Xe[t2.faction] }), (0, B.jsx)(`span`, { "aria-hidden": `true`, children: `\xB7` }), (0, B.jsx)(`span`, { children: Gr[t2.temperament] })] })] }), (0, B.jsx)(`button`, { type: `button`, onClick: i2, className: `rpg-btn p-2 rounded-sm cursor-pointer`, "aria-label": `Encerrar di\xE1logo`, children: (0, B.jsx)(Me, { className: `w-4 h-4` }) })] }), (0, B.jsxs)(`div`, { className: `grid grid-cols-1 md:grid-cols-12 flex-1 overflow-y-auto`, children: [(0, B.jsxs)(`div`, { className: `md:col-span-4 border-b md:border-b-0 md:border-r border-[#2d231a] p-4 flex flex-col gap-4 bg-[#120f0c]`, children: [(0, B.jsxs)(`div`, { className: `rpg-subpanel rounded-sm py-3 flex flex-col items-center`, children: [(0, B.jsx)(Pr, { atlas: e2, anim: g2, spriteKind: t2.spriteKind, palette: t2.palette, playerLook: t2.playerLook, width: 136, height: 152 }), (0, B.jsxs)(`div`, { className: `mt-2 text-xs font-mono-tabular flex items-center gap-2`, children: [(0, B.jsx)(`span`, { className: `text-[#8f806b]`, children: `Disposi\xE7\xE3o:` }), (0, B.jsxs)(`span`, { className: `font-semibold ${S2.colorClass}`, children: [S2.label, ` (`, x2, `/100)`] })] }), (0, B.jsx)(`div`, { className: `w-40 h-1.5 bg-[#1c1611] rounded-xs mt-1.5 overflow-hidden`, children: (0, B.jsx)(`div`, { className: `h-full bg-[#d4a359] transition-all duration-200`, style: { width: `${x2}%` } }) })] }), (0, B.jsxs)(`div`, { className: `flex flex-col gap-2`, children: [(0, B.jsx)(`div`, { className: `text-xs font-display text-[#b59767]`, children: `Abordagem de Persuas\xE3o` }), (0, B.jsxs)(`div`, { className: `grid grid-cols-3 gap-1.5`, children: [(0, B.jsx)(`button`, { type: `button`, onClick: () => p2(`etiquette`), className: `py-1.5 px-2 text-xs rounded-sm border cursor-pointer ${f2 === `etiquette` ? `bg-[#8c6228] border-[#c5954b] text-[#fbf5ea]` : `bg-[#1a1510] border-[#32271d] text-[#b4a58d]`}`, children: `Cortesia` }), (0, B.jsx)(`button`, { type: `button`, onClick: () => p2(`streetwise`), className: `py-1.5 px-2 text-xs rounded-sm border cursor-pointer ${f2 === `streetwise` ? `bg-[#8c6228] border-[#c5954b] text-[#fbf5ea]` : `bg-[#1a1510] border-[#32271d] text-[#b4a58d]`}`, children: `G\xEDria` }), (0, B.jsx)(`button`, { type: `button`, onClick: () => p2(`intimidate`), className: `py-1.5 px-2 text-xs rounded-sm border cursor-pointer ${f2 === `intimidate` ? `bg-[#7d2e27] border-[#c7564a] text-[#fbf5ea]` : `bg-[#1a1510] border-[#32271d] text-[#b4a58d]`}`, children: `Intimidar` })] }), (0, B.jsxs)(`div`, { className: `flex gap-2 mt-1`, children: [(0, B.jsx)(`button`, { type: `button`, onClick: E2, className: `rpg-btn-primary flex-1 py-2 px-3 text-xs rounded-sm cursor-pointer`, children: `Persuadir` }), (0, B.jsxs)(`button`, { type: `button`, onClick: D2, className: `rpg-btn py-2 px-3 text-xs rounded-sm flex items-center gap-1.5 cursor-pointer`, title: `Oferecer 25 moedas`, children: [(0, B.jsx)(j, { className: `w-3.5 h-3.5 text-[#e8b968]` }), (0, B.jsx)(`span`, { children: `25` })] })] }), (0, B.jsxs)(`div`, { className: `text-[11px] text-[#8f806b] font-mono-tabular`, children: [`Etiqueta `, n2.skills.etiquette, ` \xB7 G\xEDria `, n2.skills.streetwise, ` \xB7 Mercantil `, n2.skills.mercantile] })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    U.playSwing(true), t2.hostile = true, t2.disposition = 0, a2((e3) => ({ ...e3, factionRep: { ...e3.factionRep, [t2.faction]: (e3.factionRep[t2.faction] || 0) - 20 } })), l2(`Voc\xEA desafiou ${t2.name} para combate mortal!`, `danger`), i2();
  }, className: `mt-auto rpg-btn py-2 px-3 text-xs rounded-sm text-[#e07b72] border-[#592b27] hover:border-[#a8433a] flex items-center justify-center gap-2 cursor-pointer`, children: [(0, B.jsx)(ve, { className: `w-3.5 h-3.5` }), (0, B.jsx)(`span`, { children: `Desafiar para Combate` })] })] }), (0, B.jsxs)(`div`, { className: `md:col-span-8 p-5 flex flex-col gap-4`, children: [(0, B.jsxs)(`div`, { className: `rpg-subpanel rounded-sm p-4 min-h-[104px] flex flex-col justify-between gap-2`, children: [(0, B.jsxs)(`p`, { className: `text-sm md:text-base text-[#f2e7d5] leading-relaxed italic`, children: [`\u201C`, m2, `\u201D`] }), v2 && (0, B.jsx)(`div`, { className: `text-xs font-mono-tabular text-[#d4a359] pt-2 border-t border-[#261d15]`, children: v2 })] }), (0, B.jsxs)(`div`, { className: `flex items-center justify-between border-b border-[#2e241b] pb-2`, children: [(0, B.jsxs)(`div`, { className: `flex gap-1.5`, children: [(0, B.jsx)(`button`, { type: `button`, onClick: () => d2(`talk`), className: `px-3 py-1.5 text-xs rounded-sm whitespace-nowrap cursor-pointer ${u2 === `talk` ? `bg-[#8c6228] text-[#fbf5ea]` : `bg-[#1a1510] text-[#b4a58d] hover:text-[#e6dccb]`}`, children: `T\xF3picos e Contrato` }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => d2(`trade`), className: `px-3 py-1.5 text-xs rounded-sm whitespace-nowrap cursor-pointer ${u2 === `trade` ? `bg-[#8c6228] text-[#fbf5ea]` : `bg-[#1a1510] text-[#b4a58d] hover:text-[#e6dccb]`}`, children: [`Com\xE9rcio (`, t2.shopItems.length, `)`] }), (0, B.jsx)(`button`, { type: `button`, onClick: () => d2(`train`), className: `px-3 py-1.5 text-xs rounded-sm whitespace-nowrap cursor-pointer ${u2 === `train` ? `bg-[#8c6228] text-[#fbf5ea]` : `bg-[#1a1510] text-[#b4a58d] hover:text-[#e6dccb]`}`, children: `Treinamento` })] }), (0, B.jsxs)(`div`, { className: `text-xs font-mono-tabular text-[#e8b968]`, children: [`Seu Ouro: `, n2.gold] })] }), u2 === `talk` && (0, B.jsxs)(`div`, { className: `flex flex-col gap-2.5`, children: [(0, B.jsx)(`button`, { type: `button`, onClick: O2, className: `rpg-btn text-left px-4 py-2.5 rounded-sm text-sm cursor-pointer`, children: `Perguntar sobre rumores e perigos deste andar` }), (0, B.jsxs)(`button`, { type: `button`, onClick: k2, className: `rpg-btn text-left px-4 py-2.5 rounded-sm text-sm flex items-center justify-between cursor-pointer`, children: [(0, B.jsx)(`span`, { children: `Pedir segredos e passagens ocultas` }), (0, B.jsx)(`span`, { className: `text-xs font-mono-tabular text-[#b59767]`, children: t2.memory.secretShared ? `Revelado` : `Req. Disp. 62+` })] }), t2.isPriest && (0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    let e3 = x2 >= 75 ? 0 : 15;
    n2.gold < e3 ? y2(`A b\xEAn\xE7\xE3o do templo requer ${e3} moedas de doa\xE7\xE3o.`) : (U.playChime(), a2((t3) => ({ ...t3, gold: t3.gold - e3, hp: t3.maxHp, mp: t3.maxMp, stamina: t3.maxStamina, skills: { ...t3.skills, restoration: Math.min(99, t3.skills.restoration + 1) } })), _2(`CHEER`), h2(`Que a luz dos Oito Divinos restaure seu corpo, mente e vigor. Siga em paz.`), y2(e3 === 0 ? `B\xEAn\xE7\xE3o gratuita! Vida, Magicka e Vigor restaurados (+1 Restaura\xE7\xE3o).` : `Doa\xE7\xE3o de ${e3} moedas \xB7 Vida, Magicka e Vigor restaurados (+1 Restaura\xE7\xE3o).`), l2(`${t2.name} concedeu a B\xEAn\xE7\xE3o & Cura do Templo.`, `quest`), b2((e4) => e4 + 1));
  }, className: `rpg-btn text-left px-4 py-2.5 rounded-sm text-sm flex items-center justify-between border-[#4f7a5a] hover:border-[#73b87e] cursor-pointer`, children: [(0, B.jsx)(`span`, { className: `text-[#9de0a8]`, children: `B\xEAn\xE7\xE3o & Cura do Templo` }), (0, B.jsx)(`span`, { className: `text-xs font-mono-tabular text-[#e8b968]`, children: x2 >= 75 ? `Gr\xE1tis` : `15 moedas` })] }), (t2.isBlacksmith || t2.name.toLowerCase().includes(`ferreiro`)) && c2 && (0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    U.playUiClick(), c2(`repair`);
  }, className: `rpg-btn text-left px-4 py-2.5 rounded-sm text-sm flex items-center justify-between border-[#8c6228] hover:border-[#d4a359] cursor-pointer`, children: [(0, B.jsx)(`span`, { className: `text-[#f0cf6e]`, children: `Ferraria: Reparar & Temperar Equipamentos` }), (0, B.jsx)(`span`, { className: `text-xs font-mono-tabular text-[#b59767]`, children: `Ouro / Kits` })] }), (t2.isEnchanter || t2.name.toLowerCase().includes(`encantador`)) && c2 && (0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    U.playUiClick(), c2(`enchant`);
  }, className: `rpg-btn text-left px-4 py-2.5 rounded-sm text-sm flex items-center justify-between border-[#3b5e8c] hover:border-[#73a8e8] cursor-pointer`, children: [(0, B.jsx)(`span`, { className: `text-[#9cc2e3]`, children: `Altar Arcano: Encantar Artefatos` }), (0, B.jsx)(`span`, { className: `text-xs font-mono-tabular text-[#8ab5d9]`, children: `Ess\xEAncias` })] }), w2 && w2.status !== `completed` && (0, B.jsxs)(`button`, { type: `button`, onClick: A2, className: `text-left px-4 py-3 rounded-sm border cursor-pointer transition-colors ${T2 ? `bg-[#2b2213] border-[#d4a359] text-[#fbf5ea]` : `bg-[#1a1510] border-[#3d3024] hover:border-[#8f6b39]`}`, children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between gap-2`, children: [(0, B.jsxs)(`span`, { className: `font-display text-sm font-semibold flex items-center gap-2`, children: [(0, B.jsx)(_e, { className: `w-4 h-4 text-[#d4a359]` }), t2.memory.questOffered ? T2 ? `Entregar Contrato: ${w2.title}` : `Progresso: ${w2.title}` : `Contrato: ${w2.title}`] }), (0, B.jsxs)(`span`, { className: `text-xs font-mono-tabular text-[#e8b968]`, children: [`+`, w2.rewardGold, ` ouro`] })] }), (0, B.jsx)(`p`, { className: `text-xs text-[#a89a84] mt-1`, children: t2.memory.questOffered ? st(w2, n2) : w2.description })] }), (!w2 || w2.status === `completed`) && (0, B.jsxs)(`div`, { className: `text-xs text-[#8f806b] px-2 py-2`, children: [`Nenhum contrato pendente com `, t2.name, `.`] })] }), u2 === `trade` && (0, B.jsxs)(`div`, { className: `grid grid-cols-1 sm:grid-cols-2 gap-4`, children: [(0, B.jsxs)(`div`, { children: [(0, B.jsx)(`div`, { className: `text-xs font-display text-[#b59767] mb-2`, children: `Mercadorias \xE0 Venda` }), (0, B.jsxs)(`div`, { className: `flex flex-col gap-1.5 max-h-56 overflow-y-auto pr-1`, children: [t2.shopItems.length === 0 && (0, B.jsx)(`div`, { className: `text-xs text-[#8f806b]`, children: `Estoque esgotado.` }), t2.shopItems.map((e3) => {
    let r3 = at(e3.value, n2, t2);
    return (0, B.jsxs)(`div`, { className: `rpg-subpanel p-2.5 rounded-sm flex items-center justify-between gap-2`, children: [(0, B.jsxs)(`div`, { className: `min-w-0`, children: [(0, B.jsxs)(`div`, { className: `text-xs font-medium text-[#f2e7d5] truncate`, children: [e3.name, ` `, e3.qty > 1 ? `(x${e3.qty})` : ``] }), (0, B.jsx)(`div`, { className: `text-[11px] text-[#8f806b] truncate`, children: e3.description })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => M2(e3), disabled: n2.gold < r3, className: `rpg-btn px-2.5 py-1 text-xs font-mono-tabular shrink-0 cursor-pointer disabled:opacity-40`, children: [r3, `o`] })] }, e3.id);
  })] })] }), (0, B.jsxs)(`div`, { children: [(0, B.jsx)(`div`, { className: `text-xs font-display text-[#b59767] mb-2`, children: `Vender da Mochila` }), (0, B.jsxs)(`div`, { className: `flex flex-col gap-1.5 max-h-56 overflow-y-auto pr-1`, children: [n2.inventory.length === 0 && (0, B.jsx)(`div`, { className: `text-xs text-[#8f806b]`, children: `Mochila vazia.` }), n2.inventory.map((e3) => {
    let r3 = ot(e3.value, n2, t2);
    return (0, B.jsxs)(`div`, { className: `rpg-subpanel p-2.5 rounded-sm flex items-center justify-between gap-2`, children: [(0, B.jsxs)(`div`, { className: `min-w-0`, children: [(0, B.jsxs)(`div`, { className: `text-xs font-medium text-[#e6dccb] truncate`, children: [e3.name, ` `, e3.qty > 1 ? `(x${e3.qty})` : ``] }), (0, B.jsxs)(`div`, { className: `text-[11px] text-[#8f806b]`, children: [`Poder `, e3.power] })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => ee2(e3), disabled: e3.kind === `relic`, className: `rpg-btn px-2.5 py-1 text-xs font-mono-tabular shrink-0 cursor-pointer disabled:opacity-40`, children: [`+`, r3, `o`] })] }, e3.id);
  })] })] })] }), u2 === `train` && (0, B.jsxs)(`div`, { className: `rpg-subpanel p-4 rounded-sm flex flex-col gap-3`, children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between`, children: [(0, B.jsxs)(`div`, { children: [(0, B.jsxs)(`div`, { className: `font-display text-sm text-[#f2e7d5]`, children: [`Treinar `, tt[t2.trainSkill]] }), (0, B.jsxs)(`p`, { className: `text-xs text-[#a5967f] mt-1`, children: [t2.name, ` pode instru\xED-lo pessoalmente (+4 pontos permanentes).`] })] }), (0, B.jsx)(Se, { className: `w-5 h-5 text-[#d4a359] shrink-0` })] }), (0, B.jsxs)(`div`, { className: `flex items-center justify-between pt-2 border-t border-[#281f17]`, children: [(0, B.jsxs)(`span`, { className: `text-xs font-mono-tabular text-[#b59767]`, children: [`Atual: `, n2.skills[t2.trainSkill], ` \xB7 Custo: `, t2.trainCost, ` moedas`] }), (0, B.jsx)(`button`, { type: `button`, onClick: () => {
    if (x2 < 38) {
      _2(`SHOUT`), h2(`N\xE3o ensino t\xE9cnicas a quem me trata com hostilidade.`);
      return;
    }
    if (n2.gold < t2.trainCost) {
      y2(`Treino custa ${t2.trainCost} moedas de ouro.`);
      return;
    }
    U.playChime();
    let e3 = t2.trainSkill;
    a2((n3) => ({ ...n3, gold: n3.gold - t2.trainCost, skills: { ...n3.skills, [e3]: Math.min(99, n3.skills[e3] + 4) } })), t2.trainCost += 25, _2(`CHEER`), h2(`Excelente postura! Seu dom\xEDnio em ${tt[e3]} evoluiu visivelmente.`), y2(`${tt[e3]} +4`), l2(`Treinou ${tt[e3]} (+4) com ${t2.name}.`, `quest`), b2((e4) => e4 + 1);
  }, disabled: n2.gold < t2.trainCost, className: `rpg-btn-primary px-4 py-2 text-xs rounded-sm cursor-pointer disabled:opacity-40`, children: `Treinar Agora` })] })] })] })] })] }) });
}
function qr({ item: e2 }) {
  switch (e2.kind) {
    case `weapon`:
      return (0, B.jsx)(we, { className: `w-4 h-4 text-[#e8b968]` });
    case `armor`:
      return (0, B.jsx)(ye, { className: `w-4 h-4 text-[#9cc2e3]` });
    case `helmet`:
      return (0, B.jsx)(se, { className: `w-4 h-4 text-[#d4a359]` });
    case `amulet`:
      return (0, B.jsx)(ie, { className: `w-4 h-4 text-[#b784f5]` });
    case `potion_hp`:
      return (0, B.jsx)(F, { className: `w-4 h-4 text-[#e06358]` });
    case `potion_mp`:
      return (0, B.jsx)(F, { className: `w-4 h-4 text-[#6ba8e5]` });
    case `potion_breath`:
      return (0, B.jsx)(F, { className: `w-4 h-4 text-[#64d2ff]` });
    case `lockpick`:
      return (0, B.jsx)(L, { className: `w-4 h-4 text-[#b59767]` });
    case `relic`:
      return (0, B.jsx)(Se, { className: `w-4 h-4 text-[#f0cf6e]` });
    default:
      return (0, B.jsx)(M, { className: `w-4 h-4 text-[#87c29b]` });
  }
}
function Jr({ atlas: e2, player: t2, onUseOrEquipItem: n2, onUnequipSlot: r2, onToggleWeaponDrawn: i2, onClose: a2 }) {
  let [o2, s2] = (0, C.useState)(`front`), [c2, l2] = (0, C.useState)(`all`), [u2, d2] = (0, C.useState)(null), f2 = nn(t2), p2 = t2.equippedArmor.power + (t2.equippedHelmet?.power ?? 0), m2 = t2.inventory.filter((e3) => c2 === `all` ? true : c2 === `gear` ? e3.kind === `weapon` || e3.kind === `armor` || e3.kind === `helmet` || e3.kind === `amulet` : c2 === `potions` ? e3.kind === `potion_hp` || e3.kind === `potion_mp` || e3.kind === `potion_breath` || e3.kind === `torch` || e3.kind === `repair_kit` || e3.kind === `consumable` : e3.kind === `reagent` || e3.kind === `lockpick` || e3.kind === `relic`);
  return (0, B.jsx)(`div`, { className: `fixed inset-0 z-40 bg-black/80 flex items-center justify-center p-3 sm:p-4`, children: (0, B.jsxs)(`div`, { className: `rpg-panel rounded-md max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden`, children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between px-4 sm:px-5 py-3 border-b border-[#34291f] bg-[#14100d]`, children: [(0, B.jsxs)(`div`, { className: `flex items-center gap-2.5 min-w-0`, children: [(0, B.jsx)(O, { className: `w-5 h-5 text-[#d4a359] shrink-0` }), (0, B.jsxs)(`h2`, { className: `font-display text-base sm:text-lg font-semibold text-[#f2e7d5] truncate`, children: [`Mochila e Equipamentos \xB7 `, t2.name] })] }), (0, B.jsxs)(`div`, { className: `flex items-center gap-3 shrink-0`, children: [(0, B.jsxs)(`span`, { className: `text-xs font-mono-tabular font-semibold text-[#f0cf6e]`, children: [`Ouro: `, t2.gold] }), (0, B.jsx)(`button`, { type: `button`, onClick: a2, className: `rpg-btn p-1.5 rounded-sm cursor-pointer`, "aria-label": `Fechar mochila`, children: (0, B.jsx)(Me, { className: `w-4 h-4` }) })] })] }), (0, B.jsxs)(`div`, { className: `p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 overflow-y-auto flex-1`, children: [(0, B.jsxs)(`div`, { className: `lg:col-span-5 rpg-subpanel rounded-sm p-3.5 flex flex-col gap-3`, children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between border-b border-[#292017] pb-2`, children: [(0, B.jsx)(`span`, { className: `font-display text-xs text-[#b59767]`, children: `Equipamento em Uso` }), (0, B.jsxs)(`span`, { className: `text-[11px] font-mono-tabular text-[#c7baa4]`, children: [`Ataque `, t2.equippedWeapon.power, ` \xB7 Defesa `, p2] })] }), (0, B.jsxs)(`div`, { className: `grid grid-cols-12 gap-2 items-stretch`, children: [(0, B.jsxs)(`div`, { className: `col-span-4 flex flex-col gap-1.5`, children: [(0, B.jsxs)(`div`, { role: `button`, tabIndex: 0, onClick: () => d2({ title: t2.equippedHelmet?.name || `Sem Capacete`, detail: t2.equippedHelmet?.description || `Nenhum elmo equipado no momento.` }), onKeyDown: (e3) => {
    e3.key === `Enter` && d2({ title: t2.equippedHelmet?.name || `Sem Capacete`, detail: t2.equippedHelmet?.description || `Nenhum elmo equipado no momento.` });
  }, className: `bg-[#16120e] border border-[#4d3d2c] hover:border-[#8f6b39] rounded-sm p-1.5 flex flex-col gap-1 cursor-pointer transition-colors`, children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between gap-1`, children: [(0, B.jsxs)(`span`, { className: `text-[9px] font-mono-tabular text-[#8f806b] flex items-center gap-1`, children: [(0, B.jsx)(se, { className: `w-3 h-3 text-[#d4a359]` }), `Elmo`] }), t2.equippedHelmet && (0, B.jsx)(`button`, { type: `button`, onClick: (e3) => {
    e3.stopPropagation(), r2(`helmet`);
  }, className: `text-[9px] text-[#e07b72] hover:underline cursor-pointer`, children: `Tirar` })] }), (0, B.jsx)(`div`, { className: `text-[11px] text-[#f2e7d5] truncate font-medium`, children: t2.equippedHelmet?.name || `Vazio` }), t2.equippedHelmet && (0, B.jsxs)(`div`, { className: `text-[9px] font-mono-tabular text-[#9ec7a7]`, children: [`Durab. `, Math.round(t2.equippedHelmet.durability ?? 100), `%`] })] }), (0, B.jsxs)(`div`, { role: `button`, tabIndex: 0, onClick: () => d2({ title: t2.equippedArmor.name, detail: `${t2.equippedArmor.description} (Defesa +${t2.equippedArmor.power} \xB7 Durabilidade ${Math.round(t2.equippedArmor.durability ?? 100)}%)` }), onKeyDown: (e3) => {
    e3.key === `Enter` && d2({ title: t2.equippedArmor.name, detail: `${t2.equippedArmor.description} (Defesa +${t2.equippedArmor.power} \xB7 Durabilidade ${Math.round(t2.equippedArmor.durability ?? 100)}%)` });
  }, className: `bg-[#16120e] border border-[#4d3d2c] hover:border-[#8f6b39] rounded-sm p-1.5 flex flex-col gap-1 cursor-pointer transition-colors`, children: [(0, B.jsxs)(`span`, { className: `text-[9px] font-mono-tabular text-[#8f806b] flex items-center gap-1`, children: [(0, B.jsx)(ye, { className: `w-3 h-3 text-[#9cc2e3]` }), `Armadura`] }), (0, B.jsx)(`div`, { className: `text-[11px] text-[#f2e7d5] truncate font-medium`, children: t2.equippedArmor.name }), (0, B.jsxs)(`div`, { className: `text-[9px] font-mono-tabular text-[#9ec7a7]`, children: [`Durab. `, Math.round(t2.equippedArmor.durability ?? 100), `%`] })] }), (0, B.jsxs)(`div`, { role: `button`, tabIndex: 0, onClick: () => d2({ title: `Manoplas / Luvas`, detail: `Espa\xE7o reservado para equipamentos de m\xE3os em futuras atualiza\xE7\xF5es.` }), onKeyDown: (e3) => {
    e3.key === `Enter` && d2({ title: `Manoplas / Luvas`, detail: `Espa\xE7o reservado para equipamentos de m\xE3os em futuras atualiza\xE7\xF5es.` });
  }, className: `bg-[#110e0b] border border-dashed border-[#34291f] hover:border-[#5c4832] rounded-sm p-1.5 flex flex-col gap-0.5 cursor-pointer transition-colors`, children: [(0, B.jsxs)(`span`, { className: `text-[9px] font-mono-tabular text-[#706250] flex items-center gap-1`, children: [(0, B.jsx)(oe, { className: `w-3 h-3` }), `Luvas`] }), (0, B.jsx)(`div`, { className: `text-[10px] text-[#6d5f4e] truncate`, children: `Espa\xE7o livre` })] }), (0, B.jsxs)(`div`, { role: `button`, tabIndex: 0, onClick: () => d2({ title: `Botas`, detail: `Espa\xE7o reservado para cal\xE7ados e grevas em futuras atualiza\xE7\xF5es.` }), onKeyDown: (e3) => {
    e3.key === `Enter` && d2({ title: `Botas`, detail: `Espa\xE7o reservado para cal\xE7ados e grevas em futuras atualiza\xE7\xF5es.` });
  }, className: `bg-[#110e0b] border border-dashed border-[#34291f] hover:border-[#5c4832] rounded-sm p-1.5 flex flex-col gap-0.5 cursor-pointer transition-colors`, children: [(0, B.jsxs)(`span`, { className: `text-[9px] font-mono-tabular text-[#706250] flex items-center gap-1`, children: [(0, B.jsx)(re, { className: `w-3 h-3` }), `Botas`] }), (0, B.jsx)(`div`, { className: `text-[10px] text-[#6d5f4e] truncate`, children: `Espa\xE7o livre` })] })] }), (0, B.jsxs)(`div`, { className: `col-span-4 bg-[#0d0a08] border border-[#34291f] rounded-sm p-2 flex flex-col items-center justify-between gap-2`, children: [(0, B.jsx)(`div`, { className: `text-[10px] font-display text-[#b59767] text-center truncate w-full`, children: t2.className }), (0, B.jsx)(Pr, { atlas: e2, anim: t2.anim, playerLook: f2, view: o2, width: 102, height: 122 }), (0, B.jsx)(`div`, { className: `flex items-center gap-1`, children: [`front`, `back`, `side`].map((e3) => (0, B.jsx)(`button`, { type: `button`, onClick: () => s2(e3), className: `px-1.5 py-0.5 text-[10px] rounded-xs border cursor-pointer ${o2 === e3 ? `bg-[#8c6228] border-[#c5954b] text-[#fbf5ea]` : `bg-[#17130f] border-[#32281e] text-[#b4a58d]`}`, children: e3 === `front` ? `F` : e3 === `back` ? `C` : `L` }, e3)) })] }), (0, B.jsxs)(`div`, { className: `col-span-4 flex flex-col gap-1.5`, children: [(0, B.jsxs)(`div`, { role: `button`, tabIndex: 0, onClick: () => d2({ title: t2.equippedWeapon.name, detail: `${t2.equippedWeapon.description} (Poder +${t2.equippedWeapon.power})` }), onKeyDown: (e3) => {
    e3.key === `Enter` && d2({ title: t2.equippedWeapon.name, detail: `${t2.equippedWeapon.description} (Poder +${t2.equippedWeapon.power})` });
  }, className: `bg-[#16120e] border border-[#c5954b]/70 hover:border-[#f0cf6e] rounded-sm p-1.5 flex flex-col gap-1 cursor-pointer transition-colors`, children: [(0, B.jsxs)(`span`, { className: `text-[9px] font-mono-tabular text-[#d4a359] flex items-center gap-1`, children: [(0, B.jsx)(we, { className: `w-3 h-3` }), `Arma`] }), (0, B.jsx)(`div`, { className: `text-[11px] text-[#f2e7d5] truncate font-medium`, children: t2.equippedWeapon.name }), (0, B.jsxs)(`div`, { className: `text-[9px] font-mono-tabular text-[#9ec7a7]`, children: [`Durab. `, Math.round(t2.equippedWeapon.durability ?? 100), `%`] })] }), (0, B.jsxs)(`div`, { role: `button`, tabIndex: 0, onClick: () => d2({ title: t2.equippedAmulet?.name || `Sem Amuleto`, detail: t2.equippedAmulet?.description || `Nenhum amuleto equipado no momento.` }), onKeyDown: (e3) => {
    e3.key === `Enter` && d2({ title: t2.equippedAmulet?.name || `Sem Amuleto`, detail: t2.equippedAmulet?.description || `Nenhum amuleto equipado no momento.` });
  }, className: `bg-[#16120e] border border-[#4d3d2c] hover:border-[#8f6b39] rounded-sm p-1.5 flex flex-col gap-1 cursor-pointer transition-colors`, children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between gap-1`, children: [(0, B.jsxs)(`span`, { className: `text-[9px] font-mono-tabular text-[#8f806b] flex items-center gap-1`, children: [(0, B.jsx)(ie, { className: `w-3 h-3 text-[#b784f5]` }), `Amuleto`] }), t2.equippedAmulet && (0, B.jsx)(`button`, { type: `button`, onClick: (e3) => {
    e3.stopPropagation(), r2(`amulet`);
  }, className: `text-[9px] text-[#e07b72] hover:underline cursor-pointer`, children: `Tirar` })] }), (0, B.jsx)(`div`, { className: `text-[11px] text-[#f2e7d5] truncate font-medium`, children: t2.equippedAmulet?.name || `Vazio` })] }), (0, B.jsxs)(`div`, { role: `button`, tabIndex: 0, onClick: () => d2({ title: `M\xE3o Secund\xE1ria / Escudo`, detail: `Espa\xE7o reservado para escudos e grim\xF3rios em futuras atualiza\xE7\xF5es.` }), onKeyDown: (e3) => {
    e3.key === `Enter` && d2({ title: `M\xE3o Secund\xE1ria / Escudo`, detail: `Espa\xE7o reservado para escudos e grim\xF3rios em futuras atualiza\xE7\xF5es.` });
  }, className: `bg-[#110e0b] border border-dashed border-[#34291f] hover:border-[#5c4832] rounded-sm p-1.5 flex flex-col gap-0.5 cursor-pointer transition-colors`, children: [(0, B.jsxs)(`span`, { className: `text-[9px] font-mono-tabular text-[#706250] flex items-center gap-1`, children: [(0, B.jsx)(ye, { className: `w-3 h-3` }), `Secund\xE1ria`] }), (0, B.jsx)(`div`, { className: `text-[10px] text-[#6d5f4e] truncate`, children: `Espa\xE7o livre` })] }), (0, B.jsxs)(`div`, { role: `button`, tabIndex: 0, onClick: () => d2({ title: `Manto / Capa`, detail: `Espa\xE7o reservado para capas de fac\xE7\xE3o e mantos em futuras atualiza\xE7\xF5es.` }), onKeyDown: (e3) => {
    e3.key === `Enter` && d2({ title: `Manto / Capa`, detail: `Espa\xE7o reservado para capas de fac\xE7\xE3o e mantos em futuras atualiza\xE7\xF5es.` });
  }, className: `bg-[#110e0b] border border-dashed border-[#34291f] hover:border-[#5c4832] rounded-sm p-1.5 flex flex-col gap-0.5 cursor-pointer transition-colors`, children: [(0, B.jsxs)(`span`, { className: `text-[9px] font-mono-tabular text-[#706250] flex items-center gap-1`, children: [(0, B.jsx)(ce, { className: `w-3 h-3` }), `Manto`] }), (0, B.jsx)(`div`, { className: `text-[10px] text-[#6d5f4e] truncate`, children: `Espa\xE7o livre` })] })] })] }), (0, B.jsx)(`button`, { type: `button`, onClick: i2, className: `rpg-btn w-full py-1.5 px-3 text-xs rounded-sm cursor-pointer`, children: t2.weaponDrawn ? `Guardar Arma nas Costas [X]` : `Empunhar Arma [X]` }), (0, B.jsxs)(`div`, { className: `bg-[#0e0b09] border border-[#292017] rounded-sm p-2.5 text-xs min-h-[54px]`, children: [(0, B.jsx)(`div`, { className: `font-semibold text-[#e8b968]`, children: u2 ? u2.title : t2.equippedWeapon.name }), (0, B.jsx)(`div`, { className: `text-[#a5967f] text-[11px] mt-0.5`, children: u2 ? u2.detail : `Clique em qualquer espa\xE7o equipado acima para inspecionar seus detalhes.` })] })] }), (0, B.jsxs)(`div`, { className: `lg:col-span-7 flex flex-col gap-3 min-h-0`, children: [(0, B.jsx)(`div`, { className: `flex flex-wrap items-center justify-between gap-2 border-b border-[#292017] pb-2`, children: (0, B.jsx)(`div`, { className: `flex flex-wrap gap-1.5`, children: [[`all`, `Todos (${t2.inventory.length})`], [`gear`, `Equipamentos`], [`potions`, `Po\xE7\xF5es e Tochas`], [`resources`, `Recursos e Chaves`]].map(([e3, t3]) => (0, B.jsx)(`button`, { type: `button`, onClick: () => l2(e3), className: `px-2.5 py-1 text-xs rounded-sm cursor-pointer transition-colors ${c2 === e3 ? `bg-[#8c6228] text-[#fbf5ea]` : `bg-[#1a1510] text-[#b4a58d] hover:text-[#f2e7d5]`}`, children: t3 }, e3)) }) }), (0, B.jsxs)(`div`, { className: `grid grid-cols-1 sm:grid-cols-2 gap-2.5 overflow-y-auto pr-1 max-h-[54vh]`, children: [m2.length === 0 && (0, B.jsx)(`div`, { className: `sm:col-span-2 text-sm text-[#8f806b] py-6 text-center rpg-subpanel rounded-sm`, children: `Nenhum item encontrado nesta categoria.` }), m2.map((e3) => {
    let t3 = e3.kind === `potion_hp` || e3.kind === `potion_mp` || e3.kind === `potion_breath` || e3.kind === `torch` || e3.kind === `repair_kit` || e3.kind === `consumable` || e3.kind === `weapon` || e3.kind === `armor` || e3.kind === `helmet` || e3.kind === `amulet`, r3 = e3.kind === `weapon` || e3.kind === `armor` || e3.kind === `helmet` || e3.kind === `amulet`, i3 = e3.kind === `weapon` || e3.kind === `armor` || e3.kind === `helmet`;
    return (0, B.jsxs)(`div`, { className: `rpg-subpanel p-3 rounded-sm flex items-center justify-between gap-2.5 hover:border-[#4d3d2c] transition-colors`, children: [(0, B.jsxs)(`div`, { className: `flex items-start gap-2.5 min-w-0`, children: [(0, B.jsx)(`div`, { className: `w-8 h-8 rounded-sm bg-[#16120e] border border-[#34291f] flex items-center justify-center shrink-0 mt-0.5`, children: (0, B.jsx)(qr, { item: e3 }) }), (0, B.jsxs)(`div`, { className: `min-w-0`, children: [(0, B.jsxs)(`div`, { className: `text-xs font-semibold text-[#f2e7d5] truncate`, children: [e3.name, ` `, e3.qty > 1 ? `x${e3.qty}` : ``] }), (0, B.jsx)(`div`, { className: `text-[11px] text-[#a5967f] line-clamp-2 mt-0.5`, children: e3.description }), (0, B.jsxs)(`div`, { className: `text-[10px] font-mono-tabular text-[#b59767] mt-1`, children: [`Poder `, e3.power, ` \xB7 `, e3.value, `o`, i3 ? ` \xB7 Durab. ${Math.round(e3.durability ?? 100)}%` : ``] })] })] }), t3 && (0, B.jsx)(`button`, { type: `button`, onClick: () => n2(e3), className: `rpg-btn px-2.5 py-1.5 text-[11px] rounded-sm shrink-0 cursor-pointer`, children: r3 ? `Equipar` : `Usar` })] }, e3.id);
  })] })] })] })] }) });
}
var Yr = 44, Xr = 0.16;
function Zr({ touchMoveRef: e2, touchBlockRef: t2, hudPlayer: n2, contextPrompt: r2, onQuickAttack: i2, onHeavyAttack: a2, onUseClassSkill: o2, onUsePotion: s2, onJump: c2, onToggleSneakOrDive: l2, onToggleWeapon: u2, onRest: d2, onInteract: f2 }) {
  let p2 = Ye(n2.classId), m2 = (0, C.useRef)(null), h2 = (0, C.useRef)({ x: 0, y: 0 }), [g2, _2] = (0, C.useState)({ x: 0, y: 0 }), [v2, y2] = (0, C.useState)(false), b2 = (t3, n3) => {
    let r3 = t3 - h2.current.x, i3 = n3 - h2.current.y, a3 = Math.min(Yr, Math.hypot(r3, i3)), o3 = Math.atan2(i3, r3), s3 = Math.cos(o3) * a3, c3 = Math.sin(o3) * a3;
    _2({ x: s3, y: c3 });
    let l3 = a3 / Yr;
    if (l3 < Xr) e2.current.forward = 0, e2.current.strafe = 0;
    else {
      let t4 = (l3 - Xr) / 0.84;
      e2.current.forward = -Math.sin(o3) * t4, e2.current.strafe = Math.cos(o3) * t4;
    }
  }, x2 = () => {
    m2.current = null, y2(false), _2({ x: 0, y: 0 }), e2.current.forward = 0, e2.current.strafe = 0;
  }, S2 = (e3) => {
    if (e3.stopPropagation(), m2.current !== null) return;
    let t3 = e3.currentTarget.getBoundingClientRect();
    h2.current = { x: t3.left + t3.width / 2, y: t3.top + t3.height / 2 }, m2.current = e3.pointerId, y2(true);
    try {
      e3.currentTarget.setPointerCapture?.(e3.pointerId);
    } catch {
    }
    b2(e3.clientX, e3.clientY);
  }, w2 = (e3) => {
    e3.stopPropagation(), m2.current === e3.pointerId && b2(e3.clientX, e3.clientY);
  }, T2 = (e3) => {
    if (e3.stopPropagation(), m2.current === e3.pointerId) {
      try {
        e3.currentTarget.hasPointerCapture?.(e3.pointerId) && e3.currentTarget.releasePointerCapture(e3.pointerId);
      } catch {
      }
      x2();
    }
  };
  return (0, B.jsx)(`div`, { className: `pointer-events-none absolute inset-0 z-20 flex flex-col justify-end p-2 sm:p-3 select-none touch-none`, children: (0, B.jsxs)(`div`, { className: `flex items-end justify-between gap-2`, children: [(0, B.jsxs)(`div`, { className: `flex flex-col items-start gap-2`, children: [(0, B.jsxs)(`div`, { className: `pointer-events-auto flex items-center gap-1`, onPointerDown: (e3) => e3.stopPropagation(), children: [(0, B.jsxs)(`button`, { type: `button`, onClick: l2, className: `rpg-btn px-2 py-1.5 rounded-sm text-[11px] flex items-center gap-1 bg-[#17130f]/88 active:scale-95 ${n2.inWater ? n2.diving ? `border-[#5ca3d6] text-[#9ecff2]` : `border-[#4a85ad]` : n2.sneaking ? `border-[#73b87e] text-[#9de0a8]` : ``}`, title: n2.inWater ? `Mergulhar / Subir` : `Modo Furtivo`, children: [n2.inWater ? (0, B.jsx)(ke, { className: `w-3.5 h-3.5 text-[#5ca3d6]` }) : (0, B.jsx)(P, { className: `w-3.5 h-3.5 text-[#b59767]` }), (0, B.jsx)(`span`, { className: `hidden sm:inline`, children: n2.inWater ? n2.diving ? `Subir` : `Mergulho` : `Furtivo` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: u2, className: `rpg-btn px-2 py-1.5 rounded-sm text-[11px] flex items-center gap-1 bg-[#17130f]/88 active:scale-95 ${n2.weaponDrawn ? `` : `border-[#d4a359] text-[#e8b968]`}`, title: n2.weaponDrawn ? `Guardar Arma` : `Sacar Arma`, children: [(0, B.jsx)(we, { className: `w-3.5 h-3.5 text-[#d4a359]` }), (0, B.jsx)(`span`, { children: n2.weaponDrawn ? `Guardar` : `Sacar` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: d2, className: `rpg-btn px-2 py-1.5 rounded-sm text-[11px] flex items-center gap-1 bg-[#17130f]/88 active:scale-95`, title: `Descansar / Acampar 4h`, children: [(0, B.jsx)(pe, { className: `w-3.5 h-3.5 text-[#9cc2e3]` }), (0, B.jsx)(`span`, { className: `hidden sm:inline`, children: `Descansar` })] })] }), (0, B.jsxs)(`div`, { role: `application`, "aria-label": `Joystick de movimento`, onPointerDown: S2, onPointerMove: w2, onPointerUp: T2, onPointerCancel: T2, className: `pointer-events-auto relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 flex items-center justify-center touch-none transition-colors ${v2 ? `border-[#d4a359] bg-[#1a140e]/75` : `border-[#5c4832]/85 bg-[#130f0c]/60`}`, children: [(0, B.jsx)(`div`, { className: `pointer-events-none absolute inset-3 rounded-full border border-[#3c3024]/60` }), (0, B.jsx)(`div`, { className: `pointer-events-none absolute w-0.5 h-4 top-1.5 bg-[#8f7653]/50` }), (0, B.jsx)(`div`, { className: `pointer-events-none absolute w-0.5 h-4 bottom-1.5 bg-[#8f7653]/50` }), (0, B.jsx)(`div`, { className: `pointer-events-none absolute h-0.5 w-4 left-1.5 bg-[#8f7653]/50` }), (0, B.jsx)(`div`, { className: `pointer-events-none absolute h-0.5 w-4 right-1.5 bg-[#8f7653]/50` }), (0, B.jsx)(`div`, { className: `pointer-events-none w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 shadow-lg transition-transform duration-75 flex items-center justify-center ${v2 ? `border-[#f0cf6e] bg-[#8c6228]/90 scale-105` : `border-[#a37d47] bg-[#2a2016]/90`}`, style: { transform: `translate3d(${g2.x}px, ${g2.y}px, 0)` }, children: (0, B.jsx)(`div`, { className: `w-2.5 h-2.5 rounded-full bg-[#e6dccb]/75` }) })] }), (0, B.jsx)(`span`, { className: `text-[10px] text-[#b59767]/85 bg-[#0e0c0a]/70 px-1.5 py-0.5 rounded-xs hidden sm:inline`, children: `Arraste a tela para olhar` })] }), (0, B.jsxs)(`div`, { className: `pointer-events-auto flex flex-col items-end gap-1.5`, onPointerDown: (e3) => e3.stopPropagation(), children: [(0, B.jsxs)(`div`, { className: `flex items-center gap-1 sm:gap-1.5`, children: [p2.map((e3) => (0, B.jsxs)(`button`, { type: `button`, onClick: () => o2(e3.slotIndex), className: `rpg-btn w-9 h-9 sm:w-10 sm:h-10 rounded-sm bg-[#17130f]/88 flex flex-col items-center justify-center active:scale-95`, title: `${e3.name} (${e3.cost} ${e3.resource === `mp` ? `MP` : `Vig`})`, children: [(0, B.jsx)(In, { icon: e3.icon, className: `w-4 h-4 ${e3.colorClass}` }), (0, B.jsx)(`span`, { className: `text-[8px] font-mono-tabular leading-none mt-0.5 ${e3.resource === `mp` ? `text-[#8ab5d9]` : `text-[#87c29b]`}`, children: e3.cost })] }, e3.id)), (0, B.jsxs)(`button`, { type: `button`, onClick: s2, className: `rpg-btn w-9 h-9 sm:w-10 sm:h-10 rounded-sm bg-[#17130f]/88 flex flex-col items-center justify-center active:scale-95 border-[#6e3a32]`, title: `Po\xE7\xE3o de Vitalidade`, children: [(0, B.jsx)(`span`, { className: `text-[11px] font-bold text-[#e27268] leading-none`, children: `HP` }), (0, B.jsx)(`span`, { className: `text-[8px] text-[#c99690] leading-none mt-0.5`, children: `Po\xE7\xE3o` })] })] }), (0, B.jsxs)(`div`, { className: `flex items-end gap-1.5 sm:gap-2`, children: [(0, B.jsxs)(`div`, { className: `flex flex-col gap-1.5`, children: [(0, B.jsxs)(`button`, { type: `button`, onClick: f2, className: `px-2.5 h-9 rounded-sm text-[11px] font-display font-semibold flex items-center justify-center gap-1 active:scale-95 transition-all ${r2 ? `rpg-btn-primary border-[#f0cf6e] shadow-[0_0_12px_rgba(212,163,89,0.45)]` : `rpg-btn bg-[#17130f]/85`}`, title: `Interagir [E]`, children: [(0, B.jsx)(oe, { className: `w-3.5 h-3.5` }), (0, B.jsx)(`span`, { children: `A\xE7\xE3o` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: c2, className: `rpg-btn h-9 px-2.5 rounded-sm bg-[#17130f]/85 text-[11px] flex items-center justify-center gap-1 active:scale-95`, title: `Pular`, children: [(0, B.jsx)(E, { className: `w-3.5 h-3.5 text-[#d4a359]` }), (0, B.jsx)(`span`, { children: `Pular` })] })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: a2, className: `rpg-btn w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#2a1513]/90 border-[#7d352d] flex flex-col items-center justify-center active:scale-95`, title: `Golpe Pesado`, children: [(0, B.jsx)(we, { className: `w-4 h-4 text-[#e06358]` }), (0, B.jsx)(`span`, { className: `text-[9px] text-[#f2d0cc] leading-none mt-0.5`, children: `Forte` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: i2, className: `rpg-btn-primary w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-[#e8b968] flex flex-col items-center justify-center shadow-lg active:scale-95`, title: `Golpe R\xE1pido`, children: [(0, B.jsx)(we, { className: `w-5 h-5 text-[#fbf5ea]` }), (0, B.jsx)(`span`, { className: `text-[10px] font-display font-semibold text-[#fbf5ea] leading-none mt-0.5`, children: `Atacar` })] })] })] })] }) });
}
var Qr = `cronicas_iliac_accounts_v1`, $r = [{ id: `kaelen-default`, name: `Aventureiro`, classId: `knight`, className: `Warrior`, level: 1, gold: 90, appearance: { gender: `homem`, race: `humano`, hairStyle: `curto`, hairColor: `castanho`, skinTone: `claro`, eyeColor: `castanho`, portraitId: 1 }, createdAt: Date.now() - 36e5, lastPlayedAt: Date.now() - 18e5 }, { id: `lyra-default`, name: `Aventureiro`, classId: `knight`, className: `Warrior`, level: 1, gold: 90, appearance: { gender: `mulher`, race: `elfo`, hairStyle: `longo`, hairColor: `castanho`, skinTone: `claro`, eyeColor: `castanho`, portraitId: 86 }, createdAt: Date.now() - 72e5, lastPlayedAt: Date.now() - 36e5 }];
function ei({ atlas: e2, onStart: t2 }) {
  let [n2, r2] = (0, C.useState)(`SELECT_ACCOUNT`), [i2, a2] = (0, C.useState)([]), [o2, s2] = (0, C.useState)(`Aventureiro`), [c2, l2] = (0, C.useState)(`knight`), [u2, d2] = (0, C.useState)(`homem`), [f2, p2] = (0, C.useState)(`humano`), [m2, h2] = (0, C.useState)(`curto`), [g2, _2] = (0, C.useState)(`castanho`), [v2, y2] = (0, C.useState)(`castanho`), [b2, x2] = (0, C.useState)(`claro`);
  (0, C.useEffect)(() => {
    try {
      let e3 = localStorage.getItem(Qr);
      if (e3) {
        let t3 = JSON.parse(e3);
        if (Array.isArray(t3) && t3.length > 0) {
          a2(t3);
          return;
        }
      }
      a2($r), localStorage.setItem(Qr, JSON.stringify($r));
    } catch {
      a2($r);
    }
  }, []);
  let S2 = (e3) => {
    a2(e3);
    try {
      localStorage.setItem(Qr, JSON.stringify(e3));
    } catch (e4) {
      console.warn(`Falha ao salvar contas:`, e4);
    }
  }, w2 = (e3, t3) => {
    t3.stopPropagation();
    let n3 = i2.filter((t4) => t4.id !== e3);
    S2(n3);
  }, T2 = (e3) => {
    let n3 = i2.map((t3) => t3.id === e3.id ? { ...t3, lastPlayedAt: Date.now() } : t3);
    S2(n3), t2(e3.name, e3.classId, e3.appearance);
  }, E2 = () => {
    let e3 = Qe.find((e4) => e4.id === c2) || Qe[0], n3 = { gender: u2, race: f2, hairStyle: m2, hairColor: g2, skinTone: b2, eyeColor: v2 }, r3 = { id: `hero-${Date.now()}-${Math.floor(Math.random() * 1e3)}`, name: o2.trim() || `Aventureiro`, classId: c2, className: e3.name, level: 1, gold: e3.startingGold, appearance: n3, createdAt: Date.now(), lastPlayedAt: Date.now() }, a3 = [r3, ...i2];
    S2(a3), t2(r3.name, r3.classId, n3);
  }, D2 = { gender: u2, race: f2, hairStyle: m2, hairColor: g2, skinTone: b2, eyeColor: v2 }, O2 = Qe.find((e3) => e3.id === c2) || Qe[0], k2 = { classId: c2, weaponKind: $t(O2.startingWeapon), weaponDrawn: true, helmetStyle: null, armorStyle: en(O2.startingArmor, c2), blocking: false, sneaking: false, appearance: D2 }, j2 = (e3) => {
    p2(e3), e3 === `dark_elf` ? (x2(`dark_elf`), y2(`carmesim`), _2(`prateado`)) : e3 === `elfo` ? (x2(`elfico`), _2(`loiro`), y2(`azul`)) : (x2(`claro`), _2(`castanho`), y2(`castanho`));
  }, M2 = (e3) => {
    d2(e3), (m2 === `rapado` || m2 === `moicano`) && h2(`curto`);
  };
  return n2 === `SELECT_ACCOUNT` ? (0, B.jsx)(`div`, { className: `min-h-screen w-full bg-[#0d0a08] text-[#e6dccb] flex flex-col p-4 md:p-8 select-none`, children: (0, B.jsxs)(`div`, { className: `max-w-4xl w-full mx-auto flex-1 flex flex-col justify-between`, children: [(0, B.jsxs)(`div`, { className: `text-center pt-4 pb-8`, children: [(0, B.jsx)(`p`, { className: `text-xs tracking-widest text-[#a88a5b] uppercase mb-1`, children: `` }), (0, B.jsx)(`h1`, { className: `font-display text-2xl md:text-4xl font-bold tracking-wide text-[#f2e7d5] mb-2`, children: `CR\xD4NICAS DE ILIAC \u2014 SELECIONAR CONTA` }), (0, B.jsx)(`p`, { className: `text-xs md:text-sm text-[#9e8f7a] max-w-lg mx-auto`, children: `Escolha um her\xF3i para continuar a expedi\xE7\xE3o, ou crie um novo aventureiro.` })] }), (0, B.jsx)(`div`, { className: `flex-1 flex flex-col justify-center`, children: i2.length === 0 ? (0, B.jsx)(`div`, { className: `text-center py-12 text-[#8c7b68] text-sm`, children: `Nenhum her\xF3i salvo. Clique abaixo para forjar seu primeiro aventureiro!` }) : (0, B.jsx)(`div`, { className: `grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl w-full mx-auto`, children: i2.map((e3) => {
    let t3 = `${e3.appearance.gender === `mulher` ? `Mulher` : `Homem`} \xB7 ${e3.appearance.race === `dark_elf` ? `Dark Elfo` : e3.appearance.race === `elfo` ? `Elfo` : `Humano`} \xB7 ${e3.appearance.hairColor} \xB7 olhos ${e3.appearance.eyeColor || `castanho`}`;
    return (0, B.jsxs)(`div`, { onClick: () => T2(e3), className: `group bg-[#16120e] hover:bg-[#1f1914] border border-[#3e3124] hover:border-[#c5954b] rounded-md p-3.5 flex items-center justify-between gap-3 shadow-[0_6px_18px_rgba(0,0,0,0.6)] cursor-pointer transition-all`, children: [(0, B.jsxs)(`div`, { className: `relative shrink-0 w-14 h-16 sm:w-16 sm:h-20 bg-[#0f0c09] border-2 border-[#755b3c] group-hover:border-[#c5954b] rounded-sm flex items-center justify-center overflow-hidden transition-colors`, children: [(0, B.jsx)(Ir, { classId: e3.classId, appearance: e3.appearance, helmetStyle: null, size: 52 }), (0, B.jsxs)(`span`, { className: `absolute bottom-0 right-0 bg-[#0f0c09]/90 border-t border-l border-[#c5954b] px-1 text-[9px] font-mono-tabular text-[#e8b968]`, children: [`Nv `, e3.level] })] }), (0, B.jsxs)(`div`, { className: `flex-1 min-w-0 flex flex-col justify-center`, children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between`, children: [(0, B.jsx)(`h3`, { className: `font-display text-sm md:text-base font-bold text-[#f2e7d5] tracking-wide uppercase truncate`, children: e3.name }), (0, B.jsx)(`button`, { type: `button`, onClick: (t4) => w2(e3.id, t4), title: `Excluir Her\xF3i`, className: `p-1 text-[#8c7b68] hover:text-[#e85848] rounded hover:bg-[#281b17] transition-colors cursor-pointer`, children: (0, B.jsx)(Te, { className: `w-4 h-4` }) })] }), (0, B.jsx)(`p`, { className: `text-xs text-[#d4a359] font-medium truncate mt-0.5`, children: e3.className }), (0, B.jsx)(`p`, { className: `text-[11px] text-[#8e806b] truncate mt-0.5`, children: t3 }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => T2(e3), className: `mt-2.5 inline-flex items-center justify-center gap-1.5 py-1 px-3 bg-[#261d15] group-hover:bg-[#8c6228] text-[#e8b968] group-hover:text-[#fbf5ea] border border-[#523e2b] group-hover:border-[#c5954b] rounded-sm font-display text-xs font-semibold tracking-wider transition-colors cursor-pointer`, children: [(0, B.jsx)(me, { className: `w-3 h-3 fill-current` }), (0, B.jsx)(`span`, { children: `ENTRAR` })] })] })] }, e3.id);
  }) }) }), (0, B.jsx)(`div`, { className: `pt-8 pb-4 text-center`, children: (0, B.jsxs)(`button`, { type: `button`, onClick: () => r2(`CREATE_CHARACTER`), className: `inline-flex items-center justify-center gap-2 py-3 px-8 bg-[#18130e] hover:bg-[#2a2016] text-[#e8b968] hover:text-[#fff4dc] border border-[#6d5135] hover:border-[#d4a359] rounded-sm font-display text-sm font-semibold tracking-wider shadow-[0_4px_16px_rgba(0,0,0,0.5)] transition-all cursor-pointer`, children: [(0, B.jsx)(he, { className: `w-4 h-4` }), (0, B.jsx)(`span`, { children: `CRIAR NOVO PERSONAGEM` })] }) })] }) }) : (0, B.jsx)(`div`, { className: `min-h-screen w-full bg-[#0e0c0a] text-[#e6dccb] flex flex-col p-3 md:p-6 select-none overflow-y-auto`, children: (0, B.jsxs)(`div`, { className: `max-w-4xl w-full mx-auto flex-1 flex flex-col gap-4`, children: [(0, B.jsxs)(`header`, { className: `border-b border-[#34291f] pb-3 flex items-start justify-between gap-3`, children: [(0, B.jsxs)(`div`, { children: [(0, B.jsx)(`p`, { className: `text-[11px] tracking-widest text-[#b59767] uppercase mb-0.5`, children: `` }), (0, B.jsx)(`h1`, { className: `font-display text-2xl md:text-3xl font-bold tracking-wide text-[#f2e7d5]`, children: `THE LEGEND OF CELESTIA \u2014 CRIA\xC7\xC3O DE PERSONAGEM` }), (0, B.jsx)(`p`, { className: `text-xs text-[#a89a84] mt-1 leading-relaxed`, children: `Escolha homem ou mulher, estilo e cor do cabelo, cor dos olhos e sua voca\xE7\xE3o. A armadura inicial vem leve: sem capacete e sem capa.` })] }), i2.length > 0 && (0, B.jsxs)(`button`, { type: `button`, onClick: () => r2(`SELECT_ACCOUNT`), className: `inline-flex items-center gap-1 px-3 py-1.5 bg-[#17130f] hover:bg-[#221a14] border border-[#3c3024] rounded text-xs text-[#b59767] hover:text-[#f2e7d5] transition-colors cursor-pointer shrink-0`, children: [(0, B.jsx)(A, { className: `w-3.5 h-3.5` }), (0, B.jsx)(`span`, { children: `Contas` })] })] }), (0, B.jsx)(`div`, { className: `w-full bg-[#14100c] border border-[#3e3124] rounded-md p-4 flex flex-col items-center justify-center relative shadow-[0_8px_24px_rgba(0,0,0,0.7)]`, children: (0, B.jsxs)(`div`, { className: `relative flex flex-col items-center`, children: [(0, B.jsx)(Pr, { atlas: e2, anim: `IDLE`, playerLook: k2, view: `front`, width: 160, height: 180 }), (0, B.jsxs)(`p`, { className: `font-display text-xs text-[#b59767] tracking-wider mt-1`, children: [`Her\xF3i \xB7 `, O2.name] })] }) }), (0, B.jsxs)(`section`, { className: `bg-[#14100c] border border-[#3e3124] rounded-md p-4 flex flex-col gap-4 shadow-[0_6px_20px_rgba(0,0,0,0.5)]`, children: [(0, B.jsx)(`div`, { className: `flex items-center justify-between border-b border-[#2d2218] pb-2`, children: (0, B.jsxs)(`h2`, { className: `font-display text-sm md:text-base font-semibold text-[#f2e7d5] flex items-center gap-2`, children: [(0, B.jsx)(Se, { className: `w-4 h-4 text-[#d4a359]` }), `Apar\xEAncia do Her\xF3i`] }) }), (0, B.jsxs)(`div`, { className: `flex flex-col gap-1.5`, children: [(0, B.jsx)(`span`, { className: `text-xs text-[#d4a359] font-medium`, children: `Sexo:` }), (0, B.jsx)(`div`, { className: `grid grid-cols-2 gap-2`, children: [`homem`, `mulher`].map((e3) => (0, B.jsx)(`button`, { type: `button`, onClick: () => M2(e3), className: `py-2 text-xs md:text-sm font-display tracking-wider rounded-sm border cursor-pointer transition-all ${u2 === e3 ? `bg-[#8c6228] text-[#fbf5ea] border-[#c5954b] shadow` : `bg-[#1b1611] text-[#9e8f7a] border-[#32281e] hover:border-[#5a442e]`}`, children: e3 === `homem` ? `Homem` : `Mulher` }, e3)) })] }), (0, B.jsxs)(`div`, { className: `flex flex-col gap-1.5`, children: [(0, B.jsx)(`span`, { className: `text-xs text-[#d4a359] font-medium`, children: `Ra\xE7a:` }), (0, B.jsx)(`div`, { className: `grid grid-cols-3 gap-2`, children: [{ id: `humano`, label: `Humano`, desc: `Resistente e adapt\xE1vel` }, { id: `elfo`, label: `Elfo`, desc: `Orelhas pontudas e agilidade` }, { id: `dark_elf`, label: `Dark Elfo`, desc: `Pele cinzenta e olhos rubros` }].map((e3) => (0, B.jsxs)(`button`, { type: `button`, onClick: () => j2(e3.id), className: `py-1.5 px-2 rounded-sm border cursor-pointer text-left transition-all ${f2 === e3.id ? `bg-[#8c6228] text-[#fbf5ea] border-[#c5954b] shadow` : `bg-[#1b1611] text-[#9e8f7a] border-[#32281e] hover:border-[#5a442e]`}`, children: [(0, B.jsx)(`div`, { className: `font-display text-xs font-semibold`, children: e3.label }), (0, B.jsx)(`div`, { className: `text-[10px] text-[#b59767] truncate mt-0.5`, children: e3.desc })] }, e3.id)) })] }), (0, B.jsxs)(`div`, { className: `flex flex-col gap-1.5`, children: [(0, B.jsx)(`span`, { className: `text-xs text-[#d4a359] font-medium`, children: `Estilo do Cabelo:` }), (0, B.jsx)(`div`, { className: `grid grid-cols-2 sm:grid-cols-5 gap-2`, children: [{ id: `rapado`, label: `Raspado` }, { id: `curto`, label: `Curto` }, { id: `moicano`, label: `Moicano` }, { id: `longo`, label: `Longo` }, { id: `tranca`, label: `Tran\xE7a` }].filter((e3) => e3.id !== `rapado` && e3.id !== `moicano`).map((e3) => (0, B.jsxs)(`button`, { type: `button`, onClick: () => h2(e3.id), className: `p-1.5 rounded-sm border cursor-pointer flex flex-col items-center gap-1 transition-all ${m2 === e3.id ? `bg-[#291f15] text-[#fbf5ea] border-[#c5954b] shadow` : `bg-[#17130f] text-[#8e806b] border-[#2e241b] hover:border-[#5a442e]`}`, children: [(0, B.jsx)(`div`, { className: `w-10 h-10 border border-[#483928] rounded overflow-hidden`, children: (0, B.jsx)(Ir, { classId: c2, appearance: { ...D2, hairStyle: e3.id }, helmetStyle: null, size: 40 }) }), (0, B.jsx)(`span`, { className: `text-[11px] font-medium`, children: e3.label })] }, e3.id)) })] }), (0, B.jsxs)(`div`, { className: `flex flex-col gap-1.5`, children: [(0, B.jsx)(`span`, { className: `text-xs text-[#d4a359] font-medium`, children: `Cor do Cabelo:` }), (0, B.jsx)(`div`, { className: `grid grid-cols-4 sm:grid-cols-7 gap-1.5`, children: [{ id: `castanho`, label: `Castanho`, color: `#5c3822` }, { id: `preto`, label: `Preto`, color: `#1c1716` }, { id: `loiro`, label: `Loiro`, color: `#d8b056` }, { id: `ruivo`, label: `Ruivo`, color: `#a8421c` }, { id: `grisalho`, label: `Grisalho`, color: `#9ea6ad` }, { id: `prateado`, label: `Prateado`, color: `#e4ebf2` }, { id: `azul`, label: `Azul`, color: `#2b537d` }].map((e3) => (0, B.jsxs)(`button`, { type: `button`, onClick: () => _2(e3.id), className: `py-1.5 px-2 rounded-sm border cursor-pointer flex items-center justify-center gap-1.5 transition-all ${g2 === e3.id ? `bg-[#8c6228] text-[#fbf5ea] border-[#c5954b]` : `bg-[#18130e] text-[#a39580] border-[#2e241b]`}`, children: [(0, B.jsx)(`span`, { className: `w-2.5 h-2.5 rounded-full shrink-0 border border-black/40`, style: { backgroundColor: e3.color } }), (0, B.jsx)(`span`, { className: `text-[11px] truncate`, children: e3.label })] }, e3.id)) })] }), (0, B.jsxs)(`div`, { className: `flex flex-col gap-1.5`, children: [(0, B.jsx)(`span`, { className: `text-xs text-[#d4a359] font-medium`, children: `Cor dos Olhos:` }), (0, B.jsx)(`div`, { className: `grid grid-cols-3 sm:grid-cols-5 gap-1.5`, children: [{ id: `castanho`, label: `Castanho`, color: `#3e2715` }, { id: `azul`, label: `Azul`, color: `#3b82f6` }, { id: `verde`, label: `Verde`, color: `#10b981` }, { id: `dourado`, label: `Dourado`, color: `#eab308` }, { id: `carmesim`, label: `Carmesim`, color: `#dc2626` }].map((e3) => (0, B.jsxs)(`button`, { type: `button`, onClick: () => y2(e3.id), className: `py-1.5 px-2 rounded-sm border cursor-pointer flex items-center justify-center gap-1.5 transition-all ${v2 === e3.id ? `bg-[#8c6228] text-[#fbf5ea] border-[#c5954b]` : `bg-[#18130e] text-[#a39580] border-[#2e241b]`}`, children: [(0, B.jsx)(`span`, { className: `w-2.5 h-2.5 rounded-full shrink-0 border border-black/40`, style: { backgroundColor: e3.color } }), (0, B.jsx)(`span`, { className: `text-[11px] truncate`, children: e3.label })] }, e3.id)) })] }), (0, B.jsxs)(`div`, { className: `flex flex-col gap-1.5`, children: [(0, B.jsx)(`span`, { className: `text-xs text-[#d4a359] font-medium`, children: `Tom de Pele:` }), (0, B.jsx)(`div`, { className: `grid grid-cols-3 sm:grid-cols-6 gap-1.5`, children: [{ id: `claro`, label: `Claro`, color: `#ecc8a6` }, { id: `bronzeado`, label: `Bronzeado`, color: `#c99163` }, { id: `palido`, label: `P\xE1lido`, color: `#f0ded4` }, { id: `escuro`, label: `Escuro`, color: `#6e4528` }, { id: `elfico`, label: `\xC9lfico`, color: `#f2e0c2` }, { id: `dark_elf`, label: `Dark Elf`, color: `#565d6e` }].map((e3) => (0, B.jsxs)(`button`, { type: `button`, onClick: () => x2(e3.id), className: `py-1.5 px-2 rounded-sm border cursor-pointer flex items-center justify-center gap-1.5 transition-all ${b2 === e3.id ? `bg-[#8c6228] text-[#fbf5ea] border-[#c5954b]` : `bg-[#18130e] text-[#a39580] border-[#2e241b]`}`, children: [(0, B.jsx)(`span`, { className: `w-2.5 h-2.5 rounded-full shrink-0 border border-black/40`, style: { backgroundColor: e3.color } }), (0, B.jsx)(`span`, { className: `text-[11px] truncate`, children: e3.label })] }, e3.id)) })] }), (0, B.jsxs)(`div`, { className: `flex flex-col gap-1.5 pt-2 border-t border-[#2d2218]`, children: [(0, B.jsx)(`span`, { className: `text-xs text-[#d4a359] font-medium`, children: `Voca\xE7\xE3o (Classe Inicial):` }), (0, B.jsx)(`div`, { className: `grid grid-cols-2 sm:grid-cols-4 gap-2`, children: Qe.map((e3) => {
    let t3 = e3.id === c2;
    return (0, B.jsxs)(`button`, { type: `button`, onClick: () => l2(e3.id), className: `p-2 rounded-sm border text-left cursor-pointer transition-all ${t3 ? `bg-[#291f15] border-[#c5954b] shadow` : `bg-[#17130f] border-[#2e241b] hover:border-[#5a442e]`}`, children: [(0, B.jsx)(`div`, { className: `font-display text-xs font-semibold text-[#f2e7d5] truncate`, children: e3.name }), (0, B.jsx)(`div`, { className: `text-[10px] text-[#b59767] truncate mt-0.5`, children: e3.subtitle })] }, e3.id);
  }) })] }), (0, B.jsxs)(`div`, { className: `flex flex-col sm:flex-row items-center gap-3 pt-3 border-t border-[#2d2218]`, children: [(0, B.jsxs)(`div`, { className: `w-full sm:flex-1`, children: [(0, B.jsx)(`label`, { className: `text-[11px] text-[#b59767] block mb-1`, children: `Nome do Her\xF3i:` }), (0, B.jsx)(`input`, { type: `text`, maxLength: 24, value: o2, onChange: (e3) => s2(e3.target.value), className: `w-full bg-[#0d0a08] border border-[#3e3124] rounded-sm px-3 py-2 text-sm text-[#f2e7d5] focus:outline-none focus:border-[#c5954b]`, placeholder: `Nome do seu her\xF3i...` })] }), (0, B.jsx)(`button`, { type: `button`, onClick: E2, className: `w-full sm:w-auto px-8 py-2.5 bg-[#8c6228] hover:bg-[#a67430] text-[#fbf5ea] border border-[#d4a359] rounded-sm font-display text-sm font-semibold tracking-wider shadow-[0_4px_16px_rgba(0,0,0,0.5)] cursor-pointer transition-all mt-auto sm:mt-5`, children: `CRIAR E INICIAR EXPEDI\xC7\xC3O` })] })] })] }) });
}
function ti(e2, t2) {
  return Math.floor(Math.random() * (t2 - e2 + 1)) + e2;
}
function ni(e2) {
  return e2[Math.floor(Math.random() * e2.length)];
}
function W(e2, t2, n2) {
  let r2 = Math.imul((e2 | 0) ^ n2, 668265261);
  return r2 = Math.imul(r2 ^ r2 >>> 15 ^ t2, 2246822507), r2 = Math.imul(r2 ^ r2 >>> 13, 3266489909), ((r2 ^ r2 >>> 16) >>> 0) / 4294967295;
}
function ri(e2, t2, n2) {
  let r2 = Math.floor(e2), i2 = Math.floor(t2), a2 = e2 - r2, o2 = t2 - i2, s2 = a2 * a2 * (3 - 2 * a2), c2 = o2 * o2 * (3 - 2 * o2), l2 = W(r2, i2, n2), u2 = W(r2 + 1, i2, n2), d2 = W(r2, i2 + 1, n2), f2 = W(r2 + 1, i2 + 1, n2);
  return l2 + (u2 - l2) * s2 + (d2 - l2) * c2 + (l2 - u2 - d2 + f2) * s2 * c2;
}
function ii(e2, t2, n2) {
  let r2 = 0, i2 = 0.55, a2 = 1;
  for (let o2 = 0; o2 < 4; o2++) r2 += ri(e2 * a2, t2 * a2, n2 + o2 * 31) * i2, a2 *= 2.05, i2 *= 0.48;
  return r2;
}
var ai = [`Catacumbas de Daggerford`, `Bastilha da Ordem Rubra`, `Oss\xE1rio do Rei Lysandus`, `Abismo de Pedra Negra`, `Cidadela das Cinzas Eternas`], oi = { entrance: [`\xC1trio da Descida`, `Vest\xEDbulo das Tochas`], crypt: [`Ala dos Sarc\xF3fagos`, `Cripta dos Antigos`, `Galeria F\xFAnebre`], vault: [`Cofre Subterr\xE2neo`, `C\xE2mara do Tesouro`, `Dep\xF3sito Selado`], shrine: [`Capela Esquecida`, `Altar das Brumas`, `Orat\xF3rio de Stendarr`], barracks: [`Alojamento da Guarda`, `Sala de Armas`, `Corpo da Vig\xEDlia`], sanctum: [`Santu\xE1rio Profundo`, `Sal\xE3o do Campe\xE3o`, `C\xE2mara do Selo`], hall: [`Sal\xE3o das Colunas`, `Cruzamento de Pedra`, `Galeria Sul`] }, si = [{ name: `L\xE2mina de Prata de Wayrest`, kind: `weapon`, weaponKind: `sword`, description: `Forjada para ferir mortos-vivos e guardi\xF5es antigos.`, value: 165, power: 21 }, { name: `Arco Longo de \xC9bano`, kind: `weapon`, weaponKind: `bow`, description: `Arco de ca\xE7a preciso capaz de abater inimigos \xE0 longa dist\xE2ncia.`, value: 185, power: 22 }, { name: `Machado Pesado de Wrothgar`, kind: `weapon`, weaponKind: `axe`, description: `Machado largo de guerra que atravessa armaduras de ferro.`, value: 215, power: 26 }, { name: `Cajado Arcano de Wayrest`, kind: `weapon`, weaponKind: `staff`, description: `Canaliza energia arcana e regenera Magicka ao golpear.`, value: 205, power: 21 }, { name: `Montante do Juramento`, kind: `weapon`, weaponKind: `sword`, description: `Espada pesada com punho envolto em couro vermelho.`, value: 230, power: 27 }, { name: `Alfange Da\xE9drico Fragmentado`, kind: `weapon`, weaponKind: `sword`, description: `L\xE2mina escura de fio implac\xE1vel encontrada apenas nas profundezas.`, value: 340, power: 34 }], ci = [{ name: `Elmo da Vig\xEDlia Refor\xE7ado`, kind: `helmet`, helmetStyle: `knight_helm`, description: `Elmo fechado com viseira de a\xE7o temperado.`, value: 135, power: 6 }, { name: `Capuz Sombrio da Guilda`, kind: `helmet`, helmetStyle: `hood`, description: `Capuz silencioso que oculta o rosto e protege contra o frio.`, value: 115, power: 4 }, { name: `Diadema Arcano de Safira`, kind: `helmet`, helmetStyle: `arcane_circlet`, description: `Tiara dourada encantada que protege a mente sem cobrir o rosto.`, value: 155, power: 5 }, { name: `Elmo Real Dourado`, kind: `helmet`, helmetStyle: `royal_helm`, description: `Elmo cerimonial de a\xE7o dourado com penacho escarlate.`, value: 245, power: 8 }], li = [{ name: `Armadura de Placas da Ba\xEDa`, kind: `armor`, armorStyle: `plate`, description: `Placas articuladas que absorvem impactos pesados.`, value: 185, power: 12 }, { name: `Coura\xE7a dos Guardi\xF5es Reais`, kind: `armor`, armorStyle: `plate`, description: `A\xE7o dourado gravado com bras\xF5es da Ordem.`, value: 260, power: 17 }], ui = [{ name: `Amuleto da Vig\xEDlia`, kind: `amulet`, description: `Concede +5 de resist\xEAncia passiva contra ataques.`, value: 150, power: 5 }, { name: `Selo do S\xE1bio de Iliac`, kind: `amulet`, description: `Amplifica magias de Destrui\xE7\xE3o (+8 de dano arcano).`, value: 190, power: 8 }], di = [
  { name: `Tovin, Mestre da Guilda`, title: `Propriet\xE1rio da Guilda & Emp\xF3rio de Iliac`, houseIndex: 0, faction: `guilda_sombras`, temperament: `ladino`, spriteKind: `peasant_man`, palette: `cobalt`, trainSkill: `lockpicking`, shopFull: true, playerLook: { classId: `nightblade`, weaponKind: `dagger`, weaponDrawn: false, helmetStyle: null, armorStyle: `leather`, blocking: false, sneaking: false, appearance: { gender: `homem`, race: `dark_elf`, hairStyle: `curto`, hairColor: `prateado`, skinTone: `dark_elf`, eyeColor: `carmesim` } }, greeting: `Bem-vindo \xE0 minha guilda e emp\xF3rio! Aqui dentro negocio armas raras, gazuas e informo quem sabe usar uma l\xE2mina nas sombras.`, rumorPool: [`Quando cair a noite, feras sombrias e espectros rondam os bosques e morros fora dos port\xF5es!`] },
  { name: `Escriba Aldous`, title: `Cronista da Casa do Escriba`, houseIndex: 1, faction: `circulo_arcano`, temperament: `erudito`, spriteKind: `scribe`, palette: `gold`, trainSkill: `etiquette`, greeting: `Entre sem pressa, viajante. Minha casa guarda registros antigos de Daggerford, mapas de cavernas e pergaminhos raros.`, rumorPool: [`As catacumbas sob o port\xE3o norte guardam antigos arquivos selados pelos primeiros lordes.`] },
  { name: `Costureira Berta`, title: `Artes\xE3 da Casa de Tecidos`, houseIndex: 2, faction: `mercadores_iliac`, temperament: `ladino`, spriteKind: `peasant_woman`, palette: `emerald`, trainSkill: `mercantile`, shopFull: true, playerLook: { classId: `battlemage`, weaponKind: `staff`, weaponDrawn: false, helmetStyle: null, armorStyle: `robe`, blocking: false, sneaking: false, appearance: { gender: `mulher`, race: `humano`, hairStyle: `longo`, hairColor: `castanho`, skinTone: `claro`, eyeColor: `azul` } }, greeting: `Seja bem-vindo \xE0 minha oficina! Confecciono mantos refor\xE7ados e troco provis\xF5es com quem traz ouro ou tesouros das ru\xEDnas.`, rumorPool: [`Um bom gib\xE3o bem ajustado vale mais que placas pesadas quando voc\xEA precisa correr nos corredores.`] },
  { name: `Alden, o Lavrador`, title: `Dono da Casa dos Campos`, houseIndex: 3, faction: `mercadores_iliac`, temperament: `mercenario`, spriteKind: `peasant_man`, palette: `gold`, trainSkill: `blocking`, greeting: `Entre e descanse os p\xE9s, forasteiro. Mal dormimos com os uivos na floresta, ainda bem que h\xE1 gente armada na cidade.`, rumorPool: [`Nas plan\xEDcies e florestas ao redor crescem Ervas Carmesins e Flores de Luar \xF3timas para po\xE7\xF5es.`] },
  { name: `Mestre Gorin, o Ferreiro`, title: `Propriet\xE1rio da Forja de Daggerford`, houseIndex: 4, faction: `mercadores_iliac`, temperament: `mercenario`, spriteKind: `blacksmith`, palette: `gold`, trainSkill: `heavyArms`, isBlacksmith: true, shopFull: true, appearance: { hairColor: `#5e4028`, skinTone: `#c98e68`, scale: 0.98, role: `blacksmith` }, greeting: `A\xE7o bom n\xE3o enferruja com l\xE1grimas, jovem! Minha bigorna est\xE1 acesa aqui dentro \u2014 posso reparar, temperar suas armas ou vender kits de reparo.`, rumorPool: [`Equipamentos temperados na minha bigorna resistem o dobro do tempo ao desgaste das batalhas.`] },
  { name: `Ca\xE7ador Doran`, title: `Batedor da Casa de Ca\xE7a`, houseIndex: 5, faction: `guilda_sombras`, temperament: `mercenario`, spriteKind: `hunter`, palette: `gold`, trainSkill: `archery`, shopFull: true, greeting: `Feche a porta ao entrar para n\xE3o espantar os c\xE3es. Vendo arcos da fronteira e ensino a acertar o alvo antes que ele veja voc\xEA.`, rumorPool: [`Nas colinas ao leste e nas matas ao oeste h\xE1 cervos, javalis e lobos atentos a qualquer descuido.`] },
  { name: `Mestre Varis, o Encantador`, title: `Dono da Torre Arcana de Wayrest`, houseIndex: 6, faction: `circulo_arcano`, temperament: `erudito`, spriteKind: `townsfolk_elder`, palette: `violet`, trainSkill: `destruction`, isEnchanter: true, shopFull: true, playerLook: { classId: `battlemage`, weaponKind: `staff`, weaponDrawn: true, helmetStyle: null, armorStyle: `robe`, blocking: false, sneaking: false, appearance: { gender: `homem`, race: `elfo`, hairStyle: `longo`, hairColor: `grisalho`, skinTone: `elfico`, eyeColor: `dourado` } }, greeting: `As correntes et\xE9reas convergem dentro desta torre. Traga ess\xEAncias raras das terras selvagens para eu encantar suas armas e armaduras.`, rumorPool: [`Um encantamento \xEDgneo ou sagrado transforma l\xE2minas comuns em ru\xEDna para mortos-vivos.`] },
  { name: `Lady Genevieve`, title: `Patrona da Resid\xEAncia Nobre`, houseIndex: 7, faction: `ordem_vigilia`, temperament: `nobre`, spriteKind: `noble_woman`, palette: `gold`, trainSkill: `etiquette`, greeting: `Sauda\xE7\xF5es formais em minha resid\xEAncia, aventureiro. A cidade espera que aqueles que portam a\xE7o demonstrem civilidade e coragem.`, rumorPool: [`As fam\xEDlias nobres pagam generosamente por contratos cumpridos no subsolo sem desonrar a Ordem.`] },
  { name: `Elena, a Taverneira`, title: `Estalajadeira da Caneca Dourada`, houseIndex: 8, faction: `guilda_sombras`, temperament: `ladino`, spriteKind: `innkeeper`, palette: `gold`, trainSkill: `mercantile`, shopFull: true, greeting: `Entre na Caneca Dourada, puxe uma cadeira ou abaste\xE7a a mochila! Tenho elixires frescos, po\xE7\xF5es de mergulho e muitos ouvidos na taverna.`, rumorPool: [`H\xE1 p\xE9rolas raras no fundo do Lago Sul \u2014 com uma Po\xE7\xE3o de F\xF4lego Aqu\xE1tico d\xE1 para mergulhar tranquilo!`] },
  { name: `Sacerdotisa Clara`, title: `Cl\xE9riga do Templo de Stendarr`, houseIndex: 9, faction: `circulo_arcano`, temperament: `erudito`, spriteKind: `priestess`, palette: `gold`, trainSkill: `restoration`, isPriest: true, greeting: `Que Stendarr aben\xE7oe seus passos em seu santu\xE1rio, viajante. Este templo est\xE1 aberto para cura espiritual, b\xEAn\xE7\xE3os e estudos da Restaura\xE7\xE3o.`, rumorPool: [`Alguns altares nas profundezas foram profanados pelas cinzas; purific\xE1-los restaura for\xE7a e traz b\xEAn\xE7\xE3os.`] },
  { name: `Pescador Mirto`, title: `Dono da Cabana do Lago`, houseIndex: 10, faction: `mercadores_iliac`, temperament: `ladino`, spriteKind: `peasant_man`, palette: `gold`, trainSkill: `acrobatics`, playerLook: { classId: `ranger`, weaponKind: `dagger`, weaponDrawn: false, helmetStyle: null, armorStyle: `leather`, blocking: false, sneaking: false, appearance: { gender: `homem`, race: `humano`, hairStyle: `barba`, hairColor: `grisalho`, skinTone: `bronzeado`, eyeColor: `verde` } }, greeting: `Chega mais, companheiro! Minha cabana fica perto do port\xE3o sul \u2014 conhe\xE7o cada pedra submersa e correnteza do Lago Sul.`, rumorPool: [`No fundo do Lago Sul h\xE1 um ba\xFA naufragado e ostras com P\xE9rolas Abissais brilhantes.`] },
  { name: `Botic\xE1rio Corin`, title: `Alquimista do Botic\xE1rio Real`, houseIndex: 11, faction: `circulo_arcano`, temperament: `erudito`, spriteKind: `alchemist`, palette: `gold`, trainSkill: `restoration`, shopFull: true, greeting: `Cuidado com os frascos na bancada! Aqui preparo elixires de vitalidade, magicka e f\xF4lego aqu\xE1tico na mesa de alquimia.`, rumorPool: [`Misture Erva Carmesim e Flor de Luar na minha bancada para destilar po\xE7\xF5es fortes antes de descer.`] },
  { name: `Marta, a Camponesa`, title: `Dona da Casa de Marta (Sul)`, houseIndex: 12, faction: `mercadores_iliac`, temperament: `ladino`, spriteKind: `peasant_woman`, palette: `gold`, trainSkill: `streetwise`, isMartaQuest: true, greeting: `Bons ventos em minha humilde casa, viajante! Se vai descer at\xE9 as catacumbas pelo port\xE3o norte, leve po\xE7\xF5es extras e olhos abertos.`, rumorPool: [`Dizem que h\xE1 paredes rachadas l\xE1 embaixo que cedem ao toque e escondem cofres inteiros dos antigos lordes.`] },
  { name: `Velho Bardo Brom`, title: `Cronista da Casa do Bardo`, houseIndex: 13, faction: `circulo_arcano`, temperament: `erudito`, spriteKind: `townsfolk_elder`, palette: `gold`, trainSkill: `stealth`, greeting: `Ah, entre na minha morada! Mais um nome prestes a ser escrito nas cr\xF4nicas da Ba\xEDa de Iliac \u2014 ou\xE7a um conselho de quem j\xE1 viu reis ca\xEDrem.`, rumorPool: [`O Campe\xE3o da Cripta guarda as escadas para o segundo n\xEDvel das profundezas.`] },
  { name: `Capit\xE3o Vane`, title: `Comandante da Guarda de Daggerford`, faction: `ordem_vigilia`, temperament: `nobre`, spriteKind: `warrior`, palette: `cobalt`, trainSkill: `longBlade`, appearance: { hairColor: `#2a221d`, skinTone: `#e6b89c`, scale: 0.98, role: `guard` }, greeting: `Alto l\xE1, cidad\xE3o. Este port\xE3o ao norte leva \xE0s Catacumbas de Daggerford, e cada casa da cidade pertence a um morador pronto para receb\xEA-lo.`, rumorPool: [`Se algum guarda nas profundezas ainda tiver raz\xE3o, tente conversar antes de sacar a espada.`] }
], fi = [{ name: `Sir Aldric`, title: `Cavaleiro Exilado da Vig\xEDlia`, faction: `ordem_vigilia`, temperament: `nobre`, spriteKind: `warrior`, palette: `gold`, trainSkill: `longBlade`, greeting: `Mantenha sua l\xE2mina erguida, viajante. Estas galerias n\xE3o perdoam hesita\xE7\xE3o nem falta de honra.`, rumorPool: [`Ouvi passos pesados de ferro nas alas mais distantes; antigos irm\xE3os juramentados perderam a raz\xE3o aqui embaixo.`] }, { name: `Vespera`, title: `Batedora da Guilda das Sombras`, faction: `guilda_sombras`, temperament: `ladino`, spriteKind: `peasant_woman`, palette: `violet`, trainSkill: `lockpicking`, greeting: `Psiu... abaixe a tocha. Se voc\xEA sobreviveu at\xE9 aqui, talvez tenha est\xF4mago para neg\xF3cios lucrativos.`, rumorPool: [`Os ba\xFAs trancados guardam rel\xEDquias que pagam o dobro na cidade.`] }, { name: `Magister Corvus`, title: `Erudito do C\xEDrculo de Wayrest`, faction: `circulo_arcano`, temperament: `erudito`, spriteKind: `townsfolk_elder`, palette: `violet`, trainSkill: `destruction`, greeting: `Fascinante... as correntes de mana nesta profundidade est\xE3o densas como \xF3leo. Diga-me o que busca.`, rumorPool: [`Chama Arcana atravessa corredores estreitos com precis\xE3o mortal antes mesmo que o inimigo alcance sua espada.`] }, { name: `Bramwell`, title: `Mercador Itinerante do Cons\xF3rcio`, faction: `mercadores_iliac`, temperament: `mercenario`, spriteKind: `peasant_man`, palette: `crimson`, trainSkill: `mercantile`, greeting: `Ouro vivo vale mais que a\xE7o enferrujado! Veja minhas mercadorias antes que os mortos-vivos nos cerquem.`, rumorPool: [`Quanto maior sua reputa\xE7\xE3o comigo e seu talento Mercantil, mais barato sair\xE1 cada elixir e a\xE7o novo.`] }, { name: `Irm\xE3 Isolde`, title: `Confessora da Vig\xEDlia`, faction: `ordem_vigilia`, temperament: `nobre`, spriteKind: `noble_woman`, palette: `emerald`, trainSkill: `etiquette`, greeting: `Que a luz firme guie seus passos nestas pedras frias. Poucos descem com a mente intacta.`, rumorPool: [`Um campe\xE3o amaldi\xE7oado guarda a c\xE2mara profunda deste n\xEDvel.`] }], pi = 100;
function G(e2) {
  return pi += 1, `${e2}_${pi}`;
}
function mi(e2, t2) {
  let n2 = [{ id: G(`shop_hp`), name: `Po\xE7\xE3o de Vitalidade`, kind: `potion_hp`, description: `Restaura 45 pontos de Vida.`, value: 35, power: 45, qty: 4 }, { id: G(`shop_mp`), name: `Elixir de Magicka`, kind: `potion_mp`, description: `Restaura 45 pontos de Mana.`, value: 38, power: 45, qty: 3 }, { id: G(`shop_breath`), name: `Po\xE7\xE3o de F\xF4lego Aqu\xE1tico`, kind: `potion_breath`, description: `Permite mergulhar profundamente sem perder f\xF4lego por 60s.`, value: 52, power: 60, qty: 2 }, { id: G(`shop_lp`), name: `Gazua de Ferro`, kind: `lockpick`, description: `Abre fechaduras sem quebrar portas.`, value: 18, power: 1, qty: 4 }, { id: G(`shop_torch`), name: `\xD3leo de Tocha`, kind: `torch`, description: `Recarrega 60% da chama da sua tocha.`, value: 20, power: 60, qty: 3 }, { id: G(`shop_repair_kit`), name: `Kit de Reparo do Ferreiro`, kind: `consumable`, description: `Restaura 45 pontos de durabilidade de armas e armaduras.`, value: 65, power: 45, qty: 2 }];
  return t2 && (n2.push({ ...ni(si), id: G(`shop_wpn`), qty: 1, durability: 100, maxDurability: 100 }), n2.push({ ...ni(li), id: G(`shop_arm`), qty: 1, durability: 100, maxDurability: 100 }), n2.push({ ...ni(ci), id: G(`shop_hlm`), qty: 1, durability: 100, maxDurability: 100 }), e2 === 0 && n2.push({ ...ni(ui), id: G(`shop_amu`), qty: 1 })), n2;
}
function hi(e2 = []) {
  let t2 = 0.28, n2 = Math.floor(Math.random() * 9e3) + 1e3, r2 = Array.from({ length: 64 }, () => Array(64).fill(0)), i2 = Array.from({ length: 64 }, () => Array(64).fill(false)), a2 = Array.from({ length: 64 }, () => Array(64).fill(0.55)), o2 = Array.from({ length: 64 }, () => Array(64).fill(`plains`)), s2 = 0.62;
  for (let e3 = 0; e3 < 64; e3++) for (let t3 = 0; t3 < 64; t3++) {
    let r3 = t3 - 32, i3 = e3 - 32, o3 = Math.max(Math.abs(r3) - 16, Math.abs(i3) - 16, 0), c3 = ii(t3 * 0.065, e3 * 0.065, n2), l3 = ii(t3 * 0.14 + 5.2, e3 * 0.14 - 3.4, n2 + 29), u3 = 1 - Math.abs(ii(t3 * 0.08 + 12, e3 * 0.08 - 7, n2 + 55) - 0.5) * 2, d3 = Math.max(0, u3) ** 1.45, f3 = 0.38 + c3 * 0.72 + (l3 - 0.5) * 0.22, p3 = Math.max(0, ii(t3 * 0.055 - 8, e3 * 0.055 + 9, n2 + 88) - 0.42) * 1.9;
    f3 += p3 * 0.65;
    let m3 = Math.max(0, 1 - Math.hypot((t3 - 10) / 14, (e3 - 10) / 13)), h3 = Math.max(0, 1 - Math.hypot((t3 - 53) / 14, (e3 - 11) / 13)), g3 = Math.max(0, (t3 - 46) / 17) * Math.max(0, (44 - e3) / 36), _3 = Math.max(0, (16 - t3) / 16) * Math.max(0, (42 - e3) / 34), v3 = Math.max(0, (14 - e3) / 14), y3 = Math.min(1.45, m3 * 1.15 + h3 * 1.1 + g3 * 0.95 + _3 * 0.85 + v3 * 0.65);
    if (y3 > 0.05) {
      let e4 = y3 ** 1.1 * 1.1, t4 = Math.max(0, y3 - 0.28) ** 1.65 * (1.2 + d3 * 1.85);
      f3 += e4 + t4;
    }
    let b3 = Math.hypot((t3 - 45) / 8.2, (e3 - 50) / 7.2), x3 = Math.abs(e3 - (49 + Math.sin(t3 * 0.22) * 2.2)) + Math.max(0, 34 - t3) * 0.35;
    if (b3 < 1.25) {
      let e4 = (1.25 - b3) * 1.05;
      f3 -= e4;
    } else t3 >= 35 && t3 <= 57 && x3 < 2.3 && (f3 -= (2.3 - x3) * 0.32);
    let S3 = Math.min(t3, e3, 63 - t3, 63 - e3);
    if (S3 < 6) {
      let r4 = He(n2, t3, e3, `daggerford`), i4 = 1 - S3 / 6;
      f3 = f3 * (1 - i4) + r4.h * i4;
    }
    let C3 = Math.abs(t3 - 32) <= 1 || Math.abs(e3 - 32) <= 1;
    if (o3 === 0) f3 = s2;
    else if (o3 < 1.8) {
      let e4 = o3 / 1.8, t4 = C3 ? Math.min(f3, 0.72) : f3;
      f3 = s2 * (1 - e4) + t4 * e4;
    } else C3 && f3 > 0.32 ? f3 = Math.min(f3, 0.92) : C3 && f3 < 0.33 && (f3 = 0.38);
    a2[e3][t3] = f3;
  }
  for (let e3 = 0; e3 < 2; e3++) {
    let t3 = a2.map((e4) => [...e4]);
    for (let n3 = 1; n3 < 63; n3++) for (let r3 = 1; r3 < 63; r3++) {
      if (r3 >= 16 && r3 <= 48 && n3 >= 16 && n3 <= 48) continue;
      let i3 = t3[n3][r3] > 1.75 && e3 === 1 ? 8 : 4, o3 = (t3[n3][r3] * i3 + t3[n3 - 1][r3] + t3[n3 + 1][r3] + t3[n3][r3 - 1] + t3[n3][r3 + 1]) / (i3 + 4);
      a2[n3][r3] = Number(o3.toFixed(3));
    }
  }
  for (let e3 = 0; e3 < 64; e3++) for (let r3 = 0; r3 < 64; r3++) {
    let i3 = a2[e3][r3], s3 = Math.abs(r3 - 32) <= 1 && e3 >= 11 && e3 <= 54 || Math.abs(e3 - 32) <= 1 && r3 >= 10 && r3 <= 54;
    if (r3 >= 16 && r3 <= 48 && e3 >= 16 && e3 <= 48) o2[e3][r3] = `city`;
    else if (i3 < t2) o2[e3][r3] = `water`;
    else if (i3 >= 1.65) o2[e3][r3] = `mountain`;
    else if (i3 >= 0.92) o2[e3][r3] = `hills`;
    else {
      let t3 = ii(r3 * 0.11 + 4.1, e3 * 0.11 - 2.7, n2 + 202);
      o2[e3][r3] = !s3 && t3 > 0.47 ? `forest` : `plains`;
    }
  }
  for (let e3 = 16; e3 <= 48; e3++) for (let t3 = 16; t3 <= 48; t3++) t3 !== 16 && t3 !== 48 && e3 !== 16 && e3 !== 48 || t3 >= 31 && t3 <= 33 && (e3 === 16 || e3 === 48) || e3 >= 31 && e3 <= 33 && (t3 === 16 || t3 === 48) || (r2[e3][t3] = 12);
  let c2 = [
    { x: 18, y: 18, w: 5, h: 5, doorX: 20, doorY: 22, tile: 11, tag: `vault`, label: `Guilda & Emp\xF3rio de Iliac` },
    { x: 25, y: 18, w: 5, h: 5, doorX: 27, doorY: 22, tile: 10, tag: `hall`, label: `Casa do Escriba Aldous` },
    { x: 18, y: 25, w: 5, h: 4, doorX: 20, doorY: 28, tile: 10, tag: `hall`, label: `Casa da Costureira Berta` },
    { x: 25, y: 25, w: 5, h: 4, doorX: 29, doorY: 27, tile: 10, tag: `hall`, label: `Casa do Lavrador Alden` },
    { x: 35, y: 18, w: 5, h: 5, doorX: 37, doorY: 22, tile: 11, tag: `barracks`, label: `Forja de Mestre Gorin` },
    { x: 42, y: 18, w: 5, h: 5, doorX: 44, doorY: 22, tile: 10, tag: `hall`, label: `Casa do Ca\xE7ador Doran` },
    { x: 35, y: 25, w: 5, h: 4, doorX: 35, doorY: 27, tile: 11, tag: `shrine`, label: `Torre Arcana de Mestre Varis` },
    { x: 42, y: 25, w: 5, h: 4, doorX: 44, doorY: 28, tile: 10, tag: `hall`, label: `Resid\xEAncia de Lady Genevieve` },
    { x: 18, y: 36, w: 5, h: 5, doorX: 22, doorY: 38, tile: 11, tag: `hall`, label: `Taverna A Caneca Dourada` },
    { x: 25, y: 36, w: 5, h: 5, doorX: 29, doorY: 38, tile: 2, tag: `shrine`, label: `Templo de Stendarr` },
    { x: 21, y: 43, w: 5, h: 4, doorX: 23, doorY: 43, tile: 10, tag: `hall`, label: `Casa do Pescador Mirto` },
    { x: 35, y: 36, w: 5, h: 5, doorX: 35, doorY: 38, tile: 11, tag: `shrine`, label: `Botic\xE1rio & Alquimia Real` },
    { x: 35, y: 43, w: 5, h: 4, doorX: 37, doorY: 43, tile: 10, tag: `hall`, label: `Casa de Marta` },
    { x: 42, y: 36, w: 5, h: 5, doorX: 44, doorY: 40, tile: 11, tag: `hall`, label: `Casa do Bardo Brom` }
  ], l2 = {}, u2 = [{ id: 0, x: 29, y: 29, w: 7, h: 7, cx: 32, cy: 32, tag: `hall`, label: `Pra\xE7a Central de Daggerford` }], d2 = [];
  let g2 = [
    { x: 30.5, y: 29.5, phase: 0.2 }, { x: 34.5, y: 29.5, phase: 1.4 },
    { x: 30.5, y: 35.5, phase: 2.5 }, { x: 34.5, y: 35.5, phase: 3.8 },
    { x: 31.2, y: 17.5, phase: 0.9 }, { x: 33.8, y: 17.5, phase: 4.1 },
    { x: 31.2, y: 14.2, phase: 1.7 }, { x: 33.8, y: 14.2, phase: 3.1 }
  ];
  c2.forEach((e3, t3) => {
    d2.push({ x: e3.x, y: e3.y, w: e3.w, h: e3.h });
    for (let t4 = e3.y; t4 < e3.y + e3.h; t4++) for (let n3 = e3.x; n3 < e3.x + e3.w; n3++) {
      let i3 = n3 === e3.x || n3 === e3.x + e3.w - 1 || t4 === e3.y || t4 === e3.y + e3.h - 1;
      r2[t4][n3] = i3 ? e3.tile : 0, a2[t4][n3] = s2;
    }
    r2[e3.doorY][e3.doorX] = 4, l2[`${e3.doorX},${e3.doorY}`] = 0;
    u2.push({ id: t3 + 1, x: e3.x + 1, y: e3.y + 1, w: e3.w - 2, h: e3.h - 2, cx: Math.floor(e3.x + e3.w / 2), cy: Math.floor(e3.y + e3.h / 2), doorX: e3.doorX, doorY: e3.doorY, tag: e3.tag, label: e3.label });
    g2.push({ x: e3.x + 1.35, y: e3.y + 1.35, phase: (t3 * 0.7) % 6 });
    if (e3.label === `Templo de Stendarr`) for (let t4 = e3.y + 1; t4 < e3.y + e3.h - 1; t4++) for (let n3 = e3.x + 1; n3 < e3.x + e3.w - 1; n3++) o2[t4][n3] = `temple`;
  });
  let f2 = { x: 32, y: 13 };
  a2[13][32] = s2, a2[13][31] = s2, a2[13][33] = s2, a2[12][32] = s2, a2[14][32] = s2, a2[15][32] = s2, a2[16][32] = s2, r2[13][31] = 2, r2[13][33] = 2, r2[12][32] = 2, r2[f2.y][f2.x] = 7;
  let p2 = [{ id: G(`city_shrine`), x: 26.8, y: 37.8, name: `Altar Sagrado de Stendarr`, blessing: `heal`, used: false, corrupted: false }], m2 = [{ id: G(`station_forge`), x: 36.8, y: 20.0, name: `Bigorna da Forja`, kind: `forge` }, { id: G(`station_alchemy`), x: 38.0, y: 38.0, name: `Mesa de Alquimia`, kind: `alchemy` }, { id: G(`station_alchemy_plaza`), x: 30.4, y: 30.4, name: `Banca de Po\xE7\xF5es da Pra\xE7a`, kind: `alchemy` }], h2 = [{ id: G(`city_chest_1`), x: 19.6, y: 19.6, opened: false, locked: false, gold: 35, items: [{ id: G(`city_pot`), name: `Po\xE7\xE3o de Vitalidade`, kind: `potion_hp`, description: `Restaura 45 pontos de Vida.`, value: 35, power: 45, qty: 1 }, { id: G(`city_lp`), name: `Gazua de Ferro`, kind: `lockpick`, description: `Ferramenta para abrir fechaduras.`, value: 18, power: 1, qty: 2 }] }, { id: G(`sunken_chest`), x: 45.5, y: 50.5, opened: false, locked: false, gold: 110, items: [{ id: G(`sunken_pearl`), name: `P\xE9rola Abissal`, kind: `reagent`, description: `Reagente aqu\xE1tico raro encontrado no fundo do lago.`, value: 28, power: 1, qty: 2 }, { ...ui[1], id: G(`sunken_amu`), qty: 1 }] }], _2 = [], v2 = [], y2 = [], b2 = [];
  for (let [e3, t3] of [[30.5, 29.5], [34.5, 29.5], [30.5, 35.5], [34.5, 35.5], [31.2, 23.5], [33.8, 23.5], [31.2, 41.5], [33.8, 41.5], [24.2, 31.2], [40.8, 31.2]]) v2.push({ id: G(`lamp`), x: e3, y: t3, kind: `lamp_post`, scale: 1.25, variant: 0 });
  v2.push(
    { id: G(`tbl_guild`), x: 21.4, y: 19.6, kind: `tavern_table`, scale: 0.62, variant: 0 },
    { id: G(`tbl_scribe`), x: 26.8, y: 19.6, kind: `tavern_table`, scale: 0.6, variant: 1 },
    { id: G(`tbl_berta`), x: 19.6, y: 26.6, kind: `tavern_table`, scale: 0.58, variant: 0 },
    { id: G(`tbl_alden`), x: 26.8, y: 26.8, kind: `tavern_table`, scale: 0.58, variant: 1 },
    { id: G(`tbl_doran`), x: 43.8, y: 19.8, kind: `tavern_table`, scale: 0.6, variant: 0 },
    { id: G(`tbl_varis`), x: 37.8, y: 26.5, kind: `tavern_table`, scale: 0.58, variant: 1 },
    { id: G(`tbl_gen`), x: 44.5, y: 26.5, kind: `tavern_table`, scale: 0.62, variant: 0 },
    { id: G(`tbl_tav1`), x: 19.6, y: 37.6, kind: `tavern_table`, scale: 0.65, variant: 0 },
    { id: G(`tbl_tav2`), x: 20.8, y: 39.2, kind: `tavern_table`, scale: 0.65, variant: 1 },
    { id: G(`tbl_mirto`), x: 22.8, y: 45.2, kind: `tavern_table`, scale: 0.58, variant: 0 },
    { id: G(`tbl_marta`), x: 38.2, y: 45.2, kind: `tavern_table`, scale: 0.58, variant: 1 },
    { id: G(`tbl_brom`), x: 44.5, y: 37.6, kind: `tavern_table`, scale: 0.6, variant: 0 }
  );
  for (let [e3, t3] of [[29.5, 49.4], [28.5, 49.4], [27.5, 49.4], [35.5, 49.4], [36.5, 49.4], [37.5, 49.4], [29.5, 15.3], [35.5, 15.3], [14.8, 29.5], [14.8, 35.5]]) v2.push({ id: G(`fence`), x: e3, y: t3, kind: `fence`, scale: 0.56, variant: 0 });
  for (let e3 = 2; e3 < 62; e3++) for (let t3 = 2; t3 < 62; t3++) {
    let i3 = o2[e3][t3];
    if (i3 === `city` || r2[e3][t3] !== 0 || Math.abs(t3 - 32) <= 1 || Math.abs(e3 - 32) <= 1) continue;
    let s3 = a2[e3][t3], c3 = W(t3, e3, n2 + 777), l3 = W(t3, e3, n2 + 411);
    if (i3 === `forest` && c3 > 0.36) {
      let n3 = `oak`;
      s3 > 1.05 ? n3 = `snow_pine` : s3 > 0.74 || e3 < 26 ? n3 = l3 > 0.45 ? `tall_pine` : `pine` : l3 > 0.78 ? n3 = `autumn_oak` : l3 > 0.6 ? n3 = `cypress` : l3 > 0.42 ? n3 = `gnarled` : l3 > 0.25 && (n3 = `pine`), _2.push({ id: G(`tree`), x: t3 + 0.25 + W(t3, e3, 13) * 0.5, y: e3 + 0.25 + W(t3, e3, 17) * 0.5, kind: n3, scale: (n3 === `tall_pine` ? 1.25 : 1) + W(t3, e3, 19) * 0.55 });
    } else if (i3 === `hills` && c3 > 0.68) {
      let n3 = s3 > 1.35 ? `snow_pine` : l3 > 0.65 ? `tall_pine` : l3 > 0.4 ? `cypress` : l3 > 0.2 ? `pine` : `autumn_oak`;
      _2.push({ id: G(`tree_h`), x: t3 + 0.5, y: e3 + 0.5, kind: n3, scale: 0.96 + W(t3, e3, 23) * 0.45 });
    } else if (i3 === `plains` && c3 > 0.82) {
      let n3 = l3 > 0.74 ? `cypress` : l3 > 0.52 ? `gnarled` : l3 > 0.3 ? `oak` : l3 > 0.14 ? `autumn_oak` : `pine`;
      _2.push({ id: G(`tree_p`), x: t3 + 0.3 + W(t3, e3, 27) * 0.4, y: e3 + 0.3 + W(t3, e3, 29) * 0.4, kind: n3, scale: 0.98 + W(t3, e3, 37) * 0.4 });
    }
    let u3 = ii(t3 * 0.22 + 3.1, e3 * 0.22 - 1.9, n2 + 313), d3 = ii(t3 * 0.2 - 4.7, e3 * 0.2 + 2.8, n2 + 409), f3 = W(t3, e3, n2 + 515);
    if ((i3 === `plains` || i3 === `hills` || i3 === `forest`) && s3 >= 0.33) {
      if (u3 > 0.48 && f3 > 0.22) {
        let n3 = u3 > 0.61 ? 2 : 1;
        for (let r3 = 0; r3 < n3; r3++) v2.push({ id: G(`tg`), x: t3 + 0.15 + W(t3, e3, 41 + r3 * 7) * 0.7, y: e3 + 0.15 + W(t3, e3, 43 + r3 * 11) * 0.7, kind: `tall_grass`, scale: 0.46 + W(t3, e3, 47 + r3) * 0.34, variant: (t3 + e3 + r3) % 2 });
      }
      if ((i3 === `plains` || i3 === `hills`) && d3 > 0.56 && f3 > 0.38) {
        let r3 = W(t3, e3, n2 + 881) > 0.46;
        v2.push({ id: G(`flw_dec`), x: t3 + 0.2 + W(t3, e3, 73) * 0.6, y: e3 + 0.2 + W(t3, e3, 77) * 0.6, kind: r3 ? `purple_flowers` : `yellow_flowers`, scale: 0.44 + W(t3, e3, 83) * 0.24, variant: (t3 + e3) % 2 });
      }
      i3 === `forest` ? f3 > 0.915 ? v2.push({ id: G(`gmush`), x: t3 + 0.3 + W(t3, e3, 89) * 0.4, y: e3 + 0.3 + W(t3, e3, 91) * 0.4, kind: `giant_mushroom`, scale: 0.62 + W(t3, e3, 97) * 0.35, variant: (t3 + e3) % 2 }) : f3 > 0.855 ? v2.push({ id: G(`stump`), x: t3 + 0.5, y: e3 + 0.5, kind: `stump`, scale: 0.48 + W(t3, e3, 101) * 0.22, variant: 0 }) : f3 > 0.78 && v2.push({ id: G(`bush`), x: t3 + 0.5, y: e3 + 0.5, kind: `bush`, scale: 0.55 + W(t3, e3, 53) * 0.28, variant: 0 }) : i3 === `plains` && f3 > 0.955 && v2.push({ id: G(`stump_p`), x: t3 + 0.5, y: e3 + 0.5, kind: `stump`, scale: 0.45, variant: 0 });
    }
    let p3 = W(t3, e3, n2 + 616);
    i3 === `mountain` && s3 > 2.05 && p3 > 0.988 ? v2.push({ id: G(`ruin_col`), x: t3 + 0.5, y: e3 + 0.5, kind: `ruin_pillar`, scale: 1.1, variant: 0 }) : i3 === `mountain` && s3 > 2.05 && p3 > 0.955 ? v2.push({ id: G(`spire`), x: t3 + 0.5, y: e3 + 0.5, kind: `spire_rock`, scale: 1.25 + W(t3, e3, 107) * 0.85, variant: (t3 + e3) % 2 }) : (i3 === `mountain` && p3 > 0.7 || i3 === `hills` && p3 > 0.82 || i3 === `plains` && p3 > 0.962 || i3 === `forest` && p3 > 0.935) && v2.push({ id: G(`rock`), x: t3 + 0.2 + W(t3, e3, 59) * 0.6, y: e3 + 0.2 + W(t3, e3, 61) * 0.6, kind: `rock`, scale: i3 === `mountain` ? 0.65 + W(t3, e3, 67) * 0.55 : 0.45 + W(t3, e3, 67) * 0.38, variant: (t3 * 3 + e3) % 2 });
    let m3 = W(t3, e3, n2 + 999);
    if (i3 === `plains` && m3 > 0.895) {
      let n3 = W(t3, e3, 71) > 0.48;
      y2.push({ id: G(`herb`), x: t3 + 0.5, y: e3 + 0.5, name: n3 ? `L\xEDrio Dourado` : `Erva Carmesim`, reagentName: n3 ? `L\xEDrio Dourado` : `Erva Carmesim`, kind: `herb`, collected: false });
    } else if (i3 === `forest` && m3 > 0.885) {
      let n3 = W(t3, e3, 31), r3 = n3 > 0.58 ? `Cogumelo Azul` : n3 > 0.25 ? `Flor de Luar` : `Erva Carmesim`;
      y2.push({ id: G(`fl`), x: t3 + 0.5, y: e3 + 0.5, name: r3, reagentName: r3, kind: r3 === `Cogumelo Azul` ? `mushroom` : `herb`, collected: false });
    } else if (i3 === `hills` && m3 > 0.91) {
      let n3 = W(t3, e3, 79) > 0.5;
      y2.push({ id: G(`fl_h`), x: t3 + 0.5, y: e3 + 0.5, name: n3 ? `L\xEDrio Dourado` : `Flor de Luar`, reagentName: n3 ? `L\xEDrio Dourado` : `Flor de Luar`, kind: `herb`, collected: false });
    } else i3 === `mountain` && s3 < 3.1 && m3 > 0.89 ? y2.push({ id: G(`ore`), x: t3 + 0.5, y: e3 + 0.5, name: `Veio de Min\xE9rio de Ferro`, reagentName: `Min\xE9rio de Ferro`, kind: `ore`, collected: false }) : i3 === `water` && s3 < 0.12000000000000002 && m3 > 0.88 && y2.push({ id: G(`pearl`), x: t3 + 0.5, y: e3 + 0.5, name: `Ostra com P\xE9rola Abissal`, reagentName: `P\xE9rola Abissal`, kind: `pearl`, collected: false, underwater: true });
  }
  y2.push({ id: G(`herb_near1`), x: 30.5, y: 50.5, name: `Erva Carmesim`, reagentName: `Erva Carmesim`, kind: `herb`, collected: false }, { id: G(`herb_near2`), x: 34.5, y: 51.2, name: `Flor de Luar`, reagentName: `Flor de Luar`, kind: `herb`, collected: false }, { id: G(`herb_near3`), x: 50.2, y: 30.8, name: `L\xEDrio Dourado`, reagentName: `L\xEDrio Dourado`, kind: `herb`, collected: false }, { id: G(`herb_near4`), x: 13.8, y: 34.4, name: `Erva Carmesim`, reagentName: `Erva Carmesim`, kind: `herb`, collected: false });
  let x2 = [{ kind: `deer`, name: `Cervo das Plan\xEDcies`, hp: 36, aggressive: false }, { kind: `rabbit`, name: `Coelho Selvagem`, hp: 14, aggressive: false }, { kind: `boar`, name: `Javali da Mata`, hp: 48, aggressive: false }, { kind: `wolf`, name: `Lobo Cinzento`, hp: 42, aggressive: true }];
  for (let e3 = 0; e3 < 180 && b2.length < 22; e3++) {
    let e4 = ti(6, 57), t3 = ti(6, 57);
    if (e4 >= 15 && e4 <= 49 && t3 >= 15 && t3 <= 49 || r2[t3][e4] !== 0) continue;
    let n3 = o2[t3][e4];
    if (n3 === `water` || n3 === `mountain` && a2[t3][e4] > 2.4) continue;
    let i3 = ni(n3 === `plains` ? [x2[0], x2[0], x2[1], x2[1], x2[2]] : n3 === `forest` ? [x2[0], x2[2], x2[3], x2[1]] : [x2[2], x2[3], x2[0]]);
    b2.push({ id: G(`animal`), name: i3.name, kind: i3.kind, x: e4 + 0.5, y: t3 + 0.5, hp: i3.hp, maxHp: i3.hp, aggressive: i3.aggressive, dead: false, angle: Math.random() * Math.PI * 2, wanderTimer: 1 + Math.random() * 2.5, isMoving: Math.random() < 0.6, animTime: Math.random() * 4, attackCooldown: 0 });
  }
  let C2 = [], w2 = di.map((t3, n3) => {
    let hDef = t3.houseIndex !== void 0 ? c2[t3.houseIndex] : null;
    let nx = hDef ? hDef.x + hDef.w / 2 : 32.5;
    let ny = hDef ? hDef.y + hDef.h / 2 : 18.5;
    if (hDef && t3.houseIndex === 0) nx = hDef.x + 2.9, ny = hDef.y + 3.0;
    else if (hDef && t3.houseIndex === 4) nx = hDef.x + 3.0, ny = hDef.y + 2.6;
    else if (hDef && t3.houseIndex === 9) nx = hDef.x + 2.9, ny = hDef.y + 3.0;
    else if (hDef && t3.houseIndex === 11) nx = hDef.x + 2.1, ny = hDef.y + 2.8;
    let homeBounds = hDef ? { minX: hDef.x + 1.25, maxX: hDef.x + hDef.w - 1.25, minY: hDef.y + 1.25, maxY: hDef.y + hDef.h - 1.25 } : null;
    let i3 = G(`city_npc`), a3;
    if (t3.isMartaQuest && !e2.some((e3) => e3.title.includes(`Terror Sob Daggerford`))) {
      let e3 = G(`quest_city_bounty`);
      C2.push({ id: e3, title: `O Terror Sob Daggerford`, description: `Marta pediu para voc\xEA descer ao N\xEDvel 1 pelo Port\xE3o Norte e derrotar o Campe\xE3o da Cripta que amea\xE7a a cidade.`, giverNpcId: i3, giverName: t3.name, faction: t3.faction, floorDepth: 1, kind: `bounty`, targetId: `crypt_boss_1`, targetName: `Campe\xE3o da Cripta (N\xEDvel 1)`, progress: 0, goal: 1, status: `active`, rewardGold: 180, rewardXp: 150, rewardItem: { ...ui[0], id: G(`city_q_amu`), qty: 1 } }), a3 = e3;
    }
    return { id: i3, name: t3.name, title: t3.title, faction: t3.faction, temperament: t3.temperament, spriteKind: t3.spriteKind, palette: t3.palette, playerLook: t3.playerLook, homeBounds, x: nx, y: ny, homeX: nx, homeY: ny, facingAngle: Math.PI * 0.5, wanderTimer: 1.5 + Math.random() * 2.5, wanderAngle: Math.random() * Math.PI * 2, isMoving: false, hp: 120, maxHp: 120, disposition: t3.temperament === `nobre` ? 56 : 58, hostile: false, dead: false, anim: `IDLE`, animTimer: Math.random() * 2, greeting: t3.greeting, rumor: ni(t3.rumorPool), secretHint: `O Port\xE3o das Catacumbas fica ao norte al\xE9m da muralha (32, 13), e o Lago Sul (45, 50) guarda p\xE9rolas submersas!`, secretTarget: { x: f2.x, y: f2.y, label: `Port\xE3o das Catacumbas (Norte)` }, trainSkill: t3.trainSkill, trainCost: 40, isPriest: !!t3.isPriest, isBlacksmith: !!t3.isBlacksmith, isEnchanter: !!t3.isEnchanter, appearance: t3.appearance || { hairColor: [`#4a3222`, `#1e1b18`, `#c29b48`, `#8e3b24`, `#8b929a`][n3 % 5], skinTone: [`#e8c3a5`, `#c88c68`, `#f0d8c8`, `#7d5238`][n3 % 4], scale: 0.9, role: t3.title }, shopItems: mi(0, !!t3.shopFull), questId: a3, memory: { metCount: 0, insulted: false, intimidated: false, bribed: false, persuadedCooldown: 0, secretShared: false, questOffered: false, lastReaction: `` } };
  });
  for (let e3 = 26; e3 <= 38; e3++) for (let t3 = 27; t3 <= 37; t3++) i2[e3][t3] = true;
  return { floor: { depth: 0, name: `Daggerford e Terras de Iliac`, theme: `city`, width: 64, height: 64, tiles: r2, explored: i2, openDoors: l2, rooms: u2, spawnX: 32.5, spawnY: 36.2, spawnAngle: -Math.PI / 2, stairsDown: f2, chests: h2, shrines: p2, torches: g2, npcs: w2, enemies: zkDragonSpawn(o2), elevation: a2, biomes: o2, waterLevel: t2, trees: _2, worldProps: v2, animals: b2, harvestNodes: y2, craftingStations: m2, interiors: d2 }, newQuests: C2 };
}
function gi(e2) {
  if (e2.depth !== 0 || !e2.biomes) return [];
  let t2 = e2.enemies.filter((e3) => e3.isNightCreature && e3.state !== `DEAD`);
  if (t2.length >= 6) return [];
  let n2 = e2.originX ?? 0, r2 = e2.originY ?? 0, i2 = [{ name: `Fera Sombria da Noite`, archetype: `blood_guard`, palette: `crimson`, hp: 58, dmg: 13 }, { name: `Espectro da N\xE9voa`, archetype: `ash_warlock`, palette: `violet`, hp: 46, dmg: 14 }, { name: `Cavaleiro Noturno`, archetype: `skeleton_knight`, palette: `bone`, hp: 64, dmg: 12 }], a2 = [];
  for (let o2 = 0; o2 < 60 && a2.length < 7 - t2.length; o2++) {
    let t3 = ti(6, e2.width - 7), o3 = ti(6, e2.height - 7), s2 = e2.biomes[o3]?.[t3];
    if (s2 !== `forest` && s2 !== `plains` && s2 !== `hills` && s2 !== `swamp` && s2 !== `desert` && s2 !== `tundra` && s2 !== `volcanic` || e2.tiles[o3]?.[t3] !== 0) continue;
    let c2 = n2 + t3, l2 = r2 + o3;
    if (c2 >= 14 && c2 <= 50 && l2 >= 14 && l2 <= 50) continue;
    let u2 = ni(i2);
    a2.push({ id: G(`night`), name: u2.name, archetype: u2.archetype, palette: u2.palette, x: c2 + 0.5, y: l2 + 0.5, vx: 0, vy: 0, hp: u2.hp, maxHp: u2.hp, damage: u2.dmg, xpValue: 55, goldValue: ti(22, 48), state: `PATROL`, anim: `IDLE`, animTime: Math.random() * 2, stateTimer: 0, attackCooldown: 0, patrolAngle: Math.random() * Math.PI * 2, isNightCreature: true, faction: `culto_cinzas` });
  }
  return a2;
}
function _i(e2, t2 = [], n2) {
  if (e2 === 0) return hi(t2);
  let r2 = Array.from({ length: 29 }, () => Array(29).fill(1)), i2 = Array.from({ length: 29 }, () => Array(29).fill(false)), a2 = n2?.theme, o2 = e2 === 1 ? a2 || `catacomb` : e2 === 2 ? a2 === `obsidian_abyss` ? `obsidian_abyss` : `crimson_keep` : e2 === 3 ? `bone_sanctum` : `obsidian_abyss`, s2 = o2 === `catacomb` ? 1 : o2 === `crimson_keep` ? 3 : o2 === `bone_sanctum` ? 2 : 9;
  for (let e3 = 0; e3 < 29; e3++) for (let t3 = 0; t3 < 29; t3++) r2[e3][t3] = s2;
  let c2 = [], l2 = 8 + Math.min(4, e2), u2 = (e3, t3, n3, r3) => c2.some((i3) => e3 <= i3.x + i3.w + 1 && e3 + n3 + 1 >= i3.x && t3 <= i3.y + i3.h + 1 && t3 + r3 + 1 >= i3.y);
  for (let e3 = 0; e3 < 90 && c2.length < l2; e3++) {
    let e4 = ti(3, 6), t3 = ti(3, 6), n3 = ti(2, 29 - e4 - 3), i3 = ti(2, 29 - t3 - 3);
    if (u2(n3, i3, e4, t3)) continue;
    for (let a4 = i3; a4 < i3 + t3; a4++) for (let t4 = n3; t4 < n3 + e4; t4++) r2[a4][t4] = 0;
    let a3 = c2.length, o3 = a3 === 0 ? `entrance` : a3 === 1 ? `sanctum` : ni([`crypt`, `vault`, `shrine`, `barracks`, `hall`]);
    c2.push({ id: a3, x: n3, y: i3, w: e4, h: t3, cx: Math.floor(n3 + e4 / 2), cy: Math.floor(i3 + t3 / 2), tag: o3, label: ni(oi[o3]) });
  }
  let d2 = c2[0], f2 = c2[c2.length - 1], p2 = -1;
  for (let e3 = 1; e3 < c2.length; e3++) {
    let t3 = Math.hypot(c2[e3].cx - d2.cx, c2[e3].cy - d2.cy);
    t3 > p2 && (p2 = t3, f2 = c2[e3]);
  }
  f2.tag = `sanctum`, f2.label = ni(oi.sanctum);
  let m2 = (e3, t3, n3, i3) => {
    let a3 = e3, o3 = t3;
    if (Math.random() < 0.5) {
      for (; a3 !== n3; ) r2[o3][a3] = 0, a3 += a3 < n3 ? 1 : -1;
      for (; o3 !== i3; ) r2[o3][a3] = 0, o3 += o3 < i3 ? 1 : -1;
    } else {
      for (; o3 !== i3; ) r2[o3][a3] = 0, o3 += o3 < i3 ? 1 : -1;
      for (; a3 !== n3; ) r2[o3][a3] = 0, a3 += a3 < n3 ? 1 : -1;
    }
    r2[o3][a3] = 0;
  };
  for (let e3 = 1; e3 < c2.length; e3++) m2(c2[e3 - 1].cx, c2[e3 - 1].cy, c2[e3].cx, c2[e3].cy);
  c2.length > 3 && (m2(c2[0].cx, c2[0].cy, c2[2].cx, c2[2].cy), m2(c2[1].cx, c2[1].cy, c2[c2.length - 1].cx, c2[c2.length - 1].cy));
  let h2 = {};
  for (let e3 = 2; e3 < 27; e3++) for (let t3 = 2; t3 < 27; t3++) {
    if (r2[e3][t3] !== 0 || c2.some((n4) => t3 >= n4.x && t3 < n4.x + n4.w && e3 >= n4.y && e3 < n4.y + n4.h)) continue;
    let n3 = r2[e3 - 1][t3] !== 0, i3 = r2[e3 + 1][t3] !== 0, a3 = r2[e3][t3 - 1] !== 0, o3 = r2[e3][t3 + 1] !== 0;
    if ((n3 && i3 && !a3 && !o3 || a3 && o3 && !n3 && !i3) && Math.random() < 0.22) {
      let n4 = Math.random() < 0.35;
      r2[e3][t3] = n4 ? 5 : 4, h2[`${t3},${e3}`] = 0;
    }
  }
  let g2;
  for (let e3 of c2) {
    if (e3.id === d2.id) continue;
    let t3 = e3.cx, n3 = e3.y - 2;
    if (n3 > 2 && r2[e3.y - 1][t3] !== 0 && r2[n3][t3] !== 0 && r2[n3 - 1][t3] !== 0 && r2[n3][t3 - 1] !== 0 && r2[n3][t3 + 1] !== 0) {
      r2[e3.y - 1][t3] = 6, r2[n3][t3] = 0, g2 = { x: t3, y: n3, label: `C\xE2mara Secreta atr\xE1s de ${e3.label}` };
      break;
    }
  }
  let _2 = { x: f2.cx, y: f2.cy };
  r2[_2.y][_2.x] = 7, r2[d2.y][d2.x] = 8;
  let v2 = [];
  g2 && v2.push({ id: G(`chest_secret`), x: g2.x + 0.5, y: g2.y + 0.5, opened: false, locked: false, gold: 95 + e2 * 45, items: [{ ...ni(si), id: G(`wpn`), qty: 1 }, { id: G(`pot`), name: `Po\xE7\xE3o de Vitalidade`, kind: `potion_hp`, description: `Restaura 45 pontos de Vida.`, value: 35, power: 45, qty: 2 }] });
  for (let t3 = 1; t3 < c2.length; t3++) {
    let n3 = c2[t3];
    if (n3.id === f2.id || Math.random() < 0.6) {
      let t4 = n3.x + +(n3.w > 3) + 0.5, r3 = n3.y + +(n3.h > 3) + 0.5;
      if (Math.floor(t4) === _2.x && Math.floor(r3) === _2.y) continue;
      let i3 = [];
      if (Math.random() < 0.55 && i3.push({ id: G(`pot`), name: Math.random() < 0.65 ? `Po\xE7\xE3o de Vitalidade` : `Elixir de Magicka`, kind: Math.random() < 0.65 ? `potion_hp` : `potion_mp`, description: `Restaura 45 pontos vitais.`, value: 36, power: 45, qty: 1 }), Math.random() < 0.45 && i3.push({ id: G(`lp`), name: `Gazua de Ferro`, kind: `lockpick`, description: `Ferramenta para abrir fechaduras.`, value: 18, power: 1, qty: ti(1, 2) }), n3.tag === `vault` || n3.id === f2.id || Math.random() < 0.28) {
        let e3 = Math.random();
        e3 < 0.35 ? i3.push({ ...ni(si), id: G(`wpn`), qty: 1 }) : e3 < 0.62 ? i3.push({ ...ni(li), id: G(`arm`), qty: 1 }) : e3 < 0.85 ? i3.push({ ...ni(ci), id: G(`hlm`), qty: 1 }) : i3.push({ ...ni(ui), id: G(`amu`), qty: 1 });
      }
      v2.push({ id: G(`chest`), x: t4, y: r3, opened: false, locked: n3.tag === `vault` || Math.random() < 0.35, gold: ti(25, 65) + e2 * 20, items: i3 });
    }
  }
  let y2 = [], b2 = c2.find((e3) => e3.tag === `shrine`) || c2[Math.min(2, c2.length - 1)];
  b2 && y2.push({ id: G(`shrine`), x: b2.cx + 0.5, y: b2.cy + 0.5, name: e2 % 2 == 1 ? `Altar Antigo de Stendarr` : `Fonte R\xFAnica de Julianos`, blessing: e2 % 2 == 1 ? `heal` : `mana`, used: false, corrupted: Math.random() < 0.55 });
  let x2 = [];
  for (let e3 of c2) x2.push({ x: e3.x + 0.5, y: e3.y + 0.5, phase: Math.random() * Math.PI * 2 }), e3.w >= 4 && e3.h >= 4 && x2.push({ x: e3.x + e3.w - 0.5, y: e3.y + e3.h - 0.5, phase: Math.random() * Math.PI * 2 });
  let S2 = [], C2 = [{ archetype: `skeleton_knight`, name: `Guardi\xE3o Esqueleto`, palette: `bone`, baseHp: 42, baseDmg: 9 }, { archetype: `blood_guard`, name: `Sentinela Renegado`, palette: `crimson`, baseHp: 56, baseDmg: 12 }, { archetype: `ash_warlock`, name: `Bruxo das Cinzas`, palette: `violet`, baseHp: 46, baseDmg: 13 }], w2 = t2.find((t3) => t3.status === `active` && t3.targetId === `crypt_boss_${e2}`);
  for (let t3 = 1; t3 < c2.length; t3++) {
    let n3 = c2[t3];
    if (n3.id === f2.id) {
      S2.push({ id: G(`boss`), name: `Campe\xE3o da Cripta (N\xEDvel ${e2})`, archetype: `crypt_champion`, palette: `crimson`, x: f2.cx + 0.5 + (f2.w > 3 ? 0.8 : 0), y: f2.cy + 0.5, vx: 0, vy: 0, hp: 95 + e2 * 35, maxHp: 95 + e2 * 35, damage: 14 + e2 * 4, xpValue: 90 + e2 * 35, goldValue: 85 + e2 * 35, state: `PATROL`, anim: `IDLE`, animTime: 0, stateTimer: 0, attackCooldown: 0, patrolAngle: Math.random() * Math.PI * 2, isBoss: true, faction: `culto_cinzas`, bountyQuestId: w2?.id });
      continue;
    }
    let r3 = n3.w * n3.h >= 20 ? 2 : 1;
    for (let t4 = 0; t4 < r3; t4++) {
      if (Math.random() < 0.2 && t4 > 0) continue;
      let r4 = ni(C2), i3 = n3.cx + (t4 === 0 ? -0.4 : 0.6), a3 = n3.cy + 0.5;
      S2.push({ id: G(`enemy`), name: r4.name, archetype: r4.archetype, palette: r4.palette, x: i3, y: a3, vx: 0, vy: 0, hp: r4.baseHp + (e2 - 1) * 20, maxHp: r4.baseHp + (e2 - 1) * 20, damage: r4.baseDmg + (e2 - 1) * 3, xpValue: 38 + e2 * 14, goldValue: ti(14, 34) + e2 * 10, state: `PATROL`, anim: `IDLE`, animTime: Math.random() * 2, stateTimer: 0, attackCooldown: 0, patrolAngle: Math.random() * Math.PI * 2, faction: `culto_cinzas` });
    }
  }
  let T2 = [...fi].sort(() => Math.random() - 0.5), E2 = Math.min(3, Math.max(2, c2.length - 1)), D2 = [], O2 = [];
  for (let n3 = 0; n3 < E2; n3++) {
    let r3 = T2[n3], i3 = n3 === 0 ? d2 : c2[Math.min(c2.length - 1, n3 + 1)] || d2, a3 = i3.x + (n3 === 0 ? i3.w - 0.6 : 1.2), o3 = i3.y + (n3 === 0 ? 0.8 : 1.2), s3;
    if (t2.filter((e3) => e3.status === `active`).length + O2.length < 5) {
      if (n3 === 0 && v2.length > 0) {
        let t3 = v2[v2.length - 1], n4 = G(`quest`), i4 = e2 === 1 ? `C\xE1lice Juramentado de Daggerford` : `Tomo Selado do N\xEDvel ${e2}`;
        t3.items.push({ id: G(`relic`), name: i4, kind: `relic`, description: `Rel\xEDquia procurada por ${r3.name}.`, value: 140, power: 1, qty: 1, questId: n4 }), O2.push({ id: n4, title: `Recuperar ${i4}`, description: `${r3.name} precisa que voc\xEA recupere ${i4} de um dos ba\xFAs trancados deste andar.`, giverNpcId: ``, giverName: r3.name, faction: r3.faction, floorDepth: e2, kind: `relic`, targetId: i4, targetName: i4, progress: 0, goal: 1, status: `active`, rewardGold: 130 + e2 * 50, rewardXp: 110 + e2 * 40, rewardItem: { ...ni(ui), id: G(`q_amu`), qty: 1 } }), s3 = n4;
      } else if (n3 === 2 && y2.length > 0) {
        let t3 = y2[0];
        t3.corrupted = true;
        let n4 = G(`quest`);
        t3.questId = n4, O2.push({ id: n4, title: `Purificar ${t3.name}`, description: `${r3.name} pediu para voc\xEA purificar ${t3.name} tocando suas runas antigas.`, giverNpcId: ``, giverName: r3.name, faction: r3.faction, floorDepth: e2, kind: `shrine`, targetId: t3.id, targetName: t3.name, progress: 0, goal: 1, status: `active`, rewardGold: 115 + e2 * 45, rewardXp: 100 + e2 * 35 }), s3 = n4;
      }
    }
    let l3 = G(`npc`);
    if (s3) {
      let e3 = O2.find((e4) => e4.id === s3);
      e3 && (e3.giverNpcId = l3);
    }
    D2.push({ id: l3, name: r3.name, title: r3.title, faction: r3.faction, temperament: r3.temperament, spriteKind: r3.spriteKind, palette: r3.palette, x: Math.min(i3.x + i3.w - 0.4, Math.max(i3.x + 0.4, a3)), y: Math.min(i3.y + i3.h - 0.4, Math.max(i3.y + 0.4, o3)), homeX: a3, homeY: o3, facingAngle: Math.PI, wanderTimer: 2 + Math.random() * 2, wanderAngle: Math.random() * Math.PI * 2, isMoving: false, hp: 80 + e2 * 20, maxHp: 80 + e2 * 20, disposition: r3.temperament === `ladino` ? 45 : r3.temperament === `nobre` ? 55 : 52, hostile: false, dead: false, anim: `IDLE`, animTimer: Math.random() * 2, greeting: r3.greeting, rumor: ni(r3.rumorPool), secretHint: g2 ? `H\xE1 uma parede rachada no setor (${g2.x}, ${g2.y}) que cede ao toque, revelando ${g2.label}.` : `As escadas para o pr\xF3ximo n\xEDvel est\xE3o guardadas em (${_2.x}, ${_2.y}), em ${f2.label}.`, secretTarget: g2 || { x: _2.x, y: _2.y, label: f2.label }, trainSkill: r3.trainSkill, trainCost: 45 + e2 * 15, shopItems: mi(e2, n3 === 0 || r3.faction === `mercadores_iliac`), questId: s3, memory: { metCount: 0, insulted: false, intimidated: false, bribed: false, persuadedCooldown: 0, secretShared: false, questOffered: false, lastReaction: `` } });
  }
  let k2 = n2?.kingdomId ? ` (${Le[n2.kingdomId].name})` : ``;
  return { floor: { depth: e2, name: n2?.portalName ? `${n2.portalName} \xB7 N\xEDvel ${e2}${k2}` : `${ai[(e2 - 1) % ai.length]} \xB7 N\xEDvel ${e2}`, theme: o2, kingdomId: n2?.kingdomId, width: 29, height: 29, tiles: r2, explored: i2, openDoors: h2, rooms: c2, spawnX: d2.cx + 0.5, spawnY: d2.cy + 0.5, spawnAngle: 0, stairsDown: _2, chests: v2, shrines: y2, torches: x2, npcs: D2, enemies: S2 }, newQuests: O2 };
}
function vi(e2, t2, n2) {
  let r2 = e2.originX ?? 0, i2 = e2.originY ?? 0, a2 = t2 - r2, o2 = n2 - i2;
  return a2 < 0 || o2 < 0 || a2 >= e2.width || o2 >= e2.height ? +!e2.isInfinite : e2.tiles[o2]?.[a2] ?? 0;
}
function yi(e2, t2, n2, r2, i2) {
  let a2 = e2.originX ?? 0, o2 = e2.originY ?? 0, s2 = t2 - a2, c2 = n2 - o2;
  s2 >= 0 && c2 >= 0 && s2 < e2.width && c2 < e2.height && (e2.tiles[c2][s2] = r2), e2.depth === 0 && i2 && i2.setChunkTile(t2, n2, r2);
}
function bi(e2, t2, n2) {
  if (!e2.elevation) return 0;
  let r2 = e2.originX ?? 0, i2 = e2.originY ?? 0, a2 = Math.max(0, Math.min(e2.width - 1, t2 - r2)), o2 = Math.max(0, Math.min(e2.height - 1, n2 - i2));
  return e2.elevation[o2]?.[a2] ?? 0;
}
function xi(e2, t2, n2) {
  if (!e2.biomes) return `city`;
  let r2 = e2.originX ?? 0, i2 = e2.originY ?? 0, a2 = Math.max(0, Math.min(e2.width - 1, t2 - r2)), o2 = Math.max(0, Math.min(e2.height - 1, n2 - i2));
  return e2.biomes[o2]?.[a2] ?? `plains`;
}
function Si(e2, t2, n2) {
  let r2 = e2.originX ?? 0, i2 = e2.originY ?? 0, a2 = t2 - r2, o2 = n2 - i2;
  return a2 < 0 || o2 < 0 || a2 >= e2.width || o2 >= e2.height ? false : !!e2.explored[o2]?.[a2];
}
function Ci(e2, t2, n2, r2, i2) {
  let a2 = e2.originX ?? 0, o2 = e2.originY ?? 0, s2 = t2 - a2, c2 = n2 - o2;
  s2 >= 0 && c2 >= 0 && s2 < e2.width && c2 < e2.height && (e2.explored[c2][s2] = r2), e2.depth === 0 && i2 && i2.setChunkExplored(t2, n2, r2);
}
function wi(e2, t2, n2) {
  let r2 = e2.elevation;
  if (!r2) return 0;
  let i2 = e2.originX ?? 0, a2 = e2.originY ?? 0, o2 = e2.width - 1, s2 = e2.height - 1, c2 = Math.max(0, Math.min(o2 - 1e-3, t2 - i2 - 0.5)), l2 = Math.max(0, Math.min(s2 - 1e-3, n2 - a2 - 0.5)), u2 = Math.floor(c2), d2 = Math.floor(l2), f2 = c2 - u2, p2 = l2 - d2, m2 = r2[d2][u2], h2 = r2[d2][Math.min(o2, u2 + 1)], g2 = r2[Math.min(s2, d2 + 1)][u2], _2 = r2[Math.min(s2, d2 + 1)][Math.min(o2, u2 + 1)], v2 = m2 + (h2 - m2) * f2;
  return v2 + (g2 + (_2 - g2) * f2 - v2) * p2;
}
function Ti(e2, t2, n2) {
  return xi(e2, Math.floor(t2), Math.floor(n2));
}
var Ei = 5e3;
function K(e2) {
  return Ei += 1, `${e2}_${Ei}`;
}
function Di(e2) {
  let t2 = [{ id: K(`shp_hp`), name: `Po\xE7\xE3o de Vitalidade`, kind: `potion_hp`, description: `Restaura 45 pontos de Vida.`, value: 35, power: 45, qty: 4 }, { id: K(`shp_mp`), name: `Elixir de Magicka`, kind: `potion_mp`, description: `Restaura 45 pontos de Mana.`, value: 38, power: 45, qty: 3 }, { id: K(`shp_lp`), name: `Gazua de Ferro`, kind: `lockpick`, description: `Abre fechaduras sem quebrar portas.`, value: 18, power: 1, qty: 3 }, { id: K(`shp_torch`), name: `\xD3leo de Tocha`, kind: `torch`, description: `Recarrega 60% da chama da sua tocha.`, value: 20, power: 60, qty: 3 }, { id: K(`shp_rep`), name: `Kit de Reparo do Ferreiro`, kind: `consumable`, description: `Restaura 45 pontos de durabilidade de armas e armaduras.`, value: 65, power: 45, qty: 2 }];
  return e2 && (t2.push({ id: K(`shp_wpn`), name: `L\xE2mina Temperada do Reino`, kind: `weapon`, weaponKind: `sword`, description: `A\xE7o forjado nas fronteiras distantes de Iliac.`, value: 195, power: 24, qty: 1 }), t2.push({ id: K(`shp_bow`), name: `Arco de Ca\xE7a da Fronteira`, kind: `weapon`, weaponKind: `bow`, description: `Arco longo refor\xE7ado para ca\xE7adores e patrulheiros.`, value: 175, power: 21, qty: 1 }), t2.push({ id: K(`shp_axe`), name: `Machado Pesado de Ferro`, kind: `weapon`, weaponKind: `axe`, description: `L\xE2mina pesada forjada para romper escudos.`, value: 205, power: 25, qty: 1 }), t2.push({ id: K(`shp_arm`), name: `Cota Refor\xE7ada da Fronteira`, kind: `armor`, armorStyle: `brigandine`, description: `Prote\xE7\xE3o robusta para longas viagens.`, value: 210, power: 14, qty: 1 }), t2.push({ id: K(`shp_hlm`), name: `Elmo de Ferro Batido`, kind: `helmet`, helmetStyle: `knight_helm`, description: `Elmo refor\xE7ado dos guardas provinciais.`, value: 130, power: 6, qty: 1 })), t2;
}
var Oi = class {
  constructor(e2 = []) {
    this.chunks = /* @__PURE__ */ new Map(), this.openDoors = {}, this.pendingQuests = /* @__PURE__ */ new Map(), this.dungeons = /* @__PURE__ */ new Map(), this.discoveredLocations = /* @__PURE__ */ new Map(), this.activeKey = ``, this.activeFloor = null, this.seed = Math.floor(Math.random() * 9e3) + 1e3;
    let t2 = hi(e2);
    Object.assign(this.openDoors, t2.floor.openDoors);
    for (let e3 of t2.newQuests) this.pendingQuests.set(e3.id, e3);
    this.discoveredLocations.set(`daggerford_city`, { id: `daggerford_city`, name: `Daggerford (Pra\xE7a Central)`, kind: `city`, kingdomId: `daggerford`, x: 32.5, y: 35.5 }), this.discoveredLocations.set(`daggerford_temple`, { id: `daggerford_temple`, name: `Templo de Stendarr (Daggerford)`, kind: `temple`, kingdomId: `daggerford`, x: 27.5, y: 38.5 }), this.discoveredLocations.set(`daggerford_catacombs_gate`, { id: `daggerford_catacombs_gate`, name: `Port\xE3o das Catacumbas`, kind: `dungeon`, kingdomId: `daggerford`, x: 32.5, y: 16.5 });
    for (let e3 = 0; e3 < 2; e3++) for (let n2 = 0; n2 < 2; n2++) {
      let r2 = `${n2},${e3}`, i2 = n2 * 32, a2 = e3 * 32, o2 = [], s2 = [], c2 = [], l2 = [];
      for (let e4 = 0; e4 < 32; e4++) o2.push(t2.floor.tiles[a2 + e4].slice(i2, i2 + 32)), s2.push(t2.floor.elevation[a2 + e4].slice(i2, i2 + 32)), c2.push(t2.floor.biomes[a2 + e4].slice(i2, i2 + 32)), l2.push(t2.floor.explored[a2 + e4].slice(i2, i2 + 32));
      let u2 = (e4, t3) => e4 >= i2 && e4 < i2 + 32 && t3 >= a2 && t3 < a2 + 32, d2 = [];
      u2(t2.floor.stairsDown.x, t2.floor.stairsDown.y) && d2.push({ id: `daggerford_catacombs`, x: t2.floor.stairsDown.x, y: t2.floor.stairsDown.y, name: `Catacumbas de Daggerford`, kingdomId: `daggerford`, theme: `catacomb` }), this.chunks.set(r2, { cx: n2, cy: e3, key: r2, kingdomId: `daggerford`, poiType: `daggerford`, poiName: `Daggerford`, tiles: o2, elevation: s2, biomes: c2, explored: l2, npcs: t2.floor.npcs.filter((e4) => u2(e4.x, e4.y)), enemies: t2.floor.enemies.filter((e4) => u2(e4.x, e4.y)), chests: t2.floor.chests.filter((e4) => u2(e4.x, e4.y)), shrines: t2.floor.shrines.filter((e4) => u2(e4.x, e4.y)), torches: t2.floor.torches.filter((e4) => u2(e4.x, e4.y)), trees: (t2.floor.trees ?? []).filter((e4) => u2(e4.x, e4.y)), worldProps: (t2.floor.worldProps ?? []).filter((e4) => u2(e4.x, e4.y)), animals: (t2.floor.animals ?? []).filter((e4) => u2(e4.x, e4.y)), harvestNodes: (t2.floor.harvestNodes ?? []).filter((e4) => u2(e4.x, e4.y)), craftingStations: (t2.floor.craftingStations ?? []).filter((e4) => u2(e4.x, e4.y)), interiors: (t2.floor.interiors ?? []).filter((e4) => u2(e4.x, e4.y)), portals: d2, rooms: t2.floor.rooms.filter((e4) => u2(e4.cx, e4.cy)) });
    }
  }
  getStarterQuests() {
    return Array.from(this.pendingQuests.values());
  }
  getDiscoveredLocations() {
    return Array.from(this.discoveredLocations.values());
  }
  setChunkTile(e2, t2, n2) {
    let r2 = Math.floor(e2 / 32), i2 = Math.floor(t2 / 32), a2 = this.chunks.get(`${r2},${i2}`);
    if (!a2) return;
    let o2 = e2 - r2 * 32, s2 = t2 - i2 * 32;
    a2.tiles[s2] && (a2.tiles[s2][o2] = n2);
  }
  setChunkExplored(e2, t2, n2) {
    let r2 = Math.floor(e2 / 32), i2 = Math.floor(t2 / 32), a2 = this.chunks.get(`${r2},${i2}`);
    if (!a2) return;
    let o2 = e2 - r2 * 32, s2 = t2 - i2 * 32;
    a2.explored[s2] && (a2.explored[s2][o2] = n2);
  }
  getOrCreateChunk(e2, t2) {
    let n2 = `${e2},${t2}`, r2 = this.chunks.get(n2);
    if (r2) return r2;
    let i2 = e2 * 32, a2 = t2 * 32, o2 = i2 + 16, s2 = a2 + 16, c2 = Ve(this.seed, o2, s2), l2 = Le[c2], u2 = Array.from({ length: 32 }, () => Array(32).fill(0)), d2 = Array.from({ length: 32 }, () => Array(32).fill(0.5)), f2 = Array.from({ length: 32 }, () => Array(32).fill(`plains`)), p2 = Array.from({ length: 32 }, () => Array(32).fill(false));
    for (let e3 = 0; e3 < 32; e3++) {
      let t3 = a2 + e3;
      for (let n3 = 0; n3 < 32; n3++) {
        let r3 = i2 + n3, a3 = He(this.seed, r3, t3, c2);
        d2[e3][n3] = a3.h, f2[e3][n3] = a3.biome;
      }
    }
    let m2 = d2[16][16], h2 = e2 >= -1 && e2 <= 2 && t2 >= -1 && t2 <= 2, g2 = z(e2, t2, this.seed + 809), _2 = `wilderness`, v2;
    if (!h2 && Math.abs(e2) % 2 == 1 && Math.abs(t2) % 2 == 1 && m2 >= 0.36000000000000004 && m2 < 1.55 && g2 > 0.25) {
      _2 = `city`;
      let n3 = Math.floor(z(e2, t2, this.seed + 13) * l2.cityNames.length);
      v2 = l2.cityNames[n3 % l2.cityNames.length];
    } else if (!h2 && m2 >= 0.34 && m2 < 1.55 && g2 > 0.68) {
      _2 = `temple`;
      let n3 = Math.floor(z(e2, t2, this.seed + 23) * l2.templeNames.length);
      v2 = l2.templeNames[n3 % l2.templeNames.length];
    } else if (m2 >= 0.34 && m2 < 1.65 && g2 > 0.48) {
      _2 = `ruins`;
      let n3 = Math.floor(z(e2, t2, this.seed + 29) * l2.ruinNames.length);
      v2 = l2.ruinNames[n3 % l2.ruinNames.length];
    } else if (m2 >= 0.36000000000000004 && g2 > 0.28) {
      _2 = `dungeon`;
      let n3 = Math.floor(z(e2, t2, this.seed + 43) * l2.dungeonNames.length);
      v2 = l2.dungeonNames[n3 % l2.dungeonNames.length];
    }
    let y2 = [], b2 = [], x2 = [], S2 = [], C2 = [], w2 = [], T2 = [], E2 = [], D2 = [], O2 = [], k2 = [], A2 = [], j2 = [], M2 = Math.max(1, Math.min(5, Math.floor(Math.hypot(e2, t2) / 2)));
    if (_2 === `city`) {
      let n3 = Math.max(0.56, Math.min(1.15, Number(m2.toFixed(2))));
      for (let e3 = 2; e3 <= 29; e3++) for (let t3 = 2; t3 <= 29; t3++) {
        let r4 = Math.max(4 - t3, t3 - 27, 4 - e3, e3 - 27, 0);
        if (r4 === 0) d2[e3][t3] = n3, f2[e3][t3] = `city`;
        else {
          let i3 = Math.min(1, r4 / 2);
          d2[e3][t3] = Number((n3 * (1 - i3) + d2[e3][t3] * i3).toFixed(3));
        }
      }
      for (let e3 = 3; e3 <= 28; e3++) for (let t3 = 3; t3 <= 28; t3++) t3 !== 3 && t3 !== 28 && e3 !== 3 && e3 !== 28 || t3 >= 15 && t3 <= 16 || e3 >= 15 && e3 <= 16 || (u2[e3][t3] = l2.wallTile);
      let r3 = [
        { lx: 5, ly: 5, w: 6, h: 4, doorLx: 8, doorLy: 8, tile: l2.shopTile, tag: `hall`, label: `Taverna de ${v2}` },
        { lx: 5, ly: 11, w: 6, h: 4, doorLx: 10, doorLy: 12, tile: l2.shopTile, tag: `barracks`, label: `Forja de ${v2}` },
        { lx: 19, ly: 6, w: 6, h: 5, doorLx: 22, doorLy: 10, tile: l2.shopTile, tag: `shrine`, label: `Santu\xE1rio & Botic\xE1rio de ${v2}` },
        { lx: 6, ly: 19, w: 6, h: 5, doorLx: 9, doorLy: 19, tile: l2.houseTile, tag: `shrine`, label: `Torre Arcana de ${v2}` },
        { lx: 19, ly: 19, w: 6, h: 5, doorLx: 22, doorLy: 19, tile: l2.houseTile, tag: `hall`, label: `C\xE2mara C\xEDvica de ${v2}` }
      ];
      r3.forEach((e3, rIdx) => {
        k2.push({ x: i2 + e3.lx, y: a2 + e3.ly, w: e3.w, h: e3.h });
        for (let t3 = e3.ly; t3 < e3.ly + e3.h; t3++) for (let n4 = e3.lx; n4 < e3.lx + e3.w; n4++) {
          let r4 = n4 === e3.lx || n4 === e3.lx + e3.w - 1 || t3 === e3.ly || t3 === e3.ly + e3.h - 1;
          u2[t3][n4] = r4 ? e3.tile : 0;
        }
        u2[e3.doorLy][e3.doorLx] = 4, this.openDoors[`${i2 + e3.doorLx},${a2 + e3.doorLy}`] = 0;
        j2.push({ id: rIdx + 1, x: i2 + e3.lx + 1, y: a2 + e3.ly + 1, w: e3.w - 2, h: e3.h - 2, cx: i2 + Math.floor(e3.lx + e3.w / 2), cy: a2 + Math.floor(e3.ly + e3.h / 2), doorX: i2 + e3.doorLx, doorY: a2 + e3.doorLy, tag: e3.tag, label: e3.label });
        C2.push({ x: i2 + e3.lx + 1.35, y: a2 + e3.ly + 1.35, phase: rIdx * 0.9 });
        T2.push({ id: K(`tbl_c`), x: i2 + e3.lx + 2.1, y: a2 + e3.ly + 1.8, kind: `tavern_table`, scale: 0.62, variant: rIdx % 2 });
      });
      for (let [e3, t3] of [[13.5, 13.5], [18.5, 13.5], [13.5, 18.5], [18.5, 18.5]]) T2.push({ id: K(`lamp_c`), x: i2 + e3, y: a2 + t3, kind: `lamp_post`, scale: 1.25, variant: 0 });
      C2.push({ x: i2 + 14.5, y: a2 + 4.2, phase: 0.4 }, { x: i2 + 17.5, y: a2 + 4.2, phase: 2.1 }), O2.push({ id: K(`st_alc`), x: i2 + 23.2, y: a2 + 8.0, name: `Mesa de Alquimia`, kind: `alchemy` }, { id: K(`st_frg`), x: i2 + 7.4, y: a2 + 12.6, name: `Bigorna da Forja`, kind: `forge` }), S2.push({ id: K(`shrine_c`), x: i2 + 20.8, y: a2 + 8.0, name: `Altar de ${v2}`, blessing: `heal`, used: false, corrupted: false }), x2.push({ id: K(`chest_c`), x: i2 + 20.6, y: a2 + 22.0, opened: false, locked: true, gold: 45 + M2 * 25, items: [{ id: K(`pot_c`), name: `Po\xE7\xE3o de Vitalidade`, kind: `potion_hp`, description: `Restaura 45 pontos de Vida.`, value: 35, power: 45, qty: 2 }] });
      let o3 = i2 + 16, s3 = a2 + 1;
      u2[1][16] = 7, u2[1][15] = l2.wallTile, u2[1][17] = l2.wallTile, u2[0][16] = l2.wallTile;
      let p3 = `crypt_${e2}_${t2}`;
      A2.push({ id: p3, x: o3, y: s3, name: `Cripta de ${v2}`, kingdomId: c2, theme: l2.dungeonTheme });
      let h3 = [`innkeeper`, `blacksmith`, `priestess`, `alchemist`, `scribe`, `hunter`, `noble_woman`, `townsfolk_elder`, `peasant_woman`, `peasant_man`, `warrior`], g3 = l2.enemyPool[0], _3 = K(`q_boss`), w3 = K(`quest_k`), E3 = i2 + 29.5, D3 = a2 + 29.5;
      b2.push({ id: _3, name: `L\xEDder ${g3.name}`, archetype: g3.archetype, palette: g3.palette, x: E3, y: D3, vx: 0, vy: 0, hp: g3.hp + M2 * 28, maxHp: g3.hp + M2 * 28, damage: g3.dmg + M2 * 3, xpValue: 85 + M2 * 25, goldValue: 75 + M2 * 20, state: `PATROL`, anim: `IDLE`, animTime: 0, stateTimer: 0, attackCooldown: 0, patrolAngle: Math.random() * Math.PI * 2, isBoss: true, faction: `culto_cinzas`, bountyQuestId: w3 });
      let j3 = [`gold`, `crimson`, `cobalt`, `emerald`, `violet`], ee3 = [`#3b281c`, `#1c1917`, `#c59b47`, `#8e3a24`, `#8e959e`], N2 = [`#eac2a4`, `#c98e68`, `#f0d8c8`, `#7d5238`, `#d6a481`], bStart = Math.abs(e2 * 3 + t2 * 7) % h3.length;
      for (let n4 = 0; n4 < 5; n4++) {
        let r4 = K(`knpc`), c3 = l2.npcNames[(Math.abs(e2 * 3 + t2 * 5) + n4) % l2.npcNames.length], u3 = n4 === 1, d3 = n4 === 2, f3 = n4 === 3, p4 = `${u3 ? `Ferreiro ` : d3 ? `Sacerdote ` : f3 ? `Encantador ` : n4 === 0 ? `Estalajadeiro ` : `Conselheiro `}${c3}`, m3 = `${r3[n4].label} \xB7 ${l2.name}`, b3 = h3[(bStart + n4) % h3.length], x3 = j3[(n4 + Math.abs(e2 * 2 + t2)) % j3.length], hDef = r3[n4], S3 = i2 + hDef.lx + hDef.w * 0.56, C3 = a2 + hDef.ly + hDef.h * 0.54, T3;
        if (n4 === 2) S3 = i2 + hDef.lx + 3.0, C3 = a2 + hDef.ly + 3.1;
        let hb = { minX: i2 + hDef.lx + 1.25, maxX: i2 + hDef.lx + hDef.w - 1.25, minY: a2 + hDef.ly + 1.25, maxY: a2 + hDef.ly + hDef.h - 1.25 };
        n4 === 0 && (T3 = w3, this.pendingQuests.set(w3, { id: w3, title: `Amea\xE7a \xE0s Portas de ${v2}`, description: `${c3} pede que voc\xEA derrote o L\xEDder ${g3.name} rondando os arredores de ${v2} (${Math.floor(E3)}, ${Math.floor(D3)}).`, giverNpcId: r4, giverName: `${c3} (${v2})`, faction: l2.primaryFaction, floorDepth: 0, kind: `bounty`, targetId: _3, targetName: `L\xEDder ${g3.name}`, targetX: Math.floor(E3), targetY: Math.floor(D3), progress: 0, goal: 1, status: `active`, rewardGold: 140 + M2 * 45, rewardXp: 120 + M2 * 35 })), y2.push({ id: r4, name: `${p4} de ${v2}`, title: m3, faction: l2.primaryFaction, temperament: n4 === 1 ? `mercenario` : n4 === 2 || n4 === 3 ? `erudito` : n4 === 4 ? `nobre` : `ladino`, spriteKind: b3, palette: x3, homeBounds: hb, x: S3, y: C3, homeX: S3, homeY: C3, facingAngle: Math.PI * 0.5, wanderTimer: 1.5 + n4 * 0.7, wanderAngle: Math.random() * Math.PI * 2, isMoving: false, hp: 110 + M2 * 15, maxHp: 110 + M2 * 15, disposition: 56, hostile: false, dead: false, anim: `IDLE`, animTimer: Math.random() * 2, greeting: u3 ? `Bem-vindo \xE0 minha forja de ${v2}! Traga a\xE7o gasto que eu o reparo e tempero na hora.` : f3 ? `As energias de ${l2.name} fluem fortes nesta torre. Traga ess\xEAncias se quiser encantar seu equipamento.` : `Bem-vindo a ${hDef.label}, viajante! Estas terras pertencem a ${l2.name}.`, rumor: `H\xE1 ru\xEDnas antigas e masmorras escondidas al\xE9m das estradas de ${v2}.`, secretHint: `A entrada da Cripta de ${v2} fica logo ao norte da muralha em (${o3}, ${s3}).`, secretTarget: { x: o3, y: s3, label: `Cripta de ${v2}` }, trainSkill: n4 === 0 ? `mercantile` : u3 ? `heavyArms` : d3 ? `restoration` : f3 ? `destruction` : `longBlade`, trainCost: 42 + M2 * 10, isPriest: d3, isBlacksmith: u3, isEnchanter: f3, appearance: { hairColor: ee3[(n4 + Math.abs(e2)) % ee3.length], skinTone: N2[(n4 + Math.abs(t2)) % N2.length], scale: 0.9, role: m3 }, shopItems: Di(n4 === 0 || u3 || n4 === 4), questId: T3, memory: { metCount: 0, insulted: false, intimidated: false, bribed: false, persuadedCooldown: 0, secretShared: false, questOffered: false, lastReaction: `` } });
      }
    } else if (_2 === `temple`) {
      let n3 = Math.max(0.55, Math.min(1.25, Number(m2.toFixed(2))));
      for (let e3 = 10; e3 <= 22; e3++) for (let t3 = 10; t3 <= 22; t3++) d2[e3][t3] = n3, f2[e3][t3] = `temple`;
      k2.push({ x: i2 + 12, y: a2 + 12, w: 9, h: 9 });
      for (let e3 = 12; e3 <= 20; e3++) for (let t3 = 12; t3 <= 20; t3++) t3 === 12 || t3 === 20 || e3 === 12 || e3 === 20 ? u2[e3][t3] = 2 : t3 !== 14 && t3 !== 18 || e3 !== 14 && e3 !== 18 || (u2[e3][t3] = 12);
      u2[20][16] = 4, this.openDoors[`${i2 + 16},${a2 + 20}`] = 0, S2.push({ id: K(`shrine_t`), x: i2 + 16.5, y: a2 + 15.2, name: `Altar de ${v2}`, blessing: `heal`, used: false, corrupted: false }), C2.push({ x: i2 + 14.5, y: a2 + 15.5, phase: 0.4 }, { x: i2 + 18.5, y: a2 + 15.5, phase: 1.8 }, { x: i2 + 15.2, y: a2 + 21.3, phase: 2.9 }, { x: i2 + 17.8, y: a2 + 21.3, phase: 4.1 }), 0, x2.push({ id: K(`chest_t`), x: i2 + 13.5, y: a2 + 13.5, opened: false, locked: false, gold: 40 + M2 * 20, items: [{ id: K(`pot_t`), name: `Po\xE7\xE3o de Vitalidade`, kind: `potion_hp`, description: `Restaura 45 pontos de Vida.`, value: 35, power: 45, qty: 2 }, { id: K(`mp_t`), name: `Elixir de Magicka`, kind: `potion_mp`, description: `Restaura 45 pontos de Mana.`, value: 38, power: 45, qty: 1 }] });
      let r3 = l2.npcNames[Math.abs(e2 * 5 + t2 * 3) % l2.npcNames.length];
      y2.push({ id: K(`priest`), name: `Sacerdote ${r3}`, title: `Guardi\xE3o de ${v2} \xB7 ${l2.name}`, faction: `ordem_vigilia`, temperament: `erudito`, spriteKind: Math.abs(e2 + t2) % 2 == 0 ? `noble_woman` : `townsfolk_elder`, palette: `cobalt`, x: i2 + 16.5, y: a2 + 17.2, homeX: i2 + 16.5, homeY: a2 + 17.2, facingAngle: Math.PI * 0.5, wanderTimer: 999, wanderAngle: Math.PI * 0.5, isMoving: false, hp: 130, maxHp: 130, disposition: 68, hostile: false, dead: false, anim: `IDLE`, animTimer: 0, greeting: `Paz dos Divinos, peregrino. ${v2} oferece abrigo, cura e instru\xE7\xE3o espiritual aos viajantes de ${l2.name}.`, rumor: `Este templo guarda a antiga fonte de b\xEAn\xE7\xE3os; nenhum morto-vivo ousa cruzar seus portais.`, secretHint: `As estradas de ${l2.name} ligam santu\xE1rios antigos a cidades fortificadas e ru\xEDnas esquecidas.`, trainSkill: `restoration`, trainCost: 35, isPriest: true, shopItems: Di(false), memory: { metCount: 0, insulted: false, intimidated: false, bribed: false, persuadedCooldown: 0, secretShared: false, questOffered: false, lastReaction: `` } });
    } else if (_2 === `ruins`) {
      let n3 = Math.max(0.48, Math.min(1.35, Number(m2.toFixed(2))));
      for (let e3 = 9; e3 <= 22; e3++) for (let t3 = 9; t3 <= 22; t3++) d2[e3][t3] = n3, f2[e3][t3] = `ruins`;
      for (let e3 = 11; e3 <= 20; e3++) for (let t3 = 11; t3 <= 20; t3++) {
        let n4 = t3 === 11 || t3 === 20 || e3 === 11 || e3 === 20, r4 = (t3 === 14 || t3 === 17) && (e3 === 14 || e3 === 17);
        (n4 && z(i2 + t3, a2 + e3, this.seed + 71) > 0.42 || r4) && (u2[e3][t3] = l2.ruinTile);
      }
      u2[11][15] = 0, u2[20][15] = 0, u2[15][11] = 0, u2[15][20] = 0, S2.push({ id: K(`shrine_r`), x: i2 + 15.5, y: a2 + 15.5, name: `Altar de ${v2}`, blessing: `mana`, used: false, corrupted: z(e2, t2, this.seed + 19) > 0.4 }), 0, x2.push({ id: K(`chest_r`), x: i2 + 18.5, y: a2 + 12.5, opened: false, locked: z(e2, t2, this.seed + 37) > 0.45, gold: 55 + M2 * 30, items: [{ id: K(`pot_r`), name: `Po\xE7\xE3o de Vitalidade`, kind: `potion_hp`, description: `Restaura 45 pontos de Vida.`, value: 35, power: 45, qty: 1 }, { id: K(`lp_r`), name: `Gazua de Ferro`, kind: `lockpick`, description: `Abre fechaduras antigas.`, value: 18, power: 1, qty: 2 }] }), z(e2, t2, this.seed + 67) > 0.32 && (u2[12][15] = 7, u2[12][14] = l2.ruinTile, u2[12][16] = l2.ruinTile, A2.push({ id: `ruin_${e2}_${t2}`, x: i2 + 15, y: a2 + 12, name: `Subsolo de ${v2}`, kingdomId: c2, theme: l2.dungeonTheme })), C2.push({ x: i2 + 13.5, y: a2 + 13.5, phase: 0.7 }, { x: i2 + 18.5, y: a2 + 18.5, phase: 2.9 });
      let r3 = 2 + +(z(e2, t2, this.seed + 83) > 0.5);
      for (let e3 = 0; e3 < r3; e3++) {
        let t3 = l2.enemyPool[e3 % l2.enemyPool.length];
        b2.push({ id: K(`ruin_en`), name: t3.name, archetype: t3.archetype, palette: t3.palette, x: i2 + 13 + e3 * 2.5, y: a2 + 17.5, vx: 0, vy: 0, hp: t3.hp + M2 * 18, maxHp: t3.hp + M2 * 18, damage: t3.dmg + M2 * 2, xpValue: 48 + M2 * 15, goldValue: 22 + M2 * 10, state: `PATROL`, anim: `IDLE`, animTime: Math.random() * 2, stateTimer: 0, attackCooldown: 0, patrolAngle: Math.random() * Math.PI * 2, faction: `culto_cinzas` });
      }
    } else if (_2 === `dungeon`) {
      let n3 = Math.max(0.45, Math.min(1.45, Number(m2.toFixed(2))));
      for (let e3 = 13; e3 <= 18; e3++) for (let t3 = 13; t3 <= 18; t3++) d2[e3][t3] = n3;
      u2[15][15] = 7, u2[15][14] = l2.ruinTile, u2[15][16] = l2.ruinTile, u2[14][15] = l2.ruinTile, A2.push({ id: `dng_${e2}_${t2}`, x: i2 + 15, y: a2 + 15, name: v2 || `Masmorra de ${l2.name}`, kingdomId: c2, theme: l2.dungeonTheme }), C2.push({ x: i2 + 14.2, y: a2 + 16.5, phase: 0.3 }, { x: i2 + 16.8, y: a2 + 16.5, phase: 1.9 }), x2.push({ id: K(`chest_d`), x: i2 + 17.5, y: a2 + 17.5, opened: false, locked: false, gold: 35 + M2 * 20, items: [] });
      let r3 = l2.enemyPool[M2 % l2.enemyPool.length];
      b2.push({ id: K(`dng_guard`), name: `Sentinela de ${v2}`, archetype: r3.archetype, palette: r3.palette, x: i2 + 15.5, y: a2 + 18.2, vx: 0, vy: 0, hp: r3.hp + M2 * 22, maxHp: r3.hp + M2 * 22, damage: r3.dmg + M2 * 2, xpValue: 52 + M2 * 16, goldValue: 28 + M2 * 12, state: `PATROL`, anim: `IDLE`, animTime: 0, stateTimer: 0, attackCooldown: 0, patrolAngle: Math.PI * 0.5, faction: `culto_cinzas` });
    } else if (m2 >= 0.34 && z(e2, t2, this.seed + 503) > 0.72) {
      let n3 = l2.npcNames[Math.abs(e2 + t2) % l2.npcNames.length], r3 = Math.abs(e2 * 3 + t2) % 2 == 0 ? `peasant_man` : `peasant_woman`;
      y2.push({ id: K(`wnpc`), name: `${n3}, o Errante`, title: `Viajante de ${l2.name}`, faction: l2.primaryFaction, temperament: `ladino`, spriteKind: r3, palette: l2.palette, x: i2 + 16.5, y: a2 + 16.5, homeX: i2 + 16.5, homeY: a2 + 16.5, facingAngle: Math.random() * Math.PI * 2, wanderTimer: 2, wanderAngle: Math.random() * Math.PI * 2, isMoving: false, hp: 95, maxHp: 95, disposition: 55, hostile: false, dead: false, anim: `IDLE`, animTimer: 0, greeting: `Sauda\xE7\xF5es na estrada! Estas terras pertencem a ${l2.name}. Precisa de suprimentos?`, rumor: `${l2.subtitle} \u2014 mantenha a espada pronta e explore cada ru\xEDna que encontrar.`, secretHint: `Dizem que cada reino distante guarda cidades muradas e masmorras mais ricas que Daggerford.`, trainSkill: `streetwise`, trainCost: 38, shopItems: Di(false), memory: { metCount: 0, insulted: false, intimidated: false, bribed: false, persuadedCooldown: 0, secretShared: false, questOffered: false, lastReaction: `` } });
    }
    for (let e3 = 1; e3 < 31; e3 += 2) for (let t3 = 1; t3 < 31; t3 += 2) {
      if (u2[e3][t3] !== 0) continue;
      let n3 = i2 + t3, r3 = a2 + e3, o3 = f2[e3][t3], s3 = d2[e3][t3];
      if (o3 === `city` || o3 === `ruins` || o3 === `temple`) continue;
      let l3 = z(n3, r3, this.seed + 777), p3 = z(n3, r3, this.seed + 515);
      if (o3 === `forest` && l3 > 0.28 ? w2.push({ id: K(`tr`), x: n3 + 0.5, y: r3 + 0.5, kind: s3 > 1.05 ? `snow_pine` : s3 > 0.78 ? `tall_pine` : l3 > 0.78 ? `autumn_oak` : l3 > 0.62 ? `cypress` : `oak`, scale: 1.02 + l3 * 0.55 }) : o3 === `tundra` && l3 > 0.42 ? w2.push({ id: K(`tr_t`), x: n3 + 0.5, y: r3 + 0.5, kind: l3 > 0.72 ? `snow_pine` : l3 > 0.56 ? `tall_pine` : `pine`, scale: 1.05 + l3 * 0.5 }) : o3 === `swamp` && l3 > 0.42 ? w2.push({ id: K(`tr_s`), x: n3 + 0.5, y: r3 + 0.5, kind: `gnarled`, scale: 1.08 + l3 * 0.48 }) : o3 === `desert` && s3 < 0.53 && l3 > 0.5 ? w2.push({ id: K(`tr_p`), x: n3 + 0.5, y: r3 + 0.5, kind: `palm`, scale: 1.08 + l3 * 0.38 }) : (o3 === `plains` || o3 === `hills`) && l3 > 0.74 && w2.push({ id: K(`tr_pl`), x: n3 + 0.5, y: r3 + 0.5, kind: c2 === `wrothgar` ? s3 > 0.85 ? `snow_pine` : `pine` : l3 > 0.9 ? `cypress` : l3 > 0.82 ? `gnarled` : `oak`, scale: 0.98 + l3 * 0.38 }), s3 >= 0.32 && ((o3 === `plains` || o3 === `hills` || o3 === `forest`) && p3 > 0.42 && T2.push({ id: K(`tg`), x: n3 + 0.4, y: r3 + 0.4, kind: `tall_grass`, scale: 0.5 + p3 * 0.28, variant: (n3 + r3) % 2 }), (o3 === `plains` || o3 === `hills`) && p3 > 0.74 && T2.push({ id: K(`flw`), x: n3 + 0.6, y: r3 + 0.3, kind: (n3 + r3) % 2 == 0 ? `purple_flowers` : `yellow_flowers`, scale: 0.48 + p3 * 0.2, variant: 0 }), (o3 === `swamp` || o3 === `forest`) && p3 > 0.84 && T2.push({ id: K(`gm`), x: n3 + 0.5, y: r3 + 0.5, kind: `giant_mushroom`, scale: 0.68, variant: 0 }), (o3 === `mountain` || o3 === `volcanic`) && p3 > 0.84)) {
        let e4 = s3 > 2.05 && p3 > 0.955;
        T2.push({ id: K(`sp`), x: n3 + 0.5, y: r3 + 0.5, kind: e4 ? `spire_rock` : `rock`, scale: e4 ? 1.35 : 0.65, variant: (n3 + r3) % 2 });
      }
      let m3 = z(n3, r3, this.seed + 999);
      if (o3 === `water` && s3 < 0.14 && m3 > 0.82) D2.push({ id: K(`prl`), x: n3 + 0.5, y: r3 + 0.5, name: `Ostra com P\xE9rola Abissal`, reagentName: `P\xE9rola Abissal`, kind: `pearl`, collected: false, underwater: true });
      else if ((o3 === `mountain` || o3 === `volcanic`) && m3 > 0.85) D2.push({ id: K(`ore`), x: n3 + 0.5, y: r3 + 0.5, name: `Veio de Min\xE9rio de Ferro`, reagentName: `Min\xE9rio de Ferro`, kind: `ore`, collected: false });
      else if (s3 >= 0.33 && m3 > 0.88) {
        let e4 = o3 === `swamp` || o3 === `forest` ? `Flor de Luar` : o3 === `desert` ? `L\xEDrio Dourado` : `Erva Carmesim`;
        D2.push({ id: K(`hrb`), x: n3 + 0.5, y: r3 + 0.5, name: e4, reagentName: e4, kind: `herb`, collected: false });
      }
    }
    if (m2 >= 0.33 && _2 !== `city`) {
      let n3 = ki(c2), r3 = 2 + +(z(e2, t2, this.seed + 311) > 0.55);
      for (let o3 = 0; o3 < r3; o3++) {
        let r4 = 4 + Math.floor(z(e2 * 7 + o3, t2, this.seed + 41) * 24), s3 = 4 + Math.floor(z(e2, t2 * 7 + o3, this.seed + 43) * 24);
        if (u2[s3][r4] !== 0 || d2[s3][r4] < 0.33) continue;
        let c3 = n3[o3 % n3.length];
        E2.push({ id: K(`ani`), name: c3.name, kind: c3.kind, x: i2 + r4 + 0.5, y: a2 + s3 + 0.5, hp: c3.hp, maxHp: c3.hp, aggressive: c3.aggressive, dead: false, angle: Math.random() * Math.PI * 2, wanderTimer: 1 + Math.random() * 2, isMoving: Math.random() < 0.6, animTime: Math.random() * 3, attackCooldown: 0 });
      }
    }
    let ee2 = { cx: e2, cy: t2, key: n2, kingdomId: c2, poiType: _2, poiName: v2, tiles: u2, elevation: d2, biomes: f2, explored: p2, npcs: y2, enemies: b2, chests: x2, shrines: S2, torches: C2, trees: w2, worldProps: T2, animals: E2, harvestNodes: D2, craftingStations: O2, interiors: k2, portals: A2, rooms: j2 };
    if (this.chunks.set(n2, ee2), _2 === `city` || _2 === `temple` || _2 === `ruins` || _2 === `dungeon`) {
      let e3 = _2 === `city` || _2 === `temple` ? i2 + 16.5 : i2 + 15.5, t3 = _2 === `city` ? a2 + 16.5 : _2 === `temple` ? a2 + 21.5 : a2 + 18.5;
      this.discoveredLocations.set(`poi_${n2}`, { id: `poi_${n2}`, name: v2 || l2.name, kind: _2, kingdomId: c2, x: e3, y: t3 });
    }
    return ee2;
  }
  syncActiveWindow(e2, t2) {
    let n2 = Math.floor(e2 / 32), r2 = Math.floor(t2 / 32), i2 = `${n2},${r2}`, a2 = this.getOrCreateChunk(n2, r2);
    if (this.activeKey === i2 && this.activeFloor) return { floor: this.activeFloor, changed: false, currentChunk: a2 };
    let o2 = (n2 - 1) * 32, s2 = (r2 - 1) * 32, c2 = Array.from({ length: 96 }, () => Array(96).fill(0)), l2 = Array.from({ length: 96 }, () => Array(96).fill(0.5)), u2 = Array.from({ length: 96 }, () => Array(96).fill(`plains`)), d2 = Array.from({ length: 96 }, () => Array(96).fill(false)), f2 = [], p2 = [], m2 = [], h2 = [], g2 = [], _2 = [], v2 = [], y2 = [], b2 = [], x2 = [], S2 = [], C2 = [], w2 = [];
    for (let e3 = -1; e3 <= 1; e3++) for (let t3 = -1; t3 <= 1; t3++) {
      let i3 = this.getOrCreateChunk(n2 + t3, r2 + e3), a3 = (t3 + 1) * 32, o3 = (e3 + 1) * 32;
      for (let e4 = 0; e4 < 32; e4++) {
        let t4 = o3 + e4;
        for (let n3 = 0; n3 < 32; n3++) {
          let r3 = a3 + n3;
          c2[t4][r3] = i3.tiles[e4][n3], l2[t4][r3] = i3.elevation[e4][n3], u2[t4][r3] = i3.biomes[e4][n3], d2[t4][r3] = i3.explored[e4][n3];
        }
      }
      f2.push(...i3.npcs), p2.push(...i3.enemies), m2.push(...i3.chests), h2.push(...i3.shrines), g2.push(...i3.torches), _2.push(...i3.trees), v2.push(...i3.worldProps), y2.push(...i3.animals), b2.push(...i3.harvestNodes), x2.push(...i3.craftingStations), S2.push(...i3.interiors), C2.push(...i3.portals), w2.push(...i3.rooms);
    }
    let T2 = Le[a2.kingdomId], E2 = { depth: 0, name: a2.poiName ? `${a2.poiName} \xB7 ${T2.name}` : T2.name, theme: `city`, kingdomId: a2.kingdomId, isInfinite: true, originX: o2, originY: s2, width: 96, height: 96, tiles: c2, explored: d2, openDoors: this.openDoors, rooms: w2, spawnX: 32.5, spawnY: 36.2, spawnAngle: -Math.PI / 2, stairsDown: { x: 32, y: 17 }, chests: m2, shrines: h2, torches: g2, npcs: f2, enemies: p2, elevation: l2, biomes: u2, waterLevel: 0.28, trees: _2, worldProps: v2, animals: y2, harvestNodes: b2, craftingStations: x2, interiors: S2, portals: C2 };
    return this.activeKey = i2, this.activeFloor = E2, { floor: E2, changed: true, currentChunk: a2 };
  }
};
function ki(e2) {
  return e2 === `wrothgar` ? [{ kind: `wolf`, name: `Lobo das Neves`, hp: 48, aggressive: true }, { kind: `deer`, name: `Rena do Norte`, hp: 40, aggressive: false }] : e2 === `alikr` ? [{ kind: `boar`, name: `Fera das Dunas`, hp: 46, aggressive: true }, { kind: `rabbit`, name: `Lebre do Deserto`, hp: 16, aggressive: false }] : e2 === `glenumbra` || e2 === `dragontail` ? [{ kind: `wolf`, name: `Lobo Sombrio`, hp: 46, aggressive: true }, { kind: `boar`, name: `Javali Selvagem`, hp: 50, aggressive: false }] : [{ kind: `deer`, name: `Cervo das Plan\xEDcies`, hp: 36, aggressive: false }, { kind: `rabbit`, name: `Coelho Selvagem`, hp: 14, aggressive: false }, { kind: `boar`, name: `Javali da Mata`, hp: 48, aggressive: false }, { kind: `wolf`, name: `Lobo Cinzento`, hp: 42, aggressive: true }];
}
var Ai = `./assets/dark_pine_tree_1796016145361-C2LanUOQ.jpg`, ji = `./assets/snow_pine_tree_1796016146324-CCPru5FQ.jpg`, Mi = `./assets/aistudio/Atlas_de_Fantasia_Sombria_em_Pixel_Art_a8cc2597.jpg`, Ni = null, Pi = null;
function Fi(e2) {
  return new Promise((t2, n2) => {
    let r2 = new Image();
    r2.crossOrigin = `anonymous`, r2.onload = () => t2(r2), r2.onerror = (e3) => n2(e3), r2.src = e2;
  });
}
function Ii(e2, t2, n2, r2, i2, a2 = 64) {
  let o2 = t2 + 12, s2 = n2 + 12, c2 = Math.max(16, r2 - 24), l2 = Math.max(16, i2 - 24), u2 = document.createElement(`canvas`);
  u2.width = a2, u2.height = a2;
  let d2 = u2.getContext(`2d`);
  d2.imageSmoothingEnabled = false, d2.drawImage(e2, o2, s2, c2, l2, 0, 0, a2, a2);
  let f2 = d2.getImageData(0, 0, a2, a2), p2 = f2.data;
  for (let e3 = 0; e3 < a2; e3++) for (let t3 = 0; t3 < 8; t3++) {
    let n3 = (8 - t3) / 16, r3 = (e3 * a2 + t3) * 4, i3 = (e3 * a2 + (a2 - 1 - t3)) * 4, o3 = (p2[r3] + p2[i3]) * 0.5, s3 = (p2[r3 + 1] + p2[i3 + 1]) * 0.5, c3 = (p2[r3 + 2] + p2[i3 + 2]) * 0.5;
    p2[r3] = Math.round(p2[r3] * (1 - n3) + o3 * n3), p2[r3 + 1] = Math.round(p2[r3 + 1] * (1 - n3) + s3 * n3), p2[r3 + 2] = Math.round(p2[r3 + 2] * (1 - n3) + c3 * n3), p2[i3] = Math.round(p2[i3] * (1 - n3) + o3 * n3), p2[i3 + 1] = Math.round(p2[i3 + 1] * (1 - n3) + s3 * n3), p2[i3 + 2] = Math.round(p2[i3 + 2] * (1 - n3) + c3 * n3);
  }
  for (let e3 = 0; e3 < a2; e3++) for (let t3 = 0; t3 < 8; t3++) {
    let n3 = (8 - t3) / 16, r3 = (t3 * a2 + e3) * 4, i3 = ((a2 - 1 - t3) * a2 + e3) * 4, o3 = (p2[r3] + p2[i3]) * 0.5, s3 = (p2[r3 + 1] + p2[i3 + 1]) * 0.5, c3 = (p2[r3 + 2] + p2[i3 + 2]) * 0.5;
    p2[r3] = Math.round(p2[r3] * (1 - n3) + o3 * n3), p2[r3 + 1] = Math.round(p2[r3 + 1] * (1 - n3) + s3 * n3), p2[r3 + 2] = Math.round(p2[r3 + 2] * (1 - n3) + c3 * n3), p2[i3] = Math.round(p2[i3] * (1 - n3) + o3 * n3), p2[i3 + 1] = Math.round(p2[i3 + 1] * (1 - n3) + s3 * n3), p2[i3 + 2] = Math.round(p2[i3 + 2] * (1 - n3) + c3 * n3);
  }
  return d2.putImageData(f2, 0, 0), u2;
}
function Li(e2) {
  let t2 = e2.width, n2 = e2.height, r2 = e2.getContext(`2d`).getImageData(0, 0, t2, n2).data, i2 = t2, a2 = n2, o2 = -1, s2 = -1;
  for (let e3 = 0; e3 < n2; e3++) for (let n3 = 0; n3 < t2; n3++) r2[(e3 * t2 + n3) * 4 + 3] > 20 && (n3 < i2 && (i2 = n3), n3 > o2 && (o2 = n3), e3 < a2 && (a2 = e3), e3 > s2 && (s2 = e3));
  if (o2 < i2 || s2 < a2 || i2 === 0 && a2 === 0 && o2 === t2 - 1 && s2 === n2 - 1) return e2;
  let c2 = o2 - i2 + 1, l2 = s2 - a2 + 1, u2 = document.createElement(`canvas`);
  u2.width = c2, u2.height = l2;
  let d2 = u2.getContext(`2d`);
  return d2.imageSmoothingEnabled = false, d2.drawImage(e2, i2, a2, c2, l2, 0, 0, c2, l2), u2;
}
function Ri(e2, t2, n2) {
  for (let r2 = 0; r2 < 3; r2++) {
    let r3 = [];
    for (let i2 = 0; i2 < n2; i2++) for (let a2 = 0; a2 < t2; a2++) {
      let o2 = (i2 * t2 + a2) * 4;
      if (e2[o2 + 3] !== 0) continue;
      let s2 = 0;
      for (let r4 = -1; r4 <= 1; r4++) for (let o3 = -1; o3 <= 1; o3++) {
        if (o3 === 0 && r4 === 0) continue;
        let c2 = a2 + o3, l2 = i2 + r4;
        c2 < 0 || l2 < 0 || c2 >= t2 || l2 >= n2 || e2[(l2 * t2 + c2) * 4 + 3] > 0 && s2++;
      }
      s2 >= 5 && r3.push(o2);
    }
    if (!r3.length) break;
    for (let t3 of r3) e2[t3 + 3] = 255;
  }
}
function zi(e2, t2, n2, r2, i2, a2, o2) {
  let s2 = Math.min(a2, t2 - r2), c2 = Math.min(o2, n2 - i2);
  if (s2 <= 0 || c2 <= 0) return;
  let l2 = s2 * c2, u2 = new Int32Array(l2), d2 = new Int32Array(l2), f2 = [], p2 = 0, m2 = (n3) => {
    let a3 = r2 + n3 % s2;
    return e2[((i2 + (n3 / s2 | 0)) * t2 + a3) * 4 + 3] > 20;
  };
  for (let e3 = 0; e3 < l2; e3++) {
    if (u2[e3] !== 0 || !m2(e3)) continue;
    p2++;
    let t3 = 0, n3 = 0, r3 = 0;
    for (d2[r3++] = e3, u2[e3] = p2; n3 < r3; ) {
      let e4 = d2[n3++];
      t3++;
      let i3 = e4 % s2, a3 = e4 / s2 | 0;
      a3 > 0 && u2[e4 - s2] === 0 && m2(e4 - s2) && (u2[e4 - s2] = p2, d2[r3++] = e4 - s2), a3 < c2 - 1 && u2[e4 + s2] === 0 && m2(e4 + s2) && (u2[e4 + s2] = p2, d2[r3++] = e4 + s2), i3 > 0 && u2[e4 - 1] === 0 && m2(e4 - 1) && (u2[e4 - 1] = p2, d2[r3++] = e4 - 1), i3 < s2 - 1 && u2[e4 + 1] === 0 && m2(e4 + 1) && (u2[e4 + 1] = p2, d2[r3++] = e4 + 1);
    }
    f2.push(t3);
  }
  if (!f2.length) return;
  let h2 = 0;
  for (let e3 of f2) e3 > h2 && (h2 = e3);
  let g2 = Math.max(12, Math.floor(h2 * 0.03));
  for (let n3 = 0; n3 < l2; n3++) {
    let a3 = u2[n3];
    if (a3 !== 0 && f2[a3 - 1] < g2) {
      let a4 = r2 + n3 % s2, o3 = i2 + (n3 / s2 | 0);
      e2[(o3 * t2 + a4) * 4 + 3] = 0;
    }
  }
}
function zkKeepMainBlob(c2, w2, h2) {
  const lab = new Int32Array(w2 * h2).fill(-1), sizes = [];
  let best = -1, bs = 0;
  const st2 = [];
  for (let s0 = 0; s0 < w2 * h2; s0++) {
    if (c2[s0 * 4 + 3] < 8 || lab[s0] >= 0) continue;
    const id = sizes.length;
    let n2 = 0;
    lab[s0] = id;
    st2.push(s0);
    while (st2.length) {
      const p2 = st2.pop();
      n2++;
      const x2 = p2 % w2, y2 = (p2 - x2) / w2;
      const nb = [];
      if (x2 > 0) nb.push(p2 - 1);
      if (x2 < w2 - 1) nb.push(p2 + 1);
      if (y2 > 0) nb.push(p2 - w2);
      if (y2 < h2 - 1) nb.push(p2 + w2);
      for (const q2 of nb) {
        if (c2[q2 * 4 + 3] >= 8 && lab[q2] < 0) {
          lab[q2] = id;
          st2.push(q2);
        }
      }
    }
    sizes.push(n2);
    if (n2 > bs) {
      bs = n2;
      best = id;
    }
  }
  for (let p2 = 0; p2 < w2 * h2; p2++) {
    const id = lab[p2];
    if (id >= 0 && id !== best && sizes[id] < bs * 0.3) c2[p2 * 4 + 3] = 0;
  }
}
function q(e2, t2, n2, r2, i2) {
  let a2 = document.createElement(`canvas`);
  a2.width = r2, a2.height = i2;
  let o2 = a2.getContext(`2d`);
  o2.imageSmoothingEnabled = false, o2.drawImage(e2, t2, n2, r2, i2, 0, 0, r2, i2);
  let s2 = o2.getImageData(0, 0, r2, i2), c2 = s2.data;
  return ut(c2, r2, 0, 0, r2, i2), Ri(c2, r2, i2), zi(c2, r2, i2, 0, 0, r2, i2), zkKeepMainBlob(c2, r2, i2), o2.putImageData(s2, 0, 0), Li(a2);
}
function Bi(e2, t2 = 340) {
  let n2 = e2.naturalWidth, r2 = e2.naturalHeight, i2 = document.createElement(`canvas`);
  i2.width = n2, i2.height = r2;
  let a2 = i2.getContext(`2d`);
  a2.imageSmoothingEnabled = false, a2.drawImage(e2, 0, 0);
  let o2 = a2.getImageData(0, 0, n2, r2), s2 = o2.data;
  ut(s2, n2, 0, 0, n2, r2), Ri(s2, n2, r2), zi(s2, n2, r2, 0, 0, n2, r2), a2.putImageData(o2, 0, 0);
  let c2 = n2, l2 = r2, u2 = -1, d2 = -1;
  for (let e3 = 0; e3 < r2; e3++) for (let t3 = 0; t3 < n2; t3++) s2[(e3 * n2 + t3) * 4 + 3] > 20 && (t3 < c2 && (c2 = t3), t3 > u2 && (u2 = t3), e3 < l2 && (l2 = e3), e3 > d2 && (d2 = e3));
  if (u2 < c2 || d2 < l2) return i2;
  let f2 = u2 - c2 + 1, p2 = d2 - l2 + 1, m2 = p2 > t2 ? t2 / p2 : 1, h2 = document.createElement(`canvas`);
  h2.width = Math.max(16, Math.round(f2 * m2)), h2.height = Math.max(16, Math.round(p2 * m2));
  let g2 = h2.getContext(`2d`);
  g2.imageSmoothingEnabled = false, g2.drawImage(i2, c2, l2, f2, p2, 0, 0, h2.width, h2.height);
  let _2 = g2.getImageData(0, 0, h2.width, h2.height);
  return Ri(_2.data, h2.width, h2.height), g2.putImageData(_2, 0, 0), h2;
}
async function Vi() {
  return Ni || Pi || (Pi = (async () => {
    try {
      let [e2, t2, n2] = await Promise.all([Fi(Mi), Fi(Ai), Fi(ji)]), r2 = e2.naturalWidth || 1536, i2 = e2.naturalHeight || 1024, a2 = document.createElement(`canvas`);
      a2.width = r2, a2.height = i2, a2.getContext(`2d`).drawImage(e2, 0, 0);
      let o2 = Bi(t2, 340), s2 = Bi(n2, 340), c2 = Ii(a2, 26, 26, 172, 172, 64), l2 = Ii(a2, 228, 26, 172, 172, 64), u2 = Ii(a2, 428, 26, 172, 172, 64), d2 = Ii(a2, 628, 26, 172, 172, 64), f2 = Ii(a2, 428, 226, 172, 172, 64), p2 = Ii(a2, 228, 226, 172, 172, 64), m2 = q(a2, 14, 405, 270, 395), h2 = q(a2, 280, 405, 230, 355), g2 = q(a2, 490, 410, 205, 350), _2 = q(a2, 1045, 20, 295, 445), v2 = q(a2, 1365, 25, 120, 220), y2 = q(a2, 1385, 415, 120, 100), b2 = q(a2, 1200, 480, 200, 175), x2 = q(a2, 1118, 592, 80, 135), S2 = q(a2, 1360, 690, 155, 175), C2 = q(a2, 1070, 780, 165, 100), w2 = q(a2, 18, 885, 255, 115), T2 = q(a2, 278, 880, 140, 112), E2 = q(a2, 425, 905, 65, 82), D2 = q(a2, 595, 915, 70, 65), O2 = q(a2, 850, 850, 122, 168), k2 = q(a2, 965, 848, 75, 155), A2 = q(a2, 1060, 900, 142, 95), j2 = q(a2, 1220, 885, 115, 115), M2 = q(a2, 1332, 925, 85, 75), ee2 = q(a2, 1428, 905, 88, 88), N2 = document.createElement(`canvas`);
      N2.width = ee2.width, N2.height = ee2.height;
      let P2 = N2.getContext(`2d`);
      P2.drawImage(ee2, 0, 0), P2.fillStyle = `#17120a`, P2.fillRect(14, 18, ee2.width - 28, 10), P2.fillStyle = `#e8b968`, P2.fillRect(20, 21, 6, 4), P2.fillRect(32, 20, 8, 5);
      let te2 = q(a2, 691, 550, 142, 107), ne2 = q(a2, 862, 551, 97, 94), F2 = q(a2, 998, 636, 87, 139), re2 = q(a2, 487, 772, 101, 76), ie2 = q(a2, 978, 543, 92, 78);
      return Ni = { ready: true, textures: { wildflowerGrass: c2, cobblestone: l2, dirtTrail: u2, denseForestGrass: d2, rockyDirt: f2, mossyStone: p2 }, props: { oakTree: m2, slenderTree: h2, deadTree: g2, pineTree: o2, snowPineTree: s2, obelisk: _2, smallObelisk: v2, crystalAltar: y2, ruinArch: b2, ruinPillar: x2, ruinBrokenArch: S2, mossyBoulders: C2, fallenLog: w2, stump: T2, purpleMushroom: E2, mushroomCluster: D2, lanternPost: O2, banner: k2, fence: A2, cart: j2, crate: M2, chest: ee2, chestOpen: N2, bush: te2, purpleFlowerBush: ne2, lavender: F2, fern: re2, tallGrass: ie2 } }, Ni;
    } catch (e2) {
      console.warn(`Falha ao carregar Atlas de Fantasia Sombria:`, e2);
      let t2 = document.createElement(`canvas`);
      return t2.width = 32, t2.height = 32, Ni = { ready: false, textures: { wildflowerGrass: t2, cobblestone: t2, dirtTrail: t2, denseForestGrass: t2, rockyDirt: t2, mossyStone: t2 }, props: { oakTree: t2, slenderTree: t2, deadTree: t2, pineTree: t2, snowPineTree: t2, obelisk: t2, smallObelisk: t2, crystalAltar: t2, ruinArch: t2, ruinPillar: t2, ruinBrokenArch: t2, mossyBoulders: t2, fallenLog: t2, stump: t2, purpleMushroom: t2, mushroomCluster: t2, lanternPost: t2, banner: t2, fence: t2, cart: t2, crate: t2, chest: t2, chestOpen: t2, bush: t2, purpleFlowerBush: t2, lavender: t2, fern: t2, tallGrass: t2 } }, Ni;
    }
  })(), Pi);
}
function Hi() {
  return Ni;
}
var Ui = /* @__PURE__ */ new Map();
function Wi(e2) {
  if (Ui.has(e2)) return Ui.get(e2);
  if (!Ni?.ready) return null;
  let t2 = Ni.textures[e2];
  if (!t2) return null;
  let n2 = t2.getContext(`2d`).getImageData(0, 0, 64, 64), r2 = new Uint32Array(n2.data.buffer);
  return Ui.set(e2, r2), r2;
}
typeof window < `u` && Vi();
function zkRockHash(x2, y2) {
  let h2 = Math.imul(Math.floor(x2 * 4) + 7919, 374761393) ^ Math.imul(Math.floor(y2 * 4) + 104729, 668265263);
  h2 = Math.imul(h2 ^ h2 >>> 15, 2246822519);
  h2 = Math.imul(h2 ^ h2 >>> 13, 3266489917);
  return (h2 ^ h2 >>> 16) >>> 0;
}
globalThis.zkHouses = [];
if (typeof window < `u`) {
  Promise.all(Array.from({ length: 30 }, function(_2, i2) {
    return Fi(i2 < 18 ? "./assets/zk_house_" + i2 + ".png" : "./assets/zk_house2_" + (i2 - 18) + ".png").then(function(im) {
      var cv = document.createElement("canvas");
      cv.width = im.naturalWidth;
      cv.height = im.naturalHeight;
      cv.getContext("2d").drawImage(im, 0, 0);
      return cv;
    });
  })).then(function(cs) {
    globalThis.zkHouses = cs;
  }).catch(function(e2) {
    console.warn("Falha ao carregar casas de teste", e2);
  });
}
function zkHouseSpots(r2) {
  if (globalThis.zkHSR === r2 && globalThis.zkHS) return globalThis.zkHS;
  const out = [];
  for (let i2 = 22; i2 <= 42; i2++) for (let j2 = 22; j2 <= 42; j2++) {
    const h2 = zkRockHash(i2 + 0.5, j2 + 0.5);
    const dx = i2 + 0.5 - 32.5, dy = j2 + 0.5 - 35.5, dd = Math.hypot(dx, dy);
    if (dd < 4.5 || dd > 9.5) continue;
    if (i2 % 4 === 0 || j2 % 4 === 0) continue;
    if (h2 % 2 !== 0) continue;
    if ((r2.elevation?.[j2]?.[i2] ?? 0) < (r2.waterLevel ?? 0)) continue;
    out.push({ x: i2 + 0.5, y: j2 + 0.5, kind: `zk_house`, variant: [1, 4, 7, 10, 13, 16, 19, 22, 25, 28][(h2 >>> 8) % 10] });
  }
  globalThis.zkHS = out;
  globalThis.zkHSR = r2;
  return out;
}
globalThis.zkMoons = [];
if (typeof window < `u`) {
  Promise.all(["./assets/moon_red_48.png", "./assets/moon_red_30.png", "./assets/moon_white_32b.png", "./assets/moon_white_18.png"].map(function(u2) {
    return Fi(u2).then(function(im) {
      var cv = document.createElement("canvas");
      cv.width = im.naturalWidth;
      cv.height = im.naturalHeight;
      var cx = cv.getContext("2d");
      cx.drawImage(im, 0, 0);
      var d2 = cx.getImageData(0, 0, cv.width, cv.height).data;
      var n2 = cv.width * cv.height;
      var R2 = new Uint8Array(n2), G2 = new Uint8Array(n2), B2 = new Uint8Array(n2), A2 = new Uint8Array(n2);
      for (var i2 = 0; i2 < n2; i2++) {
        R2[i2] = d2[i2 * 4];
        G2[i2] = d2[i2 * 4 + 1];
        B2[i2] = d2[i2 * 4 + 2];
        A2[i2] = d2[i2 * 4 + 3];
      }
      return { ready: true, w: cv.width, h: cv.height, r: R2, g: G2, b: B2, a: A2 };
    });
  })).then(function(arr) {
    globalThis.zkMoons = arr;
  }).catch(function(e2) {
    console.warn("Falha ao carregar luas", e2);
  });
}
globalThis.zkHorizons = [];
if (typeof window < `u`) {
  Promise.all(["./assets/horizon2_row1.png", "./assets/horizon2_row2.png", "./assets/horizon2_row3.png", "./assets/horizon2_row4.png"].map(function(u2) {
    return Fi(u2).then(function(im) {
      var cv = document.createElement("canvas");
      cv.width = im.naturalWidth;
      cv.height = im.naturalHeight;
      var cx = cv.getContext("2d");
      cx.drawImage(im, 0, 0);
      var d2 = cx.getImageData(0, 0, cv.width, cv.height).data;
      var n2 = cv.width * cv.height;
      var R2 = new Uint8Array(n2), G2 = new Uint8Array(n2), B2 = new Uint8Array(n2), A2 = new Uint8Array(n2);
      for (var i2 = 0; i2 < n2; i2++) {
        R2[i2] = d2[i2 * 4];
        G2[i2] = d2[i2 * 4 + 1];
        B2[i2] = d2[i2 * 4 + 2];
        A2[i2] = d2[i2 * 4 + 3];
      }
      return { ready: true, w: cv.width, h: cv.height, r: R2, g: G2, b: B2, a: A2 };
    });
  })).then(function(arr) {
    globalThis.zkHorizons = arr;
    (function() {
      for (var z2 = 0; z2 < arr.length; z2++) {
        var H2 = arr[z2];
        if (!H2 || !H2.w || H2.w < 64) continue;
        var W2 = H2.w, ov = 24;
        for (var yy = 0; yy < H2.h; yy++) for (var j2 = 0; j2 < ov; j2++) {
          var t2 = j2 / (ov - 1);
          var e2 = yy * W2 + (W2 - ov + j2), q2 = yy * W2 + j2;
          var Ar2 = H2.r[e2], Ag = H2.g[e2], Ab = H2.b[e2], Aa = H2.a[e2], Br2 = H2.r[q2], Bg = H2.g[q2], Bb = H2.b[q2], Ba = H2.a[q2];
          H2.r[e2] = Math.round(Ar2 * (1 - t2 / 2) + Br2 * t2 / 2);
          H2.g[e2] = Math.round(Ag * (1 - t2 / 2) + Bg * t2 / 2);
          H2.b[e2] = Math.round(Ab * (1 - t2 / 2) + Bb * t2 / 2);
          H2.a[e2] = Math.round(Aa * (1 - t2 / 2) + Ba * t2 / 2);
          H2.r[q2] = Math.round(Br2 * (1 + t2) / 2 + Ar2 * (1 - t2) / 2);
          H2.g[q2] = Math.round(Bg * (1 + t2) / 2 + Ag * (1 - t2) / 2);
          H2.b[q2] = Math.round(Bb * (1 + t2) / 2 + Ab * (1 - t2) / 2);
          H2.a[q2] = Math.round(Ba * (1 + t2) / 2 + Aa * (1 - t2) / 2);
        }
      }
    })();
  }).catch(function(e2) {
    console.warn("Falha ao carregar horizontes", e2);
  });
}
globalThis.zkSkies = [];
if (typeof window < `u`) {
  Promise.all(["./assets/sky_night_j.png"].map(function(u2) {
    return Fi(u2).then(function(im) {
      var cv = document.createElement("canvas");
      cv.width = im.naturalWidth;
      cv.height = im.naturalHeight;
      var cx = cv.getContext("2d");
      cx.drawImage(im, 0, 0);
      var d2 = cx.getImageData(0, 0, cv.width, cv.height).data;
      var px = new Uint32Array(cv.width * cv.height);
      for (var i2 = 0; i2 < px.length; i2++) {
        px[i2] = d2[i2 * 4] | d2[i2 * 4 + 1] << 8 | d2[i2 * 4 + 2] << 16;
      }
      return { w: cv.width, h: cv.height, px };
    });
  })).then(function(arr) {
    globalThis.zkSkies = arr;
  }).catch(function(e2) {
    console.warn("Falha ao carregar os fundos de teste", e2);
  });
}
globalThis.zkMoon = { ready: false, w: 1, h: 1, r: null, g: null, b: null, a: null };
if (typeof window < `u`) {
  Fi("./assets/moon_white_32b.png").then(function(im) {
    var cv = document.createElement("canvas");
    cv.width = im.naturalWidth;
    cv.height = im.naturalHeight;
    var cx = cv.getContext("2d");
    cx.drawImage(im, 0, 0);
    var d2 = cx.getImageData(0, 0, cv.width, cv.height).data;
    var n2 = cv.width * cv.height;
    var R2 = new Uint8Array(n2), G2 = new Uint8Array(n2), B2 = new Uint8Array(n2), A2 = new Uint8Array(n2);
    for (var i2 = 0; i2 < n2; i2++) {
      R2[i2] = d2[i2 * 4];
      G2[i2] = d2[i2 * 4 + 1];
      B2[i2] = d2[i2 * 4 + 2];
      A2[i2] = d2[i2 * 4 + 3];
    }
    globalThis.zkMoon = { ready: true, w: cv.width, h: cv.height, r: R2, g: G2, b: B2, a: A2 };
  }).catch(function(e2) {
    console.warn("Falha ao carregar a lua de teste", e2);
  });
}
globalThis.zkRT = [];
if (typeof window < `u`) {
  Promise.all([0, 1, 2, 3, 4, 5, 6, 7].map(function(i2) {
    return Fi("./assets/rock_g131_" + i2 + ".png").then(function(im) {
      var cv = document.createElement("canvas");
      cv.width = im.naturalWidth;
      cv.height = im.naturalHeight;
      cv.getContext("2d").drawImage(im, 0, 0);
      return cv;
    });
  })).then(function(cs) {
    globalThis.zkRT = cs;
  }).catch(function(e2) {
    console.warn("Falha ao carregar rochas de teste", e2);
  });
}
globalThis.zkTT = [];
if (typeof window < `u`) {
  Promise.all([0, 1, 2, 3, 4, 5, 6, 7].map(function(i2) {
    return Fi("./assets/test_tree_f126_" + i2 + ".png").then(function(im) {
      var cv = document.createElement("canvas");
      cv.width = im.naturalWidth;
      cv.height = im.naturalHeight;
      cv.getContext("2d").drawImage(im, 0, 0);
      return cv;
    });
  })).then(function(cs) {
    globalThis.zkTT = cs;
  }).catch(function(e2) {
    console.warn("Falha ao carregar arvores de teste", e2);
  });
}
var J = 64, Gi = null, Ki = null;
function qi(e2, t2, n2) {
  return 255 << 24 | (n2 & 255) << 16 | (t2 & 255) << 8 | e2 & 255;
}
function Y(e2, t2, n2 = 1) {
  let r2 = Math.imul((e2 | 0) ^ n2, 668265261);
  return r2 = Math.imul(r2 ^ r2 >>> 15 ^ t2, 2246822507), r2 ^= r2 >>> 13, r2 = Math.imul(r2, 3266489909), ((r2 ^ r2 >>> 16) >>> 0) / 4294967295;
}
function Ji(e2, t2, n2, r2, i2 = false, a2 = false, o2 = false) {
  let s2 = new Uint32Array(4096);
  for (let c2 = 0; c2 < J; c2++) {
    let l2 = Math.floor(c2 / 16), u2 = c2 % 16 == 0, d2 = l2 % 2 * 16;
    for (let f2 = 0; f2 < J; f2++) {
      let p2 = (f2 + d2) % J, m2 = p2 % 32 == 0, h2 = (Y(f2, c2, r2) - 0.5) * 18, g2 = (Y(Math.floor(p2 / 32) + l2 * 7, l2, r2 + 3) - 0.5) * 16, _2 = e2 + h2 + g2, v2 = t2 + h2 + g2, y2 = n2 + h2 + g2;
      (u2 || m2) && (_2 *= 0.48, v2 *= 0.48, y2 *= 0.48), i2 && (c2 > 46 || Y(Math.floor(f2 / 4), Math.floor(c2 / 4), 9) > 0.78) && (v2 += 14, _2 -= 4), a2 && Math.abs(f2 - c2) <= 1 && f2 > 14 && f2 < 50 && (_2 *= 0.32, v2 *= 0.32, y2 *= 0.32), o2 && c2 >= 20 && c2 <= 44 && (Math.abs(f2 - 32) <= 1 || Math.abs(c2 - 32) <= 1) && Math.abs(f2 - 32) + Math.abs(c2 - 32) < 14 && (_2 = 165, v2 = 122, y2 = 58), s2[c2 * J + f2] = qi(Math.max(0, Math.min(255, _2)), Math.max(0, Math.min(255, v2)), Math.max(0, Math.min(255, y2)));
    }
  }
  return s2;
}
function X(e2) {
  let t2 = new Uint32Array(4096);
  for (let n2 = 0; n2 < J; n2++) for (let r2 = 0; r2 < J; r2++) {
    let i2 = r2 % 12 == 0 || r2 < 4 || r2 > 59 || n2 < 3, a2 = n2 === 16 || n2 === 17 || n2 === 46 || n2 === 47, o2 = Math.sin(n2 * 0.35 + r2 % 12 * 0.8) * 6, s2 = (Y(r2, n2, 44) - 0.5) * 10, c2 = 92 + o2 + s2, l2 = 60 + o2 * 0.7 + s2, u2 = 34 + o2 * 0.5 + s2;
    i2 && (c2 *= 0.55, l2 *= 0.55, u2 *= 0.55), (a2 || e2 && r2 > 24 && r2 < 40 && n2 > 24 && n2 < 40) && (c2 = e2 ? 115 + s2 : 78 + s2, l2 = e2 ? 88 + s2 : 80 + s2, u2 = e2 ? 46 + s2 : 86 + s2), r2 >= 30 && r2 <= 33 && n2 >= 28 && n2 <= 36 && (c2 = 14, l2 = 12, u2 = 10), t2[n2 * J + r2] = qi(Math.max(0, Math.min(255, c2)), Math.max(0, Math.min(255, l2)), Math.max(0, Math.min(255, u2)));
  }
  return t2;
}
function Yi(e2) {
  let t2 = new Uint32Array(4096);
  for (let n2 = 0; n2 < J; n2++) for (let r2 = 0; r2 < J; r2++) {
    let i2 = Math.floor(n2 / 8), a2 = n2 % 8 == 0, o2 = r2 < 8 || r2 > 55 || n2 < 8, s2 = o2 ? 74 : e2 ? 44 + i2 * 5 : 96 - i2 * 4, c2 = o2 ? 64 : e2 ? 38 + i2 * 4 : 84 - i2 * 4, l2 = o2 ? 52 : e2 ? 34 + i2 * 3 : 70 - i2 * 3;
    a2 && !o2 && (s2 *= 0.65, c2 *= 0.65, l2 *= 0.65), e2 && r2 > 24 && r2 < 40 && n2 > 22 && n2 < 46 && (s2 = 145, c2 = 106, l2 = 45), t2[n2 * J + r2] = qi(s2, c2, l2);
  }
  return t2;
}
function Xi(e2 = 0) {
  let t2 = J, n2 = new Uint32Array(4096), r2 = (e3, r3, i3, a3, o3) => {
    e3 < 0 || e3 >= t2 || r3 < 0 || r3 >= t2 || (n2[r3 * t2 + e3] = qi(Math.max(0, Math.min(255, i3 | 0)), Math.max(0, Math.min(255, a3 | 0)), Math.max(0, Math.min(255, o3 | 0))));
  };
  let pr = e2 === 1 ? [174, 182, 156] : e2 === 2 ? [196, 156, 128] : [206, 192, 166], tr = e2 === 1 ? [62, 50, 34] : e2 === 2 ? [68, 38, 24] : [76, 52, 28];
  for (let e3 = 0; e3 < t2; e3++) for (let n3 = 0; n3 < t2; n3++) {
    let t3 = (Y(n3, e3, 61 + e2 * 7) - 0.5) * 12;
    if (e3 >= 50) {
      let i3 = Math.floor((e3 - 50) / 7), a3 = (e3 - 50) % 7 == 0 || (n3 + i3 * 8) % 16 == 0, o3 = e3 > 58 ? 0.82 : 1, s3 = a3 ? 56 : 108 + t3, c2 = a3 ? 52 : 101 + t3, l2 = a3 ? 47 : 92 + t3;
      r2(n3, e3, s3 * o3, c2 * o3, l2 * o3);
    } else {
      let i3 = (Y(Math.floor(n3 / 12), Math.floor(e3 / 11), 67 + e2 * 5) - 0.5) * 14;
      r2(n3, e3, pr[0] + t3 * 0.55 + i3, pr[1] + t3 * 0.5 + i3 * 0.7, pr[2] + t3 * 0.35 + i3 * 0.4);
    }
  }
  for (let e3 = 0; e3 < t2; e3++) {
    let t3 = (Y(e3, 49, 91) - 0.5) * 8;
    r2(e3, 49, 128 + t3, 121 + t3, 111 + t3), r2(e3, 50, 86 + t3 * 0.5, 80 + t3 * 0.5, 73 + t3 * 0.5);
  }
  let i2 = (e3, t3) => {
    let n3 = (Y(e3, t3, 71) - 0.5) * 10;
    r2(e3, t3, tr[0] + n3, tr[1] + n3 * 0.8, tr[2] + n3 * 0.5);
  }, a2 = (e3, t3, n3, i3) => {
    for (let a3 = t3; a3 <= i3; a3++) for (let o3 = e3; o3 <= n3; o3++) {
      let s3 = (Y(o3, a3, 71) - 0.5) * 10;
      a3 === t3 || o3 === e3 ? r2(o3, a3, tr[0] + 22 + s3, tr[1] + 16 + s3 * 0.8, tr[2] + 12 + s3 * 0.5) : a3 === i3 || o3 === n3 ? r2(o3, a3, tr[0] - 24 + s3 * 0.7, tr[1] - 18 + s3 * 0.5, tr[2] - 10 + s3 * 0.4) : r2(o3, a3, tr[0] + s3, tr[1] + s3 * 0.8, tr[2] + s3 * 0.5);
    }
  }, o2 = (e3, t3, n3, r3) => {
    let a3 = Math.max(1, Math.max(Math.abs(n3 - e3), Math.abs(r3 - t3)));
    for (let o3 = 0; o3 <= a3; o3++) {
      let s3 = Math.round(e3 + (n3 - e3) * o3 / a3), c2 = Math.round(t3 + (r3 - t3) * o3 / a3);
      for (let e4 = -1; e4 <= 1; e4++) i2(s3, c2 + e4);
    }
  }, s2 = (e3, n3, i3, a3, o3, s3) => {
    let c2 = e3 + i3 - 1, l2 = n3 + a3 - 1;
    for (let t3 = n3 - 2; t3 <= l2 + 2; t3++) for (let i4 = e3 - 2; i4 <= c2 + 2; i4++) if (i4 === e3 - 2 || i4 === c2 + 2 || t3 === n3 - 2 || t3 === l2 + 2) {
      let e4 = (Y(i4, t3, 77) - 0.5) * 8;
      r2(i4, t3, tr[0] - 10 + e4, tr[1] - 6 + e4 * 0.7, tr[2] - 4 + e4 * 0.4);
    }
    let u2 = Math.floor((e3 + c2) / 2), d2 = Math.floor((n3 + l2) / 2);
    for (let i4 = n3; i4 <= l2; i4++) for (let n4 = e3; n4 <= c2; n4++) {
      let e4 = n4 === u2 || i4 === d2 || (n4 + i4) % 7 == 0 || (n4 - i4 + t2) % 7 == 0, a4 = (Y(n4, i4, 79) - 0.5) * 10;
      e4 ? r2(n4, i4, 52, 38, 22) : r2(n4, i4, 240 + a4 * 0.4, 194 + a4 * 0.3, 108 + a4 * 0.2);
    }
    for (let t3 = e3 - 3; t3 <= c2 + 3; t3++) {
      let e4 = (Y(t3, l2 + 2, 83) - 0.5) * 8;
      r2(t3, l2 + 2, 138 + e4, 100 + e4 * 0.7, 60 + e4 * 0.4), r2(t3, l2 + 3, 96 + e4 * 0.6, 66 + e4 * 0.5, 34 + e4 * 0.3);
    }
    if (s3) {
      let t3 = l2 + 4;
      for (let n4 = e3; n4 <= c2; n4++) r2(n4, t3, 102 + n4 % 3 * 4, 70, 40), r2(n4, t3 + 1, 88, 60, 34);
      for (let n4 = e3 + 2; n4 <= c2 - 2; n4 += 4) r2(n4, t3 - 1, e2 === 1 ? 148 : 168, e2 === 1 ? 76 : 48, e2 === 1 ? 128 : 44), r2(n4 + 1, t3 - 1, 188, 92, 66), r2(n4 - 1, t3 - 1, 60, 78, 46), r2(n4 + 2, t3 - 1, 60, 78, 46);
    }
    if (o3) for (let t3 of [e3 - 6, c2 + 3]) for (let e4 = n3; e4 <= l2; e4++) for (let n4 = 0; n4 < 3; n4++) {
      let i4 = (Y(t3 + n4, e4, 89) - 0.5) * 8;
      r2(t3 + n4, e4, (e2 === 1 ? 92 : 122) + (n4 === 1 ? 16 : 0) + i4, (e2 === 1 ? 106 : 86) + (n4 === 1 ? 12 : 0) + i4 * 0.7, (e2 === 1 ? 78 : 56) + (n4 === 1 ? 8 : 0) + i4 * 0.4);
    }
  };
  a2(0, 0, 63, 4), a2(0, 45, 63, 48), a2(0, 0, 4, 48), a2(59, 0, 63, 48);
  if (e2 === 0) o2(4, 44, 21, 14), o2(59, 44, 42, 14), s2(22, 14, 20, 22, true, true);
  else if (e2 === 1) a2(14, 4, 17, 45), a2(46, 4, 49, 45), o2(4, 22, 14, 6), o2(49, 6, 59, 22), s2(22, 13, 20, 23, true, false);
  else a2(12, 4, 15, 45), a2(48, 4, 51, 45), o2(15, 44, 48, 16), s2(22, 14, 20, 22, true, true);
  return n2;
}
function Zi() {
  let e2 = J, t2 = new Uint32Array(4096), n2 = (n3, r3, i3, a2, o2) => {
    n3 < 0 || n3 >= e2 || r3 < 0 || r3 >= e2 || (t2[r3 * e2 + n3] = qi(Math.max(0, Math.min(255, i3 | 0)), Math.max(0, Math.min(255, a2 | 0)), Math.max(0, Math.min(255, o2 | 0))));
  }, r2 = (e3, t3, r3, i3) => {
    for (let a2 = t3; a2 <= i3; a2++) for (let o2 = e3; o2 <= r3; o2++) {
      let s2 = (Y(o2, a2, 83) - 0.5) * 10;
      a2 === t3 || o2 === e3 ? n2(o2, a2, 92 + s2, 64 + s2 * 0.8, 36 + s2 * 0.5) : a2 === i3 || o2 === r3 ? n2(o2, a2, 46 + s2 * 0.7, 32 + s2 * 0.5, 16 + s2 * 0.4) : n2(o2, a2, 70 + s2, 48 + s2 * 0.8, 26 + s2 * 0.5);
    }
  };
  for (let t3 = 0; t3 < e2; t3++) for (let r3 = 0; r3 < e2; r3++) {
    let e3 = (Y(r3, t3, 73) - 0.5) * 12;
    if (r3 < 7 || r3 >= 57 || t3 >= 44) {
      let i3 = Math.floor(t3 / 8), a2 = t3 % 8 == 0 || (r3 + i3 % 2 * 7) % 14 == 0;
      n2(r3, t3, a2 ? 56 : 112 + e3, a2 ? 52 : 104 + e3, a2 ? 46 : 95 + e3);
    } else {
      let i3 = (Y(Math.floor(r3 / 12), Math.floor(t3 / 9), 75) - 0.5) * 14;
      n2(r3, t3, 210 + e3 * 0.55 + i3, 194 + e3 * 0.5 + i3 * 0.7, 166 + e3 * 0.35 + i3 * 0.4);
    }
  }
  r2(0, 0, 63, 4), r2(0, 0, 5, 44), r2(58, 0, 63, 44), r2(0, 41, 63, 44), r2(29, 4, 34, 41);
  let i2 = (t3, r3, i3, a2) => {
    let o2 = t3 + i3 - 1, s2 = r3 + a2 - 1, c2 = Math.floor((t3 + o2) / 2), l2 = Math.floor((r3 + s2) / 2);
    for (let e3 = r3 - 2; e3 <= s2 + 2; e3++) for (let i4 = t3 - 2; i4 <= o2 + 2; i4++) if (i4 === t3 - 2 || i4 === o2 + 2 || e3 === r3 - 2 || e3 === s2 + 2) {
      let t4 = (Y(i4, e3, 87) - 0.5) * 8;
      n2(i4, e3, 64 + t4, 44 + t4 * 0.7, 22 + t4 * 0.4);
    }
    for (let i4 = r3; i4 <= s2; i4++) for (let r4 = t3; r4 <= o2; r4++) {
      let t4 = r4 === c2 || i4 === l2 || (r4 + i4) % 6 == 0 || (r4 - i4 + e2) % 6 == 0, a3 = (Y(r4, i4, 89) - 0.5) * 10;
      t4 ? n2(r4, i4, 52, 38, 22) : n2(r4, i4, 244 + a3 * 0.4, 198 + a3 * 0.3, 112 + a3 * 0.2);
    }
    for (let e3 = t3 - 2; e3 <= o2 + 2; e3++) {
      let t4 = (Y(e3, s2 + 2, 91) - 0.5) * 8;
      n2(e3, s2 + 2, 140 + t4, 102 + t4 * 0.7, 62 + t4 * 0.4), n2(e3, s2 + 3, 98 + t4 * 0.6, 68 + t4 * 0.5, 36 + t4 * 0.3);
    }
  };
  i2(10, 12, 14, 20), i2(40, 12, 14, 20);
  for (let e3 = 29; e3 <= 34; e3++) for (let t3 = 14; t3 <= 24; t3++) t3 < 17 || e3 < 31 || e3 > 32 ? n2(e3, t3, 46, 48, 56) : n2(e3, t3, 246, 196, 98);
  return t2;
}
function Qi() {
  let e2 = new Uint32Array(4096);
  for (let t2 = 0; t2 < J; t2++) {
    let n2 = Math.floor(t2 / 12) % 2 * 14;
    for (let r2 = 0; r2 < J; r2++) {
      let i2 = (Y(r2, t2, 81) - 0.5) * 14, a2 = t2 < 10 && Math.floor(r2 / 16) % 2 == 0, o2 = t2 % 12 == 0 || (r2 + n2) % 28 == 0, s2 = a2 ? 72 : o2 ? 52 : 104 + i2, c2 = a2 ? 68 : o2 ? 49 : 98 + i2, l2 = a2 ? 62 : o2 ? 44 : 88 + i2;
      (t2 === 12 || t2 === 13) && (s2 += 16, c2 += 14, l2 += 10), e2[t2 * J + r2] = qi(Math.max(0, Math.min(255, s2)), Math.max(0, Math.min(255, c2)), Math.max(0, Math.min(255, l2)));
    }
  }
  return e2;
}
function $i(e2) {
  let t2 = new Uint32Array(4096), n2 = Math.PI * 2 / J;
  for (let r2 = 0; r2 < J; r2++) for (let i2 = 0; i2 < J; i2++) {
    let a2 = (Y(i2, r2, 17) - 0.5) * 14, o2 = Math.sin(i2 * n2 * 2 + r2 * n2 * 1) * Math.cos(r2 * n2 * 2 - i2 * n2 * 1), s2 = Math.sin(i2 * n2 * 4 - r2 * n2 * 3) * 0.5, c2 = 80, l2 = 90, u2 = 60;
    if (e2 === `plains`) {
      let e3 = Y(i2, r2, 31), t3 = e3 > 0.78 && (i2 + r2 * 2) % 3 == 0, n3 = e3 < 0.22 && (i2 * 2 + r2) % 3 == 0, d2 = Y(i2, r2, 39) > 0.985;
      c2 = 62 + a2 * 0.8 + o2 * 6 + s2 * 4 + (t3 ? 12 : 0) - (n3 ? 9 : 0), l2 = 112 + a2 * 0.9 + o2 * 9 + s2 * 5 + (t3 ? 18 : 0) - (n3 ? 12 : 0), u2 = 42 + a2 * 0.5 + o2 * 4 + (t3 ? 5 : 0) - (n3 ? 6 : 0), d2 && (c2 += 24, l2 += 28, u2 += 14);
    } else if (e2 === `forest`) {
      let e3 = Y(i2, r2, 41) > 0.7, t3 = o2 > 0.15, n3 = s2 > 0.28;
      c2 = (t3 ? 40 : 48) + a2 * 0.75 + o2 * 5 + (e3 ? 7 : 0), l2 = (t3 ? 86 : 74) + a2 * 0.85 + o2 * 7 + (n3 ? 8 : 0) - (e3 ? 6 : 0), u2 = (t3 ? 33 : 29) + a2 * 0.45 + o2 * 3;
    } else if (e2 === `hills`) {
      let e3 = o2 + s2 * 0.6 > 0.52, t3 = Y(i2, r2, 47) > 0.74;
      c2 = (e3 ? 98 : 76) + a2 * 0.8 + o2 * 7 + (t3 ? 6 : 0), l2 = (e3 ? 96 : 102) + a2 * 0.85 + o2 * 7 + (t3 ? 10 : 0), u2 = (e3 ? 84 : 52) + a2 * 0.6 + o2 * 5;
    } else if (e2 === `mountain`) {
      let e3 = Math.sin(r2 * n2 * 4 + Math.sin(i2 * n2 * 2) * 1.4), t3 = Math.abs(e3) < 0.11 || Y(i2, r2, 51) > 0.93 && s2 < -0.2, d2 = o2 < -0.45 && Y(i2, r2, 54) > 0.65;
      c2 = 104 + a2 * 0.85 + e3 * 13 + o2 * 7, l2 = 101 + a2 * 0.85 + e3 * 12 + o2 * 6, u2 = 97 + a2 * 0.85 + e3 * 11 + o2 * 6, t3 ? (c2 *= 0.58, l2 *= 0.58, u2 *= 0.6) : d2 && (c2 -= 6, l2 += 11, u2 -= 5);
    } else if (e2 === `snow`) {
      let e3 = Math.sin(i2 * n2 * 2 + r2 * n2 * 3 + o2 * 1.2);
      o2 < -0.62 && Y(i2, r2, 61) > 0.72 ? (c2 = 112 + a2 * 0.7, l2 = 116 + a2 * 0.7, u2 = 124 + a2 * 0.7) : (c2 = 202 + a2 * 0.45 + e3 * 14, l2 = 213 + a2 * 0.45 + e3 * 13, u2 = 228 + a2 * 0.45 + e3 * 11);
    } else if (e2 === `sand`) {
      let e3 = Math.sin(r2 * n2 * 4 + Math.sin(i2 * n2 * 2) * 1.3) * 8, t3 = Y(i2, r2, 67) > 0.94;
      c2 = 158 + a2 * 0.65 + e3 + (t3 ? -28 : 0), l2 = 140 + a2 * 0.65 + e3 * 0.9 + (t3 ? -24 : 0), u2 = 98 + a2 * 0.55 + e3 * 0.7 + (t3 ? -18 : 0);
    } else if (e2 === `seabed`) {
      let e3 = Math.sin(i2 * n2 * 3 + r2 * n2 * 2) * 7, t3 = o2 > 0.4;
      c2 = (t3 ? 34 : 52) + a2 * 0.65 + e3 * 0.5, l2 = (t3 ? 78 : 74) + a2 * 0.75 + e3, u2 = (t3 ? 48 : 68) + a2 * 0.65 + e3;
    } else if (e2 === `desert`) {
      let e3 = Math.sin(i2 * n2 * 2 + r2 * n2 * 3 + Math.sin(i2 * n2) * 1.4) * 12, t3 = Y(i2, r2, 83) > 0.96;
      c2 = 204 + a2 * 0.55 + e3 + (t3 ? 18 : 0), l2 = 166 + a2 * 0.5 + e3 * 0.82 + (t3 ? 14 : 0), u2 = 104 + a2 * 0.4 + e3 * 0.55;
    } else if (e2 === `swamp`) {
      let e3 = o2 + s2 * 0.6 > 0.44, t3 = Y(i2, r2, 91) > 0.72;
      e3 ? (c2 = 42 + a2 * 0.5, l2 = 62 + a2 * 0.6, u2 = 44 + a2 * 0.5) : (c2 = 46 + a2 * 0.7 + (t3 ? -4 : 6), l2 = 78 + a2 * 0.8 + o2 * 6 + (t3 ? 12 : 0), u2 = 38 + a2 * 0.5);
    } else if (e2 === `volcanic`) {
      let e3 = Math.abs(Math.sin(i2 * n2 * 3 + r2 * n2 * 2 + o2 * 1.5)) < 0.08;
      e3 && Y(i2, r2, 97) > 0.52 ? (c2 = 185 + a2, l2 = 68 + a2 * 0.5, u2 = 22) : e3 ? (c2 = 24, l2 = 21, u2 = 22) : (c2 = 56 + a2 * 0.7 + o2 * 6, l2 = 52 + a2 * 0.7 + o2 * 5, u2 = 54 + a2 * 0.7 + o2 * 5);
    } else if (e2 === `ruins`) {
      let e3 = Math.floor(r2 / 16), t3 = (i2 + e3 % 2 * 16) % J, n3 = r2 % 16 <= 1 || t3 % 32 <= 1, s3 = o2 > 0.25 && Y(i2, r2, 103) > 0.55, d2 = (Y(Math.floor(t3 / 32), e3, 105) - 0.5) * 18;
      c2 = 92 + a2 * 0.7 + d2, l2 = 90 + a2 * 0.7 + d2, u2 = 84 + a2 * 0.7 + d2, n3 ? (c2 *= 0.44, l2 *= 0.44, u2 *= 0.44) : s3 && (c2 -= 12, l2 += 16, u2 -= 10);
    } else if (e2 === `temple`) {
      let e3 = Math.floor(r2 / 16), t3 = (i2 + e3 % 2 * 16) % J, s3 = r2 % 16 == 0 || t3 % 32 == 0, d2 = Math.abs(Math.sin(i2 * n2 * 2 + r2 * n2 * 2 + o2)) < 0.08, f2 = (Y(Math.floor(t3 / 32), e3, 117) - 0.5) * 12;
      c2 = 196 + a2 * 0.4 + f2, l2 = 188 + a2 * 0.4 + f2, u2 = 172 + a2 * 0.4 + f2, s3 ? (c2 *= 0.68, l2 *= 0.66, u2 *= 0.62) : d2 && (c2 += 16, l2 += 10, u2 -= 8);
    } else {
      let e3 = Math.floor(r2 / 16), t3 = (i2 + e3 % 2 * 16) % J, n3 = r2 % 16 <= 1 || t3 % 32 <= 1, o3 = r2 % 16 == 2 || t3 % 32 == 2, s3 = (Y(Math.floor(t3 / 32), e3, 75) - 0.5) * 18;
      c2 = 86 + a2 * 0.7 + s3, l2 = 79 + a2 * 0.7 + s3, u2 = 69 + a2 * 0.7 + s3, n3 ? (c2 *= 0.46, l2 *= 0.46, u2 *= 0.46) : o3 && (c2 += 14, l2 += 12, u2 += 10);
    }
    t2[r2 * J + i2] = qi(Math.max(0, Math.min(255, c2)), Math.max(0, Math.min(255, l2)), Math.max(0, Math.min(255, u2)));
  }
  return t2;
}
function ea() {
  let e2 = new Uint32Array(4096), t2 = Math.PI * 2 / J;
  for (let n2 = 0; n2 < J; n2++) for (let r2 = 0; r2 < J; r2++) {
    let i2 = (Y(r2, n2, 121) - 0.5) * 16, a2 = Math.sin(r2 * t2 * 2 + n2 * t2 * 2) * 7, o2 = Y(r2, n2, 123) > 0.94, s2 = 122 + i2 + a2 - (o2 ? 24 : 0), c2 = 96 + i2 * 0.85 + a2 * 0.8 - (o2 ? 20 : 0), l2 = 62 + i2 * 0.6 + a2 * 0.5 - (o2 ? 14 : 0);
    e2[n2 * J + r2] = qi(Math.max(0, Math.min(255, s2)), Math.max(0, Math.min(255, c2)), Math.max(0, Math.min(255, l2)));
  }
  return e2;
}
function ta() {
  let e2 = new Uint32Array(4096);
  for (let t2 = 0; t2 < J; t2++) {
    let n2 = Math.floor(t2 / 8), r2 = t2 % 8 == 0, i2 = n2 % 2 * 24;
    for (let a2 = 0; a2 < J; a2++) {
      let o2 = (a2 + i2) % 48 == 0, s2 = Math.sin(t2 % 8 * 1.1 + a2 * 0.14) * 7, c2 = (Y(a2, t2, 131) - 0.5) * 10, l2 = (Y(Math.floor((a2 + i2) / 48), n2, 135) - 0.5) * 14, u2 = 98 + s2 + c2 + l2, d2 = 66 + s2 * 0.7 + c2 * 0.7 + l2 * 0.7, f2 = 38 + s2 * 0.5 + c2 * 0.5 + l2 * 0.5;
      (r2 || o2) && (u2 *= 0.45, d2 *= 0.45, f2 *= 0.45), e2[t2 * J + a2] = qi(Math.max(0, Math.min(255, u2)), Math.max(0, Math.min(255, d2)), Math.max(0, Math.min(255, f2)));
    }
  }
  return e2;
}
function na(e2 = false) {
  let t2 = new Uint32Array(4096);
  for (let n2 = 0; n2 < J; n2++) {
    let r2 = Math.floor(n2 / 8), i2 = n2 % 8, a2 = r2 % 2 * 6;
    for (let o2 = 0; o2 < J; o2++) {
      let s2 = (Y(o2, n2, 108) - 0.5) * 14, c2 = Y(Math.floor((o2 + a2) / 12), r2, 117), l2 = (o2 + a2) % 12 == 0, u2, d2, f2;
      if (e2) u2 = 205 + s2 * 0.6, d2 = 215 + s2 * 0.6, f2 = 228 + s2 * 0.6, i2 >= 6 || l2 ? (u2 = 186, d2 = 196, f2 = 212) : c2 > 0.93 && (u2 = 242, d2 = 247, f2 = 252);
      else {
        let e3 = c2 * 14;
        u2 = 134 + e3 + s2, d2 = 86 + e3 * 0.6 + s2 * 0.7, f2 = 48 + e3 * 0.35 + s2 * 0.4, i2 === 0 && (u2 += 24, d2 += 15, f2 += 8), (i2 >= 6 || l2) && (u2 *= 0.72, d2 *= 0.7, f2 *= 0.7), c2 < 0.05 && (u2 *= 0.84, d2 = d2 * 0.9 + 16, f2 *= 0.8);
      }
      t2[n2 * J + o2] = qi(Math.max(0, Math.min(255, u2)), Math.max(0, Math.min(255, d2)), Math.max(0, Math.min(255, f2)));
    }
  }
  return t2;
}
function ra() {
  if (Gi) return Gi;
  let e2 = [Xi(0), Xi(1), Xi(2)], t2 = { 1: Ji(76, 72, 64, 1, true, false, false), 2: Ji(88, 82, 74, 2, false, false, true), 3: Ji(92, 56, 48, 3, false, false, false), 4: X(false), 5: X(true), 6: Ji(78, 72, 63, 1, true, true, false), 7: Yi(true), 8: Yi(false), 9: Ji(48, 44, 54, 9, false, false, true), 10: e2[0], 11: Zi(), 12: Qi() }, n2 = Wi(`cobblestone`), r2 = Wi(`wildflowerGrass`), i2 = Wi(`dirtTrail`), a2 = Wi(`denseForestGrass`), o2 = Wi(`mossyStone`), s2 = Wi(`rockyDirt`);
  return Gi = { walls: t2, houseVariants: e2, floor: Ji(50, 45, 39, 12, false, false, false), ceiling: Ji(32, 29, 26, 19, false, false, false), cityCobble: n2 || $i(`cobble`), plainsGrass: r2 || $i(`plains`), forestFloor: a2 || $i(`forest`), hillRock: s2 || $i(`hills`), mountainGranite: $i(`mountain`), snowPeak: $i(`snow`), sandShore: $i(`sand`), seabed: $i(`seabed`), desertSand: $i(`desert`), swampMoss: $i(`swamp`), volcanicBasalt: $i(`volcanic`), ruinsStone: n2 || o2 || $i(`ruins`), templeMarble: $i(`temple`), dirtTrail: i2 || ea(), woodFloor: ta(), roofTile: na(false), snowRoof: na(true) }, Gi;
}
function Z(e2, t2, n2) {
  let r2 = document.createElement(`canvas`);
  r2.width = e2, r2.height = t2;
  let i2 = r2.getContext(`2d`);
  return i2.imageSmoothingEnabled = false, n2(i2), r2;
}
function ia() {
  if (Ki) return Ki;
  let e2 = (e3, t3, n3, r3, i3, a3, o3, s3, c3 = false) => {
    e3.fillStyle = a3, e3.beginPath(), e3.moveTo(t3, n3), e3.lineTo(t3 + r3 / 2, n3 + i3), e3.lineTo(t3 - r3 / 2, n3 + i3), e3.closePath(), e3.fill(), e3.fillStyle = o3, e3.beginPath(), e3.moveTo(t3, n3 + 2), e3.lineTo(t3 + r3 * 0.25, n3 + i3 - 2), e3.lineTo(t3 - r3 * 0.44, n3 + i3 - 2), e3.closePath(), e3.fill(), e3.fillStyle = s3;
    for (let a4 = n3 + 4; a4 < n3 + i3 - 3; a4 += 5) {
      let o4 = (a4 - n3) / i3, s4 = Math.max(2, Math.floor(r3 * 0.44 * o4));
      e3.fillRect(t3 - s4, a4, Math.max(2, Math.floor(s4 * 0.65)), 2);
    }
    c3 && (e3.fillStyle = `#dce6f2`, e3.beginPath(), e3.moveTo(t3, n3), e3.lineTo(t3 + r3 * 0.34, n3 + i3 * 0.48), e3.lineTo(t3 - r3 * 0.34, n3 + i3 * 0.48), e3.closePath(), e3.fill(), e3.fillStyle = `#f2f7fc`, e3.fillRect(t3 - Math.max(2, Math.floor(r3 * 0.14)), n3 + 2, Math.max(3, Math.floor(r3 * 0.2)), 4));
  }, t2 = Z(72, 136, (t3) => {
    t3.fillStyle = `#4a301c`, t3.fillRect(32, 94, 8, 42), t3.fillStyle = `#301e11`, t3.fillRect(37, 94, 3, 42), t3.fillStyle = `#634227`, t3.fillRect(33, 98, 2, 34);
    for (let n3 of [{ y: 10, w: 22, h: 28, d: `#1e3d22`, m: `#2b5430`, hC: `#3f7344` }, { y: 28, w: 34, h: 30, d: `#1a361e`, m: `#264a2a`, hC: `#38693d` }, { y: 48, w: 46, h: 32, d: `#172e1a`, m: `#214225`, hC: `#315c35` }, { y: 70, w: 56, h: 32, d: `#132615`, m: `#1c3820`, hC: `#294f2d` }]) e2(t3, 36, n3.y, n3.w, n3.h, n3.d, n3.m, n3.hC);
  }), n2 = Z(72, 156, (t3) => {
    t3.fillStyle = `#452c19`, t3.fillRect(33, 112, 6, 44), t3.fillStyle = `#2b1b0e`, t3.fillRect(36, 112, 3, 44);
    for (let n3 of [{ y: 6, w: 16, h: 26, d: `#1c3b20`, m: `#284f2c`, hC: `#3d6e41` }, { y: 24, w: 26, h: 28, d: `#19351c`, m: `#244728`, hC: `#366339` }, { y: 44, w: 36, h: 30, d: `#162e19`, m: `#204023`, hC: `#305933` }, { y: 66, w: 46, h: 30, d: `#132815`, m: `#1c381f`, hC: `#2a4f2c` }, { y: 90, w: 52, h: 28, d: `#102112`, m: `#18301a`, hC: `#234525` }]) e2(t3, 36, n3.y, n3.w, n3.h, n3.d, n3.m, n3.hC);
  }), r2 = Z(72, 144, (t3) => {
    t3.fillStyle = `#402c1e`, t3.fillRect(32, 100, 8, 44), t3.fillStyle = `#291b11`, t3.fillRect(37, 100, 3, 44);
    for (let n3 of [{ y: 10, w: 22, h: 28, d: `#1d362d`, m: `#294a3f`, hC: `#426b5c` }, { y: 30, w: 34, h: 30, d: `#182e26`, m: `#234036`, hC: `#385e50` }, { y: 52, w: 46, h: 32, d: `#142620`, m: `#1e382f`, hC: `#305246` }, { y: 74, w: 56, h: 32, d: `#11211b`, m: `#192e27`, hC: `#28453b` }]) e2(t3, 36, n3.y, n3.w, n3.h, n3.d, n3.m, n3.hC, true);
  }), i2 = Z(52, 148, (e3) => {
    e3.fillStyle = `#4a3422`, e3.fillRect(23, 114, 6, 34), e3.fillStyle = `#2e2014`, e3.fillRect(26, 114, 3, 34);
    for (let t3 of [{ y: 12, w: 10, h: 26 }, { y: 30, w: 16, h: 28 }, { y: 52, w: 22, h: 30 }, { y: 76, w: 24, h: 30 }, { y: 98, w: 20, h: 22 }]) e3.fillStyle = `#1b381e`, e3.beginPath(), e3.ellipse(26, t3.y + t3.h / 2, t3.w / 2, t3.h / 2, 0, 0, Math.PI * 2), e3.fill(), e3.fillStyle = `#2c572f`, e3.beginPath(), e3.ellipse(24, t3.y + t3.h / 2 - 2, t3.w * 0.36, t3.h * 0.42, 0, 0, Math.PI * 2), e3.fill();
    e3.fillStyle = `#3f7342`, e3.fillRect(21, 20, 4, 80);
  }), a2 = Z(88, 136, (e3) => {
    e3.fillStyle = `#4d321d`, e3.beginPath(), e3.moveTo(32, 136), e3.lineTo(38, 72), e3.lineTo(50, 72), e3.lineTo(56, 136), e3.closePath(), e3.fill(), e3.fillStyle = `#332012`, e3.fillRect(45, 72, 6, 64), e3.fillStyle = `#664328`, e3.fillRect(39, 76, 3, 52), e3.fillStyle = `#3d2716`, e3.fillRect(28, 62, 14, 4), e3.fillRect(46, 60, 14, 4);
    for (let t3 of [{ x: 44, y: 42, r: 26, c: `#234a20` }, { x: 24, y: 52, r: 20, c: `#1f421c` }, { x: 64, y: 52, r: 20, c: `#1d3d1b` }, { x: 38, y: 30, r: 20, c: `#31632c` }, { x: 54, y: 36, r: 17, c: `#2c5927` }, { x: 34, y: 24, r: 12, c: `#44823b` }, { x: 52, y: 26, r: 10, c: `#3d7535` }]) e3.fillStyle = t3.c, e3.beginPath(), e3.arc(t3.x, t3.y, t3.r, 0, Math.PI * 2), e3.fill();
    e3.fillStyle = `#5ca34d`;
    for (let t3 = 0; t3 < 18; t3++) {
      let n3 = 20 + Math.floor(Y(t3, 1, 91) * 46), r3 = 14 + Math.floor(Y(t3, 2, 91) * 34);
      e3.fillRect(n3, r3, 3, 2);
    }
  }), o2 = Z(88, 136, (e3) => {
    e3.fillStyle = `#4a301c`, e3.beginPath(), e3.moveTo(32, 136), e3.lineTo(38, 72), e3.lineTo(50, 72), e3.lineTo(56, 136), e3.closePath(), e3.fill(), e3.fillStyle = `#301d10`, e3.fillRect(45, 72, 6, 64);
    for (let t3 of [{ x: 44, y: 42, r: 26, c: `#8f4c1f` }, { x: 24, y: 52, r: 20, c: `#783b16` }, { x: 64, y: 52, r: 20, c: `#6e3614` }, { x: 38, y: 30, r: 20, c: `#b86827` }, { x: 54, y: 36, r: 17, c: `#a65c21` }, { x: 35, y: 24, r: 11, c: `#d98834` }]) e3.fillStyle = t3.c, e3.beginPath(), e3.arc(t3.x, t3.y, t3.r, 0, Math.PI * 2), e3.fill();
    e3.fillStyle = `#ebaa44`;
    for (let t3 = 0; t3 < 16; t3++) {
      let n3 = 20 + Math.floor(Y(t3, 3, 93) * 46), r3 = 14 + Math.floor(Y(t3, 4, 93) * 34);
      e3.fillRect(n3, r3, 3, 2);
    }
  }), s2 = Z(92, 136, (e3) => {
    e3.fillStyle = `#4a3522`, e3.beginPath(), e3.moveTo(26, 136), e3.lineTo(37, 80), e3.lineTo(32, 52), e3.lineTo(44, 48), e3.lineTo(52, 80), e3.lineTo(66, 136), e3.closePath(), e3.fill(), e3.fillStyle = `#332214`, e3.fillRect(45, 62, 6, 74), e3.fillStyle = `#63472e`, e3.fillRect(38, 66, 3, 62);
    for (let t3 of [{ x: 46, y: 36, r: 25, c: `#265421` }, { x: 22, y: 48, r: 19, c: `#1f451b` }, { x: 70, y: 48, r: 19, c: `#1e401a` }, { x: 39, y: 24, r: 20, c: `#387030` }, { x: 56, y: 30, r: 17, c: `#31632a` }, { x: 38, y: 18, r: 11, c: `#4b8f40` }]) e3.fillStyle = t3.c, e3.beginPath(), e3.arc(t3.x, t3.y, t3.r, 0, Math.PI * 2), e3.fill();
  }), c2 = Z(80, 136, (e3) => {
    for (let t3 = 0; t3 < 15; t3++) {
      let n3 = 128 - t3 * 7, r3 = 36 + Math.sin(t3 * 0.25) * 3;
      e3.fillStyle = t3 % 2 == 0 ? `#704b2d` : `#573921`, e3.fillRect(r3, n3, 7, 8);
    }
    e3.fillStyle = `#c47e2b`, e3.fillRect(35, 34, 5, 6), e3.fillRect(42, 35, 5, 6);
    for (let t3 of [{ dx: -28, dy: -8, c: `#356b2e` }, { dx: -30, dy: 8, c: `#2a5724` }, { dx: 28, dy: -8, c: `#356b2e` }, { dx: 30, dy: 9, c: `#2a5724` }, { dx: -16, dy: -21, c: `#47873c` }, { dx: 16, dy: -21, c: `#47873c` }, { dx: 0, dy: -26, c: `#549c46` }]) e3.strokeStyle = t3.c, e3.lineWidth = 5, e3.beginPath(), e3.moveTo(40, 32), e3.quadraticCurveTo(40 + t3.dx * 0.55, 22 + t3.dy * 0.4, 40 + t3.dx, 32 + t3.dy), e3.stroke();
  }), l2 = Z(40, 40, (e3) => {
    for (let t3 of [{ x: 6, h: 24, lean: -4, c: `#36692c` }, { x: 11, h: 31, lean: -2, c: `#488236` }, { x: 16, h: 35, lean: 1, c: `#5d993e` }, { x: 21, h: 33, lean: 3, c: `#488236` }, { x: 26, h: 29, lean: -1, c: `#6aa646` }, { x: 31, h: 25, lean: 4, c: `#3b6e2f` }]) e3.fillStyle = t3.c, e3.beginPath(), e3.moveTo(t3.x - 2, 40), e3.lineTo(t3.x + t3.lean, 40 - t3.h), e3.lineTo(t3.x + 2, 40), e3.closePath(), e3.fill();
    e3.fillStyle = `#87ba58`, e3.fillRect(15, 7, 2, 4), e3.fillRect(25, 11, 2, 3);
  }), u2 = Z(40, 40, (e3) => {
    for (let t3 of [{ x: 7, h: 26, lean: -3, c: `#2e5926` }, { x: 12, h: 34, lean: 2, c: `#4c8032` }, { x: 18, h: 36, lean: -1, c: `#6fa343` }, { x: 23, h: 30, lean: 2, c: `#548c38` }, { x: 29, h: 27, lean: 5, c: `#3d702d` }]) e3.fillStyle = t3.c, e3.beginPath(), e3.moveTo(t3.x - 2, 40), e3.lineTo(t3.x + t3.lean, 40 - t3.h), e3.lineTo(t3.x + 2, 40), e3.closePath(), e3.fill();
    e3.fillStyle = `#d1bd64`, e3.fillRect(17, 4, 2, 4), e3.fillRect(13, 6, 2, 3);
  }), d2 = Z(44, 36, (e3) => {
    e3.fillStyle = `#5c5954`, e3.beginPath(), e3.moveTo(3, 35), e3.lineTo(7, 17), e3.lineTo(18, 9), e3.lineTo(31, 11), e3.lineTo(40, 22), e3.lineTo(39, 35), e3.closePath(), e3.fill(), e3.fillStyle = `#78746d`, e3.beginPath(), e3.moveTo(7, 17), e3.lineTo(18, 9), e3.lineTo(29, 13), e3.lineTo(20, 21), e3.closePath(), e3.fill(), e3.fillStyle = `#3f3d39`, e3.fillRect(26, 22, 10, 12), e3.fillStyle = `#4f6e3f`, e3.fillRect(11, 28, 7, 5);
  }), f2 = Z(44, 36, (e3) => {
    e3.fillStyle = `#66615b`, e3.beginPath(), e3.moveTo(6, 35), e3.lineTo(12, 14), e3.lineTo(25, 7), e3.lineTo(37, 17), e3.lineTo(41, 35), e3.closePath(), e3.fill(), e3.fillStyle = `#858077`, e3.beginPath(), e3.moveTo(12, 14), e3.lineTo(25, 7), e3.lineTo(24, 22), e3.lineTo(14, 24), e3.closePath(), e3.fill(), e3.fillStyle = `#45423d`, e3.fillRect(25, 19, 9, 15);
  }), p2 = Z(44, 38, (e3) => {
    for (let t3 of [{ x: 22, y: 21, r: 14, c: `#295424` }, { x: 12, y: 25, r: 10, c: `#23471e` }, { x: 32, y: 25, r: 10, c: `#21451d` }, { x: 20, y: 16, r: 10, c: `#387030` }, { x: 28, y: 20, r: 8, c: `#32632b` }]) e3.fillStyle = t3.c, e3.beginPath(), e3.arc(t3.x, t3.y, t3.r, 0, Math.PI * 2), e3.fill();
    e3.fillStyle = `#c43e33`, e3.fillRect(14, 21, 2, 2), e3.fillRect(25, 17, 2, 2), e3.fillRect(28, 25, 2, 2);
  }), m2 = Z(32, 32, (e3) => {
    e3.fillStyle = `#2d6332`, e3.fillRect(14, 14, 3, 16), e3.fillRect(9, 18, 5, 9), e3.fillRect(18, 17, 5, 10), e3.fillStyle = `#cf3e32`, e3.fillRect(11, 7, 9, 8), e3.fillRect(8, 13, 5, 5), e3.fillRect(19, 12, 5, 5), e3.fillStyle = `#f5c76e`, e3.fillRect(14, 9, 3, 3);
  }), h2 = Z(32, 32, (e3) => {
    e3.fillStyle = `#2b5e4d`, e3.fillRect(15, 13, 3, 17), e3.fillRect(10, 19, 5, 8), e3.fillRect(18, 18, 5, 9), e3.fillStyle = `#6ec3f5`, e3.fillRect(11, 6, 10, 8), e3.fillRect(8, 12, 5, 5), e3.fillStyle = `#e6f7ff`, e3.fillRect(14, 8, 4, 4);
  }), g2 = Z(32, 32, (e3) => {
    e3.fillStyle = `#336e2c`, e3.fillRect(14, 14, 3, 16), e3.fillRect(9, 18, 5, 9), e3.fillRect(18, 18, 5, 9), e3.fillStyle = `#ebad28`, e3.fillRect(11, 6, 9, 8), e3.fillRect(19, 12, 5, 5), e3.fillStyle = `#fff08a`, e3.fillRect(13, 8, 5, 4);
  }), _2 = Z(32, 32, (e3) => {
    e3.fillStyle = `#d4cbb8`, e3.fillRect(13, 18, 6, 12), e3.fillRect(7, 22, 4, 8), e3.fillStyle = `#3b78b8`, e3.beginPath(), e3.arc(16, 16, 9, Math.PI, 0), e3.fill(), e3.fillStyle = `#8ad4ff`, e3.fillRect(12, 11, 2, 2), e3.fillRect(18, 13, 2, 2);
  }), v2 = Z(36, 36, (e3) => {
    e3.fillStyle = `#5c5852`, e3.beginPath(), e3.moveTo(4, 34), e3.lineTo(10, 12), e3.lineTo(24, 9), e3.lineTo(33, 24), e3.lineTo(31, 34), e3.closePath(), e3.fill(), e3.fillStyle = `#b5945b`, e3.fillRect(13, 16, 5, 4), e3.fillRect(21, 21, 6, 4), e3.fillStyle = `#e8c782`, e3.fillRect(14, 17, 2, 2);
  }), y2 = Z(32, 32, (e3) => {
    e3.fillStyle = `#736570`, e3.beginPath(), e3.arc(16, 22, 10, 0, Math.PI), e3.fill(), e3.fillStyle = `#574c54`, e3.beginPath(), e3.arc(16, 15, 9, Math.PI, 0), e3.fill(), e3.fillStyle = `#eef8ff`, e3.beginPath(), e3.arc(16, 20, 4.5, 0, Math.PI * 2), e3.fill();
  }), b2 = Z(48, 56, (e3) => {
    e3.fillStyle = `#593b22`, e3.fillRect(6, 28, 36, 8), e3.fillRect(9, 36, 5, 18), e3.fillRect(34, 36, 5, 18), e3.fillStyle = `#c43e33`, e3.fillRect(11, 18, 7, 10), e3.fillStyle = `#4794d4`, e3.fillRect(21, 14, 8, 14), e3.fillStyle = `#72c982`, e3.fillRect(32, 19, 6, 9), e3.fillStyle = `#f2e7d5`, e3.fillRect(23, 10, 4, 4);
  }), x2 = Z(52, 56, (e3) => {
    e3.fillStyle = `#383430`, e3.fillRect(8, 30, 36, 24), e3.fillStyle = `#d96326`, e3.fillRect(14, 34, 24, 6), e3.fillStyle = `#f5be58`, e3.fillRect(18, 35, 16, 3), e3.fillStyle = `#676d75`, e3.fillRect(12, 18, 28, 7), e3.fillRect(19, 25, 14, 6), e3.fillStyle = `#9aa1ab`, e3.fillRect(12, 18, 28, 2);
  }), S2 = (e3, t3 = false) => Z(48, 44, (n3) => {
    t3 ? (n3.fillStyle = `#7a4d2c`, n3.fillRect(10, 32, 24, 8), n3.fillStyle = `#a36e42`, n3.fillRect(14, 30, 14, 5), n3.fillStyle = `#d8cbb8`, n3.fillRect(30, 26, 4, 4)) : (n3.fillStyle = `#8c5832`, n3.fillRect(13, 19, 19, 10), n3.fillStyle = `#a86f43`, n3.fillRect(15, 19, 14, 5), n3.fillStyle = `#d9c5a7`, n3.fillRect(16, 27, 12, 2), n3.fillRect(10, 19, 3, 4), n3.fillStyle = `#8c5832`, n3.fillRect(28, 12, 6, 10), n3.fillRect(30, 9, 9, 6), n3.fillStyle = `#241a12`, n3.fillRect(37, 11, 2, 2), n3.fillStyle = `#cbb68e`, n3.fillRect(31, 3, 2, 6), n3.fillRect(29, 4, 2, 3), n3.fillRect(33, 4, 3, 2), n3.fillStyle = `#6e4222`, n3.fillRect(14 + e3, 29, 3, 13), n3.fillRect(19 - e3, 29, 3, 13), n3.fillRect(26 + e3, 29, 3, 13), n3.fillRect(30 - e3, 29, 3, 13));
  }), C2 = (e3, t3 = false) => Z(28, 24, (n3) => {
    if (t3) {
      n3.fillStyle = `#9e8e7a`, n3.fillRect(7, 18, 12, 5);
      return;
    }
    let r3 = e3 > 0 ? -3 : 0;
    n3.fillStyle = `#b5a48e`, n3.fillRect(7, 13 + r3, 11, 7), n3.fillStyle = `#d9cdb8`, n3.fillRect(5, 15 + r3, 3, 3), n3.fillRect(16, 11 + r3, 6, 5), n3.fillStyle = `#9e8e7a`, n3.fillRect(17, 5 + r3, 2, 6), n3.fillRect(20, 6 + r3, 2, 5), n3.fillStyle = `#241a12`, n3.fillRect(20, 12 + r3, 2, 2), n3.fillStyle = `#8a7a66`, n3.fillRect(8, 20 + r3, 3, 3), n3.fillRect(15, 20 + r3, 3, 3);
  }), w2 = (e3, t3 = false) => Z(40, 32, (n3) => {
    t3 ? (n3.fillStyle = `#47362b`, n3.fillRect(8, 22, 22, 8), n3.fillStyle = `#ede2c8`, n3.fillRect(28, 24, 3, 2)) : (n3.fillStyle = `#4d3a2d`, n3.fillRect(8, 12, 22, 12), n3.fillStyle = `#634b3b`, n3.fillRect(10, 10, 14, 4), n3.fillStyle = `#3b2b20`, n3.fillRect(28, 15, 7, 7), n3.fillStyle = `#f2e8cf`, n3.fillRect(32, 18, 4, 2), n3.fillStyle = `#c94c38`, n3.fillRect(28, 14, 2, 2), n3.fillStyle = `#2e2119`, n3.fillRect(10 + e3, 24, 3, 7), n3.fillRect(16 - e3, 24, 3, 7), n3.fillRect(24 + e3, 24, 3, 7));
  }), T2 = (e3, t3 = false) => Z(44, 34, (n3) => {
    t3 ? (n3.fillStyle = `#62666b`, n3.fillRect(8, 24, 24, 7)) : (n3.fillStyle = `#6c7078`, n3.fillRect(11, 13, 19, 9), n3.fillStyle = `#898e96`, n3.fillRect(14, 13, 14, 4), n3.fillStyle = `#565a61`, n3.fillRect(4, 15, 8, 4), n3.fillStyle = `#6c7078`, n3.fillRect(28, 9, 10, 7), n3.fillRect(29, 5, 2, 4), n3.fillRect(33, 5, 2, 4), n3.fillStyle = `#f2b84b`, n3.fillRect(34, 11, 2, 2), n3.fillStyle = `#c4ccd4`, n3.fillRect(28, 16, 4, 4), n3.fillStyle = `#4e5259`, n3.fillRect(12 + e3, 22, 3, 10), n3.fillRect(17 - e3, 22, 3, 10), n3.fillRect(25 + e3, 22, 3, 10), n3.fillRect(29 - e3, 22, 3, 10));
  });
  return Ki = { pine: t2, tallPine: n2, snowPine: r2, cypress: i2, oak: a2, autumnOak: o2, gnarledTree: s2, palm: c2, tallGrass0: l2, tallGrass1: u2, rock0: d2, rock1: f2, spireRock: Z(52, 108, (e3) => {
    e3.fillStyle = `#4e4b47`, e3.beginPath(), e3.moveTo(4, 108), e3.lineTo(14, 52), e3.lineTo(24, 10), e3.lineTo(35, 38), e3.lineTo(47, 108), e3.closePath(), e3.fill(), e3.fillStyle = `#6b6761`, e3.beginPath(), e3.moveTo(14, 52), e3.lineTo(24, 10), e3.lineTo(27, 74), e3.lineTo(12, 92), e3.closePath(), e3.fill(), e3.fillStyle = `#383532`, e3.fillRect(28, 45, 11, 63);
  }), bush: p2, stump: Z(32, 30, (e3) => {
    e3.fillStyle = `#5c422c`, e3.beginPath(), e3.moveTo(4, 30), e3.lineTo(9, 10), e3.lineTo(23, 10), e3.lineTo(28, 30), e3.closePath(), e3.fill(), e3.fillStyle = `#856547`, e3.fillRect(10, 9, 12, 3), e3.fillStyle = `#3d2a1b`, e3.fillRect(18, 13, 5, 17);
  }), giantMushroom: Z(44, 54, (e3) => {
    e3.fillStyle = `#c4a989`, e3.beginPath(), e3.moveTo(15, 54), e3.lineTo(18, 22), e3.lineTo(26, 22), e3.lineTo(29, 54), e3.closePath(), e3.fill(), e3.fillStyle = `#9c8367`, e3.fillRect(23, 22, 5, 32), e3.fillStyle = `#7d5634`, e3.beginPath(), e3.arc(22, 23, 18, Math.PI, 0), e3.fill(), e3.fillStyle = `#996c44`, e3.beginPath(), e3.arc(20, 20, 13, Math.PI, 0), e3.fill(), e3.fillStyle = `#dfd1b8`, e3.fillRect(11, 14, 4, 3), e3.fillRect(21, 9, 5, 3), e3.fillRect(29, 15, 4, 3);
  }), purpleFlowers: Z(40, 32, (e3) => {
    let t3 = [8, 14, 19, 24, 31];
    e3.fillStyle = `#2e5926`;
    for (let n3 of t3) e3.fillRect(n3, 12, 2, 20);
    for (let [t4, n3] of [[7, 10], [13, 6], [18, 9], [23, 7], [30, 11], [11, 14], [26, 13]]) e3.fillStyle = `#78348f`, e3.fillRect(t4, n3, 4, 6), e3.fillStyle = `#b55bd4`, e3.fillRect(t4 + 1, n3, 2, 3);
  }), yellowFlowers: Z(40, 32, (e3) => {
    let t3 = [7, 13, 19, 25, 32];
    e3.fillStyle = `#386b2b`;
    for (let n3 of t3) e3.fillRect(n3, 11, 2, 21);
    for (let [t4, n3] of [[6, 8], [12, 5], [18, 9], [24, 6], [30, 10], [15, 13], [27, 14]]) e3.fillStyle = `#e3a622`, e3.fillRect(t4, n3, 5, 5), e3.fillStyle = `#fff078`, e3.fillRect(t4 + 1, n3 + 1, 3, 3);
  }), fence: Z(48, 34, (e3) => {
    e3.fillStyle = `#5c3c22`, e3.fillRect(4, 6, 5, 28), e3.fillRect(22, 6, 5, 28), e3.fillRect(39, 6, 5, 28), e3.fillStyle = `#734d2c`, e3.fillRect(0, 11, 48, 4), e3.fillRect(0, 21, 48, 4), e3.fillStyle = `#3d2715`, e3.fillRect(0, 14, 48, 1), e3.fillRect(0, 24, 48, 1);
  }), lampPost: Z(24, 96, (e3) => {
    e3.fillStyle = `#474c54`, e3.fillRect(8, 84, 8, 12), e3.fillStyle = `#606670`, e3.fillRect(10, 22, 4, 64), e3.fillStyle = `#2d3138`, e3.fillRect(6, 20, 12, 3), e3.fillRect(7, 4, 10, 3), e3.fillRect(9, 1, 6, 3), e3.fillStyle = `#f5a638`, e3.fillRect(8, 7, 8, 13), e3.fillStyle = `#fff4c2`, e3.fillRect(10, 9, 4, 9);
  }), tavernTable: Z(48, 34, (e3) => {
    e3.fillStyle = `#5c3b20`, e3.fillRect(4, 14, 40, 5), e3.fillStyle = `#422915`, e3.fillRect(8, 19, 5, 15), e3.fillRect(35, 19, 5, 15), e3.fillStyle = `#d4a359`, e3.fillRect(15, 8, 4, 6), e3.fillStyle = `#c4baa6`, e3.fillRect(27, 12, 8, 2);
  }), herb: m2, herbMoon: h2, herbLily: g2, mushroom: _2, ore: v2, pearl: y2, alchemy: b2, forge: x2, animals: { deer: { f0: S2(0), f1: S2(2), dead: S2(0, true) }, rabbit: { f0: C2(0), f1: C2(1), dead: C2(0, true) }, boar: { f0: w2(0), f1: w2(2), dead: w2(0, true) }, wolf: { f0: T2(0), f1: T2(2), dead: T2(0, true) } } }, Ki;
}
function aa(e2, t2 = 0) {
  return !(e2 === 0 || e2 === 7 || e2 === 8 || (e2 === 4 || e2 === 5) && t2 >= 0.85);
}
var oa = { city: { fogR: 138, fogG: 152, fogB: 168, fogDensity: 0.38, mistCss: `165, 175, 190`, moteColor: `#d9d3be`, emberColor: `#f0bd65` }, catacomb: { fogR: 15, fogG: 17, fogB: 15, fogDensity: 0.92, mistCss: `18, 22, 18`, moteColor: `#d9caa6`, emberColor: `#e8b968` }, crimson_keep: { fogR: 22, fogG: 11, fogB: 10, fogDensity: 0.96, mistCss: `28, 13, 11`, moteColor: `#d6b49c`, emberColor: `#f08c46` }, bone_sanctum: { fogR: 13, fogG: 16, fogB: 22, fogDensity: 1, mistCss: `16, 20, 28`, moteColor: `#cdd8e6`, emberColor: `#9ec4e8` }, obsidian_abyss: { fogR: 17, fogG: 11, fogB: 23, fogDensity: 1.05, mistCss: `22, 14, 30`, moteColor: `#cbb6e3`, emberColor: `#b97fe8` } }, sa = class {
  constructor() {
    this.offCanvas = document.createElement(`canvas`), this.offCanvas.width = 480, this.offCanvas.height = 270, this.offCtx = this.offCanvas.getContext(`2d`), this.imgData = this.offCtx.createImageData(480, 270), this.buf32 = new Uint32Array(this.imgData.data.buffer), this.zBuffer = new Float32Array(480), this.pixelDepth = new Float32Array(129600), this.dustMotes = Array.from({ length: 56 }, (e2, t2) => ({ x: Y(t2, 1, 77) * 8, y: Y(t2, 2, 77) * 8, z: (Y(t2, 3, 77) - 0.5) * 0.78, speed: 0.25 + Y(t2, 4, 77) * 0.45, phase: Y(t2, 5, 77) * Math.PI * 2, size: Y(t2, 6, 77) > 0.72 ? 2 : 1, warm: Y(t2, 7, 77) > 0.65 })), this.weatherDrops = Array.from({ length: 280 }, (e2, t2) => ({ x: Y(t2, 11, 88) * 480, y: Y(t2, 12, 88) * 270, speed: 140 + Y(t2, 13, 88) * 160, len: 5 + Y(t2, 14, 88) * 9, drift: -18 + Y(t2, 15, 88) * 12 })), this.skyStars = Array.from({ length: 220 }, (e2, t2) => ({ az: (t2 + Y(t2, 3, 211)) / 220, elev: 0.03 + Y(t2, 7, 217) * 0.94, size: Y(t2, 11, 219) > 0.84 ? 2 : 1, brightness: 0.55 + Y(t2, 13, 223) * 0.45, phase: Y(t2, 17, 229) * Math.PI * 2 }));
  }
  render(e2, t2, n2, r2, i2, a2, o2, s2, c2, l2, u2 = 11.5, d2 = `clear`, f2 = []) {
    r2.elevation ? this.renderOverworld(e2, t2, n2, r2, i2, a2, o2, s2, c2, l2, u2, d2, f2) : this.renderDungeon(e2, t2, n2, r2, i2, a2, o2, s2, c2, l2, f2);
  }
  getSkyColors(e2, t2) {
    let n2 = (e2 % 24 + 24) % 24, r2 = 0;
    n2 >= 6 && n2 <= 18 && (r2 = Math.sin((n2 - 6) / 12 * Math.PI));
    let i2 = (n2 >= 5 && n2 < 8.5 ? 1 - Math.abs(n2 - 6.75) / 1.75 : 0) + (n2 >= 16.5 && n2 <= 20 ? 1 - Math.abs(n2 - 18.25) / 1.75 : 0), a2 = t2 === `storm` ? 0.55 : t2 === `rain` ? 0.72 : t2 === `mist` ? 0.85 : 1, o2 = Math.max(0.24, (0.26 + r2 * 0.74) * a2), s2 = Math.round((12 + r2 * 46 + i2 * 50) * a2), c2 = Math.round((16 + r2 * 98 + i2 * 28) * a2), l2 = Math.round((34 + r2 * 155 + i2 * 18) * a2), u2 = Math.round((24 + r2 * 116 + i2 * 110) * a2), d2 = Math.round((30 + r2 * 140 + i2 * 58) * a2), f2 = Math.round((52 + r2 * 152 + i2 * 12) * a2), p2 = Math.round(t2 === `snow` ? 165 * o2 + 45 : u2 * 0.88), m2 = Math.round(t2 === `snow` ? 172 * o2 + 45 : d2 * 0.88), h2 = Math.round(t2 === `snow` ? 182 * o2 + 48 : f2 * 0.9);
    return { daylight: r2, dusk: i2, ambient: o2, topR: s2, topG: c2, topB: l2, botR: u2, botG: d2, botB: f2, fogR: p2, fogG: m2, fogB: h2 };
  }
  computeCameraPose(e2, t2, n2, r2, i2) {
    if (t2.cameraMode !== `third`) return { camX: t2.x, camY: t2.y, camDist: 0 };
    let a2 = (i2 ? 0.95 : 0.9) * (globalThis.__camZoom || 1), o2 = a2;
    for (let i3 = 0.12; i3 <= a2; i3 += 0.06) {
      let a3 = t2.x - n2 * i3, s2 = t2.y - r2 * i3, c2 = Math.floor(a3), l2 = Math.floor(s2);
      if (aa(vi(e2, c2, l2), e2.openDoors[`${c2},${l2}`] ?? 0)) {
        o2 = Math.max(0.18, i3 - 0.22);
        break;
      }
    }
    return { camX: t2.x - n2 * o2, camY: t2.y - r2 * o2, camDist: o2 };
  }
  drawThirdPersonPlayer(e2, t2, n2, r2, i2, a2, o2, s2) {
    let c2 = e2.lastFacingView || `front`, l2 = e2.lastFlipX || false, u2 = e2.anim === `ATTACK_SWORD` || e2.anim === `ATTACK_OVERHEAD` || e2.anim === `ATTACK_BOW` || e2.anim === `CAST`;
    e2.anim === `WALK_BACK` ? (c2 = `front`, l2 = false) : e2.anim === `WALK_FORWARD` ? (c2 = `back`, l2 = false) : e2.anim === `WALK` ? (c2 = `side`, l2 = e2.lastFlipX || false) : e2.anim === `TURN_LEFT` ? (c2 = `side`, l2 = true) : e2.anim === `TURN_RIGHT` ? (c2 = `side`, l2 = false) : u2 ? (c2 = e2.lastFacingView || `front`, l2 = c2 === `side` ? e2.lastFlipX || false : false) : (c2 = e2.lastFacingView || `front`, l2 = e2.lastFlipX || false);
    let { canvas: d2, frame: f2, flipX: p2 } = Nn(nn(e2), e2.anim, e2.animTimer, c2, l2), m2 = r2 / i2 * a2 / 128, h2 = Math.max(6, Math.floor(f2.h * m2)), g2 = Math.max(5, Math.floor(f2.w * m2)), _2 = n2 - Math.floor(f2.baselineOffset * m2) - h2, v2 = Math.floor(t2 - g2 / 2), y2 = v2 + g2;
    if (y2 < 0 || v2 >= 480) return;
    let b2 = Math.max(0, Math.min(269, Math.floor(_2 + h2 * 0.5)));
    n2 > 4 && n2 < 268 && (this.offCtx.save(), this.offCtx.fillStyle = `rgba(10, 8, 6, 0.42)`, this.offCtx.beginPath(), this.offCtx.ellipse(t2, n2 + 1, Math.max(5, Math.floor(g2 * 0.44)), Math.max(2, Math.floor(g2 * 0.14)), 0, 0, Math.PI * 2), this.offCtx.fill(), this.offCtx.restore()), o2 > 0.05 && (this.offCtx.save(), this.offCtx.fillStyle = `rgba(240, 148, 52, ${(o2 * 0.35).toFixed(3)})`, this.offCtx.beginPath(), this.offCtx.arc(t2, _2 + h2 * 0.42, g2 * 0.55, 0, Math.PI * 2), this.offCtx.fill(), this.offCtx.restore()), this.offCtx.save(), this.offCtx.imageSmoothingEnabled = false;
    let x2 = Math.max(0, v2), S2 = Math.min(479, y2);
    for (let e3 = x2; e3 < S2; e3++) {
      if (s2(e3, b2)) continue;
      let t3 = (e3 - v2) / g2, n3 = p2 ? 1 - t3 : t3, r3 = f2.x + Math.min(f2.w - 1, Math.max(0, Math.floor(n3 * f2.w))), zz = 1;
      while (e3 + zz < S2 && !s2(e3 + zz, b2)) {
        let t22 = (e3 + zz - v2) / g2, n22 = p2 ? 1 - t22 : t22;
        if (f2.x + Math.min(f2.w - 1, Math.max(0, Math.floor(n22 * f2.w))) !== r3) break;
        zz++;
      }
      this.offCtx.drawImage(d2, r3, f2.y, 1, f2.h, e3, _2, zz, h2);
      e3 += zz - 1;
    }
    if (this.offCtx.restore(), false) {
      this.offCtx.save();
      let e3 = v2 + Math.floor(g2 * (c2 === `front` ? 0.38 : 0.62)), t3 = _2 + Math.floor(h2 * 0.22), n3 = Math.floor(h2 * 0.44);
      this.offCtx.fillStyle = `#2b1c11`, this.offCtx.fillRect(e3, t3, Math.max(2, Math.floor(g2 * 0.08)), n3), this.offCtx.fillStyle = `#d4a359`, this.offCtx.fillRect(e3 - 1, t3, Math.max(4, Math.floor(g2 * 0.14)), 2), this.offCtx.fillStyle = `#7a8594`, this.offCtx.fillRect(e3, t3 - 4, Math.max(2, Math.floor(g2 * 0.1)), 4), this.offCtx.restore();
    }
  }
  drawBillboardProjectile(e2, t2, n2, r2, i2, a2, o2) {
    let s2 = Math.max(0, Math.min(269, n2));
    if (e2.kind === `arrow`) {
      if (t2 < 0 || t2 >= 480 || o2(t2, s2)) return;
      let e3 = Math.max(5, Math.floor(r2 * 0.85));
      this.offCtx.fillStyle = `rgba(230, 220, 203, 0.35)`, this.offCtx.fillRect(t2 - Math.floor(e3 * 0.8), n2, Math.max(2, Math.floor(e3 * 0.5)), 1), this.offCtx.fillStyle = `#7a5230`, this.offCtx.fillRect(t2 - Math.floor(e3 / 2), n2 - 1, e3, 2), this.offCtx.fillStyle = `#d4dde6`, this.offCtx.fillRect(t2 + Math.floor(e3 / 2) - 2, n2 - 1, 3, 2), this.offCtx.fillStyle = `#e6dccb`, this.offCtx.fillRect(t2 - Math.floor(e3 / 2), n2 - 2, 2, 4);
      return;
    }
    if (e2.kind === `axe_throw`) {
      if (t2 < 0 || t2 >= 480 || o2(t2, s2)) return;
      let e3 = Math.max(5, Math.floor(r2 * 0.72)), i3 = a2 * 16 % (Math.PI * 2), c3 = Math.round(Math.cos(i3) * e3 * 0.35), l2 = Math.round(Math.sin(i3) * e3 * 0.35);
      this.offCtx.fillStyle = `#7a5230`, this.offCtx.fillRect(t2 - 1, n2 - Math.floor(e3 * 0.4), 2, Math.max(4, Math.floor(e3 * 0.8))), this.offCtx.fillStyle = `#d4dde6`, this.offCtx.fillRect(t2 + c3 - 2, n2 + l2 - 2, 5, 4);
      return;
    }
    let c2 = fr(e2.kind === `frostbolt` ? `frost_proj` : e2.kind === `holy_bolt` ? `holy` : e2.kind === `shadow_bolt` || e2.kind === `enemy_bolt` || !e2.fromPlayer ? `shadow_proj` : `fire_proj`, (a2 * 4.5 % 1 + 1) % 1);
    if (c2) {
      let e3 = Math.max(8, Math.floor(r2 * 1.15)), i3 = Math.max(6, Math.round(c2.frame.w / Math.max(1, c2.frame.h) * e3)), a3 = e3, l2 = Math.floor(t2 - i3 / 2), u2 = Math.floor(n2 - a3 / 2), d2 = Math.max(0, l2), f2 = Math.min(479, l2 + i3);
      if (d2 < f2) {
        this.offCtx.save(), this.offCtx.globalCompositeOperation = `lighter`, this.offCtx.imageSmoothingEnabled = false;
        for (let e4 = d2; e4 < f2; e4++) {
          if (o2(e4, s2)) continue;
          let t3 = (e4 - l2) / i3, n3 = c2.frame.x + Math.min(c2.frame.w - 1, Math.max(0, Math.floor(t3 * c2.frame.w)));
          this.offCtx.drawImage(c2.canvas, n3, c2.frame.y, 1, c2.frame.h, e4, u2, 1, a3);
        }
        this.offCtx.restore();
        return;
      }
    }
    if (t2 >= 0 && t2 < 480 && !o2(t2, s2)) {
      let i3 = Math.max(3, Math.floor(r2 * 0.35));
      this.offCtx.fillStyle = e2.color, this.offCtx.beginPath(), this.offCtx.arc(t2, n2, i3, 0, Math.PI * 2), this.offCtx.fill();
    }
  }
  drawWorldVfx(e2, t2, n2, r2, i2) {
    let a2 = Math.max(0, Math.min(0.999, e2.age / Math.max(0.01, e2.duration))), o2 = fr(e2.kind, a2);
    if (!o2) return;
    let s2 = e2.kind === `shockwave` ? 1.15 + a2 * 1.1 : e2.kind === `holy` ? 1.15 : e2.kind === `heavy_slash` ? 1.05 : 0.92, c2 = Math.max(10, Math.floor(r2 * e2.scale * s2)), l2 = Math.max(10, Math.round(o2.frame.w / Math.max(1, o2.frame.h) * c2)), u2 = Math.floor(t2 - l2 / 2), d2 = Math.floor(n2 - c2 / 2), f2 = Math.max(0, u2), p2 = Math.min(479, u2 + l2);
    if (f2 >= p2) return;
    let m2 = Math.max(0, Math.min(269, n2)), h2 = a2 > 0.72 ? Math.max(0.12, (1 - a2) / 0.28) : 0.95;
    this.offCtx.save(), this.offCtx.globalCompositeOperation = `lighter`, this.offCtx.globalAlpha = h2, this.offCtx.imageSmoothingEnabled = false;
    for (let t3 = f2; t3 < p2; t3++) {
      if (i2(t3, m2)) continue;
      let n3 = (t3 - u2) / l2, r3 = e2.flipX ? 1 - n3 : n3, a3 = o2.frame.x + Math.min(o2.frame.w - 1, Math.max(0, Math.floor(r3 * o2.frame.w)));
      this.offCtx.drawImage(o2.canvas, a3, o2.frame.y, 1, o2.frame.h, t3, d2, 1, c2);
    }
    this.offCtx.restore();
  }
  renderOverworld(e2, t2, n2, r2, i2, a2, o2, s2, c2, l2, u2, d2, f2) {
    globalThis.zkElev = r2.elevation;
    globalThis.zkBiomes = r2.biomes;
    let p2 = ra(), m2 = ia(), h2 = this.buf32, g2 = this.pixelDepth;
    g2.fill(999);
    let _2 = Math.cos(i2.angle), v2 = Math.sin(i2.angle), y2 = 0.66, b2 = -v2 * y2, x2 = _2 * y2, { camX: S2, camY: C2, camDist: w2 } = this.computeCameraPose(r2, i2, _2, v2, true), T2 = i2.cameraMode === `third` && w2 > 0.35, E2 = r2.waterLevel ?? 0.28, D2 = i2.sneaking && !i2.inWater ? -18 : 0, O2 = T2 ? Math.sin(i2.bobPhase) * 1.4 : Math.sin(i2.bobPhase) * (i2.inWater ? 2.5 : 3.5), k2 = Math.floor(135 + i2.pitch + D2 + O2), A2 = i2.diving ? 0.24 : i2.inWater ? 0.45 : i2.sneaking ? 0.36 : 0.62, j2 = T2 ? wi(r2, S2, C2) : i2.z, M2 = Math.max(0.36, 0.4 * w2), ee2 = T2 ? Math.max(i2.z + M2 + i2.jumpZ * 0.45, j2 + 0.44) : i2.z + A2 + i2.jumpZ * 0.45, N2 = this.getSkyColors(u2, d2), P2 = N2.daylight < 0.22, te2 = d2 === `storm` && Math.sin(s2 * 3.7) > 0.975 && Math.cos(s2 * 19) > 0.65 ? 0.55 : 0, ne2 = (i2.angle / (Math.PI * 2) % 1 + 1) % 1;
    for (let e3 = 0; e3 < 270; e3++) {
      let t3 = e3 * 480;
      if (i2.diving) {
        let n3 = e3 / 270, r3 = qi(Math.round(14 + (1 - n3) * 28), Math.round(48 + (1 - n3) * 76), Math.round(68 + (1 - n3) * 90));
        h2.fill(r3, t3, t3 + 480);
      } else {
        let n3 = Math.max(0, Math.min(1, e3 / Math.max(1, k2 + 20))), r3 = qi(Math.min(255, Math.round(N2.topR + (N2.botR - N2.topR) * n3 + te2 * 150)), Math.min(255, Math.round(N2.topG + (N2.botG - N2.topG) * n3 + te2 * 155)), Math.min(255, Math.round(N2.topB + (N2.botB - N2.topB) * n3 + te2 * 170)));
        h2.fill(r3, t3, t3 + 480);
      }
    }
    let ZMRS = isFinite(480 * n2 / (270 * t2)) ? Math.max(0.5, Math.min(3, 480 * n2 / (270 * t2))) : 1;
    if (!i2.diving) {
      if (d2 !== `storm` && N2.daylight > 0.15) for (let e4 = 0; e4 < 480; e4++) {
        let t3 = i2.angle + (2 * e4 / 480 - 1) * 0.65, n3 = Math.sin(t3 * 3 + s2 * 0.015) * 0.5 + Math.cos(t3 * 7 - s2 * 0.022) * 0.35;
        if (n3 > 0.18) {
          let t4 = Math.floor(k2 - 68 - n3 * 16), r3 = Math.floor(k2 - 42 + n3 * 8), i3 = Math.max(0, t4), a3 = Math.min(269, r3);
          for (let n4 = i3; n4 <= a3; n4++) {
            let i4 = 1 - Math.abs((n4 - (t4 + r3) * 0.5) / Math.max(1, (r3 - t4) * 0.5)), a4 = Math.min(0.45, i4 * 0.38 * N2.daylight), o3 = h2[n4 * 480 + e4], s3 = o3 & 255, c3 = o3 >> 8 & 255, l3 = o3 >> 16 & 255;
            h2[n4 * 480 + e4] = qi(s3 * (1 - a4) + 245 * a4 | 0, c3 * (1 - a4) + 244 * a4 | 0, l3 * (1 - a4) + 240 * a4 | 0);
          }
        }
      }
      if (!P2 && d2 !== `storm` && d2 !== `rain`) {
        let e4 = Math.floor(((0.62 - ne2 + 1.5) % 1 - 0.5) * 480 * 1.4 + 240), t3 = Math.floor(k2 - 74), ZSR = Math.ceil(14 * ZMRS) + 1;
        if (e4 > -4 - ZSR && e4 < 484 + ZSR && t3 > 6 && t3 < 270) for (let n3 = -14; n3 <= 14; n3++) for (let r3 = -ZSR; r3 <= ZSR; r3++) {
          let i3 = r3 / ZMRS * (r3 / ZMRS) + n3 * n3;
          if (i3 <= 196) {
            let a3 = e4 + r3, o3 = t3 + n3;
            if (a3 >= 0 && a3 < 480 && o3 >= 0 && o3 < 270) {
              if (i3 <= 36) h2[o3 * 480 + a3] = 4294245631;
              else {
                let e5 = Math.max(0, (1 - Math.sqrt(i3) / 14) * 0.55), t4 = h2[o3 * 480 + a3];
                h2[o3 * 480 + a3] = qi(Math.min(255, (t4 & 255) + 255 * e5 | 0), Math.min(255, (t4 >> 8 & 255) + 245 * e5 | 0), Math.min(255, (t4 >> 16 & 255) + 210 * e5 | 0));
              }
            }
          }
        }
      }
      let e3 = d2 === `storm` || d2 === `rain` ? 0 : Math.max(0, Math.min(1, (0.34 - N2.daylight) / 0.24)) * (d2 === `mist` ? 0.4 : 1);
      if (e3 > 0.02 && globalThis.zkSkies && globalThis.zkSkies.length) {
        const S22 = globalThis.zkSkies[0];
        for (let yy = 0; yy < 270; yy++) {
          if (yy >= k2) continue;
          const sy2 = Math.min(S22.h - 1, yy);
          for (let xx = 0; xx < 480; xx++) {
            const sx2 = (Math.floor(xx + ne2 * 480) % S22.w + S22.w) % S22.w;
            const p3 = S22.px[sy2 * S22.w + sx2];
            const idx = yy * 480 + xx;
            const c0 = h2[idx];
            const r0 = c0 & 255, g0 = c0 >> 8 & 255, b0 = c0 >> 16 & 255;
            const r1 = p3 & 255, g1 = p3 >> 8 & 255, b1 = p3 >> 16 & 255;
            h2[idx] = qi(Math.round(r0 + (r1 - r0) * 1), Math.round(g0 + (g1 - g0) * 1), Math.round(b0 + (b1 - b0) * 1));
          }
        }
      }
      if (e3 > 0.02) {
        let t3 = Math.max(24, k2 - 2);
        for (let n3 of this.skyStars) {
          let r3 = Math.floor(((n3.az - ne2 + 1) % 1 + 1) % 1 * 480), i3 = Math.floor(2 + n3.elev * 266);
          if (i3 >= 0 && i3 < t3 && r3 >= 0 && r3 < 480) {
            let t4 = Math.min(1, e3 * Math.max(0, 0.35 + 0.65 * Math.sin(s2 * 3 + n3.phase)) * n3.brightness * 1.35);
            for (let e4 = 0; e4 < n3.size; e4++) for (let a3 = 0; a3 < n3.size; a3++) {
              let n4 = r3 + a3, o3 = i3 + e4;
              if (n4 < 480 && o3 < 270) {
                let e5 = h2[o3 * 480 + n4], r4 = e5 & 255, i4 = e5 >> 8 & 255, a4 = e5 >> 16 & 255;
                h2[o3 * 480 + n4] = qi(Math.min(255, Math.round(r4 + (210 - r4) * t4)), Math.min(255, Math.round(i4 + (228 - i4) * t4)), Math.min(255, Math.round(a4 + (255 - a4) * t4)));
              }
            }
          }
        }
      }
      {
        const HZ = globalThis.zkHorizons;
        if (HZ && HZ.length) {
          const bn2 = globalThis.zkBiomes?.[Math.floor(C2)]?.[Math.floor(S2)];
          const hi2 = bn2 === `mountain` || bn2 === `volcanic` ? 1 : bn2 === `forest` || bn2 === `swamp` ? 2 : bn2 === `tundra` ? 3 : 0;
          const hz = globalThis;
          if (hz.zkHzIdx === void 0) hz.zkHzIdx = hi2;
          if (hi2 !== hz.zkHzCand) {
            hz.zkHzCand = hi2;
            hz.zkHzT = s2;
          }
          if (hi2 !== hz.zkHzIdx && s2 - (hz.zkHzT || 0) > 2) hz.zkHzIdx = hi2;
          const H2 = HZ[hz.zkHzIdx];
          if (H2 && H2.ready) {
            const dl = 0.55 + 0.45 * N2.daylight;
            const base = k2 + 6;
            for (let x3 = 0; x3 < 480; x3++) {
              const sxh = ((x3 + Math.floor(i2.angle * 480 / 1.3)) % H2.w + H2.w) % H2.w;
              for (let sy = 0; sy < H2.h; sy++) {
                const y3 = base - H2.h + sy;
                if (y3 < 0 || y3 >= k2) continue;
                const q2 = sy * H2.w + sxh;
                const al = H2.a[q2] / 255;
                if (al <= 0) continue;
                const idx = y3 * 480 + x3;
                const c0 = h2[idx];
                const r0 = c0 & 255, g0 = c0 >> 8 & 255, b0 = c0 >> 16 & 255;
                h2[idx] = qi(Math.round(r0 + (H2.r[q2] * dl - r0) * al), Math.round(g0 + (H2.g[q2] * dl - g0) * al), Math.round(b0 + (H2.b[q2] * dl - b0) * al));
              }
            }
          }
        }
      }
      if (P2 && d2 !== `storm` && d2 !== `rain` && globalThis.zkMoon && globalThis.zkMoon.ready) {
        const M3 = globalThis.zkMoons && globalThis.zkMoons.length ? globalThis.zkMoons[Math.floor(Date.now() / 3e5) % globalThis.zkMoons.length] : globalThis.zkMoon;
        const mx = Math.floor(((0.25 - ne2 + 1.5) % 1 - 0.5) * 480 * 1.4 + 240), my = Math.floor(k2 - 72);
        if (mx > -40 && mx < 520 && my > -40 && my < 300) {
          for (let yy = 0; yy < M3.h; yy++) for (let xx = 0; xx < M3.w; xx++) {
            const sxp = mx - (M3.w >> 1) + xx, syp = my - (M3.h >> 1) + yy;
            if (sxp < 0 || sxp >= 480 || syp < 0 || syp >= 270) continue;
            const k22 = yy * M3.w + xx;
            const al = M3.a[k22] / 255;
            if (al <= 0) continue;
            const idx = syp * 480 + sxp;
            const c0 = h2[idx];
            const r0 = c0 & 255, g0 = c0 >> 8 & 255, b0 = c0 >> 16 & 255;
            h2[idx] = qi(Math.round(r0 + (M3.r[k22] - r0) * al), Math.round(g0 + (M3.g[k22] - g0) * al), Math.round(b0 + (M3.b[k22] - b0) * al));
          }
        }
      }
      if (P2 && d2 !== `storm` && !(globalThis.zkSkies && globalThis.zkSkies.length)) {
        let e4 = Math.floor(((0.25 - ne2 + 1.5) % 1 - 0.5) * 480 * 1.4 + 240), t3 = Math.floor(k2 - 72), ZMH = Math.ceil(19 * ZMRS) + 1, ZMD = Math.ceil(14 * ZMRS) + 1, ZMS = Math.ceil(6 * ZMRS) + 1;
        if (e4 > -4 - ZMH && e4 < 484 + ZMH && t3 > 8 && t3 < 270) {
          for (let n4 = -19; n4 <= 19; n4++) for (let r4 = -ZMH; r4 <= ZMH; r4++) {
            let i3 = r4 / ZMRS * (r4 / ZMRS) + n4 * n4;
            if (i3 <= 361 && i3 > 196) {
              let a3 = e4 + r4, o3 = t3 + n4;
              if (a3 >= 0 && a3 < 480 && o3 >= 0 && o3 < 270) {
                let e5 = (1 - (Math.sqrt(i3) - 14) / 5) * 0.28, t4 = h2[o3 * 480 + a3], n5 = t4 & 255, r5 = t4 >> 8 & 255, s3 = t4 >> 16 & 255;
                h2[o3 * 480 + a3] = qi(Math.min(255, Math.round(n5 + (210 - n5) * e5)), Math.min(255, Math.round(r5 + (130 - r5) * e5)), Math.min(255, Math.round(s3 + (95 - s3) * e5)));
              }
            }
          }
          for (let n4 = -14; n4 <= 14; n4++) for (let r4 = -ZMD; r4 <= ZMD; r4++) {
            let i3 = r4 / ZMRS * (r4 / ZMRS) + n4 * n4;
            if (i3 <= 196) {
              let a3 = e4 + r4, o3 = t3 + n4;
              if (a3 >= 0 && a3 < 480 && o3 >= 0 && o3 < 270) {
                let e5 = Math.sqrt(i3) / 14, t4 = Math.max(0.45, 1 - e5 * 0.45 + r4 / (14 * ZMRS) * 0.15 - n4 / 14 * 0.1), s3 = 0.86 + Math.sin(r4 * 0.75 / ZMRS + n4 * 0.5) * 0.08 + Math.cos(r4 * 1.3 / ZMRS - n4 * 0.9) * 0.06;
                h2[o3 * 480 + a3] = qi(Math.min(255, Math.round(198 * t4 * s3)), Math.min(255, Math.round(118 * t4 * s3)), Math.min(255, Math.round(84 * t4 * s3)));
              }
            }
          }
        }
        let n3 = Math.round(e4 + 28 * ZMRS), r3 = t3 - 14;
        if (n3 > -6 - ZMS && n3 < 486 && r3 > 8 && r3 < 270) {
          for (let e5 = -6; e5 <= 6; e5++) for (let t4 = -ZMS; t4 <= ZMS; t4++) if (t4 / ZMRS * (t4 / ZMRS) + e5 * e5 <= 36) {
            let i3 = n3 + t4, a3 = r3 + e5;
            if (i3 >= 0 && i3 < 480 && a3 >= 0 && a3 < 270) {
              let e6 = 0.85 + t4 / (6 * ZMRS) * 0.2;
              h2[a3 * 480 + i3] = qi(Math.min(255, Math.round(215 * e6)), Math.min(255, Math.round(225 * e6)), Math.min(255, Math.round(240 * e6)));
            }
          }
        }
      }
      globalThis.hSnapG = h2.slice();
      for (let e4 = 0; e4 < 480; e4++) {
        let t3 = i2.angle + (2 * e4 / 480 - 1) * 0.65, n3 = Math.abs(Math.sin(t3 * 2 + 0.7)) * 28 + Math.abs(Math.sin(t3 * 5 - 1.1)) * 15 + Math.abs(Math.cos(t3 * 11 + 0.3)) * 6, r3 = Math.abs(Math.sin(t3 * 3 - 0.4)) * 18 + Math.abs(Math.cos(t3 * 7 + 1.8)) * 9, a3 = Math.abs(Math.sin(t3 * 4 + 1.3)) * 10 + Math.abs(Math.cos(t3 * 9 - 0.6)) * 4, o3 = Math.max(0, Math.floor(k2 - 8 - n3)), s3 = Math.max(0, Math.floor(k2 - 4 - r3)), c3 = Math.max(0, Math.floor(k2 - 1 - a3)), l3 = Math.min(269, k2 + 6), u3 = d2 === `snow` ? 142 : Math.round((78 + N2.daylight * 65) * 0.92), f3 = d2 === `snow` ? 148 : Math.round((88 + N2.daylight * 74) * 0.94), p3 = d2 === `snow` ? 162 : Math.round((108 + N2.daylight * 92) * 0.98), m3 = qi(u3, f3, p3), g3 = qi(Math.min(255, Math.round(u3 + 62 * Math.max(0.35, N2.ambient))), Math.min(255, Math.round(f3 + 65 * Math.max(0.35, N2.ambient))), Math.min(255, Math.round(p3 + 72 * Math.max(0.35, N2.ambient))));
        let _3 = qi(Math.round(d2 === `snow` ? 92 + N2.daylight * 44 : 58 + N2.daylight * 46), Math.round(d2 === `snow` ? 98 + N2.daylight * 46 : 68 + N2.daylight * 50), Math.round(d2 === `snow` ? 112 + N2.daylight * 52 : 82 + N2.daylight * 62));
        let v3 = qi(Math.round(42 + N2.daylight * 36), Math.round(52 + N2.daylight * 42), Math.round(60 + N2.daylight * 46));
      }
    }
    let F2 = i2.diving ? 10 : d2 === `mist` ? 20 : 36, re2 = 194.4, ie2 = i2.diving ? 1.15 : d2 === `mist` ? 1.1 : d2 === `storm` ? 0.9 : d2 === `rain` ? 0.78 : 0.52, ae2 = r2.originX ?? 0, oe2 = r2.originY ?? 0, se2 = ae2 + r2.width, I2 = oe2 + r2.height, INR = r2.interiors ? r2.interiors.map((q2) => [q2.x + 0.2, q2.x + q2.w - 0.2, q2.y + 0.2, q2.y + q2.h - 0.2]) : null;
    window.__inR ??= (q2, t3, o3) => {
      for (let i3 = 0; i3 < q2.length; i3++) {
        let b3 = q2[i3];
        if (t3 >= b3[0] && t3 <= b3[1] && o3 >= b3[2] && o3 <= b3[3]) return true;
      }
      return false;
    };
    for (let e3 = 0; e3 < 480; e3++) {
      let t3 = 2 * e3 / 480 - 1, n3 = _2 + b2 * t3, a3 = v2 + x2 * t3, o3 = Math.floor(S2), c3 = Math.floor(C2), l3 = n3 === 0 ? 1e30 : Math.abs(1 / n3), u3 = a3 === 0 ? 1e30 : Math.abs(1 / a3), f3 = 0, m3 = 0, y3 = 0, w3 = 0;
      n3 < 0 ? (f3 = -1, y3 = (S2 - o3) * l3) : (f3 = 1, y3 = (o3 + 1 - S2) * l3), a3 < 0 ? (m3 = -1, w3 = (C2 - c3) * u3) : (m3 = 1, w3 = (c3 + 1 - C2) * u3);
      let T3 = false, D3 = 0, O3 = 0, A3 = 0;
      for (; !T3 && A3 < 44 && (A3++, y3 < w3 ? (y3 += l3, o3 += f3, D3 = 0) : (w3 += u3, c3 += m3, D3 = 1), !(o3 < ae2 || c3 < oe2 || o3 >= se2 || c3 >= I2)); ) {
        let e4 = vi(r2, o3, c3);
        if (e4 !== 0) {
          let t4 = r2.openDoors[`${o3},${c3}`] ?? 0;
          (e4 === 7 || aa(e4, t4)) && (T3 = true, O3 = e4);
        }
      }
      let j3 = T3 ? D3 === 0 ? Math.max(0.12, y3 - l3) : Math.max(0.12, w3 - u3) : 999, M3 = Math.min(F2, j3 + 0.08), te3 = 269, ne3 = 0.12, L3 = S2 + n3 * ne3, ce3 = C2 + a3 * ne3, le3 = wi(r2, L3, ce3), ue2 = 270, de2 = -1, fe2 = 999, R2 = i2.diving ? 12 : N2.fogR, pe2 = i2.diving ? 58 : N2.fogG, me2 = i2.diving ? 84 : N2.fogB, he2 = 0.2;
      for (; he2 < M3 && te3 > 0; ) {
        let t4 = S2 + n3 * he2, o4 = C2 + a3 * he2;
        if (t4 < ae2 || o4 < oe2 || t4 >= se2 || o4 >= I2) break;
        let s3 = wi(r2, t4, o4), c4 = Math.floor(k2 - (s3 - ee2) * re2 / he2);
        if (!i2.diving && s3 < E2) {
          let e4 = Math.floor(k2 - (E2 - ee2) * re2 / he2);
          e4 < ue2 && (ue2 = Math.max(0, e4), fe2 = Math.min(fe2, he2)), e4 > de2 && (de2 = Math.min(269, e4));
        }
        if (c4 < te3) {
          let n4 = Math.max(0, c4), i3 = te3 - n4 + 1, a4 = xi(r2, Math.floor(t4), Math.floor(o4)), l4 = (s3 - le3) / Math.max(0.02, he2 - ne3), u4 = a4 !== `city` && a4 !== `ruins` && l4 > 0.34, f4 = p2.plainsGrass, m4 = INR ? window.__inR(INR, t4, o4) : false, _3 = a4 !== `city` && s3 >= E2 + 0.04 && (Math.abs(o4 - (32.5 + Math.sin(t4 * 0.18) * 3.8)) < 0.95 && t4 >= 45 && t4 <= 58 || Math.abs(t4 - (20.5 + Math.cos(o4 * 0.16) * 3.2)) < 0.9 && o4 >= 8 && o4 <= 20);
          m4 ? f4 = a4 === `temple` ? p2.templeMarble : p2.woodFloor : a4 === `city` ? f4 = p2.cityCobble : a4 === `temple` ? f4 = p2.templeMarble : a4 === `ruins` ? f4 = p2.ruinsStone : s3 < E2 - 0.03 ? f4 = p2.seabed : s3 < E2 + 0.05 ? f4 = p2.sandShore : a4 === `desert` ? f4 = p2.desertSand : a4 === `swamp` ? f4 = p2.swampMoss : a4 === `volcanic` ? f4 = p2.volcanicBasalt : a4 === `tundra` || a4 === `hills` && (r2.kingdomId === `wrothgar` || d2 === `snow`) && s3 >= 0.42 ? f4 = p2.snowPeak : u4 ? f4 = s3 > 1.05 ? p2.mountainGranite : p2.hillRock : s3 >= 2.15 || d2 === `snow` && !m4 && s3 >= 0.85 ? f4 = p2.snowPeak : _3 ? f4 = p2.dirtTrail : a4 === `mountain` ? f4 = p2.mountainGranite : a4 === `hills` ? f4 = p2.hillRock : a4 === `forest` && (f4 = p2.forestFloor);
          let v3 = (s3 - wi(r2, t4 + 0.35, o4 - 0.35)) * 1.15, y4 = Math.max(0.42, Math.min(1.22, N2.ambient * (0.94 + v3) - (u4 ? 0.08 : 0)));
          for (let r3 = n4; r3 <= te3; r3++) {
            let c5 = i3 <= 1 ? 0 : (r3 - n4) / (i3 - 1), l5 = t4 + (L3 - t4) * c5, d3 = o4 + (ce3 - o4) * c5, _4 = s3 + (le3 - s3) * c5, v4 = he2 + (ne3 - he2) * c5, b3 = a4 === `city` || m4 || f4 === p2.cityCobble ? 1 : 0.42, x3 = u4 ? Math.floor((l5 + d3) * 0.72 * J) & 63 : Math.floor(l5 * b3 * J) & 63, S3 = u4 ? Math.floor(_4 * 1.65 * J) & 63 : Math.floor(d3 * b3 * J) & 63, C3 = f4[S3 * J + x3], w4 = Math.min(0.92, Math.min(1, v4 / F2) ** 1.35 * ie2), T4 = 1 - w4, E3 = y4 * (a4 === `city` ? 1 : 1 + Math.sin(l5 * 0.37 + d3 * 0.23) * Math.cos(d3 * 0.31 - l5 * 0.19) * 0.095), D4 = Math.min(255, (C3 & 255) * E3), O4 = Math.min(255, (C3 >> 8 & 255) * E3), k3 = Math.min(255, (C3 >> 16 & 255) * E3);
            h2[r3 * 480 + e3] = qi(D4 * T4 + R2 * w4 | 0, O4 * T4 + pe2 * w4 | 0, k3 * T4 + me2 * w4 | 0), g2[r3 * 480 + e3] = v4;
          }
          te3 = n4 - 1;
        }
        L3 = t4, ce3 = o4, le3 = s3, ne3 = he2, he2 += 0.05 + he2 * 0.03;
      }
      if (!i2.diving && ee2 > E2 && ue2 <= de2 && ue2 < 270) {
        let t4 = Math.max(0, k2 + 1), n4 = Math.max(t4, ue2), r3 = Math.min(269, de2);
        if (n4 <= r3) for (let t5 = n4; t5 <= r3; t5++) {
          let n5 = g2[t5 * 480 + e3];
          if (n5 >= 900) continue;
          let r4 = (ee2 - E2) * re2 / Math.max(0.5, t5 - k2);
          if (n5 < r4 - 0.15) continue;
          let i3 = h2[t5 * 480 + e3], a4 = i3 & 255, o4 = i3 >> 8 & 255, c4 = i3 >> 16 & 255, l4 = Math.sin(t5 * 0.45 + e3 * 0.14 + s2 * 4.5) * 12, u4 = Math.min(0.85, Math.min(1, r4 / F2) ** 1.35 * ie2), d3 = 1 - u4, f4 = Math.min(255, Math.max(0, (a4 * 0.38 + (22 * N2.ambient + l4 * 0.35)) * d3 + R2 * u4 | 0)), p3 = Math.min(255, Math.max(0, (o4 * 0.42 + (88 * N2.ambient + l4 * 0.55)) * d3 + pe2 * u4 | 0)), m4 = Math.min(255, Math.max(0, (c4 * 0.42 + (125 * N2.ambient + l4)) * d3 + me2 * u4 | 0));
          h2[t5 * 480 + e3] = qi(f4, p3, m4), g2[t5 * 480 + e3] = Math.min(n5, r4);
        }
      }
      if (T3 && j3 < F2) {
        let t4 = bi(r2, o3, c3), i3 = O3 === 12 ? 1.28 : O3 === 7 ? 1.05 : 1.12, s3 = Math.floor(k2 - (t4 - ee2) * re2 / j3), l4 = Math.floor(k2 - (t4 + i3 - ee2) * re2 / j3), u4 = Math.max(0, l4), f4 = Math.min(te3, s3), m4 = D3 === 0 ? C2 + j3 * a3 : S2 + j3 * n3;
        if (m4 -= Math.floor(m4), O3 === 4 || O3 === 5) {
          let e4 = r2.openDoors[`${o3},${c3}`] ?? 0;
          m4 = (m4 + e4 * 0.5) % 1;
        }
        let _3 = Math.floor(m4 * J);
        D3 === 0 && n3 > 0 && (_3 = J - _3 - 1), D3 === 1 && a3 < 0 && (_3 = J - _3 - 1), _3 = Math.max(0, Math.min(63, _3));
        let bIdx = 0;
        if ((O3 === 10 || O3 === 11) && r2.interiors) {
          for (let q = 0; q < r2.interiors.length; q++) {
            let iq = r2.interiors[q];
            if (o3 >= iq.x && o3 < iq.x + iq.w && c3 >= iq.y && c3 < iq.y + iq.h) {
              bIdx = q;
              break;
            }
          }
        }
        let v3 = O3 === 10 ? p2.houseVariants[bIdx % p2.houseVariants.length] : p2.walls[O3] || p2.walls[10], y4 = Math.max(0.32, N2.ambient * (1.05 - j3 / F2 * 0.45));
        D3 === 1 && (y4 *= 0.84);
        let b3 = Math.min(0.9, Math.min(1, j3 / F2) ** 1.4 * ie2), x3 = 1 - b3;
        if (f4 >= u4) {
          let t5 = J / Math.max(1, s3 - l4), n4 = (u4 - l4) * t5;
          for (let r3 = u4; r3 <= f4; r3++) {
            let i4 = n4 & 63;
            n4 += t5;
            let a4 = v3[i4 * J + _3], o4 = a4 & 255, s4 = a4 >> 8 & 255, c4 = a4 >> 16 & 255, l5 = (O3 === 10 || O3 === 11) && o4 > 205 && s4 > 145 && P2 ? 1.1 : y4, u5 = o4 * l5 * x3 + N2.fogR * b3 | 0, d3 = s4 * l5 * x3 + N2.fogG * b3 | 0, f5 = c4 * l5 * x3 + N2.fogB * b3 | 0;
            h2[r3 * 480 + e3] = qi(Math.min(255, u5), Math.min(255, d3), Math.min(255, f5)), g2[r3 * 480 + e3] = j3;
          }
          te3 = Math.min(te3, u4 - 1);
        }
        if ((O3 === 10 || O3 === 11) && te3 > 0) {
          let r3 = 0.1, l5 = j3 - 0.18, u5 = Math.floor(k2 - (t4 + i3 - r3 - ee2) * re2 / l5), v4 = Math.min(u5 + 4, f4, s3 - 1, 269);
          if (u5 >= 0 && v4 >= u5) {
            let t5 = Math.min(0.9, Math.min(1, l5 / F2) ** 1.4 * ie2), n4 = 1 - t5, r4 = N2.ambient * 0.8;
            for (let i5 = u5; i5 <= v4; i5++) {
              let a4 = i5 === u5, o4 = (a4 ? 104 : 74) * r4 * n4 + N2.fogR * t5, s4 = (a4 ? 76 : 52) * r4 * n4 + N2.fogG * t5, c4 = (a4 ? 46 : 28) * r4 * n4 + N2.fogB * t5;
              h2[i5 * 480 + e3] = qi(Math.min(255, o4), Math.min(255, s4), Math.min(255, c4)), g2[i5 * 480 + e3] = l5;
            }
            let i4 = Math.min(v4 + 3, f4, s3 - 1, 269);
            for (let t6 = v4 + 1; t6 <= i4; t6++) {
              let n5 = t6 * 480 + e3, r5 = h2[n5], i5 = t6 === v4 + 1 ? 0.55 : 0.72, a4 = (r5 & 255) * i5 | 0, o4 = (r5 >> 8 & 255) * i5 | 0;
              h2[n5] = 255 << 24 | (r5 >> 16 & 255) * i5 << 16 | o4 << 8 | a4;
            }
          }
          let rfTint = bIdx % 4 === 1 ? [1.06, 0.85, 0.78] : bIdx % 4 === 2 ? [0.74, 0.85, 0.84] : bIdx % 4 === 3 ? [0.7, 0.7, 0.78] : [1, 1, 1];
          let y5 = Math.min(te3, u5 + 1), b4 = u5;
          for (let o4 = 0; o4 <= 13; o4++) {
            let s4 = o4 / 13, c4 = l5 + s4 * 0.94, u6 = t4 + i3 - r3 + s4 * 0.94, f5 = Math.floor(k2 - (u6 - ee2) * re2 / c4), m5 = Math.max(0, f5);
            if (m5 < y5) {
              let t5 = S2 + n3 * c4, r4 = C2 + a3 * c4, i4 = t5 * J & 63, l6 = r4 * J & 63, u7 = o4 >= 12, _4 = d2 === `snow` ? p2.snowRoof : p2.roofTile, v5 = u7 ? d2 === `snow` ? qi(236, 240, 248) : qi(176, 146, 116) : _4[l6 * J + i4], x4 = Math.min(0.9, Math.min(1, c4 / F2) ** 1.4 * ie2), w4 = 1 - x4, T4 = N2.ambient * (o4 === 0 ? 0.68 : 0.92 - s4 * 0.1), rt0 = d2 === `snow` || u7 ? 1 : rfTint[0], rt1 = d2 === `snow` || u7 ? 1 : rfTint[1], rt2 = d2 === `snow` || u7 ? 1 : rfTint[2], E3 = (v5 & 255) * T4 * rt0 * w4 + N2.fogR * x4 | 0, D4 = (v5 >> 8 & 255) * T4 * rt1 * w4 + N2.fogG * x4 | 0, O4 = (v5 >> 16 & 255) * T4 * rt2 * w4 + N2.fogB * x4 | 0, k3 = qi(Math.min(255, E3), Math.min(255, D4), Math.min(255, O4));
              for (let t6 = m5; t6 < y5; t6++) h2[t6 * 480 + e3] = k3, g2[t6 * 480 + e3] = c4;
              y5 = m5, b4 = f5;
            }
          }
          if ((O3 === 10 || O3 === 11) && Y(o3, c3, 977) < 0.3 && m4 >= 0.3 && m4 <= 0.68 && b4 > 0) {
            let n4 = j3 + 0.76 + 0.14, r4 = t4 + i3 + 0.84 - 0.06 + 0.5, a4 = Math.floor(k2 - (r4 - ee2) * re2 / n4), o4 = Math.min(b4 + 3, te3 + 1);
            if (a4 < o4 && a4 < 270) {
              let t5 = p2.walls[1], r5 = J / Math.max(1, o4 - a4), i4 = Math.min(0.9, Math.min(1, n4 / F2) ** 1.4 * ie2), s4 = 1 - i4, c4 = N2.ambient * 0.92, l6 = 0;
              for (let u6 = Math.max(0, a4); u6 < o4; u6++) {
                let o5 = l6 & 63;
                l6 += r5;
                let d3 = t5[o5 * J + _3], f5 = u6 <= a4 + 2 ? 0.55 : 0.82, p3 = (d3 & 255) * f5 * c4 * s4 + N2.fogR * i4 | 0, m5 = (d3 >> 8 & 255) * f5 * c4 * s4 + N2.fogG * i4 | 0, v5 = (d3 >> 16 & 255) * f5 * c4 * s4 + N2.fogB * i4 | 0;
                h2[u6 * 480 + e3] = qi(Math.min(255, p3), Math.min(255, m5), Math.min(255, v5)), g2[u6 * 480 + e3] = n4;
              }
              te3 = Math.min(te3, Math.max(0, a4 - 1));
            }
          }
        }
      }
      if (INR && !i2.diving) {
        let cz = (bi(r2, Math.floor(S2), Math.floor(C2)) || 0.62) + 1.12, dz = cz - ee2;
        if (dz > 0.05) {
          let cLim = Math.min(k2 - 1, te3);
          for (let r3 = 0; r3 <= cLim; r3++) {
            let dC = dz * re2 / Math.max(0.5, k2 - r3);
            if (dC <= 0.14 || dC >= F2 || dC >= g2[r3 * 480 + e3]) continue;
            let cx = S2 + n3 * dC, cy = C2 + a3 * dC;
            if (!window.__inR(INR, cx, cy)) continue;
            let tx = Math.floor(cx * J) & 63, ty = Math.floor(cy * J) & 63, col = p2.woodFloor[ty * J + tx], beam = (ty % 16 < 3 ? 0.58 : 0.72) * Math.max(0.45, N2.ambient * 0.9), fg = Math.min(0.85, Math.min(1, dC / F2) ** 1.35 * ie2), fgI = 1 - fg;
            h2[r3 * 480 + e3] = qi(Math.min(255, (col & 255) * beam * fgI + N2.fogR * fg | 0), Math.min(255, (col >> 8 & 255) * beam * fgI + N2.fogG * fg | 0), Math.min(255, (col >> 16 & 255) * beam * fgI + N2.fogB * fg | 0)), g2[r3 * 480 + e3] = dC;
          }
        }
      }
      this.zBuffer[e3] = Math.min(j3, F2);
    }
    {
      const lim2 = Math.min(269, k2);
      for (let yy2 = 0; yy2 < lim2; yy2++) for (let xx2 = 0; xx2 < 480; xx2++) {
        const q2 = yy2 * 480 + xx2;
        const dd2 = g2[q2];
        if (dd2 > 16 && dd2 < 998) h2[q2] = globalThis.hSnapG[q2];
      }
    }
    try {
      let d3 = document, h3 = d3.getElementById(`fp-view`);
      if (!h3) {
        h3 = d3.createElement(`img`);
        h3.id = `fp-view`;
        h3.style.cssText = `position:fixed;pointer-events:none;z-index:5;image-rendering:pixelated`;
        d3.body.appendChild(h3);
      }
      if (!window.__fpTimer) window.__fpTimer = setInterval(() => {
        let e3 = document.getElementById(`fp-view`);
        if (e3 && Date.now() - (+e3.getAttribute(`data-t`) || 0) > 400) e3.style.display = `none`;
      }, 200);
      h3.setAttribute(`data-t`, String(Date.now()));
      let atk = /ATTACK/.test(i2.anim), walk = /WALK|RUN/.test(i2.anim), want = !i2.weaponDrawn ? `./assets/fp_hand_c118.png` : atk ? `./assets/fp_swing_c118${Math.floor((i2.animTimer || 0) * 6) % 2}.png` : `./assets/fp_staff_c118.png`;
      if (h3.getAttribute(`data-s`) !== want) {
        h3.src = want;
        h3.setAttribute(`data-s`, want);
      }
      if (atk) {
        h3.style.left = `50%`;
        h3.style.right = `auto`;
        h3.style.bottom = `6vh`;
        h3.style.height = `56vh`;
        h3.style.transform = `translateX(-50%)`;
      } else {
        h3.style.left = `auto`;
        h3.style.right = i2.weaponDrawn ? `0` : `17vw`;
        h3.style.bottom = `17vh`;
        h3.style.height = `40vh`;
        h3.style.transform = walk ? `translateY(${Math.round(Math.abs(Math.sin((i2.animTimer || 0) * 9)) * -10)}px)` : ``;
      }
      h3.style.display = i2.cameraMode === `first` ? `block` : `none`;
    } catch (_e2) {
    }
    this.offCtx.putImageData(this.imgData, 0, 0);
    let L2 = [], ce2 = F2 * F2;
    T2 && L2.push({ x: i2.x, y: i2.y, z: i2.z + i2.jumpZ * 0.45, distSq: (i2.x - S2) ** 2 + (i2.y - C2) ** 2, kind: `player`, scale: 0.92, data: i2 });
    for (let e3 of r2.npcs) {
      if (e3.dead && e3.animTimer > 2.5) continue;
      let t3 = e3.x - S2, n3 = e3.y - C2, i3 = t3 * t3 + n3 * n3;
      i3 > ce2 || L2.push({ x: e3.x, y: e3.y, z: wi(r2, e3.x, e3.y), distSq: i3, kind: `npc`, scale: e3.appearance?.scale ?? 0.92, data: e3 });
    }
    for (let e3 of r2.enemies) {
      let t3 = e3.x - S2, n3 = e3.y - C2, i3 = t3 * t3 + n3 * n3;
      if (e3.archetype === `dragon` && i3 > 100) continue;
      i3 > ce2 || L2.push({ x: e3.x, y: e3.y, z: wi(r2, e3.x, e3.y), distSq: e3.archetype === `dragon` ? 0.05 : i3, kind: `enemy`, scale: e3.archetype === `dragon` ? 3.6 : e3.isBoss ? 1.45 : 1.25, data: e3 });
    }
    if (r2.trees) for (let e3 of r2.trees) {
      let t3 = e3.x - S2, n3 = e3.y - C2, i3 = t3 * t3 + n3 * n3;
      i3 > ce2 || globalThis.zkBiomes?.[Math.floor(e3.y)]?.[Math.floor(e3.x)] === `desert` || globalThis.zkBiomes?.[Math.floor(e3.y)]?.[Math.floor(e3.x)] === `tundra` && e3.kind !== `snow_pine` || L2.push({ x: e3.x, y: e3.y, z: Math.min(wi(r2, e3.x, e3.y), wi(r2, Math.floor(e3.x) + 1, Math.floor(e3.y)), wi(r2, Math.floor(e3.x), Math.floor(e3.y) + 1), wi(r2, Math.floor(e3.x) + 1, Math.floor(e3.y) + 1)), distSq: i3, kind: `tree`, scale: e3.scale * 1.95, data: e3 });
    }
    if (r2.worldProps) for (let e3 of r2.worldProps) {
      let t3 = e3.x - S2, n3 = e3.y - C2, i3 = t3 * t3 + n3 * n3;
      i3 > (e3.kind === `tall_grass` || e3.kind === `purple_flowers` || e3.kind === `yellow_flowers` ? 240 : ce2) || L2.push({ x: e3.x, y: e3.y, z: wi(r2, e3.x, e3.y), distSq: i3, kind: `worldProp`, scale: e3.scale, data: e3 });
    }
    for (let e3 of []) {
      let t3 = e3.x - S2, n3 = e3.y - C2, i3 = t3 * t3 + n3 * n3;
      i3 > ce2 || L2.push({ x: e3.x, y: e3.y, z: wi(r2, e3.x, e3.y), distSq: i3, kind: `worldProp`, scale: 1.3, data: e3 });
    }
    if (r2.animals) for (let e3 of r2.animals) {
      let t3 = e3.x - S2, n3 = e3.y - C2, i3 = t3 * t3 + n3 * n3;
      if (i3 > ce2) continue;
      let a3 = e3.kind === `deer` ? 0.78 : e3.kind === `rabbit` ? 0.34 : e3.kind === `boar` ? 0.56 : 0.62;
      L2.push({ x: e3.x, y: e3.y, z: wi(r2, e3.x, e3.y), distSq: i3, kind: `animal`, scale: a3, data: e3 });
    }
    if (r2.harvestNodes) for (let e3 of r2.harvestNodes) {
      if (e3.collected) continue;
      let t3 = e3.x - S2, n3 = e3.y - C2, i3 = t3 * t3 + n3 * n3;
      i3 > ce2 || L2.push({ x: e3.x, y: e3.y, z: wi(r2, e3.x, e3.y), distSq: i3, kind: `harvest`, scale: e3.kind === `ore` ? 0.55 : 0.48, data: e3 });
    }
    if (r2.craftingStations) for (let e3 of r2.craftingStations) {
      let t3 = e3.x - S2, n3 = e3.y - C2, i3 = t3 * t3 + n3 * n3;
      i3 > ce2 || L2.push({ x: e3.x, y: e3.y, z: wi(r2, e3.x, e3.y), distSq: i3, kind: `station`, scale: 0.78, data: e3 });
    }
    for (let e3 of r2.chests) {
      let t3 = e3.x - S2, n3 = e3.y - C2, i3 = t3 * t3 + n3 * n3;
      i3 > ce2 || L2.push({ x: e3.x, y: e3.y, z: wi(r2, e3.x, e3.y), distSq: i3, kind: `chest`, scale: 0.45, data: e3 });
    }
    for (let e3 of r2.shrines) {
      let t3 = e3.x - S2, n3 = e3.y - C2, i3 = t3 * t3 + n3 * n3;
      i3 > ce2 || L2.push({ x: e3.x, y: e3.y, z: wi(r2, e3.x, e3.y), distSq: i3, kind: `shrine`, scale: 1.85, data: e3 });
    }
    for (let e3 of r2.torches) {
      let t3 = e3.x - S2, n3 = e3.y - C2, i3 = t3 * t3 + n3 * n3;
      i3 > ce2 || L2.push({ x: e3.x, y: e3.y, z: wi(r2, e3.x, e3.y), distSq: i3, kind: `torch`, scale: 0.45, data: e3 });
    }
    for (let e3 of o2) {
      let t3 = e3.x - S2, n3 = e3.y - C2;
      L2.push({ x: e3.x, y: e3.y, z: wi(r2, e3.x, e3.y) + 0.45, distSq: t3 * t3 + n3 * n3, kind: `projectile`, scale: 0.38, data: e3 });
    }
    for (let e3 of f2) {
      let t3 = e3.x - S2, n3 = e3.y - C2;
      L2.push({ x: e3.x, y: e3.y, z: wi(r2, e3.x, e3.y) + e3.zOffset, distSq: t3 * t3 + n3 * n3, kind: `vfx`, scale: e3.scale, data: e3 });
    }
    L2.sort((e3, t3) => t3.distSq - e3.distSq);
    let le2 = 1 / (b2 * v2 - _2 * x2);
    for (let e3 of L2) {
      if (e3.distSq < 0.04) continue;
      let t3 = e3.x - S2, n3 = e3.y - C2, r3 = le2 * (v2 * t3 - _2 * n3), o3 = le2 * (-x2 * t3 + b2 * n3);
      if (o3 <= 0.16 || o3 > F2) continue;
      let c3 = Math.floor(240 * (1 + r3 / o3)), u3 = Math.floor(k2 - (e3.z - ee2) * re2 / o3), f3 = Math.abs(Math.floor(re2 / o3)), p3 = Math.floor(f3 * e3.scale);
      if (e3.kind === `player`) this.drawThirdPersonPlayer(i2, c3, u3, re2, o3, e3.scale, l2, (e4, t4) => o3 - 0.12 >= g2[t4 * 480 + e4]);
      else if (e3.kind === `npc` || e3.kind === `enemy`) {
        if (!a2 || !a2.ready) continue;
        let t4 = e3.data, n4 = t4.hp <= 0 || t4.state === `DEAD` || !!t4.dead;
        if (n4 && o3 < 0.45) continue;
        let r4 = t4.animTime ?? t4.animTimer ?? s2, i3 = t4.spriteKind || `warrior`, l3 = n4 ? `DIE` : t4.anim, d3 = false, vView = `front`;
        if (!n4) {
          let n5 = e3.x - S2, r5 = e3.y - C2, i4 = Math.max(0.01, Math.hypot(n5, r5)), a3 = n5 / i4, o4 = r5 / i4, s3 = t4.facingAngle ?? t4.patrolAngle ?? 0, c4 = Math.cos(s3), u4 = Math.sin(s3), f5 = c4 * a3 + u4 * o4, p5 = a3 * u4 - o4 * c4;
          if (e3.kind === `enemy` && t4.archetype === `dragon`) {
            l3 === `FLY` ? (f5 < -0.42 ? l3 = `FLY_FORWARD` : f5 > 0.42 ? l3 = `FLY_BACK` : d3 = p5 > 0)
              : l3 === `ATTACK_SWORD` || l3 === `ATTACK_OVERHEAD` || l3 === `ATTACK_BOW` || l3 === `CAST` ? (f5 < -0.42 ? l3 = `ATTACK_FORWARD` : f5 > 0.42 ? l3 = `ATTACK_BACK` : d3 = p5 > 0)
              : l3 === `IDLE` ? (f5 < -0.42 ? l3 = `IDLE` : f5 > 0.42 ? l3 = `IDLE_BACK` : (l3 = `IDLE_SIDE`, d3 = p5 > 0))
              : l3 === `WALK` || l3 === `RUN` || l3 === `WALK_FORWARD` || l3 === `WALK_BACK` ? (f5 < -0.42 ? l3 = `WALK_FORWARD` : f5 > 0.42 ? l3 = `WALK_BACK` : (l3 = `WALK`, d3 = p5 > 0))
              : d3 = p5 > 0;
          } else if (e3.kind === `enemy`) {
            l3 === `WALK` || l3 === `RUN` || l3 === `WALK_FORWARD` || l3 === `WALK_BACK` ? (f5 < -0.42 ? l3 = `WALK_FORWARD` : f5 > 0.42 ? l3 = `WALK_BACK` : (l3 = `WALK`, d3 = p5 < 0))
              : l3 === `IDLE` ? (f5 > 0.42 ? l3 = `IDLE_BACK` : f5 >= -0.42 && (l3 = `IDLE_SIDE`, d3 = p5 < 0))
              : d3 = p5 < 0;
          } else if (t4.playerLook) {
            f5 > 0.42 ? vView = `back` : f5 < -0.42 ? vView = `front` : (vView = `side`, d3 = p5 < 0);
            if (l3 === `WALK` || l3 === `FLY` || l3 === `RUN` || l3 === `WALK_FORWARD` || l3 === `WALK_BACK`) l3 = vView === `front` ? `WALK_FORWARD` : vView === `back` ? `WALK_BACK` : `WALK`;
          } else if (l3 === `WALK` || l3 === `FLY` || l3 === `RUN` || l3 === `WALK_FORWARD` || l3 === `WALK_BACK`) {
            f5 < -0.42 ? l3 = `WALK_FORWARD` : f5 > 0.42 ? l3 = `WALK_BACK` : (l3 = `WALK`, d3 = p5 < 0);
          }
        }
        let { canvas: f4, frame: p4, flipX: m3 } = (e3.kind === `enemy` ? rr(t4.archetype, l3, r4, d3) : null) ?? (t4.playerLook ? Nn(t4.playerLook, l3, r4, vView, d3) : l3 === `WALK_BACK` && !n4 && Sr[i3] ? Fn(i3, t4.palette, l3, r4) : Nr(a2, i3, t4.palette, l3, r4, d3)), h3 = n4 ? Math.max(1.15, o3) : o3, _3 = n4 && t4.archetype !== `dragon` ? 0.68 : e3.scale, v3 = re2 / h3 * _3 / 128, y3 = Math.max(3, Math.floor(p4.h * v3)), b3 = Math.max(3, Math.floor(p4.w * v3)), x3 = u3 - Math.floor(p4.baselineOffset * v3) - y3, w3 = Math.floor(c3 - b3 / 2), T3 = w3 + b3;
        if (T3 < 0 || w3 >= 480) continue;
        let E3 = Math.max(0, Math.min(269, Math.floor(x3 + y3 * 0.55)));
        this.offCtx.save(), this.offCtx.imageSmoothingEnabled = false, this.offCtx.globalAlpha = 1;
        let D3 = Math.max(0, w3), O3 = Math.min(479, T3);
        for (let e4 = D3; e4 < O3; e4++) {
          if (o3 >= g2[E3 * 480 + e4]) continue;
          let t5 = (e4 - w3) / b3, n5 = m3 ? 1 - t5 : t5, r5 = p4.x + Math.min(p4.w - 1, Math.max(0, Math.floor(n5 * p4.w))), zz = 1;
          while (e4 + zz < O3 && o3 < g2[E3 * 480 + e4 + zz]) {
            let t22 = (e4 + zz - w3) / b3, n22 = m3 ? 1 - t22 : t22;
            if (p4.x + Math.min(p4.w - 1, Math.max(0, Math.floor(n22 * p4.w))) !== r5) break;
            zz++;
          }
          this.offCtx.drawImage(f4, r5, p4.y, 1, p4.h, e4, x3, zz, y3);
          e4 += zz - 1;
        }
        if (this.offCtx.restore(), !n4 && o3 < 5.5 && c3 >= 0 && c3 < 480 && o3 < g2[E3 * 480 + c3]) {
          let n5 = Math.min(48, Math.max(22, b3)), r5 = Math.floor(c3 - n5 / 2), i4 = Math.max(6, x3 - 7);
          e3.kind === `enemy` ? (this.offCtx.fillStyle = `rgba(14, 10, 8, 0.78)`, this.offCtx.fillRect(r5 - 1, i4 - 1, n5 + 2, 4), this.offCtx.fillStyle = t4.isBoss ? `#e8b968` : `#c43e33`, this.offCtx.fillRect(r5, i4, Math.floor(n5 * Math.max(0, t4.hp / t4.maxHp)), 2)) : e3.kind === `npc` && (this.offCtx.fillStyle = `rgba(232, 185, 104, 0.85)`, this.offCtx.fillRect(c3 - 1, i4, 3, 3));
        }
      } else if (e3.kind === `tree`) {
        let t4 = e3.data, n4 = Hi(), r4 = globalThis.zkTT && globalThis.zkTT.length && Math.abs(Math.floor(e3.x * 31 + e3.y * 17)) % 5 === 0 && !((globalThis.zkElev?.[Math.floor(e3.y)]?.[Math.floor(e3.x)] ?? 0) > 0.74) ? globalThis.zkTT[((Math.floor(e3.x * 7) + Math.floor(e3.y * 13)) % globalThis.zkTT.length + globalThis.zkTT.length) % globalThis.zkTT.length] : t4.kind === `pine` || t4.kind === `tall_pine` ? n4?.ready ? n4.props.pineTree : t4.kind === `tall_pine` ? m2.tallPine : m2.pine : t4.kind === `snow_pine` ? n4?.ready ? n4.props.snowPineTree : m2.snowPine : t4.kind === `cypress` ? n4?.ready ? n4.props.slenderTree : m2.cypress : t4.kind === `autumn_oak` ? n4?.ready ? n4.props.oakTree : m2.autumnOak : t4.kind === `gnarled` ? n4?.ready ? n4.props.deadTree : m2.gnarledTree : t4.kind === `palm` ? m2.palm : n4?.ready ? n4.props.oakTree : m2.oak, i3 = Math.max(8, p3), a3 = Math.max(6, Math.floor(r4.width / r4.height * i3)), s3 = Math.floor(c3 - a3 / 2), l3 = u3 - i3, d3 = s3 + a3;
        if (d3 < -10 || s3 >= 490) continue;
        this.offCtx.save(), this.offCtx.imageSmoothingEnabled = false, this.offCtx.globalAlpha = 1;
        let f4 = Math.max(0, Math.min(269, Math.floor(l3 + i3 * 0.6))), h3 = Math.max(0, s3), _3 = Math.min(479, d3);
        for (let e4 = h3; e4 < _3; e4++) {
          if (o3 >= g2[f4 * 480 + e4]) continue;
          let t5 = (e4 - s3) / a3, n5 = Math.min(r4.width - 1, Math.max(0, Math.floor(t5 * r4.width))), zz = 1;
          while (e4 + zz < _3 && o3 < g2[f4 * 480 + e4 + zz]) {
            let t22 = (e4 + zz - s3) / a3;
            if (Math.min(r4.width - 1, Math.max(0, Math.floor(t22 * r4.width))) !== n5) break;
            zz++;
          }
          this.offCtx.drawImage(r4, n5, 0, 1, r4.height, e4, l3, zz, i3);
          e4 += zz - 1;
        }
        this.offCtx.restore();
      } else if (e3.kind === `worldProp`) {
        let t4 = e3.data, n4 = Hi(), r4 = m2.bush;
        t4.kind === `tall_grass` ? r4 = n4?.ready ? t4.variant === 0 ? n4.props.tallGrass : n4.props.fern : t4.variant === 0 ? m2.tallGrass0 : m2.tallGrass1 : t4.kind === `zk_house` ? r4 = globalThis.zkHouses && globalThis.zkHouses.length ? globalThis.zkHouses[t4.variant] : m2.rock0 : t4.kind === `rock` ? r4 = globalThis.zkRT && globalThis.zkRT.length && zkRockHash(e3.x, e3.y) % 5 === 0 && globalThis.zkBiomes?.[Math.floor(e3.y)]?.[Math.floor(e3.x)] !== `forest` ? globalThis.zkRT[zkRockHash(e3.x * 3.7 + 1.3, e3.y * 2.9 + 0.7) % globalThis.zkRT.length] : n4?.ready ? n4.props.mossyBoulders : t4.variant === 0 ? m2.rock0 : m2.rock1 : t4.kind === `stump` ? r4 = n4?.ready ? n4.props.stump : m2.stump : t4.kind === `giant_mushroom` ? r4 = n4?.ready ? n4.props.purpleMushroom : m2.giantMushroom : t4.kind === `purple_flowers` ? r4 = n4?.ready ? n4.props.purpleFlowerBush : m2.purpleFlowers : t4.kind === `yellow_flowers` ? r4 = n4?.ready ? n4.props.bush : m2.yellowFlowers : t4.kind === `fence` ? r4 = n4?.ready ? n4.props.fence : m2.fence : t4.kind === `lamp_post` ? r4 = n4?.ready ? n4.props.lanternPost : m2.lampPost : t4.kind === `spire_rock` ? r4 = m2.spireRock : t4.kind === `ruin_pillar` ? r4 = n4?.ready ? n4.props.ruinPillar : m2.spireRock : t4.kind === `ruin_arch` ? r4 = n4?.ready ? n4.props.ruinArch : m2.spireRock : t4.kind === `ruin_broken_arch` ? r4 = n4?.ready ? n4.props.ruinBrokenArch : m2.spireRock : t4.kind === `tavern_table` && (r4 = n4?.ready ? n4.props.crate : m2.tavernTable);
        let zkK = t4.kind === `rock` && globalThis.zkRT && globalThis.zkRT.includes(r4) ? 0.6 : 1, i3 = Math.max(4, p3 * zkK), a3 = Math.max(4, Math.floor(r4.width / r4.height * i3)), l3 = Math.floor(c3 - a3 / 2), f4 = u3 - i3, h3 = l3 + a3;
        if (h3 < -10 || l3 >= 490) continue;
        if (this.offCtx.save(), this.offCtx.imageSmoothingEnabled = false, this.offCtx.globalAlpha = 1, t4.kind === `tall_grass` || t4.kind === `purple_flowers` || t4.kind === `yellow_flowers` || t4.kind === `bush`) {
          let e4 = s2 * (t4.kind === `tall_grass` ? 4.2 : t4.kind === `purple_flowers` ? 3.3 : 2.5) + t4.x * 2.2 + t4.y * 1.7, n5 = (t4.kind === `tall_grass` ? 3.6 : 2.2) * Math.min(1.4, Math.max(0.5, a3 / 16)), c4 = Math.ceil(i3 / 5);
          for (let t5 = 0; t5 < 5; t5++) {
            let s3 = (1 - t5 / 5) ** 1.5, u4 = 0, d3 = f4 + t5 * c4, p4 = Math.min(c4, i3 - t5 * c4);
            if (p4 <= 0) break;
            let m3 = l3 + u4, h4 = m3 + a3, _3 = Math.max(0, m3), v3 = Math.min(479, h4), y3 = Math.floor(t5 / 5 * r4.height), b3 = Math.max(1, Math.floor(p4 / i3 * r4.height)), x3 = Math.max(0, Math.min(269, d3 + Math.floor(p4 * 0.5)));
            for (let e5 = _3; e5 < v3; e5++) {
              if (o3 >= g2[x3 * 480 + e5]) continue;
              let t6 = (e5 - m3) / a3, n6 = Math.min(r4.width - 1, Math.max(0, Math.floor(t6 * r4.width))), zz = 1;
              while (e5 + zz < v3 && o3 < g2[x3 * 480 + e5 + zz]) {
                let t22 = (e5 + zz - m3) / a3;
                if (Math.min(r4.width - 1, Math.max(0, Math.floor(t22 * r4.width))) !== n6) break;
                zz++;
              }
              this.offCtx.drawImage(r4, n6, y3, 1, b3, e5, d3, zz, p4);
              e5 += zz - 1;
            }
          }
        } else {
          let e4 = Math.max(0, Math.min(269, Math.floor(f4 + i3 * 0.65))), t5 = Math.max(0, l3), n5 = Math.min(479, h3);
          for (let s3 = t5; s3 < n5; s3++) {
            if (o3 >= g2[e4 * 480 + s3]) continue;
            let t6 = (s3 - l3) / a3, n6 = Math.min(r4.width - 1, Math.max(0, Math.floor(t6 * r4.width))), zz = 1;
            while (s3 + zz < n6 && o3 < g2[e4 * 480 + s3 + zz]) {
              let t22 = (s3 + zz - l3) / a3;
              if (Math.min(r4.width - 1, Math.max(0, Math.floor(t22 * r4.width))) !== n6) break;
              zz++;
            }
            this.offCtx.drawImage(r4, n6, 0, 1, r4.height, s3, f4, zz, i3);
            s3 += zz - 1;
          }
        }
        if (t4.kind === `lamp_post` && c3 >= 0 && c3 < 480 && o3 < g2[Math.max(0, Math.min(269, Math.floor(f4 + i3 * 0.65))) * 480 + c3]) {
          let e4 = P2 || d2 === `snow` || d2 === `mist` ? 0.42 : 0.16, t5 = Math.max(4, Math.floor(a3 * 1.15)), n5 = f4 + Math.floor(i3 * 0.14);
          this.offCtx.fillStyle = `rgba(255, 198, 92, ${e4})`, this.offCtx.beginPath(), this.offCtx.arc(c3, n5, t5, 0, Math.PI * 2), this.offCtx.fill();
        }
        this.offCtx.restore();
      } else if (e3.kind === `animal`) {
        let t4 = e3.data;
        if (t4.dead && o3 < 0.45) continue;
        let n4 = nr(t4.kind) || m2.animals[t4.kind], r4 = !t4.dead && t4.aggressive && (t4.attackCooldown > 0.35 || Math.floor(t4.animTime * 4) % 3 == 1), i3 = t4.isMoving ? Math.floor(t4.animTime * 6) % 2 : 0, a3 = t4.dead ? n4.dead : r4 && n4.fAttack ? n4.fAttack : i3 === 0 ? n4.f0 : n4.f1, s3 = t4.dead ? Math.max(1, o3) : o3, l3 = t4.dead ? e3.scale * 0.65 : e3.scale, d3 = Math.max(4, Math.floor(Math.abs(re2 / s3) * l3)), f4 = Math.max(4, Math.floor(a3.width / a3.height * d3)), p4 = Math.floor(c3 - f4 / 2), h3 = u3 - d3, y3 = p4 + f4;
        if (y3 < 0 || p4 >= 480) continue;
        let b3 = Math.cos(t4.angle) * -v2 + Math.sin(t4.angle) * _2 < 0, x3 = Math.max(0, Math.min(269, Math.floor(h3 + d3 * 0.6)));
        this.offCtx.save(), this.offCtx.imageSmoothingEnabled = false, this.offCtx.globalAlpha = 1;
        let S3 = Math.max(0, p4), C3 = Math.min(479, y3);
        for (let e4 = S3; e4 < C3; e4++) {
          if (o3 >= g2[x3 * 480 + e4]) continue;
          let t5 = (e4 - p4) / f4, n5 = b3 ? 1 - t5 : t5, r5 = Math.min(a3.width - 1, Math.max(0, Math.floor(n5 * a3.width))), zz = 1;
          while (e4 + zz < C3 && o3 < g2[x3 * 480 + e4 + zz]) {
            let t22 = (e4 + zz - p4) / f4, n22 = b3 ? 1 - t22 : t22;
            if (Math.min(a3.width - 1, Math.max(0, Math.floor(n22 * a3.width))) !== r5) break;
            zz++;
          }
          this.offCtx.drawImage(a3, r5, 0, 1, a3.height, e4, h3, zz, d3);
          e4 += zz - 1;
        }
        if (this.offCtx.restore(), !t4.dead && (t4.hp < t4.maxHp || t4.aggressive) && o3 < 5.2 && c3 >= 0 && c3 < 480 && o3 < g2[x3 * 480 + c3]) {
          let e4 = Math.min(36, Math.max(16, f4)), n5 = Math.floor(c3 - e4 / 2), r5 = Math.max(6, h3 - 6);
          this.offCtx.fillStyle = `rgba(14, 10, 8, 0.72)`, this.offCtx.fillRect(n5 - 1, r5 - 1, e4 + 2, 4), this.offCtx.fillStyle = t4.aggressive ? `#d47938` : `#70b85a`, this.offCtx.fillRect(n5, r5, Math.floor(e4 * Math.max(0, t4.hp / t4.maxHp)), 2);
        }
      } else if (e3.kind === `harvest` || e3.kind === `station`) {
        let t4 = m2.herb;
        if (e3.kind === `harvest`) {
          let n5 = e3.data;
          t4 = n5.kind === `mushroom` ? m2.mushroom : n5.kind === `ore` ? m2.ore : n5.kind === `pearl` ? m2.pearl : n5.reagentName === `Flor de Luar` ? m2.herbMoon : n5.reagentName === `L\xEDrio Dourado` ? m2.herbLily : m2.herb;
        } else t4 = e3.data.kind === `forge` ? m2.forge : m2.alchemy;
        let n4 = Math.max(5, p3), r4 = Math.max(5, Math.floor(t4.width / t4.height * n4)), i3 = Math.floor(c3 - r4 / 2), a3 = u3 - n4, s3 = Math.max(0, Math.min(269, Math.floor(a3 + n4 * 0.5)));
        c3 >= 0 && c3 < 480 && o3 < g2[s3 * 480 + c3] && (this.offCtx.save(), this.offCtx.imageSmoothingEnabled = false, this.offCtx.drawImage(t4, i3, a3, r4, n4), this.offCtx.restore());
      } else if (e3.kind === `chest`) {
        let t4 = e3.data, n4 = Hi(), r4 = Math.max(8, Math.floor(p3 * 1.05)), i3 = Math.max(8, p3), a3 = Math.floor(c3 - r4 / 2), s3 = u3 - i3, l3 = Math.max(0, Math.min(269, Math.floor(s3 + i3 * 0.5)));
        if (c3 >= 0 && c3 < 480 && o3 < g2[l3 * 480 + c3]) {
          if (n4?.ready) {
            let e4 = t4.opened ? n4.props.chestOpen : n4.props.chest;
            this.offCtx.drawImage(e4, a3, s3, r4, i3);
          } else this.offCtx.fillStyle = t4.opened ? `#423020` : `#6e4926`, this.offCtx.fillRect(a3, s3, r4, i3), this.offCtx.strokeStyle = t4.locked ? `#d4a359` : `#261a10`, this.offCtx.lineWidth = 1, this.offCtx.strokeRect(a3, s3, r4, i3);
        }
      } else if (e3.kind === `shrine`) {
        let t4 = e3.data, n4 = Hi(), r4 = f3 * 1.85;
        if (n4?.ready) {
          let e4 = t4.corrupted ? n4.props.smallObelisk : n4.props.obelisk, i3 = Math.max(24, Math.floor(r4)), a3 = Math.max(16, Math.floor(e4.width / e4.height * i3)), s3 = Math.floor(c3 - a3 / 2), l3 = u3 - i3, d3 = Math.max(0, Math.min(269, Math.floor(l3 + i3 * 0.65))), f4 = Math.max(0, s3), p4 = Math.min(479, s3 + a3);
          for (let t5 = f4; t5 < p4; t5++) {
            if (o3 >= g2[d3 * 480 + t5]) continue;
            let n5 = (t5 - s3) / a3, r5 = Math.min(e4.width - 1, Math.max(0, Math.floor(n5 * e4.width))), zz = 1;
            while (t5 + zz < p4 && o3 < g2[d3 * 480 + t5 + zz]) {
              let n22 = (t5 + zz - s3) / a3;
              if (Math.min(e4.width - 1, Math.max(0, Math.floor(n22 * e4.width))) !== r5) break;
              zz++;
            }
            this.offCtx.drawImage(e4, r5, 0, 1, e4.height, t5, l3, zz, i3);
            t5 += zz - 1;
          }
        } else {
          let e4 = Math.max(16, Math.floor(r4 * 0.65)), n5 = Math.max(24, Math.floor(r4)), i3 = Math.floor(c3 - e4 / 2), a3 = u3 - n5, s3 = Math.max(0, Math.min(269, Math.floor(a3 + n5 * 0.5)));
          c3 >= 0 && c3 < 480 && o3 < g2[s3 * 480 + c3] && (this.offCtx.fillStyle = `#5c5852`, this.offCtx.fillRect(i3, a3, e4, n5), this.offCtx.fillStyle = t4.corrupted ? `#a83636` : t4.used ? `#6e6a64` : `#5ca3d6`, this.offCtx.fillRect(i3 + Math.floor(e4 * 0.22), a3 + Math.floor(n5 * 0.18), Math.max(2, Math.floor(e4 * 0.56)), Math.max(2, Math.floor(n5 * 0.28))));
        }
      } else if (e3.kind === `torch`) {
        let t4 = e3.data, n4 = Math.floor(u3 - f3 * 0.58);
        if (c3 >= 0 && c3 < 480 && o3 < g2[Math.max(0, Math.min(269, n4)) * 480 + c3]) {
          let e4 = Math.max(2, Math.floor(p3 * 0.16)), r4 = 0.8 + Math.sin(s2 * 11 + t4.phase) * 0.25;
          this.offCtx.fillStyle = `#3d2c1e`, this.offCtx.fillRect(c3 - 1, n4, 2, Math.max(3, Math.floor(f3 * 0.58))), this.offCtx.fillStyle = `rgba(255, 168, 56, ${0.8 * r4})`, this.offCtx.beginPath(), this.offCtx.arc(c3, n4, e4 * 1.4, 0, Math.PI * 2), this.offCtx.fill(), this.offCtx.fillStyle = `#fff0b3`, this.offCtx.beginPath(), this.offCtx.arc(c3, n4, Math.max(1, e4 * 0.6), 0, Math.PI * 2), this.offCtx.fill();
        }
      } else if (e3.kind === `projectile`) {
        let t4 = e3.data, n4 = Math.floor(u3 - f3 * 0.45);
        this.drawBillboardProjectile(t4, c3, n4, p3, o3, s2, (e4, t5) => o3 >= g2[t5 * 480 + e4]);
      } else if (e3.kind === `vfx`) {
        let t4 = e3.data, n4 = Math.floor(u3 - f3 * 0.42);
        this.drawWorldVfx(t4, c3, n4, f3, (e4, t5) => o3 >= g2[t5 * 480 + e4]);
      }
    }
    this.renderWeatherOrUnderwater(this.offCtx, i2, d2, s2, k2), T2 || this.renderFirstPersonHands(this.offCtx, i2, c2, l2, s2), i2.hurtFlash > 0 && (this.offCtx.fillStyle = `rgba(170, 32, 24, ${Math.min(0.45, i2.hurtFlash * 0.5)})`, this.offCtx.fillRect(0, 0, 480, 270)), e2.imageSmoothingEnabled = false, e2.clearRect(0, 0, t2, n2), e2.drawImage(this.offCanvas, 0, 0, 480, 270, 0, 0, t2, n2);
  }
  renderWeatherOrUnderwater(e2, t2, n2, r2, i2) {
    if (t2.diving) {
      e2.fillStyle = `rgba(14, 72, 98, 0.28)`, e2.fillRect(0, 0, 480, 270), e2.save();
      for (let t3 = 0; t3 < 28; t3++) {
        let n3 = ((Y(t3, 5, 303) * 480 + Math.sin(r2 * 2 + t3) * 6) % 480 + 480) % 480, i3 = ((270 - (r2 * (28 + t3 % 5 * 8) + t3 * 31) % 270) % 270 + 270) % 270, a2 = t3 % 3 == 0 ? 2 : 1.2;
        e2.fillStyle = `rgba(205, 245, 255, 0.6)`, e2.beginPath(), e2.arc(n3, i3, a2, 0, Math.PI * 2), e2.fill();
      }
      e2.restore();
    } else if (n2 === `mist`) {
      let t3 = e2.createLinearGradient(0, Math.max(0, i2 - 40), 0, 270);
      t3.addColorStop(0, `rgba(176, 184, 194, 0.05)`), t3.addColorStop(0.5, `rgba(176, 184, 194, 0.24)`), t3.addColorStop(1, `rgba(176, 184, 194, 0.08)`), e2.fillStyle = t3, e2.fillRect(0, 0, 480, 270);
    } else if (n2 === `rain` || n2 === `storm`) {
      e2.save(), e2.strokeStyle = n2 === `storm` ? `rgba(195, 215, 238, 0.46)` : `rgba(175, 200, 228, 0.36)`, e2.lineWidth = 1, e2.beginPath();
      for (let t3 of this.weatherDrops) {
        let i3 = n2 === `storm` ? 1.45 : 1, a2 = ((t3.x + r2 * t3.drift * i3) % 480 + 480) % 480, o2 = (t3.y + r2 * t3.speed * i3) % 270;
        e2.moveTo(a2, o2), e2.lineTo(a2 + (n2 === `storm` ? -3 : -1), o2 + t3.len);
      }
      e2.stroke(), e2.restore();
    } else if (n2 === `snow`) {
      e2.save(), e2.fillStyle = `rgba(235, 242, 250, 0.84)`;
      for (let t3 = 0; t3 < this.weatherDrops.length; t3++) {
        let n3 = this.weatherDrops[t3], i3 = ((n3.x + Math.sin(r2 * 1.4 + t3) * 14 + r2 * 10) % 480 + 480) % 480, a2 = (n3.y + r2 * (n3.speed * 0.22)) % 270, o2 = t3 % 4 == 0 ? 2 : 1;
        e2.fillRect(i3, a2, o2, o2);
      }
      e2.restore();
    }
  }
  renderDungeon(e2, t2, n2, r2, i2, a2, o2, s2, c2, l2, u2) {
    let d2 = ra(), f2 = this.buf32, p2 = Math.cos(i2.angle), m2 = Math.sin(i2.angle), h2 = 0.66, g2 = -m2 * h2, _2 = p2 * h2, { camX: v2, camY: y2, camDist: b2 } = this.computeCameraPose(r2, i2, p2, m2, false), x2 = i2.cameraMode === `third` && b2 > 0.35, S2 = i2.sneaking ? -26 : 0, C2 = x2 ? Math.sin(i2.bobPhase) * 1.5 : Math.sin(i2.bobPhase) * 4.5, w2 = Math.floor(135 + i2.pitch + S2 + C2 + i2.jumpZ * 32), T2 = 0.92 + Math.sin(s2 * 8.3) * 0.04 + Math.sin(s2 * 14.7) * 0.03, E2 = 0.45 + i2.torchFuel / 100 * 0.65, D2 = (x2 ? 8.6 : 7.2) * T2 * E2, O2 = oa[r2.theme] || oa.catacomb, k2 = Math.min(0.22, (r2.depth - 1) * 0.05);
    for (let e3 = 0; e3 < 270; e3++) {
      let t3 = e3 >= w2, n3 = e3 * 480, r3 = t3 ? e3 - w2 : w2 - e3, i3 = r3 === 0 ? 99 : 135 / r3, a3 = Math.max(0.06, Math.min(1, 1 - i3 / D2)), o3 = Math.min(0.95, Math.min(1, i3 / D2) ** 1.35 * O2.fogDensity + k2 * 0.4), c3 = p2 - g2, l3 = m2 - _2, u3 = p2 + g2, h3 = m2 + _2, b3 = i3 * (u3 - c3) / 480, x3 = i3 * (h3 - l3) / 480, S3 = v2 + i3 * c3, C3 = y2 + i3 * l3, T3 = t3 ? d2.floor : d2.ceiling;
      for (let e4 = 0; e4 < 480; e4++) {
        let r4 = S3 * J & 63, c4 = C3 * J & 63, l4 = o3;
        if (t3 && i3 > 1.4) {
          let e5 = Math.sin(S3 * 1.15 + s2 * 0.42) * Math.cos(C3 * 1.15 - s2 * 0.34);
          e5 > 0 && (l4 = Math.min(0.96, l4 + e5 * 0.18));
        }
        S3 += b3, C3 += x3;
        let u4 = T3[c4 * J + r4], d3 = (u4 & 255) * a3, p3 = (u4 >> 8 & 255) * a3, m3 = (u4 >> 16 & 255) * a3, h4 = 1 - l4, g3 = d3 * h4 + O2.fogR * l4 | 0, _3 = p3 * h4 + O2.fogG * l4 | 0, v3 = m3 * h4 + O2.fogB * l4 | 0;
        f2[n3 + e4] = 255 << 24 | v3 << 16 | _3 << 8 | g3;
      }
    }
    for (let e3 = 0; e3 < 480; e3++) {
      let t3 = 2 * e3 / 480 - 1, n3 = p2 + g2 * t3, i3 = m2 + _2 * t3, a3 = Math.floor(v2), o3 = Math.floor(y2), s3 = n3 === 0 ? 1e30 : Math.abs(1 / n3), c3 = i3 === 0 ? 1e30 : Math.abs(1 / i3), l3 = 0, u3 = 0, h3 = 0, b3 = 0;
      n3 < 0 ? (l3 = -1, h3 = (v2 - a3) * s3) : (l3 = 1, h3 = (a3 + 1 - v2) * s3), i3 < 0 ? (u3 = -1, b3 = (y2 - o3) * c3) : (u3 = 1, b3 = (o3 + 1 - y2) * c3);
      let x3 = false, S3 = 0, C3 = 1, T3 = 0;
      for (; !x3 && T3 < 48; ) {
        if (T3++, h3 < b3 ? (h3 += s3, a3 += l3, S3 = 0) : (b3 += c3, o3 += u3, S3 = 1), a3 < 0 || o3 < 0 || a3 >= r2.width || o3 >= r2.height) {
          x3 = true, C3 = 1;
          break;
        }
        let e4 = vi(r2, a3, o3);
        if (e4 !== 0) {
          let t4 = r2.openDoors[`${a3},${o3}`] ?? 0;
          e4 === 7 || e4 === 8 ? T3 > 0 && (x3 = true, C3 = e4) : aa(e4, t4) && (x3 = true, C3 = e4);
        }
      }
      let E3 = S3 === 0 ? Math.max(0.1, h3 - s3) : Math.max(0.1, b3 - c3);
      this.zBuffer[e3] = E3;
      let A3 = Math.floor(270 / E3), j3 = Math.floor(-A3 / 2 + w2), M2 = Math.floor(A3 / 2 + w2), ee2 = Math.max(0, j3), N2 = Math.min(269, M2), P2 = S3 === 0 ? y2 + E3 * i3 : v2 + E3 * n3;
      if (P2 -= Math.floor(P2), C3 === 4 || C3 === 5) {
        let e4 = r2.openDoors[`${a3},${o3}`] ?? 0;
        P2 = (P2 + e4) % 1;
      }
      let te2 = Math.floor(P2 * J);
      S3 === 0 && n3 > 0 && (te2 = J - te2 - 1), S3 === 1 && i3 < 0 && (te2 = J - te2 - 1), te2 = Math.max(0, Math.min(63, te2));
      let ne2 = d2.walls[C3] || d2.walls[1], F2 = Math.max(0.06, Math.min(1, 1 - E3 / D2));
      S3 === 1 && (F2 *= 0.84);
      let re2 = Math.min(0.95, Math.min(1, E3 / D2) ** 1.35 * O2.fogDensity + k2 * 0.35), ie2 = 1 - re2, ae2 = J / Math.max(1, A3), oe2 = (ee2 - w2 + A3 / 2) * ae2;
      for (let t4 = ee2; t4 <= N2; t4++) {
        let n4 = oe2 & 63;
        oe2 += ae2;
        let r3 = ne2[n4 * J + te2], i4 = (r3 & 255) * F2, a4 = (r3 >> 8 & 255) * F2, o4 = (r3 >> 16 & 255) * F2, s4 = i4 * ie2 + O2.fogR * re2 | 0, c4 = a4 * ie2 + O2.fogG * re2 | 0, l4 = o4 * ie2 + O2.fogB * re2 | 0;
        f2[t4 * 480 + e3] = 255 << 24 | l4 << 16 | c4 << 8 | s4;
      }
    }
    try {
      let d3 = document, h3 = d3.getElementById(`fp-view`);
      if (!h3) {
        h3 = d3.createElement(`img`);
        h3.id = `fp-view`;
        h3.style.cssText = `position:fixed;pointer-events:none;z-index:5;image-rendering:pixelated`;
        d3.body.appendChild(h3);
      }
      if (!window.__fpTimer) window.__fpTimer = setInterval(() => {
        let e3 = document.getElementById(`fp-view`);
        if (e3 && Date.now() - (+e3.getAttribute(`data-t`) || 0) > 400) e3.style.display = `none`;
      }, 200);
      h3.setAttribute(`data-t`, String(Date.now()));
      let atk = /ATTACK/.test(i2.anim), walk = /WALK|RUN/.test(i2.anim), want = !i2.weaponDrawn ? `./assets/fp_hand_c118.png` : atk ? `./assets/fp_swing_c118${Math.floor((i2.animTimer || 0) * 6) % 2}.png` : `./assets/fp_staff_c118.png`;
      if (h3.getAttribute(`data-s`) !== want) {
        h3.src = want;
        h3.setAttribute(`data-s`, want);
      }
      if (atk) {
        h3.style.left = `50%`;
        h3.style.right = `auto`;
        h3.style.bottom = `6vh`;
        h3.style.height = `56vh`;
        h3.style.transform = `translateX(-50%)`;
      } else {
        h3.style.left = `auto`;
        h3.style.right = i2.weaponDrawn ? `0` : `17vw`;
        h3.style.bottom = `17vh`;
        h3.style.height = `40vh`;
        h3.style.transform = walk ? `translateY(${Math.round(Math.abs(Math.sin((i2.animTimer || 0) * 9)) * -10)}px)` : ``;
      }
      h3.style.display = i2.cameraMode === `first` ? `block` : `none`;
    } catch (_e2) {
    }
    this.offCtx.putImageData(this.imgData, 0, 0);
    let A2 = [];
    x2 && A2.push({ x: i2.x, y: i2.y, z: 0, distSq: (i2.x - v2) ** 2 + (i2.y - y2) ** 2, kind: `player`, scale: 0.92, data: i2 });
    for (let e3 of r2.npcs) {
      if (e3.dead && e3.animTimer > 2.5) continue;
      let t3 = e3.x - v2, n3 = e3.y - y2;
      A2.push({ x: e3.x, y: e3.y, z: 0, distSq: t3 * t3 + n3 * n3, kind: `npc`, scale: 0.92, data: e3 });
    }
    for (let e3 of r2.enemies) {
      let t3 = e3.x - v2, n3 = e3.y - y2;
      if (e3.archetype === `dragon` && t3 * t3 + n3 * n3 > 100) continue;
      A2.push({ x: e3.x, y: e3.y, z: 0, distSq: e3.archetype === `dragon` ? 0.05 : t3 * t3 + n3 * n3, kind: `enemy`, scale: e3.archetype === `dragon` ? 3.6 : e3.isBoss ? 1.45 : 1.25, data: e3 });
    }
    for (let e3 of r2.chests) {
      let t3 = e3.x - v2, n3 = e3.y - y2;
      A2.push({ x: e3.x, y: e3.y, z: 0, distSq: t3 * t3 + n3 * n3, kind: `chest`, scale: 0.45, data: e3 });
    }
    for (let e3 of r2.shrines) {
      let t3 = e3.x - v2, n3 = e3.y - y2;
      A2.push({ x: e3.x, y: e3.y, z: 0, distSq: t3 * t3 + n3 * n3, kind: `shrine`, scale: 1.85, data: e3 });
    }
    for (let e3 of r2.torches) {
      let t3 = e3.x - v2, n3 = e3.y - y2;
      A2.push({ x: e3.x, y: e3.y, z: 0, distSq: t3 * t3 + n3 * n3, kind: `torch`, scale: 0.45, data: e3 });
    }
    for (let e3 of o2) {
      let t3 = e3.x - v2, n3 = e3.y - y2;
      A2.push({ x: e3.x, y: e3.y, z: 0, distSq: t3 * t3 + n3 * n3, kind: `projectile`, scale: 0.38, data: e3 });
    }
    for (let e3 of u2) {
      let t3 = e3.x - v2, n3 = e3.y - y2;
      A2.push({ x: e3.x, y: e3.y, z: e3.zOffset, distSq: t3 * t3 + n3 * n3, kind: `vfx`, scale: e3.scale, data: e3 });
    }
    A2.sort((e3, t3) => t3.distSq - e3.distSq);
    let j2 = 1 / (g2 * m2 - p2 * _2);
    for (let e3 of A2) {
      if (e3.distSq < 0.04) continue;
      let t3 = e3.x - v2, n3 = e3.y - y2, r3 = j2 * (m2 * t3 - p2 * n3), o3 = j2 * (-_2 * t3 + g2 * n3);
      if (o3 <= 0.12 || o3 > D2 + 1.5) continue;
      let c3 = Math.floor(240 * (1 + r3 / o3)), u3 = Math.abs(Math.floor(270 / o3)), d3 = Math.floor(u3 * e3.scale), f3 = Math.floor(w2 + u3 * 0.5);
      if (e3.kind === `player`) this.drawThirdPersonPlayer(i2, c3, f3, 270, o3, e3.scale, l2, (e4) => o3 - 0.12 >= this.zBuffer[e4]);
      else if (e3.kind === `npc` || e3.kind === `enemy`) {
        if (!a2 || !a2.ready) continue;
        let t4 = e3.data, n4 = t4.hp <= 0 || t4.state === `DEAD` || !!t4.dead;
        if (n4 && o3 < 0.45) continue;
        let r4 = t4.animTime ?? t4.animTimer ?? s2, i3 = t4.spriteKind || `warrior`, l3 = n4 ? `DIE` : t4.anim, u4 = false, vView = `front`;
        if (!n4) {
          let n5 = e3.x - v2, r5 = e3.y - y2, i4 = Math.max(0.01, Math.hypot(n5, r5)), a3 = n5 / i4, o4 = r5 / i4, s3 = t4.facingAngle ?? t4.patrolAngle ?? 0, c4 = Math.cos(s3), d5 = Math.sin(s3), f4 = c4 * a3 + d5 * o4, p4 = a3 * d5 - o4 * c4;
          if (e3.kind === `enemy` && t4.archetype === `dragon`) {
            l3 === `FLY` ? (f4 < -0.42 ? l3 = `FLY_FORWARD` : f4 > 0.42 ? l3 = `FLY_BACK` : u4 = p4 > 0)
              : l3 === `ATTACK_SWORD` || l3 === `ATTACK_OVERHEAD` || l3 === `ATTACK_BOW` || l3 === `CAST` ? (f4 < -0.42 ? l3 = `ATTACK_FORWARD` : f4 > 0.42 ? l3 = `ATTACK_BACK` : u4 = p4 > 0)
              : l3 === `IDLE` ? (f4 < -0.42 ? l3 = `IDLE` : f4 > 0.42 ? l3 = `IDLE_BACK` : (l3 = `IDLE_SIDE`, u4 = p4 > 0))
              : l3 === `WALK` || l3 === `RUN` || l3 === `WALK_FORWARD` || l3 === `WALK_BACK` ? (f4 < -0.42 ? l3 = `WALK_FORWARD` : f4 > 0.42 ? l3 = `WALK_BACK` : (l3 = `WALK`, u4 = p4 > 0))
              : u4 = p4 > 0;
          } else if (e3.kind === `enemy`) {
            l3 === `WALK` || l3 === `RUN` || l3 === `WALK_FORWARD` || l3 === `WALK_BACK` ? (f4 < -0.42 ? l3 = `WALK_FORWARD` : f4 > 0.42 ? l3 = `WALK_BACK` : (l3 = `WALK`, u4 = p4 < 0))
              : l3 === `IDLE` ? (f4 > 0.42 ? l3 = `IDLE_BACK` : f4 >= -0.42 && (l3 = `IDLE_SIDE`, u4 = p4 < 0))
              : u4 = p4 < 0;
          } else if (t4.playerLook) {
            f4 > 0.42 ? vView = `back` : f4 < -0.42 ? vView = `front` : (vView = `side`, u4 = p4 < 0);
            if (l3 === `WALK` || l3 === `FLY` || l3 === `RUN` || l3 === `WALK_FORWARD` || l3 === `WALK_BACK`) l3 = vView === `front` ? `WALK_FORWARD` : vView === `back` ? `WALK_BACK` : `WALK`;
          } else if (l3 === `WALK` || l3 === `FLY` || l3 === `RUN` || l3 === `WALK_FORWARD` || l3 === `WALK_BACK`) {
            f4 < -0.42 ? l3 = `WALK_FORWARD` : f4 > 0.42 ? l3 = `WALK_BACK` : (l3 = `WALK`, u4 = p4 < 0);
          }
        }
        let { canvas: d4, frame: p3, flipX: m3 } = (e3.kind === `enemy` ? rr(t4.archetype, l3, r4, u4) : null) ?? (t4.playerLook ? Nn(t4.playerLook, l3, r4, vView, u4) : l3 === `WALK_BACK` && !n4 && Sr[i3] ? Fn(i3, t4.palette, l3, r4) : Nr(a2, i3, t4.palette, l3, r4, u4)), h3 = n4 ? Math.max(1.15, o3) : o3, g3 = n4 && t4.archetype !== `dragon` ? 0.68 : e3.scale, _3 = 270 / h3 * g3 / 128, b3 = Math.max(3, Math.floor(p3.h * _3)), x3 = Math.max(3, Math.floor(p3.w * _3)), S3 = f3 - Math.floor(p3.baselineOffset * _3) - b3, C3 = Math.floor(c3 - x3 / 2), w3 = C3 + x3;
        if (w3 < 0 || C3 >= 480) continue;
        this.offCtx.save(), this.offCtx.imageSmoothingEnabled = false, this.offCtx.globalAlpha = 1;
        let T3 = Math.max(0, C3), E3 = Math.min(479, w3);
        for (let e4 = T3; e4 < E3; e4++) {
          if (o3 >= this.zBuffer[e4]) continue;
          let t5 = (e4 - C3) / x3, n5 = m3 ? 1 - t5 : t5, r5 = p3.x + Math.min(p3.w - 1, Math.max(0, Math.floor(n5 * p3.w)));
          this.offCtx.drawImage(d4, r5, p3.y, 1, p3.h, e4, S3, 1, b3);
        }
        if (this.offCtx.restore(), !n4 && o3 < 4.5 && c3 >= 0 && c3 < 480 && o3 < this.zBuffer[c3]) {
          let n5 = Math.min(48, Math.max(22, x3)), r5 = Math.floor(c3 - n5 / 2), i4 = Math.max(6, S3 - 7);
          e3.kind === `enemy` ? (this.offCtx.fillStyle = `rgba(14, 10, 8, 0.78)`, this.offCtx.fillRect(r5 - 1, i4 - 1, n5 + 2, 4), this.offCtx.fillStyle = t4.isBoss ? `#e8b968` : `#c43e33`, this.offCtx.fillRect(r5, i4, Math.floor(n5 * Math.max(0, t4.hp / t4.maxHp)), 2)) : e3.kind === `npc` && (this.offCtx.fillStyle = `rgba(232, 185, 104, 0.85)`, this.offCtx.fillRect(c3 - 1, i4, 3, 3));
        }
      } else if (e3.kind === `chest`) {
        let t4 = e3.data, n4 = Hi(), r4 = Math.max(8, Math.floor(d3 * 1.05)), i3 = Math.max(8, d3), a3 = Math.floor(c3 - r4 / 2), s3 = f3 - i3;
        if (c3 >= 0 && c3 < 480 && o3 < this.zBuffer[c3]) {
          if (n4?.ready) {
            let e4 = t4.opened ? n4.props.chestOpen : n4.props.chest;
            this.offCtx.drawImage(e4, a3, s3, r4, i3);
          } else this.offCtx.fillStyle = t4.opened ? `#423020` : `#6e4926`, this.offCtx.fillRect(a3, s3, r4, i3), this.offCtx.strokeStyle = t4.locked ? `#d4a359` : `#261a10`, this.offCtx.lineWidth = 1, this.offCtx.strokeRect(a3, s3, r4, i3);
        }
      } else if (e3.kind === `shrine`) {
        let t4 = e3.data, n4 = Hi(), r4 = u3 * 1.85;
        if (n4?.ready) {
          let e4 = t4.corrupted ? n4.props.smallObelisk : n4.props.obelisk, i3 = Math.max(24, Math.floor(r4)), a3 = Math.max(16, Math.floor(e4.width / e4.height * i3)), s3 = Math.floor(c3 - a3 / 2), l3 = f3 - i3, u4 = Math.max(0, s3), d4 = Math.min(479, s3 + a3);
          for (let t5 = u4; t5 < d4; t5++) {
            if (o3 >= this.zBuffer[t5]) continue;
            let n5 = (t5 - s3) / a3, r5 = Math.min(e4.width - 1, Math.max(0, Math.floor(n5 * e4.width)));
            this.offCtx.drawImage(e4, r5, 0, 1, e4.height, t5, l3, 1, i3);
          }
        } else {
          let e4 = Math.max(16, Math.floor(r4 * 0.65)), n5 = Math.max(24, Math.floor(r4)), i3 = Math.floor(c3 - e4 / 2), a3 = f3 - n5;
          c3 >= 0 && c3 < 480 && o3 < this.zBuffer[c3] && (this.offCtx.fillStyle = `#5c5852`, this.offCtx.fillRect(i3, a3, e4, n5), this.offCtx.fillStyle = t4.corrupted ? `#a83636` : t4.used ? `#6e6a64` : `#5ca3d6`, this.offCtx.fillRect(i3 + Math.floor(e4 * 0.22), a3 + Math.floor(n5 * 0.18), Math.max(2, Math.floor(e4 * 0.56)), Math.max(2, Math.floor(n5 * 0.28))));
        }
      } else if (e3.kind === `torch`) {
        let t4 = e3.data;
        if (c3 >= 0 && c3 < 480 && o3 < this.zBuffer[c3]) {
          let e4 = Math.max(2, Math.floor(d3 * 0.16)), n4 = Math.floor(w2 - u3 * 0.08), r4 = 0.8 + Math.sin(s2 * 11 + t4.phase) * 0.25;
          this.offCtx.fillStyle = `rgba(255, 168, 56, ${0.78 * r4})`, this.offCtx.beginPath(), this.offCtx.arc(c3, n4, e4 * 1.4, 0, Math.PI * 2), this.offCtx.fill(), this.offCtx.fillStyle = `#fff0b3`, this.offCtx.beginPath(), this.offCtx.arc(c3, n4, Math.max(1, e4 * 0.6), 0, Math.PI * 2), this.offCtx.fill();
        }
      } else if (e3.kind === `projectile`) {
        let t4 = e3.data;
        this.drawBillboardProjectile(t4, c3, w2, d3, o3, s2, (e4) => o3 >= this.zBuffer[e4]);
      } else if (e3.kind === `vfx`) {
        let t4 = e3.data;
        this.drawWorldVfx(t4, c3, w2, u3, (e4) => o3 >= this.zBuffer[e4]);
      }
    }
    this.renderDungeonDustAndMist(this.offCtx, v2, y2, p2, m2, g2, _2, j2, w2, D2, s2, O2, k2), x2 || this.renderFirstPersonHands(this.offCtx, i2, c2, l2, s2), i2.hurtFlash > 0 && (this.offCtx.fillStyle = `rgba(170, 32, 24, ${Math.min(0.45, i2.hurtFlash * 0.5)})`, this.offCtx.fillRect(0, 0, 480, 270)), e2.imageSmoothingEnabled = false, e2.clearRect(0, 0, t2, n2), e2.drawImage(this.offCanvas, 0, 0, 480, 270, 0, 0, t2, n2);
  }
  renderDungeonDustAndMist(e2, t2, n2, r2, i2, a2, o2, s2, c2, l2, u2, d2, f2) {
    let p2 = Math.min(0.32, 0.14 + f2 * 0.45), m2 = Math.sin(u2 * 0.55) * 8, h2 = e2.createLinearGradient(0, c2 - 26 + m2, 0, 270);
    h2.addColorStop(0, `rgba(${d2.mistCss}, 0)`), h2.addColorStop(0.32, `rgba(${d2.mistCss}, ${(p2 * 0.85).toFixed(3)})`), h2.addColorStop(0.65, `rgba(${d2.mistCss}, ${(p2 * 0.4).toFixed(3)})`), h2.addColorStop(1, `rgba(${d2.mistCss}, 0)`), e2.fillStyle = h2, e2.fillRect(0, Math.max(0, c2 - 26), 480, 270 - Math.max(0, c2 - 26)), e2.save();
    for (let f3 of this.dustMotes) {
      let p3 = f3.x + Math.sin(u2 * f3.speed + f3.phase) * 0.45, m3 = f3.y + Math.cos(u2 * f3.speed * 0.8 + f3.phase) * 0.45, h3 = ((p3 - t2 + 4) % 8 + 8) % 8 - 4, g2 = ((m3 - n2 + 4) % 8 + 8) % 8 - 4, _2 = s2 * (i2 * h3 - r2 * g2), v2 = s2 * (-o2 * h3 + a2 * g2);
      if (v2 <= 0.25 || v2 > l2 * 0.9) continue;
      let y2 = Math.floor(240 * (1 + _2 / v2));
      if (y2 < 0 || y2 >= 480 || v2 >= this.zBuffer[y2]) continue;
      let b2 = f3.z + Math.sin(u2 * (f3.speed * 1.4) + f3.phase) * 0.12, x2 = Math.floor(c2 - b2 * 270 / v2);
      if (x2 < 4 || x2 >= 266) continue;
      e2.globalAlpha = Math.max(0.12, Math.min(0.82, 1 - v2 / (l2 * 0.9))) * (0.6 + 0.4 * Math.sin(u2 * 3.2 + f3.phase)), e2.fillStyle = f3.warm && v2 < 3.4 ? d2.emberColor : d2.moteColor;
      let S2 = v2 < 2.2 ? f3.size : 1;
      e2.fillRect(y2, x2, S2, S2);
    }
    e2.restore();
  }
  renderFirstPersonHands(e2, t2, n2, r2, i2) {
    let a2 = Math.cos(t2.bobPhase * 0.5) * 4, o2 = Math.abs(Math.sin(t2.bobPhase * 0.5)) * 5;
    if (t2.blocking && (e2.save(), e2.translate(82 + a2 * 0.4, 174 + o2 * 0.4), e2.fillStyle = `#5a432b`, e2.strokeStyle = `#d4a359`, e2.lineWidth = 3, e2.beginPath(), e2.moveTo(-42, -48), e2.lineTo(42, -48), e2.lineTo(36, 26), e2.lineTo(0, 62), e2.lineTo(-36, 26), e2.closePath(), e2.fill(), e2.stroke(), e2.fillStyle = `#d4a359`, e2.fillRect(-5, -24, 10, 48), e2.fillRect(-20, -6, 40, 10), e2.restore()), r2 > 0.02) {
      e2.save(), e2.globalCompositeOperation = `lighter`, e2.globalAlpha = Math.min(0.95, r2);
      let t3 = fr(`fire_proj`, 1 - r2);
      if (t3) {
        let n3 = Math.round(74 * (0.65 + r2 * 0.45));
        e2.drawImage(t3.canvas, t3.frame.x, t3.frame.y, t3.frame.w, t3.frame.h, 110 - n3 / 2, 206 - n3 / 2, n3, n3);
      } else {
        let t4 = 0.8 + Math.sin(i2 * 22) * 0.2;
        e2.fillStyle = `rgba(240, 148, 52, ${r2 * 0.65 * t4})`, e2.beginPath(), e2.arc(110, 212, 32 * r2, 0, Math.PI * 2), e2.fill();
      }
      e2.restore();
    }
    if (n2.active && $t(t2.equippedWeapon) !== `bow`) {
      let t3 = fr(n2.heavy ? `heavy_slash` : `slash`, n2.progress);
      if (t3) {
        e2.save(), e2.globalCompositeOperation = `lighter`, e2.globalAlpha = Math.max(0.15, 1 - n2.progress * 0.7);
        let r3 = n2.heavy ? 128 : 98, i3 = Math.round(t3.frame.w / Math.max(1, t3.frame.h) * r3);
        e2.drawImage(t3.canvas, t3.frame.x, t3.frame.y, t3.frame.w, t3.frame.h, Math.round(240 - i3 * 0.5), Math.round(140.4 - r3 * 0.5), i3, r3), e2.restore();
      }
    }
    if (!t2.weaponDrawn || $t(t2.equippedWeapon) === `staff`) return;
    let s2 = $t(t2.equippedWeapon);
    e2.save();
    let c2 = 385 + a2, l2 = 248 + o2, u2 = -0.45;
    if (n2.active) {
      let e3 = n2.progress;
      s2 === `bow` ? (c2 = 365 - Math.sin(e3 * Math.PI) * 14, l2 = 205, u2 = -0.1) : n2.heavy ? (c2 = 268.8 - Math.sin(e3 * Math.PI) * 55, l2 = 135 + e3 * 145, u2 = -0.15 - e3 * 1.15) : (c2 = 420 - e3 * 210, l2 = 225 - Math.sin(e3 * Math.PI) * 45, u2 = -0.25 - e3 * 1.65);
    } else s2 === `bow` && (c2 = 368 + a2, l2 = 208 + o2, u2 = -0.14);
    if (e2.translate(c2, l2), e2.rotate(u2), s2 === `bow`) {
      e2.strokeStyle = `#6e4726`, e2.lineWidth = 6, e2.beginPath(), e2.arc(0, 0, 56, -Math.PI * 0.42, Math.PI * 0.42), e2.stroke(), e2.strokeStyle = `#d9cfb8`, e2.lineWidth = 1.5;
      let t3 = n2.active ? -18 * Math.sin(n2.progress * Math.PI) : -4;
      e2.beginPath(), e2.moveTo(12, -52), e2.lineTo(t3, 0), e2.lineTo(12, 52), e2.stroke(), n2.active && (e2.fillStyle = `#8c6239`, e2.fillRect(t3, -2, 62, 3), e2.fillStyle = `#d4dde6`, e2.fillRect(t3 + 58, -4, 8, 7));
    } else if (s2 === `axe`) e2.fillStyle = `#5c3b22`, e2.fillRect(-4, -125, 8, 155), e2.fillStyle = `#8b95a3`, e2.beginPath(), e2.moveTo(2, -120), e2.lineTo(38, -134), e2.lineTo(42, -88), e2.lineTo(2, -96), e2.closePath(), e2.fill(), e2.fillStyle = `#e2ebf5`, e2.fillRect(36, -130, 5, 40);
    else if (s2 === `staff`) e2.fillStyle = `#5c3b22`, e2.fillRect(-4, -132, 8, 165), e2.fillStyle = `#d4a359`, e2.fillRect(-8, -136, 16, 6), e2.fillStyle = `#3b82c4`, e2.beginPath(), e2.arc(0, -146, 12, 0, Math.PI * 2), e2.fill(), e2.fillStyle = `#bae8ff`, e2.beginPath(), e2.arc(-3, -149, 4, 0, Math.PI * 2), e2.fill();
    else {
      let t3 = s2 === `dagger` ? 86 : 128;
      e2.fillStyle = `#c8cfd6`, e2.beginPath(), e2.moveTo(-6, 0), e2.lineTo(-4, -t3), e2.lineTo(0, -(t3 + 16)), e2.lineTo(4, -t3), e2.lineTo(6, 0), e2.closePath(), e2.fill(), e2.fillStyle = `#eef3f7`, e2.fillRect(-1, -(t3 + 6), 2, t3 + 4), e2.fillStyle = `#d4a359`, e2.fillRect(s2 === `dagger` ? -14 : -20, -4, s2 === `dagger` ? 28 : 40, 8), e2.fillStyle = `#4e2f1a`, e2.fillRect(-4, 4, 8, 28), e2.fillStyle = `#d4a359`, e2.beginPath(), e2.arc(0, 35, 6, 0, Math.PI * 2), e2.fill();
    }
    e2.restore();
  }
};
function ca(e2) {
  let t2 = [`L`, `SE`, `S`, `SO`, `O`, `NO`, `N`, `NE`], n2 = (e2 % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
  return t2[Math.round(n2 / (Math.PI * 2) * 8) % 8];
}
function zkTreeBlock(e2, t2, n2) {
  if (!e2.zkTS || e2.zkTN !== e2.trees.length) {
    e2.zkTS = new Set(e2.trees.map((q2) => Math.floor(q2.x) + "," + Math.floor(q2.y)));
    e2.zkTN = e2.trees.length;
  }
  return e2.zkTS.has(t2 + "," + n2);
}
function la(e2, t2, n2) {
  if (false) return true;
  let r2 = e2.originX ?? 0, i2 = e2.originY ?? 0;
  if (!e2.isInfinite && (t2 < r2 || n2 < i2 || t2 >= r2 + e2.width || n2 >= i2 + e2.height)) return true;
  let a2 = vi(e2, t2, n2);
  return a2 === 0 || a2 === 7 || a2 === 8 ? false : a2 === 4 || a2 === 5 ? (e2.openDoors[`${t2},${n2}`] ?? 0) < 0.8 : true;
}
var ua = { clear: `C\xE9u Limpo`, mist: `Neblina`, rain: `Chuva`, storm: `Tempestade`, snow: `Neve` }, da = { city: `Cidade`, plains: `Plan\xEDcies`, forest: `Floresta`, hills: `Morros`, mountain: `Montanhas`, water: `Lago`, desert: `Deserto`, swamp: `P\xE2ntano`, tundra: `Tundra Nevada`, volcanic: `Terras Vulc\xE2nicas`, ruins: `Ru\xEDnas Antigas`, temple: `Templo` };
function fa(e2) {
  let t2 = Math.floor((e2 % 24 + 24) % 24), n2 = Math.floor((e2 - Math.floor(e2)) * 60);
  return `${String(t2).padStart(2, `0`)}:${String(n2).padStart(2, `0`)}`;
}
function pa() {
  let [e2, t2] = (0, C.useState)(null), [n2, r2] = (0, C.useState)(`TITLE_MENU`), [i2, a2] = (0, C.useState)(false), [o2, s2] = (0, C.useState)(() => $e(`Sir Kaelen`, `knight`)), [c2, l2] = (0, C.useState)(() => _i(0).floor), [u2, d2] = (0, C.useState)(10.5), [f2, p2] = (0, C.useState)(`clear`), [m2, h2] = (0, C.useState)(`alchemy`), [g2, _2] = (0, C.useState)([]), [v2, y2] = (0, C.useState)([]), [b2, x2] = (0, C.useState)(null), [S2, w2] = (0, C.useState)(``), [T2, E2] = (0, C.useState)(`stats`), [D2, k2] = (0, C.useState)([]), [A2, j2] = (0, C.useState)({ deepestFloor: 0, enemiesSlain: 0, questsCompleted: 0 }), [ee2, N2] = (0, C.useState)(() => typeof window > `u` ? false : window.matchMedia(`(pointer: coarse)`).matches || window.innerWidth < 1024), [ne2, re2] = (0, C.useState)(false), ie2 = (0, C.useRef)(null), ae2 = (0, C.useRef)(null), se2 = (0, C.useRef)(null), I2 = (0, C.useRef)(o2), L2 = (0, C.useRef)(null), ce2 = (0, C.useRef)(/* @__PURE__ */ new Map()), le2 = (0, C.useRef)(null), ue2 = (0, C.useRef)(`1,1`), R2 = (0, C.useRef)(`daggerford`), me2 = (0, C.useRef)({}), he2 = (0, C.useRef)(0), ve2 = (0, C.useRef)(10.5), xe2 = (0, C.useRef)(`clear`), Se2 = (0, C.useRef)(52), Ce2 = (0, C.useRef)(false), Te2 = (0, C.useRef)(0), Ae2 = (0, C.useRef)([]), je2 = (0, C.useRef)([]), Ne2 = (0, C.useRef)([]), Pe2 = (0, C.useRef)({}), Fe2 = (0, C.useRef)({ forward: 0, strafe: 0 }), Ie2 = (0, C.useRef)(false), z2 = (0, C.useRef)({ active: false, heavy: false, progress: 0 }), Re2 = (0, C.useRef)(0), ze2 = (0, C.useRef)(0), Be2 = (0, C.useRef)(1), He2 = (0, C.useRef)(n2), Ue2 = (0, C.useRef)({ active: false, pointerId: null, lastX: 0, lastY: 0, moved: false }), We2 = (0, C.useRef)(0), zkLastRoomIdRef = (0, C.useRef)(null);
  (0, C.useEffect)(() => {
    He2.current = n2, n2 !== `PLAYING` && (Pe2.current = {}, Fe2.current = { forward: 0, strafe: 0 }, Ie2.current = false, Ue2.current.active = false, Ue2.current.pointerId = null);
  }, [n2]), (0, C.useEffect)(() => {
    Ae2.current = g2;
  }, [g2]), (0, C.useEffect)(() => {
    jr().then((e3) => t2(e3)).catch((e3) => console.error(`Falha ao carregar spritesheet:`, e3));
  }, []);
  let V2 = (0, C.useCallback)((e3, t3 = `info`) => {
    Be2.current += 1;
    let n3 = { id: Be2.current, text: e3, tone: t3 };
    y2((e4) => [n3, ...e4].slice(0, 7));
  }, []), Ge2 = (0, C.useCallback)((e3, t3, n3, r3) => {
    Ne2.current.push({ id: `vfx_${Date.now()}_${Math.random()}`, kind: e3, x: t3, y: n3, zOffset: r3?.zOffset ?? 0.42, scale: r3?.scale ?? 0.72, age: 0, duration: r3?.duration ?? 0.36, flipX: r3?.flipX });
  }, []), qe2 = (0, C.useCallback)((e3, t3, n3) => {
    let r3 = Math.floor(t3), i3 = Math.floor(n3), a3 = e3.depth === 0 ? L2.current : null;
    for (let t4 = -3; t4 <= 3; t4++) for (let n4 = -3; n4 <= 3; n4++) {
      let o3 = r3 + n4, s3 = i3 + t4;
      n4 * n4 + t4 * t4 <= 11 && Ci(e3, o3, s3, true, a3);
    }
  }, []), Je2 = (0, C.useCallback)((e3, t3, n3) => {
    U.playChime();
    let i3 = $e(e3, t3, n3), a3 = new Oi([]);
    L2.current = a3, ce2.current = /* @__PURE__ */ new Map(), le2.current = null, zkLastRoomIdRef.current = null;
    let o3 = a3.syncActiveWindow(32.5, 36.2), c3 = o3.floor, u3 = a3.getStarterQuests();
    ue2.current = o3.currentChunk.key, R2.current = o3.currentChunk.kingdomId, i3.x = c3.spawnX, i3.y = c3.spawnY, i3.z = wi(c3, i3.x, i3.y), i3.angle = c3.spawnAngle, i3.kingdomId = o3.currentChunk.kingdomId, qe2(c3, i3.x, i3.y), me2.current = { 0: c3 }, he2.current = 0, ve2.current = 10.5, xe2.current = `clear`, Se2.current = 52, Ce2.current = false, I2.current = i3, je2.current = [], Ne2.current = [], We2.current = 0, _2(u3), Ae2.current = u3, d2(10.5), p2(`clear`), s2({ ...i3 }), l2(c3), k2([]), j2({ deepestFloor: 0, enemiesSlain: 0, questsCompleted: 0 }), y2([{ id: 1, text: `Bem-vindo a ${c3.name}! Visite cada casa individual para conhecer seus propriet\xE1rios (procure Marta na casa ao sul para sua primeira miss\xE3o).`, tone: `info` }]), r2(`PLAYING`);
  }, [qe2]), Xe2 = (0, C.useCallback)((e3, t3) => {
    if (e3 < 0) return;
    U.playDoor();
    let n3 = I2.current;
    if (e3 === 0) {
      let e4 = L2.current, t4 = le2.current, r4 = t4 ? t4.entryX : 32.5, i4 = t4 ? t4.entryY : 20.5, a4 = t4 ? t4.entryAngle : Math.PI / 2;
      if (e4) {
        let t5 = e4.syncActiveWindow(r4, i4);
        me2.current[0] = t5.floor, ue2.current = t5.currentChunk.key, R2.current = t5.currentChunk.kingdomId, n3.kingdomId = t5.currentChunk.kingdomId;
      }
      let o3 = me2.current[0];
      he2.current = 0, le2.current = null, zkLastRoomIdRef.current = null, n3.x = r4, n3.y = i4, n3.angle = a4, n3.z = wi(o3, r4, i4), n3.diving = false, n3.inWater = false, je2.current = [], Ne2.current = [], qe2(o3, n3.x, n3.y), l2({ ...o3 }), V2(`Voc\xEA retornou \xE0 superf\xEDcie de ${o3.name}.`, `quest`);
      return;
    }
    if (he2.current === 0) {
      let e4 = me2.current[0], r4 = t3 ? t3.tx + 0.5 : n3.x, i4 = t3 ? t3.ty + 0.5 : n3.y, a4 = e4.portals?.find((e5) => Math.hypot(e5.x + 0.5 - r4, e5.y + 0.5 - i4) < 2.6), o3 = a4?.kingdomId ?? e4.kingdomId ?? `daggerford`;
      le2.current = { portalId: a4?.id ?? `daggerford_catacombs`, portalName: a4?.name ?? `Catacumbas de Daggerford`, theme: a4?.theme ?? Le[o3].dungeonTheme, kingdomId: o3, entryX: n3.x, entryY: n3.y, entryAngle: n3.angle };
    }
    let r3 = le2.current, i3 = `${r3?.portalId ?? `daggerford_catacombs`}_d${e3}`, a3 = ce2.current.get(i3);
    if (!a3) {
      let t4 = _i(e3, Ae2.current, { portalName: r3?.portalName, theme: r3?.theme, kingdomId: r3?.kingdomId });
      a3 = t4.floor, ce2.current.set(i3, a3), t4.newQuests.length > 0 && _2((e4) => [...e4, ...t4.newQuests]);
    }
    me2.current[e3] = a3, he2.current = e3, zkLastRoomIdRef.current = null, n3.x = a3.spawnX, n3.y = a3.spawnY, n3.z = 0, n3.diving = false, n3.inWater = false, n3.angle = a3.spawnAngle, je2.current = [], Ne2.current = [], qe2(a3, n3.x, n3.y), l2({ ...a3 }), j2((t4) => ({ ...t4, deepestFloor: Math.max(t4.deepestFloor, e3) })), V2(`Voc\xEA chegou a ${a3.name}.`, `quest`);
  }, [V2, qe2]), Ze2 = (0, C.useCallback)((e3) => {
    let t3 = I2.current;
    for (t3.xp += e3; t3.xp >= t3.xpNext; ) t3.xp -= t3.xpNext, t3.level += 1, t3.xpNext = Math.round(t3.xpNext * 1.35), t3.maxHp += 15, t3.hp = t3.maxHp, t3.maxMp += 10, t3.mp = t3.maxMp, t3.maxStamina += 10, t3.stamina = t3.maxStamina, t3.attributes.strength += 2, t3.attributes.agility += 2, t3.attributes.intelligence += 2, U.playChime(), V2(`N\xEDvel ${t3.level} alcan\xE7ado! Atributos e reservas aumentaram.`, `quest`);
  }, [V2]), Qe2 = (0, C.useCallback)((e3) => {
    let t3 = I2.current;
    if (t3.actionLock > 0 || t3.hp <= 0) return;
    let n3 = e3 ? 22 : 11;
    if (t3.stamina < n3) {
      V2(`Vigor insuficiente para atacar!`, `danger`);
      return;
    }
    t3.attackSide = t3.attackSide === `left` ? `right` : `left`;
    let r3 = !t3.weaponDrawn, i3 = r3 ? `dagger` : $t(t3.equippedWeapon);
    if (t3.stamina -= n3, t3.blocking = false, t3.animTimer = 0, !r3 && i3 === `bow`) {
      t3.actionLock = e3 ? 0.42 : 0.3, t3.anim = `ATTACK_BOW`, z2.current = { active: true, heavy: e3, progress: 0 }, U.playSwing(e3);
      let n4 = t3.sneaking ? 1.75 : 1, r4 = e3 ? 1.45 : 1, i4 = (t3.equippedWeapon.enchantments ?? []).filter((e4) => e4.stat === `damage`).reduce((e4, t4) => e4 + t4.bonus, 0), a4 = t3.equippedWeapon.durability === 0 ? 0.7 : 1, o4 = Math.max(6, Math.round((t3.equippedWeapon.power + i4 + t3.attributes.agility * 0.25 + t3.skills.archery * 0.35) * r4 * n4 * a4 * (0.92 + Math.random() * 0.2)));
      if (t3.equippedWeapon.durability !== void 0) {
        let e4 = t3.equippedWeapon.tempered ? 0.5 : 1;
        Math.random() < e4 && (t3.equippedWeapon.durability = Math.max(0, t3.equippedWeapon.durability - 1));
      }
      je2.current.push({ id: `arrow_${Date.now()}_${Math.random()}`, x: t3.x + Math.cos(t3.angle) * 0.4, y: t3.y + Math.sin(t3.angle) * 0.4, vx: Math.cos(t3.angle) * 14, vy: Math.sin(t3.angle) * 14, damage: o4, fromPlayer: true, color: `#d4a359`, life: 2.2, kind: `arrow` }), t3.skills.archery = Math.min(99, t3.skills.archery + +(Math.random() < 0.28));
      return;
    }
    t3.actionLock = e3 ? 0.46 : 0.32, t3.anim = e3 ? `ATTACK_OVERHEAD` : `ATTACK_SWORD`, z2.current = { active: true, heavy: e3, progress: 0 }, U.playSwing(e3);
    let a3 = me2.current[he2.current], o3 = i3 === `dagger` ? e3 ? 1.65 : 1.45 : e3 ? 1.85 : 1.65, s3 = Math.cos(t3.angle), c3 = Math.sin(t3.angle);
    Ge2(e3 ? `heavy_slash` : `slash`, t3.x + s3 * 0.72, t3.y + c3 * 0.72, { zOffset: 0.48, scale: e3 ? 0.92 : 0.74, duration: e3 ? 0.32 : 0.24, flipX: t3.attackSide === `left` });
    let l3 = null, u3 = `enemy`, d3 = o3;
    for (let e4 of a3.enemies) {
      if (e4.state === `DEAD`) continue;
      let n4 = e4.x - t3.x, r4 = e4.y - t3.y, i4 = Math.hypot(n4, r4);
      i4 > d3 || n4 / Math.max(0.01, i4) * s3 + r4 / Math.max(0.01, i4) * c3 > 0.62 && (d3 = i4, l3 = e4, u3 = `enemy`);
    }
    if (!l3 && a3.animals) for (let e4 of a3.animals) {
      if (e4.dead) continue;
      let n4 = e4.x - t3.x, r4 = e4.y - t3.y, i4 = Math.hypot(n4, r4);
      i4 > d3 || n4 / Math.max(0.01, i4) * s3 + r4 / Math.max(0.01, i4) * c3 > 0.62 && (d3 = i4, l3 = e4, u3 = `animal`);
    }
    if (!l3) for (let e4 of a3.npcs) {
      if (e4.dead) continue;
      let n4 = e4.x - t3.x, r4 = e4.y - t3.y, i4 = Math.hypot(n4, r4);
      i4 > d3 || n4 / Math.max(0.01, i4) * s3 + r4 / Math.max(0.01, i4) * c3 > 0.68 && (d3 = i4, l3 = e4, u3 = `npc`);
    }
    if (l3) {
      let n4 = t3.sneaking ? 2 : 1, a4 = e3 ? 1.55 : 1, o4 = i3 === `axe` ? t3.skills.heavyArms : i3 === `staff` ? Math.max(t3.skills.destruction, t3.skills.longBlade) : t3.skills.longBlade, s4 = r3 ? 0 : (t3.equippedWeapon.enchantments ?? []).filter((e4) => e4.stat === `damage`).reduce((e4, t4) => e4 + t4.bonus, 0), c4 = !r3 && t3.equippedWeapon.durability === 0 ? 0.7 : 1, d4 = r3 ? 6 + Math.floor(t3.attributes.strength * 0.28) : t3.equippedWeapon.power + s4 + Math.floor(t3.attributes.strength * 0.22) + Math.floor(o4 * 0.25), f3 = Math.max(4, Math.round(d4 * a4 * n4 * c4 * (0.9 + Math.random() * 0.25)));
      if (U.playHit(), t3.weaponDrawn && t3.equippedWeapon && t3.equippedWeapon.durability !== void 0) {
        let e4 = t3.equippedWeapon.tempered ? 0.5 : 1;
        Math.random() < e4 && (t3.equippedWeapon.durability = Math.max(0, t3.equippedWeapon.durability - 1), t3.equippedWeapon.durability === 0 && Math.random() < 0.35 && V2(`Aviso: ${t3.equippedWeapon.name} est\xE1 desgastada! Procure um Ferreiro.`, `danger`));
      }
      if (i3 === `axe` ? t3.skills.heavyArms = Math.min(99, t3.skills.heavyArms + +(Math.random() < 0.24)) : i3 === `staff` ? (t3.mp = Math.min(t3.maxMp, t3.mp + 4), t3.skills.destruction = Math.min(99, t3.skills.destruction + +(Math.random() < 0.2))) : t3.skills.longBlade = Math.min(99, t3.skills.longBlade + +(Math.random() < 0.2)), u3 === `enemy`) {
        let e4 = l3;
        e4.hp -= f3, e4.archetype !== `dragon` && (e4.state = `HURT`, e4.anim = `HURT`, e4.animTime = 0, e4.stateTimer = 0.35), V2(`${t3.sneaking ? `Ataque Furtivo! ` : ``}Voc\xEA feriu ${e4.name} (${f3} dano).`, `combat`), e4.hp <= 0 && (e4.hp = 0, e4.state = `DEAD`, e4.anim = `DIE`, e4.animTime = 0, t3.gold += e4.goldValue, We2.current += 1, j2((e5) => ({ ...e5, enemiesSlain: We2.current })), t3.defeatedEnemies = t3.defeatedEnemies || {}, t3.defeatedEnemies[e4.archetype] = (t3.defeatedEnemies[e4.archetype] || 0) + 1, Ze2(e4.xpValue), V2(`${e4.name} tombou! +${e4.goldValue} ouro \xB7 +${e4.xpValue} XP. (Catalogado no Besti\xE1rio)`, `loot`), e4.bountyQuestId && (_2((t4) => t4.map((t5) => t5.id === e4.bountyQuestId ? { ...t5, progress: t5.goal } : t5)), V2(`Contrato de ca\xE7a atualizado \u2014 retorne ao contratante.`, `quest`)));
      } else if (u3 === `animal`) {
        let e4 = l3;
        if (e4.hp -= f3, e4.kind === `boar` || e4.kind === `wolf` ? e4.aggressive = true : (e4.angle = Math.atan2(e4.y - t3.y, e4.x - t3.x), e4.isMoving = true, e4.wanderTimer = 2.5), V2(`Voc\xEA atingiu ${e4.name} (${f3} dano).`, `combat`), e4.hp <= 0) {
          e4.hp = 0, e4.dead = true;
          let n5 = e4.kind === `rabbit` ? 12 : e4.kind === `deer` ? 22 : 34, r4 = e4.kind === `rabbit` ? 6 : e4.kind === `deer` ? 14 : 20;
          t3.gold += r4, Ze2(n5), V2(`${e4.name} abatido! +${r4} ouro \xB7 +${n5} XP.`, `loot`);
        }
      } else {
        let e4 = l3;
        e4.hp -= f3, e4.hostile = true, e4.disposition = 0, e4.anim = `HURT`, e4.animTimer = 0, t3.factionRep[e4.faction] = (t3.factionRep[e4.faction] || 0) - 25, V2(`Voc\xEA atacou ${e4.name} (${f3} dano)! A fac\xE7\xE3o reagiu.`, `danger`), e4.hp <= 0 && (e4.hp = 0, e4.dead = true, e4.anim = `DIE`, e4.animTimer = 0, t3.gold += 35, V2(`${e4.name} foi morto.`, `danger`));
      }
    } else {
      let n4 = Math.floor(t3.x + s3 * 1.15), r4 = Math.floor(t3.y + c3 * 1.15);
      vi(a3, n4, r4) === 5 && e3 && (yi(a3, n4, r4, 4, a3.depth === 0 ? L2.current : null), a3.openDoors[`${n4},${r4}`] = 1, U.playDoor(), V2(`Voc\xEA arrombou a porta trancada com um golpe pesado!`, `combat`));
    }
  }, [Ze2, V2, Ge2]), tt2 = (0, C.useCallback)((e3) => {
    let t3 = I2.current;
    if (t3.actionLock > 0 || t3.hp <= 0) return;
    let n3 = Ye(t3.classId)[e3];
    if (!n3) return;
    if (n3.resource === `mp` && t3.mp < n3.cost) {
      V2(`Magicka insuficiente para usar ${n3.name}.`, `danger`);
      return;
    }
    if (n3.resource === `stamina` && t3.stamina < n3.cost) {
      V2(`Vigor insuficiente para usar ${n3.name}!`, `danger`);
      return;
    }
    n3.resource === `mp` ? t3.mp -= n3.cost : t3.stamina -= n3.cost, t3.blocking = false;
    let r3 = me2.current[he2.current], i3 = t3.equippedAmulet?.name.includes(`S\xE1bio`) ? t3.equippedAmulet.power : 0, a3 = (e4, n4, i4 = 0, a4 = 0.42) => {
      if (e4.hp -= n4, e4.archetype !== `dragon` && (e4.state = `HURT`, e4.anim = `HURT`, e4.animTime = 0, e4.stateTimer = a4), i4 > 0 && r3 && e4.archetype !== `dragon`) {
        let n5 = Math.max(0.15, Math.hypot(e4.x - t3.x, e4.y - t3.y)), a5 = e4.x + (e4.x - t3.x) / n5 * i4, o4 = e4.y + (e4.y - t3.y) / n5 * i4;
        la(r3, Math.floor(a5), Math.floor(o4)) || (e4.x = a5, e4.y = o4);
      }
      if (e4.hp <= 0 && (e4.hp = 0, e4.state = `DEAD`, e4.anim = `DIE`, e4.animTime = 0, t3.gold += e4.goldValue, We2.current += 1, j2((e5) => ({ ...e5, enemiesSlain: We2.current })), t3.defeatedEnemies = t3.defeatedEnemies || {}, t3.defeatedEnemies[e4.archetype] = (t3.defeatedEnemies[e4.archetype] || 0) + 1, Ze2(e4.xpValue), e4.bountyQuestId)) {
        let t4 = L2.current?.pendingQuests.get(e4.bountyQuestId);
        t4 && (t4.progress = t4.goal), _2((t5) => t5.map((t6) => t6.id === e4.bountyQuestId ? { ...t6, progress: t6.goal } : t6));
      }
    }, o3 = (e4) => {
      if (r3) for (let n4 = 0; n4 < 4; n4++) {
        let n5 = t3.x + Math.cos(t3.angle) * (e4 / 4), i4 = t3.y + Math.sin(t3.angle) * (e4 / 4);
        if (!la(r3, Math.floor(n5), Math.floor(i4))) t3.x = n5, t3.y = i4;
        else break;
      }
    };
    switch (n3.behavior) {
      case `projectile_fire`:
      case `projectile_frost`:
      case `projectile_shadow`:
      case `projectile_holy`:
      case `projectile_arrow`:
      case `projectile_axe`: {
        t3.actionLock = 0.34, t3.anim = n3.behavior === `projectile_arrow` ? `ATTACK_BOW` : n3.behavior === `projectile_axe` ? `ATTACK_OVERHEAD` : `CAST`, t3.animTimer = 0, n3.behavior !== `projectile_arrow` && n3.behavior !== `projectile_axe` ? (Re2.current = 1, globalThis.__skillSnd && U.playCast()) : (z2.current = { active: true, heavy: false, progress: 0 }, globalThis.__skillSnd && U.playSwing(n3.behavior === `projectile_axe`));
        let e4 = n3.behavior === `projectile_frost` ? `frostbolt` : n3.behavior === `projectile_shadow` ? `shadow_bolt` : n3.behavior === `projectile_holy` ? `holy_bolt` : n3.behavior === `projectile_arrow` ? `arrow` : n3.behavior === `projectile_axe` ? `axe_throw` : `firebolt`, r4 = n3.behavior === `projectile_frost` || n3.behavior === `projectile_arrow` ? 11.4 : n3.behavior === `projectile_shadow` ? 10.6 : 9.2, a4 = n3.behavior === `projectile_frost` ? `#78dcff` : n3.behavior === `projectile_shadow` ? `#b784f5` : n3.behavior === `projectile_holy` ? `#f0cf6e` : n3.behavior === `projectile_arrow` ? `#e6dccb` : n3.behavior === `projectile_axe` ? `#d4dde6` : `#f28b30`, o4 = n3.behavior === `projectile_arrow` ? Math.round(16 + t3.equippedWeapon.power * 0.7 + t3.skills.archery * 0.38) : n3.behavior === `projectile_axe` ? Math.round(18 + t3.attributes.strength * 0.25 + t3.skills.heavyArms * 0.34) : n3.behavior === `projectile_shadow` ? Math.round((16 + t3.attributes.agility * 0.22 + t3.skills.stealth * 0.28 + i3) * (t3.sneaking ? 1.45 : 1)) : Math.round(18 + t3.attributes.intelligence * 0.26 + (n3.behavior === `projectile_holy` ? t3.skills.restoration * 0.34 : t3.skills.destruction * 0.36) + i3);
        je2.current.push({ id: `sk_${n3.id}_${Date.now()}_${Math.random()}`, x: t3.x + Math.cos(t3.angle) * 0.42, y: t3.y + Math.sin(t3.angle) * 0.42, vx: Math.cos(t3.angle) * r4, vy: Math.sin(t3.angle) * r4, damage: o4, fromPlayer: true, color: a4, life: 2.2, kind: e4, label: n3.name, angle: t3.angle }), n3.behavior === `projectile_arrow` ? t3.skills.archery = Math.min(99, t3.skills.archery + +(Math.random() < 0.28)) : n3.behavior === `projectile_axe` ? t3.skills.heavyArms = Math.min(99, t3.skills.heavyArms + +(Math.random() < 0.28)) : t3.skills.destruction = Math.min(99, t3.skills.destruction + +(Math.random() < 0.25));
        break;
      }
      case `arrow_fan`: {
        t3.actionLock = 0.4, t3.anim = `ATTACK_BOW`, t3.animTimer = 0, z2.current = { active: true, heavy: false, progress: 0 }, globalThis.__skillSnd && U.playSwing(false);
        let e4 = Math.round(11 + t3.equippedWeapon.power * 0.52 + t3.skills.archery * 0.26);
        for (let r4 of [-0.14, 0, 0.14]) {
          let i4 = t3.angle + r4;
          je2.current.push({ id: `fan_${Date.now()}_${r4}_${Math.random()}`, x: t3.x + Math.cos(i4) * 0.42, y: t3.y + Math.sin(i4) * 0.42, vx: Math.cos(i4) * 11.2, vy: Math.sin(i4) * 11.2, damage: e4, fromPlayer: true, color: `#e6dccb`, life: 1.8, kind: `arrow`, label: n3.name, angle: i4 });
        }
        t3.skills.archery = Math.min(99, t3.skills.archery + +(Math.random() < 0.35)), V2(`${n3.name} disparou 3 flechas!`, `combat`);
        break;
      }
      case `dash_strike`:
      case `shadow_step`:
      case `heavy_cleave`:
      case `shield_bash`: {
        !t3.weaponDrawn && n3.behavior !== `shield_bash` && (t3.weaponDrawn = true), t3.actionLock = 0.42, t3.anim = n3.behavior === `shield_bash` ? `DEFEND` : `ATTACK_OVERHEAD`, t3.animTimer = 0, z2.current = { active: true, heavy: true, progress: 0 }, globalThis.__skillSnd && U.playSwing(true), (n3.behavior === `dash_strike` || n3.behavior === `shadow_step`) && o3(1.35), n3.behavior === `shadow_step` && (t3.sneaking = true);
        let e4 = Math.max(t3.skills.longBlade, t3.skills.heavyArms, t3.skills.blocking), i4 = n3.behavior === `heavy_cleave` ? 1.45 : n3.behavior === `shadow_step` ? 1.35 : n3.behavior === `shield_bash` ? 0.95 : 1.25, s3 = Math.max(12, Math.round((t3.equippedWeapon.power + t3.attributes.strength * 0.25 + e4 * 0.3) * i4)), c3 = t3.x + Math.cos(t3.angle) * 0.85, l3 = t3.y + Math.sin(t3.angle) * 0.85;
        Ge2(n3.vfxKind, c3, l3, { zOffset: 0.44, scale: 0.98, duration: 0.36 });
        let u3 = 0;
        if (r3) for (let e5 of r3.enemies) {
          if (e5.state === `DEAD`) continue;
          let r4 = Math.hypot(e5.x - t3.x, e5.y - t3.y), i5 = Math.atan2(e5.y - t3.y, e5.x - t3.x), o4 = Math.abs(Math.atan2(Math.sin(i5 - t3.angle), Math.cos(i5 - t3.angle)));
          r4 <= 2.35 && (o4 <= 0.95 || r4 <= 1.25) && (u3 += 1, a3(e5, s3, n3.behavior === `shield_bash` ? 0.8 : 0.35, n3.behavior === `shield_bash` ? 0.95 : 0.45), Ge2(n3.vfxKind, e5.x, e5.y, { zOffset: 0.46, scale: 0.85, duration: 0.3 }));
        }
        u3 > 0 ? (globalThis.__skillSnd && U.playHit(), V2(`${n3.name} atingiu ${u3} alvo(s) (${s3} dano)!`, `combat`)) : V2(`Voc\xEA executou ${n3.name}.`, `info`);
        break;
      }
      case `wind_dash`:
        t3.actionLock = 0.28, t3.anim = `JUMP`, t3.animTimer = 0, o3(1.8), t3.mp = Math.min(t3.maxMp, t3.mp + 14), globalThis.__skillSnd && U.playChime(), Ge2(`holy`, t3.x, t3.y, { zOffset: 0.35, scale: 0.85, duration: 0.35 }), V2(`${n3.name}: avan\xE7o r\xE1pido e +14 Magicka.`, `loot`);
        break;
      case `heal_stamina`:
      case `heal_mana`:
      case `traveler_heal`:
      case `nature_heal`:
      case `sneak_heal`:
      case `war_cry`: {
        t3.actionLock = 0.36, t3.anim = n3.behavior === `war_cry` ? `SHOUT` : `CAST`, t3.animTimer = 0, Re2.current = 0.9, globalThis.__skillSnd && U.playChime();
        let e4 = n3.behavior === `sneak_heal` ? 20 : n3.behavior === `war_cry` ? 18 : 26, i4 = Math.round(e4 + t3.skills.restoration * 0.6 + t3.attributes.willpower * 0.25);
        if (t3.hp = Math.min(t3.maxHp, t3.hp + i4), n3.behavior === `heal_stamina` || n3.behavior === `nature_heal`) t3.stamina = Math.min(t3.maxStamina, t3.stamina + 26);
        else if (n3.behavior === `traveler_heal`) t3.stamina = Math.min(t3.maxStamina, t3.stamina + 20), t3.torchFuel = Math.min(100, t3.torchFuel + 15);
        else if (n3.behavior === `heal_mana`) t3.stamina = Math.min(t3.maxStamina, t3.stamina + 22);
        else if (n3.behavior === `sneak_heal`) t3.sneaking = true;
        else if (n3.behavior === `war_cry` && r3) {
          t3.mp = Math.min(t3.maxMp, t3.mp + 12);
          for (let e5 of r3.enemies) e5.state !== `DEAD` && e5.archetype !== `dragon` && Math.hypot(e5.x - t3.x, e5.y - t3.y) <= 2.6 && (e5.state = `HURT`, e5.stateTimer = 0.9, e5.attackCooldown = Math.max(e5.attackCooldown, 1.2));
        }
        t3.skills.restoration = Math.min(99, t3.skills.restoration + +(Math.random() < 0.45)), Ge2(n3.vfxKind, t3.x + Math.cos(t3.angle) * 0.25, t3.y + Math.sin(t3.angle) * 0.25, { zOffset: 0.45, scale: 1.05, duration: 0.55 }), V2(`${n3.name} restaurou +${i4} Vida!`, `loot`);
        break;
      }
      case `aoe_wave`:
      case `aoe_shadow`:
      case `lightning_nearest`: {
        let spent = t3.mp + n3.cost;
        t3.mp = 0;
        let target = null, best = 1 / 0;
        if (r3) for (let e4 of r3.enemies) {
          if (e4.state === `DEAD`) continue;
          let d3 = Math.hypot(e4.x - t3.x, e4.y - t3.y);
          d3 <= 12 && d3 < best && (best = d3, target = e4);
        }
        if (!target) {
          t3.mp = Math.min(t3.maxMp, spent);
          V2(`Nenhum inimigo ao alcance para o Raio Celestial.`, `danger`);
          break;
        }
        t3.actionLock = 0.46, t3.anim = `CAST`, t3.animTimer = 0, Re2.current = 1, globalThis.__skillSnd && U.playCast();
        let dmg = Math.max(8, Math.round(6 + spent * 0.5 + t3.attributes.intelligence * 0.26 + t3.skills.destruction * 0.32));
        Ge2(`lightning_strike`, target.x, target.y, { zOffset: 0, scale: 1.1, duration: 0.7 });
        a3(target, dmg, 0, 0.6);
        globalThis.__skillSnd && U.playHit();
        V2(`Raio Celestial atingiu ${target.name} (${dmg} dano) com ${spent} de Magicka!`, `combat`);
        break;
      }
      case `aoe_arcane`:
      case `aoe_holy`:
      case `thorn_burst`:
      case `seismic_slam`: {
        !t3.weaponDrawn && n3.behavior === `seismic_slam` && (t3.weaponDrawn = true), t3.actionLock = 0.46, t3.anim = n3.resource === `mp` ? `CAST` : `ATTACK_OVERHEAD`, t3.animTimer = 0, n3.resource === `mp` ? (Re2.current = 1, globalThis.__skillSnd && U.playCast()) : (z2.current = { active: true, heavy: true, progress: 0 }, globalThis.__skillSnd && U.playSwing(true)), Ge2(n3.vfxKind, t3.x + Math.cos(t3.angle) * 0.55, t3.y + Math.sin(t3.angle) * 0.55, { zOffset: 0.35, scale: 1.25, duration: 0.48 });
        let e4 = n3.resource === `mp` ? t3.attributes.intelligence * 0.26 + t3.skills.destruction * 0.32 + i3 : t3.attributes.strength * 0.26 + Math.max(t3.skills.longBlade, t3.skills.heavyArms, t3.skills.archery) * 0.32, o4 = Math.max(14, Math.round(14 + t3.equippedWeapon.power * 0.6 + e4)), s3 = 0;
        if (r3) for (let e5 of r3.enemies) e5.state !== `DEAD` && Math.hypot(e5.x - t3.x, e5.y - t3.y) <= 2.75 && (s3 += 1, a3(e5, o4, 0.55, 0.58), Ge2(n3.vfxKind, e5.x, e5.y, { zOffset: 0.46, scale: 0.85, duration: 0.34 }));
        n3.behavior === `aoe_holy` ? (t3.hp = Math.min(t3.maxHp, t3.hp + 14), s3 > 0 && t3.classId === `pilgrim` && (t3.gold += s3 * 6)) : n3.behavior === `aoe_wave` && (t3.breath = t3.maxBreath), s3 > 0 ? (globalThis.__skillSnd && U.playHit(), V2(`${n3.name} atingiu ${s3} inimigo(s) por ${o4} dano!`, `combat`)) : V2(`Voc\xEA desencadeou ${n3.name}!`, `info`);
        break;
      }
    }
    s2({ ...t3 });
  }, [Ze2, V2, Ge2]), nt2 = (0, C.useCallback)(() => {
    let e3 = I2.current, t3 = e3.inventory.find((e4) => e4.kind === `potion_hp`);
    t3 ? (U.playPickup(), e3.hp = Math.min(e3.maxHp, e3.hp + t3.power), e3.anim = `ITEM_USE`, e3.animTimer = 0, e3.actionLock = 0.35, t3.qty > 1 ? --t3.qty : e3.inventory = e3.inventory.filter((e4) => e4.id !== t3.id), V2(`Bebeu ${t3.name} (+${t3.power} Vida).`, `loot`), s2({ ...e3 })) : V2(`Sem Po\xE7\xF5es de Vitalidade na mochila.`, `info`);
  }, [V2]), rt2 = (0, C.useCallback)((e3) => {
    let t3 = I2.current;
    if (U.playUiClick(), e3.kind === `potion_hp`) t3.hp = Math.min(t3.maxHp, t3.hp + e3.power), e3.qty > 1 ? --e3.qty : t3.inventory = t3.inventory.filter((t4) => t4.id !== e3.id), V2(`Restaurou +${e3.power} Vida.`, `loot`);
    else if (e3.kind === `potion_mp`) t3.mp = Math.min(t3.maxMp, t3.mp + e3.power), e3.qty > 1 ? --e3.qty : t3.inventory = t3.inventory.filter((t4) => t4.id !== e3.id), V2(`Restaurou +${e3.power} Magicka.`, `loot`);
    else if (e3.kind === `potion_breath`) t3.breath = t3.maxBreath, t3.waterBuffTimer = e3.power, e3.qty > 1 ? --e3.qty : t3.inventory = t3.inventory.filter((t4) => t4.id !== e3.id), V2(`F\xF4lego Aqu\xE1tico ativado por ${e3.power}s!`, `loot`);
    else if (e3.kind === `torch`) t3.torchFuel = Math.min(100, t3.torchFuel + e3.power), e3.qty > 1 ? --e3.qty : t3.inventory = t3.inventory.filter((t4) => t4.id !== e3.id), V2(`Tocha reabastecida com \xF3leo.`, `info`);
    else if (e3.kind === `repair_kit` || e3.kind === `consumable`) {
      let n3 = [t3.equippedWeapon, t3.equippedArmor, ...t3.equippedHelmet ? [t3.equippedHelmet] : []].filter((e4) => (e4.durability ?? 100) < (e4.maxDurability ?? 100));
      if (n3.length === 0) {
        V2(`Todos os equipamentos em uso j\xE1 est\xE3o com 100% de durabilidade.`, `info`);
        return;
      }
      n3.sort((e4, t4) => (e4.durability ?? 100) - (t4.durability ?? 100));
      let r3 = n3[0], i3 = r3.maxDurability ?? 100;
      r3.durability = Math.min(i3, (r3.durability ?? 100) + (e3.power || 45)), e3.qty > 1 ? --e3.qty : t3.inventory = t3.inventory.filter((t4) => t4.id !== e3.id), U.playChime(), V2(`${r3.name} reparado para ${Math.round(r3.durability)}% com ${e3.name}.`, `loot`);
    } else if (e3.kind === `weapon`) {
      let n3 = t3.equippedWeapon;
      t3.equippedWeapon = { ...e3, qty: 1, durability: e3.durability ?? 100, maxDurability: e3.maxDurability ?? 100 }, t3.weaponDrawn = true, t3.inventory = t3.inventory.filter((t4) => t4.id !== e3.id), t3.inventory = et(t3.inventory, n3), V2(`Equipou ${e3.name}.`, `info`);
    } else if (e3.kind === `armor`) {
      let n3 = t3.equippedArmor;
      t3.equippedArmor = { ...e3, qty: 1, durability: e3.durability ?? 100, maxDurability: e3.maxDurability ?? 100 }, t3.inventory = t3.inventory.filter((t4) => t4.id !== e3.id), t3.inventory = et(t3.inventory, n3), V2(`Vestiu ${e3.name}.`, `info`);
    } else if (e3.kind === `helmet`) {
      let n3 = t3.equippedHelmet;
      t3.equippedHelmet = { ...e3, qty: 1, durability: e3.durability ?? 100, maxDurability: e3.maxDurability ?? 100 }, t3.inventory = t3.inventory.filter((t4) => t4.id !== e3.id), n3 && (t3.inventory = et(t3.inventory, n3)), V2(`Equipou ${e3.name}.`, `info`);
    } else if (e3.kind === `amulet`) {
      let n3 = t3.equippedAmulet;
      t3.equippedAmulet = { ...e3, qty: 1 }, t3.inventory = t3.inventory.filter((t4) => t4.id !== e3.id), n3 && (t3.inventory = et(t3.inventory, n3)), V2(`Equipou ${e3.name}.`, `info`);
    }
    s2({ ...t3 });
  }, [V2]), it2 = (0, C.useCallback)((e3) => {
    let t3 = I2.current;
    if (e3 === `helmet` && t3.equippedHelmet) {
      let e4 = t3.equippedHelmet;
      t3.inventory = et(t3.inventory, e4), t3.equippedHelmet = null, U.playUiClick(), V2(`Removeu ${e4.name}.`, `info`);
    } else if (e3 === `amulet` && t3.equippedAmulet) {
      let e4 = t3.equippedAmulet;
      t3.inventory = et(t3.inventory, e4), t3.equippedAmulet = null, U.playUiClick(), V2(`Removeu ${e4.name}.`, `info`);
    }
    s2({ ...t3 });
  }, [V2]), at2 = (0, C.useCallback)(() => {
    let e3 = I2.current;
    e3.weaponDrawn = !e3.weaponDrawn, e3.weaponDrawn || (e3.blocking = false), U.playUiClick(), V2(e3.weaponDrawn ? `Voc\xEA sacou sua arma.` : `Voc\xEA guardou sua arma.`, `info`), s2({ ...e3 });
  }, [V2]), ot2 = (0, C.useCallback)(() => {
    let e3 = I2.current, t3 = me2.current[he2.current];
    if (!t3 || e3.hp <= 0) return;
    if (he2.current > 0) {
      V2(`\xC9 arriscado demais acampar dentro de uma masmorra!`, `danger`);
      return;
    }
    if (e3.inWater || e3.diving) {
      V2(`Saia da \xE1gua antes de descansar.`, `danger`);
      return;
    }
    if (t3.enemies.some((t4) => t4.state !== `DEAD` && Math.hypot(t4.x - e3.x, t4.y - e3.y) < 7.5)) {
      V2(`H\xE1 inimigos pr\xF3ximos! Afaste-se ou derrote-os antes de descansar.`, `danger`);
      return;
    }
    let n3 = Ti(t3, e3.x, e3.y), r3 = n3 === `city` || n3 === `temple`, i3 = r3 ? 0.95 : 0.6;
    if (e3.hp = Math.min(e3.maxHp, Math.round(e3.hp + e3.maxHp * i3)), e3.mp = Math.min(e3.maxMp, Math.round(e3.mp + e3.maxMp * i3)), e3.stamina = e3.maxStamina, e3.breath = e3.maxBreath, ve2.current = (ve2.current + 4) % 24, U.playChime(), !r3 && (ve2.current >= 19 || ve2.current < 5.5) && Math.random() < 0.35) {
      let e4 = gi(t3);
      e4.length > 0 ? (t3.enemies.push(e4[0]), V2(`Voc\xEA descansou por 4 horas, mas uma criatura noturna rondou o acampamento!`, `danger`)) : V2(`Voc\xEA acampou por 4 horas e recuperou suas for\xE7as.`, `quest`);
    } else V2(r3 ? `Voc\xEA descansou em abrigo seguro por 4 horas. Sa\xFAde e Magicka restauradas!` : `Voc\xEA acampou por 4 horas e recuperou parte de suas for\xE7as.`, `quest`);
    d2(ve2.current), s2({ ...e3 });
  }, [V2]), st2 = (0, C.useCallback)((e3) => {
    if (he2.current > 0 || !L2.current) {
      V2(`Saia da masmorra para a superf\xEDcie antes de usar Viagem R\xE1pida.`, `danger`);
      return;
    }
    let t3 = I2.current, n3 = L2.current.syncActiveWindow(e3.x, e3.y);
    me2.current[0] = n3.floor, ue2.current = n3.currentChunk.key, R2.current = n3.currentChunk.kingdomId, zkLastRoomIdRef.current = null, t3.x = e3.x, t3.y = e3.y, t3.z = wi(n3.floor, e3.x, e3.y), t3.diving = false, t3.inWater = false, t3.kingdomId = n3.currentChunk.kingdomId, je2.current = [], ve2.current = (ve2.current + 3) % 24, qe2(n3.floor, t3.x, t3.y), U.playChime(), l2({ ...n3.floor }), d2(ve2.current), s2({ ...t3 }), r2(`PLAYING`), V2(`Viagem r\xE1pida conclu\xEDda at\xE9 ${e3.name}.`, `quest`);
  }, [V2, qe2]), ct2 = (0, C.useCallback)((e3) => {
    let t3 = Vr(I2.current, e3);
    t3 ? (I2.current = t3, U.playChime(), s2({ ...t3 }), V2(`Produzido na oficina: ${e3.result.name}!`, `loot`)) : V2(`Ingredientes ou ouro insuficientes.`, `danger`);
  }, [V2]), lt2 = (0, C.useCallback)((e3, t3 = false) => {
    let n3 = I2.current, r3 = null;
    if (r3 = e3 === `weapon` ? n3.equippedWeapon : e3 === `armor` ? n3.equippedArmor : e3 === `helmet` ? n3.equippedHelmet : n3.inventory.find((t4) => t4.id === e3) || null, !r3) return;
    let i3 = r3.durability ?? 100, a3 = r3.maxDurability ?? 100;
    if (i3 >= a3) {
      V2(`${r3.name} j\xE1 est\xE1 com 100% de durabilidade.`, `info`);
      return;
    }
    if (t3) {
      let e4 = n3.inventory.find((e5) => e5.kind === `repair_kit` || e5.name.includes(`Kit de Reparo`));
      if (!e4) {
        V2(`Nenhum Kit de Reparo dispon\xEDvel na mochila.`, `danger`);
        return;
      }
      e4.qty > 1 ? --e4.qty : n3.inventory = n3.inventory.filter((t4) => t4.id !== e4.id), r3.durability = Math.min(a3, i3 + 45), U.playChime(), s2({ ...n3 }), V2(`${r3.name} reparado para ${Math.round(r3.durability)}% com Kit de Reparo.`, `loot`);
      return;
    }
    let o3 = Hr(r3);
    n3.gold < o3 ? V2(`Ouro insuficiente para consertar (${o3} moedas necess\xE1rias).`, `danger`) : (n3.gold -= o3, r3.durability = a3, r3.tempered = true, U.playChime(), s2({ ...n3 }), V2(`Ferreiro consertou e temperou ${r3.name} por ${o3} ouro (desgaste reduzido pela metade!).`, `loot`));
  }, [V2]), ut2 = (0, C.useCallback)((e3, t3) => {
    let n3 = I2.current, r3 = e3 === `weapon` ? n3.equippedWeapon : n3.equippedArmor;
    if (!r3) return;
    if (r3.enchantments?.some((e4) => e4.id === t3.id)) {
      V2(`${r3.name} j\xE1 possui este encantamento.`, `info`);
      return;
    }
    if (n3.gold < t3.goldCost || zr(n3, t3.essenceName) < 1) {
      V2(`Ouro ou ess\xEAncia insuficiente para encantar este item.`, `danger`);
      return;
    }
    n3.gold -= t3.goldCost;
    let i3 = 1;
    for (let e4 of n3.inventory) e4.name === t3.essenceName && i3 > 0 && (--e4.qty, --i3);
    n3.inventory = n3.inventory.filter((e4) => e4.qty > 0);
    let a3 = r3.enchantments ? [...r3.enchantments] : [];
    t3.bonusDamage ? a3.push({ id: t3.id, name: t3.name, bonusDesc: t3.statBonus, stat: `damage`, bonus: t3.bonusDamage }) : t3.bonusArmor ? a3.push({ id: t3.id, name: t3.name, bonusDesc: t3.statBonus, stat: `armor`, bonus: t3.bonusArmor }) : t3.bonusMaxMp && a3.push({ id: t3.id, name: t3.name, bonusDesc: t3.statBonus, stat: `maxMp`, bonus: t3.bonusMaxMp }), t3.bonusMaxHp && (n3.maxHp += t3.bonusMaxHp, n3.hp = Math.min(n3.maxHp, n3.hp + t3.bonusMaxHp), a3.push({ id: `${t3.id}_hp`, name: t3.name, bonusDesc: `+${t3.bonusMaxHp} Vida M\xE1x.`, stat: `maxHp`, bonus: t3.bonusMaxHp })), t3.bonusMaxMp && (n3.maxMp += t3.bonusMaxMp, n3.mp = Math.min(n3.maxMp, n3.mp + t3.bonusMaxMp)), t3.bonusRegen && a3.push({ id: `${t3.id}_regen`, name: t3.name, bonusDesc: `+${t3.bonusRegen} Regen MP/s`, stat: `regenMp`, bonus: t3.bonusRegen }), r3.enchantments = a3, U.playChime(), s2({ ...n3 }), V2(`${r3.name} foi imbu\xEDdo com ${t3.name} (${t3.statBonus})!`, `quest`);
  }, [V2]), dt2 = (0, C.useCallback)(() => {
    let e3 = I2.current, t3 = me2.current[he2.current];
    if (!t3 || e3.hp <= 0) return;
    let n3 = null, i3 = 2;
    for (let r3 of t3.npcs) {
      if (r3.dead || r3.hostile) continue;
      let t4 = Math.hypot(r3.x - e3.x, r3.y - e3.y);
      t4 < i3 && (i3 = t4, n3 = r3);
    }
    if (n3) {
      if (U.playUiClick(), document.pointerLockElement && document.exitPointerLock(), n3.questId && !Ae2.current.some((e4) => e4.id === n3.questId)) {
        let e4 = L2.current?.pendingQuests.get(n3.questId);
        if (e4) {
          let t4 = [...Ae2.current, e4];
          Ae2.current = t4, _2(t4);
        }
      }
      e3.anim = `TALK`, n3.memory.metCount += 1, x2(n3), r2(`DIALOGUE`);
      return;
    }
    if (t3.craftingStations) {
      let n4 = t3.craftingStations.find((t4) => Math.hypot(t4.x - e3.x, t4.y - e3.y) < 1.85);
      if (n4) {
        U.playUiClick(), document.pointerLockElement && document.exitPointerLock(), h2(n4.kind), r2(`CRAFTING`);
        return;
      }
    }
    if (t3.harvestNodes) {
      let n4 = t3.harvestNodes.find((t4) => !t4.collected && Math.hypot(t4.x - e3.x, t4.y - e3.y) < 1.75);
      if (n4) {
        if (n4.underwater && !e3.diving && !e3.inWater) {
          V2(`Entre e mergulhe no lago para coletar esta p\xE9rola!`, `info`);
          return;
        }
        n4.collected = true, e3.anim = `PICK_UP`, e3.animTimer = 0, e3.actionLock = 0.3, e3.inventory = et(e3.inventory, { id: `reagent_${n4.reagentName}`, name: n4.reagentName, kind: `reagent`, description: n4.kind === `ore` ? `Min\xE9rio bruto para forjar armas e gazuas.` : `Ingrediente natural usado na Mesa de Alquimia para po\xE7\xF5es.`, value: n4.kind === `pearl` ? 28 : 14, power: 1, qty: 1 }), U.playPickup(), Ze2(8), V2(`Coletou ${n4.reagentName} (+8 XP).`, `loot`), s2({ ...e3 });
        return;
      }
    }
    for (let n4 of t3.chests) if (!n4.opened && Math.hypot(n4.x - e3.x, n4.y - e3.y) < 1.65) {
      if (n4.locked) {
        let t5 = e3.inventory.find((e4) => e4.kind === `lockpick`);
        if (!t5) {
          V2(`Ba\xFA trancado! Voc\xEA precisa de uma Gazua de Ferro.`, `danger`);
          return;
        }
        let r3 = Math.min(92, 35 + e3.skills.lockpicking + Math.floor(e3.attributes.agility * 0.4));
        if (Math.random() * 100 > r3) {
          t5.qty > 1 ? --t5.qty : e3.inventory = e3.inventory.filter((e4) => e4.id !== t5.id), U.playHit(), V2(`A gazua quebrou na fechadura! Tente novamente.`, `danger`), s2({ ...e3 });
          return;
        }
        n4.locked = false, e3.skills.lockpicking = Math.min(99, e3.skills.lockpicking + 2), V2(`Fechadura destrancada com per\xEDcia!`, `loot`);
      }
      n4.opened = true, e3.anim = `PICK_UP`, e3.animTimer = 0, e3.actionLock = 0.35, e3.gold += n4.gold;
      for (let t5 of n4.items) e3.inventory = et(e3.inventory, t5);
      U.playPickup();
      let t4 = n4.items.map((e4) => e4.name).join(`, `);
      V2(`Ba\xFA saqueado: +${n4.gold} ouro${t4 ? ` e ${t4}` : ``}.`, `loot`), s2({ ...e3 });
      return;
    }
    for (let n4 of t3.shrines) if (!n4.used && Math.hypot(n4.x - e3.x, n4.y - e3.y) < 1.7) {
      if (n4.used = true, n4.corrupted) {
        if (n4.corrupted = false, U.playChime(), e3.hp = Math.min(e3.maxHp, e3.hp + 35), e3.mp = Math.min(e3.maxMp, e3.mp + 35), V2(`Voc\xEA purificou ${n4.name}! B\xEAn\xE7\xE3o restaurada.`, `quest`), n4.questId) {
          let e4 = L2.current?.pendingQuests.get(n4.questId);
          e4 && (e4.progress = e4.goal), _2((e5) => e5.map((e6) => e6.id === n4.questId ? { ...e6, progress: e6.goal } : e6));
        }
      } else U.playChime(), e3.hp = e3.maxHp, e3.mp = e3.maxMp, e3.stamina = e3.maxStamina, V2(`${n4.name} restaurou toda sua Vida e Magicka.`, `quest`);
      s2({ ...e3 });
      return;
    }
    let a3 = Math.cos(e3.angle), o3 = Math.sin(e3.angle), c3 = t3.depth === 0 ? L2.current : null, zkPX = e3.x, zkPY = e3.y;
    for (let n4 of [0.95, 1.35]) {
      let r3 = Math.floor(e3.x + a3 * n4), i4 = Math.floor(e3.y + o3 * n4), l3 = vi(t3, r3, i4);
      if (l3) {
        if (l3 === 4) {
          let e4 = `${r3},${i4}`, n5 = t3.openDoors[e4] ?? 0;
          if (n5 > 0.5 && Math.hypot(zkPX - r3 - 0.5, zkPY - i4 - 0.5) < 1.1) {
            V2(`Algu\xE9m est\xE1 na porta; ela n\xE3o pode fechar agora.`, `info`);
            return;
          }
          let rm = t3.rooms?.find((q) => q.doorX === r3 && q.doorY === i4);
          let rlbl = rm ? ` de ${rm.label}` : ``;
          t3.openDoors[e4] = n5 > 0.5 ? 0 : 1, U.playDoor(), V2(n5 > 0.5 ? `Porta${rlbl} fechada.` : `Porta${rlbl} aberta.`, `info`);
          return;
        }
        if (l3 === 5) {
          let n5 = e3.inventory.find((e4) => e4.kind === `lockpick`);
          if (!n5) {
            V2(`Porta trancada! Use uma Gazua ou golpeie com Ataque Pesado (tecla 2).`, `danger`);
            return;
          }
          let a4 = Math.min(92, 35 + e3.skills.lockpicking + Math.floor(e3.attributes.agility * 0.4));
          Math.random() * 100 <= a4 ? (yi(t3, r3, i4, 4, c3), t3.openDoors[`${r3},${i4}`] = 1, e3.skills.lockpicking = Math.min(99, e3.skills.lockpicking + 2), U.playDoor(), V2(`Porta destrancada com a gazua!`, `loot`)) : (n5.qty > 1 ? --n5.qty : e3.inventory = e3.inventory.filter((e4) => e4.id !== n5.id), U.playHit(), V2(`A gazua quebrou na fechadura.`, `danger`)), s2({ ...e3 });
          return;
        }
        if (l3 === 6) {
          yi(t3, r3, i4, 0, c3), U.playSecret(), Ze2(35), V2(`Passagem secreta revelada na alvenaria!`, `quest`);
          return;
        }
        if (l3 === 7) {
          Xe2(he2.current + 1, { tx: r3, ty: i4 });
          return;
        }
        if (l3 === 8 && he2.current > 0) {
          Xe2(he2.current - 1);
          return;
        }
      }
    }
  }, [Ze2, Xe2, V2]);
  if ((0, C.useEffect)(() => {
    let e3 = (e4) => {
      if (e4.target instanceof HTMLInputElement || e4.target instanceof HTMLTextAreaElement) return;
      let t4 = e4.code;
      if (Pe2.current[t4] = true, t4 === `Escape`) He2.current !== `PLAYING` && He2.current !== `TITLE_MENU` && He2.current !== `GAME_OVER` && (r2(`PLAYING`), x2(null));
      else if (t4 === `KeyM` && (He2.current === `PLAYING` || He2.current === `AUTOMAP`)) e4.preventDefault(), r2((e5) => e5 === `AUTOMAP` ? `PLAYING` : `AUTOMAP`);
      else if (t4 === `KeyB` && (He2.current === `PLAYING` || He2.current === `INVENTORY`)) e4.preventDefault(), r2((e5) => e5 === `INVENTORY` ? `PLAYING` : `INVENTORY`);
      else if (t4 === `KeyJ` && (He2.current === `PLAYING` || He2.current === `CHARACTER_SHEET`)) e4.preventDefault(), E2(`quests`), r2((e5) => e5 === `CHARACTER_SHEET` ? `PLAYING` : `CHARACTER_SHEET`);
      else if ((t4 === `KeyI` || t4 === `Tab`) && (He2.current === `PLAYING` || He2.current === `CHARACTER_SHEET`)) e4.preventDefault(), E2(`stats`), r2((e5) => e5 === `CHARACTER_SHEET` ? `PLAYING` : `CHARACTER_SHEET`);
      else if (t4 === `KeyK` && (He2.current === `PLAYING` || He2.current === `CRAFTING`)) e4.preventDefault(), h2(`alchemy`), r2((e5) => e5 === `CRAFTING` ? `PLAYING` : `CRAFTING`);
      else if (He2.current === `PLAYING`) {
        if (t4 === `KeyP` || t4 === `F5`) {
          e4.preventDefault();
          let t5 = I2.current;
          t5.cameraMode = t5.cameraMode === `third` ? `first` : `third`, U.playUiClick(), V2(t5.cameraMode === `third` ? `C\xE2mera alterada para 3\xAA Pessoa.` : `C\xE2mera alterada para 1\xAA Pessoa.`, `info`), s2({ ...t5 });
        } else if (t4 === `KeyE`) e4.preventDefault(), dt2();
        else if (t4 === `KeyF` || t4 === `Digit1`) Qe2(false);
        else if (t4 === `Digit2`) Qe2(true);
        else if (t4 === `Digit4` || t4 === `KeyR`) tt2(0);
        else if (t4 === `Digit5` || t4 === `KeyH`) nt2();
        else if (t4 === `Digit6`) tt2(1);
        else if (t4 === `Digit7`) tt2(2);
        else if (t4 === `Digit8`) tt2(3);
        else if (t4 === `KeyC`) {
          let e5 = I2.current;
          e5.inWater ? (e5.diving = !e5.diving, V2(e5.diving ? `Voc\xEA mergulhou sob as \xE1guas.` : `Voc\xEA subiu \xE0 superf\xEDcie.`, `info`)) : e5.sneaking = !e5.sneaking, U.playUiClick();
        } else if (t4 === `KeyX`) e4.preventDefault(), at2();
        else if (t4 === `KeyZ`) e4.preventDefault(), ot2();
        else if (t4 === `KeyV` || t4 === `Home`) I2.current.pitch = 0;
        else if (t4 === `Space`) {
          e4.preventDefault();
          let t5 = I2.current;
          t5.jumpZ === 0 && !t5.diving && (t5.jumpVel = 2.55 + Math.min(0.65, t5.skills.acrobatics * 8e-3), t5.anim = `JUMP`, t5.animTimer = 0, Math.random() < 0.25 && (t5.skills.acrobatics = Math.min(99, t5.skills.acrobatics + 1)));
        }
      }
    }, t3 = (e4) => {
      Pe2.current[e4.code] = false;
    }, n3 = (e4) => {
      He2.current === `PLAYING` && document.pointerLockElement === ie2.current && (I2.current.angle += e4.movementX * 26e-4, I2.current.pitch = Math.max(-110, Math.min(110, I2.current.pitch - e4.movementY * 0.42)));
    }, i3 = () => {
      Pe2.current = {}, Fe2.current = { forward: 0, strafe: 0 }, Ie2.current = false, Ue2.current.active = false, Ue2.current.pointerId = null;
    }, a3 = () => {
      document.hidden && i3();
    }, o3 = () => {
      Ue2.current.active = false, Ue2.current.pointerId = null;
    };
    return window.addEventListener(`keydown`, e3), window.addEventListener(`keyup`, t3), window.addEventListener(`mousemove`, n3), window.addEventListener(`blur`, i3), window.addEventListener(`mouseup`, o3), document.addEventListener(`visibilitychange`, a3), document.addEventListener(`pointerlockchange`, i3), () => {
      window.removeEventListener(`keydown`, e3), window.removeEventListener(`keyup`, t3), window.removeEventListener(`mousemove`, n3), window.removeEventListener(`blur`, i3), window.removeEventListener(`mouseup`, o3), document.removeEventListener(`visibilitychange`, a3), document.removeEventListener(`pointerlockchange`, i3);
    };
  }, [tt2, dt2, ot2, Qe2, V2, at2, nt2]), (0, C.useEffect)(() => {
    se2.current ||= new sa();
    let t3 = 0, n3 = performance.now(), i3 = 0, a3 = (o3) => {
      let c3 = Math.min(0.05, (o3 - n3) / 1e3);
      n3 = o3;
      let l3 = o3 / 1e3;
      if (He2.current === `PLAYING`) {
        let t4 = I2.current, n4 = me2.current[he2.current];
        if (n4 && t4.hp > 0) {
          let a4 = Pe2.current, o4 = [...t4.equippedWeapon.enchantments ?? [], ...t4.equippedArmor.enchantments ?? []], u3 = o4.filter((e3) => e3.stat === `regenMp`).reduce((e3, t5) => e3 + t5.bonus, 0), f3 = o4.filter((e3) => e3.stat === `regenHp`).reduce((e3, t5) => e3 + t5.bonus, 0);
          if (t4.mp = Math.min(t4.maxMp, t4.mp + c3 * (1.8 + t4.attributes.intelligence * 0.03 + u3)), f3 > 0 && (t4.hp = Math.min(t4.maxHp, t4.hp + c3 * f3)), t4.stamina = Math.min(t4.maxStamina, t4.stamina + c3 * (t4.blocking ? 4.5 : t4.weaponDrawn ? 14 : 20)), t4.torchFuel = n4.depth === 0 ? Math.min(100, t4.torchFuel + c3 * 1.5) : Math.max(25, t4.torchFuel - c3 * 0.25), t4.hurtFlash = Math.max(0, t4.hurtFlash - c3 * 2.2), t4.actionLock = Math.max(0, t4.actionLock - c3), t4.animTimer += c3, Re2.current = Math.max(0, Re2.current - c3 * 2.8), z2.current.active && (z2.current.progress += c3 * (z2.current.heavy ? 2.5 : 3.6), z2.current.progress >= 1 && (z2.current.active = false, z2.current.progress = 0)), t4.blocking = false, n4.depth === 0) {
            if (ve2.current = (ve2.current + c3 / 12 * (ve2.current >= 18.5 || ve2.current < 6 ? 0.5 : 1)) % 24, Se2.current -= c3, Se2.current <= 0) {
              Se2.current = 38 + Math.random() * 28;
              let e4 = Ti(n4, t4.x, t4.y), r3 = Le[t4.kingdomId ?? `daggerford`], i4 = (e4 === `mountain` || e4 === `tundra` || e4 === `hills`) && r3.weatherPool.includes(`snow`) ? [`clear`, `mist`, `snow`, `snow`, `rain`] : r3.weatherPool, a5 = i4[Math.floor(Math.random() * i4.length)];
              if ((ve2.current >= 18.5 || ve2.current < 6) && (a5 === `rain` || a5 === `storm`) && Math.random() < 0.7) a5 = `clear`;
              a5 !== xe2.current && (xe2.current = a5, V2(`O clima mudou para ${ua[a5]}.`, `info`));
            }
            let e3 = ve2.current;
            if (e3 >= 19 || e3 < 5.5) {
              if (Ce2.current || (Ce2.current = true, V2(`A noite caiu sobre Iliac! Criaturas noturnas surgiram fora das muralhas.`, `danger`)), n4.enemies.filter((e4) => e4.isNightCreature && e4.state !== `DEAD`).length < 4) {
                let e4 = gi(n4);
                e4.length > 0 && n4.enemies.push(...e4);
              }
            } else Ce2.current && (Ce2.current = false, n4.enemies = n4.enemies.filter((e4) => !e4.isNightCreature || e4.state === `DEAD`), V2(`O amanhecer dissipou as criaturas da noite.`, `info`));
          }
          (a4.KeyT || a4.PageUp) && (t4.pitch = Math.min(110, t4.pitch + 125 * c3)), (a4.KeyG || a4.PageDown) && (t4.pitch = Math.max(-110, t4.pitch - 125 * c3));
          let m3 = 2.4, h3 = false, g3 = false;
          (a4.ArrowLeft || a4.KeyQ) && (t4.angle -= m3 * c3, h3 = true), a4.ArrowRight && (t4.angle += m3 * c3, g3 = true);
          let v3 = Fe2.current.forward, y3 = Fe2.current.strafe;
          (a4.KeyW || a4.ArrowUp) && (v3 += 1), (a4.KeyS || a4.ArrowDown) && --v3, a4.KeyA && --y3, a4.KeyD && (y3 += 1), v3 = Math.max(-1, Math.min(1, v3)), y3 = Math.max(-1, Math.min(1, y3)), t4.moveStrafe = y3;
          let b3 = t4.inWater ? 2.15 : t4.sneaking ? 1.85 : t4.blocking ? 1.7 : 2.95 + t4.attributes.speed * 0.014, x3 = Math.cos(t4.angle), S3 = Math.sin(t4.angle), C2 = -S3, T3 = x3, E3 = x3 * v3 + C2 * y3, D3 = S3 * v3 + T3 * y3, O2 = Math.hypot(E3, D3);
          O2 > 0.01 && (E3 = E3 / O2 * b3, D3 = D3 / O2 * b3, t4.bobPhase += c3 * (t4.inWater ? 4.5 : t4.sneaking ? 6 : 10), ze2.current += c3 * (t4.sneaking ? 1.8 : 3), ze2.current >= 1 && !t4.inWater && (ze2.current = 0, U.playStep(t4.sneaking)));
          let k3 = 0.24, A3 = t4.x + E3 * c3, M2 = t4.y + D3 * c3, ee3 = n4.elevation ? wi(n4, t4.x, t4.y) : 0, N3 = (e3, t5) => {
            if (!n4.elevation) return true;
            if (!n4.isInfinite && (e3 < 1.5 || t5 < 1.5 || e3 > n4.width - 1.5 || t5 > n4.height - 1.5)) return false;
            let r3 = wi(n4, e3, t5);
            return r3 <= ee3 + 0.42 || r3 < 3.65;
          };
          la(n4, Math.floor(A3 - k3), Math.floor(t4.y - k3)) || la(n4, Math.floor(A3 + k3), Math.floor(t4.y - k3)) || la(n4, Math.floor(A3 - k3), Math.floor(t4.y + k3)) || la(n4, Math.floor(A3 + k3), Math.floor(t4.y + k3)) || !N3(A3, t4.y) || (t4.x = A3), la(n4, Math.floor(t4.x - k3), Math.floor(M2 - k3)) || la(n4, Math.floor(t4.x + k3), Math.floor(M2 - k3)) || la(n4, Math.floor(t4.x - k3), Math.floor(M2 + k3)) || la(n4, Math.floor(t4.x + k3), Math.floor(M2 + k3)) || !N3(t4.x, M2) || (t4.y = M2);
          let P2 = n4;
          if (n4.depth === 0 && L2.current) {
            t4.kingdomId = Ve(L2.current.seed, t4.x, t4.y);
            let e3 = L2.current.syncActiveWindow(t4.x, t4.y);
            if (e3.changed) {
              if (P2 = e3.floor, me2.current[0] = P2, e3.currentChunk.kingdomId !== R2.current) {
                R2.current = e3.currentChunk.kingdomId;
                let t5 = Le[e3.currentChunk.kingdomId];
                V2(`Voc\xEA cruzou a fronteira para ${t5.name} (${t5.subtitle}).`, `quest`);
              } else if (e3.currentChunk.poiName && e3.currentChunk.key !== ue2.current) {
                let t5 = e3.currentChunk.poiType === `city` ? `Cidade de ${e3.currentChunk.poiName}` : e3.currentChunk.poiName;
                V2(`Regi\xE3o descoberta: ${t5}.`, `quest`);
              }
              ue2.current = e3.currentChunk.key;
            }
          }
          if (P2.elevation) {
            let e3 = wi(P2, t4.x, t4.y), n5 = P2.waterLevel ?? 0.28;
            if (t4.inWater = e3 < n5, t4.waterBuffTimer = Math.max(0, t4.waterBuffTimer - c3), !t4.inWater) t4.diving = false, t4.breath = Math.min(t4.maxBreath, t4.breath + c3 * 36), t4.z += (e3 - t4.z) * Math.min(1, c3 * 12);
            else if (t4.diving) {
              let n6 = e3 + 0.08;
              t4.z += (n6 - t4.z) * Math.min(1, c3 * 8), t4.waterBuffTimer > 0 ? t4.breath = t4.maxBreath : (t4.breath = Math.max(0, t4.breath - c3 * 6.5), t4.breath <= 0 && (Te2.current += c3, Te2.current >= 1.2 && (Te2.current = 0, t4.hp -= 6, t4.hurtFlash = 0.7, U.playHurt(), V2(`Sem f\xF4lego! Suba \xE0 superf\xEDcie [C]!`, `danger`))));
            } else {
              let e4 = n5 - 0.14;
              t4.z += (e4 - t4.z) * Math.min(1, c3 * 8), t4.breath = Math.min(t4.maxBreath, t4.breath + c3 * 28);
            }
          } else t4.inWater = false, t4.diving = false, t4.z = 0;
          if ((t4.jumpZ > 0 || t4.jumpVel !== 0) && (t4.jumpZ += t4.jumpVel * c3, t4.jumpVel -= 9.5 * c3, t4.jumpZ <= 0 && (t4.jumpZ = 0, t4.jumpVel = 0)), t4.actionLock <= 0) {
            let e3 = `IDLE`;
            t4.jumpZ > 0.02 ? e3 = `JUMP` : t4.blocking ? e3 = `DEFEND` : t4.sneaking ? e3 = `SNEAK` : O2 > 0.1 ? Math.abs(v3) >= Math.abs(y3) * (t4.anim === `WALK` ? 0.45 : 0.65) ? (e3 = v3 >= 0 ? `WALK_FORWARD` : `WALK_BACK`, t4.lastFacingView = v3 >= 0 ? `back` : `front`, t4.lastFlipX = false) : (e3 = `WALK`, t4.lastFacingView = `side`, Math.abs(y3) > 0.25 && (t4.lastFlipX = y3 < 0)) : h3 ? (e3 = `TURN_LEFT`, t4.lastFacingView = `side`, t4.lastFlipX = true) : g3 && (e3 = `TURN_RIGHT`, t4.lastFacingView = `side`, t4.lastFlipX = false), t4.anim !== e3 && (t4.anim = e3, t4.animTimer = 0);
          }
          qe2(P2, t4.x, t4.y);
          if (P2.depth === 0) {
            let zkPx = Math.floor(t4.x), zkPy = Math.floor(t4.y), zkCurRm = P2.rooms?.find((q) => q.id > 0 && zkPx >= q.x && zkPx < q.x + q.w && zkPy >= q.y && zkPy < q.y + q.h), zkRmKey = zkCurRm ? `${zkCurRm.x}_${zkCurRm.y}` : null;
            if (zkRmKey !== zkLastRoomIdRef.current) {
              zkLastRoomIdRef.current = zkRmKey;
              zkCurRm && V2(`Voc\xEA entrou em: ${zkCurRm.label}.`, `info`);
            }
          }
          let te2 = [];
          for (let e3 of je2.current) {
            if (e3.life -= c3, e3.life <= 0) continue;
            if (e3.x += e3.vx * c3, e3.y += e3.vy * c3, la(n4, Math.floor(e3.x), Math.floor(e3.y))) {
              e3.kind !== `arrow` && e3.kind !== `axe_throw` && Ge2(e3.kind === `frostbolt` ? `frost_burst` : e3.kind === `holy_bolt` ? `holy` : e3.kind === `shadow_bolt` || !e3.fromPlayer ? `shadow_burst` : `fire_burst`, e3.x - e3.vx * c3 * 0.5, e3.y - e3.vy * c3 * 0.5, { zOffset: 0.45, scale: 0.65, duration: 0.34 });
              continue;
            }
            let r3 = false;
            if (e3.fromPlayer) {
              let i4 = e3.kind === `arrow`, a5 = e3.kind === `frostbolt`, o5 = e3.kind === `shadow_bolt`, s3 = e3.kind === `holy_bolt`, c4 = e3.kind === `axe_throw`, l4 = a5 ? `frost_burst` : o5 ? `shadow_burst` : s3 ? `holy` : c4 ? `heavy_slash` : i4 ? `slash` : `fire_burst`, u4 = e3.label || (i4 ? `Sua flecha` : a5 ? `Lan\xE7a G\xE9lida` : `Chama Arcana`);
              for (let o6 of n4.enemies) if (o6.state !== `DEAD` && Math.hypot(o6.x - e3.x, o6.y - e3.y) < 0.55) {
                if (o6.hp -= e3.damage, o6.archetype !== `dragon` && (o6.state = `HURT`, o6.anim = `HURT`, o6.animTime = 0, o6.stateTimer = a5 ? 0.72 : 0.35, a5 && (o6.attackCooldown = Math.max(o6.attackCooldown, 1.1))), U.playHit(), Ge2(l4, o6.x, o6.y, { zOffset: 0.46, scale: i4 ? 0.55 : 0.88, duration: 0.36 }), V2(`${u4} atingiu ${o6.name} (${e3.damage} dano).`, `combat`), o6.hp <= 0 && (o6.hp = 0, o6.state = `DEAD`, o6.anim = `DIE`, o6.animTime = 0, t4.gold += o6.goldValue, We2.current += 1, j2((e4) => ({ ...e4, enemiesSlain: We2.current })), t4.defeatedEnemies = t4.defeatedEnemies || {}, t4.defeatedEnemies[o6.archetype] = (t4.defeatedEnemies[o6.archetype] || 0) + 1, Ze2(o6.xpValue), V2(`${o6.name} tombou sob ${u4}! +${o6.goldValue} ouro.`, `loot`), o6.bountyQuestId)) {
                  let e4 = L2.current?.pendingQuests.get(o6.bountyQuestId);
                  e4 && (e4.progress = e4.goal), _2((e5) => e5.map((e6) => e6.id === o6.bountyQuestId ? { ...e6, progress: e6.goal } : e6));
                }
                r3 = true;
                break;
              }
              if (!r3 && n4.animals) {
                for (let i5 of n4.animals) if (!i5.dead && Math.hypot(i5.x - e3.x, i5.y - e3.y) < 0.55) {
                  if (i5.hp -= e3.damage, (i5.kind === `boar` || i5.kind === `wolf`) && (i5.aggressive = true), U.playHit(), Ge2(l4, i5.x, i5.y, { zOffset: 0.35, scale: 0.7, duration: 0.32 }), V2(`${u4} atingiu ${i5.name} (${e3.damage} dano).`, `combat`), i5.hp <= 0) {
                    i5.hp = 0, i5.dead = true;
                    let e4 = i5.kind === `rabbit` ? 12 : i5.kind === `deer` ? 22 : 34, n5 = i5.kind === `rabbit` ? 6 : i5.kind === `deer` ? 14 : 20;
                    t4.gold += n5, Ze2(e4), V2(`${i5.name} abatido! +${n5} ouro \xB7 +${e4} XP.`, `loot`);
                  }
                  r3 = true;
                  break;
                }
              }
            } else if (Math.hypot(t4.x - e3.x, t4.y - e3.y) < 0.45) {
              let n5 = t4.blocking ? 0.3 : 1, i4 = Math.max(2, Math.round(e3.damage * n5));
              t4.hp -= i4, t4.hurtFlash = 1, Ge2(`shadow_burst`, e3.x, e3.y, { zOffset: 0.45, scale: 0.78, duration: 0.34 }), t4.blocking ? U.playBlock() : U.playHurt(), V2(`Proj\xE9til sombrio atingiu voc\xEA (${i4} dano).`, `danger`), r3 = true;
            }
            r3 || te2.push(e3);
          }
          if (je2.current = te2, Ne2.current.length > 0) {
            let e3 = [];
            for (let t5 of Ne2.current) t5.age += c3, t5.age < t5.duration && e3.push(t5);
            Ne2.current = e3;
          }
          let ne3 = t4.sneaking ? 3.2 : 6.4;
          for (let e3 of n4.enemies) {
            if (e3.archetype === `dragon`) zkDragonGuard(e3);
            if (e3.animTime += c3, e3.state === `DEAD`) continue;
            e3.attackCooldown = Math.max(0, e3.attackCooldown - c3);
            let r3 = t4.x - e3.x, i4 = t4.y - e3.y, a5 = Math.hypot(r3, i4);
            if (e3.state === `HURT` && e3.archetype !== `dragon`) e3.facingAngle = Math.atan2(i4, r3), e3.stateTimer -= c3, e3.stateTimer <= 0 && (e3.state = `ALERT`);
            else if (e3.state === `WINDUP`) {
              if (e3.facingAngle = Math.atan2(i4, r3), e3.stateTimer -= c3, e3.stateTimer <= 0) {
                if (a5 < 1.55) {
                  let n5 = (t4.equippedArmor.enchantments ?? []).filter((e4) => e4.stat === `armor`).reduce((e4, t5) => e4 + t5.bonus, 0), r4 = t4.equippedArmor.durability === 0 ? t4.equippedArmor.power * 0.5 : t4.equippedArmor.power, i5 = t4.equippedHelmet?.durability === 0 ? (t4.equippedHelmet?.power ?? 0) * 0.5 : t4.equippedHelmet?.power ?? 0, a6 = Math.floor((r4 + i5 + n5) * 0.45), o5 = Math.max(3, e3.damage - a6);
                  if (t4.equippedArmor && t4.equippedArmor.durability !== void 0) {
                    let e4 = t4.equippedArmor.tempered ? 0.5 : 1;
                    Math.random() < e4 && (t4.equippedArmor.durability = Math.max(0, t4.equippedArmor.durability - 1), t4.equippedArmor.durability === 0 && Math.random() < 0.25 && V2(`Aviso: ${t4.equippedArmor.name} perdeu prote\xE7\xE3o! Conserte no Ferreiro.`, `danger`));
                  }
                  if (t4.equippedHelmet && t4.equippedHelmet.durability !== void 0) {
                    let e4 = t4.equippedHelmet.tempered ? 0.5 : 1;
                    Math.random() < e4 && (t4.equippedHelmet.durability = Math.max(0, t4.equippedHelmet.durability - 1));
                  }
                  if (t4.blocking) {
                    let n6 = Math.max(1, Math.round(o5 * 0.25));
                    t4.hp -= n6, t4.skills.blocking = Math.min(99, t4.skills.blocking + +(Math.random() < 0.3)), U.playBlock(), V2(`Escudo absorveu o golpe de ${e3.name} (${n6} dano).`, `combat`);
                  } else t4.hp -= o5, t4.hurtFlash = 1, t4.anim = `HURT`, t4.animTimer = 0, t4.actionLock = 0.22, U.playHurt(), V2(`${e3.name} golpeou voc\xEA (${o5} dano)!`, `danger`);
                }
                e3.attackCooldown = 1.15, e3.state = `ALERT`;
              }
            } else if (a5 < (e3.archetype === `dragon` ? e3.state === `ALERT` ? 24 : 15 : ne3) && (e3.archetype !== `dragon` || e3.homeX === void 0 || Math.hypot(e3.x - e3.homeX, e3.y - e3.homeY) <= 16)) {
              if (e3.state = `ALERT`, e3.facingAngle = Math.atan2(i4, r3), e3.archetype === `ash_warlock` && a5 > 2.4 && a5 < 5.6 && e3.attackCooldown <= 0) {
                e3.anim = `CAST`, e3.animTime = 0, e3.attackCooldown = 2.4, je2.current.push({ id: `eproj_${Date.now()}_${Math.random()}`, x: e3.x, y: e3.y, vx: r3 / a5 * 5.2, vy: i4 / a5 * 5.2, damage: e3.damage, fromPlayer: false, color: `#9e54d9`, life: 1.8 });
                continue;
              }
              if (a5 < 1.25 && e3.attackCooldown <= 0) {
                e3.state = `WINDUP`, e3.stateTimer = 0.38, e3.anim = Math.random() < 0.5 ? `ATTACK_SWORD` : `ATTACK_OVERHEAD`, e3.animTime = 0;
                continue;
              }
              if (a5 > 0.9) {
                let t5 = e3.archetype === `dragon` ? 2.4 : e3.isBoss ? 1.65 : 1.45, o5 = r3 / a5 * t5 * c3, s3 = i4 / a5 * t5 * c3;
                e3.archetype === `dragon` ? (e3.x += o5, e3.y += s3) : (la(n4, Math.floor(e3.x + o5), Math.floor(e3.y)) || (e3.x += o5), la(n4, Math.floor(e3.x), Math.floor(e3.y + s3)) || (e3.y += s3)), e3.anim = e3.archetype === `dragon` ? `FLY` : `WALK`;
              } else e3.anim = `IDLE`;
            } else {
              e3.state = `PATROL`, e3.anim = `IDLE`, e3.facingAngle = e3.facingAngle ?? e3.patrolAngle ?? 0;
              e3.archetype === `dragon` && zkDragonHome(e3, c3);
            }
          }
          for (let e3 of n4.npcs) {
            if (e3.animTimer += c3, e3.dead) continue;
            let r3 = t4.x - e3.x, i4 = t4.y - e3.y, a5 = Math.hypot(r3, i4);
            if (e3.hostile) {
              if (e3.facingAngle = Math.atan2(i4, r3), a5 > 0.9 && a5 < 6.5) {
                let t5 = r3 / a5 * 1.75 * c3, o5 = i4 / a5 * 1.75 * c3;
                la(n4, Math.floor(e3.x + t5), Math.floor(e3.y)) || (e3.x += t5), la(n4, Math.floor(e3.x), Math.floor(e3.y + o5)) || (e3.y += o5), e3.anim = `RUN`;
              } else if (a5 <= 1.2 && Math.floor(l3 * 1.3) !== Math.floor((l3 - c3) * 1.3)) {
                e3.anim = `ATTACK_SWORD`;
                let n5 = t4.blocking ? 4 : 11;
                t4.hp -= n5, t4.hurtFlash = 0.8, U.playHurt(), V2(`${e3.name} atacou voc\xEA (${n5} dano)!`, `danger`);
              }
            } else if (a5 < 2.2) e3.isMoving = false, e3.facingAngle = Math.atan2(i4, r3), e3.anim = `IDLE`;
            else {
              if (e3.wanderTimer -= c3, e3.wanderTimer <= 0 && e3.wanderTimer > -20 && (e3.isMoving = !e3.isMoving, e3.wanderTimer = e3.isMoving ? 1.8 + Math.random() * 2.5 : 2 + Math.random() * 3, e3.isMoving)) {
                let isNight = ve2.current >= 19 || ve2.current < 6;
                let targetX = isNight ? e3.homeX : (32 + (Math.sin(e3.id.charCodeAt(0)) * 6));
                let targetY = isNight ? e3.homeY : (32 + (Math.cos(e3.id.charCodeAt(0)) * 6));
                let t5 = Math.atan2(targetY - e3.y, targetX - e3.x);
                e3.wanderAngle = t5 + (Math.random() - 0.5) * 0.8;
                e3.facingAngle = e3.wanderAngle;
              }
              if (e3.isMoving) {
                let t5 = 0.65, r4 = Math.cos(e3.wanderAngle) * t5 * c3, i5 = Math.sin(e3.wanderAngle) * t5 * c3, a6 = e3.x + r4, o5 = e3.y + i5;
                let onDoor = e3.homeBounds && (vi(n4, Math.floor(a6 + Math.sign(r4) * 0.25), Math.floor(e3.y)) === 4 || vi(n4, Math.floor(e3.x), Math.floor(o5 + Math.sign(i5) * 0.25)) === 4);
                !onDoor && !la(n4, Math.floor(a6 + Math.sign(r4) * 0.25), Math.floor(e3.y)) && !la(n4, Math.floor(e3.x), Math.floor(o5 + Math.sign(i5) * 0.25)) ? (e3.x = a6, e3.y = o5, e3.anim = `WALK`) : (e3.isMoving = false, e3.anim = `IDLE`, e3.wanderTimer = 1.5);
              } else e3.anim = `IDLE`;
            }
          }
          if (n4.animals) {
            let e3 = n4.waterLevel ?? 0.28;
            for (let r3 of n4.animals) {
              if (r3.animTime += c3, r3.dead) continue;
              r3.attackCooldown = Math.max(0, r3.attackCooldown - c3);
              let n5 = t4.x - r3.x, i4 = t4.y - r3.y, a5 = Math.hypot(n5, i4), o5 = 0;
              if (r3.aggressive && a5 < 5.2) {
                if (r3.angle = Math.atan2(i4, n5), a5 > 0.95) o5 = r3.kind === `wolf` ? 2.15 : 1.75;
                else if (r3.attackCooldown <= 0) {
                  r3.attackCooldown = 1.45;
                  let e4 = Math.floor((t4.equippedArmor.power + (t4.equippedHelmet?.power ?? 0)) * 0.45), n6 = Math.max(2, (r3.kind === `wolf` ? 9 : 11) - e4), i5 = t4.blocking ? Math.max(1, Math.round(n6 * 0.28)) : n6;
                  t4.hp -= i5, t4.hurtFlash = 0.7, t4.blocking ? U.playBlock() : U.playHurt(), V2(`${r3.name} avan\xE7ou contra voc\xEA (${i5} dano)!`, `danger`);
                }
              } else !r3.aggressive && a5 < 4.2 ? (r3.angle = Math.atan2(-i4, -n5), o5 = r3.kind === `deer` ? 2.55 : 2.15) : (r3.wanderTimer -= c3, r3.wanderTimer <= 0 && (r3.isMoving = !r3.isMoving, r3.wanderTimer = r3.isMoving ? 1.5 + Math.random() * 2.5 : 1.6 + Math.random() * 3, r3.isMoving && (r3.angle += (Math.random() - 0.5) * 2.4)), r3.isMoving && (o5 = r3.kind === `rabbit` ? 1.05 : 0.78));
              if (r3.isMoving = o5 > 0.05, r3.isMoving) {
                let t5 = r3.x + Math.cos(r3.angle) * o5 * c3, n6 = r3.y + Math.sin(r3.angle) * o5 * c3, i5 = Ti(P2, t5, n6), a6 = !P2.elevation || wi(P2, t5, n6) >= e3 + 0.04;
                i5 !== `city` && a6 && !la(P2, Math.floor(t5), Math.floor(n6)) ? (r3.x = t5, r3.y = n6) : r3.angle += Math.PI * 0.75;
              }
            }
          }
          t4.hp <= 0 && (t4.hp = 0, t4.anim = `DIE`, s2({ ...t4 }), r2(`GAME_OVER`));
          let F2 = ``, re3 = n4.npcs.find((e3) => !e3.dead && !e3.hostile && Math.hypot(e3.x - t4.x, e3.y - t4.y) < 2);
          if (re3) F2 = `[E] Conversar com ${re3.name}`;
          else {
            let e3 = n4.craftingStations?.find((e4) => Math.hypot(e4.x - t4.x, e4.y - t4.y) < 1.85);
            if (e3) F2 = `[E] Usar ${e3.name}`;
            else {
              let e4 = n4.harvestNodes?.find((e5) => !e5.collected && Math.hypot(e5.x - t4.x, e5.y - t4.y) < 1.75);
              if (e4) F2 = `[E] Coletar ${e4.name}`;
              else {
                let e5 = n4.chests.find((e6) => !e6.opened && Math.hypot(e6.x - t4.x, e6.y - t4.y) < 1.65);
                if (e5) F2 = e5.locked ? `[E] Destrancar Ba\xFA (Gazua)` : `[E] Abrir Ba\xFA`;
                else {
                  let e6 = n4.shrines.find((e7) => !e7.used && Math.hypot(e7.x - t4.x, e7.y - t4.y) < 1.7);
                  if (e6) F2 = `[E] Tocar ${e6.name}`;
                  else {
                    let e7 = Math.floor(t4.x + x3 * 1.15), n5 = Math.floor(t4.y + S3 * 1.15), r3 = vi(P2, e7, n5);
                    if (r3 === 4) {
                      let rm = P2.rooms?.find((q) => q.doorX === e7 && q.doorY === n5);
                      F2 = rm ? `[E] Abrir / Fechar Porta \xB7 ${rm.label}` : `[E] Abrir / Fechar Porta`;
                    }
                    else if (r3 === 5) F2 = `[E] Destrancar Porta (ou [2] Arrombar)`;
                    else if (r3 === 6) F2 = `[E] Examinar Parede Rachada`;
                    else if (r3 === 7) {
                      let t5 = P2.portals?.find((t6) => Math.hypot(t6.x - e7, t6.y - n5) < 2.2);
                      F2 = he2.current === 0 ? `[E] Entrar em ${t5?.name ?? `Masmorra`} (N\xEDvel 1)` : `[E] Descer para o N\xEDvel ${he2.current + 1}`;
                    } else r3 === 8 && he2.current > 0 && (F2 = he2.current === 1 ? `[E] Sair para ${Le[le2.current?.kingdomId ?? `daggerford`].name}` : `[E] Subir para o N\xEDvel ${he2.current - 1}`);
                  }
                }
              }
            }
          }
          let oe2 = ie2.current;
          if (oe2 && se2.current) {
            let n5 = oe2.getContext(`2d`);
            n5 && se2.current.render(n5, oe2.width, oe2.height, P2, t4, e2, je2.current, l3, z2.current, Re2.current, ve2.current, xe2.current, Ne2.current);
          }
          let I3 = ae2.current;
          if (I3) {
            let e3 = I3.getContext(`2d`);
            if (e3) {
              let n5 = I3.width, r3 = I3.height, i4 = P2.width > 35 ? 4 : 6;
              globalThis.zkMiniScale = i4;
              let zkP = globalThis.zkMiniPan || (globalThis.zkMiniPan = { x: 0, y: 0 }), zkX = t4.x + zkP.x, zkY = t4.y + zkP.y;
              e3.fillStyle = `#0d0b09`, e3.fillRect(0, 0, n5, r3);
              let a5 = Math.floor(zkX) - 26, o5 = Math.floor(zkX) + 26, s3 = Math.floor(zkY) - 16, c4 = Math.floor(zkY) + 16;
              for (let l4 = s3; l4 <= c4; l4++) for (let s4 = a5; s4 <= o5; s4++) {
                if (!Si(P2, s4, l4)) continue;
                let a6 = vi(P2, s4, l4), o6 = xi(P2, s4, l4);
                e3.fillStyle = a6 === 0 ? o6 === `water` ? `#1f4e69` : o6 === `forest` ? `#203821` : o6 === `hills` ? `#3b3d2b` : o6 === `mountain` ? `#4e4b47` : o6 === `plains` ? `#2d3b22` : o6 === `desert` ? `#8a6b3e` : o6 === `swamp` ? `#23382c` : o6 === `tundra` ? `#727e8a` : o6 === `volcanic` ? `#362422` : o6 === `ruins` ? `#4d4842` : o6 === `temple` ? `#d8d2c5` : `#241e18` : a6 === 4 ? `#825c32` : a6 === 5 ? `#c4913f` : a6 === 7 ? `#e8b968` : a6 === 8 ? `#5ca3d6` : a6 === 10 || a6 === 11 ? `#6e4c30` : `#473c31`;
                let c5 = n5 / 2 + (s4 - zkX) * i4, u4 = r3 / 2 + (l4 - zkY) * i4;
                e3.fillRect(c5, u4, i4 - 0.3, i4 - 0.3);
              }
              for (let a6 of P2.npcs) a6.dead || Si(P2, Math.floor(a6.x), Math.floor(a6.y)) && (e3.fillStyle = a6.hostile ? `#d9534f` : `#6ec27c`, e3.fillRect(n5 / 2 + (a6.x - zkX) * i4 - 2, r3 / 2 + (a6.y - zkY) * i4 - 2, 4, 4));
              for (let a6 of P2.enemies) a6.state !== `DEAD` && Si(P2, Math.floor(a6.x), Math.floor(a6.y)) && (e3.fillStyle = `#c43e33`, e3.fillRect(n5 / 2 + (a6.x - zkX) * i4 - 2, r3 / 2 + (a6.y - zkY) * i4 - 2, 4, 4));
              e3.save(), e3.translate(n5 / 2 + (t4.x - zkX) * i4, r3 / 2 + (t4.y - zkY) * i4), e3.rotate(t4.angle), e3.fillStyle = `#fbf5ea`, e3.beginPath(), e3.moveTo(5, 0), e3.lineTo(-3, -3), e3.lineTo(-3, 3), e3.closePath(), e3.fill(), e3.restore();
            }
          }
          i3 += c3, i3 >= 0.1 && (i3 = 0, s2({ ...t4 }), d2(ve2.current), p2(xe2.current), w2(F2));
        }
      }
      t3 = requestAnimationFrame(a3);
    };
    return t3 = requestAnimationFrame(a3), () => cancelAnimationFrame(t3);
  }, [e2, Ze2, V2, qe2, Ge2]), n2 === `TITLE_MENU`) return (0, B.jsx)(ei, { atlas: e2, onStart: Je2 });
  let ft2 = me2.current[he2.current] || c2, pt2 = Math.max(0, Math.min(100, o2.hp / o2.maxHp * 100)), mt2 = Math.max(0, Math.min(100, o2.mp / o2.maxMp * 100)), ht2 = Math.max(0, Math.min(100, o2.stamina / o2.maxStamina * 100)), gt2 = Math.max(0, Math.min(100, o2.breath / o2.maxBreath * 100)), _t2 = Math.max(0, Math.min(100, o2.xp / Math.max(1, o2.xpNext) * 100)), vt2 = g2.filter((e3) => e3.status === `active`).length, yt2 = v2[0], bt2 = Ye(o2.classId);
  return (0, B.jsxs)(`div`, { className: `h-screen w-full bg-[#090705] text-[#e6dccb] flex flex-col overflow-hidden select-none`, children: [(0, B.jsxs)(`main`, { className: `relative flex-1 min-h-0 w-full bg-black overflow-hidden touch-none select-none`, children: [(0, B.jsx)(`canvas`, { ref: ie2, width: 960, height: 540, onPointerDown: (e3) => {
    if (e3.pointerType === `mouse`) e3.button === 0 ? Ue2.current = { active: true, pointerId: e3.pointerId, lastX: e3.clientX, lastY: e3.clientY, moved: false } : e3.button === 2 && (Pe2.current.Digit3 = true);
    else if (Ue2.current.pointerId === null) {
      try {
        e3.currentTarget.setPointerCapture?.(e3.pointerId);
      } catch {
      }
      Ue2.current = { active: true, pointerId: e3.pointerId, lastX: e3.clientX, lastY: e3.clientY, moved: false };
    }
  }, onPointerMove: (e3) => {
    if (Ue2.current.active && Ue2.current.pointerId === e3.pointerId && document.pointerLockElement !== ie2.current) {
      let t3 = e3.clientX - Ue2.current.lastX, n3 = e3.clientY - Ue2.current.lastY;
      (Math.abs(t3) > 3 || Math.abs(n3) > 3) && (Ue2.current.moved = true), Ue2.current.lastX = e3.clientX, Ue2.current.lastY = e3.clientY;
      let r3 = e3.pointerType === `touch` ? 85e-4 : 65e-4, i3 = e3.pointerType === `touch` ? 0.78 : 0.65;
      I2.current.angle += t3 * r3, I2.current.pitch = Math.max(-110, Math.min(110, I2.current.pitch - n3 * i3));
    }
  }, onPointerUp: (e3) => {
    if (e3.pointerType === `mouse` && e3.button === 2) Pe2.current.Digit3 = false;
    else if (Ue2.current.pointerId === e3.pointerId) {
      let t3 = Ue2.current.moved;
      Ue2.current.active = false, Ue2.current.pointerId = null;
      try {
        e3.currentTarget.hasPointerCapture?.(e3.pointerId) && e3.currentTarget.releasePointerCapture(e3.pointerId);
      } catch {
      }
      t3 || Qe2(false);
    }
  }, onPointerCancel: (e3) => {
    Ue2.current.pointerId === e3.pointerId && (Ue2.current.active = false, Ue2.current.pointerId = null);
  }, onDoubleClick: () => {
    ee2 || ie2.current?.requestPointerLock?.();
  }, onContextMenu: (e3) => e3.preventDefault(), className: `w-full h-full object-contain md:object-cover pixelated cursor-crosshair touch-none` }), (0, B.jsx)(`div`, { className: `pointer-events-none absolute inset-0 flex items-center justify-center`, children: (0, B.jsx)(`div`, { className: `w-2.5 h-2.5 border border-[#e8b968]/60 rounded-full` }) }), (0, B.jsxs)(`div`, { className: `pointer-events-auto absolute top-2.5 left-2.5 z-30 flex flex-col items-start`, onPointerDown: (e3) => e3.stopPropagation(), children: [(0, B.jsxs)(`div`, { className: `flex items-center gap-1.5 sm:gap-2`, children: [(0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    U.playUiClick(), E2(`stats`), r2(`CHARACTER_SHEET`);
  }, className: `relative w-12 h-14 sm:w-15 sm:h-[68px] rounded-md bg-[#120e0b]/92 border-2 border-[#755b3c] shadow-[0_4px_14px_rgba(0,0,0,0.75)] flex items-center justify-center shrink-0 cursor-pointer hover:border-[#c5954b] transition-colors`, title: `Abrir Ficha do Personagem`, children: [(0, B.jsx)(Ir, { classId: o2.classId, appearance: o2.appearance, helmetStyle: null, size: 48 }), (0, B.jsx)(`span`, { className: `absolute -bottom-1.5 -right-1.5 min-w-[22px] h-[18px] px-1 rounded-full bg-[#17120d] border border-[#c5954b] text-[10px] font-mono-tabular font-bold text-[#f2e7d5] flex items-center justify-center shadow`, children: o2.level })] }), (0, B.jsxs)(`div`, { className: `bg-[#130f0c]/88 border border-[#4d3d2c] rounded-sm px-2 sm:px-2.5 py-1.5 w-[138px] sm:w-[186px] shadow-[0_4px_14px_rgba(0,0,0,0.7)] backdrop-blur-[2px]`, children: [(0, B.jsxs)(`div`, { className: `flex items-baseline justify-between gap-1.5 mb-1`, children: [(0, B.jsx)(`span`, { className: `font-display text-[11px] sm:text-xs font-semibold text-[#f2e7d5] truncate`, children: o2.name }), (0, B.jsx)(`span`, { className: `hidden sm:inline text-[10px] text-[#b59767] truncate shrink-0`, children: o2.className })] }), (0, B.jsxs)(`div`, { className: `space-y-1`, children: [(0, B.jsxs)(`div`, { className: `relative h-3 bg-[#0c0907] rounded-xs overflow-hidden border border-[#2c2219]`, children: [(0, B.jsx)(`div`, { className: `h-full bg-[#b9382c] transition-all duration-150`, style: { width: `${pt2}%` } }), (0, B.jsxs)(`span`, { className: `absolute inset-0 flex items-center justify-center text-[9px] font-mono-tabular font-semibold text-[#fbf5ea] drop-shadow-[0_1px_1px_rgba(0,0,0,0.95)]`, children: [Math.max(0, Math.round(o2.hp)), `/`, o2.maxHp] })] }), (0, B.jsxs)(`div`, { className: `relative h-2.5 sm:h-3 bg-[#0c0907] rounded-xs overflow-hidden border border-[#2c2219]`, children: [(0, B.jsx)(`div`, { className: `h-full bg-[#3a6ea5] transition-all duration-150`, style: { width: `${mt2}%` } }), (0, B.jsxs)(`span`, { className: `absolute inset-0 flex items-center justify-center text-[9px] font-mono-tabular font-semibold text-[#eaf4ff] drop-shadow-[0_1px_1px_rgba(0,0,0,0.95)]`, children: [Math.round(o2.mp), `/`, o2.maxMp] })] }), (0, B.jsx)(`div`, { className: `relative h-2 bg-[#0c0907] rounded-xs overflow-hidden border border-[#2c2219]`, children: (0, B.jsx)(`div`, { className: `h-full bg-[#3b8256] transition-all duration-150`, style: { width: `${ht2}%` } }) }), o2.inWater && (0, B.jsx)(`div`, { className: `relative h-2 bg-[#0c0907] rounded-xs overflow-hidden border border-[#2c2219]`, children: (0, B.jsx)(`div`, { className: `h-full bg-[#3a8db5] transition-all duration-150`, style: { width: `${gt2}%` } }) })] })] })] }), (0, B.jsxs)(`div`, { className: `mt-1 pl-1 flex items-center gap-2 text-[11px] font-mono-tabular font-semibold drop-shadow-[0_1px_2px_rgba(0,0,0,0.98)]`, children: [(0, B.jsxs)(`span`, { className: `text-[#f0cf6e]`, children: [`Ouro: `, o2.gold] }), (0, B.jsx)(`span`, { className: `text-[#b59767]`, "aria-hidden": `true`, children: `\xB7` }), (0, B.jsxs)(`span`, { className: `text-[#d9c7ac]`, children: [`Tocha: `, Math.round(o2.torchFuel), `%`] })] })] }), (0, B.jsxs)(`div`, { className: `pointer-events-none hidden md:flex absolute top-2.5 left-1/2 -translate-x-1/2 z-20 bg-[#120e0b]/78 border border-[#3c3024]/85 rounded-sm px-3 py-1 items-center gap-2.5 text-[11px] text-[#d9c7ac] font-mono-tabular shadow-md backdrop-blur-[2px] whitespace-nowrap`, children: [(0, B.jsxs)(`span`, { className: `flex items-center gap-1 text-[#f2e7d5]`, children: [(0, B.jsx)(M, { className: `w-3.5 h-3.5 text-[#d4a359]` }), ca(o2.angle)] }), (0, B.jsx)(`span`, { "aria-hidden": `true`, children: `\xB7` }), (0, B.jsx)(`span`, { className: `text-[#f2e7d5] truncate max-w-[230px]`, children: ft2.depth === 0 ? `${Le[o2.kingdomId ?? `daggerford`].name} \xB7 ${da[Ti(ft2, o2.x, o2.y)]}` : ft2.name }), ft2.depth === 0 && (0, B.jsxs)(B.Fragment, { children: [(0, B.jsx)(`span`, { "aria-hidden": `true`, children: `\xB7` }), (0, B.jsx)(`span`, { children: fa(u2) }), (0, B.jsx)(`span`, { "aria-hidden": `true`, children: `\xB7` }), (0, B.jsx)(`span`, { children: ua[f2] })] })] }), (0, B.jsxs)(`div`, { className: `pointer-events-auto absolute top-2.5 right-2.5 z-30 flex flex-col items-end gap-1.5`, onPointerDown: (e3) => e3.stopPropagation(), children: [(0, B.jsxs)(`div`, { className: `bg-[#130f0c]/90 border-2 border-[#5c4832] rounded-sm p-1 shadow-[0_6px_18px_rgba(0,0,0,0.75)]`, children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between gap-2 px-1 pb-0.5 text-[10px] font-mono-tabular`, children: [(0, B.jsxs)(`span`, { className: `text-[#b59767] flex items-center gap-1`, children: [(0, B.jsx)(M, { className: `w-3 h-3 text-[#d4a359]` }), (0, B.jsx)(`span`, { onClick: () => {
    globalThis.zkMiniPan = { x: 0, y: 0 };
  }, title: `Voltar para o jogador`, className: `cursor-pointer`, children: ca(o2.angle) }), (0, B.jsx)(`span`, { className: `hidden sm:inline text-[#8f806b]`, children: ft2.depth === 0 ? `\xB7 ${fa(u2)}` : `\xB7 Piso ${ft2.depth}` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    U.playUiClick(), r2(`AUTOMAP`);
  }, className: `text-[#d4a359] hover:text-[#f0cf6e] flex items-center gap-0.5 cursor-pointer`, title: `Abrir Mapa do Mundo [M]`, children: [(0, B.jsx)(fe, { className: `w-2.5 h-2.5` }), (0, B.jsx)(`span`, { className: `hidden sm:inline`, children: `[M]` })] })] }), (0, B.jsx)(`canvas`, { ref: ae2, width: 184, height: 106, onPointerDown: (e3) => {
    globalThis.zkMiniDrag = { sx: e3.clientX, sy: e3.clientY, m: false, on: true };
  }, onPointerMove: (e3) => {
    let d3 = globalThis.zkMiniDrag;
    if (!d3 || !d3.on) return;
    let dx = e3.clientX - d3.sx, dy = e3.clientY - d3.sy;
    if (!d3.m && Math.hypot(dx, dy) < 5) return;
    d3.m = true;
    let k3 = 184 / (e3.currentTarget.clientWidth || 184), sc = globalThis.zkMiniScale || 4, p3 = globalThis.zkMiniPan || (globalThis.zkMiniPan = { x: 0, y: 0 });
    p3.x = Math.max(-60, Math.min(60, p3.x - dx * k3 / sc));
    p3.y = Math.max(-40, Math.min(40, p3.y - dy * k3 / sc));
    d3.sx = e3.clientX;
    d3.sy = e3.clientY;
  }, onPointerUp: () => {
    let d3 = globalThis.zkMiniDrag;
    if (d3) d3.on = false;
  }, onPointerLeave: () => {
    let d3 = globalThis.zkMiniDrag;
    if (d3) d3.on = false;
  }, onClick: () => {
    let d3 = globalThis.zkMiniDrag;
    if (d3 && d3.m) {
      d3.m = false;
      return;
    }
    U.playUiClick(), r2(`AUTOMAP`);
  }, className: `w-[126px] h-[72px] sm:w-[176px] sm:h-[100px] rounded-xs border border-[#2e241b] bg-[#0d0b09] cursor-pointer block`, title: `Clique para abrir Mapa do Mundo [M]` })] }), (0, B.jsxs)(`div`, { className: `flex items-center gap-1`, children: [(0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    let e3 = I2.current;
    e3.cameraMode = e3.cameraMode === `third` ? `first` : `third`, U.playUiClick(), s2({ ...e3 });
  }, className: `rpg-btn px-2 py-1 text-[11px] rounded-sm bg-[#130f0c]/90 flex items-center gap-1 cursor-pointer ${o2.cameraMode === `third` ? `border-[#d4a359] text-[#f2e7d5]` : ``}`, title: `Alternar C\xE2mera 1\xAA / 3\xAA Pessoa [P]`, children: [(0, B.jsx)(te, { className: `w-3 h-3 text-[#d4a359]` }), (0, B.jsx)(`span`, { children: o2.cameraMode === `third` ? `3\xAA` : `1\xAA` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    U.playUiClick(), N2((e3) => !e3);
  }, className: `rpg-btn px-2 py-1 text-[11px] rounded-sm bg-[#130f0c]/90 flex items-center gap-1 cursor-pointer ${ee2 ? `border-[#d4a359] text-[#f2e7d5]` : ``}`, title: `Ativar / Desativar Controles Touch`, children: [(0, B.jsx)(be, { className: `w-3 h-3 text-[#d4a359]` }), (0, B.jsx)(`span`, { className: `hidden sm:inline`, children: `Touch` })] }), (0, B.jsx)(`button`, { type: `button`, onClick: () => {
    U.muted = !i2, a2(!i2);
  }, className: `rpg-btn p-1.5 rounded-sm bg-[#130f0c]/90 cursor-pointer`, "aria-label": i2 ? `Ativar som` : `Silenciar som`, title: i2 ? `Ativar som` : `Silenciar som`, children: i2 ? (0, B.jsx)(Oe, { className: `w-3 h-3` }) : (0, B.jsx)(De, { className: `w-3 h-3` }) }), (0, B.jsx)(`button`, { type: `button`, onClick: () => {
    document.pointerLockElement && document.exitPointerLock(), r2(`TITLE_MENU`);
  }, className: `rpg-btn p-1.5 rounded-sm bg-[#130f0c]/90 cursor-pointer`, title: `Voltar ao Menu Inicial`, "aria-label": `Menu Inicial`, children: (0, B.jsx)(ge, { className: `w-3 h-3` }) })] })] }), S2 && (0, B.jsx)(`div`, { className: `pointer-events-none absolute left-1/2 -translate-x-1/2 z-20 bg-[#130f0c]/90 border border-[#c5954b] px-3 sm:px-4 py-1 sm:py-1.5 rounded-sm text-[11px] sm:text-xs font-display text-[#fbf5ea] text-center max-w-[78%] truncate shadow-lg ${ee2 ? `top-[106px] sm:top-14` : `bottom-4`}`, children: S2 }), ne2 && (0, B.jsxs)(`div`, { className: `pointer-events-auto absolute bottom-2 left-2.5 z-35 w-[min(370px,calc(100vw-20px))] max-h-[240px] rpg-panel rounded-sm p-2.5 flex flex-col gap-1.5 shadow-2xl`, onPointerDown: (e3) => e3.stopPropagation(), children: [(0, B.jsxs)(`div`, { className: `flex items-center justify-between border-b border-[#292017] pb-1.5`, children: [(0, B.jsxs)(`span`, { className: `font-display text-xs text-[#b59767] flex items-center gap-1.5`, children: [(0, B.jsx)(_e, { className: `w-3.5 h-3.5 text-[#d4a359]` }), `Cr\xF4nicas e Miss\xF5es`] }), (0, B.jsxs)(`div`, { className: `flex items-center gap-2`, children: [(0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    U.playUiClick(), E2(`quests`), r2(`CHARACTER_SHEET`);
  }, className: `text-[11px] text-[#d4a359] hover:underline cursor-pointer`, children: [`Di\xE1rio (`, vt2, `)`] }), (0, B.jsx)(`button`, { type: `button`, onClick: () => re2(false), className: `text-[#8f806b] hover:text-[#f2e7d5] cursor-pointer`, "aria-label": `Fechar Cr\xF4nicas`, children: (0, B.jsx)(Me, { className: `w-3.5 h-3.5` }) })] })] }), (0, B.jsx)(`div`, { className: `flex-1 min-h-0 overflow-y-auto space-y-1.5 pr-1 text-xs leading-relaxed`, children: v2.map((e3) => {
    let t3 = e3.tone === `danger` ? `text-[#e07b72]` : e3.tone === `quest` ? `text-[#e8b968]` : e3.tone === `loot` ? `text-[#87c29b]` : e3.tone === `dialogue` ? `text-[#9cc2e3]` : `text-[#c7baa4]`;
    return (0, B.jsx)(`div`, { className: `border-b border-[#211a13] pb-1 ${t3}`, children: e3.text }, e3.id);
  }) })] }), ee2 && (0, B.jsx)(Zr, { touchMoveRef: Fe2, touchBlockRef: Ie2, hudPlayer: o2, contextPrompt: S2 || null, onQuickAttack: () => Qe2(false), onHeavyAttack: () => Qe2(true), onUseClassSkill: tt2, onUsePotion: nt2, onJump: () => {
    let e3 = I2.current;
    e3.jumpZ === 0 && !e3.diving && (e3.jumpVel = 2.55 + Math.min(0.65, e3.skills.acrobatics * 8e-3), e3.anim = `JUMP`, e3.animTimer = 0, Math.random() < 0.25 && (e3.skills.acrobatics = Math.min(99, e3.skills.acrobatics + 1)));
  }, onToggleSneakOrDive: () => {
    let e3 = I2.current;
    e3.inWater ? (e3.diving = !e3.diving, V2(e3.diving ? `Voc\xEA mergulhou sob as \xE1guas.` : `Voc\xEA subiu \xE0 superf\xEDcie.`, `info`)) : e3.sneaking = !e3.sneaking, U.playUiClick(), s2({ ...e3 });
  }, onToggleWeapon: at2, onRest: ot2, onInteract: dt2 })] }), (0, B.jsxs)(`footer`, { className: `shrink-0 bg-[#120e0b] border-t border-[#423324] flex flex-col`, children: [(0, B.jsxs)(`div`, { className: `px-2 sm:px-3 py-1.5 flex items-center justify-between gap-2`, children: [(0, B.jsxs)(`div`, { className: `flex items-center gap-1.5 min-w-0 flex-1 max-w-[300px] xl:max-w-[360px]`, children: [(0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    U.playUiClick(), re2((e3) => !e3);
  }, className: `rpg-btn px-2 py-1.5 rounded-sm text-[11px] flex items-center gap-1 shrink-0 cursor-pointer ${ne2 ? `border-[#d4a359] text-[#f2e7d5]` : ``}`, title: `Abrir / Fechar Hist\xF3rico de Cr\xF4nicas`, children: [(0, B.jsx)(_e, { className: `w-3.5 h-3.5 text-[#d4a359]` }), (0, B.jsx)(`span`, { className: `hidden sm:inline`, children: `Cr\xF4nicas` })] }), (0, B.jsx)(`button`, { type: `button`, onClick: () => re2((e3) => !e3), className: `flex-1 min-w-0 bg-[#0b0907] border border-[#2e241b] hover:border-[#4d3d2c] rounded-sm px-2.5 py-1.5 text-left text-[11px] text-[#c7baa4] truncate cursor-pointer transition-colors`, title: yt2 ? yt2.text : `The Legend Of Celestia`, children: yt2 ? yt2.text : `Sua jornada por Iliac come\xE7a aqui.` })] }), (0, B.jsxs)(`div`, { className: `${ee2 ? `hidden lg:flex` : `flex`} items-center gap-1 sm:gap-1.5 shrink-0`, children: [(0, B.jsxs)(`button`, { type: `button`, onClick: () => Qe2(false), className: `rpg-btn relative w-9 h-9 sm:w-10 sm:h-10 rounded-sm flex items-center justify-center cursor-pointer`, title: `[1] Golpe R\xE1pido`, children: [(0, B.jsx)(we, { className: `w-4 h-4 text-[#d4a359]` }), (0, B.jsx)(`span`, { className: `absolute top-0.5 left-1 text-[8px] font-mono-tabular text-[#b59767]`, children: `1` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => Qe2(true), className: `rpg-btn relative w-9 h-9 sm:w-10 sm:h-10 rounded-sm flex items-center justify-center cursor-pointer`, title: `[2] Golpe Pesado`, children: [(0, B.jsx)(we, { className: `w-4 h-4 text-[#d9534f]` }), (0, B.jsx)(`span`, { className: `absolute top-0.5 left-1 text-[8px] font-mono-tabular text-[#b59767]`, children: `2` })] }), bt2.map((e3) => (0, B.jsxs)(`button`, { type: `button`, onClick: () => tt2(e3.slotIndex), className: `rpg-btn relative w-9 h-9 sm:w-10 sm:h-10 rounded-sm flex items-center justify-center cursor-pointer`, title: `[${e3.slotKey}] ${e3.name} (${e3.cost} ${e3.resource === `mp` ? `MP` : `Vig`}) \u2014 ${e3.description}`, children: [(0, B.jsx)(In, { icon: e3.icon, className: `w-4 h-4 ${e3.colorClass}` }), (0, B.jsx)(`span`, { className: `absolute top-0.5 left-1 text-[8px] font-mono-tabular text-[#b59767]`, children: e3.slotKey }), (0, B.jsx)(`span`, { className: `absolute bottom-0.5 right-0.5 text-[8px] font-mono-tabular leading-none ${e3.resource === `mp` ? `text-[#8ab5d9]` : `text-[#87c29b]`}`, children: e3.cost })] }, e3.id)), (0, B.jsxs)(`button`, { type: `button`, onClick: nt2, className: `rpg-btn relative w-9 h-9 sm:w-10 sm:h-10 rounded-sm border-[#6e3a32] flex items-center justify-center cursor-pointer`, title: `[5] Po\xE7\xE3o de Vida`, children: [(0, B.jsx)(F, { className: `w-4 h-4 text-[#e27268]` }), (0, B.jsx)(`span`, { className: `absolute top-0.5 left-1 text-[8px] font-mono-tabular text-[#b59767]`, children: `5` })] })] }), (0, B.jsxs)(`div`, { className: `flex items-center gap-1 shrink-0`, children: [(0, B.jsxs)(`div`, { className: `${ee2 ? `hidden lg:flex` : `hidden sm:flex`} items-center gap-1`, children: [(0, B.jsx)(`button`, { type: `button`, onClick: () => {
    let e3 = I2.current;
    e3.inWater ? e3.diving = !e3.diving : e3.sneaking = !e3.sneaking, s2({ ...e3 });
  }, className: `rpg-btn w-8 h-8 rounded-sm flex items-center justify-center cursor-pointer ${o2.inWater ? o2.diving ? `border-[#5ca3d6] text-[#9ecff2]` : `border-[#4a85ad]` : o2.sneaking ? `border-[#73b87e] text-[#9de0a8]` : ``}`, title: o2.inWater ? o2.diving ? `[C] Subir` : `[C] Mergulhar` : `[C] Furtivo`, children: o2.inWater ? (0, B.jsx)(ke, { className: `w-3.5 h-3.5 text-[#5ca3d6]` }) : (0, B.jsx)(P, { className: `w-3.5 h-3.5 text-[#b59767]` }) }), (0, B.jsx)(`button`, { type: `button`, onClick: at2, className: `rpg-btn w-8 h-8 rounded-sm flex items-center justify-center cursor-pointer ${o2.weaponDrawn ? `` : `border-[#d4a359] text-[#e8b968]`}`, title: o2.weaponDrawn ? `[X] Guardar Arma` : `[X] Sacar Arma`, children: (0, B.jsx)(we, { className: `w-3.5 h-3.5 text-[#d4a359]` }) }), (0, B.jsx)(`button`, { type: `button`, onClick: ot2, className: `rpg-btn w-8 h-8 rounded-sm flex items-center justify-center cursor-pointer`, title: `[Z] Descansar / Acampar 4h`, children: (0, B.jsx)(pe, { className: `w-3.5 h-3.5 text-[#9cc2e3]` }) }), (0, B.jsx)(`button`, { type: `button`, onClick: dt2, className: `w-8 h-8 rounded-sm flex items-center justify-center cursor-pointer ${S2 ? `rpg-btn-primary border-[#f0cf6e]` : `rpg-btn`}`, title: `[E] Interagir`, children: (0, B.jsx)(oe, { className: `w-3.5 h-3.5` }) }), (0, B.jsx)(`div`, { className: `h-5 w-px bg-[#34291f] mx-0.5` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    U.playUiClick(), h2(`alchemy`), r2(`CRAFTING`);
  }, className: `rpg-btn px-2 py-1.5 rounded-sm text-xs flex items-center gap-1 cursor-pointer`, title: `Po\xE7\xF5es & Forja [K]`, children: [(0, B.jsx)(F, { className: `w-3.5 h-3.5 text-[#d4a359]` }), (0, B.jsx)(`span`, { className: `hidden xl:inline`, children: `Po\xE7\xF5es` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    U.playUiClick(), r2(`AUTOMAP`);
  }, className: `rpg-btn px-2 py-1.5 rounded-sm text-xs flex items-center gap-1 cursor-pointer`, title: `Mapa do Mundo [M]`, children: [(0, B.jsx)(de, { className: `w-3.5 h-3.5 text-[#d4a359]` }), (0, B.jsx)(`span`, { className: `hidden xl:inline`, children: `Mapa` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    U.playUiClick(), E2(`quests`), r2(`CHARACTER_SHEET`);
  }, className: `rpg-btn relative px-2 py-1.5 rounded-sm text-xs flex items-center gap-1 cursor-pointer`, title: `Di\xE1rio de Miss\xF5es [J]`, children: [(0, B.jsx)(_e, { className: `w-3.5 h-3.5 text-[#e8b968]` }), (0, B.jsx)(`span`, { className: `hidden xl:inline`, children: `Miss\xF5es` }), vt2 > 0 && (0, B.jsx)(`span`, { className: `text-[10px] font-mono-tabular font-bold text-[#f0cf6e]`, children: vt2 })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    U.playUiClick(), r2(`INVENTORY`);
  }, className: `rpg-btn relative px-2 py-1.5 rounded-sm text-xs flex items-center gap-1 cursor-pointer`, title: `Mochila e Equipamentos [B]`, children: [(0, B.jsx)(O, { className: `w-3.5 h-3.5 text-[#d4a359]` }), (0, B.jsx)(`span`, { className: `hidden xl:inline`, children: `Mochila` })] }), (0, B.jsxs)(`button`, { type: `button`, onClick: () => {
    U.playUiClick(), E2(`stats`), r2(`CHARACTER_SHEET`);
  }, className: `rpg-btn px-2 py-1.5 rounded-sm text-xs flex items-center gap-1 cursor-pointer`, title: `Ficha & Atributos [I]`, children: [(0, B.jsx)(Ee, { className: `w-3.5 h-3.5 text-[#d4a359]` }), (0, B.jsx)(`span`, { className: `hidden xl:inline`, children: `Ficha` })] })] })] }), (0, B.jsxs)(`div`, { className: `relative h-2.5 w-full bg-[#080604] border-t border-[#261d15] overflow-hidden`, title: `Experi\xEAncia: ${o2.xp} / ${o2.xpNext}`, children: [(0, B.jsx)(`div`, { className: `h-full bg-gradient-to-r from-[#2e6b44] via-[#479c63] to-[#63bd7b] transition-all duration-200`, style: { width: `${_t2}%` } }), (0, B.jsx)(`div`, { className: `pointer-events-none absolute inset-0`, style: { backgroundImage: `repeating-linear-gradient(to right, transparent 0, transparent calc(10% - 1px), rgba(8,6,4,0.8) calc(10% - 1px), rgba(8,6,4,0.8) 10%)` } }), (0, B.jsxs)(`span`, { className: `pointer-events-none absolute inset-0 flex items-center justify-center text-[8px] font-mono-tabular text-[#e6dccb]/85 tracking-wider drop-shadow-[0_1px_1px_rgba(0,0,0,1)]`, children: [`XP `, o2.xp, `/`, o2.xpNext] })] })] }), n2 === `DIALOGUE` && b2 && (0, B.jsx)(Kr, { atlas: e2, npc: b2, player: o2, quests: g2, onClose: () => {
    x2(null), r2(`PLAYING`);
  }, onUpdatePlayer: (e3) => {
    I2.current = e3(I2.current), s2({ ...I2.current });
  }, onUpdateQuests: (e3) => {
    _2((t3) => {
      let n3 = e3(t3), r3 = n3.filter((e4) => e4.status === `completed`).length;
      return j2((e4) => ({ ...e4, questsCompleted: r3 })), n3;
    });
  }, onRevealSecretOnMap: (e3, t3, n3) => {
    k2((r3) => [...r3, { x: e3, y: t3, label: n3 }]);
  }, onOpenCraftStation: (e3) => {
    h2(e3), x2(null), r2(`CRAFTING`);
  }, onLog: V2 }), n2 === `CHARACTER_SHEET` && (0, B.jsx)(Lr, { atlas: e2, player: o2, quests: g2, initialTab: T2, onUnequipSlot: it2, onToggleWeaponDrawn: at2, onClose: () => r2(`PLAYING`) }), n2 === `INVENTORY` && (0, B.jsx)(Jr, { atlas: e2, player: o2, onUseOrEquipItem: rt2, onUnequipSlot: it2, onToggleWeaponDrawn: at2, onClose: () => r2(`PLAYING`) }), n2 === `AUTOMAP` && (0, B.jsx)(Ke, { floor: ft2, player: o2, revealedSecrets: D2, discoveredLocations: L2.current ? Array.from(L2.current.discoveredLocations.values()) : [], quests: g2, worldSeed: L2.current?.seed, onFastTravel: st2, onClose: () => r2(`PLAYING`) }), n2 === `CRAFTING` && (0, B.jsx)(Wr, { player: o2, initialStation: m2, onCraft: ct2, onRepairItem: lt2, onEnchantItem: ut2, onClose: () => r2(`PLAYING`) }), n2 === `GAME_OVER` && (0, B.jsx)(`div`, { className: `fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4`, children: (0, B.jsxs)(`div`, { className: `rpg-panel rounded-md max-w-md w-full p-6 text-center flex flex-col items-center gap-4`, children: [(0, B.jsx)(Pr, { atlas: e2, anim: `DIE`, palette: `gold`, playerLook: nn(o2), width: 140, height: 110 }), (0, B.jsx)(`h2`, { className: `font-display text-2xl font-bold text-[#e07b72]`, children: `Sua Jornada Chegou ao Fim` }), (0, B.jsxs)(`p`, { className: `text-sm text-[#a89a84]`, children: [o2.name, ` tombou nas profundezas de `, ft2.name, `.`] }), (0, B.jsxs)(`div`, { className: `w-full rpg-subpanel rounded-sm p-3 text-xs font-mono-tabular space-y-1.5`, children: [(0, B.jsxs)(`div`, { className: `flex justify-between`, children: [(0, B.jsx)(`span`, { className: `text-[#8f806b]`, children: `Profundidade M\xE1xima:` }), (0, B.jsx)(`span`, { children: A2.deepestFloor === 0 ? `Cidade` : `N\xEDvel ${A2.deepestFloor}` })] }), (0, B.jsxs)(`div`, { className: `flex justify-between`, children: [(0, B.jsx)(`span`, { className: `text-[#8f806b]`, children: `Inimigos Derrotados:` }), (0, B.jsx)(`span`, { children: A2.enemiesSlain })] }), (0, B.jsxs)(`div`, { className: `flex justify-between`, children: [(0, B.jsx)(`span`, { className: `text-[#8f806b]`, children: `Miss\xF5es Conclu\xEDdas:` }), (0, B.jsx)(`span`, { children: A2.questsCompleted })] }), (0, B.jsxs)(`div`, { className: `flex justify-between`, children: [(0, B.jsx)(`span`, { className: `text-[#8f806b]`, children: `Ouro Acumulado:` }), (0, B.jsxs)(`span`, { className: `text-[#e8b968]`, children: [o2.gold, ` moedas`] })] })] }), (0, B.jsx)(`button`, { type: `button`, onClick: () => r2(`TITLE_MENU`), className: `rpg-btn-primary w-full py-2.5 text-sm font-display font-semibold rounded-sm cursor-pointer`, children: `Nova Expedi\xE7\xE3o` })] }) })] });
}
(0, Ie.createRoot)(document.getElementById(`root`)).render((0, B.jsx)(pa, {}));
;
(() => {
  const clamp = (v2) => Math.max(0.6, Math.min(1.8, v2));
  globalThis.__camZoom = 1;
  window.addEventListener("wheel", (e2) => {
    if (e2.target && e2.target.tagName === `CANVAS`) {
      e2.preventDefault();
      globalThis.__camZoom = clamp(globalThis.__camZoom * (1 + Math.sign(e2.deltaY) * 0.08));
    }
  }, { passive: false });
  let pd = 0;
  const td = (ev) => {
    if (ev.touches.length === 2) {
      const a2 = ev.touches[0], b2 = ev.touches[1];
      return Math.hypot(a2.clientX - b2.clientX, a2.clientY - b2.clientY);
    }
    return 0;
  };
  window.addEventListener("touchstart", (ev) => {
    pd = td(ev);
  }, { passive: true });
  window.addEventListener("touchmove", (ev) => {
    if (ev.touches.length === 2) {
      const d2 = td(ev);
      if (pd > 0 && d2 > 0) globalThis.__camZoom = clamp(globalThis.__camZoom * (pd / d2));
      pd = d2;
      ev.preventDefault();
    }
  }, { passive: false });
  window.addEventListener("touchend", () => {
    pd = 0;
  }, { passive: true });
})();

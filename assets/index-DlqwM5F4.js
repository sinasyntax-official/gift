(function () {
  const I = document.createElement("link").relList;
  if (I && I.supports && I.supports("modulepreload")) return;
  for (const W of document.querySelectorAll('link[rel="modulepreload"]')) ye(W);
  new MutationObserver((W) => {
    for (const X of W)
      if (X.type === "childList")
        for (const fe of X.addedNodes)
          fe.tagName === "LINK" && fe.rel === "modulepreload" && ye(fe);
  }).observe(document, { childList: !0, subtree: !0 });
  function y(W) {
    const X = {};
    return (
      W.integrity && (X.integrity = W.integrity),
      W.referrerPolicy && (X.referrerPolicy = W.referrerPolicy),
      W.crossOrigin === "use-credentials"
        ? (X.credentials = "include")
        : W.crossOrigin === "anonymous"
          ? (X.credentials = "omit")
          : (X.credentials = "same-origin"),
      X
    );
  }
  function ye(W) {
    if (W.ep) return;
    W.ep = !0;
    const X = y(W);
    fetch(W.href, X);
  }
})();
function Fa(R) {
  return R && R.__esModule && Object.prototype.hasOwnProperty.call(R, "default")
    ? R.default
    : R;
}
var Fo = { exports: {} },
  Or = {},
  Do = { exports: {} },
  H = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ja;
function zf() {
  if (ja) return H;
  ja = 1;
  var R = Symbol.for("react.element"),
    I = Symbol.for("react.portal"),
    y = Symbol.for("react.fragment"),
    ye = Symbol.for("react.strict_mode"),
    W = Symbol.for("react.profiler"),
    X = Symbol.for("react.provider"),
    fe = Symbol.for("react.context"),
    de = Symbol.for("react.forward_ref"),
    Z = Symbol.for("react.suspense"),
    le = Symbol.for("react.memo"),
    $ = Symbol.for("react.lazy"),
    J = Symbol.iterator;
  function K(u) {
    return u === null || typeof u != "object"
      ? null
      : ((u = (J && u[J]) || u["@@iterator"]),
        typeof u == "function" ? u : null);
  }
  var ge = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    Me = Object.assign,
    ee = {};
  function B(u, m, x) {
    ((this.props = u),
      (this.context = m),
      (this.refs = ee),
      (this.updater = x || ge));
  }
  ((B.prototype.isReactComponent = {}),
    (B.prototype.setState = function (u, m) {
      if (typeof u != "object" && typeof u != "function" && u != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, u, m, "setState");
    }),
    (B.prototype.forceUpdate = function (u) {
      this.updater.enqueueForceUpdate(this, u, "forceUpdate");
    }));
  function nt() {}
  nt.prototype = B.prototype;
  function Ve(u, m, x) {
    ((this.props = u),
      (this.context = m),
      (this.refs = ee),
      (this.updater = x || ge));
  }
  var b = (Ve.prototype = new nt());
  ((b.constructor = Ve), Me(b, B.prototype), (b.isPureReactComponent = !0));
  var te = Array.isArray,
    Te = Object.prototype.hasOwnProperty,
    ke = { current: null },
    Ee = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Ie(u, m, x) {
    var E,
      _ = {},
      P = null,
      N = null;
    if (m != null)
      for (E in (m.ref !== void 0 && (N = m.ref),
      m.key !== void 0 && (P = "" + m.key),
      m))
        Te.call(m, E) && !Ee.hasOwnProperty(E) && (_[E] = m[E]);
    var M = arguments.length - 2;
    if (M === 1) _.children = x;
    else if (1 < M) {
      for (var A = Array(M), Y = 0; Y < M; Y++) A[Y] = arguments[Y + 2];
      _.children = A;
    }
    if (u && u.defaultProps)
      for (E in ((M = u.defaultProps), M)) _[E] === void 0 && (_[E] = M[E]);
    return {
      $$typeof: R,
      type: u,
      key: P,
      ref: N,
      props: _,
      _owner: ke.current,
    };
  }
  function st(u, m) {
    return {
      $$typeof: R,
      type: u.type,
      key: m,
      ref: u.ref,
      props: u.props,
      _owner: u._owner,
    };
  }
  function Ye(u) {
    return typeof u == "object" && u !== null && u.$$typeof === R;
  }
  function Rt(u) {
    var m = { "=": "=0", ":": "=2" };
    return (
      "$" +
      u.replace(/[=:]/g, function (x) {
        return m[x];
      })
    );
  }
  var at = /\/+/g;
  function We(u, m) {
    return typeof u == "object" && u !== null && u.key != null
      ? Rt("" + u.key)
      : m.toString(36);
  }
  function Ke(u, m, x, E, _) {
    var P = typeof u;
    (P === "undefined" || P === "boolean") && (u = null);
    var N = !1;
    if (u === null) N = !0;
    else
      switch (P) {
        case "string":
        case "number":
          N = !0;
          break;
        case "object":
          switch (u.$$typeof) {
            case R:
            case I:
              N = !0;
          }
      }
    if (N)
      return (
        (N = u),
        (_ = _(N)),
        (u = E === "" ? "." + We(N, 0) : E),
        te(_)
          ? ((x = ""),
            u != null && (x = u.replace(at, "$&/") + "/"),
            Ke(_, m, x, "", function (Y) {
              return Y;
            }))
          : _ != null &&
            (Ye(_) &&
              (_ = st(
                _,
                x +
                  (!_.key || (N && N.key === _.key)
                    ? ""
                    : ("" + _.key).replace(at, "$&/") + "/") +
                  u,
              )),
            m.push(_)),
        1
      );
    if (((N = 0), (E = E === "" ? "." : E + ":"), te(u)))
      for (var M = 0; M < u.length; M++) {
        P = u[M];
        var A = E + We(P, M);
        N += Ke(P, m, x, A, _);
      }
    else if (((A = K(u)), typeof A == "function"))
      for (u = A.call(u), M = 0; !(P = u.next()).done; )
        ((P = P.value), (A = E + We(P, M++)), (N += Ke(P, m, x, A, _)));
    else if (P === "object")
      throw (
        (m = String(u)),
        Error(
          "Objects are not valid as a React child (found: " +
            (m === "[object Object]"
              ? "object with keys {" + Object.keys(u).join(", ") + "}"
              : m) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    return N;
  }
  function Xe(u, m, x) {
    if (u == null) return u;
    var E = [],
      _ = 0;
    return (
      Ke(u, E, "", "", function (P) {
        return m.call(x, P, _++);
      }),
      E
    );
  }
  function Re(u) {
    if (u._status === -1) {
      var m = u._result;
      ((m = m()),
        m.then(
          function (x) {
            (u._status === 0 || u._status === -1) &&
              ((u._status = 1), (u._result = x));
          },
          function (x) {
            (u._status === 0 || u._status === -1) &&
              ((u._status = 2), (u._result = x));
          },
        ),
        u._status === -1 && ((u._status = 0), (u._result = m)));
    }
    if (u._status === 1) return u._result.default;
    throw u._result;
  }
  var ae = { current: null },
    C = { transition: null },
    U = {
      ReactCurrentDispatcher: ae,
      ReactCurrentBatchConfig: C,
      ReactCurrentOwner: ke,
    };
  function c() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (H.Children = {
      map: Xe,
      forEach: function (u, m, x) {
        Xe(
          u,
          function () {
            m.apply(this, arguments);
          },
          x,
        );
      },
      count: function (u) {
        var m = 0;
        return (
          Xe(u, function () {
            m++;
          }),
          m
        );
      },
      toArray: function (u) {
        return (
          Xe(u, function (m) {
            return m;
          }) || []
        );
      },
      only: function (u) {
        if (!Ye(u))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return u;
      },
    }),
    (H.Component = B),
    (H.Fragment = y),
    (H.Profiler = W),
    (H.PureComponent = Ve),
    (H.StrictMode = ye),
    (H.Suspense = Z),
    (H.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = U),
    (H.act = c),
    (H.cloneElement = function (u, m, x) {
      if (u == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            u +
            ".",
        );
      var E = Me({}, u.props),
        _ = u.key,
        P = u.ref,
        N = u._owner;
      if (m != null) {
        if (
          (m.ref !== void 0 && ((P = m.ref), (N = ke.current)),
          m.key !== void 0 && (_ = "" + m.key),
          u.type && u.type.defaultProps)
        )
          var M = u.type.defaultProps;
        for (A in m)
          Te.call(m, A) &&
            !Ee.hasOwnProperty(A) &&
            (E[A] = m[A] === void 0 && M !== void 0 ? M[A] : m[A]);
      }
      var A = arguments.length - 2;
      if (A === 1) E.children = x;
      else if (1 < A) {
        M = Array(A);
        for (var Y = 0; Y < A; Y++) M[Y] = arguments[Y + 2];
        E.children = M;
      }
      return { $$typeof: R, type: u.type, key: _, ref: P, props: E, _owner: N };
    }),
    (H.createContext = function (u) {
      return (
        (u = {
          $$typeof: fe,
          _currentValue: u,
          _currentValue2: u,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (u.Provider = { $$typeof: X, _context: u }),
        (u.Consumer = u)
      );
    }),
    (H.createElement = Ie),
    (H.createFactory = function (u) {
      var m = Ie.bind(null, u);
      return ((m.type = u), m);
    }),
    (H.createRef = function () {
      return { current: null };
    }),
    (H.forwardRef = function (u) {
      return { $$typeof: de, render: u };
    }),
    (H.isValidElement = Ye),
    (H.lazy = function (u) {
      return { $$typeof: $, _payload: { _status: -1, _result: u }, _init: Re };
    }),
    (H.memo = function (u, m) {
      return { $$typeof: le, type: u, compare: m === void 0 ? null : m };
    }),
    (H.startTransition = function (u) {
      var m = C.transition;
      C.transition = {};
      try {
        u();
      } finally {
        C.transition = m;
      }
    }),
    (H.unstable_act = c),
    (H.useCallback = function (u, m) {
      return ae.current.useCallback(u, m);
    }),
    (H.useContext = function (u) {
      return ae.current.useContext(u);
    }),
    (H.useDebugValue = function () {}),
    (H.useDeferredValue = function (u) {
      return ae.current.useDeferredValue(u);
    }),
    (H.useEffect = function (u, m) {
      return ae.current.useEffect(u, m);
    }),
    (H.useId = function () {
      return ae.current.useId();
    }),
    (H.useImperativeHandle = function (u, m, x) {
      return ae.current.useImperativeHandle(u, m, x);
    }),
    (H.useInsertionEffect = function (u, m) {
      return ae.current.useInsertionEffect(u, m);
    }),
    (H.useLayoutEffect = function (u, m) {
      return ae.current.useLayoutEffect(u, m);
    }),
    (H.useMemo = function (u, m) {
      return ae.current.useMemo(u, m);
    }),
    (H.useReducer = function (u, m, x) {
      return ae.current.useReducer(u, m, x);
    }),
    (H.useRef = function (u) {
      return ae.current.useRef(u);
    }),
    (H.useState = function (u) {
      return ae.current.useState(u);
    }),
    (H.useSyncExternalStore = function (u, m, x) {
      return ae.current.useSyncExternalStore(u, m, x);
    }),
    (H.useTransition = function () {
      return ae.current.useTransition();
    }),
    (H.version = "18.3.1"),
    H
  );
}
var Pa;
function Vo() {
  return (Pa || ((Pa = 1), (Do.exports = zf())), Do.exports);
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Ma;
function Of() {
  if (Ma) return Or;
  Ma = 1;
  var R = Vo(),
    I = Symbol.for("react.element"),
    y = Symbol.for("react.fragment"),
    ye = Object.prototype.hasOwnProperty,
    W = R.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    X = { key: !0, ref: !0, __self: !0, __source: !0 };
  function fe(de, Z, le) {
    var $,
      J = {},
      K = null,
      ge = null;
    (le !== void 0 && (K = "" + le),
      Z.key !== void 0 && (K = "" + Z.key),
      Z.ref !== void 0 && (ge = Z.ref));
    for ($ in Z) ye.call(Z, $) && !X.hasOwnProperty($) && (J[$] = Z[$]);
    if (de && de.defaultProps)
      for ($ in ((Z = de.defaultProps), Z)) J[$] === void 0 && (J[$] = Z[$]);
    return {
      $$typeof: I,
      type: de,
      key: K,
      ref: ge,
      props: J,
      _owner: W.current,
    };
  }
  return ((Or.Fragment = y), (Or.jsx = fe), (Or.jsxs = fe), Or);
}
var Ta;
function If() {
  return (Ta || ((Ta = 1), (Fo.exports = Of())), Fo.exports);
}
var p = If(),
  Tt = Vo();
const Ff = Fa(Tt);
var Ql = {},
  Uo = { exports: {} },
  tt = {},
  Ao = { exports: {} },
  Bo = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Ra;
function Df() {
  return (
    Ra ||
      ((Ra = 1),
      (function (R) {
        function I(C, U) {
          var c = C.length;
          C.push(U);
          e: for (; 0 < c; ) {
            var u = (c - 1) >>> 1,
              m = C[u];
            if (0 < W(m, U)) ((C[u] = U), (C[c] = m), (c = u));
            else break e;
          }
        }
        function y(C) {
          return C.length === 0 ? null : C[0];
        }
        function ye(C) {
          if (C.length === 0) return null;
          var U = C[0],
            c = C.pop();
          if (c !== U) {
            C[0] = c;
            e: for (var u = 0, m = C.length, x = m >>> 1; u < x; ) {
              var E = 2 * (u + 1) - 1,
                _ = C[E],
                P = E + 1,
                N = C[P];
              if (0 > W(_, c))
                P < m && 0 > W(N, _)
                  ? ((C[u] = N), (C[P] = c), (u = P))
                  : ((C[u] = _), (C[E] = c), (u = E));
              else if (P < m && 0 > W(N, c)) ((C[u] = N), (C[P] = c), (u = P));
              else break e;
            }
          }
          return U;
        }
        function W(C, U) {
          var c = C.sortIndex - U.sortIndex;
          return c !== 0 ? c : C.id - U.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var X = performance;
          R.unstable_now = function () {
            return X.now();
          };
        } else {
          var fe = Date,
            de = fe.now();
          R.unstable_now = function () {
            return fe.now() - de;
          };
        }
        var Z = [],
          le = [],
          $ = 1,
          J = null,
          K = 3,
          ge = !1,
          Me = !1,
          ee = !1,
          B = typeof setTimeout == "function" ? setTimeout : null,
          nt = typeof clearTimeout == "function" ? clearTimeout : null,
          Ve = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function b(C) {
          for (var U = y(le); U !== null; ) {
            if (U.callback === null) ye(le);
            else if (U.startTime <= C)
              (ye(le), (U.sortIndex = U.expirationTime), I(Z, U));
            else break;
            U = y(le);
          }
        }
        function te(C) {
          if (((ee = !1), b(C), !Me))
            if (y(Z) !== null) ((Me = !0), Re(Te));
            else {
              var U = y(le);
              U !== null && ae(te, U.startTime - C);
            }
        }
        function Te(C, U) {
          ((Me = !1), ee && ((ee = !1), nt(Ie), (Ie = -1)), (ge = !0));
          var c = K;
          try {
            for (
              b(U), J = y(Z);
              J !== null && (!(J.expirationTime > U) || (C && !Rt()));
            ) {
              var u = J.callback;
              if (typeof u == "function") {
                ((J.callback = null), (K = J.priorityLevel));
                var m = u(J.expirationTime <= U);
                ((U = R.unstable_now()),
                  typeof m == "function"
                    ? (J.callback = m)
                    : J === y(Z) && ye(Z),
                  b(U));
              } else ye(Z);
              J = y(Z);
            }
            if (J !== null) var x = !0;
            else {
              var E = y(le);
              (E !== null && ae(te, E.startTime - U), (x = !1));
            }
            return x;
          } finally {
            ((J = null), (K = c), (ge = !1));
          }
        }
        var ke = !1,
          Ee = null,
          Ie = -1,
          st = 5,
          Ye = -1;
        function Rt() {
          return !(R.unstable_now() - Ye < st);
        }
        function at() {
          if (Ee !== null) {
            var C = R.unstable_now();
            Ye = C;
            var U = !0;
            try {
              U = Ee(!0, C);
            } finally {
              U ? We() : ((ke = !1), (Ee = null));
            }
          } else ke = !1;
        }
        var We;
        if (typeof Ve == "function")
          We = function () {
            Ve(at);
          };
        else if (typeof MessageChannel < "u") {
          var Ke = new MessageChannel(),
            Xe = Ke.port2;
          ((Ke.port1.onmessage = at),
            (We = function () {
              Xe.postMessage(null);
            }));
        } else
          We = function () {
            B(at, 0);
          };
        function Re(C) {
          ((Ee = C), ke || ((ke = !0), We()));
        }
        function ae(C, U) {
          Ie = B(function () {
            C(R.unstable_now());
          }, U);
        }
        ((R.unstable_IdlePriority = 5),
          (R.unstable_ImmediatePriority = 1),
          (R.unstable_LowPriority = 4),
          (R.unstable_NormalPriority = 3),
          (R.unstable_Profiling = null),
          (R.unstable_UserBlockingPriority = 2),
          (R.unstable_cancelCallback = function (C) {
            C.callback = null;
          }),
          (R.unstable_continueExecution = function () {
            Me || ge || ((Me = !0), Re(Te));
          }),
          (R.unstable_forceFrameRate = function (C) {
            0 > C || 125 < C
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (st = 0 < C ? Math.floor(1e3 / C) : 5);
          }),
          (R.unstable_getCurrentPriorityLevel = function () {
            return K;
          }),
          (R.unstable_getFirstCallbackNode = function () {
            return y(Z);
          }),
          (R.unstable_next = function (C) {
            switch (K) {
              case 1:
              case 2:
              case 3:
                var U = 3;
                break;
              default:
                U = K;
            }
            var c = K;
            K = U;
            try {
              return C();
            } finally {
              K = c;
            }
          }),
          (R.unstable_pauseExecution = function () {}),
          (R.unstable_requestPaint = function () {}),
          (R.unstable_runWithPriority = function (C, U) {
            switch (C) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                C = 3;
            }
            var c = K;
            K = C;
            try {
              return U();
            } finally {
              K = c;
            }
          }),
          (R.unstable_scheduleCallback = function (C, U, c) {
            var u = R.unstable_now();
            switch (
              (typeof c == "object" && c !== null
                ? ((c = c.delay),
                  (c = typeof c == "number" && 0 < c ? u + c : u))
                : (c = u),
              C)
            ) {
              case 1:
                var m = -1;
                break;
              case 2:
                m = 250;
                break;
              case 5:
                m = 1073741823;
                break;
              case 4:
                m = 1e4;
                break;
              default:
                m = 5e3;
            }
            return (
              (m = c + m),
              (C = {
                id: $++,
                callback: U,
                priorityLevel: C,
                startTime: c,
                expirationTime: m,
                sortIndex: -1,
              }),
              c > u
                ? ((C.sortIndex = c),
                  I(le, C),
                  y(Z) === null &&
                    C === y(le) &&
                    (ee ? (nt(Ie), (Ie = -1)) : (ee = !0), ae(te, c - u)))
                : ((C.sortIndex = m), I(Z, C), Me || ge || ((Me = !0), Re(Te))),
              C
            );
          }),
          (R.unstable_shouldYield = Rt),
          (R.unstable_wrapCallback = function (C) {
            var U = K;
            return function () {
              var c = K;
              K = U;
              try {
                return C.apply(this, arguments);
              } finally {
                K = c;
              }
            };
          }));
      })(Bo)),
    Bo
  );
}
var La;
function Uf() {
  return (La || ((La = 1), (Ao.exports = Df())), Ao.exports);
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var za;
function Af() {
  if (za) return tt;
  za = 1;
  var R = Vo(),
    I = Uf();
  function y(e) {
    for (
      var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
        n = 1;
      n < arguments.length;
      n++
    )
      t += "&args[]=" + encodeURIComponent(arguments[n]);
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var ye = new Set(),
    W = {};
  function X(e, t) {
    (fe(e, t), fe(e + "Capture", t));
  }
  function fe(e, t) {
    for (W[e] = t, e = 0; e < t.length; e++) ye.add(t[e]);
  }
  var de = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Z = Object.prototype.hasOwnProperty,
    le =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    $ = {},
    J = {};
  function K(e) {
    return Z.call(J, e)
      ? !0
      : Z.call($, e)
        ? !1
        : le.test(e)
          ? (J[e] = !0)
          : (($[e] = !0), !1);
  }
  function ge(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r
          ? !1
          : n !== null
            ? !n.acceptsBooleans
            : ((e = e.toLowerCase().slice(0, 5)),
              e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function Me(e, t, n, r) {
    if (t === null || typeof t > "u" || ge(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null)
      switch (n.type) {
        case 3:
          return !t;
        case 4:
          return t === !1;
        case 5:
          return isNaN(t);
        case 6:
          return isNaN(t) || 1 > t;
      }
    return !1;
  }
  function ee(e, t, n, r, l, i, o) {
    ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
      (this.attributeName = r),
      (this.attributeNamespace = l),
      (this.mustUseProperty = n),
      (this.propertyName = e),
      (this.type = t),
      (this.sanitizeURL = i),
      (this.removeEmptyString = o));
  }
  var B = {};
  ("children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (e) {
      B[e] = new ee(e, 0, !1, e, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (e) {
      var t = e[0];
      B[t] = new ee(t, 1, !1, e[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(
      function (e) {
        B[e] = new ee(e, 2, !1, e.toLowerCase(), null, !1, !1);
      },
    ),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (e) {
      B[e] = new ee(e, 2, !1, e, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (e) {
        B[e] = new ee(e, 3, !1, e.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (e) {
      B[e] = new ee(e, 3, !0, e, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (e) {
      B[e] = new ee(e, 4, !1, e, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (e) {
      B[e] = new ee(e, 6, !1, e, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (e) {
      B[e] = new ee(e, 5, !1, e.toLowerCase(), null, !1, !1);
    }));
  var nt = /[\-:]([a-z])/g;
  function Ve(e) {
    return e[1].toUpperCase();
  }
  ("accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (e) {
      var t = e.replace(nt, Ve);
      B[t] = new ee(t, 1, !1, e, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (e) {
        var t = e.replace(nt, Ve);
        B[t] = new ee(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
      var t = e.replace(nt, Ve);
      B[t] = new ee(
        t,
        1,
        !1,
        e,
        "http://www.w3.org/XML/1998/namespace",
        !1,
        !1,
      );
    }),
    ["tabIndex", "crossOrigin"].forEach(function (e) {
      B[e] = new ee(e, 1, !1, e.toLowerCase(), null, !1, !1);
    }),
    (B.xlinkHref = new ee(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1,
    )),
    ["src", "href", "action", "formAction"].forEach(function (e) {
      B[e] = new ee(e, 1, !1, e.toLowerCase(), null, !0, !0);
    }));
  function b(e, t, n, r) {
    var l = B.hasOwnProperty(t) ? B[t] : null;
    (l !== null
      ? l.type !== 0
      : r ||
        !(2 < t.length) ||
        (t[0] !== "o" && t[0] !== "O") ||
        (t[1] !== "n" && t[1] !== "N")) &&
      (Me(t, n, l, r) && (n = null),
      r || l === null
        ? K(t) &&
          (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
        : l.mustUseProperty
          ? (e[l.propertyName] = n === null ? (l.type === 3 ? !1 : "") : n)
          : ((t = l.attributeName),
            (r = l.attributeNamespace),
            n === null
              ? e.removeAttribute(t)
              : ((l = l.type),
                (n = l === 3 || (l === 4 && n === !0) ? "" : "" + n),
                r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var te = R.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    Te = Symbol.for("react.element"),
    ke = Symbol.for("react.portal"),
    Ee = Symbol.for("react.fragment"),
    Ie = Symbol.for("react.strict_mode"),
    st = Symbol.for("react.profiler"),
    Ye = Symbol.for("react.provider"),
    Rt = Symbol.for("react.context"),
    at = Symbol.for("react.forward_ref"),
    We = Symbol.for("react.suspense"),
    Ke = Symbol.for("react.suspense_list"),
    Xe = Symbol.for("react.memo"),
    Re = Symbol.for("react.lazy"),
    ae = Symbol.for("react.offscreen"),
    C = Symbol.iterator;
  function U(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (C && e[C]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var c = Object.assign,
    u;
  function m(e) {
    if (u === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        u = (t && t[1]) || "";
      }
    return (
      `
` +
      u +
      e
    );
  }
  var x = !1;
  function E(e, t) {
    if (!e || x) return "";
    x = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t)
        if (
          ((t = function () {
            throw Error();
          }),
          Object.defineProperty(t.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(t, []);
          } catch (v) {
            var r = v;
          }
          Reflect.construct(e, [], t);
        } else {
          try {
            t.call();
          } catch (v) {
            r = v;
          }
          e.call(t.prototype);
        }
      else {
        try {
          throw Error();
        } catch (v) {
          r = v;
        }
        e();
      }
    } catch (v) {
      if (v && r && typeof v.stack == "string") {
        for (
          var l = v.stack.split(`
`),
            i = r.stack.split(`
`),
            o = l.length - 1,
            s = i.length - 1;
          1 <= o && 0 <= s && l[o] !== i[s];
        )
          s--;
        for (; 1 <= o && 0 <= s; o--, s--)
          if (l[o] !== i[s]) {
            if (o !== 1 || s !== 1)
              do
                if ((o--, s--, 0 > s || l[o] !== i[s])) {
                  var a =
                    `
` + l[o].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      a.includes("<anonymous>") &&
                      (a = a.replace("<anonymous>", e.displayName)),
                    a
                  );
                }
              while (1 <= o && 0 <= s);
            break;
          }
      }
    } finally {
      ((x = !1), (Error.prepareStackTrace = n));
    }
    return (e = e ? e.displayName || e.name : "") ? m(e) : "";
  }
  function _(e) {
    switch (e.tag) {
      case 5:
        return m(e.type);
      case 16:
        return m("Lazy");
      case 13:
        return m("Suspense");
      case 19:
        return m("SuspenseList");
      case 0:
      case 2:
      case 15:
        return ((e = E(e.type, !1)), e);
      case 11:
        return ((e = E(e.type.render, !1)), e);
      case 1:
        return ((e = E(e.type, !0)), e);
      default:
        return "";
    }
  }
  function P(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Ee:
        return "Fragment";
      case ke:
        return "Portal";
      case st:
        return "Profiler";
      case Ie:
        return "StrictMode";
      case We:
        return "Suspense";
      case Ke:
        return "SuspenseList";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Rt:
          return (e.displayName || "Context") + ".Consumer";
        case Ye:
          return (e._context.displayName || "Context") + ".Provider";
        case at:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case Xe:
          return (
            (t = e.displayName || null),
            t !== null ? t : P(e.type) || "Memo"
          );
        case Re:
          ((t = e._payload), (e = e._init));
          try {
            return P(e(t));
          } catch {}
      }
    return null;
  }
  function N(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (e = t.render),
          (e = e.displayName || e.name || ""),
          t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return P(t);
      case 8:
        return t === Ie ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function M(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function A(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function Y(e) {
    var t = A(e) ? "checked" : "value",
      n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      r = "" + e[t];
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var l = n.get,
        i = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return l.call(this);
          },
          set: function (o) {
            ((r = "" + o), i.call(this, o));
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return r;
          },
          setValue: function (o) {
            r = "" + o;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function ne(e) {
    e._valueTracker || (e._valueTracker = Y(e));
  }
  function oe(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
      r = "";
    return (
      e && (r = A(e) ? (e.checked ? "true" : "false") : e.value),
      (e = r),
      e !== n ? (t.setValue(e), !0) : !1
    );
  }
  function me(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Q(e, t) {
    var n = t.checked;
    return c({}, t, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: n ?? e._wrapperState.initialChecked,
    });
  }
  function Le(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
      r = t.checked != null ? t.checked : t.defaultChecked;
    ((n = M(t.value != null ? t.value : n)),
      (e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled:
          t.type === "checkbox" || t.type === "radio"
            ? t.checked != null
            : t.value != null,
      }));
  }
  function Ge(e, t) {
    ((t = t.checked), t != null && b(e, "checked", t, !1));
  }
  function He(e, t) {
    Ge(e, t);
    var n = M(t.value),
      r = t.type;
    if (n != null)
      r === "number"
        ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
        : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    (t.hasOwnProperty("value")
      ? yt(e, t.type, n)
      : t.hasOwnProperty("defaultValue") && yt(e, t.type, M(t.defaultValue)),
      t.checked == null &&
        t.defaultChecked != null &&
        (e.defaultChecked = !!t.defaultChecked));
  }
  function ct(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (
        !(
          (r !== "submit" && r !== "reset") ||
          (t.value !== void 0 && t.value !== null)
        )
      )
        return;
      ((t = "" + e._wrapperState.initialValue),
        n || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((n = e.name),
      n !== "" && (e.name = ""),
      (e.defaultChecked = !!e._wrapperState.initialChecked),
      n !== "" && (e.name = n));
  }
  function yt(e, t, n) {
    (t !== "number" || me(e.ownerDocument) !== e) &&
      (n == null
        ? (e.defaultValue = "" + e._wrapperState.initialValue)
        : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Fe = Array.isArray;
  function Vt(e, t, n, r) {
    if (((e = e.options), t)) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++)
        ((l = t.hasOwnProperty("$" + e[n].value)),
          e[n].selected !== l && (e[n].selected = l),
          l && r && (e[n].defaultSelected = !0));
    } else {
      for (n = "" + M(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          ((e[l].selected = !0), r && (e[l].defaultSelected = !0));
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Kn(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(y(91));
    return c({}, t, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue,
    });
  }
  function Ir(e, t) {
    var n = t.value;
    if (n == null) {
      if (((n = t.children), (t = t.defaultValue), n != null)) {
        if (t != null) throw Error(y(92));
        if (Fe(n)) {
          if (1 < n.length) throw Error(y(93));
          n = n[0];
        }
        t = n;
      }
      (t == null && (t = ""), (n = t));
    }
    e._wrapperState = { initialValue: M(n) };
  }
  function Xn(e, t) {
    var n = M(t.value),
      r = M(t.defaultValue);
    (n != null &&
      ((n = "" + n),
      n !== e.value && (e.value = n),
      t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
      r != null && (e.defaultValue = "" + r));
  }
  function Fr(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue &&
      t !== "" &&
      t !== null &&
      (e.value = t);
  }
  function Gn(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Zn(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml"
      ? Gn(t)
      : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
        ? "http://www.w3.org/1999/xhtml"
        : e;
  }
  var xn,
    Jn = (function (e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (t, n, r, l) {
            MSApp.execUnsafeLocalFunction(function () {
              return e(t, n, r, l);
            });
          }
        : e;
    })(function (e, t) {
      if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
        e.innerHTML = t;
      else {
        for (
          xn = xn || document.createElement("div"),
            xn.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
            t = xn.firstChild;
          e.firstChild;
        )
          e.removeChild(e.firstChild);
        for (; t.firstChild; ) e.appendChild(t.firstChild);
      }
    });
  function Wt(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Lt = {
      animationIterationCount: !0,
      aspectRatio: !0,
      borderImageOutset: !0,
      borderImageSlice: !0,
      borderImageWidth: !0,
      boxFlex: !0,
      boxFlexGroup: !0,
      boxOrdinalGroup: !0,
      columnCount: !0,
      columns: !0,
      flex: !0,
      flexGrow: !0,
      flexPositive: !0,
      flexShrink: !0,
      flexNegative: !0,
      flexOrder: !0,
      gridArea: !0,
      gridRow: !0,
      gridRowEnd: !0,
      gridRowSpan: !0,
      gridRowStart: !0,
      gridColumn: !0,
      gridColumnEnd: !0,
      gridColumnSpan: !0,
      gridColumnStart: !0,
      fontWeight: !0,
      lineClamp: !0,
      lineHeight: !0,
      opacity: !0,
      order: !0,
      orphans: !0,
      tabSize: !0,
      widows: !0,
      zIndex: !0,
      zoom: !0,
      fillOpacity: !0,
      floodOpacity: !0,
      stopOpacity: !0,
      strokeDasharray: !0,
      strokeDashoffset: !0,
      strokeMiterlimit: !0,
      strokeOpacity: !0,
      strokeWidth: !0,
    },
    Yl = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Lt).forEach(function (e) {
    Yl.forEach(function (t) {
      ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (Lt[t] = Lt[e]));
    });
  });
  function Dr(e, t, n) {
    return t == null || typeof t == "boolean" || t === ""
      ? ""
      : n || typeof t != "number" || t === 0 || (Lt.hasOwnProperty(e) && Lt[e])
        ? ("" + t).trim()
        : t + "px";
  }
  function Ho(e, t) {
    e = e.style;
    for (var n in t)
      if (t.hasOwnProperty(n)) {
        var r = n.indexOf("--") === 0,
          l = Dr(n, t[n], r);
        (n === "float" && (n = "cssFloat"),
          r ? e.setProperty(n, l) : (e[n] = l));
      }
  }
  var Da = c(
    { menuitem: !0 },
    {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0,
    },
  );
  function Kl(e, t) {
    if (t) {
      if (Da[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
        throw Error(y(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(y(60));
        if (
          typeof t.dangerouslySetInnerHTML != "object" ||
          !("__html" in t.dangerouslySetInnerHTML)
        )
          throw Error(y(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(y(62));
    }
  }
  function Xl(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Gl = null;
  function Zl(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Jl = null,
    En = null,
    Cn = null;
  function $o(e) {
    if ((e = wr(e))) {
      if (typeof Jl != "function") throw Error(y(280));
      var t = e.stateNode;
      t && ((t = ol(t)), Jl(e.stateNode, e.type, t));
    }
  }
  function Qo(e) {
    En ? (Cn ? Cn.push(e) : (Cn = [e])) : (En = e);
  }
  function Yo() {
    if (En) {
      var e = En,
        t = Cn;
      if (((Cn = En = null), $o(e), t)) for (e = 0; e < t.length; e++) $o(t[e]);
    }
  }
  function Ko(e, t) {
    return e(t);
  }
  function Xo() {}
  var ql = !1;
  function Go(e, t, n) {
    if (ql) return e(t, n);
    ql = !0;
    try {
      return Ko(e, t, n);
    } finally {
      ((ql = !1), (En !== null || Cn !== null) && (Xo(), Yo()));
    }
  }
  function qn(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = ol(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((r = !r.disabled) ||
          ((e = e.type),
          (r = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !r));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(y(231, t, typeof n));
    return n;
  }
  var bl = !1;
  if (de)
    try {
      var bn = {};
      (Object.defineProperty(bn, "passive", {
        get: function () {
          bl = !0;
        },
      }),
        window.addEventListener("test", bn, bn),
        window.removeEventListener("test", bn, bn));
    } catch {
      bl = !1;
    }
  function Ua(e, t, n, r, l, i, o, s, a) {
    var v = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, v);
    } catch (w) {
      this.onError(w);
    }
  }
  var er = !1,
    Ur = null,
    Ar = !1,
    ei = null,
    Aa = {
      onError: function (e) {
        ((er = !0), (Ur = e));
      },
    };
  function Ba(e, t, n, r, l, i, o, s, a) {
    ((er = !1), (Ur = null), Ua.apply(Aa, arguments));
  }
  function Va(e, t, n, r, l, i, o, s, a) {
    if ((Ba.apply(this, arguments), er)) {
      if (er) {
        var v = Ur;
        ((er = !1), (Ur = null));
      } else throw Error(y(198));
      Ar || ((Ar = !0), (ei = v));
    }
  }
  function an(e) {
    var t = e,
      n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do ((t = e), (t.flags & 4098) !== 0 && (n = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function Zo(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function Jo(e) {
    if (an(e) !== e) throw Error(y(188));
  }
  function Wa(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = an(e)), t === null)) throw Error(y(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var i = l.alternate;
      if (i === null) {
        if (((r = l.return), r !== null)) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === i.child) {
        for (i = l.child; i; ) {
          if (i === n) return (Jo(l), e);
          if (i === r) return (Jo(l), t);
          i = i.sibling;
        }
        throw Error(y(188));
      }
      if (n.return !== r.return) ((n = l), (r = i));
      else {
        for (var o = !1, s = l.child; s; ) {
          if (s === n) {
            ((o = !0), (n = l), (r = i));
            break;
          }
          if (s === r) {
            ((o = !0), (r = l), (n = i));
            break;
          }
          s = s.sibling;
        }
        if (!o) {
          for (s = i.child; s; ) {
            if (s === n) {
              ((o = !0), (n = i), (r = l));
              break;
            }
            if (s === r) {
              ((o = !0), (r = i), (n = l));
              break;
            }
            s = s.sibling;
          }
          if (!o) throw Error(y(189));
        }
      }
      if (n.alternate !== r) throw Error(y(190));
    }
    if (n.tag !== 3) throw Error(y(188));
    return n.stateNode.current === n ? e : t;
  }
  function qo(e) {
    return ((e = Wa(e)), e !== null ? bo(e) : null);
  }
  function bo(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = bo(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var eu = I.unstable_scheduleCallback,
    tu = I.unstable_cancelCallback,
    Ha = I.unstable_shouldYield,
    $a = I.unstable_requestPaint,
    we = I.unstable_now,
    Qa = I.unstable_getCurrentPriorityLevel,
    ti = I.unstable_ImmediatePriority,
    nu = I.unstable_UserBlockingPriority,
    Br = I.unstable_NormalPriority,
    Ya = I.unstable_LowPriority,
    ru = I.unstable_IdlePriority,
    Vr = null,
    Nt = null;
  function Ka(e) {
    if (Nt && typeof Nt.onCommitFiberRoot == "function")
      try {
        Nt.onCommitFiberRoot(Vr, e, void 0, (e.current.flags & 128) === 128);
      } catch {}
  }
  var gt = Math.clz32 ? Math.clz32 : Za,
    Xa = Math.log,
    Ga = Math.LN2;
  function Za(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((Xa(e) / Ga) | 0)) | 0);
  }
  var Wr = 64,
    Hr = 4194304;
  function tr(e) {
    switch (e & -e) {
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
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function $r(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
      l = e.suspendedLanes,
      i = e.pingedLanes,
      o = n & 268435455;
    if (o !== 0) {
      var s = o & ~l;
      s !== 0 ? (r = tr(s)) : ((i &= o), i !== 0 && (r = tr(i)));
    } else ((o = n & ~l), o !== 0 ? (r = tr(o)) : i !== 0 && (r = tr(i)));
    if (r === 0) return 0;
    if (
      t !== 0 &&
      t !== r &&
      (t & l) === 0 &&
      ((l = r & -r), (i = t & -t), l >= i || (l === 16 && (i & 4194240) !== 0))
    )
      return t;
    if (((r & 4) !== 0 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
      for (e = e.entanglements, t &= r; 0 < t; )
        ((n = 31 - gt(t)), (l = 1 << n), (r |= e[n]), (t &= ~l));
    return r;
  }
  function Ja(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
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
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function qa(e, t) {
    for (
      var n = e.suspendedLanes,
        r = e.pingedLanes,
        l = e.expirationTimes,
        i = e.pendingLanes;
      0 < i;
    ) {
      var o = 31 - gt(i),
        s = 1 << o,
        a = l[o];
      (a === -1
        ? ((s & n) === 0 || (s & r) !== 0) && (l[o] = Ja(s, t))
        : a <= t && (e.expiredLanes |= s),
        (i &= ~s));
    }
  }
  function ni(e) {
    return (
      (e = e.pendingLanes & -1073741825),
      e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    );
  }
  function lu() {
    var e = Wr;
    return ((Wr <<= 1), (Wr & 4194240) === 0 && (Wr = 64), e);
  }
  function ri(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function nr(e, t, n) {
    ((e.pendingLanes |= t),
      t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
      (e = e.eventTimes),
      (t = 31 - gt(t)),
      (e[t] = n));
  }
  function ba(e, t) {
    var n = e.pendingLanes & ~t;
    ((e.pendingLanes = t),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.expiredLanes &= t),
      (e.mutableReadLanes &= t),
      (e.entangledLanes &= t),
      (t = e.entanglements));
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - gt(n),
        i = 1 << l;
      ((t[l] = 0), (r[l] = -1), (e[l] = -1), (n &= ~i));
    }
  }
  function li(e, t) {
    var n = (e.entangledLanes |= t);
    for (e = e.entanglements; n; ) {
      var r = 31 - gt(n),
        l = 1 << r;
      ((l & t) | (e[r] & t) && (e[r] |= t), (n &= ~l));
    }
  }
  var re = 0;
  function iu(e) {
    return (
      (e &= -e),
      1 < e ? (4 < e ? ((e & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
    );
  }
  var ou,
    ii,
    uu,
    su,
    au,
    oi = !1,
    Qr = [],
    Ht = null,
    $t = null,
    Qt = null,
    rr = new Map(),
    lr = new Map(),
    Yt = [],
    ec =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " ",
      );
  function cu(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ht = null;
        break;
      case "dragenter":
      case "dragleave":
        $t = null;
        break;
      case "mouseover":
      case "mouseout":
        Qt = null;
        break;
      case "pointerover":
      case "pointerout":
        rr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        lr.delete(t.pointerId);
    }
  }
  function ir(e, t, n, r, l, i) {
    return e === null || e.nativeEvent !== i
      ? ((e = {
          blockedOn: t,
          domEventName: n,
          eventSystemFlags: r,
          nativeEvent: i,
          targetContainers: [l],
        }),
        t !== null && ((t = wr(t)), t !== null && ii(t)),
        e)
      : ((e.eventSystemFlags |= r),
        (t = e.targetContainers),
        l !== null && t.indexOf(l) === -1 && t.push(l),
        e);
  }
  function tc(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return ((Ht = ir(Ht, e, t, n, r, l)), !0);
      case "dragenter":
        return (($t = ir($t, e, t, n, r, l)), !0);
      case "mouseover":
        return ((Qt = ir(Qt, e, t, n, r, l)), !0);
      case "pointerover":
        var i = l.pointerId;
        return (rr.set(i, ir(rr.get(i) || null, e, t, n, r, l)), !0);
      case "gotpointercapture":
        return (
          (i = l.pointerId),
          lr.set(i, ir(lr.get(i) || null, e, t, n, r, l)),
          !0
        );
    }
    return !1;
  }
  function fu(e) {
    var t = cn(e.target);
    if (t !== null) {
      var n = an(t);
      if (n !== null) {
        if (((t = n.tag), t === 13)) {
          if (((t = Zo(n)), t !== null)) {
            ((e.blockedOn = t),
              au(e.priority, function () {
                uu(n);
              }));
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Yr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = si(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        ((Gl = r), n.target.dispatchEvent(r), (Gl = null));
      } else return ((t = wr(n)), t !== null && ii(t), (e.blockedOn = n), !1);
      t.shift();
    }
    return !0;
  }
  function du(e, t, n) {
    Yr(e) && n.delete(t);
  }
  function nc() {
    ((oi = !1),
      Ht !== null && Yr(Ht) && (Ht = null),
      $t !== null && Yr($t) && ($t = null),
      Qt !== null && Yr(Qt) && (Qt = null),
      rr.forEach(du),
      lr.forEach(du));
  }
  function or(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      oi ||
        ((oi = !0),
        I.unstable_scheduleCallback(I.unstable_NormalPriority, nc)));
  }
  function ur(e) {
    function t(l) {
      return or(l, e);
    }
    if (0 < Qr.length) {
      or(Qr[0], e);
      for (var n = 1; n < Qr.length; n++) {
        var r = Qr[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (
      Ht !== null && or(Ht, e),
        $t !== null && or($t, e),
        Qt !== null && or(Qt, e),
        rr.forEach(t),
        lr.forEach(t),
        n = 0;
      n < Yt.length;
      n++
    )
      ((r = Yt[n]), r.blockedOn === e && (r.blockedOn = null));
    for (; 0 < Yt.length && ((n = Yt[0]), n.blockedOn === null); )
      (fu(n), n.blockedOn === null && Yt.shift());
  }
  var Nn = te.ReactCurrentBatchConfig,
    Kr = !0;
  function rc(e, t, n, r) {
    var l = re,
      i = Nn.transition;
    Nn.transition = null;
    try {
      ((re = 1), ui(e, t, n, r));
    } finally {
      ((re = l), (Nn.transition = i));
    }
  }
  function lc(e, t, n, r) {
    var l = re,
      i = Nn.transition;
    Nn.transition = null;
    try {
      ((re = 4), ui(e, t, n, r));
    } finally {
      ((re = l), (Nn.transition = i));
    }
  }
  function ui(e, t, n, r) {
    if (Kr) {
      var l = si(e, t, n, r);
      if (l === null) (Ni(e, t, r, Xr, n), cu(e, r));
      else if (tc(l, e, t, n, r)) r.stopPropagation();
      else if ((cu(e, r), t & 4 && -1 < ec.indexOf(e))) {
        for (; l !== null; ) {
          var i = wr(l);
          if (
            (i !== null && ou(i),
            (i = si(e, t, n, r)),
            i === null && Ni(e, t, r, Xr, n),
            i === l)
          )
            break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else Ni(e, t, r, null, n);
    }
  }
  var Xr = null;
  function si(e, t, n, r) {
    if (((Xr = null), (e = Zl(r)), (e = cn(e)), e !== null))
      if (((t = an(e)), t === null)) e = null;
      else if (((n = t.tag), n === 13)) {
        if (((e = Zo(t)), e !== null)) return e;
        e = null;
      } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated)
          return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null;
      } else t !== e && (e = null);
    return ((Xr = e), null);
  }
  function pu(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Qa()) {
          case ti:
            return 1;
          case nu:
            return 4;
          case Br:
          case Ya:
            return 16;
          case ru:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Kt = null,
    ai = null,
    Gr = null;
  function hu() {
    if (Gr) return Gr;
    var e,
      t = ai,
      n = t.length,
      r,
      l = "value" in Kt ? Kt.value : Kt.textContent,
      i = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++);
    var o = n - e;
    for (r = 1; r <= o && t[n - r] === l[i - r]; r++);
    return (Gr = l.slice(e, 1 < r ? 1 - r : void 0));
  }
  function Zr(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function Jr() {
    return !0;
  }
  function mu() {
    return !1;
  }
  function rt(e) {
    function t(n, r, l, i, o) {
      ((this._reactName = n),
        (this._targetInst = l),
        (this.type = r),
        (this.nativeEvent = i),
        (this.target = o),
        (this.currentTarget = null));
      for (var s in e)
        e.hasOwnProperty(s) && ((n = e[s]), (this[s] = n ? n(i) : i[s]));
      return (
        (this.isDefaultPrevented = (
          i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
        )
          ? Jr
          : mu),
        (this.isPropagationStopped = mu),
        this
      );
    }
    return (
      c(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = Jr));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = Jr));
        },
        persist: function () {},
        isPersistent: Jr,
      }),
      t
    );
  }
  var _n = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    ci = rt(_n),
    sr = c({}, _n, { view: 0, detail: 0 }),
    ic = rt(sr),
    fi,
    di,
    ar,
    qr = c({}, sr, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: hi,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== ar &&
              (ar && e.type === "mousemove"
                ? ((fi = e.screenX - ar.screenX), (di = e.screenY - ar.screenY))
                : (di = fi = 0),
              (ar = e)),
            fi);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : di;
      },
    }),
    vu = rt(qr),
    oc = c({}, qr, { dataTransfer: 0 }),
    uc = rt(oc),
    sc = c({}, sr, { relatedTarget: 0 }),
    pi = rt(sc),
    ac = c({}, _n, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    cc = rt(ac),
    fc = c({}, _n, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    dc = rt(fc),
    pc = c({}, _n, { data: 0 }),
    yu = rt(pc),
    hc = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    mc = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    vc = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function yc(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = vc[e])
        ? !!t[e]
        : !1;
  }
  function hi() {
    return yc;
  }
  var gc = c({}, sr, {
      key: function (e) {
        if (e.key) {
          var t = hc[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = Zr(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? mc[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: hi,
      charCode: function (e) {
        return e.type === "keypress" ? Zr(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? Zr(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    wc = rt(gc),
    Sc = c({}, qr, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    gu = rt(Sc),
    kc = c({}, sr, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: hi,
    }),
    xc = rt(kc),
    Ec = c({}, _n, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Cc = rt(Ec),
    Nc = c({}, qr, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    _c = rt(Nc),
    jc = [9, 13, 27, 32],
    mi = de && "CompositionEvent" in window,
    cr = null;
  de && "documentMode" in document && (cr = document.documentMode);
  var Pc = de && "TextEvent" in window && !cr,
    wu = de && (!mi || (cr && 8 < cr && 11 >= cr)),
    Su = " ",
    ku = !1;
  function xu(e, t) {
    switch (e) {
      case "keyup":
        return jc.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Eu(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var jn = !1;
  function Mc(e, t) {
    switch (e) {
      case "compositionend":
        return Eu(t);
      case "keypress":
        return t.which !== 32 ? null : ((ku = !0), Su);
      case "textInput":
        return ((e = t.data), e === Su && ku ? null : e);
      default:
        return null;
    }
  }
  function Tc(e, t) {
    if (jn)
      return e === "compositionend" || (!mi && xu(e, t))
        ? ((e = hu()), (Gr = ai = Kt = null), (jn = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return wu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Rc = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function Cu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Rc[e.type] : t === "textarea";
  }
  function Nu(e, t, n, r) {
    (Qo(r),
      (t = rl(t, "onChange")),
      0 < t.length &&
        ((n = new ci("onChange", "change", null, n, r)),
        e.push({ event: n, listeners: t })));
  }
  var fr = null,
    dr = null;
  function Lc(e) {
    Hu(e, 0);
  }
  function br(e) {
    var t = Ln(e);
    if (oe(t)) return e;
  }
  function zc(e, t) {
    if (e === "change") return t;
  }
  var _u = !1;
  if (de) {
    var vi;
    if (de) {
      var yi = "oninput" in document;
      if (!yi) {
        var ju = document.createElement("div");
        (ju.setAttribute("oninput", "return;"),
          (yi = typeof ju.oninput == "function"));
      }
      vi = yi;
    } else vi = !1;
    _u = vi && (!document.documentMode || 9 < document.documentMode);
  }
  function Pu() {
    fr && (fr.detachEvent("onpropertychange", Mu), (dr = fr = null));
  }
  function Mu(e) {
    if (e.propertyName === "value" && br(dr)) {
      var t = [];
      (Nu(t, dr, e, Zl(e)), Go(Lc, t));
    }
  }
  function Oc(e, t, n) {
    e === "focusin"
      ? (Pu(), (fr = t), (dr = n), fr.attachEvent("onpropertychange", Mu))
      : e === "focusout" && Pu();
  }
  function Ic(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return br(dr);
  }
  function Fc(e, t) {
    if (e === "click") return br(t);
  }
  function Dc(e, t) {
    if (e === "input" || e === "change") return br(t);
  }
  function Uc(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var wt = typeof Object.is == "function" ? Object.is : Uc;
  function pr(e, t) {
    if (wt(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var n = Object.keys(e),
      r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!Z.call(t, l) || !wt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Tu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Ru(e, t) {
    var n = Tu(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (((r = e + n.textContent.length), e <= t && r >= t))
          return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Tu(n);
    }
  }
  function Lu(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? Lu(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function zu() {
    for (var e = window, t = me(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = me(e.document);
    }
    return t;
  }
  function gi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  function Ac(e) {
    var t = zu(),
      n = e.focusedElem,
      r = e.selectionRange;
    if (
      t !== n &&
      n &&
      n.ownerDocument &&
      Lu(n.ownerDocument.documentElement, n)
    ) {
      if (r !== null && gi(n)) {
        if (
          ((t = r.start),
          (e = r.end),
          e === void 0 && (e = t),
          "selectionStart" in n)
        )
          ((n.selectionStart = t),
            (n.selectionEnd = Math.min(e, n.value.length)));
        else if (
          ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
          e.getSelection)
        ) {
          e = e.getSelection();
          var l = n.textContent.length,
            i = Math.min(r.start, l);
          ((r = r.end === void 0 ? i : Math.min(r.end, l)),
            !e.extend && i > r && ((l = r), (r = i), (i = l)),
            (l = Ru(n, i)));
          var o = Ru(n, r);
          l &&
            o &&
            (e.rangeCount !== 1 ||
              e.anchorNode !== l.node ||
              e.anchorOffset !== l.offset ||
              e.focusNode !== o.node ||
              e.focusOffset !== o.offset) &&
            ((t = t.createRange()),
            t.setStart(l.node, l.offset),
            e.removeAllRanges(),
            i > r
              ? (e.addRange(t), e.extend(o.node, o.offset))
              : (t.setEnd(o.node, o.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; (e = e.parentNode); )
        e.nodeType === 1 &&
          t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
        ((e = t[n]),
          (e.element.scrollLeft = e.left),
          (e.element.scrollTop = e.top));
    }
  }
  var Bc = de && "documentMode" in document && 11 >= document.documentMode,
    Pn = null,
    wi = null,
    hr = null,
    Si = !1;
  function Ou(e, t, n) {
    var r =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Si ||
      Pn == null ||
      Pn !== me(r) ||
      ((r = Pn),
      "selectionStart" in r && gi(r)
        ? (r = { start: r.selectionStart, end: r.selectionEnd })
        : ((r = (
            (r.ownerDocument && r.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset,
          })),
      (hr && pr(hr, r)) ||
        ((hr = r),
        (r = rl(wi, "onSelect")),
        0 < r.length &&
          ((t = new ci("onSelect", "select", null, t, n)),
          e.push({ event: t, listeners: r }),
          (t.target = Pn))));
  }
  function el(e, t) {
    var n = {};
    return (
      (n[e.toLowerCase()] = t.toLowerCase()),
      (n["Webkit" + e] = "webkit" + t),
      (n["Moz" + e] = "moz" + t),
      n
    );
  }
  var Mn = {
      animationend: el("Animation", "AnimationEnd"),
      animationiteration: el("Animation", "AnimationIteration"),
      animationstart: el("Animation", "AnimationStart"),
      transitionend: el("Transition", "TransitionEnd"),
    },
    ki = {},
    Iu = {};
  de &&
    ((Iu = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Mn.animationend.animation,
      delete Mn.animationiteration.animation,
      delete Mn.animationstart.animation),
    "TransitionEvent" in window || delete Mn.transitionend.transition);
  function tl(e) {
    if (ki[e]) return ki[e];
    if (!Mn[e]) return e;
    var t = Mn[e],
      n;
    for (n in t) if (t.hasOwnProperty(n) && n in Iu) return (ki[e] = t[n]);
    return e;
  }
  var Fu = tl("animationend"),
    Du = tl("animationiteration"),
    Uu = tl("animationstart"),
    Au = tl("transitionend"),
    Bu = new Map(),
    Vu =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  function Xt(e, t) {
    (Bu.set(e, t), X(t, [e]));
  }
  for (var xi = 0; xi < Vu.length; xi++) {
    var Ei = Vu[xi],
      Vc = Ei.toLowerCase(),
      Wc = Ei[0].toUpperCase() + Ei.slice(1);
    Xt(Vc, "on" + Wc);
  }
  (Xt(Fu, "onAnimationEnd"),
    Xt(Du, "onAnimationIteration"),
    Xt(Uu, "onAnimationStart"),
    Xt("dblclick", "onDoubleClick"),
    Xt("focusin", "onFocus"),
    Xt("focusout", "onBlur"),
    Xt(Au, "onTransitionEnd"),
    fe("onMouseEnter", ["mouseout", "mouseover"]),
    fe("onMouseLeave", ["mouseout", "mouseover"]),
    fe("onPointerEnter", ["pointerout", "pointerover"]),
    fe("onPointerLeave", ["pointerout", "pointerover"]),
    X(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    X(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    X("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    X(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    X(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    X(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var mr =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Hc = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(mr),
    );
  function Wu(e, t, n) {
    var r = e.type || "unknown-event";
    ((e.currentTarget = n), Va(r, t, void 0, e), (e.currentTarget = null));
  }
  function Hu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n],
        l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var o = r.length - 1; 0 <= o; o--) {
            var s = r[o],
              a = s.instance,
              v = s.currentTarget;
            if (((s = s.listener), a !== i && l.isPropagationStopped()))
              break e;
            (Wu(l, s, v), (i = a));
          }
        else
          for (o = 0; o < r.length; o++) {
            if (
              ((s = r[o]),
              (a = s.instance),
              (v = s.currentTarget),
              (s = s.listener),
              a !== i && l.isPropagationStopped())
            )
              break e;
            (Wu(l, s, v), (i = a));
          }
      }
    }
    if (Ar) throw ((e = ei), (Ar = !1), (ei = null), e);
  }
  function ue(e, t) {
    var n = t[Ri];
    n === void 0 && (n = t[Ri] = new Set());
    var r = e + "__bubble";
    n.has(r) || ($u(t, e, 2, !1), n.add(r));
  }
  function Ci(e, t, n) {
    var r = 0;
    (t && (r |= 4), $u(n, e, r, t));
  }
  var nl = "_reactListening" + Math.random().toString(36).slice(2);
  function vr(e) {
    if (!e[nl]) {
      ((e[nl] = !0),
        ye.forEach(function (n) {
          n !== "selectionchange" && (Hc.has(n) || Ci(n, !1, e), Ci(n, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[nl] || ((t[nl] = !0), Ci("selectionchange", !1, t));
    }
  }
  function $u(e, t, n, r) {
    switch (pu(t)) {
      case 1:
        var l = rc;
        break;
      case 4:
        l = lc;
        break;
      default:
        l = ui;
    }
    ((n = l.bind(null, t, n, e)),
      (l = void 0),
      !bl ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (l = !0),
      r
        ? l !== void 0
          ? e.addEventListener(t, n, { capture: !0, passive: l })
          : e.addEventListener(t, n, !0)
        : l !== void 0
          ? e.addEventListener(t, n, { passive: l })
          : e.addEventListener(t, n, !1));
  }
  function Ni(e, t, n, r, l) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null)
      e: for (;;) {
        if (r === null) return;
        var o = r.tag;
        if (o === 3 || o === 4) {
          var s = r.stateNode.containerInfo;
          if (s === l || (s.nodeType === 8 && s.parentNode === l)) break;
          if (o === 4)
            for (o = r.return; o !== null; ) {
              var a = o.tag;
              if (
                (a === 3 || a === 4) &&
                ((a = o.stateNode.containerInfo),
                a === l || (a.nodeType === 8 && a.parentNode === l))
              )
                return;
              o = o.return;
            }
          for (; s !== null; ) {
            if (((o = cn(s)), o === null)) return;
            if (((a = o.tag), a === 5 || a === 6)) {
              r = i = o;
              continue e;
            }
            s = s.parentNode;
          }
        }
        r = r.return;
      }
    Go(function () {
      var v = i,
        w = Zl(n),
        S = [];
      e: {
        var g = Bu.get(e);
        if (g !== void 0) {
          var j = ci,
            L = e;
          switch (e) {
            case "keypress":
              if (Zr(n) === 0) break e;
            case "keydown":
            case "keyup":
              j = wc;
              break;
            case "focusin":
              ((L = "focus"), (j = pi));
              break;
            case "focusout":
              ((L = "blur"), (j = pi));
              break;
            case "beforeblur":
            case "afterblur":
              j = pi;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              j = vu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              j = uc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              j = xc;
              break;
            case Fu:
            case Du:
            case Uu:
              j = cc;
              break;
            case Au:
              j = Cc;
              break;
            case "scroll":
              j = ic;
              break;
            case "wheel":
              j = _c;
              break;
            case "copy":
            case "cut":
            case "paste":
              j = dc;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              j = gu;
          }
          var z = (t & 4) !== 0,
            Se = !z && e === "scroll",
            d = z ? (g !== null ? g + "Capture" : null) : g;
          z = [];
          for (var f = v, h; f !== null; ) {
            h = f;
            var k = h.stateNode;
            if (
              (h.tag === 5 &&
                k !== null &&
                ((h = k),
                d !== null &&
                  ((k = qn(f, d)), k != null && z.push(yr(f, k, h)))),
              Se)
            )
              break;
            f = f.return;
          }
          0 < z.length &&
            ((g = new j(g, L, null, n, w)), S.push({ event: g, listeners: z }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((g = e === "mouseover" || e === "pointerover"),
            (j = e === "mouseout" || e === "pointerout"),
            g &&
              n !== Gl &&
              (L = n.relatedTarget || n.fromElement) &&
              (cn(L) || L[zt]))
          )
            break e;
          if (
            (j || g) &&
            ((g =
              w.window === w
                ? w
                : (g = w.ownerDocument)
                  ? g.defaultView || g.parentWindow
                  : window),
            j
              ? ((L = n.relatedTarget || n.toElement),
                (j = v),
                (L = L ? cn(L) : null),
                L !== null &&
                  ((Se = an(L)), L !== Se || (L.tag !== 5 && L.tag !== 6)) &&
                  (L = null))
              : ((j = null), (L = v)),
            j !== L)
          ) {
            if (
              ((z = vu),
              (k = "onMouseLeave"),
              (d = "onMouseEnter"),
              (f = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((z = gu),
                (k = "onPointerLeave"),
                (d = "onPointerEnter"),
                (f = "pointer")),
              (Se = j == null ? g : Ln(j)),
              (h = L == null ? g : Ln(L)),
              (g = new z(k, f + "leave", j, n, w)),
              (g.target = Se),
              (g.relatedTarget = h),
              (k = null),
              cn(w) === v &&
                ((z = new z(d, f + "enter", L, n, w)),
                (z.target = h),
                (z.relatedTarget = Se),
                (k = z)),
              (Se = k),
              j && L)
            )
              t: {
                for (z = j, d = L, f = 0, h = z; h; h = Tn(h)) f++;
                for (h = 0, k = d; k; k = Tn(k)) h++;
                for (; 0 < f - h; ) ((z = Tn(z)), f--);
                for (; 0 < h - f; ) ((d = Tn(d)), h--);
                for (; f--; ) {
                  if (z === d || (d !== null && z === d.alternate)) break t;
                  ((z = Tn(z)), (d = Tn(d)));
                }
                z = null;
              }
            else z = null;
            (j !== null && Qu(S, g, j, z, !1),
              L !== null && Se !== null && Qu(S, Se, L, z, !0));
          }
        }
        e: {
          if (
            ((g = v ? Ln(v) : window),
            (j = g.nodeName && g.nodeName.toLowerCase()),
            j === "select" || (j === "input" && g.type === "file"))
          )
            var O = zc;
          else if (Cu(g))
            if (_u) O = Dc;
            else {
              O = Ic;
              var F = Oc;
            }
          else
            (j = g.nodeName) &&
              j.toLowerCase() === "input" &&
              (g.type === "checkbox" || g.type === "radio") &&
              (O = Fc);
          if (O && (O = O(e, v))) {
            Nu(S, O, n, w);
            break e;
          }
          (F && F(e, g, v),
            e === "focusout" &&
              (F = g._wrapperState) &&
              F.controlled &&
              g.type === "number" &&
              yt(g, "number", g.value));
        }
        switch (((F = v ? Ln(v) : window), e)) {
          case "focusin":
            (Cu(F) || F.contentEditable === "true") &&
              ((Pn = F), (wi = v), (hr = null));
            break;
          case "focusout":
            hr = wi = Pn = null;
            break;
          case "mousedown":
            Si = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Si = !1), Ou(S, n, w));
            break;
          case "selectionchange":
            if (Bc) break;
          case "keydown":
          case "keyup":
            Ou(S, n, w);
        }
        var D;
        if (mi)
          e: {
            switch (e) {
              case "compositionstart":
                var V = "onCompositionStart";
                break e;
              case "compositionend":
                V = "onCompositionEnd";
                break e;
              case "compositionupdate":
                V = "onCompositionUpdate";
                break e;
            }
            V = void 0;
          }
        else
          jn
            ? xu(e, n) && (V = "onCompositionEnd")
            : e === "keydown" &&
              n.keyCode === 229 &&
              (V = "onCompositionStart");
        (V &&
          (wu &&
            n.locale !== "ko" &&
            (jn || V !== "onCompositionStart"
              ? V === "onCompositionEnd" && jn && (D = hu())
              : ((Kt = w),
                (ai = "value" in Kt ? Kt.value : Kt.textContent),
                (jn = !0))),
          (F = rl(v, V)),
          0 < F.length &&
            ((V = new yu(V, e, null, n, w)),
            S.push({ event: V, listeners: F }),
            D ? (V.data = D) : ((D = Eu(n)), D !== null && (V.data = D)))),
          (D = Pc ? Mc(e, n) : Tc(e, n)) &&
            ((v = rl(v, "onBeforeInput")),
            0 < v.length &&
              ((w = new yu("onBeforeInput", "beforeinput", null, n, w)),
              S.push({ event: w, listeners: v }),
              (w.data = D))));
      }
      Hu(S, t);
    });
  }
  function yr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function rl(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e,
        i = l.stateNode;
      (l.tag === 5 &&
        i !== null &&
        ((l = i),
        (i = qn(e, n)),
        i != null && r.unshift(yr(e, i, l)),
        (i = qn(e, t)),
        i != null && r.push(yr(e, i, l))),
        (e = e.return));
    }
    return r;
  }
  function Tn(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Qu(e, t, n, r, l) {
    for (var i = t._reactName, o = []; n !== null && n !== r; ) {
      var s = n,
        a = s.alternate,
        v = s.stateNode;
      if (a !== null && a === r) break;
      (s.tag === 5 &&
        v !== null &&
        ((s = v),
        l
          ? ((a = qn(n, i)), a != null && o.unshift(yr(n, a, s)))
          : l || ((a = qn(n, i)), a != null && o.push(yr(n, a, s)))),
        (n = n.return));
    }
    o.length !== 0 && e.push({ event: t, listeners: o });
  }
  var $c = /\r\n?/g,
    Qc = /\u0000|\uFFFD/g;
  function Yu(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        $c,
        `
`,
      )
      .replace(Qc, "");
  }
  function ll(e, t, n) {
    if (((t = Yu(t)), Yu(e) !== t && n)) throw Error(y(425));
  }
  function il() {}
  var _i = null,
    ji = null;
  function Pi(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Mi = typeof setTimeout == "function" ? setTimeout : void 0,
    Yc = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Ku = typeof Promise == "function" ? Promise : void 0,
    Kc =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Ku < "u"
          ? function (e) {
              return Ku.resolve(null).then(e).catch(Xc);
            }
          : Mi;
  function Xc(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function Ti(e, t) {
    var n = t,
      r = 0;
    do {
      var l = n.nextSibling;
      if ((e.removeChild(n), l && l.nodeType === 8))
        if (((n = l.data), n === "/$")) {
          if (r === 0) {
            (e.removeChild(l), ur(t));
            return;
          }
          r--;
        } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
      n = l;
    } while (n);
    ur(t);
  }
  function Gt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Xu(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Rn = Math.random().toString(36).slice(2),
    _t = "__reactFiber$" + Rn,
    gr = "__reactProps$" + Rn,
    zt = "__reactContainer$" + Rn,
    Ri = "__reactEvents$" + Rn,
    Gc = "__reactListeners$" + Rn,
    Zc = "__reactHandles$" + Rn;
  function cn(e) {
    var t = e[_t];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if ((t = n[zt] || n[_t])) {
        if (
          ((n = t.alternate),
          t.child !== null || (n !== null && n.child !== null))
        )
          for (e = Xu(e); e !== null; ) {
            if ((n = e[_t])) return n;
            e = Xu(e);
          }
        return t;
      }
      ((e = n), (n = e.parentNode));
    }
    return null;
  }
  function wr(e) {
    return (
      (e = e[_t] || e[zt]),
      !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
        ? null
        : e
    );
  }
  function Ln(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(y(33));
  }
  function ol(e) {
    return e[gr] || null;
  }
  var Li = [],
    zn = -1;
  function Zt(e) {
    return { current: e };
  }
  function se(e) {
    0 > zn || ((e.current = Li[zn]), (Li[zn] = null), zn--);
  }
  function ie(e, t) {
    (zn++, (Li[zn] = e.current), (e.current = t));
  }
  var Jt = {},
    De = Zt(Jt),
    Ze = Zt(!1),
    fn = Jt;
  function On(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Jt;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
      return r.__reactInternalMemoizedMaskedChildContext;
    var l = {},
      i;
    for (i in n) l[i] = t[i];
    return (
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = t),
        (e.__reactInternalMemoizedMaskedChildContext = l)),
      l
    );
  }
  function Je(e) {
    return ((e = e.childContextTypes), e != null);
  }
  function ul() {
    (se(Ze), se(De));
  }
  function Gu(e, t, n) {
    if (De.current !== Jt) throw Error(y(168));
    (ie(De, t), ie(Ze, n));
  }
  function Zu(e, t, n) {
    var r = e.stateNode;
    if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
      return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(y(108, N(e) || "Unknown", l));
    return c({}, n, r);
  }
  function sl(e) {
    return (
      (e =
        ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
        Jt),
      (fn = De.current),
      ie(De, e),
      ie(Ze, Ze.current),
      !0
    );
  }
  function Ju(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(y(169));
    (n
      ? ((e = Zu(e, t, fn)),
        (r.__reactInternalMemoizedMergedChildContext = e),
        se(Ze),
        se(De),
        ie(De, e))
      : se(Ze),
      ie(Ze, n));
  }
  var Ot = null,
    al = !1,
    zi = !1;
  function qu(e) {
    Ot === null ? (Ot = [e]) : Ot.push(e);
  }
  function Jc(e) {
    ((al = !0), qu(e));
  }
  function qt() {
    if (!zi && Ot !== null) {
      zi = !0;
      var e = 0,
        t = re;
      try {
        var n = Ot;
        for (re = 1; e < n.length; e++) {
          var r = n[e];
          do r = r(!0);
          while (r !== null);
        }
        ((Ot = null), (al = !1));
      } catch (l) {
        throw (Ot !== null && (Ot = Ot.slice(e + 1)), eu(ti, qt), l);
      } finally {
        ((re = t), (zi = !1));
      }
    }
    return null;
  }
  var In = [],
    Fn = 0,
    cl = null,
    fl = 0,
    ft = [],
    dt = 0,
    dn = null,
    It = 1,
    Ft = "";
  function pn(e, t) {
    ((In[Fn++] = fl), (In[Fn++] = cl), (cl = e), (fl = t));
  }
  function bu(e, t, n) {
    ((ft[dt++] = It), (ft[dt++] = Ft), (ft[dt++] = dn), (dn = e));
    var r = It;
    e = Ft;
    var l = 32 - gt(r) - 1;
    ((r &= ~(1 << l)), (n += 1));
    var i = 32 - gt(t) + l;
    if (30 < i) {
      var o = l - (l % 5);
      ((i = (r & ((1 << o) - 1)).toString(32)),
        (r >>= o),
        (l -= o),
        (It = (1 << (32 - gt(t) + l)) | (n << l) | r),
        (Ft = i + e));
    } else ((It = (1 << i) | (n << l) | r), (Ft = e));
  }
  function Oi(e) {
    e.return !== null && (pn(e, 1), bu(e, 1, 0));
  }
  function Ii(e) {
    for (; e === cl; )
      ((cl = In[--Fn]), (In[Fn] = null), (fl = In[--Fn]), (In[Fn] = null));
    for (; e === dn; )
      ((dn = ft[--dt]),
        (ft[dt] = null),
        (Ft = ft[--dt]),
        (ft[dt] = null),
        (It = ft[--dt]),
        (ft[dt] = null));
  }
  var lt = null,
    it = null,
    ce = !1,
    St = null;
  function es(e, t) {
    var n = vt(5, null, null, 0);
    ((n.elementType = "DELETED"),
      (n.stateNode = t),
      (n.return = e),
      (t = e.deletions),
      t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
  }
  function ts(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return (
          (t =
            t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
              ? null
              : t),
          t !== null
            ? ((e.stateNode = t), (lt = e), (it = Gt(t.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
          t !== null ? ((e.stateNode = t), (lt = e), (it = null), !0) : !1
        );
      case 13:
        return (
          (t = t.nodeType !== 8 ? null : t),
          t !== null
            ? ((n = dn !== null ? { id: It, overflow: Ft } : null),
              (e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824,
              }),
              (n = vt(18, null, null, 0)),
              (n.stateNode = t),
              (n.return = e),
              (e.child = n),
              (lt = e),
              (it = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function Fi(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Di(e) {
    if (ce) {
      var t = it;
      if (t) {
        var n = t;
        if (!ts(e, t)) {
          if (Fi(e)) throw Error(y(418));
          t = Gt(n.nextSibling);
          var r = lt;
          t && ts(e, t)
            ? es(r, n)
            : ((e.flags = (e.flags & -4097) | 2), (ce = !1), (lt = e));
        }
      } else {
        if (Fi(e)) throw Error(y(418));
        ((e.flags = (e.flags & -4097) | 2), (ce = !1), (lt = e));
      }
    }
  }
  function ns(e) {
    for (
      e = e.return;
      e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;
    )
      e = e.return;
    lt = e;
  }
  function dl(e) {
    if (e !== lt) return !1;
    if (!ce) return (ns(e), (ce = !0), !1);
    var t;
    if (
      ((t = e.tag !== 3) &&
        !(t = e.tag !== 5) &&
        ((t = e.type),
        (t = t !== "head" && t !== "body" && !Pi(e.type, e.memoizedProps))),
      t && (t = it))
    ) {
      if (Fi(e)) throw (rs(), Error(y(418)));
      for (; t; ) (es(e, t), (t = Gt(t.nextSibling)));
    }
    if ((ns(e), e.tag === 13)) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(y(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                it = Gt(e.nextSibling);
                break e;
              }
              t--;
            } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
          }
          e = e.nextSibling;
        }
        it = null;
      }
    } else it = lt ? Gt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function rs() {
    for (var e = it; e; ) e = Gt(e.nextSibling);
  }
  function Dn() {
    ((it = lt = null), (ce = !1));
  }
  function Ui(e) {
    St === null ? (St = [e]) : St.push(e);
  }
  var qc = te.ReactCurrentBatchConfig;
  function Sr(e, t, n) {
    if (
      ((e = n.ref),
      e !== null && typeof e != "function" && typeof e != "object")
    ) {
      if (n._owner) {
        if (((n = n._owner), n)) {
          if (n.tag !== 1) throw Error(y(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(y(147, e));
        var l = r,
          i = "" + e;
        return t !== null &&
          t.ref !== null &&
          typeof t.ref == "function" &&
          t.ref._stringRef === i
          ? t.ref
          : ((t = function (o) {
              var s = l.refs;
              o === null ? delete s[i] : (s[i] = o);
            }),
            (t._stringRef = i),
            t);
      }
      if (typeof e != "string") throw Error(y(284));
      if (!n._owner) throw Error(y(290, e));
    }
    return e;
  }
  function pl(e, t) {
    throw (
      (e = Object.prototype.toString.call(t)),
      Error(
        y(
          31,
          e === "[object Object]"
            ? "object with keys {" + Object.keys(t).join(", ") + "}"
            : e,
        ),
      )
    );
  }
  function ls(e) {
    var t = e._init;
    return t(e._payload);
  }
  function is(e) {
    function t(d, f) {
      if (e) {
        var h = d.deletions;
        h === null ? ((d.deletions = [f]), (d.flags |= 16)) : h.push(f);
      }
    }
    function n(d, f) {
      if (!e) return null;
      for (; f !== null; ) (t(d, f), (f = f.sibling));
      return null;
    }
    function r(d, f) {
      for (d = new Map(); f !== null; )
        (f.key !== null ? d.set(f.key, f) : d.set(f.index, f), (f = f.sibling));
      return d;
    }
    function l(d, f) {
      return ((d = un(d, f)), (d.index = 0), (d.sibling = null), d);
    }
    function i(d, f, h) {
      return (
        (d.index = h),
        e
          ? ((h = d.alternate),
            h !== null
              ? ((h = h.index), h < f ? ((d.flags |= 2), f) : h)
              : ((d.flags |= 2), f))
          : ((d.flags |= 1048576), f)
      );
    }
    function o(d) {
      return (e && d.alternate === null && (d.flags |= 2), d);
    }
    function s(d, f, h, k) {
      return f === null || f.tag !== 6
        ? ((f = To(h, d.mode, k)), (f.return = d), f)
        : ((f = l(f, h)), (f.return = d), f);
    }
    function a(d, f, h, k) {
      var O = h.type;
      return O === Ee
        ? w(d, f, h.props.children, k, h.key)
        : f !== null &&
            (f.elementType === O ||
              (typeof O == "object" &&
                O !== null &&
                O.$$typeof === Re &&
                ls(O) === f.type))
          ? ((k = l(f, h.props)), (k.ref = Sr(d, f, h)), (k.return = d), k)
          : ((k = Dl(h.type, h.key, h.props, null, d.mode, k)),
            (k.ref = Sr(d, f, h)),
            (k.return = d),
            k);
    }
    function v(d, f, h, k) {
      return f === null ||
        f.tag !== 4 ||
        f.stateNode.containerInfo !== h.containerInfo ||
        f.stateNode.implementation !== h.implementation
        ? ((f = Ro(h, d.mode, k)), (f.return = d), f)
        : ((f = l(f, h.children || [])), (f.return = d), f);
    }
    function w(d, f, h, k, O) {
      return f === null || f.tag !== 7
        ? ((f = kn(h, d.mode, k, O)), (f.return = d), f)
        : ((f = l(f, h)), (f.return = d), f);
    }
    function S(d, f, h) {
      if ((typeof f == "string" && f !== "") || typeof f == "number")
        return ((f = To("" + f, d.mode, h)), (f.return = d), f);
      if (typeof f == "object" && f !== null) {
        switch (f.$$typeof) {
          case Te:
            return (
              (h = Dl(f.type, f.key, f.props, null, d.mode, h)),
              (h.ref = Sr(d, null, f)),
              (h.return = d),
              h
            );
          case ke:
            return ((f = Ro(f, d.mode, h)), (f.return = d), f);
          case Re:
            var k = f._init;
            return S(d, k(f._payload), h);
        }
        if (Fe(f) || U(f))
          return ((f = kn(f, d.mode, h, null)), (f.return = d), f);
        pl(d, f);
      }
      return null;
    }
    function g(d, f, h, k) {
      var O = f !== null ? f.key : null;
      if ((typeof h == "string" && h !== "") || typeof h == "number")
        return O !== null ? null : s(d, f, "" + h, k);
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Te:
            return h.key === O ? a(d, f, h, k) : null;
          case ke:
            return h.key === O ? v(d, f, h, k) : null;
          case Re:
            return ((O = h._init), g(d, f, O(h._payload), k));
        }
        if (Fe(h) || U(h)) return O !== null ? null : w(d, f, h, k, null);
        pl(d, h);
      }
      return null;
    }
    function j(d, f, h, k, O) {
      if ((typeof k == "string" && k !== "") || typeof k == "number")
        return ((d = d.get(h) || null), s(f, d, "" + k, O));
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case Te:
            return (
              (d = d.get(k.key === null ? h : k.key) || null),
              a(f, d, k, O)
            );
          case ke:
            return (
              (d = d.get(k.key === null ? h : k.key) || null),
              v(f, d, k, O)
            );
          case Re:
            var F = k._init;
            return j(d, f, h, F(k._payload), O);
        }
        if (Fe(k) || U(k)) return ((d = d.get(h) || null), w(f, d, k, O, null));
        pl(f, k);
      }
      return null;
    }
    function L(d, f, h, k) {
      for (
        var O = null, F = null, D = f, V = (f = 0), Pe = null;
        D !== null && V < h.length;
        V++
      ) {
        D.index > V ? ((Pe = D), (D = null)) : (Pe = D.sibling);
        var q = g(d, D, h[V], k);
        if (q === null) {
          D === null && (D = Pe);
          break;
        }
        (e && D && q.alternate === null && t(d, D),
          (f = i(q, f, V)),
          F === null ? (O = q) : (F.sibling = q),
          (F = q),
          (D = Pe));
      }
      if (V === h.length) return (n(d, D), ce && pn(d, V), O);
      if (D === null) {
        for (; V < h.length; V++)
          ((D = S(d, h[V], k)),
            D !== null &&
              ((f = i(D, f, V)),
              F === null ? (O = D) : (F.sibling = D),
              (F = D)));
        return (ce && pn(d, V), O);
      }
      for (D = r(d, D); V < h.length; V++)
        ((Pe = j(D, d, V, h[V], k)),
          Pe !== null &&
            (e &&
              Pe.alternate !== null &&
              D.delete(Pe.key === null ? V : Pe.key),
            (f = i(Pe, f, V)),
            F === null ? (O = Pe) : (F.sibling = Pe),
            (F = Pe)));
      return (
        e &&
          D.forEach(function (sn) {
            return t(d, sn);
          }),
        ce && pn(d, V),
        O
      );
    }
    function z(d, f, h, k) {
      var O = U(h);
      if (typeof O != "function") throw Error(y(150));
      if (((h = O.call(h)), h == null)) throw Error(y(151));
      for (
        var F = (O = null), D = f, V = (f = 0), Pe = null, q = h.next();
        D !== null && !q.done;
        V++, q = h.next()
      ) {
        D.index > V ? ((Pe = D), (D = null)) : (Pe = D.sibling);
        var sn = g(d, D, q.value, k);
        if (sn === null) {
          D === null && (D = Pe);
          break;
        }
        (e && D && sn.alternate === null && t(d, D),
          (f = i(sn, f, V)),
          F === null ? (O = sn) : (F.sibling = sn),
          (F = sn),
          (D = Pe));
      }
      if (q.done) return (n(d, D), ce && pn(d, V), O);
      if (D === null) {
        for (; !q.done; V++, q = h.next())
          ((q = S(d, q.value, k)),
            q !== null &&
              ((f = i(q, f, V)),
              F === null ? (O = q) : (F.sibling = q),
              (F = q)));
        return (ce && pn(d, V), O);
      }
      for (D = r(d, D); !q.done; V++, q = h.next())
        ((q = j(D, d, V, q.value, k)),
          q !== null &&
            (e && q.alternate !== null && D.delete(q.key === null ? V : q.key),
            (f = i(q, f, V)),
            F === null ? (O = q) : (F.sibling = q),
            (F = q)));
      return (
        e &&
          D.forEach(function (Lf) {
            return t(d, Lf);
          }),
        ce && pn(d, V),
        O
      );
    }
    function Se(d, f, h, k) {
      if (
        (typeof h == "object" &&
          h !== null &&
          h.type === Ee &&
          h.key === null &&
          (h = h.props.children),
        typeof h == "object" && h !== null)
      ) {
        switch (h.$$typeof) {
          case Te:
            e: {
              for (var O = h.key, F = f; F !== null; ) {
                if (F.key === O) {
                  if (((O = h.type), O === Ee)) {
                    if (F.tag === 7) {
                      (n(d, F.sibling),
                        (f = l(F, h.props.children)),
                        (f.return = d),
                        (d = f));
                      break e;
                    }
                  } else if (
                    F.elementType === O ||
                    (typeof O == "object" &&
                      O !== null &&
                      O.$$typeof === Re &&
                      ls(O) === F.type)
                  ) {
                    (n(d, F.sibling),
                      (f = l(F, h.props)),
                      (f.ref = Sr(d, F, h)),
                      (f.return = d),
                      (d = f));
                    break e;
                  }
                  n(d, F);
                  break;
                } else t(d, F);
                F = F.sibling;
              }
              h.type === Ee
                ? ((f = kn(h.props.children, d.mode, k, h.key)),
                  (f.return = d),
                  (d = f))
                : ((k = Dl(h.type, h.key, h.props, null, d.mode, k)),
                  (k.ref = Sr(d, f, h)),
                  (k.return = d),
                  (d = k));
            }
            return o(d);
          case ke:
            e: {
              for (F = h.key; f !== null; ) {
                if (f.key === F)
                  if (
                    f.tag === 4 &&
                    f.stateNode.containerInfo === h.containerInfo &&
                    f.stateNode.implementation === h.implementation
                  ) {
                    (n(d, f.sibling),
                      (f = l(f, h.children || [])),
                      (f.return = d),
                      (d = f));
                    break e;
                  } else {
                    n(d, f);
                    break;
                  }
                else t(d, f);
                f = f.sibling;
              }
              ((f = Ro(h, d.mode, k)), (f.return = d), (d = f));
            }
            return o(d);
          case Re:
            return ((F = h._init), Se(d, f, F(h._payload), k));
        }
        if (Fe(h)) return L(d, f, h, k);
        if (U(h)) return z(d, f, h, k);
        pl(d, h);
      }
      return (typeof h == "string" && h !== "") || typeof h == "number"
        ? ((h = "" + h),
          f !== null && f.tag === 6
            ? (n(d, f.sibling), (f = l(f, h)), (f.return = d), (d = f))
            : (n(d, f), (f = To(h, d.mode, k)), (f.return = d), (d = f)),
          o(d))
        : n(d, f);
    }
    return Se;
  }
  var Un = is(!0),
    os = is(!1),
    hl = Zt(null),
    ml = null,
    An = null,
    Ai = null;
  function Bi() {
    Ai = An = ml = null;
  }
  function Vi(e) {
    var t = hl.current;
    (se(hl), (e._currentValue = t));
  }
  function Wi(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
          : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
      )
        break;
      e = e.return;
    }
  }
  function Bn(e, t) {
    ((ml = e),
      (Ai = An = null),
      (e = e.dependencies),
      e !== null &&
        e.firstContext !== null &&
        ((e.lanes & t) !== 0 && (qe = !0), (e.firstContext = null)));
  }
  function pt(e) {
    var t = e._currentValue;
    if (Ai !== e)
      if (((e = { context: e, memoizedValue: t, next: null }), An === null)) {
        if (ml === null) throw Error(y(308));
        ((An = e), (ml.dependencies = { lanes: 0, firstContext: e }));
      } else An = An.next = e;
    return t;
  }
  var hn = null;
  function Hi(e) {
    hn === null ? (hn = [e]) : hn.push(e);
  }
  function us(e, t, n, r) {
    var l = t.interleaved;
    return (
      l === null ? ((n.next = n), Hi(t)) : ((n.next = l.next), (l.next = n)),
      (t.interleaved = n),
      Dt(e, r)
    );
  }
  function Dt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
      ((e.childLanes |= t),
        (n = e.alternate),
        n !== null && (n.childLanes |= t),
        (n = e),
        (e = e.return));
    return n.tag === 3 ? n.stateNode : null;
  }
  var bt = !1;
  function $i(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function ss(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          effects: e.effects,
        }));
  }
  function Ut(e, t) {
    return {
      eventTime: e,
      lane: t,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function en(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (((r = r.shared), (G & 2) !== 0)) {
      var l = r.pending;
      return (
        l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
        (r.pending = t),
        Dt(e, n)
      );
    }
    return (
      (l = r.interleaved),
      l === null ? ((t.next = t), Hi(r)) : ((t.next = l.next), (l.next = t)),
      (r.interleaved = t),
      Dt(e, n)
    );
  }
  function vl(e, t, n) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
    ) {
      var r = t.lanes;
      ((r &= e.pendingLanes), (n |= r), (t.lanes = n), li(e, n));
    }
  }
  function as(e, t) {
    var n = e.updateQueue,
      r = e.alternate;
    if (r !== null && ((r = r.updateQueue), n === r)) {
      var l = null,
        i = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var o = {
            eventTime: n.eventTime,
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: n.callback,
            next: null,
          };
          (i === null ? (l = i = o) : (i = i.next = o), (n = n.next));
        } while (n !== null);
        i === null ? (l = i = t) : (i = i.next = t);
      } else l = i = t;
      ((n = {
        baseState: r.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: i,
        shared: r.shared,
        effects: r.effects,
      }),
        (e.updateQueue = n));
      return;
    }
    ((e = n.lastBaseUpdate),
      e === null ? (n.firstBaseUpdate = t) : (e.next = t),
      (n.lastBaseUpdate = t));
  }
  function yl(e, t, n, r) {
    var l = e.updateQueue;
    bt = !1;
    var i = l.firstBaseUpdate,
      o = l.lastBaseUpdate,
      s = l.shared.pending;
    if (s !== null) {
      l.shared.pending = null;
      var a = s,
        v = a.next;
      ((a.next = null), o === null ? (i = v) : (o.next = v), (o = a));
      var w = e.alternate;
      w !== null &&
        ((w = w.updateQueue),
        (s = w.lastBaseUpdate),
        s !== o &&
          (s === null ? (w.firstBaseUpdate = v) : (s.next = v),
          (w.lastBaseUpdate = a)));
    }
    if (i !== null) {
      var S = l.baseState;
      ((o = 0), (w = v = a = null), (s = i));
      do {
        var g = s.lane,
          j = s.eventTime;
        if ((r & g) === g) {
          w !== null &&
            (w = w.next =
              {
                eventTime: j,
                lane: 0,
                tag: s.tag,
                payload: s.payload,
                callback: s.callback,
                next: null,
              });
          e: {
            var L = e,
              z = s;
            switch (((g = t), (j = n), z.tag)) {
              case 1:
                if (((L = z.payload), typeof L == "function")) {
                  S = L.call(j, S, g);
                  break e;
                }
                S = L;
                break e;
              case 3:
                L.flags = (L.flags & -65537) | 128;
              case 0:
                if (
                  ((L = z.payload),
                  (g = typeof L == "function" ? L.call(j, S, g) : L),
                  g == null)
                )
                  break e;
                S = c({}, S, g);
                break e;
              case 2:
                bt = !0;
            }
          }
          s.callback !== null &&
            s.lane !== 0 &&
            ((e.flags |= 64),
            (g = l.effects),
            g === null ? (l.effects = [s]) : g.push(s));
        } else
          ((j = {
            eventTime: j,
            lane: g,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null,
          }),
            w === null ? ((v = w = j), (a = S)) : (w = w.next = j),
            (o |= g));
        if (((s = s.next), s === null)) {
          if (((s = l.shared.pending), s === null)) break;
          ((g = s),
            (s = g.next),
            (g.next = null),
            (l.lastBaseUpdate = g),
            (l.shared.pending = null));
        }
      } while (!0);
      if (
        (w === null && (a = S),
        (l.baseState = a),
        (l.firstBaseUpdate = v),
        (l.lastBaseUpdate = w),
        (t = l.shared.interleaved),
        t !== null)
      ) {
        l = t;
        do ((o |= l.lane), (l = l.next));
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      ((yn |= o), (e.lanes = o), (e.memoizedState = S));
    }
  }
  function cs(e, t, n) {
    if (((e = t.effects), (t.effects = null), e !== null))
      for (t = 0; t < e.length; t++) {
        var r = e[t],
          l = r.callback;
        if (l !== null) {
          if (((r.callback = null), (r = n), typeof l != "function"))
            throw Error(y(191, l));
          l.call(r);
        }
      }
  }
  var kr = {},
    jt = Zt(kr),
    xr = Zt(kr),
    Er = Zt(kr);
  function mn(e) {
    if (e === kr) throw Error(y(174));
    return e;
  }
  function Qi(e, t) {
    switch ((ie(Er, t), ie(xr, e), ie(jt, kr), (e = t.nodeType), e)) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Zn(null, "");
        break;
      default:
        ((e = e === 8 ? t.parentNode : t),
          (t = e.namespaceURI || null),
          (e = e.tagName),
          (t = Zn(t, e)));
    }
    (se(jt), ie(jt, t));
  }
  function Vn() {
    (se(jt), se(xr), se(Er));
  }
  function fs(e) {
    mn(Er.current);
    var t = mn(jt.current),
      n = Zn(t, e.type);
    t !== n && (ie(xr, e), ie(jt, n));
  }
  function Yi(e) {
    xr.current === e && (se(jt), se(xr));
  }
  var pe = Zt(0);
  function gl(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (
          n !== null &&
          ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
        )
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var Ki = [];
  function Xi() {
    for (var e = 0; e < Ki.length; e++)
      Ki[e]._workInProgressVersionPrimary = null;
    Ki.length = 0;
  }
  var wl = te.ReactCurrentDispatcher,
    Gi = te.ReactCurrentBatchConfig,
    vn = 0,
    he = null,
    Ce = null,
    _e = null,
    Sl = !1,
    Cr = !1,
    Nr = 0,
    bc = 0;
  function Ue() {
    throw Error(y(321));
  }
  function Zi(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!wt(e[n], t[n])) return !1;
    return !0;
  }
  function Ji(e, t, n, r, l, i) {
    if (
      ((vn = i),
      (he = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (wl.current = e === null || e.memoizedState === null ? rf : lf),
      (e = n(r, l)),
      Cr)
    ) {
      i = 0;
      do {
        if (((Cr = !1), (Nr = 0), 25 <= i)) throw Error(y(301));
        ((i += 1),
          (_e = Ce = null),
          (t.updateQueue = null),
          (wl.current = of),
          (e = n(r, l)));
      } while (Cr);
    }
    if (
      ((wl.current = El),
      (t = Ce !== null && Ce.next !== null),
      (vn = 0),
      (_e = Ce = he = null),
      (Sl = !1),
      t)
    )
      throw Error(y(300));
    return e;
  }
  function qi() {
    var e = Nr !== 0;
    return ((Nr = 0), e);
  }
  function Pt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (_e === null ? (he.memoizedState = _e = e) : (_e = _e.next = e), _e);
  }
  function ht() {
    if (Ce === null) {
      var e = he.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ce.next;
    var t = _e === null ? he.memoizedState : _e.next;
    if (t !== null) ((_e = t), (Ce = e));
    else {
      if (e === null) throw Error(y(310));
      ((Ce = e),
        (e = {
          memoizedState: Ce.memoizedState,
          baseState: Ce.baseState,
          baseQueue: Ce.baseQueue,
          queue: Ce.queue,
          next: null,
        }),
        _e === null ? (he.memoizedState = _e = e) : (_e = _e.next = e));
    }
    return _e;
  }
  function _r(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function bi(e) {
    var t = ht(),
      n = t.queue;
    if (n === null) throw Error(y(311));
    n.lastRenderedReducer = e;
    var r = Ce,
      l = r.baseQueue,
      i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var o = l.next;
        ((l.next = i.next), (i.next = o));
      }
      ((r.baseQueue = l = i), (n.pending = null));
    }
    if (l !== null) {
      ((i = l.next), (r = r.baseState));
      var s = (o = null),
        a = null,
        v = i;
      do {
        var w = v.lane;
        if ((vn & w) === w)
          (a !== null &&
            (a = a.next =
              {
                lane: 0,
                action: v.action,
                hasEagerState: v.hasEagerState,
                eagerState: v.eagerState,
                next: null,
              }),
            (r = v.hasEagerState ? v.eagerState : e(r, v.action)));
        else {
          var S = {
            lane: w,
            action: v.action,
            hasEagerState: v.hasEagerState,
            eagerState: v.eagerState,
            next: null,
          };
          (a === null ? ((s = a = S), (o = r)) : (a = a.next = S),
            (he.lanes |= w),
            (yn |= w));
        }
        v = v.next;
      } while (v !== null && v !== i);
      (a === null ? (o = r) : (a.next = s),
        wt(r, t.memoizedState) || (qe = !0),
        (t.memoizedState = r),
        (t.baseState = o),
        (t.baseQueue = a),
        (n.lastRenderedState = r));
    }
    if (((e = n.interleaved), e !== null)) {
      l = e;
      do ((i = l.lane), (he.lanes |= i), (yn |= i), (l = l.next));
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function eo(e) {
    var t = ht(),
      n = t.queue;
    if (n === null) throw Error(y(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch,
      l = n.pending,
      i = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var o = (l = l.next);
      do ((i = e(i, o.action)), (o = o.next));
      while (o !== l);
      (wt(i, t.memoizedState) || (qe = !0),
        (t.memoizedState = i),
        t.baseQueue === null && (t.baseState = i),
        (n.lastRenderedState = i));
    }
    return [i, r];
  }
  function ds() {}
  function ps(e, t) {
    var n = he,
      r = ht(),
      l = t(),
      i = !wt(r.memoizedState, l);
    if (
      (i && ((r.memoizedState = l), (qe = !0)),
      (r = r.queue),
      to(vs.bind(null, n, r, e), [e]),
      r.getSnapshot !== t || i || (_e !== null && _e.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        jr(9, ms.bind(null, n, r, l, t), void 0, null),
        je === null)
      )
        throw Error(y(349));
      (vn & 30) !== 0 || hs(n, t, l);
    }
    return l;
  }
  function hs(e, t, n) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: n }),
      (t = he.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (he.updateQueue = t),
          (t.stores = [e]))
        : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
  }
  function ms(e, t, n, r) {
    ((t.value = n), (t.getSnapshot = r), ys(t) && gs(e));
  }
  function vs(e, t, n) {
    return n(function () {
      ys(t) && gs(e);
    });
  }
  function ys(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !wt(e, n);
    } catch {
      return !0;
    }
  }
  function gs(e) {
    var t = Dt(e, 1);
    t !== null && Ct(t, e, 1, -1);
  }
  function ws(e) {
    var t = Pt();
    return (
      typeof e == "function" && (e = e()),
      (t.memoizedState = t.baseState = e),
      (e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: _r,
        lastRenderedState: e,
      }),
      (t.queue = e),
      (e = e.dispatch = nf.bind(null, he, e)),
      [t.memoizedState, e]
    );
  }
  function jr(e, t, n, r) {
    return (
      (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
      (t = he.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (he.updateQueue = t),
          (t.lastEffect = e.next = e))
        : ((n = t.lastEffect),
          n === null
            ? (t.lastEffect = e.next = e)
            : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
      e
    );
  }
  function Ss() {
    return ht().memoizedState;
  }
  function kl(e, t, n, r) {
    var l = Pt();
    ((he.flags |= e),
      (l.memoizedState = jr(1 | t, n, void 0, r === void 0 ? null : r)));
  }
  function xl(e, t, n, r) {
    var l = ht();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (Ce !== null) {
      var o = Ce.memoizedState;
      if (((i = o.destroy), r !== null && Zi(r, o.deps))) {
        l.memoizedState = jr(t, n, i, r);
        return;
      }
    }
    ((he.flags |= e), (l.memoizedState = jr(1 | t, n, i, r)));
  }
  function ks(e, t) {
    return kl(8390656, 8, e, t);
  }
  function to(e, t) {
    return xl(2048, 8, e, t);
  }
  function xs(e, t) {
    return xl(4, 2, e, t);
  }
  function Es(e, t) {
    return xl(4, 4, e, t);
  }
  function Cs(e, t) {
    if (typeof t == "function")
      return (
        (e = e()),
        t(e),
        function () {
          t(null);
        }
      );
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function Ns(e, t, n) {
    return (
      (n = n != null ? n.concat([e]) : null),
      xl(4, 4, Cs.bind(null, t, e), n)
    );
  }
  function no() {}
  function _s(e, t) {
    var n = ht();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Zi(t, r[1])
      ? r[0]
      : ((n.memoizedState = [e, t]), e);
  }
  function js(e, t) {
    var n = ht();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Zi(t, r[1])
      ? r[0]
      : ((e = e()), (n.memoizedState = [e, t]), e);
  }
  function Ps(e, t, n) {
    return (vn & 21) === 0
      ? (e.baseState && ((e.baseState = !1), (qe = !0)), (e.memoizedState = n))
      : (wt(n, t) ||
          ((n = lu()), (he.lanes |= n), (yn |= n), (e.baseState = !0)),
        t);
  }
  function ef(e, t) {
    var n = re;
    ((re = n !== 0 && 4 > n ? n : 4), e(!0));
    var r = Gi.transition;
    Gi.transition = {};
    try {
      (e(!1), t());
    } finally {
      ((re = n), (Gi.transition = r));
    }
  }
  function Ms() {
    return ht().memoizedState;
  }
  function tf(e, t, n) {
    var r = ln(e);
    if (
      ((n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Ts(e))
    )
      Rs(t, n);
    else if (((n = us(e, t, n, r)), n !== null)) {
      var l = Qe();
      (Ct(n, e, r, l), Ls(n, t, r));
    }
  }
  function nf(e, t, n) {
    var r = ln(e),
      l = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (Ts(e)) Rs(t, l);
    else {
      var i = e.alternate;
      if (
        e.lanes === 0 &&
        (i === null || i.lanes === 0) &&
        ((i = t.lastRenderedReducer), i !== null)
      )
        try {
          var o = t.lastRenderedState,
            s = i(o, n);
          if (((l.hasEagerState = !0), (l.eagerState = s), wt(s, o))) {
            var a = t.interleaved;
            (a === null
              ? ((l.next = l), Hi(t))
              : ((l.next = a.next), (a.next = l)),
              (t.interleaved = l));
            return;
          }
        } catch {
        } finally {
        }
      ((n = us(e, t, l, r)),
        n !== null && ((l = Qe()), Ct(n, e, r, l), Ls(n, t, r)));
    }
  }
  function Ts(e) {
    var t = e.alternate;
    return e === he || (t !== null && t === he);
  }
  function Rs(e, t) {
    Cr = Sl = !0;
    var n = e.pending;
    (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
      (e.pending = t));
  }
  function Ls(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      ((r &= e.pendingLanes), (n |= r), (t.lanes = n), li(e, n));
    }
  }
  var El = {
      readContext: pt,
      useCallback: Ue,
      useContext: Ue,
      useEffect: Ue,
      useImperativeHandle: Ue,
      useInsertionEffect: Ue,
      useLayoutEffect: Ue,
      useMemo: Ue,
      useReducer: Ue,
      useRef: Ue,
      useState: Ue,
      useDebugValue: Ue,
      useDeferredValue: Ue,
      useTransition: Ue,
      useMutableSource: Ue,
      useSyncExternalStore: Ue,
      useId: Ue,
      unstable_isNewReconciler: !1,
    },
    rf = {
      readContext: pt,
      useCallback: function (e, t) {
        return ((Pt().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: pt,
      useEffect: ks,
      useImperativeHandle: function (e, t, n) {
        return (
          (n = n != null ? n.concat([e]) : null),
          kl(4194308, 4, Cs.bind(null, t, e), n)
        );
      },
      useLayoutEffect: function (e, t) {
        return kl(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        return kl(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var n = Pt();
        return (
          (t = t === void 0 ? null : t),
          (e = e()),
          (n.memoizedState = [e, t]),
          e
        );
      },
      useReducer: function (e, t, n) {
        var r = Pt();
        return (
          (t = n !== void 0 ? n(t) : t),
          (r.memoizedState = r.baseState = t),
          (e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t,
          }),
          (r.queue = e),
          (e = e.dispatch = tf.bind(null, he, e)),
          [r.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = Pt();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: ws,
      useDebugValue: no,
      useDeferredValue: function (e) {
        return (Pt().memoizedState = e);
      },
      useTransition: function () {
        var e = ws(!1),
          t = e[0];
        return ((e = ef.bind(null, e[1])), (Pt().memoizedState = e), [t, e]);
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (e, t, n) {
        var r = he,
          l = Pt();
        if (ce) {
          if (n === void 0) throw Error(y(407));
          n = n();
        } else {
          if (((n = t()), je === null)) throw Error(y(349));
          (vn & 30) !== 0 || hs(r, t, n);
        }
        l.memoizedState = n;
        var i = { value: n, getSnapshot: t };
        return (
          (l.queue = i),
          ks(vs.bind(null, r, i, e), [e]),
          (r.flags |= 2048),
          jr(9, ms.bind(null, r, i, n, t), void 0, null),
          n
        );
      },
      useId: function () {
        var e = Pt(),
          t = je.identifierPrefix;
        if (ce) {
          var n = Ft,
            r = It;
          ((n = (r & ~(1 << (32 - gt(r) - 1))).toString(32) + n),
            (t = ":" + t + "R" + n),
            (n = Nr++),
            0 < n && (t += "H" + n.toString(32)),
            (t += ":"));
        } else ((n = bc++), (t = ":" + t + "r" + n.toString(32) + ":"));
        return (e.memoizedState = t);
      },
      unstable_isNewReconciler: !1,
    },
    lf = {
      readContext: pt,
      useCallback: _s,
      useContext: pt,
      useEffect: to,
      useImperativeHandle: Ns,
      useInsertionEffect: xs,
      useLayoutEffect: Es,
      useMemo: js,
      useReducer: bi,
      useRef: Ss,
      useState: function () {
        return bi(_r);
      },
      useDebugValue: no,
      useDeferredValue: function (e) {
        var t = ht();
        return Ps(t, Ce.memoizedState, e);
      },
      useTransition: function () {
        var e = bi(_r)[0],
          t = ht().memoizedState;
        return [e, t];
      },
      useMutableSource: ds,
      useSyncExternalStore: ps,
      useId: Ms,
      unstable_isNewReconciler: !1,
    },
    of = {
      readContext: pt,
      useCallback: _s,
      useContext: pt,
      useEffect: to,
      useImperativeHandle: Ns,
      useInsertionEffect: xs,
      useLayoutEffect: Es,
      useMemo: js,
      useReducer: eo,
      useRef: Ss,
      useState: function () {
        return eo(_r);
      },
      useDebugValue: no,
      useDeferredValue: function (e) {
        var t = ht();
        return Ce === null ? (t.memoizedState = e) : Ps(t, Ce.memoizedState, e);
      },
      useTransition: function () {
        var e = eo(_r)[0],
          t = ht().memoizedState;
        return [e, t];
      },
      useMutableSource: ds,
      useSyncExternalStore: ps,
      useId: Ms,
      unstable_isNewReconciler: !1,
    };
  function kt(e, t) {
    if (e && e.defaultProps) {
      ((t = c({}, t)), (e = e.defaultProps));
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function ro(e, t, n, r) {
    ((t = e.memoizedState),
      (n = n(r, t)),
      (n = n == null ? t : c({}, t, n)),
      (e.memoizedState = n),
      e.lanes === 0 && (e.updateQueue.baseState = n));
  }
  var Cl = {
    isMounted: function (e) {
      return (e = e._reactInternals) ? an(e) === e : !1;
    },
    enqueueSetState: function (e, t, n) {
      e = e._reactInternals;
      var r = Qe(),
        l = ln(e),
        i = Ut(r, l);
      ((i.payload = t),
        n != null && (i.callback = n),
        (t = en(e, i, l)),
        t !== null && (Ct(t, e, l, r), vl(t, e, l)));
    },
    enqueueReplaceState: function (e, t, n) {
      e = e._reactInternals;
      var r = Qe(),
        l = ln(e),
        i = Ut(r, l);
      ((i.tag = 1),
        (i.payload = t),
        n != null && (i.callback = n),
        (t = en(e, i, l)),
        t !== null && (Ct(t, e, l, r), vl(t, e, l)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var n = Qe(),
        r = ln(e),
        l = Ut(n, r);
      ((l.tag = 2),
        t != null && (l.callback = t),
        (t = en(e, l, r)),
        t !== null && (Ct(t, e, r, n), vl(t, e, r)));
    },
  };
  function zs(e, t, n, r, l, i, o) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(r, i, o)
        : t.prototype && t.prototype.isPureReactComponent
          ? !pr(n, r) || !pr(l, i)
          : !0
    );
  }
  function Os(e, t, n) {
    var r = !1,
      l = Jt,
      i = t.contextType;
    return (
      typeof i == "object" && i !== null
        ? (i = pt(i))
        : ((l = Je(t) ? fn : De.current),
          (r = t.contextTypes),
          (i = (r = r != null) ? On(e, l) : Jt)),
      (t = new t(n, i)),
      (e.memoizedState =
        t.state !== null && t.state !== void 0 ? t.state : null),
      (t.updater = Cl),
      (e.stateNode = t),
      (t._reactInternals = e),
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = l),
        (e.__reactInternalMemoizedMaskedChildContext = i)),
      t
    );
  }
  function Is(e, t, n, r) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(n, r),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(n, r),
      t.state !== e && Cl.enqueueReplaceState(t, t.state, null));
  }
  function lo(e, t, n, r) {
    var l = e.stateNode;
    ((l.props = n), (l.state = e.memoizedState), (l.refs = {}), $i(e));
    var i = t.contextType;
    (typeof i == "object" && i !== null
      ? (l.context = pt(i))
      : ((i = Je(t) ? fn : De.current), (l.context = On(e, i))),
      (l.state = e.memoizedState),
      (i = t.getDerivedStateFromProps),
      typeof i == "function" && (ro(e, t, i, n), (l.state = e.memoizedState)),
      typeof t.getDerivedStateFromProps == "function" ||
        typeof l.getSnapshotBeforeUpdate == "function" ||
        (typeof l.UNSAFE_componentWillMount != "function" &&
          typeof l.componentWillMount != "function") ||
        ((t = l.state),
        typeof l.componentWillMount == "function" && l.componentWillMount(),
        typeof l.UNSAFE_componentWillMount == "function" &&
          l.UNSAFE_componentWillMount(),
        t !== l.state && Cl.enqueueReplaceState(l, l.state, null),
        yl(e, n, l, r),
        (l.state = e.memoizedState)),
      typeof l.componentDidMount == "function" && (e.flags |= 4194308));
  }
  function Wn(e, t) {
    try {
      var n = "",
        r = t;
      do ((n += _(r)), (r = r.return));
      while (r);
      var l = n;
    } catch (i) {
      l =
        `
Error generating stack: ` +
        i.message +
        `
` +
        i.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function io(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function oo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  var uf = typeof WeakMap == "function" ? WeakMap : Map;
  function Fs(e, t, n) {
    ((n = Ut(-1, n)), (n.tag = 3), (n.payload = { element: null }));
    var r = t.value;
    return (
      (n.callback = function () {
        (Rl || ((Rl = !0), (xo = r)), oo(e, t));
      }),
      n
    );
  }
  function Ds(e, t, n) {
    ((n = Ut(-1, n)), (n.tag = 3));
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      ((n.payload = function () {
        return r(l);
      }),
        (n.callback = function () {
          oo(e, t);
        }));
    }
    var i = e.stateNode;
    return (
      i !== null &&
        typeof i.componentDidCatch == "function" &&
        (n.callback = function () {
          (oo(e, t),
            typeof r != "function" &&
              (nn === null ? (nn = new Set([this])) : nn.add(this)));
          var o = t.stack;
          this.componentDidCatch(t.value, {
            componentStack: o !== null ? o : "",
          });
        }),
      n
    );
  }
  function Us(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new uf();
      var l = new Set();
      r.set(t, l);
    } else ((l = r.get(t)), l === void 0 && ((l = new Set()), r.set(t, l)));
    l.has(n) || (l.add(n), (e = kf.bind(null, e, t, n)), t.then(e, e));
  }
  function As(e) {
    do {
      var t;
      if (
        ((t = e.tag === 13) &&
          ((t = e.memoizedState),
          (t = t !== null ? t.dehydrated !== null : !0)),
        t)
      )
        return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Bs(e, t, n, r, l) {
    return (e.mode & 1) === 0
      ? (e === t
          ? (e.flags |= 65536)
          : ((e.flags |= 128),
            (n.flags |= 131072),
            (n.flags &= -52805),
            n.tag === 1 &&
              (n.alternate === null
                ? (n.tag = 17)
                : ((t = Ut(-1, 1)), (t.tag = 2), en(n, t, 1))),
            (n.lanes |= 1)),
        e)
      : ((e.flags |= 65536), (e.lanes = l), e);
  }
  var sf = te.ReactCurrentOwner,
    qe = !1;
  function $e(e, t, n, r) {
    t.child = e === null ? os(t, null, n, r) : Un(t, e.child, n, r);
  }
  function Vs(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return (
      Bn(t, l),
      (r = Ji(e, t, n, r, i, l)),
      (n = qi()),
      e !== null && !qe
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~l),
          At(e, t, l))
        : (ce && n && Oi(t), (t.flags |= 1), $e(e, t, r, l), t.child)
    );
  }
  function Ws(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" &&
        !Mo(i) &&
        i.defaultProps === void 0 &&
        n.compare === null &&
        n.defaultProps === void 0
        ? ((t.tag = 15), (t.type = i), Hs(e, t, i, r, l))
        : ((e = Dl(n.type, null, r, t, t.mode, l)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((i = e.child), (e.lanes & l) === 0)) {
      var o = i.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : pr), n(o, r) && e.ref === t.ref)
      )
        return At(e, t, l);
    }
    return (
      (t.flags |= 1),
      (e = un(i, r)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function Hs(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (pr(i, r) && e.ref === t.ref)
        if (((qe = !1), (t.pendingProps = r = i), (e.lanes & l) !== 0))
          (e.flags & 131072) !== 0 && (qe = !0);
        else return ((t.lanes = e.lanes), At(e, t, l));
    }
    return uo(e, t, n, r, l);
  }
  function $s(e, t, n) {
    var r = t.pendingProps,
      l = r.children,
      i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
      if ((t.mode & 1) === 0)
        ((t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          ie($n, ot),
          (ot |= n));
      else {
        if ((n & 1073741824) === 0)
          return (
            (e = i !== null ? i.baseLanes | n : n),
            (t.lanes = t.childLanes = 1073741824),
            (t.memoizedState = {
              baseLanes: e,
              cachePool: null,
              transitions: null,
            }),
            (t.updateQueue = null),
            ie($n, ot),
            (ot |= e),
            null
          );
        ((t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (r = i !== null ? i.baseLanes : n),
          ie($n, ot),
          (ot |= r));
      }
    else
      (i !== null ? ((r = i.baseLanes | n), (t.memoizedState = null)) : (r = n),
        ie($n, ot),
        (ot |= r));
    return ($e(e, t, l, n), t.child);
  }
  function Qs(e, t) {
    var n = t.ref;
    ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
      ((t.flags |= 512), (t.flags |= 2097152));
  }
  function uo(e, t, n, r, l) {
    var i = Je(n) ? fn : De.current;
    return (
      (i = On(t, i)),
      Bn(t, l),
      (n = Ji(e, t, n, r, i, l)),
      (r = qi()),
      e !== null && !qe
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~l),
          At(e, t, l))
        : (ce && r && Oi(t), (t.flags |= 1), $e(e, t, n, l), t.child)
    );
  }
  function Ys(e, t, n, r, l) {
    if (Je(n)) {
      var i = !0;
      sl(t);
    } else i = !1;
    if ((Bn(t, l), t.stateNode === null))
      (_l(e, t), Os(t, n, r), lo(t, n, r, l), (r = !0));
    else if (e === null) {
      var o = t.stateNode,
        s = t.memoizedProps;
      o.props = s;
      var a = o.context,
        v = n.contextType;
      typeof v == "object" && v !== null
        ? (v = pt(v))
        : ((v = Je(n) ? fn : De.current), (v = On(t, v)));
      var w = n.getDerivedStateFromProps,
        S =
          typeof w == "function" ||
          typeof o.getSnapshotBeforeUpdate == "function";
      (S ||
        (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
          typeof o.componentWillReceiveProps != "function") ||
        ((s !== r || a !== v) && Is(t, o, r, v)),
        (bt = !1));
      var g = t.memoizedState;
      ((o.state = g),
        yl(t, r, o, l),
        (a = t.memoizedState),
        s !== r || g !== a || Ze.current || bt
          ? (typeof w == "function" && (ro(t, n, w, r), (a = t.memoizedState)),
            (s = bt || zs(t, n, s, r, g, a, v))
              ? (S ||
                  (typeof o.UNSAFE_componentWillMount != "function" &&
                    typeof o.componentWillMount != "function") ||
                  (typeof o.componentWillMount == "function" &&
                    o.componentWillMount(),
                  typeof o.UNSAFE_componentWillMount == "function" &&
                    o.UNSAFE_componentWillMount()),
                typeof o.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof o.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = r),
                (t.memoizedState = a)),
            (o.props = r),
            (o.state = a),
            (o.context = v),
            (r = s))
          : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
            (r = !1)));
    } else {
      ((o = t.stateNode),
        ss(e, t),
        (s = t.memoizedProps),
        (v = t.type === t.elementType ? s : kt(t.type, s)),
        (o.props = v),
        (S = t.pendingProps),
        (g = o.context),
        (a = n.contextType),
        typeof a == "object" && a !== null
          ? (a = pt(a))
          : ((a = Je(n) ? fn : De.current), (a = On(t, a))));
      var j = n.getDerivedStateFromProps;
      ((w =
        typeof j == "function" ||
        typeof o.getSnapshotBeforeUpdate == "function") ||
        (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
          typeof o.componentWillReceiveProps != "function") ||
        ((s !== S || g !== a) && Is(t, o, r, a)),
        (bt = !1),
        (g = t.memoizedState),
        (o.state = g),
        yl(t, r, o, l));
      var L = t.memoizedState;
      s !== S || g !== L || Ze.current || bt
        ? (typeof j == "function" && (ro(t, n, j, r), (L = t.memoizedState)),
          (v = bt || zs(t, n, v, r, g, L, a) || !1)
            ? (w ||
                (typeof o.UNSAFE_componentWillUpdate != "function" &&
                  typeof o.componentWillUpdate != "function") ||
                (typeof o.componentWillUpdate == "function" &&
                  o.componentWillUpdate(r, L, a),
                typeof o.UNSAFE_componentWillUpdate == "function" &&
                  o.UNSAFE_componentWillUpdate(r, L, a)),
              typeof o.componentDidUpdate == "function" && (t.flags |= 4),
              typeof o.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof o.componentDidUpdate != "function" ||
                (s === e.memoizedProps && g === e.memoizedState) ||
                (t.flags |= 4),
              typeof o.getSnapshotBeforeUpdate != "function" ||
                (s === e.memoizedProps && g === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = r),
              (t.memoizedState = L)),
          (o.props = r),
          (o.state = L),
          (o.context = a),
          (r = v))
        : (typeof o.componentDidUpdate != "function" ||
            (s === e.memoizedProps && g === e.memoizedState) ||
            (t.flags |= 4),
          typeof o.getSnapshotBeforeUpdate != "function" ||
            (s === e.memoizedProps && g === e.memoizedState) ||
            (t.flags |= 1024),
          (r = !1));
    }
    return so(e, t, n, r, i, l);
  }
  function so(e, t, n, r, l, i) {
    Qs(e, t);
    var o = (t.flags & 128) !== 0;
    if (!r && !o) return (l && Ju(t, n, !1), At(e, t, i));
    ((r = t.stateNode), (sf.current = t));
    var s =
      o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return (
      (t.flags |= 1),
      e !== null && o
        ? ((t.child = Un(t, e.child, null, i)), (t.child = Un(t, null, s, i)))
        : $e(e, t, s, i),
      (t.memoizedState = r.state),
      l && Ju(t, n, !0),
      t.child
    );
  }
  function Ks(e) {
    var t = e.stateNode;
    (t.pendingContext
      ? Gu(e, t.pendingContext, t.pendingContext !== t.context)
      : t.context && Gu(e, t.context, !1),
      Qi(e, t.containerInfo));
  }
  function Xs(e, t, n, r, l) {
    return (Dn(), Ui(l), (t.flags |= 256), $e(e, t, n, r), t.child);
  }
  var ao = { dehydrated: null, treeContext: null, retryLane: 0 };
  function co(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Gs(e, t, n) {
    var r = t.pendingProps,
      l = pe.current,
      i = !1,
      o = (t.flags & 128) !== 0,
      s;
    if (
      ((s = o) ||
        (s = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
      s
        ? ((i = !0), (t.flags &= -129))
        : (e === null || e.memoizedState !== null) && (l |= 1),
      ie(pe, l & 1),
      e === null)
    )
      return (
        Di(t),
        (e = t.memoizedState),
        e !== null && ((e = e.dehydrated), e !== null)
          ? ((t.mode & 1) === 0
              ? (t.lanes = 1)
              : e.data === "$!"
                ? (t.lanes = 8)
                : (t.lanes = 1073741824),
            null)
          : ((o = r.children),
            (e = r.fallback),
            i
              ? ((r = t.mode),
                (i = t.child),
                (o = { mode: "hidden", children: o }),
                (r & 1) === 0 && i !== null
                  ? ((i.childLanes = 0), (i.pendingProps = o))
                  : (i = Ul(o, r, 0, null)),
                (e = kn(e, r, n, null)),
                (i.return = t),
                (e.return = t),
                (i.sibling = e),
                (t.child = i),
                (t.child.memoizedState = co(n)),
                (t.memoizedState = ao),
                e)
              : fo(t, o))
      );
    if (((l = e.memoizedState), l !== null && ((s = l.dehydrated), s !== null)))
      return af(e, t, o, r, s, l, n);
    if (i) {
      ((i = r.fallback), (o = t.mode), (l = e.child), (s = l.sibling));
      var a = { mode: "hidden", children: r.children };
      return (
        (o & 1) === 0 && t.child !== l
          ? ((r = t.child),
            (r.childLanes = 0),
            (r.pendingProps = a),
            (t.deletions = null))
          : ((r = un(l, a)), (r.subtreeFlags = l.subtreeFlags & 14680064)),
        s !== null ? (i = un(s, i)) : ((i = kn(i, o, n, null)), (i.flags |= 2)),
        (i.return = t),
        (r.return = t),
        (r.sibling = i),
        (t.child = r),
        (r = i),
        (i = t.child),
        (o = e.child.memoizedState),
        (o =
          o === null
            ? co(n)
            : {
                baseLanes: o.baseLanes | n,
                cachePool: null,
                transitions: o.transitions,
              }),
        (i.memoizedState = o),
        (i.childLanes = e.childLanes & ~n),
        (t.memoizedState = ao),
        r
      );
    }
    return (
      (i = e.child),
      (e = i.sibling),
      (r = un(i, { mode: "visible", children: r.children })),
      (t.mode & 1) === 0 && (r.lanes = n),
      (r.return = t),
      (r.sibling = null),
      e !== null &&
        ((n = t.deletions),
        n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
      (t.child = r),
      (t.memoizedState = null),
      r
    );
  }
  function fo(e, t) {
    return (
      (t = Ul({ mode: "visible", children: t }, e.mode, 0, null)),
      (t.return = e),
      (e.child = t)
    );
  }
  function Nl(e, t, n, r) {
    return (
      r !== null && Ui(r),
      Un(t, e.child, null, n),
      (e = fo(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function af(e, t, n, r, l, i, o) {
    if (n)
      return t.flags & 256
        ? ((t.flags &= -257), (r = io(Error(y(422)))), Nl(e, t, o, r))
        : t.memoizedState !== null
          ? ((t.child = e.child), (t.flags |= 128), null)
          : ((i = r.fallback),
            (l = t.mode),
            (r = Ul({ mode: "visible", children: r.children }, l, 0, null)),
            (i = kn(i, l, o, null)),
            (i.flags |= 2),
            (r.return = t),
            (i.return = t),
            (r.sibling = i),
            (t.child = r),
            (t.mode & 1) !== 0 && Un(t, e.child, null, o),
            (t.child.memoizedState = co(o)),
            (t.memoizedState = ao),
            i);
    if ((t.mode & 1) === 0) return Nl(e, t, o, null);
    if (l.data === "$!") {
      if (((r = l.nextSibling && l.nextSibling.dataset), r)) var s = r.dgst;
      return (
        (r = s),
        (i = Error(y(419))),
        (r = io(i, r, void 0)),
        Nl(e, t, o, r)
      );
    }
    if (((s = (o & e.childLanes) !== 0), qe || s)) {
      if (((r = je), r !== null)) {
        switch (o & -o) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
            break;
          case 64:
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
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        ((l = (l & (r.suspendedLanes | o)) !== 0 ? 0 : l),
          l !== 0 &&
            l !== i.retryLane &&
            ((i.retryLane = l), Dt(e, l), Ct(r, e, l, -1)));
      }
      return (Po(), (r = io(Error(y(421)))), Nl(e, t, o, r));
    }
    return l.data === "$?"
      ? ((t.flags |= 128),
        (t.child = e.child),
        (t = xf.bind(null, e)),
        (l._reactRetry = t),
        null)
      : ((e = i.treeContext),
        (it = Gt(l.nextSibling)),
        (lt = t),
        (ce = !0),
        (St = null),
        e !== null &&
          ((ft[dt++] = It),
          (ft[dt++] = Ft),
          (ft[dt++] = dn),
          (It = e.id),
          (Ft = e.overflow),
          (dn = t)),
        (t = fo(t, r.children)),
        (t.flags |= 4096),
        t);
  }
  function Zs(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    (r !== null && (r.lanes |= t), Wi(e.return, t, n));
  }
  function po(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: r,
          tail: n,
          tailMode: l,
        })
      : ((i.isBackwards = t),
        (i.rendering = null),
        (i.renderingStartTime = 0),
        (i.last = r),
        (i.tail = n),
        (i.tailMode = l));
  }
  function Js(e, t, n) {
    var r = t.pendingProps,
      l = r.revealOrder,
      i = r.tail;
    if (($e(e, t, r.children, n), (r = pe.current), (r & 2) !== 0))
      ((r = (r & 1) | 2), (t.flags |= 128));
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && Zs(e, n, t);
          else if (e.tag === 19) Zs(e, n, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      r &= 1;
    }
    if ((ie(pe, r), (t.mode & 1) === 0)) t.memoizedState = null;
    else
      switch (l) {
        case "forwards":
          for (n = t.child, l = null; n !== null; )
            ((e = n.alternate),
              e !== null && gl(e) === null && (l = n),
              (n = n.sibling));
          ((n = l),
            n === null
              ? ((l = t.child), (t.child = null))
              : ((l = n.sibling), (n.sibling = null)),
            po(t, !1, l, n, i));
          break;
        case "backwards":
          for (n = null, l = t.child, t.child = null; l !== null; ) {
            if (((e = l.alternate), e !== null && gl(e) === null)) {
              t.child = l;
              break;
            }
            ((e = l.sibling), (l.sibling = n), (n = l), (l = e));
          }
          po(t, !0, n, null, i);
          break;
        case "together":
          po(t, !1, null, null, void 0);
          break;
        default:
          t.memoizedState = null;
      }
    return t.child;
  }
  function _l(e, t) {
    (t.mode & 1) === 0 &&
      e !== null &&
      ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
  }
  function At(e, t, n) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (yn |= t.lanes),
      (n & t.childLanes) === 0)
    )
      return null;
    if (e !== null && t.child !== e.child) throw Error(y(153));
    if (t.child !== null) {
      for (
        e = t.child, n = un(e, e.pendingProps), t.child = n, n.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (n = n.sibling = un(e, e.pendingProps)),
          (n.return = t));
      n.sibling = null;
    }
    return t.child;
  }
  function cf(e, t, n) {
    switch (t.tag) {
      case 3:
        (Ks(t), Dn());
        break;
      case 5:
        fs(t);
        break;
      case 1:
        Je(t.type) && sl(t);
        break;
      case 4:
        Qi(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context,
          l = t.memoizedProps.value;
        (ie(hl, r._currentValue), (r._currentValue = l));
        break;
      case 13:
        if (((r = t.memoizedState), r !== null))
          return r.dehydrated !== null
            ? (ie(pe, pe.current & 1), (t.flags |= 128), null)
            : (n & t.child.childLanes) !== 0
              ? Gs(e, t, n)
              : (ie(pe, pe.current & 1),
                (e = At(e, t, n)),
                e !== null ? e.sibling : null);
        ie(pe, pe.current & 1);
        break;
      case 19:
        if (((r = (n & t.childLanes) !== 0), (e.flags & 128) !== 0)) {
          if (r) return Js(e, t, n);
          t.flags |= 128;
        }
        if (
          ((l = t.memoizedState),
          l !== null &&
            ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
          ie(pe, pe.current),
          r)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((t.lanes = 0), $s(e, t, n));
    }
    return At(e, t, n);
  }
  var qs, ho, bs, ea;
  ((qs = function (e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        ((n.child.return = n), (n = n.child));
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      ((n.sibling.return = n.return), (n = n.sibling));
    }
  }),
    (ho = function () {}),
    (bs = function (e, t, n, r) {
      var l = e.memoizedProps;
      if (l !== r) {
        ((e = t.stateNode), mn(jt.current));
        var i = null;
        switch (n) {
          case "input":
            ((l = Q(e, l)), (r = Q(e, r)), (i = []));
            break;
          case "select":
            ((l = c({}, l, { value: void 0 })),
              (r = c({}, r, { value: void 0 })),
              (i = []));
            break;
          case "textarea":
            ((l = Kn(e, l)), (r = Kn(e, r)), (i = []));
            break;
          default:
            typeof l.onClick != "function" &&
              typeof r.onClick == "function" &&
              (e.onclick = il);
        }
        Kl(n, r);
        var o;
        n = null;
        for (v in l)
          if (!r.hasOwnProperty(v) && l.hasOwnProperty(v) && l[v] != null)
            if (v === "style") {
              var s = l[v];
              for (o in s) s.hasOwnProperty(o) && (n || (n = {}), (n[o] = ""));
            } else
              v !== "dangerouslySetInnerHTML" &&
                v !== "children" &&
                v !== "suppressContentEditableWarning" &&
                v !== "suppressHydrationWarning" &&
                v !== "autoFocus" &&
                (W.hasOwnProperty(v)
                  ? i || (i = [])
                  : (i = i || []).push(v, null));
        for (v in r) {
          var a = r[v];
          if (
            ((s = l != null ? l[v] : void 0),
            r.hasOwnProperty(v) && a !== s && (a != null || s != null))
          )
            if (v === "style")
              if (s) {
                for (o in s)
                  !s.hasOwnProperty(o) ||
                    (a && a.hasOwnProperty(o)) ||
                    (n || (n = {}), (n[o] = ""));
                for (o in a)
                  a.hasOwnProperty(o) &&
                    s[o] !== a[o] &&
                    (n || (n = {}), (n[o] = a[o]));
              } else (n || (i || (i = []), i.push(v, n)), (n = a));
            else
              v === "dangerouslySetInnerHTML"
                ? ((a = a ? a.__html : void 0),
                  (s = s ? s.__html : void 0),
                  a != null && s !== a && (i = i || []).push(v, a))
                : v === "children"
                  ? (typeof a != "string" && typeof a != "number") ||
                    (i = i || []).push(v, "" + a)
                  : v !== "suppressContentEditableWarning" &&
                    v !== "suppressHydrationWarning" &&
                    (W.hasOwnProperty(v)
                      ? (a != null && v === "onScroll" && ue("scroll", e),
                        i || s === a || (i = []))
                      : (i = i || []).push(v, a));
        }
        n && (i = i || []).push("style", n);
        var v = i;
        (t.updateQueue = v) && (t.flags |= 4);
      }
    }),
    (ea = function (e, t, n, r) {
      n !== r && (t.flags |= 4);
    }));
  function Pr(e, t) {
    if (!ce)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null; )
            (t.alternate !== null && (n = t), (t = t.sibling));
          n === null ? (e.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = e.tail;
          for (var r = null; n !== null; )
            (n.alternate !== null && (r = n), (n = n.sibling));
          r === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (r.sibling = null);
      }
  }
  function Ae(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      n = 0,
      r = 0;
    if (t)
      for (var l = e.child; l !== null; )
        ((n |= l.lanes | l.childLanes),
          (r |= l.subtreeFlags & 14680064),
          (r |= l.flags & 14680064),
          (l.return = e),
          (l = l.sibling));
    else
      for (l = e.child; l !== null; )
        ((n |= l.lanes | l.childLanes),
          (r |= l.subtreeFlags),
          (r |= l.flags),
          (l.return = e),
          (l = l.sibling));
    return ((e.subtreeFlags |= r), (e.childLanes = n), t);
  }
  function ff(e, t, n) {
    var r = t.pendingProps;
    switch ((Ii(t), t.tag)) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (Ae(t), null);
      case 1:
        return (Je(t.type) && ul(), Ae(t), null);
      case 3:
        return (
          (r = t.stateNode),
          Vn(),
          se(Ze),
          se(De),
          Xi(),
          r.pendingContext &&
            ((r.context = r.pendingContext), (r.pendingContext = null)),
          (e === null || e.child === null) &&
            (dl(t)
              ? (t.flags |= 4)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), St !== null && (No(St), (St = null)))),
          ho(e, t),
          Ae(t),
          null
        );
      case 5:
        Yi(t);
        var l = mn(Er.current);
        if (((n = t.type), e !== null && t.stateNode != null))
          (bs(e, t, n, r, l),
            e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(y(166));
            return (Ae(t), null);
          }
          if (((e = mn(jt.current)), dl(t))) {
            ((r = t.stateNode), (n = t.type));
            var i = t.memoizedProps;
            switch (((r[_t] = t), (r[gr] = i), (e = (t.mode & 1) !== 0), n)) {
              case "dialog":
                (ue("cancel", r), ue("close", r));
                break;
              case "iframe":
              case "object":
              case "embed":
                ue("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < mr.length; l++) ue(mr[l], r);
                break;
              case "source":
                ue("error", r);
                break;
              case "img":
              case "image":
              case "link":
                (ue("error", r), ue("load", r));
                break;
              case "details":
                ue("toggle", r);
                break;
              case "input":
                (Le(r, i), ue("invalid", r));
                break;
              case "select":
                ((r._wrapperState = { wasMultiple: !!i.multiple }),
                  ue("invalid", r));
                break;
              case "textarea":
                (Ir(r, i), ue("invalid", r));
            }
            (Kl(n, i), (l = null));
            for (var o in i)
              if (i.hasOwnProperty(o)) {
                var s = i[o];
                o === "children"
                  ? typeof s == "string"
                    ? r.textContent !== s &&
                      (i.suppressHydrationWarning !== !0 &&
                        ll(r.textContent, s, e),
                      (l = ["children", s]))
                    : typeof s == "number" &&
                      r.textContent !== "" + s &&
                      (i.suppressHydrationWarning !== !0 &&
                        ll(r.textContent, s, e),
                      (l = ["children", "" + s]))
                  : W.hasOwnProperty(o) &&
                    s != null &&
                    o === "onScroll" &&
                    ue("scroll", r);
              }
            switch (n) {
              case "input":
                (ne(r), ct(r, i, !0));
                break;
              case "textarea":
                (ne(r), Fr(r));
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = il);
            }
            ((r = l), (t.updateQueue = r), r !== null && (t.flags |= 4));
          } else {
            ((o = l.nodeType === 9 ? l : l.ownerDocument),
              e === "http://www.w3.org/1999/xhtml" && (e = Gn(n)),
              e === "http://www.w3.org/1999/xhtml"
                ? n === "script"
                  ? ((e = o.createElement("div")),
                    (e.innerHTML = "<script><\/script>"),
                    (e = e.removeChild(e.firstChild)))
                  : typeof r.is == "string"
                    ? (e = o.createElement(n, { is: r.is }))
                    : ((e = o.createElement(n)),
                      n === "select" &&
                        ((o = e),
                        r.multiple
                          ? (o.multiple = !0)
                          : r.size && (o.size = r.size)))
                : (e = o.createElementNS(e, n)),
              (e[_t] = t),
              (e[gr] = r),
              qs(e, t, !1, !1),
              (t.stateNode = e));
            e: {
              switch (((o = Xl(n, r)), n)) {
                case "dialog":
                  (ue("cancel", e), ue("close", e), (l = r));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  (ue("load", e), (l = r));
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < mr.length; l++) ue(mr[l], e);
                  l = r;
                  break;
                case "source":
                  (ue("error", e), (l = r));
                  break;
                case "img":
                case "image":
                case "link":
                  (ue("error", e), ue("load", e), (l = r));
                  break;
                case "details":
                  (ue("toggle", e), (l = r));
                  break;
                case "input":
                  (Le(e, r), (l = Q(e, r)), ue("invalid", e));
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  ((e._wrapperState = { wasMultiple: !!r.multiple }),
                    (l = c({}, r, { value: void 0 })),
                    ue("invalid", e));
                  break;
                case "textarea":
                  (Ir(e, r), (l = Kn(e, r)), ue("invalid", e));
                  break;
                default:
                  l = r;
              }
              (Kl(n, l), (s = l));
              for (i in s)
                if (s.hasOwnProperty(i)) {
                  var a = s[i];
                  i === "style"
                    ? Ho(e, a)
                    : i === "dangerouslySetInnerHTML"
                      ? ((a = a ? a.__html : void 0), a != null && Jn(e, a))
                      : i === "children"
                        ? typeof a == "string"
                          ? (n !== "textarea" || a !== "") && Wt(e, a)
                          : typeof a == "number" && Wt(e, "" + a)
                        : i !== "suppressContentEditableWarning" &&
                          i !== "suppressHydrationWarning" &&
                          i !== "autoFocus" &&
                          (W.hasOwnProperty(i)
                            ? a != null && i === "onScroll" && ue("scroll", e)
                            : a != null && b(e, i, a, o));
                }
              switch (n) {
                case "input":
                  (ne(e), ct(e, r, !1));
                  break;
                case "textarea":
                  (ne(e), Fr(e));
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + M(r.value));
                  break;
                case "select":
                  ((e.multiple = !!r.multiple),
                    (i = r.value),
                    i != null
                      ? Vt(e, !!r.multiple, i, !1)
                      : r.defaultValue != null &&
                        Vt(e, !!r.multiple, r.defaultValue, !0));
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = il);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
        }
        return (Ae(t), null);
      case 6:
        if (e && t.stateNode != null) ea(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(y(166));
          if (((n = mn(Er.current)), mn(jt.current), dl(t))) {
            if (
              ((r = t.stateNode),
              (n = t.memoizedProps),
              (r[_t] = t),
              (i = r.nodeValue !== n) && ((e = lt), e !== null))
            )
              switch (e.tag) {
                case 3:
                  ll(r.nodeValue, n, (e.mode & 1) !== 0);
                  break;
                case 5:
                  e.memoizedProps.suppressHydrationWarning !== !0 &&
                    ll(r.nodeValue, n, (e.mode & 1) !== 0);
              }
            i && (t.flags |= 4);
          } else
            ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
              (r[_t] = t),
              (t.stateNode = r));
        }
        return (Ae(t), null);
      case 13:
        if (
          (se(pe),
          (r = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (ce && it !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0)
            (rs(), Dn(), (t.flags |= 98560), (i = !1));
          else if (((i = dl(t)), r !== null && r.dehydrated !== null)) {
            if (e === null) {
              if (!i) throw Error(y(318));
              if (
                ((i = t.memoizedState),
                (i = i !== null ? i.dehydrated : null),
                !i)
              )
                throw Error(y(317));
              i[_t] = t;
            } else
              (Dn(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (Ae(t), (i = !1));
          } else (St !== null && (No(St), (St = null)), (i = !0));
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0
          ? ((t.lanes = n), t)
          : ((r = r !== null),
            r !== (e !== null && e.memoizedState !== null) &&
              r &&
              ((t.child.flags |= 8192),
              (t.mode & 1) !== 0 &&
                (e === null || (pe.current & 1) !== 0
                  ? Ne === 0 && (Ne = 3)
                  : Po())),
            t.updateQueue !== null && (t.flags |= 4),
            Ae(t),
            null);
      case 4:
        return (
          Vn(),
          ho(e, t),
          e === null && vr(t.stateNode.containerInfo),
          Ae(t),
          null
        );
      case 10:
        return (Vi(t.type._context), Ae(t), null);
      case 17:
        return (Je(t.type) && ul(), Ae(t), null);
      case 19:
        if ((se(pe), (i = t.memoizedState), i === null)) return (Ae(t), null);
        if (((r = (t.flags & 128) !== 0), (o = i.rendering), o === null))
          if (r) Pr(i, !1);
          else {
            if (Ne !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null; ) {
                if (((o = gl(e)), o !== null)) {
                  for (
                    t.flags |= 128,
                      Pr(i, !1),
                      r = o.updateQueue,
                      r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                      t.subtreeFlags = 0,
                      r = n,
                      n = t.child;
                    n !== null;
                  )
                    ((i = n),
                      (e = r),
                      (i.flags &= 14680066),
                      (o = i.alternate),
                      o === null
                        ? ((i.childLanes = 0),
                          (i.lanes = e),
                          (i.child = null),
                          (i.subtreeFlags = 0),
                          (i.memoizedProps = null),
                          (i.memoizedState = null),
                          (i.updateQueue = null),
                          (i.dependencies = null),
                          (i.stateNode = null))
                        : ((i.childLanes = o.childLanes),
                          (i.lanes = o.lanes),
                          (i.child = o.child),
                          (i.subtreeFlags = 0),
                          (i.deletions = null),
                          (i.memoizedProps = o.memoizedProps),
                          (i.memoizedState = o.memoizedState),
                          (i.updateQueue = o.updateQueue),
                          (i.type = o.type),
                          (e = o.dependencies),
                          (i.dependencies =
                            e === null
                              ? null
                              : {
                                  lanes: e.lanes,
                                  firstContext: e.firstContext,
                                })),
                      (n = n.sibling));
                  return (ie(pe, (pe.current & 1) | 2), t.child);
                }
                e = e.sibling;
              }
            i.tail !== null &&
              we() > Qn &&
              ((t.flags |= 128), (r = !0), Pr(i, !1), (t.lanes = 4194304));
          }
        else {
          if (!r)
            if (((e = gl(o)), e !== null)) {
              if (
                ((t.flags |= 128),
                (r = !0),
                (n = e.updateQueue),
                n !== null && ((t.updateQueue = n), (t.flags |= 4)),
                Pr(i, !0),
                i.tail === null &&
                  i.tailMode === "hidden" &&
                  !o.alternate &&
                  !ce)
              )
                return (Ae(t), null);
            } else
              2 * we() - i.renderingStartTime > Qn &&
                n !== 1073741824 &&
                ((t.flags |= 128), (r = !0), Pr(i, !1), (t.lanes = 4194304));
          i.isBackwards
            ? ((o.sibling = t.child), (t.child = o))
            : ((n = i.last),
              n !== null ? (n.sibling = o) : (t.child = o),
              (i.last = o));
        }
        return i.tail !== null
          ? ((t = i.tail),
            (i.rendering = t),
            (i.tail = t.sibling),
            (i.renderingStartTime = we()),
            (t.sibling = null),
            (n = pe.current),
            ie(pe, r ? (n & 1) | 2 : n & 1),
            t)
          : (Ae(t), null);
      case 22:
      case 23:
        return (
          jo(),
          (r = t.memoizedState !== null),
          e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
          r && (t.mode & 1) !== 0
            ? (ot & 1073741824) !== 0 &&
              (Ae(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : Ae(t),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(y(156, t.tag));
  }
  function df(e, t) {
    switch ((Ii(t), t.tag)) {
      case 1:
        return (
          Je(t.type) && ul(),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Vn(),
          se(Ze),
          se(De),
          Xi(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 5:
        return (Yi(t), null);
      case 13:
        if (
          (se(pe), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(y(340));
          Dn();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (se(pe), null);
      case 4:
        return (Vn(), null);
      case 10:
        return (Vi(t.type._context), null);
      case 22:
      case 23:
        return (jo(), null);
      case 24:
        return null;
      default:
        return null;
    }
  }
  var jl = !1,
    Be = !1,
    pf = typeof WeakSet == "function" ? WeakSet : Set,
    T = null;
  function Hn(e, t) {
    var n = e.ref;
    if (n !== null)
      if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          ve(e, t, r);
        }
      else n.current = null;
  }
  function mo(e, t, n) {
    try {
      n();
    } catch (r) {
      ve(e, t, r);
    }
  }
  var ta = !1;
  function hf(e, t) {
    if (((_i = Kr), (e = zu()), gi(e))) {
      if ("selectionStart" in e)
        var n = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          n = ((n = e.ownerDocument) && n.defaultView) || window;
          var r = n.getSelection && n.getSelection();
          if (r && r.rangeCount !== 0) {
            n = r.anchorNode;
            var l = r.anchorOffset,
              i = r.focusNode;
            r = r.focusOffset;
            try {
              (n.nodeType, i.nodeType);
            } catch {
              n = null;
              break e;
            }
            var o = 0,
              s = -1,
              a = -1,
              v = 0,
              w = 0,
              S = e,
              g = null;
            t: for (;;) {
              for (
                var j;
                S !== n || (l !== 0 && S.nodeType !== 3) || (s = o + l),
                  S !== i || (r !== 0 && S.nodeType !== 3) || (a = o + r),
                  S.nodeType === 3 && (o += S.nodeValue.length),
                  (j = S.firstChild) !== null;
              )
                ((g = S), (S = j));
              for (;;) {
                if (S === e) break t;
                if (
                  (g === n && ++v === l && (s = o),
                  g === i && ++w === r && (a = o),
                  (j = S.nextSibling) !== null)
                )
                  break;
                ((S = g), (g = S.parentNode));
              }
              S = j;
            }
            n = s === -1 || a === -1 ? null : { start: s, end: a };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      ji = { focusedElem: e, selectionRange: n }, Kr = !1, T = t;
      T !== null;
    )
      if (((t = T), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
        ((e.return = t), (T = e));
      else
        for (; T !== null; ) {
          t = T;
          try {
            var L = t.alternate;
            if ((t.flags & 1024) !== 0)
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (L !== null) {
                    var z = L.memoizedProps,
                      Se = L.memoizedState,
                      d = t.stateNode,
                      f = d.getSnapshotBeforeUpdate(
                        t.elementType === t.type ? z : kt(t.type, z),
                        Se,
                      );
                    d.__reactInternalSnapshotBeforeUpdate = f;
                  }
                  break;
                case 3:
                  var h = t.stateNode.containerInfo;
                  h.nodeType === 1
                    ? (h.textContent = "")
                    : h.nodeType === 9 &&
                      h.documentElement &&
                      h.removeChild(h.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(y(163));
              }
          } catch (k) {
            ve(t, t.return, k);
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (T = e));
            break;
          }
          T = t.return;
        }
    return ((L = ta), (ta = !1), L);
  }
  function Mr(e, t, n) {
    var r = t.updateQueue;
    if (((r = r !== null ? r.lastEffect : null), r !== null)) {
      var l = (r = r.next);
      do {
        if ((l.tag & e) === e) {
          var i = l.destroy;
          ((l.destroy = void 0), i !== void 0 && mo(t, n, i));
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function Pl(e, t) {
    if (
      ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
    ) {
      var n = (t = t.next);
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function vo(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : (t.current = e);
    }
  }
  function na(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), na(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 &&
        ((t = e.stateNode),
        t !== null &&
          (delete t[_t],
          delete t[gr],
          delete t[Ri],
          delete t[Gc],
          delete t[Zc])),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  function ra(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function la(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || ra(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function yo(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      ((e = e.stateNode),
        t
          ? n.nodeType === 8
            ? n.parentNode.insertBefore(e, t)
            : n.insertBefore(e, t)
          : (n.nodeType === 8
              ? ((t = n.parentNode), t.insertBefore(e, n))
              : ((t = n), t.appendChild(e)),
            (n = n._reactRootContainer),
            n != null || t.onclick !== null || (t.onclick = il)));
    else if (r !== 4 && ((e = e.child), e !== null))
      for (yo(e, t, n), e = e.sibling; e !== null; )
        (yo(e, t, n), (e = e.sibling));
  }
  function go(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
    else if (r !== 4 && ((e = e.child), e !== null))
      for (go(e, t, n), e = e.sibling; e !== null; )
        (go(e, t, n), (e = e.sibling));
  }
  var ze = null,
    xt = !1;
  function tn(e, t, n) {
    for (n = n.child; n !== null; ) (ia(e, t, n), (n = n.sibling));
  }
  function ia(e, t, n) {
    if (Nt && typeof Nt.onCommitFiberUnmount == "function")
      try {
        Nt.onCommitFiberUnmount(Vr, n);
      } catch {}
    switch (n.tag) {
      case 5:
        Be || Hn(n, t);
      case 6:
        var r = ze,
          l = xt;
        ((ze = null),
          tn(e, t, n),
          (ze = r),
          (xt = l),
          ze !== null &&
            (xt
              ? ((e = ze),
                (n = n.stateNode),
                e.nodeType === 8
                  ? e.parentNode.removeChild(n)
                  : e.removeChild(n))
              : ze.removeChild(n.stateNode)));
        break;
      case 18:
        ze !== null &&
          (xt
            ? ((e = ze),
              (n = n.stateNode),
              e.nodeType === 8
                ? Ti(e.parentNode, n)
                : e.nodeType === 1 && Ti(e, n),
              ur(e))
            : Ti(ze, n.stateNode));
        break;
      case 4:
        ((r = ze),
          (l = xt),
          (ze = n.stateNode.containerInfo),
          (xt = !0),
          tn(e, t, n),
          (ze = r),
          (xt = l));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !Be &&
          ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
        ) {
          l = r = r.next;
          do {
            var i = l,
              o = i.destroy;
            ((i = i.tag),
              o !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && mo(n, t, o),
              (l = l.next));
          } while (l !== r);
        }
        tn(e, t, n);
        break;
      case 1:
        if (
          !Be &&
          (Hn(n, t),
          (r = n.stateNode),
          typeof r.componentWillUnmount == "function")
        )
          try {
            ((r.props = n.memoizedProps),
              (r.state = n.memoizedState),
              r.componentWillUnmount());
          } catch (s) {
            ve(n, t, s);
          }
        tn(e, t, n);
        break;
      case 21:
        tn(e, t, n);
        break;
      case 22:
        n.mode & 1
          ? ((Be = (r = Be) || n.memoizedState !== null), tn(e, t, n), (Be = r))
          : tn(e, t, n);
        break;
      default:
        tn(e, t, n);
    }
  }
  function oa(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      (n === null && (n = e.stateNode = new pf()),
        t.forEach(function (r) {
          var l = Ef.bind(null, e, r);
          n.has(r) || (n.add(r), r.then(l, l));
        }));
    }
  }
  function Et(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var r = 0; r < n.length; r++) {
        var l = n[r];
        try {
          var i = e,
            o = t,
            s = o;
          e: for (; s !== null; ) {
            switch (s.tag) {
              case 5:
                ((ze = s.stateNode), (xt = !1));
                break e;
              case 3:
                ((ze = s.stateNode.containerInfo), (xt = !0));
                break e;
              case 4:
                ((ze = s.stateNode.containerInfo), (xt = !0));
                break e;
            }
            s = s.return;
          }
          if (ze === null) throw Error(y(160));
          (ia(i, o, l), (ze = null), (xt = !1));
          var a = l.alternate;
          (a !== null && (a.return = null), (l.return = null));
        } catch (v) {
          ve(l, t, v);
        }
      }
    if (t.subtreeFlags & 12854)
      for (t = t.child; t !== null; ) (ua(t, e), (t = t.sibling));
  }
  function ua(e, t) {
    var n = e.alternate,
      r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((Et(t, e), Mt(e), r & 4)) {
          try {
            (Mr(3, e, e.return), Pl(3, e));
          } catch (z) {
            ve(e, e.return, z);
          }
          try {
            Mr(5, e, e.return);
          } catch (z) {
            ve(e, e.return, z);
          }
        }
        break;
      case 1:
        (Et(t, e), Mt(e), r & 512 && n !== null && Hn(n, n.return));
        break;
      case 5:
        if (
          (Et(t, e),
          Mt(e),
          r & 512 && n !== null && Hn(n, n.return),
          e.flags & 32)
        ) {
          var l = e.stateNode;
          try {
            Wt(l, "");
          } catch (z) {
            ve(e, e.return, z);
          }
        }
        if (r & 4 && ((l = e.stateNode), l != null)) {
          var i = e.memoizedProps,
            o = n !== null ? n.memoizedProps : i,
            s = e.type,
            a = e.updateQueue;
          if (((e.updateQueue = null), a !== null))
            try {
              (s === "input" &&
                i.type === "radio" &&
                i.name != null &&
                Ge(l, i),
                Xl(s, o));
              var v = Xl(s, i);
              for (o = 0; o < a.length; o += 2) {
                var w = a[o],
                  S = a[o + 1];
                w === "style"
                  ? Ho(l, S)
                  : w === "dangerouslySetInnerHTML"
                    ? Jn(l, S)
                    : w === "children"
                      ? Wt(l, S)
                      : b(l, w, S, v);
              }
              switch (s) {
                case "input":
                  He(l, i);
                  break;
                case "textarea":
                  Xn(l, i);
                  break;
                case "select":
                  var g = l._wrapperState.wasMultiple;
                  l._wrapperState.wasMultiple = !!i.multiple;
                  var j = i.value;
                  j != null
                    ? Vt(l, !!i.multiple, j, !1)
                    : g !== !!i.multiple &&
                      (i.defaultValue != null
                        ? Vt(l, !!i.multiple, i.defaultValue, !0)
                        : Vt(l, !!i.multiple, i.multiple ? [] : "", !1));
              }
              l[gr] = i;
            } catch (z) {
              ve(e, e.return, z);
            }
        }
        break;
      case 6:
        if ((Et(t, e), Mt(e), r & 4)) {
          if (e.stateNode === null) throw Error(y(162));
          ((l = e.stateNode), (i = e.memoizedProps));
          try {
            l.nodeValue = i;
          } catch (z) {
            ve(e, e.return, z);
          }
        }
        break;
      case 3:
        if (
          (Et(t, e), Mt(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            ur(t.containerInfo);
          } catch (z) {
            ve(e, e.return, z);
          }
        break;
      case 4:
        (Et(t, e), Mt(e));
        break;
      case 13:
        (Et(t, e),
          Mt(e),
          (l = e.child),
          l.flags & 8192 &&
            ((i = l.memoizedState !== null),
            (l.stateNode.isHidden = i),
            !i ||
              (l.alternate !== null && l.alternate.memoizedState !== null) ||
              (ko = we())),
          r & 4 && oa(e));
        break;
      case 22:
        if (
          ((w = n !== null && n.memoizedState !== null),
          e.mode & 1 ? ((Be = (v = Be) || w), Et(t, e), (Be = v)) : Et(t, e),
          Mt(e),
          r & 8192)
        ) {
          if (
            ((v = e.memoizedState !== null),
            (e.stateNode.isHidden = v) && !w && (e.mode & 1) !== 0)
          )
            for (T = e, w = e.child; w !== null; ) {
              for (S = T = w; T !== null; ) {
                switch (((g = T), (j = g.child), g.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    Mr(4, g, g.return);
                    break;
                  case 1:
                    Hn(g, g.return);
                    var L = g.stateNode;
                    if (typeof L.componentWillUnmount == "function") {
                      ((r = g), (n = g.return));
                      try {
                        ((t = r),
                          (L.props = t.memoizedProps),
                          (L.state = t.memoizedState),
                          L.componentWillUnmount());
                      } catch (z) {
                        ve(r, n, z);
                      }
                    }
                    break;
                  case 5:
                    Hn(g, g.return);
                    break;
                  case 22:
                    if (g.memoizedState !== null) {
                      ca(S);
                      continue;
                    }
                }
                j !== null ? ((j.return = g), (T = j)) : ca(S);
              }
              w = w.sibling;
            }
          e: for (w = null, S = e; ; ) {
            if (S.tag === 5) {
              if (w === null) {
                w = S;
                try {
                  ((l = S.stateNode),
                    v
                      ? ((i = l.style),
                        typeof i.setProperty == "function"
                          ? i.setProperty("display", "none", "important")
                          : (i.display = "none"))
                      : ((s = S.stateNode),
                        (a = S.memoizedProps.style),
                        (o =
                          a != null && a.hasOwnProperty("display")
                            ? a.display
                            : null),
                        (s.style.display = Dr("display", o))));
                } catch (z) {
                  ve(e, e.return, z);
                }
              }
            } else if (S.tag === 6) {
              if (w === null)
                try {
                  S.stateNode.nodeValue = v ? "" : S.memoizedProps;
                } catch (z) {
                  ve(e, e.return, z);
                }
            } else if (
              ((S.tag !== 22 && S.tag !== 23) ||
                S.memoizedState === null ||
                S === e) &&
              S.child !== null
            ) {
              ((S.child.return = S), (S = S.child));
              continue;
            }
            if (S === e) break e;
            for (; S.sibling === null; ) {
              if (S.return === null || S.return === e) break e;
              (w === S && (w = null), (S = S.return));
            }
            (w === S && (w = null),
              (S.sibling.return = S.return),
              (S = S.sibling));
          }
        }
        break;
      case 19:
        (Et(t, e), Mt(e), r & 4 && oa(e));
        break;
      case 21:
        break;
      default:
        (Et(t, e), Mt(e));
    }
  }
  function Mt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (ra(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(y(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (Wt(l, ""), (r.flags &= -33));
            var i = la(e);
            go(e, i, l);
            break;
          case 3:
          case 4:
            var o = r.stateNode.containerInfo,
              s = la(e);
            yo(e, s, o);
            break;
          default:
            throw Error(y(161));
        }
      } catch (a) {
        ve(e, e.return, a);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function mf(e, t, n) {
    ((T = e), sa(e));
  }
  function sa(e, t, n) {
    for (var r = (e.mode & 1) !== 0; T !== null; ) {
      var l = T,
        i = l.child;
      if (l.tag === 22 && r) {
        var o = l.memoizedState !== null || jl;
        if (!o) {
          var s = l.alternate,
            a = (s !== null && s.memoizedState !== null) || Be;
          s = jl;
          var v = Be;
          if (((jl = o), (Be = a) && !v))
            for (T = l; T !== null; )
              ((o = T),
                (a = o.child),
                o.tag === 22 && o.memoizedState !== null
                  ? fa(l)
                  : a !== null
                    ? ((a.return = o), (T = a))
                    : fa(l));
          for (; i !== null; ) ((T = i), sa(i), (i = i.sibling));
          ((T = l), (jl = s), (Be = v));
        }
        aa(e);
      } else
        (l.subtreeFlags & 8772) !== 0 && i !== null
          ? ((i.return = l), (T = i))
          : aa(e);
    }
  }
  function aa(e) {
    for (; T !== null; ) {
      var t = T;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                Be || Pl(5, t);
                break;
              case 1:
                var r = t.stateNode;
                if (t.flags & 4 && !Be)
                  if (n === null) r.componentDidMount();
                  else {
                    var l =
                      t.elementType === t.type
                        ? n.memoizedProps
                        : kt(t.type, n.memoizedProps);
                    r.componentDidUpdate(
                      l,
                      n.memoizedState,
                      r.__reactInternalSnapshotBeforeUpdate,
                    );
                  }
                var i = t.updateQueue;
                i !== null && cs(t, i, r);
                break;
              case 3:
                var o = t.updateQueue;
                if (o !== null) {
                  if (((n = null), t.child !== null))
                    switch (t.child.tag) {
                      case 5:
                        n = t.child.stateNode;
                        break;
                      case 1:
                        n = t.child.stateNode;
                    }
                  cs(t, o, n);
                }
                break;
              case 5:
                var s = t.stateNode;
                if (n === null && t.flags & 4) {
                  n = s;
                  var a = t.memoizedProps;
                  switch (t.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      a.autoFocus && n.focus();
                      break;
                    case "img":
                      a.src && (n.src = a.src);
                  }
                }
                break;
              case 6:
                break;
              case 4:
                break;
              case 12:
                break;
              case 13:
                if (t.memoizedState === null) {
                  var v = t.alternate;
                  if (v !== null) {
                    var w = v.memoizedState;
                    if (w !== null) {
                      var S = w.dehydrated;
                      S !== null && ur(S);
                    }
                  }
                }
                break;
              case 19:
              case 17:
              case 21:
              case 22:
              case 23:
              case 25:
                break;
              default:
                throw Error(y(163));
            }
          Be || (t.flags & 512 && vo(t));
        } catch (g) {
          ve(t, t.return, g);
        }
      }
      if (t === e) {
        T = null;
        break;
      }
      if (((n = t.sibling), n !== null)) {
        ((n.return = t.return), (T = n));
        break;
      }
      T = t.return;
    }
  }
  function ca(e) {
    for (; T !== null; ) {
      var t = T;
      if (t === e) {
        T = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        ((n.return = t.return), (T = n));
        break;
      }
      T = t.return;
    }
  }
  function fa(e) {
    for (; T !== null; ) {
      var t = T;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Pl(4, t);
            } catch (a) {
              ve(t, n, a);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (a) {
                ve(t, l, a);
              }
            }
            var i = t.return;
            try {
              vo(t);
            } catch (a) {
              ve(t, i, a);
            }
            break;
          case 5:
            var o = t.return;
            try {
              vo(t);
            } catch (a) {
              ve(t, o, a);
            }
        }
      } catch (a) {
        ve(t, t.return, a);
      }
      if (t === e) {
        T = null;
        break;
      }
      var s = t.sibling;
      if (s !== null) {
        ((s.return = t.return), (T = s));
        break;
      }
      T = t.return;
    }
  }
  var vf = Math.ceil,
    Ml = te.ReactCurrentDispatcher,
    wo = te.ReactCurrentOwner,
    mt = te.ReactCurrentBatchConfig,
    G = 0,
    je = null,
    xe = null,
    Oe = 0,
    ot = 0,
    $n = Zt(0),
    Ne = 0,
    Tr = null,
    yn = 0,
    Tl = 0,
    So = 0,
    Rr = null,
    be = null,
    ko = 0,
    Qn = 1 / 0,
    Bt = null,
    Rl = !1,
    xo = null,
    nn = null,
    Ll = !1,
    rn = null,
    zl = 0,
    Lr = 0,
    Eo = null,
    Ol = -1,
    Il = 0;
  function Qe() {
    return (G & 6) !== 0 ? we() : Ol !== -1 ? Ol : (Ol = we());
  }
  function ln(e) {
    return (e.mode & 1) === 0
      ? 1
      : (G & 2) !== 0 && Oe !== 0
        ? Oe & -Oe
        : qc.transition !== null
          ? (Il === 0 && (Il = lu()), Il)
          : ((e = re),
            e !== 0 ||
              ((e = window.event), (e = e === void 0 ? 16 : pu(e.type))),
            e);
  }
  function Ct(e, t, n, r) {
    if (50 < Lr) throw ((Lr = 0), (Eo = null), Error(y(185)));
    (nr(e, n, r),
      ((G & 2) === 0 || e !== je) &&
        (e === je && ((G & 2) === 0 && (Tl |= n), Ne === 4 && on(e, Oe)),
        et(e, r),
        n === 1 &&
          G === 0 &&
          (t.mode & 1) === 0 &&
          ((Qn = we() + 500), al && qt())));
  }
  function et(e, t) {
    var n = e.callbackNode;
    qa(e, t);
    var r = $r(e, e === je ? Oe : 0);
    if (r === 0)
      (n !== null && tu(n), (e.callbackNode = null), (e.callbackPriority = 0));
    else if (((t = r & -r), e.callbackPriority !== t)) {
      if ((n != null && tu(n), t === 1))
        (e.tag === 0 ? Jc(pa.bind(null, e)) : qu(pa.bind(null, e)),
          Kc(function () {
            (G & 6) === 0 && qt();
          }),
          (n = null));
      else {
        switch (iu(r)) {
          case 1:
            n = ti;
            break;
          case 4:
            n = nu;
            break;
          case 16:
            n = Br;
            break;
          case 536870912:
            n = ru;
            break;
          default:
            n = Br;
        }
        n = ka(n, da.bind(null, e));
      }
      ((e.callbackPriority = t), (e.callbackNode = n));
    }
  }
  function da(e, t) {
    if (((Ol = -1), (Il = 0), (G & 6) !== 0)) throw Error(y(327));
    var n = e.callbackNode;
    if (Yn() && e.callbackNode !== n) return null;
    var r = $r(e, e === je ? Oe : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Fl(e, r);
    else {
      t = r;
      var l = G;
      G |= 2;
      var i = ma();
      (je !== e || Oe !== t) && ((Bt = null), (Qn = we() + 500), wn(e, t));
      do
        try {
          wf();
          break;
        } catch (s) {
          ha(e, s);
        }
      while (!0);
      (Bi(),
        (Ml.current = i),
        (G = l),
        xe !== null ? (t = 0) : ((je = null), (Oe = 0), (t = Ne)));
    }
    if (t !== 0) {
      if (
        (t === 2 && ((l = ni(e)), l !== 0 && ((r = l), (t = Co(e, l)))),
        t === 1)
      )
        throw ((n = Tr), wn(e, 0), on(e, r), et(e, we()), n);
      if (t === 6) on(e, r);
      else {
        if (
          ((l = e.current.alternate),
          (r & 30) === 0 &&
            !yf(l) &&
            ((t = Fl(e, r)),
            t === 2 && ((i = ni(e)), i !== 0 && ((r = i), (t = Co(e, i)))),
            t === 1))
        )
          throw ((n = Tr), wn(e, 0), on(e, r), et(e, we()), n);
        switch (((e.finishedWork = l), (e.finishedLanes = r), t)) {
          case 0:
          case 1:
            throw Error(y(345));
          case 2:
            Sn(e, be, Bt);
            break;
          case 3:
            if (
              (on(e, r),
              (r & 130023424) === r && ((t = ko + 500 - we()), 10 < t))
            ) {
              if ($r(e, 0) !== 0) break;
              if (((l = e.suspendedLanes), (l & r) !== r)) {
                (Qe(), (e.pingedLanes |= e.suspendedLanes & l));
                break;
              }
              e.timeoutHandle = Mi(Sn.bind(null, e, be, Bt), t);
              break;
            }
            Sn(e, be, Bt);
            break;
          case 4:
            if ((on(e, r), (r & 4194240) === r)) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var o = 31 - gt(r);
              ((i = 1 << o), (o = t[o]), o > l && (l = o), (r &= ~i));
            }
            if (
              ((r = l),
              (r = we() - r),
              (r =
                (120 > r
                  ? 120
                  : 480 > r
                    ? 480
                    : 1080 > r
                      ? 1080
                      : 1920 > r
                        ? 1920
                        : 3e3 > r
                          ? 3e3
                          : 4320 > r
                            ? 4320
                            : 1960 * vf(r / 1960)) - r),
              10 < r)
            ) {
              e.timeoutHandle = Mi(Sn.bind(null, e, be, Bt), r);
              break;
            }
            Sn(e, be, Bt);
            break;
          case 5:
            Sn(e, be, Bt);
            break;
          default:
            throw Error(y(329));
        }
      }
    }
    return (et(e, we()), e.callbackNode === n ? da.bind(null, e) : null);
  }
  function Co(e, t) {
    var n = Rr;
    return (
      e.current.memoizedState.isDehydrated && (wn(e, t).flags |= 256),
      (e = Fl(e, t)),
      e !== 2 && ((t = be), (be = n), t !== null && No(t)),
      e
    );
  }
  function No(e) {
    be === null ? (be = e) : be.push.apply(be, e);
  }
  function yf(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && ((n = n.stores), n !== null))
          for (var r = 0; r < n.length; r++) {
            var l = n[r],
              i = l.getSnapshot;
            l = l.value;
            try {
              if (!wt(i(), l)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
        ((n.return = t), (t = n));
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function on(e, t) {
    for (
      t &= ~So,
        t &= ~Tl,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes;
      0 < t;
    ) {
      var n = 31 - gt(t),
        r = 1 << n;
      ((e[n] = -1), (t &= ~r));
    }
  }
  function pa(e) {
    if ((G & 6) !== 0) throw Error(y(327));
    Yn();
    var t = $r(e, 0);
    if ((t & 1) === 0) return (et(e, we()), null);
    var n = Fl(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = ni(e);
      r !== 0 && ((t = r), (n = Co(e, r)));
    }
    if (n === 1) throw ((n = Tr), wn(e, 0), on(e, t), et(e, we()), n);
    if (n === 6) throw Error(y(345));
    return (
      (e.finishedWork = e.current.alternate),
      (e.finishedLanes = t),
      Sn(e, be, Bt),
      et(e, we()),
      null
    );
  }
  function _o(e, t) {
    var n = G;
    G |= 1;
    try {
      return e(t);
    } finally {
      ((G = n), G === 0 && ((Qn = we() + 500), al && qt()));
    }
  }
  function gn(e) {
    rn !== null && rn.tag === 0 && (G & 6) === 0 && Yn();
    var t = G;
    G |= 1;
    var n = mt.transition,
      r = re;
    try {
      if (((mt.transition = null), (re = 1), e)) return e();
    } finally {
      ((re = r), (mt.transition = n), (G = t), (G & 6) === 0 && qt());
    }
  }
  function jo() {
    ((ot = $n.current), se($n));
  }
  function wn(e, t) {
    ((e.finishedWork = null), (e.finishedLanes = 0));
    var n = e.timeoutHandle;
    if ((n !== -1 && ((e.timeoutHandle = -1), Yc(n)), xe !== null))
      for (n = xe.return; n !== null; ) {
        var r = n;
        switch ((Ii(r), r.tag)) {
          case 1:
            ((r = r.type.childContextTypes), r != null && ul());
            break;
          case 3:
            (Vn(), se(Ze), se(De), Xi());
            break;
          case 5:
            Yi(r);
            break;
          case 4:
            Vn();
            break;
          case 13:
            se(pe);
            break;
          case 19:
            se(pe);
            break;
          case 10:
            Vi(r.type._context);
            break;
          case 22:
          case 23:
            jo();
        }
        n = n.return;
      }
    if (
      ((je = e),
      (xe = e = un(e.current, null)),
      (Oe = ot = t),
      (Ne = 0),
      (Tr = null),
      (So = Tl = yn = 0),
      (be = Rr = null),
      hn !== null)
    ) {
      for (t = 0; t < hn.length; t++)
        if (((n = hn[t]), (r = n.interleaved), r !== null)) {
          n.interleaved = null;
          var l = r.next,
            i = n.pending;
          if (i !== null) {
            var o = i.next;
            ((i.next = l), (r.next = o));
          }
          n.pending = r;
        }
      hn = null;
    }
    return e;
  }
  function ha(e, t) {
    do {
      var n = xe;
      try {
        if ((Bi(), (wl.current = El), Sl)) {
          for (var r = he.memoizedState; r !== null; ) {
            var l = r.queue;
            (l !== null && (l.pending = null), (r = r.next));
          }
          Sl = !1;
        }
        if (
          ((vn = 0),
          (_e = Ce = he = null),
          (Cr = !1),
          (Nr = 0),
          (wo.current = null),
          n === null || n.return === null)
        ) {
          ((Ne = 1), (Tr = t), (xe = null));
          break;
        }
        e: {
          var i = e,
            o = n.return,
            s = n,
            a = t;
          if (
            ((t = Oe),
            (s.flags |= 32768),
            a !== null && typeof a == "object" && typeof a.then == "function")
          ) {
            var v = a,
              w = s,
              S = w.tag;
            if ((w.mode & 1) === 0 && (S === 0 || S === 11 || S === 15)) {
              var g = w.alternate;
              g
                ? ((w.updateQueue = g.updateQueue),
                  (w.memoizedState = g.memoizedState),
                  (w.lanes = g.lanes))
                : ((w.updateQueue = null), (w.memoizedState = null));
            }
            var j = As(o);
            if (j !== null) {
              ((j.flags &= -257),
                Bs(j, o, s, i, t),
                j.mode & 1 && Us(i, v, t),
                (t = j),
                (a = v));
              var L = t.updateQueue;
              if (L === null) {
                var z = new Set();
                (z.add(a), (t.updateQueue = z));
              } else L.add(a);
              break e;
            } else {
              if ((t & 1) === 0) {
                (Us(i, v, t), Po());
                break e;
              }
              a = Error(y(426));
            }
          } else if (ce && s.mode & 1) {
            var Se = As(o);
            if (Se !== null) {
              ((Se.flags & 65536) === 0 && (Se.flags |= 256),
                Bs(Se, o, s, i, t),
                Ui(Wn(a, s)));
              break e;
            }
          }
          ((i = a = Wn(a, s)),
            Ne !== 4 && (Ne = 2),
            Rr === null ? (Rr = [i]) : Rr.push(i),
            (i = o));
          do {
            switch (i.tag) {
              case 3:
                ((i.flags |= 65536), (t &= -t), (i.lanes |= t));
                var d = Fs(i, a, t);
                as(i, d);
                break e;
              case 1:
                s = a;
                var f = i.type,
                  h = i.stateNode;
                if (
                  (i.flags & 128) === 0 &&
                  (typeof f.getDerivedStateFromError == "function" ||
                    (h !== null &&
                      typeof h.componentDidCatch == "function" &&
                      (nn === null || !nn.has(h))))
                ) {
                  ((i.flags |= 65536), (t &= -t), (i.lanes |= t));
                  var k = Ds(i, s, t);
                  as(i, k);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        ya(n);
      } catch (O) {
        ((t = O), xe === n && n !== null && (xe = n = n.return));
        continue;
      }
      break;
    } while (!0);
  }
  function ma() {
    var e = Ml.current;
    return ((Ml.current = El), e === null ? El : e);
  }
  function Po() {
    ((Ne === 0 || Ne === 3 || Ne === 2) && (Ne = 4),
      je === null ||
        ((yn & 268435455) === 0 && (Tl & 268435455) === 0) ||
        on(je, Oe));
  }
  function Fl(e, t) {
    var n = G;
    G |= 2;
    var r = ma();
    (je !== e || Oe !== t) && ((Bt = null), wn(e, t));
    do
      try {
        gf();
        break;
      } catch (l) {
        ha(e, l);
      }
    while (!0);
    if ((Bi(), (G = n), (Ml.current = r), xe !== null)) throw Error(y(261));
    return ((je = null), (Oe = 0), Ne);
  }
  function gf() {
    for (; xe !== null; ) va(xe);
  }
  function wf() {
    for (; xe !== null && !Ha(); ) va(xe);
  }
  function va(e) {
    var t = Sa(e.alternate, e, ot);
    ((e.memoizedProps = e.pendingProps),
      t === null ? ya(e) : (xe = t),
      (wo.current = null));
  }
  function ya(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (((e = t.return), (t.flags & 32768) === 0)) {
        if (((n = ff(n, t, ot)), n !== null)) {
          xe = n;
          return;
        }
      } else {
        if (((n = df(n, t)), n !== null)) {
          ((n.flags &= 32767), (xe = n));
          return;
        }
        if (e !== null)
          ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
        else {
          ((Ne = 6), (xe = null));
          return;
        }
      }
      if (((t = t.sibling), t !== null)) {
        xe = t;
        return;
      }
      xe = t = e;
    } while (t !== null);
    Ne === 0 && (Ne = 5);
  }
  function Sn(e, t, n) {
    var r = re,
      l = mt.transition;
    try {
      ((mt.transition = null), (re = 1), Sf(e, t, n, r));
    } finally {
      ((mt.transition = l), (re = r));
    }
    return null;
  }
  function Sf(e, t, n, r) {
    do Yn();
    while (rn !== null);
    if ((G & 6) !== 0) throw Error(y(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
      throw Error(y(177));
    ((e.callbackNode = null), (e.callbackPriority = 0));
    var i = n.lanes | n.childLanes;
    if (
      (ba(e, i),
      e === je && ((xe = je = null), (Oe = 0)),
      ((n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0) ||
        Ll ||
        ((Ll = !0),
        ka(Br, function () {
          return (Yn(), null);
        })),
      (i = (n.flags & 15990) !== 0),
      (n.subtreeFlags & 15990) !== 0 || i)
    ) {
      ((i = mt.transition), (mt.transition = null));
      var o = re;
      re = 1;
      var s = G;
      ((G |= 4),
        (wo.current = null),
        hf(e, n),
        ua(n, e),
        Ac(ji),
        (Kr = !!_i),
        (ji = _i = null),
        (e.current = n),
        mf(n),
        $a(),
        (G = s),
        (re = o),
        (mt.transition = i));
    } else e.current = n;
    if (
      (Ll && ((Ll = !1), (rn = e), (zl = l)),
      (i = e.pendingLanes),
      i === 0 && (nn = null),
      Ka(n.stateNode),
      et(e, we()),
      t !== null)
    )
      for (r = e.onRecoverableError, n = 0; n < t.length; n++)
        ((l = t[n]), r(l.value, { componentStack: l.stack, digest: l.digest }));
    if (Rl) throw ((Rl = !1), (e = xo), (xo = null), e);
    return (
      (zl & 1) !== 0 && e.tag !== 0 && Yn(),
      (i = e.pendingLanes),
      (i & 1) !== 0 ? (e === Eo ? Lr++ : ((Lr = 0), (Eo = e))) : (Lr = 0),
      qt(),
      null
    );
  }
  function Yn() {
    if (rn !== null) {
      var e = iu(zl),
        t = mt.transition,
        n = re;
      try {
        if (((mt.transition = null), (re = 16 > e ? 16 : e), rn === null))
          var r = !1;
        else {
          if (((e = rn), (rn = null), (zl = 0), (G & 6) !== 0))
            throw Error(y(331));
          var l = G;
          for (G |= 4, T = e.current; T !== null; ) {
            var i = T,
              o = i.child;
            if ((T.flags & 16) !== 0) {
              var s = i.deletions;
              if (s !== null) {
                for (var a = 0; a < s.length; a++) {
                  var v = s[a];
                  for (T = v; T !== null; ) {
                    var w = T;
                    switch (w.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Mr(8, w, i);
                    }
                    var S = w.child;
                    if (S !== null) ((S.return = w), (T = S));
                    else
                      for (; T !== null; ) {
                        w = T;
                        var g = w.sibling,
                          j = w.return;
                        if ((na(w), w === v)) {
                          T = null;
                          break;
                        }
                        if (g !== null) {
                          ((g.return = j), (T = g));
                          break;
                        }
                        T = j;
                      }
                  }
                }
                var L = i.alternate;
                if (L !== null) {
                  var z = L.child;
                  if (z !== null) {
                    L.child = null;
                    do {
                      var Se = z.sibling;
                      ((z.sibling = null), (z = Se));
                    } while (z !== null);
                  }
                }
                T = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && o !== null)
              ((o.return = i), (T = o));
            else
              e: for (; T !== null; ) {
                if (((i = T), (i.flags & 2048) !== 0))
                  switch (i.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Mr(9, i, i.return);
                  }
                var d = i.sibling;
                if (d !== null) {
                  ((d.return = i.return), (T = d));
                  break e;
                }
                T = i.return;
              }
          }
          var f = e.current;
          for (T = f; T !== null; ) {
            o = T;
            var h = o.child;
            if ((o.subtreeFlags & 2064) !== 0 && h !== null)
              ((h.return = o), (T = h));
            else
              e: for (o = f; T !== null; ) {
                if (((s = T), (s.flags & 2048) !== 0))
                  try {
                    switch (s.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Pl(9, s);
                    }
                  } catch (O) {
                    ve(s, s.return, O);
                  }
                if (s === o) {
                  T = null;
                  break e;
                }
                var k = s.sibling;
                if (k !== null) {
                  ((k.return = s.return), (T = k));
                  break e;
                }
                T = s.return;
              }
          }
          if (
            ((G = l), qt(), Nt && typeof Nt.onPostCommitFiberRoot == "function")
          )
            try {
              Nt.onPostCommitFiberRoot(Vr, e);
            } catch {}
          r = !0;
        }
        return r;
      } finally {
        ((re = n), (mt.transition = t));
      }
    }
    return !1;
  }
  function ga(e, t, n) {
    ((t = Wn(n, t)),
      (t = Fs(e, t, 1)),
      (e = en(e, t, 1)),
      (t = Qe()),
      e !== null && (nr(e, 1, t), et(e, t)));
  }
  function ve(e, t, n) {
    if (e.tag === 3) ga(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          ga(t, e, n);
          break;
        } else if (t.tag === 1) {
          var r = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof r.componentDidCatch == "function" &&
              (nn === null || !nn.has(r)))
          ) {
            ((e = Wn(n, e)),
              (e = Ds(t, e, 1)),
              (t = en(t, e, 1)),
              (e = Qe()),
              t !== null && (nr(t, 1, e), et(t, e)));
            break;
          }
        }
        t = t.return;
      }
  }
  function kf(e, t, n) {
    var r = e.pingCache;
    (r !== null && r.delete(t),
      (t = Qe()),
      (e.pingedLanes |= e.suspendedLanes & n),
      je === e &&
        (Oe & n) === n &&
        (Ne === 4 || (Ne === 3 && (Oe & 130023424) === Oe && 500 > we() - ko)
          ? wn(e, 0)
          : (So |= n)),
      et(e, t));
  }
  function wa(e, t) {
    t === 0 &&
      ((e.mode & 1) === 0
        ? (t = 1)
        : ((t = Hr), (Hr <<= 1), (Hr & 130023424) === 0 && (Hr = 4194304)));
    var n = Qe();
    ((e = Dt(e, t)), e !== null && (nr(e, t, n), et(e, n)));
  }
  function xf(e) {
    var t = e.memoizedState,
      n = 0;
    (t !== null && (n = t.retryLane), wa(e, n));
  }
  function Ef(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode,
          l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(y(314));
    }
    (r !== null && r.delete(t), wa(e, n));
  }
  var Sa;
  Sa = function (e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps || Ze.current) qe = !0;
      else {
        if ((e.lanes & n) === 0 && (t.flags & 128) === 0)
          return ((qe = !1), cf(e, t, n));
        qe = (e.flags & 131072) !== 0;
      }
    else ((qe = !1), ce && (t.flags & 1048576) !== 0 && bu(t, fl, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 2:
        var r = t.type;
        (_l(e, t), (e = t.pendingProps));
        var l = On(t, De.current);
        (Bn(t, n), (l = Ji(null, t, r, e, l, n)));
        var i = qi();
        return (
          (t.flags |= 1),
          typeof l == "object" &&
          l !== null &&
          typeof l.render == "function" &&
          l.$$typeof === void 0
            ? ((t.tag = 1),
              (t.memoizedState = null),
              (t.updateQueue = null),
              Je(r) ? ((i = !0), sl(t)) : (i = !1),
              (t.memoizedState =
                l.state !== null && l.state !== void 0 ? l.state : null),
              $i(t),
              (l.updater = Cl),
              (t.stateNode = l),
              (l._reactInternals = t),
              lo(t, r, e, n),
              (t = so(null, t, r, !0, i, n)))
            : ((t.tag = 0), ce && i && Oi(t), $e(null, t, l, n), (t = t.child)),
          t
        );
      case 16:
        r = t.elementType;
        e: {
          switch (
            (_l(e, t),
            (e = t.pendingProps),
            (l = r._init),
            (r = l(r._payload)),
            (t.type = r),
            (l = t.tag = Nf(r)),
            (e = kt(r, e)),
            l)
          ) {
            case 0:
              t = uo(null, t, r, e, n);
              break e;
            case 1:
              t = Ys(null, t, r, e, n);
              break e;
            case 11:
              t = Vs(null, t, r, e, n);
              break e;
            case 14:
              t = Ws(null, t, r, kt(r.type, e), n);
              break e;
          }
          throw Error(y(306, r, ""));
        }
        return t;
      case 0:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : kt(r, l)),
          uo(e, t, r, l, n)
        );
      case 1:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : kt(r, l)),
          Ys(e, t, r, l, n)
        );
      case 3:
        e: {
          if ((Ks(t), e === null)) throw Error(y(387));
          ((r = t.pendingProps),
            (i = t.memoizedState),
            (l = i.element),
            ss(e, t),
            yl(t, r, null, n));
          var o = t.memoizedState;
          if (((r = o.element), i.isDehydrated))
            if (
              ((i = {
                element: r,
                isDehydrated: !1,
                cache: o.cache,
                pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
                transitions: o.transitions,
              }),
              (t.updateQueue.baseState = i),
              (t.memoizedState = i),
              t.flags & 256)
            ) {
              ((l = Wn(Error(y(423)), t)), (t = Xs(e, t, r, n, l)));
              break e;
            } else if (r !== l) {
              ((l = Wn(Error(y(424)), t)), (t = Xs(e, t, r, n, l)));
              break e;
            } else
              for (
                it = Gt(t.stateNode.containerInfo.firstChild),
                  lt = t,
                  ce = !0,
                  St = null,
                  n = os(t, null, r, n),
                  t.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
          else {
            if ((Dn(), r === l)) {
              t = At(e, t, n);
              break e;
            }
            $e(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return (
          fs(t),
          e === null && Di(t),
          (r = t.type),
          (l = t.pendingProps),
          (i = e !== null ? e.memoizedProps : null),
          (o = l.children),
          Pi(r, l) ? (o = null) : i !== null && Pi(r, i) && (t.flags |= 32),
          Qs(e, t),
          $e(e, t, o, n),
          t.child
        );
      case 6:
        return (e === null && Di(t), null);
      case 13:
        return Gs(e, t, n);
      case 4:
        return (
          Qi(t, t.stateNode.containerInfo),
          (r = t.pendingProps),
          e === null ? (t.child = Un(t, null, r, n)) : $e(e, t, r, n),
          t.child
        );
      case 11:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : kt(r, l)),
          Vs(e, t, r, l, n)
        );
      case 7:
        return ($e(e, t, t.pendingProps, n), t.child);
      case 8:
        return ($e(e, t, t.pendingProps.children, n), t.child);
      case 12:
        return ($e(e, t, t.pendingProps.children, n), t.child);
      case 10:
        e: {
          if (
            ((r = t.type._context),
            (l = t.pendingProps),
            (i = t.memoizedProps),
            (o = l.value),
            ie(hl, r._currentValue),
            (r._currentValue = o),
            i !== null)
          )
            if (wt(i.value, o)) {
              if (i.children === l.children && !Ze.current) {
                t = At(e, t, n);
                break e;
              }
            } else
              for (i = t.child, i !== null && (i.return = t); i !== null; ) {
                var s = i.dependencies;
                if (s !== null) {
                  o = i.child;
                  for (var a = s.firstContext; a !== null; ) {
                    if (a.context === r) {
                      if (i.tag === 1) {
                        ((a = Ut(-1, n & -n)), (a.tag = 2));
                        var v = i.updateQueue;
                        if (v !== null) {
                          v = v.shared;
                          var w = v.pending;
                          (w === null
                            ? (a.next = a)
                            : ((a.next = w.next), (w.next = a)),
                            (v.pending = a));
                        }
                      }
                      ((i.lanes |= n),
                        (a = i.alternate),
                        a !== null && (a.lanes |= n),
                        Wi(i.return, n, t),
                        (s.lanes |= n));
                      break;
                    }
                    a = a.next;
                  }
                } else if (i.tag === 10) o = i.type === t.type ? null : i.child;
                else if (i.tag === 18) {
                  if (((o = i.return), o === null)) throw Error(y(341));
                  ((o.lanes |= n),
                    (s = o.alternate),
                    s !== null && (s.lanes |= n),
                    Wi(o, n, t),
                    (o = i.sibling));
                } else o = i.child;
                if (o !== null) o.return = i;
                else
                  for (o = i; o !== null; ) {
                    if (o === t) {
                      o = null;
                      break;
                    }
                    if (((i = o.sibling), i !== null)) {
                      ((i.return = o.return), (o = i));
                      break;
                    }
                    o = o.return;
                  }
                i = o;
              }
          ($e(e, t, l.children, n), (t = t.child));
        }
        return t;
      case 9:
        return (
          (l = t.type),
          (r = t.pendingProps.children),
          Bn(t, n),
          (l = pt(l)),
          (r = r(l)),
          (t.flags |= 1),
          $e(e, t, r, n),
          t.child
        );
      case 14:
        return (
          (r = t.type),
          (l = kt(r, t.pendingProps)),
          (l = kt(r.type, l)),
          Ws(e, t, r, l, n)
        );
      case 15:
        return Hs(e, t, t.type, t.pendingProps, n);
      case 17:
        return (
          (r = t.type),
          (l = t.pendingProps),
          (l = t.elementType === r ? l : kt(r, l)),
          _l(e, t),
          (t.tag = 1),
          Je(r) ? ((e = !0), sl(t)) : (e = !1),
          Bn(t, n),
          Os(t, r, l),
          lo(t, r, l, n),
          so(null, t, r, !0, e, n)
        );
      case 19:
        return Js(e, t, n);
      case 22:
        return $s(e, t, n);
    }
    throw Error(y(156, t.tag));
  };
  function ka(e, t) {
    return eu(e, t);
  }
  function Cf(e, t, n, r) {
    ((this.tag = e),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = r),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function vt(e, t, n, r) {
    return new Cf(e, t, n, r);
  }
  function Mo(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function Nf(e) {
    if (typeof e == "function") return Mo(e) ? 1 : 0;
    if (e != null) {
      if (((e = e.$$typeof), e === at)) return 11;
      if (e === Xe) return 14;
    }
    return 2;
  }
  function un(e, t) {
    var n = e.alternate;
    return (
      n === null
        ? ((n = vt(e.tag, t, e.key, e.mode)),
          (n.elementType = e.elementType),
          (n.type = e.type),
          (n.stateNode = e.stateNode),
          (n.alternate = e),
          (e.alternate = n))
        : ((n.pendingProps = t),
          (n.type = e.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = e.flags & 14680064),
      (n.childLanes = e.childLanes),
      (n.lanes = e.lanes),
      (n.child = e.child),
      (n.memoizedProps = e.memoizedProps),
      (n.memoizedState = e.memoizedState),
      (n.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (n.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (n.sibling = e.sibling),
      (n.index = e.index),
      (n.ref = e.ref),
      n
    );
  }
  function Dl(e, t, n, r, l, i) {
    var o = 2;
    if (((r = e), typeof e == "function")) Mo(e) && (o = 1);
    else if (typeof e == "string") o = 5;
    else
      e: switch (e) {
        case Ee:
          return kn(n.children, l, i, t);
        case Ie:
          ((o = 8), (l |= 8));
          break;
        case st:
          return (
            (e = vt(12, n, t, l | 2)),
            (e.elementType = st),
            (e.lanes = i),
            e
          );
        case We:
          return (
            (e = vt(13, n, t, l)),
            (e.elementType = We),
            (e.lanes = i),
            e
          );
        case Ke:
          return (
            (e = vt(19, n, t, l)),
            (e.elementType = Ke),
            (e.lanes = i),
            e
          );
        case ae:
          return Ul(n, l, i, t);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Ye:
                o = 10;
                break e;
              case Rt:
                o = 9;
                break e;
              case at:
                o = 11;
                break e;
              case Xe:
                o = 14;
                break e;
              case Re:
                ((o = 16), (r = null));
                break e;
            }
          throw Error(y(130, e == null ? e : typeof e, ""));
      }
    return (
      (t = vt(o, n, t, l)),
      (t.elementType = e),
      (t.type = r),
      (t.lanes = i),
      t
    );
  }
  function kn(e, t, n, r) {
    return ((e = vt(7, e, r, t)), (e.lanes = n), e);
  }
  function Ul(e, t, n, r) {
    return (
      (e = vt(22, e, r, t)),
      (e.elementType = ae),
      (e.lanes = n),
      (e.stateNode = { isHidden: !1 }),
      e
    );
  }
  function To(e, t, n) {
    return ((e = vt(6, e, null, t)), (e.lanes = n), e);
  }
  function Ro(e, t, n) {
    return (
      (t = vt(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = n),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  function _f(e, t, n, r, l) {
    ((this.tag = t),
      (this.containerInfo = e),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = ri(0)),
      (this.expirationTimes = ri(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = ri(0)),
      (this.identifierPrefix = r),
      (this.onRecoverableError = l),
      (this.mutableSourceEagerHydrationData = null));
  }
  function Lo(e, t, n, r, l, i, o, s, a) {
    return (
      (e = new _f(e, t, n, s, a)),
      t === 1 ? ((t = 1), i === !0 && (t |= 8)) : (t = 0),
      (i = vt(3, null, null, t)),
      (e.current = i),
      (i.stateNode = e),
      (i.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      $i(i),
      e
    );
  }
  function jf(e, t, n) {
    var r =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: ke,
      key: r == null ? null : "" + r,
      children: e,
      containerInfo: t,
      implementation: n,
    };
  }
  function xa(e) {
    if (!e) return Jt;
    e = e._reactInternals;
    e: {
      if (an(e) !== e || e.tag !== 1) throw Error(y(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Je(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(y(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Je(n)) return Zu(e, n, t);
    }
    return t;
  }
  function Ea(e, t, n, r, l, i, o, s, a) {
    return (
      (e = Lo(n, r, !0, e, l, i, o, s, a)),
      (e.context = xa(null)),
      (n = e.current),
      (r = Qe()),
      (l = ln(n)),
      (i = Ut(r, l)),
      (i.callback = t ?? null),
      en(n, i, l),
      (e.current.lanes = l),
      nr(e, l, r),
      et(e, r),
      e
    );
  }
  function Al(e, t, n, r) {
    var l = t.current,
      i = Qe(),
      o = ln(l);
    return (
      (n = xa(n)),
      t.context === null ? (t.context = n) : (t.pendingContext = n),
      (t = Ut(i, o)),
      (t.payload = { element: e }),
      (r = r === void 0 ? null : r),
      r !== null && (t.callback = r),
      (e = en(l, t, o)),
      e !== null && (Ct(e, l, o, i), vl(e, l, o)),
      o
    );
  }
  function Bl(e) {
    if (((e = e.current), !e.child)) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Ca(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function zo(e, t) {
    (Ca(e, t), (e = e.alternate) && Ca(e, t));
  }
  function Pf() {
    return null;
  }
  var Na =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          console.error(e);
        };
  function Oo(e) {
    this._internalRoot = e;
  }
  ((Vl.prototype.render = Oo.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(y(409));
      Al(e, t, null, null);
    }),
    (Vl.prototype.unmount = Oo.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (gn(function () {
            Al(null, e, null, null);
          }),
            (t[zt] = null));
        }
      }));
  function Vl(e) {
    this._internalRoot = e;
  }
  Vl.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = su();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Yt.length && t !== 0 && t < Yt[n].priority; n++);
      (Yt.splice(n, 0, e), n === 0 && fu(e));
    }
  };
  function Io(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function Wl(e) {
    return !(
      !e ||
      (e.nodeType !== 1 &&
        e.nodeType !== 9 &&
        e.nodeType !== 11 &&
        (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function _a() {}
  function Mf(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function () {
          var v = Bl(o);
          i.call(v);
        };
      }
      var o = Ea(t, r, e, 0, null, !1, !1, "", _a);
      return (
        (e._reactRootContainer = o),
        (e[zt] = o.current),
        vr(e.nodeType === 8 ? e.parentNode : e),
        gn(),
        o
      );
    }
    for (; (l = e.lastChild); ) e.removeChild(l);
    if (typeof r == "function") {
      var s = r;
      r = function () {
        var v = Bl(a);
        s.call(v);
      };
    }
    var a = Lo(e, 0, !1, null, null, !1, !1, "", _a);
    return (
      (e._reactRootContainer = a),
      (e[zt] = a.current),
      vr(e.nodeType === 8 ? e.parentNode : e),
      gn(function () {
        Al(t, a, n, r);
      }),
      a
    );
  }
  function Hl(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var o = i;
      if (typeof l == "function") {
        var s = l;
        l = function () {
          var a = Bl(o);
          s.call(a);
        };
      }
      Al(t, o, e, l);
    } else o = Mf(n, t, e, l, r);
    return Bl(o);
  }
  ((ou = function (e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = tr(t.pendingLanes);
          n !== 0 &&
            (li(t, n | 1),
            et(t, we()),
            (G & 6) === 0 && ((Qn = we() + 500), qt()));
        }
        break;
      case 13:
        (gn(function () {
          var r = Dt(e, 1);
          if (r !== null) {
            var l = Qe();
            Ct(r, e, 1, l);
          }
        }),
          zo(e, 1));
    }
  }),
    (ii = function (e) {
      if (e.tag === 13) {
        var t = Dt(e, 134217728);
        if (t !== null) {
          var n = Qe();
          Ct(t, e, 134217728, n);
        }
        zo(e, 134217728);
      }
    }),
    (uu = function (e) {
      if (e.tag === 13) {
        var t = ln(e),
          n = Dt(e, t);
        if (n !== null) {
          var r = Qe();
          Ct(n, e, t, r);
        }
        zo(e, t);
      }
    }),
    (su = function () {
      return re;
    }),
    (au = function (e, t) {
      var n = re;
      try {
        return ((re = e), t());
      } finally {
        re = n;
      }
    }),
    (Jl = function (e, t, n) {
      switch (t) {
        case "input":
          if ((He(e, n), (t = n.name), n.type === "radio" && t != null)) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
              ),
                t = 0;
              t < n.length;
              t++
            ) {
              var r = n[t];
              if (r !== e && r.form === e.form) {
                var l = ol(r);
                if (!l) throw Error(y(90));
                (oe(r), He(r, l));
              }
            }
          }
          break;
        case "textarea":
          Xn(e, n);
          break;
        case "select":
          ((t = n.value), t != null && Vt(e, !!n.multiple, t, !1));
      }
    }),
    (Ko = _o),
    (Xo = gn));
  var Tf = { usingClientEntryPoint: !1, Events: [wr, Ln, ol, Qo, Yo, _o] },
    zr = {
      findFiberByHostInstance: cn,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    Rf = {
      bundleType: zr.bundleType,
      version: zr.version,
      rendererPackageName: zr.rendererPackageName,
      rendererConfig: zr.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: te.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (e) {
        return ((e = qo(e)), e === null ? null : e.stateNode);
      },
      findFiberByHostInstance: zr.findFiberByHostInstance || Pf,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var $l = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!$l.isDisabled && $l.supportsFiber)
      try {
        ((Vr = $l.inject(Rf)), (Nt = $l));
      } catch {}
  }
  return (
    (tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Tf),
    (tt.createPortal = function (e, t) {
      var n =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!Io(t)) throw Error(y(200));
      return jf(e, t, null, n);
    }),
    (tt.createRoot = function (e, t) {
      if (!Io(e)) throw Error(y(299));
      var n = !1,
        r = "",
        l = Na;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onRecoverableError !== void 0 && (l = t.onRecoverableError)),
        (t = Lo(e, 1, !1, null, null, n, !1, r, l)),
        (e[zt] = t.current),
        vr(e.nodeType === 8 ? e.parentNode : e),
        new Oo(t)
      );
    }),
    (tt.findDOMNode = function (e) {
      if (e == null) return null;
      if (e.nodeType === 1) return e;
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(y(188))
          : ((e = Object.keys(e).join(",")), Error(y(268, e)));
      return ((e = qo(t)), (e = e === null ? null : e.stateNode), e);
    }),
    (tt.flushSync = function (e) {
      return gn(e);
    }),
    (tt.hydrate = function (e, t, n) {
      if (!Wl(t)) throw Error(y(200));
      return Hl(null, e, t, !0, n);
    }),
    (tt.hydrateRoot = function (e, t, n) {
      if (!Io(e)) throw Error(y(405));
      var r = (n != null && n.hydratedSources) || null,
        l = !1,
        i = "",
        o = Na;
      if (
        (n != null &&
          (n.unstable_strictMode === !0 && (l = !0),
          n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
          n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
        (t = Ea(t, null, e, 1, n ?? null, l, !1, i, o)),
        (e[zt] = t.current),
        vr(e),
        r)
      )
        for (e = 0; e < r.length; e++)
          ((n = r[e]),
            (l = n._getVersion),
            (l = l(n._source)),
            t.mutableSourceEagerHydrationData == null
              ? (t.mutableSourceEagerHydrationData = [n, l])
              : t.mutableSourceEagerHydrationData.push(n, l));
      return new Vl(t);
    }),
    (tt.render = function (e, t, n) {
      if (!Wl(t)) throw Error(y(200));
      return Hl(null, e, t, !1, n);
    }),
    (tt.unmountComponentAtNode = function (e) {
      if (!Wl(e)) throw Error(y(40));
      return e._reactRootContainer
        ? (gn(function () {
            Hl(null, null, e, !1, function () {
              ((e._reactRootContainer = null), (e[zt] = null));
            });
          }),
          !0)
        : !1;
    }),
    (tt.unstable_batchedUpdates = _o),
    (tt.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
      if (!Wl(n)) throw Error(y(200));
      if (e == null || e._reactInternals === void 0) throw Error(y(38));
      return Hl(e, t, n, !1, r);
    }),
    (tt.version = "18.3.1-next-f1338f8080-20240426"),
    tt
  );
}
var Oa;
function Bf() {
  if (Oa) return Uo.exports;
  Oa = 1;
  function R() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(R);
      } catch (I) {
        console.error(I);
      }
  }
  return (R(), (Uo.exports = Af()), Uo.exports);
}
var Ia;
function Vf() {
  if (Ia) return Ql;
  Ia = 1;
  var R = Bf();
  return ((Ql.createRoot = R.createRoot), (Ql.hydrateRoot = R.hydrateRoot), Ql);
}
var Wf = Vf();
const Hf = Fa(Wf);
var Wo = {};
(function R(I, y, ye, W) {
  var X = !!(
      I.Worker &&
      I.Blob &&
      I.Promise &&
      I.OffscreenCanvas &&
      I.OffscreenCanvasRenderingContext2D &&
      I.HTMLCanvasElement &&
      I.HTMLCanvasElement.prototype.transferControlToOffscreen &&
      I.URL &&
      I.URL.createObjectURL
    ),
    fe = typeof Path2D == "function" && typeof DOMMatrix == "function",
    de = (function () {
      if (!I.OffscreenCanvas) return !1;
      try {
        var c = new OffscreenCanvas(1, 1),
          u = c.getContext("2d");
        u.fillRect(0, 0, 1, 1);
        var m = c.transferToImageBitmap();
        u.createPattern(m, "no-repeat");
      } catch {
        return !1;
      }
      return !0;
    })();
  function Z() {}
  function le(c) {
    var u = y.exports.Promise,
      m = u !== void 0 ? u : I.Promise;
    return typeof m == "function" ? new m(c) : (c(Z, Z), null);
  }
  var $ = (function (c, u) {
      return {
        transform: function (m) {
          if (c) return m;
          if (u.has(m)) return u.get(m);
          var x = new OffscreenCanvas(m.width, m.height),
            E = x.getContext("2d");
          return (E.drawImage(m, 0, 0), u.set(m, x), x);
        },
        clear: function () {
          u.clear();
        },
      };
    })(de, new Map()),
    J = (function () {
      var c = Math.floor(16.666666666666668),
        u,
        m,
        x = {},
        E = 0;
      return (
        typeof requestAnimationFrame == "function" &&
        typeof cancelAnimationFrame == "function"
          ? ((u = function (_) {
              var P = Math.random();
              return (
                (x[P] = requestAnimationFrame(function N(M) {
                  E === M || E + c - 1 < M
                    ? ((E = M), delete x[P], _())
                    : (x[P] = requestAnimationFrame(N));
                })),
                P
              );
            }),
            (m = function (_) {
              x[_] && cancelAnimationFrame(x[_]);
            }))
          : ((u = function (_) {
              return setTimeout(_, c);
            }),
            (m = function (_) {
              return clearTimeout(_);
            })),
        { frame: u, cancel: m }
      );
    })(),
    K = (function () {
      var c,
        u,
        m = {};
      function x(E) {
        function _(P, N) {
          E.postMessage({ options: P || {}, callback: N });
        }
        ((E.init = function (N) {
          var M = N.transferControlToOffscreen();
          E.postMessage({ canvas: M }, [M]);
        }),
          (E.fire = function (N, M, A) {
            if (u) return (_(N, null), u);
            var Y = Math.random().toString(36).slice(2);
            return (
              (u = le(function (ne) {
                function oe(me) {
                  me.data.callback === Y &&
                    (delete m[Y],
                    E.removeEventListener("message", oe),
                    (u = null),
                    $.clear(),
                    A(),
                    ne());
                }
                (E.addEventListener("message", oe),
                  _(N, Y),
                  (m[Y] = oe.bind(null, { data: { callback: Y } })));
              })),
              u
            );
          }),
          (E.reset = function () {
            E.postMessage({ reset: !0 });
            for (var N in m) (m[N](), delete m[N]);
          }));
      }
      return function () {
        if (c) return c;
        if (!ye && X) {
          var E = [
            "var CONFETTI, SIZE = {}, module = {};",
            "(" + R.toString() + ")(this, module, true, SIZE);",
            "onmessage = function(msg) {",
            "  if (msg.data.options) {",
            "    CONFETTI(msg.data.options).then(function () {",
            "      if (msg.data.callback) {",
            "        postMessage({ callback: msg.data.callback });",
            "      }",
            "    });",
            "  } else if (msg.data.reset) {",
            "    CONFETTI && CONFETTI.reset();",
            "  } else if (msg.data.resize) {",
            "    SIZE.width = msg.data.resize.width;",
            "    SIZE.height = msg.data.resize.height;",
            "  } else if (msg.data.canvas) {",
            "    SIZE.width = msg.data.canvas.width;",
            "    SIZE.height = msg.data.canvas.height;",
            "    CONFETTI = module.exports.create(msg.data.canvas);",
            "  }",
            "}",
          ].join(`
`);
          try {
            c = new Worker(URL.createObjectURL(new Blob([E])));
          } catch (_) {
            return (
              typeof console < "u" &&
                typeof console.warn == "function" &&
                console.warn("🎊 Could not load worker", _),
              null
            );
          }
          x(c);
        }
        return c;
      };
    })(),
    ge = {
      particleCount: 50,
      angle: 90,
      spread: 45,
      startVelocity: 45,
      decay: 0.9,
      gravity: 1,
      drift: 0,
      ticks: 200,
      x: 0.5,
      y: 0.5,
      shapes: ["square", "circle"],
      zIndex: 100,
      colors: [
        "#26ccff",
        "#a25afd",
        "#ff5e7e",
        "#88ff5a",
        "#fcff42",
        "#ffa62d",
        "#ff36ff",
      ],
      disableForReducedMotion: !1,
      scalar: 1,
    };
  function Me(c, u) {
    return u ? u(c) : c;
  }
  function ee(c) {
    return c != null;
  }
  function B(c, u, m) {
    return Me(c && ee(c[u]) ? c[u] : ge[u], m);
  }
  function nt(c) {
    return c < 0 ? 0 : Math.floor(c);
  }
  function Ve(c, u) {
    return Math.floor(Math.random() * (u - c)) + c;
  }
  function b(c) {
    return parseInt(c, 16);
  }
  function te(c) {
    return c.map(Te);
  }
  function Te(c) {
    var u = String(c).replace(/[^0-9a-f]/gi, "");
    return (
      u.length < 6 && (u = u[0] + u[0] + u[1] + u[1] + u[2] + u[2]),
      {
        r: b(u.substring(0, 2)),
        g: b(u.substring(2, 4)),
        b: b(u.substring(4, 6)),
      }
    );
  }
  function ke(c) {
    var u = B(c, "origin", Object);
    return ((u.x = B(u, "x", Number)), (u.y = B(u, "y", Number)), u);
  }
  function Ee(c) {
    ((c.width = document.documentElement.clientWidth),
      (c.height = document.documentElement.clientHeight));
  }
  function Ie(c) {
    var u = c.getBoundingClientRect();
    ((c.width = u.width), (c.height = u.height));
  }
  function st(c) {
    var u = document.createElement("canvas");
    return (
      (u.style.position = "fixed"),
      (u.style.top = "0px"),
      (u.style.left = "0px"),
      (u.style.pointerEvents = "none"),
      (u.style.zIndex = c),
      u
    );
  }
  function Ye(c, u, m, x, E, _, P, N, M) {
    (c.save(),
      c.translate(u, m),
      c.rotate(_),
      c.scale(x, E),
      c.arc(0, 0, 1, P, N, M),
      c.restore());
  }
  function Rt(c) {
    var u = c.angle * (Math.PI / 180),
      m = c.spread * (Math.PI / 180);
    return {
      x: c.x,
      y: c.y,
      wobble: Math.random() * 10,
      wobbleSpeed: Math.min(0.11, Math.random() * 0.1 + 0.05),
      velocity: c.startVelocity * 0.5 + Math.random() * c.startVelocity,
      angle2D: -u + (0.5 * m - Math.random() * m),
      tiltAngle: (Math.random() * (0.75 - 0.25) + 0.25) * Math.PI,
      color: c.color,
      shape: c.shape,
      tick: 0,
      totalTicks: c.ticks,
      decay: c.decay,
      drift: c.drift,
      random: Math.random() + 2,
      tiltSin: 0,
      tiltCos: 0,
      wobbleX: 0,
      wobbleY: 0,
      gravity: c.gravity * 3,
      ovalScalar: 0.6,
      scalar: c.scalar,
      flat: c.flat,
    };
  }
  function at(c, u) {
    ((u.x += Math.cos(u.angle2D) * u.velocity + u.drift),
      (u.y += Math.sin(u.angle2D) * u.velocity + u.gravity),
      (u.velocity *= u.decay),
      u.flat
        ? ((u.wobble = 0),
          (u.wobbleX = u.x + 10 * u.scalar),
          (u.wobbleY = u.y + 10 * u.scalar),
          (u.tiltSin = 0),
          (u.tiltCos = 0),
          (u.random = 1))
        : ((u.wobble += u.wobbleSpeed),
          (u.wobbleX = u.x + 10 * u.scalar * Math.cos(u.wobble)),
          (u.wobbleY = u.y + 10 * u.scalar * Math.sin(u.wobble)),
          (u.tiltAngle += 0.1),
          (u.tiltSin = Math.sin(u.tiltAngle)),
          (u.tiltCos = Math.cos(u.tiltAngle)),
          (u.random = Math.random() + 2)));
    var m = u.tick++ / u.totalTicks,
      x = u.x + u.random * u.tiltCos,
      E = u.y + u.random * u.tiltSin,
      _ = u.wobbleX + u.random * u.tiltCos,
      P = u.wobbleY + u.random * u.tiltSin;
    if (
      ((c.fillStyle =
        "rgba(" +
        u.color.r +
        ", " +
        u.color.g +
        ", " +
        u.color.b +
        ", " +
        (1 - m) +
        ")"),
      c.beginPath(),
      fe &&
        u.shape.type === "path" &&
        typeof u.shape.path == "string" &&
        Array.isArray(u.shape.matrix))
    )
      c.fill(
        ae(
          u.shape.path,
          u.shape.matrix,
          u.x,
          u.y,
          Math.abs(_ - x) * 0.1,
          Math.abs(P - E) * 0.1,
          (Math.PI / 10) * u.wobble,
        ),
      );
    else if (u.shape.type === "bitmap") {
      var N = (Math.PI / 10) * u.wobble,
        M = Math.abs(_ - x) * 0.1,
        A = Math.abs(P - E) * 0.1,
        Y = u.shape.bitmap.width * u.scalar,
        ne = u.shape.bitmap.height * u.scalar,
        oe = new DOMMatrix([
          Math.cos(N) * M,
          Math.sin(N) * M,
          -Math.sin(N) * A,
          Math.cos(N) * A,
          u.x,
          u.y,
        ]);
      oe.multiplySelf(new DOMMatrix(u.shape.matrix));
      var me = c.createPattern($.transform(u.shape.bitmap), "no-repeat");
      (me.setTransform(oe),
        (c.globalAlpha = 1 - m),
        (c.fillStyle = me),
        c.fillRect(u.x - Y / 2, u.y - ne / 2, Y, ne),
        (c.globalAlpha = 1));
    } else if (u.shape === "circle")
      c.ellipse
        ? c.ellipse(
            u.x,
            u.y,
            Math.abs(_ - x) * u.ovalScalar,
            Math.abs(P - E) * u.ovalScalar,
            (Math.PI / 10) * u.wobble,
            0,
            2 * Math.PI,
          )
        : Ye(
            c,
            u.x,
            u.y,
            Math.abs(_ - x) * u.ovalScalar,
            Math.abs(P - E) * u.ovalScalar,
            (Math.PI / 10) * u.wobble,
            0,
            2 * Math.PI,
          );
    else if (u.shape === "star")
      for (
        var Q = (Math.PI / 2) * 3,
          Le = 4 * u.scalar,
          Ge = 8 * u.scalar,
          He = u.x,
          ct = u.y,
          yt = 5,
          Fe = Math.PI / yt;
        yt--;
      )
        ((He = u.x + Math.cos(Q) * Ge),
          (ct = u.y + Math.sin(Q) * Ge),
          c.lineTo(He, ct),
          (Q += Fe),
          (He = u.x + Math.cos(Q) * Le),
          (ct = u.y + Math.sin(Q) * Le),
          c.lineTo(He, ct),
          (Q += Fe));
    else
      (c.moveTo(Math.floor(u.x), Math.floor(u.y)),
        c.lineTo(Math.floor(u.wobbleX), Math.floor(E)),
        c.lineTo(Math.floor(_), Math.floor(P)),
        c.lineTo(Math.floor(x), Math.floor(u.wobbleY)));
    return (c.closePath(), c.fill(), u.tick < u.totalTicks);
  }
  function We(c, u, m, x, E) {
    var _ = u.slice(),
      P = c.getContext("2d"),
      N,
      M,
      A = le(function (Y) {
        function ne() {
          ((N = M = null),
            P.clearRect(0, 0, x.width, x.height),
            $.clear(),
            E(),
            Y());
        }
        function oe() {
          (ye &&
            !(x.width === W.width && x.height === W.height) &&
            ((x.width = c.width = W.width), (x.height = c.height = W.height)),
            !x.width &&
              !x.height &&
              (m(c), (x.width = c.width), (x.height = c.height)),
            P.clearRect(0, 0, x.width, x.height),
            (_ = _.filter(function (me) {
              return at(P, me);
            })),
            _.length ? (N = J.frame(oe)) : ne());
        }
        ((N = J.frame(oe)), (M = ne));
      });
    return {
      addFettis: function (Y) {
        return ((_ = _.concat(Y)), A);
      },
      canvas: c,
      promise: A,
      reset: function () {
        (N && J.cancel(N), M && M());
      },
    };
  }
  function Ke(c, u) {
    var m = !c,
      x = !!B(u || {}, "resize"),
      E = !1,
      _ = B(u, "disableForReducedMotion", Boolean),
      P = X && !!B(u || {}, "useWorker"),
      N = P ? K() : null,
      M = m ? Ee : Ie,
      A = c && N ? !!c.__confetti_initialized : !1,
      Y =
        typeof matchMedia == "function" &&
        matchMedia("(prefers-reduced-motion)").matches,
      ne;
    function oe(Q, Le, Ge) {
      for (
        var He = B(Q, "particleCount", nt),
          ct = B(Q, "angle", Number),
          yt = B(Q, "spread", Number),
          Fe = B(Q, "startVelocity", Number),
          Vt = B(Q, "decay", Number),
          Kn = B(Q, "gravity", Number),
          Ir = B(Q, "drift", Number),
          Xn = B(Q, "colors", te),
          Fr = B(Q, "ticks", Number),
          Gn = B(Q, "shapes"),
          Zn = B(Q, "scalar"),
          xn = !!B(Q, "flat"),
          Jn = ke(Q),
          Wt = He,
          Lt = [],
          Yl = c.width * Jn.x,
          Dr = c.height * Jn.y;
        Wt--;
      )
        Lt.push(
          Rt({
            x: Yl,
            y: Dr,
            angle: ct,
            spread: yt,
            startVelocity: Fe,
            color: Xn[Wt % Xn.length],
            shape: Gn[Ve(0, Gn.length)],
            ticks: Fr,
            decay: Vt,
            gravity: Kn,
            drift: Ir,
            scalar: Zn,
            flat: xn,
          }),
        );
      return ne ? ne.addFettis(Lt) : ((ne = We(c, Lt, M, Le, Ge)), ne.promise);
    }
    function me(Q) {
      var Le = _ || B(Q, "disableForReducedMotion", Boolean),
        Ge = B(Q, "zIndex", Number);
      if (Le && Y)
        return le(function (Fe) {
          Fe();
        });
      (m && ne
        ? (c = ne.canvas)
        : m && !c && ((c = st(Ge)), document.body.appendChild(c)),
        x && !A && M(c));
      var He = { width: c.width, height: c.height };
      (N && !A && N.init(c), (A = !0), N && (c.__confetti_initialized = !0));
      function ct() {
        if (N) {
          var Fe = {
            getBoundingClientRect: function () {
              if (!m) return c.getBoundingClientRect();
            },
          };
          (M(Fe),
            N.postMessage({ resize: { width: Fe.width, height: Fe.height } }));
          return;
        }
        He.width = He.height = null;
      }
      function yt() {
        ((ne = null),
          x && ((E = !1), I.removeEventListener("resize", ct)),
          m &&
            c &&
            (document.body.contains(c) && document.body.removeChild(c),
            (c = null),
            (A = !1)));
      }
      return (
        x && !E && ((E = !0), I.addEventListener("resize", ct, !1)),
        N ? N.fire(Q, He, yt) : oe(Q, He, yt)
      );
    }
    return (
      (me.reset = function () {
        (N && N.reset(), ne && ne.reset());
      }),
      me
    );
  }
  var Xe;
  function Re() {
    return (Xe || (Xe = Ke(null, { useWorker: !0, resize: !0 })), Xe);
  }
  function ae(c, u, m, x, E, _, P) {
    var N = new Path2D(c),
      M = new Path2D();
    M.addPath(N, new DOMMatrix(u));
    var A = new Path2D();
    return (
      A.addPath(
        M,
        new DOMMatrix([
          Math.cos(P) * E,
          Math.sin(P) * E,
          -Math.sin(P) * _,
          Math.cos(P) * _,
          m,
          x,
        ]),
      ),
      A
    );
  }
  function C(c) {
    if (!fe) throw new Error("path confetti are not supported in this browser");
    var u, m;
    typeof c == "string" ? (u = c) : ((u = c.path), (m = c.matrix));
    var x = new Path2D(u),
      E = document.createElement("canvas"),
      _ = E.getContext("2d");
    if (!m) {
      for (
        var P = 1e3, N = P, M = P, A = 0, Y = 0, ne, oe, me = 0;
        me < P;
        me += 2
      )
        for (var Q = 0; Q < P; Q += 2)
          _.isPointInPath(x, me, Q, "nonzero") &&
            ((N = Math.min(N, me)),
            (M = Math.min(M, Q)),
            (A = Math.max(A, me)),
            (Y = Math.max(Y, Q)));
      ((ne = A - N), (oe = Y - M));
      var Le = 10,
        Ge = Math.min(Le / ne, Le / oe);
      m = [
        Ge,
        0,
        0,
        Ge,
        -Math.round(ne / 2 + N) * Ge,
        -Math.round(oe / 2 + M) * Ge,
      ];
    }
    return { type: "path", path: u, matrix: m };
  }
  function U(c) {
    var u,
      m = 1,
      x = "#000000",
      E =
        '"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';
    typeof c == "string"
      ? (u = c)
      : ((u = c.text),
        (m = "scalar" in c ? c.scalar : m),
        (E = "fontFamily" in c ? c.fontFamily : E),
        (x = "color" in c ? c.color : x));
    var _ = 10 * m,
      P = "" + _ + "px " + E,
      N = new OffscreenCanvas(_, _),
      M = N.getContext("2d");
    M.font = P;
    var A = M.measureText(u),
      Y = Math.ceil(A.actualBoundingBoxRight + A.actualBoundingBoxLeft),
      ne = Math.ceil(A.actualBoundingBoxAscent + A.actualBoundingBoxDescent),
      oe = 2,
      me = A.actualBoundingBoxLeft + oe,
      Q = A.actualBoundingBoxAscent + oe;
    ((Y += oe + oe),
      (ne += oe + oe),
      (N = new OffscreenCanvas(Y, ne)),
      (M = N.getContext("2d")),
      (M.font = P),
      (M.fillStyle = x),
      M.fillText(u, me, Q));
    var Le = 1 / m;
    return {
      type: "bitmap",
      bitmap: N.transferToImageBitmap(),
      matrix: [Le, 0, 0, Le, (-Y * Le) / 2, (-ne * Le) / 2],
    };
  }
  ((y.exports = function () {
    return Re().apply(this, arguments);
  }),
    (y.exports.reset = function () {
      Re().reset();
    }),
    (y.exports.create = Ke),
    (y.exports.shapeFromPath = C),
    (y.exports.shapeFromText = U));
})(
  (function () {
    return typeof window < "u" ? window : typeof self < "u" ? self : this || {};
  })(),
  Wo,
  !1,
);
const $f = Wo.exports;
Wo.exports.create;
const Qf = Array.from({ length: 18 }, (R, I) => ({
  id: I,
  left: `${(I * 37 + 7) % 100}%`,
  delay: `${(I % 7) * -1.8}s`,
  duration: `${12 + (I % 6) * 2}s`,
  size: `${7 + (I % 4) * 2}px`,
}));
function Yf() {
  return p.jsx("div", {
    className: "petal-field",
    "aria-hidden": "true",
    children: Qf.map((R) =>
      p.jsx(
        "span",
        {
          className: "petal",
          style: {
            left: R.left,
            animationDelay: R.delay,
            animationDuration: R.duration,
            width: R.size,
            height: `calc(${R.size} * 1.45)`,
          },
        },
        R.id,
      ),
    ),
  });
}
const ut = [
    {
      id: 1,
      title: "The First Spawn Point",
      subtitle: "Where our story began",
      memory:
        "In a world of strangers, a new player logged in. She was quiet, unsure of her controls. I walked up. 'You look lost. Stay close.' That was the day I cleared the very first floor — her trust.",
      note: "Every great adventure has a beginning. I'm glad ours started there.",
      icon: "✧",
    },
    {
      id: 2,
      title: "The Old Man's Skill",
      subtitle: "A title of honor",
      memory:
        "I discovered a strange power: the voices of the elders. I spoke with the wisdom of a thousand-year-old grandpa, and she laughed — a laugh that dealt more damage than any sword. She's called me 'grandpa' ever since. I consider it a title of honor.",
      note: "Some skills are rare. Making you laugh is one I hope I never lose.",
      icon: "❀",
    },
    {
      id: 3,
      title: "The Singer's Resonance",
      subtitle: "A voice that stayed",
      memory:
        "Her true magic wasn't a sword — it was her voice. In languages I didn't know, she sang, and the world went quiet. I didn't understand the words. I understood everything.",
      note: "Some melodies don't need translation.",
      icon: "♫",
    },
    {
      id: 4,
      title: "The Battle of the Loud One",
      subtitle: "A legendary message",
      memory:
        "A challenger appeared in my voice room — loud, relentless, stealing the room from her. And then, a message in my DM, typed with fire: 'stopppppp.' I've never seen anyone so fierce. It might be the moment I knew she'd always win.",
      note: "That little message still makes me smile.",
      icon: "♡",
    },
    {
      id: 5,
      title: "The Final Level",
      subtitle: "The best part is still ahead",
      memory:
        "Five floors. Eighteen years of you. Every dungeon led here. Happy birthday, Anya — my favorite player in this world. Level 18 unlocked.",
      note: "And this is not the end of the story. It's a brand-new chapter.",
      icon: "✦",
    },
  ],
  Kf = "/audio/sao-theme.mp3";
function Xf() {
  const [R, I] = Tt.useState("welcome"),
    [y, ye] = Tt.useState("idle"),
    [W, X] = Tt.useState(0),
    [fe, de] = Tt.useState(""),
    [Z, le] = Tt.useState(!1),
    [$, J] = Tt.useState(0),
    K = Tt.useRef(null),
    ge = Tt.useRef(null);
  Tt.useEffect(
    () => () => {
      ge.current && URL.revokeObjectURL(ge.current);
    },
    [],
  );
  const Me = async () => {
      (I("music"), ye("loading"), de(""), X(0));
      try {
        const b = await fetch(Kf, { cache: "force-cache" });
        if (!b.ok) throw new Error("No music file was found in public/audio.");
        const te = Number(b.headers.get("content-length")) || 0;
        if (b.body) {
          const Te = b.body.getReader(),
            ke = [];
          let Ee = 0;
          for (;;) {
            const { done: st, value: Ye } = await Te.read();
            if (st) break;
            (ke.push(Ye),
              (Ee += Ye.length),
              te && X(Math.min(99, Math.round((Ee / te) * 100))));
          }
          const Ie = new Blob(ke, {
            type: b.headers.get("content-type") || "audio/mpeg",
          });
          ((ge.current = URL.createObjectURL(Ie)), X(100));
        } else {
          const Te = await b.blob();
          (X(100), (ge.current = URL.createObjectURL(Te)));
        }
        ye("ready");
      } catch {
        (de(
          "The soundtrack isn't installed yet. You can still start the birthday journey without music.",
        ),
          ye("unavailable"));
      }
    },
    ee = async (b) => {
      if (b && ge.current) {
        const te = new Audio(ge.current);
        ((te.loop = !0), (te.volume = 0.45), (K.current = te));
        try {
          (await te.play(), le(!0));
        } catch {
          le(!1);
        }
      }
      (I("memory"), J(0));
    },
    B = () => {
      $ < ut.length - 1
        ? (J((b) => b + 1), window.scrollTo({ top: 0, behavior: "smooth" }))
        : (I("finale"),
          window.scrollTo({ top: 0, behavior: "smooth" }),
          window.setTimeout(() => {
            $f({
              particleCount: 150,
              spread: 95,
              startVelocity: 34,
              origin: { y: 0.62 },
              colors: ["#ff8fcb", "#ffd5e9", "#ffffff", "#b9a3ff"],
            });
          }, 450));
    },
    nt = async () => {
      if (K.current)
        if (K.current.paused)
          try {
            (await K.current.play(), le(!0));
          } catch {
            le(!1);
          }
        else (K.current.pause(), le(!1));
    },
    Ve = () => {
      (K.current && K.current.pause(),
        le(!1),
        J(0),
        I("welcome"),
        window.scrollTo({ top: 0, behavior: "smooth" }));
    };
  return p.jsxs("main", {
    className: `app-shell screen-${R}`,
    children: [
      p.jsx(Yf, {}),
      p.jsx("div", { className: "ambient ambient-one" }),
      p.jsx("div", { className: "ambient ambient-two" }),
      p.jsxs("header", {
        className: "topbar",
        children: [
          p.jsxs("button", {
            className: "wordmark",
            onClick: Ve,
            "aria-label": "Return to beginning",
            children: [
              p.jsx("span", { className: "wordmark-gem", children: "✧" }),
              " AINCRAD ",
              p.jsx("span", { className: "wordmark-divider", children: "/" }),
              " ",
              p.jsx("span", { children: "ANya" }),
            ],
          }),
          p.jsxs("div", {
            className: "topbar-right",
            children: [
              R === "memory" &&
                p.jsxs("div", {
                  className: "journey-chip",
                  children: [
                    p.jsx("span", { className: "live-dot" }),
                    " MEMORY ",
                    $ + 1,
                    " / ",
                    ut.length,
                  ],
                }),
              Z &&
                p.jsxs("button", {
                  className: "music-toggle",
                  onClick: nt,
                  "aria-label": "Pause soundtrack",
                  children: [
                    p.jsxs("span", {
                      className: "equalizer",
                      children: [
                        p.jsx("i", {}),
                        p.jsx("i", {}),
                        p.jsx("i", {}),
                      ],
                    }),
                    " MUSIC ON",
                  ],
                }),
            ],
          }),
        ],
      }),
      R === "welcome" &&
        p.jsxs("section", {
          className: "welcome-screen page-content",
          children: [
            p.jsxs("div", {
              className: "welcome-copy",
              children: [
                p.jsxs("div", {
                  className: "eyebrow",
                  children: [
                    p.jsx("span", {}),
                    " A LITTLE ADVENTURE, MADE FOR YOU ",
                    p.jsx("span", {}),
                  ],
                }),
                p.jsx("p", {
                  className: "welcome-kicker",
                  children: "To our favorite player",
                }),
                p.jsxs("h1", {
                  className: "anya-title",
                  children: [
                    "Anya",
                    p.jsx("span", { className: "heart", children: "♡" }),
                  ],
                }),
                p.jsxs("p", {
                  className: "welcome-description",
                  children: [
                    "Some stories are too special to fit inside a message.",
                    p.jsx("br", { className: "desktop-break" }),
                    " So I made you a little world to wander through.",
                  ],
                }),
                p.jsxs("div", {
                  className: "welcome-meta",
                  children: [
                    p.jsx("span", { children: "DECEMBER 09" }),
                    p.jsx("b", { children: "✦" }),
                    p.jsx("span", { children: "LEVEL 18" }),
                    p.jsx("b", { children: "✦" }),
                    p.jsx("span", { children: "YOUR STORY" }),
                  ],
                }),
                p.jsxs("button", {
                  className: "primary-button",
                  onClick: Me,
                  children: [
                    p.jsx("span", { children: "Begin your adventure" }),
                    p.jsx("span", { className: "button-arrow", children: "↗" }),
                  ],
                }),
                p.jsx("p", {
                  className: "microcopy",
                  children: "A few memories. A little magic. All for you.",
                }),
              ],
            }),
            p.jsxs("div", {
              className: "welcome-art",
              "aria-hidden": "true",
              children: [
                p.jsx("div", { className: "art-glow" }),
                p.jsxs("div", {
                  className: "art-caption",
                  children: [
                    p.jsx("span", { children: "THE WORLD IS MORE BEAUTIFUL" }),
                    p.jsx("b", { children: "WITH YOU IN IT" }),
                  ],
                }),
                p.jsx("div", { className: "art-orbit orbit-one" }),
                p.jsx("div", { className: "art-orbit orbit-two" }),
              ],
            }),
            p.jsxs("div", {
              className: "welcome-bottom",
              children: [
                p.jsx("span", { children: "SCROLLS OF AINCRAD" }),
                p.jsx("span", { children: "01 — 05" }),
              ],
            }),
          ],
        }),
      R === "music" &&
        p.jsxs("section", {
          className: "center-screen page-content",
          children: [
            p.jsxs("div", {
              className: "glass-panel music-panel",
              children: [
                p.jsxs("div", {
                  className: "panel-symbol music-symbol",
                  children: [p.jsx("span", { children: "♫" }), p.jsx("i", {})],
                }),
                p.jsxs("div", {
                  className: "eyebrow centered",
                  children: [
                    p.jsx("span", {}),
                    " BEFORE THE JOURNEY BEGINS ",
                    p.jsx("span", {}),
                  ],
                }),
                p.jsx("h2", {
                  className: "section-title",
                  children:
                    y === "loading"
                      ? "Setting the mood..."
                      : y === "ready"
                        ? "A song for the journey"
                        : "One little thing...",
                }),
                y === "loading"
                  ? p.jsxs(p.Fragment, {
                      children: [
                        p.jsx("p", {
                          className: "muted-copy",
                          children:
                            "Preparing the soundtrack for your adventure.",
                        }),
                        p.jsx("div", {
                          className: "progress-track",
                          children: p.jsx("span", {
                            style: { width: `${W}%` },
                          }),
                        }),
                        p.jsxs("div", {
                          className: "progress-label",
                          children: [
                            p.jsx("span", { children: "PREPARING MUSIC" }),
                            p.jsxs("b", { children: [W, "%"] }),
                          ],
                        }),
                        p.jsx("p", {
                          className: "tiny-note",
                          children:
                            "This may take a moment. Keep this page open.",
                        }),
                      ],
                    })
                  : y === "ready"
                    ? p.jsxs(p.Fragment, {
                        children: [
                          p.jsx("p", {
                            className: "muted-copy",
                            children:
                              "The soundtrack is ready. Tap below when you're ready to step into Aincrad.",
                          }),
                          p.jsxs("div", {
                            className: "ready-line",
                            children: [
                              p.jsx("span", {
                                className: "ready-check",
                                children: "✓",
                              }),
                              " SOUNDTRACK READY",
                            ],
                          }),
                          p.jsxs("button", {
                            className: "primary-button full-button",
                            onClick: () => ee(!0),
                            children: [
                              p.jsx("span", {
                                children: "Enter the world with music",
                              }),
                              p.jsx("span", {
                                className: "button-arrow",
                                children: "↗",
                              }),
                            ],
                          }),
                          p.jsx("button", {
                            className: "text-button",
                            onClick: () => ee(!1),
                            children: "Continue without music",
                          }),
                        ],
                      })
                    : p.jsxs(p.Fragment, {
                        children: [
                          p.jsx("p", { className: "muted-copy", children: fe }),
                          p.jsxs("div", {
                            className: "music-file-hint",
                            children: [
                              "Add your licensed soundtrack as ",
                              p.jsx("code", {
                                children: "public/audio/sao-theme.mp3",
                              }),
                            ],
                          }),
                          p.jsxs("button", {
                            className: "primary-button full-button",
                            onClick: () => ee(!1),
                            children: [
                              p.jsx("span", {
                                children: "Continue to the memories",
                              }),
                              p.jsx("span", {
                                className: "button-arrow",
                                children: "↗",
                              }),
                            ],
                          }),
                          p.jsx("button", {
                            className: "text-button",
                            onClick: Me,
                            children: "Try loading again",
                          }),
                        ],
                      }),
              ],
            }),
            p.jsx("p", {
              className: "screen-footnote",
              children:
                "The adventure can continue even if the music is unavailable.",
            }),
          ],
        }),
      R === "memory" &&
        p.jsxs("section", {
          className: "memory-screen page-content",
          children: [
            p.jsxs("div", {
              className: "memory-heading",
              children: [
                p.jsxs("div", {
                  className: "eyebrow",
                  children: [
                    p.jsx("span", {}),
                    " AINCRAD MEMORY ARCHIVE ",
                    p.jsx("span", {}),
                  ],
                }),
                p.jsxs("h2", {
                  className: "section-title",
                  children: [
                    "A story in ",
                    p.jsx("em", { children: "five little chapters." }),
                  ],
                }),
                p.jsx("p", {
                  className: "muted-copy",
                  children: "One memory at a time. Take your time.",
                }),
              ],
            }),
            p.jsxs("div", {
              className: "memory-progress",
              "aria-label": `Memory ${$ + 1} of ${ut.length}`,
              children: [
                p.jsx("div", {
                  className: "progress-steps",
                  children: ut.map((b, te) =>
                    p.jsx(
                      "span",
                      {
                        className: `progress-step ${te <= $ ? "completed" : ""}`,
                        children: p.jsx("i", {
                          children:
                            te < $ ? "✓" : String(te + 1).padStart(2, "0"),
                        }),
                      },
                      b.id,
                    ),
                  ),
                }),
                p.jsx("div", {
                  className: "progress-track",
                  children: p.jsx("span", {
                    style: { width: `${(($ + 1) / ut.length) * 100}%` },
                  }),
                }),
                p.jsxs("div", {
                  className: "progress-label",
                  children: [
                    p.jsx("span", { children: "YOUR JOURNEY" }),
                    p.jsxs("b", { children: [$ + 1, " OF ", ut.length] }),
                  ],
                }),
              ],
            }),
            p.jsxs(
              "article",
              {
                className: "memory-card",
                children: [
                  p.jsxs("div", {
                    className: "memory-card-art",
                    children: [
                      p.jsxs("div", {
                        className: "memory-art-inner",
                        children: [
                          p.jsxs("span", {
                            className: "memory-number",
                            children: [
                              "CHAPTER ",
                              String($ + 1).padStart(2, "0"),
                            ],
                          }),
                          p.jsx("span", {
                            className: "memory-art-icon",
                            children: ut[$].icon,
                          }),
                          p.jsxs("span", {
                            className: "memory-art-caption",
                            children: ["A MOMENT", p.jsx("br", {}), "TO KEEP"],
                          }),
                        ],
                      }),
                      p.jsx("span", { className: "corner corner-tl" }),
                      p.jsx("span", { className: "corner corner-br" }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "memory-card-copy",
                    children: [
                      p.jsx("div", {
                        className: "memory-subtitle",
                        children: ut[$].subtitle,
                      }),
                      p.jsx("h3", { children: ut[$].title }),
                      p.jsxs("div", {
                        className: "ornament",
                        children: [p.jsx("span", {}), "✧", p.jsx("span", {})],
                      }),
                      p.jsx("p", {
                        className: "memory-text",
                        children: ut[$].memory,
                      }),
                      p.jsx("p", {
                        className: "memory-note",
                        children: ut[$].note,
                      }),
                      p.jsxs("div", {
                        className: "memory-card-footer",
                        children: [
                          p.jsx("span", { children: "WITH WARMTH, ALWAYS" }),
                          p.jsxs("button", {
                            className: "primary-button next-button",
                            onClick: B,
                            children: [
                              p.jsx("span", {
                                children:
                                  $ === ut.length - 1
                                    ? "See your surprise"
                                    : "Next memory",
                              }),
                              p.jsx("span", {
                                className: "button-arrow",
                                children: "↗",
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              },
              ut[$].id,
            ),
            p.jsxs("div", {
              className: "memory-navigation",
              children: [
                p.jsx("button", {
                  className: "back-button",
                  onClick: () => ($ === 0 ? I("welcome") : J((b) => b - 1)),
                  children: "← Previous",
                }),
                p.jsx("span", { children: "♡" }),
                p.jsx("span", {
                  className: "muted-copy",
                  children: "There is no rush.",
                }),
              ],
            }),
          ],
        }),
      R === "finale" &&
        p.jsxs("section", {
          className: "finale-screen page-content",
          children: [
            p.jsx("div", { className: "finale-image" }),
            p.jsx("div", { className: "finale-overlay" }),
            p.jsxs("div", {
              className: "finale-copy",
              children: [
                p.jsxs("div", {
                  className: "eyebrow centered",
                  children: [
                    p.jsx("span", {}),
                    " QUEST COMPLETE ",
                    p.jsx("span", {}),
                  ],
                }),
                p.jsx("div", { className: "finale-sparkle", children: "✧" }),
                p.jsx("p", {
                  className: "finale-pretitle",
                  children: "A new chapter begins...",
                }),
                p.jsxs("h1", {
                  className: "finale-title",
                  children: [
                    "Happy Birthday,",
                    p.jsx("br", {}),
                    p.jsx("em", { children: "Anya" }),
                    p.jsx("span", { children: "♡" }),
                  ],
                }),
                p.jsxs("div", {
                  className: "ornament finale-ornament",
                  children: [p.jsx("span", {}), "✦", p.jsx("span", {})],
                }),
                p.jsx("p", {
                  className: "finale-message",
                  children:
                    "Thank you for being part of this little adventure — for your laughter, your kindness, and all the moments that made this journey special.",
                }),
                p.jsx("p", {
                  className: "finale-wish",
                  children:
                    "May eighteen bring you a world full of beautiful things.",
                }),
                p.jsxs("div", {
                  className: "level-badge",
                  children: [
                    p.jsx("span", { children: "✧" }),
                    " LEVEL 18 UNLOCKED ",
                    p.jsx("span", { children: "✧" }),
                  ],
                }),
                p.jsxs("p", {
                  className: "signature",
                  children: [
                    "With all my heart ",
                    p.jsx("span", { children: "♡" }),
                  ],
                }),
                p.jsx("button", {
                  className: "text-button replay-button",
                  onClick: Ve,
                  children: "↺ Relive the adventure",
                }),
              ],
            }),
            p.jsxs("div", {
              className: "finale-date",
              children: [
                "DECEMBER 09 ",
                p.jsx("span", { children: "✦" }),
                " FOREVER YOUR DAY",
              ],
            }),
          ],
        }),
      p.jsxs("footer", {
        className: "site-footer",
        children: [
          p.jsxs("span", {
            children: [
              "MADE WITH ",
              p.jsx("b", { children: "♡" }),
              " FOR ANYA",
            ],
          }),
          p.jsx("span", {
            className: "footer-center",
            children: "A LITTLE WORLD OF OUR OWN",
          }),
          p.jsxs("span", {
            children: ["LV. 18 ", p.jsx("b", { children: "✧" })],
          }),
        ],
      }),
    ],
  });
}
Hf.createRoot(document.getElementById("root")).render(
  p.jsx(Ff.StrictMode, { children: p.jsx(Xf, {}) }),
);

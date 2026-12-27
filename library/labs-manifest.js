(() => {
  "use strict";
  const K9 = "library/labs-k9.js?v=theorem-drag";
  const SENIOR = "library/labs-senior.js?v=theorem-drag";
  const ROUTES = Object.freeze({
    "p4a/place-value-blocks": K9,
    "p5a/parallel-area-shearing": K9,
    "p5b/cube-eleven-nets": K9,
    "p6a/pi-wheel-and-circle-slicing": K9,
    "px/chicken-rabbit-balance": K9,
    "px/odd-squares-and-infinite-halving": K9,
    "j8a/ssa-counterexample": K9,
    "j9a/quadratic-abc-and-roots": K9,
    "jx/general-horse-shortest-path": K9,
    "jx/fixed-chord-fixed-angle-circle": K9,
    "j7a/absolute-value-distance-min": SENIOR,
    "jx/hand-in-hand-rotation": SENIOR,
    "j9b/inverse-proportion-k-area": SENIOR,
    "j9a/frequency-estimates-probability": SENIOR,
    "h1/unit-circle-sine-wave": SENIOR,
    "hx1/conic-unified-eccentricity": SENIOR,
    "h2/polyhedron-cross-section": SENIOR,
    "hx2/stationary-point-non-extremum": SENIOR,
    "hx2/recurrence-cobweb-fixed-point": SENIOR,
    "hx3/binomial-to-normal-galton": SENIOR
  });

  const loaded = new Map();
  function loadBundle(src) {
    if (!src) return Promise.resolve();
    if (!loaded.has(src)) {
      const task = window.AtlasBooks?.script
        ? window.AtlasBooks.script(src)
        : new Promise((resolve, reject) => {
            const el = document.createElement("script");
            el.src = src;
            el.onload = resolve;
            el.onerror = () => reject(new Error(src));
            document.head.appendChild(el);
          });
      loaded.set(src, task.catch(err => { loaded.delete(src); throw err; }));
    }
    return loaded.get(src);
  }

  function bundleFor(route) {
    return Object.hasOwn(ROUTES, route) ? ROUTES[route] : null;
  }

  function loadForRoute(route) {
    return loadBundle(bundleFor(route));
  }

  // On topic.html, start loading the matched K12 flagship lab bundle immediately
  // and ensure AtlasBooks.load() resolves only after that lab bundle registers
  // into AtlasStudyData.byRoute and AtlasCustomLabs.
  const params = new URLSearchParams(location.search);
  const currentBook = params.get("book");
  const currentId = params.get("id");
  const currentRoute = currentBook && currentId ? `${currentBook}/${currentId}` : "";
  const activeBundle = bundleFor(currentRoute);
  let pendingActive = null;

  if (activeBundle) {
    pendingActive = loadBundle(activeBundle).catch(err => {
      console.warn("旗舰实验室脚本加载失败，回退常规课页图示:", err);
    });
    if (window.AtlasBooks && typeof window.AtlasBooks.load === "function") {
      const originalLoad = window.AtlasBooks.load;
      window.AtlasBooks.load = function patchedLoad(key) {
        if (key === currentBook && pendingActive) {
          const wait = pendingActive;
          pendingActive = null;
          return Promise.all([originalLoad.call(this, key), wait]).then(([book]) => book);
        }
        return originalLoad.call(this, key);
      };
    }
  }

  window.AtlasLabsManifest = { routes: ROUTES, bundleFor, loadForRoute, loadBundle };
})();

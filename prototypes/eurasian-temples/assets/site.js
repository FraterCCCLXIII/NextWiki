/* Eurasian Temples — page behaviour.
 *
 * Two jobs: connect a blueprint's key list to the numbered tags in its
 * drawing, and expose each temple's record so the three.js pass has a
 * single source of truth to load instead of hard-coded dimensions.
 */

(function () {
  "use strict";

  /* ---- blueprint key ↔ drawing ------------------------------------------ */

  var keys = document.querySelectorAll(".keyitem[data-n]");

  keys.forEach(function (item) {
    var tag = document.getElementById("tag-" + item.dataset.n);
    if (!tag) return;

    var on = function () {
      tag.classList.add("is-live");
      item.classList.add("is-live");
    };
    var off = function () {
      tag.classList.remove("is-live");
      item.classList.remove("is-live");
    };

    item.addEventListener("mouseenter", on);
    item.addEventListener("mouseleave", off);
    item.addEventListener("focus", on);
    item.addEventListener("blur", off);
  });

  /* ---- record access ---------------------------------------------------- */

  function parseSpec() {
    var node = document.getElementById("temple-spec");
    if (!node) return null;
    try {
      return JSON.parse(node.textContent || "{}");
    } catch (err) {
      console.warn("EurasianTemples: could not parse temple-spec", err);
      return null;
    }
  }

  var spec = parseSpec();

  window.EurasianTemples = {
    /** The full record for this page, or null on the index. */
    get record() {
      return spec;
    },

    /** Convenience accessor: spec("eleusis") on the Eleusis page. */
    spec: function (slug) {
      return spec && spec.slug === slug ? spec : null;
    },

    /**
     * Placeholder for the three.js pass. Today it reports the record that a
     * scene would consume; later it should create the renderer here and mount
     * it into the element with id `scene-<slug>`.
     */
    mount: function (slug, el) {
      var record = this.spec(slug);
      if (!record) {
        console.warn("EurasianTemples: no record for " + slug);
        return null;
      }
      var target = el || document.getElementById("scene-" + slug);
      console.info(
        "EurasianTemples: scene slot ready for " +
          slug +
          " — footprint " +
          record.model.plan.join(" × ") +
          " m, status " +
          record.model.status,
      );
      return { record: record, element: target };
    },
  };
})();

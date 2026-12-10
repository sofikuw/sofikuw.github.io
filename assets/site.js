/* sofikuw — one screen.
 * Only job: fade the page in once it paints.
 */
(function () {
  "use strict";

  requestAnimationFrame(function () {
    document.body.classList.add("ready");
  });
})();

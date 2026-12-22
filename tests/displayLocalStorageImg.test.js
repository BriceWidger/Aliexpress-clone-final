const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const script = fs.readFileSync(
  path.join(__dirname, "..", "resources", "JS", "displayLocalStorageImg.js"),
  "utf8"
);

function runImageLoader(elements, values = {}) {
  const listeners = {};
  const originalOnload = () => {};
  const context = {
    window: {
      onload: originalOnload,
      innerWidth: 1024,
      addEventListener: (event, listener) => { listeners[event] = listener; },
    },
    document: {
      getElementById: (id) => elements[id] || null,
    },
    navigator: { maxTouchPoints: 0, userAgent: "" },
    localStorage: { getItem: (key) => values[key] || null },
    console: { log: () => {} },
  };
  vm.runInNewContext(script, context);
  assert.equal(context.window.onload, originalOnload);
  assert.equal(listeners.load, undefined);
  listeners.DOMContentLoaded();
}

test("loads saved and temporary product images while tolerating absent elements", () => {
  const first = { src: "", closest: () => null };
  const second = { src: "", closest: () => null };
  runImageLoader(
    { "cart-product-img-one": first, "cart-product-img-two": second },
    { imgDataOne: "saved.jpg", imgDataOne_TEMP: "other.jpg", imgDataTwo_TEMP: "temporary.jpg" }
  );
  assert.equal(first.src, "saved.jpg");
  assert.equal(second.src, "temporary.jpg");
});

test("hides cart rows with no saved image instead of displaying ghost items", () => {
  const row = { style: {} };
  const image = {
    src: "",
    closest: (selector) => {
      assert.equal(selector, ".cart-product-details-wrap-one");
      return row;
    },
  };
  runImageLoader({ "cart-product-img-one": image });
  assert.equal(row.style.display, "none");
  assert.equal(image.src, "");
});

test("uses local images for products saved with legacy GitHub URLs", () => {
  const image = { src: "", closest: () => null };
  runImageLoader(
    { "cart-product-img-one": image },
    { imgDataOne: "https://raw.githubusercontent.com/BriceWidger/Aliexpress-clone-v106/refs/heads/main/resources/images/pillow.jpg" }
  );
  assert.equal(image.src, "/resources/images/pillow.jpg");
});

test("runs safely on pages without cart images", () => {
  assert.doesNotThrow(() => runImageLoader({}));
});

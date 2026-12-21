const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const script = fs.readFileSync(
  path.join(__dirname, "..", "resources", "JS", "storeLocalStorageImg.js"),
  "utf8"
);

class Storage {
  constructor(values = {}) { Object.assign(this, values); }
  get length() { return Object.keys(this).length; }
  key(index) { return Object.keys(this)[index] || null; }
  getItem(key) { return Object.hasOwn(this, key) ? this[key] : null; }
  setItem(key, value) { this[key] = String(value); }
  removeItem(key) { delete this[key]; }
}

test("a new Buy Now purchase clears stale temporary session data, not cart data", () => {
  const handlers = [];
  const button = { addEventListener: (event, handler) => handlers.push(handler) };
  const count = { id: "productCountSix", textContent: "2" };
  const localStorage = new Storage({ countOne: "3", imgDataOne_TEMP: "old.jpg" });
  const sessionStorage = new Storage({
    imgDataOne_TEMP: "old.jpg",
    buyNow_showOnly_pillow_TEMP: "true",
    unrelated: "keep",
  });
  const context = {
    document: {
      getElementById: (id) => id === "buy-now-wrap" ? button : id === count.id ? count : null,
      querySelector: (selector) => selector === ".product-price-inline_beats"
        ? { querySelectorAll: () => [{ textContent: "$149.95" }] }
        : null,
      querySelectorAll: () => [count],
    },
    window: { location: { pathname: "/Item_Pages/beatsbydre.html", href: "http://example.test/Item_Pages/beatsbydre.html" } },
    localStorage,
    sessionStorage,
    console,
  };
  vm.runInNewContext(script, context);
  handlers.forEach((handler) => handler());

  assert.equal(sessionStorage.getItem("imgDataOne_TEMP"), null);
  assert.equal(sessionStorage.getItem("buyNow_showOnly_pillow_TEMP"), null);
  assert.equal(sessionStorage.getItem("unrelated"), "keep");
  assert.equal(localStorage.getItem("countOne"), "3");
  assert.equal(localStorage.getItem("imgDataOne_TEMP"), null);
  assert.equal(localStorage.getItem("buyNow_showOnly_beats_TEMP"), "true");
  assert.equal(localStorage.getItem("imgDataSix_TEMP"), "/resources/images/beatsbydre.jpg");
  assert.equal(localStorage.getItem("beats_price_buyNow_reg_TEMP"), "149.95");
  assert.equal(localStorage.getItem("countSix_TEMP"), "2");
});

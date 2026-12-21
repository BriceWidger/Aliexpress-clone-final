const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const script = fs.readFileSync(
  path.join(__dirname, "..", "resources", "JS", "productPagesShared.js"),
  "utf8"
);

test("restores and updates the matching product quantity even in a hidden drawer", () => {
  const values = new Map([["countOne", "7"], ["countSix", "3"]]);
  const element = { id: "productCountSix", textContent: "1", offsetParent: null };
  let load;
  let onMutation;
  const context = {
    document: {
      querySelector: () => null,
      getElementById: () => null,
      querySelectorAll: (selector) => selector.includes("#productCountSix") ? [element] : [],
      addEventListener: () => {},
    },
    window: { addEventListener: (event, handler) => { if (event === "load") load = handler; } },
    localStorage: {
      getItem: (key) => values.get(key) || null,
      setItem: (key, value) => values.set(key, value),
      removeItem: (key) => values.delete(key),
    },
    MutationObserver: class {
      constructor(callback) { onMutation = callback; }
      observe() {}
    },
  };
  vm.runInNewContext(script, context);
  load();
  assert.equal(element.textContent, "3");
  assert.equal(values.get("countOne"), "7");
  element.textContent = "4";
  onMutation();
  assert.equal(values.get("countSix"), "4");
});

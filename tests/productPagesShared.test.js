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

test("purchase options can be opened with Enter or Space", () => {
  const ready = [];
  const handlers = {};
  const attributes = {};
  const classes = new Set();
  const tab = {
    style: {},
    setAttribute: (name, value) => { attributes[name] = value; },
    addEventListener: (name, handler) => { handlers[name] = handler; },
    click: () => handlers.click(),
  };
  const actionBox = { style: {}, parentElement: { style: {} }, querySelector: () => null };
  const modal = {
    classList: { add: (name) => classes.add(name), remove: (name) => classes.delete(name) },
    addEventListener: () => {},
  };
  const content = { innerHTML: "", appendChild: () => {} };
  const elements = { actionBoxToggleTab: tab, actionBoxModal: modal, actionBoxModalContent: content };
  const context = {
    document: {
      getElementById: (id) => elements[id] || null,
      querySelector: (selector) => selector === ".action-box-container" ? actionBox : null,
      querySelectorAll: () => [],
      addEventListener: (event, handler) => { if (event === "DOMContentLoaded") ready.push(handler); },
    },
    window: { innerWidth: 375, addEventListener: () => {} },
    navigator: { userAgent: "" },
  };
  vm.runInNewContext(script, context);
  ready.forEach((handler) => handler());

  assert.equal(attributes.role, "button");
  assert.equal(attributes["aria-label"], "Show purchase options");
  assert.equal(tab.tabIndex, 0);
  for (const key of ["Enter", " "]) {
    classes.clear();
    let prevented = false;
    handlers.keydown({ key, preventDefault: () => { prevented = true; } });
    assert.equal(prevented, true);
    assert.equal(classes.has("open"), true);
  }
});

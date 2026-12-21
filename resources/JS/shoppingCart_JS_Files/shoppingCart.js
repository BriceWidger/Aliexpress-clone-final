// --- Begin Modal Scroll Lock Logic (migrated from modalScrollLock.js) ---
(function () {
  // List of all prompt overlay IDs
  const promptIds_modalScrollLock = [
    "custom-prompt-co",
    "custom-prompt-co-individualCount-one",
    "custom-prompt-co-individualCount-two",
    "custom-prompt-co-individualCount-three",
    "custom-prompt-co-individualCount-four",
    "custom-prompt-co-individualCount-five",
    "custom-prompt-co-individualCount-six",
    "custom-prompt-co-individualCount-seven",
    "custom-prompt-co-individualCount-eight",
    "custom-prompt-co-individualCount-nine",
    "custom-prompt-co-individualCount-ten",
    "custom-prompt-co-individualCount-eleven",
    "custom-prompt-co-individualCount-trash-one",
    "custom-prompt-co-individualCount-trash-two",
    "custom-prompt-co-individualCount-trash-three",
    "custom-prompt-co-individualCount-trash-four",
    "custom-prompt-co-individualCount-trash-five",
    "custom-prompt-co-individualCount-trash-six",
    "custom-prompt-co-individualCount-trash-seven",
    "custom-prompt-co-individualCount-trash-eight",
    "custom-prompt-co-individualCount-trash-nine",
    "custom-prompt-co-individualCount-trash-ten",
    "custom-prompt-co-individualCount-trash-eleven",
  ];

  function isAnyPromptOpen_modalScrollLock() {
    return promptIds_modalScrollLock.some(function (id) {
      var el = document.getElementById(id);
      return el && el.style.display !== "none" && el.style.display !== "";
    });
  }

  function lockScroll_modalScrollLock() {
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
  }

  function unlockScroll_modalScrollLock() {
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
  }

  function checkPromptsAndToggleScroll_modalScrollLock() {
    if (isAnyPromptOpen_modalScrollLock()) {
      lockScroll_modalScrollLock();
    } else {
      unlockScroll_modalScrollLock();
    }
  }

  // Observe changes to prompt overlays
  const observer_modalScrollLock = new MutationObserver(
    checkPromptsAndToggleScroll_modalScrollLock
  );
  promptIds_modalScrollLock.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) {
      observer_modalScrollLock.observe(el, {
        attributes: true,
        attributeFilter: ["style"],
      });
    }
  });

  // Also check on DOMContentLoaded and on window resize
  document.addEventListener(
    "DOMContentLoaded",
    checkPromptsAndToggleScroll_modalScrollLock
  );
  window.addEventListener(
    "resize",
    checkPromptsAndToggleScroll_modalScrollLock
  );
})();
// --- End Modal Scroll Lock Logic ---
// If no keys with imgData in their names in local storage, refresh page to shoppingCartEmpty.html
function noImgData_refreshToEmptyShoppingCart() {
  if (window.location.pathname.endsWith("noMatch.html")) {
    return; // Do not redirect if on noMatch.html
  }
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.includes("imgData")) {
      return; // found a key with "imgData" in its name, exit function
    }
  }
  // no keys with "imgData" in their names found, refresh page
  window.location.href = "/shoppingCartEmpty.html";
}

// call the function
noImgData_refreshToEmptyShoppingCart();

// Ensure _TEMP keys and NaN values are removed from localStorage on shoppingCart.html
window.addEventListener("DOMContentLoaded", () => {
  Object.keys(localStorage).forEach((key) => {
    if (key.includes("_TEMP") || localStorage.getItem(key) === "NaN") {
      localStorage.removeItem(key);
    }
  });
});

// Ensure keys ending with _TEMP and having NaN as their value are removed from localStorage
window.addEventListener("DOMContentLoaded", () => {
  Object.keys(localStorage).forEach((key) => {
    if (key.endsWith("_TEMP") && localStorage.getItem(key) === "NaN") {
      localStorage.removeItem(key);
    }
  });
});
// Responsive summary tab logic
document.addEventListener("DOMContentLoaded", function () {
  const cartRightSide = document.querySelector(".cart-right-side");
  if (!cartRightSide) return;

  // Create the tab button
  const tabBtn = document.createElement("button");
  tabBtn.className = "cart-summary-tab-btn";
  // Use 'Payment' on checkout page, 'Checkout' elsewhere
  const isCheckoutPage = window.location.pathname.includes("checkOut.html");
  tabBtn.innerHTML = isCheckoutPage ? "Payment" : "Checkout";
  tabBtn.setAttribute("aria-label", "Show cart summary");
  tabBtn.setAttribute("aria-expanded", "false");
  tabBtn.style.display = "none";
  document.body.appendChild(tabBtn);

  // X close button (already in HTML, but select it)
  const closeBtn = cartRightSide.querySelector(".cart-summary-close-btn");
  let summaryOpen = false;

  // Overlay for outside click
  let overlay = null;

  function showOverlay() {
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.style.position = "fixed";
      overlay.style.top = 0;
      overlay.style.left = 0;
      overlay.style.width = "100vw";
      overlay.style.height = "100vh";
      overlay.style.background = "rgba(0,0,0,0.12)";
      overlay.style.zIndex = 1001;
      // overlay.style.cursor = "pointer";
      overlay.className = "cart-summary-overlay";
      document.body.appendChild(overlay);
      overlay.addEventListener("click", function () {
        hideSummary();
      });
    } else {
      overlay.style.display = "block";
    }
  }

  function hideOverlay() {
    if (overlay) overlay.style.display = "none";
  }

  function showSummary() {
    summaryOpen = true;
    cartRightSide.classList.add("cart-summary-animated");
    cartRightSide.classList.remove("cart-summary-hidden");
    tabBtn.classList.add("active");
    tabBtn.setAttribute("aria-expanded", "true");
    if (window.innerWidth <= 900) {
      if (closeBtn) closeBtn.style.display = "flex";
      showOverlay();
      // Hide tabBtn when summary is open
      tabBtn.style.display = "none";
    }
  }

  function hideSummary() {
    summaryOpen = false;
    cartRightSide.classList.add("cart-summary-hidden");
    tabBtn.classList.remove("active");
    tabBtn.setAttribute("aria-expanded", "false");
    if (window.innerWidth <= 900) {
      if (closeBtn) closeBtn.style.display = "none";
      hideOverlay();
      tabBtn.style.display = "block";
    }
  }

  function updateTabDisplay() {
    if (window.innerWidth <= 900) {
      cartRightSide.classList.add("cart-right-side-tabbed");
      if (!summaryOpen) {
        cartRightSide.classList.add("cart-summary-hidden");
        if (closeBtn) closeBtn.style.display = "none";
        hideOverlay();
        tabBtn.style.display = "block";
      } else {
        if (closeBtn) closeBtn.style.display = "flex";
        showOverlay();
        tabBtn.style.display = "none";
      }
    } else {
      cartRightSide.classList.remove("cart-right-side-tabbed");
      cartRightSide.classList.remove("cart-summary-animated");
      cartRightSide.classList.remove("cart-summary-hidden");
      if (closeBtn) closeBtn.style.display = "none";
      hideOverlay();
      tabBtn.style.display = "none";
      summaryOpen = false;
      tabBtn.setAttribute("aria-expanded", "false");
    }
  }

  tabBtn.addEventListener("click", function () {
    showSummary();
  });
  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      hideSummary();
    });
  }

  window.addEventListener("resize", updateTabDisplay);
  updateTabDisplay();
});
// --- End Responsive Summary Tab Logic ---

/**
 *
 *
 *
 *
 *
 *
 */

// Process TEMP keys immediately
const countKeys = [
  "countOne",
  "countTwo",
  "countThree",
  "countFour",
  "countFive",
  "countSix",
  "countSeven",
  "countEight",
  "countNine",
  "countTen",
  "countEleven",
];

countKeys.forEach((countKey) => {
  const tempKey = `${countKey}_TEMP`;
  if (localStorage.getItem(tempKey) !== null) {
    const tempValue = localStorage.getItem(tempKey);
    if (!isNaN(tempValue) && parseInt(tempValue) >= 1) {
      localStorage.setItem(countKey, tempValue); // Update main key with TEMP value
    }
    localStorage.removeItem(tempKey); // Remove TEMP key
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const countElements = [
    "productCountOne",
    "productCountTwo",
    "productCountThree",
    "productCountFour",
    "productCountFive",
    "productCountSix",
    "productCountSeven",
    "productCountEight",
    "productCountNine",
    "productCountTen",
    "productCountEleven",
  ];

  // Initialize or restore counts from localStorage
  countElements.forEach((id, index) => {
    const countKey = countKeys[index];
    let storedCount = localStorage.getItem(countKey);

    if (storedCount === null || isNaN(storedCount) || storedCount === "") {
      // Initialize count in localStorage if it doesn't exist or is invalid
      storedCount = "1";
      localStorage.setItem(countKey, storedCount);
    }

    const element = document.getElementById(id);
    if (element) {
      element.textContent = storedCount;
    }
  });

  // Observe changes to update localStorage
  countElements.forEach((id, index) => {
    const countKey = countKeys[index];
    const element = document.getElementById(id);
    if (element) {
      const observer = new MutationObserver(() => {
        const newValue = element.textContent;
        if (!isNaN(newValue) && parseInt(newValue) >= 1) {
          localStorage.setItem(countKey, newValue);
        }
      });
      observer.observe(element, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    }
  });
});

// localStorage; 1 cart item per product ensured
function updateShoppingCartNumbers() {
  if (typeof Storage === "undefined") return;

  const productKeys = [
    "pillow",
    "rccar",
    "camera",
    "potatohead",
    "makeupone",
    "beatsbydre",
    "jblspeaker",
    "simonrabbit",
    "truthhoodie",
    "makeuptwo",
    "degreaser",
  ];
  const totalCount = productKeys.reduce((acc, key) => {
    const itemCount = Number(localStorage.getItem(`cartCount_${key}`) || 0);
    return acc + itemCount;
  }, 0);
  const cartNumber = document.getElementById("cart-number");
  const shoppingCartNumber = document.getElementById("shopping-cart-number");

  if (cartNumber) cartNumber.innerHTML = totalCount;
  if (shoppingCartNumber) shoppingCartNumber.innerHTML = totalCount;
}

function clickCounter(product) {
  if (typeof Storage === "undefined" || typeof product !== "string") return;

  let count = Number(localStorage.getItem(`cartCount_${product}`) || 0);
  if (!count) {
    count = 1;
    localStorage.setItem(`cartCount_${product}`, count);
  }

  updateShoppingCartNumbers();
}

window.addEventListener("load", updateShoppingCartNumbers);

// Handle image loading and redirect to empty cart page if all images fail to load
const images = document.querySelectorAll(
  ".cart-product-details-wrap-one img, .cart-product-details-wrap-two img, .cart-product-details-wrap-three img, .cart-product-details-wrap-four img, .cart-product-details-wrap-five img, .cart-product-details-wrap-six img, .cart-product-details-wrap-seven img, .cart-product-details-wrap-eight img, .cart-product-details-wrap-nine img, .cart-product-details-wrap-ten img, .cart-product-details-wrap-eleven img"
);
let imagesLoaded = 0;
const totalImages = images.length;
// Wait for all images to finish loading
const imagesLoadedPromise = new Promise((resolve) => {
  // Loop through each image
  images.forEach((image) => {
    // Add an event listener for the onerror event
    image.addEventListener("error", () => {
      // Get the parent div of the image
      const parentDiv = image.closest(
        ".cart-product-details-wrap-one, .cart-product-details-wrap-two, .cart-product-details-wrap-three, .cart-product-details-wrap-four, .cart-product-details-wrap-five, .cart-product-details-wrap-six, .cart-product-details-wrap-seven, .cart-product-details-wrap-eight, .cart-product-details-wrap-nine, .cart-product-details-wrap-ten, .cart-product-details-wrap-eleven"
      );
      // Hide the parent div
      parentDiv.style.display = "none";
      imagesLoaded++;
      // Check if all images have loaded or failed to load
      if (imagesLoaded === totalImages) {
        resolve();
      }
    });
    // Add an event listener for the onload event
    image.addEventListener("load", () => {
      imagesLoaded++;
      // Check if all images have loaded or failed to load
      if (imagesLoaded === totalImages) {
        resolve();
      }
    });
  });
});
// Wait for all images to finish loading before proceeding
imagesLoadedPromise.then(() => {
  // Check if all cart-product-details-wrap-* divs are hidden
  const visibleCartDivs = document.querySelectorAll(
    '.cart-product-details-wrap-one:not([style*="display: none"]), .cart-product-details-wrap-two:not([style*="display: none"]), .cart-product-details-wrap-three:not([style*="display: none"]), .cart-product-details-wrap-four:not([style*="display: none"]), .cart-product-details-wrap-five:not([style*="display: none"]), .cart-product-details-wrap-six:not([style*="display: none"]), .cart-product-details-wrap-seven:not([style*="display: none"]), .cart-product-details-wrap-eight:not([style*="display: none"]), .cart-product-details-wrap-nine:not([style*="display: none"]), .cart-product-details-wrap-ten:not([style*="display: none"]), .cart-product-details-wrap-eleven:not([style*="display: none"])'
  );
  // if (visibleCartDivs.length === 0) {
  //     window.location.href = 'shoppingCartempty.html';
  // }
});

// Code to retrieve and update product titles and prices from localStorage (on beatsbydreCheckOut.html)
// Get references to the elements
const productTitleOne = document.getElementById("cp-product-title-one");
const priceOne = document.getElementById("cp-price-one");
const productTitleTwo = document.getElementById("cp-product-title-two");
const priceTwo = document.getElementById("cp-price-two");
const productTitleThree = document.getElementById("cp-product-title-three");
const priceThree = document.getElementById("cp-price-three");
const productTitleFour = document.getElementById("cp-product-title-four");
const priceFour = document.getElementById("cp-price-four");
const productTitleFive = document.getElementById("cp-product-title-five");
const priceFive = document.getElementById("cp-price-five");
const productTitleSix = document.getElementById("cp-product-title-six");
const priceSix = document.getElementById("cp-price-six");
const productTitleSeven = document.getElementById("cp-product-title-seven");
const priceSeven = document.getElementById("cp-price-seven");
const productTitleEight = document.getElementById("cp-product-title-eight");
const priceEight = document.getElementById("cp-price-eight");
const productTitleNine = document.getElementById("cp-product-title-nine");
const priceNine = document.getElementById("cp-price-nine");
const productTitleTen = document.getElementById("cp-product-title-ten");
const priceTen = document.getElementById("cp-price-ten");
const productTitleEleven = document.getElementById("cp-product-title-eleven");
const priceEleven = document.getElementById("cp-price-eleven");
// Retrieve the values from localStorage and update the elements
const storedTitleOne = localStorage.getItem("productTitleOne");
const storedPriceOne = localStorage.getItem("productPriceOne");
const storedTitleTwo = localStorage.getItem("productTitleTwo");
const storedPriceTwo = localStorage.getItem("productPriceTwo");
const storedTitleThree = localStorage.getItem("productTitleThree");
const storedPriceThree = localStorage.getItem("productPriceThree");
const storedTitleFour = localStorage.getItem("productTitleFour");
const storedPriceFour = localStorage.getItem("productPriceFour");
const storedTitleFive = localStorage.getItem("productTitleFive");
const storedPriceFive = localStorage.getItem("productPriceFive");
const storedTitleSix = localStorage.getItem("productTitleSix");
const storedPriceSix = localStorage.getItem("productPriceSix");
const storedTitleSeven = localStorage.getItem("productTitleSeven");
const storedPriceSeven = localStorage.getItem("productPriceSeven");
const storedTitleEight = localStorage.getItem("productTitleEight");
const storedPriceEight = localStorage.getItem("productPriceEight");
const storedTitleNine = localStorage.getItem("productTitleNine");
const storedPriceNine = localStorage.getItem("productPriceNine");
const storedTitleTen = localStorage.getItem("productTitleTen");
const storedPriceTen = localStorage.getItem("productPriceTen");
const storedTitleEleven = localStorage.getItem("productTitleEleven");
const storedPriceEleven = localStorage.getItem("productPriceEleven");
if (storedTitleOne && storedPriceOne) {
  productTitleOne.textContent = storedTitleOne;
  priceOne.textContent = storedPriceOne;
}
if (storedTitleTwo && storedPriceTwo) {
  productTitleTwo.textContent = storedTitleTwo;
  priceTwo.textContent = storedPriceTwo;
}
if (storedTitleThree && storedPriceThree) {
  productTitleThree.textContent = storedTitleThree;
  priceThree.textContent = storedPriceThree;
}
if (storedTitleFour && storedPriceFour) {
  productTitleFour.textContent = storedTitleFour;
  priceFour.textContent = storedPriceFour;
}
if (storedTitleFive && storedPriceFive) {
  productTitleFive.textContent = storedTitleFive;
  priceFive.textContent = storedPriceFive;
}
if (storedTitleSix && storedPriceSix) {
  productTitleSix.textContent = storedTitleSix;
  priceSix.textContent = storedPriceSix;
}
if (storedTitleSeven && storedPriceSeven) {
  productTitleSeven.textContent = storedTitleSeven;
  priceSeven.textContent = storedPriceSeven;
}
if (storedTitleEight && storedPriceEight) {
  productTitleEight.textContent = storedTitleEight;
  priceEight.textContent = storedPriceEight;
}
if (storedTitleNine && storedPriceNine) {
  productTitleNine.textContent = storedTitleNine;
  priceNine.textContent = storedPriceNine;
}
if (storedTitleTen && storedPriceTen) {
  productTitleTen.textContent = storedTitleTen;
  priceTen.textContent = storedPriceTen;
}
if (storedTitleEleven && storedPriceEleven) {
  productTitleEleven.textContent = storedTitleEleven;
  priceEleven.textContent = storedPriceEleven;
}

/**
 *
 *
 *
 *
 *
 *
 *
 *
 *
 */

/**

Updates product prices on the page based on values stored in local storage.

Essentially, whatever the value of the productPrice_(reg, fiftyOff, underTwo, superDeals) is, it makes the value of #cp-price-(one through eleven) the same. For example, if productPrice_reg in local storage is $23.50, then #cp-price-one will display $23.50 on the shopping cart webpage, etc. 

*/

// Define an object that maps product IDs to arrays containing the price element ID and price key
const updateProductPrices_SC = {
  one: ["cp-price-one", "productPriceOne"],
  two: ["cp-price-two", "productPriceTwo"],
  three: ["cp-price-three", "productPriceThree"],
  four: ["cp-price-four", "productPriceFour"],
  five: ["cp-price-five", "productPriceFive"],
  six: ["cp-price-six", "productPriceSix"],
  seven: ["cp-price-seven", "productPriceSeven"],
  eight: ["cp-price-eight", "productPriceEight"],
  nine: ["cp-price-nine", "productPriceNine"],
  ten: ["cp-price-ten", "productPriceTen"],
  eleven: ["cp-price-eleven", "productPriceEleven"],
};

// Iterate over the product IDs in the updateProductPrices_SC object
Object.keys(updateProductPrices_SC).forEach((product) => {
  // Extract the price element ID and price key from the array
  const priceElementId = updateProductPrices_SC[product][0];
  const priceKey = updateProductPrices_SC[product][1];

  // Retrieve the product prices from local storage
  const productPriceSuperDeals = localStorage.getItem(`${priceKey}_superDeals`);
  const productPriceUnderTwo = localStorage.getItem(`${priceKey}_underTwo`);
  const productPriceFiftyOff = localStorage.getItem(`${priceKey}_fiftyOff`);
  const productPriceReg = localStorage.getItem(`${priceKey}_reg`);

  // Update the price element with the highest priority price (super deals > under two > fifty off > regular)
  if (productPriceSuperDeals) {
    document.getElementById(priceElementId).textContent =
      productPriceSuperDeals;
  } else if (productPriceUnderTwo) {
    document.getElementById(priceElementId).textContent = productPriceUnderTwo;
  } else if (productPriceFiftyOff) {
    document.getElementById(priceElementId).textContent = productPriceFiftyOff;
  } else if (productPriceReg) {
    document.getElementById(priceElementId).textContent = productPriceReg;
  }
});

/**
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 */

/**
 * This code block handles the display and hiding of the "#custom-prompt-co" element based on user interactions.
 *
 * When the ".cart-header-delete-items-text" element is clicked, the "#custom-prompt-co" element is displayed, and when the "#cancel-btn-prompt", "#close-btn", or "#close-btn-x-symbol" elements are clicked, the "#custom-prompt-co" element is hidden.
 *
 */

if (document.getElementById("custom-prompt-co")) {
document
  .querySelector(".cart-header-delete-items-text")
  .addEventListener("click", function () {
    document.getElementById("custom-prompt-co").style.display = "block";
  });

document
  .querySelector("#cancel-btn-prompt")
  .addEventListener("click", function () {
    document.getElementById("custom-prompt-co").style.display = "none";
  });

document.querySelector("#close-btn").addEventListener("click", function () {
  document.getElementById("custom-prompt-co").style.display = "none";
});

document
  .querySelector("#close-btn-x-symbol")
  .addEventListener("click", function () {
    document.getElementById("custom-prompt-co").style.display = "none";
  });

document
  .getElementById("confirm-btn-prompt")
  .addEventListener("click", function () {
    document.getElementById("custom-prompt-co").style.display = "none";
    location.reload();
  });

/**
 *
 *
 *
 *
 *
 *
 *
 *
 *
 *
 */

/**
 * Event listener for the confirm button prompt.
 *
 * When clicked, it iterates through a list of product names and checks if the corresponding product's check mark icon is hidden.
 *
 * If the icon is hidden, it removes the product's details wrap element from the DOM and deletes the corresponding data from local storage.
 *
 * This effectively removes the product from the cart.
 *
 * THIS ALSO IS THE CONFIRMATION TO DELETE ALL SELECTED ITEMS FROM CART
 */

// Define an array of product names
const productNames = [
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
];

// Add an event listener to the element with the id 'confirm-btn-prompt'
document
  .getElementById("confirm-btn-prompt")
  .addEventListener("click", function () {
    // Loop through each product name in the array
    productNames.forEach((productName, index) => {
      // Create CSS class names for the product check mark icon and cart product details wrap
      const productClass = `.product-${productName}-check-mark-icon-SC`;
      const productWrapClass = `.cart-product-details-wrap-${productName}`;

      // Define a mapping of product names to display names
      const productNameMap = {
        one: "pillow",
        two: "rccar",
        three: "camera",
        four: "potatohead",
        five: "makeupone",
        six: "beatsbydre",
        seven: "jblspeaker",
        eight: "simonrabbit",
        nine: "truthhoodie",
        ten: "makeuptwo",
        eleven: "degreaser",
      };

      // Check if the product check mark icon has a zIndex of 1, is empty, or has a default value of 'auto'
      if (
        document.querySelector(productClass).style.zIndex === "" ||
        document.querySelector(productClass).style.zIndex === "1" ||
        document.querySelector(productClass).style.zIndex === "auto"
      ) {
        // If true, remove the cart product details wrap element
        document.querySelector(productWrapClass).remove();

        // Remove corresponding data from local storage
        localStorage.removeItem(
          `count${productName.charAt(0).toUpperCase() + productName.slice(1)}`
        );
        localStorage.removeItem(
          `imgData${productName.charAt(0).toUpperCase() + productName.slice(1)}`
        );
        localStorage.removeItem(
          `imgData${
            productName.charAt(0).toUpperCase() + productName.slice(1)
          }_TEMP`
        );
        const keys = Object.keys(localStorage).filter((key) =>
          key.startsWith(
            `productPrice${
              productName.charAt(0).toUpperCase() + productName.slice(1)
            }`
          )
        );
        keys.forEach((key) => localStorage.removeItem(key));
        localStorage.removeItem(
          `productTitle${
            productName.charAt(0).toUpperCase() + productName.slice(1)
          }`
        );
        localStorage.removeItem(`cartCount_${productNameMap[productName]}`);
      }
    });
  });
}

// Keep the total in sync with subtotal, tax and shipping.
function updateTotalPrice() {
  const subtotalElement = document.getElementById("multiplied-subtotal");
  const shippingElement = document.querySelector(".summary-shipping-price");
  const taxElement = document.getElementById("calculated-tax");
  const totalElement = document.getElementById("multiplied-total");
  if (!subtotalElement || !shippingElement || !totalElement) return;

  const subtotal = parseFloat(subtotalElement.textContent) || 0;
  const tax = taxElement ? parseFloat(taxElement.textContent) || 0 : 0;
  const shipping =
    shippingElement.textContent.trim().toLowerCase() === "free"
      ? 0
      : parseFloat(shippingElement.textContent) || 0;

  const total = subtotal + shipping + tax;
  totalElement.textContent = total.toFixed(2);
}

// Call updateTotalPrice on page load
document.addEventListener("DOMContentLoaded", updateTotalPrice);

// Observe changes in subtotal and shipping price to update total price
const subtotalObserver = new MutationObserver(updateTotalPrice);
const subtotalElement = document.getElementById("multiplied-subtotal");
if (subtotalElement) {
  subtotalObserver.observe(subtotalElement, { childList: true });
}

const shippingObserver = new MutationObserver(updateTotalPrice);
const shippingElement = document.querySelector(".summary-shipping-price");
if (shippingElement) {
  shippingObserver.observe(shippingElement, { childList: true });
}

const taxElement = document.getElementById("calculated-tax");
if (taxElement) {
  const taxObserver = new MutationObserver(updateTotalPrice);
  taxObserver.observe(taxElement, { childList: true });
}

// Mobile Dropdown Fix for Shopping Cart Pages
document.addEventListener("DOMContentLoaded", function () {
  // Wait a bit for all other scripts to load and initialize
  setTimeout(function () {
    initializeMobileDropdownFix_ShoppingCart();
  }, 200);
});

function initializeMobileDropdownFix_ShoppingCart() {
  const accDropdown = document.querySelector(".acc-dropdown");
  const accDropbtn = document.querySelector(".acc-dropbtn");
  const accDropdownContent = document.querySelector(".acc-dropdown-content");
  const personAccountIcon = document.querySelector(".person-account-icon");

  if (!accDropdown || !accDropbtn || !accDropdownContent) {
    return; // Elements not found, skip initialization
  }

  // Check if we're on a mobile device or mobile screen size
  function isTouchDevice() {
    return (
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      navigator.msMaxTouchPoints > 0 ||
      window.TouchEvent !== undefined ||
      window.innerWidth <= 900
    );
  }

  function isMobileScreen() {
    return window.innerWidth <= 900;
  }

  // Only apply mobile fix if we're on mobile
  if (!isTouchDevice() && !isMobileScreen()) {
    return;
  }

  let isAccDropdownOpen = false;
  let touchStarted = false;

  // Function to show dropdown
  function showAccDropdown() {
    accDropdownContent.style.display = "block";
    accDropdown.classList.add("show-dropdown");
    isAccDropdownOpen = true;
  }

  // Function to hide dropdown
  function hideAccDropdown() {
    accDropdownContent.style.display = "none";
    accDropdown.classList.remove("show-dropdown");
    isAccDropdownOpen = false;
  }

  // Function to toggle dropdown
  function toggleDropdown(e) {
    e.preventDefault();
    e.stopPropagation();

    // Close hamburger menu if it exists and is open
    if (window.closeHamburgerMenu) {
      window.closeHamburgerMenu();
    }

    if (isAccDropdownOpen) {
      hideAccDropdown();
    } else {
      showAccDropdown();
    }
  }

  // Remove any existing event listeners that might conflict
  const newAccDropbtn = accDropbtn.cloneNode(true);
  accDropbtn.parentNode.replaceChild(newAccDropbtn, accDropbtn);

  if (personAccountIcon) {
    const newPersonAccountIcon = personAccountIcon.cloneNode(true);
    personAccountIcon.parentNode.replaceChild(
      newPersonAccountIcon,
      personAccountIcon
    );
  }

  // Get references to the new elements
  const freshAccDropbtn = document.querySelector(".acc-dropbtn");
  const freshPersonAccountIcon = document.querySelector(".person-account-icon");

  // Add touch event listeners for mobile
  if (isTouchDevice()) {
    // Handle touchstart
    freshAccDropbtn.addEventListener(
      "touchstart",
      function (e) {
        touchStarted = true;
        e.stopPropagation();
      },
      { passive: false }
    );

    // Handle touchend for actual toggle
    freshAccDropbtn.addEventListener(
      "touchend",
      function (e) {
        if (touchStarted) {
          toggleDropdown(e);
          touchStarted = false;
        }
      },
      { passive: false }
    );

    // Also handle the person account icon specifically
    if (freshPersonAccountIcon) {
      freshPersonAccountIcon.addEventListener(
        "touchstart",
        function (e) {
          touchStarted = true;
          e.stopPropagation();
          e.stopImmediatePropagation();
        },
        { passive: false }
      );

      freshPersonAccountIcon.addEventListener(
        "touchend",
        function (e) {
          if (touchStarted) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            toggleDropdown(e);
            touchStarted = false;
          }
        },
        { passive: false }
      );

      // Prevent click events to avoid double triggering
      freshPersonAccountIcon.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
      });
    }

    // Prevent click events on the main button to avoid conflicts
    freshAccDropbtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
    });
  } else {
    // Fallback for non-touch mobile devices
    freshAccDropbtn.addEventListener("click", toggleDropdown);

    if (freshPersonAccountIcon) {
      freshPersonAccountIcon.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        toggleDropdown(e);
      });
    }
  }

  // Close dropdown when clicking/touching outside
  document.addEventListener("click", function (e) {
    if (isAccDropdownOpen && !accDropdown.contains(e.target)) {
      hideAccDropdown();
    }
  });

  document.addEventListener("touchstart", function (e) {
    if (isAccDropdownOpen && !accDropdown.contains(e.target)) {
      hideAccDropdown();
    }
  });

  // Prevent dropdown content from closing when interacting with it
  accDropdownContent.addEventListener("click", function (e) {
    e.stopPropagation();
  });

  accDropdownContent.addEventListener("touchstart", function (e) {
    e.stopPropagation();
  });

  // Close dropdown when links inside are clicked
  const dropdownLinks = accDropdownContent.querySelectorAll("a");
  dropdownLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.stopPropagation();
      hideAccDropdown();
    });

    link.addEventListener("touchstart", function (e) {
      e.stopPropagation();
    });
  });

  // Reset dropdown on window resize
  window.addEventListener("resize", function () {
    hideAccDropdown();
  });

  console.log("Mobile dropdown fix initialized for shopping cart page");
}

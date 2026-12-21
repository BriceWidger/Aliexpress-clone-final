(function () {
  const quantityNames = [
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
  ];

  const firstPreview = document.querySelector('[id^="preview-img-one_"]');
  const productSuffix = firstPreview
    ? firstPreview.id.slice("preview-img-one_".length)
    : "";
  const previewImages = [1, 2, 3, 4, 5].map((number) =>
    document.getElementById(`preview-img-${numberName(number)}_${productSuffix}`)
  );
  const previewImageAfters = [1, 2, 3, 4, 5].map((number) =>
    document.getElementById(
      `preview-img-${numberName(number)}-after_${productSuffix}`
    )
  );
  const mainImage = document.getElementById("main-img");
  const magnifier = document.getElementById(`mag-overlay_${productSuffix}`);
  const magnifierTwo = document.getElementById(`mag-overlay-two_${productSuffix}`);

  function numberName(number) {
    return ["", "one", "two", "three", "four", "five"][number];
  }

  if (mainImage && magnifier && magnifierTwo) {
    previewImages.forEach((previewImage) => {
      if (!previewImage) return;

      const showPreview = () => {
        const source = previewImage.getAttribute("src");
        mainImage.setAttribute("src", source);
        magnifier.style.backgroundImage = `url('${source}')`;
        magnifier.style.display = "none";
        magnifierTwo.style.display = "none";
      };

      previewImage.addEventListener("mouseover", showPreview);
      previewImage.addEventListener("click", showPreview);
    });

    window.zoomIn = function (event) {
      const bounds = mainImage.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      const x = ((event.clientX - bounds.left) / mainImage.offsetWidth) * 100;
      const y = ((event.clientY - bounds.top) / mainImage.offsetHeight) * 100;

      [magnifier, magnifierTwo].forEach((overlay) => {
        overlay.style.display = "inline-block";
        overlay.style.backgroundPosition = `${x}% ${y}%`;
      });
    };

    magnifier.addEventListener("mousemove", window.zoomIn);
  }

  [1, 2, 3, 4, 5].forEach((number) => {
    window[`prevImgDecoyFunction${capitalize(numberName(number))}_${productSuffix}`] =
      function () {
        previewImages.forEach((image, index) => {
          if (image) image.style.opacity = index === number - 1 ? "0" : "1";
        });
        previewImageAfters.forEach((image, index) => {
          if (image) image.style.opacity = index === number - 1 ? "1" : "0";
        });
      };
  });

  function capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  function updateIconStyles_productPages(productCount, minusIcon) {
    const isOne = parseInt(productCount.textContent, 10) === 1;
    minusIcon.style.opacity = isOne ? "0.5" : "1";
    minusIcon.style.cursor = isOne ? "not-allowed" : "";
  }

  function initProductCount_checkOut(
    productCountId,
    plusIconClass,
    minusIconClass
  ) {
    const productCounts = document.querySelectorAll(`#${productCountId}`);
    const plusIcons = document.querySelectorAll(`.${plusIconClass}`);
    const minusIcons = document.querySelectorAll(`.${minusIconClass}`);

    productCounts.forEach((productCount, index) => {
      const plusIcon = plusIcons[index];
      const minusIcon = minusIcons[index];

      if (!plusIcon || !minusIcon) return;

      updateIconStyles_productPages(productCount, minusIcon);
      productCount.addEventListener("DOMSubtreeModified", () =>
        updateIconStyles_productPages(productCount, minusIcon)
      );
      [plusIcon, minusIcon].forEach((icon) =>
        icon.addEventListener("click", () =>
          updateIconStyles_productPages(productCount, minusIcon)
        )
      );
    });
  }

  function changeProductCount(name, change) {
    const countElement = document.getElementById(`productCount${name}`);
    if (!countElement) return;

    const currentCount = parseInt(countElement.textContent, 10);
    if (change > 0 || currentCount > 1) {
      countElement.textContent = currentCount + change;
    }
  }

  quantityNames.forEach((name) => {
    window[`incrementProductCount${name}`] = () => changeProductCount(name, 1);
    window[`decrementProductCount${name}`] = () => changeProductCount(name, -1);
  });

  document.addEventListener("DOMContentLoaded", () => {
    quantityNames.forEach((name) => {
      const lowerName = name.toLowerCase();
      initProductCount_checkOut(
        `productCount${name}`,
        `quantity-plus-icons-radius-co-${lowerName}`,
        `quantity-minus-icons-radius-co-${lowerName}`
      );
    });
  });

  function syncLocalStorageWithProductCounts() {
    const selectors = quantityNames
      .map((name) => `#productCount${name}`)
      .join(", ");

    document.querySelectorAll(selectors).forEach((element) => {
      const countKey = `count${element.id.slice("productCount".length)}`;
      if (localStorage.getItem(countKey) === null) return;

      element.textContent = localStorage.getItem(countKey);
      const observer = new MutationObserver(() => {
        localStorage.setItem(countKey, element.textContent);
      });
      observer.observe(element, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    });
  }

  window.addEventListener("load", syncLocalStorageWithProductCounts);

  document.addEventListener("DOMContentLoaded", () => {
    const navProductPage = document.getElementById("whole-nav-product-page");
    window.addEventListener("scroll", () => {
      if (navProductPage) navProductPage.style.top = "0";
    });

    const updateActionBoxVisibility = () => {
      const box = document.getElementById("action-box-top-id");
      if (!box) return;
      if (window.scrollY >= 100) {
        box.className = "action-box-top action-box-top-show";
      } else if (window.scrollY <= 500) {
        box.className = "action-box-top action-box-top-hide";
      }
    };
    window.addEventListener("scroll", updateActionBoxVisibility);
    updateActionBoxVisibility();

    const updateActionBoxPosition = () => {
      const actionBox = document.querySelector(".action-box-container");
      if (!actionBox) return;

      if (window.scrollY > 0) {
        actionBox.style.top = "132.60px";
        actionBox.style.padding = "14px 0 31px 24px";
      } else {
        actionBox.style.top = "0px";
        actionBox.style.padding = "8px 0 31px 24px";
      }
    };
    window.addEventListener("scroll", updateActionBoxPosition);
    updateActionBoxPosition();
  });

  document.addEventListener("DOMContentLoaded", () => {
    const tab = document.getElementById("actionBoxToggleTab");
    const modal = document.getElementById("actionBoxModal");
    const modalContent = document.getElementById("actionBoxModalContent");
    const closeButton = document.getElementById("actionBoxModalClose");
    const actionBox = document.querySelector(".action-box-container");
    let actionBoxScrollListenersAttached = false;

    function checkWidthAndToggleTab() {
      if (window.innerWidth <= 1615) {
        if (tab) tab.style.display = "flex";
        if (actionBox && actionBox.parentElement) {
          actionBox.parentElement.style.display = "none";
        }
      } else {
        if (tab) tab.style.display = "none";
        if (modal) modal.classList.remove("open");
        if (actionBox && actionBox.parentElement) {
          actionBox.parentElement.style.display = "";
        }
      }
    }

    function setupActionBoxScrollLogic(container) {
      if (!container || !container.querySelector("#action-box-top-id")) return;

      const updateVisibility = () => {
        const box = container.querySelector("#action-box-top-id");
        if (!box) return;
        if (box.closest(".action-box-modal-content")) {
          box.className = "action-box-top action-box-top-show";
          box.style.transition = "none";
        } else if (window.scrollY >= 100) {
          box.className = "action-box-top action-box-top-show";
        } else if (window.scrollY <= 500) {
          box.className = "action-box-top action-box-top-hide";
        }
      };

      const updatePosition = () => {
        if (container.closest(".action-box-modal-content")) {
          container.style.top = "132.60px";
          container.style.padding = "14px 0 31px 24px";
        } else if (window.scrollY > 0) {
          container.style.top = "132.60px";
          container.style.padding = "14px 0 31px 24px";
        } else {
          container.style.top = "0px";
          container.style.padding = "8px 0 31px 24px";
        }
      };

      if (!actionBoxScrollListenersAttached) {
        window.addEventListener("scroll", updateVisibility);
        window.addEventListener("scroll", updatePosition);
        actionBoxScrollListenersAttached = true;
      }
      updateVisibility();
      updatePosition();
    }

    function restoreActionBox() {
      if (modal) modal.classList.remove("open");
      if (window.innerWidth <= 1615 && tab) tab.style.display = "flex";

      const originalParent = document.querySelector(".body-wrap-top-right");
      if (originalParent && actionBox && !originalParent.contains(actionBox)) {
        originalParent.appendChild(actionBox);
        setupActionBoxScrollLogic(actionBox);
      }
    }

    if (tab) {
      tab.setAttribute("role", "button");
      tab.setAttribute("aria-label", "Show purchase options");
      tab.tabIndex = 0;
      tab.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          tab.click();
        }
      });
      tab.addEventListener("click", () => {
        if (!modal || !actionBox) return;
        modalContent.innerHTML = "";
        modalContent.appendChild(actionBox);
        modal.classList.add("open");
        tab.style.display = "none";
        setupActionBoxScrollLogic(actionBox);
      });
    }

    if (closeButton) closeButton.addEventListener("click", restoreActionBox);
    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) restoreActionBox();
      });
    }

    window.addEventListener("resize", () => {
      if (modal && modal.classList.contains("open")) restoreActionBox();
      checkWidthAndToggleTab();
    });

    checkWidthAndToggleTab();
    setupActionBoxScrollLogic(actionBox);
  });

  document.addEventListener("DOMContentLoaded", () => {
    const cartNumber = document.getElementById("cart-number");
    const modalCartNumber = document.getElementById("modal-cart-number");
    if (!cartNumber || !modalCartNumber) return;

    modalCartNumber.style.color = "#fd384f";
    const syncModalCartNumber = () => {
      modalCartNumber.textContent = cartNumber.textContent;
    };

    syncModalCartNumber();
    const observer = new MutationObserver(syncModalCartNumber);
    observer.observe(cartNumber, {
      childList: true,
      characterData: true,
      subtree: true,
    });
    ["input", "change"].forEach((eventName) => {
      cartNumber.addEventListener(eventName, syncModalCartNumber);
    });
  });

  function optimizeForMobileProduct() {
    const isMobile =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
    if (!isMobile) return;

    document.body.classList.add("mobile-device");
    document.querySelectorAll(".slider-wrapper").forEach((wrapper) => {
      wrapper.style.transform = "translate3d(0, 0, 0)";
    });
  }

  function hideScrollIndicatorOnScrollProduct(sliderWrapper, scrollContainer) {
    let scrollTimeout;
    let isScrolling = false;
    let initialScrollLeft = 0;

    function hideIndicator() {
      requestAnimationFrame(() => {
        sliderWrapper.classList.toggle(
          "scrolled",
          scrollContainer.scrollLeft > 0
        );
      });
    }

    function throttledHideIndicator() {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(hideIndicator, 8);
    }

    scrollContainer.addEventListener("scroll", throttledHideIndicator, {
      passive: true,
    });
    scrollContainer.addEventListener(
      "touchstart",
      () => {
        isScrolling = true;
        initialScrollLeft = scrollContainer.scrollLeft;
      },
      { passive: true }
    );
    scrollContainer.addEventListener(
      "touchmove",
      () => {
        if (
          isScrolling &&
          Math.abs(scrollContainer.scrollLeft - initialScrollLeft) > 5
        ) {
          throttledHideIndicator();
        }
      },
      { passive: true }
    );
    scrollContainer.addEventListener(
      "touchend",
      () => {
        isScrolling = false;
        setTimeout(() => {
          hideIndicator();
        }, 100);
      },
      { passive: true }
    );
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".slider-wrapper").forEach((wrapper) => {
      const scrollContainer = wrapper.querySelector(
        ".recommended-imgs-row-wrap"
      );
      if (scrollContainer) {
        hideScrollIndicatorOnScrollProduct(wrapper, scrollContainer);
      }
    });
    optimizeForMobileProduct();
  });

  document.addEventListener("DOMContentLoaded", () => {
    const accDropdown = document.querySelector(".acc-dropdown");
    const accDropbtn = document.querySelector(".acc-dropbtn");
    const accDropdownContent = document.querySelector(".acc-dropdown-content");
    const personAccountIcon = document.querySelector(".person-account-icon");
    if (!accDropdown || !accDropbtn || !accDropdownContent) return;

    function isTouchDevice() {
      return (
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        navigator.msMaxTouchPoints > 0 ||
        window.TouchEvent !== undefined ||
        window.innerWidth <= 900
      );
    }

    const isMobileScreen = () => window.innerWidth <= 900;
    let isAccDropdownOpen = false;

    function showAccDropdown() {
      accDropdownContent.style.display = "block";
      accDropdown.classList.add("mobile-active");
      isAccDropdownOpen = true;
      accDropdownContent.offsetHeight;

      if (isTouchDevice()) {
        setTimeout(() => {
          accDropdownContent.style.visibility = "visible";
          accDropdownContent.style.opacity = "1";
        }, 0);
      }
    }

    function hideAccDropdown() {
      accDropdownContent.style.display = "none";
      accDropdownContent.style.visibility = "";
      accDropdownContent.style.opacity = "";
      accDropdown.classList.remove("mobile-active");
      isAccDropdownOpen = false;
    }

    if (isTouchDevice() || isMobileScreen()) {
      let touchTimeout;
      let hasTouched = false;

      function handleMobileToggle(event) {
        event.preventDefault();
        event.stopPropagation();
        if (isAccDropdownOpen) hideAccDropdown();
        else showAccDropdown();
      }

      if (isTouchDevice()) {
        accDropbtn.addEventListener("touchstart", (event) => {
          event.stopPropagation();
          hasTouched = true;
        });

        accDropbtn.addEventListener("touchend", (event) => {
          if (!hasTouched) return;
          event.preventDefault();
          event.stopPropagation();
          clearTimeout(touchTimeout);
          touchTimeout = setTimeout(() => {
            if (isAccDropdownOpen) hideAccDropdown();
            else showAccDropdown();
            hasTouched = false;
          }, 50);
        });

        if (personAccountIcon) {
          personAccountIcon.addEventListener("touchstart", (event) => {
            event.stopPropagation();
            event.stopImmediatePropagation();
            hasTouched = true;
          });

          personAccountIcon.addEventListener("touchend", (event) => {
            if (!hasTouched) return;
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
            clearTimeout(touchTimeout);
            touchTimeout = setTimeout(() => {
              if (isAccDropdownOpen) hideAccDropdown();
              else showAccDropdown();
              hasTouched = false;
            }, 50);
          });

          personAccountIcon.addEventListener("click", (event) => {
            if (hasTouched) {
              event.preventDefault();
              event.stopPropagation();
              event.stopImmediatePropagation();
              return;
            }
            handleMobileToggle(event);
          });
        }

        accDropbtn.addEventListener("click", (event) => {
          if (hasTouched) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          handleMobileToggle(event);
        });
      } else {
        accDropbtn.addEventListener("click", handleMobileToggle);
        if (personAccountIcon) {
          personAccountIcon.addEventListener("click", handleMobileToggle);
        }
      }

      document.addEventListener("click", (event) => {
        if (isAccDropdownOpen && !accDropdown.contains(event.target)) {
          hideAccDropdown();
        }
      });
      document.addEventListener("touchstart", (event) => {
        if (isAccDropdownOpen && !accDropdown.contains(event.target)) {
          hideAccDropdown();
        }
      });

      accDropdownContent.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", (event) => {
          event.stopPropagation();
          hideAccDropdown();
        });
        link.addEventListener("touchstart", (event) => {
          event.stopPropagation();
        });
      });
      accDropdownContent.addEventListener("click", (event) => {
        event.stopPropagation();
      });
      accDropdownContent.addEventListener("touchstart", (event) => {
        event.stopPropagation();
      });
      window.addEventListener("resize", hideAccDropdown);
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    const circleMenu = document.querySelector(".circle-menu-background_pp");
    if (!circleMenu) return;

    const isTouchDevice =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      navigator.msMaxTouchPoints > 0;
    // Preserve the existing touch-menu differences on these two product pages.
    const isBeatsPage = productSuffix === "beats";
    const isAutomotivePage = productSuffix === "auto";
    if (!isTouchDevice || (isBeatsPage && window.innerWidth <= 900)) return;

    let isMenuOpen = false;
    const isAccountTarget = (target) =>
      target.closest(".person-account-icon") ||
      target.closest(".acc-dropdown");

    function toggleMenu(event) {
      if (
        event.target.closest(".person-account-icon") ||
        event.target.closest(".acc-dropdown") ||
        event.target.closest(".header-items-container")
      ) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      isMenuOpen = !isMenuOpen;
      circleMenu.classList.toggle("mobile-active", isMenuOpen);
    }

    circleMenu.addEventListener("touchstart", toggleMenu);
    circleMenu.addEventListener("click", toggleMenu);

    document.addEventListener("click", (event) => {
      if (
        isBeatsPage &&
        isAccountTarget(event.target)
      ) {
        return;
      }
      if (isMenuOpen && !circleMenu.contains(event.target)) {
        circleMenu.classList.remove("mobile-active");
        isMenuOpen = false;
      }
    });

    document.addEventListener("touchstart", (event) => {
      if (
        (isBeatsPage || isAutomotivePage) &&
        isAccountTarget(event.target)
      ) {
        return;
      }
      if (isMenuOpen && !circleMenu.contains(event.target)) {
        circleMenu.classList.remove("mobile-active");
        isMenuOpen = false;
      }
    });

    const menuBox = document.querySelector(".circle-menu-hover-box");
    if (menuBox) {
      menuBox.addEventListener("click", (event) => event.stopPropagation());
      menuBox.addEventListener("touchstart", (event) =>
        event.stopPropagation()
      );
    }
  });
})();

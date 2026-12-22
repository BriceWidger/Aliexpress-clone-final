window.addEventListener('DOMContentLoaded', loadImages);

function loadImages() {
  const products = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven'];
  const legacyImagePrefix = 'https://raw.githubusercontent.com/BriceWidger/Aliexpress-clone-v106/refs/heads/main/resources/images/';
  products.forEach((product) => {
    const image = document.getElementById(`cart-product-img-${product.toLowerCase()}`);
    if (!image) return;
    const source = localStorage.getItem(`imgData${product}`) || localStorage.getItem(`imgData${product}_TEMP`);
    if (source) {
      image.src = source.startsWith(legacyImagePrefix)
        ? `/resources/images/${source.slice(legacyImagePrefix.length)}`
        : source;
    } else {
      const productRow = image.closest(`.cart-product-details-wrap-${product.toLowerCase()}`);
      if (productRow) productRow.style.display = 'none';
    }
  });

  const rcCarImage = document.getElementById('cart-product-img-rccar');
  if (rcCarImage) {
    rcCarImage.src = localStorage.getItem('imgDataRCCar') || 'default-image.jpg';
  }

  // Disable hover zoom effects on mobile devices
  disableHoverOnMobile();
}

// Mobile device detection and hover disable functionality
function disableHoverOnMobile() {
  // Mobile device detection
  function isMobileDevice() {
    const touchSupport = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const userAgent = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const screenSize = window.innerWidth <= 768;
    
    // Device is considered mobile if it has touch support AND (mobile user agent OR small screen)
    return touchSupport && (userAgent || screenSize);
  }

  // Only run on mobile devices
  if (isMobileDevice()) {
    console.log('Mobile device detected - disabling hover zoom effects');
    
    const mainImg = document.getElementById('main-img');
    if (mainImg) {
      // Remove the onmousemove attribute on mobile devices
      mainImg.removeAttribute('onmousemove');
      
      // Also hide magnifying glass overlays on mobile devices
      const magOverlays = document.querySelectorAll('[id*="mag-overlay"]');
      magOverlays.forEach(overlay => {
        overlay.style.display = 'none !important';
      });
      
      console.log('Hover zoom effects disabled for mobile device');
    }
  } else {
    console.log('Desktop device detected - preserving hover zoom functionality');
  }
}
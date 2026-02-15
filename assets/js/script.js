'use strict';



/**
 * navbar toggle
 */

const navbar = document.querySelector("[data-navbar]");
const navbarLinks = document.querySelectorAll("[data-nav-link]");
const menuToggleBtn = document.querySelector("[data-menu-toggle-btn]");

menuToggleBtn.addEventListener("click", function () {
  navbar.classList.toggle("active");
  this.classList.toggle("active");
});

for (let i = 0; i < navbarLinks.length; i++) {
  navbarLinks[i].addEventListener("click", function () {
    navbar.classList.toggle("active");
    menuToggleBtn.classList.toggle("active");
  });
}



/**
 * header sticky & back to top
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 100) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
});



/**
 * search box toggle
 */

const searchBtn = document.querySelector("[data-search-btn]");
const searchContainer = document.querySelector("[data-search-container]");
const searchSubmitBtn = document.querySelector("[data-search-submit-btn]");
const searchCloseBtn = document.querySelector("[data-search-close-btn]");

const searchBoxElems = [searchBtn, searchSubmitBtn, searchCloseBtn];

for (let i = 0; i < searchBoxElems.length; i++) {
  searchBoxElems[i].addEventListener("click", function () {
    searchContainer.classList.toggle("active");
    document.body.classList.toggle("active");
  });
}



/**
 * move cycle on scroll
 */

const deliveryBoy = document.querySelector("[data-delivery-boy]");

let deliveryBoyMove = 0;
let lastScrollPos = 0;

window.addEventListener("scroll", function () {

  let deliveryBoyTopPos = deliveryBoy.getBoundingClientRect().top;

  if (deliveryBoyTopPos < 700 && deliveryBoyTopPos > -400) {
    let activeScrollPos = window.scrollY;

    if (lastScrollPos < activeScrollPos) {
      deliveryBoyMove += 1;
    } else {
      deliveryBoyMove -= 1;
    }

    lastScrollPos = activeScrollPos;
    deliveryBoy.style.transform = `translateX(${deliveryBoyMove}px)`;
  }

});



/**
 * Button functionality
 */

// Book A Table buttons
const bookTableButtons = document.querySelectorAll(".btn");

bookTableButtons.forEach(function(btn) {
  if (btn.textContent.includes("Book A Table") || btn.textContent.includes("Reservation")) {
    btn.addEventListener("click", function(e) {
      e.preventDefault();
      // Scroll to book-table section
      const bookTableSection = document.querySelector(".book-table");
      const bookTableForm = document.querySelector(".book-table-form");
      bookTableSection.scrollIntoView({ behavior: "smooth" });
      // Focus on the first input
      setTimeout(() => {
        const firstInput = bookTableForm.querySelector(".input-field");
        firstInput.focus();
      }, 500);
    });
  }
});

// Order Now buttons
const orderButtons = document.querySelectorAll(".btn");
const foodMenuButtons = document.querySelectorAll(".food-menu-btn");

orderButtons.forEach(function(btn) {
  if (btn.textContent.includes("Order Now")) {
    btn.addEventListener("click", function(e) {
      e.preventDefault();
      alert("Thank you for your interest! Please call us at +91 98765 43210 to place your order.");
    });
  }
});

foodMenuButtons.forEach(function(btn) {
  btn.addEventListener("click", function(e) {
    e.preventDefault();
    const card = this.closest(".food-menu-card");
    const itemName = card.querySelector(".card-title").textContent;
    const price = card.querySelector(".price").textContent;
    alert(`Great choice! You selected:\n${itemName}\nPrice: ${price}\n\nCall us at +91 98765 43210 to complete your order!`);
  });
});

// Filter buttons — scroll to category section
const filterButtons = document.querySelectorAll(".filter-btn");

const categoryMap = {
  "pizza": "cat-pizza",
  "burger": "cat-burger",
  "drinks": "cat-drinks",
  "sandwich": "cat-sandwich",
  "sides": "cat-sides"
};

filterButtons.forEach(function(btn) {
  btn.addEventListener("click", function() {
    filterButtons.forEach(b => b.classList.remove("active"));
    this.classList.add("active");
    const label = this.textContent.trim().toLowerCase();
    const targetId = categoryMap[label];
    if (targetId) {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  });
});


/**
 * Promo auto-slide
 */

const promoList = document.querySelector(".promo-list.has-scrollbar");

if (promoList) {
  let promoAutoSlide;
  let promoCurrentIndex = 0;
  const promoItems = promoList.querySelectorAll(".promo-item");
  const PROMO_SLIDE_INTERVAL = 3000;

  function slideToNext() {
    promoCurrentIndex++;
    if (promoCurrentIndex >= promoItems.length) {
      promoCurrentIndex = 0;
    }
    const target = promoItems[promoCurrentIndex];
    promoList.scrollTo({
      left: target.offsetLeft - promoList.offsetLeft,
      behavior: "smooth"
    });
  }

  function startPromoSlide() {
    promoAutoSlide = setInterval(slideToNext, PROMO_SLIDE_INTERVAL);
  }

  function stopPromoSlide() {
    clearInterval(promoAutoSlide);
  }

  // Pause on hover/touch
  promoList.addEventListener("mouseenter", stopPromoSlide);
  promoList.addEventListener("mouseleave", startPromoSlide);
  promoList.addEventListener("touchstart", stopPromoSlide, { passive: true });
  promoList.addEventListener("touchend", function() {
    setTimeout(startPromoSlide, 2000);
  });

  // Sync index when user scrolls manually
  promoList.addEventListener("scroll", function() {
    const scrollLeft = promoList.scrollLeft;
    let closestIndex = 0;
    let closestDist = Infinity;
    promoItems.forEach(function(item, i) {
      const dist = Math.abs(item.offsetLeft - promoList.offsetLeft - scrollLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closestIndex = i;
      }
    });
    promoCurrentIndex = closestIndex;
  });

  startPromoSlide();
}


// Book a Table form submission
const bookTableForm = document.querySelector(".book-table-form");

if (bookTableForm) {
  bookTableForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    const name = this.querySelector('input[name="full_name"]').value;
    const email = this.querySelector('input[name="email_address"]').value;
    const person = this.querySelector('select[name="total_person"]').value;
    const date = this.querySelector('input[name="booking_date"]').value;
    const message = this.querySelector('textarea[name="message"]').value;
    
    alert(`Thank you ${name}!\n\nYour table reservation request has been received.\n\nDetails:\nPerson: ${person}\nDate: ${date}\nEmail: ${email}\n\nWe will contact you shortly to confirm your reservation!`);
    
    // Reset form
    this.reset();
  });
}



/**
 * Fade-in on scroll (IntersectionObserver)
 */

(function () {
  // Auto-assign fade classes to key elements
  const fadeTargets = [
    { selector: '.hero-subtitle', cls: 'fade-in' },
    { selector: '.hero-title', cls: 'fade-in' },
    { selector: '.hero-text', cls: 'fade-in' },
    { selector: '.hero .btn', cls: 'fade-in' },
    { selector: '.promo-item', cls: 'fade-in-scale' },
    { selector: '.about-banner', cls: 'fade-in-left' },
    { selector: '.about-content', cls: 'fade-in-right' },
    { selector: '.section-subtitle', cls: 'fade-in' },
    { selector: '.section-title', cls: 'fade-in' },
    { selector: '.section-text', cls: 'fade-in' },
    { selector: '.food-menu-list > li', cls: 'fade-in-scale' },
    { selector: '.fiter-list', cls: 'fade-in' },
    { selector: '.cta-content', cls: 'fade-in-left' },
    { selector: '.cta-banner', cls: 'fade-in-right' },
    { selector: '.delivery-content', cls: 'fade-in-left' },
    { selector: '.delivery-banner', cls: 'fade-in-right' },
    { selector: '.testi-item', cls: 'fade-in-scale' },
    { selector: '.banner-item', cls: 'fade-in-scale' },
    { selector: '.blog-card', cls: 'fade-in' },
    { selector: '.contact-form-wrapper', cls: 'fade-in-left' },
    { selector: '.contact-details', cls: 'fade-in-right' },
    { selector: '.contact-banner', cls: 'fade-in' },
    { selector: '.footer-brand', cls: 'fade-in' },
    { selector: '.footer-list', cls: 'fade-in' },
    { selector: '.contact-card', cls: 'fade-in-scale' },
    { selector: '.contact-map-block', cls: 'fade-in' },
    { selector: '.pagination-controls', cls: 'fade-in' },
  ];

  fadeTargets.forEach(function (t) {
    document.querySelectorAll(t.selector).forEach(function (el) {
      if (!el.classList.contains('fade-in') &&
          !el.classList.contains('fade-in-left') &&
          !el.classList.contains('fade-in-right') &&
          !el.classList.contains('fade-in-scale')) {
        el.classList.add(t.cls);
      }
    });
  });

  // Add stagger to grid containers
  document.querySelectorAll('.food-menu-list, .blog-list, .banner-list, .contact-cards-row').forEach(function (el) {
    el.classList.add('stagger-children');
  });

  // Observe all fade elements
  const allFadeEls = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-scale');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    allFadeEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    allFadeEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }
})();
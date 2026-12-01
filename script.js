/* ============================================================
   VELARIS Hero — vanilla JS only
   1) Animation trigger (progressive enhancement, no-JS safe)
   2) Mobile navigation
   3) Subtle mouse parallax on background layers
   ============================================================ */

(function () {
  'use strict';

  var doc = document.documentElement;
  doc.classList.add('has-js');

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1) Start the entrance choreography ---------- */
  function startShow() {
    doc.classList.add('anim-in');
  }

  if (reducedMotion) {
    startShow(); // skip choreography, show settled scene immediately
  } else if (document.readyState === 'complete') {
    requestAnimationFrame(startShow);
  } else {
    window.addEventListener('load', function () { requestAnimationFrame(startShow); }, { once: true });
  }
  // Safety net: never leave the scene hidden if `load` stalls
  setTimeout(startShow, 1800);

  /* ---------- 2) Mobile navigation ---------- */
  var toggle = document.getElementById('navToggle');
  var menu = document.getElementById('mobileMenu');

  if (toggle && menu) {
    var closeMenu = function () {
      document.body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    };

    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 992) closeMenu();
    });
  }

  /* ---------- 3) Mouse parallax (desktop, fine pointers only) ---------- */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var hero = document.getElementById('hero');

  if (!reducedMotion && finePointer && hero) {
    var layers = Array.prototype.slice.call(hero.querySelectorAll('.parallax'));

    if (layers.length) {
      var tx = 0, ty = 0;   // target
      var cx = 0, cy = 0;   // current (lerped)
      var raf = null;

      var tick = function () {
        cx += (tx - cx) * 0.06;
        cy += (ty - cy) * 0.06;

        for (var i = 0; i < layers.length; i++) {
          var depth = parseFloat(layers[i].getAttribute('data-depth')) || 8;
          layers[i].style.transform =
            'translate3d(' + (-cx * depth).toFixed(2) + 'px, ' +
            (-cy * depth * 0.5).toFixed(2) + 'px, 0)';
        }

        if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) {
          raf = requestAnimationFrame(tick);
        } else {
          raf = null;
        }
      };

      hero.addEventListener('mousemove', function (e) {
        var r = hero.getBoundingClientRect();
        tx = (e.clientX - r.left) / r.width - 0.5;
        ty = (e.clientY - r.top) / r.height - 0.5;
        if (!raf) raf = requestAnimationFrame(tick);
      });

      hero.addEventListener('mouseleave', function () {
        tx = 0; ty = 0;
        if (!raf) raf = requestAnimationFrame(tick);
      });
    }
  }
})();
// brands
document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".luxury-brand-section");

    if (!section) return;

    const cards = section.querySelectorAll(".brand-card");
    const dots = section.querySelectorAll(".carousel-dot");

    const prevBtn = section.querySelector(".carousel-arrow.prev");
    const nextBtn = section.querySelector(".carousel-arrow.next");

    const brandName = section.querySelector(".active-brand-name");
    const exploreBtn = section.querySelector(".brand-explore-btn");


    // BRAND DETAILS

    const brands = [
        {
            name: "BMW",
            link: "brands.html"
        },
        {
            name: "MERCEDES-BENZ",
            link: "brands.html"
        },
        {
            name: "AUDI",
            link: "brands.html"
        },
        {
            name: "PORSCHE",
            link: "brands.html"
        },
        {
            name: "LAMBORGHINI",
            link: "brands.html"
        },
        {
            name: "FERRARI",
            link: "brands.html"
        }
    ];


    let currentIndex = 0;


    // UPDATE CAROUSEL

    function updateCarousel(index) {

        currentIndex = (index + cards.length) % cards.length;


        // UPDATE CARD POSITIONS

        cards.forEach((card, i) => {

            const offset =
                (i - currentIndex + cards.length) % cards.length;

            card.classList.remove(
                "center",
                "left-1",
                "left-2",
                "right-1",
                "right-2",
                "hidden"
            );


            if (offset === 0) {

                card.classList.add("center");

            }

            else if (offset === 1) {

                card.classList.add("right-1");

            }

            else if (offset === 2) {

                card.classList.add("right-2");

            }

            else if (offset === cards.length - 1) {

                card.classList.add("left-1");

            }

            else if (offset === cards.length - 2) {

                card.classList.add("left-2");

            }

            else {

                card.classList.add("hidden");

            }

        });


        // UPDATE BRAND NAME

        brandName.style.opacity = "0";

        exploreBtn.style.opacity = "0";


        setTimeout(() => {

            brandName.textContent = brands[currentIndex].name;

            exploreBtn.href = brands[currentIndex].link;

            brandName.style.opacity = "1";

            exploreBtn.style.opacity = "1";

        }, 200);


        // UPDATE DOTS

        dots.forEach((dot, i) => {

            dot.classList.toggle(
                "active",
                i === currentIndex
            );

        });

    }


    // NEXT ARROW

    nextBtn.addEventListener("click", function () {

        updateCarousel(currentIndex + 1);

    });


    // PREVIOUS ARROW

    prevBtn.addEventListener("click", function () {

        updateCarousel(currentIndex - 1);

    });


    // IMAGE CLICK

    cards.forEach((card, i) => {

        card.addEventListener("click", function () {

            updateCarousel(i);

        });

    });


    // DOT CLICK

    dots.forEach((dot, i) => {

        dot.addEventListener("click", function () {

            updateCarousel(i);

        });

    });


    // KEYBOARD SUPPORT

    document.addEventListener("keydown", function (e) {

        if (e.key === "ArrowRight") {

            updateCarousel(currentIndex + 1);

        }

        else if (e.key === "ArrowLeft") {

            updateCarousel(currentIndex - 1);

        }

    });


    // MOBILE SWIPE

    let touchStartX = 0;
    let touchEndX = 0;

    const carousel = section.querySelector(".luxury-carousel");


    carousel.addEventListener("touchstart", function (e) {

        touchStartX = e.changedTouches[0].screenX;

    }, { passive: true });


    carousel.addEventListener("touchend", function (e) {

        touchEndX = e.changedTouches[0].screenX;

        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) > 50) {

            if (difference > 0) {

                updateCarousel(currentIndex + 1);

            } else {

                updateCarousel(currentIndex - 1);

            }

        }

    }, { passive: true });


    // INITIAL DISPLAY

    updateCarousel(0);

});

document.addEventListener("DOMContentLoaded", function () {
  const stack = document.querySelector(".luxury-stack");

  if (!stack) return;

  let moving = false;

  function moveNextCard() {
    if (moving) return;

    const cards = stack.querySelectorAll(".luxury-card");

    if (cards.length < 2) return;

    moving = true;

    const firstCard = cards[0];
    firstCard.classList.add("swap");

    setTimeout(function () {
      stack.appendChild(firstCard);
      firstCard.classList.remove("swap");
      moving = false;
    }, 800);
  }

  // Automatic movement every 3 seconds
  setInterval(moveNextCard, 3000);

  // Click pannalum next card move aagum
  stack.addEventListener("click", moveNextCard);
});
// cars


// aboutpage

document.addEventListener("DOMContentLoaded", function () {

    const aboutStack = document.querySelector(".about-stack");

    if (!aboutStack) return;

    let isAnimating = false;

    // Reverse card order
    const aboutCards = Array.from(aboutStack.children)
        .reverse();

    aboutCards.forEach((card) => {
        aboutStack.appendChild(card);
    });


    // MOVE CARD FUNCTION
    function moveAboutCard(card) {

        if (isAnimating) return;

        if (!card || !card.classList.contains("about-cart")) return;

        isAnimating = true;

        card.classList.add("swap");

        card.addEventListener("animationend", function handler() {

            card.removeEventListener("animationend", handler);

            card.classList.remove("swap");

            // Move animated card to first position
            aboutStack.insertBefore(
                card,
                aboutStack.firstElementChild
            );

            isAnimating = false;

        });

    }


    // AUTOMATIC CARD ANIMATION
    const aboutAutoplayInterval = setInterval(function () {

        if (isAnimating) return;

        const lastCard = aboutStack.lastElementChild;

        moveAboutCard(lastCard);

    }, 4000);


    // CLICK TO MOVE CARD
    aboutStack.addEventListener("click", function (e) {

        const card = e.target.closest(".about-cart");

        if (!card || isAnimating) return;

        moveAboutCard(card);

    });

});

// cars


// brands
document.addEventListener("DOMContentLoaded", function () {

    const wrapper = document.querySelector(".lce-brand-wrapper");

    if (!wrapper) {
        console.log("Brand wrapper not found!");
        return;
    }

    wrapper.addEventListener("click", function (event) {

        // VIEW DETAILS BUTTON
        const viewButton = event.target.closest(".lce-view-btn");

        if (viewButton) {

            const card = viewButton.closest(".lce-brand-card");

            if (card) {
                card.classList.add("lce-active");
            }

            return;
        }


        // CLOSE DETAILS BUTTON
        const closeButton = event.target.closest(".lce-close-btn");

        if (closeButton) {

            const card = closeButton.closest(".lce-brand-card");

            if (card) {
                card.classList.remove("lce-active");
            }

        }

    });

    console.log("Luxury Car Details JavaScript Loaded!");

});

// explorepage



// detailspage

document.addEventListener("DOMContentLoaded", function () {

    const lceCarButtons = document.querySelectorAll(
        ".lce-feature-image-btn"
    );

    const lceCarData = {
        bmw: {
            brand: "BMW",
            model: "M4 Competition",
            image: "car20.jpg",
            about: "The BMW M4 Competition combines bold styling, powerful engineering and exceptional driving performance.",
            engine: "3.0L Twin-Turbo",
            power: "503 HP",
            speed: "250 km/h",
            acceleration: "3.9 Seconds",
            performance: "BMW M4 offers powerful acceleration, responsive handling and advanced driving technology."
        },

        mercedes: {
            brand: "Mercedes-Benz",
            model: "AMG GT 63",
            image: "car21.jpg",
            about: "Mercedes-Benz combines luxury, comfort and innovation with impressive performance.",
            engine: "4.0L V8",
            power: "577 HP",
            speed: "315 km/h",
            acceleration: "3.2 Seconds",
            performance: "AMG GT 63 delivers powerful acceleration, confident handling and advanced technology."
        },

        audi: {
            brand: "Audi",
            model: "RS e-tron GT",
            image: "car22.jpg",
            about: "Audi combines modern design, advanced technology and premium comfort.",
            engine: "Dual Electric Motors",
            power: "671 HP",
            speed: "250 km/h",
            acceleration: "3.3 Seconds",
            performance: "Electric power delivers instant response and smooth acceleration."
        },

        ferrari: {
            brand: "Ferrari",
            model: "296 GTB",
            image: "car23.jpg",
            about: "Ferrari is famous for Italian design, racing heritage and extraordinary sports cars.",
            engine: "3.0L V6 Hybrid",
            power: "819 HP",
            speed: "330 km/h",
            acceleration: "2.9 Seconds",
            performance: "Ferrari combines hybrid power with thrilling acceleration and responsive handling."
        },

        lamborghini: {
            brand: "Lamborghini",
            model: "Huracan Tecnica",
            image: "car24.jpg",
            about: "Lamborghini is known for dramatic styling, powerful engines and bold supercar design.",
            engine: "5.2L V10",
            power: "631 HP",
            speed: "325 km/h",
            acceleration: "3.2 Seconds",
            performance: "The V10 engine delivers an exciting driving experience and sharp handling."
        },

        porsche: {
            brand: "Porsche",
            model: "911 Carrera",
            image: "car25.jpg",
            about: "Porsche is celebrated for timeless sports car design and precision engineering.",
            engine: "3.0L Twin-Turbo Flat-6",
            power: "388 HP",
            speed: "295 km/h",
            acceleration: "4.1 Seconds",
            performance: "Porsche offers balanced handling, responsive acceleration and a refined driving experience."
        }
    };

    lceCarButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const carName = button.getAttribute("data-car");
            const car = lceCarData[carName];

            if (!car) {
                console.log("Car not found:", carName);
                return;
            }

            document.getElementById("lce-feature-brand").textContent = car.brand;
            document.getElementById("lce-feature-model").textContent = car.model;
            document.getElementById("lce-feature-main-image").src = car.image;
            document.getElementById("lce-feature-about").textContent = car.about;

            document.getElementById("lce-feature-engine").textContent = car.engine;
            document.getElementById("lce-feature-power").textContent = car.power;
            document.getElementById("lce-feature-speed").textContent = car.speed;
            document.getElementById("lce-feature-acceleration").textContent = car.acceleration;

            document.getElementById("lce-feature-performance").textContent = car.performance;

            document.querySelectorAll(".lce-feature-card").forEach(function(card) {
                card.classList.remove("lce-selected");
            });

            button.closest(".lce-feature-card").classList.add("lce-selected");

        });

    });

    // DEFAULT BMW SELECTION
    const bmwButton = document.querySelector(
        '.lce-feature-image-btn[data-car="bmw"]'
    );

    if (bmwButton) {
        bmwButton.click();
    }

});
// faq

document.addEventListener("DOMContentLoaded", function () {

    const lceFaqQuestions = document.querySelectorAll(
        ".lce-faq-question"
    );

    lceFaqQuestions.forEach(function(question) {

        question.addEventListener("click", function() {

            const answer = question.nextElementSibling;

            // Close other FAQ answers
            lceFaqQuestions.forEach(function(otherQuestion) {

                if (otherQuestion !== question) {

                    otherQuestion.classList.remove("lce-faq-active");

                    otherQuestion.nextElementSibling.style.maxHeight = null;

                }

            });

            // Toggle selected FAQ
            question.classList.toggle("lce-faq-active");

            if (question.classList.contains("lce-faq-active")) {

                answer.style.maxHeight = answer.scrollHeight + "px";

            } else {

                answer.style.maxHeight = null;

            }

        });

    });

});

// aboutcarosel

document.addEventListener("DOMContentLoaded", function () {

    const scene = document.querySelector(".lce-orbit-scene");
    const dragArea = document.getElementById("lceOrbitDrag");
    const carousel = document.getElementById("lceOrbitCarousel");
    const cards = document.querySelectorAll(".lce-orbit-card");

    if (!scene || !dragArea || !carousel || cards.length === 0) {
        return;
    }

    const radius = 330;
    const total = cards.length;

    let rotationY = 0;
    let rotationX = -8;

    let isDragging = false;
    let startX = 0;
    let startY = 0;

    let lastTime = 0;
    let animationFrame;

    // Arrange images in a 3D circle

    cards.forEach(function (card, index) {

        const angle = index * (360 / total);

        card.style.transform =
            `rotateY(${angle}deg) translateZ(${radius}px)`;

    });

    // Smooth automatic rotation

    function animate(time) {

        if (!isDragging) {

            if (lastTime) {
                rotationY += (time - lastTime) * 0.008;
            }

        }

        lastTime = time;

        carousel.style.transform =
            `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;

        animationFrame = requestAnimationFrame(animate);

    }

    animationFrame = requestAnimationFrame(animate);

    // Mouse and touch drag

    dragArea.addEventListener("pointerdown", function (event) {

        isDragging = true;

        startX = event.clientX;
        startY = event.clientY;

        lastTime = 0;

        dragArea.setPointerCapture(event.pointerId);

    });

    dragArea.addEventListener("pointermove", function (event) {

        if (!isDragging) return;

        const changeX = event.clientX - startX;
        const changeY = event.clientY - startY;

        rotationY += changeX * 0.7;
        rotationX -= changeY * 0.3;

        rotationX = Math.max(-35, Math.min(35, rotationX));

        startX = event.clientX;
        startY = event.clientY;

    });

    function stopDrag() {

        isDragging = false;
        lastTime = 0;

    }

    dragArea.addEventListener("pointerup", stopDrag);
    dragArea.addEventListener("pointercancel", stopDrag);

});

// brandslides

var container, carousel, item;
var radius, itemLength, rY;

var mouseX = 0;
var mouseY = 0;
var autoRotation = 0;

$(window).on("load", init);

function init() {

    container = $('.brand-content-container');
    carousel = $('.brand-carousel-container');
    item = $('.brand-carousel-item');

    itemLength = item.length;
    rY = 360 / itemLength;

    radius = Math.round(
        250 / Math.tan(Math.PI / itemLength)
    );

    TweenMax.set(container, {
        perspective: 1000
    });

    TweenMax.set(carousel, {
        z: -radius,
        rotationY: 0
    });

    // POSITION CARDS

    for (var i = 0; i < itemLength; i++) {

        var currentItem = item.eq(i);
        var currentBlock = currentItem.find('.brand-carousel-inner');

        TweenMax.set(currentItem, {
            rotationY: rY * i,
            z: radius,
            transformOrigin: "50% 50% " + (-radius) + "px",
            autoAlpha: 1
        });

        // ENTRANCE ANIMATION

        TweenMax.set(currentBlock, {
            x: -1000,
            y: 0,
            z: -800,
            rotationX: 0,
            rotationY: 0,
            scale: 0.7,
            autoAlpha: 0
        });

        TweenMax.to(currentBlock, 1.5, {
            x: 0,
            y: 0,
            z: 0,
            scale: 1,
            autoAlpha: 1,
            delay: i * 0.15,
            ease: Expo.easeOut
        });

    }

    // AUTOMATIC ROTATION

    TweenMax.to(carousel, 15, {
        rotationY: -360,
        repeat: -1,
        ease: Linear.easeNone
    });

    window.addEventListener("mousemove", onMouseMove);

}


// MOUSE MOVEMENT

function onMouseMove(event) {

    mouseX = (
        event.clientX - window.innerWidth / 2
    ) / (window.innerWidth / 2);

    mouseY = (
        event.clientY - window.innerHeight / 2
    ) / (window.innerHeight / 2);

}

// BRAND BASED MODEL SELECTION

const bookingModels = {
    "BMW": ["3 Series", "5 Series", "7 Series", "X5", "X7"],
    "Mercedes-Benz": ["C-Class", "E-Class", "S-Class", "GLC", "GLE"],
    "Audi": ["A4", "A6", "A8", "Q5", "Q7"],
    "Porsche": ["911 Carrera", "Panamera", "Cayenne", "Macan"],
    "Ferrari": ["Roma", "296 GTB", "SF90 Stradale"],
    "Lamborghini": ["Huracan", "Revuelto", "Urus"]
};

document.getElementById("bookingBrand").addEventListener("change", function () {

    let model = document.getElementById("bookingModel");

    model.innerHTML = '<option value="" disabled selected>Select Model</option>';

    bookingModels[this.value].forEach(function (car) {
        let option = document.createElement("option");
        option.value = car;
        option.textContent = car;
        model.appendChild(option);
    });

});


// RESET


document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("luxuryBookingForm");
    const bookingModal = document.getElementById("carEnquiryModal");

    // BOOKING FORM SUBMIT
    bookingForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Your enquiry has been submitted successfully!");

        this.reset();

        // Close popup
        const modalInstance =
            bootstrap.Modal.getOrCreateInstance(bookingModal);

        modalInstance.hide();

    });

});

document.addEventListener("DOMContentLoaded", function () {

    const btn = document.getElementById("openBookingModal");
    const popup = document.getElementById("carEnquiryModal");

    btn.addEventListener("click", function () {

        alert("Bootstrap status: " + typeof bootstrap);

        const modal = new bootstrap.Modal(popup);
        modal.show();

    });

});

// aboutteam


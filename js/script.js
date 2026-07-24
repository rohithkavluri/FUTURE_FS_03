/* 
   Spice Garden Restaurant - Common Scripts
   Handles Loader, Sticky Nav, Mobile Menu, Scroll Reveal, Back-to-Top, and Testimonial Slider
*/

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. Page Preloader
    // ==========================================
    const preloader = document.getElementById("preloader");
    if (preloader) {
        window.addEventListener("load", () => {
            // Smooth fade out
            preloader.style.opacity = "0";
            preloader.style.visibility = "hidden";
            setTimeout(() => {
                preloader.remove();
            }, 600);
        });
        
        // Fail-safe: if window load event doesn't trigger quickly, remove it after 3s
        setTimeout(() => {
            if (preloader.parentNode) {
                preloader.style.opacity = "0";
                preloader.style.visibility = "hidden";
                setTimeout(() => preloader.remove(), 600);
            }
        }, 3000);
    }

    // ==========================================
    // 2. Sticky Navigation Bar
    // ==========================================
    const header = document.querySelector(".header");
    const checkHeaderSticky = () => {
        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    };
    
    window.addEventListener("scroll", checkHeaderSticky);
    checkHeaderSticky(); // Initial check in case of page refresh mid-scroll

    // ==========================================
    // 3. Mobile Hamburger Menu
    // ==========================================
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
            
            // Toggle page scroll lock
            if (navMenu.classList.contains("active")) {
                document.body.style.overflow = "hidden";
            } else {
                document.body.style.overflow = "";
            }
        });

        // Close menu drawer when clicking a link
        const navLinks = document.querySelectorAll(".nav-link");
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
                document.body.style.overflow = "";
            });
        });

        // Close menu drawer when clicking outside the menu panel
        document.addEventListener("click", (e) => {
            if (navMenu.classList.contains("active") && 
                !navMenu.contains(e.target) && 
                !hamburger.contains(e.target)) {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
                document.body.style.overflow = "";
            }
        });
    }

    // ==========================================
    // 4. Highlight Active Navigation Links
    // ==========================================
    const currentPath = window.location.pathname;
    let pageName = currentPath.substring(currentPath.lastIndexOf("/") + 1);
    
    // Default to index.html if empty path
    if (pageName === "" || pageName === "/") {
        pageName = "index.html";
    }

    const navLinks = document.querySelectorAll(".nav-link");
    let activeFound = false;

    navLinks.forEach(link => {
        const linkHref = link.getAttribute("href");
        if (linkHref === pageName) {
            link.classList.add("active");
            activeFound = true;
        } else {
            link.classList.remove("active");
        }
    });

    // Highlight Home link if no specific match
    if (!activeFound && navLinks.length > 0) {
        navLinks[0].classList.add("active");
    }

    // ==========================================
    // 5. Scroll Reveal Intersection Observer
    // ==========================================
    const revealElements = document.querySelectorAll(".reveal");
    
    if ("IntersectionObserver" in window && revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    // Unobserve after revealing to prevent repeated triggering
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12, // Trigger when 12% of the element is visible
            rootMargin: "0px 0px -50px 0px" // Trigger slightly before it enters full viewport
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for older browsers: show elements immediately
        revealElements.forEach(element => {
            element.classList.add("revealed");
        });
    }

    // ==========================================
    // 6. Back-to-Top Button
    // ==========================================
    const backToTopBtn = document.querySelector(".back-to-top");
    
    if (backToTopBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add("active");
            } else {
                backToTopBtn.classList.remove("active");
            }
        });

        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // ==========================================
    // 7. Testimonials Carousel Slider (Home Page)
    // ==========================================
    const testimonialSlider = document.querySelector(".testimonials-container");
    const slides = document.querySelectorAll(".testimonial-slide");
    const dotsContainer = document.querySelector(".testimonials-dots");
    
    if (testimonialSlider && slides.length > 0 && dotsContainer) {
        let currentSlideIndex = 0;
        let slideTimer;
        
        // Dynamically create dots matching slides count
        dotsContainer.innerHTML = "";
        slides.forEach((_, idx) => {
            const dot = document.createElement("span");
            dot.classList.add("dot");
            if (idx === 0) dot.classList.add("active");
            dot.addEventListener("click", () => {
                goToSlide(idx);
                resetSlideTimer();
            });
            dotsContainer.appendChild(dot);
        });
        
        const dots = document.querySelectorAll(".dot");

        const updateDots = () => {
            dots.forEach((dot, idx) => {
                if (idx === currentSlideIndex) {
                    dot.classList.add("active");
                } else {
                    dot.classList.remove("active");
                }
            });
        };

        const goToSlide = (index) => {
            currentSlideIndex = index;
            testimonialSlider.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
            updateDots();
        };

        const nextSlide = () => {
            let nextIndex = currentSlideIndex + 1;
            if (nextIndex >= slides.length) {
                nextIndex = 0;
            }
            goToSlide(nextIndex);
        };

        const startSlideTimer = () => {
            slideTimer = setInterval(nextSlide, 5000); // Autoslide every 5 seconds
        };

        const resetSlideTimer = () => {
            clearInterval(slideTimer);
            startSlideTimer();
        };

        startSlideTimer();

        // Pause slideshow on hover
        const testimonialsSection = document.querySelector(".testimonials-slider");
        if (testimonialsSection) {
            testimonialsSection.addEventListener("mouseenter", () => clearInterval(slideTimer));
            testimonialsSection.addEventListener("mouseleave", startSlideTimer);
        }
    }
});

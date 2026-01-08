// Background Image Slider for Institutions Section
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide")
  let currentSlide = 0

  function showNextSlide() {
    // Remove active class from current slide
    slides[currentSlide].classList.remove("active")

    // Move to next slide
    currentSlide = (currentSlide + 1) % slides.length

    // Add active class to new slide
    slides[currentSlide].classList.add("active")
  }

  // Change slide every 6 seconds
  if (slides.length > 1) {
    setInterval(showNextSlide, 6000)
  }

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Form submission handler
  const contactForm = document.querySelector(".form")
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault()

      // Get form data
      const formData = new FormData(this)
      const data = Object.fromEntries(formData)

      // Simple validation
      const requiredFields = ["name", "email", "subject", "message"]
      const missingFields = requiredFields.filter((field) => !data[field] || data[field].trim() === "")

      if (missingFields.length > 0) {
        alert("Please fill in all required fields: " + missingFields.join(", "))
        return
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(data.email)) {
        alert("Please enter a valid email address.")
        return
      }

      // Simulate form submission
      alert("Thank you for your message! We will get back to you soon.")
      this.reset()
    })
  }

  // Mobile menu toggle (basic implementation)
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn")
  const navMenu = document.querySelector(".nav-menu")

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      navMenu.style.display = navMenu.style.display === "flex" ? "none" : "flex"
      navMenu.style.position = "absolute"
      navMenu.style.top = "100%"
      navMenu.style.left = "0"
      navMenu.style.right = "0"
      navMenu.style.backgroundColor = "var(--background)"
      navMenu.style.flexDirection = "column"
      navMenu.style.padding = "1rem"
      navMenu.style.border = "1px solid var(--border)"
      navMenu.style.borderTop = "none"
    })
  }

  // Add hover effects to cards
  const cards = document.querySelectorAll(".institution-card, .feature-card, .value-card")
  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-2px)"
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)"
    })
  })

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe elements for animation
  const animatedElements = document.querySelectorAll(".institution-card, .feature-card, .value-card, .step-card")
  animatedElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })
})


const cardContainer = document.querySelector('.card-container');
const closeBtn = document.querySelector('.close-btn');
const displayover = document.querySelector('.displayover');

closeBtn.addEventListener('click', () => {
  cardContainer.style.display = 'none';
});

displayover.addEventListener('click', () => {
  cardContainer.style.display = 'none';
});






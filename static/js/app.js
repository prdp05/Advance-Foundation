document.addEventListener('DOMContentLoaded', function() {
  const sectionHeaderAdvance = document.querySelector('.section-header-advance');
  const sectionHeaderAbout = document.querySelector('section-header-about')
  const sectionText = document.querySelector('.section-text');
  const badgeLeft = document.querySelector('.badge-head-left');
  const badgeRight = document.querySelector('.badge-head-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        sectionHeaderAdvance.classList.add('is-visible');
        sectionText.classList.add('is-visible');
        sectionHeaderAbout.classList.add('is-visible')
      } else {
        sectionHeaderAdvance.classList.remove('is-visible');
        sectionText.classList.remove('is-visible');
        sectionHeaderAbout.classList.remove('is-visible')
      }
    });
  }, {
    rootMargin: '-50% 0px -50% 0px'
  });

  observer.observe(sectionHeaderAdvance);
  observer.observe(sectionText);
  observer.observe(sectionHeaderAbout);
});
 //for animation
document.addEventListener('DOMContentLoaded', function() {
  const sectionHeader = document.querySelector('.section-header');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        sectionHeader.classList.add('is-visible');
      } else {
        sectionHeader.classList.remove('is-visible');
      }
    });
  }, {
    rootMargin: '-50% 0px -50% 0px'
  });

  observer.observe(sectionHeader);
});

// Add animation class on scroll
const imageCardsItems = document.querySelectorAll('.image-cards-item');

function observeImageCards() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate__animated', 'animate__fadeInUp');
      }
    });
  }, {
    threshold: 0.5,
  });

  imageCardsItems.forEach((item) => {
    observer.observe(item);
  });
}

observeImageCards();



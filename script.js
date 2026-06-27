const revealElements = document.querySelectorAll('.reveal');
const navLinks = document.querySelectorAll('.side-nav a');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealElements.forEach((element) => revealObserver.observe(element));

const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const activeLink = document.querySelector(`.side-nav a[href="#${entry.target.id}"]`);
    if (entry.isIntersecting && activeLink) {
      navLinks.forEach((link) => link.classList.remove('is-active'));
      activeLink.classList.add('is-active');
    }
  });
}, { rootMargin: '-42% 0px -48% 0px' });

sections.forEach((section) => navObserver.observe(section));

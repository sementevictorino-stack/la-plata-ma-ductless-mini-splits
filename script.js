// Smooth scroll for menu links
const menuLinks = document.querySelectorAll('nav ul li a');
menuLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
    }
  });
});
// Floating CTA always visible on scroll
window.addEventListener('scroll', function() {
  const cta = document.getElementById('floating-cta');
  if (window.scrollY > 60) {
    cta.style.boxShadow = '0 4px 16px rgba(26,0,51,0.18)';
  } else {
    cta.style.boxShadow = '0 2px 12px rgba(26,0,51,0.12)';
  }
});

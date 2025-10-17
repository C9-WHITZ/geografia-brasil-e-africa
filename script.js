// Scroll suave de botão e menu
function scrollToSection() {
  document.getElementById("influencias").scrollIntoView({ behavior: "smooth" });
}

// Scroll suave para menu
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Mostrar elementos e botão topo ao rolar
document.addEventListener("DOMContentLoaded", () => {
  const fadeElements = document.querySelectorAll('.fade-in, .fade-in-up');
  const btnTop = document.getElementById('btnTop');

  function showOnScroll() {
    const windowHeight = window.innerHeight;
    fadeElements.forEach(el => {
      const position = el.getBoundingClientRect().top;
      if(position < windowHeight - 100){ el.classList.add('show'); }
    });

    if(window.scrollY > 300) { btnTop.style.display = 'block'; }
    else { btnTop.style.display = 'none'; }
  }

  window.addEventListener('scroll', showOnScroll);
  showOnScroll();

  // Parallax simples nas camadas do hero
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    document.querySelector('.layer-back').style.transform = `translateY(${scrolled * 0.2}px) scale(1.2)`;
    document.querySelector('.layer-front').style.transform = `translateY(${scrolled * 0.4}px)`;
  });
});

// Voltar ao topo
function backToTop() {
  window.scrollTo({ top:0, behavior:'smooth' });
}

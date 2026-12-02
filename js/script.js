/* ==========================================================================
   PORTFOLIO INTERACTIVITY (NAVBAR, SCROLL SPY, REVEAL & CONTACT FORM)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Toggle Menu Mobile
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 2. Active Link Highlight saat halaman di-scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-pill');

  function updateActiveNav() {
    const scrollY = window.scrollY + 180;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav();

  // 3. Animasi Reveal Halus saat elemen masuk layar
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((el) => observer.observe(el));

  // 4. Pengiriman Form Kontak via Web3Forms
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const originalBtnText = submitBtn.textContent;
      submitBtn.textContent = 'Mengirim...';
      submitBtn.disabled = true;

      const formData = new FormData(contactForm);

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });
        const result = await response.json();

        if (result.success) {
          formStatus.textContent = 'Pesan berhasil terkirim! Terima kasih telah menghubungi.';
          formStatus.classList.remove('hidden', 'text-red-400');
          formStatus.classList.add('text-emerald-400');
          contactForm.reset();
        } else {
          formStatus.textContent = 'Gagal mengirim pesan. Cek kembali Access Key kamu.';
          formStatus.classList.remove('hidden', 'text-emerald-400');
          formStatus.classList.add('text-red-400');
        }
      } catch (error) {
        formStatus.textContent = 'Koneksi bermasalah. Silakan coba lagi.';
        formStatus.classList.remove('hidden', 'text-emerald-400');
        formStatus.classList.add('text-red-400');
      } finally {
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;

        setTimeout(() => {
          formStatus.classList.add('hidden');
        }, 5000);
      }
    });
  }
});

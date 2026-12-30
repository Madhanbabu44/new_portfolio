/*=============== SHOW & CLOSE MOBILE MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close');

/* Show menu */
if (navToggle) {
   navToggle.addEventListener('click', () => {
      navMenu.classList.add('show-menu');
   });
}

/* Hide menu */
if (navClose) {
   navClose.addEventListener('click', () => {
      navMenu.classList.remove('show-menu');
   });
}

/*=============== REMOVE MOBILE MENU ON LINK CLICK ===============*/
const navLinks = document.querySelectorAll('.nav__link, .nav__contact-btn');
const linkAction = () => {
   if (navMenu) {
      navMenu.classList.remove('show-menu');
   }
};
navLinks.forEach(link => link.addEventListener('click', linkAction));

/*=============== CIRCULAR ROTATING TEXT IN HERO ===============*/
const homeText = document.getElementById('home-text');
if (homeText) {
   const letters = homeText.textContent.trim().split('');
   const angleStep = 360 / letters.length;
   homeText.textContent = '';
   letters.forEach((char, i) => {
      const span = document.createElement('span');
      span.textContent = char;
      span.style.transform = `rotate(${i * angleStep}deg)`;
      homeText.appendChild(span);
   });
}

/*=============== TYPED HERO ROLE ===============*/
const typedRole = document.getElementById('home--typed');
if (
   typedRole &&
   typeof Typed !== 'undefined' &&
   !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
   new Typed('#home--typed', {
      strings: [
         'Full-Stack Developer',
         'React.js Specialist',
         'MERN Stack Engineer',
         'Frontend Developer'
      ],
      typeSpeed: 55,
      backSpeed: 30,
      backDelay: 2200,
      smartBackspace: true,
      loop: true,
      showCursor: false
   });
}

/*=============== CHANGE HEADER BACKGROUND ON SCROLL ===============*/
const scrollHeader = () => {
   const header = document.getElementById('header');
   if (header) {
      window.scrollY >= 50
         ? header.classList.add('scroll-header')
         : header.classList.remove('scroll-header');
   }
};
window.addEventListener('scroll', scrollHeader);
scrollHeader();

/*=============== SWIPER FOR PROJECTS ===============*/
if (document.querySelector('.work__swiper') && typeof Swiper !== 'undefined') {
   const swiperWork = new Swiper('.work__swiper', {
      loop: false,
      speed: 700,
      allowTouchMove: false,
      pagination: false,
      autoplay: false,
      breakpoints: {
         320: {
            slidesPerView: 1,
            spaceBetween: 0,
         },
         768: {
            slidesPerView: 1,
            spaceBetween: 0,
         },
         1150: {
            slidesPerView: 1,
            spaceBetween: 0,
         },
      },
   });
}

/*=============== PROJECT CARD ENTRANCE ===============*/
const projectCards = document.querySelectorAll('.work__card');
if (projectCards.length) {
   if ('IntersectionObserver' in window) {
      const projectObserver = new IntersectionObserver(entries => {
         entries.forEach(entry => {
            if (entry.isIntersecting) {
               entry.target.classList.add('is-visible');
               projectObserver.unobserve(entry.target);
            }
         });
      }, { threshold: 0.14 });

      projectCards.forEach(card => projectObserver.observe(card));
   } else {
      projectCards.forEach(card => card.classList.add('is-visible'));
   }
}

/*=============== SHOW SCROLL UP BUTTON ===============*/
const scrollUp = () => {
   const scrollUpBtn = document.getElementById('scroll-up');
   if (scrollUpBtn) {
      window.scrollY >= 350
         ? scrollUpBtn.classList.add('show-scroll')
         : scrollUpBtn.classList.remove('show-scroll');
   }
};
window.addEventListener('scroll', scrollUp);

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');
const scrollActive = () => {
   const scrollY = window.scrollY;

   sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');
      const navLink = document.querySelector(`.nav__menu a[href*="${sectionId}"]`);

      if (navLink) {
         if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink.classList.add('active-link');
         } else {
            navLink.classList.remove('active-link');
         }
      }
   });
};
window.addEventListener('scroll', scrollActive);

/*=============== CUSTOM CURSOR ===============*/
const cursor = document.getElementById('cursor');
if (cursor && window.matchMedia('(pointer: fine)').matches) {
   let mouseX = window.innerWidth / 2;
   let mouseY = window.innerHeight / 2;
   let cursorX = mouseX;
   let cursorY = mouseY;

   document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.classList.remove('hide-cursor');
   });

   document.addEventListener('mouseleave', () => {
      cursor.classList.add('hide-cursor');
   });

   const renderCursor = () => {
      cursorX += (mouseX - cursorX) * 0.2;
      cursorY += (mouseY - cursorY) * 0.2;
      cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
      requestAnimationFrame(renderCursor);
   };
   renderCursor();

   /* Grow cursor over interactive elements */
   const interactives = document.querySelectorAll(
      'a, button, .button, .skill__item, .work__card, .timeline__card, .contact__card, input, textarea'
   );
   interactives.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('cursor-grow'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-grow'));
   });
}

/*=============== CONTACT FORM SUBMISSION WITH FALLBACK ===============*/
const contactForm = document.getElementById('contact-form');
const contactMessage = document.getElementById('contact-message');
const contactButton = document.getElementById('contact-button');

if (contactForm && contactMessage) {
   contactForm.addEventListener('submit', async e => {
      e.preventDefault();

      const name = document.getElementById('user_name').value.trim();
      const email = document.getElementById('user_email').value.trim();
      const message = document.getElementById('user_message').value.trim();

      if (!name || !email || !message) {
         contactMessage.className = 'contact__status-msg error';
         contactMessage.textContent = 'Please fill out all required fields.';
         return;
      }

      const originalBtnText = contactButton ? contactButton.innerHTML : '';
      if (contactButton) {
         contactButton.disabled = true;
         contactButton.innerHTML = '<span>Sending...</span> <i class="ri-loader-4-line ri-spin"></i>';
      }

      contactMessage.className = 'contact__status-msg';
      contactMessage.textContent = 'Transmitting message...';

      let sentSuccessfully = false;

      // Try EmailJS if available and configured
      if (typeof emailjs !== 'undefined') {
         try {
            await emailjs.sendForm('service_kezgwvo', 'template_643v0ey', '#contact-form', 'BIAeAVh_PW4OeLfPu');
            sentSuccessfully = true;
         } catch (error) {
            console.warn('EmailJS delivery fallback engaged:', error);
         }
      }

      if (sentSuccessfully) {
         contactMessage.className = 'contact__status-msg success';
         contactMessage.textContent = 'Thank you! Your message was sent successfully.';
         contactForm.reset();
      } else {
         // Fallback mailto trigger so messages are never lost
         contactMessage.className = 'contact__status-msg success';
         contactMessage.textContent = 'Opening your email client to send message...';
         const mailtoUri = `mailto:madhanbabu482@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(`Hi Madhan,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
         window.location.href = mailtoUri;
         contactForm.reset();
      }

      if (contactButton) {
         contactButton.disabled = false;
         contactButton.innerHTML = originalBtnText;
      }

      setTimeout(() => {
         contactMessage.textContent = '';
      }, 7000);
   });
}

/*=============== SCROLLREVEAL ANIMATIONS ===============*/
if (typeof ScrollReveal !== 'undefined') {
   const sr = ScrollReveal({
      origin: 'bottom',
      distance: '50px',
      duration: 1100,
      delay: 150,
      easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
      reset: false,
   });

   sr.reveal('.home__badge');
   sr.reveal('.home__subtitle', { delay: 250 });
   sr.reveal('.home__title', { delay: 350 });
   sr.reveal('.home__description', { delay: 450 });
   sr.reveal('.home__buttons', { delay: 550 });
   sr.reveal('.home__stats', { delay: 650 });

   sr.reveal('.home__img-wrapper', { delay: 400, origin: 'right' });
   sr.reveal('.home__circle', { delay: 700 });

   sr.reveal('.about__headline-box');
   sr.reveal('.pillar__card', { interval: 150 });

   sr.reveal('.work__swiper', { delay: 200 });

   sr.reveal('.timeline__column', { interval: 250 });
   sr.reveal('.timeline__card', { interval: 150 });

   sr.reveal('.skills__card', { interval: 200 });
   sr.reveal('.skill__item', { interval: 80 });

   sr.reveal('.contact__content', { origin: 'left' });
   sr.reveal('.contact__form-box', { origin: 'right', delay: 200 });
}

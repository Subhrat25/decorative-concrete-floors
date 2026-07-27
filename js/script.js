document.addEventListener('DOMContentLoaded', () => {
  const loading = document.getElementById('pageLoading');
  const header = document.querySelector('.site-header');
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  const backToTop = document.getElementById('backToTop');
  const modal = document.getElementById('quoteModal');
  const modalClose = document.getElementById('modalClose');
  const openModalButtons = document.querySelectorAll('[data-open-modal]');
  const faqItems = document.querySelectorAll('.faq-item');
  const revealItems = document.querySelectorAll('.reveal');
  const counterItems = document.querySelectorAll('[data-count]');
  const progressBars = document.querySelectorAll('.progress-fill');
  const galleryCards = document.querySelectorAll('.gallery-card');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxClose = document.getElementById('lightboxClose');
  const testimonialTrack = document.getElementById('testimonialTrack');
  const testimonialDots = document.querySelectorAll('.dot');
  const forms = Array.from(document.querySelectorAll('#contactForm, #quoteForm'));
  const FORM_ENDPOINT = 'https://formsubmit.co/ajax/rajbisht2550@gmail.com';

  const setLoadingState = (isLoading, submitButton) => {
    if (!submitButton) return;
    submitButton.disabled = isLoading;
    submitButton.innerHTML = isLoading ? '<span class="visually-hidden">Submitting</span> Sending…' : 'Send Enquiry';
  };

  const clearErrors = (form, formNote) => {
    form?.querySelectorAll('input, select, textarea').forEach((field) => field.classList.remove('is-error'));
    if (formNote) {
      formNote.textContent = '';
      formNote.className = 'form-note';
    }
  };

  const showNote = (message, type, formNote) => {
    if (!formNote) return;
    formNote.textContent = message;
    formNote.className = `form-note ${type}`;
  };

  const validateForm = (form) => {
    const fields = form?.querySelectorAll('input[required], select[required], textarea[required]');
    let valid = true;
    fields?.forEach((field) => {
      const value = field.value.trim();
      if (!value) {
        field.classList.add('is-error');
        valid = false;
      } else {
        field.classList.remove('is-error');
      }
    });
    return valid;
  };

  const sendEnquiry = async (form) => {
    const formData = new FormData(form);
    formData.set('_subject', `New enquiry from ${formData.get('name') || 'website visitor'}`);
    formData.set('_replyto', formData.get('email') || 'rajbisht2550@gmail.com');
    formData.set('_template', 'table');

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData
      });

      return response.ok ? { ok: true } : { ok: false, fallback: true };
    } catch (error) {
      console.error(error);
      return { ok: false, fallback: true };
    }
  };

  const prepareFormData = (form) => {
    const formData = new FormData(form);
    return {
      name: formData.get('name') || '',
      email: formData.get('email') || '',
      phone: formData.get('phone') || '',
      location: formData.get('location') || '',
      service: formData.get('service') || '',
      message: formData.get('message') || ''
    };
  };

  if (loading) {
    window.addEventListener('load', () => {
      loading.classList.add('hidden');
    });
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileNav.style.display === 'flex';
      mobileNav.style.display = isOpen ? 'none' : 'flex';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    header?.classList.toggle('scrolled', scrollY > 20);
    backToTop?.classList.toggle('show', scrollY > 800);
  });

  openModalButtons.forEach((button) => button.addEventListener('click', (event) => {
    event.preventDefault();
    modal?.classList.add('open');
  }));

  [modalClose, modal].forEach((element) => {
    element?.addEventListener('click', () => modal?.classList.remove('open'));
  });

  modal?.addEventListener('click', (event) => {
    if (event.target === modal) modal.classList.remove('open');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  revealItems.forEach((item) => observer.observe(item));

  const animateCounters = () => {
    counterItems.forEach((counter) => {
      const target = Number(counter.dataset.count || 0);
      const suffix = counter.dataset.suffix || '';
      const prefix = counter.dataset.prefix || '';
      const duration = 1400;
      const startTime = performance.now();

      const step = (currentTime) => {
        const progress = Math.min(1, (currentTime - startTime) / duration);
        const value = Math.floor(progress * target);
        counter.textContent = `${prefix}${value}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    });
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters();
        counterObserver.disconnect();
      }
    });
  });

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) counterObserver.observe(statsSection);

  progressBars.forEach((bar) => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          bar.style.width = `${bar.dataset.progress || 0}%`;
          observer.disconnect();
        }
      });
    });
    observer.observe(bar);
  });

  faqItems.forEach((item) => {
    const button = item.querySelector('.faq-question');
    button?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach((faq) => faq.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });

  galleryCards.forEach((card) => {
    card.addEventListener('click', () => {
      const image = card.querySelector('img');
      if (!image) return;
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightbox?.classList.add('open');
    });
  });

  [lightboxClose, lightbox].forEach((element) => {
    element?.addEventListener('click', () => lightbox?.classList.remove('open'));
  });

  let activeSlide = 0;
  const slides = Array.from(document.querySelectorAll('.review-card'));
  const updateTestimonials = () => {
    if (!testimonialTrack || slides.length === 0) return;
    testimonialTrack.style.transform = `translateX(-${activeSlide * 100}%)`;
    testimonialDots.forEach((dot, index) => dot.classList.toggle('active', index === activeSlide));
  };

  testimonialDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      activeSlide = index;
      updateTestimonials();
    });
  });

  setInterval(() => {
    if (slides.length > 1) {
      activeSlide = (activeSlide + 1) % slides.length;
      updateTestimonials();
    }
  }, 6000);

  if (testimonialTrack) {
    testimonialTrack.style.display = 'flex';
    testimonialTrack.style.transition = 'transform 0.6s ease';
    updateTestimonials();
  }

  forms.forEach((form) => {
    const formNote = form.querySelector('.form-note');
    const submitButton = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      clearErrors(form, formNote);

      if (!validateForm(form)) {
        showNote('Please complete all required fields before submitting.', 'error', formNote);
        return;
      }

      setLoadingState(true, submitButton);
      showNote('Submitting your enquiry…', '', formNote);

      const data = prepareFormData(form);
      const result = await sendEnquiry(form);

      setLoadingState(false, submitButton);

      if (result.ok) {
        form.reset();
        showNote('Thank you for your enquiry. We will contact you within one business day.', 'success', formNote);
      } else {
        const mailtoSubject = encodeURIComponent(`New enquiry from ${data.name}`);
        const mailtoBody = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nLocation: ${data.location}\nService Required: ${data.service}\nMessage: ${data.message}`);
        window.location.href = `mailto:rajbisht2550@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
        showNote('EmailJS is not configured in this demo environment, so your email client was opened with your enquiry details.', 'success', formNote);
      }
    });
  });
});

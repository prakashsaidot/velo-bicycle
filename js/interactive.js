/**
 * VELO COMMUTER - STOREFRONT INTERACTION CONTROLLER
 * 1. Customer Review Carousel
 * 2. Flagship Workshop Service Appointment Booking Modal
 * 3. Animated Expandable FAQ Accordion
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. CUSTOMER REVIEW CAROUSEL
  // ==========================================
  const carouselTrack = document.querySelector('.reviews-carousel-track');
  const slides = document.querySelectorAll('.review-slide-card');
  const prevBtn = document.getElementById('btn-review-prev');
  const nextBtn = document.getElementById('btn-review-next');
  const dotsContainer = document.getElementById('review-dots-container');

  if (carouselTrack && slides.length > 0) {
    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoSlideTimer = null;

    // Create pagination dots
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `review-dot ${i === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Go to review slide ${i + 1}`);
        dot.addEventListener('click', () => {
          goToSlide(i);
          resetAutoSlide();
        });
        dotsContainer.appendChild(dot);
      }
    }

    const dots = document.querySelectorAll('.review-dot');

    function updateCarousel() {
      carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlide);
      });
    }

    function goToSlide(index) {
      currentSlide = (index + totalSlides) % totalSlides;
      updateCarousel();
    }

    function nextSlide() {
      goToSlide(currentSlide + 1);
    }

    function prevSlide() {
      goToSlide(currentSlide - 1);
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoSlide();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoSlide();
      });
    }

    // Auto-advance every 5 seconds
    function startAutoSlide() {
      autoSlideTimer = setInterval(() => {
        nextSlide();
      }, 5000);
    }

    function resetAutoSlide() {
      clearInterval(autoSlideTimer);
      startAutoSlide();
    }

    startAutoSlide();

    // Pause on hover
    const carouselWrapper = document.querySelector('.reviews-carousel-wrapper');
    if (carouselWrapper) {
      carouselWrapper.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
      carouselWrapper.addEventListener('mouseleave', () => startAutoSlide());
    }
  }


  // ==========================================
  // 2. WORKSHOP SERVICE BOOKING MODAL
  // ==========================================
  const openBookingBtns = document.querySelectorAll('.btn-open-booking');
  const bookingModal = document.getElementById('workshop-booking-modal');
  const closeBookingBtn = document.getElementById('btn-close-booking-modal');
  const bookingForm = document.getElementById('workshop-booking-form');
  const serviceCards = document.querySelectorAll('.service-select-card');
  const selectedServiceInput = document.getElementById('booking-service-input');
  const timeChips = document.querySelectorAll('.time-chip-btn');
  const selectedTimeInput = document.getElementById('booking-time-input');

  // Open booking modal
  openBookingBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const preselectedService = btn.getAttribute('data-service');
      if (preselectedService && selectedServiceInput) {
        selectedServiceInput.value = preselectedService;
        serviceCards.forEach(card => {
          card.classList.toggle('selected', card.getAttribute('data-service') === preselectedService);
        });
      }
      if (bookingModal) {
        bookingModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Close booking modal
  function closeBooking() {
    if (bookingModal) {
      bookingModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (closeBookingBtn) closeBookingBtn.addEventListener('click', closeBooking);
  if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) closeBooking();
    });
  }

  // Service selection pills
  serviceCards.forEach(card => {
    card.addEventListener('click', () => {
      serviceCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      if (selectedServiceInput) {
        selectedServiceInput.value = card.getAttribute('data-service');
      }
    });
  });

  // Time slot chips
  timeChips.forEach(chip => {
    chip.addEventListener('click', () => {
      timeChips.forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      if (selectedTimeInput) {
        selectedTimeInput.value = chip.getAttribute('data-time');
      }
    });
  });

  // Form submission
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const riderName = document.getElementById('booking-name')?.value.trim() || 'Commuter Rider';
      const riderPhone = document.getElementById('booking-phone')?.value.trim() || '+91 98204 51290';
      const bikeModel = document.getElementById('booking-bike')?.value.trim() || 'Commuter Cycle';
      const location = document.getElementById('booking-location')?.value || 'Mumbai Flagship (Bandra West, 400050)';
      const date = document.getElementById('booking-date')?.value || new Date().toISOString().slice(0, 10);
      const service = selectedServiceInput?.value || '50-Point Commuter Tune-up';
      const time = selectedTimeInput?.value || '10:00 AM';

      const bookingId = `APT-${Math.floor(1000 + Math.random() * 9000)}`;

      const appointmentRecord = {
        id: bookingId,
        customer: riderName,
        phone: riderPhone,
        bike: bikeModel,
        service: service,
        date: date,
        time: time,
        location: location,
        status: 'confirmed'
      };

      // Register into localStorage for Store Owner Admin
      if (typeof window.registerNewAppointmentToAdmin === 'function') {
        window.registerNewAppointmentToAdmin(appointmentRecord);
      } else {
        try {
          const raw = localStorage.getItem('velo_service_appointments_in');
          const currentApts = raw ? JSON.parse(raw) : [];
          currentApts.unshift(appointmentRecord);
          localStorage.setItem('velo_service_appointments_in', JSON.stringify(currentApts));
        } catch (err) {}
      }

      closeBooking();

      if (typeof window.showToast === 'function') {
        window.showToast(`Service & Appointment ${bookingId} confirmed for ${riderName}!`, 'success');
      } else {
        alert(`Service & Appointment Confirmed!\nBooking ID: ${bookingId}\nLocation: ${location}\nDate & Time: ${date} at ${time}`);
      }

      bookingForm.reset();
    });
  }


  // ==========================================
  // 3. ANIMATED FAQ ACCORDION
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-accordion-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-question-btn');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Close other items
      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
          const otherBody = other.querySelector('.faq-answer-collapse');
          if (otherBody) otherBody.style.maxHeight = null;
        }
      });

      // Toggle current
      item.classList.toggle('active', !isOpen);
      const body = item.querySelector('.faq-answer-collapse');
      if (body) {
        if (!isOpen) {
          body.style.maxHeight = body.scrollHeight + 'px';
        } else {
          body.style.maxHeight = null;
        }
      }
    });
  });

});

/**
 * Hadiqa's Makeup Studio - Luxury Business Script
 * Fully client-side interactive experience including:
 * - Scroll reveals and Glassmorphic header states
 * - Mobile hamburger menu toggle
 * - Custom interactive Makeup Lookbook Selector
 * - Multi-step interactive Beauty Consultation Planner
 * - Custom pricing & service package calculator
 * - Automatic personalized WhatsApp booking payload generators
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Navigation & Header Effects
  // ==========================================
  const header = document.getElementById('main-header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // Add scroll class to header for backdrop blur & border effects
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('bg-[#FAF9F6]/90', 'backdrop-blur-md', 'border-b', 'border-[#E4E4E7]', 'shadow-sm');
      header.classList.remove('bg-transparent', 'border-transparent');
    } else {
      header.classList.remove('bg-[#FAF9F6]/90', 'backdrop-blur-md', 'border-b', 'border-[#E4E4E7]', 'shadow-sm');
      header.classList.add('bg-transparent', 'border-transparent');
    }
  });

  // Mobile Menu Toggle
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      mobileMenu.classList.toggle('flex');
      
      // Animate hamburger icon bars
      const bars = mobileMenuBtn.querySelectorAll('.bar');
      if (bars.length === 3) {
        bars[0].classList.toggle('rotate-45');
        bars[0].classList.toggle('translate-y-[6px]');
        bars[1].classList.toggle('opacity-0');
        bars[2].classList.toggle('-rotate-45');
        bars[2].classList.toggle('-translate-y-[6px]');
      }
    });

    // Close mobile menu on link click
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        const bars = mobileMenuBtn.querySelectorAll('.bar');
        if (bars.length === 3) {
          bars[0].classList.remove('rotate-45', 'translate-y-[6px]');
          bars[1].classList.remove('opacity-0');
          bars[2].classList.remove('-rotate-45', '-translate-y-[6px]');
        }
      });
    });
  }

  // ==========================================
  // 2. Scroll Reveal Animations
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  
  const revealOnScrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once revealed to keep layout performant
        revealOnScrollObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    revealOnScrollObserver.observe(element);
  });

  // ==========================================
  // 3. Interactive Lookbook look-switcher
  // ==========================================
  const lookTabs = document.querySelectorAll('.look-tab-btn');
  const lookPanes = document.querySelectorAll('.lookbook-pane');

  lookTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const selectedLook = tab.getAttribute('data-look');

      // Update active button state
      lookTabs.forEach(btn => {
        btn.classList.remove('border-[#AF8E53]', 'text-[#AF8E53]', 'bg-[#F4F4F5]');
        btn.classList.add('border-[#E4E4E7]', 'text-[#52525B]', 'bg-white');
      });
      tab.classList.remove('border-[#E4E4E7]', 'text-[#52525B]', 'bg-white');
      tab.classList.add('border-[#AF8E53]', 'text-[#AF8E53]', 'bg-[#F4F4F5]');

      // Switch active layout pane
      lookPanes.forEach(pane => {
        pane.classList.remove('active');
        if (pane.id === `look-${selectedLook}`) {
          pane.classList.add('active');
        }
      });
    });
  });

  // ==========================================
  // 4. Interactive Beauty Consultation Planner
  // ==========================================
  let consultationAnswers = {
    occasion: '',
    finish: '',
    skinType: ''
  };

  const cSteps = document.querySelectorAll('.consultation-step');
  const optionButtons = document.querySelectorAll('.consultation-option');
  const prevBtn = document.getElementById('consultation-prev');
  const nextBtn = document.getElementById('consultation-next');
  const cProgress = document.getElementById('consultation-progress');
  const resultCard = document.getElementById('consultation-result');
  const recommendedTitle = document.getElementById('recommended-title');
  const recommendedDesc = document.getElementById('recommended-desc');
  const recommendedFeatures = document.getElementById('recommended-features');
  const consultationBookBtn = document.getElementById('consultation-book-whatsapp');

  let currentCStep = 0;

  // Option selection logic
  optionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-category');
      const val = btn.getAttribute('data-val');

      // Unselect others in the same step
      const stepOptions = btn.parentElement.querySelectorAll('.consultation-option');
      stepOptions.forEach(opt => {
        opt.classList.remove('border-[#AF8E53]', 'bg-[#FAF9F6]', 'scale-[1.02]');
        opt.classList.add('border-[#E4E4E7]', 'bg-white');
        const checkIcon = opt.querySelector('.check-icon');
        if (checkIcon) checkIcon.classList.add('hidden');
      });

      // Highlight selected option
      btn.classList.remove('border-[#E4E4E7]', 'bg-white');
      btn.classList.add('border-[#AF8E53]', 'bg-[#FAF9F6]', 'scale-[1.02]');
      const checkIcon = btn.querySelector('.check-icon');
      if (checkIcon) checkIcon.classList.remove('hidden');

      // Store selection
      consultationAnswers[category] = val;

      // Enable next button
      nextBtn.disabled = false;
      nextBtn.classList.remove('opacity-40', 'cursor-not-allowed');
    });
  });

  // Step Navigation logic
  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentCStep < cSteps.length - 1) {
        cSteps[currentCStep].classList.remove('active');
        currentCStep++;
        cSteps[currentCStep].classList.add('active');

        // Check if next option already selected to enable/disable next button
        const nextStepCategory = cSteps[currentCStep].querySelector('.consultation-option')?.getAttribute('data-category');
        if (consultationAnswers[nextStepCategory]) {
          nextBtn.disabled = false;
          nextBtn.classList.remove('opacity-40', 'cursor-not-allowed');
        } else {
          nextBtn.disabled = true;
          nextBtn.classList.add('opacity-40', 'cursor-not-allowed');
        }

        // Show back button
        prevBtn.classList.remove('invisible');

        // Update progress bar
        const progressPercent = ((currentCStep) / (cSteps.length - 1)) * 100;
        cProgress.style.width = `${progressPercent}%`;

        // Change next button text to "Get Recommendation" on last step
        if (currentCStep === cSteps.length - 1) {
          nextBtn.innerHTML = 'Get Match <svg class="w-4 h-4 ml-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>';
          nextBtn.disabled = false;
          nextBtn.classList.remove('opacity-40', 'cursor-not-allowed');
        }
      } else {
        // Last step - display recommendation result
        calculateConsultationRecommendation();
      }
    });

    prevBtn.addEventListener('click', () => {
      if (currentCStep > 0) {
        cSteps[currentCStep].classList.remove('active');
        currentCStep--;
        cSteps[currentCStep].classList.add('active');

        // Update progress bar
        const progressPercent = ((currentCStep) / (cSteps.length - 1)) * 100;
        cProgress.style.width = `${progressPercent}%`;

        // Always enable next button since previous selection is already stored
        nextBtn.disabled = false;
        nextBtn.classList.remove('opacity-40', 'cursor-not-allowed');
        nextBtn.innerHTML = 'Continue <svg class="w-4 h-4 ml-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>';

        // Hide back button on first step
        if (currentCStep === 0) {
          prevBtn.classList.add('invisible');
        }
      }
    });
  }

  function calculateConsultationRecommendation() {
    const { occasion, finish, skinType } = consultationAnswers;
    let recName = '';
    let recDesc = '';
    let recHighlights = [];

    // Simple matching tree based on choices
    if (occasion === 'bridal') {
      if (finish === 'hd') {
        recName = 'Signature HD Bridal Masterpiece';
        recDesc = 'Our highest-definition airbrush and hand-crafted bridal makeover designed to look absolutely flawless on camera, 4K videography, and under luxury venue lighting.';
        recHighlights = ['HD High-Definition Airbrush Application', 'Premium long-wear base custom blended for ' + skinType + ' skin', '3D Mink Lashes & Luxury Eye Styling', 'Complete hair designing with volume extensions', 'Setting spray mist lock (24-hour guarantee)'];
      } else {
        recName = 'Classic Traditional Royal Bridal Makeover';
        recDesc = 'A majestic, high-contrast rich traditional makeup design highlighting radiant golden-gilded lids, majestic bold lips, and classic Pakistani bridal framing.';
        recHighlights = ['Rich traditional color pigments & glitter detailing', 'Specialized skin prep formulation optimized for ' + skinType + ' skin', 'Elegant dupatta styling and heavy jewelry setting', 'Classic royal hair updo', '24K gold serum infusion sheet prep'];
      }
    } else if (occasion === 'engagement') {
      recName = 'Ethereal Engagement Glamour';
      recDesc = 'A soft, beautifully luminous, dewy makeover optimized for modern luxury engagement lookbooks, utilizing beautiful rose gold and champagne pastel pigments.';
      recHighlights = ['Dewy/Satin glow cosmetic finish', 'Tailored hydration prep for ' + skinType + ' skin', 'Signature soft romantic curls or luxury half-up styling', 'Premium silk eyelashes', 'Custom lip contouring with soft satin gloss'];
    } else {
      // Party or Consultation
      if (finish === 'bold') {
        recName = 'Smokey Drama & Velvet Glow Party Makeover';
        recDesc = 'A high-impact, bold party makeup designed to capture heads with premium custom pigment choices, paired with premium structural hair styling.';
        recHighlights = ['Intense charcoal/gold smokey visual eye', 'Velvet matte finish tailored for ' + skinType + ' skin', 'Premium dramatic volume lashes', 'Glamorous sleek waves or voluminous blowout', 'Waterproof contour alignment'];
      } else {
        recName = 'Luminous Soft Pastel Party Makeover';
        recDesc = 'An elegant, understated high-society makeover emphasizing natural symmetry, soft glow contours, and elegant pastel hues.';
        recHighlights = ['Micro-glow highlighter accent points', 'Soft featherweight base suited for ' + skinType + ' skin', 'Natural-volume lightweight lashes', 'Sophisticated clean bun or chic sleek parting', 'Organic rose water setting spray lock'];
      }
    }

    // Populate recommendation details
    recommendedTitle.textContent = recName;
    recommendedDesc.textContent = recDesc;
    
    // Clear & populate lists
    recommendedFeatures.innerHTML = '';
    recHighlights.forEach(feature => {
      const li = document.createElement('li');
      li.className = 'flex items-start text-sm text-[#52525B]';
      li.innerHTML = `<svg class="w-4 h-4 text-[#AF8E53] mr-2 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> <span>${feature}</span>`;
      recommendedFeatures.appendChild(li);
    });

    // Animate out questionnaire, reveal result card
    const formBox = document.getElementById('consultation-form-box');
    formBox.classList.add('hidden');
    resultCard.classList.remove('hidden');

    // Create custom WhatsApp action
    const whatsappMsg = `Hello Hadiqa's Makeup Studio, I completed your Personalized Beauty Consultation Planner! Here is my profile:\n- Occasion: ${occasion.toUpperCase()}\n- Preferred Finish: ${finish.toUpperCase()}\n- Skin Type: ${skinType.toUpperCase()}\n- Recommended Service Match: ${recName}\n\nI would love to book a luxury consultation slot. Please guide me on slot availability!`;
    consultationBookBtn.href = `https://wa.me/923150010339?text=${encodeURIComponent(whatsappMsg)}`;
  }

  // Restart questionnaire button
  const restartCBtn = document.getElementById('consultation-restart');
  if (restartCBtn) {
    restartCBtn.addEventListener('click', () => {
      // Clear answers
      consultationAnswers = { occasion: '', finish: '', skinType: '' };
      
      // Reset selected visual buttons
      optionButtons.forEach(btn => {
        btn.classList.remove('border-[#AF8E53]', 'bg-[#FAF9F6]', 'scale-[1.02]');
        btn.classList.add('border-[#E4E4E7]', 'bg-white');
        const checkIcon = btn.querySelector('.check-icon');
        if (checkIcon) checkIcon.classList.add('hidden');
      });

      // Reset step counters
      cSteps[currentCStep].classList.remove('active');
      currentCStep = 0;
      cSteps[currentCStep].classList.add('active');

      // Update progress
      cProgress.style.width = '0%';

      // Reset button displays
      prevBtn.classList.add('invisible');
      nextBtn.disabled = true;
      nextBtn.classList.add('opacity-40', 'cursor-not-allowed');
      nextBtn.innerHTML = 'Continue <svg class="w-4 h-4 ml-1 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>';

      // Reveal form box, hide result
      document.getElementById('consultation-form-box').classList.remove('hidden');
      resultCard.classList.add('hidden');
    });
  }

  // ==========================================
  // 5. Interactive Pricing & Booking Calculator
  // ==========================================
  const calcCheckboxes = document.querySelectorAll('.calc-service-item');
  const calcBasePriceEl = document.getElementById('calc-base-total');
  const calcTotalTextEl = document.getElementById('calc-total-text');
  const calcSelectionList = document.getElementById('calc-selection-list');
  const calcBookBtn = document.getElementById('calc-book-btn');

  function updateCalculator() {
    let total = 0;
    let selectedServices = [];

    calcCheckboxes.forEach(checkbox => {
      if (checkbox.checked) {
        const price = parseInt(checkbox.getAttribute('data-price'));
        const name = checkbox.getAttribute('data-name');
        total += price;
        selectedServices.push(name);
      }
    });

    // Update prices on screen
    if (total === 0) {
      calcBasePriceEl.textContent = 'Rs. 0';
      calcTotalTextEl.textContent = 'Please choose at least one luxury service';
      calcSelectionList.innerHTML = '<li class="text-[#6F6F6F] italic text-xs">No services selected yet</li>';
      calcBookBtn.classList.add('opacity-50', 'pointer-events-none');
    } else {
      calcBasePriceEl.textContent = `Rs. ${total.toLocaleString()}`;
      calcTotalTextEl.textContent = `${selectedServices.length} Luxury item(s) selected`;
      
      // Update custom list display
      calcSelectionList.innerHTML = '';
      selectedServices.forEach(srv => {
        const li = document.createElement('li');
        li.className = 'flex items-center text-[#111111] text-xs font-medium py-1 border-b border-[#E4E4E7]/40';
        li.innerHTML = `<span class="w-2 h-2 rounded-full bg-[#AF8E53] mr-2"></span>${srv}`;
        calcSelectionList.appendChild(li);
      });

      calcBookBtn.classList.remove('opacity-50', 'pointer-events-none');

      // Update booking link
      const whatsappText = `Hello Hadiqa's Makeup Studio,\nI calculated my custom luxury makeup package on your website. Here is my custom package list:\n\n${selectedServices.map(s => `• ${s}`).join('\n')}\n\nEstimated Total: Rs. ${total.toLocaleString()}\n\nI would love to book an appointment with you. Please let me know the process!`;
      calcBookBtn.href = `https://wa.me/923150010339?text=${encodeURIComponent(whatsappText)}`;
    }
  }

  calcCheckboxes.forEach(cb => {
    cb.addEventListener('change', updateCalculator);
  });

  // Initial call to set state
  if (calcCheckboxes.length > 0) {
    updateCalculator();
  }


  // ==========================================
  // 6. Testimonial Carousel Slider
  // ==========================================
  const testimonials = document.querySelectorAll('.testimonial-card');
  const tDots = document.querySelectorAll('.t-dot');
  let currentTIdx = 0;
  let autoplayTimer;

  function showTestimonial(idx) {
    testimonials.forEach((card, i) => {
      card.classList.add('hidden', 'opacity-0');
      card.classList.remove('block', 'opacity-100');
      tDots[i].classList.remove('bg-[#AF8E53]', 'scale-125');
      tDots[i].classList.add('bg-[#E4E4E7]');
    });

    testimonials[idx].classList.remove('hidden');
    setTimeout(() => {
      testimonials[idx].classList.add('block', 'opacity-100');
    }, 50);
    tDots[idx].classList.add('bg-[#AF8E53]', 'scale-125');
    tDots[idx].classList.remove('bg-[#E4E4E7]');
    currentTIdx = idx;
  }

  function nextTestimonial() {
    let nextIdx = (currentTIdx + 1) % testimonials.length;
    showTestimonial(nextIdx);
  }

  // Setup dot clicking
  tDots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(autoplayTimer);
      const targetIdx = parseInt(dot.getAttribute('data-idx'));
      showTestimonial(targetIdx);
      startAutoplay(); // restart autoplay after manual interaction
    });
  });

  function startAutoplay() {
    autoplayTimer = setInterval(nextTestimonial, 5000); // cycle every 5 seconds
  }

  if (testimonials.length > 0) {
    showTestimonial(0);
    startAutoplay();
  }

  // ==========================================
  // 7. Contact Form WhatsApp Submission
  // ==========================================
  const contactForm = document.getElementById('studio-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value.trim();
      const phone = document.getElementById('form-phone').value.trim();
      const service = document.getElementById('form-service').value;
      const date = document.getElementById('form-date').value;
      const note = document.getElementById('form-note').value.trim();

      // Simple Validation
      if (!name || !phone || !service) {
        alert('Please fill out all required fields marked with *');
        return;
      }

      // Generate pre-filled WhatsApp message
      const textMsg = `Hello Hadiqa's Makeup Studio,\n\nI want to schedule a booking inquiry via your website contact form. Here are my details:\n\n• Name: ${name}\n• Phone/WhatsApp: ${phone}\n• Service Desired: ${service.replace('_', ' ').toUpperCase()}\n• Target Date: ${date || 'To be decided'}\n• Custom Notes: ${note || 'None'}\n\nPlease contact me regarding confirmation! Thank you.`;

      const whatsappURL = `https://wa.me/923150010339?text=${encodeURIComponent(textMsg)}`;
      
      // Open WhatsApp in a new tab
      window.open(whatsappURL, '_blank');
    });
  }

  // Fast Contact Button trigger links
  const fastInquireBtns = document.querySelectorAll('.fast-inquire-btn');
  fastInquireBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const defaultText = `Hello Hadiqa's Makeup Studio,\n\nI would like to book a luxury makeup appointment. Please guide me on booking slot availability and bridal trial bookings!`;
      window.open(`https://wa.me/923150010339?text=${encodeURIComponent(defaultText)}`, '_blank');
    });
  });

});

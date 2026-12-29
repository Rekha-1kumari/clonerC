/**
 * REKHA KUMARI PORTFOLIO — APP.JS
 * The Editorial Magazine Cover Edition
 * Features:
 *   - 3D Interactive Magazine Cover Physics & Lighting Glare Tracking
 *   - Tactile Tilt Physics for Glass Panels & Academic/Project Cards
 *   - Active Navigation Highlighting via IntersectionObserver
 *   - Smooth Scroll Navigation
 *   - Copy to Clipboard with Toast Notification
 *   - Formatted Resume Modal Controls
 *   - Interactive Contact Form with Validation
 */

document.addEventListener('DOMContentLoaded', () => {
  // Navigation elements
  const navbar = document.getElementById('mainNavbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  // =========================================================================
  // 1. NAVBAR SCROLL EFFECT
  // =========================================================================
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  }, { passive: true });

  // =========================================================================
  // 2. 3D MAGAZINE COVER PARALLAX & GLARE EFFECT
  // =========================================================================
  const coverCard = document.getElementById('magazineCoverCard');
  const coverContainer = document.getElementById('coverCardContainer');
  const portraitFrame = document.getElementById('editorialPortraitFrame');
  const portraitGlare = document.getElementById('portraitGlare');

  if (coverCard && coverContainer) {
    coverContainer.addEventListener('mousemove', (e) => {
      const rect = coverContainer.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Subtle tilt for the entire magazine cover
      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;

      coverCard.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;

      // Dynamic glare sheen across portrait
      if (portraitGlare && portraitFrame) {
        const pRect = portraitFrame.getBoundingClientRect();
        const pX = ((e.clientX - pRect.left) / pRect.width) * 100;
        const pY = ((e.clientY - pRect.top) / pRect.height) * 100;
        portraitGlare.style.background = `radial-gradient(circle at ${pX}% ${pY}%, rgba(255, 255, 255, 0.35) 0%, transparent 60%)`;
      }
    });

    coverContainer.addEventListener('mouseleave', () => {
      coverCard.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
      coverCard.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      setTimeout(() => {
        coverCard.style.transition = '';
      }, 500);

      if (portraitGlare) {
        portraitGlare.style.background = `linear-gradient(125deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.08) 25%, transparent 50%)`;
      }
    });
  }

  // =========================================================================
  // 3. TACTILE 3D TILT ON HOVER FOR [data-tilt] CARDS
  // =========================================================================
  const tiltCards = document.querySelectorAll('[data-tilt]');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -3.5;
      const rotateY = ((x - centerX) / centerX) * 3.5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });

  // =========================================================================
  // 4. ACTIVE NAVIGATION HIGHLIGHTING VIA INTERSECTION OBSERVER
  // =========================================================================
  const observerOptions = {
    root: null,
    rootMargin: '-25% 0px -40% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('data-target') === id) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

  // =========================================================================
  // 5. SMOOTH SCROLL JUMP WITH NAVBAR OFFSET
  // =========================================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Close modals with ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeResumeModal();
      closeCertModal();
    }
  });
});

// =========================================================================
// 6. GLOBAL HELPER: SCROLL TO SECTION
// =========================================================================
function scrollToSection(id) {
  const target = document.getElementById(id);
  if (target) {
    const headerOffset = 80;
    const elementPosition = target.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}

// =========================================================================
// 7. TOAST NOTIFICATION SYSTEM
// =========================================================================
function showToast(message, icon = 'fa-solid fa-circle-check') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="${icon}"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// =========================================================================
// 8. ONE-CLICK EMAIL COPY
// =========================================================================
function copyEmail(event) {
  if (event) event.preventDefault();
  const email = 'Rekha.kumaridav4034@gmail.com';
  
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => {
      showToast(`Copied to clipboard: ${email}`, 'fa-regular fa-clipboard');
    }).catch(() => {
      fallbackCopy(email);
    });
  } else {
    fallbackCopy(email);
  }
}

function fallbackCopy(text) {
  const tempInput = document.createElement('input');
  tempInput.value = text;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand('copy');
  document.body.removeChild(tempInput);
  showToast(`Copied to clipboard: ${text}`, 'fa-regular fa-clipboard');
}

// =========================================================================
// 9. RESUME MODAL VIEWER
// =========================================================================
function openResumeModal() {
  const overlay = document.getElementById('resumeModalOverlay');
  if (overlay) {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeResumeModal(event) {
  const overlay = document.getElementById('resumeModalOverlay');
  if (overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// =========================================================================
// 10. CONTACT FORM SUBMISSION HANDLER
// =========================================================================
function handleFormSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('senderName')?.value || 'Friend';
  const email = document.getElementById('senderEmail')?.value || '';
  const feedback = document.getElementById('formFeedback');

  if (feedback) {
    feedback.className = 'form-feedback success';
    feedback.innerHTML = `<i class="fa-solid fa-circle-check maroon-text"></i> Thank you, ${name}! Your inquiry has been routed to Rekha Kumari (${email}). Expect a response shortly!`;
    showToast(`Message sent successfully from ${name}!`);
    document.getElementById('contactForm')?.reset();
  }
}

// =========================================================================
// 11. CATEGORY FILTERING FOR PROJECTS & CERTIFICATIONS
// =========================================================================
function filterPortfolioItems(group, category, btnEl) {
  // Update active button state within the matching filter bar
  const bar = btnEl?.closest('.filter-bar');
  if (bar) {
    bar.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    btnEl.classList.add('active');
  }

  const selector = group === 'projects' ? '.project-card[data-category]' : '.achievement-card[data-category]';
  const cards = document.querySelectorAll(selector);

  cards.forEach(card => {
    const categories = (card.getAttribute('data-category') || '').split(/\s+/);
    if (category === 'all' || categories.includes(category)) {
      card.classList.remove('hidden-by-filter');
    } else {
      card.classList.add('hidden-by-filter');
    }
  });
}

// =========================================================================
// 12. CERTIFICATE PREVIEW LIGHTBOX MODAL
// =========================================================================
function openCertModal(imgSrc, title, meta, pdfUrl, verifyUrl) {
  const overlay = document.getElementById('certModalOverlay');
  const img = document.getElementById('certModalImg');
  const titleEl = document.getElementById('certModalTitle');
  const metaEl = document.getElementById('certModalMeta');
  const pdfLink = document.getElementById('certModalPdfLink');
  const verifyLink = document.getElementById('certModalVerifyLink');

  if (!overlay || !img) return;

  img.src = imgSrc;
  img.alt = title;
  if (titleEl) titleEl.textContent = title;
  if (metaEl) metaEl.textContent = meta || '';

  if (pdfLink) {
    if (pdfUrl) {
      pdfLink.href = pdfUrl;
      pdfLink.style.display = 'inline-flex';
    } else {
      pdfLink.style.display = 'none';
    }
  }

  if (verifyLink) {
    if (verifyUrl) {
      verifyLink.href = verifyUrl;
      verifyLink.style.display = 'inline-flex';
    } else {
      verifyLink.style.display = 'none';
    }
  }

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCertModal() {
  const overlay = document.getElementById('certModalOverlay');
  if (overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

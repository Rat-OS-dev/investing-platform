/* SharedStake — interaction layer */

document.addEventListener("DOMContentLoaded", () => {
  // Account creation modal
  const modalOverlay = document.getElementById("modal-overlay");
  const modalClose = document.getElementById("modal-close");
  const signupForm = document.getElementById("signup-form");
  const typeBtns = document.querySelectorAll(".type-btn");
  const parentEmailGroup = document.getElementById("parent-email-group");

  function openModal(accountType = "parent") {
    if (!modalOverlay) return;
    modalOverlay.classList.add("open");
    modalOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    // Set account type
    typeBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.type === accountType);
    });
    if (parentEmailGroup) {
      parentEmailGroup.style.display = accountType === "kid" ? "flex" : "none";
    }
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove("open");
    modalOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // Open modal on data-open-modal clicks
  document.querySelectorAll("[data-open-modal]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const type = el.dataset.accountType || "parent";
      openModal(type);
    });
  });

  // Close modal
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // Escape key closes modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay && modalOverlay.classList.contains("open")) {
      closeModal();
    }
  });

  // Account type toggle
  typeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      typeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const type = btn.dataset.type;
      if (parentEmailGroup) {
        parentEmailGroup.style.display = type === "kid" ? "flex" : "none";
      }
    });
  });

  // Form submission
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const activeType = document.querySelector(".type-btn.active")?.dataset.type || "parent";
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      alert(`Account created!\n\nName: ${name}\nEmail: ${email}\nType: ${activeType} account\n\n(This is a demo — no real account was created.)`);
      closeModal();
      signupForm.reset();
    });
  }
  // Mobile navigation toggle
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      const bars = navToggle.querySelectorAll(".nav-toggle-bar");
      bars.forEach((bar, i) => {
          if (isOpen) {
            if (i === 0) {
              bar.style.transform = "translateY(8px) rotate(45deg)";
            } else if (i === 2) {
              bar.style.transform = "translateY(-8px) rotate(-45deg)";
            } else {
              bar.style.opacity = "0";
            }
          } else {
            bar.style.transform = "none";
            bar.style.opacity = "1";
          }
        });
    });

    // Close menu on link click
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.querySelectorAll(".nav-toggle-bar").forEach((bar) => {
          bar.style.transform = "none";
        });
      });
    });
  }

  // Sticky header shadow on scroll
  const header = document.getElementById("header");
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 10) {
        header.style.boxShadow = "0 4px 12px rgb(0 0 0 / 0.1)";
      } else {
        header.style.boxShadow = "none";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll(".feature-card, .account-card, .pricing-card, .distinction-card, .cta-card");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    reveals.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Ticker: duplicate content for seamless loop
  const track = document.getElementById("ticker-track");
  if (track && track.children.length > 0) {
    track.innerHTML += track.innerHTML;
  }

  // Live price simulation (optional light touch)
  const prices = document.querySelectorAll(".ticker-item .price");
  if (prices.length) {
    setInterval(() => {
      prices.forEach((el) => {
        const current = parseFloat(el.textContent.replace(/[^0-9.]/g, ""));
        if (isNaN(current)) return;
        const change = (Math.random() - 0.5) * 0.5;
        const next = Math.max(1, current * (1 + change / 100));
        el.textContent = "$" + next.toFixed(2);
      });
    }, 4000);
  }
});

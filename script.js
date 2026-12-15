document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".nav-links");

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("mobile-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("mobile-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll effect for navbar & subtle hero backdrop parallax
  const navbar = document.querySelector(".navbar");
  const heroBackdropImg = document.querySelector(".hero-art-backdrop img");
  const heroSection = document.querySelector(".hero");
  let scrollTicking = false;

  const handleScroll = () => {
    const y = window.scrollY;

    if (navbar) {
      if (y > 50) {
        navbar.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.5)";
        navbar.style.padding = "15px 0";
        navbar.style.background = "rgba(0, 0, 0, 0.88)";
        navbar.style.backdropFilter = "blur(12px)";
      } else {
        navbar.style.boxShadow = "none";
        navbar.style.padding = "22px 0";
        navbar.style.background =
          "linear-gradient(180deg, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0) 100%)";
        navbar.style.backdropFilter = "none";
      }
    }

    if (heroBackdropImg && heroSection) {
      const heroHeight = heroSection.offsetHeight || window.innerHeight;
      if (y <= heroHeight) {
        const offset = Math.min(y * 0.14, 90);
        heroBackdropImg.style.transform = `translate3d(0, ${offset}px, 0) scale(1.03)`;
      }
    }

    scrollTicking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(handleScroll);
        scrollTicking = true;
      }
    },
    { passive: true },
  );

  handleScroll();

  // Shopper / Seller role tabs
  const roleTabs = Array.from(document.querySelectorAll(".role-tab"));
  const rolePanels = document.querySelectorAll(".role-panel");

  if (roleTabs.length && rolePanels.length) {
    const selectRole = (tab, focus = false) => {
      const targetRole = tab.dataset.role;

      roleTabs.forEach((t) => {
        const isSelected = t === tab;
        t.classList.toggle("active", isSelected);
        t.setAttribute("aria-selected", String(isSelected));
        t.setAttribute("tabindex", isSelected ? "0" : "-1");
      });

      rolePanels.forEach((panel) => {
        panel.classList.toggle("active", panel.id === `panel-${targetRole}`);
      });

      if (focus) tab.focus();
    };

    roleTabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => selectRole(tab));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const delta = e.key === "ArrowRight" ? 1 : -1;
          selectRole(
            roleTabs[(idx + delta + roleTabs.length) % roleTabs.length],
            true,
          );
        }
      });
    });
  }

  // Back to top button
  const backToTopBtn = document.createElement("button");
  backToTopBtn.className = "back-to-top";
  backToTopBtn.setAttribute("aria-label", "Back to top");
  backToTopBtn.innerHTML =
    '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>';
  document.body.appendChild(backToTopBtn);

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 500) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    },
    { passive: true },
  );

  // Cookie consent banner
  let hasStoredConsent = true;
  try {
    hasStoredConsent = !!localStorage.getItem("lokale_cookie_consent");
  } catch (err) {
    hasStoredConsent = false;
  }

  if (!hasStoredConsent) {
    const cookieBanner = document.createElement("div");
    cookieBanner.className = "cookie-consent";
    cookieBanner.setAttribute("role", "dialog");
    cookieBanner.setAttribute("aria-label", "Cookie consent");
    cookieBanner.innerHTML = `
      <p>We use cookies to keep you signed in, understand how Lokale is used, and show you relevant content. See our <a href="privacy.html">Privacy Policy</a> for details.</p>
      <div class="cookie-consent-actions">
        <button type="button" class="btn btn-secondary cookie-decline">Decline</button>
        <button type="button" class="btn btn-primary cookie-accept">Accept</button>
      </div>
    `;
    document.body.appendChild(cookieBanner);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => cookieBanner.classList.add("visible"));
    });

    const dismissCookieBanner = (value) => {
      try {
        localStorage.setItem("lokale_cookie_consent", value);
      } catch (err) {
        // Ignore storage error in restricted browsing contexts
      }
      cookieBanner.classList.remove("visible");
      setTimeout(() => cookieBanner.remove(), 500);
    };

    cookieBanner
      .querySelector(".cookie-accept")
      .addEventListener("click", () => dismissCookieBanner("accepted"));
    cookieBanner
      .querySelector(".cookie-decline")
      .addEventListener("click", () => dismissCookieBanner("declined"));
  }

  // Slider Design Plan A (#proof-gallery)
  const planATrack = document.getElementById("plan-a-track");
  const planAPrev = document.getElementById("plan-a-prev");
  const planANext = document.getElementById("plan-a-next");
  const planADots = document.getElementById("plan-a-dots");
  const planAGallery = document.getElementById("proof-gallery");

  if (planATrack && planAPrev && planANext && planADots) {
    const screens = [
      {
        src: "assets/app-ss-new-3.jpg",
        alt: "Feed screen",
        screenName: "Video Feed",
        summary: "Shoppers scroll short-form look videos from local brands.",
        steps: [
          "Watch real fit and movement in vertical video.",
          "Tap the linked item without leaving the video.",
        ],
      },
      {
        src: "assets/app-ss-new-2.jpg",
        alt: "Explore screen",
        screenName: "Explore & Drops",
        summary: "Browse new local fashion releases and categories.",
        steps: [
          "Filter by style, drop, or local creator.",
          "Spot rising SA fashion labels in one place.",
        ],
      },
      {
        src: "assets/app-ss-new-1.jpg",
        alt: "Checkout screen",
        screenName: "In-App Checkout",
        summary: "Buy directly in-app instead of asking for price in DMs.",
        steps: [
          "Confirm size and order inside the app.",
          "Complete secure payment in a few taps.",
        ],
      },
      {
        src: "assets/new-screen-1.png",
        alt: "Brand Profile screen",
        screenName: "Brand Storefront",
        summary: "View a brand’s videos, catalog, and identity together.",
        steps: [
          "See every item linked to that creator’s posts.",
          "Follow local brands to catch future drops.",
        ],
      },
      {
        src: "assets/new-screen-2.png",
        alt: "Orders & Chat screen",
        screenName: "Orders & Seller Chat",
        summary: "Coordinate collection or delivery directly with the seller.",
        steps: [
          "Track order status after checkout.",
          "Message the seller on sizing or pickup details.",
        ],
      },
      {
        src: "assets/new-screen-3.png",
        alt: "Product Detail screen",
        screenName: "Product View",
        summary: "Check product details tied straight to the clip you watched.",
        steps: [
          "Review item specs before adding to bag.",
          "Jump back to the showcase video anytime.",
        ],
      },
    ];

    let activeIndex = 0;

    const renderCard = (item, positionClass, isCenter, targetIndex) => {
      const card = document.createElement("article");
      card.className = `plan-a-card ${positionClass}`;

      if (!isCenter) {
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        card.setAttribute("aria-label", `View ${item.screenName}`);
        card.addEventListener("click", () => {
          activeIndex = targetIndex;
          renderPlanA();
        });
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            activeIndex = targetIndex;
            renderPlanA();
          }
        });
      }

      if (isCenter) {
        const bulletsHtml = item.steps
          .map((step) => `<li>${step}</li>`)
          .join("");
        card.innerHTML = `
          <div class="plan-a-screen-box">
            <span class="plan-a-screen-label">Step ${targetIndex + 1} of ${screens.length}</span>
            <h3 class="plan-a-screen-name">${item.screenName}</h3>
          </div>
          <div class="plan-a-image-box">
            <img src="${item.src}" alt="${item.alt}">
          </div>
          <div class="plan-a-desc-box">
            <p class="plan-a-summary">${item.summary}</p>
            <ul class="plan-a-desc-list">${bulletsHtml}</ul>
          </div>
        `;
      } else {
        card.innerHTML = `
          <div class="plan-a-side-screen">${item.screenName}</div>
          <div class="plan-a-image-box">
            <img src="${item.src}" alt="${item.alt}">
          </div>
          <div class="plan-a-side-desc">${item.summary}</div>
        `;
      }

      return card;
    };

    const renderDots = () => {
      planADots.innerHTML = "";
      screens.forEach((screen, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `plan-a-dot${idx === activeIndex ? " active" : ""}`;
        dot.setAttribute("role", "tab");
        dot.setAttribute(
          "aria-selected",
          idx === activeIndex ? "true" : "false",
        );
        dot.setAttribute(
          "aria-label",
          `Screen ${idx + 1}: ${screen.screenName}`,
        );
        dot.addEventListener("click", () => {
          activeIndex = idx;
          renderPlanA();
        });
        planADots.appendChild(dot);
      });
    };

    const renderPlanA = () => {
      const total = screens.length;
      const prevIndex = (activeIndex - 1 + total) % total;
      const nextIndex = (activeIndex + 1) % total;

      planATrack.innerHTML = "";
      planATrack.appendChild(
        renderCard(screens[prevIndex], "is-side", false, prevIndex),
      );
      planATrack.appendChild(
        renderCard(screens[activeIndex], "is-center", true, activeIndex),
      );
      planATrack.appendChild(
        renderCard(screens[nextIndex], "is-side", false, nextIndex),
      );

      renderDots();
    };

    const stepSlide = (delta) => {
      activeIndex = (activeIndex + delta + screens.length) % screens.length;
      renderPlanA();
    };

    planAPrev.addEventListener("click", () => stepSlide(-1));
    planANext.addEventListener("click", () => stepSlide(1));

    if (planAGallery) {
      planAGallery.setAttribute("tabindex", "0");
      planAGallery.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") stepSlide(-1);
        if (e.key === "ArrowRight") stepSlide(1);
      });

      let touchStartX = 0;
      planAGallery.addEventListener(
        "touchstart",
        (e) => {
          touchStartX = e.changedTouches[0].screenX;
        },
        { passive: true },
      );

      planAGallery.addEventListener(
        "touchend",
        (e) => {
          const diff = e.changedTouches[0].screenX - touchStartX;
          if (Math.abs(diff) > 45) {
            stepSlide(diff < 0 ? 1 : -1);
          }
        },
        { passive: true },
      );
    }

    renderPlanA();
  }

  // FAQ Chatbot Logic
  const botToggle = document.getElementById("faq-bot-toggle");
  const botWindow = document.getElementById("faq-bot-window");
  const botMessages = document.getElementById("faq-bot-messages");
  const botChips = document.getElementById("faq-bot-chips");
  const botForm = document.getElementById("faq-bot-form");
  const botInput = document.getElementById("faq-bot-input");
  const botReset = document.getElementById("faq-bot-reset");

  if (
    botToggle &&
    botWindow &&
    botMessages &&
    botChips &&
    botForm &&
    botInput
  ) {
    const faqKnowledgeBase = [
      {
        label: "How buying works",
        question: "How does buying on Lokale work?",
        answer:
          "Watch a brand's video, tap the product, and pay in the app. The brand is notified straight away and has 24 business hours to prepare your order for dispatch.",
        keywords: [
          "buy",
          "buying",
          "order",
          "purchase",
          "work",
          "shopping",
          "checkout",
          "tap",
        ],
      },
      {
        label: "Delivery & PAXI",
        question: "Is delivery included?",
        answer:
          "Delivery is handled by the brand and sent through PAXI. The delivery fee is added at checkout.",
        keywords: [
          "delivery",
          "shipping",
          "paxi",
          "courier",
          "fee",
          "included",
          "send",
          "dispatch",
        ],
      },
      {
        label: "Returns & refunds",
        question:
          "What if I want to return something or my order doesn't arrive?",
        answer:
          'Start a return from your Lokale account, or email <a href="mailto:support@lokaleapp.co.za">support@lokaleapp.co.za</a>. Every request is reviewed before a refund is issued. If approved, the refund is processed through Paystack within 3-5 business days. Delivery fees and Lokale service fees are not refundable.',
        keywords: [
          "return",
          "refund",
          "arrive",
          "missing",
          "late",
          "exchange",
          "paystack",
          "money back",
          "cancel",
        ],
      },
      {
        label: "Who can sell",
        question: "Who can sell on Lokale?",
        answer:
          "South African fashion brands selling their own products. If that's you, download the app and get started.",
        keywords: [
          "who",
          "vendor",
          "brand",
          "eligible",
          "criteria",
          "sell on lokale",
          "fashion",
        ],
      },
      {
        label: "Cities live",
        question: "Which cities are you live in?",
        answer:
          "We are a proudly South African platform, currently onboarding brands nationwide.",
        keywords: [
          "city",
          "cities",
          "live",
          "location",
          "where",
          "south africa",
          "nationwide",
          "johannesburg",
          "cape town",
          "durban",
          "pretoria",
        ],
      },
      {
        label: "Payment security",
        question: "Is payment secure?",
        answer:
          "Yes. We use industry-standard secure payment gateways to process all transactions safely within the app.",
        keywords: [
          "payment",
          "secure",
          "safe",
          "safety",
          "pay",
          "card",
          "gateway",
          "scam",
          "trust",
        ],
      },
      {
        label: "Start selling",
        question: "How do I start selling?",
        answer:
          'Download Lokale, create your brand account, complete your verification, set up your payout wallet, and list your products. Post a video and link it to a product. Need help? Email <a href="mailto:support@lokaleapp.co.za">support@lokaleapp.co.za</a>.',
        keywords: [
          "start selling",
          "become a vendor",
          "apply",
          "onboard",
          "verification",
          "wallet",
          "payout",
          "list",
          "store",
        ],
      },
      {
        label: "iOS & Android",
        question: "Is Lokale on iOS and Android?",
        answer:
          'Yes! Download it on the <a href="https://apps.apple.com/app/lokaleapp/id6789483098" target="_blank" rel="noopener noreferrer">App Store</a> or <a href="https://play.google.com/store/apps/details?id=com.lokaleza.lokalapp&pcampaignid=web_share" target="_blank" rel="noopener noreferrer">Google Play</a>.',
        keywords: [
          "ios",
          "android",
          "app store",
          "google play",
          "download",
          "iphone",
          "phone",
          "mobile",
        ],
      },
    ];

    const addMessage = (html, sender = "bot") => {
      const msg = document.createElement("div");
      msg.className = `bot-msg ${sender}`;
      msg.innerHTML = html;
      botMessages.appendChild(msg);
      botMessages.scrollTop = botMessages.scrollHeight;
    };

    const findBestAnswer = (query) => {
      const clean = query.toLowerCase().trim();
      let bestMatch = null;
      let highestScore = 0;

      faqKnowledgeBase.forEach((item) => {
        let score = 0;
        if (item.question.toLowerCase().includes(clean)) score += 5;
        item.keywords.forEach((kw) => {
          if (clean.includes(kw)) score += kw.includes(" ") ? 3 : 2;
        });
        if (score > highestScore) {
          highestScore = score;
          bestMatch = item;
        }
      });

      if (bestMatch && highestScore > 0) {
        return bestMatch.answer;
      }

      return 'I couldn’t find an exact match for that in our FAQs. Tap a topic below, or email our team at <a href="mailto:support@lokaleapp.co.za">support@lokaleapp.co.za</a> for direct help.';
    };

    const handleUserQuery = (text) => {
      addMessage(text, "user");
      setTimeout(() => {
        addMessage(findBestAnswer(text), "bot");
      }, 250);
    };

    const renderChips = () => {
      botChips.innerHTML = "";
      faqKnowledgeBase.forEach((item) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "faq-chip";
        chip.textContent = item.label;
        chip.addEventListener("click", () => handleUserQuery(item.question));
        botChips.appendChild(chip);
      });
    };

    const setBotOpen = (open) => {
      botWindow.classList.toggle("hidden", !open);
      botToggle.setAttribute("aria-expanded", String(open));
      botToggle.querySelector(".icon-open").classList.toggle("hidden", open);
      botToggle.querySelector(".icon-close").classList.toggle("hidden", !open);
      if (open) {
        botInput.focus();
      }
    };

    const initChat = () => {
      botMessages.innerHTML = "";
      addMessage(
        "Hey! 👋 Ask me anything about buying, PAXI delivery, returns, or selling on Lokale.",
      );
      renderChips();
    };

    botToggle.addEventListener("click", () => {
      const willOpen = botWindow.classList.contains("hidden");
      setBotOpen(willOpen);
    });

    document.querySelectorAll('a[href="#faq"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        setBotOpen(true);
      });
    });

    if (botReset) {
      botReset.addEventListener("click", initChat);
    }

    botForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = botInput.value.trim();
      if (!text) return;
      botInput.value = "";
      handleUserQuery(text);
    });

    initChat();
    if (window.lucide) {
      lucide.createIcons();
    }
  }
});

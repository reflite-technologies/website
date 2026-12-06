document.querySelectorAll("img[data-skeleton]").forEach((image) => {
    const loadingPlaceholder = image.parentElement;
    const clearPlaceholder = () => loadingPlaceholder?.classList.remove("image-loading");

    image.addEventListener("load", clearPlaceholder, { once: true });
    image.addEventListener("error", clearPlaceholder, { once: true });

    if (image.complete) {
        clearPlaceholder();
    } else {
        loadingPlaceholder?.classList.add("image-loading");
    }
});

const typedText = document.querySelector("#typed-text");

if (typedText) {
    const text = "REFLITE TECHNOLOGIES";
    const typingSpeed = 360;
    const pauseAfterTyping = 1800;
    let characterIndex = 0;

    const typeText = () => {
        typedText.textContent = text.slice(0, characterIndex);
        characterIndex += 1;

        if (characterIndex <= text.length) {
            window.setTimeout(typeText, typingSpeed);
            return;
        }

        typedText.textContent = text;
        document.querySelector(".typing-cursor")?.classList.add("typing-cursor--complete");
        window.setTimeout(() => {
            typedText.textContent = "";
            characterIndex = 0;
            typeText();
        }, pauseAfterTyping);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        typedText.textContent = text;
        document.querySelector(".typing-cursor")?.setAttribute("hidden", "");
    } else {
        window.setTimeout(typeText, 500);
    }
}

const revealSections = document.querySelectorAll("#about, #services, #projects, #why-us, #contacts");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

revealSections.forEach((section) => {
    if (reduceMotion.matches) {
        section.classList.add("is-visible");
        return;
    }

    section.classList.add("reveal-ready");

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.14 });

    sectionObserver.observe(section);
});

const contactForm = document.querySelector("#contacts .contact-form");
const formStatus = document.querySelector("#contacts .form-status");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(contactForm);
        const name = formData.get("name")?.toString().trim();
        const email = formData.get("email")?.toString().trim();
        const phone = formData.get("phone")?.toString().trim();
        const service = formData.get("service")?.toString().trim();
        const message = formData.get("message")?.toString().trim();

        const whatsappMessage = [
            "Hello REFLITE Technologies!",
            "",
            `Name: ${name}`,
            `Email: ${email}`,
            phone ? `Phone: ${phone}` : null,
            `Service: ${service}`,
            "",
            `Project details: ${message}`
        ].filter(Boolean).join("\n");

        if (formStatus) {
            formStatus.textContent = "Opening WhatsApp with your inquiry...";
        }

        window.open(`https://wa.me/254115295927?text=${encodeURIComponent(whatsappMessage)}`, "_blank", "noopener,noreferrer");
        contactForm.reset();
    });
}

document.querySelectorAll("#contacts .social-links a").forEach((socialLink) => {
    socialLink.addEventListener("click", (event) => {
        if (socialLink.getAttribute("href") === "#") {
            event.preventDefault();
        }
    });
});

const currentYear = document.querySelector("#current-year");
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

const contactSection = document.querySelector("#contacts");

if (contactSection && !reduceMotion.matches) {
    let contactScrollFrame = null;

    const updateContactBackground = () => {
        const rect = contactSection.getBoundingClientRect();
        const viewportCenter = window.innerHeight / 2;
        const sectionCenter = rect.top + rect.height / 2;
        const distanceFromCenter = sectionCenter - viewportCenter;
        const offset = Math.max(-24, Math.min(24, distanceFromCenter * -0.05));

        contactSection.style.setProperty("--contact-bg-offset", `${offset.toFixed(2)}px`);
        contactScrollFrame = null;
    };

    window.addEventListener("scroll", () => {
        if (!contactScrollFrame) {
            contactScrollFrame = window.requestAnimationFrame(updateContactBackground);
        }
    }, { passive: true });

    window.addEventListener("resize", updateContactBackground);
    updateContactBackground();
}

const navigationLinks = document.querySelectorAll('nav a[href^="#"]');
const navigationSections = Array.from(navigationLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

const setActiveNavigation = (sectionId) => {
    navigationLinks.forEach((link) => {
        const listItem = link.closest("li");
        const isActive = link.getAttribute("href") === `#${sectionId}`;

        listItem?.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
};

navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
        const href = link.getAttribute("href");
        if (href) {
            setActiveNavigation(href.slice(1));
        }
    });
});

let navigationScrollFrame = null;

const updateActiveNavigation = () => {
    const headerOffset = document.querySelector("header")?.offsetHeight || 78;
    const marker = headerOffset + window.innerHeight * 0.24;
    let activeSection = navigationSections[0];

    navigationSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > headerOffset) {
            activeSection = section;
        }
    });

    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        activeSection = document.querySelector("#contacts");
    }

    if (activeSection?.id) {
        setActiveNavigation(activeSection.id);
    }

    navigationScrollFrame = null;
};

window.addEventListener("scroll", () => {
    if (!navigationScrollFrame) {
        navigationScrollFrame = window.requestAnimationFrame(updateActiveNavigation);
    }
}, { passive: true });

window.addEventListener("resize", updateActiveNavigation);
updateActiveNavigation();

const siteHeader = document.querySelector("header");
const navToggle = document.querySelector(".nav-toggle");
const mainNavigation = document.querySelector("#main-navigation");

const setNavigationOpen = (isOpen) => {
    if (!siteHeader || !navToggle) return;

    siteHeader.classList.toggle("nav-open", isOpen);
    document.body.classList.toggle("nav-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
};

navToggle?.addEventListener("click", () => {
    setNavigationOpen(!siteHeader?.classList.contains("nav-open"));
});

mainNavigation?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setNavigationOpen(false));
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setNavigationOpen(false);
});

window.matchMedia("(min-width: 1001px)").addEventListener("change", (event) => {
    if (event.matches) setNavigationOpen(false);
});

const aiButton = document.querySelector(".floating-ai-button");
const aiAssistant = document.querySelector("#ai-assistant");
const aiClose = document.querySelector(".ai-close");
const aiChatForm = document.querySelector(".ai-chat-form");
const aiInput = document.querySelector("#ai-chat-input");
const aiMessages = document.querySelector(".ai-messages");

const setAssistantOpen = (isOpen) => {
    if (!aiAssistant || !aiButton) return;

    aiAssistant.classList.toggle("is-open", isOpen);
    aiAssistant.setAttribute("aria-hidden", String(!isOpen));
    aiButton.setAttribute("aria-expanded", String(isOpen));

    if (isOpen) {
        window.setTimeout(() => aiInput?.focus(), 220);
    }
};

const getAssistantReply = (message) => {
    const text = message.toLowerCase();

    if (text.includes("service")) {
        return "REFLITE offers web development, graphic design, UI/UX design, video editing, IT support and printing solutions.";
    }
    if (text.includes("project") || text.includes("start")) {
        return "Great. Share a short overview of your project, preferred timeline and budget through the contact form or WhatsApp.";
    }
    if (text.includes("price") || text.includes("cost") || text.includes("budget")) {
        return "Pricing depends on the scope and requirements. Tell us what you need and we will prepare a suitable proposal.";
    }
    if (text.includes("contact") || text.includes("email") || text.includes("phone")) {
        return "You can use the contact form below or email info@reflitetechnologies.com.";
    }
    if (text.includes("internet") || text.includes("kaimosi")) {
        return "Internet supply around Kaimosi is scheduled to begin on 25 January 2027.";
    }
     if (text.includes("call") || text.includes("contact")) {
        return "contact us directly through our safaricom line at +254 115 295 927 or email us at reflitetecnologies@gmail.com";
    }

    return "Thanks for your message. For a detailed response, please use the contact form or WhatsApp to reach our team.";
};

const sendAssistantMessage = (message) => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage || !aiMessages) return;

    const userMessage = document.createElement("div");
    userMessage.className = "ai-message user";
    userMessage.textContent = trimmedMessage;
    aiMessages.appendChild(userMessage);

    if (aiInput) aiInput.value = "";
    aiMessages.scrollTop = aiMessages.scrollHeight;

    window.setTimeout(() => {
        const botMessage = document.createElement("div");
        botMessage.className = "ai-message bot";
        botMessage.textContent = getAssistantReply(trimmedMessage);
        aiMessages.appendChild(botMessage);
        aiMessages.scrollTop = aiMessages.scrollHeight;
    }, 420);
};

aiButton?.addEventListener("click", () => {
    setAssistantOpen(!aiAssistant?.classList.contains("is-open"));
});

aiClose?.addEventListener("click", () => setAssistantOpen(false));

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setAssistantOpen(false);
});

aiChatForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (aiInput) sendAssistantMessage(aiInput.value);
});

document.querySelectorAll(".ai-suggestions button").forEach((suggestion) => {
    suggestion.addEventListener("click", () => {
        sendAssistantMessage(suggestion.dataset.message || suggestion.textContent);
    });
});
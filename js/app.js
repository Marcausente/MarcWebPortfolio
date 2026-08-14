document.addEventListener("DOMContentLoaded", function () {
  // Nuevo header/nav
  const header = document.querySelector(".header");
  const navContainer = document.querySelector(".nav-container");
  const navToggle = document.getElementById("nav-toggle");
  const navLinksContainer = document.querySelector(".nav-links");
  const navBackdrop = document.querySelector(".nav-backdrop");

  // Ajustar --header-height dinámicamente
  function setHeaderHeightVar() {
    if (header) {
      const height = header.offsetHeight;
      document.documentElement.style.setProperty(
        "--header-height",
        height + "px",
      );
    }
  }
  setHeaderHeightVar();
  window.addEventListener("load", setHeaderHeightVar);
  window.addEventListener("resize", setHeaderHeightVar);

  // Toggle menú móvil
  if (navToggle && navLinksContainer) {
    navToggle.addEventListener("click", function () {
      const isActive = navLinksContainer.classList.toggle("active");
      navToggle.classList.toggle("active", isActive);
      navToggle.setAttribute("aria-expanded", isActive ? "true" : "false");
      document.body.classList.toggle("nav-open", isActive);
      if (navBackdrop) navBackdrop.classList.toggle("active", isActive);
      if (isActive) {
        // Removed inline top assignment to allow CSS full-screen overlay
        // navLinksContainer.style.top = ...
      }
    });
    // Cerrar al pulsar enlace
    navLinksContainer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinksContainer.classList.remove("active");
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
        if (navBackdrop) navBackdrop.classList.remove("active");
      });
    });
    // Cerrar al hacer click fuera
    document.addEventListener("click", (e) => {
      if (
        !navLinksContainer.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        navLinksContainer.classList.remove("active");
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
        if (navBackdrop) navBackdrop.classList.remove("active");
      }
    });
    // Cerrar con Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        navLinksContainer.classList.remove("active");
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
        if (navBackdrop) navBackdrop.classList.remove("active");
      }
    });
    // Cerrar al pasar a escritorio
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        navLinksContainer.classList.remove("active");
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
        if (navBackdrop) navBackdrop.classList.remove("active");
      }
    });
  }

  // Efecto ocultar/mostrar header en scroll
  let lastScrollY = window.scrollY;
  window.addEventListener("scroll", function () {
    const currentScrollY = window.scrollY;
    if (navContainer) {
      if (currentScrollY > 50) {
        navContainer.classList.add("nav-scrolled");
      } else {
        navContainer.classList.remove("nav-scrolled");
      }
    }
    if (header) {
      header.classList.toggle("scrolled", currentScrollY > 100);
      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        header.style.transform = "translateY(-100%)";
      } else {
        header.style.transform = "translateY(0)";
      }
    }
    lastScrollY = currentScrollY;
    // Progreso de scroll
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop || document.body.scrollTop;
    const scrollHeight = doc.scrollHeight - doc.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    const progressEl = document.querySelector(".scroll-progress");
    if (progressEl) {
      progressEl.style.width = progress + "%";
    }
  });
  // Legacy menu-toggle block removed
  const logosContainers = document.querySelectorAll(".logos-container .logos");

  logosContainers.forEach((container) => {
    const logos = container.querySelectorAll("img");
    const logoCount = logos.length;

    // La duración de la animación depende del número de iconos
    const animationDuration = logoCount * 1; // 1 segundo por cada icono
    container.style.animationDuration = `${animationDuration}s`;
  });

  // Efecto de aparición gradual al cargar la página
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.opacity = "1";
    document.body.style.transition = "opacity 0.8s ease";
  }, 100);

  // Inicializar los badges de tecnología con retraso escalonado
  const techBadges = document.querySelectorAll(".tech-badge");
  techBadges.forEach((badge, index) => {
    badge.style.setProperty("--i", index);
  });

  // Efecto parallax mejorado para el fondo
  const backgroundAnimation = document.querySelector(".background-animation");
  const patternOverlay = document.querySelector(".pattern-overlay");
  const gradientBg = document.querySelector(".gradient-bg");
  const shapes = document.querySelectorAll(".shape");
  const heroSection = document.querySelector(".hero-section");
  const profileImage = document.querySelector(".profile-image-wrapper");

  if (backgroundAnimation && patternOverlay && gradientBg && heroSection) {
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    const ease = 0.1;

    document.addEventListener("mousemove", (e) => {
      // Calcular posición relativa del ratón (valores entre -1 y 1)
      mouseX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      mouseY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    });

    // Función de animación para movimiento suave
    function animateParallax() {
      // Aplicar suavizado al movimiento
      currentX += (mouseX - currentX) * ease;
      currentY += (mouseY - currentY) * ease;

      // Aplicar transformaciones con diferentes intensidades para crear efecto de profundidad
      patternOverlay.style.transform = `translate(${currentX * -15}px, ${currentY * -15}px)`;

      // Mover las formas con diferentes intensidades
      shapes.forEach((shape, index) => {
        const intensity = (index + 1) * 8;
        shape.style.transform = `translate(${currentX * intensity}px, ${currentY * intensity}px)`;
      });

      // Efecto sutil en la imagen de perfil
      if (profileImage) {
        profileImage.style.transform = `translate(${currentX * 10}px, ${currentY * 10}px)`;
      }

      requestAnimationFrame(animateParallax);
    }

    // Iniciar la animación
    animateParallax();
  }

  // Efecto mejorado para la imagen de perfil
  const profileImg = document.querySelector(".profile-img");
  if (profileImg) {
    profileImg.addEventListener("mouseenter", () => {
      profileImg.style.boxShadow = "0 15px 35px rgba(244, 67, 54, 0.3)";
      profileImg.style.borderWidth = "5px";
    });

    profileImg.addEventListener("mouseleave", () => {
      profileImg.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.2)";
      profileImg.style.borderWidth = "4px";
    });
  }

  // Añadir atributo data-text para el efecto glitch
  const heroName = document.querySelector(".hero-name");
  if (heroName) {
    const nameText = heroName.textContent;
    heroName.setAttribute("data-text", nameText);
  }

  // Efecto de typing para el texto "Marcausente"
  const typewriter = document.querySelector(".typewriter");
  if (typewriter) {
    const text = typewriter.textContent;
    typewriter.textContent = "";
    let i = 0;

    function typeText() {
      if (i < text.length) {
        typewriter.textContent += text.charAt(i);
        i++;
        setTimeout(typeText, 100);
      }
    }

    // Iniciar el efecto cuando el elemento sea visible
    const typewriterObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        typeText();
        typewriterObserver.unobserve(typewriter);
      }
    });

    typewriterObserver.observe(typewriter);
  }

  // Efecto de hover 3D para los botones
  const heroButtons = document.querySelectorAll(".hero-button");
  heroButtons.forEach((button) => {
    button.addEventListener("mousemove", (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const angleX = (y - centerY) / 10;
      const angleY = (centerX - x) / 10;

      button.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateZ(10px)`;
    });

    button.addEventListener("mouseleave", () => {
      button.style.transform =
        "perspective(1000px) rotateX(0) rotateY(0) translateZ(0)";
    });
  });

  // Navegación suave
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 70,
          behavior: "smooth",
        });
      }
    });
  });

  // Actualizar enlace activo según la posición de desplazamiento
  window.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY;

    document.querySelectorAll("section").forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        document
          .querySelectorAll(".navbar a, .nav .nav-link")
          .forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${sectionId}`) {
              link.classList.add("active");
            }
          });
      }
    });

    // Mostrar/ocultar indicador de scroll basado en la posición
    const scrollIndicator = document.querySelector(".scroll-indicator");
    if (scrollIndicator) {
      if (scrollPosition > 100) {
        scrollIndicator.style.opacity = "0";
      } else {
        scrollIndicator.style.opacity = "1";
      }
    }
  });

  // ================= APPLE CONCEPTUAL SCROLL ASSEMBLY OBSERVER ================= //
  // Asignar clase apple-assemble y data-delay a tarjetas de proyectos y contenedores
  document.querySelectorAll(".project-card").forEach((card, index) => {
    card.classList.add("apple-assemble", "spotlight-card");
    const delay = (index % 3) * 0.18;
    card.setAttribute("data-delay", `${delay}s`);
  });

  document.querySelectorAll(".skills-category, .timeline-item").forEach((el, index) => {
    el.classList.add("apple-assemble");
    const delay = (index % 4) * 0.14;
    el.setAttribute("data-delay", `${delay}s`);
  });

  // Asignar data-delay para otros elementos que usan ensamblado escalonado
  document.querySelectorAll(".apple-assemble, .apple-reveal-title").forEach((el, index) => {
    if (!el.hasAttribute("data-delay")) {
      const delay = (index % 3) * 0.1;
      el.setAttribute("data-delay", `${delay}s`);
    }
  });

  const appleAssemblyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        if (entry.isIntersecting) {
          // Construcción / Ensamblado al entrar en el viewport (desde arriba o abajo)
          const delay = el.getAttribute("data-delay") || "0s";
          el.style.transitionDelay = delay;
          el.classList.remove("deconstruct-top", "deconstruct-bottom");
          el.classList.add("assembled");
        } else {
          // Deconstrucción inmediata al salir del viewport
          el.style.transitionDelay = "0s";
          el.classList.remove("assembled");
          if (entry.boundingClientRect.top < 0) {
            // Salió por arriba (scroll hacia abajo) -> Deconstrucción hacia arriba
            el.classList.add("deconstruct-top");
            el.classList.remove("deconstruct-bottom");
          } else {
            // Salió por abajo (scroll hacia arriba) -> Deconstrucción hacia abajo
            el.classList.add("deconstruct-bottom");
            el.classList.remove("deconstruct-top");
          }
        }
      });
    },
    {
      threshold: 0.05,
      rootMargin: "-20px 0px -20px 0px",
    }
  );

  document
    .querySelectorAll(".apple-assemble, .apple-reveal-title, section")
    .forEach((el) => {
      appleAssemblyObserver.observe(el);
    });

  // ================= APPLE SPOTLIGHT MOUSE TRACKING (THROTTLED) ================= //
  document.querySelectorAll(".spotlight-card, .project-card, .profile-card, .about-details, .contact-card").forEach((card) => {
    let ticking = false;

    card.addEventListener("mousemove", (e) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;

          card.style.setProperty("--mouse-x", `${x}px`);
          card.style.setProperty("--mouse-y", `${y}px`);

          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = ((y - centerY) / centerY) * -4;
          const rotateY = ((x - centerX) / centerX) * 4;

          if (card.classList.contains("assembled")) {
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    });

    card.addEventListener("mouseleave", () => {
      if (card.classList.contains("assembled")) {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      }
    });
  });

  // Lazy-loading para imágenes no críticas
  document
    .querySelectorAll(".project-image img, .logos-row img, .logos img")
    .forEach((img) => {
      if (!img.hasAttribute("loading")) {
        img.setAttribute("loading", "lazy");
      }
      if (!img.hasAttribute("decoding")) {
        img.setAttribute("decoding", "async");
      }
    });

  // Obtener offset del header desde CSS variable
  function getHeaderOffset() {
    const varValue = getComputedStyle(
      document.documentElement,
    ).getPropertyValue("--header-height");
    const parsed = parseInt(varValue);
    if (!isNaN(parsed) && parsed > 0) return parsed;
    return header ? header.offsetHeight : 96;
  }

  // Función mejorada para scroll suave
  function scrollToSection(targetId) {
    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;

    const headerOffset = getHeaderOffset();
    const elementPosition = targetElement.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }

  // Aplicar a todos los enlaces internos
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      scrollToSection(targetId);
    });
  });

  // Manejar específicamente el indicador de scroll (flecha)
  const scrollIndicator = document.querySelector(".scroll-indicator a");
  if (scrollIndicator) {
    scrollIndicator.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      scrollToSection(targetId);
    });
  }

  // Manejar los enlaces de la navbar
  document.querySelectorAll(".navbar a, .nav .nav-link").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");

      if (targetId === "#top" || targetId === "#") {
        // Scroll al inicio de la página
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      } else if (targetId.startsWith("#")) {
        // Scroll a una sección específica
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          const headerOffset = getHeaderOffset();
          const elementPosition = targetSection.offsetTop - headerOffset;

          window.scrollTo({
            top: elementPosition,
            behavior: "smooth",
          });
        }
      }
    });
  });

  // Manejar específicamente el enlace de inicio
  const inicioLink = document.getElementById("inicio-link");
  if (inicioLink) {
    inicioLink.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // Funcionalidad para las pestañas en la sección Sobre Mí
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanes = document.querySelectorAll(".tab-pane");

  // Inicializar las barras de habilidades con animación
  function initSkillBars() {
    const skillLevels = document.querySelectorAll(".skill-level");
    skillLevels.forEach((level) => {
      const width = level.style.width;
      level.style.width = "0";
      setTimeout(() => {
        level.style.width = width;
      }, 300);
    });
  }

  // Cambiar entre pestañas
  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Desactivar todas las pestañas
      tabButtons.forEach((btn) => btn.classList.remove("active"));
      tabPanes.forEach((pane) => pane.classList.remove("active"));

      // Activar la pestaña seleccionada
      button.classList.add("active");
      const tabId = button.getAttribute("data-tab");
      const targetPane = document.getElementById(`${tabId}-tab`);

      if (targetPane) {
        targetPane.classList.add("active");

        // Si es la pestaña de habilidades, inicializar las barras
        if (tabId === "skills") {
          initSkillBars();
        }
      }
    });
  });

  // Inicializar las barras de habilidades cuando se hace visible la sección
  const skillsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && document.getElementById("skills-tab")) {
          initSkillBars();
          skillsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0, rootMargin: "0px 0px -100px 0px" }
  );

  const aboutSection = document.getElementById("about");
  if (aboutSection) {
    skillsObserver.observe(aboutSection);
  }

  // ================= MACOS TERMINAL CODE EDITOR BENTO CARD ================= //
  const macTabs = document.querySelectorAll(".mac-tab");
  const macCodeDisplay = document.getElementById("mac-code-display");
  const macCopyBtn = document.getElementById("mac-copy-btn");

  const codeSnippets = {
    swift: {
      raw: `struct MarcDeveloper {\n    let name = "Marc Fernández Messa"\n    let age: Int = 21\n    let primaryStack = ["SwiftUI", "iOS", "Kotlin"]\n    let status = "Building elegant cross-platform apps"\n\n    func buildApp() -> String {\n        return "Creating high performance mobile experiences"\n    }\n}`,
      html: `<span class="code-kw">struct</span> <span class="code-type">MarcDeveloper</span> {\n    <span class="code-kw">let</span> name = <span class="code-str">"Marc Fernández Messa"</span>\n    <span class="code-kw">let</span> age: <span class="code-type">Int</span> = <span class="code-num">21</span>\n    <span class="code-kw">let</span> primaryStack = [<span class="code-str">"SwiftUI"</span>, <span class="code-str">"iOS"</span>, <span class="code-str">"Kotlin"</span>]\n    <span class="code-kw">let</span> status = <span class="code-str">"Building elegant cross-platform apps"</span>\n\n    <span class="code-kw">func</span> <span class="code-fn">buildApp</span>() -> <span class="code-type">String</span> {\n        <span class="code-kw">return</span> <span class="code-str">"Creating high performance mobile experiences"</span>\n    }\n}`
    },
    kt: {
      raw: `data class MarcDeveloper(\n    val name: String = "Marc Fernández Messa",\n    val age: Int = 21,\n    val platform: String = "Android & Jetpack Compose",\n    val skills: List<String> = listOf("Kotlin", "Java", "Flutter")\n) {\n    fun createSolution(): String = "Building intuitive mobile solutions"\n}`,
      html: `<span class="code-kw">data class</span> <span class="code-type">MarcDeveloper</span>(\n    <span class="code-kw">val</span> name: <span class="code-type">String</span> = <span class="code-str">"Marc Fernández Messa"</span>,\n    <span class="code-kw">val</span> age: <span class="code-type">Int</span> = <span class="code-num">21</span>,\n    <span class="code-kw">val</span> platform: <span class="code-type">String</span> = <span class="code-str">"Android & Jetpack Compose"</span>,\n    <span class="code-kw">val</span> skills: <span class="code-type">List</span>&lt;<span class="code-type">String</span>&gt; = <span class="code-fn">listOf</span>(<span class="code-str">"Kotlin"</span>, <span class="code-str">"Java"</span>, <span class="code-str">"Flutter"</span>)\n) {\n    <span class="code-kw">fun</span> <span class="code-fn">createSolution</span>(): <span class="code-type">String</span> = <span class="code-str">"Building intuitive mobile solutions"</span>\n}`
    },
    js: {
      raw: `const developer = {\n  name: "Marc Fernández Messa",\n  age: 21,\n  specialty: "Full-Stack & Mobile Development",\n  stack: ["React.js", "Node.js", "Supabase", "Laravel"],\n  getMotto: () => "Transforming ideas into digital reality"\n};`,
      html: `<span class="code-kw">const</span> developer = {\n  name: <span class="code-str">"Marc Fernández Messa"</span>,\n  age: <span class="code-num">21</span>,\n  specialty: <span class="code-str">"Full-Stack & Mobile Development"</span>,\n  stack: [<span class="code-str">"React.js"</span>, <span class="code-str">"Node.js"</span>, <span class="code-str">"Supabase"</span>, <span class="code-str">"Laravel"</span>],\n  <span class="code-fn">getMotto</span>: () => <span class="code-str">"Transforming ideas into digital reality"</span>\n};`
    }
  };

  let activeLang = "swift";

  function loadCode(lang) {
    if (!macCodeDisplay || !codeSnippets[lang]) return;
    activeLang = lang;
    macCodeDisplay.innerHTML = codeSnippets[lang].html;
  }

  macTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      macTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const lang = tab.getAttribute("data-lang");
      loadCode(lang);
    });
  });

  if (macCopyBtn) {
    macCopyBtn.addEventListener("click", () => {
      if (codeSnippets[activeLang]) {
        copyToClipboard(codeSnippets[activeLang].raw, `Código (${activeLang.toUpperCase()})`);
      }
    });
  }

  loadCode("swift");

  // ================= APPLE ACTIVITY RINGS ANIMATION ================= //
  const ringsCard = document.querySelector(".apple-rings-card");
  if (ringsCard) {
    const ringObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const redRing = ringsCard.querySelector(".ring-red");
          const greenRing = ringsCard.querySelector(".ring-green");
          const blueRing = ringsCard.querySelector(".ring-blue");

          if (redRing) redRing.style.strokeDashoffset = "35.18";
          if (greenRing) greenRing.style.strokeDashoffset = "49";
          if (blueRing) blueRing.style.strokeDashoffset = "25.6";

          ringObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    ringObserver.observe(ringsCard);
  }

  // ================= APPLE HAPTIC AUDIO FEEDBACK SYSTEM ================= //
  let audioCtx = null;
  let soundEnabled = localStorage.getItem("apple_haptic_sound") === "enabled";

  const soundToggleBtn = document.getElementById("sound-toggle-btn");
  const soundIconMuteSVG = `<svg class="sound-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`;
  const soundIconOnSVG = `<svg class="sound-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`;

  function updateSoundToggleUI() {
    if (!soundToggleBtn) return;
    const iconSpan = soundToggleBtn.querySelector(".sound-icon");
    if (soundEnabled) {
      soundToggleBtn.classList.add("sound-active");
      if (iconSpan) iconSpan.innerHTML = soundIconOnSVG;
    } else {
      soundToggleBtn.classList.remove("sound-active");
      if (iconSpan) iconSpan.innerHTML = soundIconMuteSVG;
    }
  }

  function initAudioCtx() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  function playHapticClick(type = "soft") {
    if (!soundEnabled) return;
    try {
      initAudioCtx();
      if (!audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;

      if (type === "soft") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(650, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.015);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.015);
        osc.start(now);
        osc.stop(now + 0.015);
      } else if (type === "pop") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(450, now);
        osc.frequency.exponentialRampToValueAtTime(950, now + 0.035);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
        osc.start(now);
        osc.stop(now + 0.035);
      } else if (type === "toggle") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.025);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);
        osc.start(now);
        osc.stop(now + 0.025);
      }
    } catch (e) {
      // Ignore audio autoplay restriction errors
    }
  }

  if (soundToggleBtn) {
    updateSoundToggleUI();
    soundToggleBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      localStorage.setItem("apple_haptic_sound", soundEnabled ? "enabled" : "disabled");
      updateSoundToggleUI();
      if (soundEnabled) {
        playHapticClick("toggle");
        showToast("Sonidos Hápticos Activados");
      } else {
        showToast("Sonidos Hápticos Desactivados");
      }
    });
  }

  // Bind haptic audio to UI interactions
  document.querySelectorAll(".filter-btn, .tab-btn, .mac-tab, .nav-link").forEach(el => {
    el.addEventListener("click", () => playHapticClick("soft"));
  });

  // Asegurar tema oscuro OLED por defecto
  document.documentElement.removeAttribute("data-theme");
  localStorage.removeItem("apple_theme");

  // ================= MACOS CONTROL CENTER FLOATING WIDGET ================= //
  const ccTrigger = document.getElementById("cc-trigger");
  const ccPanel = document.getElementById("cc-panel");
  const ccLiveClock = document.getElementById("cc-live-clock");
  const ccSoundWidget = document.getElementById("cc-sound-widget");
  const ccSoundStateText = document.getElementById("cc-sound-state-text");
  const ccCopyEmail = document.getElementById("cc-copy-email");
  const ccOpenGithub = document.getElementById("cc-open-github");
  const ccOpenLinkedin = document.getElementById("cc-open-linkedin");

  function updateCCLiveClock() {
    if (!ccLiveClock) return;
    const now = new Date();
    const options = { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false };
    const timeString = new Intl.DateTimeFormat("es-ES", options).format(now);
    ccLiveClock.textContent = `${timeString} CET`;
  }
  updateCCLiveClock();
  setInterval(updateCCLiveClock, 1000);

  function toggleControlCenter(show) {
    if (!ccPanel || !ccTrigger) return;
    const isCurrentlyActive = ccPanel.classList.contains("active");
    const shouldShow = show !== undefined ? show : !isCurrentlyActive;

    if (shouldShow) {
      ccPanel.classList.add("active");
      ccTrigger.classList.add("active");
      ccPanel.setAttribute("aria-hidden", "false");
      playHapticClick("pop");
    } else {
      ccPanel.classList.remove("active");
      ccTrigger.classList.remove("active");
      ccPanel.setAttribute("aria-hidden", "true");
    }
  }

  function updateCCSoundUI() {
    if (!ccSoundWidget || !ccSoundStateText) return;
    if (soundEnabled) {
      ccSoundWidget.classList.add("active");
      ccSoundStateText.textContent = "Activado";
    } else {
      ccSoundWidget.classList.remove("active");
      ccSoundStateText.textContent = "Desactivado";
    }
  }

  if (ccTrigger) {
    ccTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleControlCenter();
    });
  }

  if (ccPanel) {
    ccPanel.addEventListener("click", (e) => {
      e.stopPropagation();
    });
  }

  document.addEventListener("click", (e) => {
    if (ccPanel && ccPanel.classList.contains("active")) {
      if (!ccPanel.contains(e.target) && !ccTrigger.contains(e.target)) {
        toggleControlCenter(false);
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && ccPanel && ccPanel.classList.contains("active")) {
      toggleControlCenter(false);
    }
  });

  if (ccSoundWidget) {
    updateCCSoundUI();
    ccSoundWidget.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      localStorage.setItem("apple_haptic_sound", soundEnabled ? "enabled" : "disabled");
      updateSoundToggleUI();
      updateCCSoundUI();
      if (soundEnabled) {
        playHapticClick("toggle");
        showToast("Sonidos Hápticos Activados");
      } else {
        showToast("Sonidos Hápticos Desactivados");
      }
    });
  }

  if (ccCopyEmail) {
    ccCopyEmail.addEventListener("click", () => {
      copyToClipboard("marcausente@gmail.com", "Email");
    });
  }

  if (ccOpenGithub) {
    ccOpenGithub.addEventListener("click", () => {
      playHapticClick("soft");
      window.open("https://github.com/Marcausente", "_blank");
    });
  }

  if (ccOpenLinkedin) {
    ccOpenLinkedin.addEventListener("click", () => {
      playHapticClick("soft");
      window.open("https://www.linkedin.com/in/marc-fern%C3%A1ndez-1058ba332", "_blank");
    });
  }

  // ================= GITHUB REAL LIVE ACTIVITY GRID ================= //
  const ghGridDays = document.getElementById("gh-grid-days");
  if (ghGridDays) {
    const monthNames = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

    function renderContributionGrid(contributions) {
      ghGridDays.innerHTML = "";
      const fragment = document.createDocumentFragment();

      contributions.forEach(item => {
        const dayEl = document.createElement("span");
        dayEl.classList.add("gh-day", `level-${item.level}`);

        const parts = item.date.split("-");
        const monthIdx = parseInt(parts[1], 10) - 1;
        const dayNum = parseInt(parts[2], 10);
        const dateStr = `${dayNum} de ${monthNames[monthIdx]}`;

        const count = item.count;
        const titleStr = count === 0 ? `Sin actividad el ${dateStr}` : `${count} commit${count > 1 ? 's' : ''} el ${dateStr}`;
        dayEl.setAttribute("title", titleStr);

        dayEl.addEventListener("click", () => {
          playHapticClick("soft");
          showToast(titleStr);
        });

        fragment.appendChild(dayEl);
      });

      ghGridDays.appendChild(fragment);
    }

    // Intentar obtener datos reales del perfil @Marcausente en GitHub
    fetch("https://github-contributions-api.jogruber.de/v4/Marcausente")
      .then(res => res.json())
      .then(data => {
        if (data && data.contributions && data.contributions.length > 0) {
          // ORDENAR CRONOLÓGICAMENTE: La API devuelve los bloques por año (2026, 2025, 2024...)
          data.contributions.sort((a, b) => a.date.localeCompare(b.date));

          // Filtrar contribuciones hasta el día de hoy (evitar días futuros del año actual)
          const todayStr = new Date().toISOString().split("T")[0];
          const pastContribs = data.contributions.filter(item => item.date <= todayStr);
          const lastYearContribs = pastContribs.length >= 364 ? pastContribs.slice(-364) : pastContribs;

          renderContributionGrid(lastYearContribs);

          // Actualizar métricas reales exactas con las del último año (igual que en GitHub.com)
          const commitValEl = document.querySelector(".gh-metric-val");
          const commitLblEl = document.querySelector(".gh-metric-lbl");
          if (commitValEl) {
            const totalLastYear = lastYearContribs.reduce((sum, item) => sum + item.count, 0);
            commitValEl.textContent = totalLastYear.toLocaleString("es-ES");
          }
          if (commitLblEl) {
            commitLblEl.textContent = "Contribuciones (último año)";
          }
        }
      })
      .catch(() => {
        // Fallback procedural en caso de falta de conexión
        const fallbackContribs = [];
        const today = new Date();
        for (let i = 363; i >= 0; i--) {
          const d = new Date();
          d.setDate(today.getDate() - i);
          const dateStr = d.toISOString().split('T')[0];
          const rand = Math.random();
          let level = 0, count = 0;
          if (rand > 0.4) {
            level = Math.floor(Math.random() * 4) + 1;
            count = level * 3 + Math.floor(Math.random() * 5);
          }
          fallbackContribs.push({ date: dateStr, count: count, level: level });
        }
        renderContributionGrid(fallbackContribs);
      });
  }

  // ================= APPLE ABOUT SECTION TABS SWITCHER ================= //
  const aboutTabsContainer = document.querySelector(".about-tabs");
  if (aboutTabsContainer) {
    aboutTabsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;

      const targetTab = btn.getAttribute("data-tab");
      if (!targetTab) return;

      // Actualizar botones activos
      const allBtns = aboutTabsContainer.querySelectorAll(".tab-btn");
      allBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      // Actualizar paneles de contenido
      const allPanes = document.querySelectorAll(".about-details .tab-pane");
      allPanes.forEach(pane => {
        if (pane.id === `${targetTab}-tab`) {
          pane.classList.add("active");
          pane.style.display = "block";
        } else {
          pane.classList.remove("active");
          pane.style.display = "none";
        }
      });

      if (targetTab === "keynote" && typeof renderKeynoteSlide === "function") {
        const activeYearBtn = document.querySelector(".keynote-year-btn.active");
        const activeYear = activeYearBtn ? activeYearBtn.getAttribute("data-year") : "2022";
        renderKeynoteSlide(activeYear);
      }

      if (typeof playHapticClick === "function") {
        playHapticClick("soft");
      }
    });
  }

  // ================= IOS SEGMENTED CONTROL PROJECT FILTER ================= //
  const filterBtns = document.querySelectorAll(".project-filters .filter-btn");
  const projectCards = document.querySelectorAll(".projects-grid .project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      let visibleIndex = 0;
      projectCards.forEach(card => {
        const categories = card.getAttribute("data-category") || "";

        if (filter === "all" || categories.includes(filter)) {
          card.classList.remove("filter-hidden");
          card.style.transitionDelay = `${(visibleIndex % 3) * 0.12}s`;
          visibleIndex++;
          requestAnimationFrame(() => {
            card.classList.add("assembled");
          });
        } else {
          card.classList.remove("assembled");
          card.classList.add("filter-hidden");
        }
      });
    });
  });

  // ================= DYNAMIC ISLAND LIVE CLOCK UPDATER ================= //
  function updateLiveClock() {
    const clockEl = document.getElementById("live-clock");
    if (!clockEl) return;
    const now = new Date();
    const options = { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false };
    const timeString = new Intl.DateTimeFormat("es-ES", options).format(now);
    clockEl.textContent = `${timeString} CET`;
  }
  updateLiveClock();
  setInterval(updateLiveClock, 1000);

  // ================= MACOS SPOTLIGHT COMMAND PALETTE (⌘K / Ctrl+K) ================= //
  const cmdTrigger = document.getElementById("cmd-trigger");
  const cmdBackdrop = document.getElementById("cmd-backdrop");
  const cmdInput = document.getElementById("cmd-input");
  const cmdResults = document.getElementById("cmd-results");
  const toastNotification = document.getElementById("toast-notification");

  let selectedIndex = 0;
  let currentFilteredItems = [];

  function showToast(message) {
    if (!toastNotification) return;
    toastNotification.textContent = message;
    toastNotification.classList.add("active");
    setTimeout(() => toastNotification.classList.remove("active"), 2500);
  }

  function copyToClipboard(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(`¡${label} copiado al portapapeles!`);
      }).catch(() => {
        showToast(`Copiado: ${text}`);
      });
    } else {
      showToast(`Copiado: ${text}`);
    }
  }

  // Recopilar proyectos dinámicamente de la página
  function getProjectItems() {
    const items = [];
    document.querySelectorAll(".project-card").forEach((card, i) => {
      const title = card.querySelector("h3") ? card.querySelector("h3").textContent.trim() : `Proyecto ${i + 1}`;
      const subtitle = card.querySelector("p") ? card.querySelector("p").textContent.trim() : "";
      const techTags = Array.from(card.querySelectorAll(".project-tech span")).map(s => s.textContent.trim()).join(", ");

      items.push({
        id: `proj-${i}`,
        title: title,
        subtitle: techTags ? `${techTags} — ${subtitle.slice(0, 55)}...` : subtitle.slice(0, 70),
        category: "Proyectos",
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
        badge: "Ver",
        action: () => {
          closeCmdPalette();
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.add("assembled");
          card.style.borderColor = "#ffffff";
          setTimeout(() => card.style.borderColor = "", 2000);
        }
      });
    });
    return items;
  }

  // Acciones estáticas y navegación
  function getStaticItems() {
    return [
      {
        id: "nav-home",
        title: "Inicio",
        subtitle: "Ir al encabezado principal",
        category: "Navegación",
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
        badge: "Ir",
        action: () => { closeCmdPalette(); window.scrollTo({ top: 0, behavior: "smooth" }); }
      },
      {
        id: "nav-about",
        title: "Sobre Mí",
        subtitle: "Ir a Biografía, Formación y Habilidades",
        category: "Navegación",
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
        badge: "Ir",
        action: () => { closeCmdPalette(); scrollToSection("#about"); }
      },
      {
        id: "nav-projects",
        title: "Mis Proyectos",
        subtitle: "Explorar todos los proyectos desarrollados",
        category: "Navegación",
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="2" y1="20" x2="22" y2="20"/></svg>',
        badge: "Ir",
        action: () => { closeCmdPalette(); scrollToSection("#mis-proyectos"); }
      },
      {
        id: "nav-contact",
        title: "Contacto",
        subtitle: "Ir al formulario de mensaje y redes",
        category: "Navegación",
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
        badge: "Ir",
        action: () => { closeCmdPalette(); scrollToSection("#contacto"); }
      },
      {
        id: "act-email",
        title: "Copiar Email",
        subtitle: "marcausente@gmail.com",
        category: "Acciones Rápidas",
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
        badge: "Copiar",
        action: () => { closeCmdPalette(); copyToClipboard("marcausente@gmail.com", "Email"); }
      },
      {
        id: "act-github",
        title: "Abrir GitHub",
        subtitle: "github.com/marcausente",
        category: "Acciones Rápidas",
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>',
        badge: "Abrir",
        action: () => { closeCmdPalette(); window.open("https://github.com/marcausente", "_blank"); }
      },
      {
        id: "act-linkedin",
        title: "Abrir LinkedIn",
        subtitle: "linkedin.com/in/marc-fernández-1058ba332",
        category: "Acciones Rápidas",
        icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
        badge: "Abrir",
        action: () => { closeCmdPalette(); window.open("https://www.linkedin.com/in/marc-fern%C3%A1ndez-1058ba332", "_blank"); }
      }
    ];
  }

  function getAllItems() {
    return [...getStaticItems(), ...getProjectItems()];
  }

  function renderResults(query = "") {
    if (!cmdResults) return;
    const cleanQuery = query.toLowerCase().trim();
    const allItems = getAllItems();

    currentFilteredItems = allItems.filter(item => {
      if (!cleanQuery) return true;
      return (
        item.title.toLowerCase().includes(cleanQuery) ||
        item.subtitle.toLowerCase().includes(cleanQuery) ||
        item.category.toLowerCase().includes(cleanQuery)
      );
    });

    if (currentFilteredItems.length === 0) {
      cmdResults.innerHTML = `<div class="cmd-no-results">No se encontraron resultados para "${query}"</div>`;
      selectedIndex = -1;
      return;
    }

    if (selectedIndex >= currentFilteredItems.length) selectedIndex = 0;
    if (selectedIndex < 0) selectedIndex = 0;

    // Agrupar por categoría
    const categories = {};
    currentFilteredItems.forEach((item, globalIdx) => {
      if (!categories[item.category]) categories[item.category] = [];
      categories[item.category].push({ ...item, globalIdx });
    });

    let html = "";
    Object.keys(categories).forEach(catName => {
      html += `<div class="cmd-group-title">${catName}</div>`;
      categories[catName].forEach(item => {
        const isSelected = item.globalIdx === selectedIndex;
        html += `
          <div class="cmd-item ${isSelected ? "selected" : ""}" data-idx="${item.globalIdx}">
            <div class="cmd-item-left">
              <div class="cmd-item-icon">${item.icon}</div>
              <div>
                <div class="cmd-item-title">${item.title}</div>
                <div class="cmd-item-subtitle">${item.subtitle}</div>
              </div>
            </div>
            <span class="cmd-item-badge">${item.badge}</span>
          </div>
        `;
      });
    });

    cmdResults.innerHTML = html;

    // Eventos de clic en ítems
    cmdResults.querySelectorAll(".cmd-item").forEach(el => {
      el.addEventListener("click", () => {
        const idx = parseInt(el.getAttribute("data-idx"));
        if (!isNaN(idx) && currentFilteredItems[idx]) {
          currentFilteredItems[idx].action();
        }
      });
    });

    // Asegurar visibilidad del elemento seleccionado
    const selectedEl = cmdResults.querySelector(".cmd-item.selected");
    if (selectedEl) {
      selectedEl.scrollIntoView({ block: "nearest" });
    }
  }

  function openCmdPalette() {
    if (!cmdBackdrop) return;
    playHapticClick("pop");
    cmdBackdrop.classList.add("active");
    cmdBackdrop.setAttribute("aria-hidden", "false");
    selectedIndex = 0;
    if (cmdInput) {
      cmdInput.value = "";
      setTimeout(() => cmdInput.focus(), 50);
    }
    renderResults("");
  }

  function closeCmdPalette() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.remove("active");
    cmdBackdrop.setAttribute("aria-hidden", "true");
    if (cmdInput) cmdInput.blur();
  }

  function toggleCmdPalette() {
    if (cmdBackdrop && cmdBackdrop.classList.contains("active")) {
      closeCmdPalette();
    } else {
      openCmdPalette();
    }
  }

  if (cmdTrigger) {
    cmdTrigger.addEventListener("click", openCmdPalette);
  }

  if (cmdBackdrop) {
    cmdBackdrop.addEventListener("click", (e) => {
      if (e.target === cmdBackdrop) closeCmdPalette();
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener("input", (e) => {
      selectedIndex = 0;
      renderResults(e.target.value);
    });
  }

  // Teclado global: ⌘K / Ctrl+K, Esc, Flechas y Enter
  document.addEventListener("keydown", (e) => {
    const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
    if (isCmdK) {
      e.preventDefault();
      toggleCmdPalette();
      return;
    }

    if (!cmdBackdrop || !cmdBackdrop.classList.contains("active")) return;

    if (e.key === "Escape") {
      e.preventDefault();
      closeCmdPalette();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (currentFilteredItems.length > 0) {
        selectedIndex = (selectedIndex + 1) % currentFilteredItems.length;
        renderResults(cmdInput ? cmdInput.value : "");
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (currentFilteredItems.length > 0) {
        selectedIndex = (selectedIndex - 1 + currentFilteredItems.length) % currentFilteredItems.length;
        renderResults(cmdInput ? cmdInput.value : "");
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (selectedIndex >= 0 && currentFilteredItems[selectedIndex]) {
        currentFilteredItems[selectedIndex].action();
      }
    }
  });

  // ================= AJAX CONTACT FORM SUBMISSION (Web3Forms Clean & Anti-Kaspersky) ================= //
  const contactForm = document.getElementById("contact-form");
  const contactSubmitBtn = document.getElementById("contact-submit-btn");
  const formResponseMsg = document.getElementById("form-response-msg");

  if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      const origBtnText = contactSubmitBtn ? contactSubmitBtn.textContent : "Enviar mensaje";
      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = true;
        contactSubmitBtn.textContent = "Enviando...";
      }

      try {
        const formData = new FormData(contactForm);
        const jsonObject = Object.fromEntries(formData);

        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(jsonObject)
        });

        const data = await response.json();

        if (response.ok && data.success) {
          if (typeof showToast === "function") {
            showToast("¡Mensaje enviado con éxito!");
          }
          contactForm.reset();
          if (formResponseMsg) {
            formResponseMsg.style.display = "block";
            formResponseMsg.className = "form-response-msg success";
            formResponseMsg.textContent = "¡Gracias por tu mensaje! Te responderé a la brevedad.";
            setTimeout(() => { formResponseMsg.style.display = "none"; }, 6000);
          }
          if (typeof playHapticClick === "function") playHapticClick("pop");
        } else {
          const errMsg = data.message || "Error al enviar el formulario.";
          if (formResponseMsg) {
            formResponseMsg.style.display = "block";
            formResponseMsg.className = "form-response-msg error";
            formResponseMsg.textContent = `No se pudo enviar: ${errMsg}`;
          }
          if (typeof showToast === "function") {
            showToast(`Error: ${errMsg}`);
          }
        }
      } catch (err) {
        if (formResponseMsg) {
          formResponseMsg.style.display = "block";
          formResponseMsg.className = "form-response-msg error";
          formResponseMsg.textContent = "Error de conexión al enviar el mensaje. Comprueba tu red o la clave de Web3Forms.";
        }
      } finally {
        if (contactSubmitBtn) {
          contactSubmitBtn.disabled = false;
          contactSubmitBtn.textContent = origBtnText;
        }
      }
    });
  }
});

// Añadir efecto de aparición gradual para elementos
document.addEventListener("scroll", function () {
  const elements = document.querySelectorAll(
    ".tech-stack span, .about-container h4, .bio",
  );

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementBottom = element.getBoundingClientRect().bottom;

    if (elementTop < window.innerHeight && elementBottom > 0) {
      element.style.opacity = "1";
      element.style.transform = "translateY(0)";
    }
  });
});

// Mostrar/ocultar indicador de scroll basado en la posición
window.addEventListener("scroll", function () {
  const scrollIndicator = document.querySelector(".scroll-indicator");
  if (window.scrollY > 100) {
    scrollIndicator.style.opacity = "0";
  } else {
    scrollIndicator.style.opacity = "1";
  }
});

// Función de scroll personalizada para mayor suavidad
function smoothScroll(target, duration) {
  const targetPosition = target;
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  let startTime = null;

  function animation(currentTime) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const run = ease(timeElapsed, startPosition, distance, duration);
    window.scrollTo(0, run);
    if (timeElapsed < duration) requestAnimationFrame(animation);
  }

  // Función de easing para un movimiento más natural
  function ease(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return (c / 2) * t * t + b;
    t--;
    return (-c / 2) * (t * (t - 2) - 1) + b;
  }

  requestAnimationFrame(animation);
}

// Asegurarse de que el scroll sea suave incluso en Safari
if (!window.CSS || !CSS.supports("scroll-behavior", "smooth")) {
  document.querySelectorAll(".navbar a, .nav .nav-link").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");

      if (targetId === "index.html") {
        smoothScroll(0, 1000);
      } else if (targetId.startsWith("#")) {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          const headerOffset = getHeaderOffset();
          const elementPosition = targetSection.getBoundingClientRect().top;
          const offsetPosition =
            elementPosition + window.pageYOffset - headerOffset;
          smoothScroll(offsetPosition, 1000);
        }
      }
    });
  });
}

// Clase CSS para la animación de aparición
document.head.insertAdjacentHTML(
  "beforeend",
  `
  <style>
    .project-card.visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  </style>
`);

// --- PARTICLE SYSTEM (APPLE MONOCHROME) ---
const canvas = document.getElementById('particles-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let particlesArray = [];

  function setCanvasSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  setCanvasSize();
  window.addEventListener('resize', () => {
    setCanvasSize();
    initParticles();
  });

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 1.5 + 0.5;
      this.speedX = Math.random() * 0.6 - 0.3;
      this.speedY = Math.random() * 0.6 - 0.3;
      this.alpha = Math.random() * 0.25 + 0.15;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
      ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    particlesArray = [];
    const numberOfParticles = Math.min(50, (canvas.width * canvas.height) / 25000);
    for (let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle());
    }
  }

  function connectParticles() {
    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a; b < particlesArray.length; b++) {
        let dx = particlesArray[a].x - particlesArray[b].x;
        let dy = particlesArray[a].y - particlesArray[b].y;
        let distance = dx * dx + dy * dy;
        if (distance < 12000) {
          let opacityValue = 1 - (distance / 12000);
          ctx.strokeStyle = `rgba(255, 255, 255, ${opacityValue * 0.08})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    requestAnimationFrame(animateParticles);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
    }
    connectParticles();
  }

  initParticles();
  animateParticles();
}

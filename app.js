const products = [
  {
    id: "milao",
    name: "Milão",
    image: "assets/products/milao.webp",
    group: "pocket",
    category: "Molas ensacadas",
    comfort: "Macio / firme (giro)",
    support: "150 kg",
    height: "36 cm",
    sizes: ["Solteiro · 0,88 × 1,88 m", "Casal · 1,38 × 1,88 m", "Queen · 1,58 × 1,98 m", "King · 1,80 × 2,03 m", "Super King · 1,93 × 2,03 m"],
    summary: "Colchão de molas Pocket com conforto reversível macio/firme e acabamento Double Size."
  },
  {
    id: "martin-taylor",
    name: "Martin Taylor",
    image: "assets/products/martin-taylor.webp",
    group: "pocket",
    category: "Molas ensacadas",
    comfort: "Macio",
    support: "150 kg",
    height: "36 cm",
    sizes: ["Solteiro · 0,88 × 1,88 m", "Casal · 1,38 × 1,88 m", "Queen · 1,58 × 1,98 m", "King · 1,80 × 2,03 m", "Super King · 1,93 × 2,03 m"],
    summary: "Colchão de molas Pocket com conforto macio e composição em camadas de espuma."
  },
  {
    id: "aurora",
    name: "Aurora",
    image: "assets/products/aurora.webp",
    group: "pocket",
    category: "Molas ensacadas",
    comfort: "Macio",
    support: "150 kg",
    height: "32 cm",
    sizes: ["Solteiro · 0,88 × 1,88 m", "Casal · 1,38 × 1,88 m", "Queen · 1,58 × 1,98 m", "King · 1,80 × 2,03 m", "Super King · 1,93 × 2,03 m"],
    summary: "Colchão de molas Pocket com conforto macio e acabamento Euro Pillow."
  },
  {
    id: "serenity",
    name: "Serenity",
    image: "assets/products/serenity.webp",
    group: "pocket",
    category: "Molas ensacadas",
    comfort: "Macio",
    support: "150 kg",
    height: "32 cm",
    sizes: ["Solteiro · 0,88 × 1,88 m", "Casal · 1,38 × 1,88 m", "Queen · 1,58 × 1,98 m", "King · 1,80 × 2,03 m", "Super King · 1,93 × 2,03 m"],
    summary: "Colchão de molas Pocket com conforto macio e composição em camadas de espuma."
  },
  {
    id: "miami",
    name: "Miami",
    image: "assets/products/miami.webp",
    group: "pocket",
    category: "Molas ensacadas",
    comfort: "Macio",
    support: "150 kg",
    height: "32 cm",
    sizes: ["Solteiro · 0,88 × 1,88 m", "Casal · 1,38 × 1,88 m", "Queen · 1,58 × 1,98 m", "King · 1,80 × 2,03 m", "Super King · 1,93 × 2,03 m"],
    summary: "Colchão de molas Pocket com conforto macio, espuma e acabamento Euro Pillow."
  },
  {
    id: "londres",
    name: "Londres",
    image: "assets/products/londres.webp",
    group: "pocket",
    category: "Molas ensacadas",
    comfort: "Macio",
    support: "150 kg",
    height: "29 cm",
    sizes: ["Solteiro · 0,88 × 1,88 m", "Casal · 1,38 × 1,88 m", "Queen · 1,58 × 1,98 m", "King · 1,80 × 2,03 m", "Super King · 1,93 × 2,03 m"],
    summary: "Colchão de molas Pocket com conforto macio e composição em camadas de espuma."
  },
  {
    id: "maui",
    name: "Maui",
    image: "assets/products/maui.webp",
    group: "pocket",
    category: "Molas ensacadas",
    comfort: "Macio",
    support: "150 kg",
    height: "29 cm",
    sizes: ["Solteiro · 0,88 × 1,88 m", "Casal · 1,38 × 1,88 m", "Queen · 1,58 × 1,98 m", "King · 1,80 × 2,03 m", "Super King · 1,93 × 2,03 m"],
    summary: "Colchão de molas Pocket com conforto macio e revestimento sem Pillow Top."
  },
  {
    id: "lotus-branco",
    name: "Lotus Branco",
    image: "assets/products/lotus-branco.webp",
    group: "pocket",
    category: "Molas ensacadas",
    comfort: "Macio",
    support: "150 kg",
    height: "23 cm",
    sizes: ["Casal · 1,38 × 1,88 m"],
    summary: "Colchão de molas Pocket com conforto macio, em composição compacta."
  },
  {
    id: "lotus-branco-marrom",
    name: "Lotus Branco / Marrom",
    image: "assets/products/lotus-branco-marrom.webp",
    group: "pocket",
    category: "Molas ensacadas",
    comfort: "Macio",
    support: "150 kg",
    height: "23 cm",
    sizes: ["Casal · 1,38 × 1,88 m"],
    summary: "Colchão de molas Pocket com conforto macio e acabamento em tons branco e marrom."
  },
  {
    id: "lotus-marrom",
    name: "Lotus Marrom",
    image: "assets/products/lotus-marrom.webp",
    group: "pocket",
    category: "Molas ensacadas",
    comfort: "Macio",
    support: "150 kg",
    height: "23 cm",
    sizes: ["Casal · 1,38 × 1,88 m"],
    summary: "Colchão de molas Pocket com conforto macio e acabamento marrom."
  },
  {
    id: "esmeralda",
    name: "Esmeralda",
    image: "assets/products/esmeralda.webp",
    group: "lfk",
    category: "Molas LFK",
    comfort: "Macio",
    support: "150 kg",
    height: "22 cm",
    sizes: ["Solteiro · 0,88 × 1,88 m", "Casal · 1,38 × 1,88 m", "Queen · 1,58 × 1,98 m", "King · 1,80 × 2,03 m", "Super King · 1,93 × 2,03 m"],
    summary: "Colchão de molas LFK com conforto macio e composição em camadas de espuma."
  },
  {
    id: "capri",
    name: "Capri",
    image: "assets/products/capri.webp",
    group: "lfk",
    category: "Molas LFK",
    comfort: "Macio",
    support: "150 kg",
    height: "23 cm",
    sizes: ["Casal · 1,38 × 1,88 m"],
    summary: "Colchão de molas LFK com conforto macio e acabamento matelassê."
  },
  {
    id: "cama-box",
    name: "Cama Box",
    image: "assets/products/cama-box.webp",
    group: "bases",
    category: "Base para colchão",
    comfort: "",
    support: "",
    height: "26 cm + pés de 12 cm",
    sizes: ["Solteiro · 0,88 × 1,88 m", "Casal · 1,38 × 1,88 m", "Queen · 1,58 × 1,98 m", "King · 1,80 × 2,03 m", "Super King · 1,93 × 2,03 m"],
    summary: "Base box de estrutura rígida de madeira, tecido antiderrapante e lateral matelassê bordada."
  },
  {
    id: "cama-bau",
    name: "Cama Baú",
    image: "assets/products/cama-bau.webp",
    group: "bases",
    category: "Base com baú",
    comfort: "",
    support: "",
    height: "26 cm + pés de 12 cm",
    sizes: ["Solteiro · 0,88 × 1,88 m", "Casal · 1,38 × 1,88 m", "Queen · 1,58 × 1,98 m", "King · 1,80 × 2,03 m", "Super King · 1,93 × 2,03 m"],
    summary: "Base baú de estrutura rígida de madeira, tecido antiderrapante e lateral matelassê bordada."
  }
];

const heroSlides = [
  {
    comfort: "Firme",
    productId: "milao",
    heroImage: "assets/products/hero/milao.webp"
  },
  {
    comfort: "Médio",
    productId: "martin-taylor",
    heroImage: "assets/products/hero/martin-taylor.webp"
  },
  {
    comfort: "Macio",
    productId: "serenity",
    heroImage: "assets/products/hero/serenity.webp"
  },
  {
    comfort: "Extra macio",
    productId: "miami",
    heroImage: "assets/products/hero/miami.webp"
  }
];

const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const resultCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#product-dialog");
let activeFilter = "todos";

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[character]);

const whatsappNumbers = ["5591982833295", "5591980959545"];

function getWhatsAppUrl(message) {
  const number = whatsappNumbers[Math.floor(Math.random() * whatsappNumbers.length)];
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function setWhatsAppLink(link, message) {
  link.dataset.whatsappMessage = message;
  link.href = "https://wa.me/";
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest("a[data-whatsapp-message]");
  if (!link) return;
  event.preventDefault();
  const url = getWhatsAppUrl(link.dataset.whatsappMessage);
  link.href = url;
  window.open(url, "_blank", "noopener,noreferrer");
});

function getInquiryMessage(productName) {
  return `Olá! Gostaria de saber mais sobre o colchão/base Pelmex ${productName}.`;
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const visibleProducts = products.filter((product) => {
    const matchesFilter = activeFilter === "todos" || product.group === activeFilter;
    const matchesSearch = `${product.name} ${product.category} ${product.summary}`.toLocaleLowerCase("pt-BR").includes(query);
    return matchesFilter && matchesSearch;
  });

  grid.innerHTML = visibleProducts.map((product) => {
    const tag = product.group === "bases" ? "Complementos" : product.comfort;
    const feature = product.group === "bases"
      ? product.height
      : `${product.comfort} · Suporte ${product.support}`;
    return `
      <article class="product-card">
        <div class="product-visual">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} Pelmex" loading="lazy" decoding="async">
          <span class="product-tag">${escapeHtml(tag)}</span>
          <button class="product-quick" type="button" data-product="${escapeHtml(product.id)}" aria-label="Ver detalhes de ${escapeHtml(product.name)}">+</button>
        </div>
        <div class="product-info">
          <p class="product-category">${escapeHtml(product.category)}</p>
          <div class="product-name-row">
            <h3 class="product-name">${escapeHtml(product.name)}</h3>
            <span class="product-size">${product.sizes.length} ${product.sizes.length === 1 ? "tamanho" : "tamanhos"}</span>
          </div>
          <p class="product-feature">${escapeHtml(feature)}</p>
          <button class="product-details-link" type="button" data-product="${escapeHtml(product.id)}">Conhecer produto <span aria-hidden="true">↗</span></button>
        </div>
      </article>`;
  }).join("");

  resultCount.textContent = `${visibleProducts.length} ${visibleProducts.length === 1 ? "produto" : "produtos"}`;
  emptyState.hidden = visibleProducts.length > 0;
  grid.hidden = visibleProducts.length === 0;
}

function openProduct(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  document.querySelector("#dialog-image").src = product.image;
  document.querySelector("#dialog-image").alt = `${product.name} Pelmex`;
  document.querySelector("#dialog-eyebrow").textContent = product.category;
  document.querySelector("#dialog-title").textContent = product.name;
  document.querySelector("#dialog-summary").textContent = product.summary;

  const specs = [
    ["Estrutura", product.category],
    ...(product.comfort ? [["Conforto", product.comfort]] : []),
    ...(product.support ? [["Suporte", product.support]] : []),
    ["Altura", product.height],
    ["Dimensões disponíveis", product.sizes.join(" · ")]
  ];
  document.querySelector("#dialog-specs").innerHTML = specs.map(([label, value]) => `
    <div class="spec-row"><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>
  `).join("");
  setWhatsAppLink(document.querySelector("#dialog-contact"), getInquiryMessage(product.name));
  dialog.showModal();
}

setWhatsAppLink(
  document.querySelector("#hero-consultant-link"),
  "Olá! Gostaria de falar com um consultor sobre os colchões Pelmex."
);
const floatingWhatsAppLink = document.querySelector("#whatsapp-float");
setWhatsAppLink(floatingWhatsAppLink, "Olá! Gostaria de falar com um consultor de venda Pelmex.");
function updateFloatingWhatsAppLabel() {
  floatingWhatsAppLink.classList.toggle("is-compact", window.scrollY > 24);
}
window.addEventListener("scroll", updateFloatingWhatsAppLabel, { passive: true });
updateFloatingWhatsAppLabel();

const heroImage = document.querySelector("#hero-product-image");
const heroSlideOptions = document.querySelectorAll(".hero-slider-option");
const heroReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let activeHeroSlide = 0;
let heroAutoplay = !heroReducedMotion.matches;
let heroAutoplayTimer;
let heroImageTransitionTimer;
let heroImageTransitionEndHandler;
let heroImageTransitionVersion = 0;

function startHeroAutoplay() {
  window.clearInterval(heroAutoplayTimer);
  if (!heroAutoplay || document.hidden) return;
  heroAutoplayTimer = window.setInterval(() => showHeroSlide(activeHeroSlide + 1), 6500);
}

function updateHeroPlaybackControl() {
  const toggle = document.querySelector("#hero-slider-toggle");
  const isPaused = !heroAutoplay;
  toggle.setAttribute("aria-pressed", String(isPaused));
  toggle.setAttribute("aria-label", isPaused ? "Retomar troca automática" : "Pausar troca automática");
  document.querySelector("#hero-slider-toggle-label").textContent = isPaused ? "Retomar" : "Pausar";
  toggle.querySelector(".slider-toggle-icon").textContent = isPaused ? "▶" : "Ⅱ";
}

function setHeroAutoplay(shouldPlay) {
  heroAutoplay = shouldPlay;
  updateHeroPlaybackControl();
  startHeroAutoplay();
}

function transitionHeroImage(slide, product) {
  const transitionVersion = ++heroImageTransitionVersion;
  window.clearTimeout(heroImageTransitionTimer);
  if (heroImageTransitionEndHandler) {
    heroImage.removeEventListener("transitionend", heroImageTransitionEndHandler);
    heroImageTransitionEndHandler = null;
  }

  const revealImage = () => {
    if (transitionVersion !== heroImageTransitionVersion) return;
    if (heroImage.getAttribute("src") !== slide.heroImage) heroImage.src = slide.heroImage;
    heroImage.alt = `Colchão ${product.name} Pelmex`;

    const fadeIn = () => {
      if (transitionVersion !== heroImageTransitionVersion) return;
      requestAnimationFrame(() => {
        if (transitionVersion === heroImageTransitionVersion) heroImage.classList.remove("is-changing");
      });
    };

    if (typeof heroImage.decode !== "function") {
      fadeIn();
      return;
    }

    heroImage.decode().then(fadeIn).catch((error) => {
      if (transitionVersion !== heroImageTransitionVersion) return;
      console.error(`Não foi possível carregar a imagem do colchão ${product.name}.`, error);
      fadeIn();
    });
  };

  if (heroImage.getAttribute("src") === slide.heroImage && !heroImage.classList.contains("is-changing")) {
    heroImage.alt = `Colchão ${product.name} Pelmex`;
    return;
  }

  heroImage.classList.add("is-changing");
  if (heroReducedMotion.matches || getComputedStyle(heroImage).opacity === "0") {
    revealImage();
    return;
  }

  const finishFadeOut = (event) => {
    if (event && (event.target !== heroImage || event.propertyName !== "opacity")) return;
    window.clearTimeout(heroImageTransitionTimer);
    heroImage.removeEventListener("transitionend", heroImageTransitionEndHandler);
    heroImageTransitionEndHandler = null;
    revealImage();
  };
  heroImageTransitionEndHandler = finishFadeOut;
  heroImage.addEventListener("transitionend", finishFadeOut);
  heroImageTransitionTimer = window.setTimeout(() => finishFadeOut(), 600);
}

function showHeroSlide(index, restartAutoplay = true) {
  activeHeroSlide = (index + heroSlides.length) % heroSlides.length;
  const slide = heroSlides[activeHeroSlide];
  const product = products.find((item) => item.id === slide.productId);
  if (!product) throw new Error(`O produto ${slide.productId} do slider não foi encontrado.`);

  transitionHeroImage(slide, product);
  document.querySelector("#hero-slide-label").textContent = `Faixa de preferência · ${slide.comfort.toLocaleLowerCase("pt-BR")}`;
  document.querySelector("#hero-product-name").textContent = product.name;
  document.querySelector("#hero-product-comfort").textContent = product.comfort;
  const slideNumber = String(activeHeroSlide + 1).padStart(2, "0");
  document.querySelector("#hero-slide-current").textContent = slideNumber;
  document.querySelector(".hero-slider-total").textContent = String(heroSlides.length).padStart(2, "0");
  heroSlideOptions.forEach((option, optionIndex) => {
    const selected = optionIndex === activeHeroSlide;
    const optionSlide = heroSlides[optionIndex];
    const optionProduct = products.find((item) => item.id === optionSlide.productId);
    if (!optionProduct) throw new Error(`O produto ${optionSlide.productId} do slider não foi encontrado.`);
    option.classList.toggle("is-active", selected);
    option.setAttribute("aria-pressed", String(selected));
    option.setAttribute("aria-label", `Exibir ${optionProduct.name}, preferência ${optionSlide.comfort.toLocaleLowerCase("pt-BR")}`);
    option.title = optionSlide.comfort;
    option.querySelector(".visually-hidden").textContent = `${optionSlide.comfort} · ${optionProduct.name}`;
  });

  if (restartAutoplay && heroAutoplay) startHeroAutoplay();
}

heroSlideOptions.forEach((option) => {
  option.addEventListener("click", () => showHeroSlide(Number(option.dataset.slideIndex)));
});
document.querySelector("#hero-slider-toggle").addEventListener("click", () => setHeroAutoplay(!heroAutoplay));
document.querySelector("#hero-details-button").addEventListener("click", () => {
  setHeroAutoplay(false);
  openProduct(heroSlides[activeHeroSlide].productId);
});
document.addEventListener("visibilitychange", startHeroAutoplay);

heroSlides.slice(1).forEach((slide) => {
  const product = products.find((item) => item.id === slide.productId);
  if (!product) throw new Error(`O produto ${slide.productId} do slider não foi encontrado.`);
  const image = new Image();
  image.src = slide.heroImage;
});
showHeroSlide(0, false);
updateHeroPlaybackControl();
startHeroAutoplay();

const promoCarousel = document.querySelector("#promo-carousel");
const promoSlides = [...document.querySelectorAll("[data-promo-slide]")];
const promoReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const promoVideos = [...document.querySelectorAll("[data-promo-video]")];
const promoVideoViewport = window.matchMedia("(max-width: 700px)");
const promoOfferDialog = document.querySelector("#promo-offer-dialog");
let activePromoSlide = 0;
let promoAutoplay = !promoReducedMotion.matches;
let promoAutoplayTimer;
let promoTransitionTimer;
let promoTransitionEndHandler;
let promoTransitionVersion = 0;

function updatePromoVideoSource() {
  const promoVideo = promoSlides[activePromoSlide].querySelector("[data-promo-video]");
  if (!promoVideo) throw new Error("O slide promocional selecionado não tem vídeo.");
  const nextSource = promoVideoViewport.matches
    ? promoVideo.dataset.mobileSrc
    : promoVideo.dataset.desktopSrc;
  if (!nextSource) throw new Error("A fonte do vídeo promocional não foi configurada.");
  if (nextSource === promoVideo.dataset.loadedSrc) return false;

  promoVideo.pause();
  promoVideo.classList.remove("is-ready");
  promoVideo.dataset.loadedSrc = nextSource;
  promoVideo.src = nextSource;
  promoVideo.load();
  promoVideo.closest(".promo-video-frame").querySelector(".promo-video-status").hidden = true;
  return true;
}

function updatePromoVideoPlayback() {
  const promoVideo = promoSlides[activePromoSlide].querySelector("[data-promo-video]");
  promoVideos.forEach((video) => {
    if (video !== promoVideo) video.pause();
  });
  if (!promoAutoplay || document.hidden || promoReducedMotion.matches || promoOfferDialog.open) {
    promoVideo.pause();
    return;
  }

  const sourceAtPlay = promoVideo.dataset.loadedSrc;
  const status = promoVideo.closest(".promo-video-frame").querySelector(".promo-video-status");
  const playAttempt = promoVideo.play();
  if (playAttempt && typeof playAttempt.catch === "function") {
    playAttempt.catch(() => {
      if (
        sourceAtPlay === promoVideo.dataset.loadedSrc &&
        promoSlides[activePromoSlide].querySelector("[data-promo-video]") === promoVideo &&
        !promoOfferDialog.open
      ) {
        status.hidden = false;
      }
    });
  }
}

function openPromoOffer(productName) {
  promoVideos.forEach((video) => video.pause());
  document.querySelector("#promo-offer-title").textContent = `Oferta do colchão ${productName}`;
  document.querySelector("#promo-offer-description").textContent =
    `Consulte se a oferta do colchão ${productName} está disponível na linha Pelmex, além do preço e das condições vigentes.`;
  setWhatsAppLink(
    document.querySelector("#promo-offer-contact"),
    `Olá! Gostaria de consultar a oferta do colchão ${productName} exibida no vídeo. Poderia confirmar disponibilidade, preço e condições vigentes para a linha Pelmex?`
  );
  promoOfferDialog.showModal();
}

promoVideos.forEach((video) => {
  video.addEventListener("loadeddata", () => video.classList.add("is-ready"));
  video.addEventListener("error", () => {
    video.classList.remove("is-ready");
    video.closest(".promo-video-frame").querySelector(".promo-video-status").hidden = false;
  });
});
window.addEventListener("resize", () => {
  if (updatePromoVideoSource()) updatePromoVideoPlayback();
});
document.querySelectorAll("[data-offer-product]").forEach((trigger) => {
  trigger.addEventListener("click", () => openPromoOffer(trigger.dataset.offerProduct));
});
promoOfferDialog.querySelector(".dialog-close").addEventListener("click", () => promoOfferDialog.close());
promoOfferDialog.addEventListener("click", (event) => {
  if (event.target === promoOfferDialog) promoOfferDialog.close();
});
promoOfferDialog.addEventListener("close", updatePromoVideoPlayback);

function startPromoAutoplay() {
  window.clearInterval(promoAutoplayTimer);
  if (!promoAutoplay || document.hidden || promoSlides.length < 2) return;
  promoAutoplayTimer = window.setInterval(() => showPromoSlide(activePromoSlide + 1), 8000);
}

function activatePromoSlide() {
  promoSlides.forEach((slide, slideIndex) => {
    const selected = slideIndex === activePromoSlide;
    slide.hidden = !selected;
    slide.classList.toggle("is-active", selected);
    slide.setAttribute("aria-label", `${slideIndex + 1} de ${promoSlides.length}`);
  });
  updatePromoVideoSource();
  updatePromoVideoPlayback();
}

function showPromoSlide(index, restartAutoplay = true) {
  const nextSlide = (index + promoSlides.length) % promoSlides.length;
  if (nextSlide !== activePromoSlide) {
    activePromoSlide = nextSlide;
    const transitionVersion = ++promoTransitionVersion;
    window.clearTimeout(promoTransitionTimer);
    if (promoTransitionEndHandler) {
      promoCarousel.removeEventListener("transitionend", promoTransitionEndHandler);
      promoTransitionEndHandler = null;
    }

    promoCarousel.classList.add("is-transitioning");
    promoVideos.forEach((video) => video.pause());

    const finishFadeOut = (event) => {
      if (event && (event.target !== promoCarousel || event.propertyName !== "opacity")) return;
      window.clearTimeout(promoTransitionTimer);
      promoCarousel.removeEventListener("transitionend", promoTransitionEndHandler);
      promoTransitionEndHandler = null;
      if (transitionVersion !== promoTransitionVersion) return;

      activatePromoSlide();
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (transitionVersion === promoTransitionVersion) {
            promoCarousel.classList.remove("is-transitioning");
          }
        });
      });
    };

    if (promoReducedMotion.matches || getComputedStyle(promoCarousel).opacity === "0") {
      finishFadeOut();
    } else {
      promoTransitionEndHandler = finishFadeOut;
      promoCarousel.addEventListener("transitionend", finishFadeOut);
      promoTransitionTimer = window.setTimeout(() => finishFadeOut(), 600);
    }
  }

  if (restartAutoplay && promoAutoplay) startPromoAutoplay();
}

document.querySelector("#promo-previous").addEventListener("click", () => showPromoSlide(activePromoSlide - 1));
document.querySelector("#promo-next").addEventListener("click", () => showPromoSlide(activePromoSlide + 1));
document.addEventListener("visibilitychange", () => {
  startPromoAutoplay();
  updatePromoVideoPlayback();
});
promoReducedMotion.addEventListener("change", () => {
  promoAutoplay = !promoReducedMotion.matches;
  startPromoAutoplay();
  updatePromoVideoPlayback();
});
activatePromoSlide();
startPromoAutoplay();

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);
grid.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-product]");
  if (trigger) openProduct(trigger.dataset.product);
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  primaryNav.classList.toggle("is-open", !expanded);
});
primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
renderProducts();

const storeMap = document.querySelector("#store-map");

if (storeMap) {
  const mapStatus = document.querySelector("#map-status");
  const stores = [
    { name: "Loja Mário Covas", position: [-1.3834663, -48.411431], url: "https://maps.app.goo.gl/1MLNfsc2PVGLELWY7" },
    { name: "Loja Duque de Caxias", position: [-1.4346437, -48.4647567], url: "https://maps.app.goo.gl/zUU5G1C1jW2QvyAM7" }
  ];
  let leafletPromise;

  function loadLeaflet() {
    if (window.L) return Promise.resolve(window.L);
    if (leafletPromise) return leafletPromise;

    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    const stylesheetLoaded = new Promise((resolve, reject) => {
      stylesheet.onload = resolve;
      stylesheet.onerror = () => reject(new Error("Não foi possível carregar os estilos do mapa."));
    });
    document.head.append(stylesheet);

    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.crossOrigin = "anonymous";
    const scriptLoaded = new Promise((resolve, reject) => {
      script.onload = resolve;
      script.onerror = () => reject(new Error("Não foi possível carregar o mapa interativo."));
    });
    document.head.append(script);

    leafletPromise = Promise.all([stylesheetLoaded, scriptLoaded]).then(() => {
      if (!window.L) throw new Error("A biblioteca do mapa não foi inicializada.");
      return window.L;
    });

    return leafletPromise;
  }

  function showStoresMap() {
    mapStatus.textContent = "Carregando o mapa interativo…";
    loadLeaflet().then((leaflet) => {
      const map = leaflet.map(storeMap, { scrollWheelZoom: false, zoomControl: false });
      leaflet.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
        subdomains: "abc"
      }).addTo(map);

      const pinIcon = leaflet.divIcon({
        className: "store-pin",
        html: '<svg width="38" height="48" viewBox="0 0 38 48" aria-hidden="true"><path d="M19 1C9.06 1 1 9.06 1 19c0 12.2 18 27 18 27s18-14.8 18-27C37 9.06 28.94 1 19 1Z" fill="#1b2a55" stroke="#fff" stroke-width="2"/><circle cx="19" cy="19" r="6" fill="#fff"/><circle cx="19" cy="19" r="2.5" fill="#9d2837"/></svg>',
        iconSize: [38, 48],
        iconAnchor: [19, 47],
        popupAnchor: [0, -42]
      });

      const markers = stores.map((store) => {
        const popup = document.createElement("div");
        popup.className = "store-popup";
        const name = document.createElement("strong");
        name.textContent = store.name;
        const link = document.createElement("a");
        link.href = store.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Ver rota no Google Maps ↗";
        popup.append(name, link);

        return leaflet.marker(store.position, { icon: pinIcon, title: store.name, alt: store.name })
          .bindPopup(popup)
          .addTo(map);
      });

      map.fitBounds(leaflet.featureGroup(markers).getBounds(), { padding: [48, 48], maxZoom: 12 });
      mapStatus.hidden = true;
    }).catch((error) => {
      console.error("Não foi possível exibir o mapa interativo das lojas.", error);
      mapStatus.textContent = "Não foi possível carregar o mapa. Use os links de cada loja para abrir a localização no Google Maps.";
      mapStatus.classList.add("is-error");
    });
  }

  if ("IntersectionObserver" in window) {
    const mapObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        mapObserver.disconnect();
        showStoresMap();
      }
    }, { rootMargin: "200px" });
    mapObserver.observe(storeMap);
  } else {
    showStoresMap();
  }
}

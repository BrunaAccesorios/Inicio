/*!
* Start Bootstrap - Shop Homepage v5.0.6 (https://startbootstrap.com/template/shop-homepage)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-shop-homepage/blob/master/LICENSE)
*/
// This file is intentionally blank
// Use this file to add JavaScript to your project

const stickyHeader = document.querySelector(".bruna-sticky-header");
const searchToggle = document.querySelector(".bruna-search-toggle");
const headerSearch = document.querySelector(".bruna-header-search");
const menuToggle = document.querySelector(".bruna-menu-toggle");

function setHeaderSearchOpen(isOpen) {
  if (!stickyHeader || !searchToggle || !headerSearch) {
    return;
  }

  headerSearch.hidden = !isOpen;
  stickyHeader.classList.toggle("is-search-open", isOpen);
  searchToggle.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    headerSearch.querySelector("input")?.focus();
  }
}

searchToggle?.addEventListener("click", () => {
  setHeaderSearchOpen(headerSearch?.hidden ?? true);
});

menuToggle?.addEventListener("click", () => {
  setHeaderSearchOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setHeaderSearchOpen(false);
  }
});

const productMainImage = document.querySelector("#product-main-image");
const productThumbs = document.querySelectorAll(".bruna-thumb");

productThumbs.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    const nextImage = thumb.dataset.image;

    if (!productMainImage || !nextImage) {
      return;
    }

    productMainImage.src = nextImage;
    productThumbs.forEach((item) => item.classList.remove("is-active"));
    thumb.classList.add("is-active");
  });
});

const heroSlides = document.querySelectorAll(".bruna-hero-slide");
let activeHeroSlide = 0;

if (heroSlides.length > 1) {
  window.setInterval(() => {
    heroSlides[activeHeroSlide].classList.remove("is-active");
    activeHeroSlide = (activeHeroSlide + 1) % heroSlides.length;
    heroSlides[activeHeroSlide].classList.add("is-active");
  }, 4200);
}

document.querySelectorAll(".bruna-product-grid .card .text-center").forEach((details) => {
  const hasStyledPrice = details.querySelector(".bruna-card-price");

  if (hasStyledPrice) {
    return;
  }

  Array.from(details.childNodes).forEach((node) => {
    if (node.nodeType !== Node.TEXT_NODE || !/\$\s*[\d.]+/.test(node.textContent || "")) {
      return;
    }

    const price = (node.textContent || "").match(/\$\s*[\d.]+/)?.[0]?.replace(/\s+/g, "") || "";

    if (!price) {
      return;
    }

    const priceElement = document.createElement("span");
    priceElement.className = "bruna-card-price";
    priceElement.textContent = price;
    node.replaceWith(priceElement);
  });
});

document.querySelectorAll(".bruna-product-grid").forEach((grid) => {
  const products = Array.from(grid.querySelectorAll(":scope > .col"));
  const sortedProducts = products.slice().sort((first, second) => {
    const firstOutOfStock = first.querySelector(".bruna-stock-badge") ? 1 : 0;
    const secondOutOfStock = second.querySelector(".bruna-stock-badge") ? 1 : 0;

    return firstOutOfStock - secondOutOfStock;
  });

  sortedProducts.forEach((product) => grid.appendChild(product));
});

function normalizeCatalogCards() {
  document.querySelectorAll(".bruna-product-grid > *").forEach((product) => {
    product.classList.add("bruna-card-column");

    const card = product.querySelector(".card");
    const image = product.querySelector(".card-img-top");
    const imageFrame = image?.closest("a") || image?.parentElement;

    card?.classList.add("bruna-normalized-card");
    imageFrame?.classList.add("bruna-card-image-frame");
  });
}

normalizeCatalogCards();

const BRUNA_HIDDEN_PRODUCT_SLUGS = [
  "collar-amapola",
  "collar-moneda",
  "pulsera-paris-plateada",
  "pulsera-paris-blanca",
  "pulsera-fuego",
  "pulsera-aqua",
  "anillo-jasmine",
  "collar-dot",
];

const BRUNA_OUT_OF_STOCK_SLUGS = [
  "corbatin-mimi",
  "aros-fini",
  "anillo-hojaldre",
  "anillo-torzada",
  "esclava-tiff-plateada",
  "collar-cristal",
  "cuff-spiral",
  "aros-paula",
  "cuff-spice",
  "pulsera-clean",
  "aros-bullet",
  "anillo-clari",
  "collar-anto-blanco",
  "pulsera-chain-blanca",
  "collar-nina",
  "anillo-raw",
  "anillo-ally",
  "collar-met",
  "esclava-loop",
  "collar-zoe-dorado",
  "collar-helly-plateado",
  "esclava-tiff-dorada",
  "aros-anto-plateados",
  "pulsera-avani",
  "aros-venecia",
  "aros-diamond-plateados",
  "anillo-sol-dorado",
  "anillo-aussy-plateado",
  "aros-trip-dorados",
  "aros-julia",
  "collar-kala",
  "pulsera-paris-plateada",
  "pulsera-paris-blanca",
  "pulsera-fuego",
  "pulsera-aqua",
  "esclava-ser",
  "choker-estrella",
  "anillo-tolo",
  "pulsera-anita",
  "anillo-ivory",
  "collar-winx",
  "aros-lisa-dorados",
  "collar-kram-dorado",
  "collar-kali",
  "collar-lock",
  "cuff-floppy-plateado",
  "anillo-lupe",
  "anillo-bit",
  "anillo-elisa",
  "anillo-giulia",
  "anillo-jasmine",
  "collar-aruba-marron",
  "collar-aruba-rojo",
  "collar-dot",
  "collar-cinque",
  "collar-mil",
  "anillo-sup",
  "aros-star",
  "aros-cinque",
  "collar-lila",
  "anillo-slip",
  "anillo-ines",
  "anillo-sunny",
  "anillo-vienna-plateado",
  "anillo-miel",
  "anillo-lennox-plateado",
  "cuff-vassety",
  "anillo-lulu",
  "aros-haus",
  "aros-spike",
  "collar-len-dorado",
  "pulsera-dora",
  "anillo-astra",
  "collar-loop",
  "collar-tuli",
  "collar-qix",
  "aros-drop-plateados",
  "collar-giu",
  "aros-maria",
  "combo-x3-cala-plateado",
  "anillo-sirus",
  "pulsera-mora",
  "pulsera-lucky",
  "anillo-brisa-plateado",
  "aros-glanz-dorados",
  "aros-lula",
  "aros-rent",
  "aros-sol",
  "collar-molly",
  "collar-regina",
  "pulsera-mandy-dorada",
  "collar-regina-gamuza",
  "cuff-ruby-dorado",
  "aros-link",
  "anillo-grace",
  "collar-rocio",
  "pulsera-bianca",
  "aros-hexo",
  "pulsera-tina",
  "anillo-lali",
  "anillo-glu",
  "anillo-lavanda-plateado",
  "anillo-malena",
  "anillo-maison",
  "anillo-turb-plateado",
  "anillo-vienna-dorado",
  "anillo-spike",
  "aros-love",
  "aros-perla",
  "aros-flash",
  "anillo-floppy",
  "aros-francesca-dorados",
  "combo-x3-cala-dorado",
  "cuff-rope",
  "argollitas-nox",
  "anillo-arctic",
  "aros-serena",
  "anillo-aria-dorado",
  "anillo-aria-plateado",
  "anillo-camille",
  "anillo-capri",
  "anillo-dul-dorado",
  "anillo-fiorella",
  "anillo-frost",
  "anillo-iris",
  "anillo-monaco-dorado",
  "anillo-monaco-plateado",
  "aros-dona-dorados",
  "aros-cleo",
  "anillo-nova-plateado",
  "anillo-dul",
  "pulsera-rona",
  "anillo-artemisa",
  "anillo-avery-plateado",
  "anillo-atenea-plateado",
  "anillo-hera",
  "anillo-agatha-dorado",
  "anillo-afrodita-dorado",
  "aros-vivi",
  "anillo-abrazo",
  "aros-lucky",
  "pulsera-chain",
  "pulsera-chain-brillos",
  "aros-ester",
  "collar-kram-plateado",
  "collar-kei",
  "argollitas-stella-chicas",
  "corbatin-diana",
  "anillo-kop",
];

function applyHiddenProductState() {
  document.querySelectorAll(".bruna-product-grid > .col").forEach((product) => {
    const productLink = product.querySelector("a[href*='productos/']")?.getAttribute("href") || "";
    const isHiddenProduct = BRUNA_HIDDEN_PRODUCT_SLUGS.some((slug) => productUrlIncludesSlug(productLink, slug));

    if (isHiddenProduct) {
      product.remove();
    }
  });
}

applyHiddenProductState();

let catalogProducts = Array.from(document.querySelectorAll(".bruna-product-grid > .col"));
const loadMoreButton = document.querySelector(".bruna-load-more");
const productSearch = document.querySelector("#product-search");
const searchEmptyMessage = document.querySelector(".bruna-search-empty");
const filterLinks = document.querySelectorAll(".bruna-filter-link");
const categoryLinks = document.querySelectorAll(".bruna-category-link");
const pageCatalogFilter = document.body.dataset.catalogFilter?.trim() || "";
const isSearchPage = document.body.dataset.searchPage === "true";
const urlParams = new URLSearchParams(window.location.search);
const urlSearchTerm = urlParams.get("q")?.trim() || "";
const urlSortTerm = urlParams.get("sort")?.trim() || "";
let activeCatalogSort = ["featured", "az", "za", "price-desc", "price-asc"].includes(urlSortTerm) ? urlSortTerm : "featured";
let visibleProductCount = pageCatalogFilter || isSearchPage ? Number.POSITIVE_INFINITY : 18;
let activeSearchTerm = pageCatalogFilter;

function getSiteRootUrl() {
  const script = document.querySelector('script[src*="js/scripts.js"]');
  return new URL("../", script?.src || window.location.href);
}

function goToSearchPage(query) {
  const cleanQuery = query.trim();
  const selectedSort = document.querySelector(".bruna-header-sort")?.value || activeCatalogSort;

  if (!cleanQuery && selectedSort === "featured") {
    return;
  }

  const searchUrl = new URL("buscar/index.html", getSiteRootUrl());
  if (cleanQuery) {
    searchUrl.searchParams.set("q", cleanQuery);
  }
  if (selectedSort && selectedSort !== "featured") {
    searchUrl.searchParams.set("sort", selectedSort);
  }
  window.location.assign(searchUrl.href);
}

function setupProductSearch() {
  if (!productSearch) {
    return;
  }

  const submitProductSearch = () => {
    goToSearchPage(productSearch.value || "");
  };

  productSearch.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      submitProductSearch();
    }
  });

  productSearch.addEventListener("search", submitProductSearch);
  headerSearch?.querySelector("span")?.addEventListener("click", submitProductSearch);
}

function saveCatalogReturnPoint() {
  if (!catalogProducts.length) {
    return;
  }

  sessionStorage.setItem("brunaCatalogReturnUrl", window.location.href);
  sessionStorage.setItem("brunaCatalogScrollY", String(window.scrollY));
  sessionStorage.setItem("brunaCatalogVisibleCount", String(visibleProductCount));
  sessionStorage.setItem("brunaCatalogSearchTerm", activeSearchTerm);
}

filterLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const filter = link.dataset.filter?.trim() || "";

    if (filter) {
      sessionStorage.setItem("brunaProductSearch", filter);
    } else {
      sessionStorage.removeItem("brunaProductSearch");
    }

    if (link.getAttribute("href")) {
      event.preventDefault();
      window.location.assign(link.href);
    }
  });
});

categoryLinks.forEach((link) => {
  link.addEventListener("click", () => {
    sessionStorage.removeItem("brunaCatalogScrollY");
    sessionStorage.removeItem("brunaCatalogVisibleCount");
    sessionStorage.removeItem("brunaCatalogSearchTerm");
    sessionStorage.removeItem("brunaProductSearch");
  });
});

function normalizeSearchText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function buildProductSearchText(product) {
  const productLink = product.querySelector("a[href*='productos/']")?.getAttribute("href") || "";
  const rawText = [
    product.dataset.search || "",
    product.textContent,
    productLink || product.querySelector("a")?.getAttribute("href") || "",
    product.querySelector("img")?.getAttribute("src") || "",
  ].join(" ");
  const normalizedText = normalizeSearchText(rawText);
  const extraTerms = [];
  const isOutOfStock = BRUNA_OUT_OF_STOCK_SLUGS.some((slug) => productUrlIncludesSlug(productLink, slug));

  if (/\b(aros?|argollitas?|cuff)\b/.test(normalizedText)) {
    extraTerms.push("aros");
  }

  if (/\banillos?\b/.test(normalizedText)) {
    extraTerms.push("anillo");
  }

  if (/\bpulseras?\b/.test(normalizedText)) {
    extraTerms.push("pulsera");
  }

  if (/\b(collares?|cadena|cadenas|choker|corbatin)\b/.test(normalizedText)) {
    extraTerms.push("collar");
  }

  if (/\b(cintos?|cinturones?)\b/.test(normalizedText)) {
    extraTerms.push("cinturon");
  }

  if (normalizedText.includes("dorado") || normalizedText.includes("dorada") || normalizedText.includes("dorados") || normalizedText.includes("doradas")) {
    extraTerms.push("acero dorado");
  }

  if (normalizedText.includes("blanco") || normalizedText.includes("blanca") || normalizedText.includes("blancos") || normalizedText.includes("blancas")) {
    extraTerms.push("acero blanco");
  }

  const hasExplicitMaterial = normalizedText.includes("acero blanco") || normalizedText.includes("acero dorado") || normalizedText.includes("acero quirurgico") || normalizedText.includes("gamuza");
  const looksPlateado = normalizedText.includes("plateado") || normalizedText.includes("plateada") || normalizedText.includes("plateados") || normalizedText.includes("plateadas");

  if (normalizedText.includes("quirurgico") || (!hasExplicitMaterial && looksPlateado)) {
    extraTerms.push("acero quirurgico");
  }

  if (normalizedText.includes("gamuza")) {
    extraTerms.push("gamuza");
  }

  if (normalizedText.includes("cadena") || normalizedText.includes("chain")) {
    extraTerms.push("cadena");
  }

  if (isOutOfStock) {
    extraTerms.push("sin stock", "sin-stock", "agotado", "agotada");
  }

  const productPrice = getProductPrice(product);

  if (productPrice) {
    const priceInThousands = productPrice / 1000;
    extraTerms.push(
      String(productPrice),
      productPrice.toLocaleString("es-AR"),
      `${priceInThousands} mil`,
      `${priceInThousands}mil`
    );
  }

  return `${normalizedText} ${extraTerms.join(" ")}`;
}

function getProductLink(product) {
  return product.querySelector("a[href*='productos/']")?.getAttribute("href") || "";
}

function getProductName(product) {
  return product.querySelector(".fw-bolder")?.textContent.trim() || product.dataset.search?.trim() || "";
}

function getProductPrice(product) {
  const priceElement = product.querySelector(".bruna-card-price");
  return Number(priceElement?.dataset.originalPrice) || parseARS(priceElement?.textContent || "");
}

function isProductOutOfStock(product) {
  const productLink = getProductLink(product);
  return BRUNA_OUT_OF_STOCK_SLUGS.some((slug) => productUrlIncludesSlug(productLink, slug));
}

function sortCatalogProducts() {
  const collator = new Intl.Collator("es", { sensitivity: "base", numeric: true });
  const sortedProducts = [...catalogProducts].sort((first, second) => {
    const firstOutOfStock = isProductOutOfStock(first) ? 1 : 0;
    const secondOutOfStock = isProductOutOfStock(second) ? 1 : 0;

    if (firstOutOfStock !== secondOutOfStock) {
      return firstOutOfStock - secondOutOfStock;
    }

    if (activeCatalogSort === "az") {
      return collator.compare(getProductName(first), getProductName(second));
    }

    if (activeCatalogSort === "za") {
      return collator.compare(getProductName(second), getProductName(first));
    }

    if (activeCatalogSort === "price-desc") {
      return getProductPrice(second) - getProductPrice(first);
    }

    if (activeCatalogSort === "price-asc") {
      return getProductPrice(first) - getProductPrice(second);
    }

    return Number(first.dataset.originalIndex) - Number(second.dataset.originalIndex);
  });

  catalogProducts = sortedProducts;
  const productGrid = catalogProducts[0]?.parentElement;
  catalogProducts.forEach((product) => productGrid?.appendChild(product));
}

function syncCatalogControlValues() {
  document.querySelectorAll(".bruna-catalog-sort, .bruna-header-sort").forEach((select) => {
    select.value = activeCatalogSort;
  });
}

function applyCatalogControls() {
  if (catalogProducts.length) {
    visibleProductCount = pageCatalogFilter || isSearchPage ? Number.POSITIVE_INFINITY : 18;
    sortCatalogProducts();
    updateCatalogVisibility();
  }

  syncCatalogControlValues();
  updateSearchPageUrl();
}

function createSortControl(className, labelText) {
  return `
    <label>
      <span>${labelText}</span>
      <select class="${className}" aria-label="Ordenar productos">
        <option value="featured">Destacados primero</option>
        <option value="az">A-Z</option>
        <option value="za">Z-A</option>
        <option value="price-desc">Precio mayor a menor</option>
        <option value="price-asc">Precio menor a mayor</option>
      </select>
    </label>
  `;
}

function setupCatalogControlEvents(container, sortClassName) {
  const sortSelect = container.querySelector(`.${sortClassName}`);

  sortSelect?.addEventListener("change", () => {
    activeCatalogSort = sortSelect.value;
    if (!catalogProducts.length && sortSelect.classList.contains("bruna-header-sort")) {
      goToSearchPage(productSearch?.value || "");
      return;
    }
    applyCatalogControls();
  });
}

function updateSearchPageUrl() {
  if (!isSearchPage) {
    return;
  }

  const nextUrl = new URL(window.location.href);
  const searchTerm = productSearch?.value.trim() || activeSearchTerm;

  if (searchTerm) {
    nextUrl.searchParams.set("q", searchTerm);
  } else {
    nextUrl.searchParams.delete("q");
  }

  if (activeCatalogSort && activeCatalogSort !== "featured") {
    nextUrl.searchParams.set("sort", activeCatalogSort);
  } else {
    nextUrl.searchParams.delete("sort");
  }

  nextUrl.searchParams.delete("price");

  window.history.replaceState({}, "", nextUrl);
}

function createHeaderSearchFilters() {
  if (!headerSearch || headerSearch.querySelector(".bruna-header-filter-row")) {
    return;
  }

  headerSearch.querySelector("div")?.classList.add("bruna-header-search-main");

  const filterRow = document.createElement("div");
  filterRow.className = "bruna-header-filter-row";
  filterRow.innerHTML = `
    ${createSortControl("bruna-header-sort", "Ordenar")}
  `;

  headerSearch.append(filterRow);
  setupCatalogControlEvents(filterRow, "bruna-header-sort");
  syncCatalogControlValues();
}

function createCatalogTools() {
  const productGrid = catalogProducts[0]?.parentElement;

  if (!productGrid || document.querySelector(".bruna-catalog-tools")) {
    return;
  }

  catalogProducts.forEach((product, index) => {
    product.dataset.originalIndex = String(index);
  });

  const tools = document.createElement("div");
  tools.className = "bruna-catalog-tools";
  tools.innerHTML = `
    ${createSortControl("bruna-catalog-sort", "Ordenar")}
  `;

  productGrid.before(tools);
  setupCatalogControlEvents(tools, "bruna-catalog-sort");
  syncCatalogControlValues();
}

function updateCatalogVisibility() {
  let visibleMatches = 0;

  catalogProducts.forEach((product, index) => {
    const productText = buildProductSearchText(product);
    const searchWords = normalizeSearchText(activeSearchTerm).split(/\s+/).filter(Boolean);
    const matchesSearch = pageCatalogFilter || !searchWords.length || searchWords.every((word) => productText.includes(word));
    const isWithinVisibleCount = activeSearchTerm || index < visibleProductCount;
    const shouldHide = !matchesSearch || !isWithinVisibleCount;

    product.classList.toggle("bruna-product-hidden", shouldHide);

    if (!shouldHide) {
      visibleMatches += 1;
    }
  });

  if (loadMoreButton) {
    const shouldShowLoadMore = !activeSearchTerm && visibleProductCount < catalogProducts.length;
    loadMoreButton.style.display = shouldShowLoadMore ? "" : "none";
  }

  if (searchEmptyMessage) {
    searchEmptyMessage.hidden = !activeSearchTerm || visibleMatches > 0;
  }
}

if (catalogProducts.length) {
  const savedSearchTerm = sessionStorage.getItem("brunaProductSearch") || "";
  const savedScrollY = Number(sessionStorage.getItem("brunaCatalogScrollY") || "");
  const savedVisibleCount = Number(sessionStorage.getItem("brunaCatalogVisibleCount") || "");
  const savedCatalogSearchTerm = sessionStorage.getItem("brunaCatalogSearchTerm") || "";

  if (isSearchPage) {
    activeSearchTerm = urlSearchTerm;

    if (productSearch) {
      productSearch.value = urlSearchTerm;
    }

    const searchTitle = document.querySelector(".bruna-search-title");
    const searchCopy = document.querySelector(".bruna-search-copy");

    if (searchTitle && urlSearchTerm) {
      searchTitle.textContent = `Resultados para "${urlSearchTerm}"`;
    }

    if (searchCopy) {
      searchCopy.textContent = urlSearchTerm ? "Productos encontrados según tu búsqueda." : "Escribí un producto, material o categoría.";
    }
  } else if (pageCatalogFilter) {
    activeSearchTerm = pageCatalogFilter;
    sessionStorage.removeItem("brunaProductSearch");

    if (productSearch) {
      productSearch.value = "";
    }
  } else if (savedSearchTerm) {
    activeSearchTerm = savedSearchTerm;

    if (productSearch) {
      productSearch.value = savedSearchTerm;
    }

    sessionStorage.removeItem("brunaProductSearch");
  } else if (savedCatalogSearchTerm) {
    activeSearchTerm = savedCatalogSearchTerm;

    if (productSearch) {
      productSearch.value = savedCatalogSearchTerm;
    }
  }

  if (savedVisibleCount > visibleProductCount) {
    visibleProductCount = savedVisibleCount;
  }

  createCatalogTools();
  sortCatalogProducts();
  updateCatalogVisibility();

  if (!pageCatalogFilter && savedScrollY > 0) {
    window.requestAnimationFrame(() => {
      window.scrollTo({
        top: savedScrollY,
        behavior: "auto",
      });
      sessionStorage.removeItem("brunaCatalogScrollY");
    });
  } else if (savedSearchTerm) {
    document.querySelector("#catalogo")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  loadMoreButton?.addEventListener("click", () => {
    visibleProductCount += 16;
    updateCatalogVisibility();
  });

  document.querySelectorAll("a[href*='productos/']").forEach((link) => {
    link.addEventListener("click", saveCatalogReturnPoint);
  });

  if (isSearchPage) {
    productSearch?.addEventListener("input", () => {
      activeSearchTerm = productSearch.value.trim();
      updateCatalogVisibility();
      updateSearchPageUrl();
    });
  }

}

createHeaderSearchFilters();
setupProductSearch();

const catalogBackLink = document.querySelector(".bruna-back");

catalogBackLink?.addEventListener("click", (event) => {
  const returnUrl = sessionStorage.getItem("brunaCatalogReturnUrl");

  if (!returnUrl) {
    return;
  }

  event.preventDefault();
  window.location.href = returnUrl;
});

const carouselTrack = document.querySelector(".bruna-carousel-track");
const carouselPrev = document.querySelector(".bruna-carousel-prev");
const carouselNext = document.querySelector(".bruna-carousel-next");

function scrollFeaturedCarousel(direction) {
  if (!carouselTrack) {
    return;
  }

  const firstCard = carouselTrack.querySelector(".bruna-carousel-card");
  const scrollAmount = firstCard ? firstCard.getBoundingClientRect().width + 14 : 220;

  carouselTrack.scrollBy({
    left: direction * scrollAmount,
    behavior: "smooth",
  });
}

if (carouselPrev && carouselNext) {
  carouselPrev.addEventListener("click", () => scrollFeaturedCarousel(-1));
  carouselNext.addEventListener("click", () => scrollFeaturedCarousel(1));
}

const CART_STORAGE_KEY = "brunaCart";
const CART_COUPON_STORAGE_KEY = "brunaCartCoupon";
const BRUNA_WHATSAPP_NUMBER = "5491164282208";
const BRUNA_DISCOUNT_PERCENT = 15;
const BRUNA_DISCOUNT_CODE = "CYBER15";
const BRUNA_DISCOUNT_ENABLED = true;

const BRUNA_NEW_PRODUCT_SLUGS = [
  "collar-love",
  "set-x3-amalfi",
  "aros-chain",
  "aros-petra",
  "aros-heart",
  "aros-marga",
  "aros-valley",
  "aros-ines",
  "aros-blu",
  "aros-roma",
  "aros-leaf-plateados",
  "aros-flor",
  "aros-leaf-dorados",
  "aros-lock",
  "pulsera-ava",
  "pulsera-grif",
  "pulsera-thunder",
  "pulsera-ginny",
  "pulsera-twist-dorada",
  "collar-chief",
  "collar-hilton-plateado",
  "collar-hilton-dorado",
  "collar-ginny-blanco",
  "cuff-dot",
  "cuff-dimmy",
  "cuff-sunny-plateado",
  "cuff-glo",
  "cuff-cruz",
  "cuff-com",
  "collar-wing",
  "choker-roma-marron",
  "choker-klop",
  "anillo-sole",
  "anillo-rita-plateado",
  "anillo-oval",
  "anillo-mata",
  "anillo-light",
  "anillo-prepy",
  "anillo-seven",
  "anillo-simone-plateado",
  "anillo-spiky-plateado",
  "anillo-yard",
  "pistola-abridor",
  "collar-heart",
  "collar-torn",
  "cuff-hill",
  "cadena-fly",
  "cadena-twin",
  "collar-eye",
  "cuff-sunny",
  "collar-juana",
  "collar-amapola-niquelado",
  "aros-stark-dorado",
  "aros-bimba",
  "aros-map",
  "aros-hilly",
  "aros-jill",
  "aros-clik",
  "aros-stark",
  "aros-yin",
  "aros-flopy-plateados",
  "aros-gold",
  "aros-hoja",
  "cuff-trep-plateado",
  "cuff-litt",
  "cuff-trep-dorado",
  "anillo-square",
  "anillo-bull",
  "anillo-spiky",
  "collar-moneda",
  "collar-amapola",
  "choker-sun",
  "choker-mid",
  "collar-kill",
  "collar-strike",
  "cinturon-cow-marron",
  "cinturon-cow-negro",
  "collar-boot",
  "collar-longy",
  "collar-sunny",
  "collar-wills",
  "collar-relicario",
  "choker-loop-mostacillas",
  "collar-clingy",
  "collar-ginny",
  "collar-ainoa-plateado",
  "collar-ainoa-negro",
  "choker-ballo",
  "choker-billy",
  "choker-blew",
  "choker-brish",
  "choker-cub",
  "choker-grip",
  "choker-hally",
  "choker-kila",
  "choker-loop",
  "choker-mia",
  "choker-mirror-champ",
  "choker-mirror-plateado",
  "choker-ray",
  "choker-torn",
  "pulsera-chain-dorada",
  "esclava-tiff-dorada",
  "esclava-tiff-plateada",
  "corbatin-mimi",
  "collar-bullet",
  "collar-amorfa",
  "collar-telly",
  "collar-cristal",
  "collar-runa",
  "anillo-jacky",
  "anillo-abrazo-dorado",
  "anillo-aussy-dorado",
  "anillo-aussy-plateado",
  "anillo-bianca",
  "anillo-biggy",
  "anillo-bit",
  "anillo-bullet",
  "anillo-cally",
  "anillo-campa",
  "anillo-candy",
  "anillo-chain",
  "anillo-chanel",
  "anillo-cinto",
  "anillo-clari",
  "anillo-clean",
  "anillo-club",
  "anillo-hojaldre",
  "anillo-ines",
  "anillo-isabel",
  "anillo-jules-dorado",
  "anillo-jules-plateado",
  "anillo-kiara",
  "anillo-kop",
  "anillo-kuper",
  "anillo-lulu",
  "anillo-lupe",
  "anillo-mary",
  "anillo-pilar",
  "anillo-poppy",
  "anillo-rabieta",
  "anillo-rainy",
  "anillo-raw",
  "anillo-rita-dorado",
  "anillo-rolly",
  "anillo-ruby",
  "anillo-sara",
  "anillo-slip",
  "anillo-sol-dorado",
  "anillo-sol-plateado",
  "anillo-sol-radiante",
  "anillo-sol-radiante-dorado",
  "anillo-spike-dorado",
  "anillo-spike-plateado",
  "anillo-star",
  "anillo-strike",
  "anillo-stuart",
  "anillo-sunny",
  "anillo-sup",
  "anillo-tina",
  "anillo-tolo",
  "anillo-val",
  "anillo-vero-dorado",
  "anillo-vero-plateado",
  "anillo-wax",
  "aros-bullet",
  "aros-cappe-dorados",
  "aros-cappe-plateados",
  "aros-diamond-dorado",
  "aros-diamond-plateados",
  "aros-fini",
  "aros-fiorella",
  "aros-gala",
  "aros-grecia",
  "aros-guadalupe",
  "aros-haus",
  "aros-heart-plateados",
  "aros-infit-dorados",
  "aros-manhattan",
  "aros-moon",
  "aros-anto-dorados",
  "aro-chain",
  "aros-anto-plateados",
  "aros-patria",
  "aros-paula",
  "aros-tiff-plateados",
  "aros-tri",
  "aros-venecia",
  "collar-cinque",
  "collar-cruz",
  "collar-helly-dorado",
  "collar-helly-plateado",
  "collar-cora",
  "collar-celia",
  "collar-met",
  "collar-cadbu",
  "collar-fela",
  "collar-hole",
  "choker-cruz",
  "choker-estrella",
  "cuff-spiral",
  "cuff-star",
  "esclava-clean",
  "esclava-loop",
  "esclava-ser",
  "collar-way",
  "collar-strain",
  "collar-pili",
  "collar-arg",
  "choker-boho-dorado",
  "choker-boho-negro",
  "collar-lila",
  "collar-mil",
  "collar-nina",
  "collar-tre",
  "collar-tul",
  "collar-xule",
  "collar-zoe-dorado",
  "collar-zoe-plateado",
  "cuff-rook",
  "cuff-spice",
  "cuff-viole",
  "pulsera-avani",
  "pulsera-chain-blanca",
  "pulsera-clean",
  "pulsera-helly-dorada",
  "pulsera-helly-plateada",
  "pulsera-lily-plateada",
  "pulsera-twist",
];

function productUrlIncludesSlug(url, slug) {
  return String(url || "").includes(`/productos/${slug}/`) || String(url || "").includes(`productos/${slug}/`);
}

function applyOutOfStockState() {
  document.querySelectorAll(".bruna-product-grid .card").forEach((card) => {
    const productLink = card.querySelector("a[href*='productos/']");
    const productSlug = BRUNA_OUT_OF_STOCK_SLUGS.find((slug) => productUrlIncludesSlug(productLink?.getAttribute("href"), slug));
    const existingBadge = card.querySelector(".bruna-stock-badge");

    if (!productSlug) {
      return;
    }

    if (existingBadge) {
      existingBadge.textContent = "Sin stock";
      card.insertBefore(existingBadge, card.firstElementChild);
    } else {
      const badge = document.createElement("span");
      badge.className = "bruna-stock-badge";
      badge.textContent = "Sin stock";
      card.insertBefore(badge, card.firstElementChild);
    }

    card.querySelector(".bruna-add-to-cart")?.remove();
  });

  const currentOutOfStockSlug = BRUNA_OUT_OF_STOCK_SLUGS.find((slug) => productUrlIncludesSlug(window.location.pathname, slug));
  const productInfo = document.querySelector(".bruna-product-info");

  if (currentOutOfStockSlug && productInfo && !productInfo.querySelector(".bruna-whatsapp.is-disabled")) {
    const badge = document.createElement("span");
    badge.className = "bruna-whatsapp is-disabled";
    badge.textContent = "Sin stock";
    productInfo.append(badge);
  }

  document.querySelectorAll(".bruna-product-grid").forEach((grid) => {
    Array.from(grid.querySelectorAll(":scope > .col"))
      .sort((first, second) => {
        const firstOutOfStock = first.querySelector(".bruna-stock-badge") ? 1 : 0;
        const secondOutOfStock = second.querySelector(".bruna-stock-badge") ? 1 : 0;
        return firstOutOfStock - secondOutOfStock;
      })
      .forEach((product) => grid.appendChild(product));
  });
}

function applyNewProductState() {
  document.querySelectorAll(".bruna-product-grid .card").forEach((card) => {
    const productLink = card.querySelector("a[href*='productos/']");
    const isNewProduct = BRUNA_NEW_PRODUCT_SLUGS.some((slug) => productUrlIncludesSlug(productLink?.getAttribute("href"), slug));
    const isOutOfStock = card.querySelector(".bruna-stock-badge");

    if (!isNewProduct || isOutOfStock || card.querySelector(".bruna-new-badge")) {
      return;
    }

    const badge = document.createElement("span");
    badge.className = "bruna-new-badge";
    badge.textContent = "Nuevo";
    card.insertBefore(badge, card.firstElementChild);
  });
}

function formatARS(value) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(value);
}

function parseARS(value) {
  const cleanValue = String(value || "").replace(/[^\d]/g, "");
  return cleanValue ? Number(cleanValue) : 0;
}

function getDiscountPrice(price) {
  return Math.round(price * (100 - BRUNA_DISCOUNT_PERCENT) / 100);
}

function isCouponApplied() {
  return BRUNA_DISCOUNT_ENABLED && localStorage.getItem(CART_COUPON_STORAGE_KEY) === BRUNA_DISCOUNT_CODE;
}

function saveCouponApplied(isApplied) {
  if (isApplied && BRUNA_DISCOUNT_ENABLED) {
    localStorage.setItem(CART_COUPON_STORAGE_KEY, BRUNA_DISCOUNT_CODE);
  } else {
    localStorage.removeItem(CART_COUPON_STORAGE_KEY);
  }
}

const CART_PRICE_REVISION = "2026-11-02";
const BRUNA_PRODUCT_PRICE_OVERRIDES = {"collar-amorfa":20000,"collar-telly":20000,"collar-wills":20000,"collar-cadbu":20000,"collar-cora":20000,"collar-celia":20000,"collar-helly-dorado":20000,"anillo-bullet":13500,"anillo-tina":13500,"anillo-spike-dorado":13500,"anillo-wax":13500,"anillo-strike":13500,"anillo-kuper":13500,"anillo-biggy":13500,"anillo-spike-plateado":13500,"anillo-square":13500,"anillo-bull":13500,"cuff-hill":9000,"cuff-sunny":9000,"corbatin-tiana":12000,"corbatin-julia":12000,"argollitas-stella-grandes":8000,"anillo-lima":8000,"anillo-malibu":8000,"aros-petra":12000,"aros-heart":12000,"aros-marga":12000,"aros-valley":12000,"aros-ines":12000,"aros-blu":12000,"aros-roma":12000,"aros-leaf-plateados":12000,"aros-flor":8000,"aros-leaf-dorados":12000,"aros-lock":12000,"pulsera-ava":12000,"pulsera-grif":12000,"pulsera-thunder":12000,"pulsera-ginny":12000,"pulsera-twist-dorada":12000,"collar-chief":18000,"collar-hilton-plateado":18000,"collar-hilton-dorado":18000,"collar-ginny-blanco":18000,"cuff-dot":8000,"cuff-dimmy":8000,"cuff-sunny-plateado":8000,"cuff-glo":8000,"cuff-cruz":8000,"cuff-com":8000,"collar-wing":15000,"choker-roma-marron":10000,"choker-klop":10000,"anillo-sole":13000,"anillo-rita-plateado":13000,"anillo-oval":13000,"anillo-mata":13000,"anillo-light":13000,"anillo-prepy":13000,"anillo-seven":13000,"anillo-simone-plateado":13000,"anillo-spiky-plateado":13000,"anillo-yard":13000,"pistola-abridor":3000,"collar-love":15000,"set-x3-amalfi":15000,"aros-chain":10000};
const CART_PRICE_UPDATES = { 10000: 12000, 15000: 16500, 6000: 8000, 8000: 10000, 17000: 20000, 20000: 21500, 22000: 23500, 12000: 14500 };

function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(savedCart)) {
      return [];
    }

    return savedCart.filter((item) => {
      const itemId = String(item.id || "");
      return !BRUNA_OUT_OF_STOCK_SLUGS.some((slug) => itemId.includes(`/productos/${slug}/`));
    }).map((item) => {
      const savedPrice = Number(item.originalPrice) || Number(item.price) || 0;
      const previousPrice = ["2026-10-30", CART_PRICE_REVISION].includes(item.priceRevision)
        ? savedPrice
        : CART_PRICE_UPDATES[savedPrice] || savedPrice;
      const isCuff = /\/productos\/cuff-[^/]+\//.test(String(item.id || ""));
      const isDecemberCuff = /\/productos\/cuff-(trep-plateado|trep-dorado|litt)\//.test(String(item.id || ""));
      const priceOverride = Object.entries(BRUNA_PRODUCT_PRICE_OVERRIDES).find(([slug]) => String(item.id || "").includes(`/productos/${slug}/`))?.[1];
      const originalPrice = priceOverride || (isDecemberCuff ? 8000 : previousPrice === 7500 ? 9000 : isCuff
        ? (String(item.id).includes("/productos/cuff-oxford/") ? 9500 : 8500)
        : item.priceRevision === CART_PRICE_REVISION
          ? previousPrice
          : ({ 9500: 10500, 9000: 10000 }[previousPrice] || previousPrice));
      return {
        ...item,
        priceRevision: CART_PRICE_REVISION,
        originalPrice,
        price: originalPrice,
      };
    });
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.map((item) => ({ ...item, priceRevision: CART_PRICE_REVISION }))));
}

function normalizeCartUrl(url) {
  return new URL(url, window.location.href).pathname.replace(/\/index\.html$/, "/");
}

function getProductFromCard(card) {
  const link = card.querySelector("a[href*='productos/']");
  const image = card.querySelector(".card-img-top");
  const name = card.querySelector(".fw-bolder")?.textContent.trim() || "";
  const priceElement = card.querySelector(".bruna-card-price");
  const priceText = priceElement?.textContent.trim() || "";
  const isOutOfStock = card.querySelector(".bruna-stock-badge")?.textContent.toLowerCase().includes("sin stock");

  if (!link || !image || !name || !priceText || isOutOfStock) {
    return null;
  }

  return {
    id: normalizeCartUrl(link.href),
    name,
    price: Number(priceElement?.dataset.originalPrice) || parseARS(priceText),
    originalPrice: Number(priceElement?.dataset.originalPrice) || parseARS(priceText),
    image: image.src,
    url: link.href,
  };
}

function getProductFromDetailPage() {
  const title = document.querySelector(".bruna-product-title");
  const price = document.querySelector(".bruna-product-price");
  const image = document.querySelector("#product-main-image");
  const disabledBuy = document.querySelector(".bruna-whatsapp.is-disabled");

  if (!title || !price || !image || disabledBuy) {
    return null;
  }

  return {
    id: window.location.pathname.replace(/\/index\.html$/, "/"),
    name: title.textContent.trim(),
    price: Number(price.dataset.originalPrice) || parseARS(price.textContent),
    originalPrice: Number(price.dataset.originalPrice) || parseARS(price.textContent),
    image: image.src,
    url: window.location.href,
  };
}

function getCartTotals(cart = loadCart(), couponApplied = isCouponApplied()) {
  const totals = cart.reduce(
    (totals, item) => {
      totals.quantity += item.quantity;
      totals.subtotal += item.originalPrice * item.quantity;
      return totals;
    },
    { quantity: 0, subtotal: 0, discount: 0, price: 0 },
  );

  totals.discount = couponApplied ? Math.round(totals.subtotal * BRUNA_DISCOUNT_PERCENT / 100) : 0;
  totals.price = totals.subtotal - totals.discount;
  return totals;
}

function addToCart(product) {
  if (!product || !product.price) {
    return;
  }

  const cart = loadCart();
  const currentItem = cart.find((item) => item.id === product.id);

  if (currentItem) {
    currentItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart(cart);
  renderCart();
  openCart();
}

function updateCartQuantity(id, nextQuantity) {
  const cart = loadCart();
  const item = cart.find((cartItem) => cartItem.id === id);

  if (!item) {
    return;
  }

  item.quantity = Math.max(1, nextQuantity);
  saveCart(cart);
  renderCart();
}

function removeFromCart(id) {
  saveCart(loadCart().filter((item) => item.id !== id));
  renderCart();
}

function openCart() {
  document.body.classList.add("bruna-cart-open");
  document.querySelector(".bruna-cart-drawer")?.setAttribute("aria-hidden", "false");
}

function closeCart() {
  document.body.classList.remove("bruna-cart-open");
  document.querySelector(".bruna-cart-drawer")?.setAttribute("aria-hidden", "true");
}

function buildCartMessage(cart, customerName, paymentMethod) {
  const couponApplied = isCouponApplied();
  const totals = getCartTotals(cart, couponApplied);
  const lines = ["Hola, quiero realizar el siguiente pedido:", ""];

  cart.forEach((item) => {
    lines.push(`• ${item.quantity}x ${item.name}`);
    lines.push(`Precio unitario: ${formatARS(item.originalPrice)}`);
    lines.push(`Subtotal: ${formatARS(item.originalPrice * item.quantity)}`);
    lines.push("");
  });

  if (couponApplied) {
    lines.push(`Cupón aplicado: ${BRUNA_DISCOUNT_CODE} (${BRUNA_DISCOUNT_PERCENT}% OFF)`);
    lines.push(`Descuento: -${formatARS(totals.discount)}`);
  }

  lines.push(`Total del pedido: ${formatARS(totals.price)}`);
  lines.push("");
  lines.push(`Nombre: ${customerName || "[nombre del cliente]"}`);
  lines.push(`Método de pago: ${paymentMethod || "[transferencia o efectivo]"}`);

  return lines.join("\n");
}

function renderCart() {
  const cart = loadCart();
  const itemsWrap = document.querySelector(".bruna-cart-items");
  const countElements = document.querySelectorAll(".bruna-cart-count");
  const totalProducts = document.querySelector(".bruna-cart-total-products");
  const subtotalPrice = document.querySelector(".bruna-cart-subtotal-price");
  const discountRow = document.querySelector(".bruna-cart-discount-row");
  const discountPrice = document.querySelector(".bruna-cart-discount-price");
  const totalPrice = document.querySelector(".bruna-cart-total-price");
  const couponInput = document.querySelector(".bruna-cart-coupon-input");
  const couponMessage = document.querySelector(".bruna-cart-coupon-message");
  const checkoutButton = document.querySelector(".bruna-cart-checkout");
  const couponApplied = isCouponApplied();
  const totals = getCartTotals(cart, couponApplied);

  countElements.forEach((count) => {
    count.textContent = String(totals.quantity);
    count.hidden = totals.quantity === 0;
  });

  if (!itemsWrap || !totalProducts || !subtotalPrice || !discountRow || !discountPrice || !totalPrice || !checkoutButton) {
    return;
  }

  itemsWrap.innerHTML = "";

  if (!cart.length) {
    itemsWrap.innerHTML = '<p class="bruna-cart-empty">Tu carrito está vacío.</p>';
  } else {
    cart.forEach((item) => {
      const itemElement = document.createElement("article");
      itemElement.className = "bruna-cart-item";
      itemElement.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <div class="bruna-cart-item-info">
          <h3>${item.name}</h3>
          <p>${formatARS(item.originalPrice)}</p>
          <strong>Subtotal: ${formatARS(item.originalPrice * item.quantity)}</strong>
          <div class="bruna-cart-quantity" aria-label="Cantidad">
            <button type="button" data-cart-decrease="${item.id}" aria-label="Restar unidad">-</button>
            <span>${item.quantity}</span>
            <button type="button" data-cart-increase="${item.id}" aria-label="Sumar unidad">+</button>
          </div>
        </div>
        <button class="bruna-cart-remove" type="button" data-cart-remove="${item.id}" aria-label="Eliminar ${item.name}">
          <i class="bi bi-trash"></i>
        </button>
      `;
      itemsWrap.append(itemElement);
    });
  }

  totalProducts.textContent = String(totals.quantity);
  subtotalPrice.textContent = formatARS(totals.subtotal);
  discountRow.hidden = !couponApplied;
  discountPrice.textContent = `-${formatARS(totals.discount)}`;
  totalPrice.textContent = formatARS(totals.price);
  if (couponInput && couponApplied) {
    couponInput.value = BRUNA_DISCOUNT_CODE;
  }
  if (couponMessage) {
    couponMessage.textContent = couponApplied ? `${BRUNA_DISCOUNT_PERCENT}% de descuento aplicado.` : "";
    couponMessage.classList.toggle("is-error", false);
  }
  checkoutButton.disabled = cart.length === 0;
}

function createCartDrawer() {
  if (document.querySelector(".bruna-cart-drawer")) {
    return;
  }

  document.body.insertAdjacentHTML(
    "beforeend",
    `
      <div class="bruna-cart-backdrop" data-cart-close></div>
      <aside class="bruna-cart-drawer" aria-hidden="true" aria-label="Carrito de compras">
        <div class="bruna-cart-header">
          <div>
            <span>Pedido</span>
            <h2>Tu carrito</h2>
          </div>
          <button class="bruna-icon-button" type="button" data-cart-close aria-label="Cerrar carrito">
            <i class="bi bi-x-lg"></i>
          </button>
        </div>
        <div class="bruna-cart-items"></div>
        <div class="bruna-cart-summary">
          <label>
            Nombre
            <input class="bruna-cart-name" type="text" placeholder="Tu nombre" autocomplete="name" />
          </label>
          <label>
            Método de pago
            <select class="bruna-cart-payment">
              <option value="Transferencia">Transferencia</option>
              <option value="Efectivo">Efectivo</option>
            </select>
          </label>
          <div class="bruna-cart-coupon">
            <label for="bruna-cart-coupon">Código de descuento</label>
            <div>
              <input id="bruna-cart-coupon" class="bruna-cart-coupon-input" type="text" placeholder="Escribe" autocomplete="off" />
              <button class="bruna-cart-coupon-apply" type="button">Aplicar</button>
            </div>
            <p class="bruna-cart-coupon-message" aria-live="polite"></p>
          </div>
          <div class="bruna-cart-total-row">
            <span>Total de productos</span>
            <strong class="bruna-cart-total-products">0</strong>
          </div>
          <div class="bruna-cart-total-row">
            <span>Subtotal</span>
            <strong class="bruna-cart-subtotal-price">$0</strong>
          </div>
          <div class="bruna-cart-total-row bruna-cart-discount-row" hidden>
            <span>Descuento</span>
            <strong class="bruna-cart-discount-price">-$0</strong>
          </div>
          <div class="bruna-cart-total-row">
            <span>Total del pedido</span>
            <strong class="bruna-cart-total-price">$0</strong>
          </div>
          <button class="bruna-cart-checkout" type="button">Finalizar pedido por WhatsApp</button>
        </div>
      </aside>
    `,
  );
}

function createCartHeaderButton() {
  const headerActions = document.querySelector(".bruna-header-actions");

  if (!headerActions || headerActions.querySelector(".bruna-cart-toggle")) {
    return;
  }

  if (!headerActions.querySelector(".bruna-home-toggle")) {
    const homeLink = document.createElement("a");
    homeLink.className = "bruna-icon-button bruna-home-toggle";
    homeLink.href = document.querySelector(".navbar-brand")?.getAttribute("href") || "index.html";
    homeLink.setAttribute("aria-label", "Volver al inicio");
    homeLink.innerHTML = '<i class="bi bi-house"></i>';
    headerActions.insertBefore(homeLink, headerActions.firstChild);
  }

  const cartButton = document.createElement("button");
  cartButton.className = "bruna-icon-button bruna-cart-toggle";
  cartButton.type = "button";
  cartButton.setAttribute("aria-label", "Abrir carrito");
  cartButton.innerHTML = '<i class="bi bi-bag"></i><span class="bruna-cart-count" hidden>0</span>';

  const menuButton = headerActions.querySelector(".bruna-menu-toggle");
  headerActions.insertBefore(cartButton, menuButton || null);
  cartButton.addEventListener("click", openCart);
}

function createCatalogCartButtons() {
  document.querySelectorAll(".bruna-product-grid .card").forEach((card) => {
    const product = getProductFromCard(card);
    const footer = card.querySelector(".card-footer .text-center");

    if (!product || !footer || footer.querySelector(".bruna-add-to-cart")) {
      return;
    }

    const button = document.createElement("button");
    button.className = "bruna-add-to-cart";
    button.type = "button";
    button.setAttribute("aria-label", `Agregar ${product.name} al carrito`);
    button.innerHTML = '<i class="bi bi-bag"></i>';
    button.addEventListener("click", (event) => {
      event.preventDefault();
      addToCart(product);
    });
    footer.append(button);
  });
}

function createProductCartButton() {
  const product = getProductFromDetailPage();
  const productInfo = document.querySelector(".bruna-product-info");
  const whatsappButton = document.querySelector(".bruna-product-info .bruna-whatsapp");

  if (!product || !productInfo || productInfo.querySelector(".bruna-product-add-cart")) {
    return;
  }

  const button = document.createElement("button");
  button.className = "bruna-whatsapp bruna-product-add-cart";
  button.type = "button";
  button.textContent = "Agregar al carrito";
  button.addEventListener("click", () => addToCart(product));

  if (whatsappButton) {
    whatsappButton.insertAdjacentElement("beforebegin", button);
  } else {
    productInfo.append(button);
  }
}

function setupCart() {
  createCartHeaderButton();
  createCartDrawer();
  createCatalogCartButtons();
  createProductCartButton();
  renderCart();

  document.addEventListener("click", (event) => {
    const closeTrigger = event.target.closest("[data-cart-close]");
    const increaseId = event.target.closest("[data-cart-increase]")?.dataset.cartIncrease;
    const decreaseId = event.target.closest("[data-cart-decrease]")?.dataset.cartDecrease;
    const removeId = event.target.closest("[data-cart-remove]")?.dataset.cartRemove;

    if (closeTrigger) {
      closeCart();
    }

    if (increaseId) {
      const item = loadCart().find((cartItem) => cartItem.id === increaseId);
      updateCartQuantity(increaseId, (item?.quantity || 1) + 1);
    }

    if (decreaseId) {
      const item = loadCart().find((cartItem) => cartItem.id === decreaseId);
      updateCartQuantity(decreaseId, (item?.quantity || 1) - 1);
    }

    if (removeId) {
      removeFromCart(removeId);
    }
  });

  document.querySelector(".bruna-cart-checkout")?.addEventListener("click", () => {
    const cart = loadCart();

    if (!cart.length) {
      return;
    }

    const customerName = document.querySelector(".bruna-cart-name")?.value.trim() || "";
    const paymentMethod = document.querySelector(".bruna-cart-payment")?.value || "";
    const message = buildCartMessage(cart, customerName, paymentMethod);
    window.open(`https://wa.me/${BRUNA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });

  document.querySelector(".bruna-cart-coupon-apply")?.addEventListener("click", () => {
    const input = document.querySelector(".bruna-cart-coupon-input");
    const message = document.querySelector(".bruna-cart-coupon-message");
    const code = input?.value.trim().toUpperCase() || "";

    if (code === BRUNA_DISCOUNT_CODE && BRUNA_DISCOUNT_ENABLED) {
      saveCouponApplied(true);
      renderCart();
      return;
    }

    saveCouponApplied(false);
    renderCart();
    if (message) {
      message.textContent = code === BRUNA_DISCOUNT_CODE ? "El código ya no está vigente." : "Código inválido.";
      message.classList.add("is-error");
    }
  });

  document.querySelector(".bruna-cart-coupon-input")?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      document.querySelector(".bruna-cart-coupon-apply")?.click();
    }
  });
}

applyOutOfStockState();
if (catalogProducts.length) {
  sortCatalogProducts();
  updateCatalogVisibility();
}
applyNewProductState();
setupCart();





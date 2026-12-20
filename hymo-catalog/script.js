/* =========================================================
   Hymo Official — Katalog Desain
   Konfigurasi Toko, Data Produk, Sorting & Pagination
   ========================================================= */

/**
 * 1. PENGATURAN TOKO (Ubah sesuai kontak resmi Hymo)
 */
const SITE_CONFIG = {
  whatsappNumber: "6281227370827", // Format internasional tanpa "+" atau spasi
  whatsappDisplay: "0812 2737 0827",
  whatsappMessage: "Halo Hymo, saya mau tanya-tanya tentang katalog desain hijabnya ya.",
  tiktokHandle: "@hymo.id",
  tiktokUrl: "https://tiktok.com/@hymo.id",
  itemsPerPage: 4, // 4 = pas 1 baris di desktop & 2 baris di HP (ubah ke 8/12 jika produk sudah banyak)
};

/**
 * 2. DATA PRODUK
 * - category : pilih salah satu -> "Segiempat" atau "Pashmina"
 * - price    : angka rupiah tanpa titik (contoh: 129000)
 * - image    : path foto tunggal rasio 1:1 (110×110) di assets/images/
 */
const PRODUCTS = [
  {
    id: 1,
    name: "Aluna Botanical Sand",
    series: "Aluna Series",
    category: "Segiempat",
    price: 129000,
    size: "110 × 110 cm",
    finishing: "Laser Cut",
    colorTone: "Warm Sand & Taupe",
    image: "assets/images/produk-1.jpg",
    description:
      "Terinspirasi dari siluet kelopak lembut bernuansa sand hangat. Halus, adem, tidak licin, dan mudah dibentuk tegak di dahi sepanjang hari.",
  },
  {
    id: 2,
    name: "Kala Meadow Sage",
    series: "Kala Series",
    category: "Segiempat",
    price: 135000,
    size: "110 × 110 cm",
    finishing: "Laser Cut",
    colorTone: "Olive Sage & Cream",
    image: "assets/images/produk-2.jpg",
    description:
      "Nuansa sage yang menenangkan dengan sentuhan floral halus. Ringan, tidak menerawang, dan serasi dipadukan dengan busana warna krem maupun earth tone.",
  },
  {
    id: 3,
    name: "Nara Heritage Mocca",
    series: "Heritage Series",
    category: "Segiempat",
    price: 145000,
    size: "110 × 110 cm",
    finishing: "Laser Cut",
    colorTone: "Espresso & Mocca",
    image: "assets/images/produk-3.jpg",
    description:
      "Ornamen klasik dengan bingkai border geometris dalam palet cokelat tua hangat. Tampilan elegan dan rapi sepanjang hari.",
  },
  {
    id: 4,
    name: "Raya Monogram Ivory",
    series: "Signature Series",
    category: "Segiempat",
    price: 149000,
    size: "110 × 110 cm",
    finishing: "Laser Cut",
    colorTone: "Ivory & Warm Bronze",
    image: "assets/images/produk-4.jpg",
    description:
      "Edisi monogram ikonik Hymo dengan bingkai border krem yang bersih dan timeless. Sentuhan akhir laser cut presisi memberikan kesan mewah sederhana.",
  },
  {
    id: 5,
    name: "Sora Magnolia Blush",
    series: "Sora Series",
    category: "Segiempat",
    price: 139000,
    size: "110 × 110 cm",
    finishing: "Laser Cut",
    colorTone: "Soft Blush & Cream",
    image: "assets/images/produk-5.jpg",
    description:
      "Motif kelopak magnolia cat air bernuansa dusty blush yang lembut dan feminin. Cocok untuk aktivitas harian maupun acara spesial.",
  },
  {
    id: 6,
    name: "Luma Terracotta Clay",
    series: "Luma Series",
    category: "Segiempat",
    price: 142000,
    size: "110 × 110 cm",
    finishing: "Laser Cut",
    colorTone: "Terracotta & Warm Beige",
    image: "assets/images/produk-6.jpg",
    description:
      "Perpaduan motif flora artistik dengan rona terracotta lembut yang membuat wajah tampak lebih cerah dan hangat.",
  },
  {
    id: 7,
    name: "Aira Almond Bloom",
    series: "Aira Series",
    category: "Pashmina",
    price: 138000,
    size: "180 × 70 cm",
    finishing: "Laser Cut",
    colorTone: "Warm Almond & Cream",
    image: "assets/images/produk-7.jpg",
    description:
      "Pashmina bermotif kelopak halus dalam warna almond lembut yang netral dan elegan. Jatuh rapi, adem, dan mudah dikreasikan.",
  },
  {
    id: 8,
    name: "Vela Espresso Grid",
    series: "Heritage Series",
    category: "Pashmina",
    price: 146000,
    size: "180 × 70 cm",
    finishing: "Laser Cut",
    colorTone: "Dark Espresso & Sand",
    image: "assets/images/produk-8.jpg",
    description:
      "Pashmina dengan sentuhan border klasik espresso dan sand hangat yang memberi kesan tegas, rapi, dan timeless.",
  },
];

/* =========================================================
   FUNGSI BANTUAN
   ========================================================= */
function formatRupiah(amount) {
  return "Rp " + Number(amount).toLocaleString("id-ID");
}

function buildWhatsAppOrderUrl(product) {
  const formattedPrice = formatRupiah(product.price);
  const message = `Halo Hymo, saya mau pesan hijab ${product.name} - ${formattedPrice}.`;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function createWhatsAppIconSvg() {
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.2a9.8 9.8 0 0 0-8.46 14.74L2.2 21.8l5.02-1.31A9.8 9.8 0 1 0 12 2.2Zm0 17.9a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-2.98.78.8-2.9-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.45-6.06c-.24-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.24-.63.8-.78.96-.14.16-.28.18-.53.06a6.65 6.65 0 0 1-1.96-1.2 7.36 7.36 0 0 1-1.35-1.69c-.14-.24-.01-.37.1-.49.11-.11.25-.28.37-.43.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.43-.06-.12-.55-1.32-.75-1.8-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3c-.22.24-.85.83-.85 2.02s.87 2.34.99 2.5c.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.45-.6 1.65-1.17.2-.57.2-1.06.14-1.17-.06-.1-.22-.16-.46-.28Z" />
  </svg>`;
}

function createImageFallbackDataUri(label, isPashmina = false) {
  const w = isPashmina ? 900 : 500;
  const h = isPashmina ? 350 : 500;
  const safeLabel = String(label || "HYMO")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
    <rect width="${w}" height="${h}" fill="#F1E6D6"/>
    <rect x="20" y="20" width="${w - 40}" height="${h - 40}" fill="none" stroke="#341F15" stroke-opacity="0.22" stroke-width="1"/>
    <text x="${w / 2}" y="${h / 2 - 8}" text-anchor="middle" font-family="Georgia, serif" font-size="38" fill="#341F15" opacity="0.8">Hymo</text>
    <text x="${w / 2}" y="${h / 2 + 28}" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#6D5040" letter-spacing="1.5">${safeLabel}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

/* =========================================================
   INISIALISASI HALAMAN
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const brandLogo = document.getElementById("brandLogo");
  const logoFrame = brandLogo ? brandLogo.parentElement : null;
  const categoryButtons = document.querySelectorAll("[data-category]");
  const breadcrumbCategory = document.getElementById("breadcrumbCategory");
  const pageTitle = document.getElementById("pageTitle");
  const sortSelect = document.getElementById("sortSelect");
  const productCount = document.getElementById("productCount");
  const productGrid = document.getElementById("productGrid");
  const paginationEl = document.getElementById("pagination");
  const paginationInfo = document.getElementById("paginationInfo");
  const paginationControls = document.getElementById("paginationControls");
  const pageHead = document.querySelector(".page-head");

  // Modal Elements
  const modal = document.getElementById("productModal");
  const modalDialog = modal ? modal.querySelector(".modal-dialog") : null;
  const modalStage = modal ? modal.querySelector(".modal-main-stage") : null;
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalImage = document.getElementById("modalImage");
  const modalSeries = document.getElementById("modalSeries");
  const modalTitle = document.getElementById("modalTitle");
  const modalPrice = document.getElementById("modalPrice");
  const modalDescription = document.getElementById("modalDescription");
  const modalCategory = document.getElementById("modalCategory");
  const modalSize = document.getElementById("modalSize");
  const modalFinishing = document.getElementById("modalFinishing");
  const modalColor = document.getElementById("modalColor");
  const modalWaBtn = document.getElementById("modalWaBtn");

  let lastFocusedTrigger = null;
  let currentCategory = "Segiempat";
  let currentSort = "featured";
  let currentPage = 1;

  // Sinkronisasi kontak dari SITE_CONFIG
  const generalWaUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(SITE_CONFIG.whatsappMessage)}`;
  const linkWhatsApp = document.getElementById("linkWhatsApp");
  const linkTikTok = document.getElementById("linkTikTok");
  const footerWaNumber = document.getElementById("footerWaNumber");
  const footerTikTok = document.getElementById("footerTikTok");

  if (linkWhatsApp) linkWhatsApp.href = generalWaUrl;
  if (linkTikTok) linkTikTok.href = SITE_CONFIG.tiktokUrl;
  if (footerWaNumber) {
    footerWaNumber.href = generalWaUrl;
    footerWaNumber.textContent = `WhatsApp: ${SITE_CONFIG.whatsappDisplay}`;
  }
  if (footerTikTok) {
    footerTikTok.href = SITE_CONFIG.tiktokUrl;
    footerTikTok.textContent = `TikTok: ${SITE_CONFIG.tiktokHandle}`;
  }

  // Fallback logo
  if (brandLogo && logoFrame) {
    brandLogo.addEventListener("error", () => {
      logoFrame.classList.add("is-fallback");
    });
  }

  // Sinkronisasi tombol aktif di navbar desktop & pills mobile
  function syncCategoryUI(category) {
    categoryButtons.forEach((btn) => {
      const active = btn.dataset.category === category;
      btn.classList.toggle("is-active", active);
      if (btn.getAttribute("role") === "tab") {
        btn.setAttribute("aria-selected", String(active));
      }
    });
    if (breadcrumbCategory) breadcrumbCategory.textContent = category;
    if (pageTitle) pageTitle.textContent = category;
  }

  // Urutkan daftar produk
  function getSortedProducts(list) {
    const items = [...list];
    switch (currentSort) {
      case "price-asc":
        return items.sort((a, b) => a.price - b.price);
      case "price-desc":
        return items.sort((a, b) => b.price - a.price);
      case "name-asc":
        return items.sort((a, b) => a.name.localeCompare(b.name, "id"));
      default:
        return items;
    }
  }

  // Render Pagination Minimal (< 1 2 >)
  function renderPagination(totalItems, totalPages) {
    if (!paginationEl || !paginationControls || !paginationInfo) return;

    if (totalPages <= 1) {
      paginationEl.hidden = true;
      paginationControls.innerHTML = "";
      return;
    }

    const startItem = (currentPage - 1) * SITE_CONFIG.itemsPerPage + 1;
    const endItem = Math.min(currentPage * SITE_CONFIG.itemsPerPage, totalItems);
    paginationInfo.textContent = `Menampilkan ${startItem}–${endItem} dari ${totalItems} produk`;

    const buttons = [];
    for (let page = 1; page <= totalPages; page++) {
      const active = page === currentPage;
      buttons.push(
        `<button type="button" class="page-btn${active ? " is-active" : ""}" data-page="${page}"${active ? ' aria-current="page"' : ""}>${page}</button>`
      );
    }

    paginationControls.innerHTML = `
      <button type="button" class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""} aria-label="Halaman sebelumnya">‹</button>
      ${buttons.join("")}
      <button type="button" class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""} aria-label="Halaman berikutnya">›</button>
    `;

    paginationEl.hidden = false;
  }

  // Render Grid Produk
  function renderProducts(category = currentCategory, page = currentPage, shouldScroll = false) {
    currentCategory = category;
    syncCategoryUI(category);

    const isPashminaView = category === "Pashmina";
    productGrid.classList.toggle("product-grid--pashmina", isPashminaView);

    const filtered = PRODUCTS.filter((item) => item.category === category);
    const sorted = getSortedProducts(filtered);

    const perPage = Math.max(1, Number(SITE_CONFIG.itemsPerPage) || 4);
    const totalPages = Math.max(1, Math.ceil(sorted.length / perPage));
    currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);

    const startIndex = (currentPage - 1) * perPage;
    const pageItems = sorted.slice(startIndex, startIndex + perPage);

    if (productCount) {
      productCount.textContent = `${sorted.length} Produk`;
    }

    if (sorted.length === 0) {
      productGrid.innerHTML = `<div class="empty-state">Belum ada desain pada kategori ini.</div>`;
      renderPagination(0, 0);
      return;
    }

    productGrid.innerHTML = pageItems
      .map((product, index) => {
        const waUrl = buildWhatsAppOrderUrl(product);
        const isPashmina = product.category === "Pashmina";
        const imgWidth = isPashmina ? 1080 : 880;
        const imgHeight = isPashmina ? 420 : 880;
        const imgBtnClass = isPashmina
          ? "product-image-btn product-image-btn--pashmina"
          : "product-image-btn";
        const loadingAttr = index < 4 ? "eager" : "lazy";
        const delayStyle = `animation-delay: ${Math.min(index * 40, 180)}ms;`;

        return `
          <article class="product-card" style="${delayStyle}">
            <button
              type="button"
              class="${imgBtnClass}"
              data-product-id="${product.id}"
              aria-label="Lihat detail ${product.name}"
            >
              <img
                src="${product.image}"
                alt="${product.name} (${product.size})"
                class="product-image"
                width="${imgWidth}"
                height="${imgHeight}"
                loading="${loadingAttr}"
                decoding="async"
                data-fallback="${product.name}"
                data-pashmina="${isPashmina}"
              />
            </button>

            <div class="product-body">
              <p class="product-category">${product.category} • ${product.size}</p>

              <button
                type="button"
                class="product-title-btn"
                data-product-id="${product.id}"
                aria-label="Buka detail ${product.name}"
              >
                <h3 class="product-title">${product.name}</h3>
              </button>

              <div class="product-footer">
                <p class="product-price">${formatRupiah(product.price)}</p>
                <a
                  href="${waUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-wa-icon"
                  aria-label="Pesan ${product.name} via WhatsApp"
                  title="Pesan WA"
                >
                  ${createWhatsAppIconSvg()}
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    productGrid.querySelectorAll(".product-image").forEach((img) => {
      img.addEventListener(
        "error",
        () => {
          img.src = createImageFallbackDataUri(
            img.dataset.fallback,
            img.dataset.pashmina === "true"
          );
        },
        { once: true }
      );
    });

    renderPagination(sorted.length, totalPages);

    if (shouldScroll && pageHead) {
      pageHead.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // Modal Detail Produk
  function openModal(productId, triggerEl) {
    const product = PRODUCTS.find((item) => item.id === Number(productId));
    if (!product) return;

    lastFocusedTrigger = triggerEl || document.activeElement;

    const isPashmina = product.category === "Pashmina";
    if (modalDialog) modalDialog.classList.toggle("modal-dialog--pashmina", isPashmina);
    if (modalStage) modalStage.classList.toggle("modal-main-stage--pashmina", isPashmina);

    modalImage.onerror = () => {
      modalImage.onerror = null;
      modalImage.src = createImageFallbackDataUri(product.name, isPashmina);
    };
    modalImage.src = product.image;
    modalImage.alt = `${product.name} (${product.size})`;

    modalSeries.textContent = product.series;
    modalTitle.textContent = product.name;
    modalPrice.textContent = formatRupiah(product.price);
    modalDescription.textContent = product.description;
    modalCategory.textContent = product.category;
    modalSize.textContent = product.size;
    modalFinishing.textContent = product.finishing;
    modalColor.textContent = product.colorTone;
    modalWaBtn.href = buildWhatsAppOrderUrl(product);
    modalWaBtn.setAttribute("aria-label", `Pesan ${product.name} via WhatsApp`);

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    requestAnimationFrame(() => {
      modal.classList.add("is-open");
      modalCloseBtn.focus();
    });
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    setTimeout(() => {
      modal.hidden = true;
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
        lastFocusedTrigger.focus();
      }
    }, 240);
  }

  // Events: Kategori (desktop navbar + mobile pills)
  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      renderProducts(btn.dataset.category, 1, false);
    });
  });

  // Events: Sorting
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      currentSort = sortSelect.value;
      renderProducts(currentCategory, 1, false);
    });
  }

  // Events: Pagination
  if (paginationControls) {
    paginationControls.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-page]");
      if (!btn || btn.disabled) return;
      const targetPage = Number(btn.dataset.page);
      if (targetPage === currentPage) return;
      renderProducts(currentCategory, targetPage, true);
    });
  }

  // Events: Buka modal saat foto / nama diklik
  productGrid.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-product-id]");
    if (!trigger) return;
    openModal(trigger.dataset.productId, trigger);
  });

  // Events: Tutup modal
  modalCloseBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  // Render awal
  renderProducts("Segiempat", 1, false);
});

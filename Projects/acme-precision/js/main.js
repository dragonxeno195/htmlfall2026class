/* ==========================================================================
   ACME PRECISION PRODUCTS LTD. - INTERACTIVE UX & PREFLIGHT AUDITOR
   1. Catalog category filter (shop.html)
   2. Spec & Blueprint Drawing Inspector (product-1/2/3.html)
   3. Prepress-style Print/CAD Preflight Auditor + Simulated Upload (contact.html)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  initShopFilter();
  initProductInspector();
  initPreflightAndRfq();
});

/* --------------------------------------------------------------------------
   1. SHOP PAGE CATEGORY FILTER
   -------------------------------------------------------------------------- */
function initShopFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".catalog-card[data-category]");

  if (!filterButtons.length || !productCards.length) {
    return;
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const selected = btn.getAttribute("data-filter");

      filterButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");

      productCards.forEach(function (card) {
        const category = card.getAttribute("data-category");
        if (selected === "all" || category === selected) {
          card.classList.remove("is-hidden");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   2. PRODUCT PAGE SPEC & DRAWING INSPECTOR
   -------------------------------------------------------------------------- */
function initProductInspector() {
  const tabs = document.querySelectorAll(".inspector-tab");
  const panels = document.querySelectorAll(".view-panel");

  if (!tabs.length || !panels.length) {
    return;
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const targetId = tab.getAttribute("data-target");

      tabs.forEach(function (t) {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      panels.forEach(function (p) {
        p.classList.remove("active");
      });

      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add("active");
      }
    });
  });
}

/* --------------------------------------------------------------------------
   3. COMMERCIAL PREFLIGHT AUDITOR & RFQ SUBMISSION (CONTACT PAGE)
   -------------------------------------------------------------------------- */
function initPreflightAndRfq() {
  const rfqForm = document.getElementById("rfq-form");
  if (!rfqForm) {
    return;
  }

  const fileInput = document.getElementById("drawing-upload");
  const simulateBtn = document.getElementById("simulate-upload-btn");
  const auditOutput = document.getElementById("preflight-report");
  const partSelect = document.getElementById("part-line");
  const notesField = document.getElementById("project-notes");
  const confirmationBox = document.getElementById("rfq-confirmation");

  // Pre-select product SKU if navigated from a product page (?sku=SKU-8601)
  const params = new URLSearchParams(window.location.search);
  const preselectedSku = params.get("sku");
  if (preselectedSku && partSelect) {
    partSelect.value = preselectedSku;
  }

  // Trigger simulated upload automatically if ?demo=preflight is in URL
  if (params.get("demo") === "preflight") {
    runSimulatedPreflight();
  }

  // Handle real user file selection
  if (fileInput) {
    fileInput.addEventListener("change", function () {
      if (!fileInput.files || fileInput.files.length === 0) {
        return;
      }
      const file = fileInput.files[0];
      const fileName = file.name;
      const ext = fileName.split(".").pop().toLowerCase();
      const validExts = ["pdf", "step", "stp", "dxf", "dwg", "igs", "iges"];
      const isSupportedFormat = validExts.indexOf(ext) !== -1;

      const auditItems = [
        {
          ok: isSupportedFormat,
          text: isSupportedFormat
            ? "PASS: File format (." + ext.toUpperCase() + ") accepted by CAM/turret preflight."
            : "MISSING / INVALID FORMAT: ." + ext.toUpperCase() + " detected. Vector PDF, STEP, or DXF required for toolpathing."
        },
        {
          ok: file.size > 15000,
          text:
            file.size > 15000
              ? "PASS: File resolution & vector layer density verified (" + Math.round(file.size / 1024) + " KB)."
              : "WARNING: Low file size (" + Math.round(file.size / 1024) + " KB) — possible raster-only scan without vector dimensions."
        },
        {
          ok: false,
          text: "MISSING REQUIREMENT: Title block tolerance callout (±0.001\" standard) & material alloy grade not confirmed."
        },
        {
          ok: false,
          text: "MISSING REQUIREMENT: Thread class (e.g., NPTF / UNF-2A) and surface finish Ra micro-inch spec."
        }
      ];

      renderPreflightReport(fileName, auditItems);
    });
  }

  // Handle 1-click Simulated Shop Drawing Upload
  if (simulateBtn) {
    simulateBtn.addEventListener("click", runSimulatedPreflight);
  }

  function runSimulatedPreflight() {
    const sampleFileName = "ACME-HYD-MANIFOLD-REV-B.pdf (Simulated Upload)";
    const sampleChecks = [
      {
        ok: true,
        text: "PASS: Vector CAD/PDF layers & 1:1 orthographic scale verified (418 KB)."
      },
      {
        ok: true,
        text: "PASS: Outer turning diameter (1.375\") fits Multi-Spindle & Turret Lathe capacity (1/2\" to 2-5/8\")."
      },
      {
        ok: false,
        text: "MISSING REQUIREMENT: Material alloy callout omitted (specify C36000 Brass, 12L14 Steel, or 304 Stainless)."
      },
      {
        ok: false,
        text: "MISSING REQUIREMENT: Critical bore tolerance (±0.001\") and surface finish Ra callout missing from title block."
      },
      {
        ok: false,
        text: "MISSING REQUIREMENT: Batch quantity tier (100 to 500,000 pcs) required to assign single-spindle vs. multi-spindle run."
      }
    ];

    renderPreflightReport(sampleFileName, sampleChecks);
  }

  function renderPreflightReport(fileName, items) {
    if (!auditOutput) {
      return;
    }

    const missingItems = items.filter(function (item) {
      return !item.ok;
    });

    const listMarkup = items
      .map(function (item) {
        const cls = item.ok ? "item-pass" : "item-missing";
        return '<li class="' + cls + '">' + item.text + "</li>";
      })
      .join("");

    auditOutput.classList.remove("is-hidden");
    auditOutput.innerHTML =
      '<div class="audit-report">' +
      '  <span class="audit-badge warn">PREFLIGHT HOLD &bull; ' +
      missingItems.length +
      " MISSING SPECS DETECTED</span>" +
      "  <p><strong>Inspected File:</strong> " +
      fileName +
      "</p>" +
      '  <ul class="audit-list">' +
      listMarkup +
      "  </ul>" +
      '  <button type="button" class="btn btn-brass" id="patch-specs-btn">Auto-Fill Missing Requirements Into RFQ</button>' +
      "</div>";

    const patchBtn = document.getElementById("patch-specs-btn");
    if (patchBtn && notesField) {
      patchBtn.addEventListener("click", function () {
        const missingSummary = missingItems
          .map(function (m) {
            return "- " + m.text.replace("MISSING REQUIREMENT: ", "");
          })
          .join("\n");

        notesField.value =
          "PREFLIGHT AUDIT FILE: " +
          fileName +
          "\nCONFIRMED SHOP SPECS:\n" +
          "- Material Alloy: C36000 Free-Machining Brass\n" +
          "- Tolerance & Finish: ±0.001\" critical bore, 32 Ra finish\n" +
          "- Thread / Fit: 3/8-18 NPTF Dryseal\n" +
          "ITEMS FLAGGED BY PREFLIGHT:\n" +
          missingSummary;

        const badge = auditOutput.querySelector(".audit-badge");
        if (badge) {
          badge.className = "audit-badge ok";
          badge.textContent = "PREFLIGHT READY • MISSING SPECS PATCHED TO RFQ";
        }
        notesField.focus();
      });
    }
  }

  // Handle final RFQ Form Submission with DOM Summary
  rfqForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const company = document.getElementById("company-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const sku = partSelect ? partSelect.value : "Custom Print";
    const qty = document.getElementById("batch-qty").value;
    const notes = notesField ? notesField.value.trim() : "";

    if (!company || !email) {
      return;
    }

    confirmationBox.classList.remove("is-hidden");
    confirmationBox.innerHTML =
      "<h3>RFQ Logged for Shop Floor Review</h3>" +
      "<p>Thank you, <strong>" +
      escapeHtml(company) +
      "</strong>. Your quote packet has been queued for our North York estimating desk (<strong>info@acmeprecision.ca</strong>).</p>" +
      "<p><strong>Catalog Line:</strong> " +
      escapeHtml(sku) +
      " &bull; <strong>Batch Size:</strong> " +
      escapeHtml(qty) +
      " pcs</p>" +
      "<p><strong>Attached Engineering Notes:</strong><br>" +
      escapeHtml(notes || "Standard ±0.001\" catalog specification.") +
      "</p>";

    confirmationBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
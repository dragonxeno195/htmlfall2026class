/* ==========================================================================
   ACME PRECISION PRODUCTS LTD. - GLOBAL HEADER & FOOTER INJECTOR
   Injects shared navigation and shop credentials across all 7 pages.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const headerContainer = document.getElementById("site-header");
  const footerContainer = document.getElementById("site-footer");

  // Determine current filename for active navigation highlighting
  const pathParts = window.location.pathname.split("/");
  const currentPage = pathParts[pathParts.length - 1] || "index.html";

  const navItems = [
    { label: "Home", href: "index.html" },
    { label: "1986 Story", href: "about.html" },
    { label: "Catalog", href: "shop.html" },
    { label: "Hydraulic Fittings", href: "product-1.html" },
    { label: "Pneumatic Valves", href: "product-2.html" },
    { label: "Precision Shafts", href: "product-3.html" },
    { label: "RFQ & Preflight", href: "contact.html" }
  ];

  // Build navigation links with active state
  const navLinksHtml = navItems
    .map(function (item) {
      const isActive = currentPage === item.href ? ' class="active"' : "";
      return '<li><a href="' + item.href + '"' + isActive + ">" + item.label + "</a></li>";
    })
    .join("");

  if (headerContainer) {
    headerContainer.innerHTML =
      '<div class="header-inner">' +
      '  <a href="index.html" class="brand-mark">' +
      '    <span class="brand-title">ACME PRECISION PRODUCTS LTD.</span>' +
      '    <span class="brand-sub">EST. 1986 &bull; TORONTO SCREW MACHINE &amp; CNC CATALOG</span>' +
      "  </a>" +
      '  <button type="button" class="nav-toggle" id="nav-toggle-btn" aria-expanded="false" aria-controls="primary-nav">MENU</button>' +
      '  <nav class="main-nav" id="primary-nav" aria-label="Primary Navigation">' +
      "    <ul>" +
      navLinksHtml +
      "    </ul>" +
      "  </nav>" +
      "</div>";

    // Mobile navigation drawer toggle
    const toggleBtn = document.getElementById("nav-toggle-btn");
    const primaryNav = document.getElementById("primary-nav");
    if (toggleBtn && primaryNav) {
      toggleBtn.addEventListener("click", function () {
        const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
        toggleBtn.setAttribute("aria-expanded", String(!expanded));
        primaryNav.classList.toggle("open");
      });
    }
  }

  if (footerContainer) {
    footerContainer.innerHTML =
      '<div class="footer-inner">' +
      "  <div>" +
      "    <h4>Plant &amp; Toolroom</h4>" +
      "    <p>Acme Precision Products Ltd.</p>" +
      "    <p>Unit #2, 40 Millwick Dr.<br>North York, ON M9L 1Y3</p>" +
      "    <p>Hours: Mon&ndash;Fri, 7:00 AM &ndash; 5:00 PM</p>" +
      "  </div>" +
      "  <div>" +
      "    <h4>1986 Catalog Lines</h4>" +
      "    <ul>" +
      '      <li><a href="product-1.html">SKU-8601: Hydraulic NPT/JIC Fittings</a></li>' +
      '      <li><a href="product-2.html">SKU-8602: Pneumatic Couplers &amp; Bodies</a></li>' +
      '      <li><a href="product-3.html">SKU-8603: Ground Drive Shafts &amp; Pins</a></li>' +
      '      <li><a href="contact.html">Blueprint Preflight &amp; Batch RFQ</a></li>' +
      "    </ul>" +
      "  </div>" +
      "  <div>" +
      "    <h4>Direct Dispatch</h4>" +
      "    <p>Tel: 416-916-3904<br>Fax: 416-916-3897</p>" +
      "    <p>Email: <a href=\"mailto:info@acmeprecision.ca\">info@acmeprecision.ca</a></p>" +
      "    <p>Tolerances held to &plusmn;0.001&quot; (100&ndash;500k runs)</p>" +
      "  </div>" +
      "</div>" +
      '<div class="footer-bottom">' +
      "  &copy; 1986&ndash;2026 Acme Precision Products Ltd. &bull; Heritage Machining Catalog Relaunch" +
      "</div>";
  }
});
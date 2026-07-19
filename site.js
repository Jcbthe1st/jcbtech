// Shared partials for direction A — nav, contact section, footer.
// Each page calls injectPartials({active: 'design'}) before site.js loads.

(function() {
  const NAV_ITEMS = [
    { href: 'index.html',         label: 'Home',          key: 'home' },
    { href: 'about.html',         label: 'About',         key: 'about' },
    { href: 'products.html',      label: 'Products',      key: 'products' },
    { href: 'design.html',        label: 'Design',        key: 'design' },
    { href: 'development.html',   label: 'Development',   key: 'development' },
    { href: 'programming.html',   label: 'Programming',   key: 'programming' },
    { href: 'commissioning.html', label: 'Commissioning', key: 'commissioning' },
    { href: 'service.html',       label: 'Service',       key: 'service' },
  ];

  const LOGO_SVG = `<img src="assets/logo.png" alt="JCBTech" class="logo-svg" />`;

  const FOOTER_LOGO = `<img src="assets/logo.png" alt="JCBTech" class="logo-svg" />`;

  function navHtml(active) {
    const links = NAV_ITEMS.map(i =>
      `<li><a href="${i.href}"${i.key === active ? ' class="active"' : ''}>${i.label}</a></li>`).join('');
    const mobile = NAV_ITEMS.map(i => `<a href="${i.href}">${i.label}</a>`).join('');
    return `
<header class="topnav">
  <div class="topnav-inner">
    <a href="index.html" class="brand">
      ${LOGO_SVG}
      <span class="brand-text">JCBTech<small>Automation · Control</small></span>
    </a>
    <ul class="nav-links">${links}</ul>
    <a href="#contact" class="nav-cta">Get in touch
      <svg class="arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 8h10M9 4l4 4-4 4" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </a>
    <button class="nav-toggle" aria-label="Menu"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 5h14M2 9h14M2 13h14" stroke-linecap="round"/></svg></button>
  </div>
  <div class="nav-mobile">${mobile}<a href="#contact">Get in touch →</a></div>
</header>`;
  }

  function contactHtml(meta = '[ 04 ] · Contact', heading = 'Send us a brief.', sub = "Tell us what you're building. We'll come back with a scoped response within 48 hours.") {
    return `
<section class="contact-section" id="contact">
  <div class="container">
    <div class="section-head reveal" style="margin-bottom:40px;">
      <div class="section-meta">${meta}</div>
      <h2>${heading}</h2>
      <p>${sub}</p>
    </div>
    <div class="contact-grid">
      <form id="contact-form" class="reveal" onsubmit="return sendEmail(event)">
        <div class="field-row">
          <div class="field"><label for="name">Name</label><input id="name" type="text" required /></div>
          <div class="field"><label for="company">Company</label><input id="company" type="text" /></div>
        </div>
        <div class="field"><label for="subject">Subject</label><input id="subject" type="text" required /></div>
        <div class="field"><label for="message">Message</label><textarea id="message" rows="6" required></textarea></div>
        <div style="display:flex;gap:12px;margin-top:8px;"><button type="submit" class="btn btn-primary">Send message</button><button type="reset" class="btn btn-ghost">Clear</button></div>
      </form>
      <aside class="contact-side reveal">
        <div class="contact-card"><div class="contact-card-label">Email</div><div class="contact-card-value"><a href="mailto:joseph.breen@jcbtech.co.uk">joseph.breen@jcbtech.co.uk</a></div></div>
        <div class="contact-card"><div class="contact-card-label">Phone · WhatsApp</div><div class="contact-card-value">+44 (0) 7398 604818</div><button type="button" class="wa-btn" onclick="sendWhatsApp()"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.6 6.3A8 8 0 0 0 4.3 16l-1 3.7 3.8-1A8 8 0 0 0 17.6 6.3zm-5.6 12a6.6 6.6 0 0 1-3.4-.9l-.2-.1-2.3.6.6-2.2-.2-.2a6.7 6.7 0 1 1 5.5 2.8z"/></svg>Send WhatsApp</button></div>
        <div class="contact-card"><div class="contact-card-label">Registered office</div><div class="contact-card-value">JCBTech Ltd</div><p class="small">Registered UK Company<br/>Number: 08439394<br/>Established 2013</p></div>
      </aside>
    </div>
  </div>
</section>`;
  }

  function footerHtml() {
    return `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-col">
        <a href="index.html" class="brand" style="margin-bottom:16px;">${FOOTER_LOGO}<span class="brand-text">JCBTech<small>Automation · Control</small></span></a>
        <p>Industrial automation and control systems, designed and supported from the UK. Worldwide delivery since 2013.</p>
      </div>
      <div class="footer-col"><h5>Services</h5><ul><li><a href="design.html">Design</a></li><li><a href="development.html">Development</a></li><li><a href="programming.html">Programming</a></li><li><a href="commissioning.html">Commissioning</a></li><li><a href="service.html">Service</a></li></ul></div>
      <div class="footer-col"><h5>Company</h5><ul><li><a href="about.html">About</a></li><li><a href="products.html">Products</a></li><li><a href="#contact">Contact</a></li><li><a href="https://assistant.jcbtech.co.uk/" target="_blank" rel="noopener">JCBTech Assistant ↗</a></li></ul></div>
      <div class="footer-col"><h5>Contact</h5><ul><li><a href="mailto:joseph.breen@jcbtech.co.uk">joseph.breen@jcbtech.co.uk</a></li><li>+44 (0) 7398 604818</li></ul></div>
    </div>
    <div class="footer-bottom">
      <span>© JCBTech Ltd <script>document.write(new Date().getFullYear())</script> · Reg. 08439394</span>
      <div class="socials">
        <a href="https://twitter.com/jcbtechuk" target="_blank" rel="noopener" aria-label="Twitter"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.3 4H21l-7.4 8.5L22 20h-6.8l-5.3-7-6 7H1l8-9.1L0.5 4H8l4.8 6.4L18.3 4z"/></svg></a>
        <a href="https://www.linkedin.com/company/jcbtech/" target="_blank" rel="noopener" aria-label="LinkedIn"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8 17H5.5v-7H8v7zm-1.2-8a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8zM18 17h-2.5v-3.4c0-1.5-1.6-1.4-1.6 0V17H11.4v-7h2.4v1.4c1.1-2 4.2-2.2 4.2 2v3.6z"/></svg></a>
        <a href="https://github.com/jcbthe1st/" target="_blank" rel="noopener" aria-label="GitHub"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.7.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg></a>
        <a href="https://www.facebook.com/JCBTechUK" target="_blank" rel="noopener" aria-label="Facebook"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9V15h-2.5v-3h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5H15c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.5 3h-2.3v6.9A10 10 0 0 0 22 12"/></svg></a>
      </div>
    </div>
  </div>
</footer>`;
  }

  // Public API
  window.JCB = {
    injectNav: (active) => {
      const slot = document.getElementById('nav-slot');
      if (slot) slot.outerHTML = navHtml(active);
    },
    injectContact: (opts = {}) => {
      const slot = document.getElementById('contact-slot');
      if (slot) slot.outerHTML = contactHtml(opts.meta, opts.heading, opts.sub);
    },
    injectFooter: () => {
      const slot = document.getElementById('footer-slot');
      if (slot) slot.outerHTML = footerHtml();
    }
  };
})();

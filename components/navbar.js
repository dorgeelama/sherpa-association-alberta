// Shared header, navigation links and mobile menu.

(() => {
  const page = document.body.dataset.page;
  const base = page === 'home' ? '' : '../';

  const pages = [
    ["home", "Home"],
    ["about", "About"],
    ["events", "Events"],
    ["culture", "Culture"],
    ["gallery", "Gallery"],
    ["contact", "Contact"]
  ];

  const href = id =>
    base + (id === 'home' ? 'index.html' : 'pages/' + id + '.html');

  const header = document.querySelector('#site-header');

  header.innerHTML = `
    <div class="topline">
        <span>Calgary, Alberta · Canada</span>
        <span>From the Himalayas to the Rockies</span>
    </div>

    <div class="navwrap">
        <a class="brand"
           href="${href('home')}"
           aria-label="Calgary Sherpa Association home">

            <span class="mark">
                <img src="${base}assets/logo.png"
                     alt="Calgary Sherpa Association Logo"
                     class="brand-logo">
            </span>

            <span>
                <strong>CALGARY SHERPA</strong>
                <small>ASSOCIATION</small>
            </span>

        </a>

        <button class="menu"
                aria-expanded="false"
                aria-label="Open navigation">
            <span></span>
            <span></span>
            <span></span>
        </button>

        <nav id="nav"></nav>

        <a class="btn red navcta" href="${href('contact')}">
            Join us
        </a>
    </div>
  `;

  const nav = header.querySelector('#nav');

  nav.setAttribute('aria-label', 'Main navigation');

  nav.innerHTML = pages.map(([id, label]) =>
    `<a href="${href(id)}"
        ${page === id ? 'class="active" aria-current="page"' : ''}>
        ${label}
    </a>`
  ).join('');

  const menu = header.querySelector('.menu');

  menu.setAttribute('aria-controls', 'nav');

  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');

    menu.setAttribute('aria-expanded', String(open));

    menu.setAttribute(
      'aria-label',
      open ? 'Close navigation' : 'Open navigation'
    );
  });

})();

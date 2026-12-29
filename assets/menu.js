/* Hamburger menu for small screens. The look is in site.css, under "Hamburger menu".
   - Work, Play and About (640px and under): holds the page links and the connect links from the sidebar,
     so the page itself starts near the top.
   - Case studies (1240px and under, where the sidebar is hidden): holds the page links and that case study's contents.
   Loaded right after the sidebar, so the page never flashes in its old layout. Without JS the sidebar stays as it was. */
(() => {
  const side = document.querySelector('.page > .side');
  if (!side) return;
  const root = document.documentElement;
  const ICONS = {
    work: '<span class="ic" style="width:8.763px;height:9.791px"><svg width="9.76313" height="10.7912" viewBox="0 0 9.76313 10.7912" fill="none" aria-hidden="true"><path d="M0.5 1.3544C0.503291 1.3544 0.506582 1.3544 0.509922 2.57541C0.513263 3.79642 0.516554 6.23844 0.519945 8.75445" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M1.40812 0.5L2.55858 0.502654C3.70247 0.505308 5.98684 0.510616 7.21189 0.530229C8.43694 0.549842 8.53343 0.5836 8.62555 0.640321C9.02772 0.887951 9.1346 1.38383 9.21154 2.34895C9.27525 3.14813 9.27935 4.58241 9.22722 5.78479C9.13456 7.92225 8.85641 8.96094 8.75244 9.12963C8.60781 9.28059 8.18558 9.51457 7.2783 9.83326C6.70859 9.99048 5.91699 10.1386 5.10139 10.2911" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M2.59578 4.2663H7.22709" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.4384 6.7182H6.85265" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg></span>',
    play: '<span class="ic" style="width:10.246px;height:12.369px"><svg width="11.2458" height="13.369" viewBox="0 0 11.2458 13.369" fill="none" aria-hidden="true"><path d="M0.857808 5.92934C1.40768 5.71686 2.59747 5.2598 3.19748 5.13361C3.55367 5.0587 4.23539 4.75041 5.03087 4.42128C5.78148 4.11071 6.58673 4.27732 6.86494 4.41269C7.27079 4.61017 7.68733 5.11581 8.0259 5.24781C8.51152 5.43715 9.40923 4.69866 9.96872 4.45125C10.1354 4.37753 10.2922 4.40162 10.429 4.42264L10.4332 4.42328C10.5036 4.43411 10.5662 4.48521 10.6146 4.53848C10.8837 4.83456 10.6795 5.50605 10.5293 5.80199C10.3226 6.20921 9.73885 6.43572 8.37298 6.65322C7.47216 6.79666 6.91957 6.73572 6.76361 6.82864C6.5453 6.95871 6.40334 7.13522 6.32142 7.25123C6.13781 7.51125 6.25514 7.83984 6.33112 7.97074C6.70553 8.61572 8.04505 8.80691 8.33883 9.15878C8.7539 9.65592 8.72812 10.9057 8.67544 11.4829C8.63569 11.9183 8.20849 12.3979 7.93061 12.6564C7.6496 12.9178 7.23781 12.8738 7.03876 12.852C6.70812 12.8158 6.57673 12.125 6.46012 10.9903C6.41469 10.5482 6.23402 10.2758 5.9141 9.90971C5.76189 9.73552 5.58803 9.67612 5.45577 9.65592C5.32094 9.63533 5.19974 9.69875 5.08558 9.79776C4.70633 10.1267 4.21772 11.2812 3.69209 12.1401C3.54291 12.3838 3.33324 12.5038 3.17394 12.6094C2.74842 12.8916 1.48245 12.8136 0.943587 12.7503C0.654681 12.7163 0.577597 12.1411 0.509395 11.6129C0.46996 11.3075 0.559799 11.0591 0.681555 10.9055C1.02152 10.4769 2.19512 10.2569 2.70324 10.0662C3.11098 9.91316 3.57258 8.99319 3.83858 8.38708C4.04203 7.92351 4.03924 7.42475 4.02261 7.15852C4.01635 7.05829 3.93195 7.04272 3.85879 7.03293C3.51266 6.98661 1.92714 7.22742 1.0148 7.19743C0.698781 7.18703 0.633698 6.60347 0.620574 6.09663C0.617772 5.98842 0.684779 5.93233 0.734684 5.89055L0.735864 5.88956C0.785885 5.84768 0.840526 5.82385 0.921974 5.80893C1.00342 5.79401 1.11002 5.78872 1.21985 5.78327" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.9463 1.1947C6.90582 1.10908 6.68738 0.845914 6.33871 0.648587C5.7731 0.328484 4.77512 0.595433 4.44405 0.797062C4.30599 0.881143 4.25885 1.07937 4.22649 1.30022C4.16489 1.7206 4.42091 2.06193 4.65685 2.30126C4.9097 2.55776 5.40018 2.64179 5.8915 2.64701C6.10323 2.64926 6.259 2.5556 6.39255 2.44725C6.6901 2.04288 6.87817 1.65435 6.90417 1.50122C6.91301 1.425 6.91301 1.35181 6.8792 1.23926" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg></span>',
    about: '<span class="ic" style="width:13.251px;height:11.823px"><svg width="14.2514" height="12.8232" viewBox="0 0 14.2514 12.8232" fill="none" aria-hidden="true"><path d="M0.5 5.62379C0.975428 5.62332 1.89582 5.54895 2.63547 5.2649" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M2.63547 5.2649C2.89551 5.16503 3.13321 5.03925 3.32138 4.88165C4.17686 4.16516 4.58113 2.96729 4.86437 2.12396C5.07364 1.50083 4.94675 0.998223 4.78062 0.696345C4.61966 0.403862 4.0791 0.496185 3.55765 0.603515C2.9262 0.733489 2.54609 1.5098 2.2794 2.09225C1.97174 2.76419 2.13541 3.69004 2.41175 4.70102C2.46791 4.90648 2.54412 5.09366 2.63547 5.2649Z" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M2.63547 5.2649C3.01381 5.97412 3.6519 6.40992 4.20105 6.73848C4.85861 7.13189 5.75393 6.9488 6.71951 6.69175C7.2482 6.55101 7.69852 6.20827 8.09339 5.77468" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.09339 5.77468C8.61849 5.19807 9.04556 4.46079 9.42852 3.82418C9.89596 3.04714 9.88336 2.12394 9.69144 1.5309C9.61136 1.28345 9.22378 1.41188 9.05243 1.4435C8.65357 1.51712 8.33606 2.00425 8.03216 2.51801C7.72323 3.04028 7.78025 4.40053 7.90012 5.34486C7.92092 5.50877 7.99076 5.64986 8.09339 5.77468Z" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.09339 5.77468C8.33758 6.07169 8.76743 6.27653 9.16407 6.47716C9.80393 6.8008 10.9914 6.79564 11.8606 6.71479C12.4057 6.43626 12.8713 6.01315 13.514 5.17956C13.6432 4.99651 13.6964 4.90493 13.7513 4.81058" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M0.996806 9.86932C1.0001 9.8726 1.00338 9.87589 1.03267 9.83753C1.06195 9.79917 1.11713 9.71905 1.11134 9.64584C1.10554 9.57263 1.0371 9.50875 0.882332 9.44293" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.8393 9.3561C11.8364 9.3561 11.8505 9.34088 11.878 9.30942" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.878 9.30942C11.9078 9.27528 11.9533 9.22199 12.0097 9.14828C12.0607 9.08162 12.0466 8.99033 12.0171 8.98282C11.9876 8.97531 11.9285 9.04535 11.8981 9.12302C11.8745 9.18315 11.8692 9.24658 11.878 9.30942Z" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.878 9.30942C11.8806 9.32777 11.8844 9.34606 11.8892 9.3642C11.9108 9.44452 11.954 9.51944 12.031 9.6053" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.16035 10.8647C6.72892 10.8647 5.79432 10.8906 5.71426 10.9872C5.37531 11.3962 5.67598 12.0053 5.768 12.0817C5.89532 12.1501 6.10395 12.2243 6.33709 12.2894C6.436 12.3131 6.49551 12.3181 6.55683 12.3232" pathLength="1" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg></span>',
  };
  const page = location.pathname.replace(/\.html$/, '').split('/').pop() || 'index';
  const current = { index: 'work', play: 'play', about: 'about' }[page];
  const link = (id, href, name) =>
    `<a class="item${id === current ? ' is-current' : ''}" href="${href}"${id === current ? ' aria-current="page"' : ''}>${ICONS[id]}${name}</a>`;

  const bar = document.createElement('div');
  bar.className = 'mbar';
  bar.innerHTML = `
    <a class="logo" href="./" aria-label="Home"><img src="assets/logo-stamp.png" alt=""></a>
    <button class="mbar-btn" type="button" aria-expanded="false" aria-controls="mmenu" aria-label="Menu">
      <svg viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true">
        <path d="M2 2.6C7 2 13 2.4 18 2.1"/><path d="M2.2 8.1C7 7.7 13 8.3 17.8 7.9"/><path d="M2 13.6C7 13.9 13 13.2 18 13.7"/>
      </svg>
    </button>
    <div class="mmenu" id="mmenu">
      <p class="label">NAVIGATION</p>
      <nav class="mmenu-list" aria-label="Menu">${link('work', './', 'Work')}${link('play', '/play', 'Play')}${link('about', '/about', 'About')}</nav>
    </div>`;
  const menu = bar.querySelector('.mmenu'), btn = bar.querySelector('.mbar-btn');

  const addGroup = (title, list) => {
    const p = document.createElement('p');
    p.className = 'label';
    p.textContent = title;
    menu.append(p, list);
  };
  const connect = side.querySelector('.connect-list'), sections = side.querySelector('.cs-nav');
  if (connect) addGroup('LET’S CONNECT!', connect.cloneNode(true));
  if (sections) {
    const nav = document.createElement('nav');
    nav.className = 'mmenu-sections';
    nav.setAttribute('aria-label', 'On this page');
    sections.querySelectorAll('a').forEach(a => {
      const l = document.createElement('a');
      l.href = a.getAttribute('href');
      const name = a.textContent.trim();
      l.textContent = name === 'tldr' ? 'TLDR' : name[0].toUpperCase() + name.slice(1);
      nav.append(l);
    });
    addGroup('ON THIS PAGE', nav);
    // The page marks the section you're in on the sidebar's contents list as you scroll; copy that mark here.
    const from = [...sections.querySelectorAll('a')], to = [...nav.children];
    const mark = () => from.forEach((a, i) => {
      if (a.getAttribute('aria-current') === 'true') to[i].setAttribute('aria-current', 'true');
      else to[i].removeAttribute('aria-current');
    });
    new MutationObserver(mark).observe(sections, { subtree: true, attributeFilter: ['aria-current'] });
    mark();
  }

  root.classList.add(connect ? 'mbar-main' : 'mbar-case');
  document.body.prepend(bar);

  const set = open => {
    bar.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  };
  btn.addEventListener('click', () => set(!bar.classList.contains('open')));
  menu.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    if (a.getAttribute('aria-current') === 'page') e.preventDefault(); // already here
    set(false);
  });
  addEventListener('pointerdown', e => { if (!bar.contains(e.target)) set(false); });
  bar.addEventListener('focusout', e => { if (e.relatedTarget && !bar.contains(e.relatedTarget)) set(false); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && bar.classList.contains('open')) { set(false); btn.focus(); }
  });
  // tapping into an embedded frame (the Play board) doesn't reach this page, but it does take the focus
  addEventListener('blur', () => set(false));
  addEventListener('pageshow', e => { if (e.persisted) set(false); });
})();

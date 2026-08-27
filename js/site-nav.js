// 공용 상단 네비게이션 — index.html / instructors.html 등 공용
// 사용법: <div id="site-nav-root" data-page="index|instructors|reviews|certificates"></div>

;(function () {
    const root = document.getElementById('site-nav-root')
    if (!root) return

    const page   = root.dataset.page || 'index'
    const prefix = page === 'index' ? '' : 'index.html'

    const NAV_ITEMS = [
        { label: 'HOME',           anchor: 'home' },
        { label: '대표소개',        anchor: 'about' },
        { label: '강사진',          href: 'instructors.html', key: 'instructors' },
        { label: '교육과정',        anchor: 'courses' },
        { label: '자격증',          href: '#', key: 'certificates' }, // Placeholder links
        { label: '수강후기',        href: '#', key: 'reviews' },
        { label: '강의 다시보기',    href: '#',  key: 'replay' },
    ]

    const LOGO_SVG = `
        <svg class="logo-img" viewBox="0 0 100 100" style="height:52px; width:auto; display:block;" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="22" fill="#2E5AA7"/>
            <circle cx="44" cy="50" r="22" fill="none" stroke="#F8E6A0" stroke-width="6"/>
            <circle cx="56" cy="50" r="22" fill="none" stroke="#FFA62B" stroke-width="6"/>
            <polygon points="48,42 62,50 48,58" fill="#FFFFFF"/>
        </svg>
    `

    const KAKAO_ICON = (size) =>
        `<svg width="${size}" height="${size}" viewBox="0 0 36 36" style="flex-shrink:0">` +
        `<rect width="36" height="36" rx="9" fill="#FEE500"/>` +
        `<path fill="#191919" d="M18 8c-7.18 0-13 4.58-13 10.24 0 3.62 2.42 6.8 6.06 8.62-.27.98-.97 3.58-1.11 4.13-.17.68.25.67.53.49.22-.14 3.5-2.38 4.92-3.35.85.12 1.72.19 2.6.19 7.18 0 13-4.58 13-10.24S25.18 8 18 8z"/>` +
        `</svg>`

    function itemHref(item) {
        return item.href ? item.href : `${prefix}#${item.anchor}`
    }

    const desktopItems = NAV_ITEMS.map((item) => {
        const cls = []
        if (item.key === page) cls.push('active')
        const attr = cls.length ? ` class="${cls.join(' ')}"` : ''
        return `<li${attr}><a href="${itemHref(item)}">${item.label}</a></li>`
    }).join('')

    const mobileItems = NAV_ITEMS.map((item) =>
        `<li><a href="${itemHref(item)}">${item.label}</a></li>`
    ).join('')

    const communityDesktop = `
        <li class="nav-dropdown">
            <button type="button" class="nav-dropdown-toggle">커뮤니티 <span class="caret">▾</span></button>
            <ul class="nav-dropdown-menu">
                <li><a href="#" style="display:flex;align-items:center;gap:6px;">${KAKAO_ICON(14)}팀채팅</a></li>
                <li><a href="#" target="_blank" rel="noopener">사진카페 포토피플</a></li>
                <li><a href="#" target="_blank" rel="noopener">스마트미디어아트센터 카페</a></li>
            </ul>
        </li>`

    const communityMobile = `
        <li><a href="#" style="display:flex;align-items:center;gap:8px;">${KAKAO_ICON(16)}팀채팅</a></li>
        <li><a href="#" target="_blank" rel="noopener">사진카페 포토피플</a></li>
        <li><a href="#" target="_blank" rel="noopener">스마트미디어아트센터 카페</a></li>`

    const resourcesDesktop = `
        <li class="nav-dropdown">
            <button type="button" class="nav-dropdown-toggle">자료실 <span class="caret">▾</span></button>
            <ul class="nav-dropdown-menu">
                <li><a href="#">강사모집 공고</a></li>
                <li><a href="#">스마트폰 영상 촬영·편집</a></li>
            </ul>
        </li>`

    const resourcesMobile = `
        <li><a href="#">강사모집 공고</a></li>
        <li><a href="#">스마트폰 영상 촬영·편집</a></li>`

    // Responsive styles element creation
    const compactCss = document.createElement('style')
    compactCss.id = 'site-nav-compact'
    compactCss.textContent = `
@media (min-width:1041px) and (max-width:1640px) {
    nav { padding: 0 32px; }
    .nav-links { gap: 16px; }
    .logo-img { height: 44px !important; }
    .nav-brand-name { font-size: 19px; }
}
@media (min-width:1041px) and (max-width:1400px) {
    nav { padding: 0 20px; }
    .nav-links { gap: 11px; }
    .nav-links a, .nav-dropdown-toggle { font-size: 13px; }
    .nav-links .cta a { padding: 8px 14px; }
    .btn-nav-login { padding: 7px 11px; font-size: 13px; }
    .logo-img { height: 38px !important; }
    .nav-brand-name { font-size: 16px; }
    .nav-brand-sub { font-size: 10px; }
}
`
    document.head.appendChild(compactCss)

    root.outerHTML = `
<nav id="nav">
    <a href="${page === 'index' ? '#home' : 'index.html#home'}" class="nav-logo">
        ${LOGO_SVG}
        <div class="nav-brand-block">
            <span class="nav-brand-name">스마트미디어아트센터</span>
            <span class="nav-brand-sub">배움의 문턱을 낮추다</span>
        </div>
    </a>
    <ul class="nav-links">
        ${desktopItems}
        ${resourcesDesktop}
        ${communityDesktop}
        <li class="cta"><a href="${prefix}#lecture-request">출강·수강 문의</a></li>
        <li id="navAuthArea"><a href="#" class="btn-nav-login">로그인</a></li>
    </ul>
    <div class="hamburger" id="hbg"><span></span><span></span><span></span></div>
</nav>

<div class="mob-menu" id="mob">
    <ul>
        ${mobileItems}
        ${resourcesMobile}
        ${communityMobile}
        <li><a href="${prefix}#lecture-request">출강·수강 문의</a></li>
        <li id="navAuthAreaMob"><a href="#">로그인</a></li>
    </ul>
</div>`

    const navEl = document.getElementById('nav')
    const hbg   = document.getElementById('hbg')
    const mob   = document.getElementById('mob')

    window.addEventListener('scroll', () => {
        navEl.classList.toggle('scrolled', window.scrollY > 40)
    })

    hbg.addEventListener('click', () => {
        mob.classList.toggle('open')
        const s = hbg.querySelectorAll('span')
        if (mob.classList.contains('open')) {
            s[0].style.cssText = 'transform:translateY(7.5px) rotate(45deg); background:#FFA62B;'
            s[1].style.cssText = 'opacity:0'
            s[2].style.cssText = 'transform:translateY(-7.5px) rotate(-45deg); background:#FFA62B;'
        } else {
            s.forEach((x) => x.style.cssText = '')
        }
    })

    function closeMob() {
        mob.classList.remove('open')
        hbg.querySelectorAll('span').forEach((x) => x.style.cssText = '')
    }
    mob.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMob))

    // Handle mock login/logout behavior for user interface demo
    const loginBtn = document.querySelector('#navAuthArea a');
    const loginBtnMob = document.querySelector('#navAuthAreaMob a');
    let isLoggedIn = false;

    function toggleLogin(e) {
        e.preventDefault();
        isLoggedIn = !isLoggedIn;
        if (isLoggedIn) {
            document.getElementById('navAuthArea').innerHTML = `
                <div style="display:flex; align-items:center; gap:8px;">
                    <a href="#" class="btn-nav-mypage" style="font-size: 13px; font-weight:600; padding:6px 12px; text-decoration:none;">마이페이지</a>
                    <a href="#" id="logoutBtn" style="font-size:12px; color:#64748b; text-decoration:none; font-weight:700;">로그아웃</a>
                </div>
            `;
            document.getElementById('navAuthAreaMob').innerHTML = `
                <a href="#">마이페이지</a>
                <a href="#" id="logoutBtnMob">로그아웃</a>
            `;
            
            document.getElementById('logoutBtn').addEventListener('click', toggleLogin);
            document.getElementById('logoutBtnMob').addEventListener('click', toggleLogin);
        } else {
            document.getElementById('navAuthArea').innerHTML = `<a href="#" class="btn-nav-login">로그인</a>`;
            document.getElementById('navAuthAreaMob').innerHTML = `<a href="#">로그인</a>`;
            
            document.querySelector('#navAuthArea a').addEventListener('click', toggleLogin);
            document.querySelector('#navAuthAreaMob a').addEventListener('click', toggleLogin);
        }
    }

    if (loginBtn) loginBtn.addEventListener('click', toggleLogin);
    if (loginBtnMob) loginBtnMob.addEventListener('click', toggleLogin);
})()

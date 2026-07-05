/* ═══════════════════════════════════════════════
   VOLT TELEMETRY · 全站脚本（陈家锐个人站）
   ═══════════════════════════════════════════════ */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.body.classList.add('loaded');

  /* ── 禁止滚轮/触控板捏合缩放（布局已全程流体适配窗口宽度）── */
  addEventListener('wheel', e => { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
  ['gesturestart','gesturechange'].forEach(t =>
    addEventListener(t, e => e.preventDefault(), { passive: false }));

  /* ── Lenis 平滑滚动（CDN 加载失败则优雅降级原生滚动）── */
  if (!reduced && window.Lenis) {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    document.querySelectorAll('a[href^="#"]').forEach(a =>
      a.addEventListener('click', e => {
        const el = document.querySelector(a.getAttribute('href'));
        if (el) { e.preventDefault(); lenis.scrollTo(el); }
      }));
  }

  /* ── 顶栏滚动态 ── */
  const topbar = document.querySelector('.topbar');
  const onScroll = () => topbar && topbar.classList.toggle('scrolled', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ── 全屏菜单 ── */
  const overlay = document.getElementById('overlay');
  const openBtn = document.getElementById('menuOpen');
  if (overlay && openBtn) {
    const closeBtn = document.getElementById('menuClose');
    const mobileOpenBtn = document.getElementById('menuOpenMobile');
    const openBtns = [openBtn, mobileOpenBtn].filter(Boolean);
    const setMenu = open => {
      overlay.classList.toggle('open', open);
      openBtns.forEach(btn => btn.setAttribute('aria-expanded', open));
      document.documentElement.style.overflow = open ? 'hidden' : '';
      (open ? closeBtn : openBtn).focus();
    };
    openBtns.forEach(btn => btn.addEventListener('click', () => setMenu(true)));
    closeBtn.addEventListener('click', () => setMenu(false));
    addEventListener('keydown', e => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) setMenu(false);
    });
  }

  /* ── 入场 / 滚动显现 ── */
  addEventListener('load', () => document.body.classList.add('loaded'));
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('inview'); io.unobserve(en.target); }
  }), { threshold: .18 });
  document.querySelectorAll('[data-io]').forEach(s => io.observe(s));

  /* ── 签名涂鸦：按真实路径长度 draw-in ── */
  document.querySelectorAll('.sig path').forEach(p => {
    const len = Math.ceil(p.getTotalLength()) + 2;
    p.style.setProperty('--len', len);
  });

  /* ── 倒计时（data-deadline="2026-06-24T09:00:00+08:00"）── */
  const cd = document.querySelector('[data-deadline]');
  if (cd) {
    const end = new Date(cd.dataset.deadline).getTime();
    const segs = ['d','h','m','s'].map(k => cd.querySelector(`[data-${k}]`));
    const pad = n => String(n).padStart(2, '0');
    const tick = () => {
      let t = Math.max(0, end - Date.now()) / 1000;
      const d = Math.floor(t/86400); t -= d*86400;
      const h = Math.floor(t/3600);  t -= h*3600;
      const m = Math.floor(t/60);
      const s = Math.floor(t - m*60);
      [d,h,m,s].forEach((v,i) => segs[i] && (segs[i].textContent = pad(v)));
    };
    tick(); setInterval(tick, 1000);
  }

  /* ── 历年战绩折叠 ── */
  document.querySelectorAll('.yr-head').forEach(btn =>
    btn.addEventListener('click', () => btn.closest('.yr-block').classList.toggle('openy')));

  /* ── jiarui.exe 迷你终端 ── */
  const screen = document.getElementById('exeScreen');
  const input  = document.getElementById('exeInput');
  if (screen && input) {
    const FILES = {
      'about.txt' : '陈家锐 / Chen Jiarui — 西安人，南开大学计算机科学与技术 2023 级。\n白天写代码，晚上跑海河。相信好品味是可以训练的。',
      'now.txt'   : '正在做：操作系统期末复习 · 个人站 v2 · 蓝桥杯国赛备战',
      'links.txt' : 'github.com/CJerryR · public contact links pending',
    };
    const HELP = '可用命令: <span class="v">help</span>  <span class="v">ls</span>  <span class="v">cat &lt;file&gt;</span>  <span class="v">whoami</span>  <span class="v">clear</span>  <span class="v">sudo make me a podium</span>';
    const print = (h='') => { screen.innerHTML += h + '\n'; screen.scrollTop = screen.scrollHeight; };
    print('<span class="v">jiarui.exe</span> v2.6 — 输入 <span class="v">help</span> 查看命令');
    const run = raw => {
      const cmd = raw.trim();
      print('<span class="v">jiarui@nku</span>:~$ ' + cmd.replace(/</g,'&lt;'));
      const [c, ...rest] = cmd.split(/\s+/); const arg = rest.join(' ');
      if (!c) return;
      else if (c==='help') print(HELP);
      else if (c==='ls') print(Object.keys(FILES).join('   '));
      else if (c==='cat') print(FILES[arg] ? FILES[arg].replace(/</g,'&lt;') : `cat: ${arg||'?'}: 没有那个文件`);
      else if (c==='whoami') print('chen-jiarui · NKU CS · est.2004 · Xi\'an');
      else if (c==='clear') screen.innerHTML='';
      else if (cmd==='sudo make me a podium') print('🏆 权限通过：登台资格已授予。继续训练。');
      else print(`命令未找到: ${c.replace(/</g,'&lt;')} — 试试 help`);
    };
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') { run(input.value); input.value=''; }
    });
  }
})();

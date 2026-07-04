(() => {
  const root = document.documentElement;
  const body = document.body;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  body.classList.add('loaded');

  const progress = document.querySelector('.scroll-progress');
  const updateProgress = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    progress.style.width = `${(scrollY / max) * 100}%`;
  };
  addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const menuToggle = document.getElementById('menuToggle');
  const mobilePanel = document.getElementById('mobilePanel');
  if (menuToggle && mobilePanel) {
    const setMenu = open => {
      menuToggle.setAttribute('aria-expanded', String(open));
      mobilePanel.classList.toggle('is-open', open);
    };
    menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
    mobilePanel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', e => {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: .16 });
  const revealEls = [...document.querySelectorAll('.reveal')];
  revealEls.forEach(el => observer.observe(el));
  const showVisibleReveals = () => {
    revealEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < innerHeight * .92 && rect.bottom > 0) {
        el.classList.add('is-visible');
        observer.unobserve(el);
      }
    });
  };
  requestAnimationFrame(showVisibleReveals);
  setTimeout(showVisibleReveals, 360);

  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const isFloat = String(el.dataset.count).includes('.');
      const duration = reduced ? 1 : 1100;
      const start = performance.now();
      const tick = now => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const value = target * eased;
        el.textContent = isFloat ? value.toFixed(2) : Math.round(value);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: .7 });
  counters.forEach(el => counterObserver.observe(el));

  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.tab-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.tab;
      tabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach(panel => panel.classList.toggle('is-active', panel.dataset.panel === id));
    });
  });

  const copyMail = document.getElementById('copyMail');
  if (copyMail) {
    copyMail.addEventListener('click', async () => {
      const mail = copyMail.dataset.mail;
      try {
        await navigator.clipboard.writeText(mail);
        copyMail.lastChild.textContent = ' 已复制';
        setTimeout(() => { copyMail.lastChild.textContent = ' 复制邮箱'; }, 1400);
      } catch {
        location.href = `mailto:${mail}`;
      }
    });
  }

  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mouseX = innerWidth / 2;
  let mouseY = innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  if (dot && ring && matchMedia('(pointer:fine)').matches) {
    addEventListener('pointermove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      root.style.setProperty('--mx', `${mouseX}px`);
      root.style.setProperty('--my', `${mouseY}px`);
    }, { passive: true });

    document.querySelectorAll('a, button, [data-tilt]').forEach(el => {
      el.addEventListener('pointerenter', () => ring.classList.add('is-active'));
      el.addEventListener('pointerleave', () => ring.classList.remove('is-active'));
    });

    const moveRing = () => {
      ringX += (mouseX - ringX) * .18;
      ringY += (mouseY - ringY) * .18;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(moveRing);
    };
    moveRing();
  }

  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('pointermove', e => {
      if (!matchMedia('(pointer:fine)').matches || reduced) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * .18;
      const y = (e.clientY - r.top - r.height / 2) * .18;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });

  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('pointermove', e => {
      if (!matchMedia('(pointer:fine)').matches || reduced) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5;
      const py = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `rotateY(${px * 7}deg) rotateX(${-py * 7}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });

  const hSection = document.querySelector('.horizontal-story');
  const hTrack = document.getElementById('hscrollTrack');
  const updateHorizontal = () => {
    if (!hSection || !hTrack) return;
    const rect = hSection.getBoundingClientRect();
    const total = hSection.offsetHeight - innerHeight;
    const progress = Math.min(1, Math.max(0, -rect.top / total));
    const distance = Math.max(0, hTrack.scrollWidth - innerWidth + 64);
    hTrack.style.transform = `translateX(${-distance * progress}px)`;
  };
  addEventListener('scroll', updateHorizontal, { passive: true });
  addEventListener('resize', updateHorizontal);
  updateHorizontal();

  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let points = [];
  let tick = 0;

  const resize = () => {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.max(1, Math.floor(w * ratio));
    canvas.height = Math.max(1, Math.floor(h * ratio));
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    points = Array.from({ length: Math.min(72, Math.floor(w / 18)) }, (_, i) => ({
      x: (i / 72) * w + Math.random() * 80,
      y: Math.random() * h,
      vx: -.18 - Math.random() * .32,
      vy: -.08 + Math.random() * .16,
      r: 1 + Math.random() * 2.2,
      c: Math.random() > .72 ? '#d2ff00' : Math.random() > .5 ? '#72e2ff' : '#f3f0e7'
    }));
  };

  const draw = () => {
    tick += 1;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#080a0b';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(243,240,231,.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 72) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 72) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.lineWidth = 2;
    for (let row = 0; row < 5; row += 1) {
      ctx.beginPath();
      const base = h * (.18 + row * .16);
      for (let x = -40; x <= w + 40; x += 24) {
        const y = base + Math.sin((x + tick * (1.2 + row * .2)) * .012 + row) * (20 + row * 5);
        if (x === -40) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = row % 2 ? 'rgba(114,226,255,.12)' : 'rgba(210,255,0,.16)';
      ctx.stroke();
    }

    points.forEach((p, index) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -20) p.x = w + 20;
      if (p.y < -20) p.y = h + 20;
      if (p.y > h + 20) p.y = -20;
      ctx.fillStyle = p.c;
      ctx.globalAlpha = index % 3 === 0 ? .9 : .45;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    for (let i = 0; i < points.length; i += 1) {
      for (let j = i + 1; j < points.length; j += 1) {
        const a = points[i];
        const b = points[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d = Math.hypot(dx, dy);
        if (d < 110) {
          ctx.strokeStyle = `rgba(210,255,0,${(1 - d / 110) * .12})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    if (!reduced) requestAnimationFrame(draw);
  };

  resize();
  addEventListener('resize', resize);
  draw();
})();

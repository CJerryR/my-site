(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.body.classList.add('loaded');

  addEventListener('wheel', event => {
    if (event.ctrlKey) event.preventDefault();
  }, { passive: false });
  ['gesturestart', 'gesturechange'].forEach(type => {
    addEventListener(type, event => event.preventDefault(), { passive: false });
  });

  if (!reduced && window.Lenis) {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    const raf = time => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', event => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) return;
        event.preventDefault();
        lenis.scrollTo(target);
      });
    });
  }

  const topbar = document.querySelector('.topbar');
  const onScroll = () => topbar?.classList.toggle('scrolled', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const overlay = document.getElementById('overlay');
  const openBtn = document.getElementById('menuOpen');
  const closeBtn = document.getElementById('menuClose');
  const mobileOpenBtn = document.getElementById('menuOpenMobile');
  const openBtns = [openBtn, mobileOpenBtn].filter(Boolean);
  if (overlay && openBtns.length) {
    const setMenu = open => {
      overlay.classList.toggle('open', open);
      openBtns.forEach(btn => btn.setAttribute('aria-expanded', String(open)));
      document.documentElement.style.overflow = open ? 'hidden' : '';
      (open ? closeBtn : openBtn)?.focus();
    };
    openBtns.forEach(btn => btn.addEventListener('click', () => setMenu(true)));
    closeBtn?.addEventListener('click', () => setMenu(false));
    overlay.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', event => {
      if (event.key === 'Escape' && overlay.classList.contains('open')) setMenu(false);
    });
  }

  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('inview');
      reveal.unobserve(entry.target);
    });
  }, { threshold: .16 });
  document.querySelectorAll('[data-io], .reveal').forEach(section => reveal.observe(section));

  document.querySelectorAll('.sig path').forEach(path => {
    const len = Math.ceil(path.getTotalLength()) + 2;
    path.style.setProperty('--len', len);
  });

  const countdown = document.querySelector('[data-deadline]');
  if (countdown) {
    const end = new Date(countdown.dataset.deadline).getTime();
    const segs = ['d', 'h', 'm', 's'].map(key => countdown.querySelector(`[data-${key}]`));
    const pad = value => String(value).padStart(2, '0');
    const tick = () => {
      let seconds = Math.max(0, end - Date.now()) / 1000;
      const days = Math.floor(seconds / 86400); seconds -= days * 86400;
      const hours = Math.floor(seconds / 3600); seconds -= hours * 3600;
      const minutes = Math.floor(seconds / 60);
      const secs = Math.floor(seconds - minutes * 60);
      [days, hours, minutes, secs].forEach((value, index) => {
        if (segs[index]) segs[index].textContent = pad(value);
      });
    };
    tick();
    setInterval(tick, 1000);
  }

  document.querySelectorAll('.yr-head').forEach(button => {
    button.addEventListener('click', () => {
      const block = button.closest('.yr-block');
      const open = !block.classList.contains('openy');
      block.classList.toggle('openy', open);
      button.setAttribute('aria-expanded', String(open));
    });
  });

  const screen = document.getElementById('exeScreen');
  const input = document.getElementById('exeInput');
  if (screen && input) {
    const files = {
      'about.txt': 'Chen Jiarui / EPEE / ICPC / NKU CS\nPublic draft. Private facts stay outside the repo until selected.',
      'now.txt': 'fencing footwork / graph + dp / personal site v0.2.0',
      'links.txt': 'github.com/CJerryR\npublic contact: pending',
      'privacy.txt': 'Do not publish source scans, phone numbers, private email, IDs, or raw personal material.'
    };
    const help = 'commands: <span class="v">help</span>  <span class="v">ls</span>  <span class="v">cat &lt;file&gt;</span>  <span class="v">whoami</span>  <span class="v">clear</span>';
    const esc = value => value.replace(/[&<>]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[char]));
    const print = (html = '') => {
      screen.innerHTML += `${html}\n`;
      screen.scrollTop = screen.scrollHeight;
    };
    print('<span class="v">cjerryr.exe</span> v0.2.0');
    print(help);
    const run = raw => {
      const cmd = raw.trim();
      print(`<span class="v">cjerryr@site</span>:~$ ${esc(cmd)}`);
      const [name, ...rest] = cmd.split(/\s+/);
      const arg = rest.join(' ');
      if (!name) return;
      if (name === 'help') print(help);
      else if (name === 'ls') print(Object.keys(files).join('   '));
      else if (name === 'cat') print(files[arg] ? esc(files[arg]) : `cat: ${esc(arg || '?')}: no such file`);
      else if (name === 'whoami') print('chen-jiarui / epee athlete / icpc competitor / life player');
      else if (name === 'clear') screen.innerHTML = '';
      else print(`command not found: ${esc(name)}; try help`);
    };
    input.addEventListener('keydown', event => {
      if (event.key !== 'Enter') return;
      run(input.value);
      input.value = '';
    });
  }
})();

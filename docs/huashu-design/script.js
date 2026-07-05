(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  body.classList.add('loaded');

  const progress = document.querySelector('.progress');
  const topbar = document.querySelector('.topbar');
  const onScroll = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    if (progress) progress.style.width = `${(scrollY / max) * 100}%`;
    topbar?.classList.toggle('scrolled', scrollY > 24);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.querySelectorAll('.sig path').forEach(path => {
    const len = Math.ceil(path.getTotalLength()) + 2;
    path.style.setProperty('--len', len);
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('inview');
      observer.unobserve(entry.target);
    });
  }, { threshold: .16 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  const overlay = document.getElementById('overlay');
  const openBtn = document.getElementById('menuOpen');
  const closeBtn = document.getElementById('menuClose');
  const setMenu = open => {
    if (!overlay || !openBtn) return;
    overlay.classList.toggle('open', open);
    openBtn.setAttribute('aria-expanded', String(open));
    document.documentElement.style.overflow = open ? 'hidden' : '';
    (open ? closeBtn : openBtn)?.focus();
  };
  openBtn?.addEventListener('click', () => setMenu(true));
  closeBtn?.addEventListener('click', () => setMenu(false));
  overlay?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', event => {
    if (event.key === 'Escape') setMenu(false);
  });

  const screen = document.getElementById('screen');
  const input = document.getElementById('terminalInput');
  if (screen && input) {
    const files = {
      'about.txt': 'Chen Jiarui / EPEE / ICPC / NKU CS\nA public personal site, not a commercial landing page.',
      'now.txt': 'identity: fencing\ncontest: ICPC\nsite: v0.2.0 huashu design stream',
      'works.txt': 'fencing-notes.md  icpc-archive.md  personal-site.md',
      'privacy.txt': 'private materials stay in materials/ and do not ship to GitHub Pages',
      'version.txt': 'site version: 0.2.0\nbranch: feature/v0.2.0-huashu-design'
    };
    const help = 'commands: <span class="v">help</span>  <span class="v">ls</span>  <span class="v">cat &lt;file&gt;</span>  <span class="v">whoami</span>  <span class="v">clear</span>';
    const esc = value => value.replace(/[&<>]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[char]));
    const print = (html = '') => {
      screen.innerHTML += `${html}\n`;
      screen.scrollTop = screen.scrollHeight;
    };
    print('<span class="v">cjerryr.exe</span> huashu v0.2.0');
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

  if (!reduced) {
    document.querySelectorAll('.work-card,.now-card,.note,.race-card,.mini-grid>div').forEach(card => {
      card.addEventListener('pointermove', event => {
        if (!matchMedia('(pointer:fine)').matches) return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = `translateY(-6px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }
})();

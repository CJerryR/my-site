(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  body.classList.add('loaded');

  const progress = document.querySelector('.progress');
  const topbar = document.querySelector('.topbar');
  const onScroll = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    if (progress) progress.style.width = `${(scrollY / max) * 100}%`;
    if (topbar) topbar.classList.toggle('scrolled', scrollY > 24);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.querySelectorAll('.sig path').forEach(path => {
    const len = Math.ceil(path.getTotalLength()) + 2;
    path.style.setProperty('--len', len);
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('inview');
      io.unobserve(entry.target);
    });
  }, { threshold: .16 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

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
  addEventListener('keydown', e => {
    if (e.key === 'Escape') setMenu(false);
  });

  const screen = document.getElementById('screen');
  const input = document.getElementById('terminalInput');
  if (screen && input) {
    const files = {
      'about.txt': "陈家锐 / NKU CS / Xi'an -> Tianjin\n写代码，也整理生活。当前任务：把个人站从好看推进到有个人档案感。",
      'now.txt': 'site v0.2.0 · huashu original enhance\nFocus: 原版增强、项目复盘、内容清单、跑步节奏。',
      'works.txt': 'course-tool.md  graphics-lab.md  acm-kit.md  personal-site.md',
      'offtrack.txt': "running / photography / sim racing / xi'an flavours",
      'version.txt': 'site version: 0.2.0\nbaseline: v0.1.0\nbranch: feature/v0.2.0-huashu-design'
    };
    const help = '命令: <span class="v">help</span>  <span class="v">ls</span>  <span class="v">cat &lt;file&gt;</span>  <span class="v">whoami</span>  <span class="v">clear</span>';
    const print = (html = '') => {
      screen.innerHTML += `${html}\n`;
      screen.scrollTop = screen.scrollHeight;
    };
    const esc = value => value.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    print('<span class="v">jiarui.exe</span> v0.2.0');
    print(help);
    const run = raw => {
      const cmd = raw.trim();
      print(`<span class="v">jiarui@nku</span>:~$ ${esc(cmd)}`);
      const [name, ...rest] = cmd.split(/\s+/);
      const arg = rest.join(' ');
      if (!name) return;
      if (name === 'help') print(help);
      else if (name === 'ls') print(Object.keys(files).join('   '));
      else if (name === 'cat') print(files[arg] ? esc(files[arg]) : `cat: ${esc(arg || '?')}: no such file`);
      else if (name === 'whoami') print('chen-jiarui · student creator · NKU CS · site v0.2.0');
      else if (name === 'clear') screen.innerHTML = '';
      else print(`command not found: ${esc(name)} · try help`);
    };
    input.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      run(input.value);
      input.value = '';
    });
  }

  if (!reduced) {
    document.querySelectorAll('.work-card,.now-card,.note').forEach(card => {
      card.addEventListener('pointermove', e => {
        if (!matchMedia('(pointer:fine)').matches) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - .5;
        const y = (e.clientY - rect.top) / rect.height - .5;
        card.style.transform = `translateY(-6px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }
})();

// ── THEME TOGGLE ──
  const savedTheme = localStorage.getItem('elyor-theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    document.getElementById('theme-icon').textContent = '🌙';
  }

  function toggleTheme() {
    const btn = document.getElementById('theme-toggle');
    const icon = document.getElementById('theme-icon');
    btn.classList.add('clicked');
    setTimeout(() => btn.classList.remove('clicked'), 500);

    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    icon.textContent = isLight ? '🌙' : '☀️';
    localStorage.setItem('elyor-theme', isLight ? 'light' : 'dark');
  }

  // ── CURSOR ──
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  const glow = document.getElementById('cursor-glow');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
    glow.style.left = mx + 'px';
    glow.style.top  = my + 'px';
  });

  function lerp(a, b, t) { return a + (b - a) * t; }

  function animateRing() {
    rx = lerp(rx, mx, 0.14);
    ry = lerp(ry, my, 0.14);
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .add-project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width = '56px';
      ring.style.height = '56px';
      ring.style.borderColor = 'rgba(0,212,255,0.8)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width = '36px';
      ring.style.height = '36px';
      ring.style.borderColor = 'rgba(0,212,255,0.5)';
    });
  });

  // ── TYPED TEXT ──
  const phrases = [
    'Frontend Developer',
    'HTML / CSS / JS',
    'Middle Level',
    'UI Craftsman',
  ];
  let pi = 0, ci = 0, del = false;
  const typed = document.getElementById('typed-text');

  function typeLoop() {
    const phrase = phrases[pi];
    if (!del) {
      typed.textContent = phrase.slice(0, ci + 1);
      ci++;
      if (ci === phrase.length) {
        del = true;
        setTimeout(typeLoop, 1800);
        return;
      }
    } else {
      typed.textContent = phrase.slice(0, ci - 1);
      ci--;
      if (ci === 0) {
        del = false;
        pi = (pi + 1) % phrases.length;
      }
    }
    setTimeout(typeLoop, del ? 50 : 80);
  }
  typeLoop();

  // ── REVEAL ON SCROLL ──
  const reveals = document.querySelectorAll('.reveal');
  const skillCards = document.querySelectorAll('.skill-card');

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => observer.observe(el));

  const skillObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });

  skillCards.forEach(c => skillObs.observe(c));

  // ── PARTICLES ──
  function spawnParticle() {
    const p = document.createElement('div');
    p.className = 'particle';
    const x = Math.random() * 100;
    const dur = 8 + Math.random() * 12;
    const dx = (Math.random() - 0.5) * 2;
    const size = Math.random() > 0.7 ? 3 : 2;
    const colors = ['var(--accent)', 'var(--accent2)', 'var(--accent3)'];
    p.style.cssText = `
      left:${x}vw; bottom:0;
      width:${size}px; height:${size}px;
      background:${colors[Math.floor(Math.random()*3)]};
      --dx:${dx};
      animation-duration:${dur}s;
      animation-delay:${Math.random()*dur}s;
    `;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), (dur + 5) * 1000);
  }

  for (let i = 0; i < 30; i++) spawnParticle();
  setInterval(spawnParticle, 2000);

  // ── PROJECTS ──
  let projects = JSON.parse(localStorage.getItem('elyor-projects') || '[]');

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    grid.innerHTML = '';

    if (projects.length === 0) {
      const empty = document.createElement('div');
      empty.style.cssText = `
        grid-column: 1 / -1;
        text-align: center;
        padding: 60px 20px;
        font-family: 'Fira Code', monospace;
        color: var(--text-muted);
        font-size: 0.9rem;
        line-height: 2;
        border: 1px dashed var(--border);
        border-radius: 8px;
      `;
      empty.innerHTML = `<div style="font-size:2rem;margin-bottom:12px">🚧</div>// hozircha boshqa saytlarim yo'q<br><span style="font-size:0.75rem;opacity:0.6">// tez orada yangilanadi...</span>`;
      grid.appendChild(empty);
      return;
    }

    projects.forEach((p, idx) => {
      const card = document.createElement('div');
      card.className = 'website-card reveal';
      card.innerHTML = `
        <div class="website-thumb">
          <span style="font-size:3rem;position:relative;z-index:1">${p.emoji || '🌐'}</span>
          <span class="website-thumb-label">HTML·CSS·JS</span>
        </div>
        <div class="website-body">
          <div class="website-name">${p.name}</div>
          <div class="website-desc">${p.desc}</div>
          <div class="website-tags">
            <span class="tag">HTML</span>
            <span class="tag">CSS</span>
            <span class="tag">JavaScript</span>
          </div>
          <div class="website-links">
            ${p.url ? `<a href="${p.url}" target="_blank" class="website-link">Live →</a>` : ''}
            ${p.github ? `<a href="${p.github}" target="_blank" class="website-link">GitHub</a>` : ''}
            <span class="website-link" style="cursor:pointer;color:#ef4444;border-color:#ef4444;" onclick="deleteProject(${idx})">O'chirish</span>
          </div>
        </div>
      `;
      grid.appendChild(card);
      setTimeout(() => card.classList.add('visible'), 50);
    });
  }

  function openModal() {
    document.getElementById('modal').classList.add('open');
  }

  function closeModal() {
    document.getElementById('modal').classList.remove('open');
    ['proj-name','proj-desc','proj-url','proj-github','proj-emoji'].forEach(id => {
      document.getElementById(id).value = '';
    });
  }

  function saveProject() {
    const name = document.getElementById('proj-name').value.trim();
    const desc = document.getElementById('proj-desc').value.trim();
    if (!name) return;
    projects.push({
      name,
      desc: desc || 'HTML, CSS va JS orqali yaratilgan loyiha',
      url: document.getElementById('proj-url').value.trim(),
      github: document.getElementById('proj-github').value.trim(),
      emoji: document.getElementById('proj-emoji').value.trim() || '🌐',
    });
    localStorage.setItem('elyor-projects', JSON.stringify(projects));
    closeModal();
    renderProjects();
  }

  function deleteProject(idx) {
    projects.splice(idx, 1);
    localStorage.setItem('elyor-projects', JSON.stringify(projects));
    renderProjects();
  }

  // close modal on overlay click
  document.getElementById('modal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });

  renderProjects();

  // ── FORM ──
  function submitForm(btn) {
    btn.textContent = '✓ Yuborildi!';
    btn.style.background = 'var(--accent3)';
    btn.style.color = '#050810';
    setTimeout(() => {
      btn.textContent = 'Xabar yuborish →';
      btn.style.background = '';
      btn.style.color = '';
    }, 3000);
  }
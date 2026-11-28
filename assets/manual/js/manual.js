document.addEventListener('DOMContentLoaded', async () => {
  const main = document.getElementById('manualMain');
  const drawerNav = document.getElementById('drawerNav');
  if (!main) return;

  // 1. Cargar el HTML del rol aprendiz
  try {
    // NOTA: Asegúrate de que esta ruta sea exacta a tu carpeta
    const response = await fetch('assets/manual/manual-aprendiz/aprendiz.html');
    if (!response.ok) throw new Error('No se encontró el archivo del manual');
    const html = await response.text();

    // Inyectarlo en el template
    const template = document.getElementById('manualData');
    template.innerHTML = html;
  } catch (error) {
    main.innerHTML = `<div class="card"><h2>Error</h2><p>No se pudo cargar el manual. Asegúrate de estar usando Live Server. ${error.message}</p></div>`;
    return;
  }

  // 2. Parsear los datos
  const roleEl = document.querySelector('#manualData manual-role');
  const cards = Object.fromEntries([...roleEl.querySelectorAll('manual-card')].map(c => [c.getAttribute('key'), c]));
  const screens = Object.fromEntries([...roleEl.querySelectorAll('manual-screen')].map(s => [s.getAttribute('key'), s]));
  const flows = Object.fromEntries([...roleEl.querySelectorAll('manual-flow')].map(f => [f.getAttribute('key'), f]));
  const topics = [...roleEl.querySelectorAll('manual-topic')];

  // 3. Construir el menú lateral
  topics.forEach(t => {
    const btn = document.createElement('button');
    btn.className = 'drawer-item';
    btn.textContent = t.getAttribute('nav');
    btn.dataset.topic = t.getAttribute('id');
    btn.onclick = () => showTopic(t.getAttribute('id'));
    drawerNav.appendChild(btn);
  });

  // 4. Mostrar un tema
  function showTopic(id) {
    const topic = topics.find(t => t.getAttribute('id') === id);
    if (!topic) return;

    main.innerHTML = '';
    const section = document.createElement('section');
    section.className = 'topic active';

    // Tarjetas
    (topic.getAttribute('cards') || '').split(',').filter(Boolean).forEach(key => {
      if (cards[key]) section.appendChild(renderCard(cards[key]));
    });

    // Flujos
    (topic.getAttribute('flows') || '').split(',').filter(Boolean).forEach(key => {
      if (flows[key]) section.appendChild(renderFlow(flows[key]));
    });

    // Botón siguiente
    const next = topic.getAttribute('next-go');
    if (next) {
      const nav = document.createElement('div');
      nav.className = 'next-topic';
      const btn = document.createElement('button');
      btn.className = 'btn primary';
      btn.textContent = topic.getAttribute('next-text') || 'Siguiente';
      btn.onclick = () => showTopic(next);
      nav.appendChild(btn);
      section.appendChild(nav);
    }

    main.appendChild(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Marcar menú activo y cerrar en móvil
    drawerNav.querySelectorAll('.drawer-item').forEach(b => 
      b.classList.toggle('active', b.dataset.topic === id)
    );
    if (window.innerWidth < 768) {
      document.getElementById('drawer').classList.remove('open');
      document.getElementById('overlay').classList.remove('show');
    }

    // 🔥 CLAVE: Posicionar los puntos después de pintar
    requestAnimationFrame(() => {
      document.querySelectorAll('.visual-stage').forEach(window.positionDots);
    });
  }

  // 5. Renderizar una Tarjeta
  function renderCard(cardEl) {
    const el = document.createElement('article');
    el.className = 'card';
    el.innerHTML = `<h2>${cardEl.getAttribute('title')}</h2>`;
    
    [...cardEl.children].forEach(child => el.appendChild(child.cloneNode(true)));

    // Si la tarjeta tiene una pantalla vinculada, la montamos
    const screensAttr = cardEl.getAttribute('screens') || '';
    screensAttr.split(',').filter(Boolean).forEach(key => {
      if (screens[key]) el.appendChild(renderScreen(screens[key]));
    });
    return el;
  }

  // 6. Renderizar una Pantalla (Mockup)
  function renderScreen(screenEl) {
    const wrap = document.createElement('div');
    wrap.className = 'visual-stage';
    
    // Clonar el mockup
    const markup = screenEl.querySelector('manual-markup');
    if (markup) {
      while (markup.firstChild) wrap.appendChild(markup.firstChild);
    }

    // Clonar los puntos
    const dots = screenEl.querySelectorAll('manual-dot');
    dots.forEach(d => wrap.appendChild(d.cloneNode(true)));

    return wrap;
  }

  // 7. Renderizar un Flujo
  function renderFlow(flowEl) {
    const el = document.createElement('article');
    el.className = 'card flow';
    el.innerHTML = `<h3>${flowEl.getAttribute('title')}</h3><p>${flowEl.getAttribute('desc')}</p>`;
    
    const grid = document.createElement('div');
    grid.className = 'flow-grid';
    const panel = document.createElement('div');
    panel.className = 'step-panel';

    const steps = [...flowEl.querySelectorAll('manual-step')];
    let i = 0;

    const counter = document.createElement('span'); counter.className = 'step-counter';
    const text = document.createElement('p'); text.className = 'step-text';
    const note = document.createElement('p'); note.className = 'step-note';

    function paint() {
      const s = steps[i];
      counter.textContent = `Paso ${i+1} de ${steps.length}`;
      text.textContent = s.textContent.trim();
      note.textContent = s.getAttribute('note') || '';
      prevBtn.disabled = i === 0;
      nextBtn.disabled = i === steps.length - 1;
    }

    const controls = document.createElement('div'); controls.className = 'controls';
    const prevBtn = document.createElement('button'); prevBtn.className = 'btn secondary'; prevBtn.textContent = '← Anterior';
    const nextBtn = document.createElement('button'); nextBtn.className = 'btn primary'; nextBtn.textContent = 'Siguiente →';
    
    prevBtn.onclick = () => { if (i > 0) { i--; paint(); } };
    nextBtn.onclick = () => { if (i < steps.length-1) { i++; paint(); } };
    controls.append(prevBtn, nextBtn);

    panel.append(counter, text, note, controls);
    grid.appendChild(panel);
    el.appendChild(grid);
    paint();
    return el;
  }

  // 8. Controles del menú móvil
  document.getElementById('menuBtn')?.addEventListener('click', () => {
    document.getElementById('drawer').classList.add('open');
    document.getElementById('overlay').classList.add('show');
  });
  document.getElementById('closeMenu')?.addEventListener('click', closeDrawer);
  document.getElementById('overlay')?.addEventListener('click', closeDrawer);
  function closeDrawer() {
    document.getElementById('drawer').classList.remove('open');
    document.getElementById('overlay').classList.remove('show');
  }

  document.getElementById('homeBtn')?.addEventListener('click', () => {
    // Aquí cambia la URL a la que quieras que vuelva
    window.location.href = '/aprendiz/home'; 
  });

  // 9. Iniciar mostrando el primer tema
  if (topics.length > 0) showTopic(topics[0].getAttribute('id'));
});
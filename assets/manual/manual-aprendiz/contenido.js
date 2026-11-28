export const manualAprendizHTML = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <style>
    /* =========================================
       SISTEMA DE DISEÑO PREMIUM
    ========================================= */
    :root {
      --primary: #39A900;
      --primary-dark: #278A24;
      --primary-light: #EAF5E7;
      --ink: #1D2B22;
      --text: #344238;
      --muted: #758176;
      --bg: #F3F6F1;
      --surface: #FFFFFF;
      --line: #E4EAE1;
      --radius: 20px;
      --shadow: 0 8px 24px rgba(28, 57, 29, 0.08);
    }

    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
    body {
      margin: 0; padding: 0;
      background: var(--bg);
      color: var(--ink);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      line-height: 1.6;
      font-size: 15px;
    }

    main { padding: 16px 14px 100px; max-width: 500px; margin: 0 auto; }

    /* Pestañas de Navegación */
    .nav-tabs {
      position: sticky; top: 0; z-index: 50;
      display: flex; gap: 8px; overflow-x: auto;
      padding: 12px 14px; margin: 0 -14px 16px;
      background: rgba(243, 246, 241, 0.95);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--line);
      scrollbar-width: none;
    }
    .nav-tabs::-webkit-scrollbar { display: none; }
    .nav-tab {
      padding: 8px 16px; border-radius: 999px;
      background: var(--surface); color: var(--muted);
      font-size: 0.8rem; font-weight: 700;
      white-space: nowrap; border: 1px solid var(--line);
      transition: all 0.2s ease;
    }
    .nav-tab.active {
      background: var(--primary); color: #fff; border-color: var(--primary);
      box-shadow: 0 4px 12px rgba(57, 169, 0, 0.25);
    }

    /* Secciones */
    .section { display: none; animation: fadeIn 0.4s ease; }
    .section.active { display: block; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

    /* Tarjetas de Texto */
    .card {
      position: relative; margin: 0 0 20px; padding: 24px 20px;
      border: 1px solid var(--line); border-radius: var(--radius);
      background: var(--surface); box-shadow: var(--shadow); overflow: hidden;
    }
    .card::before {
      content: ""; position: absolute; top: 0; left: 0; width: 100%; height: 4px;
      background: linear-gradient(90deg, var(--primary), #B9D98C, transparent);
    }
    .card h2 { margin: 0 0 12px; color: var(--primary-dark); font-size: 1.3rem; font-weight: 800; }
    .card h3 { margin: 20px 0 10px; color: var(--ink); font-size: 1.1rem; font-weight: 700; }
    .card p { color: #5F6D60; font-size: 0.9rem; margin-bottom: 12px; }
    .card ul, .card ol { padding-left: 20px; color: #526052; font-size: 0.9rem; margin-bottom: 16px; }
    .card li { margin-bottom: 8px; }

    /* Cajas de Información */
    .info-box { padding: 14px; border-radius: 12px; margin: 14px 0; font-size: 0.85rem; }
    .info-box.ok { background: #EFF8EB; color: #2D6D2B; border: 1px solid #D5E9CE; }
    .info-box.warn { background: #FFF4EA; color: #92521F; border: 1px solid #F0D8C4; }
    .info-box.note { background: #FFF8E8; color: #74551F; border: 1px solid #E7DDBB; }

    /* Tablas */
    .table-wrap { overflow-x: auto; margin: 16px 0; border-radius: 12px; border: 1px solid var(--line); }
    table { width: 100%; border-collapse: collapse; font-size: 0.8rem; background: #fff; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid var(--line); }
    th { background: #EDF6E9; color: var(--primary-dark); font-weight: 700; }
    td { color: var(--text); }

    /* Acordeones (Details) */
    details { margin: 12px 0; padding: 14px; border: 1px solid var(--line); border-radius: 12px; background: #FAFCF9; }
    summary { font-weight: 700; color: var(--ink); cursor: pointer; outline: none; }
    details > *:not(summary) { margin-top: 12px; }

    /* =========================================
       MOCKUPS (Simulación de Interfaz)
    ========================================= */
    .visual-stage { position: relative; width: 100%; max-width: 320px; margin: 24px auto; }
    .mockup-phone {
      position: relative; border: 8px solid #1E2621; border-radius: 35px;
      background: #fff; overflow: hidden;
      box-shadow: 0 15px 35px rgba(20, 39, 22, 0.15), inset 0 0 0 1px rgba(255,255,255,0.1);
    }
    .mockup-topbar {
      display: flex; justify-content: space-between; align-items: center;
      padding: 12px 16px; background: linear-gradient(135deg, var(--primary-dark), #155D25);
      color: #fff; font-size: 0.8rem; font-weight: 700;
    }
    .mockup-body { padding: 20px 18px 24px; min-height: 300px; }
    .mockup-body h4 { margin: 0 0 6px; font-size: 1.1rem; font-weight: 800; color: var(--ink); line-height: 1.3; }
    .mockup-body > p { margin: 0 0 16px; color: var(--muted); font-size: 0.8rem; }
    
    .mockup-input {
      margin: 10px 0; padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px;
      color: var(--text); font-size: 0.8rem; background: #FBFCFA;
    }
    .mockup-btn {
      display: block; width: 100%; margin-top: 12px; padding: 14px; border: 0; border-radius: 14px; color: #fff;
      background: linear-gradient(135deg, var(--primary), var(--primary-dark));
      font-size: 0.85rem; font-weight: 800; text-align: center; box-shadow: 0 6px 16px rgba(57, 169, 0, 0.25);
    }
    .mockup-btn.ghost { color: var(--primary-dark); background: #fff; border: 2px solid var(--line); box-shadow: none; }
    .mockup-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 4px; font-size: 0.8rem; color: var(--text); border-bottom: 1px solid var(--line); }
    .mockup-row:last-child { border-bottom: 0; }
    .mockup-card { margin: 14px 0; padding: 16px; border: 1px solid var(--line); border-radius: 16px; background: #FBFCFA; }
    .mockup-card b { display: block; margin-bottom: 8px; color: var(--primary-dark); font-size: 0.85rem; }
    .mockup-pill { display: inline-block; padding: 4px 10px; border-radius: 999px; background: var(--primary-light); color: var(--primary-dark); font-size: 0.65rem; font-weight: 800; }
    .mockup-pill.orange { background: #FFF5E5; color: #A66A19; }
    .mockup-tabs { display: flex; border-top: 1px solid var(--line); background: #fff; }
    .mockup-tabs span { flex: 1; padding: 14px 4px; text-align: center; font-size: 0.65rem; font-weight: 700; color: var(--muted); }
    .mockup-tabs span.on { color: var(--primary); box-shadow: inset 0 -3px 0 var(--primary); }
    
    /* Flujos paso a paso (UI) */
    .flow-box { border: 1px solid var(--line); border-radius: 16px; padding: 16px; background: #FAFCF9; margin-bottom: 16px; }
    .flow-step { display: flex; gap: 12px; margin-bottom: 12px; font-size: 0.85rem; }
    .flow-step:last-child { margin-bottom: 0; }
    .flow-num { flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%; background: var(--primary); color: #fff; display: grid; place-items: center; font-weight: 800; font-size: 0.75rem; }

    /* =========================================
       PUNTOS INTERACTIVOS
    ========================================= */
    manual-dot.dot {
      position: absolute; display: grid; place-items: center; width: 34px; height: 34px; padding: 0;
      border: 3px solid #fff; border-radius: 50%; color: #fff; background: #FF4747;
      font-size: 0.9rem; font-weight: 900; transform: translate(-50%, -50%);
      box-shadow: 0 0 0 5px rgba(255, 71, 71, 0.2), 0 4px 10px rgba(0,0,0,0.2); z-index: 10;
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0% { box-shadow: 0 0 0 0 rgba(255, 71, 71, 0.4); }
      70% { box-shadow: 0 0 0 10px rgba(255, 71, 71, 0); }
      100% { box-shadow: 0 0 0 0 rgba(255, 71, 71, 0); }
    }
    .manual-dot-tip {
      position: fixed; z-index: 9999; max-width: 260px; padding: 12px 16px;
      border-radius: 14px; background: #1D2B22; color: #fff;
      font-size: 0.8rem; font-weight: 500; line-height: 1.5;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      pointer-events: none; opacity: 0; transform: translateY(6px);
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    .manual-dot-tip.show { opacity: 1; transform: translateY(0); }
    .manual-dot-tip::after {
      content: ""; position: absolute; bottom: -6px; left: 50%;
      transform: translateX(-50%) rotate(45deg); width: 12px; height: 12px;
      background: #1D2B22; border-radius: 2px;
    }
  </style>
</head>
<body>

  <main>
    <nav class="nav-tabs" id="navTabs">
      <div class="nav-tab active" data-target="sec-inicio">🏠 Inicio</div>
      <div class="nav-tab" data-target="sec-acceso">🔑 Acceso</div>
      <div class="nav-tab" data-target="sec-rol">🎓 Rol</div>
      <div class="nav-tab" data-target="sec-elementos">📦 Mis elementos</div>
      <div class="nav-tab" data-target="sec-reportes">⚠️ Reportes</div>
      <div class="nav-tab" data-target="sec-cuenta">👤 Mi cuenta</div>
      <div class="nav-tab" data-target="sec-ayuda">🆘 Ayuda</div>
    </nav>

    <!-- ========================================== -->
    <!-- 1. INICIO -->
    <!-- ========================================== -->
    <div id="sec-inicio" class="section active">
      <article class="card">
        <h2>Bienvenido</h2>
        <p>Esta guía explica <b>solo lo que ve y hace el Aprendiz</b> en StockMind. No aparecen pantallas de Administrador, Instructor ni Cuentadante.</p>
        <div class="info-box ok">
          <b>Cómo usarla:</b> navega con las pestañas de arriba, lee los pasos y toca los <b>puntos rojos</b> para saber para qué sirve cada botón.
        </div>
      </article>
      
      <article class="card">
        <h2>Primeros pasos</h2>
        <ol>
          <li>Abre la app y toca <b>Iniciar sesión</b>.</li>
          <li>Entra con la cuenta <b>Aprendiz</b> o con tu correo aprobado.</li>
          <li>En el Inicio toca <b>Mis elementos</b> para ver tus asignaciones.</li>
        </ol>
      </article>

      <article class="card">
        <h2>Glosario rápido</h2>
        <details>
          <summary>Ver términos de StockMind</summary>
          <div class="table-wrap">
            <table>
              <tr><th>Término</th><th>Qué significa</th></tr>
              <tr><td>Elemento</td><td>Objeto registrado con código de inventario, estado y condición.</td></tr>
              <tr><td>Asignación</td><td>Entrega de un elemento a un aprendiz.</td></tr>
              <tr><td>Mis elementos</td><td>Asignaciones donde aparece el aprendiz en sesión.</td></tr>
              <tr><td>Novedad / reporte</td><td>Daño, pérdida, falla u otro aviso sobre un elemento.</td></tr>
              <tr><td>Rol</td><td>El aprendiz siempre es <b>aprendiz</b>; puede estar aprobado o pendiente.</td></tr>
            </table>
          </div>
        </details>
      </article>
    </div>

    <!-- ========================================== -->
    <!-- 2. ACCESO -->
    <!-- ========================================== -->
    <div id="sec-acceso" class="section">
      <article class="card">
        <h2>Pantalla de Bienvenida</h2>
        <p>Muestra “Tu inventario SENA bajo control.” y ofrece <b>Iniciar sesión</b> y <b>Crear cuenta</b>.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body" style="text-align:center; padding-top:40px;">
              <h4>Tu inventario SENA<br>bajo control.</h4>
              <p>Controla, registra y reporta desde un solo lugar.</p>
              <button class="mockup-btn" id="b-login">Iniciar sesión</button>
              <button class="mockup-btn ghost" id="b-registro" style="margin-top:10px;">Crear cuenta</button>
              <p style="margin-top:20px; font-size:0.65rem; color:#999;">Plataforma segura del SENA · Popayán</p>
            </div>
          </div>
          <manual-dot anchor="b-login" tip="Entrar con tu correo y contraseña."></manual-dot>
          <manual-dot anchor="b-registro" tip="Pedir un rol. Queda pendiente de aprobación."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Iniciar sesión</h2>
        <p>Correo y contraseña. Cuenta <b>aprendiz@stockmind.test</b> / <b>Aprendiz123!</b>.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>¡Qué bueno tenerte de vuelta!</h4>
              <p>Inicia sesión para continuar.</p>
              <div class="mockup-input" id="l-correo">aprendiz@stockmind.test</div>
              <div class="mockup-input" id="l-pass">••••••••</div>
              <div class="mockup-row" id="l-cuentas"><span>Cuentas de prueba</span><span class="mockup-pill">Aprendiz</span></div>
              <button class="mockup-btn" id="l-btn">Iniciar sesión</button>
            </div>
          </div>
          <manual-dot anchor="l-correo" tip="Aquí escribes tu correo: aprendiz@stockmind.test"></manual-dot>
          <manual-dot anchor="l-pass" tip="Escribe tu contraseña: Aprendiz123!"></manual-dot>
          <manual-dot anchor="l-cuentas" tip="Toca aquí para cargar los datos de prueba."></manual-dot>
          <manual-dot anchor="l-btn" tip="Entra al portal del aprendiz."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Crear cuenta y Aprobación</h2>
        <p>Después de registrarte queda el rol <span class="mockup-pill orange">Pendiente</span>. Un administrador debe aprobarlo.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Esperando aprobación</h4>
              <p>Estás en proceso de autenticación. Un administrador te otorgará los permisos.</p>
              <div class="mockup-card" id="p-badge">
                <b>Roles solicitados</b>
                <div class="mockup-row"><span>aprendiz</span><span class="mockup-pill orange">Pendiente</span></div>
              </div>
              <button class="mockup-btn" id="p-btn">Ya fui aprobado, actualizar</button>
              <button class="mockup-btn ghost" style="margin-top:10px;">Cerrar sesión</button>
            </div>
          </div>
          <manual-dot anchor="p-badge" tip="Pendiente significa que el administrador no te ha aprobado."></manual-dot>
          <manual-dot anchor="p-btn" tip="Toca aquí cuando ya te hayan dado permisos."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Flujo: Iniciar sesión</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Toca “Iniciar sesión” en la pantalla de bienvenida.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Escribe tu correo y contraseña (o carga la cuenta de prueba).</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Toca “Iniciar sesión”. Si estás aprobado, entrarás al portal.</div></div>
        </div>
      </article>

      <article class="card">
        <h2>Flujo: Cuenta pendiente</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Después de registrarte verás “Esperando aprobación”.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>El badge “Pendiente” indica que el administrador aún no aprueba.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Cuando te aprueben, toca “Ya fui aprobado, actualizar”.</div></div>
        </div>
      </article>
    </div>

    <!-- ========================================== -->
    <!-- 3. ROL -->
    <!-- ========================================== -->
    <div id="sec-rol" class="section">
      <article class="card">
        <h2>Qué puede hacer el Aprendiz</h2>
        <ul>
          <li>Entrar a <b>/aprendiz/home</b> y ver su resumen.</li>
          <li>Consultar <b>Mis elementos</b> y el detalle de cada asignación.</li>
          <li>Reportar una novedad con foto de evidencia.</li>
          <li>Revisar sus reportes y su estado.</li>
          <li>Ver notificaciones y marcarlas como leídas.</li>
          <li>Ver y editar su perfil, y cerrar sesión.</li>
        </ul>
      </article>

      <article class="card">
        <h2>Qué NO puede hacer</h2>
        <ul>
          <li>No ve inventario general, usuarios, sedes, centros, ambientes, almacenes, categorías, fichas, movimientos, préstamos ni traslados.</li>
          <li>No crea elementos ni asigna elementos.</li>
          <li>No cambia el estado de los reportes.</li>
          <li>No entra a portales de otros roles.</li>
        </ul>
        <div class="info-box note">
          <b>ID del aprendiz:</b> en el detalle de asignación NO se escribe ningún ID. Si un instructor te pide un ID, usa el ID de aprendiz del sistema, no tu documento.
        </div>
      </article>
    </div>

    <!-- ========================================== -->
    <!-- 4. MIS ELEMENTOS -->
    <!-- ========================================== -->
    <div id="sec-elementos" class="section">
      <article class="card">
        <h2>Inicio del Aprendiz</h2>
        <p>Saluda “Hola, {nombre}”, muestra <span class="mockup-pill">Portal aprendiz</span> y el resumen de <b>Elementos asignados</b> y <b>Reportes abiertos</b>.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Hola, Aprendiz</h4>
              <span class="mockup-pill">Portal aprendiz</span>
              <div class="mockup-card" id="h-resumen">
                <b>Tu resumen</b>
                <div class="mockup-row"><span>Elementos asignados</span><b>2</b></div>
                <div class="mockup-row"><span>Reportes abiertos</span><b>0</b></div>
              </div>
              <button class="mockup-btn" id="h-elementos">Mis elementos</button>
              <button class="mockup-btn ghost" style="margin-top:10px;">Reportar una novedad</button>
            </div>
            <div class="mockup-tabs"><span class="on">Inicio</span><span>Elementos</span><span>Reportes</span></div>
          </div>
          <manual-dot anchor="h-resumen" tip="El resumen solo informa tus cantidades."></manual-dot>
          <manual-dot anchor="h-elementos" tip="Abre la lista completa de tus asignaciones."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Lista de Mis Elementos</h2>
        <p>Buscar y abrir una asignación.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Mis elementos</h4>
              <div class="mockup-input" id="e-buscar">Buscar mis elementos...</div>
              <div class="mockup-row" id="e-filtros" style="gap:8px;">
                <span class="mockup-pill">Todos</span>
                <span class="mockup-pill" style="background:#eee; color:#999;">Asignado</span>
              </div>
              <div class="mockup-card" id="e-tarjeta">
                <b>Elemento asignado</b>
                <p style="margin:0; font-size:0.75rem;">Código de inventario · <span class="mockup-pill">asignado</span></p>
              </div>
            </div>
            <div class="mockup-tabs"><span>Inicio</span><span class="on">Elementos</span><span>Reportes</span></div>
          </div>
          <manual-dot anchor="e-buscar" tip="Filtra tus elementos por nombre o código."></manual-dot>
          <manual-dot anchor="e-filtros" tip="Muestra todos, asignados o devueltos."></manual-dot>
          <manual-dot anchor="e-tarjeta" tip="Toca la tarjeta para abrir el detalle."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Detalle de asignación</h2>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Detalle de asignación</h4>
              <p>Elemento asignado · código</p>
              <span class="mockup-pill">asignado</span>
              <div class="mockup-card">
                <div class="mockup-row" id="d-aprendiz"><span>Aprendiz</span><b>Aprendiz</b></div>
                <div class="mockup-row" id="d-instructor"><span>Instructor</span><b>Instructor</b></div>
                <div class="mockup-row" id="d-fecha"><span>Fecha de asignación</span><b>2026-11-01</b></div>
                <div class="mockup-row"><span>Devolución esperada</span><b>2026-12-01</b></div>
              </div>
              <button class="mockup-btn" id="d-btn">Reportar una novedad</button>
            </div>
          </div>
          <manual-dot anchor="d-aprendiz" tip="Aquí solo se muestra el aprendiz. NO se escribe ningún ID."></manual-dot>
          <manual-dot anchor="d-instructor" tip="Muestra el instructor responsable."></manual-dot>
          <manual-dot anchor="d-fecha" tip="Muestra la fecha de asignación y devolución."></manual-dot>
          <manual-dot anchor="d-btn" tip="Abre el formulario con los datos ya llenos."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Flujo: Ver Mis elementos</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Toca “Mis elementos” desde el Inicio o la barra inferior.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Escribe en “Buscar mis elementos” si quieres filtrar.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Usa los filtros por estado si lo necesitas.</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Toca la tarjeta del elemento para abrir su detalle.</div></div>
        </div>
      </article>

      <article class="card">
        <h2>Flujo: Detalle de asignación</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Revisa elemento, código y badge de estado.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Mira los datos del Aprendiz y del Instructor (NO se escribe ningún ID).</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Revisa la fecha de asignación y devolución esperada.</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Toca “Reportar una novedad” (abre con datos preseleccionados).</div></div>
        </div>
      </article>
    </div>

    <!-- ========================================== -->
    <!-- 5. REPORTES -->
    <!-- ========================================== -->
    <div id="sec-reportes" class="section">
      <article class="card">
        <h2>Reportes y novedades</h2>
        <p>Muestra “Novedades que has reportado sobre los elementos”, buscador, filtros y botón <b>Nuevo reporte</b>. Si está vacío dice <b>Sin reportes</b>.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Reportes</h4>
              <div class="mockup-input" id="r-buscar">Buscar reportes...</div>
              <button class="mockup-btn" id="r-nuevo">+ Nuevo reporte</button>
              <div class="mockup-card" id="r-tarjeta" style="margin-top:14px;">
                <span class="mockup-pill orange">pendiente</span>
                <p style="margin:6px 0 0; font-size:0.75rem; font-weight:700;">Falla reportada · 2026-11-20</p>
              </div>
            </div>
            <div class="mockup-tabs"><span>Inicio</span><span>Elementos</span><span class="on">Reportes</span></div>
          </div>
          <manual-dot anchor="r-buscar" tip="Filtra tus reportes."></manual-dot>
          <manual-dot anchor="r-nuevo" tip="Abre el formulario para reportar una novedad."></manual-dot>
          <manual-dot anchor="r-tarjeta" tip="Toca la tarjeta para ver el detalle y su estado."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Formulario de Reporte</h2>
        <p>Informa daños, fallas o pérdidas.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Reportar novedad</h4>
              <div class="mockup-input" id="f-id">ID del aprendiz · preseleccionado</div>
              <div class="mockup-input" id="f-elementos">Elementos · ¿Qué elementos presentan la novedad?</div>
              <div class="mockup-input" id="f-tipo">Tipo de novedad · daño / perdida / falla / otro</div>
              <div class="mockup-input" id="f-desc">Descripción · ¿Qué pasó?</div>
              <button class="mockup-btn ghost" id="f-foto" style="margin:10px 0;">Foto de evidencia</button>
              <button class="mockup-btn" id="f-enviar">Enviar reporte</button>
            </div>
          </div>
          <manual-dot anchor="f-id" tip="Si vienes del detalle, el ID y elemento ya vienen llenos."></manual-dot>
          <manual-dot anchor="f-elementos" tip="Selecciona los elementos implicados."></manual-dot>
          <manual-dot anchor="f-tipo" tip="Elige daño, perdida, falla u otro."></manual-dot>
          <manual-dot anchor="f-desc" tip="Explica qué pasó y desde cuándo."></manual-dot>
          <manual-dot anchor="f-foto" tip="La foto es obligatoria: “Debes adjuntar una foto como prueba”."></manual-dot>
          <manual-dot anchor="f-enviar" tip="Confirma con “Reporte enviado”."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Notificaciones</h2>
        <p>Derivadas de devoluciones vencidas. Permite <b>Marcar todas como leídas</b>.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Notificaciones</h4>
              <p id="n-contador">Tienes 2 sin leer</p>
              <button class="mockup-btn ghost" id="n-leidas" style="margin-bottom:14px;">Marcar todas como leídas</button>
              <div class="mockup-card" id="n-aviso">
                <b>Devolución de asignación vencida</b>
                <p style="margin:0; font-size:0.75rem;">Detalle · límite 2026-11-20</p>
              </div>
            </div>
          </div>
          <manual-dot anchor="n-contador" tip="Indica cuántas notificaciones tienes sin leer."></manual-dot>
          <manual-dot anchor="n-leidas" tip="Marca todas como leídas y baja el contador."></manual-dot>
          <manual-dot anchor="n-aviso" tip="Toca el aviso para ver el detalle."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Flujo: Reportar novedad</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Revisa el ID del aprendiz y el elemento preseleccionados.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Elige el tipo: daño, perdida, falla u otro.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Adjunta la foto de evidencia (obligatoria).</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Toca “Enviar reporte” y espera la confirmación.</div></div>
        </div>
      </article>
    </div>

    <!-- ========================================== -->
    <!-- 6. MI CUENTA -->
    <!-- ========================================== -->
    <div id="sec-cuenta" class="section">
      <article class="card">
        <h2>Mi perfil</h2>
        <p>Muestra avatar, nombre, correo, badge <span class="mockup-pill">Aprendiz</span>, “Mis roles” con <span class="mockup-pill">Aprobado</span> y <b>Editar perfil</b>.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Mi perfil</h4>
              <div class="mockup-card" id="c-datos">
                <b>Aprendiz</b>
                <p style="margin:0; font-size:0.75rem; color:#758176;">aprendiz@stockmind.test</p>
                <span class="mockup-pill" style="margin-top:8px;">Aprobado</span>
              </div>
              <button class="mockup-btn" id="c-editar">Editar perfil</button>
              <button class="mockup-btn ghost" id="c-salir" style="margin-top:10px;">Cerrar sesión</button>
            </div>
          </div>
          <manual-dot anchor="c-datos" tip="Muestra tu nombre, correo y badge Aprendiz."></manual-dot>
          <manual-dot anchor="c-editar" tip="Permite cambiar nombre, correo y teléfono."></manual-dot>
          <manual-dot anchor="c-salir" tip="Cerrar sesión pide confirmación."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Menú lateral</h2>
        <p>Se abre con el botón ☰. Contiene <b>Mi perfil</b>, <b>Notificaciones</b>, <b>Manual de usuario</b>, <b>Acerca de StockMind</b> y <b>Cerrar sesión</b>.</p>
        <div class="info-box note">
          <b>Editar perfil:</b> pide Nombre completo, Correo electrónico y Teléfono (opcional). Confirma con “Perfil actualizado correctamente”.
        </div>
      </article>

      <article class="card">
        <h2>Cerrar sesión</h2>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body" style="text-align:center; padding-top:40px;">
              <h4>¿Cerrar sesión?</h4>
              <p>Tendrás que ingresar de nuevo con tu correo y contraseña.</p>
              <button class="mockup-btn" id="s-confirmar" style="margin-top:20px;">Sí, cerrar sesión</button>
              <button class="mockup-btn ghost" id="s-cancelar" style="margin-top:10px;">Cancelar</button>
            </div>
          </div>
          <manual-dot anchor="s-confirmar" tip="Confirma para limpiar tus datos y volver al inicio."></manual-dot>
          <manual-dot anchor="s-cancelar" tip="Cancela y te quedas en la pantalla anterior."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Flujo: Perfil y cerrar sesión</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Toca “Mi perfil” en el menú lateral ☰.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Revisa nombre, correo, badge y roles aprobados.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Toca “Editar perfil” para cambiar datos.</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Toca “Cerrar sesión” y confirma con “Sí, cerrar sesión”.</div></div>
        </div>
      </article>
    </div>

    <!-- ========================================== -->
    <!-- 7. AYUDA -->
    <!-- ========================================== -->
    <div id="sec-ayuda" class="section">
      <article class="card">
        <h2>Errores comunes</h2>
        <div class="table-wrap">
          <table>
            <tr><th>Situación</th><th>Mensaje real</th><th>Qué hacer</th></tr>
            <tr><td>Correo inválido</td><td>Ingresa un correo válido</td><td>Revisar el correo.</td></tr>
            <tr><td>Correo vacío</td><td>El correo es obligatorio</td><td>Escribir el correo.</td></tr>
            <tr><td>Contraseña vacía</td><td>La contraseña es obligatoria</td><td>Escribir la contraseña.</td></tr>
            <tr><td>Credenciales incorrectas</td><td>No fue posible iniciar sesión.</td><td>Verificar datos o cargar la fila “Aprendiz”.</td></tr>
            <tr><td>Sin elementos</td><td>Aún no tienes elementos asignados</td><td>Es normal si aún no hay asignaciones.</td></tr>
            <tr><td>Reporte sin foto</td><td>Debes adjuntar una foto como prueba</td><td>Tomar foto o elegir una imagen.</td></tr>
            <tr><td>Permiso de cámara</td><td>Debes permitir el acceso a la cámara.</td><td>Habilitar permiso en el celular.</td></tr>
            <tr><td>Sin notificaciones</td><td>Sin notificaciones</td><td>No hay avisos por ahora.</td></tr>
          </table>
        </div>
      </article>

      <article class="card">
        <h2>Buenas prácticas</h2>
        <ul>
          <li>No compartas tu contraseña.</li>
          <li>Cierra sesión cuando termines.</li>
          <li>Adjunta siempre foto como evidencia en una novedad.</li>
          <li>No cambies datos de otros roles ni intentes entrar a otros portales.</li>
        </ul>
      </article>

      <article class="card">
        <h2>Soporte</h2>
        <p>No hay correo, teléfono ni formulario de contacto configurado en la app.</p>
        <ul>
          <li>El contacto real es el <b>administrador del sistema / centro de formación</b>.</li>
          <li>Para contraseña, pide apoyo al administrador.</li>
          <li>Identidad visible: <b>SENA · Regional Cauca</b> y “Plataforma segura del SENA · Popayán”.</li>
        </ul>
        <div class="info-box info">
          Versión <b>1.0.0</b>. Regional: <b>Cauca · Popayán</b>.
        </div>
      </article>
    </div>

  </main>

  <script>
    // 1. Manejo de Pestañas
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(tab.dataset.target).classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        setTimeout(positionDots, 100);
      });
    });

    // 2. Componente de Puntos
    class ManualDot extends HTMLElement {
      connectedCallback() {
        this.classList.add('dot');
        if (!this.textContent.trim()) this.textContent = '?';
        this.addEventListener('click', (e) => { e.stopPropagation(); this._toggleTip(); });
      }
      _toggleTip() {
        document.querySelectorAll('.manual-dot-tip.show').forEach(t => { if (t !== this._tipEl) t.classList.remove('show'); });
        if (!this._tipEl) {
          this._tipEl = document.createElement('div');
          this._tipEl.className = 'manual-dot-tip';
          this._tipEl.textContent = this.getAttribute('tip') || '';
          document.body.appendChild(this._tipEl);
        }
        const isOpen = this._tipEl.classList.toggle('show');
        if (isOpen) {
          const dotRect = this.getBoundingClientRect();
          const tipRect = this._tipEl.getBoundingClientRect();
          let top = dotRect.bottom + 10;
          let left = dotRect.left + dotRect.width / 2 - tipRect.width / 2;
          if (left < 10) left = 10;
          if (left + tipRect.width > window.innerWidth - 10) left = window.innerWidth - tipRect.width - 10;
          this._tipEl.style.top = top + 'px';
          this._tipEl.style.left = left + 'px';
        }
      }
    }
    if (!customElements.get('manual-dot')) customElements.define('manual-dot', ManualDot);

    // 3. Función para posicionar los puntos
    function positionDots() {
      document.querySelectorAll('.visual-stage').forEach(container => {
        if (container.closest('.section') && !container.closest('.section').classList.contains('active')) return;
        
        const base = container.querySelector('.mockup-phone');
        if (!base) return;
        const baseRect = base.getBoundingClientRect();
        if (baseRect.width === 0) return;

        container.querySelectorAll('manual-dot[anchor]').forEach(dot => {
          const target = container.querySelector('#' + dot.getAttribute('anchor'));
          if (!target) return;
          const rect = target.getBoundingClientRect();
          dot.style.top  = ((rect.top + rect.height / 2) - baseRect.top) / baseRect.height * 100 + '%';
          dot.style.left = ((rect.left + rect.width / 2) - baseRect.left) / baseRect.width * 100 + '%';
        });
      });
    }

    window.addEventListener('load', positionDots);
    window.addEventListener('resize', positionDots);
    
    document.addEventListener('click', (e) => {
      if (!e.target.closest('manual-dot')) {
        document.querySelectorAll('.manual-dot-tip.show').forEach(t => t.classList.remove('show'));
      }
    });
  </script>
</body>
</html>
`;
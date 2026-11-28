export const manualInstructorHTML = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <style>
    /* =========================================
       SISTEMA DE DISEÑO PREMIUM (Instructor)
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
    body { margin: 0; padding: 0; background: var(--bg); color: var(--ink); font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.6; font-size: 15px; }
    main { padding: 16px 14px 100px; max-width: 500px; margin: 0 auto; }

    /* Pestañas */
    .nav-tabs { position: sticky; top: 0; z-index: 50; display: flex; gap: 8px; overflow-x: auto; padding: 12px 14px; margin: 0 -14px 16px; background: rgba(243, 246, 241, 0.95); backdrop-filter: blur(10px); border-bottom: 1px solid var(--line); scrollbar-width: none; }
    .nav-tabs::-webkit-scrollbar { display: none; }
    .nav-tab { padding: 8px 16px; border-radius: 999px; background: var(--surface); color: var(--muted); font-size: 0.8rem; font-weight: 700; white-space: nowrap; border: 1px solid var(--line); transition: all 0.2s ease; }
    .nav-tab.active { background: var(--primary); color: #fff; border-color: var(--primary); box-shadow: 0 4px 12px rgba(57, 169, 0, 0.25); }

    /* Secciones */
    .section { display: none; animation: fadeIn 0.4s ease; }
    .section.active { display: block; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

    /* Tarjetas y Texto */
    .card { position: relative; margin: 0 0 20px; padding: 24px 20px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); box-shadow: var(--shadow); overflow: hidden; }
    .card::before { content: ""; position: absolute; top: 0; left: 0; width: 100%; height: 4px; background: linear-gradient(90deg, var(--primary), #B9D98C, transparent); }
    .card h2 { margin: 0 0 12px; color: var(--primary-dark); font-size: 1.3rem; font-weight: 800; }
    .card h3 { margin: 20px 0 10px; color: var(--ink); font-size: 1.1rem; font-weight: 700; }
    .card p { color: #5F6D60; font-size: 0.9rem; margin-bottom: 12px; }
    .card ul, .card ol { padding-left: 20px; color: #526052; font-size: 0.9rem; margin-bottom: 16px; }
    .card li { margin-bottom: 8px; }

    /* Cajas */
    .info-box { padding: 14px; border-radius: 12px; margin: 14px 0; font-size: 0.85rem; }
    .info-box.ok { background: #EFF8EB; color: #2D6D2B; border: 1px solid #D5E9CE; }
    .info-box.warn { background: #FFF4EA; color: #92521F; border: 1px solid #F0D8C4; }
    .info-box.note { background: #FFF8E8; color: #74551F; border: 1px solid #E7DDBB; }

    /* Tablas y Acordeones */
    .table-wrap { overflow-x: auto; margin: 16px 0; border-radius: 12px; border: 1px solid var(--line); }
    table { width: 100%; border-collapse: collapse; font-size: 0.8rem; background: #fff; }
    th, td { padding: 12px; text-align: left; border-bottom: 1px solid var(--line); }
    th { background: #EDF6E9; color: var(--primary-dark); font-weight: 700; }
    td { color: var(--text); }
    details { margin: 12px 0; padding: 14px; border: 1px solid var(--line); border-radius: 12px; background: #FAFCF9; }
    summary { font-weight: 700; color: var(--ink); cursor: pointer; outline: none; }
    details > *:not(summary) { margin-top: 12px; }

    /* Mockups */
    .visual-stage { position: relative; width: 100%; max-width: 320px; margin: 24px auto; }
    .mockup-phone { position: relative; border: 8px solid #1E2621; border-radius: 35px; background: #fff; overflow: hidden; box-shadow: 0 15px 35px rgba(20, 39, 22, 0.15); }
    .mockup-topbar { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: linear-gradient(135deg, var(--primary-dark), #155D25); color: #fff; font-size: 0.8rem; font-weight: 700; }
    .mockup-body { padding: 20px 18px 24px; min-height: 300px; }
    .mockup-body h4 { margin: 0 0 6px; font-size: 1.1rem; font-weight: 800; color: var(--ink); line-height: 1.3; }
    .mockup-body > p { margin: 0 0 16px; color: var(--muted); font-size: 0.8rem; }
    .mockup-input { margin: 10px 0; padding: 12px 14px; border: 1px solid var(--line); border-radius: 12px; color: var(--text); font-size: 0.8rem; background: #FBFCFA; }
    .mockup-btn { display: block; width: 100%; margin-top: 12px; padding: 14px; border: 0; border-radius: 14px; color: #fff; background: linear-gradient(135deg, var(--primary), var(--primary-dark)); font-size: 0.85rem; font-weight: 800; text-align: center; }
    .mockup-btn.ghost { color: var(--primary-dark); background: #fff; border: 2px solid var(--line); }
    .mockup-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 4px; font-size: 0.8rem; color: var(--text); border-bottom: 1px solid var(--line); }
    .mockup-row:last-child { border-bottom: 0; }
    .mockup-card { margin: 14px 0; padding: 16px; border: 1px solid var(--line); border-radius: 16px; background: #FBFCFA; }
    .mockup-card b { display: block; margin-bottom: 8px; color: var(--primary-dark); font-size: 0.85rem; }
    .mockup-pill { display: inline-block; padding: 4px 10px; border-radius: 999px; background: var(--primary-light); color: var(--primary-dark); font-size: 0.65rem; font-weight: 800; }
    .mockup-pill.orange { background: #FFF5E5; color: #A66A19; }
    .mockup-tabs { display: flex; border-top: 1px solid var(--line); background: #fff; }
    .mockup-tabs span { flex: 1; padding: 14px 4px; text-align: center; font-size: 0.65rem; font-weight: 700; color: var(--muted); }
    .mockup-tabs span.on { color: var(--primary); box-shadow: inset 0 -3px 0 var(--primary); }

    /* Flujos */
    .flow-box { border: 1px solid var(--line); border-radius: 16px; padding: 16px; background: #FAFCF9; margin-bottom: 16px; }
    .flow-step { display: flex; gap: 12px; margin-bottom: 12px; font-size: 0.85rem; }
    .flow-step:last-child { margin-bottom: 0; }
    .flow-num { flex-shrink: 0; width: 24px; height: 24px; border-radius: 50%; background: var(--primary); color: #fff; display: grid; place-items: center; font-weight: 800; font-size: 0.75rem; }

    /* Puntos */
    manual-dot.dot { position: absolute; display: grid; place-items: center; width: 34px; height: 34px; padding: 0; border: 3px solid #fff; border-radius: 50%; color: #fff; background: #FF4747; font-size: 0.9rem; font-weight: 900; transform: translate(-50%, -50%); box-shadow: 0 0 0 5px rgba(255, 71, 71, 0.2); z-index: 10; animation: pulse 2s infinite; }
    @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(255, 71, 71, 0.4); } 70% { box-shadow: 0 0 0 10px rgba(255, 71, 71, 0); } 100% { box-shadow: 0 0 0 0 rgba(255, 71, 71, 0); } }
    .manual-dot-tip { position: fixed; z-index: 9999; max-width: 260px; padding: 12px 16px; border-radius: 14px; background: #1D2B22; color: #fff; font-size: 0.8rem; font-weight: 500; line-height: 1.5; box-shadow: 0 10px 30px rgba(0,0,0,0.3); pointer-events: none; opacity: 0; transform: translateY(6px); transition: all 0.2s ease; }
    .manual-dot-tip.show { opacity: 1; transform: translateY(0); }
    .manual-dot-tip::after { content: ""; position: absolute; bottom: -6px; left: 50%; transform: translateX(-50%) rotate(45deg); width: 12px; height: 12px; background: #1D2B22; border-radius: 2px; }
  </style>
</head>
<body>

  <main>
    <nav class="nav-tabs" id="navTabs">
      <div class="nav-tab active" data-target="sec-inicio">🏠 Inicio</div>
      <div class="nav-tab" data-target="sec-acceso">🔑 Acceso</div>
      <div class="nav-tab" data-target="sec-permisos">🎓 Rol y permisos</div>
      <div class="nav-tab" data-target="sec-ambientes">🏫 Ambientes</div>
      <div class="nav-tab" data-target="sec-asignaciones">📋 Asignaciones</div>
      <div class="nav-tab" data-target="sec-reportes">⚠️ Reportes</div>
      <div class="nav-tab" data-target="sec-cuenta">👤 Mi cuenta</div>
      <div class="nav-tab" data-target="sec-ayuda">🆘 Ayuda</div>
    </nav>

    <!-- 1. INICIO -->
    <div id="sec-inicio" class="section active">
      <article class="card">
        <h2>Bienvenido (Instructor)</h2>
        <p>Esta guía explica <b>solo lo que ve y hace el Instructor</b> en StockMind. No aparecen pantallas de Administrador, Cuentadante ni Aprendiz.</p>
        <div class="info-box ok"><b>Cómo usarla:</b> navega con las pestañas, sigue los pasos y toca los <b>puntos rojos</b> para saber qué hace cada botón.</div>
        <div class="info-box warn"><b>Texto real de la app:</b> el badge del Inicio dice <b>“Portal aprendiz”</b> también en el portal instructor. Es un texto fijo; no cambia el rol.</div>
      </article>
      <article class="card">
        <h2>Primeros pasos</h2>
        <ol>
          <li>Abre la app y toca <b>Iniciar sesión</b>.</li>
          <li>Entra con la cuenta <b>Instructor</b> o con tu correo aprobado.</li>
          <li>Revisa <b>Ambientes</b>, crea una <b>Asignación</b> o ve a <b>Reportes</b>.</li>
        </ol>
      </article>
      <article class="card">
        <h2>Glosario rápido</h2>
        <details>
          <summary>Ver términos de StockMind</summary>
          <div class="table-wrap">
            <table>
              <tr><th>Término</th><th>Qué significa</th></tr>
              <tr><td>Ambiente</td><td>Espacio del SENA con tipo, sede, capacidad y elementos.</td></tr>
              <tr><td>Asignación</td><td>Entrega de un elemento disponible a un aprendiz.</td></tr>
              <tr><td>Devolución</td><td>Registrar que el elemento volvió y quedó disponible.</td></tr>
              <tr><td>Novedad / reporte</td><td>Daño, pérdida, falla u otro aviso sobre elementos.</td></tr>
              <tr><td>Cambiar de rol</td><td>Permite entrar con otro rol aprobado de la misma cuenta.</td></tr>
            </table>
          </div>
        </details>
      </article>
    </div>

    <!-- 2. ACCESO -->
    <div id="sec-acceso" class="section">
      <article class="card">
        <h2>Iniciar sesión</h2>
        <p>Correo y contraseña. Cuenta <b>instructor@stockmind.test</b> / <b>Instructor123!</b>.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>¡Qué bueno tenerte de vuelta!</h4>
              <p>Inicia sesión para continuar.</p>
              <div class="mockup-input" id="l-correo">instructor@stockmind.test</div>
              <div class="mockup-input" id="l-pass">••••••••</div>
              <div class="mockup-row" id="l-cuentas"><span>Cuentas de prueba</span><span class="mockup-pill">Instructor</span></div>
              <button class="mockup-btn" id="l-btn">Iniciar sesión</button>
            </div>
          </div>
          <manual-dot anchor="l-correo" tip="Aquí escribes tu correo institucional."></manual-dot>
          <manual-dot anchor="l-pass" tip="Escribe tu contraseña: Instructor123!"></manual-dot>
          <manual-dot anchor="l-cuentas" tip="Toca esta fila para cargar la cuenta del Instructor."></manual-dot>
          <manual-dot anchor="l-btn" tip="Iniciar sesión entra al portal del instructor."></manual-dot>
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
                <div class="mockup-row"><span>instructor</span><span class="mockup-pill orange">Pendiente</span></div>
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
          <div class="flow-step"><div class="flow-num">1</div><div>Toca “Iniciar sesión” en la bienvenida.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Escribe tu correo y contraseña (instructor@stockmind.test / Instructor123!).</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Toca “Iniciar sesión”. Si estás aprobado, entrarás al portal.</div></div>
        </div>
      </article>
    </div>

    <!-- 3. PERMISOS -->
    <div id="sec-permisos" class="section">
      <article class="card">
        <h2>Qué puede hacer el Instructor</h2>
        <ul>
          <li>Entrar a <b>/instructor/home</b> y ver su resumen.</li>
          <li>Consultar <b>Ambientes</b> y su detalle (solo lectura).</li>
          <li>Crear asignaciones con elementos disponibles.</li>
          <li>Registrar devoluciones de asignación.</li>
          <li>Ver <b>todos</b> los reportes, con nombre de quien los reportó.</li>
          <li>Crear reportes con foto de evidencia.</li>
          <li>Ver notificaciones y marcarlas como leídas.</li>
          <li>Editar su perfil y cambiar entre roles aprobados.</li>
        </ul>
      </article>
      <article class="card">
        <h2>Qué NO puede hacer el Instructor</h2>
        <ul>
          <li>No crea ni edita ambientes.</li>
          <li>No ve una pantalla de inventario general; solo nombres en desplegables.</li>
          <li>No crea fichas/grupos ni aprueba usuarios.</li>
          <li>No ve sedes, almacenes, categorías, movimientos, préstamos, traslados ni alertas.</li>
          <li>No cambia el estado de los reportes.</li>
          <li>No elimina asignaciones desde la app.</li>
          <li>No entra al portal Aprendiz ni al Administrador con esta cuenta.</li>
        </ul>
        <div class="info-box note"><b>ID del instructor:</b> en “Nueva asignación” NO se escribe. Se toma automáticamente de la sesión.</div>
      </article>
    </div>

    <!-- 4. AMBIENTES -->
    <div id="sec-ambientes" class="section">
      <article class="card">
        <h2>Listado de Ambientes</h2>
        <p>Ruta <b>/instructor/ambientes</b>. Busca por nombre o tipo, filtra por estado y toca una tarjeta para ver los detalles.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Ambientes</h4>
              <p>Consulta disponibilidad y capacidad.</p>
              <div class="mockup-input" id="a-buscar">Buscar por nombre o tipo...</div>
              <div class="mockup-row" id="a-filtros" style="gap:8px;"><span class="mockup-pill">Todos</span><span class="mockup-pill" style="background:#eee; color:#999;">Activo</span></div>
              <div class="mockup-card" id="a-tarjeta">
                <b>Taller de electrónica</b>
                <p style="margin:0; font-size:0.75rem;">Eléctrica · Sede Central</p>
                <span class="mockup-pill" style="margin-top:8px;">Activo</span>
                <div class="mockup-row"><span>Capacidad</span><b>30 personas</b></div>
              </div>
            </div>
            <div class="mockup-tabs"><span class="on">Inicio</span><span>Ambientes</span><span>Reportes</span></div>
          </div>
          <manual-dot anchor="a-buscar" tip="Busca por nombre o tipo de ambiente."></manual-dot>
          <manual-dot anchor="a-filtros" tip="Filtra por estado: Todos, Activo o Inactivo."></manual-dot>
          <manual-dot anchor="a-tarjeta" tip="Toca la tarjeta para abrir el detalle del ambiente."></manual-dot>
        </div>
      </article>
      <article class="card">
        <h2>Flujo: Consultar ambientes</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Toca “Ambientes” en la barra inferior o en Accesos rápidos.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Escribe en “Buscar por nombre o tipo”.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Filtra por Todos, Activo o Inactivo.</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Toca la tarjeta para ver Sede, Capacidad, Elementos e Instructor.</div></div>
        </div>
      </article>
    </div>

    <!-- 5. ASIGNACIONES -->
    <div id="sec-asignaciones" class="section">
      <article class="card">
        <h2>Lista de Asignaciones</h2>
        <p>Ruta <b>/instructor/asignaciones</b>. Aquí se crean asignaciones y se registran devoluciones. El instructor ve todas las asignaciones.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Asignaciones</h4>
              <div class="mockup-input" id="as-buscar">Buscar por observación o ID...</div>
              <button class="mockup-btn" id="as-nueva">+ Nueva asignación</button>
              <div class="mockup-card" id="as-tarjeta" style="margin-top:14px;">
                <b>Aprendiz</b>
                <p style="margin:0; font-size:0.75rem;">Elemento asignado · <span class="mockup-pill">asignado</span></p>
              </div>
            </div>
            <div class="mockup-tabs"><span>Inicio</span><span class="on">Asignaciones</span><span>Reportes</span></div>
          </div>
          <manual-dot anchor="as-buscar" tip="Busca por observación o por ID del aprendiz."></manual-dot>
          <manual-dot anchor="as-nueva" tip="Abre el formulario “Nueva asignación”."></manual-dot>
          <manual-dot anchor="as-tarjeta" tip="Toca la tarjeta para ver el detalle y registrar la devolución."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Formulario de Asignación</h2>
        <p>El formulario pide elemento disponible, ID del aprendiz, fechas y observaciones opcional.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Nueva asignación</h4>
              <div class="mockup-input" id="f-elemento">Elemento disponible · Selecciona...</div>
              <div class="mockup-input" id="f-apprentice">ID del aprendiz · solo números</div>
              <div class="mockup-input" id="f-fecha">Fecha de asignación · AAAA-MM-DD</div>
              <div class="mockup-input" id="f-devolucion">Devolución esperada · AAAA-MM-DD</div>
              <div class="mockup-input" id="f-obs">Observaciones (opcional)...</div>
              <button class="mockup-btn" id="f-asignar">Asignar elemento</button>
            </div>
          </div>
          <manual-dot anchor="f-elemento" tip="Solo aparecen elementos con estado “disponible”."></manual-dot>
          <manual-dot anchor="f-apprentice" tip="Escribe el ID del aprendiz. No hay selector."></manual-dot>
          <manual-dot anchor="f-fecha" tip="Viene precargada con hoy. Formato AAAA-MM-DD."></manual-dot>
          <manual-dot anchor="f-devolucion" tip="Fecha límite esperada de devolución."></manual-dot>
          <manual-dot anchor="f-asignar" tip="Confirma con “Elemento asignado correctamente”."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Flujo: Crear asignación</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Toca “+ Nueva asignación”.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Elige un elemento disponible.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Escribe el ID del aprendiz (solo números).</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Revisa la fecha de asignación y escribe la devolución esperada.</div></div>
          <div class="flow-step"><div class="flow-num">5</div><div>Toca “Asignar elemento”.</div></div>
        </div>
      </article>
    </div>

    <!-- 6. REPORTES -->
    <div id="sec-reportes" class="section">
      <article class="card">
        <h2>Reportes y novedades</h2>
        <p>Ruta <b>/instructor/reportes</b>. Se ve el autor de cada novedad. Puedes crear reportes, pero <b>no cambiar el estado</b>.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Reportes</h4>
              <p>2 pendientes de 5 reportes</p>
              <div class="mockup-input" id="r-buscar">Buscar reportes...</div>
              <button class="mockup-btn" id="r-nuevo">+ Nuevo reporte</button>
              <div class="mockup-card" id="r-tarjeta" style="margin-top:14px;">
                <span class="mockup-pill orange">pendiente</span>
                <p style="margin:6px 0 0; font-size:0.75rem; font-weight:700;">Daño · 2026-11-20</p>
                <p style="margin:4px 0 0; font-size:0.7rem; color:#758176;">Reportado por: Aprendiz</p>
              </div>
            </div>
            <div class="mockup-tabs"><span>Inicio</span><span>Asignaciones</span><span class="on">Reportes</span></div>
          </div>
          <manual-dot anchor="r-buscar" tip="Filtra los reportes por texto."></manual-dot>
          <manual-dot anchor="r-nuevo" tip="Abre el formulario “Reportar novedad”."></manual-dot>
          <manual-dot anchor="r-tarjeta" tip="Muestra el estado y el nombre de quien reportó."></manual-dot>
        </div>
      </article>
      <article class="card">
        <h2>Formulario de Reporte</h2>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Reportar novedad</h4>
              <div class="mockup-input" id="rf-id">ID del aprendiz · preseleccionado</div>
              <div class="mockup-input" id="rf-elementos">Elementos · ¿Qué elementos presentan la novedad?</div>
              <div class="mockup-input" id="rf-tipo">Tipo de novedad · daño / perdida / falla / otro</div>
              <div class="mockup-input" id="rf-desc">Descripción · ¿Qué pasó?</div>
              <button class="mockup-btn ghost" id="rf-foto" style="margin:10px 0;">Foto de evidencia</button>
              <button class="mockup-btn" id="rf-enviar">Enviar reporte</button>
            </div>
          </div>
          <manual-dot anchor="rf-id" tip="Si vienes del detalle, el ID y elemento ya vienen llenos."></manual-dot>
          <manual-dot anchor="rf-elementos" tip="Selecciona los elementos implicados."></manual-dot>
          <manual-dot anchor="rf-foto" tip="La foto es obligatoria: “Debes adjuntar una foto como prueba”."></manual-dot>
          <manual-dot anchor="rf-enviar" tip="Confirma con “Reporte enviado”."></manual-dot>
        </div>
      </article>
      <article class="card">
        <h2>Flujo: Reportar novedad</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Escribe el ID del aprendiz.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Selecciona uno o varios elementos.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Adjunta la foto de evidencia (obligatoria).</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Toca “Enviar reporte” y espera la confirmación.</div></div>
        </div>
      </article>
    </div>

    <!-- 7. CUENTA -->
    <div id="sec-cuenta" class="section">
      <article class="card">
        <h2>Mi perfil</h2>
        <p>Muestra <b>Instructor</b>, correo, badge y “Mis roles” con <span class="mockup-pill">Aprobado</span>.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Mi perfil</h4>
              <div class="mockup-card" id="c-datos">
                <b>Instructor</b>
                <p style="margin:0; font-size:0.75rem; color:#758176;">instructor@stockmind.test</p>
                <span class="mockup-pill" style="margin-top:8px;">Aprobado</span>
              </div>
              <button class="mockup-btn" id="c-editar">Editar perfil</button>
              <button class="mockup-btn ghost" id="c-salir" style="margin-top:10px;">Cerrar sesión</button>
            </div>
          </div>
          <manual-dot anchor="c-datos" tip="Nombre, correo y badge Instructor."></manual-dot>
          <manual-dot anchor="c-editar" tip="Cambia nombre, correo y teléfono."></manual-dot>
          <manual-dot anchor="c-salir" tip="Cerrar sesión pide confirmación."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Cambiar de rol</h2>
        <p>Aparece en el menú lateral. La opción activa muestra "Activo".</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Cambiar de rol</h4>
              <p>Elige con qué portal quieres entrar</p>
              <div class="mockup-row" id="cr-instructor"><span>Instructor</span><span class="mockup-pill">Activo</span></div>
              <div class="mockup-row" id="cr-cuentadante"><span>Cuentadante</span><span class="mockup-pill" style="background:#eee; color:#999;">Elegir</span></div>
              <button class="mockup-btn ghost" style="margin-top:20px;">Continuar</button>
            </div>
          </div>
          <manual-dot anchor="cr-instructor" tip="El rol activo se marca como “Activo”."></manual-dot>
          <manual-dot anchor="cr-cuentadante" tip="La cuenta también tiene Cuentadante aprobado."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Flujo: Perfil y cerrar sesión</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Toca “Mi perfil” en el menú lateral ☰.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Toca “Editar perfil” para cambiar datos.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>En el menú, toca “Cambiar de rol”.</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Toca “Cerrar sesión” y confirma con “Sí, cerrar sesión”.</div></div>
        </div>
      </article>
    </div>

    <!-- 8. AYUDA -->
    <div id="sec-ayuda" class="section">
      <article class="card">
        <h2>Errores comunes</h2>
        <div class="table-wrap">
          <table>
            <tr><th>Situación</th><th>Mensaje real</th><th>Qué hacer</th></tr>
            <tr><td>Correo inválido</td><td>Ingresa un correo válido</td><td>Revisar el correo.</td></tr>
            <tr><td>Elemento sin elegir</td><td>Selecciona un elemento</td><td>Elegir un elemento disponible.</td></tr>
            <tr><td>ID de aprendiz inválido</td><td>Escribe el ID del aprendiz</td><td>Escribir solo números.</td></tr>
            <tr><td>Reporte sin foto</td><td>Debes adjuntar una foto como prueba</td><td>Tomar foto o elegir imagen.</td></tr>
            <tr><td>Sin notificaciones</td><td>Sin notificaciones</td><td>No hay avisos por ahora.</td></tr>
          </table>
        </div>
      </article>
      <article class="card">
        <h2>Buenas prácticas</h2>
        <ul>
          <li>No compartas tu contraseña.</li>
          <li>Revisa el estado de los ambientes antes de asignar.</li>
          <li>Registra la devolución cuando el elemento regrese.</li>
          <li>Adjunta siempre foto en una novedad.</li>
          <li>No intentes cambiar estados de reportes ni aprobar usuarios.</li>
        </ul>
      </article>
    </div>

  </main>

  <script>
    // Pestañas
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

    // Puntos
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
export const manualAdministradorHTML = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <style>
    /* =========================================
       SISTEMA DE DISEÑO PREMIUM (Administrador)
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
    .mockup-pill.gray { background: #EEF1EC; color: #758176; }
    .mockup-tabs { display: flex; border-top: 1px solid var(--line); background: #fff; overflow-x: auto; }
    .mockup-tabs span { flex: 1; min-width: 60px; padding: 14px 4px; text-align: center; font-size: 0.65rem; font-weight: 700; color: var(--muted); white-space: nowrap; }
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
      <div class="nav-tab" data-target="sec-permisos">🎛️ Permisos</div>
      <div class="nav-tab" data-target="sec-inventario">📦 Inventario</div>
      <div class="nav-tab" data-target="sec-operacion">🔁 Movimientos</div>
      <div class="nav-tab" data-target="sec-reportes">🧾 Reportes</div>
      <div class="nav-tab" data-target="sec-estructura">🏫 Estructura</div>
      <div class="nav-tab" data-target="sec-config">⚙️ Usuarios</div>
      <div class="nav-tab" data-target="sec-cuenta">👤 Mi cuenta</div>
      <div class="nav-tab" data-target="sec-ayuda">🆘 Ayuda</div>
    </nav>

    <!-- 1. INICIO -->
    <div id="sec-inicio" class="section active">
      <article class="card">
        <h2>Bienvenido, Administrador</h2>
        <p>Esta guía explica <b>solo lo que ve y hace el Administrador</b> en StockMind. No aparecen pantallas de Aprendiz, Instructor ni Cuentadante.</p>
        <div class="info-box ok"><b>Cómo usarla:</b> navega con las pestañas, sigue los pasos y toca los puntos rojos para saber qué hace cada botón.</div>
        <div class="info-box warn"><b>Texto real de la app:</b> el badge del Inicio dice “Portal aprendiz” también en este portal. Es un texto fijo de la aplicación.</div>
      </article>
      <article class="card">
        <h2>Primeros pasos</h2>
        <ol>
          <li>Abre la app y toca “Iniciar sesión”.</li>
          <li>Entra con <b>admin@stockmind.test</b> / <b>Admin123!</b>.</li>
          <li>Revisa el resumen, gestiona el inventario y aprueba roles pendientes.</li>
        </ol>
      </article>
      <article class="card">
        <h2>Glosario rápido</h2>
        <details>
          <summary>Ver términos de StockMind</summary>
          <div class="table-wrap">
            <table>
              <tr><th>Término</th><th>Qué significa</th></tr>
              <tr><td>Elemento</td><td>Pieza del inventario con código, serial, categoría y estado.</td></tr>
              <tr><td>Movimiento</td><td>Ingreso, retiro o baja de elementos.</td></tr>
              <tr><td>Préstamo</td><td>Salida temporal de un elemento con devolución esperada.</td></tr>
              <tr><td>Reporte</td><td>Novedad reportada por otra persona; aquí solo se revisa.</td></tr>
              <tr><td>Centro / Sede</td><td>Unidad principal y sus sedes.</td></tr>
              <tr><td>Usuario</td><td>Persona registrada; puedes aprobar sus roles pendientes.</td></tr>
            </table>
          </div>
        </details>
      </article>
    </div>

    <!-- 2. ACCESO -->
    <div id="sec-acceso" class="section">
      <article class="card">
        <h2>Iniciar sesión</h2>
        <p>Correo y contraseña. Cuenta: <b>admin@stockmind.test</b> / <b>Admin123!</b></p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>¡Qué bueno tenerte de vuelta!</h4>
              <p>Inicia sesión para continuar administrando tus equipos y ambientes SENA.</p>
              <div class="mockup-input" id="l-correo">admin@stockmind.test</div>
              <div class="mockup-input" id="l-pass">••••••••</div>
              <div class="mockup-row" id="l-cuentas"><span>Cuentas de prueba</span><span class="mockup-pill">Administrador</span></div>
              <button class="mockup-btn" id="l-btn">Iniciar sesión</button>
            </div>
          </div>
          <manual-dot anchor="l-correo" tip="Aquí escribes tu correo administrativo."></manual-dot>
          <manual-dot anchor="l-pass" tip="Escribe tu contraseña: Admin123!"></manual-dot>
          <manual-dot anchor="l-cuentas" tip="Toca esta fila para cargar la cuenta del Administrador."></manual-dot>
          <manual-dot anchor="l-btn" tip="Iniciar sesión entra al portal de administración."></manual-dot>
        </div>
      </article>
      <article class="card">
        <h2>Registro y Aprobación</h2>
        <p>En el registro solo se elige Aprendiz o Instructor. El rol <b>Administrador</b> no se solicita allí; viene configurado en la cuenta demo.</p>
        <div class="info-box note">La cuenta demo ya tiene el rol de Administrador aprobado, por eso no aparece “Cambiar de rol”.</div>
      </article>
      <article class="card">
        <h2>Flujo: Iniciar sesión</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Toca “Iniciar sesión” en la bienvenida.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Escribe admin@stockmind.test y Admin123! o toca la fila “Administrador”.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Toca “Iniciar sesión”.</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Si el rol está aprobado, entra a /admin/home.</div></div>
        </div>
      </article>
    </div>

    <!-- 3. PERMISOS -->
    <div id="sec-permisos" class="section">
      <article class="card">
        <h2>Qué puede hacer el Administrador</h2>
        <ul>
          <li>Entrar a /admin/home y ver el estado general.</li>
          <li>Crear, editar, eliminar y cambiar estado de elementos.</li>
          <li>Registrar, editar y eliminar movimientos, excepto los que vienen de traslado.</li>
          <li>Registrar, editar y eliminar préstamos.</li>
          <li>Ver todos los reportes, ver quién reportó y cambiar el estado.</li>
          <li>Gestionar centros, sedes, ambientes, almacenes, categorías y fichas.</li>
          <li>Buscar usuarios y aprobar roles pendientes de cuentas locales.</li>
          <li>Editar perfil, ver notificaciones, marcarlas como leídas y cerrar sesión.</li>
        </ul>
      </article>
      <article class="card">
        <h2>Qué NO puede hacer el Administrador</h2>
        <ul>
          <li>Ver “Nuevo reporte” ni “Reportar novedad”.</li>
          <li>Crear cuentas.</li>
          <li>Crear roles nuevos ni asignar roles nuevos: solo aprueba roles ya solicitados y pendientes.</li>
          <li>Ver Traslados, Asignaciones ni Alertas.</li>
          <li>Ver “Cambiar de rol” con la cuenta demo.</li>
          <li>Aprobar roles de cuentas externas desde esta app: solo aprueba roles pendientes de cuentas guardadas localmente.</li>
        </ul>
        <div class="info-box note"><b>Ojo:</b> en Reportes el administrador ve el nombre de quien reportó porque la pantalla usa <code>scope="all"</code>.</div>
      </article>
    </div>

    <!-- 4. INVENTARIO -->
    <div id="sec-inventario" class="section">
      <article class="card">
        <h2>Inventario de elementos</h2>
        <p>Ruta <b>/admin/elementos</b>. Buscador, botón “Nuevo elemento” y estado de cada elemento.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Inventario</h4>
              <p>12 elementos registrados</p>
              <div class="mockup-input" id="inv-buscar">Buscar por nombre, código o serial...</div>
              <button class="mockup-btn" id="inv-nuevo">Nuevo elemento</button>
              <div class="mockup-card" id="inv-tarjeta" style="margin-top:14px;">
                <b>Computador portátil</b>
                <p style="margin:0; font-size:0.75rem;">Código INV-001 · Tecnología</p>
                <span class="mockup-pill" style="margin-top:8px;">disponible</span>
              </div>
            </div>
            <div class="mockup-tabs"><span>Inicio</span><span class="on">Inventario</span><span>Movimientos</span></div>
          </div>
          <manual-dot anchor="inv-buscar" tip="Busca por nombre, código o serial."></manual-dot>
          <manual-dot anchor="inv-nuevo" tip="Abre el formulario para registrar un elemento."></manual-dot>
          <manual-dot anchor="inv-tarjeta" tip="Toca la tarjeta para ver el detalle y las acciones."></manual-dot>
        </div>
      </article>
      <article class="card">
        <h2>Flujo: Gestionar elementos</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Toca “Inventario” en la barra inferior.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Busca por nombre, código o serial.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Toca “Nuevo elemento” para registrar uno.</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Abre una tarjeta y usa “Editar elemento”, “Cambiar estado” o “Eliminar elemento”.</div></div>
        </div>
      </article>
    </div>

    <!-- 5. MOVIMIENTOS Y PRÉSTAMOS -->
    <div id="sec-operacion" class="section">
      <article class="card">
        <h2>Movimientos</h2>
        <p>Ruta <b>/admin/movimientos</b>. Tipos: Ingreso, Retiro y Baja.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Movimientos</h4>
              <p>2 registros</p>
              <div class="mockup-input" id="mov-buscar">Buscar en movimientos...</div>
              <button class="mockup-btn" id="mov-nuevo">Nuevo movimiento</button>
              <div class="mockup-card" id="mov-tarjeta" style="margin-top:14px;">
                <span class="mockup-pill">Ingreso</span>
                <p style="margin:6px 0 0; font-size:0.75rem;">Reposición · 2026-11-18</p>
              </div>
            </div>
            <div class="mockup-tabs"><span>Inicio</span><span>Inventario</span><span class="on">Movimientos</span></div>
          </div>
          <manual-dot anchor="mov-buscar" tip="Filtra los movimientos por texto."></manual-dot>
          <manual-dot anchor="mov-nuevo" tip="Abre “Registrar movimiento”."></manual-dot>
          <manual-dot anchor="mov-tarjeta" tip="Abre el detalle con Editar y Eliminar."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Préstamos</h2>
        <p>Ruta <b>/admin/prestamos</b>. El ID del instructor se escribe a mano.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Préstamos</h4>
              <div class="mockup-input" id="pre-buscar">Buscar en préstamos...</div>
              <button class="mockup-btn" id="pre-nuevo">Nuevo préstamo</button>
              <div class="mockup-card" id="pre-tarjeta" style="margin-top:14px;">
                <b>Computador portátil</b>
                <p style="margin:0; font-size:0.75rem;"><span class="mockup-pill">activo</span> · Instructor #2</p>
              </div>
            </div>
            <div class="mockup-tabs"><span>Inicio</span><span>Inventario</span><span class="on">Préstamos</span></div>
          </div>
          <manual-dot anchor="pre-buscar" tip="Filtra los préstamos por texto."></manual-dot>
          <manual-dot anchor="pre-nuevo" tip="Abre el formulario “Nuevo préstamo”."></manual-dot>
          <manual-dot anchor="pre-tarjeta" tip="Abre el detalle para editar o registrar devolución."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Flujo: Registrar movimiento</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Toca “Movimientos” en la barra inferior.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Toca “Nuevo movimiento”.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Elige el tipo, motivo y fecha.</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Selecciona los elementos y guarda.</div></div>
        </div>
      </article>

      <article class="card">
        <h2>Flujo: Registrar préstamo</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Toca “Préstamos”.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Toca “Nuevo préstamo”.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Selecciona el elemento.</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Escribe el ID del instructor a mano.</div></div>
          <div class="flow-step"><div class="flow-num">5</div><div>Completa fechas, estado y observaciones, y guarda.</div></div>
        </div>
      </article>
    </div>

    <!-- 6. REPORTES -->
    <div id="sec-reportes" class="section">
      <article class="card">
        <h2>Reportes</h2>
        <p>Ruta <b>/admin/reportes</b>. Puedes ver todos los reportes y cambiar su estado. No hay botón para crear reportes.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Reportes</h4>
              <p>2 pendientes de 5 reportes</p>
              <div class="mockup-input" id="rep-buscar">Buscar reportes...</div>
              <div class="mockup-card" id="rep-tarjeta" style="margin-top:14px;">
                <span class="mockup-pill orange">pendiente</span>
                <p style="margin:6px 0 0; font-size:0.75rem; font-weight:700;">Falla de proyector</p>
                <p style="margin:4px 0 0; font-size:0.7rem; color:#758176;">Reportado por: Aprendiz</p>
              </div>
            </div>
            <div class="mockup-tabs"><span>Inicio</span><span>Reportes</span></div>
          </div>
          <manual-dot anchor="rep-buscar" tip="Busca reportes por texto."></manual-dot>
          <manual-dot anchor="rep-tarjeta" tip="Abre el detalle para cambiar el estado y ver quién reportó."></manual-dot>
        </div>
      </article>
      <article class="card">
        <h2>Flujo: Revisar reportes</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Toca “Reportes” en la barra inferior.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Busca un reporte por texto.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Abre la tarjeta para ver quién reportó.</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Cambia el estado y toca “Guardar cambios”.</div></div>
          <div class="flow-step"><div class="flow-num">5</div><div>Confirma con “Reporte actualizado”.</div></div>
        </div>
      </article>
    </div>

    <!-- 7. ESTRUCTURA -->
    <div id="sec-estructura" class="section">
      <article class="card">
        <h2>Centros y Sedes</h2>
        <p>Rutas <b>/admin/centros</b> y <b>/admin/sedes</b>. Buscadores y botones para crear.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Centros</h4>
              <p>1 centro registrado</p>
              <div class="mockup-input" id="cen-buscar">Buscar por nombre o ciudad...</div>
              <button class="mockup-btn" id="cen-nuevo">Nuevo centro</button>
              <div class="mockup-card" id="cen-tarjeta" style="margin-top:14px;">
                <b>Centro de formación SENA</b>
                <p style="margin:0; font-size:0.75rem;">Cauca · Popayán</p>
              </div>
            </div>
          </div>
          <manual-dot anchor="cen-buscar" tip="Busca por nombre, ciudad o regional."></manual-dot>
          <manual-dot anchor="cen-nuevo" tip="Abre el formulario “Registrar centro”."></manual-dot>
          <manual-dot anchor="cen-tarjeta" tip="Abre el detalle con Editar y Eliminar."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Ambientes y Almacenes</h2>
        <p>Rutas <b>/admin/ambientes</b> y <b>/admin/almacenes</b>. Los almacenes guardan elementos y los ambientes son lugares de formación.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Ambientes</h4>
              <div class="mockup-input" id="amb-buscar">Buscar en ambientes...</div>
              <button class="mockup-btn" id="amb-nuevo">Nuevo ambiente</button>
              <div class="mockup-card" id="amb-tarjeta" style="margin-top:14px;">
                <b>Taller de electrónica</b>
                <p style="margin:0; font-size:0.75rem;">Eléctrica · Central</p>
                <span class="mockup-pill" style="margin-top:8px;">activo</span>
              </div>
            </div>
          </div>
          <manual-dot anchor="amb-buscar" tip="Filtra los ambientes por texto."></manual-dot>
          <manual-dot anchor="amb-nuevo" tip="Abre el formulario “Registrar ambiente”."></manual-dot>
          <manual-dot anchor="amb-tarjeta" tip="Abre el detalle del ambiente."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Flujo: Gestionar estructura</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Abre el menú ☰ y elige Centros, Sedes, Ambientes o Almacenes.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Usa el buscador o toca “Nuevo...”.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Completa el formulario y guarda.</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Abre una tarjeta para Editar o Eliminar.</div></div>
        </div>
      </article>
    </div>

    <!-- 8. CONFIGURACIÓN (USUARIOS) -->
    <div id="sec-config" class="section">
      <article class="card">
        <h2>Usuarios y Aprobación</h2>
        <p>Ruta <b>/admin/usuarios</b>. Aquí puedes aprobar roles que los usuarios hayan solicitado.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Usuarios</h4>
              <p>8 personas registradas en StockMind</p>
              <div class="mockup-input" id="usr-buscar">Buscar por nombre, correo o programa...</div>
              <div class="mockup-card" id="usr-tarjeta" style="margin-top:14px;">
                <b>Aprendiz demo</b>
                <p style="margin:0; font-size:0.75rem;">Aprendiz · <span class="mockup-pill orange">Pendiente</span></p>
              </div>
            </div>
          </div>
          <manual-dot anchor="usr-buscar" tip="Busca por nombre, correo o programa."></manual-dot>
          <manual-dot anchor="usr-tarjeta" tip="Toca la tarjeta para ver el detalle y aprobar el rol."></manual-dot>
        </div>
      </article>
      <article class="card">
        <h2>Flujo: Aprobar un rol</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Abre el menú ☰ y toca “Usuarios”.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Busca a la persona por nombre, correo o programa.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Toca la tarjeta para abrir “Detalle del usuario”.</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Revisa el rol “Pendiente” y toca “Aprobar”.</div></div>
          <div class="flow-step"><div class="flow-num">5</div><div>Confirma con “Rol aprobado”.</div></div>
        </div>
      </article>
    </div>

    <!-- 9. CUENTA -->
    <div id="sec-cuenta" class="section">
      <article class="card">
        <h2>Mi perfil</h2>
        <p>Muestra <b>Administrador demo</b>, correo, badge y “Mis roles” con <span class="mockup-pill">Aprobado</span>.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Mi perfil</h4>
              <div class="mockup-card" id="c-datos">
                <b>Administrador demo</b>
                <p style="margin:0; font-size:0.75rem; color:#758176;">admin@stockmind.test</p>
                <span class="mockup-pill" style="margin-top:8px;">Aprobado</span>
              </div>
              <button class="mockup-btn" id="c-editar">Editar perfil</button>
              <button class="mockup-btn ghost" id="c-salir" style="margin-top:10px;">Cerrar sesión</button>
            </div>
          </div>
          <manual-dot anchor="c-datos" tip="Muestra tu nombre, correo y badge Administrador."></manual-dot>
          <manual-dot anchor="c-editar" tip="Permite cambiar nombre, correo y teléfono."></manual-dot>
          <manual-dot anchor="c-salir" tip="Cerrar sesión pide confirmación."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Notificaciones</h2>
        <p>Se abre desde la campana o el menú. Permite <b>Marcar todas como leídas</b>.</p>
        <div class="visual-stage">
          <div class="mockup-phone">
            <div class="mockup-topbar"><span>☰</span><span>StockMind</span><span>🔔</span></div>
            <div class="mockup-body">
              <h4>Notificaciones</h4>
              <p id="n-contador">Tienes 2 sin leer</p>
              <button class="mockup-btn ghost" id="n-leidas" style="margin-bottom:14px;">Marcar todas como leídas</button>
              <div class="mockup-card" id="n-aviso">
                <b>Reporte pendiente</b>
                <p style="margin:0; font-size:0.75rem;">Revisa el estado en Reportes.</p>
              </div>
            </div>
          </div>
          <manual-dot anchor="n-contador" tip="Indica cuántas notificaciones tienes sin leer."></manual-dot>
          <manual-dot anchor="n-leidas" tip="Marca todas como leídas y baja el contador."></manual-dot>
          <manual-dot anchor="n-aviso" tip="Toca el aviso para ver el detalle."></manual-dot>
        </div>
      </article>

      <article class="card">
        <h2>Flujo: Perfil y cerrar sesión</h2>
        <div class="flow-box">
          <div class="flow-step"><div class="flow-num">1</div><div>Toca “Mi perfil” en el menú lateral ☰.</div></div>
          <div class="flow-step"><div class="flow-num">2</div><div>Toca “Editar perfil” para cambiar nombre, correo o teléfono.</div></div>
          <div class="flow-step"><div class="flow-num">3</div><div>Guarda con “Guardar cambios”.</div></div>
          <div class="flow-step"><div class="flow-num">4</div><div>Toca “Cerrar sesión” y confirma con “Sí, cerrar sesión”.</div></div>
        </div>
      </article>
    </div>

    <!-- 10. AYUDA -->
    <div id="sec-ayuda" class="section">
      <article class="card">
        <h2>Errores comunes</h2>
        <div class="table-wrap">
          <table>
            <tr><th>Situación</th><th>Mensaje real</th><th>Qué hacer</th></tr>
            <tr><td>Correo inválido</td><td>Ingresa un correo válido</td><td>Revisar el correo.</td></tr>
            <tr><td>Correo obligatorio</td><td>El correo es obligatorio</td><td>Escribir el correo.</td></tr>
            <tr><td>Contraseña obligatoria</td><td>La contraseña es obligatoria</td><td>Escribir la contraseña.</td></tr>
            <tr><td>Credenciales incorrectas</td><td>No fue posible iniciar sesión.</td><td>Verificar correo y contraseña.</td></tr>
            <tr><td>Elemento sin imagen</td><td>Debes seleccionar una imagen del elemento</td><td>Adjuntar la foto.</td></tr>
            <tr><td>Código vacío</td><td>El código es obligatorio</td><td>Escribir el código.</td></tr>
            <tr><td>Nombre vacío</td><td>El nombre es obligatorio</td><td>Escribir el nombre.</td></tr>
            <tr><td>Categoría sin seleccionar</td><td>Selecciona una categoría</td><td>Elegir una categoría.</td></tr>
            <tr><td>Centro sin foto</td><td>Debes seleccionar una foto del centro</td><td>Adjuntar la foto del centro.</td></tr>
            <tr><td>Fecha inválida</td><td>Usa el formato AAAA-MM-DD</td><td>Corregir la fecha.</td></tr>
            <tr><td>Teléfono inválido</td><td>Teléfono inválido</td><td>Corregir el teléfono.</td></tr>
          </table>
        </div>
        <div class="info-box note">
          Otros mensajes: “Debes permitir el acceso a tus fotos.”, “Debes permitir el acceso a la cámara.”, “Selecciona al menos uno en elementos.”, “El nombre del centro es obligatorio”, “La regional es obligatoria”, “La ciudad es obligatoria”.
        </div>
      </article>
      <article class="card">
        <h2>Buenas prácticas</h2>
        <ul>
          <li>No compartas tu contraseña.</li>
          <li>Revisa los reportes pendientes antes de cambiar estados.</li>
          <li>Verifica código, serial y categoría al registrar elementos.</li>
          <li>Confirma que la persona sea del centro antes de aprobar un rol.</li>
          <li>No intentes crear reportes: en este portal solo se revisan.</li>
          <li>No intentes crear traslados ni asignaciones: esas pantallas no existen para el Administrador.</li>
          <li>Usa el buscador antes de editar o eliminar para evitar cambios sobre el elemento equivocado.</li>
          <li>Si un movimiento no muestra Editar ni Eliminar, probablemente viene de un traslado y no se modifica desde aquí.</li>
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
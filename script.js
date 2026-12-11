/**
 * ConectaEmpleo - Lógica de Interacción, Navegación SPA y Simulaciones de IA
 * Principios HCI aplicados:
 * - Visibilidad del estado del sistema (badges, barras de progreso, notificaciones)
 * - Dejar al usuario mandar & Autonomía (control total del chat IA, filtros y rutas)
 * - Prevención de errores & Consistencia
 */

document.addEventListener('DOMContentLoaded', () => {
    /* ========================================================================
       1. DATOS SIMULADOS (SEGMENTOS 1, 2 Y 3)
       ======================================================================== */
    const state = {
        activeView: 'empleos',
        userCareer: 'Administración',
        userSkills: ['Excel', 'Comunicación'],
        appliedJobs: new Set(),
        savedPrograms: new Set([1]),
        roadmapAccepted: false,
        roadmapProgress: 0,
        roadmapSteps: [
            { id: 1, title: 'Excel Avanzado', duration: '8h', level: 'Intermedio', competency: 'Análisis y manejo de datos' },
            { id: 2, title: 'Fundamentos de SQL para Negocios', duration: '12h', level: 'Básico - Intermedio', competency: 'Consulta y extracción de bases de datos' },
            { id: 3, title: 'Visualización de Datos con Power BI', duration: '10h', level: 'Intermedio', competency: 'Storytelling y reportes ejecutivos' }
        ]
    };

    const jobsData = [
        {
            id: 101,
            title: 'Practicante Preprofesional de Administración',
            company: 'Grupo Financiero Andino',
            type: 'Prácticas Preprofesionales',
            modality: 'Remoto',
            level: 'Inicial',
            deadline: 'Postula hasta 20 Dic',
            deadlineGroup: 'Esta semana',
            affinity: 95,
            description: 'Apoyo en control presupuestal, reportes semanales en Excel y coordinación entre áreas operativas.'
        },
        {
            id: 102,
            title: 'Asistente Junior de Operaciones y Gestión',
            company: 'Logística Integral Perú S.A.',
            type: 'Tiempo Completo',
            modality: 'Híbrido',
            level: 'Inicial',
            deadline: 'Postula hasta 24 Dic',
            deadlineGroup: 'Este mes',
            affinity: 91,
            description: 'Seguimiento de indicadores KPI, comunicación directa con proveedores y optimización documental.'
        },
        {
            id: 103,
            title: 'Trainee de Marketing y Comunicación Interna',
            company: 'InnovaRetail Latinoamérica',
            type: 'Trainee',
            modality: 'Remoto',
            level: 'Sin experiencia',
            deadline: 'Postula hasta 28 Dic',
            deadlineGroup: 'Este mes',
            affinity: 88,
            description: 'Diseño de boletines internos, análisis de encuestas de clima y soporte en campañas de marca empleadora.'
        },
        {
            id: 104,
            title: 'Practicante Profesional de Planeamiento Comercial',
            company: 'Corporación Pacífico',
            type: 'Prácticas Profesionales',
            modality: 'Presencial',
            level: 'Junior',
            deadline: 'Postula hasta 18 Dic',
            deadlineGroup: 'Esta semana',
            affinity: 86,
            description: 'Elaboración de tablas dinámicas, dashboards de ventas y presentaciones ejecutivas para gerencia.'
        }
    ];

    const programsData = [
        {
            id: 1,
            title: 'Análisis de Datos Empresariales con Power BI',
            duration: '8 semanas',
            durationCategory: 'Hasta 8 semanas',
            modality: 'Virtual',
            area: 'Análisis de datos',
            cost: 'Gratuito',
            affinity: 96,
            progress: 35,
            description: 'Domina modelado de datos, fórmulas DAX y paneles interactivos para la toma de decisiones.'
        },
        {
            id: 2,
            title: 'Gestión Ágil de Proyectos (Scrum & Kanban)',
            duration: '10 semanas',
            durationCategory: '9-16 semanas',
            modality: 'Híbrida',
            area: 'Gestión de proyectos',
            cost: 'Con costo',
            affinity: 92,
            progress: 15,
            description: 'Planifica entregables, lidera equipos multidisciplinarios y gestiona riesgos con metodologías ágiles.'
        },
        {
            id: 3,
            title: 'Liderazgo Efectivo y Comunicación Asertiva',
            duration: '6 semanas',
            durationCategory: 'Hasta 8 semanas',
            modality: 'Virtual',
            area: 'Liderazgo',
            cost: 'Gratuito',
            affinity: 89,
            progress: 0,
            description: 'Potencia tus habilidades blandas para presentar resultados y coordinar equipos de alto desempeño.'
        },
        {
            id: 4,
            title: 'Automatización e Inteligencia Artificial Aplicada',
            duration: '18 semanas',
            durationCategory: 'Más de 16 semanas',
            modality: 'Presencial',
            area: 'Tecnologías emergentes',
            cost: 'Con costo',
            affinity: 84,
            progress: 0,
            description: 'Integra herramientas de IA generativa y flujos automatizados en procesos administrativos.'
        }
    ];

    /* ========================================================================
       2. NAVEGACIÓN ENTRE INTERFACES (SPA)
       ======================================================================== */
    const navButtons = document.querySelectorAll('[data-view]');
    const viewSections = {
        empleos: document.getElementById('view-empleos'),
        capacitaciones: document.getElementById('view-capacitaciones'),
        transicion: document.getElementById('view-transicion')
    };

    function switchView(targetView) {
        if (!viewSections[targetView]) return;
        state.activeView = targetView;

        // Mostrar solo la sección correspondiente
        Object.entries(viewSections).forEach(([key, section]) => {
            section.classList.toggle('hidden', key !== targetView);
        });

        // Resaltar ítem activo en la barra azul
        document.querySelectorAll('.nav-item').forEach(btn => {
            const isMatch = btn.dataset.view === targetView && btn.textContent.trim() !== 'Inicio';
            btn.classList.toggle('active', isMatch);
            if (isMatch) {
                btn.setAttribute('aria-current', 'page');
            } else {
                btn.removeAttribute('aria-current');
            }
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            switchView(btn.dataset.view);
        });
    });

    // Menú desplegable de Usuario
    const userProfileBtn = document.getElementById('userProfileBtn');
    const userDropdown = document.getElementById('userDropdown');
    userProfileBtn.addEventListener('click', () => {
        const isHidden = userDropdown.classList.toggle('hidden');
        userProfileBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    /* ========================================================================
       3. SEGMENTO 1: MI PRIMER EMPLEO (RENDERIZADO Y FILTROS)
       ======================================================================== */
    const jobsGrid = document.getElementById('jobsGrid');
    const jobCountText = document.getElementById('jobCountText');

    function renderJobs() {
        const query = document.getElementById('jobSearchInput').value.toLowerCase().trim();
        const typeVal = document.getElementById('filterJobType').value;
        const modVal = document.getElementById('filterJobModality').value;
        const levelVal = document.getElementById('filterJobLevel').value;
        const deadlineVal = document.getElementById('filterJobDeadline').value;
        const sortVal = document.getElementById('sortJobsSelect').value;

        let filtered = jobsData.filter(job => {
            const matchesText = !query ||
                job.title.toLowerCase().includes(query) ||
                job.company.toLowerCase().includes(query) ||
                job.description.toLowerCase().includes(query);
            const matchesType = !typeVal || job.type === typeVal;
            const matchesMod = !modVal || job.modality === modVal;
            const matchesLevel = !levelVal || job.level === levelVal;
            const matchesDeadline = !deadlineVal || job.deadlineGroup === deadlineVal;
            return matchesText && matchesType && matchesMod && matchesLevel && matchesDeadline;
        });

        if (sortVal === 'afinidad') {
            filtered.sort((a, b) => b.affinity - a.affinity);
        }

        // Mostrar contador (12 oportunidades base cuando no hay filtros restrictivos)
        const isDefaultState = !query && !typeVal && !modVal && !levelVal && !deadlineVal;
        jobCountText.textContent = isDefaultState
            ? '12 oportunidades encontradas'
            : `${filtered.length} oportunidades encontradas`;

        if (filtered.length === 0) {
            jobsGrid.innerHTML = `
        <div class="white-card" style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
          <p>No encontramos ofertas con esos filtros exactos.</p>
          <button type="button" class="btn-primary" style="margin-top: 0.75rem;" onclick="document.getElementById('clearJobFiltersBtn').click()">Restablecer búsqueda</button>
        </div>
      `;
            return;
        }

        jobsGrid.innerHTML = filtered.slice(0, 4).map(job => {
            const isApplied = state.appliedJobs.has(job.id);
            return `
        <article class="job-card">
          <div>
            <h3 class="job-card-title">${job.title}</h3>
            <p class="job-card-company">${job.company}</p>
            <div class="job-tags-row">
              <span class="job-tag">${job.modality}</span>
              <span class="job-tag">${job.level}</span>
              <span class="job-tag">${job.deadline}</span>
            </div>
          </div>

          <div class="job-card-footer">
            <span class="affinity-badge">${job.affinity}% de afinidad</span>
            <div class="job-card-btns">
              <button type="button" class="btn-primary apply-job-btn" data-id="${job.id}" ${isApplied ? 'disabled style="opacity:0.75;"' : ''}>
                ${isApplied ? 'Postulado ✓' : 'Postular'}
              </button>
              <button type="button" class="btn-white-select details-job-btn" data-id="${job.id}">
                Ver detalles
              </button>
            </div>
          </div>
        </article>
      `;
        }).join('');
    }

    document.getElementById('jobSearchBtn').addEventListener('click', renderJobs);
    document.getElementById('jobSearchInput').addEventListener('input', renderJobs);
    ['filterJobType', 'filterJobModality', 'filterJobLevel', 'filterJobDeadline', 'sortJobsSelect'].forEach(id => {
        document.getElementById(id).addEventListener('change', renderJobs);
    });

    document.getElementById('clearJobFiltersBtn').addEventListener('click', () => {
        document.getElementById('jobSearchInput').value = '';
        document.getElementById('filterJobType').value = '';
        document.getElementById('filterJobModality').value = '';
        document.getElementById('filterJobLevel').value = '';
        document.getElementById('filterJobDeadline').value = '';
        renderJobs();
        showToast('Filtros restablecidos.');
    });

    // Delegación de eventos para Postular y Ver Detalles
    jobsGrid.addEventListener('click', (e) => {
        const applyBtn = e.target.closest('.apply-job-btn');
        const detailBtn = e.target.closest('.details-job-btn');

        if (applyBtn) {
            const id = Number(applyBtn.dataset.id);
            const job = jobsData.find(j => j.id === id);
            state.appliedJobs.add(id);
            renderJobs();
            showToast(`¡Postulación enviada con éxito a ${job.company}!`);
        }

        if (detailBtn) {
            const id = Number(detailBtn.dataset.id);
            const job = jobsData.find(j => j.id === id);
            openModal(
                job.title,
                `<p><strong>Empresa:</strong> ${job.company}</p>
         <p><strong>Modalidad y Nivel:</strong> ${job.modality} • ${job.level} (${job.type})</p>
         <p><strong>Compatibilidad IA:</strong> <span style="color:#087F5B;font-weight:600;">${job.affinity}% de afinidad</span></p>
         <p>${job.description}</p>`,
                `<button type="button" class="btn-white-select" id="modalCloseAction">Cerrar</button>
         <button type="button" class="btn-primary" id="modalApplyAction">Postular ahora</button>`
            );
            document.getElementById('modalCloseAction').onclick = closeModal;
            document.getElementById('modalApplyAction').onclick = () => {
                state.appliedJobs.add(id);
                renderJobs();
                closeModal();
                showToast(`Postulación confirmada para ${job.title}.`);
            };
        }
    });

    // Explicación "¿Cómo se generan?" y "Editar preferencias"
    document.getElementById('howGeneratedBtn').addEventListener('click', () => {
        openModal(
            '¿Cómo se generan estas recomendaciones? (Simulación IA)',
            `<p>Nuestro modelo simulado de emparejamiento analiza tres variables clave de tu perfil:</p>
       <ul style="padding-left: 1.2rem; display:flex; flex-direction:column; gap:0.4rem;">
         <li><strong>Formación académica:</strong> ${state.userCareer}.</li>
         <li><strong>Habilidades validadas:</strong> ${state.userSkills.join(', ')}.</li>
         <li><strong>Nivel de experiencia:</strong> Puestos de entrada y prácticas sin barreras de experiencia previa.</li>
       </ul>
       <p style="font-size:0.82rem; color:#52606D;">Nota: Esta función es una simulación interactiva diseñada para demostrar transparencia algorítmica.</p>`,
            `<button type="button" class="btn-primary" id="modalOkBtn">Entendido</button>`
        );
        document.getElementById('modalOkBtn').onclick = closeModal;
    });

    document.getElementById('editPreferencesBtn').addEventListener('click', () => {
        openModal(
            'Editar preferencias de recomendación',
            `<label class="field-label">Carrera o especialidad</label>
       <input type="text" id="prefCareerInput" class="search-input" style="padding-left:0.8rem;" value="${state.userCareer}">
       <label class="field-label">Habilidades principales (separadas por coma)</label>
       <input type="text" id="prefSkillsInput" class="search-input" style="padding-left:0.8rem;" value="${state.userSkills.join(', ')}">`,
            `<button type="button" class="btn-white-select" id="cancelPrefBtn">Cancelar</button>
       <button type="button" class="btn-primary" id="savePrefBtn">Guardar cambios</button>`
        );
        document.getElementById('cancelPrefBtn').onclick = closeModal;
        document.getElementById('savePrefBtn').onclick = () => {
            const newCareer = document.getElementById('prefCareerInput').value.trim() || 'Administración';
            const newSkills = document.getElementById('prefSkillsInput').value.trim() || 'Excel, Comunicación';
            state.userCareer = newCareer;
            state.userSkills = newSkills.split(',').map(s => s.trim()).filter(Boolean);
            document.getElementById('aiUserSummary').innerHTML =
                `Sugerencias basadas en tu carrera (<strong>${state.userCareer}</strong>) y tus habilidades (<strong>${state.userSkills.join(', ')}</strong>).`;
            closeModal();
            showToast('Preferencias actualizadas. Recomendaciones recalibradas.');
        };
    });

    /* ========================================================================
       4. SEGMENTO 2: CAPACITACIONES (RENDERIZADO Y FILTROS LATERALES)
       ======================================================================== */
    const programsList = document.getElementById('programsList');

    function getCheckedValues(name) {
        return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(el => el.value);
    }

    function renderPrograms() {
        const query = document.getElementById('capSearchInput').value.toLowerCase().trim();
        const areas = getCheckedValues('capArea');
        const modalities = getCheckedValues('capModality');
        const durations = getCheckedValues('capDuration');
        const costs = getCheckedValues('capCost');

        const filtered = programsData.filter(prog => {
            const matchText = !query || prog.title.toLowerCase().includes(query) || prog.description.toLowerCase().includes(query);
            const matchArea = areas.length === 0 || areas.includes(prog.area);
            const matchMod = modalities.length === 0 || modalities.includes(prog.modality);
            const matchDur = durations.length === 0 || durations.includes(prog.durationCategory);
            const matchCost = costs.length === 0 || costs.includes(prog.cost);
            return matchText && matchArea && matchMod && matchDur && matchCost;
        });

        if (filtered.length === 0) {
            programsList.innerHTML = `
        <div class="white-card" style="text-align:center; padding:2rem;">
          <p>No hay programas que coincidan con los filtros seleccionados.</p>
          <button type="button" class="btn-primary" style="margin-top:0.75rem;" onclick="document.getElementById('clearCapFiltersBtn').click()">Limpiar filtros</button>
        </div>
      `;
            return;
        }

        programsList.innerHTML = filtered.map(prog => {
            const isSaved = state.savedPrograms.has(prog.id);
            return `
        <article class="program-card">
          <div class="program-info-col">
            <h3 class="program-title">${prog.title}</h3>
            <p class="program-meta-line">
              Duración: <strong>${prog.duration}</strong> | Modalidad: <strong>${prog.modality}</strong> |
              <span class="program-affinity">${prog.affinity}% afinidad</span>
            </p>
            <p class="program-desc">${prog.description}</p>
          </div>

          <div class="program-action-col">
            <div class="suggested-progress-header">
              <span>Tu avance sugerido</span>
              <span>${prog.progress}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${prog.progress}%;"></div>
            </div>
            <div class="program-btns-row">
              <button type="button" class="btn-primary view-program-btn" data-id="${prog.id}">Ver programa</button>
              <button type="button" class="btn-bookmark ${isSaved ? 'saved' : ''}" data-id="${prog.id}" aria-label="Guardar programa" title="${isSaved ? 'Guardado' : 'Guardar programa'}">
                ${isSaved ? '★ Guardado' : '☆'}
              </button>
            </div>
          </div>
        </article>
      `;
        }).join('');
    }

    document.getElementById('capSearchBtn').addEventListener('click', renderPrograms);
    document.getElementById('capSearchInput').addEventListener('input', renderPrograms);
    document.querySelectorAll('.cap-sidebar-25 input[type="checkbox"]').forEach(cb => {
        cb.addEventListener('change', renderPrograms);
    });

    document.getElementById('clearCapFiltersBtn').addEventListener('click', () => {
        document.getElementById('capSearchInput').value = '';
        document.querySelectorAll('.cap-sidebar-25 input[type="checkbox"]').forEach(cb => cb.checked = false);
        renderPrograms();
        showToast('Filtros de capacitación limpios.');
    });

    document.getElementById('adjustCapRecsBtn').addEventListener('click', () => {
        openModal(
            'Ajustar recomendaciones de capacitación (Simulación IA)',
            `<p>Selecciona tu prioridad de aprendizaje para recalibrar el porcentaje de afinidad:</p>
       <select id="capPrioritySelect" class="btn-white-select full-w">
         <option value="empleabilidad">Máxima empleabilidad rápida (Certificaciones cortas)</option>
         <option value="liderazgo">Crecimiento hacia roles de coordinación</option>
         <option value="gratuito">Priorizar programas 100% gratuitos</option>
       </select>`,
            `<button type="button" class="btn-primary" id="applyCapPrefBtn">Aplicar ajuste</button>`
        );
        document.getElementById('applyCapPrefBtn').onclick = () => {
            const val = document.getElementById('capPrioritySelect').value;
            document.getElementById('capAiBannerDesc').textContent =
                val === 'gratuito'
                    ? 'Priorizando programas gratuitos de alto impacto para fortalecer tu CV sin costo.'
                    : 'Recalibrado según tu meta de empleabilidad rápida en el mercado actual.';
            closeModal();
            showToast('Recomendaciones de capacitación actualizadas.');
        };
    });

    programsList.addEventListener('click', (e) => {
        const saveBtn = e.target.closest('.btn-bookmark');
        const viewBtn = e.target.closest('.view-program-btn');

        if (saveBtn) {
            const id = Number(saveBtn.dataset.id);
            if (state.savedPrograms.has(id)) {
                state.savedPrograms.delete(id);
                showToast('Programa removido de tus guardados.');
            } else {
                state.savedPrograms.add(id);
                showToast('Programa guardado en tu lista.');
            }
            renderPrograms();
        }

        if (viewBtn) {
            const id = Number(viewBtn.dataset.id);
            const prog = programsData.find(p => p.id === id);
            openModal(
                prog.title,
                `<p><strong>Área:</strong> ${prog.area} • <strong>Costo:</strong> ${prog.cost}</p>
         <p><strong>Duración:</strong> ${prog.duration} (${prog.modality})</p>
         <p>${prog.description}</p>
         <p style="color:#087F5B; font-weight:600;">Avance sugerido actual: ${prog.progress}%</p>`,
                `<button type="button" class="btn-white-select" id="closeProgModal">Cerrar</button>
         <button type="button" class="btn-primary" id="startProgModal">Continuar aprendizaje</button>`
            );
            document.getElementById('closeProgModal').onclick = closeModal;
            document.getElementById('startProgModal').onclick = () => {
                prog.progress = Math.min(100, prog.progress + 25);
                renderPrograms();
                closeModal();
                showToast(`¡Avance actualizado al ${prog.progress}%!`);
            };
        }
    });

    /* ========================================================================
       5. SEGMENTO 3: TRANSICIÓN LABORAL
       ======================================================================== */
    const transSectorSelect = document.getElementById('transSectorSelect');
    const transGoalSelect = document.getElementById('transGoalSelect');
    const transPercentValue = document.getElementById('transPercentValue');
    const transCircleProgress = document.getElementById('transCircleProgress');
    const keyRecText = document.getElementById('keyRecText');

    const sectorConfigs = {
        'Análisis de datos': {
            percent: 72,
            rec: 'Tu base en <strong>Administración y Excel</strong> cubre el 72% de las competencias analíticas iniciales. Reforzar SQL y visualización de datos acelerará tu inserción en 6 semanas.'
        },
        'Gestión de Producto': {
            percent: 68,
            rec: 'Tu experiencia en <strong>comunicación y coordinación</strong> es altamente transferible. Incorporar métricas de producto y descubrimiento ágil completará tu perfil.'
        },
        'Marketing Digital': {
            percent: 76,
            rec: 'Cuentas con un <strong>76% de afinidad</strong> gracias a tu enfoque comercial. Certificarte en analítica web y pauta digital te posicionará rápidamente.'
        },
        'Experiencia de Usuario (UX)': {
            percent: 64,
            rec: 'Tu empatía y análisis de procesos suman un <strong>64% de compatibilidad</strong>. Te sugerimos iniciar con investigación de usuarios y prototipado.'
        }
    };

    transSectorSelect.addEventListener('change', () => {
        const cfg = sectorConfigs[transSectorSelect.value] || sectorConfigs['Análisis de datos'];
        transPercentValue.textContent = `${cfg.percent}%`;
        transCircleProgress.setAttribute('aria-valuenow', cfg.percent);
        transCircleProgress.style.background = `conic-gradient(var(--color-emerald) ${cfg.percent}%, #E6E2D6 0)`;
        keyRecText.innerHTML = cfg.rec;
        showToast(`Perfil recalculado para ${transSectorSelect.value}.`);
    });

    // Stepper interactivo
    document.querySelectorAll('.step-item').forEach(stepBtn => {
        stepBtn.addEventListener('click', () => {
            document.querySelectorAll('.step-item').forEach(b => b.classList.remove('active'));
            stepBtn.classList.add('active');
        });
    });

    // Ver habilidades relacionadas
    document.getElementById('viewTransferableBtn').addEventListener('click', () => {
        openModal(
            'Habilidades transferibles detectadas',
            `<p>Competencias de tu perfil actual aplicables a <strong>${transSectorSelect.value}</strong>:</p>
       <ul style="padding-left:1.2rem; display:flex; flex-direction:column; gap:0.45rem;">
         <li><strong>Análisis cuantitativo en Excel:</strong> Nivel Intermedio-Alto (Compatibilidad 90%)</li>
         <li><strong>Comunicación ejecutiva y síntesis:</strong> Nivel Alto (Compatibilidad 85%)</li>
         <li><strong>Gestión de indicadores KPI:</strong> Nivel Intermedio (Compatibilidad 75%)</li>
       </ul>`,
            `<button type="button" class="btn-primary" id="closeSkillsModal">Cerrar</button>`
        );
        document.getElementById('closeSkillsModal').onclick = closeModal;
    });

    // Acciones de la Ruta de Capacitación por IA
    document.getElementById('acceptRoadmapBtn').addEventListener('click', () => {
        state.roadmapAccepted = true;
        state.roadmapProgress = 33;
        document.getElementById('roadmapProgressStats').textContent = '33% • 1 de 3 cursos';
        document.getElementById('roadmapProgressBar').style.width = '33%';
        showToast('¡Ruta aceptada! Iniciaste el Paso 1: Excel Avanzado.');
    });

    document.getElementById('editRoadmapBtn').addEventListener('click', () => {
        openModal(
            'Personalizar Ruta de Capacitación (Control de Usuario)',
            `<p>Puedes ajustar el orden o reemplazar módulos según tu disponibilidad:</p>
       <label class="checkbox-square-item"><input type="checkbox" checked><span class="custom-square"></span><span>Paso 1: Excel Avanzado (8h)</span></label>
       <label class="checkbox-square-item"><input type="checkbox" checked><span class="custom-square"></span><span>Paso 2: Fundamentos de SQL (12h)</span></label>
       <label class="checkbox-square-item"><input type="checkbox" checked><span class="custom-square"></span><span>Paso 3: Power BI Ejecutivo (10h)</span></label>`,
            `<button type="button" class="btn-white-select" id="cancelEditRoute">Cancelar</button>
       <button type="button" class="btn-primary" id="saveEditRoute">Guardar ruta</button>`
        );
        document.getElementById('cancelEditRoute').onclick = closeModal;
        document.getElementById('saveEditRoute').onclick = () => {
            closeModal();
            showToast('Ruta personalizada guardada.');
        };
    });

    document.getElementById('rejectRoadmapBtn').addEventListener('click', () => {
        document.getElementById('roadmapProgressStats').textContent = '0% • 0 de 3 cursos';
        document.getElementById('roadmapProgressBar').style.width = '0%';
        showToast('Ruta descartada. Puedes generar una nueva ajustando tu sector.');
    });

    // Otras funcionalidades inferiores
    document.querySelectorAll('.func-trigger').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.textContent.trim();
            if (action.includes('certificación')) {
                switchView('capacitaciones');
                showToast('Mostrando programas de certificación disponibles.');
            } else {
                openModal(
                    action,
                    `<p>Herramienta interactiva de exploración para <strong>${transGoalSelect.value}</strong>.</p>
           <p>Demanda proyectada en Perú: <strong>+24% anual</strong> en puestos híbridos y remotos.</p>`,
                    `<button type="button" class="btn-primary" id="closeFuncModal">Listo</button>`
                );
                document.getElementById('closeFuncModal').onclick = closeModal;
            }
        });
    });

    /* ========================================================================
       6. ASISTENTE DE IA PERSISTENTE (ESQUINA INFERIOR DERECHA - SIMULACIÓN)
       ======================================================================== */
    const aiToggleBtn = document.getElementById('aiToggleBtn');
    const aiChatPanel = document.getElementById('aiChatPanel');
    const closeAiChatBtn = document.getElementById('closeAiChatBtn');
    const aiChatMessages = document.getElementById('aiChatMessages');
    const aiChatForm = document.getElementById('aiChatForm');
    const aiChatInput = document.getElementById('aiChatInput');

    function toggleAiChat(forceOpen = null) {
        const willOpen = forceOpen !== null ? forceOpen : aiChatPanel.classList.contains('hidden');
        aiChatPanel.classList.toggle('hidden', !willOpen);
        aiToggleBtn.setAttribute('aria-expanded', String(willOpen));
        if (willOpen) aiChatInput.focus();
    }

    aiToggleBtn.addEventListener('click', () => toggleAiChat());
    closeAiChatBtn.addEventListener('click', () => toggleAiChat(false));

    const simulatedResponses = {
        'Encontrar empleos ideales':
            'Basado en tu perfil de Administración y Excel, tus 2 mejores opciones hoy son: <strong>Practicante Preprofesional de Administración (95% afinidad)</strong> y <strong>Asistente Junior de Operaciones (91% afinidad)</strong>.',
        'Mejora tu CV':
            'Consejo clave para tu CV: Cuantifica tus logros con Excel (ej. <em>"Reduje en 20% el tiempo de consolidación de reportes semanales"</em>) y coloca tus habilidades técnicas en el tercio superior.',
        'Sugerir Cursos':
            'Para potenciar tu perfil administrativo hacia análisis de datos, te recomiendo iniciar con <strong>Análisis de Datos Empresariales con Power BI (8 semanas, Gratuito)</strong>.'
    };

    function appendChatMessage(text, sender = 'bot') {
        const msgDiv = document.createElement('div');
        msgDiv.className = `ai-msg-bubble ${sender}`;
        msgDiv.innerHTML = sender === 'bot'
            ? `<span style="font-size:0.7rem;color:#087F5B;font-weight:600;display:block;margin-bottom:2px;">Respuesta simulada de IA:</span>${text}`
            : text;
        aiChatMessages.appendChild(msgDiv);
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    }

    aiChatMessages.addEventListener('click', (e) => {
        const optBtn = e.target.closest('.ai-option-btn');
        if (optBtn) {
            const prompt = optBtn.dataset.prompt;
            appendChatMessage(prompt, 'user');
            setTimeout(() => {
                appendChatMessage(simulatedResponses[prompt] || 'Aquí tienes una recomendación personalizada según tu vista actual.');
            }, 300);
        }
    });

    aiChatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const userText = aiChatInput.value.trim();
        if (!userText) return;
        appendChatMessage(userText, 'user');
        aiChatInput.value = '';

        setTimeout(() => {
            let reply = `He analizado tu consulta sobre <em>"${userText}"</em> en la sección <strong>${state.activeView.toUpperCase()}</strong>. Te sugiero filtrar por modalidad Remota o revisar las rutas sugeridas con mayor afinidad.`;
            if (userText.toLowerCase().includes('cv')) reply = simulatedResponses['Mejora tu CV'];
            if (userText.toLowerCase().includes('curso')) reply = simulatedResponses['Sugerir Cursos'];
            if (userText.toLowerCase().includes('empleo') || userText.toLowerCase().includes('trabajo')) reply = simulatedResponses['Encontrar empleos ideales'];
            appendChatMessage(reply, 'bot');
        }, 350);
    });

    /* ========================================================================
       7. UTILIDADES DE MODAL Y NOTIFICACIONES
       ======================================================================== */
    const appModal = document.getElementById('appModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const modalFooter = document.getElementById('modalFooter');

    function openModal(title, bodyHtml, footerHtml) {
        modalTitle.textContent = title;
        modalBody.innerHTML = bodyHtml;
        modalFooter.innerHTML = footerHtml;
        appModal.classList.remove('hidden');
    }

    function closeModal() {
        appModal.classList.add('hidden');
    }

    document.getElementById('closeModalBtn').addEventListener('click', closeModal);
    appModal.addEventListener('click', (e) => {
        if (e.target === appModal) closeModal();
    });

    let toastTimer;
    function showToast(message) {
        const toast = document.getElementById('toastNotification');
        toast.textContent = message;
        toast.classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.add('hidden'), 3200);
    }

    // Inicializar vistas
    renderJobs();
    renderPrograms();
});
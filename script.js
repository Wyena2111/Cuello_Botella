document.addEventListener('DOMContentLoaded', () => {
    // ================= 1. DATASET POR CENTRO Y CONSOLIDADO =================
    const DATOS_POR_CENTRO = {
        ALL: {
            etiqueta: 'Todos los Centros',
            visitasProgramadas: 860544,
            pacientesDistintos: 59004,
            totalAtendidas: 547736,
            pctAtendidas: 63.65,
            citasNoProgramadas: 140774,
            noProgAtendidas: 134205,
            pctSinCita: 24.50,
            tiempoPromEspera: 95.45,
            medianaSeguro: 14.07,
            medianaCaja: 0.08,
            p90Atendidos: 173.90,
            p90Profesionales: 89.18,
            totalNoAtendidas: 312808,
            pctNoAtendidas: 36.35,
            totalInasistencias: 168019,
            pctInasistenciaTotal: 19.52,
            pctInasistenciaVigentes: 21.75
        },
        'SANTO DOMINGO': {
            etiqueta: 'SANTO DOMINGO',
            visitasProgramadas: 618106,
            pacientesDistintos: 46771,
            totalAtendidas: 393590,
            pctAtendidas: 63.68,
            citasNoProgramadas: 89799,
            noProgAtendidas: 85555,
            pctSinCita: 21.74,
            tiempoPromEspera: 96.80,
            medianaSeguro: 13.95,
            medianaCaja: 0.18,
            p90Atendidos: 175.40,
            p90Profesionales: 88.60,
            totalNoAtendidas: 224516,
            pctNoAtendidas: 36.32,
            totalInasistencias: 124253,
            pctInasistenciaTotal: 20.10,
            pctInasistenciaVigentes: 22.12
        },
        SANTIAGO: {
            etiqueta: 'SANTIAGO',
            visitasProgramadas: 138955,
            pacientesDistintos: 6543,
            totalAtendidas: 87830,
            pctAtendidas: 63.21,
            citasNoProgramadas: 15988,
            noProgAtendidas: 14964,
            pctSinCita: 17.04,
            tiempoPromEspera: 88.20,
            medianaSeguro: 8.40,
            medianaCaja: 1.45,
            p90Atendidos: 161.15,
            p90Profesionales: 94.30,
            totalNoAtendidas: 51125,
            pctNoAtendidas: 36.79,
            totalInasistencias: 25707,
            pctInasistenciaTotal: 18.50,
            pctInasistenciaVigentes: 22.02
        },
        AZUA: {
            etiqueta: 'AZUA',
            visitasProgramadas: 103483,
            pacientesDistintos: 5888,
            totalAtendidas: 66316,
            pctAtendidas: 64.08,
            citasNoProgramadas: 34987,
            noProgAtendidas: 33686,
            pctSinCita: 50.80,
            tiempoPromEspera: 99.10,
            medianaSeguro: 19.88,
            medianaCaja: 0.07,
            p90Atendidos: 182.60,
            p90Profesionales: 84.15,
            totalNoAtendidas: 37167,
            pctNoAtendidas: 35.92,
            totalInasistencias: 18059,
            pctInasistenciaTotal: 17.45,
            pctInasistenciaVigentes: 19.22
        }
    };

    const ORDEN_CENTROS = ['SANTO DOMINGO', 'SANTIAGO', 'AZUA'];

    // ================= 2. CÓMO TERMINARON LAS VISITAS PROGRAMADAS =================
    const ESTADOS_TERMINACION = [
        { key: 'atendida',      label: 'Atendida',                    color: '#076c82', textColor: '#ffffff' },
        { key: 'inasistencia',  label: 'Inasistencia',                color: '#ef5a00', textColor: '#ffffff' },
        { key: 'reemplazada',   label: 'Reemplazada el mismo día',    color: '#efc68d', textColor: '#1f2937' },
        { key: 'reprogramada',  label: 'Reprogramada o cancelada',    color: '#9aa7b8', textColor: '#ffffff' },
        { key: 'sinAtender',    label: 'Llegó sin ser atendida',      color: '#c8102e', textColor: '#ffffff' }
    ];

    const TERMINACION_POR_CENTRO = {
        'SANTO DOMINGO': { atendida: 63.7, inasistencia: 20.1, reemplazada: 6.3, reprogramada: 9.1,  sinAtender: 0.8 },
        SANTIAGO:        { atendida: 63.2, inasistencia: 18.5, reemplazada: 2.3, reprogramada: 16.0, sinAtender: 0.0 },
        AZUA:            { atendida: 64.1, inasistencia: 17.5, reemplazada: 9.2, reprogramada: 9.2,  sinAtender: 0.0 }
    };

    // ================= 3. PIRÁMIDE POBLACIONAL (SOLO %) =================
    const PIRAMIDE_POR_CENTRO = {
        ALL: [
            { rango: '60+',   M: 81324,  F: 148004 },
            { rango: '30-59', M: 93310,  F: 192430 },
            { rango: '15-29', M: 32093,  F: 25084  },
            { rango: '5-14',  M: 106650, F: 54382  },
            { rango: '0-4',   M: 82069,  F: 45201  }
        ],
        'SANTO DOMINGO': [
            { rango: '60+',   M: 58412,  F: 106311 },
            { rango: '30-59', M: 67025,  F: 138222 },
            { rango: '15-29', M: 23052,  F: 18018  },
            { rango: '5-14',  M: 76607,  F: 39063  },
            { rango: '0-4',   M: 58950,  F: 32449  }
        ],
        SANTIAGO: [
            { rango: '60+',   M: 13131,  F: 23899  },
            { rango: '30-59', M: 15067,  F: 31073  },
            { rango: '15-29', M: 5182,   F: 4050   },
            { rango: '5-14',  M: 17221,  F: 8781   },
            { rango: '0-4',   M: 13252,  F: 7299   }
        ],
        AZUA: [
            { rango: '60+',   M: 9781,   F: 17794  },
            { rango: '30-59', M: 11218,  F: 23135  },
            { rango: '15-29', M: 3859,   F: 3016   },
            { rango: '5-14',  M: 12822,  F: 6538   },
            { rango: '0-4',   M: 9867,   F: 5453   }
        ]
    };

    // ================= 4. HORA CITADA VS LLEGADA (CONSOLIDADO) =================
    const PUNTUALIDAD_BASE = [
        { departamento: 'Terapia Ocupacional',  min_cita: 600, min_llegada: 567, diff: -33 },
        { departamento: 'Terapia Física',      min_cita: 600, min_llegada: 591, diff: -9  },
        { departamento: 'Psicología',          min_cita: 600, min_llegada: 572, diff: -28 },
        { departamento: 'Médicos Especialistas', min_cita: 600, min_llegada: 572, diff: -28 }
    ];

    function minsAHoraStr(m) {
        const h = Math.floor(m / 60);
        const mins = Math.round(m % 60);
        const periodo = h < 12 ? 'AM' : 'PM';
        const h12 = h === 0 ? 12 : (h > 12 ? h - 12 : h);
        return `${String(h12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${periodo}`;
    }

    // ================= 5. MAPA DE CALOR DÍA × HORA (6:00 - 17:00) =================
    const ORDEN_DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const HORAS_RANGO = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17];

    const MATRIZ_HORARIA_BASE = {
        'Lunes':     [56,  10600, 30200, 28600, 22600, 14300, 8100, 15700, 18200, 9900,  2600, 28],
        'Martes':    [28,  10500, 30200, 28300, 22800, 15700, 9100, 16100, 18900, 10300, 2400, 19],
        'Miércoles': [65,  11600, 31400, 29800, 24600, 15400, 9500, 15800, 19500, 10500, 2800, 25],
        'Jueves':    [299, 9600,  29000, 26800, 21000, 13500, 7683, 16600, 16600, 9700,  2200, 11],
        'Viernes':   [102, 10800, 30300, 27800, 23400, 14500, 7800, 13100, 17100, 9700,  2500, 15],
        'Sábado':    [44,  5300,  18700, 17200, 11300, 3600,  207,  2,     4,     1,     0,    0]
    };

    const ESCALA_CALOR_HORARIA = [
        { stop: 0.00, color: '#d9eaf7' },
        { stop: 0.15, color: '#89bce0' },
        { stop: 0.35, color: '#9ec3c4' },
        { stop: 0.55, color: '#fae08b' },
        { stop: 0.78, color: '#f26d3d' },
        { stop: 1.00, color: '#b31b2c' }
    ];

    // ================= 6. CUELLO DE BOTELLA P90 ESPERA LLEGADA =================
    const HORAS_CB8 = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
    const CB8_MATRIZ_BASE = {
        'Lunes':     [46.8, 85.5, 126.5, 132.7, 136.8, 138.6, 134.6, 116.2, 84.8, 78.7, 86.0,  20.0, null, null],
        'Martes':    [40.1, 72.2, 128.8, 138.1, 137.0, 137.5, 130.4, 129.5, 91.2, 80.6, 77.0,  25.2, null, null],
        'Miércoles': [47.6, 79.3, 144.8, 143.2, 143.3, 141.8, 156.5, 120.1, 94.9, 85.0, 100.3, 30.4, null, null],
        'Jueves':    [25.0, 76.0, 144.2, 148.0, 138.0, 129.4, 150.5, 121.4, 93.8, 84.0, 81.7,  54.2, null, null],
        'Viernes':   [47.4, 78.1, 136.9, 141.4, 150.4, 135.6, 129.6, 93.4,  77.3, 78.5, 84.6,  21.8, null, null],
        'Sábado':    [54.9, 76.2, 158.9, 138.8, 105.6, 87.1,  180.4, null,  null, null, null,  null, null, null]
    };

    const ESCALA_YLORRD = [
        { stop: 0.00, color: '#ffffcc' },
        { stop: 0.25, color: '#fd8d3c' },
        { stop: 0.50, color: '#f03b20' },
        { stop: 0.75, color: '#bd0026' },
        { stop: 1.00, color: '#800026' }
    ];

    // ================= 7. CURVA DE CONGESTIÓN POR CENTRO =================
    const CB10_CONFIG = {
        'SANTO DOMINGO': {
            color: '#0f766e',
            xMax: 600,
            xTicks: [0, 200, 400, 600],
            coef: [-0.00028, 0.32, 36],
            seed: 11,
            nPuntos: 360,
            xMinP: 5,
            xMaxP: 575,
            sigma: 32
        },
        SANTIAGO: {
            color: '#2563eb',
            xMax: 100,
            xTicks: [0, 50, 100],
            coef: [0.0042, -0.22, 55],
            seed: 22,
            nPuntos: 320,
            xMinP: 3,
            xMaxP: 108,
            sigma: 24
        },
        AZUA: {
            color: '#ea580c',
            xMax: 150,
            xTicks: [0, 50, 100, 150],
            coef: [-0.0052, 1.18, 32],
            seed: 33,
            nPuntos: 380,
            xMinP: 3,
            xMaxP: 152,
            sigma: 58
        }
    };

    function crearRng(seed) {
        let s = seed % 2147483647;
        if (s <= 0) s += 2147483646;
        return () => {
            s = (s * 16807) % 2147483647;
            return (s - 1) / 2147483646;
        };
    }

    function obtenerSerieCB10(centro) {
        const cfg = CB10_CONFIG[centro];
        const rand = crearRng(cfg.seed);
        const puntos = [];
        for (let i = 0; i < cfg.nPuntos; i++) {
            const u = (rand() + rand()) / 2;
            const x = Math.round(cfg.xMinP + u * (cfg.xMaxP - cfg.xMinP));
            const yBase = cfg.coef[0] * x * x + cfg.coef[1] * x + cfg.coef[2];
            const gauss = (rand() + rand() + rand() - 1.5) * 1.5;
            const y = Math.max(2, Math.min(435, Number((yBase + gauss * cfg.sigma).toFixed(1))));
            puntos.push({ x, y });
        }
        return { ...cfg, puntos };
    }

    // ================= 8. PERCENTIL 90 SEMANAL FRENTE A SU CERCA DE TUKEY =================
    const TUKEY_CONFIG = {
        tiempo_total: {
            label: 'Tiempo total',
            yMax: 215,
            yTicks: [0, 50, 100, 150, 200],
            fenceBase: 188.3,
            refBase: [170, 164, 153, 164, 158, 159, 160, 156, 160, 170, 156, 157, 158, 155, 163, 163, 178, 172, 171, 173, 171, 168, 168, 171, 171],
            anaBase: [175, 175, 179, 175, 181, 181, 173, 183, 168, 171, 176, 181, 184, 190, 175, 183, 190, 189, 187, 178, 178, 189, 184, 181],
            epIndices: [13, 16, 17, 21]
        },
        espera_cita: {
            label: 'Espera cita',
            yMax: 130,
            yTicks: [0, 20, 40, 60, 80, 100, 120],
            fenceBase: 115.7,
            refBase: [101, 91, 74, 88, 83, 88, 84, 86, 87, 95, 82, 74, 70, 79, 85, 92, 102, 97, 98, 102, 97, 91, 96, 95, 97],
            anaBase: [99, 99, 98, 105, 94, 102, 103, 108, 105, 120, 96, 98, 102, 110, 117, 121, 100, 108, 121, 115, 102, 109, 118, 113, 109],
            epIndices: [9, 15, 18]
        },
        espera_profesional: {
            label: 'Espera profesional',
            yMax: 112,
            yTicks: [0, 20, 40, 60, 80, 100],
            fenceBase: 103.0,
            refBase: [90, 89, 82, 81, 86, 87, 89, 83, 82, 92, 87, 80, 81, 91, 92, 91, 100, 92, 88, 94, 83, 84, 91, 94, 97],
            anaBase: [94, 84, 92, 92, 93, 87, 99, 93, 89, 89, 90, 96, 89, 79, 89, 92, 91, 85, 95, 98, 89, 82, 81, 87, 92],
            epIndices: []
        }
    };

    const SEMANAS_REF = [
        '06 Oct 2025', '13 Oct 2025', '20 Oct 2025', '27 Oct 2025',
        '03 Nov 2025', '10 Nov 2025', '17 Nov 2025', '24 Nov 2025',
        '01 Dic 2025', '08 Dic 2025', '15 Dic 2025', '22 Dic 2025', '29 Dic 2025',
        '05 Ene 2026', '12 Ene 2026', '19 Ene 2026', '26 Ene 2026',
        '02 Feb 2026', '09 Feb 2026', '16 Feb 2026', '23 Feb 2026',
        '02 Mar 2026', '09 Mar 2026', '16 Mar 2026', '23 Mar 2026'
    ];

    const SEMANAS_ANA = [
        '30 Mar 2026', '06 Abr 2026', '13 Abr 2026', '20 Abr 2026', '27 Abr 2026',
        '04 May 2026', '11 May 2026', '18 May 2026', '25 May 2026',
        '01 Jun 2026', '08 Jun 2026', '15 Jun 2026', '22 Jun 2026', '29 Jun 2026',
        '06 Jul 2026', '13 Jul 2026', '20 Jul 2026', '27 Jul 2026',
        '03 Ago 2026', '10 Ago 2026', '17 Ago 2026', '24 Ago 2026', '31 Ago 2026',
        '07 Sep 2026', '14 Sep 2026'
    ].slice(0, 24);

    // ================= 9. FORMATEADORES Y ESTADO =================
    const fmtEntero = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
    const fmtDecimal = new Intl.NumberFormat('es-DO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const filterCentro = document.getElementById('filter-centro');
    const filterStatusBadge = document.getElementById('filter-status-badge');
    const btnResetFilters = document.getElementById('btn-reset-filters');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const viewSections = document.querySelectorAll('.view-section');
    const tukeyMetricSelect = document.getElementById('tukey-metric-select');

    const tooltip = document.getElementById('chart-tooltip');
    const extraTooltip = document.getElementById('extra-tooltip');

    const chart1State = {
        mode: 'porcentaje',
        series: { atendidas: true, noAtendidas: true }
    };

    function getMetrics(centroKey) {
        return DATOS_POR_CENTRO[centroKey] || DATOS_POR_CENTRO.ALL;
    }

    // ================= 10. RENDERIZADO DE KPIs =================
    function renderKPIs(centroKey) {
        const d = getMetrics(centroKey);
        filterStatusBadge.textContent = `Vista: ${centroKey === 'ALL' ? 'Todos los Centros' : `Centro: ${d.etiqueta}`}`;

        document.getElementById('kpi-visitas-programadas').textContent = fmtEntero.format(d.visitasProgramadas);
        document.getElementById('kpi-pacientes-distintos').textContent = fmtEntero.format(d.pacientesDistintos);
        document.getElementById('kpi-total-atendidas').textContent = fmtEntero.format(d.totalAtendidas);
        document.getElementById('kpi-pct-atendidas').textContent = `${fmtDecimal.format(d.pctAtendidas)}%`;

        document.getElementById('kpi-citas-no-programadas').textContent = fmtEntero.format(d.citasNoProgramadas);
        document.getElementById('kpi-no-prog-atendidas').textContent = fmtEntero.format(d.noProgAtendidas);
        document.getElementById('kpi-pct-sin-cita').textContent = `${fmtDecimal.format(d.pctSinCita)}%`;

        document.getElementById('kpi-tiempo-prom-espera').innerHTML = `${fmtDecimal.format(d.tiempoPromEspera)} <small>min</small>`;
        document.getElementById('kpi-mediana-seguro').innerHTML = `${fmtDecimal.format(d.medianaSeguro)} <small>min</small>`;
        document.getElementById('kpi-mediana-caja').innerHTML = `${fmtDecimal.format(d.medianaCaja)} <small>min</small>`;
        document.getElementById('kpi-p90-atendidos').innerHTML = `${fmtDecimal.format(d.p90Atendidos)} <small>min</small>`;
        document.getElementById('kpi-p90-profesionales').innerHTML = `${fmtDecimal.format(d.p90Profesionales)} <small>min</small>`;

        document.getElementById('kpi-total-no-atendidas').textContent = fmtEntero.format(d.totalNoAtendidas);
        document.getElementById('kpi-pct-no-atendidas').textContent = `${fmtDecimal.format(d.pctNoAtendidas)}%`;
        document.getElementById('kpi-total-inasistencias').textContent = fmtEntero.format(d.totalInasistencias);
        document.getElementById('kpi-pct-inasistencia-total').textContent = `${fmtDecimal.format(d.pctInasistenciaTotal)}%`;
        document.getElementById('kpi-pct-inasistencia-vigentes').textContent = `${fmtDecimal.format(d.pctInasistenciaVigentes)}%`;

        document.querySelectorAll('.kpi-value').forEach(el => {
            el.classList.remove('kpi-updating');
            void el.offsetWidth;
            el.classList.add('kpi-updating');
        });
    }

    // ================= 11. BARRAS VERTICALES (100% Y CONTEO) =================
    function renderChart1(centroKey) {
        const pillEl = document.getElementById('chart1-centro-pill');
        const yTitleEl = document.getElementById('chart1-y-title');
        const gridLinesEl = document.getElementById('chart1-grid-lines');
        const barsContainerEl = document.getElementById('chart1-bars-container');

        const centros = centroKey === 'ALL' ? ORDEN_CENTROS : [centroKey];
        pillEl.textContent = centroKey === 'ALL' ? 'Todos los Centros' : centroKey;

        const items = centros.map(nombre => {
            const info = getMetrics(nombre);
            const atendidas = chart1State.series.atendidas ? info.totalAtendidas : 0;
            const noAtendidas = chart1State.series.noAtendidas ? info.totalNoAtendidas : 0;
            const total = atendidas + noAtendidas;
            const pctAtend = total > 0 ? Math.round((atendidas / total) * 100) : 0;
            const pctNoAtend = total > 0 ? (100 - pctAtend) : 0;
            return { nombre, atendidas, noAtendidas, total, pctAtend, pctNoAtend };
        });

        const maxConteo = Math.max(...items.map(i => i.total), 1);
        const paso = maxConteo > 300000 ? 100000 : (maxConteo > 80000 ? 25000 : 10000);
        const techoY = chart1State.mode === 'porcentaje' ? 100 : Math.ceil(maxConteo / paso) * paso;
        yTitleEl.textContent = chart1State.mode === 'porcentaje' ? 'Distribución (%)' : 'Cantidad de visitas';

        gridLinesEl.innerHTML = '';
        for (let step = 5; step >= 0; step--) {
            const val = (techoY / 5) * step;
            const row = document.createElement('div');
            row.className = 'grid-line-row';
            const label = document.createElement('span');
            label.className = 'grid-y-label';
            label.textContent = chart1State.mode === 'porcentaje'
                ? `${val}%`
                : (val === 0 ? '0' : `${Math.round(val / 1000)}k`);
            row.appendChild(label);
            gridLinesEl.appendChild(row);
        }

        barsContainerEl.innerHTML = '';
        const alturaDisponiblePx = 236;

        items.forEach(item => {
            const colGroup = document.createElement('div');
            colGroup.className = 'bar-column-group';

            const topTotal = document.createElement('div');
            topTotal.className = 'bar-total-top';
            topTotal.textContent = fmtEntero.format(item.total);

            const totalBarHeightPx = chart1State.mode === 'porcentaje'
                ? alturaDisponiblePx
                : Math.max(18, (item.total / techoY) * alturaDisponiblePx);

            const heightTopPx = item.total > 0 ? (item.noAtendidas / item.total) * totalBarHeightPx : 0;
            const heightBottomPx = item.total > 0 ? (item.atendidas / item.total) * totalBarHeightPx : 0;

            const barStack = document.createElement('div');
            barStack.className = 'bar-stack';

            const segTop = document.createElement('div');
            segTop.className = 'bar-segment seg-top seg-no-atendidas';
            if (chart1State.series.atendidas && chart1State.series.noAtendidas) {
                segTop.classList.add('has-divider');
            }
            segTop.style.height = `${heightTopPx}px`;
            if (heightTopPx >= 18) {
                segTop.textContent = chart1State.mode === 'porcentaje'
                    ? `${item.pctNoAtend}%`
                    : fmtEntero.format(item.noAtendidas);
            }

            const segBottom = document.createElement('div');
            segBottom.className = 'bar-segment seg-atendidas';
            segBottom.style.height = `${heightBottomPx}px`;
            if (heightBottomPx >= 20) {
                segBottom.textContent = chart1State.mode === 'porcentaje'
                    ? `${item.pctAtend}%`
                    : fmtEntero.format(item.atendidas);
            }

            barStack.appendChild(segTop);
            barStack.appendChild(segBottom);

            const xLabel = document.createElement('div');
            xLabel.className = 'bar-x-label';
            xLabel.textContent = item.nombre;

            colGroup.appendChild(topTotal);
            colGroup.appendChild(barStack);
            colGroup.appendChild(xLabel);

            colGroup.addEventListener('mouseenter', (e) => {
                showTooltip(e, {
                    centro: item.nombre,
                    subtitulo: centroKey === 'ALL' ? 'Todos los Centros' : centroKey,
                    show1: chart1State.series.atendidas,
                    dot1: 'dot-atendidas',
                    label1: 'Atendidas',
                    val1: `${fmtEntero.format(item.atendidas)} (${item.pctAtend}%)`,
                    show2: chart1State.series.noAtendidas,
                    dot2: 'dot-no-atendidas',
                    label2: 'No atendidas',
                    val2: `${fmtEntero.format(item.noAtendidas)} (${item.pctNoAtend}%)`,
                    totalLabel: 'Total visitas',
                    totalVal: fmtEntero.format(item.total)
                });
            });
            colGroup.addEventListener('mousemove', (e) => placeTooltip(tooltip, e));
            colGroup.addEventListener('mouseleave', hideTooltip);

            barsContainerEl.appendChild(colGroup);
        });
    }

    // ================= 12. CÓMO TERMINARON LAS VISITAS PROGRAMADAS =================
    function renderOutcomeChart(centroKey) {
        const pillEl = document.getElementById('outcome-centro-pill');
        const legendEl = document.getElementById('outcome-legend');
        const rowsEl = document.getElementById('outcome-rows-container');

        pillEl.textContent = centroKey === 'ALL' ? 'Todos los Centros' : centroKey;

        legendEl.innerHTML = ESTADOS_TERMINACION.map(st => `
            <span class="outcome-leg-item">
                <span class="legend-dot" style="background:${st.color}"></span>
                ${st.label}
            </span>
        `).join('');

        const centros = centroKey === 'ALL' ? ORDEN_CENTROS : [centroKey];

        rowsEl.innerHTML = centros.map(centro => {
            const info = getMetrics(centro);
            const pcts = TERMINACION_POR_CENTRO[centro];
            const suma = ESTADOS_TERMINACION.reduce((acc, st) => acc + (pcts[st.key] || 0), 0) || 100;

            const segsHtml = ESTADOS_TERMINACION.map(st => {
                const rawPct = pcts[st.key] || 0;
                if (rawPct <= 0) return '';
                const anchoRel = (rawPct / suma) * 100;
                return `
                    <div class="outcome-seg"
                         style="width:${anchoRel}%;background:${st.color};color:${st.textColor}"
                         title="${st.label}: ${rawPct.toFixed(1)}%">
                        ${rawPct >= 5.5 ? `${rawPct.toFixed(1)}%` : ''}
                    </div>
                `;
            }).join('');

            return `
                <div class="outcome-row" data-centro="${centro}">
                    <div class="outcome-center-label">${centro}</div>
                    <div class="outcome-bar-track">${segsHtml}</div>
                    <div class="outcome-total-label">${fmtEntero.format(info.visitasProgramadas)}</div>
                </div>
            `;
        }).join('');

        rowsEl.querySelectorAll('.outcome-row').forEach(rowEl => {
            const centro = rowEl.dataset.centro;
            const info = getMetrics(centro);
            const pcts = TERMINACION_POR_CENTRO[centro];

            rowEl.addEventListener('mouseenter', (e) => {
                showExtraTooltip(e, {
                    title: centro,
                    subtitle: 'Terminación de visitas programadas',
                    rows: ESTADOS_TERMINACION.map(st => ({
                        color: st.color,
                        label: st.label,
                        value: `${(pcts[st.key] || 0).toFixed(1)}%`
                    })),
                    totalLabel: 'Visitas programadas',
                    totalVal: fmtEntero.format(info.visitasProgramadas)
                });
            });
            rowEl.addEventListener('mousemove', (e) => placeTooltip(extraTooltip, e));
            rowEl.addEventListener('mouseleave', hideExtraTooltip);
        });
    }

    // ================= 13. PIRÁMIDE POBLACIONAL (SOLO %) =================
    function getPyramidGradClass(val, maxVal, side) {
        const ratio = maxVal > 0 ? val / maxVal : 0;
        if (ratio < 0.42) return `grad-level-low-${side}`;
        if (ratio < 0.75) return `grad-level-mid-${side}`;
        return `grad-level-high-${side}`;
    }

    function renderPyramidChart(centroKey) {
        const rowsContainer = document.getElementById('pyramid-rows-container');
        const axisScale = document.getElementById('pyramid-axis-scale');
        const pillCentro = document.getElementById('pyr-centro-pill');
        const pillTotal = document.getElementById('pyr-total-pill');

        const baseRows = PIRAMIDE_POR_CENTRO[centroKey] || PIRAMIDE_POR_CENTRO.ALL;
        const granTotal = baseRows.reduce((acc, r) => acc + r.M + r.F, 0) || 1;

        pillCentro.textContent = centroKey === 'ALL' ? 'Todos los Centros' : centroKey;
        pillTotal.textContent = `Total: ${fmtEntero.format(granTotal)} visitas`;

        const maxVal = Math.max(...baseRows.map(r => Math.max(r.M, r.F)), 1);
        const maxPct = (maxVal / granTotal) * 100;
        const techoPct = Math.max(25, Math.ceil(maxPct / 5) * 5);

        rowsContainer.innerHTML = '';

        baseRows.forEach(item => {
            const pctM = (item.M / granTotal) * 100;
            const pctF = (item.F / granTotal) * 100;
            const widthMPct = (pctM / techoPct) * 82;
            const widthFPct = (pctF / techoPct) * 82;

            const rowEl = document.createElement('div');
            rowEl.className = 'pyr-row';

            const wingLeft = document.createElement('div');
            wingLeft.className = 'pyr-wing-left';

            const labelLeft = document.createElement('span');
            labelLeft.className = 'pyr-num-left';
            labelLeft.textContent = `${pctM.toFixed(1)}%`;

            const barMale = document.createElement('div');
            barMale.className = `pyr-bar-male ${getPyramidGradClass(item.M, maxVal, 'left')}`;
            barMale.style.width = `${Math.max(2, widthMPct)}%`;

            wingLeft.appendChild(labelLeft);
            wingLeft.appendChild(barMale);

            const ageCell = document.createElement('div');
            ageCell.className = 'pyr-age-cell';
            ageCell.textContent = item.rango;

            const wingRight = document.createElement('div');
            wingRight.className = 'pyr-wing-right';

            const barFemale = document.createElement('div');
            barFemale.className = `pyr-bar-female ${getPyramidGradClass(item.F, maxVal, 'right')}`;
            barFemale.style.width = `${Math.max(2, widthFPct)}%`;

            const labelRight = document.createElement('span');
            labelRight.className = 'pyr-num-right';
            labelRight.textContent = `${pctF.toFixed(1)}%`;

            wingRight.appendChild(barFemale);
            wingRight.appendChild(labelRight);

            rowEl.appendChild(wingLeft);
            rowEl.appendChild(ageCell);
            rowEl.appendChild(wingRight);

            rowEl.addEventListener('mouseenter', (e) => {
                const totalFila = item.M + item.F;
                showTooltip(e, {
                    centro: `Edad: ${item.rango} años`,
                    subtitulo: centroKey === 'ALL' ? 'Todos los Centros' : centroKey,
                    show1: true,
                    dot1: 'dot-atendidas',
                    label1: 'Hombres (M)',
                    val1: `${fmtEntero.format(item.M)} (${pctM.toFixed(1)}%)`,
                    show2: true,
                    dot2: 'dot-no-atendidas',
                    label2: 'Mujeres (F)',
                    val2: `${fmtEntero.format(item.F)} (${pctF.toFixed(1)}%)`,
                    totalLabel: `Total grupo (${((totalFila / granTotal) * 100).toFixed(1)}%)`,
                    totalVal: fmtEntero.format(totalFila)
                });
            });
            rowEl.addEventListener('mousemove', (e) => placeTooltip(tooltip, e));
            rowEl.addEventListener('mouseleave', hideTooltip);

            rowsContainer.appendChild(rowEl);
        });

        const step = techoPct / 5;
        const leftTicks = [5, 4, 3, 2, 1, 0].map(i => `<span>${Math.round(step * i)}</span>`).join('');
        const rightTicks = [0, 1, 2, 3, 4, 5].map(i => `<span>${Math.round(step * i)}</span>`).join('');

        axisScale.innerHTML = `
            <div class="pyr-ticks-left">${leftTicks}</div>
            <div></div>
            <div class="pyr-ticks-right">${rightTicks}</div>
        `;
    }

    // ================= 14. HORA CITADA VS LLEGADA (CONSOLIDADO) =================
    function renderPuntualidadConsolidado(centroKey) {
        const pillEl = document.getElementById('punt-centro-pill');
        const boxEl = document.getElementById('punt-chart-box');
        pillEl.textContent = centroKey === 'ALL' ? 'Todos los Centros' : centroKey;

        const ajusteCentro = {
            ALL: 0,
            'SANTO DOMINGO': 1,
            SANTIAGO: -3,
            AZUA: 4
        }[centroKey] || 0;

        const filas = PUNTUALIDAD_BASE.map(r => ({
            departamento: r.departamento,
            min_cita: r.min_cita,
            min_llegada: r.min_llegada + ajusteCentro,
            diff: r.diff + ajusteCentro
        }));

        const rMin = 360;
        const rMax = 1140;
        const span = rMax - rMin;

        let html = '';
        filas.forEach((f, idx) => {
            const pctLleg = Math.max(8, Math.min(76, ((f.min_llegada - rMin) / span) * 85));
            const pctCita = Math.max(8, Math.min(76, ((f.min_cita - rMin) / span) * 85));
            const strLleg = minsAHoraStr(f.min_llegada);
            const strCita = minsAHoraStr(f.min_cita);
            const signo = f.diff > 0 ? `+${f.diff}` : `${f.diff}`;

            html += `
                <div class="punt-row" data-idx="${idx}">
                    <div class="punt-label">${f.departamento}</div>
                    <div class="punt-bars-col">
                        <div class="punt-bar-line">
                            <div class="punt-bar llegada" style="width:${pctLleg}%"></div>
                            <span class="punt-bar-txt llegada">Llegada: ${strLleg} (${signo}m)</span>
                        </div>
                        <div class="punt-bar-line">
                            <div class="punt-bar cita" style="width:${pctCita}%"></div>
                            <span class="punt-bar-txt cita">Cita: ${strCita}</span>
                        </div>
                    </div>
                </div>
            `;
        });

        const ticks = [];
        for (let m = 420; m <= 1080; m += 120) {
            ticks.push(`<span>${minsAHoraStr(m)}</span>`);
        }

        html += `
            <div class="punt-axis">
                <div></div>
                <div class="punt-ticks">${ticks.join('')}</div>
            </div>
        `;

        boxEl.innerHTML = html;

        boxEl.querySelectorAll('.punt-row').forEach(rowEl => {
            const f = filas[Number(rowEl.dataset.idx)];
            rowEl.addEventListener('mouseenter', (e) => {
                showExtraTooltip(e, {
                    title: f.departamento,
                    subtitle: `${centroKey === 'ALL' ? 'Todos los Centros' : centroKey} • Consolidado`,
                    rows: [
                        { color: '#2563eb', label: 'Hora de la Cita (Mediana)', value: minsAHoraStr(f.min_cita) },
                        { color: '#f97316', label: 'Hora de Llegada (Mediana)', value: minsAHoraStr(f.min_llegada) }
                    ],
                    totalLabel: 'Diferencia vs. cita',
                    totalVal: `${f.diff > 0 ? `+${f.diff}` : f.diff} min`
                });
            });
            rowEl.addEventListener('mousemove', (e) => placeTooltip(extraTooltip, e));
            rowEl.addEventListener('mouseleave', hideExtraTooltip);
        });
    }

    // ================= 15. MAPA DE CALOR DÍA × HORA =================
    function hexARgb(hex) {
        const h = hex.replace('#', '');
        return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
    }

    function interpolarEscala(escala, t, forceDarkTextAt = 0.80) {
        const tt = Math.min(1, Math.max(0, t));
        let idx = 0;
        while (idx < escala.length - 2 && tt > escala[idx + 1].stop) idx++;
        const s0 = escala[idx];
        const s1 = escala[idx + 1];
        const f = (s1.stop - s0.stop) > 0 ? (tt - s0.stop) / (s1.stop - s0.stop) : 0;
        const a = hexARgb(s0.color);
        const b = hexARgb(s1.color);
        const rgb = a.map((v, k) => Math.round(v + (b[k] - v) * f));
        return {
            css: `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`,
            textoColor: tt >= forceDarkTextAt ? '#FFFFFF' : '#1f2937'
        };
    }

    function formatearK(val) {
        if (!val || val === 0) return '0';
        if (val >= 1000) return `${(val / 1000).toFixed(1)} mil`.replace('.0 mil', ' mil');
        return `${Math.round(val)}`;
    }

    function renderHeatmap(centroKey) {
        const box = document.getElementById('heat-box');
        const pill = document.getElementById('heat-centro-pill');
        const scaleMin = document.getElementById('heat-scale-min');
        const scaleMax = document.getElementById('heat-scale-max');

        const subtitulo = centroKey === 'ALL' ? 'Todos los Centros' : centroKey;
        pill.textContent = subtitulo;

        const factor = centroKey === 'ALL'
            ? 1
            : (getMetrics(centroKey).visitasProgramadas / DATOS_POR_CENTRO.ALL.visitasProgramadas);

        const matriz = {};
        ORDEN_DIAS.forEach(d => {
            matriz[d] = MATRIZ_HORARIA_BASE[d].map(v => Math.round(v * factor));
        });

        const maxV = Math.max(...ORDEN_DIAS.flatMap(d => matriz[d]), 1);
        scaleMin.textContent = '0';
        scaleMax.textContent = formatearK(maxV);

        box.style.gridTemplateColumns = `92px repeat(${HORAS_RANGO.length}, minmax(64px, 1fr))`;

        let html = '<div></div>';
        HORAS_RANGO.forEach(h => {
            html += `<div class="heat-col-label">${h}:00</div>`;
        });

        ORDEN_DIAS.forEach((dia, di) => {
            html += `<div class="heat-row-label">${dia}</div>`;
            HORAS_RANGO.forEach((hora, hi) => {
                const val = matriz[dia][hi];
                const est = interpolarEscala(ESCALA_CALOR_HORARIA, val / maxV, 0.82);
                html += `<div class="heat-cell" data-d="${di}" data-h="${hi}" style="background:${est.css};color:${est.textoColor}">${formatearK(val)}</div>`;
            });
        });

        box.innerHTML = html;

        box.querySelectorAll('.heat-cell[data-d]').forEach(cell => {
            const dia = ORDEN_DIAS[Number(cell.dataset.d)];
            const hora = HORAS_RANGO[Number(cell.dataset.h)];
            const val = matriz[dia][Number(cell.dataset.h)];
            const totalDia = matriz[dia].reduce((acc, v) => acc + v, 0);

            cell.addEventListener('mouseenter', (e) => {
                showExtraTooltip(e, {
                    title: `${dia} • ${hora}:00`,
                    subtitle: subtitulo,
                    rows: [
                        { label: 'Visitas por hora', value: fmtEntero.format(val) },
                        { label: `Participación en ${dia}`, value: `${totalDia > 0 ? ((val / totalDia) * 100).toFixed(1) : '0.0'}%` }
                    ],
                    totalLabel: `Total ${dia}`,
                    totalVal: fmtEntero.format(totalDia)
                });
            });
            cell.addEventListener('mousemove', (e) => placeTooltip(extraTooltip, e));
            cell.addEventListener('mouseleave', hideExtraTooltip);
        });
    }

    // ================= 16. CUELLO DE BOTELLA P90 ESPERA LLEGADA (GRANDE) =================
    function renderCB8Heatmap(centroKey) {
        const box = document.getElementById('cb8-heat-box');
        const pill = document.getElementById('cb8-centro-pill');
        const ticksEl = document.getElementById('cb8-cb-ticks');
        const subtitulo = centroKey === 'ALL' ? 'Todos los Centros' : centroKey;
        pill.textContent = subtitulo;

        const factor = {
            ALL: 1.0,
            'SANTO DOMINGO': 1.02,
            SANTIAGO: 0.74,
            AZUA: 1.16
        }[centroKey] || 1.0;

        const matriz = {};
        ORDEN_DIAS.forEach(d => {
            matriz[d] = CB8_MATRIZ_BASE[d].map(v => v === null ? null : Number((v * factor).toFixed(1)));
        });

        const vals = ORDEN_DIAS.flatMap(d => matriz[d]).filter(v => v !== null);
        const minV = Math.min(...vals);
        const maxV = Math.max(...vals);
        const span = Math.max(maxV - minV, 1);

        ticksEl.innerHTML = [1, 0.75, 0.5, 0.25, 0]
            .map(p => `<span>${Math.round(minV + span * p)}</span>`)
            .join('');

        box.style.gridTemplateColumns = `86px repeat(${HORAS_CB8.length}, minmax(54px, 1fr))`;

        let html = '<div></div>';
        HORAS_CB8.forEach(h => {
            html += `<div class="heat-col-label">${h}:00</div>`;
        });

        ORDEN_DIAS.forEach((dia, di) => {
            html += `<div class="heat-row-label">${dia}</div>`;
            HORAS_CB8.forEach((hora, hi) => {
                const val = matriz[dia][hi];
                if (val === null) {
                    html += `<div class="heat-cell" style="background:#edf2f7;color:transparent;cursor:default"></div>`;
                } else {
                    const t = (val - minV) / span;
                    const est = interpolarEscala(ESCALA_YLORRD, t, 0.56);
                    html += `<div class="heat-cell" data-d="${di}" data-h="${hi}" style="background:${est.css};color:${est.textoColor}">${val}</div>`;
                }
            });
        });

        box.innerHTML = html;

        box.querySelectorAll('.heat-cell[data-d]').forEach(cell => {
            const dia = ORDEN_DIAS[Number(cell.dataset.d)];
            const hora = HORAS_CB8[Number(cell.dataset.h)];
            const val = matriz[dia][Number(cell.dataset.h)];

            cell.addEventListener('mouseenter', (e) => {
                showExtraTooltip(e, {
                    title: `${dia} • Hora citada ${hora}:00`,
                    subtitle: `${subtitulo} • Espera desde llegada`,
                    rows: [
                        { color: '#bd0026', label: 'Percentil 90 de espera', value: `${val} min` }
                    ],
                    totalLabel: 'Franja horaria',
                    totalVal: `${hora}:00`
                });
            });
            cell.addEventListener('mousemove', (e) => placeTooltip(extraTooltip, e));
            cell.addEventListener('mouseleave', hideExtraTooltip);
        });
    }

    // ================= 17. CURVA DE CONGESTIÓN (TEORÍA DE COLAS, GRANDE) =================
    function renderCB10Congestion(centroKey) {
        const gridEl = document.getElementById('cb10-queue-grid');
        const pillEl = document.getElementById('cb10-centro-pill');
        pillEl.textContent = centroKey === 'ALL' ? 'Todos los Centros' : centroKey;

        const centros = centroKey === 'ALL' ? ORDEN_CENTROS : [centroKey];
        gridEl.classList.toggle('single-center', centros.length === 1);

        const yMin = 0;
        const yMax = 450;
        const yTicks = [0, 100, 200, 300, 400];

        const W = 430;
        const H = 310;
        const ml = 50;
        const mr = 14;
        const mt = 12;
        const mb = 42;
        const plotW = W - ml - mr;
        const plotH = H - mt - mb;

        const yAt = v => mt + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

        gridEl.innerHTML = centros.map((centro, panelIdx) => {
            const serie = obtenerSerieCB10(centro);
            const xAt = x => ml + (x / serie.xMax) * plotW;

            let svg = `<svg class="cb-queue-svg" viewBox="0 0 ${W} ${H}" data-centro="${centro}" role="img">`;

            yTicks.forEach(yt => {
                const y = yAt(yt);
                svg += `<line x1="${ml}" y1="${y.toFixed(1)}" x2="${W - mr}" y2="${y.toFixed(1)}" stroke="#F1F5F9" stroke-width="1"/>`;
                if (panelIdx === 0 || centros.length === 1) {
                    svg += `<text x="${ml - 7}" y="${(y + 3.5).toFixed(1)}" text-anchor="end">${yt}</text>`;
                }
            });

            serie.xTicks.forEach(xt => {
                const x = xAt(xt);
                svg += `<line x1="${x.toFixed(1)}" y1="${mt}" x2="${x.toFixed(1)}" y2="${mt + plotH}" stroke="#F1F5F9" stroke-width="1"/>`;
                svg += `<text x="${x.toFixed(1)}" y="${H - mb + 15}" text-anchor="middle">${xt}</text>`;
            });

            svg += `<text class="q-axis-title" x="${(ml + plotW / 2).toFixed(1)}" y="${H - 5}" text-anchor="middle">Pacientes citados / hora</text>`;
            if (panelIdx === 0 || centros.length === 1) {
                svg += `<text class="q-axis-title" transform="translate(13 ${(mt + plotH / 2).toFixed(1)}) rotate(-90)" text-anchor="middle">Espera P90 (EsperaCita, min)</text>`;
            }

            serie.puntos.forEach((pt, idxPt) => {
                const cx = xAt(pt.x).toFixed(1);
                const cy = yAt(pt.y).toFixed(1);
                svg += `<circle class="cb10-dot" data-idx="${idxPt}" cx="${cx}" cy="${cy}" r="3.4" fill="${serie.color}" fill-opacity="0.38"/>`;
            });

            let pathD = '';
            for (let i = 0; i <= 50; i++) {
                const xv = serie.xMinP + (i / 50) * (serie.xMaxP - serie.xMinP);
                const yv = Math.max(0, serie.coef[0] * xv * xv + serie.coef[1] * xv + serie.coef[2]);
                pathD += `${i === 0 ? 'M' : 'L'}${xAt(xv).toFixed(1)} ${yAt(yv).toFixed(1)} `;
            }
            svg += `<path d="${pathD}" fill="none" stroke="#dc2626" stroke-width="2.7" stroke-linecap="round"/>`;
            svg += `</svg>`;

            return `
                <div class="cb10-panel">
                    <div class="cb10-panel-title">${centro}</div>
                    ${svg}
                </div>
            `;
        }).join('');

        gridEl.querySelectorAll('.cb-queue-svg').forEach(svgEl => {
            const centro = svgEl.dataset.centro;
            const serie = obtenerSerieCB10(centro);

            svgEl.querySelectorAll('.cb10-dot').forEach(dot => {
                const pt = serie.puntos[Number(dot.dataset.idx)];
                dot.addEventListener('mouseenter', (e) => {
                    dot.setAttribute('r', '5.5');
                    dot.setAttribute('fill-opacity', '0.92');
                    showExtraTooltip(e, {
                        title: centro,
                        subtitle: 'Teoría de Colas',
                        rows: [
                            { color: serie.color, label: 'Pacientes citados / hora', value: `${pt.x}` },
                            { color: '#dc2626', label: 'Espera P90 (EsperaCita)', value: `${pt.y.toFixed(1)} min` }
                        ],
                        totalLabel: 'Centro',
                        totalVal: centro
                    });
                });
                dot.addEventListener('mousemove', (e) => placeTooltip(extraTooltip, e));
                dot.addEventListener('mouseleave', () => {
                    dot.setAttribute('r', '3.4');
                    dot.setAttribute('fill-opacity', '0.38');
                    hideExtraTooltip();
                });
            });
        });
    }

    // ================= 18. PERCENTIL 90 SEMANAL FRENTE A CERCA DE TUKEY (GRANDE) =================
    function renderTukeyChart(centroKey) {
        const box = document.getElementById('tukey-chart-box');
        const pill = document.getElementById('tukey-centro-pill');
        const metricKey = tukeyMetricSelect.value;
        const cfg = TUKEY_CONFIG[metricKey] || TUKEY_CONFIG.tiempo_total;

        const subtituloCentro = centroKey === 'ALL' ? 'Todos los Centros' : centroKey;
        pill.textContent = subtituloCentro;

        const factorCentro = {
            ALL: 1.0,
            'SANTO DOMINGO': 1.02,
            SANTIAGO: 0.84,
            AZUA: 1.08
        }[centroKey] || 1.0;

        const cercaValor = Number((cfg.fenceBase * factorCentro).toFixed(1));
        const refVals = cfg.refBase.map(v => Number((v * factorCentro).toFixed(1)));
        const anaVals = cfg.anaBase.map(v => Number((v * factorCentro).toFixed(1)));

        const W = 1280;
        const H = 370;
        const ml = 54;
        const mr = 24;
        const mt = 24;
        const mb = 42;
        const plotW = W - ml - mr;
        const plotH = H - mt - mb;

        const totalSlots = 52;
        const xAt = idx => ml + (idx / (totalSlots - 1)) * plotW;
        const yAt = val => mt + plotH - (Math.max(0, val) / cfg.yMax) * plotH;

        const xRefStart = xAt(0);
        const xRefEnd = xAt(24);
        const xAnaStart = xAt(25);
        const xAnaEnd = xAt(25 + anaVals.length - 1);

        let svg = `<svg class="tukey-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Percentil 90 semanal frente a su cerca de Tukey">`;

        // Fondo sombreado suave en el período de análisis
        svg += `<rect x="${xAnaStart.toFixed(1)}" y="${mt}" width="${Math.max(0, xAnaEnd - xAnaStart).toFixed(1)}" height="${plotH}" fill="#f1f5f9" fill-opacity="0.65"/>`;

        // Líneas horizontales y etiquetas del eje Y
        cfg.yTicks.forEach(yt => {
            const y = yAt(yt);
            svg += `<line x1="${ml}" y1="${y.toFixed(1)}" x2="${W - mr}" y2="${y.toFixed(1)}" stroke="${yt === 0 ? '#cbd5e1' : '#f1f5f9'}" stroke-width="${yt === 0 ? 1.5 : 1}"/>`;
            svg += `<text x="${ml - 9}" y="${(y + 4).toFixed(1)}" text-anchor="end">${yt}</text>`;
        });

        // Etiquetas del eje X (Oct 2024 a Oct 2026)
        const marcasEjeX = [
            { slot: 0,  txt: 'Oct 2024', align: 'start' },
            { slot: 7,  txt: 'Jan 2025', align: 'middle' },
            { slot: 14, txt: 'Apr 2025', align: 'middle' },
            { slot: 21, txt: 'Jul 2025', align: 'middle' },
            { slot: 28, txt: 'Oct 2025', align: 'middle' },
            { slot: 35, txt: 'Jan 2026', align: 'middle' },
            { slot: 42, txt: 'Apr 2026', align: 'middle' },
            { slot: 48, txt: 'Jul 2026', align: 'middle' },
            { slot: 51.8, txt: 'Oct 2026', align: 'end' }
        ];

        marcasEjeX.forEach(m => {
            svg += `<text x="${xAt(m.slot).toFixed(1)}" y="${H - 12}" text-anchor="${m.align}">${m.txt}</text>`;
        });

        // Encabezados de zonas en la gráfica
        svg += `<text class="tukey-zone-label" x="${xRefStart.toFixed(1)}" y="${(mt + 18).toFixed(1)}">Año de referencia</text>`;
        svg += `<text class="tukey-zone-label" x="${xAnaStart.toFixed(1)}" y="${(mt + 18).toFixed(1)}">Período de análisis</text>`;

        // Línea horizontal punteada: Cerca de Tukey
        const yFence = yAt(cercaValor);
        svg += `<line x1="${xRefStart.toFixed(1)}" y1="${yFence.toFixed(1)}" x2="${xAnaEnd.toFixed(1)}" y2="${yFence.toFixed(1)}" stroke="#ef5a00" stroke-width="2.4" stroke-dasharray="7 6"/>`;
        svg += `<text class="tukey-fence-label" x="${xAnaEnd.toFixed(1)}" y="${(yFence - 7).toFixed(1)}" text-anchor="end">Cerca de Tukey: ${cercaValor.toFixed(1)} min</text>`;

        // Serie gris: Año de referencia
        const pathRef = refVals.map((v, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(v).toFixed(1)}`).join(' ');
        svg += `<path d="${pathRef}" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`;

        // Serie azul/teal: Período de análisis
        const pathAna = anaVals.map((v, i) => `${i === 0 ? 'M' : 'L'}${xAt(25 + i).toFixed(1)} ${yAt(v).toFixed(1)}`).join(' ');
        svg += `<path d="${pathAna}" fill="none" stroke="#076c82" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`;

        // Puntos rojos: Semanas de un episodio
        cfg.epIndices.forEach(idx => {
            if (idx >= 0 && idx < anaVals.length) {
                const cx = xAt(25 + idx).toFixed(1);
                const cy = yAt(anaVals[idx]).toFixed(1);
                svg += `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/>`;
            }
        });

        svg += `<line id="tukey-hover-guide" x1="0" y1="${mt}" x2="0" y2="${mt + plotH}" stroke="#0F172A" stroke-width="1" stroke-dasharray="3 3" style="display:none"/>`;
        svg += `<circle id="tukey-hover-dot" cx="0" cy="0" r="5.5" fill="#0F172A" stroke="#FFFFFF" stroke-width="2" style="display:none"/>`;
        svg += `<rect class="tukey-hit" x="${ml}" y="${mt}" width="${plotW}" height="${plotH}" fill="transparent"/>`;
        svg += `</svg>`;

        box.innerHTML = svg;

        const svgEl = box.querySelector('svg');
        const hit = box.querySelector('.tukey-hit');
        const guide = box.querySelector('#tukey-hover-guide');
        const hoverDot = box.querySelector('#tukey-hover-dot');

        hit.addEventListener('mousemove', (e) => {
            const rect = svgEl.getBoundingClientRect();
            const px = ((e.clientX - rect.left) / rect.width) * W;
            const slotIdx = Math.min(totalSlots - 1, Math.max(0, Math.round(((px - ml) / plotW) * (totalSlots - 1))));

            let esAnalisis = false;
            let localIdx = slotIdx;
            let valor = null;
            let fechaTxt = '';
            let esEpisodio = false;

            if (slotIdx < refVals.length) {
                valor = refVals[slotIdx];
                fechaTxt = SEMANAS_REF[slotIdx];
            } else if (slotIdx >= 25 && (slotIdx - 25) < anaVals.length) {
                esAnalisis = true;
                localIdx = slotIdx - 25;
                valor = anaVals[localIdx];
                fechaTxt = SEMANAS_ANA[localIdx];
                esEpisodio = cfg.epIndices.includes(localIdx);
            }

            if (valor === null) {
                guide.style.display = 'none';
                hoverDot.style.display = 'none';
                hideExtraTooltip();
                return;
            }

            const cx = xAt(slotIdx);
            const cy = yAt(valor);
            guide.setAttribute('x1', cx.toFixed(1));
            guide.setAttribute('x2', cx.toFixed(1));
            guide.style.display = '';

            hoverDot.setAttribute('cx', cx.toFixed(1));
            hoverDot.setAttribute('cy', cy.toFixed(1));
            hoverDot.setAttribute('fill', esEpisodio ? '#dc2626' : (esAnalisis ? '#076c82' : '#64748b'));
            hoverDot.style.display = '';

            showExtraTooltip(e, {
                title: `Semana: ${fechaTxt}`,
                subtitle: `${subtituloCentro} • ${cfg.label}`,
                rows: [
                    {
                        color: esEpisodio ? '#dc2626' : (esAnalisis ? '#076c82' : '#94a3b8'),
                        label: esAnalisis ? 'Período de análisis (P90)' : 'Año de referencia (P90)',
                        value: `${valor.toFixed(1)} min`
                    },
                    {
                        color: '#ef5a00',
                        label: 'Cerca de Tukey',
                        value: `${cercaValor.toFixed(1)} min`
                    }
                ],
                totalLabel: 'Condición',
                totalVal: esEpisodio ? 'Semana de episodio' : (valor > cercaValor ? 'Sobre cerca' : 'Dentro de cerca')
            });
        });

        hit.addEventListener('mouseleave', () => {
            guide.style.display = 'none';
            hoverDot.style.display = 'none';
            hideExtraTooltip();
        });
    }

    // ================= 19. TOOLTIPS Y EVENTOS =================
    function placeTooltip(el, e) {
        const offset = 16;
        const ttRect = el.getBoundingClientRect();
        let left = e.clientX + offset;
        let top = e.clientY - ttRect.height / 2;

        if (left + ttRect.width > window.innerWidth - 12) {
            left = e.clientX - ttRect.width - offset;
        }
        if (top < 12) top = 12;
        else if (top + ttRect.height > window.innerHeight - 12) {
            top = window.innerHeight - ttRect.height - 12;
        }

        el.style.left = `${left}px`;
        el.style.top = `${top}px`;
    }

    function showTooltip(e, data) {
        document.getElementById('tt-centro').textContent = data.centro;
        document.getElementById('tt-subtitulo').textContent = data.subtitulo;

        const r1 = document.getElementById('tt-row-1');
        r1.style.display = data.show1 ? 'flex' : 'none';
        document.getElementById('tt-dot-1').className = `legend-dot ${data.dot1}`;
        document.getElementById('tt-label-1').textContent = data.label1;
        document.getElementById('tt-val-1').textContent = data.val1;

        const r2 = document.getElementById('tt-row-2');
        r2.style.display = data.show2 ? 'flex' : 'none';
        document.getElementById('tt-dot-2').className = `legend-dot ${data.dot2}`;
        document.getElementById('tt-label-2').textContent = data.label2;
        document.getElementById('tt-val-2').textContent = data.val2;

        document.getElementById('tt-total-label').textContent = data.totalLabel;
        document.getElementById('tt-total').textContent = data.totalVal;

        tooltip.classList.add('visible');
        tooltip.setAttribute('aria-hidden', 'false');
        placeTooltip(tooltip, e);
    }

    function hideTooltip() {
        tooltip.classList.remove('visible');
        tooltip.setAttribute('aria-hidden', 'true');
    }

    function showExtraTooltip(e, data) {
        const filas = data.rows.map(r => `
            <div class="tt-row">
                <span class="tt-label">
                    ${r.color ? `<span class="legend-dot" style="background:${r.color}"></span>` : ''}
                    <span>${r.label}</span>
                </span>
                <span class="tt-val">${r.value}</span>
            </div>
        `).join('');

        const total = data.totalLabel
            ? `<div class="tt-dashed-divider"></div>
               <div class="tt-total-row"><span>${data.totalLabel}</span><span>${data.totalVal}</span></div>`
            : '';

        extraTooltip.innerHTML = `
            <div class="tt-title">${data.title}</div>
            <div class="tt-subtitle">${data.subtitle}</div>
            <div class="tt-divider"></div>
            ${filas}
            ${total}
        `;

        extraTooltip.classList.add('visible');
        extraTooltip.setAttribute('aria-hidden', 'false');
        placeTooltip(extraTooltip, e);
    }

    function hideExtraTooltip() {
        extraTooltip.classList.remove('visible');
        extraTooltip.setAttribute('aria-hidden', 'true');
    }

    // Controles 100% / Conteo y series
    document.querySelectorAll('#chart1-mode-toggle .mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            chart1State.mode = btn.dataset.mode;
            document.querySelectorAll('#chart1-mode-toggle .mode-btn').forEach(b => b.classList.toggle('active', b === btn));
            renderChart1(filterCentro.value);
        });
    });

    document.querySelectorAll('#chart1-series-group .series-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.dataset.series;
            const other = key === 'atendidas' ? 'noAtendidas' : 'atendidas';
            if (chart1State.series[key] && !chart1State.series[other]) return;
            chart1State.series[key] = !chart1State.series[key];
            btn.classList.toggle('active', chart1State.series[key]);
            btn.setAttribute('aria-pressed', chart1State.series[key]);
            renderChart1(filterCentro.value);
        });
    });

    // Selector interno de indicador en el gráfico Tukey (sin selector de centro)
    tukeyMetricSelect.addEventListener('change', () => {
        renderTukeyChart(filterCentro.value);
    });

    function updateAll() {
        const centroKey = filterCentro.value;
        renderKPIs(centroKey);
        renderChart1(centroKey);
        renderOutcomeChart(centroKey);
        renderPyramidChart(centroKey);
        renderPuntualidadConsolidado(centroKey);
        renderHeatmap(centroKey);
        renderCB8Heatmap(centroKey);
        renderCB10Congestion(centroKey);
        renderTukeyChart(centroKey);
    }

    filterCentro.addEventListener('change', updateAll);

    btnResetFilters.addEventListener('click', () => {
        filterCentro.value = 'ALL';
        tukeyMetricSelect.value = 'tiempo_total';
        chart1State.mode = 'porcentaje';
        chart1State.series = { atendidas: true, noAtendidas: true };

        document.querySelectorAll('#chart1-mode-toggle .mode-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.mode === 'porcentaje');
        });
        document.querySelectorAll('#chart1-series-group .series-btn').forEach(b => {
            b.classList.add('active');
            b.setAttribute('aria-pressed', 'true');
        });

        updateAll();
    });

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetView = button.dataset.view;
            tabButtons.forEach(btn => {
                const isSel = btn.dataset.view === targetView;
                btn.classList.toggle('active', isSel);
                btn.setAttribute('aria-selected', isSel);
            });
            viewSections.forEach(sec => {
                sec.classList.toggle('active', sec.id === `view-${targetView}`);
            });
        });
    });

    updateAll();
});
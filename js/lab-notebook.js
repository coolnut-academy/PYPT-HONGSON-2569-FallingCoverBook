/* ==========================================================================
   js/lab-notebook.js
   1) Interactive Experiment Table Designer + Printable Real-World Lab Worksheet
   2) Live Student Lab Notebook (Enter 5-trial real measurements -> Auto Mean
      -> Instant RK4 Theory-Experiment Overlay + CSV/PNG Export)
   3) Synthetic Mock Data Prototype (Datasets A, B, C with Academic Integrity note)
   ========================================================================== */
(function () {
  'use strict';
  window.FallingBookApp = window.FallingBookApp || {};

  const EXP_PLANS = {
    exp1: {
      id: 'exp1',
      badge: 'Ablation 1',
      name: 'ชุดที่ 1: วัดความเร็วสูงสุด Ω_max เทียบมุมปล่อย θ₀ (Open vs Closed Sides)',
      iv: 'มุมปล่อยเริ่มต้น θ₀ (9 ค่า: 15°, 22.5°, 30°, 37.5°, 45°, 52.5°, 60°, 67.5°, 75°)',
      dv: 'ความเร็วเชิงมุมสูงสุด Ω_max (rad/s) และเวลาถึง 1° (T₁°)',
      cv: 'แผ่นปกเดิม (L=21 cm, W=28 cm, m=40 g), บานพับเดิม, โต๊ะระดับน้ำเดิม',
      goal: 'พิสูจน์ว่าการติดผนังกั้นข้าง (ลด 2D leakage → C_I ≈ 1) ทำให้อากาศเบรกปกแรงขึ้นและลด Ω_max ลง 15–20% ตามสมการ Pantaleone',
      modeType: 'omega_vs_theta0',
      xHeader: 'θ₀ (°)',
      yHeader: 'Ω_max (rad/s)',
      defaultParams: { L: 21.0, W: 28.0, m: 40, CI: 1.0, tauF: 1.0, theta0: 60, thetaEnd: 1.0 },
      defaultRows: [
        { x: 15, r: ['', '', '', '', ''] },
        { x: 22.5, r: ['', '', '', '', ''] },
        { x: 30, r: ['', '', '', '', ''] },
        { x: 37.5, r: ['', '', '', '', ''] },
        { x: 45, r: ['', '', '', '', ''] },
        { x: 52.5, r: ['', '', '', '', ''] },
        { x: 60, r: ['', '', '', '', ''] },
        { x: 67.5, r: ['', '', '', '', ''] },
        { x: 75, r: ['', '', '', '', ''] },
      ],
    },
    exp2: {
      id: 'exp2',
      badge: 'Ablation 3',
      name: 'ชุดที่ 2: วัดเวลาปิด T₁° เทียบความหนาแน่นเชิงพื้นที่ σ (หักล้างมวลตัดกัน!)',
      iv: 'ความหนาแน่นเชิงพื้นที่ σ = m/(LW) (7–9 ค่า: 0.15 ถึง 3.8 kg/m²)',
      dv: 'เวลาปิดถึงมุมเกณฑ์ 1°: T₁° (วินาที)',
      cv: 'ขนาดปก L=21 cm, W=28 cm, มุมปล่อย θ₀ = 50°, ปิดขอบข้าง (C_I = 1.0)',
      goal: 'หักล้างโมเดลสุญญากาศที่บอกว่าเวลาตกไม่ขึ้นกับมวล! แสดงว่าเมื่อ σ < 1 kg/m² เวลาปิดพุ่งขึ้นชัดเจนตามพารามิเตอร์ไร้มิติ δ',
      modeType: 't_vs_sigma',
      xHeader: 'σ (kg/m²)',
      yHeader: 'T₁° (s)',
      defaultParams: { L: 21.0, W: 28.0, m: 40, CI: 1.0, tauF: 0.5, theta0: 50, thetaEnd: 1.0 },
      defaultRows: [
        { x: 0.15, r: ['', '', '', '', ''] },
        { x: 0.30, r: ['', '', '', '', ''] },
        { x: 0.50, r: ['', '', '', '', ''] },
        { x: 0.80, r: ['', '', '', '', ''] },
        { x: 1.20, r: ['', '', '', '', ''] },
        { x: 2.00, r: ['', '', '', '', ''] },
        { x: 3.00, r: ['', '', '', '', ''] },
      ],
    },
    exp3: {
      id: 'exp3',
      badge: 'Ablation 2',
      name: 'ชุดที่ 3: คู่เทียบ “ปกทึบ vs ปกเจาะรู” (แยกผลอากาศออกจากแรงเสียดทานสัน)',
      iv: 'มุมปล่อยเริ่มต้น θ₀ (7 ค่า: 15° ถึง 75°) ของปกทึบเทียบกับปกเจาะรูที่มวลเท่ากัน',
      dv: 'เวลาปิด T₁° (วินาที)',
      cv: 'บานพับเดิมเป๊ะ, ขนาด L×W เดิม, มวลและ I_p เท่ากัน (±0.5 g)',
      goal: 'พิสูจน์ให้ Opponent เชื่อ 100% ว่าแรงต้านมาจากอากาศถูกกักใต้ปก (ปกเจาะรูตกเกือบเท่าเส้น Vacuum!)',
      modeType: 't_vs_theta0',
      xHeader: 'θ₀ (°)',
      yHeader: 'T₁° (s)',
      defaultParams: { L: 21.0, W: 28.0, m: 40, CI: 0.45, tauF: 1.0, theta0: 50, thetaEnd: 1.0 },
      defaultRows: [
        { x: 15, r: ['', '', '', '', ''] },
        { x: 25, r: ['', '', '', '', ''] },
        { x: 35, r: ['', '', '', '', ''] },
        { x: 45, r: ['', '', '', '', ''] },
        { x: 55, r: ['', '', '', '', ''] },
        { x: 65, r: ['', '', '', '', ''] },
        { x: 75, r: ['', '', '', '', ''] },
      ],
    },
    exp4: {
      id: 'exp4',
      badge: 'Ablation 4',
      name: 'ชุดที่ 4: ฐานอะคริลิกแข็ง vs ปึกกระดาษจริง (ความพรุนและการเด้ง)',
      iv: 'มุมปล่อยเริ่มต้น θ₀ (7 ค่า: 15° ถึง 75°) บนฐานอะคริลิก vs ปึกกระดาษ',
      dv: 'เวลาปิด T₁° (s) และมุมเด้งสูงสุดหลังกระแทก θ_rebound (°)',
      cv: 'แผ่นปกแข็ง 150 g เดิม, บานพับเดิม, เปิดขอบข้าง',
      goal: 'ศึกษาข้อแตกต่างของหนังสือจริง (หน้ากระดาษยุบตัวและดูดซับพลังงานกระแทก) เทียบกับฐานแข็งในอุดมคติ',
      modeType: 't_vs_theta0',
      xHeader: 'θ₀ (°)',
      yHeader: 'T₁° (s)',
      defaultParams: { L: 21.0, W: 28.0, m: 150, CI: 0.45, tauF: 2.0, theta0: 50, thetaEnd: 1.0 },
      defaultRows: [
        { x: 15, r: ['', '', '', '', ''] },
        { x: 25, r: ['', '', '', '', ''] },
        { x: 35, r: ['', '', '', '', ''] },
        { x: 45, r: ['', '', '', '', ''] },
        { x: 55, r: ['', '', '', '', ''] },
        { x: 65, r: ['', '', '', '', ''] },
        { x: 75, r: ['', '', '', '', ''] },
      ],
    },
    exp5: {
      id: 'exp5',
      badge: '2D Aspect Ratio',
      name: 'ชุดที่ 5: กวาดสัดส่วน 2D Aspect Ratio W/L (พิสูจน์สูตร Fourier–Bessel ไร้ Fit!)',
      iv: 'สัดส่วน W/L (7 ค่า: 0.4 ถึง 2.2) โดยคุมพื้นที่ A = LW = 400 cm² และมวล m เท่ากันทุกแผ่น!',
      dv: 'เวลาปิด T₁° (วินาที)',
      cv: 'พื้นที่ปกคงที่ A = 400 cm², มวลปก m = 25 g, มุมปล่อย θ₀ = 55°, เปิดขอบข้างทั้งหมด',
      goal: 'ยืนยันสูตร C_I(W/L) จากสมการปัวซง 2 มิติโดยตรง: ยิ่งแผ่นกว้างเตี้ย (W/L มาก) อากาศรั่วออกข้างยากขึ้น ค่า C_I สูงขึ้น!',
      modeType: 't_vs_ar',
      xHeader: 'AR = W/L',
      yHeader: 'T₁° (s)',
      defaultParams: { L: 20.0, W: 20.0, m: 25, CI: 0.32, tauF: 0.5, theta0: 55, thetaEnd: 1.0 },
      defaultRows: [
        { x: 0.4, r: ['', '', '', '', ''] },
        { x: 0.6, r: ['', '', '', '', ''] },
        { x: 0.8, r: ['', '', '', '', ''] },
        { x: 1.0, r: ['', '', '', '', ''] },
        { x: 1.33, r: ['', '', '', '', ''] },
        { x: 1.7, r: ['', '', '', '', ''] },
        { x: 2.2, r: ['', '', '', '', ''] },
      ],
    },
    exp6: {
      id: 'exp6',
      badge: 'Bounce & Audio',
      name: 'ชุดที่ 6: วัดเวลาปิด & คาบเด้งด้วยไมโครโฟน 44.1 kHz (Audio Scope)',
      iv: 'มุมปล่อยเริ่มต้น θ₀ (7 ค่า: 20° ถึง 80°) บนฐานอะคริลิกแข็ง',
      dv: 'เวลาปิดครั้งแรก T_close (s) จากคลื่นเสียง “ปัง!” แรก (44.1 kHz)',
      cv: 'ปกอะคริลิก/ปกแข็ง m = 150 g, L = 21 cm, W = 28 cm, เปิดขอบข้าง (2D อัตโนมัติ)',
      goal: 'ทดสอบความแม่นยำการจับเวลาด้วยเสียง 44.1 kHz (ละเอียด 0.02 ms) เทียบกับเส้นทฤษฎี Combined 2D',
      modeType: 't_vs_theta0',
      xHeader: 'θ₀ (°)',
      yHeader: 'T_audio (s)',
      defaultParams: { L: 21.0, W: 28.0, m: 150, CI: 0.44, tauF: 1.5, theta0: 60, thetaEnd: 1.0 },
      defaultRows: [
        { x: 20, r: ['', '', '', '', ''] },
        { x: 30, r: ['', '', '', '', ''] },
        { x: 40, r: ['', '', '', '', ''] },
        { x: 50, r: ['', '', '', '', ''] },
        { x: 60, r: ['', '', '', '', ''] },
        { x: 70, r: ['', '', '', '', ''] },
        { x: 80, r: ['', '', '', '', ''] },
      ],
    },
  };

  let nbState = {
    planId: 'exp1',
    params: { ...EXP_PLANS.exp1.defaultParams },
    rows: JSON.parse(JSON.stringify(EXP_PLANS.exp1.defaultRows)),
  };

  function loadNbState() {
    try {
      const raw = localStorage.getItem('iypt_student_notebook_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && EXP_PLANS[parsed.planId] && Array.isArray(parsed.rows)) {
          nbState = parsed;
        }
      }
    } catch (_) {}
  }

  function saveNbState() {
    try { localStorage.setItem('iypt_student_notebook_v1', JSON.stringify(nbState)); } catch (_) {}
  }

  function getTheoryForRow(plan, p, xVal) {
    const P = window.FallingBookApp.Physics;
    const base = {
      L: p.L / 100,
      W: p.W / 100,
      m: p.m / 1000,
      ciMode: 'manual',
      CI: p.CI,
      mu: 1.81e-5,
      rho: 1.20,
      h0: 0.0005,
      tauF: p.tauF / 1000,
      CD: 1.20,
      theta0Deg: p.theta0,
      thetaEndDeg: p.thetaEnd,
    };
    if (plan.modeType === 'omega_vs_theta0') {
      const full = P.solveModel({ ...base, theta0Deg: xVal }, 'full');
      const vac = P.solveModel({ ...base, theta0Deg: xVal }, 'vacuum');
      return { theory: full.omegaMax, vac: vac.omegaMax };
    }
    if (plan.modeType === 't_vs_sigma') {
      const mFromSig = Math.max(0.002, xVal * base.L * base.W);
      const full = P.solveModel({ ...base, m: mFromSig }, 'full');
      const vac = P.solveModel({ ...base, m: mFromSig }, 'vacuum');
      return { theory: full.tEnd, vac: vac.tEnd };
    }
    if (plan.modeType === 't_vs_ar') {
      const area = base.L * base.W;
      const ar = Math.max(0.15, xVal);
      const Lnew = Math.sqrt(area / ar);
      const Wnew = Math.sqrt(area * ar);
      const full = P.solveModel({ ...base, L: Lnew, W: Wnew, ciMode: 'auto2d' }, 'full');
      const vac = P.solveModel({ ...base, L: Lnew, W: Wnew }, 'vacuum');
      return { theory: full.tEnd, vac: vac.tEnd };
    }
    const full = P.solveModel({ ...base, theta0Deg: xVal }, 'full');
    const vac = P.solveModel({ ...base, theta0Deg: xVal }, 'vacuum');
    return { theory: full.tEnd, vac: vac.tEnd };
  }

  function renderNotebookTab(container) {
    if (!container) return;
    loadNbState();
    const plan = EXP_PLANS[nbState.planId];

    container.innerHTML = `
      <div class="space-y-6">
        <!-- Plan Selector & Experiment Matrix -->
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span class="px-2.5 py-0.5 rounded-full bg-teal-600 text-white text-[11px] font-bold">Experiment Designer + Live Lab Notebook</span>
              <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-1">📋 ออกแบบตารางการทดลอง &amp; สมุดบันทึกผลจริง (Theory Overlay สด!)</h3>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">เลือกแผนการทดลองมาตรฐาน IYPT, พิมพ์ใบงานไปจดในห้องแลป, หรือกรอกผลที่วัดได้จริง 5 รอบเพื่อให้เว็บคำนวณค่าเฉลี่ยและพล็อตจุดเทียบสมการ RK4 ทันที!</p>
            </div>
            <button type="button" id="printWorksheetBtn" class="px-4 py-2 rounded-xl bg-slate-900 dark:bg-indigo-600 hover:bg-slate-700 text-white text-xs font-semibold shrink-0 transition">🖨️ พิมพ์ใบงานตารางบันทึกผล</button>
          </div>

          <!-- 6 Experiment Plan Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            ${Object.values(EXP_PLANS).map(ep => `
              <button type="button" data-plan="${ep.id}" class="nb-plan-btn text-left p-3 rounded-xl border transition ${ep.id === nbState.planId ? 'border-teal-600 bg-teal-50/70 dark:bg-teal-950/50 ring-2 ring-teal-500/30' : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 hover:border-teal-400'}">
                <span class="text-[10px] font-bold uppercase text-teal-700 dark:text-teal-300">${ep.badge}</span>
                <div class="text-xs font-bold text-slate-900 dark:text-white mt-0.5 leading-snug">${ep.name}</div>
              </button>
            `).join('')}
          </div>

          <!-- Variables Matrix Summary -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div class="rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 p-3">
              <div class="font-bold text-indigo-800 dark:text-indigo-300">🔹 ตัวแปรต้น (Independent Variable)</div>
              <p class="text-slate-700 dark:text-slate-300 mt-1">${plan.iv}</p>
            </div>
            <div class="rounded-xl bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 p-3">
              <div class="font-bold text-rose-800 dark:text-rose-300">🔸 ตัวแปรตาม (Dependent Variable)</div>
              <p class="text-slate-700 dark:text-slate-300 mt-1">${plan.dv}</p>
            </div>
            <div class="rounded-xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800 p-3">
              <div class="font-bold text-teal-800 dark:text-teal-300">🔒 ตัวแปรควบคุม (Controlled)</div>
              <p class="text-slate-700 dark:text-slate-300 mt-1">${plan.cv}</p>
            </div>
          </div>
          <div class="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 rounded-xl px-3.5 py-2.5 border border-slate-200 dark:border-slate-700">
            <strong>🎯 เป้าหมายทางฟิสิกส์ของชุดนี้:</strong> ${plan.goal}
          </div>
        </div>

        <!-- Student Setup Parameters + Editable 5-Trial Table -->
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">✍️ ตารางบันทึกผลทดลองจริง (กรอกข้อมูล $r_1 \\text{–} r_5$ ที่วัดได้ลงช่องได้เลย — เซฟอัตโนมัติ!)</h4>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" id="nbFillPracticeBtn" class="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold transition">✨ เติมตัวเลขฝึกใช้งาน</button>
              <button type="button" id="nbAddRowBtn" class="px-3 py-1.5 rounded-lg border border-teal-500 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40 text-xs font-semibold transition">+ เพิ่มแถว</button>
              <button type="button" id="nbClearRowsBtn" class="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition">ล้างข้อมูล</button>
              <button type="button" id="nbExportCsvBtn" class="px-3 py-1.5 rounded-lg border border-indigo-400 text-indigo-700 dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition">↓ CSV</button>
            </div>
          </div>

          <!-- Setup Params Bar -->
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs">
            <div><label class="block text-[10px] font-bold text-slate-500 mb-0.5">ยาว L (cm)</label><input id="nbL" type="number" step="0.5" value="${nbState.params.L}" class="nb-input" /></div>
            <div><label class="block text-[10px] font-bold text-slate-500 mb-0.5">กว้าง W (cm)</label><input id="nbW" type="number" step="0.5" value="${nbState.params.W}" class="nb-input" /></div>
            <div><label class="block text-[10px] font-bold text-slate-500 mb-0.5">${plan.modeType === 't_vs_sigma' ? 'มุมปล่อย θ₀ (°)' : 'มวลปก m (g)'}</label><input id="nbMOrTh" type="number" step="1" value="${plan.modeType === 't_vs_sigma' ? nbState.params.theta0 : nbState.params.m}" class="nb-input" /></div>
            <div><label class="block text-[10px] font-bold text-slate-500 mb-0.5">ขอบข้าง C_I (0–1)</label><input id="nbCI" type="number" step="0.05" min="0" max="1" value="${nbState.params.CI}" class="nb-input" /></div>
            <div><label class="block text-[10px] font-bold text-slate-500 mb-0.5">เสียดทาน τ_f (mN·m)</label><input id="nbTf" type="number" step="0.1" min="0" value="${nbState.params.tauF}" class="nb-input" /></div>
            <div><label class="block text-[10px] font-bold text-slate-500 mb-0.5">มุมเกณฑ์ θ_end (°)</label><input id="nbThEnd" type="number" step="0.1" min="0.2" max="5" value="${nbState.params.thetaEnd}" class="nb-input" /></div>
          </div>

          <!-- Editable Data Table -->
          <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table class="w-full text-center text-xs">
              <thead class="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                <tr>
                  <th class="p-2 min-w-[76px]">${plan.xHeader}</th>
                  <th class="p-2">รอบ 1 ($r_1$)</th>
                  <th class="p-2">รอบ 2 ($r_2$)</th>
                  <th class="p-2">รอบ 3 ($r_3$)</th>
                  <th class="p-2">รอบ 4 ($r_4$)</th>
                  <th class="p-2">รอบ 5 ($r_5$)</th>
                  <th class="p-2 min-w-[90px]">ค่าเฉลี่ย (Mean)</th>
                  <th class="p-2 min-w-[78px] text-teal-700 dark:text-teal-300">Theory (RK4)</th>
                  <th class="p-2 min-w-[66px]">% Diff</th>
                  <th class="p-2 w-8"></th>
                </tr>
              </thead>
              <tbody id="nbTableBody" class="divide-y divide-slate-100 dark:divide-slate-800"></tbody>
            </table>
          </div>

          <!-- Live Student Overlay Plot -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2 items-start">
            <div class="lg:col-span-9 space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-xs font-bold text-slate-800 dark:text-slate-200">📈 กราฟจุดผลทดลองจริง + เส้นทฤษฎี Overlay (อัปเดตทุกครั้งที่พิมพ์!)</span>
                <div class="flex items-center gap-2">
                  <span id="nbStatsBadge" class="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-200">กรอกข้อมูลอย่างน้อย 2 แถวเพื่อคำนวณ R²</span>
                  <button type="button" id="nbExportPngBtn" class="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-[11px] font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition">↓ PNG</button>
                </div>
              </div>
              <div class="relative w-full h-72 sm:h-80 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                <canvas id="nbOverlayCanvas" class="sci-canvas"></canvas>
              </div>
            </div>
            <div class="lg:col-span-3 space-y-2.5">
              <div class="rounded-xl bg-teal-50/60 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800 p-3.5 text-xs space-y-1.5">
                <div class="font-bold text-teal-900 dark:text-teal-200">📌 สรุปการเทียบทฤษฎี</div>
                <div id="nbSummaryText" class="text-slate-700 dark:text-slate-300 leading-relaxed">กรอกข้อมูลการทดลอง (หรือกดปุ่ม “เติมตัวเลขฝึกใช้งาน”) เพื่อดูผลสรุปความสอดคล้องกับทฤษฎี RK4</div>
              </div>
              <div class="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>💡 ทิปใช้กราฟนี้ไปแข่งจริง:</strong> กดปุ่ม <strong>↓ PNG</strong> ได้รูปกราฟจุด Scatter + เส้นทฤษฎีอิสระที่คมชัด ไปวางในสไลด์นำเสนอได้ทันที!
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Plan selection
    container.querySelectorAll('.nb-plan-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.plan;
        nbState = {
          planId: pid,
          params: { ...EXP_PLANS[pid].defaultParams },
          rows: JSON.parse(JSON.stringify(EXP_PLANS[pid].defaultRows)),
        };
        saveNbState();
        renderNotebookTab(container);
      });
    });

    // Setup params inputs
    const syncParams = () => {
      nbState.params.L = Math.max(5, parseFloat(document.getElementById('nbL').value) || 21);
      nbState.params.W = Math.max(5, parseFloat(document.getElementById('nbW').value) || 28);
      if (plan.modeType === 't_vs_sigma') {
        nbState.params.theta0 = Math.min(85, Math.max(10, parseFloat(document.getElementById('nbMOrTh').value) || 50));
      } else {
        nbState.params.m = Math.max(2, parseFloat(document.getElementById('nbMOrTh').value) || 40);
      }
      nbState.params.CI = Math.min(1, Math.max(0, parseFloat(document.getElementById('nbCI').value)));
      if (isNaN(nbState.params.CI)) nbState.params.CI = 0.45;
      nbState.params.tauF = Math.max(0, parseFloat(document.getElementById('nbTf').value) || 0);
      nbState.params.thetaEnd = Math.min(5, Math.max(0.2, parseFloat(document.getElementById('nbThEnd').value) || 1.0));
      saveNbState();
      refreshTableComputedAndPlots();
    };
    ['nbL', 'nbW', 'nbMOrTh', 'nbCI', 'nbTf', 'nbThEnd'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', syncParams);
    });

    function buildRowsDom() {
      const tbody = document.getElementById('nbTableBody');
      if (!tbody) return;
      tbody.innerHTML = nbState.rows.map((row, ri) => `
        <tr data-ridx="${ri}" class="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
          <td class="p-1.5"><input type="number" step="any" data-field="x" value="${row.x}" class="nb-input font-bold" /></td>
          ${[0, 1, 2, 3, 4].map(ti => `<td class="p-1"><input type="number" step="any" data-field="r${ti}" placeholder="—" value="${row.r[ti]}" class="nb-input" /></td>`).join('')}
          <td class="p-1.5 font-mono font-bold text-slate-900 dark:text-white" id="nbMean_${ri}">—</td>
          <td class="p-1.5 font-mono font-semibold text-teal-700 dark:text-teal-300" id="nbTh_${ri}">—</td>
          <td class="p-1.5 font-mono" id="nbDiff_${ri}">—</td>
          <td class="p-1"><button type="button" data-del="${ri}" class="nb-del-btn text-slate-400 hover:text-rose-600 px-1" title="ลบแถว">✕</button></td>
        </tr>
      `).join('');

      tbody.querySelectorAll('input').forEach(inpEl => {
        inpEl.addEventListener('input', () => {
          const ri = parseInt(inpEl.closest('tr').dataset.ridx, 10);
          const f = inpEl.dataset.field;
          if (f === 'x') nbState.rows[ri].x = parseFloat(inpEl.value) || 0;
          else nbState.rows[ri].r[parseInt(f.slice(1), 10)] = inpEl.value;
          saveNbState();
          refreshTableComputedAndPlots();
        });
      });
      tbody.querySelectorAll('.nb-del-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (nbState.rows.length <= 2) return;
          nbState.rows.splice(parseInt(btn.dataset.del, 10), 1);
          saveNbState();
          buildRowsDom();
          refreshTableComputedAndPlots();
        });
      });
    }

    function refreshTableComputedAndPlots() {
      const P = window.FallingBookApp.Physics;
      const validPts = [];
      const obsArr = [], predArr = [];
      const isTime = plan.modeType !== 'omega_vs_theta0';
      const dec = isTime ? 3 : 2;

      nbState.rows.forEach((row, ri) => {
        const thObj = getTheoryForRow(plan, nbState.params, row.x);
        const thEl = document.getElementById(`nbTh_${ri}`);
        const meanEl = document.getElementById(`nbMean_${ri}`);
        const diffEl = document.getElementById(`nbDiff_${ri}`);
        if (thEl) thEl.textContent = isFinite(thObj.theory) ? thObj.theory.toFixed(dec) : 'Stuck';

        const nums = row.r.map(v => parseFloat(v)).filter(v => isFinite(v));
        if (nums.length > 0 && isFinite(thObj.theory)) {
          const ms = P.meanSd(nums);
          const diffPct = ((ms.mean - thObj.theory) / Math.max(Math.abs(thObj.theory), 1e-6)) * 100;
          if (meanEl) meanEl.textContent = ms.mean.toFixed(dec);
          if (diffEl) {
            diffEl.textContent = `${diffPct >= 0 ? '+' : ''}${diffPct.toFixed(1)}%`;
            diffEl.className = `p-1.5 font-mono ${Math.abs(diffPct) <= 8 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`;
          }
          validPts.push({ x: row.x, y: ms.mean, theory: thObj.theory, absDiffPct: Math.abs(diffPct) });
          obsArr.push(ms.mean);
          predArr.push(thObj.theory);
        } else {
          if (meanEl) meanEl.textContent = '—';
          if (diffEl) diffEl.textContent = '—';
        }
      });

      const badge = document.getElementById('nbStatsBadge');
      const sumEl = document.getElementById('nbSummaryText');
      if (validPts.length >= 2) {
        const met = P.calcMetrics(obsArr, predArr);
        const avgDiff = validPts.reduce((a, b) => a + b.absDiffPct, 0) / validPts.length;
        badge.textContent = `R² = ${met.r2.toFixed(3)} · เฉลี่ยต่าง ${avgDiff.toFixed(1)}% (${validPts.length} จุด)`;
        if (sumEl) {
          sumEl.innerHTML = `เก็บครบ <strong>${validPts.length} จุด</strong> ค่าความสอดคล้อง <strong>R² = ${met.r2.toFixed(3)}</strong> (ความต่างเฉลี่ยเทียบทฤษฎี <strong>${avgDiff.toFixed(1)}%</strong>) ${avgDiff <= 6 ? '— จุดข้อมูลเรียงตัวตามเส้นทฤษฎีได้ดีมาก!' : '— ลองเช็กค่า L, W, m, C_I หรือ τ_f ให้ตรงชุดทดลองจริงครับ'}`;
        }
      } else {
        badge.textContent = 'กรอกข้อมูลจริง (หรือกด “เติมตัวเลขฝึกใช้งาน”) เพื่อคำนวณ R²';
        if (sumEl) sumEl.textContent = 'กรอกข้อมูลการทดลอง (หรือกดปุ่ม “เติมตัวเลขฝึกใช้งาน”) เพื่อดูผลสรุปความสอดคล้องกับทฤษฎี RK4';
      }

      const canvas = document.getElementById('nbOverlayCanvas');
      if (!canvas) return;

      const xs = nbState.rows.map(r => r.x).filter(v => isFinite(v));
      const xMinRaw = xs.length ? Math.min(...xs) : 10;
      const xMaxRaw = xs.length ? Math.max(...xs) : 80;
      const isUnitlessX = plan.modeType === 't_vs_sigma' || plan.modeType === 't_vs_ar';
      const xPad = Math.max(isUnitlessX ? 0.12 : 5, (xMaxRaw - xMinRaw) * 0.08);
      const xMin = Math.max(0, xMinRaw - xPad);
      const xMax = xMaxRaw + xPad;

      const curveTh = [], curveVac = [];
      const steps = 28;
      for (let i = 0; i <= steps; i++) {
        const xv = Math.max(isUnitlessX ? 0.15 : 5, xMin + ((xMax - xMin) * i) / steps);
        if (!isUnitlessX && xv > 84) continue;
        const tRes = getTheoryForRow(plan, nbState.params, xv);
        if (isFinite(tRes.theory)) curveTh.push([xv, tRes.theory]);
        if (isFinite(tRes.vac)) curveVac.push([xv, tRes.vac]);
      }

      const allY = [
        ...curveTh.map(p => p[1]),
        ...curveVac.map(p => p[1]),
        ...validPts.map(p => p.y),
      ].filter(v => isFinite(v));
      const yMax = Math.max(0.2, ...allY) * 1.15;

      const cVac = P.isDarkMode() ? '#94a3b8' : '#64748b';
      const cTh = '#0d9488';
      const cData = '#be123c';

      P.drawAxesAndSeries(canvas, {
        xMin, xMax, yMin: 0, yMax,
        xTicks: P.niceTicks(xMin, xMax, 6),
        yTicks: P.niceTicks(0, yMax, 5),
        fmtX: (v) => isUnitlessX ? v.toFixed(1) : `${v.toFixed(0)}°`,
        fmtY: (v) => v.toFixed(isTime ? 2 : 1),
        xLabel: plan.xHeader,
        yLabel: plan.yHeader,
        lines: [
          { points: curveVac, color: cVac, dash: [6, 4], width: 2 },
          { points: curveTh, color: cTh, width: 2.5 },
        ],
        scatters: validPts.length ? [{ points: validPts, color: cData, r: 5.2 }] : [],
        legend: [
          { label: 'Vacuum Baseline', color: cVac, dash: [6, 4] },
          { label: 'Combined Theory Overlay', color: cTh },
          { label: 'ข้อมูลทดลอง (ค่าเฉลี่ย)', color: cData, type: 'dot' },
        ],
      });
    }

    buildRowsDom();
    refreshTableComputedAndPlots();

    // Fill practice synthetic data button
    document.getElementById('nbFillPracticeBtn').addEventListener('click', () => {
      const P = window.FallingBookApp.Physics;
      const rng = P.createRng(Date.now() % 100000);
      const isTime = plan.modeType !== 'omega_vs_theta0';
      nbState.rows.forEach(row => {
        const thObj = getTheoryForRow(plan, nbState.params, row.x);
        if (!isFinite(thObj.theory)) return;
        const noise = isTime ? thObj.theory * 0.025 + 0.002 : 0.18;
        row.r = Array.from({ length: 5 }, () => Math.max(0.01, thObj.theory + rng.gauss() * noise).toFixed(isTime ? 3 : 2));
      });
      saveNbState();
      buildRowsDom();
      refreshTableComputedAndPlots();
      window.FallingBookApp.showToast && window.FallingBookApp.showToast('เติมข้อมูลตัวอย่างฝึกใช้งานแล้ว (แทนที่ด้วยผลวัดจริงของทีมได้เลย!)');
    });

    document.getElementById('nbAddRowBtn').addEventListener('click', () => {
      const lastX = nbState.rows.length ? nbState.rows[nbState.rows.length - 1].x : 10;
      const step = plan.modeType === 't_vs_sigma' ? 0.5 : 5;
      nbState.rows.push({ x: parseFloat((lastX + step).toFixed(2)), r: ['', '', '', '', ''] });
      saveNbState();
      buildRowsDom();
      refreshTableComputedAndPlots();
    });

    document.getElementById('nbClearRowsBtn').addEventListener('click', () => {
      nbState.rows.forEach(row => { row.r = ['', '', '', '', '']; });
      saveNbState();
      buildRowsDom();
      refreshTableComputedAndPlots();
    });

    document.getElementById('nbExportCsvBtn').addEventListener('click', () => {
      const P = window.FallingBookApp.Physics;
      let csv = `# Student Experiment Log: ${plan.name}\n# L=${nbState.params.L}cm, W=${nbState.params.W}cm, m=${nbState.params.m}g, CI=${nbState.params.CI}, tauF=${nbState.params.tauF}mNm\n`;
      csv += `x_value,r1,r2,r3,r4,r5,mean,theory_rk4\n`;
      nbState.rows.forEach(row => {
        const nums = row.r.map(v => parseFloat(v)).filter(v => isFinite(v));
        const ms = nums.length ? P.meanSd(nums) : { mean: NaN };
        const th = getTheoryForRow(plan, nbState.params, row.x).theory;
        csv += `${row.x},${row.r.join(',')},${isFinite(ms.mean) ? ms.mean.toFixed(4) : ''},${isFinite(th) ? th.toFixed(4) : ''}\n`;
      });
      window.FallingBookApp.downloadFile && window.FallingBookApp.downloadFile(`lab_notebook_${plan.id}.csv`, csv, 'text/csv;charset=utf-8;');
    });

    document.getElementById('nbExportPngBtn').addEventListener('click', () => {
      try {
        const a = document.createElement('a');
        a.href = document.getElementById('nbOverlayCanvas').toDataURL('image/png');
        a.download = `my_experiment_overlay_${plan.id}.png`;
        a.click();
        window.FallingBookApp.showToast && window.FallingBookApp.showToast('บันทึกกราฟผลทดลอง PNG แล้ว ✓');
      } catch (_) {}
    });

    // Print-Ready Lab Worksheet popup/window
    document.getElementById('printWorksheetBtn').addEventListener('click', () => {
      const win = window.open('', '_blank', 'width=900,height=720');
      if (!win) {
        window.print();
        return;
      }
      const rowsHtml = nbState.rows.map(r => `
        <tr>
          <td style="font-weight:700">${r.x}</td>
          <td></td><td></td><td></td><td></td><td></td>
          <td></td><td></td>
        </tr>
      `).join('');
      win.document.write(`<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>ใบงานบันทึกผลแลป — ${plan.name}</title>
        <style>
          body { font-family: 'Noto Sans Thai', sans-serif; padding: 24px; color: #111; line-height: 1.5; }
          h1 { font-size: 18px; margin: 0 0 6px; }
          .meta { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; border: 1px solid #999; padding: 10px; margin: 12px 0; font-size: 12px; }
          table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 12px; }
          th, td { border: 1px solid #333; padding: 8px 6px; text-align: center; height: 26px; }
          th { background: #f1f5f9; }
          .note { font-size: 11px; margin-top: 14px; border-top: 1px dashed #666; padding-top: 8px; }
        </style></head><body>
        <h1>ใบงานบันทึกผลการทดลอง: PYPT / IYPT 2027 #17 Falling Book Cover</h1>
        <div style="font-size:13px;font-weight:700">${plan.name}</div>
        <div class="meta">
          <div>ชื่อผู้ทดลอง: _______________________</div>
          <div>วันที่ / อุณหภูมิห้อง: ________ °C</div>
          <div>กล้อง / เฟรมเรต: ________ fps</div>
          <div>ยาวปก L = ______ cm · กว้าง W = ______ cm</div>
          <div>มวลปก m = ______ g · σ = ______ kg/m²</div>
          <div>มุมค้าง θ_slip = ______° · τ_f = ______ mN·m</div>
        </div>
        <div style="font-size:12px">
          <strong>ตัวแปรต้น:</strong> ${plan.iv}<br/>
          <strong>ตัวแปรตาม:</strong> ${plan.dv}<br/>
          <strong>ตัวแปรควบคุม:</strong> ${plan.cv}
        </div>
        <table>
          <thead><tr><th>${plan.xHeader}</th><th>รอบ 1</th><th>รอบ 2</th><th>รอบ 3</th><th>รอบ 4</th><th>รอบ 5</th><th>ค่าเฉลี่ย (Mean)</th><th>หมายเหตุ</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
        <div class="note">
          <strong>เช็กลิสต์ก่อนปล่อยปก:</strong> [ ] โต๊ะระดับน้ำ ±0.2°  [ ] กล้องห่าง 1.2–1.5 m  [ ] มีไม้บรรทัดอ้างอิงในระนาบปก  [ ] ปล่อยด้วยด้าย/แม่เหล็ก (ไม่ใช้มือปล่อย)  [ ] ผนังข้างห่างปก ~1 mm ไม่เสียดสี
        </div>
        <script>window.onload = function(){ window.print(); };<\/script>
        </body></html>`);
      win.document.close();
    });

    if (window.FallingBookApp.renderMathIn) window.FallingBookApp.renderMathIn(container);
    window.FallingBookApp.LabNotebook.redrawStudentPlots = refreshTableComputedAndPlots;
  }

  // ==================== PART 2: SYNTHETIC MOCK DATA PROTOTYPE ====================
  let mockSeed = 202717;
  let activeMockTab = 'A';
  let mockDataCache = null;

  function generateAllMockDatasets(seed) {
    const P = window.FallingBookApp.Physics;
    const rng = P.createRng(seed);

    // Dataset A: Omega_max vs theta0 (Open vs Closed)
    const baseA = { L: 0.21, W: 0.28, m: 0.04, rho: 1.20, mu: 1.81e-5, h0: 0.0005, tauF: 0.001, CD: 1.2, thetaEndDeg: 1.0 };
    const anglesA = [15, 22.5, 30, 37.5, 45, 52.5, 60, 67.5, 75];
    const dsA = { open: [], closed: [], curveVac: [], curveOpen: [], curveClosed: [] };
    anglesA.forEach(ang => {
      const rOpen = P.solveModel({ ...baseA, theta0Deg: ang, CI: 0.45 }, 'full');
      const rClosed = P.solveModel({ ...baseA, theta0Deg: ang, CI: 1.0 }, 'full');
      const trialsO = Array.from({ length: 5 }, () => rOpen.omegaMax + rng.gauss() * 0.22 - 0.12);
      const trialsC = Array.from({ length: 5 }, () => rClosed.omegaMax + rng.gauss() * 0.20 - 0.10);
      const sO = P.meanSd(trialsO);
      const sC = P.meanSd(trialsC);
      dsA.open.push({ x: ang, trials: trialsO, mean: sO.mean, sd: sO.sd, theory: rOpen.omegaMax });
      dsA.closed.push({ x: ang, trials: trialsC, mean: sC.mean, sd: sC.sd, theory: rClosed.omegaMax });
    });
    for (let ang = 12; ang <= 78; ang += 3) {
      dsA.curveVac.push([ang, P.solveModel({ ...baseA, theta0Deg: ang, CI: 0 }, 'vacuum').omegaMax]);
      dsA.curveOpen.push([ang, P.solveModel({ ...baseA, theta0Deg: ang, CI: 0.45 }, 'full').omegaMax]);
      dsA.curveClosed.push([ang, P.solveModel({ ...baseA, theta0Deg: ang, CI: 1.0 }, 'full').omegaMax]);
    }

    // Dataset B: T_1deg vs sigma
    const baseB = { theta0Deg: 50, L: 0.21, W: 0.28, rho: 1.20, mu: 1.81e-5, h0: 0.0005, tauF: 0.0005, CD: 1.25, CI: 1.0, thetaEndDeg: 1.0 };
    const sigmasB = [0.15, 0.25, 0.40, 0.65, 1.0, 1.5, 2.2, 3.0, 3.8];
    const dsB = { rows: [], curveVac: [], curveFull: [] };
    sigmasB.forEach(sig => {
      const m = sig * baseB.L * baseB.W;
      const rFull = P.solveModel({ ...baseB, m }, 'full');
      const sigmaNoise = rFull.tEnd * 0.025 + 0.003;
      const trials = Array.from({ length: 5 }, () => rFull.tEnd + rng.gauss() * sigmaNoise + 0.004);
      const s = P.meanSd(trials);
      dsB.rows.push({ x: sig, trials, mean: s.mean, sd: s.sd, theory: rFull.tEnd });
    });
    const vacT = P.solveModel({ ...baseB, m: 0.15 }, 'vacuum').tEnd;
    dsB.curveVac.push([0.1, vacT], [4.0, vacT]);
    for (let sig = 0.12; sig <= 4.0; sig += 0.12) {
      dsB.curveFull.push([sig, P.solveModel({ ...baseB, m: sig * baseB.L * baseB.W }, 'full').tEnd]);
    }

    // Dataset C: Single-run Omega(theta)
    const baseC = { theta0Deg: 60, L: 0.21, W: 0.28, m: 0.025, rho: 1.20, mu: 1.81e-5, h0: 0.0005, tauF: 0.0008, CD: 1.2, CI: 1.0, thetaEndDeg: 0.6 };
    const simCF = P.solveModel(baseC, 'full');
    const simCV = P.solveModel(baseC, 'vacuum');
    const simCI = P.solveModel(baseC, 'inertial');
    const targetAngles = [58, 54, 50, 45, 40, 35, 30, 25, 20, 16, 12, 9, 7, 5, 3.5, 2.2, 1.4, 0.8];
    const rowsC = targetAngles.map(deg => {
      const rad = deg * P.DEG2RAD;
      let best = simCF.samples[0];
      let minD = Math.abs(best.theta - rad);
      for (const s of simCF.samples) {
        const d = Math.abs(s.theta - rad);
        if (d < minD) { minD = d; best = s; }
      }
      const trials = Array.from({ length: 5 }, () => Math.max(0.2, best.omega + rng.gauss() * (0.12 + 0.015 * best.omega)));
      const s = P.meanSd(trials);
      return { x: deg, trials, mean: s.mean, sd: s.sd, theory: best.omega };
    });
    const dsC = {
      rows: rowsC,
      curveVac: simCV.samples.map(s => [s.theta * P.RAD2DEG, s.omega]),
      curveIne: simCI.samples.map(s => [s.theta * P.RAD2DEG, s.omega]),
      curveFull: simCF.samples.map(s => [s.theta * P.RAD2DEG, s.omega]),
    };

    return { A: dsA, B: dsB, C: dsC };
  }

  function drawMockCharts() {
    const P = window.FallingBookApp.Physics;
    if (!mockDataCache) mockDataCache = generateAllMockDatasets(mockSeed);
    const canvas = document.getElementById('mockChartCanvas');
    if (!canvas) return;

    const grid = document.getElementById('toggleMockGrid')?.checked || false;
    const badges = document.getElementById('mockStatsBadges');
    const comm = document.getElementById('mockCommentary');
    const spec = document.getElementById('mockSetupSpec');
    const table = document.getElementById('mockRawTable');

    const cVac = P.isDarkMode() ? '#94a3b8' : '#64748b';
    const cOpen = '#4f46e5';
    const cClosed = '#0d9488';
    const cFull = '#be123c';

    if (activeMockTab === 'A') {
      const d = mockDataCache.A;
      const metO = P.calcMetrics(d.open.map(r => r.mean), d.open.map(r => r.theory));
      const metC = P.calcMetrics(d.closed.map(r => r.mean), d.closed.map(r => r.theory));
      P.drawAxesAndSeries(canvas, {
        grid,
        xMin: 10, xMax: 80, yMin: 0, yMax: 13.5,
        xTicks: [15, 25, 35, 45, 55, 65, 75], yTicks: [0, 3, 6, 9, 12],
        fmtX: (v) => `${v}°`, fmtY: (v) => v.toFixed(0),
        xLabel: 'Initial Release Angle θ₀ (deg)', yLabel: 'Peak Angular Speed Ω_max (rad/s)',
        lines: [
          { points: d.curveVac, color: cVac, dash: [6, 4], width: 2 },
          { points: d.curveOpen, color: cOpen, width: 2.2 },
          { points: d.curveClosed, color: cClosed, width: 2.2 },
        ],
        scatters: [
          { points: d.open.map(r => ({ x: r.x, y: r.mean })), color: cOpen, r: 5 },
          { points: d.closed.map(r => ({ x: r.x, y: r.mean })), color: cClosed, shape: 'square', r: 5 },
        ],
        legend: [
          { label: 'Vacuum Theory', color: cVac, dash: [6, 4] },
          { label: 'Open Sides (Mock* + Theory)', color: cOpen, type: 'dot' },
          { label: 'Closed Sides (Mock* + Theory)', color: cClosed, type: 'dot' },
        ],
      });
      badges.innerHTML = `<span class="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">Open R² = ${metO.r2.toFixed(3)}</span><span class="px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-900/60 text-teal-800 dark:text-teal-200">Closed R² = ${metC.r2.toFixed(3)}</span>`;
      comm.textContent = 'สังเกตว่าเมื่อปิดขอบข้าง ความเร็วสูงสุดลดลงชัดเจน ~15–20% เทียบกับแบบเปิดข้าง และทั้งคู่ต่ำกว่าเส้นสุญญากาศมาก (*ข้อมูลจำลองเพื่อศึกษาแนวโน้มกราฟ)';
      spec.innerHTML = '<div>L = 21.0 cm · W = 28.0 cm · m = 40 g</div><div>σ = 0.68 kg/m² · τ_f = 1.0 mN·m</div><div>C_I(open) = 0.45 · C_I(closed) = 1.00</div><div>9 จุด × 5 รอบ (พล็อตเป็นจุดค่าเฉลี่ย)</div>';
      table.innerHTML = `<thead class="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"><tr><th class="p-2">Config</th><th class="p-2">θ₀ (°)</th><th class="p-2">r₁</th><th class="p-2">r₂</th><th class="p-2">r₃</th><th class="p-2">r₄</th><th class="p-2">r₅</th><th class="p-2">ค่าเฉลี่ย*</th><th class="p-2">Theory</th><th class="p-2">% Diff</th></tr></thead><tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">` +
        [...d.open.map(r => ({ c: 'Open', ...r })), ...d.closed.map(r => ({ c: 'Closed', ...r }))].map(r => {
          const diff = ((r.mean - r.theory) / r.theory) * 100;
          return `<tr><td class="p-2 font-semibold">${r.c}</td><td class="p-2">${r.x.toFixed(1)}</td>${r.trials.map(v => `<td class="p-2">${v.toFixed(2)}</td>`).join('')}<td class="p-2 font-semibold">${r.mean.toFixed(2)}</td><td class="p-2 text-teal-700 dark:text-teal-300">${r.theory.toFixed(2)}</td><td class="p-2">${diff >= 0 ? '+' : ''}${diff.toFixed(1)}%</td></tr>`;
        }).join('') + '</tbody>';
    } else if (activeMockTab === 'B') {
      const d = mockDataCache.B;
      const met = P.calcMetrics(d.rows.map(r => r.mean), d.rows.map(r => r.theory));
      const yMax = Math.max(...d.rows.map(r => r.mean)) * 1.18;
      P.drawAxesAndSeries(canvas, {
        grid,
        xMin: 0, xMax: 4.1, yMin: 0, yMax,
        xTicks: [0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0], yTicks: P.niceTicks(0, yMax, 5),
        fmtX: (v) => v.toFixed(1), fmtY: (v) => v.toFixed(2),
        xLabel: 'Cover Areal Density σ = m/(LW) (kg/m²)', yLabel: 'Closing Time to 1°: T₁° (s)',
        lines: [
          { points: d.curveVac, color: cVac, dash: [6, 4], width: 2 },
          { points: d.curveFull, color: cFull, width: 2.5 },
        ],
        scatters: [{ points: d.rows.map(r => ({ x: r.x, y: r.mean })), color: cFull, r: 5 }],
        legend: [
          { label: 'Vacuum (Mass cancels!)', color: cVac, dash: [6, 4] },
          { label: 'Combined Theory Overlay', color: cFull },
          { label: 'Mock Data* (ค่าเฉลี่ย 5 รอบ)', color: cFull, type: 'dot' },
        ],
      });
      badges.innerHTML = `<span class="px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200">R² = ${met.r2.toFixed(3)}</span>`;
      comm.textContent = 'หลักฐานหักล้างความเชื่อที่ว่า “มวลไม่มีผลต่อการตก”: ในสุญญากาศ T₁° เป็นเส้นแนวนอนคงที่ แต่ในอากาศปกเบา (σ < 0.7 kg/m²) จะมีเวลาปิดพุ่งขึ้นเกือบ 2 เท่า สอดคล้องกับพารามิเตอร์ไร้มิติ δ อย่างชัดเจน (*ข้อมูลจำลอง)';
      spec.innerHTML = '<div>θ₀ = 50° · L = 21.0 cm · W = 28.0 cm</div><div>Closed Sides (C_I = 1.00) · τ_f = 0.5 mN·m</div><div>กวาด σ: 0.15 → 3.80 kg/m²</div><div>9 จุด × 5 รอบ (พล็อตเป็นจุดค่าเฉลี่ย)</div>';
      table.innerHTML = `<thead class="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"><tr><th class="p-2">σ (kg/m²)</th><th class="p-2">r₁ (s)</th><th class="p-2">r₂</th><th class="p-2">r₃</th><th class="p-2">r₄</th><th class="p-2">r₅</th><th class="p-2">ค่าเฉลี่ย* (s)</th><th class="p-2">Theory (s)</th><th class="p-2">% Diff</th></tr></thead><tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">` +
        d.rows.map(r => {
          const diff = ((r.mean - r.theory) / r.theory) * 100;
          return `<tr><td class="p-2 font-semibold">${r.x.toFixed(2)}</td>${r.trials.map(v => `<td class="p-2">${v.toFixed(3)}</td>`).join('')}<td class="p-2 font-semibold">${r.mean.toFixed(3)}</td><td class="p-2 text-rose-700 dark:text-rose-300">${r.theory.toFixed(3)}</td><td class="p-2">${diff >= 0 ? '+' : ''}${diff.toFixed(1)}%</td></tr>`;
        }).join('') + '</tbody>';
    } else {
      const d = mockDataCache.C;
      const met = P.calcMetrics(d.rows.map(r => r.mean), d.rows.map(r => r.theory));
      const wMax = Math.max(12, ...d.curveVac.map(p => p[1])) * 1.08;
      P.drawAxesAndSeries(canvas, {
        grid,
        xMin: 0, xMax: 62, yMin: 0, yMax: wMax,
        xTicks: [0, 10, 20, 30, 40, 50, 60], yTicks: P.niceTicks(0, wMax, 5),
        fmtX: (v) => `${v}°`, fmtY: (v) => v.toFixed(0),
        xLabel: 'Opening Angle θ (deg)  [falling right → left]', yLabel: 'Angular Speed Ω (rad/s)',
        lines: [
          { points: d.curveVac, color: cVac, dash: [6, 4], width: 2 },
          { points: d.curveIne, color: cClosed, dash: [3, 3], width: 2 },
          { points: d.curveFull, color: cFull, width: 2.5 },
        ],
        scatters: [{ points: d.rows.map(r => ({ x: r.x, y: r.mean })), color: cFull, r: 4.8 }],
        legend: [
          { label: 'Vacuum Baseline', color: cVac, dash: [6, 4] },
          { label: 'Inertial Only', color: cClosed, dash: [3, 3] },
          { label: 'Combined Full Overlay', color: cFull },
          { label: 'Mock* (ค่าเฉลี่ย 5 รอบ)', color: cFull, type: 'dot' },
        ],
      });
      badges.innerHTML = `<span class="px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200">R² = ${met.r2.toFixed(3)}</span>`;
      comm.textContent = 'กราฟ Phase Portrait Ω(θ) ทำให้เห็น “การเบรกด้วยอากาศ” ชัดกว่ากราฟ θ(t) มาก: จาก 60° ลงถึง 15° ปกเร่งขึ้นตามแรงโน้มถ่วง แต่พอต่ำกว่า ~12° ความเร็วเชิงมุมหักหัวดิ่งลงอย่างรุนแรง! (*ข้อมูลจำลอง)';
      spec.innerHTML = '<div>θ₀ = 60° · m = 25 g (σ = 0.43 kg/m²)</div><div>L = 21.0 cm · W = 28.0 cm · Closed</div><div>τ_f = 0.8 mN·m · C_D = 1.20</div><div>18 มุม × 5 รอบ (พล็อตเป็นจุดค่าเฉลี่ย)</div>';
      table.innerHTML = `<thead class="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"><tr><th class="p-2">θ (°)</th><th class="p-2">r₁</th><th class="p-2">r₂</th><th class="p-2">r₃</th><th class="p-2">r₄</th><th class="p-2">r₅</th><th class="p-2">ค่าเฉลี่ย* (rad/s)</th><th class="p-2">Theory</th><th class="p-2">% Diff</th></tr></thead><tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">` +
        d.rows.map(r => {
          const diff = ((r.mean - r.theory) / r.theory) * 100;
          return `<tr><td class="p-2 font-semibold">${r.x.toFixed(1)}</td>${r.trials.map(v => `<td class="p-2">${v.toFixed(2)}</td>`).join('')}<td class="p-2 font-semibold">${r.mean.toFixed(2)}</td><td class="p-2 text-rose-700 dark:text-rose-300">${r.theory.toFixed(2)}</td><td class="p-2">${diff >= 0 ? '+' : ''}${diff.toFixed(1)}%</td></tr>`;
        }).join('') + '</tbody>';
    }
  }

  function initMockBindings() {
    document.querySelectorAll('.mock-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.mock-tab-btn').forEach(b => {
          b.className = 'mock-tab-btn px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition';
        });
        btn.className = 'mock-tab-btn px-3.5 py-2 rounded-xl text-xs font-semibold bg-teal-700 text-white transition';
        activeMockTab = btn.dataset.mock;
        drawMockCharts();
      });
    });

    const gridCb = document.getElementById('toggleMockGrid');
    if (gridCb) gridCb.addEventListener('change', drawMockCharts);

    const reseedBtn = document.getElementById('reseedMockBtn');
    if (reseedBtn) {
      reseedBtn.addEventListener('click', () => {
        mockSeed = Math.floor(Math.random() * 1e7);
        mockDataCache = generateAllMockDatasets(mockSeed);
        drawMockCharts();
        window.FallingBookApp.showToast && window.FallingBookApp.showToast(`สุ่มชุดข้อมูลจำลองใหม่แล้ว (Seed: ${mockSeed})`);
      });
    }

    const dlBtn = document.getElementById('downloadMockCsvBtn');
    if (dlBtn) {
      dlBtn.addEventListener('click', () => {
        if (!mockDataCache) return;
        let csv = '# SYNTHETIC MOCK DATA ONLY - NOT REAL EXPERIMENTAL MEASUREMENTS\n';
        if (activeMockTab === 'A') {
          csv += 'config,theta0_deg,r1,r2,r3,r4,r5,mean_omega_max,theory_omega_max\n';
          mockDataCache.A.open.forEach(r => { csv += `open,${r.x},${r.trials.map(v => v.toFixed(3)).join(',')},${r.mean.toFixed(3)},${r.theory.toFixed(3)}\n`; });
          mockDataCache.A.closed.forEach(r => { csv += `closed,${r.x},${r.trials.map(v => v.toFixed(3)).join(',')},${r.mean.toFixed(3)},${r.theory.toFixed(3)}\n`; });
        } else if (activeMockTab === 'B') {
          csv += 'sigma_kg_m2,r1_s,r2_s,r3_s,r4_s,r5_s,mean_T1deg_s,theory_T1deg_s\n';
          mockDataCache.B.rows.forEach(r => { csv += `${r.x},${r.trials.map(v => v.toFixed(4)).join(',')},${r.mean.toFixed(4)},${r.theory.toFixed(4)}\n`; });
        } else {
          csv += 'theta_deg,r1,r2,r3,r4,r5,mean_omega,theory_omega\n';
          mockDataCache.C.rows.forEach(r => { csv += `${r.x},${r.trials.map(v => v.toFixed(3)).join(',')},${r.mean.toFixed(3)},${r.theory.toFixed(3)}\n`; });
        }
        window.FallingBookApp.downloadFile && window.FallingBookApp.downloadFile(`mock_falling_book_dataset_${activeMockTab}.csv`, csv, 'text/csv;charset=utf-8;');
      });
    }
  }

  window.FallingBookApp.LabNotebook = {
    EXP_PLANS,
    renderNotebookTab,
    drawMockCharts,
    initMockBindings,
    redrawStudentPlots: null,
  };
})();

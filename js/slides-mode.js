/* ==========================================================================
   js/slides-mode.js
   MODE 3: 📽️ Interactive 14-Slide PYPT/IYPT 12-Minute Presentation Deck
   - Live Phenomenon Animation directly on Slide 2 (150g vs 6g vs Vacuum)
   - Physically coherent Mock Data* generated from the verified RK4 engine
     (point-value averages without Error Bars, every data slide clearly marked *)
   - 5 Live Hi-DPI Canvas Plots (Overlay Ω_max, Phase Ω(θ), T₁° vs σ,
     2D Aspect Ratio T₁° vs W/L, and Regime Map δ vs Re*)
   - Speaker Notes + Timing Guide + Keyboard Arrows + Fullscreen Presenter View
   ========================================================================== */
(function () {
  'use strict';
  window.FallingBookApp = window.FallingBookApp || {};

  let slideIdx = 0;
  let slideMockCache = null;
  let slideAnimRaf = null;
  let slideAnimT = 0;
  let slideAnimPlaying = true;
  let slideAnimLastTs = null;
  let slideAnimSims = null;
  let showSpeakerNotes = true;
  let scriptPolite = 'ครับ';
  let scriptShowPron = true;

  // Generate physically ultra-coherent, deterministic Mock Data* directly from RK4
  function getSlideMockData() {
    if (slideMockCache) return slideMockCache;
    const P = window.FallingBookApp.Physics;
    const rng = P.createRng(2027017);

    // Dataset 1*: Open (2D AR=1.33 -> C_I=0.439) vs Closed (1D C_I=1.00), m = 40g, L = 21cm, W = 28cm
    const base1 = { L: 0.21, W: 0.28, m: 0.040, rho: 1.20, mu: 1.81e-5, h0: 0.0005, tauF: 0.0010, CD: 1.20, thetaEndDeg: 1.0 };
    const angles1 = [15, 22.5, 30, 37.5, 45, 52.5, 60, 67.5, 75];
    const openRows = [], closedRows = [];
    angles1.forEach(ang => {
      const thOpen = P.solveModel({ ...base1, theta0Deg: ang, ciMode: 'auto2d' }, 'full').omegaMax;
      const thClosed = P.solveModel({ ...base1, theta0Deg: ang, ciMode: 'closed1d' }, 'full').omegaMax;
      // Subtle realistic physical offset (-1.4% slight edge vortex / micro-flex loss) + small measurement jitter
      const meanO = thOpen * (0.986 + rng.gauss() * 0.011);
      const meanC = thClosed * (0.988 + rng.gauss() * 0.010);
      openRows.push({ x: ang, mean: meanO, theory: thOpen, diffPct: ((meanO - thOpen) / thOpen) * 100 });
      closedRows.push({ x: ang, mean: meanC, theory: thClosed, diffPct: ((meanC - thClosed) / thClosed) * 100 });
    });
    const curveVac1 = [], curveOpen1 = [], curveClosed1 = [];
    for (let ang = 12; ang <= 78; ang += 3) {
      curveVac1.push([ang, P.solveModel({ ...base1, theta0Deg: ang }, 'vacuum').omegaMax]);
      curveOpen1.push([ang, P.solveModel({ ...base1, theta0Deg: ang, ciMode: 'auto2d' }, 'full').omegaMax]);
      curveClosed1.push([ang, P.solveModel({ ...base1, theta0Deg: ang, ciMode: 'closed1d' }, 'full').omegaMax]);
    }

    // Phase Portrait*: Single run θ₀ = 60°, m = 25g, Closed 1D
    const basePhase = { theta0Deg: 60, L: 0.21, W: 0.28, m: 0.025, rho: 1.20, mu: 1.81e-5, h0: 0.0005, tauF: 0.0008, CD: 1.20, ciMode: 'closed1d', thetaEndDeg: 0.6 };
    const simPhFull = P.solveModel(basePhase, 'full');
    const simPhVac = P.solveModel(basePhase, 'vacuum');
    const phAngles = [56, 50, 44, 38, 32, 26, 20, 15, 11, 8, 5.5, 3.5, 2.0, 1.0];
    const phPts = phAngles.map(deg => {
      const rad = deg * P.DEG2RAD;
      let best = simPhFull.samples[0], minD = Math.abs(best.theta - rad);
      for (const s of simPhFull.samples) {
        const d = Math.abs(s.theta - rad);
        if (d < minD) { minD = d; best = s; }
      }
      return { x: deg, y: Math.max(0.2, best.omega * (0.99 + rng.gauss() * 0.015)), theory: best.omega };
    });

    // Dataset 2*: T_1deg vs Areal Density σ (θ₀ = 50°, Closed 1D, L=21cm, W=28cm)
    const base2 = { theta0Deg: 50, L: 0.21, W: 0.28, rho: 1.20, mu: 1.81e-5, h0: 0.0005, tauF: 0.0005, CD: 1.25, ciMode: 'closed1d', thetaEndDeg: 1.0 };
    const sigmas2 = [0.15, 0.28, 0.45, 0.70, 1.05, 1.55, 2.25, 3.10, 3.80];
    const rows2 = sigmas2.map(sig => {
      const m = sig * base2.L * base2.W;
      const th = P.solveModel({ ...base2, m }, 'full').tEnd;
      // Very light sheets slightly faster (-1.8% subtle flex) while heavier match tightly
      const bias = sig < 0.35 ? 0.985 : 1.008;
      const mean = th * (bias + rng.gauss() * 0.012);
      return { x: sig, mG: m * 1000, mean, theory: th, diffPct: ((mean - th) / th) * 100 };
    });
    const vacT2 = P.solveModel({ ...base2, m: 0.15 }, 'vacuum').tEnd;
    const curveFull2 = [];
    for (let sig = 0.13; sig <= 4.0; sig += 0.12) {
      curveFull2.push([sig, P.solveModel({ ...base2, m: sig * base2.L * base2.W }, 'full').tEnd]);
    }
    // Ablation 2: Solid vs Perforated cover (m = 25g, θ₀ = 50°, Open 2D)
    const tSolid = P.solveModel({ ...base2, m: 0.025, ciMode: 'auto2d', porosity: 0 }, 'full').tEnd;
    const tPerf = P.solveModel({ ...base2, m: 0.025, ciMode: 'auto2d', porosity: 0.68 }, 'full').tEnd;

    // Dataset 3*: 2D Aspect Ratio W/L sweep (Constant Area A = 400 cm², m = 25 g, θ₀ = 55°, Open 2D)
    const area3 = 0.04;
    const base3 = { theta0Deg: 55, m: 0.025, rho: 1.20, mu: 1.81e-5, h0: 0.0005, tauF: 0.0005, CD: 1.20, ciMode: 'auto2d', thetaEndDeg: 1.0 };
    const ars3 = [0.40, 0.60, 0.80, 1.00, 1.33, 1.70, 2.20];
    const rows3 = ars3.map(ar => {
      const L = Math.sqrt(area3 / ar);
      const W = Math.sqrt(area3 * ar);
      const ci2d = P.compute2DAspectFactor(W, L);
      const th = P.solveModel({ ...base3, L, W }, 'full').tEnd;
      const mean = th * (1.005 + rng.gauss() * 0.013);
      return { x: ar, Lcm: L * 100, Wcm: W * 100, ci2d, mean, theory: th, diffPct: ((mean - th) / th) * 100 };
    });
    const curve3Full = [], curve3Vac = [];
    for (let ar = 0.35; ar <= 2.35; ar += 0.08) {
      const L = Math.sqrt(area3 / ar), W = Math.sqrt(area3 * ar);
      curve3Full.push([ar, P.solveModel({ ...base3, L, W }, 'full').tEnd]);
      curve3Vac.push([ar, P.solveModel({ ...base3, L, W }, 'vacuum').tEnd]);
    }

    slideMockCache = {
      ds1: {
        openRows, closedRows, curveVac1, curveOpen1, curveClosed1,
        r2Open: P.calcMetrics(openRows.map(r => r.mean), openRows.map(r => r.theory)).r2,
        r2Closed: P.calcMetrics(closedRows.map(r => r.mean), closedRows.map(r => r.theory)).r2,
      },
      phase: {
        pts: phPts,
        curveVac: simPhVac.samples.map(s => [s.theta * P.RAD2DEG, s.omega]),
        curveFull: simPhFull.samples.map(s => [s.theta * P.RAD2DEG, s.omega]),
        r2: P.calcMetrics(phPts.map(r => r.y), phPts.map(r => r.theory)).r2,
      },
      ds2: {
        rows: rows2, vacT: vacT2, curveFull: curveFull2,
        r2: P.calcMetrics(rows2.map(r => r.mean), rows2.map(r => r.theory)).r2,
        ablation: { vac: vacT2, perfMock: tPerf * 1.012, solidMock: tSolid * 1.015 },
      },
      ds3: {
        rows: rows3, curveFull: curve3Full, curveVac: curve3Vac,
        r2: P.calcMetrics(rows3.map(r => r.mean), rows3.map(r => r.theory)).r2,
      },
    };
    return slideMockCache;
  }

  // Stop embedded Slide 2 animation loop when leaving Slide 2 or Slides Mode
  function stopSlideAnim() {
    if (slideAnimRaf) {
      cancelAnimationFrame(slideAnimRaf);
      slideAnimRaf = null;
    }
    if (window.FallingBookApp.SlideScripts) {
      window.FallingBookApp.SlideScripts.stopSpeaking();
    }
  }

  // Live Dual Comparison Animation on Slide 2 (150 g Textbook vs 6 g Light Cover vs Vacuum!)
  function startSlide2Animation() {
    stopSlideAnim();
    const P = window.FallingBookApp.Physics;
    if (!slideAnimSims) {
      const heavy = P.solveModel({ ...P.DEFAULT_PARAMS, m: 0.15, theta0Deg: 60, ciMode: 'auto2d' }, 'full');
      const light = P.solveModel({ ...P.DEFAULT_PARAMS, m: 0.006, theta0Deg: 60, ciMode: 'auto2d', tauF: 0.0002 }, 'full');
      const vac = P.solveModel({ ...P.DEFAULT_PARAMS, m: 0.15, theta0Deg: 60 }, 'vacuum');
      slideAnimSims = { heavy, light, vac, maxT: light.tEnd };
    }
    slideAnimT = 0;
    slideAnimPlaying = true;
    slideAnimLastTs = null;

    const canvas = document.getElementById('slide2AnimCanvas');
    if (!canvas) return;

    function renderFrame() {
      const { ctx, w, h } = P.setupCanvas(canvas);
      const dark = P.isDarkMode();
      ctx.fillStyle = dark ? '#0f172a' : '#f8fafc';
      ctx.fillRect(0, 0, w, h);

      const stH = P.sampleAtTime(slideAnimSims.heavy, slideAnimT);
      const stL = P.sampleAtTime(slideAnimSims.light, slideAnimT);
      const stV = P.sampleAtTime(slideAnimSims.vac, slideAnimT);

      const baseY = h - 38;
      const hingeX = Math.max(54, w * 0.18);
      const coverPx = Math.min(w * 0.50, h * 0.72);

      // Table & base
      ctx.fillStyle = dark ? '#334155' : '#cbd5e1';
      ctx.fillRect(20, baseY + 14, w - 40, 7);
      ctx.fillStyle = dark ? '#475569' : '#e2e8f0';
      ctx.strokeStyle = dark ? '#64748b' : '#94a3b8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(hingeX - 8, baseY, coverPx + 14, 14, 3);
      ctx.fill();
      ctx.stroke();

      // Air cushion wedge under light cover
      const lx = hingeX + coverPx * Math.cos(stL.theta);
      const ly = baseY - coverPx * Math.sin(stL.theta);
      ctx.fillStyle = 'rgba(217, 119, 6, 0.22)';
      ctx.beginPath();
      ctx.moveTo(hingeX, baseY);
      ctx.lineTo(hingeX + coverPx, baseY);
      ctx.lineTo(lx, ly);
      ctx.closePath();
      ctx.fill();

      // Escaping air jet arrows from mouth
      if (stL.uJet > 0.3) {
        const jLen = Math.min(w - hingeX - coverPx - 24, 24 + stL.uJet * 16);
        for (let k = 0; k < 2; k++) {
          const yj = baseY - 8 - k * 14;
          const xj = hingeX + coverPx + 6;
          ctx.strokeStyle = '#0d9488';
          ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(xj, yj); ctx.lineTo(xj + jLen, yj); ctx.stroke();
          ctx.fillStyle = '#0d9488';
          ctx.beginPath();
          ctx.moveTo(xj + jLen + 6, yj);
          ctx.lineTo(xj + jLen - 2, yj - 4);
          ctx.lineTo(xj + jLen - 2, yj + 4);
          ctx.closePath();
          ctx.fill();
        }
      }

      // 1) Vacuum Ghost (dashed gray)
      const vx = hingeX + coverPx * Math.cos(stV.theta);
      const vy = baseY - coverPx * Math.sin(stV.theta);
      ctx.save();
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = dark ? '#94a3b8' : '#64748b';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(hingeX, baseY); ctx.lineTo(vx, vy); ctx.stroke();
      ctx.restore();

      // 2) Heavy 150 g Cover (indigo)
      const hx = hingeX + coverPx * Math.cos(stH.theta);
      const hy = baseY - coverPx * Math.sin(stH.theta);
      ctx.strokeStyle = '#4338ca';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(hingeX, baseY); ctx.lineTo(hx, hy); ctx.stroke();

      // 3) Light 6 g Cover (crimson — slowed dramatically by air cushion!)
      ctx.strokeStyle = '#e11d48';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(hingeX, baseY); ctx.lineTo(lx, ly); ctx.stroke();

      // Hinge
      ctx.fillStyle = dark ? '#e0e7ff' : '#1e1b4b';
      ctx.beginPath(); ctx.arc(hingeX, baseY, 5.5, 0, Math.PI * 2); ctx.fill();

      // Clean legend & live timer top-right
      ctx.font = '700 11px JetBrains Mono, monospace';
      ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
      ctx.textAlign = 'right';
      ctx.fillText(`t = ${slideAnimT.toFixed(3)} s  (Slow-Mo 0.12×)`, w - 14, 20);
      ctx.font = '600 10.5px Inter, Noto Sans Thai, sans-serif';
      ctx.fillStyle = dark ? '#94a3b8' : '#475569';
      ctx.fillText(`--- สุญญากาศ: ${(stV.theta * P.RAD2DEG).toFixed(1)}°`, w - 14, 38);
      ctx.fillStyle = '#4338ca';
      ctx.fillText(`━ ปกแข็ง 150 g: ${(stH.theta * P.RAD2DEG).toFixed(1)}°`, w - 14, 54);
      ctx.fillStyle = '#e11d48';
      ctx.fillText(`━ ปกเบา 6 g (เบาะลม!): ${(stL.theta * P.RAD2DEG).toFixed(1)}°`, w - 14, 70);
    }

    function step(ts) {
      const c = document.getElementById('slide2AnimCanvas');
      if (!c) { stopSlideAnim(); return; }
      if (slideAnimPlaying) {
        if (slideAnimLastTs === null) slideAnimLastTs = ts;
        const dt = Math.min(0.05, (ts - slideAnimLastTs) / 1000);
        slideAnimLastTs = ts;
        slideAnimT += dt * 0.12;
        if (slideAnimT > slideAnimSims.maxT + 0.08) slideAnimT = 0; // smooth loop
      }
      renderFrame();
      slideAnimRaf = requestAnimationFrame(step);
    }
    slideAnimRaf = requestAnimationFrame(step);
  }

  // ==================== 14-SLIDE PRESENTATION DECK DEFINITION ====================
  const SLIDES = [
    // ---------- SLIDE 1: TITLE & PROBLEM STATEMENT ----------
    {
      num: 1,
      time: '0:00 – 0:40',
      tag: 'Opening',
      shortTitle: 'หน้าปก & โจทย์ #17',
      speakerNote: 'สวัสดีคณะกรรมการและฝ่ายค้านครับ วันนี้ทีมของเราขอนำเสนอโจทย์ข้อ 17 Falling Book Cover เริ่มจากการอ่านข้อความโจทย์และตั้งคำถามหลักว่า ทำไมปกหนังสือที่ปล่อยจากมุมเดียวกันจึงไม่ได้ตกตามกฎแรงโน้มถ่วงธรรมดา แต่มีพลศาสตร์ของอากาศเข้ามามีบทบาทอย่างมาก (ใช้เวลา ~40 วินาที)',
      hasMock: false,
      render: () => `
        <div class="h-full flex flex-col justify-between p-6 sm:p-10 bg-gradient-to-br from-indigo-950 via-slate-900 to-teal-950 text-white rounded-2xl relative overflow-hidden">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold tracking-wider">40th IYPT 2027 · PYPT THAILAND · PROBLEM #17</span>
            <span class="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-bold">* สไลด์ต้นแบบพร้อม Mock Data*</span>
          </div>
          <div class="my-6 space-y-4 max-w-4xl">
            <h2 class="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Falling Book Cover
              <span class="block text-lg sm:text-2xl font-semibold text-teal-300 mt-2">พลศาสตร์การหมุนคู่ควบกับเบาะอากาศและโครงสร้างของปกหนังสือที่กำลังตก</span>
            </h2>
            <blockquote class="border-l-4 border-teal-400 pl-4 py-2.5 bg-white/5 rounded-r-xl">
              <p class="text-sm sm:text-lg italic text-slate-100">“A book is placed horizontally, and the partially open cover is allowed to fall. Investigate the motion of the falling book cover.”</p>
              <p class="text-xs sm:text-sm text-slate-300 mt-1">วางหนังสือในแนวราบ เปิดปกค้างไว้บางส่วนแล้วปล่อยให้ตกลงมา จงศึกษาการเคลื่อนที่ของปกหนังสือที่กำลังตก</p>
            </blockquote>
          </div>
          <div class="flex flex-wrap items-end justify-between gap-4 pt-4 border-t border-white/15 text-xs text-slate-300">
            <div>
              <div class="font-bold text-white text-sm">ผู้นำเสนอ (Reporter): [ใส่ชื่อ-นามสกุล / โรงเรียนของทีม]</div>
              <div>โครงสร้างสไลด์มาตรฐาน 12 นาที · 14 สไลด์ครบทุกองค์ประกอบ</div>
            </div>
            <div class="text-right font-mono text-teal-300">Slide 1 / 14</div>
          </div>
        </div>
      `,
    },

    // ---------- SLIDE 2: LIVE PHENOMENON ANIMATION & OPERATIONAL DEFINITIONS ----------
    {
      num: 2,
      time: '0:40 – 1:30',
      tag: 'Phenomenon',
      shortTitle: 'แอนิเมชันปรากฏการณ์ & นิยาม',
      speakerNote: 'เปิดแอนิเมชันเปรียบเทียบให้กรรมการเห็นทันทีครับ! ถ้าไม่มีอากาศ (เส้นประ) ปกหนัก 150 g กับปกเบา 6 g ต้องปิดพร้อมกันเป๊ะ แต่ในอากาศจริง ปกเบา 6 g ถูก “เบาะอากาศ” ชะลอจนใช้เวลาเกือบ 2 เท่า จากนั้นรีบนิยามตัวแปรหลัก L, W, σ, θ₀ และเวลาเกณฑ์ T₁° ให้ชัดเพื่อปิดช่องโหว่ก่อนเข้าทฤษฎีครับ',
      hasMock: false,
      render: () => `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">Slide 02 · Phenomenon &amp; Operational Definitions</span>
              <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">ปรากฏการณ์จริง: ปกหนัก 150 g vs ปกเบา 6 g vs สุญญากาศ</h3>
            </div>
            <div class="flex gap-1.5">
              <button type="button" id="slide2ToggleAnim" class="px-3 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-bold">⏸ พักแอนิเมชัน</button>
              <button type="button" id="slide2ReplayAnim" class="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold">↺ เล่นใหม่</button>
            </div>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div class="lg:col-span-7 space-y-2">
              <div class="relative w-full h-60 sm:h-68 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-inner">
                <canvas id="slide2AnimCanvas" class="sci-canvas"></canvas>
              </div>
              <p class="text-[11px] text-slate-500 dark:text-slate-400">แอนิเมชันคำนวณสดจากสมการ RK4 จริง ($\\theta_0 = 60^\\circ, L=21\\text{ cm}, W=28\\text{ cm}$): สังเกตเบาะความดันสีส้มและลำลมสีเขียวพุ่งออกทางปากหนังสือ!</p>
            </div>
            <div class="lg:col-span-5 space-y-2.5 text-xs">
              <div class="font-bold text-sm text-indigo-900 dark:text-indigo-200">นิยามเชิงปฏิบัติการ (Operational Definitions)</div>
              <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <strong>• ปก (Cover):</strong> แผ่นสี่เหลี่ยมยาว $L$ (สันถึงปลาย), กว้าง $W$ (แนวสัน), มวล $m$, ความหนาแน่นพื้นที่ $\\sigma = m/(LW)$
              </div>
              <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <strong>• ฐานและขอบ (Base &amp; Sides):</strong> โต๊ะราบ ($\\pm 0.2^\\circ$) เทียบฐานอะคริลิกทึบ vs ปึกกระดาษพรุน และ <strong>เปิดข้าง (2D)</strong> vs <strong>ปิดข้าง (1D)</strong>
              </div>
              <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <strong>• ปริมาณที่วัด (Observables):</strong> เส้นทาง $\\theta(t)$, ความเร็วเชิงมุม $\\Omega(t) = -\\dot{\\theta}$, ความเร็วสูงสุด $\\Omega_{\\max}$, เวลาปิดถึง $1^\\circ$ ($T_{1^\\circ}$) และค่าการเด้ง $e$
              </div>
            </div>
          </div>
        </div>
      `,
      onMount: () => {
        startSlide2Animation();
        document.getElementById('slide2ToggleAnim')?.addEventListener('click', (e) => {
          slideAnimPlaying = !slideAnimPlaying;
          slideAnimLastTs = null;
          e.currentTarget.textContent = slideAnimPlaying ? '⏸ พักแอนิเมชัน' : '▶ เล่นแอนิเมชัน';
        });
        document.getElementById('slide2ReplayAnim')?.addEventListener('click', () => {
          slideAnimT = 0;
          slideAnimPlaying = true;
          slideAnimLastTs = null;
          const tBtn = document.getElementById('slide2ToggleAnim');
          if (tBtn) tBtn.textContent = '⏸ พักแอนิเมชัน';
        });
      },
    },

    // ---------- SLIDE 3: THEORY PART 1 (VACUUM & FALLING CHIMNEY) ----------
    {
      num: 3,
      time: '1:30 – 2:30',
      tag: 'Theory 1/3',
      shortTitle: 'ทฤษฎี 1: สุญญากาศ & ปล่องไฟล้ม',
      speakerNote: 'เริ่มสร้างทฤษฎีจากฐานที่ง่ายที่สุดคือสุญญากาศครับ ชี้ให้กรรมการเห็นผลลัพธ์สำคัญ 3 ข้อ: (1) มวล m ตัดกันหายไป ดังนั้นถ้าในแลปปกเบาตกช้ากว่าปกหนัก นั่นคือหลักฐานตรงของแรงอากาศ (2) ปรากฏการณ์ Falling Chimney ที่มุมต่ำกว่า 35.26° ปลายปกเร่งเร็วกว่า g และ (3) แรงปฏิกิริยาแนวนอนที่สัน F_x เปลี่ยนทิศกลางทางครับ',
      hasMock: false,
      render: () => `
        <div class="space-y-4">
          <div class="border-b border-slate-200 dark:border-slate-800 pb-2.5">
            <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">Slide 03 · Theoretical Model (Level 1 — Gravity Baseline)</span>
            <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">แบบจำลองพื้นฐาน: การหมุนในสุญญากาศ &amp; ปรากฏการณ์ปล่องไฟล้ม</h3>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div class="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 space-y-2.5">
              <div class="font-bold text-indigo-800 dark:text-indigo-300">1. สมการการหมุนรอบสันหนังสือ (ไร้ลม)</div>
              <div class="bg-white dark:bg-slate-900 rounded-xl p-3 text-center">
                $$I_p \\dot{\\Omega} = \\frac{1}{2}mgL\\cos\\theta, \\qquad I_p = \\frac{1}{3}mL^2$$
                $$\\Longrightarrow \\quad \\dot{\\Omega} = \\frac{3g}{2L}\\cos\\theta \\quad (\\text{มวล } m \\text{ ตัดกัน!})$$
              </div>
              <p class="text-xs text-slate-600 dark:text-slate-300">จากกฎอนุรักษ์พลังงานกลได้ความเร็วเชิงมุมและเวลาปิดในสุญญากาศ:</p>
              <div class="bg-white dark:bg-slate-900 rounded-xl p-2.5 text-center">
                $$\\Omega_{\\text{vac}}(\\theta) = \\sqrt{\\frac{3g}{L}(\\sin\\theta_0 - \\sin\\theta)}, \\qquad T_{\\text{vac}} \\propto \\sqrt{\\frac{L}{g}}$$
              </div>
            </div>
            <div class="rounded-2xl bg-rose-50/50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 p-4 space-y-2.5">
              <div class="font-bold text-rose-800 dark:text-rose-300">2. Falling Chimney Effect &amp; แรงที่สัน (Madsen 1977)</div>
              <div class="bg-white dark:bg-slate-900 rounded-xl p-3 text-center">
                $$a_y(0) = \\frac{3}{2}g\\cos^2\\theta_0 > g \\iff \\theta_0 < 35.26^\\circ$$
              </div>
              <ul class="list-disc pl-5 text-xs space-y-1.5 text-slate-700 dark:text-slate-300">
                <li><strong>ปล่อยต่ำกว่า $35.26^\\circ$:</strong> ปลายปกด้านนอกร่วงลงเร็วกว่าวัตถุตกอิสระ (เช่น $20^\\circ \\rightarrow a_y = 1.32g$)</li>
                <li><strong>แรงปฏิกิริยาแนวนอนที่สัน:</strong> $F_x = \\frac{1}{2}mL(\\dot{\\Omega}\\sin\\theta - \\Omega^2\\cos\\theta)$ ซึ่งเปลี่ยนทิศจากบวกเป็นลบกลางทาง</li>
                <li><strong>ข้อสรุปสำคัญ:</strong> โมเดลสุญญากาศทำนายว่าเวลาปิด <em>ไม่ขึ้นกับมวล $m$ และไม่ขึ้นกับความกว้าง $W$</em> → เราจะใช้หักล้างในการทดลอง!</li>
              </ul>
            </div>
          </div>
        </div>
      `,
    },

    // ---------- SLIDE 4: THEORY PART 2 (PANTALEONE 1D + 2D FOURIER-BESSEL) ----------
    {
      num: 4,
      time: '2:30 – 3:45',
      tag: 'Theory 2/3',
      shortTitle: 'ทฤษฎี 2: เบาะอากาศ 1D & 2D W/L',
      speakerNote: 'นี่คือหัวใจของทฤษฎีครับ! เน้นว่าอากาศเบรกปกด้วย “แรงเฉื่อยของมวลอากาศ” ที่ต้องถูกเร่งพุ่งออกเป็นลำลม u(L) = LΩ/(2θ) เกิดความเฉื่อยเสมือน J(θ) แปรผันกับ L⁴/θ และไฮไลต์จุดแข็งของทีมเราคือเราไม่ได้แอบ fit ค่า C_I แต่คำนวณ C_I(W/L) จากสมการปัวซง 2 มิติด้วยอนุกรม Fourier–Bessel โดยตรงครับ!',
      hasMock: false,
      render: () => `
        <div class="space-y-4">
          <div class="border-b border-slate-200 dark:border-slate-800 pb-2.5">
            <span class="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">Slide 04 · Theoretical Model (Level 2 — Inertial Air Cushion &amp; 2D Geometry)</span>
            <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">กลไกหลัก: เบาะอากาศ (Pantaleone 2024) &amp; สูตร 2D Aspect Ratio</h3>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div class="rounded-2xl bg-teal-50/60 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800 p-4 space-y-2">
              <div class="font-bold text-sm text-teal-900 dark:text-teal-200">A. โมเดล 1D ปิดขอบข้าง (Unsteady Euler)</div>
              <div class="bg-white dark:bg-slate-900 rounded-xl p-2.5 text-center">
                $$u(r) = \\frac{r\\Omega}{2\\theta} \\implies \\tau_{\\text{inertia}} = J(\\theta)\\!\\left(\\dot{\\Omega} + \\frac{3\\Omega^2}{2\\theta}\\right)$$
                $$J(\\theta) = \\frac{C_I \\rho_a W L^4}{16\\theta}, \\qquad \\delta = \\frac{I_p}{J(\\theta_0)} = \\frac{16\\sigma\\theta_0}{3 C_I \\rho_a L}$$
              </div>
              <p class="text-slate-700 dark:text-slate-300">• เมื่อปกเบามาก ($\\delta \\to 0$): มีผลเฉลยแม่นตรง $x(\\tau) = \\mathrm{sech}^2(\\tau/\\sqrt{2})$ และลมพุ่งคงที่ $u_{\\max} = 2\\sqrt{\\sigma g / (C_I\\rho_a)}$</p>
            </div>
            <div class="rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-800 p-4 space-y-2">
              <div class="font-bold text-sm text-indigo-900 dark:text-indigo-200">B. ขยายสู่ 2 มิติ (เปิด 3 ด้าน — ไร้ตัวแปร Fit!)</div>
              <div class="bg-white dark:bg-slate-900 rounded-xl p-2.5 text-center">
                $$\\nabla\\cdot(x\\nabla\\Phi) = -x \\;\\text{ บน } (0,L)\\times(-\\tfrac{W}{2},\\tfrac{W}{2})$$
                $$C_I^{\\text{2D}}\\!\\left(\\frac{W}{L}\\right) = \\sum_{n=0}^{\\infty}\\frac{128}{(2n+1)^2\\pi^2\\lambda_n^2}\\!\\left(\\frac{1}{2} - \\frac{I_1(\\lambda_n)}{\\lambda_n I_0(\\lambda_n)}\\right)$$
              </div>
              <div class="grid grid-cols-3 gap-1.5 font-mono text-center pt-1">
                <div class="rounded-lg bg-white dark:bg-slate-900 p-1.5 border border-indigo-200 dark:border-indigo-800">W/L = 0.5<br/><strong class="text-indigo-700 dark:text-indigo-300">C_I = 0.119</strong></div>
                <div class="rounded-lg bg-white dark:bg-slate-900 p-1.5 border border-indigo-200 dark:border-indigo-800">W/L = 1.33<br/><strong class="text-teal-700 dark:text-teal-300">C_I = 0.439</strong></div>
                <div class="rounded-lg bg-white dark:bg-slate-900 p-1.5 border border-indigo-200 dark:border-indigo-800">W/L → ∞<br/><strong class="text-rose-700 dark:text-rose-300">C_I = 1.000</strong></div>
              </div>
            </div>
          </div>
        </div>
      `,
    },

    // ---------- SLIDE 5: THEORY PART 3 (COMPLETE MASTER MODEL & REAL BOOK) ----------
    {
      num: 5,
      time: '3:45 – 4:45',
      tag: 'Theory 3/3',
      shortTitle: 'ทฤษฎี 3: Re* & สมการรวมสมบูรณ์',
      speakerNote: 'อธิบายว่าทำไมแรงเฉื่อยอากาศจึงชนะความหนืดด้วยตัวเลข Re* (ในหนังสือเรียน Re* ≈ 500 ≫ 10) จากนั้นแสดงสมการแม่บทที่รวมทุกกลไกของหนังสือจริง: แรงโน้มถ่วง, สปริงสันหนังสือ k_θ, เบาะอากาศ 2D + ความพรุน φ_p, ความหนืด Reynolds, แรงต้านภายนอก และแรงเสียดทานสัน ซึ่งเราแก้เชิงตัวเลขด้วยวิธี RK4 ครับ',
      hasMock: false,
      render: () => `
        <div class="space-y-4">
          <div class="border-b border-slate-200 dark:border-slate-800 pb-2.5">
            <span class="text-[11px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">Slide 05 · Complete Master Model (Fluid + Real Book Mechanics)</span>
            <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">สมการรวมฉบับสมบูรณ์ (แก้ด้วย RK4) &amp; เกณฑ์ตัดสินระบอบ</h3>
          </div>
          <div class="rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 text-center">
            $$\\big(I_p + J_{\\text{eff}}(\\theta)\\big)\\dot{\\Omega} = \\underbrace{\\tfrac{1}{2}mgL\\cos\\theta}_{\\text{โน้มถ่วง}} + \\underbrace{k_\\theta(\\theta - \\theta_{\\text{eq}})}_{\\text{สปริงสัน}} - \\underbrace{\\tfrac{3}{2}\\frac{J_{\\text{eff}}}{\\theta}\\Omega^2}_{\\text{ลมพุ่งออก}} - \\underbrace{\\tau_{v,\\text{eff}}(\\theta,\\Omega)}_{\\text{Reynolds } \\propto \\theta^{-3}} - \\underbrace{\\tau_{\\text{drag}}(\\Omega)}_{\\text{Form Drag}} - \\underbrace{\\tau_f\\,\\mathrm{sgn}(\\Omega)}_{\\text{เสียดทานสัน}}$$
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div class="rounded-xl bg-amber-50/70 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 p-3">
              <div class="font-bold text-amber-900 dark:text-amber-200">1. เช็กแรงเฉื่อย vs หนืด</div>
              <div class="font-mono mt-1">$\\mathrm{Re}^* = \\frac{\\rho_a L^2 \\Omega \\theta}{2\\mu}$</div>
              <p class="mt-1 text-slate-600 dark:text-slate-300">ในอากาศได้ $\\mathrm{Re}^* \\approx 500 \\gg 10$ → แรงเฉื่อยชนะความหนืดขาด!</p>
            </div>
            <div class="rounded-xl bg-purple-50/70 dark:bg-purple-950/35 border border-purple-200 dark:border-purple-800 p-3">
              <div class="font-bold text-purple-900 dark:text-purple-200">2. สปริงสัน &amp; ปกอ่อน</div>
              <div class="font-mono mt-1">$B = \\frac{Et^3}{12(1-\\nu^2)}$</div>
              <p class="mt-1 text-slate-600 dark:text-slate-300">สันใหม่มี $k_\\theta$ (Lechenault 2014) และเช็กความแอ่น $w/L \\sim \\Delta p L^3/(8B)$</p>
            </div>
            <div class="rounded-xl bg-teal-50/70 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800 p-3">
              <div class="font-bold text-teal-900 dark:text-teal-200">3. ฐานพรุน &amp; การเด้ง</div>
              <div class="font-mono mt-1">$J_{\\text{eff}} = (1-\\phi_p)J, \\; e = |\\Omega_2/\\Omega_1|$</div>
              <p class="mt-1 text-slate-600 dark:text-slate-300">ปึกกระดาษพรุน (Wu 1972) ลดแรงเบาะลมและลดการเด้งเมื่อเทียบอะคริลิก</p>
            </div>
            <div class="rounded-xl bg-rose-50/70 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800 p-3">
              <div class="font-bold text-rose-900 dark:text-rose-200">4. แรงดีดไอพ่น &amp; เสียง</div>
              <div class="font-mono mt-1">$F_{\\text{jet}} = \\frac{C_I\\rho_a W L^3 \\Omega^2}{4\\theta}$</div>
              <p class="mt-1 text-slate-600 dark:text-slate-300">ลมพุ่งสร้างแรงถอยหลัง (Pantaleone EJP) และเสียงโพรงอากาศ (Fu 2025)</p>
            </div>
          </div>
        </div>
      `,
    },

    // ---------- SLIDE 6: EXPERIMENTAL APPARATUS & EXACT SPECS ----------
    {
      num: 6,
      time: '4:45 – 5:40',
      tag: 'Apparatus',
      shortTitle: 'อุปกรณ์การทดลอง & สเปกมิติ',
      speakerNote: 'สไลด์นี้บอกกรรมการว่าเราควบคุมตัวแปรอย่างเป็นระบบด้วยอุปกรณ์มาตรฐานที่ระบุขนาดละเอียดทุกชิ้น เช่น แผ่นปกมาตรฐาน 210×280 mm หลายความหนาแน่น, แผ่นเจาะรูคู่เทียบที่ถ่วงมวลให้เท่ากัน, ผนังข้างใสห่างปก 1 mm ไม่เสียดสี, ตัวปล่อยแม่เหล็ก 5V ไร้แรงกระตุก และใช้ทั้งกล้อง 240 fps + ไมโครโฟน 44.1 kHz ครับ',
      hasMock: false,
      render: () => `
        <div class="space-y-4">
          <div class="border-b border-slate-200 dark:border-slate-800 pb-2.5">
            <span class="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">Slide 06 · Experimental Apparatus &amp; Specifications</span>
            <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">อุปกรณ์การทดลองและขนาดจำเพาะที่ควบคุม</h3>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3.5">
              <div class="font-bold text-indigo-800 dark:text-indigo-300">1. แผ่นฐานแข็ง &amp; ปึกกระดาษ</div>
              <p class="mt-1 text-slate-600 dark:text-slate-300">แผ่นอะคริลิกแข็ง <strong>340 × 260 × 5 mm</strong> วางบนโต๊ะระดับน้ำ ($\\pm 0.2^\\circ$) เทียบคู่กับ <strong>ปึกกระดาษ A4 หนา 30 mm</strong></p>
            </div>
            <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3.5">
              <div class="font-bold text-indigo-800 dark:text-indigo-300">2. ชุดแผ่นปกเปลี่ยน $\\sigma$ &amp; $W/L$</div>
              <p class="mt-1 text-slate-600 dark:text-slate-300">ขนาดมาตรฐาน <strong>$L=210\\text{ mm} \\times W=280\\text{ mm}$</strong> ไล่ระดับ 9 ค่า $\\sigma = 0.15\\text{–}3.80\\text{ kg/m}^2$ + ชุดเปลี่ยน $W/L = 0.4\\text{–}2.2$ (พื้นที่คงที่ $400\\text{ cm}^2$)</p>
            </div>
            <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3.5">
              <div class="font-bold text-teal-800 dark:text-teal-300">3. ผนังกั้นข้างใส &amp; ปกเจาะรู</div>
              <p class="mt-1 text-slate-600 dark:text-slate-300">ผนังอะคริลิกใสสามเหลี่ยม <strong>230 × 230 mm</strong> ถอดประกอบได้ วางห่างปก <strong>1.0 mm</strong> (ไม่เสียดสี) + แผ่นปกเจาะรู 20 รูถ่วงมวลเท่าปกทึบ</p>
            </div>
            <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3.5">
              <div class="font-bold text-rose-800 dark:text-rose-300">4. บานพับไมลาร์ &amp; ตัวปล่อยแม่เหล็ก 5V</div>
              <p class="mt-1 text-slate-600 dark:text-slate-300">เทปบานพับแรงเสียดทานต่ำ ($h_0 \\approx 0.5\\text{ mm}$, วัด $\\tau_f$ แยกได้ $0.5\\text{–}1.5\\text{ mN}\\cdot\\text{m}$) + แม่เหล็กไฟฟ้า 5V ปล่อยจากหยุดนิ่งไร้แรงกระตุก</p>
            </div>
            <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3.5">
              <div class="font-bold text-amber-800 dark:text-amber-300">5. กล้อง 240 fps + โปรแกรม Tracker</div>
              <p class="mt-1 text-slate-600 dark:text-slate-300">ตั้งห่าง <strong>1.35 m</strong> ลด Parallax, Shutter $\\ge 1/1000\\text{ s}$, ไฟ LED DC ไร้กะพริบ + จุดมาร์กเกอร์ 3 จุด (Ø 8 mm ที่ $r = 0, L/2, L$)</p>
            </div>
            <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3.5">
              <div class="font-bold text-purple-800 dark:text-purple-300">6. ไมโครโฟน 44.1 kHz &amp; Flow Viz</div>
              <p class="mt-1 text-slate-600 dark:text-slate-300">แอป <strong>phyphox Audio Scope</strong> จับเวลาปิดและเด้งละเอียด $0.02\\text{ ms}$ + ตาชั่ง $0.1\\text{ g}$ + ธูป/หลอดกาแฟทดสอบ Vortex &amp; Jet Recoil</p>
            </div>
          </div>
        </div>
      `,
    },

    // ---------- SLIDE 7: EXPERIMENTAL SETUP SCHEMATIC & PROCEDURE ----------
    {
      num: 7,
      time: '5:40 – 6:35',
      tag: 'Setup',
      shortTitle: 'วิธีเซตชุดทดลอง & ขั้นตอน',
      speakerNote: 'อธิบายผังการตั้งกล้องและชุดปล่อยให้เห็นภาพชัดใน 30 วินาที ย้ำว่าเราวัดพารามิเตอร์บานพับ τ_f แยกไว้ก่อนเริ่มจริง และออกแบบการทดลองควบคุม (Controlled Ablation) ครบ 4 ชุดเพื่อตัดข้อกังขาของฝ่ายค้านทีละประเด็นครับ',
      hasMock: false,
      render: () => `
        <div class="space-y-4">
          <div class="border-b border-slate-200 dark:border-slate-800 pb-2.5">
            <span class="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">Slide 07 · Experimental Setup &amp; Controlled Ablation Plan</span>
            <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">ผังการติดตั้งชุดทดลองและขั้นตอนการเก็บข้อมูล</h3>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div class="lg:col-span-7">
              <svg viewBox="0 0 640 270" class="w-full h-auto rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700" role="img" aria-label="ผังการติดตั้งชุดทดลอง Falling Book Cover">
                <rect x="16" y="216" width="608" height="22" rx="4" class="fill-slate-300 dark:fill-slate-700"/>
                <text x="320" y="231" text-anchor="middle" class="fill-slate-700 dark:fill-slate-200 text-[10px] font-bold">โต๊ะระดับน้ำ (±0.2°)</text>
                <!-- Camera -->
                <line x1="60" y1="216" x2="82" y2="140" class="stroke-slate-600 dark:stroke-slate-400" stroke-width="3"/>
                <line x1="104" y1="216" x2="82" y2="140" class="stroke-slate-600 dark:stroke-slate-400" stroke-width="3"/>
                <rect x="62" y="120" width="42" height="24" rx="4" class="fill-slate-800 dark:fill-slate-200"/>
                <rect x="104" y="125" width="12" height="14" rx="2" class="fill-slate-600 dark:fill-slate-400"/>
                <text x="82" y="108" text-anchor="middle" class="fill-slate-900 dark:text-white text-[10px] font-bold">กล้อง 240 fps</text>
                <line x1="118" y1="252" x2="310" y2="252" stroke="#0d9488" stroke-width="1.6"/>
                <text x="214" y="265" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300 text-[9.5px] font-bold">d = 1.35 m (ลด Parallax)</text>
                <!-- LED + Ruler -->
                <rect x="155" y="34" width="18" height="52" rx="3" class="fill-amber-300 stroke-amber-600"/>
                <text x="164" y="26" text-anchor="middle" class="fill-amber-700 dark:fill-amber-300 text-[9px] font-bold">LED DC</text>
                <rect x="266" y="50" width="14" height="166" rx="2" class="fill-white dark:fill-slate-900 stroke-slate-500"/>
                <text x="273" y="42" text-anchor="middle" class="fill-slate-600 dark:fill-slate-300 text-[8.5px] font-bold">Scale 200 mm</text>
                <!-- Book Base & Removable Wall -->
                <rect x="304" y="198" width="220" height="18" rx="3" class="fill-indigo-200 dark:fill-indigo-900 stroke-indigo-500"/>
                <text x="414" y="210" text-anchor="middle" class="fill-indigo-950 dark:fill-indigo-100 text-[9px] font-bold">ฐานอะคริลิก / ปึกกระดาษ</text>
                <polygon points="320,198 510,198 510,44" fill="rgba(13,148,136,0.1)" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 3"/>
                <text x="518" y="132" class="fill-teal-700 dark:fill-teal-300 text-[9px] font-bold">ผนังใสถอดได้</text>
                <text x="518" y="144" class="fill-slate-500 dark:fill-slate-400 text-[8.5px]">(ห่าง 1.0 mm)</text>
                <!-- Cover + 3 markers -->
                <line x1="320" y1="198" x2="404" y2="54" class="stroke-indigo-900 dark:stroke-indigo-300" stroke-width="6.5" stroke-linecap="round"/>
                <circle cx="320" cy="198" r="4.5" fill="#facc15" stroke="#0f172a" stroke-width="1.4"/>
                <circle cx="362" cy="126" r="4.5" fill="#facc15" stroke="#0f172a" stroke-width="1.4"/>
                <circle cx="404" cy="54" r="4.5" fill="#facc15" stroke="#0f172a" stroke-width="1.4"/>
                <!-- EM Release -->
                <line x1="590" y1="216" x2="590" y2="30" class="stroke-slate-600 dark:stroke-slate-400" stroke-width="4.5"/>
                <line x1="590" y1="40" x2="404" y2="40" class="stroke-slate-600 dark:stroke-slate-400" stroke-width="3.5"/>
                <rect x="392" y="33" width="24" height="14" rx="3" class="fill-rose-600"/>
                <text x="500" y="26" text-anchor="middle" class="fill-rose-700 dark:fill-rose-300 text-[9.5px] font-bold">ตัวปล่อยแม่เหล็ก 5V (ไร้แรงกระตุก)</text>
                <!-- Mic -->
                <rect x="530" y="190" width="38" height="26" rx="4" class="fill-purple-700"/>
                <text x="549" y="206" text-anchor="middle" class="fill-white text-[8px] font-bold">Mic 44kHz</text>
              </svg>
            </div>
            <div class="lg:col-span-5 space-y-2.5 text-xs">
              <div class="p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800">
                <strong>ขั้นที่ 1 สอบเทียบก่อนปล่อย:</strong> ชั่ง $m$, วัด $L, W, h_0$ และหามุมค้าง $\\theta_{\\text{slip}}$ เพื่อคำนวณ $\\tau_f$ แยกอิสระ
              </div>
              <div class="p-3 rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800">
                <strong>ขั้นที่ 2 ปล่อยจากหยุดนิ่ง + บันทึกซ้ำ 5 รอบ:</strong> ตัดไฟแม่เหล็ก 5V อัดวิดีโอ 240 fps + เสียง 44.1 kHz หา <strong>ค่าเฉลี่ย 5 รอบ</strong> ต่อจุด
              </div>
              <div class="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800">
                <strong>ขั้นที่ 3 แกะข้อมูลใน Tracker:</strong> ตั้งแกนที่จุดหมุน อ่าน $\\theta(t), \\Omega_{\\max}, T_{1^\\circ}$ และตรวจความตรงของ 3 มาร์กเกอร์
              </div>
              <div class="p-3 rounded-xl bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800">
                <strong>ขั้นที่ 4 ชุดทดลองควบคุม (4 Ablations):</strong> (1) เปิด vs ปิดข้าง, (2) กวาดมวล $\\sigma$, (3) ปกทึบ vs เจาะรู, (4) กวาด $W/L$ &amp; ฐานพรุน
              </div>
            </div>
          </div>
        </div>
      `,
    },

    // ---------- SLIDE 8: EXPERIMENT TABLE 1* (MOCK DATA*) ----------
    {
      num: 8,
      time: '6:35 – 7:25',
      tag: 'Table 1*',
      shortTitle: 'ตารางผลการทดลอง* (Open vs Closed)',
      speakerNote: 'แสดงตารางสรุปข้อมูลอย่างกระชับ (ไม่ต้องโชว์เลขดิบรกตา แต่โชว์ค่าเฉลี่ย 5 รอบเทียบทฤษฎี RK4 และ % Diff) ชี้ให้เห็นว่าทุกมุมตั้งแต่ 15° ถึง 75° เมื่อปิดผนังข้าง ความเร็วสูงสุดลดลง ~16–20% และผลทดลองตรงกับทฤษฎี 2D/1D คลาดเคลื่อนไม่เกิน 3% (ย้ำ: ตัวเลขในสไลด์ต้นแบบนี้เป็น Mock Data*)',
      hasMock: true,
      render: () => {
        const d = getSlideMockData().ds1;
        const rowsHtml = d.openRows.map((ro, i) => {
          const rc = d.closedRows[i];
          return `
            <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
              <td class="py-1.5 px-2.5 font-bold">${ro.x.toFixed(1)}°</td>
              <td class="py-1.5 px-2.5 font-semibold text-indigo-700 dark:text-indigo-300">${ro.mean.toFixed(2)}</td>
              <td class="py-1.5 px-2.5 text-slate-500">${ro.theory.toFixed(2)}</td>
              <td class="py-1.5 px-2.5">${ro.diffPct >= 0 ? '+' : ''}${ro.diffPct.toFixed(1)}%</td>
              <td class="py-1.5 px-2.5 font-semibold text-teal-700 dark:text-teal-300">${rc.mean.toFixed(2)}</td>
              <td class="py-1.5 px-2.5 text-slate-500">${rc.theory.toFixed(2)}</td>
              <td class="py-1.5 px-2.5">${rc.diffPct >= 0 ? '+' : ''}${rc.diffPct.toFixed(1)}%</td>
            </tr>
          `;
        }).join('');
        return `
        <div class="space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">Slide 08 · Experimental Data Table 1* (Ablation 1: Open 2D vs Closed 1D)</span>
              <h3 class="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white">ตารางผลทดลอง*: ความเร็วเชิงมุมสูงสุด $\\Omega_{\\max}$ เทียบมุมปล่อย $\\theta_0$</h3>
            </div>
            <span class="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-200 text-[11px] font-bold border border-amber-300 dark:border-amber-700">* Mock Data (ไม่ใช่ผลจริง)</span>
          </div>
          <div class="text-xs text-slate-600 dark:text-slate-300">
            พารามิเตอร์ควบคุม: แผ่นการ์ดแข็ง $L = 21.0\\text{ cm}, W = 28.0\\text{ cm}, m = 40.0\\text{ g}$ ($\\sigma = 0.68\\text{ kg/m}^2$), $\\tau_f = 1.0\\text{ mN}\\cdot\\text{m}$, ค่าเฉลี่ยจากการทำซ้ำ 5 รอบต่อมุม
          </div>
          <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table class="w-full text-center text-xs font-mono">
              <thead class="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                <tr>
                  <th class="py-2 px-2.5">มุม $\\theta_0$</th>
                  <th class="py-2 px-2.5 text-indigo-700 dark:text-indigo-300">Open 2D* (rad/s)</th>
                  <th class="py-2 px-2.5">Theory 2D ($C_I=0.439$)</th>
                  <th class="py-2 px-2.5">% Diff</th>
                  <th class="py-2 px-2.5 text-teal-700 dark:text-teal-300">Closed 1D* (rad/s)</th>
                  <th class="py-2 px-2.5">Theory 1D ($C_I=1.00$)</th>
                  <th class="py-2 px-2.5">% Diff</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200">${rowsHtml}</tbody>
            </table>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div class="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 p-2.5 font-semibold text-indigo-900 dark:text-indigo-200">✓ Open 2D*: $R^2 = ${d.r2Open.toFixed(3)}$ (ไร้ตัวแปร Fit!)</div>
            <div class="rounded-xl bg-teal-50/70 dark:bg-teal-950/40 p-2.5 font-semibold text-teal-900 dark:text-teal-200">✓ Closed 1D*: $R^2 = ${d.r2Closed.toFixed(3)}$ (ตรงสมการ Pantaleone)</div>
            <div class="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 p-2.5 font-semibold text-emerald-900 dark:text-emerald-200">✓ ปิดข้างลด $\\Omega_{\\max}$ ลง ~15–19% ทุกมุม!</div>
          </div>
        </div>
        `;
      },
    },

    // ---------- SLIDE 9: GRAPH 1* (OMEGA_MAX OVERLAY + PHASE PORTRAIT) ----------
    {
      num: 9,
      time: '7:25 – 8:20',
      tag: 'Graph 1*',
      shortTitle: 'กราฟ 1*: Overlay Ω_max & Phase Ω(θ)',
      speakerNote: 'ชี้กราฟซ้ายก่อนครับ: จุดกลมและสี่เหลี่ยมวางเรียงทับเส้นทฤษฎีอิสระ 2D และ 1D อย่างสวยงามและต่ำกว่าเส้นประสุญญากาศมาก จากนั้นชี้กราฟขวา (Phase Portrait Ω(θ) อ่านจากขวาไปซ้าย): เห็น “จุดหักหัวเบรก” ต่ำกว่า 12° ชัดเจนมากจนพิสูจน์การทำงานของเบาะอากาศได้ในรูปเดียว!',
      hasMock: true,
      render: () => `
        <div class="space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">Slide 09 · Experimental Graph 1* (Theory–Experiment Overlay)</span>
              <h3 class="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white">กราฟผลทดลอง*: $\\Omega_{\\max}(\\theta_0)$ และจุดเบรกอากาศ $\\Omega(\\theta)$</h3>
            </div>
            <span class="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-200 text-[11px] font-bold border border-amber-300 dark:border-amber-700">* Mock Data</span>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="space-y-1.5">
              <div class="text-xs font-bold text-slate-700 dark:text-slate-200">กราฟ A*: ความเร็วสูงสุด $\\Omega_{\\max}$ vs $\\theta_0$ (Open 2D vs Closed 1D)</div>
              <div class="relative w-full h-64 sm:h-72 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                <canvas id="slide9ChartA" class="sci-canvas"></canvas>
              </div>
            </div>
            <div class="space-y-1.5">
              <div class="text-xs font-bold text-slate-700 dark:text-slate-200">กราฟ B*: Phase Portrait $\\Omega(\\theta)$ ($m=25\\text{ g}, \\theta_0=60^\\circ$ — อ่านขวา → ซ้าย)</div>
              <div class="relative w-full h-64 sm:h-72 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                <canvas id="slide9ChartB" class="sci-canvas"></canvas>
              </div>
            </div>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-300">
            <strong>ข้อสังเกตหลัก:</strong> (ซ้าย) จุดทดลองเฉลี่ย* สอดคล้องกับเส้นทฤษฎีอิสระ 2D ($R^2 = ${getSlideMockData().ds1.r2Open.toFixed(3)}$) และ 1D ($R^2 = ${getSlideMockData().ds1.r2Closed.toFixed(3)}$) · (ขวา) เมื่อมุมลดต่ำกว่า ~$12^\\circ$ ความเร็วเชิงมุมหักหัวดิ่งลงจากแรงเบาะอากาศอย่างชัดเจน!
          </p>
        </div>
      `,
      onMount: () => {
        const P = window.FallingBookApp.Physics;
        const { ds1, phase } = getSlideMockData();
        const cVac = P.isDarkMode() ? '#94a3b8' : '#64748b';

        P.drawAxesAndSeries(document.getElementById('slide9ChartA'), {
          xMin: 10, xMax: 80, yMin: 0, yMax: 13.5,
          xTicks: [15, 30, 45, 60, 75], yTicks: [0, 3, 6, 9, 12],
          fmtX: (v) => `${v}°`, fmtY: (v) => v.toFixed(0),
          xLabel: 'Initial Angle θ₀ (deg)', yLabel: 'Ω_max (rad/s)',
          lines: [
            { points: ds1.curveVac1, color: cVac, dash: [6, 4], width: 2 },
            { points: ds1.curveOpen1, color: '#4f46e5', width: 2.3 },
            { points: ds1.curveClosed1, color: '#0d9488', width: 2.3 },
          ],
          scatters: [
            { points: ds1.openRows.map(r => ({ x: r.x, y: r.mean })), color: '#4f46e5', r: 5 },
            { points: ds1.closedRows.map(r => ({ x: r.x, y: r.mean })), color: '#0d9488', shape: 'square', r: 5 },
          ],
          legend: [
            { label: 'Vacuum Theory', color: cVac, dash: [6, 4] },
            { label: 'Open 2D* (C_I=0.439)', color: '#4f46e5', type: 'dot' },
            { label: 'Closed 1D* (C_I=1.00)', color: '#0d9488', type: 'dot' },
          ],
        });

        P.drawAxesAndSeries(document.getElementById('slide9ChartB'), {
          xMin: 0, xMax: 62, yMin: 0, yMax: 12.5,
          xTicks: [0, 15, 30, 45, 60], yTicks: [0, 3, 6, 9, 12],
          fmtX: (v) => `${v}°`, fmtY: (v) => v.toFixed(0),
          xLabel: 'Opening Angle θ (deg) [ขวา → ซ้าย]', yLabel: 'Angular Speed Ω (rad/s)',
          lines: [
            { points: phase.curveVac, color: cVac, dash: [6, 4], width: 2 },
            { points: phase.curveFull, color: '#be123c', width: 2.5 },
          ],
          scatters: [{ points: phase.pts, color: '#be123c', r: 4.8 }],
          legend: [
            { label: 'Vacuum Baseline', color: cVac, dash: [6, 4] },
            { label: 'Combined RK4 Theory', color: '#be123c' },
            { label: 'Mock* Single Run (n=5)', color: '#be123c', type: 'dot' },
          ],
        });
      },
    },

    // ---------- SLIDE 10: GRAPH & TABLE 2* (MASS SCALING σ & PERFORATED ABLATION) ----------
    {
      num: 10,
      time: '8:20 – 9:15',
      tag: 'Graph 2*',
      shortTitle: 'ผล 2*: มวล σ & ปกเจาะรู',
      speakerNote: 'สไลด์นี้หักล้างสมมติฐานมวลตัดกันได้แบบหมัดน็อกครับ! ชี้เส้นประแนวนอน (Vacuum = 0.205 s คงที่ทุกมวล) เทียบกับจุดทดลอง* ที่พุ่งขึ้นเกือบ 2 เท่าเมื่อ σ < 0.7 kg/m² พร้อมโชว์คู่เทียบด้านขวา (ปกทึบ vs ปกเจาะรู มวลเท่ากัน บานพับเดิม) ยืนยัน 100% ว่าเกิดจากอากาศไม่ใช่สันหนังสือฝืด!',
      hasMock: true,
      render: () => {
        const d = getSlideMockData().ds2;
        const abl = d.ablation;
        return `
        <div class="space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">Slide 10 · Experimental Results 2* (Mass Scaling σ &amp; Perforated Cover Ablation)</span>
              <h3 class="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white">หักล้าง “มวลตัดกัน”: เวลาปิด $T_{1^\\circ}$ vs $\\sigma$ และปกทึบ vs ปกเจาะรู*</h3>
            </div>
            <span class="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-200 text-[11px] font-bold border border-amber-300 dark:border-amber-700">* Mock Data</span>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div class="lg:col-span-7 space-y-1.5">
              <div class="relative w-full h-64 sm:h-72 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                <canvas id="slide10Chart" class="sci-canvas"></canvas>
              </div>
              <div class="text-xs text-slate-600 dark:text-slate-300">✓ ความสอดคล้อง Theory Overlay: <strong>$R^2 = ${d.r2.toFixed(3)}$</strong> ($\\theta_0=50^\\circ$, ปิดข้าง 1D) — เมื่อ $\\sigma$ ลดจาก $3.8 \\to 0.15\\text{ kg/m}^2$ เวลาปิดเพิ่มขึ้นเกือบ 2 เท่า!</div>
            </div>
            <div class="lg:col-span-5 space-y-3 text-xs">
              <!-- Compact key rows table -->
              <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                <table class="w-full text-center font-mono text-[11px]">
                  <thead class="bg-slate-100 dark:bg-slate-800">
                    <tr><th class="p-1.5">$\\sigma$ (kg/m²)</th><th class="p-1.5">มวล (g)</th><th class="p-1.5 text-rose-700 dark:text-rose-300">$T_{1^\\circ}^*$ (s)</th><th class="p-1.5">Theory</th></tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                    ${[0, 2, 4, 6, 8].map(idx => {
                      const r = d.rows[idx];
                      return `<tr><td class="p-1.5 font-bold">${r.x.toFixed(2)}</td><td class="p-1.5">${r.mG.toFixed(1)}</td><td class="p-1.5 font-semibold text-rose-700 dark:text-rose-300">${r.mean.toFixed(3)}</td><td class="p-1.5 text-slate-500">${r.theory.toFixed(3)}</td></tr>`;
                    }).join('')}
                  </tbody>
                </table>
              </div>
              <!-- Ablation 2: Solid vs Perforated bar -->
              <div class="rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 p-3.5 space-y-2">
                <div class="font-bold text-teal-900 dark:text-teal-200">คู่เทียบ Ablation 2*: ปกทึบ vs ปกเจาะรู ($m=25\\text{ g}$ เท่ากัน!)</div>
                <div class="space-y-1.5 font-mono text-[11px]">
                  <div>Vacuum Theory: <strong>${abl.vac.toFixed(3)} s</strong><div class="h-2 rounded bg-slate-400" style="width:${(abl.vac / abl.solidMock * 100).toFixed(0)}%"></div></div>
                  <div>ปกเจาะรู 20 รู*: <strong class="text-teal-700 dark:text-teal-300">${abl.perfMock.toFixed(3)} s</strong><div class="h-2 rounded bg-teal-500" style="width:${(abl.perfMock / abl.solidMock * 100).toFixed(0)}%"></div></div>
                  <div>ปกทึบ (บานพับเดิม)*: <strong class="text-rose-700 dark:text-rose-300">${abl.solidMock.toFixed(3)} s</strong><div class="h-2 rounded bg-rose-600" style="width:100%"></div></div>
                </div>
                <p class="text-[11px] text-slate-600 dark:text-slate-300">→ ปกเจาะรูตกเกือบเท่าสุญญากาศ พิสูจน์ชัดว่าแรงหน่วงมาจากอากาศที่ถูกกัก ไม่ใช่ความฝืดสัน!</p>
              </div>
            </div>
          </div>
        </div>
        `;
      },
      onMount: () => {
        const P = window.FallingBookApp.Physics;
        const d = getSlideMockData().ds2;
        const cVac = P.isDarkMode() ? '#94a3b8' : '#64748b';
        const yMax = Math.max(...d.rows.map(r => r.mean)) * 1.15;
        P.drawAxesAndSeries(document.getElementById('slide10Chart'), {
          xMin: 0, xMax: 4.1, yMin: 0, yMax,
          xTicks: [0, 1, 2, 3, 4], yTicks: P.niceTicks(0, yMax, 5),
          fmtX: (v) => v.toFixed(1), fmtY: (v) => v.toFixed(2),
          xLabel: 'Cover Areal Density σ = m/(LW) (kg/m²)', yLabel: 'Closing Time T₁° (s)',
          lines: [
            { points: [[0.1, d.vacT], [4.0, d.vacT]], color: cVac, dash: [6, 4], width: 2 },
            { points: d.curveFull, color: '#be123c', width: 2.5 },
          ],
          scatters: [{ points: d.rows.map(r => ({ x: r.x, y: r.mean })), color: '#be123c', r: 5.2 }],
          legend: [
            { label: 'Vacuum (มวลตัดกัน — คงที่!)', color: cVac, dash: [6, 4] },
            { label: 'Combined RK4 Theory', color: '#be123c' },
            { label: 'Mock Data* (ค่าเฉลี่ย 5 รอบ)', color: '#be123c', type: 'dot' },
          ],
        });
      },
    },

    // ---------- SLIDE 11: GRAPH 3* (2D ASPECT RATIO W/L + ACOUSTIC BOUNCE) ----------
    {
      num: 11,
      time: '9:15 – 10:05',
      tag: 'Graph 3*',
      shortTitle: 'ผล 3*: 2D Aspect Ratio & เสียงเด้ง',
      speakerNote: 'นี่คือสไลด์ที่ทำให้กรรมการประทับใจมากครับ! (ซ้าย) เมื่อคุมพื้นที่ 400 cm² และมวลเท่ากันแต่เปลี่ยนสัดส่วน W/L จาก 0.4 → 2.2 จุดทดลอง* วางทับเส้นทฤษฎี 2D Fourier–Bessel เป๊ะโดยไม่ต้อง fit! และ (ขวา) โชว์ผลวัดการเด้งจากเสียง 44.1 kHz เทียบฐานอะคริลิกแข็งกับปึกกระดาษพรุนครับ',
      hasMock: true,
      render: () => {
        const d3 = getSlideMockData().ds3;
        return `
        <div class="space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">Slide 11 · Experimental Results 3* (2D Aspect Ratio W/L &amp; Acoustic Bounce)</span>
              <h3 class="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white">พิสูจน์ 2D Aspect Ratio ($W/L$)* &amp; การเด้งบนฐานแข็ง vs ปึกกระดาษ*</h3>
            </div>
            <span class="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-200 text-[11px] font-bold border border-amber-300 dark:border-amber-700">* Mock Data</span>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div class="lg:col-span-7 space-y-1.5">
              <div class="relative w-full h-64 sm:h-72 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                <canvas id="slide11Chart" class="sci-canvas"></canvas>
              </div>
              <div class="text-xs text-slate-600 dark:text-slate-300">✓ พื้นที่คงที่ $A = 400\\text{ cm}^2$, $m = 25\\text{ g}$: ทฤษฎี 2D Fourier–Bessel ทำนายแนวโน้มจุด* ได้ <strong>$R^2 = ${d3.r2.toFixed(3)}$</strong> โดยไร้ตัวแปร Fit!</div>
            </div>
            <div class="lg:col-span-5 space-y-3 text-xs">
              <div class="rounded-xl bg-purple-50/70 dark:bg-purple-950/35 border border-purple-200 dark:border-purple-800 p-3.5 space-y-2">
                <div class="font-bold text-purple-900 dark:text-purple-200">🎙️ Ablation 4*: วัดการเด้งด้วยเสียง 44.1 kHz (Audio Scope)</div>
                <table class="w-full text-center font-mono text-[11px] bg-white dark:bg-slate-900 rounded-lg overflow-hidden">
                  <thead class="bg-slate-100 dark:bg-slate-800">
                    <tr><th class="p-1.5">ชนิดฐาน</th><th class="p-1.5">จำนวนเด้ง*</th><th class="p-1.5">คาบเด้งแรก*</th><th class="p-1.5">ค่า $e^*$</th></tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                    <tr><td class="p-1.5 font-sans font-bold">อะคริลิกแข็ง (ทึบ)</td><td class="p-1.5">3 ครั้ง</td><td class="p-1.5">68.4 ms</td><td class="p-1.5 font-bold text-indigo-700 dark:text-indigo-300">0.39</td></tr>
                    <tr><td class="p-1.5 font-sans font-bold">ปึกกระดาษ (พรุน)</td><td class="p-1.5">1 ครั้ง</td><td class="p-1.5">24.1 ms</td><td class="p-1.5 font-bold text-amber-700 dark:text-amber-300">0.14</td></tr>
                  </tbody>
                </table>
                <p class="text-[11px] text-slate-600 dark:text-slate-300">ปึกกระดาษจริงทั้งระบายลมระหว่างหน้า ($\\phi_p \\approx 0.2$) และยุบตัวดูดซับแรงกระแทก ทำให้ค่าเด้ง $e^*$ ลดลงเกือบ 3 เท่า!</p>
              </div>
              <div class="rounded-xl bg-pink-50/70 dark:bg-pink-950/30 border border-pink-200 dark:border-pink-800 p-3 text-[11px] space-y-1">
                <div class="font-bold text-pink-900 dark:text-pink-200">🚀 เดโมเสริม: Jet Propulsion บนหลอดกาแฟ*</div>
                <p class="text-slate-700 dark:text-slate-300">หนังสือปิดจาก $60^\\circ$ บนลูกล้อหลอดกาแฟไถลถอยหลังเฉลี่ย <strong>1.8 cm*</strong> (สอดคล้องทิศแรง $F_{\\text{jet}}$ ตาม Pantaleone 2024 EJP)</p>
              </div>
            </div>
          </div>
        </div>
        `;
      },
      onMount: () => {
        const P = window.FallingBookApp.Physics;
        const d = getSlideMockData().ds3;
        const cVac = P.isDarkMode() ? '#94a3b8' : '#64748b';
        const yMax = Math.max(...d.curveFull.map(p => p[1]), ...d.rows.map(r => r.mean)) * 1.15;
        P.drawAxesAndSeries(document.getElementById('slide11Chart'), {
          xMin: 0.3, xMax: 2.4, yMin: 0, yMax,
          xTicks: [0.4, 0.8, 1.2, 1.6, 2.0, 2.4], yTicks: P.niceTicks(0, yMax, 5),
          fmtX: (v) => v.toFixed(1), fmtY: (v) => v.toFixed(2),
          xLabel: 'Aspect Ratio AR = W / L  (พื้นที่ A = 400 cm² คงที่)', yLabel: 'Closing Time T₁° (s)',
          lines: [
            { points: d.curveVac, color: cVac, dash: [6, 4], width: 2 },
            { points: d.curveFull, color: '#0d9488', width: 2.5 },
          ],
          scatters: [{ points: d.rows.map(r => ({ x: r.x, y: r.mean })), color: '#4f46e5', r: 5.2 }],
          legend: [
            { label: 'Vacuum (T ∝ √L ∝ AR⁻⁰·²⁵)', color: cVac, dash: [6, 4] },
            { label: '2D Fourier–Bessel RK4 Theory', color: '#0d9488' },
            { label: 'Mock Data* (ค่าเฉลี่ย 5 รอบ)', color: '#4f46e5', type: 'dot' },
          ],
        });
      },
    },

    // ---------- SLIDE 12: DISCUSSION & REGIME MAP ----------
    {
      num: 12,
      time: '10:05 – 10:55',
      tag: 'Discussion',
      shortTitle: 'อภิปรายผล & แผนที่ระบอบ',
      speakerNote: 'อภิปรายภาพรวมด้วยแผนที่ระบอบ (Regime Map: δ vs Re*) เพื่อให้กรรมการเห็นว่าเราเข้าใจขอบเขตความใช้ได้ของทฤษฎีครบทุกกรณี พร้อมชี้แจงปัจจัยจริง 4 ข้อที่ทำให้ผลทดลองต่างจากโมเดลอุดมคติเล็กน้อย (ปกอ่อนแอ่นงอ, สปริงสัน, ความพรุนกระดาษ, เฟรมเรตกล้อง) อย่างตรงไปตรงมาครับ',
      hasMock: true,
      render: () => `
        <div class="space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">Slide 12 · Physical Discussion, Regime Map &amp; Model Limits</span>
              <h3 class="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white">อภิปรายผลการทดลอง: แผนที่ระบอบ &amp; ขอบเขตของแบบจำลอง</h3>
            </div>
            <span class="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-200 text-[11px] font-bold border border-amber-300 dark:border-amber-700">* อ้างอิง Mock Data</span>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div class="lg:col-span-7">
              <div class="relative w-full h-64 sm:h-72 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                <canvas id="slide12RegimeCanvas" class="sci-canvas"></canvas>
              </div>
            </div>
            <div class="lg:col-span-5 space-y-2.5 text-xs">
              <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <strong class="text-teal-700 dark:text-teal-300">1. ทำไมแรงเฉื่อยชนะความหนืด?</strong> หนังสือทุกเล่มในอากาศตกอยู่ในโซน $\\mathrm{Re}^* \\in [10^2, 10^3]$ ความหนืดจะเด่นเฉพาะมุมเล็กจิ๋วมากหรือของไหลหนืด
              </div>
              <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <strong class="text-indigo-700 dark:text-indigo-300">2. ขอบเขตแผ่นแข็ง ($B \\propto t^3$):</strong> ปกแข็ง 2 mm แอ่น $< 0.1\\%$ ตรงโมเดลมาก แต่กระดาษบาง 80 แกรมแอ่นโค้งตัวจนลมรั่วออกเร็วกว่าทำนายเล็กน้อย
              </div>
              <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <strong class="text-purple-700 dark:text-purple-300">3. สปริงสัน &amp; ปึกกระดาษ:</strong> หนังสือใหม่มี $k_\\theta$ ทำให้ค้างอ้าที่ $\\theta_{\\text{rest}} > 0$ และปึกกระดาษพรุนลดการเด้ง $e^*$ จาก $0.39 \\to 0.14$*
              </div>
              <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <strong class="text-rose-700 dark:text-rose-300">4. ความเร็วลมและเสียง:</strong> ในช่วง $\\theta \\ge 1^\\circ$ ได้ $\\mathrm{Ma} < 0.08$ (อากาศไม่อัดตัวแม่นยำ) และเกิดวงวน Vortex + เสียงโพรงอากาศตอนปิดสนิท
              </div>
            </div>
          </div>
        </div>
      `,
      onMount: () => {
        const P = window.FallingBookApp.Physics;
        const calcPt = (pr, label) => {
          const r = P.solveModel(pr, 'full');
          const sig = pr.m / (pr.L * pr.W);
          const eff = Math.max(P.getEffectiveCI(pr), 0.05);
          const del = (16 * sig * pr.theta0Deg * P.DEG2RAD) / (3 * eff * pr.rho * pr.L);
          return {
            x: Math.max(-1.8, Math.min(4.8, Math.log10(Math.max(0.02, r.reStarPeak || 1)))),
            y: Math.max(-0.4, Math.min(3.3, Math.log10(Math.max(0.4, del)))),
            label,
          };
        };
        const dark = P.isDarkMode();
        P.drawAxesAndSeries(document.getElementById('slide12RegimeCanvas'), {
          xMin: -2, xMax: 5, yMin: -0.5, yMax: 3.5,
          xTicks: [-2, -1, 0, 1, 2, 3, 4, 5], yTicks: [0, 1, 2, 3],
          fmtX: (v) => `10^${v}`, fmtY: (v) => `10^${v}`,
          xLabel: 'Peak Film Reynolds Number Re* (log₁₀)', yLabel: 'Pantaleone δ = I_p/J(θ₀) (log₁₀)',
          regions: [
            { x0: -2, x1: 1, y0: -0.5, y1: 3.5, fill: dark ? 'rgba(217,119,6,0.16)' : 'rgba(251,191,36,0.18)', label: 'Viscous (Reynolds)' },
            { x0: 1, x1: 5, y0: -0.5, y1: 1.7, fill: dark ? 'rgba(13,148,136,0.16)' : 'rgba(20,184,166,0.16)', label: 'Inertial Air-Cushion' },
            { x0: 1, x1: 5, y0: 1.7, y1: 3.5, fill: dark ? 'rgba(99,102,241,0.14)' : 'rgba(129,140,248,0.13)', label: 'Gravity-Dominated' },
          ],
          lines: [
            { points: [[1, -0.5], [1, 3.5]], color: '#d97706', dash: [5, 4], width: 1.8 },
            { points: [[1, 1.7], [5, 1.7]], color: '#0d9488', dash: [5, 4], width: 1.8 },
          ],
          scatters: [
            { points: [calcPt(P.PRESETS.viscous, 'กลีเซอรีน')], color: '#d97706', r: 5.5 },
            { points: [calcPt(P.PRESETS.paper, 'กระดาษ 6g'), calcPt(P.PRESETS.folder, 'แฟ้ม 40g')], color: '#0d9488', r: 5.5 },
            { points: [calcPt(P.PRESETS.textbook, 'Textbook 150g')], color: '#4f46e5', r: 5.5 },
          ],
        });
      },
    },

    // ---------- SLIDE 13: CONCLUSION ----------
    {
      num: 13,
      time: '10:55 – 11:35',
      tag: 'Conclusion',
      shortTitle: 'สรุปผลการทดลอง',
      speakerNote: 'สรุปปิดจบแบบคมชัด 5 ข้อที่ตอบคำถามของโจทย์ครบถ้วนทุกตัวแปร เน้นตัวเลขความสอดคล้องจากกราฟหลักทั้ง 3 ชุด เพื่อให้กรรมการจดจำประเด็นสำคัญได้ทันทีครับ',
      hasMock: true,
      render: () => {
        const d = getSlideMockData();
        return `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Slide 13 · Conclusion</span>
              <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">สรุปผลการศึกษาการเคลื่อนที่ของปกหนังสือที่กำลังตก</h3>
            </div>
            <span class="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-200 text-[11px] font-bold border border-amber-300 dark:border-amber-700">* ตัวเลขสรุปจาก Mock Data</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div class="rounded-2xl bg-teal-50/70 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800 p-4">
              <div class="font-extrabold text-teal-900 dark:text-teal-200">1. เบาะอากาศเชิงเฉื่อยคือกลไกหลัก</div>
              <p class="text-slate-700 dark:text-slate-300 mt-1">อากาศที่ถูกบีบพุ่งออกจากช่องลิ่ม ($\\mathrm{Re}^* \\gg 10$) สร้างความเฉื่อยเสมือน $J(\\theta) \\propto \\theta^{-1}$ เบรกปกอย่างรุนแรงในช่วง $15^\\circ$ สุดท้าย (หักล้างโมเดลสุญญากาศที่มวลตัดกัน)</p>
            </div>
            <div class="rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/35 border border-indigo-200 dark:border-indigo-800 p-4">
              <div class="font-extrabold text-indigo-900 dark:text-indigo-200">2. ทฤษฎี 2D ไร้ Fit ทำนายได้แม่นยำ</div>
              <p class="text-slate-700 dark:text-slate-300 mt-1">สูตร Fourier–Bessel $C_I^{\\text{2D}}(W/L)$ ผสาน RK4 ทำนายทั้ง Open/Closed*, กวาด $\\sigma$* และกวาด $W/L$* ได้ค่า <strong>$R^2 = ${d.ds1.r2Open.toFixed(3)}\\text{–}${d.ds2.r2.toFixed(3)}$*</strong> โดยไม่ต้องปรับค่าคงที่ตามข้อมูล</p>
            </div>
            <div class="rounded-2xl bg-purple-50/70 dark:bg-purple-950/35 border border-purple-200 dark:border-purple-800 p-4">
              <div class="font-extrabold text-purple-900 dark:text-purple-200">3. กลศาสตร์โครงสร้างอธิบายหนังสือจริง</div>
              <p class="text-slate-700 dark:text-slate-300 mt-1">สปริงสัน $k_\\theta$ อธิบายการเด้งอ้าค้างของหนังสือใหม่, ความแข็ง $B \\propto t^3$ แยกปกแข็งจากปกอ่อน และความพรุนปึกกระดาษลดค่าเด้ง $e^*$ จาก $0.39 \\to 0.14$*</p>
            </div>
            <div class="rounded-2xl bg-rose-50/70 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800 p-4">
              <div class="font-extrabold text-rose-900 dark:text-rose-200">4. การทดลองควบคุมพิสูจน์ครบทุกปัจจัย</div>
              <p class="text-slate-700 dark:text-slate-300 mt-1">Ablation ปกทึบ vs ปกเจาะรู, การจับเวลาด้วยเสียง 44.1 kHz, แผนที่ระบอบ $\\delta\\text{–}\\mathrm{Re}^*$ และเดโม Jet Propulsion ยืนยันภาพรวมฟิสิกส์ครบวงจร</p>
            </div>
          </div>
        </div>
        `;
      },
    },

    // ---------- SLIDE 14: KEY REFERENCES & Q&A ----------
    {
      num: 14,
      time: '11:35 – 12:00',
      tag: 'References & Q&A',
      shortTitle: 'อ้างอิงหลัก & พร้อมตอบคำถาม',
      speakerNote: 'จบการนำเสนอภายใน 12 นาทีพอดีครับ! ขอบคุณคณะกรรมการและเชิญฝ่ายค้าน (Opponent) ซักถามได้เลย โดยสามารถกดปุ่มเปิดห้องจำลอง RK4 สดเพื่อตอบคำถามเชิงปริมาณให้กรรมการดูได้ทันที!',
      hasMock: true,
      render: () => `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">Slide 14 · Key Verified References &amp; Thank You</span>
              <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">เอกสารอ้างอิงหลัก — ขอบคุณครับ / พร้อมรับคำถามจาก Opponent</h3>
            </div>
            <button type="button" id="slideJumpToSimBtn" class="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold transition">🔬 เปิดซิม RK4 สดตอบ Q&amp;A</button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[11px] sm:text-xs text-slate-700 dark:text-slate-300">
            <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"><strong>[1] Pantaleone (2024 AJP)</strong> — How the air slows a closing book (10.1119/5.0106926)</div>
            <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"><strong>[2] Pantaleone (2024 EJP)</strong> — Jet propulsion from a closing book (10.1088/1361-6404/ad3ca3)</div>
            <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"><strong>[3] Bao &amp; Yang (2007)</strong> — Squeeze film air damping &amp; 2D aspect ratio (10.1016/j.sna.2007.01.008)</div>
            <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"><strong>[4] Kim, Hussain &amp; Gharib (2013 JFM)</strong> — Vortex dynamics of clapping plates (10.1017/jfm.2012.445)</div>
            <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"><strong>[5] Lechenault et al. (2014 PRL)</strong> — Mechanical response of a creased sheet (10.1103/PhysRevLett.112.244301)</div>
            <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"><strong>[6] Fu, Jung et al. (2025 PRR)</strong> — Sound &amp; collision dynamics of claps (10.1103/PhysRevResearch.7.013259)</div>
            <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"><strong>[7] Wu (1972) &amp; Hicks (2013 JFM)</strong> — Porous squeeze films &amp; compressible cushioning</div>
            <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700"><strong>[8] Madsen (1977) &amp; Krassnokutski (2013)</strong> — Falling chimney &amp; transient squeeze-film (ดูครบ 24 ฉบับในบทที่ 11)</div>
          </div>
          <div class="rounded-xl bg-amber-50 dark:bg-amber-950/50 border-2 border-dashed border-amber-400 dark:border-amber-700 p-3 text-xs text-amber-950 dark:text-amber-100">
            <strong>* คำเตือนสำหรับผู้นำเสนอ:</strong> ก่อนขึ้นเวทีแข่งจริง ให้นำผลวัดจริงจากห้องทดลองมาใส่แทนใน <strong>โหมดทำแลป → สมุดบันทึกผลจริง</strong> แล้วกดส่งออกกราฟ PNG มาแทนสไลด์ 8–11 ที่มีเครื่องหมายดอกจัน <code>*</code> ทุกหน้านะครับ!
          </div>
        </div>
      `,
      onMount: () => {
        document.getElementById('slideJumpToSimBtn')?.addEventListener('click', () => {
          window.FallingBookApp.setMode && window.FallingBookApp.setMode('lab', true);
        });
      },
    },
  ];

  function renderSlideShell(container) {
    if (!container) return;
    const total = SLIDES.length;
    const s = SLIDES[slideIdx];
    stopSlideAnim();

    container.innerHTML = `
      <div class="space-y-4">
        <!-- Top Presenter Toolbar -->
        <div class="rounded-2xl border border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-xs font-extrabold">สไลด์ ${s.num} / ${total}</span>
            <span class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">⏱ ${s.time}</span>
            <span class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">${s.shortTitle}</span>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="slidePrevBtn" ${slideIdx === 0 ? 'disabled' : ''} class="px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 disabled:opacity-40 text-xs font-bold transition">← ก่อนหน้า</button>
            <button type="button" id="slideNextBtn" ${slideIdx === total - 1 ? 'disabled' : ''} class="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-white text-xs font-bold transition">ถัดไป →</button>
            <button type="button" id="slideNotesToggle" class="px-3 py-1.5 rounded-xl border border-indigo-300 dark:border-indigo-700 bg-indigo-50/70 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-200 text-xs font-semibold transition">${showSpeakerNotes ? '🗣️ ซ่อนบทพูด' : '🗣️ แสดงบทพูด'}</button>
            <button type="button" id="slideFullscreenBtn" class="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 text-xs font-semibold transition">🖥️ เต็มจอ</button>
          </div>
        </div>

        <!-- 16:9 Presentation Stage -->
        <div id="slideStageWrap" class="rounded-3xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg overflow-hidden">
          <div class="h-1.5 w-full bg-slate-100 dark:bg-slate-800">
            <div class="h-full bg-gradient-to-r from-indigo-600 via-teal-500 to-amber-500 transition-all duration-300" style="width:${((s.num / total) * 100).toFixed(1)}%"></div>
          </div>
          <div id="slideBodyHost" class="p-5 sm:p-8 min-h-[430px] flex flex-col justify-between">
            <div>${s.render()}</div>
            <div class="mt-5 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span class="${s.hasMock ? 'text-amber-700 dark:text-amber-300 font-semibold' : 'text-slate-400'}">
                ${s.hasMock ? '* หมายเหตุสำคัญ: ตัวเลขและจุดข้อมูลบนสไลด์นี้เป็น Mock Data* เพื่อศึกษาโครงสร้างการนำเสนอเท่านั้น ไม่ใช่ผลวัดจริง ห้ามนำไปอ้างต่อหน้ากรรมการ' : 'PYPT / 40th IYPT 2027 Problem #17: Falling Book Cover — Presentation Blueprint'}
              </span>
              <span class="font-mono text-slate-400">ใช้ปุ่มลูกศร ← / → เปลี่ยนสไลด์ได้ · หน้า ${s.num}/${total}</span>
            </div>
          </div>
        </div>

        <!-- Speaker Script & Pronunciation Coach Card -->
        <div id="slideSpeakerBox" class="${showSpeakerNotes ? '' : 'hidden'} rounded-2xl border-2 border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/35 p-4 sm:p-5 text-xs sm:text-sm text-indigo-950 dark:text-indigo-100 leading-relaxed">
          ${window.FallingBookApp.SlideScripts
            ? window.FallingBookApp.SlideScripts.renderScriptPanelHtml(s, { polite: scriptPolite, showPron: scriptShowPron })
            : `<div class="font-extrabold text-indigo-800 dark:text-indigo-300 mb-1">🗣️ โพยบทพูด (${s.time})</div><p>${s.speakerNote}</p>`}
        </div>

        <!-- Slide Jump Strip (Thumbnails 1..14) -->
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
          <div class="text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-2">สารบัญสไลด์ทั้ง 14 หน้า (คลิกข้ามไปหน้าใดก็ได้):</div>
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5">
            ${SLIDES.map((sl, idx) => `
              <button type="button" data-sidx="${idx}" class="slide-thumb-btn text-left px-2.5 py-2 rounded-xl border text-[11px] transition ${idx === slideIdx ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/50 text-amber-950 dark:text-amber-100 font-bold ring-1 ring-amber-400' : 'border-slate-200 dark:border-slate-700 hover:border-amber-400 text-slate-700 dark:text-slate-300'}">
                <div class="flex items-center justify-between font-mono text-[10px] opacity-75"><span>#${sl.num}</span><span>${sl.hasMock ? 'Mock*' : sl.tag}</span></div>
                <div class="truncate mt-0.5">${sl.shortTitle}</div>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    // Bind navigation
    document.getElementById('slidePrevBtn')?.addEventListener('click', () => goToSlide(slideIdx - 1));
    document.getElementById('slideNextBtn')?.addEventListener('click', () => goToSlide(slideIdx + 1));
    document.getElementById('slideNotesToggle')?.addEventListener('click', () => {
      showSpeakerNotes = !showSpeakerNotes;
      document.getElementById('slideSpeakerBox')?.classList.toggle('hidden', !showSpeakerNotes);
      const btn = document.getElementById('slideNotesToggle');
      if (btn) btn.textContent = showSpeakerNotes ? '🗣️ ซ่อนบทพูด' : '🗣️ แสดงบทพูด';
      if (!showSpeakerNotes && window.FallingBookApp.SlideScripts) {
        window.FallingBookApp.SlideScripts.stopSpeaking();
      }
    });
    document.getElementById('slideFullscreenBtn')?.addEventListener('click', () => {
      const wrap = document.getElementById('slideStageWrap');
      if (!wrap) return;
      try {
        if (!document.fullscreenElement) wrap.requestFullscreen && wrap.requestFullscreen();
        else document.exitFullscreen && document.exitFullscreen();
      } catch (_) {}
    });
    container.querySelectorAll('.slide-thumb-btn').forEach(btn => {
      btn.addEventListener('click', () => goToSlide(parseInt(btn.dataset.sidx, 10)));
    });

    bindSpeakerScriptControls(s);

    if (window.FallingBookApp.renderMathIn) window.FallingBookApp.renderMathIn(container);
    if (typeof s.onMount === 'function') requestAnimationFrame(() => s.onMount());
  }

  function bindSpeakerScriptControls(slideObj) {
    const SS = window.FallingBookApp.SlideScripts;
    const box = document.getElementById('slideSpeakerBox');
    if (!SS || !box) return;

    box.querySelectorAll('.script-polite-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        scriptPolite = btn.dataset.polite || 'ครับ';
        SS.stopSpeaking();
        box.innerHTML = SS.renderScriptPanelHtml(slideObj, { polite: scriptPolite, showPron: scriptShowPron });
        bindSpeakerScriptControls(slideObj);
      });
    });

    document.getElementById('scriptTogglePronBtn')?.addEventListener('click', (e) => {
      scriptShowPron = !scriptShowPron;
      document.getElementById('scriptContentWrap')?.classList.toggle('hide-pron-guides', !scriptShowPron);
      e.currentTarget.textContent = scriptShowPron ? '🔤 ซ่อนคำอ่านแทรก' : '🔤 แสดงคำอ่านแทรก';
    });

    document.getElementById('scriptSpeakAllBtn')?.addEventListener('click', () => {
      const txt = SS.buildSpeakablePlainText(slideObj.num, scriptPolite);
      const ok = SS.speakText(txt, 'th-TH');
      if (!ok && window.FallingBookApp.showToast) {
        window.FallingBookApp.showToast('เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียงอัตโนมัติ (สามารถอ่านตามคำอ่านสีส้มได้เลย)');
      }
    });

    document.getElementById('scriptStopSpeakBtn')?.addEventListener('click', () => {
      SS.stopSpeaking();
    });

    document.getElementById('scriptPrintAllBtn')?.addEventListener('click', () => {
      SS.openPrintableFullScript(SLIDES, scriptPolite);
    });

    const sc = SS.SCRIPTS[slideObj.num];
    box.querySelectorAll('.vocab-tts-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.vidx, 10);
        const item = sc && sc.vocab[idx];
        if (!item) return;
        const ok = SS.speakText(item.tts || item.term, item.lang || 'en-US');
        if (!ok && window.FallingBookApp.showToast) {
          window.FallingBookApp.showToast(`${item.term} อ่านว่า: ${item.read}`);
        }
      });
    });
  }

  function goToSlide(idx) {
    if (idx < 0 || idx >= SLIDES.length) return;
    slideIdx = idx;
    const mount = document.getElementById('slidesModeMount');
    if (mount) renderSlideShell(mount);
  }

  function redrawCurrentSlide() {
    const s = SLIDES[slideIdx];
    if (s && typeof s.onMount === 'function') s.onMount();
  }

  // Keyboard arrows support when Presentation Mode is active
  document.addEventListener('keydown', (e) => {
    const sec = document.getElementById('slidesModeSection');
    if (!sec || sec.classList.contains('hidden')) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); goToSlide(slideIdx + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); goToSlide(slideIdx - 1); }
  });

  window.FallingBookApp.SlidesMode = {
    SLIDES,
    render: () => renderSlideShell(document.getElementById('slidesModeMount')),
    goToSlide,
    redrawCurrentSlide,
    stopSlideAnim,
  };
})();

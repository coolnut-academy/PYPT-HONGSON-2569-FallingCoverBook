/* ==========================================================================
   js/app.js
   Main Application Coordinator:
   - 2-Mode Switching (Learn Mode 12 Chapters / Lab Mode 4 Workbench Tabs)
   - Full Multi-Physics RK4 Simulation Controls (2D Auto AR, Crease Spring,
     Multi-Bounce Restitution, Porosity, Aeroelastic Bending, Recoil, Regime Map)
   - 8 Guided Discovery Missions + Multi-Bounce Synthesized Audio + Export CSV/PNG
   ========================================================================== */
(function () {
  'use strict';
  const App = (window.FallingBookApp = window.FallingBookApp || {});

  function showToast(msg) {
    try {
      const el = document.getElementById('toast');
      if (!el) return;
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => el.classList.add('hidden'), 2800);
    } catch (_) {}
  }

  function copyTextSafe(text, label) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(`คัดลอก ${label || 'ข้อความ'} แล้ว ✓`)).catch(() => fallbackCopy(text, label));
      } else {
        fallbackCopy(text, label);
      }
    } catch (_) {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(`คัดลอก ${label || 'ข้อความ'} แล้ว ✓`);
    } catch (_) {
      showToast('ไม่สามารถคัดลอกอัตโนมัติได้ กรุณาคัดลอกด้วยตนเอง');
    }
  }

  function downloadFile(filename, content, mime) {
    try {
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 500);
      showToast(`ดาวน์โหลด ${filename} เรียบร้อย ✓`);
    } catch (_) {
      showToast('เกิดข้อผิดพลาดในการสร้างไฟล์ดาวน์โหลด');
    }
  }

  function renderMathIn(el) {
    try {
      if (typeof renderMathInElement === 'function' && el) {
        renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
          ],
          throwOnError: false,
        });
      }
    } catch (e) {
      console.warn('KaTeX render warning:', e);
    }
  }

  App.showToast = showToast;
  App.copyTextSafe = copyTextSafe;
  App.downloadFile = downloadFile;
  App.renderMathIn = renderMathIn;

  // ---------- APP STATE ----------
  let activeMode = 'learn';
  let activeChapterId = 'ch0';
  let activeLabTab = 'sim';
  let completedChapters = {};
  let diyMounted = false;
  let notebookMounted = false;

  try {
    completedChapters = JSON.parse(localStorage.getItem('iypt_completed_chapters') || '{}');
  } catch (_) {}

  let slidesMounted = false;

  // ---------- 3-MODE SWITCHER (LEARN / LAB / SLIDES) ----------
  function setMode(mode, scrollTop) {
    activeMode = (mode === 'lab' || mode === 'slides') ? mode : 'learn';
    const learnSec = document.getElementById('learnModeSection');
    const labSec = document.getElementById('labModeSection');
    const slidesSec = document.getElementById('slidesModeSection');
    const btnLearn = document.getElementById('modeBtnLearn');
    const btnLab = document.getElementById('modeBtnLab');
    const btnSlides = document.getElementById('modeBtnSlides');
    const heroLearn = document.getElementById('heroSwitchLearn');
    const heroLab = document.getElementById('heroSwitchLab');
    const heroSlides = document.getElementById('heroSwitchSlides');

    if (learnSec) learnSec.classList.toggle('hidden', activeMode !== 'learn');
    if (labSec) labSec.classList.toggle('hidden', activeMode !== 'lab');
    if (slidesSec) slidesSec.classList.toggle('hidden', activeMode !== 'slides');

    const idleCls = 'px-3 sm:px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition whitespace-nowrap';
    if (btnLearn) btnLearn.className = activeMode === 'learn' ? 'px-3 sm:px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition mode-pill-active-learn whitespace-nowrap' : idleCls;
    if (btnLab) btnLab.className = activeMode === 'lab' ? 'px-3 sm:px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition mode-pill-active-lab whitespace-nowrap' : idleCls;
    if (btnSlides) btnSlides.className = activeMode === 'slides' ? 'px-3 sm:px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition mode-pill-active-slides whitespace-nowrap' : idleCls;

    if (heroLearn) { heroLearn.classList.toggle('ring-2', activeMode === 'learn'); heroLearn.classList.toggle('ring-indigo-500', activeMode === 'learn'); }
    if (heroLab) { heroLab.classList.toggle('ring-2', activeMode === 'lab'); heroLab.classList.toggle('ring-teal-500', activeMode === 'lab'); }
    if (heroSlides) { heroSlides.classList.toggle('ring-2', activeMode === 'slides'); heroSlides.classList.toggle('ring-amber-500', activeMode === 'slides'); }

    if (activeMode !== 'slides' && App.SlidesMode && App.SlidesMode.stopSlideAnim) {
      App.SlidesMode.stopSlideAnim();
    }
    if (activeMode === 'lab') setLabTab(activeLabTab, false);
    if (activeMode === 'slides' && App.SlidesMode) {
      slidesMounted = true;
      App.SlidesMode.render();
    }

    if (scrollTop) {
      const target = activeMode === 'learn' ? learnSec : (activeMode === 'lab' ? labSec : slidesSec);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  App.setMode = setMode;

  // ---------- LEARN MODE (12 CHAPTERS) ----------
  function renderChapterNav() {
    const chapters = App.LearnChapters || [];
    const sidebar = document.getElementById('chapterSidebarList');
    const mobileBar = document.getElementById('chapterMobilePills');
    const doneCount = chapters.filter(ch => completedChapters[ch.id]).length;
    const pct = chapters.length ? Math.round((doneCount / chapters.length) * 100) : 0;

    const progBar = document.getElementById('learnProgressBar');
    const progTxt = document.getElementById('learnProgressText');
    const heroProg = document.getElementById('heroLearnProgress');
    if (progBar) progBar.style.width = `${pct}%`;
    if (progTxt) progTxt.textContent = `${doneCount} / ${chapters.length} บท (${pct}%)`;
    if (heroProg) heroProg.textContent = `ความคืบหน้า: ${doneCount}/${chapters.length} บท`;

    if (sidebar) {
      sidebar.innerHTML = chapters.map(ch => {
        const isActive = ch.id === activeChapterId;
        const isDone = !!completedChapters[ch.id];
        return `
          <button type="button" data-ch-id="${ch.id}" class="w-full text-left px-3 py-2 rounded-xl border transition flex items-start gap-2.5 ${isActive ? 'chapter-btn-active' : 'border-transparent hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-300'}">
            <span class="w-6 h-6 rounded-lg font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${isDone ? 'bg-emerald-500 text-white' : (isActive ? 'bg-indigo-700 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200')}">
              ${isDone ? '✓' : ch.num}
            </span>
            <div class="min-w-0">
              <div class="text-xs font-bold truncate">${ch.shortTitle}</div>
              <span class="inline-block mt-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold ${ch.badgeColor}">${ch.badge}</span>
            </div>
          </button>
        `;
      }).join('');
      sidebar.querySelectorAll('[data-ch-id]').forEach(btn => {
        btn.addEventListener('click', () => openLearnChapter(btn.dataset.chId, true));
      });
    }

    if (mobileBar) {
      mobileBar.innerHTML = chapters.map(ch => {
        const isActive = ch.id === activeChapterId;
        const isDone = !!completedChapters[ch.id];
        return `
          <button type="button" data-ch-id="${ch.id}" class="px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition ${isActive ? 'bg-indigo-700 text-white border-indigo-700' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'}">
            ${isDone ? '✓ ' : ''}บท ${ch.num}: ${ch.shortTitle}
          </button>
        `;
      }).join('');
      mobileBar.querySelectorAll('[data-ch-id]').forEach(btn => {
        btn.addEventListener('click', () => openLearnChapter(btn.dataset.chId, true));
      });
    }
  }

  function openLearnChapter(chId, scroll) {
    const chapters = App.LearnChapters || [];
    const idx = chapters.findIndex(c => c.id === chId);
    if (idx < 0) return;
    activeChapterId = chId;
    const ch = chapters[idx];
    const prevCh = idx > 0 ? chapters[idx - 1] : null;
    const nextCh = idx < chapters.length - 1 ? chapters[idx + 1] : null;
    const isDone = !!completedChapters[ch.id];

    const host = document.getElementById('learnChapterContent');
    if (!host) return;

    host.innerHTML = `
      <div class="mb-5 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div class="flex flex-wrap items-center gap-2 mb-2">
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${ch.badgeColor}">${ch.badge}</span>
          <span class="text-xs font-mono text-slate-500 dark:text-slate-400">บทเรียนที่ ${ch.num} จาก ${chapters.length - 1}</span>
          ${isDone ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">✓ เรียนจบแล้ว</span>' : ''}
        </div>
        <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">${ch.title}</h2>
        <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">${ch.subtitle}</p>
      </div>

      ${ch.renderHtml()}

      <div class="mt-8 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          ${prevCh ? `<button type="button" id="chPrevBtn" class="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs sm:text-sm font-semibold transition">← บทที่ ${prevCh.num}: ${prevCh.shortTitle}</button>` : '<span></span>'}
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" id="chToggleDoneBtn" class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition ${isDone ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200' : 'border-indigo-300 bg-indigo-50 text-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200 hover:bg-indigo-100'}">
            ${isDone ? '✓ เรียนจบบทนี้แล้ว' : '✓ ทำเครื่องหมายว่าเข้าใจบทนี้แล้ว'}
          </button>
          ${nextCh
            ? `<button type="button" id="chNextBtn" class="px-5 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-600 text-white text-xs sm:text-sm font-bold shadow-sm transition">ไปบทที่ ${nextCh.num}: ${nextCh.shortTitle} →</button>`
            : `<button type="button" id="chGoLabBtn" class="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs sm:text-sm font-bold shadow-sm transition">🔬 พร้อมแล้ว! เข้าสู่โหมดทำแลป →</button>`}
        </div>
      </div>
    `;

    renderChapterNav();
    renderMathIn(host);
    if (typeof ch.onMount === 'function') ch.onMount();

    document.getElementById('chPrevBtn')?.addEventListener('click', () => prevCh && openLearnChapter(prevCh.id, true));
    document.getElementById('chNextBtn')?.addEventListener('click', () => {
      completedChapters[ch.id] = true;
      try { localStorage.setItem('iypt_completed_chapters', JSON.stringify(completedChapters)); } catch (_) {}
      nextCh && openLearnChapter(nextCh.id, true);
    });
    document.getElementById('chGoLabBtn')?.addEventListener('click', () => {
      completedChapters[ch.id] = true;
      try { localStorage.setItem('iypt_completed_chapters', JSON.stringify(completedChapters)); } catch (_) {}
      renderChapterNav();
      setMode('lab', true);
    });
    document.getElementById('chToggleDoneBtn')?.addEventListener('click', () => {
      completedChapters[ch.id] = !completedChapters[ch.id];
      try { localStorage.setItem('iypt_completed_chapters', JSON.stringify(completedChapters)); } catch (_) {}
      showToast(completedChapters[ch.id] ? `บันทึกว่าเรียนจบ “บทที่ ${ch.num}” แล้ว 🎉` : 'ยกเลิกเครื่องหมายเรียนจบ');
      openLearnChapter(ch.id, false);
    });

    if (scroll) document.getElementById('learnModeSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  App.openLearnChapter = openLearnChapter;

  // ---------- LAB SUB-TABS ----------
  function setLabTab(tab, scroll) {
    activeLabTab = tab;
    ['sim', 'diy', 'notebook', 'mock'].forEach(t => {
      const panel = document.getElementById(`labPanel_${t}`);
      if (panel) panel.classList.toggle('hidden', t !== tab);
    });
    document.querySelectorAll('.lab-subtab-btn').forEach(btn => {
      const active = btn.dataset.labtab === tab;
      btn.className = active
        ? 'lab-subtab-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition lab-subtab-active whitespace-nowrap'
        : 'lab-subtab-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition whitespace-nowrap';
    });

    if (tab === 'diy' && !diyMounted) {
      diyMounted = true;
      App.LabDiy.renderDiyTab(document.getElementById('labDiyMount'));
    }
    if (tab === 'notebook') {
      if (!notebookMounted) {
        notebookMounted = true;
        App.LabNotebook.renderNotebookTab(document.getElementById('labNotebookMount'));
      } else if (App.LabNotebook.redrawStudentPlots) {
        requestAnimationFrame(() => App.LabNotebook.redrawStudentPlots());
      }
    }
    if (tab === 'sim') {
      requestAnimationFrame(() => { drawAnimFrame(); drawSimChart(); });
    }
    if (tab === 'mock') {
      requestAnimationFrame(() => App.LabNotebook.drawMockCharts());
    }
    if (scroll) document.getElementById('labModeSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ---------- SIMULATION ENGINE BINDINGS & 8 GUIDED MISSIONS ----------
  const P = App.Physics;
  let simParams = { ...P.DEFAULT_PARAMS };
  let simResults = null;
  let activeSimTab = 'theta';
  let playTime = 0;
  let isPlaying = false;
  let lastFrameTs = null;
  let soundEnabled = false;
  let audioCtx = null;
  let playedBounceCount = 0;
  let thudPlayed = false;

  const GUIDED_MISSIONS = [
    { id: 'm1', label: '1. เหรียญลอย (35.3°)', preset: 'chimney', chart: 'theta', forceBall: true, forces: true, note: 'ตั้ง θ₀ = 25° (< 35.3°) + เปิดลูกบอลตกอิสระสีแดง! สังเกตปลายปกพุ่งลงนำหน้าลูกบอลสีแดง (a_y = 1.21g > 1.0g)!' },
    { id: 'm2', label: '2. กระดาษเบา 6 g เบาะลม', preset: 'paper', chart: 'theta', forceBall: false, forces: true, note: 'ลดมวลเหลือ 6 g (กระดาษ A4): สังเกตเงา Vacuum หล่นถึงพื้นก่อนนานมาก แถมปกกระดาษอ่อนแอ่นโค้งตัวชัดเจน!' },
    { id: 'm3', label: '3. ปิดผนังข้าง 1D', preset: 'closed', chart: 'omega', forceBall: false, forces: true, note: 'ปิดผนังข้าง (C_I = 1.0): กราฟ Ω(t) พุ่งขึ้นแล้วหักหัวดิ่งลงแรง เพราะลมหนีออกด้านข้างไม่ได้!' },
    { id: 'm4', label: '4. พิสูจน์ sech²', preset: 'paper', chart: 'pantaleone', forceBall: false, forces: false, note: 'เปิดกราฟ δ=0 sech² กับกระดาษเบา 6 g: เส้นจำลองจริงลู่เข้าใกล้ผลเฉลยแม่นตรงของ Pantaleone (2024) ชัดเจน!' },
    { id: 'm5', label: '5. กลีเซอรีน (หนืด!)', preset: 'viscous', chart: 'regime', forceBall: false, forces: false, note: 'เพิ่มความหนืด μ ขึ้นหมื่นเท่า: ดูจุดสีแดงบน Regime Map ย้ายจากโซน Inertial เข้าสู่โซน Viscous (Reynolds) ทันที!' },
    { id: 'm6', label: '6. สปริงสันเด้งอ้าค้าง!', preset: 'newbook', chart: 'theta', forceBall: false, forces: true, note: 'หนังสือใหม่สันแข็ง (k_θ = 260 mN·m/rad, θ_eq = 32°): สังเกตเส้นประสีม่วง ปกจะตกลงไปแตะแล้ว “เด้งกลับขึ้นมาลอยอ้าค้างที่ ~16.6°”!' },
    { id: 'm7', label: '7. ชนแล้วเด้ง 3 รอบ!', preset: 'bounce', chart: 'omega', forceBall: false, forces: true, note: 'เปิดสัมประสิทธิ์คืนตัว e = 0.42 (ลองเปิดปุ่ม 🔊 เสียงด้วย!): สังเกตตอนปกเด้งขึ้น แถบใต้ปกเปลี่ยนเป็น “สีฟ้า (ความดันติดลบ Suction)” และกราฟ Ω ติดลบ!' },
    { id: 'm8', label: '8. แรงดีดไอพ่น F_jet', preset: 'closed', chart: 'recoil', forceBall: false, forces: true, note: 'ดูลูกศรสีชมพู F_jet ที่สันหนังสือและกราฟ Recoil: เทียบแรงลมถีบถอยหลัง F_jet (Pantaleone EJP) กับแรงปฏิกิริยาที่สัน F_x (Madsen 1977)!' },
  ];

  let inp = {};

  function syncInputsFromParams() {
    inp.theta0.value = simParams.theta0Deg;
    inp.L.value = (simParams.L * 100).toFixed(1);
    inp.W.value = (simParams.W * 100).toFixed(1);
    inp.m.value = Math.round(simParams.m * 1000);
    inp.ciMode.value = simParams.ciMode || 'auto2d';
    const effCI = P.getEffectiveCI(simParams);
    inp.CI.value = (simParams.ciMode === 'manual' ? simParams.CI : effCI).toFixed(2);
    inp.CI.disabled = simParams.ciMode !== 'manual';
    inp.CI.style.opacity = simParams.ciMode !== 'manual' ? '0.5' : '1';
    inp.muLog.value = Math.log10(simParams.mu).toFixed(3);
    inp.rho.value = simParams.rho.toFixed(2);
    inp.h0.value = (simParams.h0 * 1000).toFixed(2);
    inp.tauF.value = (simParams.tauF * 1000).toFixed(1);
    inp.CD.value = simParams.CD.toFixed(2);
    inp.thetaEnd.value = simParams.thetaEndDeg.toFixed(1);
    inp.kTheta.value = Math.round((simParams.kTheta || 0) * 1000);
    inp.thetaEq.value = Math.round(simParams.thetaEqDeg || 0);
    inp.rest.value = (simParams.restitution || 0).toFixed(2);
    inp.porous.value = (simParams.porosity || 0).toFixed(2);
    inp.material.value = simParams.material || 'hardcover';
    updateParamLabels();
  }

  function readParamsFromInputs() {
    const ciMode = inp.ciMode.value;
    simParams = {
      theta0Deg: parseFloat(inp.theta0.value),
      L: parseFloat(inp.L.value) / 100,
      W: parseFloat(inp.W.value) / 100,
      m: parseFloat(inp.m.value) / 1000,
      ciMode,
      CI: ciMode === 'manual' ? parseFloat(inp.CI.value) : (ciMode === 'closed1d' ? 1.0 : P.compute2DAspectFactor(parseFloat(inp.W.value) / 100, parseFloat(inp.L.value) / 100)),
      mu: Math.pow(10, parseFloat(inp.muLog.value)),
      rho: parseFloat(inp.rho.value),
      h0: parseFloat(inp.h0.value) / 1000,
      tauF: parseFloat(inp.tauF.value) / 1000,
      CD: parseFloat(inp.CD.value),
      thetaEndDeg: parseFloat(inp.thetaEnd.value),
      kTheta: parseFloat(inp.kTheta.value) / 1000,
      thetaEqDeg: parseFloat(inp.thetaEq.value),
      restitution: parseFloat(inp.rest.value),
      porosity: parseFloat(inp.porous.value),
      material: inp.material.value,
    };
    inp.CI.disabled = ciMode !== 'manual';
    inp.CI.style.opacity = ciMode !== 'manual' ? '0.5' : '1';
    if (ciMode !== 'manual') inp.CI.value = simParams.CI.toFixed(2);
    updateParamLabels();
  }

  function updateParamLabels() {
    const effCI = P.getEffectiveCI(simParams);
    document.getElementById('vTheta0').textContent = `${simParams.theta0Deg.toFixed(0)}°`;
    document.getElementById('vL').textContent = `${(simParams.L * 100).toFixed(1)} cm`;
    document.getElementById('vW').textContent = `${(simParams.W * 100).toFixed(1)} cm`;
    document.getElementById('vm').textContent = `${Math.round(simParams.m * 1000)} g`;
    document.getElementById('vCI').textContent = effCI.toFixed(3);
    document.getElementById('vMu').textContent = `${simParams.mu.toExponential(2)} Pa·s`;
    document.getElementById('vRho').textContent = `${simParams.rho.toFixed(2)} kg/m³`;
    document.getElementById('vH0').textContent = `${(simParams.h0 * 1000).toFixed(2)} mm`;
    document.getElementById('vTf').textContent = `${(simParams.tauF * 1000).toFixed(1)} mN·m`;
    document.getElementById('vCD').textContent = simParams.CD.toFixed(2);
    document.getElementById('vThetaEnd').textContent = `${simParams.thetaEndDeg.toFixed(1)}°`;
    document.getElementById('vKTheta').textContent = `${Math.round(simParams.kTheta * 1000)} mN·m/rad`;
    document.getElementById('vThetaEq').textContent = `${Math.round(simParams.thetaEqDeg)}°`;
    document.getElementById('vRest').textContent = simParams.restitution > 0 ? `${simParams.restitution.toFixed(2)} (เปิดเด้ง!)` : '0.00 (ไม่เด้ง)';
    document.getElementById('vPorous').textContent = `${Math.round(simParams.porosity * 100)}%`;

    const sigma = simParams.m / (simParams.L * simParams.W);
    const Ip = (simParams.m * simParams.L * simParams.L) / 3;
    const th0 = simParams.theta0Deg * P.DEG2RAD;
    const delta = effCI > 0 ? (16 * sigma * th0) / (3 * effCI * simParams.rho * simParams.L) : Infinity;

    document.getElementById('statSigma').textContent = `${sigma.toFixed(2)} kg/m²`;
    document.getElementById('statAR').textContent = `${(simParams.W / simParams.L).toFixed(2)} (C_I=${effCI.toFixed(2)})`;
    document.getElementById('statDelta').textContent = isFinite(delta) ? delta.toFixed(1) : '∞';
    document.getElementById('statIp').textContent = `${Ip.toExponential(2)} kg·m²`;
  }

  function recomputeSimulation(resetPlayback) {
    const vacuum = P.solveModel(simParams, 'vacuum');
    const inertial = P.solveModel(simParams, 'inertial');
    const viscous = P.solveModel(simParams, 'viscous');
    const full = P.solveModel(simParams, 'full');
    simResults = { vacuum, inertial, viscous, full };

    const fmtT = (r) => r.stuck ? 'Stuck' : (r.reached ? `${r.tEnd.toFixed(3)} s` : `ค้าง ${(r.samples[r.samples.length - 1].theta * P.RAD2DEG).toFixed(1)}°`);
    document.getElementById('sumVacT').textContent = fmtT(vacuum);
    document.getElementById('sumVacW').textContent = `${vacuum.omegaMax.toFixed(2)} rad/s`;
    document.getElementById('sumIneT').textContent = fmtT(inertial);
    document.getElementById('sumIneW').textContent = `${inertial.omegaMax.toFixed(2)} rad/s`;
    document.getElementById('sumVisT').textContent = fmtT(viscous);
    document.getElementById('sumVisW').textContent = `${viscous.omegaMax.toFixed(2)} rad/s`;
    document.getElementById('sumFulT').textContent = fmtT(full) + (full.bounces.length ? ` (${full.bounces.length} เด้ง)` : '');
    document.getElementById('sumFulU').textContent = `${full.uJetMax.toFixed(1)} m/s`;

    // Update Aeroelastic Bending badge
    const bend = P.computeBendingStats(simParams, full.maxDpAll || 20);
    const bEl = document.getElementById('bendStatusBadge');
    if (bEl) {
      if (bend.ratioPct < 0.5) {
        bEl.className = 'mt-2 rounded-xl px-3 py-2 text-[11px] font-medium bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800';
        bEl.textContent = `✅ ปกแข็งสนิท (${bend.mat.name}): แอ่นตัว ≈ ${bend.ratioPct.toFixed(2)}%`;
      } else if (bend.ratioPct < 5) {
        bEl.className = 'mt-2 rounded-xl px-3 py-2 text-[11px] font-medium bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border border-amber-200 dark:border-amber-800';
        bEl.textContent = `⚠️ เริ่มแอ่นตัวเล็กน้อย (${bend.mat.name}): แอ่น ≈ ${bend.ratioPct.toFixed(1)}%`;
      } else {
        bEl.className = 'mt-2 rounded-xl px-3 py-2 text-[11px] font-medium bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-800';
        bEl.textContent = `🌊 ปกอ่อนแอ่นงอชัดเจน (${bend.mat.name}): Aeroelastic bending ≈ ${Math.min(99, bend.ratioPct).toFixed(0)}%`;
      }
    }

    const alertBox = document.getElementById('stuckAlert');
    if (alertBox) alertBox.classList.toggle('hidden', !full.stuck);

    if (resetPlayback) {
      playTime = 0;
      thudPlayed = false;
      playedBounceCount = 0;
      const scrub = document.getElementById('timeScrubber');
      if (scrub) scrub.value = 0;
    }
    drawAnimFrame();
    drawSimChart();
  }

  function drawAnimFrame() {
    const canvas = document.getElementById('animCanvas');
    if (!canvas || !simResults || activeMode !== 'lab' || activeLabTab !== 'sim') return;
    const res = P.drawBookAnimation(canvas, simResults, simParams, playTime, {
      showGhost: document.getElementById('showGhost')?.checked,
      showForces: document.getElementById('showForces')?.checked,
      showFreeFallBall: document.getElementById('showFreeFallBall')?.checked,
    });
    if (!res) return;
    const st = res.st;

    document.getElementById('hudT').textContent = st.t.toFixed(3);
    document.getElementById('hudTheta').textContent = (st.theta * P.RAD2DEG).toFixed(1);
    document.getElementById('hudOmega').textContent = st.omega.toFixed(2);
    document.getElementById('hudU').textContent = st.uJet.toFixed(1);
    document.getElementById('hudAyG').textContent = `${st.ayG.toFixed(2)} g`;
    document.getElementById('hudRe').textContent = st.reStar > 1000 ? st.reStar.toExponential(1) : st.reStar.toFixed(0);

    const badge = document.getElementById('regimeBadge');
    if (st.omega < -0.05) {
      badge.textContent = 'Rebounding (Suction!)';
      badge.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-sky-100 text-sky-800 dark:bg-sky-900/70 dark:text-sky-200';
    } else if (Math.abs(st.omega) < 0.05) {
      badge.textContent = simParams.kTheta > 0 && st.t > 0.1 ? 'Crease Equilibrium' : 'Starting';
      badge.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-purple-100 text-purple-800 dark:bg-purple-900/70 dark:text-purple-200';
    } else if (st.reStar < 10) {
      badge.textContent = 'Viscous (Reynolds)';
      badge.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800 dark:bg-amber-900/70 dark:text-amber-200';
    } else if (st.reStar < 80) {
      badge.textContent = 'Transitional';
      badge.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/70 dark:text-indigo-200';
    } else {
      badge.textContent = 'Inertial (Added Mass)';
      badge.className = 'px-2 py-0.5 rounded-full text-[11px] font-semibold bg-teal-100 text-teal-800 dark:bg-teal-900/70 dark:text-teal-200';
    }

    const E0 = Math.max(simResults.full.E0, 1e-9);
    document.getElementById('barUg').style.width = `${Math.max(0, (st.Ug / E0) * 100).toFixed(2)}%`;
    document.getElementById('barUs').style.width = `${Math.max(0, ((st.Us || 0) / E0) * 100).toFixed(2)}%`;
    document.getElementById('barKc').style.width = `${Math.max(0, (st.Kc / E0) * 100).toFixed(2)}%`;
    document.getElementById('barKa').style.width = `${Math.max(0, (st.Ka / E0) * 100).toFixed(2)}%`;
    document.getElementById('barEj').style.width = `${Math.max(0, (st.Ej / E0) * 100).toFixed(2)}%`;
    document.getElementById('barEd').style.width = `${Math.max(0, (st.Ed / E0) * 100).toFixed(2)}%`;
    document.getElementById('energyResid').textContent = `${st.residPct.toFixed(2)}%`;
  }

  function drawSimChart() {
    const canvas = document.getElementById('simChartCanvas');
    if (!canvas || !simResults || activeMode !== 'lab' || activeLabTab !== 'sim') return;
    const { vacuum, inertial, viscous, full } = simResults;
    const cap = document.getElementById('simChartCaption');

    const cVac = P.isDarkMode() ? '#94a3b8' : '#64748b';
    const cIne = '#0d9488';
    const cVis = '#d97706';
    const cFul = '#be123c';

    if (activeSimTab === 'theta') {
      const tMax = Math.max(0.05, full.tTotal, inertial.tEnd, vacuum.tEnd) * 1.05;
      P.drawAxesAndSeries(canvas, {
        xMin: 0, xMax: tMax, yMin: 0, yMax: Math.ceil(simParams.theta0Deg * 1.06),
        xTicks: P.niceTicks(0, tMax, 6), yTicks: P.niceTicks(0, Math.ceil(simParams.theta0Deg * 1.06), 5),
        fmtX: (v) => v.toFixed(2), fmtY: (v) => `${v}°`,
        xLabel: 'Time t (s)', yLabel: 'Opening Angle θ (deg)',
        lines: [
          { points: vacuum.samples.map(s => [s.t, s.theta * P.RAD2DEG]), color: cVac, dash: [6, 4], width: 2 },
          { points: viscous.samples.map(s => [s.t, s.theta * P.RAD2DEG]), color: cVis, dash: [3, 3], width: 2 },
          { points: inertial.samples.map(s => [s.t, s.theta * P.RAD2DEG]), color: cIne, width: 2.3 },
          { points: full.samples.map(s => [s.t, s.theta * P.RAD2DEG]), color: cFul, width: 2.6 },
        ],
        legend: [
          { label: 'Vacuum Baseline', color: cVac, dash: [6, 4] },
          { label: 'Viscous Only', color: cVis, dash: [3, 3] },
          { label: 'Inertial (Added Mass)', color: cIne },
          { label: 'Combined Full (สปริง/เด้ง)', color: cFul },
        ],
        legendPos: 'bl',
      });
      cap.textContent = 'เส้นทางมุมเปิด θ(t) จากทั้ง 4 โมเดล — เมื่อเปิดค่าเด้ง e > 0 หรือสปริงสัน k_θ จะเห็นการเด้งซ้ำหรือการลอยอ้าค้างบนเส้นสีแดงชัดเจน!';
    } else if (activeSimTab === 'omega') {
      const tMax = Math.max(0.05, full.tTotal, inertial.tEnd, vacuum.tEnd) * 1.05;
      const wMax = Math.max(1, vacuum.omegaMax, inertial.omegaMax, viscous.omegaMax, full.omegaMax) * 1.15;
      const wMin = Math.min(0, ...full.samples.map(s => s.omega)) * 1.18;
      P.drawAxesAndSeries(canvas, {
        zeroLine: wMin < 0,
        xMin: 0, xMax: tMax, yMin: wMin, yMax: wMax,
        xTicks: P.niceTicks(0, tMax, 6), yTicks: P.niceTicks(wMin, wMax, 5),
        fmtX: (v) => v.toFixed(2), fmtY: (v) => v.toFixed(1),
        xLabel: 'Time t (s)', yLabel: 'Angular Speed Ω = −θ̇ (rad/s)',
        lines: [
          { points: vacuum.samples.map(s => [s.t, s.omega]), color: cVac, dash: [6, 4], width: 2 },
          { points: viscous.samples.map(s => [s.t, s.omega]), color: cVis, dash: [3, 3], width: 2 },
          { points: inertial.samples.map(s => [s.t, s.omega]), color: cIne, width: 2.3 },
          { points: full.samples.map(s => [s.t, s.omega]), color: cFul, width: 2.6 },
        ],
        legend: [
          { label: 'Vacuum Baseline', color: cVac, dash: [6, 4] },
          { label: 'Viscous Only', color: cVis, dash: [3, 3] },
          { label: 'Inertial (Added Mass)', color: cIne },
          { label: 'Combined Full', color: cFul },
        ],
      });
      cap.textContent = 'ความเร็วเชิงมุม Ω(t) — ค่าบวกคือกำลังปิด, ค่าติดลบ (ใต้เส้นศูนย์) คือช่วงที่ปก “เด้งกลับขึ้นด้านบน”!';
    } else if (activeSimTab === 'phase') {
      const wMax = Math.max(1, vacuum.omegaMax, inertial.omegaMax, viscous.omegaMax, full.omegaMax) * 1.15;
      const wMin = Math.min(0, ...full.samples.map(s => s.omega)) * 1.18;
      P.drawAxesAndSeries(canvas, {
        zeroLine: wMin < 0,
        xMin: 0, xMax: simParams.theta0Deg * 1.03, yMin: wMin, yMax: wMax,
        xTicks: P.niceTicks(0, simParams.theta0Deg, 6), yTicks: P.niceTicks(wMin, wMax, 5),
        fmtX: (v) => `${v}°`, fmtY: (v) => v.toFixed(1),
        xLabel: 'Opening Angle θ (deg)  [อ่านจากขวา → ซ้าย]', yLabel: 'Angular Speed Ω (rad/s)',
        lines: [
          { points: vacuum.samples.map(s => [s.theta * P.RAD2DEG, s.omega]), color: cVac, dash: [6, 4], width: 2 },
          { points: viscous.samples.map(s => [s.theta * P.RAD2DEG, s.omega]), color: cVis, dash: [3, 3], width: 2 },
          { points: inertial.samples.map(s => [s.theta * P.RAD2DEG, s.omega]), color: cIne, width: 2.3 },
          { points: full.samples.map(s => [s.theta * P.RAD2DEG, s.omega]), color: cFul, width: 2.6 },
        ],
        legend: [
          { label: 'Vacuum', color: cVac, dash: [6, 4] },
          { label: 'Viscous', color: cVis, dash: [3, 3] },
          { label: 'Inertial', color: cIne },
          { label: 'Combined', color: cFul },
        ],
      });
      cap.textContent = 'Phase Portrait Ω(θ) — หากเปิดสปริงหรือการเด้ง เส้นสีแดงจะหมุนวนเป็นก้นหอยเข้าสู่จุดหยุดนิ่ง!';
    } else if (activeSimTab === 'torque') {
      const ptsG = [], ptsI = [], ptsV = [], ptsD = [];
      const lo = -6, hi = 2;
      const clampLog = (v) => Math.max(lo, Math.min(hi, Math.log10(Math.max(1e-7, Math.abs(v)))));
      full.samples.forEach(s => {
        const deg = s.theta * P.RAD2DEG;
        ptsG.push([deg, clampLog(s.tg)]);
        if (Math.abs(s.ti) > 1e-7) ptsI.push([deg, clampLog(s.ti)]);
        if (Math.abs(s.tv) > 1e-7) ptsV.push([deg, clampLog(s.tv)]);
        if (Math.abs(s.td) > 1e-7) ptsD.push([deg, clampLog(s.td)]);
      });
      P.drawAxesAndSeries(canvas, {
        xMin: 0, xMax: simParams.theta0Deg * 1.03, yMin: lo, yMax: hi,
        xTicks: P.niceTicks(0, simParams.theta0Deg, 6), yTicks: [-6, -5, -4, -3, -2, -1, 0, 1, 2],
        fmtX: (v) => `${v}°`, fmtY: (v) => `1e${v}`,
        xLabel: 'Opening Angle θ (deg)', yLabel: 'Torque Magnitude |τ| (N·m, log₁₀)',
        lines: [
          { points: ptsG, color: cVac, dash: [5, 4], width: 2 },
          { points: ptsD, color: '#4f46e5', dash: [2, 3], width: 1.9 },
          { points: ptsV, color: cVis, width: 2.2 },
          { points: ptsI, color: cIne, width: 2.6 },
        ],
        legend: [
          { label: '|τ_gravity|', color: cVac, dash: [5, 4] },
          { label: '|τ_drag|', color: '#4f46e5', dash: [2, 3] },
          { label: '|τ_viscous| (Reynolds)', color: cVis },
          { label: '|τ_inertia| (Added Mass)', color: cIne },
        ],
        legendPos: 'bl',
      });
      cap.textContent = 'ขนาดแรงบิดในสเกลลอการิทึม: เทียบให้เห็นว่าที่มุมไหนแรงเฉื่อยอากาศหรือแรงหนืดตัดแซงแรงโน้มถ่วง';
    } else if (activeSimTab === 'jet') {
      const uMax = Math.max(5, full.uJetMax, inertial.uJetMax) * 1.12;
      P.drawAxesAndSeries(canvas, {
        xMin: 0, xMax: simParams.theta0Deg * 1.03, yMin: 0, yMax: uMax,
        xTicks: P.niceTicks(0, simParams.theta0Deg, 6), yTicks: P.niceTicks(0, uMax, 5),
        fmtX: (v) => `${v}°`, fmtY: (v) => v.toFixed(1),
        xLabel: 'Opening Angle θ (deg)', yLabel: 'Exit Jet Speed u(L) (m/s)',
        lines: [
          { points: inertial.samples.map(s => [s.theta * P.RAD2DEG, s.uJet]), color: cIne, dash: [5, 3], width: 2.2 },
          { points: full.samples.map(s => [s.theta * P.RAD2DEG, s.uJet]), color: cFul, width: 2.6 },
        ],
        legend: [
          { label: 'Inertial Only', color: cIne, dash: [5, 3] },
          { label: 'Combined Full', color: cFul },
        ],
      });
      cap.textContent = 'ความเร็วลำลมพุ่งออกจากปากหนังสือ u(L) = LΩ/(2θ) (เช็กเงื่อนไขไม่อัดตัว Ma < 0.3 คือ < 103 m/s)';
    } else if (activeSimTab === 'recoil') {
      const tMax = Math.max(0.05, full.tTotal) * 1.05;
      const ptsJet = full.samples.map(s => [s.t, (s.fJet || 0) * 1000]);
      const ptsFx = full.samples.map(s => [s.t, (s.fxHinge || 0) * 1000]);
      const allY = [...ptsJet.map(p => p[1]), ...ptsFx.map(p => p[1])];
      const yMin = Math.min(-20, ...allY) * 1.15;
      const yMax = Math.max(50, ...allY) * 1.15;
      P.drawAxesAndSeries(canvas, {
        zeroLine: true,
        xMin: 0, xMax: tMax, yMin, yMax,
        xTicks: P.niceTicks(0, tMax, 6), yTicks: P.niceTicks(yMin, yMax, 5),
        fmtX: (v) => v.toFixed(2), fmtY: (v) => v.toFixed(0),
        xLabel: 'Time t (s)', yLabel: 'Horizontal Force (mN)',
        lines: [
          { points: ptsFx, color: '#6366f1', dash: [5, 3], width: 2.1 },
          { points: ptsJet, color: '#ec4899', width: 2.6 },
        ],
        legend: [
          { label: 'Hinge Reaction F_x (Madsen 1977)', color: '#6366f1', dash: [5, 3] },
          { label: 'Air Jet Thrust F_jet (Pantaleone EJP)', color: '#ec4899' },
        ],
      });
      cap.textContent = 'แรงดีดไอพ่น F_jet (สีชมพู: ผลักหนังสือถอยหลังสุทธิ!) เทียบกับแรงปฏิกิริยาแนวนอนที่สัน F_x (เส้นประสีม่วงที่เปลี่ยนทิศจากบวกเป็นลบกลางอากาศ)';
    } else if (activeSimTab === 'pantaleone') {
      const sigma = simParams.m / (simParams.L * simParams.W);
      const th0 = simParams.theta0Deg * P.DEG2RAD;
      const CIeff = Math.max(P.getEffectiveCI(simParams), 0.05);
      const delta = (16 * sigma * th0) / (3 * CIeff * simParams.rho * simParams.L);
      const tc = Math.sqrt((simParams.rho * simParams.L * simParams.L) / (8 * CIeff * sigma * P.G));
      const tauMax = 6.0;
      const exactPts = [];
      for (let i = 0; i <= 150; i++) {
        const tau = (i / 150) * tauMax;
        const c = Math.cosh(tau / Math.SQRT2);
        exactPts.push([tau, 1 / (c * c)]);
      }
      const numPts = inertial.samples.filter(s => s.t / tc <= tauMax).map(s => [s.t / tc, s.theta / th0]);
      P.drawAxesAndSeries(canvas, {
        xMin: 0, xMax: tauMax, yMin: 0, yMax: 1.04,
        xTicks: [0, 1, 2, 3, 4, 5, 6], yTicks: [0, 0.2, 0.4, 0.6, 0.8, 1.0],
        fmtX: (v) => v.toFixed(0), fmtY: (v) => v.toFixed(1),
        xLabel: 'Dimensionless Time τ = t / t_c', yLabel: 'Normalized Angle x = θ / θ₀',
        lines: [
          { points: exactPts, color: cIne, dash: [6, 4], width: 2.3 },
          { points: numPts, color: cFul, width: 2.6 },
        ],
        legend: [
          { label: 'Exact δ = 0: sech²(τ/√2)', color: cIne, dash: [6, 4] },
          { label: `Inertial Model (δ = ${delta.toFixed(1)})`, color: cFul },
        ],
      });
      cap.textContent = 'เทียบผลเฉลยแม่นตรงไร้มิติของ Pantaleone (2024) เมื่อ δ = 0 กับพารามิเตอร์ δ ปัจจุบัน — ลองลดมวล m เหลือ 4–6 g!';
    } else if (activeSimTab === 'regime') {
      // Interactive Log-Log Regime Map: x = log10(Re*_peak), y = log10(delta)
      const calcPoint = (pr, label) => {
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
      const refPts = [
        calcPoint(P.PRESETS.paper, 'กระดาษ A4 (6g)'),
        calcPoint(P.PRESETS.folder, 'แฟ้มแข็ง (40g)'),
        calcPoint(P.PRESETS.textbook, 'Textbook (150g)'),
        calcPoint(P.PRESETS.viscous, 'กลีเซอรีน'),
      ];
      const curPt = calcPoint(simParams, '★ ชุดปัจจุบัน');
      const dark = P.isDarkMode();
      P.drawAxesAndSeries(canvas, {
        xMin: -2, xMax: 5, yMin: -0.5, yMax: 3.5,
        xTicks: [-2, -1, 0, 1, 2, 3, 4, 5], yTicks: [0, 1, 2, 3],
        fmtX: (v) => `10^${v}`, fmtY: (v) => `10^${v}`,
        xLabel: 'Peak Film Reynolds Number Re* (log₁₀)', yLabel: 'Pantaleone Parameter δ = I_p / J(θ₀) (log₁₀)',
        regions: [
          { x0: -2, x1: 1, y0: -0.5, y1: 3.5, fill: dark ? 'rgba(217,119,6,0.16)' : 'rgba(251,191,36,0.18)', label: 'Viscous (Reynolds)' },
          { x0: 1, x1: 5, y0: -0.5, y1: 1.7, fill: dark ? 'rgba(13,148,136,0.16)' : 'rgba(20,184,166,0.16)', label: 'Inertial Air-Cushion (sech²)' },
          { x0: 1, x1: 5, y0: 1.7, y1: 3.5, fill: dark ? 'rgba(99,102,241,0.14)' : 'rgba(129,140,248,0.13)', label: 'Gravity-Dominated (Braking at End)' },
        ],
        lines: [
          { points: [[1, -0.5], [1, 3.5]], color: '#d97706', dash: [5, 4], width: 1.8 },
          { points: [[1, 1.7], [5, 1.7]], color: '#0d9488', dash: [5, 4], width: 1.8 },
        ],
        scatters: [
          { points: refPts, color: '#475569', r: 4.5 },
          { points: [curPt], color: '#e11d48', r: 6.5 },
        ],
      });
      cap.textContent = 'แผนที่ระบอบฟิสิกส์ (Regime Map: δ vs Re*) — จุดสีแดงใหญ่คือระบบที่กำลังจำลองอยู่ตอนนี้ เทียบกับกรณีอ้างอิงทั้ง 4 แบบ!';
    }
  }

  function playImpactThud(strength) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const vol = Math.min(0.32, Math.max(0.05, 0.28 * (strength || 1)));
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(115 + 30 * (1 - (strength || 1)), now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.19);
    } catch (_) {}
  }

  function animLoop(ts) {
    if (isPlaying && simResults && !simResults.full.stuck) {
      if (lastFrameTs === null) lastFrameTs = ts;
      const dtWall = Math.min(0.05, (ts - lastFrameTs) / 1000);
      lastFrameTs = ts;
      const speed = parseFloat(document.getElementById('speedSelect')?.value) || 0.1;
      const maxT = simResults.full.samples[simResults.full.samples.length - 1].t;
      playTime += dtWall * speed;

      // Trigger thud audio at each bounce!
      const bArr = simResults.full.bounces || [];
      while (playedBounceCount < bArr.length && playTime >= bArr[playedBounceCount].t) {
        const ratio = bArr[playedBounceCount].omegaBefore / Math.max(simResults.full.omegaMax, 1);
        playImpactThud(Math.max(0.25, ratio));
        playedBounceCount++;
      }

      if (playTime >= maxT) {
        playTime = maxT;
        isPlaying = false;
        const pTxt = document.getElementById('playBtnText');
        if (pTxt) pTxt.textContent = '▶ เล่นซ้ำ';
        if (!thudPlayed && bArr.length === 0 && simResults.full.reached) {
          playImpactThud(1);
          thudPlayed = true;
        }
      }
      const scrub = document.getElementById('timeScrubber');
      if (scrub) scrub.value = Math.round((playTime / Math.max(maxT, 1e-6)) * 1000);
      drawAnimFrame();
    }
    requestAnimationFrame(animLoop);
  }

  App.applyParamsToSim = function (partial) {
    simParams = { ...simParams, ...partial };
    syncInputsFromParams();
    recomputeSimulation(true);
    setMode('lab', false);
    setLabTab('sim', true);
    isPlaying = true;
    lastFrameTs = null;
    playedBounceCount = 0;
    document.getElementById('playBtnText').textContent = '⏸ พัก';
    showToast('ส่งค่าที่วัดได้จริงเข้าห้องจำลอง RK4 แล้ว! ▶');
  };

  function selectSimChartTab(chartKey) {
    activeSimTab = chartKey;
    document.querySelectorAll('.sim-tab-btn').forEach(b => {
      const act = b.dataset.chart === chartKey;
      b.className = act
        ? 'sim-tab-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-700 text-white transition'
        : 'sim-tab-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 transition';
    });
    drawSimChart();
  }

  function initSimulationBindings() {
    inp = {
      theta0: document.getElementById('pTheta0'),
      L: document.getElementById('pL'),
      W: document.getElementById('pW'),
      m: document.getElementById('pm'),
      ciMode: document.getElementById('pCiMode'),
      CI: document.getElementById('pCI'),
      muLog: document.getElementById('pMuLog'),
      rho: document.getElementById('pRho'),
      h0: document.getElementById('pH0'),
      tauF: document.getElementById('pTf'),
      CD: document.getElementById('pCD'),
      thetaEnd: document.getElementById('pThetaEnd'),
      kTheta: document.getElementById('pKTheta'),
      thetaEq: document.getElementById('pThetaEq'),
      rest: document.getElementById('pRest'),
      porous: document.getElementById('pPorous'),
      material: document.getElementById('pMaterial'),
    };

    Object.values(inp).forEach(el => {
      if (el) el.addEventListener('input', () => {
        readParamsFromInputs();
        recomputeSimulation(true);
      });
    });

    const mBar = document.getElementById('guidedMissionsBar');
    const mNote = document.getElementById('missionHintBanner');
    if (mBar) {
      mBar.innerHTML = GUIDED_MISSIONS.map(m => `
        <button type="button" data-mid="${m.id}" class="mission-btn px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-teal-300 dark:border-teal-700 bg-teal-50/70 dark:bg-teal-950/50 text-teal-900 dark:text-teal-200 hover:bg-teal-100 dark:hover:bg-teal-900/60 transition">
          🎯 ${m.label}
        </button>
      `).join('');
      mBar.querySelectorAll('.mission-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const m = GUIDED_MISSIONS.find(x => x.id === btn.dataset.mid);
          if (!m) return;
          simParams = { ...P.PRESETS[m.preset] };
          syncInputsFromParams();
          const ballCb = document.getElementById('showFreeFallBall');
          const forceCb = document.getElementById('showForces');
          if (ballCb) ballCb.checked = !!m.forceBall;
          if (forceCb) forceCb.checked = !!m.forces;
          selectSimChartTab(m.chart);
          recomputeSimulation(true);
          isPlaying = true;
          lastFrameTs = null;
          thudPlayed = false;
          playedBounceCount = 0;
          document.getElementById('playBtnText').textContent = '⏸ พัก';
          if (mNote) {
            mNote.classList.remove('hidden');
            mNote.innerHTML = `<strong>🎯 ภารกิจ ${m.label}:</strong> ${m.note}`;
          }
        });
      });
    }

    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.preset;
        if (!P.PRESETS[key]) return;
        simParams = { ...P.PRESETS[key] };
        syncInputsFromParams();
        recomputeSimulation(true);
        isPlaying = true;
        lastFrameTs = null;
        thudPlayed = false;
        playedBounceCount = 0;
        document.getElementById('playBtnText').textContent = '⏸ พัก';
        showToast(`โหลดพรีเซต: ${btn.textContent.trim()}`);
      });
    });

    document.getElementById('resetParamsBtn')?.addEventListener('click', () => {
      simParams = { ...P.DEFAULT_PARAMS };
      syncInputsFromParams();
      recomputeSimulation(true);
    });

    document.getElementById('soundToggle')?.addEventListener('click', (e) => {
      soundEnabled = !soundEnabled;
      e.currentTarget.textContent = soundEnabled ? '🔊 เสียง' : '🔇 เสียง';
      if (soundEnabled) {
        try { if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) {}
        showToast('เปิดเสียงกระทบและเสียงเด้งสังเคราะห์แล้ว');
      }
    });

    document.getElementById('playBtn')?.addEventListener('click', () => {
      if (!simResults || simResults.full.stuck) return;
      const maxT = simResults.full.samples[simResults.full.samples.length - 1].t;
      if (playTime >= maxT - 1e-4) { playTime = 0; thudPlayed = false; playedBounceCount = 0; }
      isPlaying = !isPlaying;
      lastFrameTs = null;
      document.getElementById('playBtnText').textContent = isPlaying ? '⏸ พัก' : '▶ เล่น';
    });

    document.getElementById('replayBtn')?.addEventListener('click', () => {
      playTime = 0;
      thudPlayed = false;
      playedBounceCount = 0;
      isPlaying = true;
      lastFrameTs = null;
      document.getElementById('playBtnText').textContent = '⏸ พัก';
      drawAnimFrame();
    });

    document.getElementById('timeScrubber')?.addEventListener('input', (e) => {
      if (!simResults) return;
      isPlaying = false;
      document.getElementById('playBtnText').textContent = '▶ เล่น';
      const maxT = Math.max(simResults.full.samples[simResults.full.samples.length - 1].t, 1e-4);
      playTime = (parseFloat(e.target.value) / 1000) * maxT;
      drawAnimFrame();
    });

    ['showGhost', 'showForces', 'showFreeFallBall'].forEach(id => {
      document.getElementById(id)?.addEventListener('change', drawAnimFrame);
    });

    document.querySelectorAll('.sim-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => selectSimChartTab(btn.dataset.chart));
    });

    document.getElementById('exportSimCsvBtn')?.addEventListener('click', () => {
      if (!simResults) return;
      const header = 't_s,theta_deg,omega_rad_s,ay_over_g,uJet_m_s,fJet_mN,fxHinge_mN,reStar,tau_g_Nm,tau_inertia_Nm,tau_viscous_Nm,tau_drag_Nm,energy_resid_pct\n';
      const rows = simResults.full.samples.map(s =>
        [s.t.toFixed(5), (s.theta * P.RAD2DEG).toFixed(3), s.omega.toFixed(4), s.ayG.toFixed(3), s.uJet.toFixed(3), ((s.fJet || 0) * 1000).toFixed(2), ((s.fxHinge || 0) * 1000).toFixed(2), s.reStar.toFixed(1), s.tg.toExponential(3), s.ti.toExponential(3), s.tv.toExponential(3), s.td.toExponential(3), s.residPct.toFixed(4)].join(',')
      ).join('\n');
      downloadFile('falling_book_simulation.csv', header + rows, 'text/csv;charset=utf-8;');
    });

    document.getElementById('exportSimPngBtn')?.addEventListener('click', () => {
      try {
        const a = document.createElement('a');
        a.href = document.getElementById('simChartCanvas').toDataURL('image/png');
        a.download = `falling_book_${activeSimTab}.png`;
        a.click();
        showToast('บันทึกรูปกราฟ PNG เรียบร้อย ✓');
      } catch (_) {}
    });
  }

  // ---------- BOOTSTRAP ----------
  window.addEventListener('load', () => {
    try {
      if (localStorage.getItem('iypt_theme') === 'dark') document.documentElement.classList.add('dark');
    } catch (_) {}

    document.getElementById('themeToggle')?.addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      try { localStorage.setItem('iypt_theme', P.isDarkMode() ? 'dark' : 'light'); } catch (_) {}
      drawAnimFrame();
      drawSimChart();
      if (activeLabTab === 'mock') App.LabNotebook.drawMockCharts();
      if (activeLabTab === 'notebook' && App.LabNotebook.redrawStudentPlots) App.LabNotebook.redrawStudentPlots();
      if (activeMode === 'slides' && App.SlidesMode) App.SlidesMode.redrawCurrentSlide();
    });

    // Register all 12 Learn Mode chapters
    App.registerChaptersPart1();
    App.registerChaptersPart2();
    App.registerChaptersPart3();

    App.Glossary.initGlossaryUI();

    document.getElementById('modeBtnLearn')?.addEventListener('click', () => setMode('learn', true));
    document.getElementById('modeBtnLab')?.addEventListener('click', () => setMode('lab', true));
    document.getElementById('modeBtnSlides')?.addEventListener('click', () => setMode('slides', true));
    document.getElementById('heroSwitchLearn')?.addEventListener('click', () => setMode('learn', true));
    document.getElementById('heroSwitchLab')?.addEventListener('click', () => setMode('lab', true));
    document.getElementById('heroSwitchSlides')?.addEventListener('click', () => setMode('slides', true));
    document.getElementById('headerDictBtn')?.addEventListener('click', () => {
      document.getElementById('glossaryFab')?.click();
    });

    // How-To-Use Modal Controls & Quick-Jump Buttons
    const howToModal = document.getElementById('howToModal');
    const openHowTo = () => {
      if (!howToModal) return;
      howToModal.classList.remove('hidden');
      renderMathIn(howToModal);
    };
    const closeHowTo = () => howToModal?.classList.add('hidden');
    document.getElementById('headerHowToBtn')?.addEventListener('click', openHowTo);
    document.getElementById('heroHowToBtn')?.addEventListener('click', openHowTo);
    document.getElementById('closeHowToBtn')?.addEventListener('click', closeHowTo);
    document.getElementById('closeHowToFooterBtn')?.addEventListener('click', closeHowTo);
    howToModal?.addEventListener('click', (e) => {
      if (e.target === howToModal) closeHowTo();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && howToModal && !howToModal.classList.contains('hidden')) closeHowTo();
    });
    howToModal?.querySelectorAll('.howto-jump-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [targetMode, targetSub] = (btn.dataset.howtoJump || '').split(':');
        closeHowTo();
        if (targetMode === 'learn') {
          setMode('learn', true);
          if (targetSub) openLearnChapter(targetSub, true);
        } else if (targetMode === 'lab') {
          setMode('lab', true);
          if (targetSub) setLabTab(targetSub, false);
        } else if (targetMode === 'slides') {
          setMode('slides', true);
          if (targetSub !== undefined && App.SlidesMode) {
            App.SlidesMode.goToSlide(parseInt(targetSub, 10) || 0);
          }
        }
      });
    });

    document.querySelectorAll('.lab-subtab-btn').forEach(btn => {
      btn.addEventListener('click', () => setLabTab(btn.dataset.labtab, false));
    });

    initSimulationBindings();
    syncInputsFromParams();
    recomputeSimulation(true);
    App.LabNotebook.initMockBindings();

    openLearnChapter('ch0', false);
    setMode('learn', false);
    renderMathIn(document.body);

    window.addEventListener('resize', () => {
      clearTimeout(window._iyptResizeT);
      window._iyptResizeT = setTimeout(() => {
        if (activeMode === 'lab') {
          if (activeLabTab === 'sim') { drawAnimFrame(); drawSimChart(); }
          else if (activeLabTab === 'mock') App.LabNotebook.drawMockCharts();
          else if (activeLabTab === 'notebook' && App.LabNotebook.redrawStudentPlots) App.LabNotebook.redrawStudentPlots();
        } else if (activeMode === 'slides' && App.SlidesMode) {
          App.SlidesMode.redrawCurrentSlide();
        }
      }, 90);
    });

    requestAnimationFrame(animLoop);
  });
})();

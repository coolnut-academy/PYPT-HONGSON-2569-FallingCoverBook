/* ==========================================================================
   js/learn-chapters-2.js
   Learn Mode Chapters 4 to 7 (Fluid Mechanics, 2D Aspect Ratio, Regime Map,
   Real Book Mechanics [Crease Spring, Aeroelastic Bending, Porous Base],
   Impact/Bounce, Acoustics, Vortex Shedding & Jet Propulsion)
   ========================================================================== */
(function () {
  'use strict';
  window.FallingBookApp = window.FallingBookApp || {};
  window.FallingBookApp.LearnChapters = window.FallingBookApp.LearnChapters || [];

  function getHelpers() {
    const G = window.FallingBookApp.Glossary;
    return {
      c: (id, inline) => G.chip(id, inline),
      eq: (opts) => G.buildEquationCard(opts),
    };
  }

  function registerChaptersPart2() {
    const { c, eq } = getHelpers();

    // ==================== CHAPTER 4 ====================
    window.FallingBookApp.LearnChapters.push({
      id: 'ch4',
      num: 4,
      badge: 'กลไกของไหล',
      badgeColor: 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200',
      shortTitle: 'เบาะอากาศ 1D & ทฤษฎี 2D W/L',
      title: 'บทที่ 4: หัวใจของโจทย์ — เบาะอากาศ ลมพุ่ง (Pantaleone) & ทฤษฎี 2D Aspect Ratio',
      subtitle: 'เข้าใจทั้งโมเดล 1D ปิดขอบข้าง และสูตรอนุกรมฟูเรียร์–เบสเซล 2 มิติสำหรับคำนวณ C_I(W/L) โดยไม่ต้องแอบ Curve Fit!',
      renderHtml: () => `
        <div class="space-y-6">
          <div class="rounded-2xl border-2 border-teal-300 dark:border-teal-700 bg-teal-50/70 dark:bg-teal-950/35 p-5 text-sm text-teal-950 dark:text-teal-100 leading-relaxed">
            <div class="font-extrabold text-base mb-1">💥 ทำลายความเข้าใจผิดอันดับ 1: “อากาศเบรกปกเพราะอากาศหนืด?” — ไม่ใช่ครับ!</div>
            <p>
              เวลาเราโบกกระดาษแล้วรู้สึกต้านมือ ไม่ได้แปลว่าอากาศเหนียวเหมือนน้ำผึ้งนะครับ แต่เพราะ <strong>อากาศมีมวล!</strong> อากาศ 1 ลูกบาศก์เมตรหนักถึง ${c('rho', true)} $\\approx 1.20\\text{ kg}$ (หนักเท่าขวดน้ำ 1.2 ลิตร!) พอปกหนังสือตกลงมา อากาศที่ติดอยู่ข้างใต้จะ <strong>ถูกไล่ให้วิ่งหนีออกจากปากหนังสือ</strong> — การจะเร่งมวลอากาศให้พุ่งเร็ว ๆ ได้ ปกต้องสร้างความดันสูง ${c('delta_upper', true)} ดันอากาศออกไป และตามกฎข้อ 3 ของนิวตัน <em>อากาศก็ดันปกกลับขึ้นมาเบรกปกไว้!</em>
            </p>
          </div>

          <!-- Wedge Schematic -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
            <div class="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div class="md:col-span-6">
                <svg viewBox="0 0 380 215" class="w-full h-auto rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700" role="img" aria-label="แผนภาพลิ่มอากาศ แรง และลำลมพุ่งออก">
                  <rect x="40" y="168" width="275" height="22" rx="3" class="fill-slate-200 dark:fill-slate-700 stroke-slate-400"/>
                  <text x="175" y="183" text-anchor="middle" class="fill-slate-600 dark:fill-slate-300 text-[9px] font-semibold">ฐานหนังสือ / โต๊ะ (ขอบเปิด r = L ความดันเท่าบรรยากาศ)</text>
                  <polygon points="62,168 258,168 188,42" fill="rgba(13, 148, 136, 0.16)" />
                  <path d="M62,168 L188,42" class="stroke-indigo-900 dark:stroke-indigo-300" stroke-width="6" stroke-linecap="round"/>
                  <circle cx="62" cy="168" r="6" class="fill-indigo-800 dark:fill-indigo-400 stroke-white" stroke-width="2"/>
                  <text x="54" y="156" text-anchor="end" class="fill-slate-700 dark:text-slate-300 text-[10px] font-bold">สัน (r = 0)</text>
                  <path d="M112,168 A50,50 0 0,0 97,133" fill="none" stroke="#4f46e5" stroke-width="1.8"/>
                  <text x="118" y="148" class="fill-indigo-700 dark:fill-indigo-300 text-[12px] font-bold">θ(t)</text>
                  <circle cx="125" cy="105" r="3.5" fill="#0f172a"/>
                  <line x1="125" y1="105" x2="125" y2="152" stroke="#0f172a" class="dark:stroke-slate-100" stroke-width="2.2"/>
                  <polygon points="125,158 121,149 129,149" fill="#0f172a" class="dark:fill-slate-100"/>
                  <text x="118" y="128" text-anchor="end" class="fill-slate-900 dark:fill-slate-100 text-[10px] font-bold">mg</text>
                  <line x1="100" y1="158" x2="94" y2="146" stroke="#d97706" stroke-width="1.8"/>
                  <polygon points="92,141 92,148 98,145" fill="#d97706"/>
                  <line x1="145" y1="158" x2="136" y2="134" stroke="#d97706" stroke-width="2"/>
                  <polygon points="134,129 133,137 140,134" fill="#d97706"/>
                  <line x1="185" y1="158" x2="177" y2="140" stroke="#d97706" stroke-width="1.6"/>
                  <polygon points="175,135 174,142 181,139" fill="#d97706"/>
                  <text x="148" y="162" text-anchor="middle" class="fill-amber-700 dark:fill-amber-300 text-[9.5px] font-bold">เบาะความดัน Δp(r) &gt; 0</text>
                  <line x1="210" y1="155" x2="296" y2="155" stroke="#0d9488" stroke-width="2.6"/>
                  <polygon points="304,155 294,150 294,160" fill="#0d9488"/>
                  <text x="275" y="138" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300 text-[10px] font-bold">ลมพุ่ง u(L) = LΩ/(2θ)</text>
                  <text x="115" y="72" transform="rotate(-45 115 72)" class="fill-indigo-900 dark:fill-indigo-200 text-[10px] font-bold">ความยาวปก L</text>
                </svg>
              </div>
              <div class="md:col-span-6 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <h3 class="text-base font-bold text-slate-900 dark:text-white">3 ขั้นตอนเข้าใจกลไก Pantaleone (2024)</h3>
                <ol class="list-decimal pl-5 space-y-2">
                  <li><strong>ขั้นที่ 1 (สายยางฉีดน้ำ):</strong> ช่องอากาศใต้ปกเป็นรูปลิ่ม ปริมาตรลดเท่าไร ลมต้องไหลออกเท่านั้น ยิ่งมุม ${c('theta', false)} แคบ ลมยิ่งพุ่งเร็วขึ้นแบบ $1/\\theta$!</li>
                  <li><strong>ขั้นที่ 2 (ความดันดันลม):</strong> การเร่งลมให้พุ่งต้องใช้ความดันเกิน ${c('delta_upper', false)} (สูงสุดที่สัน $r=0$, เป็นศูนย์ที่ปากเปิด $r=L$)</li>
                  <li><strong>ขั้นที่ 3 (ความเฉื่อยเสมือน ${c('J_theta', false)}):</strong> อินทิเกรตแรงดันกลับขึ้นบนปก จะได้แรงบิดเบรกที่พุ่งแรงขึ้นมหาศาลเมื่อ $\\theta$ เล็กลง!</li>
                </ol>
              </div>
            </div>
          </div>

          <!-- Step 1: Continuity & Euler -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
            <h3 class="text-base font-bold text-slate-900 dark:text-white">4.1 กฎอนุรักษ์มวล (Continuity) &amp; สมการออยเลอร์ (1D ปิดขอบข้าง)</h3>
            ${eq({
              title: 'สูตรความเร็วลมปากช่องและแรงบิดความเฉื่อยอากาศ (Pantaleone, AJP 2024)',
              latex: 'u(L) = \\frac{L\\Omega}{2\\theta}, \\qquad \\tau_{\\text{inertia}} = J(\\theta)\\left(\\dot{\\Omega} + \\frac{3\\Omega^2}{2\\theta}\\right), \\qquad J(\\theta) = \\frac{C_I \\rho_a W L^4}{16\\theta}',
              thaiReading: 'ยู ที่แอล เท่ากับ แอล โอเมกา ส่วน สองธีตา; ทาว-อินเนอร์เชีย เท่ากับ เจ-ออฟ-ธีตา คูณ วงเล็บ โอเมกาดอต บวก สามโอเมกากำลังสอง ส่วน สองธีตา — โดย เจ-ออฟ-ธีตา เท่ากับ ซี-ไอ โร-เอ ดับเบิลยู แอลกำลังสี่ ส่วน สิบหกธีตา',
              breakdown: [
                { symId: 'u_jet', role: 'u(L) ความเร็วลมปากช่อง', detail: 'ปกยาว 21 cm ที่ Ω = 8 rad/s และ θ = 2° → ลมพุ่งเร็ว 24 m/s (86 กม./ชม.!)' },
                { symId: 'J_theta', role: 'J(θ) ความเฉื่อยเสมือนอากาศ', detail: 'ดูที่ L⁴! ถ้าปกยาวขึ้น 2 เท่า อากาศต้านหนักขึ้นถึง 2⁴ = 16 เท่า!' },
              ],
            })}
            ${eq({
              title: 'พารามิเตอร์ไร้มิติ δ และผลเฉลยแม่นตรงเมื่อปกเบามาก (δ → 0)',
              latex: '\\delta = \\frac{I_p}{J(\\theta_0)} = \\frac{16\\sigma\\theta_0}{3 C_I \\rho_a L}, \\qquad x(\\tau) = \\mathrm{sech}^2\\!\\left(\\frac{\\tau}{\\sqrt{2}}\\right), \\qquad u_{\\max} = 2\\sqrt{\\frac{\\sigma g}{C_I \\rho_a}}',
              thaiReading: 'เดลตา เท่ากับ สิบหก ซิกมา ธีตาศูนย์ ส่วน สาม ซี-ไอ โร-เอ แอล; เมื่อเดลตาเข้าใกล้ศูนย์ มุมไร้มิติ เอกซ์-ออฟ-ทาว เท่ากับ เซค-ไฮเปอร์โบลิก กำลังสอง ของ ทาว ส่วน รูทสอง; ความเร็วลมสูงสุด ยู-แม็กซ์ เท่ากับ สอง สแควร์รูท ซิกมา จี ส่วน ซี-ไอ โร-เอ',
              breakdown: [
                { symId: 'delta_lower', role: 'δ ตัวชี้ชะตาของหนังสือ', detail: 'หนังสือเรียนปกแข็ง δ ≈ 125 (ปกชนะตอนต้น) | กระดาษ A4 δ ≈ 3 (อากาศคุมเกมตั้งแต่ต้น!)' },
                { symId: 'sech2', role: 'ไม่ปิดถึง 0 ในเวลาจำกัด!', detail: 'ความดันพลวัต ½ ρ u² = 2σg พยุงปกไว้พอดีจนลอยอืดตามกราฟ sech²' },
              ],
            })}
          </div>

          <!-- NEW 4.2: First-Principles 2D Aspect Ratio C_I(W/L) -->
          <div class="rounded-2xl border-2 border-indigo-300 dark:border-indigo-700 bg-gradient-to-br from-indigo-50/70 to-white dark:from-indigo-950/40 dark:to-slate-900 p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-indigo-700 text-white text-[11px] font-bold">ทีเด็ดระดับเหรียญทอง!</span>
              <h3 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">📐 4.2 ทฤษฎี 2 มิติ (Aspect Ratio ${c('AR', false)}): คำนวณ ${c('CI', false)} จากเรขาคณิตโดยไม่แอบ Curve Fit!</h3>
            </div>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              หนังสือจริงไม่ได้ปิดผนังข้าง แต่ <strong>เปิดโล่ง 3 ด้าน</strong> (ปากหน้า $x=L$ และขอบซ้าย-ขวา $y = \\pm W/2$) ปิดเฉพาะแนวสัน $x=0$! ถ้าเราแค่เดาตัวเลข $C_I = 0.45$ ใส่ลงไป ฝ่าย Opponent จะทักทันทีว่า “แอบปรับค่าให้ตรงกราฟหรือเปล่า?”
            </p>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              วิธีแก้ระดับแชมป์ (อ้างอิงแนวทาง 2D Squeeze-Film ของ <strong>Bao &amp; Yang 2007</strong>, <strong>Langlois 1962</strong> และ <strong>Kuzma 1968</strong>) คือแก้สมการความต่อเนื่อง 2 มิติ $\\nabla \\cdot (x \\nabla \\Phi) = -x$ บนแผ่นสี่เหลี่ยม $L \\times W$ ด้วยอนุกรมฟูเรียร์–เบสเซล (${c('bessel', false)}) ซึ่งได้สูตรคำนวณ $C_I$ จากสัดส่วน <strong>$\\mathrm{AR} = W/L$ ล้วน ๆ</strong>:
            </p>
            ${eq({
              title: 'สูตรคำนวณ C_I(W/L) จากหลักการแรก (First-Principles 2D Fourier–Bessel)',
              latex: 'C_I^{\\text{2D}}\\!\\left(\\frac{W}{L}\\right) = \\sum_{n=0}^{\\infty} \\frac{128}{(2n+1)^2\\pi^2\\lambda_n^2}\\left(\\frac{1}{2} - \\frac{I_1(\\lambda_n)}{\\lambda_n I_0(\\lambda_n)}\\right), \\qquad \\lambda_n = \\frac{(2n+1)\\pi}{W/L}',
              thaiReading: 'ซี-ไอ สองมิติ ของ ดับเบิลยูส่วนแอล เท่ากับ ผลบวกตั้งแต่เอ็นเท่ากับศูนย์ถึงอนันต์ ของ ร้อยยี่สิบแปด ส่วน สองเอ็นบวกหนึ่งกำลังสอง พายกำลังสอง แลมบ์ดาเอ็นกำลังสอง คูณ วงเล็บ เศษหนึ่งส่วนสอง ลบ ไอหนึ่งแลมบ์ดาเอ็น หารด้วย แลมบ์ดาเอ็น ไอศูนย์แลมบ์ดาเอ็น',
              breakdown: [
                { symId: 'AR', role: 'W/L → ∞ (หนังสือทรงกว้างมาก)', detail: 'ลมรั่วออกด้านข้างน้อยมาก สูตรนี้ลู่เข้า 1.0000 เป๊ะ (ตรงกับ 1D Pantaleone!)' },
                { raw: 'W/L = 1.33', role: 'หนังสือเรียนทั่วไป (28×21 cm)', detail: 'สูตรทำนายทันทีว่า C_I = 0.439 โดยไม่ต้องใช้ข้อมูลทดลองมา fit เลย!' },
              ],
            })}

            <!-- Interactive 2D Aspect Ratio Explorer -->
            <div class="rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 p-4 space-y-3 text-xs">
              <div class="font-bold text-slate-900 dark:text-white text-sm">🧪 ลองปรับสัดส่วนหนังสือ (W/L) เพื่อดูค่า $C_I^{\\text{2D}}$ จากสมการฟูเรียร์–เบสเซลสด ๆ:</div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <div class="flex justify-between mb-1"><label class="font-semibold">ความกว้างแนวสัน W:</label><span id="ch4WVal" class="font-mono font-bold text-indigo-700 dark:text-indigo-300">28 cm</span></div>
                  <input id="ch4WSlider" type="range" min="8" max="60" step="1" value="28" class="lab-slider w-full" />
                </div>
                <div>
                  <div class="flex justify-between mb-1"><label class="font-semibold">ความยาวจากสันถึงปลาย L:</label><span id="ch4LVal" class="font-mono font-bold text-indigo-700 dark:text-indigo-300">21 cm</span></div>
                  <input id="ch4LSlider" type="range" min="8" max="40" step="1" value="21" class="lab-slider w-full" />
                </div>
              </div>
              <div id="ch4ArOutput" class="rounded-xl p-3 bg-indigo-50/70 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 flex flex-wrap items-center justify-between gap-2"></div>
            </div>
          </div>
        </div>
      `,
      onMount: () => {
        const P = window.FallingBookApp.Physics;
        const wSl = document.getElementById('ch4WSlider');
        const lSl = document.getElementById('ch4LSlider');
        function upd() {
          if (!wSl || !lSl) return;
          const W = parseFloat(wSl.value);
          const L = parseFloat(lSl.value);
          const ar = W / L;
          const ci = P.compute2DAspectFactor(W, L);
          document.getElementById('ch4WVal').textContent = `${W} cm`;
          document.getElementById('ch4LVal').textContent = `${L} cm`;
          const shape = ar < 0.7 ? 'ทรงแคบยาว (ลมรั่วซ้ายขวาเกือบหมด!)' : (ar > 2.2 ? 'ทรงกว้างเตี้ย (ใกล้เคียง 1D ปิดข้าง!)' : 'ทรงหนังสือเรียนมาตรฐาน');
          document.getElementById('ch4ArOutput').innerHTML = `
            <div><strong>Aspect Ratio W/L = <span class="font-mono text-indigo-700 dark:text-indigo-300">${ar.toFixed(2)}</span></strong> · ${shape}</div>
            <div class="font-mono text-sm font-extrabold px-3 py-1 rounded-lg bg-teal-600 text-white">C_I(2D) = ${ci.toFixed(3)}</div>
          `;
        }
        wSl && wSl.addEventListener('input', upd);
        lSl && lSl.addEventListener('input', upd);
        upd();
      },
    });

    // ==================== CHAPTER 5 ====================
    window.FallingBookApp.LearnChapters.push({
      id: 'ch5',
      num: 5,
      badge: 'กลไกของไหล',
      badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200',
      shortTitle: 'แรงหนืด Re*, Moffatt & แผนที่ระบอบ',
      title: 'บทที่ 5: ความหนืด (Reynolds), มุมแหลม Moffatt, ศึก Re* และแผนที่ระบอบ (Regime Map)',
      subtitle: 'เปรียบเทียบครบทั้ง 4 กลไกต้านลม พร้อมเครื่องคำนวณ Re* และแผนที่ระบอบ δ vs Re* ที่มองเห็นทั้งโจทย์ในภาพเดียว!',
      renderHtml: () => `
        <div class="space-y-6">
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">🍯 5.1 ฟิล์มบางแบบหนืด (Reynolds Lubrication) &amp; มุมแหลม Moffatt (1964)</h3>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              เมื่อช่องว่างแคบมากหรืออยู่ในของไหลหนืด (${c('mu', true)} สูง) แรงเฉือนหนืดจะคุมเกมแทนแรงเฉื่อย โดยใช้ความสูง $h(r,t) = h_0 + r\\theta$ นอกจากนี้บริเวณมุมแหลมชิดสันหนังสือ ($r \\to 0$) งานคลาสสิกของ <strong>H. K. Moffatt (1964, JFM)</strong> พิสูจน์ว่าการหมุนของแผ่นมีบานพับสองแผ่นในมุมแหลมทำให้เกิดภาวะเอกฐานความดันและกระแสน้ำวนย่อย (Moffatt eddies) เมื่อ $\\theta$ แคบมาก ซึ่งถูกตัดความอนันต์ในโลกจริงด้วยช่องว่างสัน ${c('h0', true)}:
            </p>
            ${eq({
              title: 'แรงบิดหนืดจากสมการหล่อลื่นของเรย์โนลด์ส (1D Reynolds Squeeze-Film)',
              latex: '\\tau_v(\\theta,\\Omega) = 3\\mu W \\Omega \\int_0^L \\frac{r^4}{(h_0 + r\\theta)^3}\\,dr \\;\\xrightarrow{\\;h_0 \\ll L\\theta\\;}\\; \\frac{3\\mu W L^2}{2\\theta^3}\\Omega',
              thaiReading: 'ทาว-วี เท่ากับ สาม มิว ดับเบิลยู โอเมกา คูณ อินทิเกรตตั้งแต่ศูนย์ถึงแอล ของ อาร์กำลังสี่ ส่วน เอชศูนย์บวกอาร์ธีตา กำลังสาม ดี-อาร์ — เมื่อเอชศูนย์น้อยกว่าแอลธีตามาก จะประมาณได้เป็น สาม มิว ดับเบิลยู แอลกำลังสอง ส่วน สอง ธีตากำลังสาม คูณ โอเมกา',
              breakdown: [
                { symId: 'mu', role: 'μ ความหนืดของไหล', detail: 'อากาศ μ = 1.81×10⁻⁵ Pa·s (น้อยมาก) | กลีเซอรีน μ ≈ 1.4 Pa·s (สูงกว่าอากาศเกือบแสนเท่า!)' },
                { raw: '1 / θ³', role: 'กำลังสามของมุม!', detail: 'มุมแคบลง 10 เท่า → แรงหนืดโตขึ้น 1,000 เท่า! ในซิมใช้อินทิกรัลซิมป์สันคำนวณเป๊ะ' },
              ],
            })}
          </div>

          <!-- Interactive Re* Battle Calculator -->
          <div class="rounded-2xl border-2 border-amber-300 dark:border-amber-700 bg-amber-50/60 dark:bg-amber-950/30 p-5 sm:p-6 space-y-4">
            <h3 class="text-base sm:text-lg font-extrabold text-amber-950 dark:text-amber-100">⚔️ 5.2 กรรมการตัดสินศึก: เลขเรย์โนลด์สของฟิล์ม ${c('Re_star', true)}</h3>
            ${eq({
              title: 'Reduced (Film) Reynolds Number — อัตราส่วน แรงเฉื่อย ÷ แรงหนืด (Weinbaum 1985 / Grimm 1976)',
              latex: '\\mathrm{Re}^* = \\frac{\\rho_f u h^2}{\\mu L} = \\frac{\\rho_f L^2 \\Omega \\theta}{2\\mu}',
              thaiReading: 'เรย์โนลด์ส-สตาร์ เท่ากับ โร-เอฟ แอลกำลังสอง โอเมกา ธีตา หารด้วย สอง มิว',
              breakdown: [
                { raw: 'Re* ≫ 10', role: 'ฝ่ายแรงเฉื่อย (Pantaleone) ชนะ!', detail: 'หนังสือในอากาศทั่วไปได้ Re* ≈ 100–1,000 แรงเฉื่อยชนะแรงหนืดขาดลอย' },
                { raw: 'Re* ≲ 10', role: 'ฝ่ายความหนืด (Reynolds) ชนะ!', detail: 'เกิดขึ้นเมื่อมุมแคบระดับเสี้ยวองศาหรือทดลองในน้ำมัน/กลีเซอรีน' },
              ],
            })}
            <div class="rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800 p-4 space-y-3 text-xs">
              <div class="font-bold text-slate-900 dark:text-white text-sm">🧪 เครื่องคำนวณตัดสินศึก Re* แบบสด ๆ:</div>
              <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label class="block font-semibold text-slate-600 dark:text-slate-300 mb-1">ของไหลที่ทดลอง</label>
                  <select id="reFluid" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-medium">
                    <option value="air">อากาศ (22 °C)</option>
                    <option value="water">น้ำเปล่า (22 °C)</option>
                    <option value="oil">น้ำมันพืช (~0.06 Pa·s)</option>
                    <option value="glycerol">กลีเซอรีน (~1.0 Pa·s)</option>
                  </select>
                </div>
                <div>
                  <label class="block font-semibold text-slate-600 dark:text-slate-300 mb-1">ความยาวปก L: <span id="reLVal" class="font-mono text-indigo-700 dark:text-indigo-300">21 cm</span></label>
                  <input id="reL" type="range" min="10" max="35" step="1" value="21" class="lab-slider w-full" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-600 dark:text-slate-300 mb-1">มุมขณะนั้น θ: <span id="reThVal" class="font-mono text-indigo-700 dark:text-indigo-300">2.0°</span></label>
                  <input id="reTh" type="range" min="0.2" max="20" step="0.2" value="2.0" class="lab-slider w-full" />
                </div>
                <div>
                  <label class="block font-semibold text-slate-600 dark:text-slate-300 mb-1">ความเร็ว Ω: <span id="reOmVal" class="font-mono text-indigo-700 dark:text-indigo-300">8.0 rad/s</span></label>
                  <input id="reOm" type="range" min="0.5" max="15" step="0.5" value="8.0" class="lab-slider w-full" />
                </div>
              </div>
              <div id="reVerdictBox" class="rounded-xl p-3 font-medium"></div>
            </div>
          </div>

          <!-- Combined Master Equation & Regime Map Overview -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">🏆 5.3 สมการฉบับสมบูรณ์ (Combined Master ODE) &amp; แผนที่ระบอบ (Regime Map)</h3>
            ${eq({
              title: 'สมการการเคลื่อนที่ครบทุกกลไก (รวมสปริงสัน k_θ และฐานพรุน φ_p แล้ว!)',
              latex: '\\big(I_p + J_{\\text{eff}}(\\theta)\\big)\\dot{\\Omega} = \\underbrace{\\tfrac{1}{2}mgL\\cos\\theta}_{\\text{โน้มถ่วง}} + \\underbrace{k_\\theta(\\theta - \\theta_{\\text{eq}})}_{\\text{สปริงสัน}} - \\underbrace{\\tfrac{3}{2}\\frac{J_{\\text{eff}}}{\\theta}\\Omega^2}_{\\text{ลมพุ่งออก}} - \\underbrace{\\tau_{v,\\text{eff}}}_{\\text{ความหนืด}} - \\underbrace{\\tau_{\\text{drag}}}_{\\text{ลมนอก}} - \\underbrace{\\tau_f\\,\\mathrm{sgn}(\\Omega)}_{\\text{เสียดทานสัน}}',
              thaiReading: 'วงเล็บ ไอ-พี บวก เจ-เอฟเฟกทีฟ คูณ โอเมกาดอต เท่ากับ ทอร์กโน้มถ่วง บวก ทอร์กสปริงสัน ลบ ทอร์กลมพุ่งออก ลบ ทอร์กความหนืด ลบ ทอร์กแรงต้านลมนอก ลบ ทอร์กเสียดทานสัน',
              breakdown: [
                { symId: 'CI', role: 'J_eff = (1 − φ_p) C_I(W/L) ρ W L⁴ / (16θ)', detail: 'รวมทั้งผล 2D Aspect Ratio และความพรุนของฐานกระดาษ φ_p!' },
                { symId: 'Ma', role: 'ขอบเขตไม่อัดตัว (Ma < 0.3)', detail: 'ดูแผนที่ระบอบแบบโต้ตอบได้ใน โหมดทำแลป → กราฟแท็บ “Regime Map”!' },
              ],
            })}

            <!-- 4-Zone Regime Map Guide -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3.5 border-l-4 border-slate-500">
                <div class="font-bold text-slate-900 dark:text-white">โซน 1: Gravity-Dominated ($\\delta > 50, \\; \\mathrm{Re}^* > 10$)</div>
                <p class="text-slate-600 dark:text-slate-300 mt-1">ปกหนักมาก (เช่น ปกแข็งหนา 200+ g) ตกคล้ายสุญญากาศตอนต้น เบรกแรงเฉพาะ $5^\\circ$ สุดท้ายแล้วชนเด้ง!</p>
              </div>
              <div class="rounded-xl bg-teal-50/70 dark:bg-teal-950/40 p-3.5 border-l-4 border-teal-600">
                <div class="font-bold text-teal-900 dark:text-teal-200">โซน 2: Inertial Air-Cushion ($\\delta < 50, \\; \\mathrm{Re}^* > 10$)</div>
                <p class="text-slate-600 dark:text-slate-300 mt-1">ปกเบา/แฟ้ม/กระดาษในอากาศ! เบาะอากาศคุมเกมชัดเจน เข้าใกล้เส้นโค้ง $\\mathrm{sech}^2$ ของ Pantaleone (2024)</p>
              </div>
              <div class="rounded-xl bg-amber-50/70 dark:bg-amber-950/40 p-3.5 border-l-4 border-amber-500">
                <div class="font-bold text-amber-900 dark:text-amber-200">โซน 3: Viscous Squeeze-Film ($\\mathrm{Re}^* < 10$)</div>
                <p class="text-slate-600 dark:text-slate-300 mt-1">ช่องแคบระดับไมครอนหรือของไหลหนืด (น้ำมัน/กลีเซอรีน) สมการ Reynolds ($\\propto \\theta^{-3}$) ชนะขาด</p>
              </div>
              <div class="rounded-xl bg-purple-50/70 dark:bg-purple-950/40 p-3.5 border-l-4 border-purple-600">
                <div class="font-bold text-purple-900 dark:text-purple-200">โซน 4: Structural / Crease-Dominated</div>
                <p class="text-slate-600 dark:text-slate-300 mt-1">เมื่อสปริงสัน $k_\\theta$ แรง (หนังสือใหม่เด้งอ้าค้าง) หรือปกอ่อนแอ่นงอ (Aeroelastic bending) — อ่านต่อในบทที่ 6!</p>
              </div>
            </div>
          </div>
        </div>
      `,
      onMount: () => {
        const fluids = {
          air: { name: 'อากาศ', rho: 1.20, mu: 1.81e-5 },
          water: { name: 'น้ำเปล่า', rho: 998, mu: 1.0e-3 },
          oil: { name: 'น้ำมันพืช', rho: 920, mu: 0.06 },
          glycerol: { name: 'กลีเซอรีน', rho: 1260, mu: 1.0 },
        };
        const fSel = document.getElementById('reFluid');
        const lSl = document.getElementById('reL');
        const thSl = document.getElementById('reTh');
        const omSl = document.getElementById('reOm');
        function calcRe() {
          if (!fSel) return;
          const fl = fluids[fSel.value];
          const L = parseFloat(lSl.value) / 100;
          const deg = parseFloat(thSl.value);
          const th = deg * Math.PI / 180;
          const om = parseFloat(omSl.value);
          document.getElementById('reLVal').textContent = `${(L * 100).toFixed(0)} cm`;
          document.getElementById('reThVal').textContent = `${deg.toFixed(1)}°`;
          document.getElementById('reOmVal').textContent = `${om.toFixed(1)} rad/s`;

          const re = (fl.rho * L * L * om * th) / (2 * fl.mu);
          const box = document.getElementById('reVerdictBox');
          const reTxt = re > 1000 ? re.toExponential(2) : re.toFixed(2);
          if (re >= 50) {
            box.className = 'rounded-xl p-3 font-medium bg-teal-50 dark:bg-teal-950/50 border border-teal-300 dark:border-teal-700 text-teal-900 dark:text-teal-100';
            box.innerHTML = `🏆 <strong>Re* = ${reTxt} (≫ 10) → ฝ่าย “แรงเฉื่อยของไหล (Pantaleone)” ชนะขาด!</strong> ใน${fl.name}ที่มุม ${deg.toFixed(1)}° แรงเฉื่อยเด่นกว่าแรงหนืดมาก`;
          } else if (re >= 5) {
            box.className = 'rounded-xl p-3 font-medium bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-300 dark:border-indigo-700 text-indigo-900 dark:text-indigo-100';
            box.innerHTML = `⚖️ <strong>Re* = ${reTxt} (ช่วงเปลี่ยนผ่าน Transitional)</strong> ทั้งแรงเฉื่อยและความหนืดมีบทบาทใกล้เคียงกัน ต้องใช้ <strong>Combined Full Model</strong>`;
          } else {
            box.className = 'rounded-xl p-3 font-medium bg-amber-100/80 dark:bg-amber-950/60 border border-amber-400 dark:border-amber-700 text-amber-950 dark:text-amber-100';
            box.innerHTML = `🍯 <strong>Re* = ${reTxt} (< 5) → ฝ่าย “ความหนืด (Viscous Reynolds)” ชนะขาด!</strong> แรงหนืดหน่วงปกไว้ช้ามาก`;
          }
        }
        [fSel, lSl, thSl, omSl].forEach(el => el && el.addEventListener('input', calcRe));
        calcRe();
      },
    });

    // ==================== CHAPTER 6 (NEW!) ====================
    window.FallingBookApp.LearnChapters.push({
      id: 'ch6',
      num: 6,
      badge: 'ฟิสิกส์หนังสือจริง',
      badgeColor: 'bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-200',
      shortTitle: 'สปริงสัน ปกอ่อน & ปึกกระดาษพรุน',
      title: 'บทที่ 6: ฟิสิกส์ของ “หนังสือจริง” — สปริงสันหนังสือ, ปกอ่อนแอ่นงอ และปึกกระดาษพรุน',
      subtitle: 'ทำไมหนังสือจริงถึงไม่เหมือนแผ่นอะคริลิกในอุดมคติ? เข้าใจ 3 กลไกโครงสร้างที่ทำให้รายงานของเราเฉียบคมเหนือคู่แข่ง!',
      renderHtml: () => `
        <div class="space-y-6">
          <!-- 6.1 Creased Hinge Spring (Lechenault 2014 PRL) -->
          <div class="rounded-2xl border border-purple-200 dark:border-purple-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">📖 6.1 สันหนังสือจริง = สปริงรอยพับ (Crease Stiffness — Lechenault et al. 2014, PRL)</h3>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              ลองหยิบหนังสือเล่มใหม่มาเปิดกางแล้วปล่อยมือดูครับ — หลายเล่มไม่ได้ปิดสนิท $0^\\circ$ แต่ <strong>เด้งอ้าค้างไว้ประมาณ $10^\\circ\\text{–}25^\\circ$</strong>! นั่นเพราะรอยพับกระดาษ/สันกาวมีสมบัติเป็น <strong>สปริงบิด (Torsional Crease Spring)</strong> ที่มีค่าความแข็ง ${c('k_theta', true)} และมุมสมดุลธรรมชาติ ${c('theta_eq', true)}:
            </p>
            ${eq({
              title: 'ทอร์กสปริงสันหนังสือและสมการหามุมค้างสมดุล (θ_rest)',
              latex: '\\tau_{\\text{spring}}(\\theta) = k_\\theta(\\theta - \\theta_{\\text{eq}}), \\qquad \\text{จุดสมดุลค้างอ้า:} \\quad \\frac{1}{2}mgL\\cos\\theta_{\\text{rest}} + k_\\theta(\\theta_{\\text{rest}} - \\theta_{\\text{eq}}) = 0',
              thaiReading: 'ทาว-สปริง ที่มุมธีตา เท่ากับ เค-ธีตา คูณ วงเล็บ ธีตา ลบ ธีตา-อีคิว; จุดสมดุลค้างอ้าเกิดเมื่อ ทอร์กโน้มถ่วง บวก ทอร์กสปริง เท่ากับศูนย์',
              breakdown: [
                { symId: 'k_theta', role: 'เมื่อ θ < θ_eq (กดต่ำกว่ามุมธรรมชาติ)', detail: '(θ − θ_eq) ติดลบ → สปริงดันปก “เด้งกลับขึ้นด้านบน” ต้านแรงโน้มถ่วง!' },
                { symId: 'theta_eq', role: 'วิธีวัด k_θ ในห้องแลปจริง (5 นาที!)', detail: 'วางตาชั่งใต้ปลายปกที่มุมต่าง ๆ (เช่น 15°, 30°, 45°) อ่านแรงดันขึ้นแล้วพล็อตกราฟทอร์กเทียบ θ ความชันคือ k_θ!' },
              ],
              workedExample: 'ปกหนัก $m = 70\\text{ g}, L = 0.21\\text{ m}$ ($\\frac{1}{2}mgL = 0.072\\text{ N}\\cdot\\text{m}$) มีสันแข็ง $k_\\theta = 0.26\\text{ N}\\cdot\\text{m/rad}$ และ $\\theta_{\\text{eq}} = 32^\\circ$:<br/>ที่มุม $\\theta = 16.6^\\circ$ แรงสปริงดันขึ้น $(0.26)(15.4^\\circ \\times \\frac{\\pi}{180}) = 0.070\\text{ N}\\cdot\\text{m}$ สมดุลกับแรงโน้มถ่วง $0.072\\cos(16.6^\\circ) = 0.069\\text{ N}\\cdot\\text{m}$ พอดี → <strong>ปกจึงเด้งอ้าค้างที่ $16.6^\\circ$!</strong> (ลองกดดูจริงในโหมดทำแลป → ภารกิจที่ 6!)',
            })}
          </div>

          <!-- 6.2 Flexible Cover / Aeroelastic Bending -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">🌊 6.2 ปกอ่อนแอ่นงอได้ (Aeroelastic Bending — Arutkin 2017 &amp; Carlson 2022, JFM)</h3>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              เมื่อเบาะอากาศใต้ปกสร้างความดันสูง $\\Delta p$ หากใช้หนังสือ <strong>ปกอ่อน (Paperback)</strong> หรือหน้ากระดาษบาง แผ่นจะ <strong>แอ่นโค้งขึ้นด้านบน</strong> คล้ายใบเรือ ทำให้ช่องข้างเปิดกว้างขึ้นและลมรั่วหนีเร็วกว่าทฤษฎีแผ่นแข็ง! เราตัดสินได้ว่าปกจะแอ่นมากแค่ไหนจาก <strong>ความแข็งต้านการดัดงอ ${c('flexural_B', false)}</strong> และอัตราส่วนการแอ่น:
            </p>
            ${eq({
              title: 'ความแข็งต้านการดัดงอ B และระยะแอ่นตัวสูงสุดของปลายปก w_max',
              latex: 'B = \\frac{E t^3}{12(1-\\nu^2)}, \\qquad \\frac{w_{\\max}}{L} \\sim \\frac{\\Delta p_{\\max} \\, L^3}{8 B}',
              thaiReading: 'บี เท่ากับ อี ทีกำลังสาม หารด้วย สิบสอง คูณ วงเล็บ หนึ่ง ลบ นิวกำลังสอง; อัตราส่วนการแอ่น ดับเบิลยู-แม็กซ์ ส่วน แอล มีค่าประมาณ เดลตา-พี แม็กซ์ คูณ แอลกำลังสาม หารด้วย แปด บี',
              breakdown: [
                { raw: 't³ (ความหนากำลังสาม!)', role: 'หนาขึ้น 2 เท่า → แข็งขึ้น 8 เท่า!', detail: 'กระดาษ 0.1 mm แอ่นเห็นชัดมาก แต่ปกจั่วปัง 2 mm หนากว่า 20 เท่า จึงแข็งกว่าถึง 20³ = 8,000 เท่า!' },
                { raw: 'เช็กในแลปด้วย 3 มาร์กเกอร์', role: 'หลักฐานเชิงประจักษ์', detail: 'แปะจุดมาร์กเกอร์ 3 จุด (r = 0, L/2, L) ใน Tracker ถ้าจุดกลางไม่อยู่บนเส้นตรงเดียวกับสันและปลาย นั่นคือวัดความแอ่นได้จริง!' },
              ],
            })}

            <!-- Interactive Cover Bending & Crease Explorer -->
            <div class="rounded-xl bg-purple-50/50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 p-4 space-y-3 text-xs">
              <div class="font-bold text-slate-900 dark:text-white text-sm">🧪 เครื่องเช็ก “ปกจะแอ่นงอไหม?” ตามชนิดวัสดุ (เทียบกับแรงดันเบาะอากาศจริง)</div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label class="block font-semibold mb-1">เลือกวัสดุปก</label>
                  <select id="ch6Mat" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800">
                    <option value="acrylic">อะคริลิกแข็ง (2.5 mm)</option>
                    <option value="hardcover" selected>ปกแข็งจั่วปัง (2.0 mm)</option>
                    <option value="cardstock">แฟ้มการ์ดแข็ง (0.4 mm)</option>
                    <option value="paperback">ปกอ่อน Paperback (0.3 mm)</option>
                    <option value="paper80">กระดาษ A4 80 แกรม (0.1 mm)</option>
                  </select>
                </div>
                <div>
                  <label class="block font-semibold mb-1">ความยาวปก L: <span id="ch6LVal" class="font-mono text-purple-700 dark:text-purple-300">21 cm</span></label>
                  <input id="ch6L" type="range" min="12" max="35" step="1" value="21" class="lab-slider w-full" />
                </div>
                <div>
                  <label class="block font-semibold mb-1">ความดันอากาศ Δp: <span id="ch6DpVal" class="font-mono text-purple-700 dark:text-purple-300">40 Pa</span></label>
                  <input id="ch6Dp" type="range" min="5" max="200" step="5" value="40" class="lab-slider w-full" />
                </div>
              </div>
              <div id="ch6BendOut" class="rounded-xl p-3 font-medium"></div>
            </div>
          </div>

          <!-- 6.3 Porous Page Stack (Wu 1972 / Prakash & Vij 1973) -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3 text-sm text-slate-700 dark:text-slate-300">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">📚 6.3 ฐานเป็น “ปึกกระดาษจริง” vs “แผ่นอะคริลิกทึบ” (Porous Squeeze-Film — Wu 1972)</h3>
            <p class="leading-relaxed">
              ตามงานวิจัยคลาสสิกของ <strong>Hai Wu (1972, ASME)</strong> และ <strong>Prakash &amp; Vij (1973, Wear)</strong> เมื่อฟิล์มอากาศถูกบีบเหนือพื้นผิวที่มี <strong>ความพรุน (Porosity ${c('phi_p', false)})</strong> อากาศส่วนหนึ่งจะแทรกไหลเข้าไประหว่างชั้นหน้ากระดาษ (Darcy flow) แทนที่จะพุ่งออกปากหน้าทั้งหมด! ผลที่ตามมา 3 ข้อที่วัดเทียบได้จริงใน Ablation 4:
            </p>
            <ul class="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li><strong>ความดันเบาะอากาศลดลง:</strong> ปกตกบนปึกกระดาษหลวม ๆ จะปิด <em>เร็วกว่า</em> ตกบนแผ่นอะคริลิกทึบเล็กน้อย (เพราะลมมีทางหนีเพิ่ม!)</li>
              <li><strong>หน้ากระดาษด้านบนขยับ/กระพือได้:</strong> ลมแรงที่พุ่งออกอาจดูดหรือพัดหน้ากระดาษใบบนสุดให้เผยอตาม (Bernoulli lift!)</li>
              <li><strong>การดูดซับแรงกระแทก (Compliant Contact):</strong> ปึกกระดาษยุบตัวรับแรงกระแทกได้ ทำให้ค่าการเด้ง ${c('restitution', false)} ลดลงเหลือราว $0.10\\text{–}0.18$ (เทียบกับ $0.35\\text{–}0.45$ บนแผ่นอะคริลิกแข็ง)</li>
            </ul>
          </div>
        </div>
      `,
      onMount: () => {
        const P = window.FallingBookApp.Physics;
        const mSel = document.getElementById('ch6Mat');
        const lSl = document.getElementById('ch6L');
        const dpSl = document.getElementById('ch6Dp');
        function upd() {
          if (!mSel) return;
          const L = parseFloat(lSl.value) / 100;
          const dp = parseFloat(dpSl.value);
          document.getElementById('ch6LVal').textContent = `${(L * 100).toFixed(0)} cm`;
          document.getElementById('ch6DpVal').textContent = `${dp} Pa`;
          const stats = P.computeBendingStats({ material: mSel.value, L }, dp);
          const out = document.getElementById('ch6BendOut');
          const wMm = stats.wMax * 1000;
          if (stats.ratioPct < 0.5) {
            out.className = 'rounded-xl p-3 font-medium bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100';
            out.innerHTML = `✅ <strong>ปกแข็งสนิท (Rigid Plate):</strong> $B = ${stats.B.toExponential(2)}\\text{ N}\\cdot\\text{m}$, แอ่นตัวแค่ <strong>${wMm.toFixed(3)} mm (${stats.ratioPct.toFixed(3)}%)</strong> — ใช้โมเดลแผ่นแข็งได้อย่างแม่นยำ!`;
          } else if (stats.ratioPct < 5) {
            out.className = 'rounded-xl p-3 font-medium bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700 text-amber-950 dark:text-amber-100';
            out.innerHTML = `⚠️ <strong>เริ่มแอ่นตัวเล็กน้อย (Weak Aeroelasticity):</strong> $B = ${stats.B.toExponential(2)}\\text{ N}\\cdot\\text{m}$, แอ่น <strong>${wMm.toFixed(2)} mm (${stats.ratioPct.toFixed(1)}%)</strong> — ควรตรวจจุดมาร์กเกอร์ 3 จุดในวิดีโอ!`;
          } else {
            out.className = 'rounded-xl p-3 font-medium bg-rose-50 dark:bg-rose-950/50 border border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-100';
            out.innerHTML = `🌊 <strong>ปกอ่อนแอ่นโค้งชัดเจน (Strong Aeroelastic Bending!):</strong> $B = ${stats.B.toExponential(2)}\\text{ N}\\cdot\\text{m}$, แอ่นถึง <strong>${wMm.toFixed(1)} mm (${Math.min(99, stats.ratioPct).toFixed(1)}%)</strong> — ขอบปกจะเผยอให้ลมรั่วเร็วกว่าโมเดลแผ่นแข็ง!`;
          }
          if (window.FallingBookApp.renderMathIn) window.FallingBookApp.renderMathIn(out);
        }
        [mSel, lSl, dpSl].forEach(el => el && el.addEventListener('input', upd));
        upd();
      },
    });

    // ==================== CHAPTER 7 (NEW!) ====================
    window.FallingBookApp.LearnChapters.push({
      id: 'ch7',
      num: 7,
      badge: 'ระดับแข่งขัน',
      badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200',
      shortTitle: 'การเด้ง, เสียง, วงวน & แรงถอยหลัง',
      title: 'บทที่ 7: วินาทีกระแทก — การเด้ง (Bounce), เสียง “ปัง!”, วงวนอากาศ & แรงดีดไอพ่น',
      subtitle: 'เจาะลึกช่วงสุดท้ายที่เปเปอร์ทั่วไปไม่ค่อยเล่า: หนังสือเด้งยังไง? เสียงมาจากไหน? และทำไมหนังสือถึงวิ่งถอยหลังได้เอง!',
      renderHtml: () => `
        <div class="space-y-6">
          <!-- 7.1 Impact, Bounce & Sub-atmospheric Suction -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">🏀 7.1 การกระแทก การเด้ง (${c('restitution', false)}) และช่วงความดันติดลบ (Suction)</h3>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              เมื่อปกแข็งชนฐานด้วยความเร็ว $\\Omega_{\\text{before}}$ มันจะไม่หยุดสนิททันทีแต่จะ <strong>เด้งกลับขึ้นด้านบน</strong> ($\\Omega < 0$) ด้วยสัมประสิทธิ์การคืนตัว ${c('restitution', true)} และสูญเสียพลังงานจลน์ส่วนหนึ่ง $(1-e^2)K$:
            </p>
            ${eq({
              title: 'สัมประสิทธิ์การคืนตัว (Restitution e) & ความดันดูดกลับตอนเด้ง',
              latex: 'e = \\frac{|\\Omega_{\\text{after}}|}{\\Omega_{\\text{before}}}, \\qquad \\text{ขณะเด้งขึ้น } (\\Omega < 0): \\quad \\Delta p(r) < 0 \\text{ (แรงดูดสุญญากาศชั่วคราว!)}',
              thaiReading: 'อี เท่ากับ ค่าสัมบูรณ์ของ โอเมกาหลังชน หารด้วย โอเมกาก่อนชน; ขณะปกเด้งขึ้น โอเมกาน้อยกว่าศูนย์ ทำให้ความดันเกินติดลบ เกิดแรงดูดสุญญากาศชั่วคราว',
              breakdown: [
                { symId: 'restitution', role: 'เด้งหลายรอบ (Multiple Bounces)', detail: 'ช่วงเวลาระหว่างเสียง “ตุ้บ” ครั้งที่ 1 → 2 → 3 สั้นลงเรื่อย ๆ วัดได้แม่นสุดด้วยไมโครโฟน 44.1 kHz!' },
                { raw: 'Compressibility', role: 'งาน Hicks & Purvis (2013) / Verhagen (1967)', detail: 'ถ้าชนเร็วมาก อากาศจะถูกอัดตัวเหมือนสปริงลม (Air Cushion Bounce) แล้วขยายตัวจนความดันตกต่ำกว่าความดันบรรยากาศชั่วคราว!' },
              ],
            })}
          </div>

          <!-- 7.2 Acoustics & Vortex Shedding -->
          <div class="rounded-2xl border border-teal-200 dark:border-teal-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">🔊 7.2 เสียง “ปัง!” มาจากไหน? &amp; วงวนอากาศ (Kim 2013 JFM + Fu &amp; Jung 2025 PRR)</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <div class="rounded-xl bg-teal-50/60 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800 p-4 space-y-1.5">
                <div class="font-extrabold text-teal-900 dark:text-teal-200">🌪️ วงวนอากาศที่ขอบเปิด (Vortex Shedding)</div>
                <p class="leading-relaxed">
                  งานของ <strong>Kim, Hussain &amp; Gharib (2013, JFM)</strong> เรื่อง <em>Vortex dynamics of clapping plates</em> พิสูจน์ว่าเมื่อแผ่นมีบานพับตบปิดเข้าหากัน ลำลมที่พุ่งออกด้วยความเร็วสูงจะม้วนตัวที่ขอบคมของปกกลายเป็น <strong>วงวนอากาศ (Vortex Pair / Starting Vortex)</strong> พุ่งออกไปข้างหน้าคล้ายเครื่องพ่นควัน! (เราถ่ายให้กรรมการดูได้จริงด้วยควันธูป + ไฟฉาย!)
                </p>
              </div>
              <div class="rounded-xl bg-rose-50/60 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800 p-4 space-y-1.5">
                <div class="font-extrabold text-rose-900 dark:text-rose-200">🎙️ กลไกเสียง “ปัง!” (Acoustic Pulse &amp; Cavity Resonance)</div>
                <p class="leading-relaxed">
                  งานวิจัยปี 2025 ของ <strong>Fu, Jung et al. (*Physical Review Research*)</strong> ชี้ว่าเสียงตบปิดของสองพื้นผิวไม่ได้เกิดจากแรงกระแทกของแข็งอย่างเดียว แต่เกิดจาก <strong>การสั่นพ้องของโพรงอากาศ (Helmholtz-like cavity resonance) + การหยุดฉับพลันของลำลมพุ่ง</strong>! ซึ่งทำให้เราใช้แอป <strong>phyphox Audio Scope (44,100 Hz)</strong> จับเวลาปิดและเวลาเด้งได้ละเอียดถึง <strong>0.02 มิลลิวินาที</strong>!
                </p>
              </div>
            </div>
          </div>

          <!-- 7.3 Jet Propulsion Recoil (Pantaleone 2024 EJP) -->
          <div class="rounded-2xl border-2 border-pink-300 dark:border-pink-800 bg-gradient-to-br from-pink-50/60 to-white dark:from-pink-950/30 dark:to-slate-900 p-5 sm:p-6 space-y-3">
            <h3 class="text-base sm:text-lg font-extrabold text-pink-950 dark:text-pink-200">🚀 7.3 แรงดีดไอพ่น: หนังสือวิ่งถอยหลังได้เอง! (Pantaleone 2024, EJP)</h3>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              ลองวางหนังสือทั้งเล่มไว้บน <strong>หลอดกาแฟ 4–5 อันที่วางเรียงขนานกันเป็นลูกล้อ</strong> แล้วปล่อยให้ปกตกลงมา — หนังสือทั้งเล่มจะ <strong>ไถลวิ่งถอยหลังไปทางสันหนังสือ!</strong> เพราะลำลมที่พุ่งออกทางปากหน้า ($r=L$) พาโมเมนตัมออกไปด้านหน้า ตามกฎข้อ 3 ของนิวตันจึงเกิด <strong>แรงขับดันไอพ่น ${c('F_jet', false)}</strong> ถีบหนังสือถอยหลัง:
            </p>
            ${eq({
              title: 'แรงดีดไอพ่นจากลำลมที่พุ่งออกจากปากหนังสือ (Pantaleone, EJP 2024)',
              latex: 'F_{\\text{jet}} = \\rho_a Q(L)\\, u(L) = \\rho_a (W L \\theta)\\!\\left(\\frac{L\\Omega}{2\\theta}\\right)^2 = \\frac{C_I \\rho_a W L^3 \\Omega^2}{4\\theta}',
              thaiReading: 'เอฟ-เจ็ต เท่ากับ โร-เอ คูณ อัตราไหลคิว คูณ ความเร็วลมยู เท่ากับ ซี-ไอ โร-เอ ดับเบิลยู แอลกำลังสาม โอเมกากำลังสอง ส่วน สี่ธีตา',
              breakdown: [
                { symId: 'F_jet', role: 'แยกออกจากแรงสัน F_x ยังไง?', detail: 'ในสุญญากาศ แรงสัน F_x ดึงไป-กลับแล้วหักล้างโมเมนตัมสุทธิเป็น 0 เมื่อปิดสนิท! แต่แรงลม F_jet ทิ้งโมเมนตัมไปในอากาศ → ทำให้หนังสือ “วิ่งถอยหลังต่อไปได้จริง” หลังปกปิด!' },
                { raw: 'ดูในห้องจำลอง!', role: 'แท็บกราฟ “Recoil & Force”', detail: 'ไปเปิดดูเส้นแรง F_jet เทียบกับ F_x และลูกศรสีชมพูบนแอนิเมชันได้ในโหมดทำแลปทันที!' },
              ],
            })}
          </div>
        </div>
      `,
    });
  }

  window.FallingBookApp.registerChaptersPart2 = registerChaptersPart2;
})();

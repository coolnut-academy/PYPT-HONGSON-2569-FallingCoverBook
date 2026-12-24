/* ==========================================================================
   js/lab-diy.js
   Real-World DIY Experimental Rig Guide (จับมือทำทีละขั้นจากพื้นฐานสู่เวทีแข่งขัน)
   Includes: 2 Budget Tiers, Exact BOM (mm/cm/g), 3-View Engineering SVG Blueprint,
   8-Step Persistent Checklist, Pantaleone Mass/τ_f Calculator, Phone IMU Calculator,
   Tracker & phyphox Click-by-Click Walkthroughs
   ========================================================================== */
(function () {
  'use strict';
  window.FallingBookApp = window.FallingBookApp || {};

  const BOM_ITEMS = [
    {
      name: '1. แผ่นฐานวาง (Rigid Base)',
      tierA: 'กระดานอัดเรียบ / แผ่นฟิวเจอร์บอร์ด 5 mm ประกบ 2 ชั้นวางบนโต๊ะเรียบ',
      tierB: 'แผ่นอะคริลิกหนา 5 mm (หรือไม้ MDF เคลือบผิวเรียบ)',
      dims: 'กว้าง 260 mm × ยาว 340 mm × หนา 5 mm (ใหญ่กว่าปกด้านละ 25–30 mm)',
      weight: '~450–600 g (ต้องหนักมั่นคงไม่กระดก)',
      source: 'ร้านเครื่องเขียน / B2S / HomePro / Shopee',
      tip: 'วางบนโต๊ะที่วัดระดับน้ำแล้ว (±0.2°) และเตรียม “ปึกกระดาษ A4 หนา 3 cm” ไว้สำหรับ Ablation 4 ด้วย',
    },
    {
      name: '2. แผ่นปกมาตรฐาน (ชุดเปลี่ยนความหนาแน่น σ)',
      tierA: 'ตัดให้ขนาดเท่ากันเป๊ะ 5 ชนิด: กระดาษ 80 แกรม, การ์ดแข็ง 240 แกรม, ฟิวเจอร์บอร์ด 3 mm, กระดาษจั่วปัง 2 mm, จั่วปังซ้อน 2 ชั้น',
      tierB: 'แผ่นอะคริลิก/โพลีคาร์บอเนตตัดเลเซอร์ หนา 1.0, 1.5, 2.0, 3.0, 5.0 mm (+ แผ่นเจาะรู Ablation 2)',
      dims: 'L = 210 mm (สันถึงปลาย) × W = 280 mm (ตามแนวสัน) — พื้นที่ 0.0588 m²',
      weight: 'ไล่ระดับตั้งแต่ ~5 g (σ = 0.08) ถึง ~230 g (σ = 3.9 kg/m²)',
      source: 'ร้านเครื่องเขียน (กระดาษจั่วปัง/ฟิวเจอร์บอร์ด) / ร้านตัดเลเซอร์อะคริลิก',
      tip: 'แผ่นต้อง “เรียบไม่งอ” ลองวางบนโต๊ะแล้วเช็กว่าขอบไม่กระดกเกิน 1 mm ไม่งั้นอากาศรั่วตั้งแต่เริ่ม!',
    },
    {
      name: '3. แผ่นปกเจาะรูคู่เทียบ (Ablation 2)',
      tierA: 'ฟิวเจอร์บอร์ด 3 mm ขนาด 210 × 280 mm เจาะรูวงกลม Ø 25 mm จำนวน 20 รูสม่ำเสมอ + แปะเทปถ่วงให้มวลเท่าปกทึบ',
      tierB: 'แผ่นอะคริลิก 2 mm ตัดเลเซอร์เจาะรูตะแกรงเปิดพื้นที่ ~40% + ถ่วงสมดุลให้ I_p เท่าปกทึบ',
      dims: '210 mm × 280 mm (ระยะสันถึงจุดศูนย์กลางมวล L/2 = 105 mm เท่าปกทึบ!)',
      weight: 'ชั่งให้เท่าปกทึบคู่เทียบ (±0.5 g)',
      source: 'ทำเองด้วยคัตเตอร์วงกลม / ตัดเลเซอร์',
      tip: 'เวลาถ่วงน้ำหนักคืนให้เท่าปกทึบ ต้องกระจายสม่ำเสมอตลอดแผ่น อย่าแปะกองไว้ที่ปลายอย่างเดียวเพราะจะเปลี่ยน I_p!',
    },
    {
      name: '4. บานพับแรงเสียดทานต่ำ (Low-Friction Hinge)',
      tierA: 'เทปผ้า/เทปแล็กซีน หรือเทปใส 3M กว้าง 18 mm แปะเป็นบานพับ 2 ด้าน (เว้นช่องระหว่างสันกับฐาน 0.5 mm)',
      tierB: 'เทปไมลาร์ (Mylar tape) หรือแกนลวดสแตนเลส Ø 1.5 mm + ลูกปืนจิ๋ว 681ZZ (ลด τ_f เหลือ < 0.5 mN·m)',
      dims: 'ความยาวตลอดแนวสัน W = 280 mm, ช่องว่างสัน h₀ ≈ 0.5 mm',
      weight: '< 2 g',
      source: 'ร้านเครื่องเขียน / Shopee (เทปผ้า/เทปไมลาร์)',
      tip: 'ห้ามแปะเทปตึงจนมันดีดกลับเหมือนสปริง! ทดสอบด้วยการเปิด 85° แล้วต้องไม่ดีดเด้งขึ้นเอง',
    },
    {
      name: '5. ผนังกั้นขอบข้างถอดได้ (Ablation 1: 1D Closed Sides)',
      tierA: 'ฟิวเจอร์บอร์ด 5 mm ตัดเป็นสามเหลี่ยมมุมฉาก 2 แผ่น ฐานยึดด้วยดินน้ำมัน/ฉากเหล็ก',
      tierB: 'แผ่นอะคริลิกใส 3 mm (กล้องมองทะลุได้!) ตัดเป็นสามเหลี่ยมพร้อมฐานตัว L ถอดเข้า-ออกได้',
      dims: 'ฐาน 230 mm × สูง 230 mm จำนวน 2 แผ่น — วางห่างขอบปกข้างละ 1.0–1.5 mm',
      weight: '~80–150 g/แผ่น',
      source: 'ร้านเครื่องเขียน / ร้านอะคริลิก',
      tip: 'สำคัญมาก! ผนังด้านหน้ากล้องควรใช้ “อะคริลิกใส” หรือแผ่นใสปกทำรายงานหนา เพื่อให้กล้องเห็นจุดมาร์กเกอร์ชัดเจน และต้องไม่แตะขอบปกเลย!',
    },
    {
      name: '6. ชุดปล่อยไร้แรงกระตุก (Zero-Impulse Trigger)',
      tierA: 'เสาตะเกียบ/ไม้บรรทัดตั้งตรง + ด้ายเย็บผ้าผูกห่วงคล้องปลายปก แล้วใช้กรรไกรคมกริบตัดหรือธูปจี้ให้ขาด',
      tierB: 'แม่เหล็กไฟฟ้าจิ๋ว 5V (Electromagnet 20×15 mm + สวิตช์กดปล่อย) ติดเศษแผ่นเหล็กบาง 0.2 g ที่มุมบนปก',
      dims: 'ความสูงเสา 260 mm, ปรับมุมปล่อย θ₀ ได้ตั้งแต่ 15° ถึง 75°',
      weight: 'แผ่นเหล็กติดปก < 0.3 g',
      source: 'ร้านอุปกรณ์อิเล็กทรอนิกส์ / Shopee (~60 บาท)',
      tip: 'ห้ามใช้มือจับแล้วปล่อยเองเด็ดขาด เพราะนิ้วจะเผลอผลักหรือดึงขึ้น ทำให้ความเร็วเริ่มต้นไม่เป็น 0!',
    },
    {
      name: '7. ฉากหลังสเกล, โปรแทรกเตอร์ & จุดมาร์กเกอร์',
      tierA: 'กระดาษสีเข้มด้าน (ดำ/กรมท่า) แปะหลังชุดทดลอง + ไม้โปรแทรกเตอร์พิมพ์ขนาดใหญ่ (รัศมี 15 cm) + ไม้บรรทัดเหล็ก 30 cm',
      tierB: 'ฉากหลังสีดำด้าน + สเกลคาลิเบรตพิมพ์เลเซอร์ 200 mm เป๊ะ + สติกเกอร์มาร์กเกอร์วงกลมเหลือง-ดำ Ø 8 mm',
      dims: 'แปะจุดมาร์กเกอร์ 3 จุดที่สันปกด้านข้าง: r = 0 mm (จุดหมุน), r = 105 mm (กลาง), r = 210 mm (ปลาย)',
      weight: '< 0.1 g',
      source: 'พิมพ์เองจากเครื่องพิมพ์ที่บ้าน + สติกเกอร์กลม',
      tip: 'วางไม้บรรทัดอ้างอิงใน “ระนาบเดียวกับขอบปกด้านที่กล้องถ่าย” เพื่อป้องกันความคลาดเคลื่อนจาก Perspective/Parallax!',
    },
    {
      name: '8. เครื่องมือวัด (กล้อง, แสง, ตาชั่ง)',
      tierA: 'สมาร์ทโฟนโหมด Slo-Mo 240 fps + ขาตั้งกล้อง + ไฟฉาย LED / โคมไฟอ่านหนังสือ + ตาชั่งดิจิทัล 0.1 g (ร้านเบเกอรี่ ~100 บาท)',
      tierB: 'สมาร์ทโฟน 240–960 fps (ตั้ง Shutter ≥ 1/1000 s) + ไฟ LED DC ไร้ Flicker + ตาชั่ง 0.01 g + แอป Tracker (PC) & phyphox (มือถือ)',
      dims: 'วางกล้องห่างจากขอบปก d = 120–150 cm, สูงจากโต๊ะ h_cam ≈ 11 cm (ระดับกึ่งกลางมุมตก)',
      weight: '—',
      source: 'มีอยู่แล้ว + โปรแกรม Tracker (ฟรี) + แอป phyphox (ฟรี)',
      tip: 'ห้ามถ่ายใต้หลอดฟลูออเรสเซนต์เก่าที่กะพริบ 50 Hz (ภาพ Slo-Mo จะเป็นแถบดำวิ่ง) ให้ใช้แสงแดดริมหน้าต่างหรือไฟ LED DC!',
    },
  ];

  const CHECKLIST_STEPS = [
    {
      id: 'step1',
      title: 'ขั้นที่ 1: ปรับโต๊ะให้ได้ระดับน้ำ (±0.2°) และจัดแสง',
      time: '5 นาที',
      detail: 'วางแผ่นฐานบนโต๊ะ เปิดแอปวัดระดับน้ำในมือถือ (หรือ phyphox → Inclination) หนุนกระดาษใต้ขาโต๊ะจนเอียงไม่เกิน 0.2° ตั้งฉากหลังสีเข้มด้านและจัดไฟ LED ส่องด้านข้างให้จุดมาร์กเกอร์สว่างชัดไม่มีเงาสะท้อน',
    },
    {
      id: 'step2',
      title: 'ขั้นที่ 2: ตัดแผ่นปกขนาด 210 × 280 mm และแปะมาร์กเกอร์ 3 จุด',
      time: '15 นาที',
      detail: 'วัดด้วยไม้บรรทัดเหล็กให้แม่น (±0.5 mm) ชั่งมวลปกทุกแผ่นด้วยตาชั่งดิจิทัล แล้วแปะจุดมาร์กเกอร์ Ø 8 mm ที่ขอบด้านหน้ากล้อง 3 ตำแหน่ง (r = 0, 105, 210 mm) เพื่อตรวจทั้งมุม θ(t) และการแอ่นงอของปก',
    },
    {
      id: 'step3',
      title: 'ขั้นที่ 3: ติดบานพับแรงเสียดทานต่ำ & วัด τ_f แยกต่างหาก!',
      time: '10 นาที',
      detail: 'แปะเทปบานพับเว้นช่องสัน h₀ ≈ 0.5 mm จากนั้นวัดแรงเสียดทานบานพับ τ_f โดยค่อย ๆ เปิดปกขึ้นทีละ 1° จาก 90° ลงมาจนมุมที่ปกเริ่มขยับตกเอง (θ_slip) แล้วกรอกลงเครื่องคำนวณด้านล่างเพื่อหา τ_f!',
    },
    {
      id: 'step4',
      title: 'ขั้นที่ 4: ตั้งระยะกล้อง 120–150 cm และวางไม้บรรทัดอ้างอิง',
      time: '5 นาที',
      detail: 'ตั้งกล้องบนขาตั้งให้เลนส์ขนานกับขอบด้านข้างของปก (ลด Parallax) สูงจากโต๊ะ ~11 cm วางไม้บรรทัด 20–30 cm ให้อยู่ในระนาบเดียวกับขอบปกใกล้กล้อง แล้วทดลองอัด Slo-Mo 240 fps 1 คลิปเช็กว่าไม่มี Motion Blur',
    },
    {
      id: 'step5',
      title: 'ขั้นที่ 5: ติดตั้งเสาปล่อยไร้แรงกระตุก (ด้ายลนไฟ หรือ แม่เหล็กไฟฟ้า)',
      time: '10 นาที',
      detail: 'ตั้งโปรแทรกเตอร์หลังฉากให้จุดศูนย์กลางตรงแกนบานพับ แขวนปลายปกไว้ที่มุม θ₀ ที่ต้องการ (เช่น 60°) เช็กให้นิ่งสนิท กดอัดวิดีโอ แล้วตัดด้าย/ตัดไฟแม่เหล็ก (ไม่ใช้มือจับปล่อยเอง!)',
    },
    {
      id: 'step6',
      title: 'ขั้นที่ 6: ติดผนังกั้นข้างระยะห่าง 1.0–1.5 mm (สำหรับชุด Closed Sides)',
      time: '10 นาที',
      detail: 'วางแผ่นอะคริลิกใส/ฟิวเจอร์บอร์ดประกบซ้าย-ขวา โดยสอดกระดาษการ์ดหนา ~1 mm คั่นระหว่างขอบปกกับผนังขณะยึดฐาน จากนั้นดึงกระดาษคั่นออกแล้วลองยกปกขึ้นลง 3 ครั้งเช็กว่าไม่มีเสียงเสียดสีเด็ดขาด!',
    },
    {
      id: 'step7',
      title: 'ขั้นที่ 7: เก็บข้อมูลครบ 7–9 ค่า × 5 รอบต่อค่า (ไม่ตกกับดัก 3 จุด!)',
      time: '30–45 นาที',
      detail: 'เริ่มจากชุดง่ายสุด: กวาดมุม θ₀ = 15°, 22.5°, 30°, 37.5°, 45°, 52.5°, 60°, 67.5°, 75° (ทำซ้ำมุมละ 5 คลิป) ต่อด้วยกวาดมวล σ (5–7 แผ่น) และคู่เทียบ Ablation 1–4 อย่าลืมจดอุณหภูมิห้องด้วย!',
    },
    {
      id: 'step8',
      title: 'ขั้นที่ 8: แกะวิดีโอด้วย Tracker (หรือ phyphox) แล้วกรอกลงสมุดบันทึกผลจริง!',
      time: '30 นาที',
      detail: 'นำคลิปเข้าโปรแกรม Tracker ตั้งแกนที่บานพับ อ่านค่า Ω_max และเวลา T_1° ครบ 5 รอบ แล้วพิมพ์ลงแท็บ “ตารางการทดลอง & สมุดบันทึกผลจริง” เพื่อให้เว็บคำนวณค่าเฉลี่ย (Mean) และวาดกราฟจุดเทียบเส้นทฤษฎี Overlay ทันที!',
    },
  ];

  function renderDiyTab(container) {
    if (!container) return;
    let savedChecks = {};
    try { savedChecks = JSON.parse(localStorage.getItem('iypt_diy_checks') || '{}'); } catch (_) {}

    const doneCount = CHECKLIST_STEPS.filter(s => savedChecks[s.id]).length;

    container.innerHTML = `
      <div class="space-y-6">
        <!-- Header Intro -->
        <div class="rounded-2xl bg-gradient-to-r from-teal-50 via-white to-indigo-50 dark:from-teal-950/40 dark:via-slate-900 dark:to-indigo-950/40 border border-teal-200 dark:border-teal-800 p-5 sm:p-6">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div class="max-w-3xl space-y-1.5">
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-teal-600 text-white">Hands-On Real-World Lab Blueprint</span>
              <h3 class="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">🛠️ คู่มือสร้างชุดทดลองในโลกความจริงแบบ “จับมือทำ”</h3>
              <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                ออกแบบให้สามารถหาวัสดุใกล้ตัวมาสร้างชุดทดลองมาตรฐาน PYPT/IYPT ได้ด้วยตัวเองจริง! บอกขนาดครบทุกชิ้นเป็นมิลลิเมตร มีพิมพ์เขียว 2 มุมมอง, เช็กลิสต์ 8 ขั้นตอน, เครื่องคำนวณค่า $\\tau_f$ / มวลมือถือ และคู่มือคลิกต่อคลิกสำหรับ <strong>Tracker</strong> กับ <strong>phyphox</strong>
              </p>
            </div>
            <div class="flex flex-col sm:items-end gap-1.5 shrink-0">
              <div class="text-xs font-semibold text-teal-800 dark:text-teal-300">ความคืบหน้าการสร้างชุดทดลอง</div>
              <div class="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-teal-300 dark:border-teal-700 font-mono text-sm font-extrabold text-teal-700 dark:text-teal-300">
                <span id="diyProgressCount">${doneCount}</span> / ${CHECKLIST_STEPS.length} ขั้นตอน
              </div>
            </div>
          </div>
        </div>

        <!-- 3-View Dimensioned Engineering Blueprint SVG -->
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 class="text-base font-bold text-slate-900 dark:text-white">📐 พิมพ์เขียวชุดทดลองมาตรฐาน (Dimensioned Blueprint — หน่วยมิลลิเมตร)</h4>
              <p class="text-xs text-slate-500 dark:text-slate-400">ตัดวัสดุและตั้งระยะตามตัวเลขในภาพนี้ได้เลย (สัดส่วนเท่าหนังสือเรียน A4 ตัดขอบ: $L = 210\\text{ mm}, W = 280\\text{ mm}$)</p>
            </div>
            <div class="flex gap-1.5">
              <button type="button" data-bp="side" class="bp-view-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-700 text-white transition">มุมมองด้านข้าง (Side + กล้อง)</button>
              <button type="button" data-bp="top" class="bp-view-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition">มุมมองด้านบน (Top + ผนังข้าง)</button>
            </div>
          </div>

          <!-- Side View SVG -->
          <div id="bpSideView">
            <svg viewBox="0 0 680 300" class="w-full h-auto rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700" role="img" aria-label="พิมพ์เขียวมุมมองด้านข้างพร้อมขนาดมิลลิเมตรและระยะตั้งกล้อง">
              <!-- Bench -->
              <rect x="20" y="236" width="640" height="24" rx="4" class="fill-slate-300 dark:fill-slate-700 stroke-slate-400"/>
              <text x="340" y="252" text-anchor="middle" class="fill-slate-700 dark:fill-slate-200 text-[10.5px] font-bold">โต๊ะระดับน้ำ (Leveled Bench, ความเอียง ≤ ±0.2°)</text>

              <!-- Camera on tripod -->
              <line x1="65" y1="236" x2="92" y2="152" class="stroke-slate-600 dark:stroke-slate-400" stroke-width="3.5"/>
              <line x1="119" y1="236" x2="92" y2="152" class="stroke-slate-600 dark:stroke-slate-400" stroke-width="3.5"/>
              <rect x="68" y="130" width="48" height="26" rx="4" class="fill-slate-800 dark:fill-slate-200"/>
              <rect x="116" y="136" width="14" height="14" rx="2" class="fill-slate-600 dark:fill-slate-400"/>
              <text x="92" y="106" text-anchor="middle" class="fill-slate-900 dark:text-white text-[10.5px] font-bold">กล้อง 240 fps</text>
              <text x="92" y="120" text-anchor="middle" class="fill-slate-500 dark:fill-slate-400 text-[9px]">Shutter ≥ 1/1000 s</text>

              <!-- Camera height dimension -->
              <line x1="44" y1="143" x2="44" y2="236" stroke="#4f46e5" stroke-width="1.3"/>
              <line x1="39" y1="143" x2="49" y2="143" stroke="#4f46e5" stroke-width="1.3"/>
              <line x1="39" y1="236" x2="49" y2="236" stroke="#4f46e5" stroke-width="1.3"/>
              <text x="40" y="192" text-anchor="end" class="fill-indigo-700 dark:fill-indigo-300 text-[9px] font-bold">h ≈ 110 mm</text>

              <!-- Distance d = 1200-1500 mm -->
              <line x1="130" y1="276" x2="340" y2="276" stroke="#0d9488" stroke-width="1.6"/>
              <polygon points="130,276 138,272 138,280" fill="#0d9488"/>
              <polygon points="340,276 332,272 332,280" fill="#0d9488"/>
              <text x="235" y="292" text-anchor="middle" class="fill-teal-700 dark:fill-teal-300 text-[10px] font-bold">ระยะกล้อง d = 1,200 – 1,500 mm (ลด Parallax)</text>

              <!-- LED Light -->
              <rect x="172" y="34" width="22" height="62" rx="4" class="fill-amber-200 dark:fill-amber-500/40 stroke-amber-500" stroke-width="1.5"/>
              <text x="183" y="26" text-anchor="middle" class="fill-amber-700 dark:fill-amber-300 text-[9.5px] font-bold">ไฟ LED (DC ไร้กะพริบ)</text>

              <!-- Calibration Ruler in same plane -->
              <rect x="292" y="54" width="18" height="182" rx="2" class="fill-white dark:fill-slate-800 stroke-slate-500"/>
              <path d="M292,74h9 M292,94h6 M292,114h9 M292,134h6 M292,154h9 M292,174h6 M292,194h9 M292,214h6" class="stroke-slate-600 dark:stroke-slate-300" stroke-width="1"/>
              <text x="301" y="46" text-anchor="middle" class="fill-slate-700 dark:fill-slate-300 text-[9px] font-bold">ไม้บรรทัดอ้างอิง 200 mm</text>

              <!-- Base Plate 340 x 5 mm -->
              <rect x="330" y="218" width="242" height="18" rx="3" class="fill-indigo-200 dark:fill-indigo-900 stroke-indigo-600" stroke-width="1.4"/>
              <text x="451" y="230" text-anchor="middle" class="fill-indigo-950 dark:fill-indigo-100 text-[9.5px] font-bold">แผ่นฐานแข็ง (ยาว 340 mm × หนา 5 mm)</text>

              <!-- Removable transparent side wall (dashed) -->
              <polygon points="348,218 558,218 558,44" fill="rgba(13,148,136,0.09)" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="5 3"/>
              <text x="564" y="138" class="fill-teal-700 dark:fill-teal-300 text-[9px] font-bold">ผนังข้างถอดได้</text>
              <text x="564" y="150" class="fill-slate-500 dark:fill-slate-400 text-[8.5px]">230 × 230 mm</text>
              <text x="564" y="162" class="fill-slate-500 dark:fill-slate-400 text-[8.5px]">(ห่างปก 1.0 mm)</text>

              <!-- Cover L = 210 mm at 60 deg -->
              <line x1="348" y1="218" x2="438" y2="62" class="stroke-indigo-900 dark:stroke-indigo-300" stroke-width="7" stroke-linecap="round"/>
              <!-- 3 Tracking Markers (r=0, 105, 210 mm) -->
              <circle cx="348" cy="218" r="5" fill="#facc15" stroke="#0f172a" stroke-width="1.5"/>
              <circle cx="393" cy="140" r="5" fill="#facc15" stroke="#0f172a" stroke-width="1.5"/>
              <circle cx="438" cy="62" r="5" fill="#facc15" stroke="#0f172a" stroke-width="1.5"/>
              <text x="380" y="128" text-anchor="end" class="fill-amber-700 dark:fill-amber-300 text-[9px] font-bold">มาร์กเกอร์ 3 จุด (Ø 8 mm)</text>
              <text x="380" y="140" text-anchor="end" class="fill-slate-500 dark:fill-slate-400 text-[8.5px]">r = 0, 105, 210 mm</text>

              <!-- Release frame + trigger -->
              <line x1="628" y1="236" x2="628" y2="30" class="stroke-slate-600 dark:stroke-slate-400" stroke-width="5"/>
              <line x1="628" y1="42" x2="438" y2="42" class="stroke-slate-600 dark:stroke-slate-400" stroke-width="4"/>
              <rect x="424" y="34" width="28" height="16" rx="3" class="fill-rose-600"/>
              <line x1="438" y1="50" x2="438" y2="62" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="2 2"/>
              <text x="530" y="28" text-anchor="middle" class="fill-rose-700 dark:fill-rose-300 text-[9.5px] font-bold">เสาปล่อยไร้แรงกระตุก (แม่เหล็ก 5V / ด้ายตัด)</text>

              <!-- Length L dimension -->
              <text x="415" y="158" transform="rotate(-60 415 158)" class="fill-indigo-900 dark:fill-indigo-200 text-[10px] font-bold">L = 210 mm</text>
              <text x="348" y="203" text-anchor="end" class="fill-indigo-800 dark:fill-indigo-300 text-[8.5px] font-bold">h₀ ≈ 0.5 mm</text>
            </svg>
          </div>

          <!-- Top View SVG (hidden initially) -->
          <div id="bpTopView" class="hidden">
            <svg viewBox="0 0 680 280" class="w-full h-auto rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700" role="img" aria-label="พิมพ์เขียวมุมมองด้านบนแสดงความกว้าง W 280 mm ความยาว L 210 mm และช่องว่างผนังข้าง 1 mm">
              <!-- Base Plate 340 x 260 -->
              <rect x="140" y="26" width="380" height="226" rx="6" class="fill-slate-200 dark:fill-slate-700 stroke-slate-400" stroke-width="1.6"/>
              <text x="512" y="42" text-anchor="end" class="fill-slate-600 dark:fill-slate-300 text-[9.5px] font-semibold">แผ่นฐาน 340 × 260 mm</text>

              <!-- Top side wall -->
              <rect x="190" y="44" width="250" height="8" rx="2" class="fill-teal-600"/>
              <!-- Bottom side wall -->
              <rect x="190" y="226" width="250" height="8" rx="2" class="fill-teal-600"/>
              <text x="448" y="51" class="fill-teal-700 dark:fill-teal-300 text-[9.5px] font-bold">ผนังข้างด้านหลัง (ถอดได้)</text>
              <text x="448" y="233" class="fill-teal-700 dark:fill-teal-300 text-[9.5px] font-bold">ผนังข้างด้านหน้ากล้อง (ใส!)</text>

              <!-- 1.0 mm gap callout -->
              <text x="315" y="64" text-anchor="middle" class="fill-rose-600 dark:fill-rose-400 text-[9px] font-bold">↕ ช่องว่างกันเสียดสี 1.0 – 1.5 mm (ห้ามแตะปก!)</text>

              <!-- Cover plate L=210 x W=280 -->
              <rect x="198" y="68" width="224" height="142" rx="3" class="fill-indigo-100 dark:fill-indigo-900/70 stroke-indigo-700 dark:stroke-indigo-400" stroke-width="2.2"/>
              <text x="310" y="135" text-anchor="middle" class="fill-indigo-950 dark:fill-indigo-100 text-[12px] font-extrabold">แผ่นปกหนังสือ</text>
              <text x="310" y="152" text-anchor="middle" class="fill-indigo-700 dark:fill-indigo-300 text-[10.5px] font-mono font-bold">L = 210 mm × W = 280 mm</text>

              <!-- Hinge spine bar -->
              <rect x="188" y="68" width="12" height="142" rx="2" class="fill-amber-500"/>
              <text x="180" y="142" text-anchor="end" class="fill-amber-700 dark:fill-amber-300 text-[10px] font-bold">สันบานพับ (r = 0)</text>
              <text x="180" y="156" text-anchor="end" class="fill-slate-500 dark:fill-slate-400 text-[8.5px]">เทปผ้า / ไมลาร์</text>

              <!-- Escaping jet arrows -->
              <line x1="428" y1="108" x2="495" y2="108" stroke="#0d9488" stroke-width="2.5"/>
              <polygon points="502,108 492,103 492,113" fill="#0d9488"/>
              <line x1="428" y1="139" x2="505" y2="139" stroke="#0d9488" stroke-width="2.8"/>
              <polygon points="512,139 502,134 502,144" fill="#0d9488"/>
              <line x1="428" y1="170" x2="495" y2="170" stroke="#0d9488" stroke-width="2.5"/>
              <polygon points="502,170 492,165 492,175" fill="#0d9488"/>
              <text x="530" y="143" class="fill-teal-700 dark:fill-teal-300 text-[10px] font-bold">ทิศลมพุ่งออก (ปากเปิด r = L)</text>

              <!-- Camera position indicator at bottom -->
              <rect x="285" y="256" width="50" height="18" rx="4" class="fill-slate-800 dark:fill-slate-200"/>
              <text x="310" y="268" text-anchor="middle" class="fill-white dark:fill-slate-900 text-[9px] font-bold">📷 กล้อง</text>
              <text x="344" y="269" class="fill-slate-600 dark:fill-slate-300 text-[9px]">มองตั้งฉากกับขอบปกด้านหน้า (ระยะ 1.2–1.5 m)</text>
            </svg>
          </div>
        </div>

        <!-- Detailed Bill of Materials (BOM) Table -->
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div class="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/60 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">📦 รายการอุปกรณ์ &amp; ขนาดเป๊ะระดับมิลลิเมตร (Bill of Materials)</h4>
              <p class="text-xs text-slate-500 dark:text-slate-400">เลือกดูได้ทั้ง <strong>ชุด A งบประหยัด (~150–300 บาท)</strong> และ <strong>ชุด B แม่นยำระดับแข่งขัน (~600–1,200 บาท)</strong></p>
            </div>
            <div class="flex gap-1.5">
              <button type="button" data-tier="A" class="bom-tier-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white transition">ชุด A: ประหยัด (ทำที่บ้าน)</button>
              <button type="button" data-tier="B" class="bom-tier-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 transition">ชุด B: แข่งขัน PYPT/IYPT</button>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th class="py-2.5 px-3.5 min-w-[160px]">ชิ้นส่วน</th>
                  <th class="py-2.5 px-3.5 min-w-[200px]" id="bomTierHeader">วัสดุแนะนำ (ชุด A: งบประหยัด)</th>
                  <th class="py-2.5 px-3.5 min-w-[190px]">ขนาดเป๊ะ (mm / cm) &amp; น้ำหนัก</th>
                  <th class="py-2.5 px-3.5 min-w-[190px]">ทริคสำคัญ &amp; จุดที่ห้ามพลาด!</th>
                </tr>
              </thead>
              <tbody id="bomTableBody" class="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300"></tbody>
            </table>
          </div>
        </div>

        <!-- 8-Step Interactive Hand-Holding Build Checklist -->
        <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 class="text-base font-bold text-slate-900 dark:text-white">✅ เช็กลิสต์ลงมือสร้าง &amp; ทดลองจริง 8 ขั้นตอน (ติ๊กถูกทีละขั้น — ระบบจำไว้ให้!)</h4>
              <p class="text-xs text-slate-500 dark:text-slate-400">ทำตามลำดับตั้งแต่ขั้นที่ 1 ถึง 8 รับรองว่าได้ข้อมูลคุณภาพระดับเหรียญทองแน่นอน</p>
            </div>
            <button type="button" id="resetDiyChecksBtn" class="text-xs text-rose-600 dark:text-rose-400 hover:underline font-medium">ล้างเช็กลิสต์</button>
          </div>
          <div class="space-y-2.5" id="diyChecklistContainer">
            ${CHECKLIST_STEPS.map(s => `
              <label class="flex items-start gap-3 p-3.5 rounded-xl border ${savedChecks[s.id] ? 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/30' : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'} cursor-pointer hover:border-teal-400 transition">
                <input type="checkbox" data-step-id="${s.id}" ${savedChecks[s.id] ? 'checked' : ''} class="diy-check mt-1 w-4 h-4 rounded accent-teal-600 shrink-0" />
                <div class="space-y-0.5 text-xs sm:text-sm">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-bold text-slate-900 dark:text-white">${s.title}</span>
                    <span class="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-[10px] font-mono text-slate-700 dark:text-slate-300">⏱ ${s.time}</span>
                  </div>
                  <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${s.detail}</p>
                </div>
              </label>
            `).join('')}
          </div>
        </div>

        <!-- 2 Practical Real-World Lab Calculators -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <!-- Calculator 1: Pantaleone Scale Mass & Hinge Friction τ_f -->
          <div class="rounded-2xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/30 p-5 space-y-3 text-xs">
            <h4 class="text-sm sm:text-base font-extrabold text-indigo-950 dark:text-indigo-200">⚖️ เครื่องคิดเลขแลป #1: ชั่งมวลปกแบบไม่ฉีกหนังสือ &amp; หาแรงเสียดทาน $\\tau_f$</h4>
            <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>เทคนิค Pantaleone (2024):</strong> ถ้าใช้หนังสือจริงที่ฉีกปกไม่ได้ ให้วางขอบนอกปก ($r=L$) แตะบนตาชั่งในแนวราบแล้วอ่านค่า $m_{\\text{read}}$ จะได้มวลปกจริง $m \\approx 2 m_{\\text{read}}$! และหาแรงเสียดทานสัน $\\tau_f$ ด้วยการเอียงปกจาก $90^\\circ$ ลงมาจนถึงมุม $\\theta_{\\text{slip}}$ ที่ปกเริ่มตกเอง:
            </p>
            <div class="grid grid-cols-2 gap-2.5">
              <div><label class="font-semibold block mb-1">ความยาวปก L (cm)</label><input id="calcL" type="number" step="0.5" value="21.0" class="nb-input text-left px-2.5 py-1.5" /></div>
              <div><label class="font-semibold block mb-1">ความกว้างสัน W (cm)</label><input id="calcW" type="number" step="0.5" value="28.0" class="nb-input text-left px-2.5 py-1.5" /></div>
              <div><label class="font-semibold block mb-1">ค่าตาชั่งที่ปลายปก m_read (g)</label><input id="calcMread" type="number" step="1" value="75" class="nb-input text-left px-2.5 py-1.5" /></div>
              <div><label class="font-semibold block mb-1">มุมที่ปกเริ่มขยับตกเอง θ_slip (°)</label><input id="calcSlip" type="number" step="0.5" value="88.5" class="nb-input text-left px-2.5 py-1.5" /></div>
            </div>
            <div id="calc1Output" class="rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 p-3 font-mono space-y-1"></div>
            <button type="button" id="sendCalcToSimBtn" class="w-full py-2 rounded-xl bg-indigo-700 hover:bg-indigo-600 text-white font-semibold transition">⚡ ส่งค่า L, W, m, τ_f นี้เข้าห้องจำลอง RK4 ทันที!</button>
          </div>

          <!-- Calculator 2: Smartphone IMU (phyphox) Inertia Correction -->
          <div class="rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/30 p-5 space-y-3 text-xs">
            <h4 class="text-sm sm:text-base font-extrabold text-amber-950 dark:text-amber-200">📱 เครื่องคิดเลขแลป #2: ชดเชยความเฉื่อยเมื่อติดมือถือ (phyphox)</h4>
            <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
              ถ้าติดสมาร์ทโฟนบนปกเพื่ออ่านค่าไจโรสโคป $\\Omega(t)$ ต้องคำนวณ $I_{\\text{total}} = I_p + m_{\\text{phone}}d^2 + \\frac{1}{12}m_{\\text{phone}}L_{\\text{phone}}^2$ (ควรติดให้กึ่งกลางมือถืออยู่ <strong>ใกล้สันที่สุด</strong> เพื่อลด $m d^2$!)
            </p>
            <div class="grid grid-cols-2 gap-2.5">
              <div><label class="font-semibold block mb-1">มวลปกเปล่า m (g)</label><input id="imuCoverM" type="number" step="5" value="150" class="nb-input text-left px-2.5 py-1.5" /></div>
              <div><label class="font-semibold block mb-1">ความยาวปก L (cm)</label><input id="imuCoverL" type="number" step="0.5" value="21.0" class="nb-input text-left px-2.5 py-1.5" /></div>
              <div><label class="font-semibold block mb-1">มวลมือถือ m_phone (g)</label><input id="imuPhoneM" type="number" step="5" value="175" class="nb-input text-left px-2.5 py-1.5" /></div>
              <div><label class="font-semibold block mb-1">ระยะสันถึงกลางมือถือ d (cm)</label><input id="imuPhoneD" type="number" step="0.5" value="5.0" class="nb-input text-left px-2.5 py-1.5" /></div>
            </div>
            <div id="calc2Output" class="rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800 p-3 font-mono space-y-1"></div>
          </div>
        </div>

        <!-- Step-by-step Software Guides: Tracker & phyphox -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 text-xs sm:text-sm">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-md bg-teal-600 text-white text-[10px] font-bold">แนะนำหลัก (ไร้สัมผัส)</span>
              <h4 class="font-bold text-slate-900 dark:text-white">🎥 จับมือทำโปรแกรม Tracker (ฟรีบน PC/Mac)</h4>
            </div>
            <ol class="list-decimal pl-5 space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <li>ดาวน์โหลดฟรีที่ <a href="https://physlets.org/tracker/" target="_blank" rel="noopener noreferrer" class="text-indigo-600 dark:text-indigo-400 underline">physlets.org/tracker</a> แล้วลากวิดีโอ 240 fps เข้าโปรแกรม</li>
              <li>คลิกไอคอน <strong>Clip Settings (รูปฟิล์ม)</strong> ตั้ง Frame Rate = <code>240</code> fps และเลื่อนสามเหลี่ยมดำตั้ง Start Frame ที่เฟรมก่อนปกเริ่มขยับ 2 เฟรม</li>
              <li>กด <strong>Track → New → Calibration Stick</strong> (Shift+คลิก) ลากทาบไม้บรรทัดอ้างอิงในวิดีโอ พิมพ์ความยาวจริงเป็นเมตร เช่น <code>0.200</code></li>
              <li>กดไอคอน <strong>Coordinate Axes (แกนสีม่วง)</strong> ลากจุดตัด $(0,0)$ ไปวางทับจุดหมุนบานพับ ($r=0$) และหมุนแกน $+x$ ให้ขนานกับหน้าฐานหนังสือเป๊ะ</li>
              <li>กด <strong>Track → New → Point Mass</strong> แล้วกด <code>Ctrl+Shift+คลิก</code> บนจุดมาร์กเกอร์ปลายปก ($r=L$) กด <strong>Search</strong> ให้ Auto-Tracker แกะตำแหน่งทุกเฟรม!</li>
              <li>มุมเปิด $\\theta(t)$ คือค่า <strong><code>θ (angle)</code></strong> ในตารางขวา และความเร็วเชิงมุมคือ <strong><code>ω</code></strong> — อ่านค่า $\\Omega_{\\max}$ และเวลาที่ $\\theta$ ผ่าน $1^\\circ$ ($T_{1^\\circ}$) ไปกรอกในสมุดบันทึกแลปได้เลย!</li>
            </ol>
          </div>

          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 text-xs sm:text-sm">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-bold">ทางเลือกเสริม (400 Hz / 44.1 kHz)</span>
              <h4 class="font-bold text-slate-900 dark:text-white">📱 จับมือทำแอป phyphox (Gyroscope &amp; Audio Scope)</h4>
            </div>
            <ol class="list-decimal pl-5 space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <li>ติดตั้งแอป <strong>phyphox</strong> แล้วเลือกได้ 2 เครื่องมือ: <strong>Gyroscope</strong> (วัด $\\Omega(t)$ 400 Hz) หรือ <strong>Audio Scope / Acoustic Stopwatch</strong> (วัดเสียงปิดและเด้งละเอียด 44,100 Hz!)</li>
              <li>ถ้าใช้ Gyroscope: วางมือถือแนบชิด <strong>แนวสันหนังสือ</strong> ที่สุด (ยึดด้วยเทปสองหน้าบาง ๆ) แล้วใช้เครื่องคิดเลข #2 ชดเชย $I_{\\text{total}}$ เสมอ</li>
              <li>เปิดเมนู <strong>⋮ → Allow Remote Access</strong> เพื่อสั่งอัด-หยุดจากคอมพิวเตอร์โดยไม่ต้องแตะปก</li>
              <li>กด <strong>Export Data (CSV)</strong> นำค่า $\\omega$ หรือเวลาพีคเสียงไปวิเคราะห์เทียบกับเส้นทฤษฎี RK4!</li>
            </ol>
          </div>
        </div>

        <!-- NEW: 4 Gold-Medal Bonus Experiments + Lab Calculator #3 (Crease Spring k_theta) -->
        <div class="rounded-2xl border-2 border-purple-300 dark:border-purple-800 bg-gradient-to-br from-purple-50/50 via-white to-teal-50/40 dark:from-purple-950/35 dark:via-slate-900 dark:to-teal-950/25 p-5 sm:p-6 space-y-4">
          <div>
            <span class="px-2.5 py-0.5 rounded-full bg-purple-700 text-white text-[11px] font-bold">Gold-Medal Extensions</span>
            <h4 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">🏆 4 แลปเสริมระดับเหรียญทอง (ทำได้จริง งบ 0–30 บาท กรรมการว้าวแน่นอน!)</h4>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div class="rounded-xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-800 p-4 space-y-1.5">
              <div class="font-extrabold text-rose-700 dark:text-rose-300 text-sm">🎙️ แลปเสริม A: จับเวลาปิด &amp; เด้งด้วยเสียง 44.1 kHz (Audio Scope)</div>
              <p class="text-slate-600 dark:text-slate-300 leading-relaxed">วางมือถือห่างจากปากหนังสือ 20 cm เปิด <strong>phyphox → Audio Scope</strong> (หรืออัดเสียงลง Audacity บน PC): ใช้เสียง “แป๊ก” ตอนตัดด้าย/สับสวิตช์เป็น $t = 0$ แล้วอ่านยอดคลื่นเสียง “ปัง!” ครั้งที่ 1 ($T_{\\text{close}}$) และเสียง “ตุ้บ” ครั้งที่ 2, 3 ($\\Delta t_{\\text{bounce}}$) ความละเอียดสูงถึง <strong>0.02 ms</strong> (แม่นกว่ากล้อง 240 fps ถึง 180 เท่า!)</p>
            </div>
            <div class="rounded-xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-800 p-4 space-y-1.5">
              <div class="font-extrabold text-purple-700 dark:text-purple-300 text-sm">📖 แลปเสริม B: วัดสปริงสันหนังสือ $k_\\theta$ และมุมสมดุล $\\theta_{\\text{eq}}$</div>
              <p class="text-slate-600 dark:text-slate-300 leading-relaxed">เปิดปกหนังสือจริงแล้วปล่อยให้มันค้างนิ่งเอง — วัดมุมที่มันค้างไว้ด้วยไม้โปรแทรกเตอร์ ($\\theta_{\\text{rest}}$) หรือวางตาชั่งกดลงบนปลายปกที่มุม $\\theta_{\\text{flat}} = 0^\\circ$ อ่านแรงที่ปกดันตาชั่งขึ้นมา ($m_{\\text{push}}$) แล้วกรอกลง <strong>เครื่องคิดเลขแลป #3</strong> ด้านล่างเพื่อคำนวณ $k_\\theta$ ส่งเข้าซิม RK4!</p>
            </div>
            <div class="rounded-xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-800 p-4 space-y-1.5">
              <div class="font-extrabold text-teal-700 dark:text-teal-300 text-sm">🌪️ แลปเสริม C: ถ่ายวงวนอากาศควันธูป + เดโมหนังสือวิ่งถอยหลังบนหลอดกาแฟ!</div>
              <p class="text-slate-600 dark:text-slate-300 leading-relaxed"><strong>1) Flow Visualization:</strong> จุดธูป 1 ดอกวางตรงปากหนังสือ ปิดไฟห้องแล้วส่องไฟฉายมือถือเป็นลำแคบด้านข้าง ถ่าย Slo-Mo 240 fps จะเห็น <strong>Wall Jet &amp; Vortex Ring</strong> ม้วนพุ่งออกไปชัดเจน! <strong>2) Jet Propulsion (Pantaleone EJP):</strong> วางหนังสือบนหลอดกาแฟตรง 5 อันเรียงขนานกันบนโต๊ะเรียบ ปล่อยปกปิด → หนังสือทั้งเล่มจะ <strong>ไถลถอยหลังไปทางสัน</strong> ให้เห็นกับตา!</p>
            </div>
            <div class="rounded-xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-800 p-4 space-y-1.5">
              <div class="font-extrabold text-indigo-700 dark:text-indigo-300 text-sm">📐 แลปเสริม D: พิสูจน์ 2D Aspect Ratio ($W/L$) โดยไม่แอบ Curve Fit!</div>
              <p class="text-slate-600 dark:text-slate-300 leading-relaxed">ตัดการ์ดแข็ง/ฟิวเจอร์บอร์ด 3–5 แผ่นให้ <strong>พื้นที่เท่ากันเป๊ะ ($A = LW = 400\\text{ cm}^2$) และมวลเท่ากัน</strong> แต่เปลี่ยนสัดส่วน $W/L$: แผ่นทรงแคบ ($14.1\\times 28.3\\text{ cm}$, $\\mathrm{AR}=0.5$), จัตุรัส ($20\\times 20\\text{ cm}$, $\\mathrm{AR}=1.0$), และทรงกว้าง ($28.3\\times 14.1\\text{ cm}$, $\\mathrm{AR}=2.0$) แล้วกรอกผลลง <strong>แผนทดลองชุดที่ 5</strong> ในสมุดบันทึกแลปเพื่อเทียบสูตร 2D Fourier–Bessel!</p>
            </div>
          </div>

          <!-- Lab Calculator #3: Crease Spring k_theta -->
          <div class="rounded-xl bg-white dark:bg-slate-900 border border-purple-300 dark:border-purple-700 p-4 space-y-3 text-xs">
            <h5 class="font-extrabold text-purple-900 dark:text-purple-200 text-sm">🔧 เครื่องคิดเลขแลป #3: วัดค่าความแข็งสปริงสันหนังสือ $k_\\theta$ จากมุมค้างอ้า ($\\theta_{\\text{rest}}$)</h5>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div><label class="font-semibold block mb-1">มวลปก m (g)</label><input id="c3M" type="number" step="5" value="70" class="nb-input text-left px-2.5 py-1.5" /></div>
              <div><label class="font-semibold block mb-1">ความยาวปก L (cm)</label><input id="c3L" type="number" step="0.5" value="21.0" class="nb-input text-left px-2.5 py-1.5" /></div>
              <div><label class="font-semibold block mb-1">มุมค้างจริงบนโต๊ะ θ_rest (°)</label><input id="c3Rest" type="number" step="1" value="16" class="nb-input text-left px-2.5 py-1.5" /></div>
              <div><label class="font-semibold block mb-1">มุมธรรมชาติตอนวางตั้ง θ_eq (°)</label><input id="c3Eq" type="number" step="1" value="32" class="nb-input text-left px-2.5 py-1.5" /></div>
            </div>
            <div id="calc3Output" class="rounded-lg bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 p-2.5 font-mono"></div>
            <button type="button" id="sendSpringToSimBtn" class="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-600 text-white font-semibold transition">⚡ ส่งค่าสปริง k_θ และ θ_eq นี้เข้าห้องจำลอง RK4!</button>
          </div>
        </div>
      </div>
    `;

    // Blueprint view switch
    container.querySelectorAll('.bp-view-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const isSide = btn.dataset.bp === 'side';
        document.getElementById('bpSideView').classList.toggle('hidden', !isSide);
        document.getElementById('bpTopView').classList.toggle('hidden', isSide);
        container.querySelectorAll('.bp-view-btn').forEach(b => {
          b.className = 'bp-view-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition';
        });
        btn.className = 'bp-view-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-700 text-white transition';
      });
    });

    // BOM tier switch
    function renderBom(tier) {
      const tbody = document.getElementById('bomTableBody');
      const hdr = document.getElementById('bomTierHeader');
      hdr.textContent = tier === 'A' ? 'วัสดุแนะนำ (ชุด A: งบประหยัด ~150–300 บาท)' : 'วัสดุแนะนำ (ชุด B: ระดับแข่งขัน ~600–1,200 บาท)';
      tbody.innerHTML = BOM_ITEMS.map(item => `
        <tr class="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
          <td class="py-3 px-3.5 font-bold text-slate-900 dark:text-white align-top">${item.name}<div class="text-[10px] font-normal text-slate-400 mt-0.5">📍 ${item.source}</div></td>
          <td class="py-3 px-3.5 align-top">${tier === 'A' ? item.tierA : item.tierB}</td>
          <td class="py-3 px-3.5 font-mono text-[11px] align-top text-indigo-800 dark:text-indigo-300">${item.dims}<div class="text-slate-500 dark:text-slate-400 mt-0.5 font-sans">⚖️ ${item.weight}</div></td>
          <td class="py-3 px-3.5 align-top text-amber-900 dark:text-amber-200">${item.tip}</td>
        </tr>
      `).join('');
    }
    renderBom('A');

    container.querySelectorAll('.bom-tier-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tier = btn.dataset.tier;
        container.querySelectorAll('.bom-tier-btn').forEach(b => {
          b.className = 'bom-tier-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 transition';
        });
        btn.className = tier === 'A'
          ? 'bom-tier-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white transition'
          : 'bom-tier-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-700 text-white transition';
        renderBom(tier);
      });
    });

    // Checklist persistence
    container.querySelectorAll('.diy-check').forEach(cb => {
      cb.addEventListener('change', () => {
        savedChecks[cb.dataset.stepId] = cb.checked;
        try { localStorage.setItem('iypt_diy_checks', JSON.stringify(savedChecks)); } catch (_) {}
        const label = cb.closest('label');
        if (cb.checked) {
          label.className = 'flex items-start gap-3 p-3.5 rounded-xl border border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/30 cursor-pointer hover:border-teal-400 transition';
        } else {
          label.className = 'flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 cursor-pointer hover:border-teal-400 transition';
        }
        const cnt = CHECKLIST_STEPS.filter(s => savedChecks[s.id]).length;
        document.getElementById('diyProgressCount').textContent = cnt;
      });
    });
    const resetChecks = document.getElementById('resetDiyChecksBtn');
    if (resetChecks) {
      resetChecks.addEventListener('click', () => {
        savedChecks = {};
        try { localStorage.removeItem('iypt_diy_checks'); } catch (_) {}
        renderDiyTab(container);
        if (window.FallingBookApp.renderMathIn) window.FallingBookApp.renderMathIn(container);
      });
    }

    // Calculator 1: Pantaleone mass & tau_f
    function updateCalc1() {
      const L = Math.max(0.05, parseFloat(document.getElementById('calcL').value || 21) / 100);
      const W = Math.max(0.05, parseFloat(document.getElementById('calcW').value || 28) / 100);
      const mRead = Math.max(0.5, parseFloat(document.getElementById('calcMread').value || 75));
      const slipDeg = Math.min(89.9, Math.max(10, parseFloat(document.getElementById('calcSlip').value || 88.5)));
      const mKg = (2 * mRead) / 1000;
      const sigma = mKg / (L * W);
      const Ip = (mKg * L * L) / 3;
      const tauF = 0.5 * mKg * 9.81 * L * Math.cos(slipDeg * Math.PI / 180);
      document.getElementById('calc1Output').innerHTML = `
        <div>• มวลปกจริง $m \\approx 2 m_{\\text{read}}$ = <strong class="text-indigo-700 dark:text-indigo-300">${(mKg * 1000).toFixed(1)} g</strong> (${mKg.toFixed(4)} kg)</div>
        <div>• ความหนาแน่นเชิงพื้นที่ $\\sigma$ = <strong class="text-teal-700 dark:text-teal-300">${sigma.toFixed(2)} kg/m²</strong></div>
        <div>• โมเมนต์ความเฉื่อย $I_p$ = <strong>${Ip.toExponential(2)} kg·m²</strong></div>
        <div>• แรงเสียดทานบานพับ $\\tau_f$ = <strong class="text-rose-700 dark:text-rose-300">${(tauF * 1000).toFixed(2)} mN·m</strong></div>
      `;
      if (window.FallingBookApp.renderMathIn) window.FallingBookApp.renderMathIn(document.getElementById('calc1Output'));
    }
    ['calcL', 'calcW', 'calcMread', 'calcSlip'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', updateCalc1);
    });
    updateCalc1();

    const sendBtn = document.getElementById('sendCalcToSimBtn');
    if (sendBtn) {
      sendBtn.addEventListener('click', () => {
        const L = Math.min(0.40, Math.max(0.10, parseFloat(document.getElementById('calcL').value || 21) / 100));
        const W = Math.min(0.50, Math.max(0.10, parseFloat(document.getElementById('calcW').value || 28) / 100));
        const mKg = Math.min(0.50, Math.max(0.004, (2 * parseFloat(document.getElementById('calcMread').value || 75)) / 1000));
        const slipDeg = Math.min(89.9, Math.max(10, parseFloat(document.getElementById('calcSlip').value || 88.5)));
        const tauF = Math.min(0.04, 0.5 * mKg * 9.81 * L * Math.cos(slipDeg * Math.PI / 180));
        if (window.FallingBookApp.applyParamsToSim) {
          window.FallingBookApp.applyParamsToSim({ L, W, m: mKg, tauF });
        }
      });
    }

    // Calculator 2: Phone IMU inertia correction
    function updateCalc2() {
      const mC = Math.max(1, parseFloat(document.getElementById('imuCoverM').value || 150)) / 1000;
      const L = Math.max(5, parseFloat(document.getElementById('imuCoverL').value || 21)) / 100;
      const mP = Math.max(1, parseFloat(document.getElementById('imuPhoneM').value || 175)) / 1000;
      const d = Math.max(1, parseFloat(document.getElementById('imuPhoneD').value || 5)) / 100;
      const Lphone = 0.075; // width along cover direction (~7.5 cm when phone placed parallel to spine)
      const Ip = (mC * L * L) / 3;
      const Iphone = mP * d * d + (mP * Lphone * Lphone) / 12;
      const Itot = Ip + Iphone;
      const pct = (Iphone / Ip) * 100;
      document.getElementById('calc2Output').innerHTML = `
        <div>• โมเมนต์ความเฉื่อยปกเปล่า $I_p$ = <strong>${Ip.toExponential(2)} kg·m²</strong></div>
        <div>• ความเฉื่อยที่มือถือเพิ่ม $I_{\\text{phone}}$ = <strong class="text-amber-700 dark:text-amber-300">${Iphone.toExponential(2)} kg·m²</strong> (+${pct.toFixed(1)}%)</div>
        <div>• ความเฉื่อยรวม $I_{\\text{total}}$ = <strong class="text-rose-700 dark:text-rose-300">${Itot.toExponential(2)} kg·m²</strong></div>
        <div class="font-sans text-[11px] pt-1 ${pct > 40 ? 'text-rose-700 dark:text-rose-300' : 'text-emerald-700 dark:text-emerald-300'}">${pct > 40 ? '⚠️ มือถือเปลี่ยนความเฉื่อยเกิน 40%! ควรขยับมือถือชิดสันให้มากที่สุดหรือใช้กล้อง High-Speed แทน' : '✅ ผลกระทบอยู่ในเกณฑ์คุมได้ แต่ต้องใส่ I_total และทอร์กมือถือลงในสมการทฤษฎีด้วย'}</div>
      `;
      if (window.FallingBookApp.renderMathIn) window.FallingBookApp.renderMathIn(document.getElementById('calc2Output'));
    }
    ['imuCoverM', 'imuCoverL', 'imuPhoneM', 'imuPhoneD'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', updateCalc2);
    });
    updateCalc2();

    // Calculator 3: Crease spring k_theta from resting angle
    function updateCalc3() {
      const m = Math.max(1, parseFloat(document.getElementById('c3M')?.value || 70)) / 1000;
      const L = Math.max(5, parseFloat(document.getElementById('c3L')?.value || 21)) / 100;
      const restDeg = Math.max(0, parseFloat(document.getElementById('c3Rest')?.value || 16));
      const eqDeg = Math.max(restDeg + 1, parseFloat(document.getElementById('c3Eq')?.value || 32));
      const tauG = 0.5 * m * 9.81 * L * Math.cos(restDeg * Math.PI / 180);
      const dRad = (eqDeg - restDeg) * Math.PI / 180;
      const kTheta = tauG / Math.max(dRad, 1e-4);
      const out = document.getElementById('calc3Output');
      if (out) {
        out.innerHTML = `• ทอร์กโน้มถ่วงที่มุมค้าง $\\tau_g(${restDeg}^\\circ)$ = <strong>${(tauG * 1000).toFixed(1)} mN·m</strong> &nbsp;|&nbsp; • ความแข็งสปริงสัน $k_\\theta$ = <strong class="text-purple-700 dark:text-purple-300">${(kTheta * 1000).toFixed(1)} mN·m/rad</strong> (${kTheta.toFixed(3)} N·m/rad)`;
        if (window.FallingBookApp.renderMathIn) window.FallingBookApp.renderMathIn(out);
      }
      return { m, L, kTheta, eqDeg };
    }
    ['c3M', 'c3L', 'c3Rest', 'c3Eq'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', updateCalc3);
    });
    updateCalc3();

    document.getElementById('sendSpringToSimBtn')?.addEventListener('click', () => {
      const r = updateCalc3();
      if (window.FallingBookApp.applyParamsToSim) {
        window.FallingBookApp.applyParamsToSim({
          m: Math.min(0.5, Math.max(0.004, r.m)),
          L: Math.min(0.4, Math.max(0.1, r.L)),
          kTheta: Math.min(0.5, r.kTheta),
          thetaEqDeg: Math.min(45, r.eqDeg),
          restitution: 0.25,
        });
      }
    });

    if (window.FallingBookApp.renderMathIn) window.FallingBookApp.renderMathIn(container);
  }

  window.FallingBookApp.LabDiy = {
    BOM_ITEMS,
    CHECKLIST_STEPS,
    renderDiyTab,
  };
})();

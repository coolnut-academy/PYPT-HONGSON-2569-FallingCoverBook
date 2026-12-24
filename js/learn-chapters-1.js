/* ==========================================================================
   js/learn-chapters-1.js
   Learn Mode Chapters 0 to 3:
   - Ch 0: รู้จักฟิสิกส์สัประยุทธ์ (PYPT/IYPT) & แกะโจทย์ #17 + โพลทายผล
   - Ch 1: คลังคำอ่านสัญลักษณ์กรีก & คณิตศาสตร์ (อ่านเป็นก่อนเรียน!) + มินิเกมทายคำอ่าน
   - Ch 2: คณิตศาสตร์คู่กายแบบเห็นภาพ (เรเดียน, sin/cos, ดิฟจากกล้อง 240fps, อินทิกรัลซอยแท่ง)
   - Ch 3: ฟิสิกส์การหมุน + โมเดลสุญญากาศ + ปริศนาปล่องไฟล้ม (Falling Chimney)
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

  function registerChaptersPart1() {
    const { c, eq } = getHelpers();

    // ==================== CHAPTER 0 ====================
    window.FallingBookApp.LearnChapters.push({
      id: 'ch0',
      num: 0,
      badge: 'ปูพื้นฐาน',
      badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
      shortTitle: 'รู้จัก PYPT & แกะโจทย์ #17',
      title: 'บทที่ 0: รู้จักฟิสิกส์สัประยุทธ์ (PYPT / IYPT) และแกะโจทย์ Falling Book Cover',
      subtitle: 'ไม่ต้องเก่งฟิสิกส์มาก่อน! เริ่มจากเข้าใจว่างานแข่งนี้คืออะไร และโจทย์ข้อ 17 ซ่อนความลับอะไรไว้',
      renderHtml: () => `
        <div class="space-y-6">
          <!-- Friendly Welcome Banner -->
          <div class="rounded-2xl bg-gradient-to-br from-indigo-50 via-white to-teal-50/60 dark:from-indigo-950/50 dark:via-slate-900 dark:to-teal-950/30 border border-indigo-200 dark:border-indigo-900 p-5 sm:p-6">
            <div class="flex items-start gap-3">
              <div class="text-3xl shrink-0">👋</div>
              <div class="space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <h3 class="text-base sm:text-lg font-extrabold text-indigo-950 dark:text-indigo-200">ยินดีต้อนรับสู่คอร์ส “จาก 0 สู่เวทีฟิสิกส์สัประยุทธ์”</h3>
                <p>
                  ถ้าเปิดมาแล้วเห็นสมการที่มีอักษรกรีกอย่าง ${c('theta', true)} ${c('omega', true)} ${c('tau', true)} แล้วรู้สึกว่า <em>“ยังอ่านไม่ออกหรือไม่คุ้นเลย จะเริ่มตรงไหนดี?”</em> — <strong>เริ่มจากตรงนี้ได้เลยครับ!</strong> เว็บนี้ออกแบบมาเพื่อปูพื้นฐานแบบไม่ข้ามขั้น ตั้งแต่ <strong>“สัญลักษณ์นี้อ่านว่าอะไร”</strong>, <strong>“คณิตศาสตร์ตรงนี้แปลความหมายยังไง”</strong> ไปจนถึง <strong>“สร้างชุดทดลองเองแล้วขึ้นเวทีตอบกรรมการได้จริง!”</strong>
                </p>
                <p class="text-xs text-indigo-800 dark:text-indigo-300 font-semibold">
                  💡 ทริคลับ: สัญลักษณ์ทุกตัวที่มีเส้นประสีม่วง (เช่น ${c('theta', false)} หรือ ${c('rho', false)}) กดคลิกได้หมดเลย! เว็บจะบอกคำอ่านภาษาไทย + มีปุ่ม 🔊 กดฟังเสียงอ่านให้ด้วย หรือกดปุ่ม “📖 พจนานุกรมคำอ่าน” มุมล่างซ้ายได้ตลอดเวลา
                </p>
              </div>
            </div>
          </div>

          <!-- What is PYPT / IYPT -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 text-xs font-bold flex items-center justify-center">0.1</span>
              ฟิสิกส์สัประยุทธ์ (PYPT / IYPT) คือการแข่งแบบไหน?
            </h3>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong>IYPT</strong> (อ่านว่า <em>ไอ-วาย-พี-ที</em> = International Young Physicists’ Tournament) และ <strong>PYPT</strong> (ระดับประเทศไทย) ไม่ใช่การนั่งทำข้อสอบกากบาทครับ! แต่มันคือ <strong>“การทำโครงงานวิจัยฟิสิกส์จริง ๆ”</strong> จากโจทย์ปลายเปิด 17 ข้อ แล้วมา <strong>โต้วาทีทางวิทยาศาสตร์ (Physics Fight)</strong> กันบนเวที แบ่งเป็น 3 ฝ่าย ${c('iypt_roles', false)}:
            </p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div class="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 p-4">
                <div class="font-extrabold text-indigo-900 dark:text-indigo-200">🎤 1. Reporter (ฝ่ายนำเสนอ)</div>
                <p class="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">มีเวลา 12 นาที เล่าให้กรรมการฟังว่า: <em>ปรากฏการณ์นี้เกิดจากอะไร? สมการทำนายว่ายังไง? เราออกแบบแลปพิสูจน์ยังไง? ผลทดลองตรงกับทฤษฎีแค่ไหน?</em></p>
              </div>
              <div class="rounded-xl bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-4">
                <div class="font-extrabold text-rose-900 dark:text-rose-200">🔍 2. Opponent (ฝ่ายซักค้าน)</div>
                <p class="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">ฟังการนำเสนอแล้วชี้จุดแข็ง-จุดอ่อน พร้อมตั้งคำถามเจาะลึก เช่น <em>“แน่ใจได้ไงว่าปกตกช้าเพราะอากาศ ไม่ใช่เพราะสันหนังสือฝืด?”</em></p>
              </div>
              <div class="rounded-xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 p-4">
                <div class="font-extrabold text-teal-900 dark:text-teal-200">⚖️ 3. Reviewer (ฝ่ายวิพากษ์)</div>
                <p class="text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">สรุปภาพรวมการถกเถียงของทั้งสองฝ่ายอย่างเป็นกลาง ว่าประเด็นไหนเคลียร์แล้ว ประเด็นไหนยังควรทดลองเพิ่ม</p>
              </div>
            </div>
          </div>

          <!-- Interactive Prediction Poll -->
          <div class="rounded-2xl border-2 border-amber-300 dark:border-amber-700 bg-amber-50/60 dark:bg-amber-950/30 p-5 sm:p-6 space-y-3">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-bold">ลองทายก่อนเรียน!</span>
              <h3 class="text-base font-bold text-amber-950 dark:text-amber-100">คำถามชวนคิด: ปกหนัก vs ปกเบา ใครปิดถึงพื้นก่อน?</h3>
            </div>
            <p class="text-sm text-slate-700 dark:text-slate-200">
              สมมติเรามีปกหนังสือ 2 แผ่นขนาดเท่ากันเป๊ะ ($21 \\times 28\\text{ cm}$) วางราบแล้วเปิดค้างไว้ที่มุม $60^\\circ$ พร้อมกัน:
              <br/>• <strong>แผ่น A:</strong> ปกหนังสือเรียนแข็ง หนัก <strong>150 กรัม</strong>
              <br/>• <strong>แผ่น B:</strong> ปกกระดาษอ่อนบาง หนักแค่ <strong>6 กรัม</strong>
              <br/>ถ้าปล่อยมือพร้อมกันในห้องเรียนปกติ คิดว่าจะเกิดอะไรขึ้น?
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5" id="ch0PollOptions">
              <button type="button" data-poll="same" class="ch0-poll-btn text-left p-3 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 hover:bg-amber-100/70 dark:hover:bg-amber-900/40 text-xs sm:text-sm font-medium transition">
                <strong>A.</strong> ปิดพร้อมกันเป๊ะ! เพราะกาลิเลโอบอกว่าวัตถุหนัก-เบาตกเร็วเท่ากัน
              </button>
              <button type="button" data-poll="heavy" class="ch0-poll-btn text-left p-3 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 hover:bg-amber-100/70 dark:hover:bg-amber-900/40 text-xs sm:text-sm font-medium transition">
                <strong>B.</strong> แผ่น A (หนัก 150 g) ปิดเร็วกว่ามาก ส่วนแผ่น B จะชะลอเหมือนมีเบาะลมรองไว้
              </button>
              <button type="button" data-poll="light" class="ch0-poll-btn text-left p-3 rounded-xl border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 hover:bg-amber-100/70 dark:hover:bg-amber-900/40 text-xs sm:text-sm font-medium transition">
                <strong>C.</strong> แผ่น B (เบา 6 g) ปิดเร็วกว่า เพราะมันเบาเลยหมุนง่ายกว่า
              </button>
            </div>
            <div id="ch0PollResult" class="hidden rounded-xl p-4 text-xs sm:text-sm leading-relaxed border"></div>
          </div>

          <!-- Word-by-Word Problem Statement Breakdown -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 text-xs font-bold flex items-center justify-center">0.2</span>
              แกะโจทย์ข้อ 17 คำต่อคำ (Operational Definitions)
            </h3>
            <blockquote class="border-l-4 border-indigo-600 pl-4 py-2.5 bg-slate-50 dark:bg-slate-800/70 rounded-r-xl">
              <p class="text-sm sm:text-base font-bold text-slate-900 dark:text-white italic">
                “A <span class="text-indigo-700 dark:text-indigo-300 underline decoration-dotted">book</span> is placed <span class="text-teal-700 dark:text-teal-300 underline decoration-dotted">horizontally</span>, and the <span class="text-amber-700 dark:text-amber-300 underline decoration-dotted">partially open</span> <span class="text-rose-700 dark:text-rose-300 underline decoration-dotted">cover</span> is allowed to fall. <span class="text-purple-700 dark:text-purple-300 underline decoration-dotted">Investigate the motion</span> of the falling book cover.”
              </p>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">
                แปลไทย: “วางหนังสือในแนวราบ เปิดปกค้างไว้บางส่วนแล้วปล่อยให้ตกลงมา จงศึกษาการเคลื่อนที่ของปกหนังสือที่กำลังตก” — 40th IYPT 2027 Problem 17
              </p>
            </blockquote>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              เวลาขึ้นเวที กรรมการจะชอบถามว่า <em>“คำกว้าง ๆ ในโจทย์ คุณนิยามชัดเจนแค่ไหน?”</em> เราจึงต้องกำหนด <strong>นิยามเชิงปฏิบัติการ (Operational Definitions)</strong> 4 ข้อนี้ตั้งแต่สไลด์แรก:
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div class="rounded-xl bg-rose-50/50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 p-3.5">
                <div class="font-bold text-rose-900 dark:text-rose-200">1. “cover” (ปกหนังสือ)</div>
                <p class="text-slate-700 dark:text-slate-300 mt-1">แผ่นสี่เหลี่ยมแข็งสม่ำเสมอ ยาว ${c('LWm', false)} ($L$ = สันถึงปลายปก, $W$ = ตามแนวสัน), มวล $m$, ความหนาแน่นเชิงพื้นที่ ${c('sigma', true)} = $m/(LW)$ ต้องตรวจว่าปกไม่แอ่นงอ (rigid)</p>
              </div>
              <div class="rounded-xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 p-3.5">
                <div class="font-bold text-indigo-900 dark:text-indigo-200">2. “book / horizontally” (ฐานและแนวราบ)</div>
                <p class="text-slate-700 dark:text-slate-300 mt-1">วางบนโต๊ะที่วัดระดับน้ำแล้ว ($\\pm 0.2^\\circ$) แยกศึกษาทั้ง <strong>พื้นแข็งเรียบ</strong> (ควบคุมง่าย) vs <strong>ปึกกระดาษจริง</strong> (ยุบได้/มีรูพรุน) และระบุชัดว่าขอบข้าง <strong>เปิดโล่ง</strong> หรือ <strong>ปิดผนังข้าง</strong></p>
              </div>
              <div class="rounded-xl bg-amber-50/50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-3.5">
                <div class="font-bold text-amber-900 dark:text-amber-200">3. “partially open” (เปิดบางส่วน)</div>
                <p class="text-slate-700 dark:text-slate-300 mt-1">มุมปล่อยเริ่มต้น ${c('theta0', true)} อยู่ในช่วง $0^\\circ < \\theta_0 < 90^\\circ$ (เกิน $90^\\circ$ ปกหงายไปอีกฝั่ง) และต้องไม่ใกล้ $90^\\circ$ เกินจนค้างเพราะแรงเสียดทานสัน ${c('tau_f', false)}</p>
              </div>
              <div class="rounded-xl bg-purple-50/50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900 p-3.5">
                <div class="font-bold text-purple-900 dark:text-purple-200">4. “Investigate the motion” (วัดอะไรบ้าง?)</div>
                <p class="text-slate-700 dark:text-slate-300 mt-1">ไม่ได้จับแค่นาฬิกาจับเวลา! แต่ต้องวัดเส้นทางตลอดการตก: มุม ${c('theta', false)}$(t)$, ความเร็วเชิงมุม ${c('omega', false)}$(t)$, ความเร็วสูงสุด $\\Omega_{\\max}$, และเวลาปิดถึงเกณฑ์ชัดเจน เช่น $T_{1^\\circ}$ (มุม $1^\\circ$)</p>
              </div>
            </div>
          </div>

          <!-- 4 Big Physics Highlights -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
              <div class="text-[11px] font-bold text-slate-500">ความลับที่ 1 · Falling Chimney</div>
              <div class="text-2xl font-extrabold font-mono text-indigo-800 dark:text-indigo-300 mt-1">35.3°</div>
              <p class="text-xs text-slate-600 dark:text-slate-400 mt-1">ปล่อยต่ำกว่ามุมนี้ ปลายปกจะตก <strong>เร็วกว่าลูกบอลตกอิสระ ($a_y > g$)</strong>!</p>
            </div>
            <div class="rounded-2xl bg-teal-50/60 dark:bg-teal-950/35 border border-teal-200 dark:border-teal-800 p-4">
              <div class="text-[11px] font-bold text-teal-700 dark:text-teal-300">ความลับที่ 2 · เบาะอากาศ</div>
              <div class="text-2xl font-extrabold font-mono text-teal-900 dark:text-teal-100 mt-1">$J \\propto \\theta^{-1}$</div>
              <p class="text-xs text-teal-900/80 dark:text-teal-200/80 mt-1">กลไกหลักในหนังสือทั่วไป: อากาศมีมวล! ต้องออกแรงดันอากาศพุ่งออก</p>
            </div>
            <div class="rounded-2xl bg-amber-50/60 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 p-4">
              <div class="text-[11px] font-bold text-amber-700 dark:text-amber-300">ความลับที่ 3 · ความหนืด</div>
              <div class="text-2xl font-extrabold font-mono text-amber-900 dark:text-amber-100 mt-1">$\\tau_v \\propto \\theta^{-3}$</div>
              <p class="text-xs text-amber-900/80 dark:text-amber-200/80 mt-1">แรงหนืดเด่นเฉพาะช่องแคบสุด ๆ หรือตอนแช่ในน้ำมัน/กลีเซอรีน</p>
            </div>
            <div class="rounded-2xl bg-rose-50/60 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800 p-4">
              <div class="text-[11px] font-bold text-rose-700 dark:text-rose-300">ความลับที่ 4 · ปกเบาสุดขีด</div>
              <div class="text-2xl font-extrabold font-mono text-rose-900 dark:text-rose-100 mt-1">$\\mathrm{sech}^2$</div>
              <p class="text-xs text-rose-900/80 dark:text-rose-200/80 mt-1">สูตร Pantaleone (2024): ลมพุ่งออกคงที่ $2\\sqrt{\\sigma g/\\rho_a}$</p>
            </div>
          </div>
        </div>
      `,
      onMount: () => {
        const resBox = document.getElementById('ch0PollResult');
        document.querySelectorAll('.ch0-poll-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const pick = btn.dataset.poll;
            resBox.classList.remove('hidden');
            if (pick === 'heavy') {
              resBox.className = 'rounded-xl p-4 text-xs sm:text-sm leading-relaxed border bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-950 dark:text-emerald-100';
              resBox.innerHTML = `<strong>🎉 เยี่ยมมาก! ตอบถูกเผงเลยครับ!</strong> ในห้องที่มีอากาศ แผ่น A (150 g) จะปิดเร็วกว่าแผ่น B (6 g) มาก เพราะตอนปกตกลงมา อากาศที่ติดอยู่ใต้ปกต้องถูกบีบพุ่งหนีออกทางขอบ ปกที่เบาจะถูก <strong>“เบาะอากาศ”</strong> ดันเบรกจนค่อย ๆ ร่อนปิดช้า ๆ <em>แต่ที่น่าทึ่งยิ่งกว่าคือ... ถ้าเอาไปทดลองในอวกาศ (สุญญากาศ) คำตอบจะเปลี่ยนเป็นข้อ A คือปิดพร้อมกันเป๊ะ!</em> (เดี๋ยวเราไปพิสูจน์ในบทที่ 3 และลองกดดูในห้องจำลองกัน!)`;
            } else if (pick === 'same') {
              resBox.className = 'rounded-xl p-4 text-xs sm:text-sm leading-relaxed border bg-indigo-50 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-700 text-indigo-950 dark:text-indigo-100';
              resBox.innerHTML = `<strong>🧠 สัญชาตญาณฟิสิกส์ดีมาก — ถูกในสุญญากาศ แต่ในห้องเรียนจริงผิดคาดครับ!</strong> ในสุญญากาศ มวล $m$ ตัดกันจริง ๆ ทำให้ปิดพร้อมกันเป๊ะ <em>แต่ในโลกจริงมีอากาศอยู่ใต้ปก!</em> ปกเบา 6 g แทบไม่มีแรงพอจะดันอากาศหนี จึงโดนเบาะอากาศเบรกจนตกช้ากว่าปก 150 g เกือบ 2–3 เท่า! (คำตอบที่ถูกในห้องเรียนคือ <strong>ข้อ B</strong> ครับ)`;
            } else {
              resBox.className = 'rounded-xl p-4 text-xs sm:text-sm leading-relaxed border bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-700 text-rose-950 dark:text-rose-100';
              resBox.innerHTML = `<strong>💡 น่าคิดมากครับ แต่ความจริงกลับตรงข้าม!</strong> แม้แผ่น B จะเบา (หมุนง่าย) แต่แรงโน้มถ่วง $mg$ ที่ดึงมันลงมาก็เบากว่าด้วยถึง 25 เท่า! พอเจออากาศใต้ปกคอยดันต้าน แผ่นเบาเลยสู้แรงลมไม่ไหว ชะลอจนแทบลอยอืด ส่วนแผ่น A ที่หนักกว่าจะ “บดอากาศ” ทะลุลงมาปิดได้เร็วกว่ามาก (คำตอบที่ถูกคือ <strong>ข้อ B</strong> ครับ!)`;
            }
            if (window.FallingBookApp.renderMathIn) window.FallingBookApp.renderMathIn(resBox);
          });
        });
      },
    });

    // ==================== CHAPTER 1 ====================
    window.FallingBookApp.LearnChapters.push({
      id: 'ch1',
      num: 1,
      badge: 'ปูพื้นฐาน',
      badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
      shortTitle: 'คลังคำอ่านสัญลักษณ์ & เสียง',
      title: 'บทที่ 1: อ่านสัญลักษณ์ให้ออกทุกตัว! (คอร์สอ่านกรีก & คณิต ฉบับจับมืออ่าน)',
      subtitle: 'อุปสรรคอันดับ 1 เวลาอ่านเปเปอร์ฟิสิกส์ไม่ใช่เนื้อหายาก แต่คือ “ยังไม่คุ้นกับคำอ่านของสัญลักษณ์ในสูตร” — มาปลดล็อกทุกตัวให้คล่องใน 5 นาที!',
      renderHtml: () => {
        const list = window.FallingBookApp.Glossary.LIST;
        const greek = list.filter(x => x.category === 'greek');
        const math = list.filter(x => x.category === 'math');
        const phys = list.filter(x => x.category === 'physics' || x.category === 'dimless');

        const makeCards = (items) => items.map(it => `
          <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 flex flex-col justify-between gap-2 hover:border-indigo-400 transition">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2.5">
                <div class="min-w-[46px] h-11 px-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-base font-bold text-indigo-900 dark:text-indigo-200 shrink-0">
                  $${it.symbolTex}$
                </div>
                <div>
                  <div class="text-xs font-extrabold text-indigo-700 dark:text-indigo-300">อ่านว่า: “${it.thaiRead}”</div>
                  <div class="text-xs font-bold text-slate-900 dark:text-white">${it.title}</div>
                </div>
              </div>
              <button type="button" data-read-aloud="${it.speechText}" class="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-900/60 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-200 text-xs shrink-0" title="ฟังเสียงอ่าน">🔊</button>
            </div>
            <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${it.kidMeaning}</p>
            <div class="text-[11px] text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/30 rounded-lg px-2.5 py-1.5">🎯 ${it.analogy}</div>
          </div>
        `).join('');

        return `
        <div class="space-y-6">
          <div class="rounded-2xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/60 dark:bg-indigo-950/35 p-5 text-sm text-indigo-950 dark:text-indigo-100 leading-relaxed">
            <strong>🧠 กฎทองของการเรียนฟิสิกส์:</strong> สมองมนุษย์จำสิ่งที่ “อ่านออกเสียงไม่ได้” ได้แย่มาก! เวลาเห็น <code>θ</code> ถ้าสมองนึกว่า <em>“ตัวไข่มีขีดกลาง”</em> สมองจะเหนื่อยทันที แต่ถ้าอ่านในใจได้ว่า <strong>“ธี-ตา = มุมเปิดปก”</strong> และเห็น <code>θ̇</code> อ่านว่า <strong>“ธี-ตา-ดอต = ความเร็วในการเปลี่ยนมุม”</strong> สูตรทั้งหน้าจะกลายเป็นภาษาไทยธรรมดาทันที!
          </div>

          <!-- Group 1: Greek letters -->
          <div>
            <h3 class="text-base font-extrabold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-md bg-indigo-600 text-white text-xs">ชุดที่ 1</span>
              อักษรกรีกทั้งหมดที่ใช้ในโจทย์นี้ (กดปุ่ม 🔊 ฟังเสียงได้เลย!)
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${makeCards(greek)}</div>
          </div>

          <!-- Group 2: Scary Math Signs -->
          <div>
            <h3 class="text-base font-extrabold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-md bg-rose-600 text-white text-xs">ชุดที่ 2</span>
              เครื่องหมายคณิตศาสตร์ที่ดูน่ากลัว (แต่ความหมายง่ายนิดเดียว!)
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${makeCards(math)}</div>
          </div>

          <!-- Group 3: Physics quantities -->
          <div>
            <h3 class="text-base font-extrabold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-md bg-teal-600 text-white text-xs">ชุดที่ 3</span>
              ตัวแปรฟิสิกส์และตัวเลขไร้มิติประจำโจทย์ Falling Book Cover
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${makeCards(phys)}</div>
          </div>

          <!-- Scientific Notation Crash Box -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h3 class="text-base font-bold text-slate-900 dark:text-white">🔢 แถมพิเศษ: วิธีอ่าน “สัญกรณ์วิทยาศาสตร์ ($a \\times 10^n$)” และ “หน่วย SI”</h3>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3.5 border border-slate-200 dark:border-slate-700">
                <div class="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300">$1.81 \\times 10^{-5}$</div>
                <div class="font-bold text-slate-800 dark:text-slate-100 mt-1">อ่านว่า: “หนึ่งจุดแปดหนึ่ง คูณ สิบกำลังลบห้า”</div>
                <p class="text-slate-600 dark:text-slate-400 mt-1">เลขชี้กำลังติดลบ = เลื่อนจุดไปทางซ้าย 5 ครั้ง ได้ <code>0.0000181</code> (เลขเล็กจิ๋วมาก = ความหนืดอากาศ)</p>
              </div>
              <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3.5 border border-slate-200 dark:border-slate-700">
                <div class="font-mono text-sm font-bold text-teal-700 dark:text-teal-300">แปลงหน่วยก่อนเข้าสูตร!</div>
                <div class="font-bold text-slate-800 dark:text-slate-100 mt-1">สูตรฟิสิกส์ชอบ เมตร (m) & กิโลกรัม (kg)</div>
                <p class="text-slate-600 dark:text-slate-400 mt-1">• $21\\text{ cm} = 0.21\\text{ m}$ (หาร 100)<br/>• $0.5\\text{ mm} = 0.0005\\text{ m}$ (หาร 1,000)<br/>• $150\\text{ g} = 0.15\\text{ kg}$ (หาร 1,000)</p>
              </div>
              <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3.5 border border-slate-200 dark:border-slate-700">
                <div class="font-mono text-sm font-bold text-amber-700 dark:text-amber-300">เลขชี้กำลังติดลบ ($\\theta^{-1}, \\theta^{-3}$)</div>
                <div class="font-bold text-slate-800 dark:text-slate-100 mt-1">อ่านว่า: “ธีตา กำลังลบหนึ่ง / ลบสาม”</div>
                <p class="text-slate-600 dark:text-slate-400 mt-1">แปลว่า <strong>กลับเศษเป็นส่วน!</strong><br/>• $\\theta^{-1} = \\frac{1}{\\theta}$ (มุมเล็กลง 2 เท่า → ค่าพุ่ง 2 เท่า)<br/>• $\\theta^{-3} = \\frac{1}{\\theta^3}$ (มุมเล็กลง 2 เท่า → ค่าพุ่ง $2^3 = 8$ เท่า!)</p>
              </div>
            </div>
          </div>

          <!-- Interactive Symbol Reading Flash-Quiz -->
          <div class="rounded-2xl border-2 border-indigo-300 dark:border-indigo-700 bg-gradient-to-br from-indigo-50/80 to-white dark:from-indigo-950/40 dark:to-slate-900 p-5 sm:p-6">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <span class="px-2.5 py-0.5 rounded-full bg-indigo-700 text-white text-[11px] font-bold">มินิเกมฝึกอ่าน!</span>
                <h3 class="text-base font-extrabold text-slate-900 dark:text-white mt-1">🎮 ทดสอบอ่านสัญลักษณ์ให้คล่อง (Flash-Card Quiz)</h3>
              </div>
              <div class="text-xs font-mono font-bold px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-700">
                คะแนน: <span id="symQuizScore" class="text-emerald-600 dark:text-emerald-400">0</span> / <span id="symQuizTotal">0</span>
              </div>
            </div>
            <div id="symQuizStage" class="space-y-3"></div>
          </div>
        </div>
        `;
      },
      onMount: () => {
        const pool = window.FallingBookApp.Glossary.LIST.filter(x => x.category !== 'iypt');
        let score = 0, total = 0;

        function nextQuestion() {
          const stage = document.getElementById('symQuizStage');
          if (!stage) return;
          const ans = pool[Math.floor(Math.random() * pool.length)];
          const distractors = [];
          const shuffled = [...pool].filter(x => x.id !== ans.id).sort(() => Math.random() - 0.5);
          for (let i = 0; i < 3 && i < shuffled.length; i++) distractors.push(shuffled[i]);
          const choices = [ans, ...distractors].sort(() => Math.random() - 0.5);

          stage.innerHTML = `
            <div class="flex flex-col sm:flex-row items-center gap-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
              <div class="w-24 h-20 rounded-2xl bg-indigo-100/80 dark:bg-indigo-950 border border-indigo-300 dark:border-indigo-700 flex items-center justify-center text-3xl font-bold text-indigo-900 dark:text-indigo-200 shrink-0">
                $${ans.symbolTex}$
              </div>
              <div class="text-center sm:text-left">
                <div class="text-xs text-slate-500 dark:text-slate-400">คำถาม: สัญลักษณ์นี้ <strong>อ่านว่าอะไร</strong> และ <strong>หมายถึงอะไร</strong>?</div>
                <button type="button" data-read-aloud="${ans.speechText}" class="mt-2 px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 transition">🔊 ใบ้ด้วยเสียงอ่าน</button>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5" id="symQuizChoices">
              ${choices.map(ch => `
                <button type="button" data-cid="${ch.id}" class="sym-q-choice text-left p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-500 text-xs transition">
                  <div class="font-extrabold text-indigo-800 dark:text-indigo-300">“${ch.thaiRead}”</div>
                  <div class="text-slate-600 dark:text-slate-300 mt-0.5">${ch.title}</div>
                </button>
              `).join('')}
            </div>
            <div id="symQuizFeedback" class="hidden rounded-xl p-3 text-xs"></div>
          `;
          if (window.FallingBookApp.renderMathIn) window.FallingBookApp.renderMathIn(stage);

          let answered = false;
          stage.querySelectorAll('.sym-q-choice').forEach(btn => {
            btn.addEventListener('click', () => {
              if (answered) return;
              answered = true;
              total++;
              const ok = btn.dataset.cid === ans.id;
              if (ok) score++;
              document.getElementById('symQuizScore').textContent = score;
              document.getElementById('symQuizTotal').textContent = total;
              const fb = document.getElementById('symQuizFeedback');
              fb.classList.remove('hidden');
              if (ok) {
                btn.classList.add('border-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-950/40');
                fb.className = 'rounded-xl p-3 text-xs bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100 flex flex-wrap items-center justify-between gap-2';
                fb.innerHTML = `<span>✅ <strong>ถูกต้อง!</strong> ${ans.plain} อ่านว่า “${ans.thaiRead}” — ${ans.kidMeaning}</span><button type="button" id="nextSymQBtn" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold shrink-0">ข้อต่อไป →</button>`;
              } else {
                btn.classList.add('border-rose-500', 'bg-rose-50', 'dark:bg-rose-950/40');
                fb.className = 'rounded-xl p-3 text-xs bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-100 flex flex-wrap items-center justify-between gap-2';
                fb.innerHTML = `<span>❌ <strong>เกือบแล้วครับ!</strong> คำตอบที่ถูกคือ <strong>“${ans.thaiRead}”</strong> (${ans.title})</span><button type="button" id="nextSymQBtn" class="px-3 py-1.5 rounded-lg bg-indigo-700 text-white font-semibold shrink-0">ลองข้อใหม่ →</button>`;
              }
              document.getElementById('nextSymQBtn').addEventListener('click', nextQuestion);
            });
          });
        }
        nextQuestion();
      },
    });

    // ==================== CHAPTER 2 ====================
    window.FallingBookApp.LearnChapters.push({
      id: 'ch2',
      num: 2,
      badge: 'คณิตคู่ฟิสิกส์',
      badgeColor: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200',
      shortTitle: 'คณิตศาสตร์ผ่านปกหนังสือ',
      title: 'บทที่ 2: คณิตศาสตร์คู่กายที่ต้องใช้ (ปูพื้นฐานทีละขั้นผ่านปกหนังสือจริง!)',
      subtitle: 'เข้าใจเรเดียน, ตรีโกณมิติ sin/cos, อนุพันธ์ (ดิฟ), อินทิกรัล (ซอยแท่ง) และลอการิทึม ด้วยภาพโต้ตอบที่ไม่ต้องท่องจำ',
      renderHtml: () => `
        <div class="space-y-6">
          <!-- 2.1 Radian + Trig Interactive Visual -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 text-xs font-bold flex items-center justify-center">2.1</span>
              มุมองศา vs เรเดียน (Radian) และตรีโกณมิติ ${c('sincos', false)} จากปกหนังสือ
            </h3>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              ในชีวิตประจำวันเราวัดมุมเป็น <strong>องศา ($^\\circ$)</strong> เช่น ครึ่งวงกลม = $180^\\circ$ แต่ในสูตรฟิสิกส์เราต้องใช้หน่วย <strong>เรเดียน (rad)</strong> ซึ่งนิยามว่า <em>“ความยาวส่วนโค้งที่ขอบปกกวาดไป หารด้วยความยาวปก $L$”</em> (ครึ่งวงกลม = $\\pi \\approx 3.1416\\text{ rad}$ ดังนั้น $1\\text{ rad} \\approx 57.3^\\circ$!)
            </p>
            ${eq({
              title: 'สูตรแปลงองศาเป็นเรเดียน และสามเหลี่ยมปกหนังสือ',
              latex: '\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\frac{\\pi}{180}, \\qquad \\text{เงาบนโต๊ะ} = L\\cos\\theta, \\qquad \\text{ความสูงปลายปก} = L\\sin\\theta',
              thaiReading: 'ธีตาหน่วยเรเดียน เท่ากับ ธีตาหน่วยองศา คูณ พาย ส่วน ร้อยแปดสิบ; ความยาวเงาบนโต๊ะ เท่ากับ แอล คอส ธีตา; ความสูงปลายปก เท่ากับ แอล ไซน์ ธีตา',
              breakdown: [
                { raw: 'π / 180', role: 'ตัวคูณแปลงหน่วย', detail: 'มีค่าประมาณ 0.01745 เช่น 60° × 0.01745 = 1.047 เรเดียน' },
                { symId: 'sincos', role: 'L cos θ และ L sin θ', detail: 'cos θ บอกระยะแนวนอน (แขนทอร์กแรงโน้มถ่วง!), sin θ บอกความสูง (พลังงานศักย์!)' },
              ],
            })}

            <!-- Interactive Trig & Small-Angle Explorer -->
            <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div class="md:col-span-6">
                <svg id="trigSvg" viewBox="0 0 320 200" class="w-full h-auto rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"></svg>
              </div>
              <div class="md:col-span-6 space-y-3 text-xs">
                <div>
                  <div class="flex justify-between font-bold mb-1">
                    <label for="ch2AngleSlider" class="text-slate-700 dark:text-slate-200">ลองเลื่อนมุมเปิดปก $\\theta$ (สมมติ $L = 20\\text{ cm}$):</label>
                    <span id="ch2AngleVal" class="font-mono text-indigo-700 dark:text-indigo-300">45°</span>
                  </div>
                  <input id="ch2AngleSlider" type="range" min="2" max="88" step="1" value="45" class="lab-slider w-full" />
                </div>
                <div class="grid grid-cols-2 gap-2 font-mono">
                  <div class="rounded-lg bg-white dark:bg-slate-900 p-2.5 border border-slate-200 dark:border-slate-700">
                    <div class="text-[10px] font-sans text-slate-500">มุมเรเดียน $\\theta$ (rad)</div>
                    <div id="ch2RadOut" class="text-sm font-bold text-indigo-700 dark:text-indigo-300">0.7854</div>
                  </div>
                  <div class="rounded-lg bg-white dark:bg-slate-900 p-2.5 border border-slate-200 dark:border-slate-700">
                    <div class="text-[10px] font-sans text-slate-500">ค่า $\\sin\\theta$ (เทียบกับ $\\theta$)</div>
                    <div id="ch2SinOut" class="text-sm font-bold text-rose-700 dark:text-rose-300">0.7071</div>
                  </div>
                  <div class="rounded-lg bg-white dark:bg-slate-900 p-2.5 border border-slate-200 dark:border-slate-700">
                    <div class="text-[10px] font-sans text-slate-500">เงาแนวนอน $L\\cos\\theta$</div>
                    <div id="ch2CosOut" class="text-sm font-bold text-teal-700 dark:text-teal-300">14.1 cm</div>
                  </div>
                  <div class="rounded-lg bg-white dark:bg-slate-900 p-2.5 border border-slate-200 dark:border-slate-700">
                    <div class="text-[10px] font-sans text-slate-500">ความสูงปลายปก $L\\sin\\theta$</div>
                    <div id="ch2HeightOut" class="text-sm font-bold text-amber-700 dark:text-amber-300">14.1 cm</div>
                  </div>
                </div>
                <div id="ch2SmallAngleMsg" class="rounded-lg p-2.5 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-200 leading-relaxed"></div>
              </div>
            </div>
          </div>

          <!-- 2.2 Derivative from 240 fps Video Frames -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg bg-rose-100 dark:bg-rose-900 text-rose-800 dark:text-rose-200 text-xs font-bold flex items-center justify-center">2.2</span>
              อนุพันธ์ / ดิฟ (${c('theta_dot', false)}, ${c('partial', false)}) แปลเป็นภาษากล้องมือถือ 240 fps!
            </h3>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              หลายคนมักสะดุดเวลาเห็นสัญลักษณ์ $\\frac{d\\theta}{dt}$ หรือ ${c('theta_dot', true)} — จริง ๆ มันก็คือสูตร <strong>“ความเร็ว = ระยะที่เปลี่ยน ÷ เวลาที่ใช้”</strong> ที่คุ้นเคยกันดี แค่เปลี่ยนจากระยะทางเป็นมุม แล้วใช้ช่วงเวลาสั้นนิดเดียวเหมือนภาพถ่าย 2 เฟรมติดกันจากกล้อง Slow-Motion!
            </p>
            ${eq({
              title: 'วิธีหาความเร็วเชิงมุมจากวิดีโอ 2 เฟรมติดกัน (แนวคิดของอนุพันธ์)',
              latex: '\\Omega = -\\dot{\\theta} = -\\frac{d\\theta}{dt} \\approx \\frac{\\theta_{\\text{เฟรมก่อน}} - \\theta_{\\text{เฟรมหลัง}}}{\\Delta t}',
              thaiReading: 'โอเมกา เท่ากับ ลบ ธีตาดอต เท่ากับ ลบ ดี-ธีตา บาย ดี-ที มีค่าประมาณ มุมเฟรมก่อน ลบ มุมเฟรมหลัง หารด้วย เดลตา-ที',
              breakdown: [
                { symId: 'omega', role: 'Ω (โอเมกา)', detail: 'ความเร็วในการปิดปก (ค่าบวกเพราะเราใส่เครื่องหมายลบดักไว้)' },
                { raw: 'Δt', role: 'เวลาห่างระหว่าง 2 เฟรม', detail: 'กล้อง 240 fps ถ่าย 240 ภาพใน 1 วิ → 1 เฟรมห่างกัน Δt = 1/240 ≈ 0.00417 วินาที!' },
              ],
              workedExample: 'สมมติเฟรมที่ 10 ปกอยู่ที่มุม $40.0^\\circ$ ($0.6981\\text{ rad}$) และเฟรมที่ 11 อีก $0.00417\\text{ s}$ ต่อมา มุมลดเหลือ $38.0^\\circ$ ($0.6632\\text{ rad}$)<br/>จะได้ $\\Omega \\approx \\frac{0.6981 - 0.6632}{0.00417} = \\frac{0.0349}{0.00417} \\approx \\mathbf{8.37\\text{ rad/s}}$! เห็นไหมครับว่า “ดิฟ” ไม่ใช่เรื่องลึกลับเลย!',
            })}
            <div class="rounded-xl bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 p-3.5 text-xs text-rose-950 dark:text-rose-100 leading-relaxed">
              <strong>แล้วตัวโค้ง ๆ ${c('partial', true)} ต่างจาก $d$ ตรงไหน?</strong> ง่ายมากครับ! ความดันอากาศ $p(r, t)$ เปลี่ยนได้ 2 แบบ: เปลี่ยนตาม <em>ตำแหน่ง</em> $r$ (สัน vs ปลายปก) และเปลี่ยนตาม <em>เวลา</em> $t$ — พอเราอยากดูแค่ว่า “ความดันลดลงเร็วแค่ไหนเมื่อเดินจากสันออกไปทางปลายปก (หยุดเวลาไว้)” นักคณิตศาสตร์เลยเปลี่ยนตัว $d$ เป็นตัวงอ $\\partial$ เพื่อเตือนว่า <em>“กำลังดูการเปลี่ยนเทียบตัวแปรเดียวอยู่นะ!”</em>
            </div>
          </div>

          <!-- 2.3 Integral Visually: Why I_p = (1/3) m L^2? -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200 text-xs font-bold flex items-center justify-center">2.3</span>
              อินทิกรัล (${c('integral', false)}) = “ซอยปกเป็นชิ้นเล็ก ๆ แล้วบวกรวมกัน”
            </h3>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              ทำไมโมเมนต์ความเฉื่อยของปกหนังสือ ${c('Ip', false)} ถึงมีเลข <strong>$\\frac{1}{3}$</strong> โผล่มา ($I_p = \\frac{1}{3}mL^2$) แทนที่จะเป็น $mL^2$?
              คำตอบคือ: มวลของปกไม่ได้กองอยู่ที่ปลาย $r = L$ ทั้งหมด! แถบกระดาษที่อยู่ <em>ใกล้สัน ($r \\approx 0$)</em> หมุนง่ายมาก ส่วนแถบที่อยู่ <em>ปลายปก ($r \\approx L$)</em> หมุนยากมาก เพราะความขี้เกียจหมุนของชิ้นจิ๋วแต่ละชิ้นคือ $(\\Delta m) r^2$!
            </p>

            <!-- Interactive Slice-to-1/3 Explorer -->
            <div class="rounded-xl bg-teal-50/50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800 p-4 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                <label for="ch2SliceSlider" class="font-bold text-teal-950 dark:text-teal-100">ลองซอยปกหนังสือเป็นแท่งเล็ก ๆ จำนวน $N$ แท่งแล้วบวก $\\sum \\frac{1}{N}(r_i/L)^2$:</label>
                <span class="font-mono font-bold text-teal-800 dark:text-teal-200">N = <span id="ch2SliceN">5</span> แท่ง → ผลรวม = <span id="ch2SliceSum" class="text-base text-rose-700 dark:text-rose-300">0.3300</span> (ค่าแท้ $\\frac{1}{3} = 0.3333$)</span>
              </div>
              <input id="ch2SliceSlider" type="range" min="2" max="60" step="1" value="5" class="lab-slider w-full" />
              <div id="ch2SliceBars" class="h-32 flex items-end gap-0.5 bg-white dark:bg-slate-900 rounded-xl p-3 border border-teal-200/80 dark:border-teal-800"></div>
              <p class="text-xs text-slate-600 dark:text-slate-400">
                👀 สังเกตความสูงแท่งกราฟ (ซึ่งแทน $r^2$): ยิ่งห่างจากสัน แท่งยิ่งพุ่งสูงแบบพาราโบลา! พื้นที่ใต้โค้งพาราโบลา $y = x^2$ จาก $0$ ถึง $1$ พอซอยละเอียดมาก ๆ ($N \\to \\infty$) จะเท่ากับ <strong>$\\frac{1}{3}$ เป๊ะ!</strong> นั่นคือความหมายของอินทิกรัล:
              </p>
            </div>
            ${eq({
              title: 'การพิสูจน์ I_p = ⅓ mL² ด้วยการซอยแถบอินทิกรัล',
              latex: 'I_p = \\int_0^L r^2 \\, dm = \\frac{m}{L} \\int_0^L r^2 \\, dr = \\frac{m}{L} \\left[\\frac{r^3}{3}\\right]_0^L = \\frac{1}{3}mL^2',
              thaiReading: 'ไอ-พี เท่ากับ อินทิเกรตตั้งแต่ศูนย์ถึงแอล ของ อาร์กำลังสอง ดี-เอ็ม เท่ากับ เอ็มส่วนแอล คูณ อินทิเกรต อาร์กำลังสอง ดี-อาร์ ได้เท่ากับ เศษหนึ่งส่วนสาม เอ็ม แอล กำลังสอง',
              breakdown: [
                { raw: 'dm = (m/L) dr', role: 'มวลของแถบกระดาษ 1 แถบ', detail: 'ปกยาว L หนัก m → แถบกว้าง dr จะหนักเท่ากับ (m/L) คูณ dr' },
                { raw: '∫ r² dr = r³/3', role: 'กฎอินทิกรัลเลขยกกำลัง', detail: 'เพิ่มเลขชี้กำลังขึ้น 1 (จาก 2 เป็น 3) แล้วเอาเลขชี้กำลังใหม่ไปหาร! (เช่น ∫ r⁴ dr = r⁵/5)' },
              ],
            })}
          </div>

          <!-- 2.4 Log Scale & Sech^2 Plain Language -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2 text-xs sm:text-sm">
              <h4 class="font-bold text-slate-900 dark:text-white">📏 2.4 สเกลลอการิทึม (Log Scale) คืออะไร?</h4>
              <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
                ในห้องจำลอง แรงบิดโน้มถ่วงมีค่าประมาณ $0.1\\text{ N}\\cdot\\text{m}$ ส่วนแรงหนืดอากาศอาจเล็กแค่ $0.00001\\text{ N}\\cdot\\text{m}$ (ต่างกันหมื่นเท่า!) ถ้าพล็อตบนไม้บรรทัดธรรมดา เส้นแรงหนืดจะติดพื้นจนมองไม่เห็น!
              </p>
              <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
                เราจึงใช้ <strong>สเกลลอการิทึม ($\\log_{10}$)</strong> ที่ขีดแต่ละช่องเพิ่มทีละ <strong>10 เท่า</strong>: <code>1e-5</code> → <code>1e-4</code> → <code>1e-3</code> → <code>1e-2</code> → <code>1e-1</code> ทำให้เทียบแรงเล็กจิ๋วกับแรงใหญ่ยักษ์บนกราฟเดียวกันได้ทันที!
              </p>
            </div>
            <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2 text-xs sm:text-sm">
              <h4 class="font-bold text-slate-900 dark:text-white">🔔 2.5 ฟังก์ชัน ${c('sech2', false)} ไม่ใช่เวทมนตร์!</h4>
              <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
                ในเปเปอร์ของ Pantaleone (2024) มีคำตอบว่า $x(\\tau) = \\mathrm{sech}^2(\\tau/\\sqrt{2})$ อ่านว่า <em>“เซค-ไฮเปอร์โบลิก กำลังสอง”</em>
              </p>
              <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
                มันคือฟังก์ชันที่เขียนจากเลขยกกำลัง $e \\approx 2.718$ ธรรมดา ๆ: $\\mathrm{sech}(u) = \\frac{2}{e^u + e^{-u}}$ กราฟของมันเริ่มจาก $1$ แล้วลาดลงเรื่อย ๆ เข้าใกล้ $0$ แต่ <strong>ไม่มีวันแตะ $0$</strong> แปลว่าปกกระดาษเบาหวิวจะลอยค้างบนเบาะลมไปเรื่อย ๆ นานมาก!
              </p>
            </div>
          </div>
        </div>
      `,
      onMount: () => {
        // Trig visualizer
        const slider = document.getElementById('ch2AngleSlider');
        const svg = document.getElementById('trigSvg');
        function updateTrig() {
          if (!slider || !svg) return;
          const deg = parseFloat(slider.value);
          const rad = deg * Math.PI / 180;
          const Lcm = 20;
          const sinV = Math.sin(rad);
          const cosV = Math.cos(rad);
          const errPct = Math.abs((rad - sinV) / sinV) * 100;

          document.getElementById('ch2AngleVal').textContent = `${deg}°`;
          document.getElementById('ch2RadOut').textContent = `${rad.toFixed(4)} rad`;
          document.getElementById('ch2SinOut').textContent = `${sinV.toFixed(4)} (ต่าง ${errPct.toFixed(1)}%)`;
          document.getElementById('ch2CosOut').textContent = `${(Lcm * cosV).toFixed(1)} cm`;
          document.getElementById('ch2HeightOut').textContent = `${(Lcm * sinV).toFixed(1)} cm`;

          const msg = document.getElementById('ch2SmallAngleMsg');
          if (deg <= 15) {
            msg.innerHTML = `✅ <strong>มุมเล็ก ($\\theta = ${deg}^\\circ$):</strong> ค่า $\\theta = ${rad.toFixed(3)}$ กับ $\\sin\\theta = ${sinV.toFixed(3)}$ ต่างกันแค่ <strong>${errPct.toFixed(1)}%</strong>! นี่คือเหตุผลที่เปเปอร์ฟิสิกส์ประมาณว่า $\\sin\\theta \\approx \\theta$ และ $\\cos\\theta \\approx 1$ ได้อย่างแม่นยำตอนมุมแคบ!`;
          } else {
            msg.innerHTML = `📐 <strong>มุมกว้าง ($\\theta = ${deg}^\\circ$):</strong> ลองเลื่อนมุมลงไปต่ำกว่า $15^\\circ$ ดูสิครับ แล้วสังเกตว่า $\\theta$ (เรเดียน) กับ $\\sin\\theta$ จะแทบกลายเป็นเลขเดียวกัน!`;
          }
          if (window.FallingBookApp.renderMathIn) window.FallingBookApp.renderMathIn(msg);

          const ox = 56, oy = 166, R = 132;
          const tx = ox + R * cosV;
          const ty = oy - R * sinV;
          svg.innerHTML = `
            <line x1="24" y1="${oy}" x2="296" y2="${oy}" stroke="#94a3b8" stroke-width="2"/>
            <polygon points="${ox},${oy} ${tx},${oy} ${tx},${ty}" fill="rgba(79,70,229,0.08)"/>
            <line x1="${ox}" y1="${oy}" x2="${tx}" y2="${oy}" stroke="#0d9488" stroke-width="4" stroke-linecap="round"/>
            <line x1="${tx}" y1="${oy}" x2="${tx}" y2="${ty}" stroke="#d97706" stroke-width="3.5" stroke-dasharray="5 3"/>
            <line x1="${ox}" y1="${oy}" x2="${tx}" y2="${ty}" stroke="#312e81" stroke-width="6" stroke-linecap="round"/>
            <path d="M ${ox + 36},${oy} A 36,36 0 0,0 ${ox + 36 * cosV},${oy - 36 * sinV}" fill="none" stroke="#4f46e5" stroke-width="2"/>
            <circle cx="${ox}" cy="${oy}" r="5" fill="#4f46e5"/>
            <text x="${ox + 44}" y="${oy - 10}" fill="#4f46e5" font-size="11" font-weight="700">θ = ${deg}°</text>
            <text x="${(ox + tx) / 2}" y="${oy + 18}" text-anchor="middle" fill="#0f766e" font-size="11" font-weight="700">เงา = L cos θ = ${(Lcm * cosV).toFixed(1)} cm</text>
            <text x="${Math.min(272, tx + 8)}" y="${(oy + ty) / 2}" fill="#b45309" font-size="11" font-weight="700">สูง = L sin θ</text>
            <text x="${(ox + tx) / 2 - 22}" y="${(oy + ty) / 2 - 10}" fill="#312e81" font-size="11" font-weight="700">L = 20 cm</text>
          `;
        }
        if (slider) { slider.addEventListener('input', updateTrig); updateTrig(); }

        // Integral slice visualizer
        const sSlider = document.getElementById('ch2SliceSlider');
        const sBars = document.getElementById('ch2SliceBars');
        function updateSlices() {
          if (!sSlider || !sBars) return;
          const N = parseInt(sSlider.value, 10);
          let sum = 0;
          let html = '';
          for (let i = 0; i < N; i++) {
            const rMid = (i + 0.5) / N;
            const hNorm = rMid * rMid;
            sum += hNorm / N;
            html += `<div class="flex-1 rounded-t bg-gradient-to-t from-teal-600 to-indigo-500 transition-all" style="height:${Math.max(3, hNorm * 100).toFixed(1)}%" title="ชิ้นที่ ${i + 1}: (r/L)² = ${hNorm.toFixed(3)}"></div>`;
          }
          sBars.innerHTML = html;
          document.getElementById('ch2SliceN').textContent = N;
          document.getElementById('ch2SliceSum').textContent = sum.toFixed(4);
        }
        if (sSlider) { sSlider.addEventListener('input', updateSlices); updateSlices(); }
      },
    });

    // ==================== CHAPTER 3 ====================
    window.FallingBookApp.LearnChapters.push({
      id: 'ch3',
      num: 3,
      badge: 'ฟิสิกส์การหมุน',
      badgeColor: 'bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200',
      shortTitle: 'โมเดลสุญญากาศ & ปล่องไฟล้ม',
      title: 'บทที่ 3: ฟิสิกส์การหมุนของปกหนังสือ — โมเดลระดับที่ 1 (Vacuum Baseline) & ปล่องไฟล้ม',
      subtitle: 'แปลงกฎนิวตัน F = ma ที่คุ้นเคย มาเป็นฉบับการหมุน τ = Iα แล้วค้นพบความลับสุดช็อกที่มุม 35.3°!',
      renderHtml: () => `
        <div class="space-y-6">
          <!-- Translation Table: Linear vs Rotational -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div class="px-5 py-3.5 bg-sky-50/80 dark:bg-sky-950/40 border-b border-slate-200 dark:border-slate-800">
              <h3 class="text-sm sm:text-base font-bold text-sky-950 dark:text-sky-200">🔄 พจนานุกรมแปลงร่าง: ฟิสิกส์การเคลื่อนที่แนวตรง → ฟิสิกส์การหมุน (ปกหนังสือ)</h3>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs sm:text-sm">
                <thead class="bg-slate-50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
                  <tr>
                    <th class="py-2.5 px-4">โลกแนวตรง (เลื่อนไปข้างหน้า)</th>
                    <th class="py-2.5 px-4">โลกการหมุน (ปกหนังสือรอบบานพับ)</th>
                    <th class="py-2.5 px-4">ความหมายภาษาคน</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  <tr><td class="py-2.5 px-4 font-mono">ระยะทาง $x$ (m)</td><td class="py-2.5 px-4">มุมเปิด ${c('theta', true)} (rad)</td><td class="py-2.5 px-4">ปกเปิดอยู่กี่องศา (แปลงเป็นเรเดียน)</td></tr>
                  <tr><td class="py-2.5 px-4 font-mono">ความเร็ว $v$ (m/s)</td><td class="py-2.5 px-4">ความเร็วเชิงมุม ${c('omega', true)} $= -\\dot{\\theta}$</td><td class="py-2.5 px-4">ปกหมุนปิดเร็วแค่ไหน (rad/s)</td></tr>
                  <tr><td class="py-2.5 px-4 font-mono">ความเร่ง $a$ (m/s²)</td><td class="py-2.5 px-4">ความเร่งเชิงมุม ${c('omega_dot', true)} หรือ ${c('alpha', false)}</td><td class="py-2.5 px-4">ปกกำลังเร่งลง (+) หรือโดนเบรก (−)</td></tr>
                  <tr><td class="py-2.5 px-4 font-mono">มวล $m$ (kg)</td><td class="py-2.5 px-4">โมเมนต์ความเฉื่อย ${c('Ip', true)} $= \\frac{1}{3}mL^2$</td><td class="py-2.5 px-4">ความขี้เกียจหมุนของแผ่นปก</td></tr>
                  <tr><td class="py-2.5 px-4 font-mono">แรง $F$ (N)</td><td class="py-2.5 px-4">ทอร์ก ${c('tau', true)} $= r \\times F_\\perp$</td><td class="py-2.5 px-4">แรงบิดรอบบานพับ (ระยะ × แรงตั้งฉาก)</td></tr>
                  <tr class="bg-indigo-50/50 dark:bg-indigo-950/30 font-bold"><td class="py-2.5 px-4 font-mono text-indigo-800 dark:text-indigo-300">$F = m a$</td><td class="py-2.5 px-4 font-mono text-indigo-800 dark:text-indigo-300">$\\tau = I_p \\dot{\\Omega}$</td><td class="py-2.5 px-4 text-indigo-950 dark:text-indigo-100">กฎข้อ 2 ของนิวตันฉบับการหมุน!</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Step-by-step Vacuum Derivation -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">🚀 พิสูจน์สมการระดับที่ 1: ปกตกในสุญญากาศ (ไม่มีลม ไม่มีแรงเสียดทาน)</h3>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              แรงโน้มถ่วง $mg$ ดึงลงตรง <strong>กึ่งกลางปก</strong> (ระยะ $r = \\frac{L}{2}$ จากสัน) เงาแนวนอนของจุดกึ่งกลางคือ $\\frac{L}{2}\\cos\\theta$ จึงได้ทอร์กโน้มถ่วง $\\tau_g = \\frac{1}{2}mgL\\cos\\theta$ แล้วจับมาเท่ากับ $I_p\\dot{\\Omega}$:
            </p>
            ${eq({
              title: 'สมการการตกในสุญญากาศ (ระดับที่ 1 — Gravity Baseline)',
              latex: '\\left(\\frac{1}{3}\\cancel{m}L^2\\right)\\dot{\\Omega} = \\frac{1}{2}\\cancel{m}gL\\cos\\theta \\implies \\dot{\\Omega} = \\frac{3g}{2L}\\cos\\theta',
              thaiReading: 'วงเล็บ เศษหนึ่งส่วนสาม เอ็ม แอล กำลังสอง คูณ โอเมกาดอต เท่ากับ เศษหนึ่งส่วนสอง เอ็ม จี แอล คอส ธีตา — ตัดมวลเอ็มทิ้งทั้งสองข้าง — จะได้ โอเมกาดอต เท่ากับ สามจี ส่วน สองแอล คูณ คอส ธีตา',
              breakdown: [
                { raw: 'm ตัดกัน!', role: 'ข้อค้นพบที่ 1', detail: 'มวล m หายไปจากสมการ! แปลว่าในสุญญากาศ ปกหนักกับปกเบาที่ยาว L เท่ากันจะตกเร็วเท่ากันเป๊ะ' },
                { raw: 'cos θ', role: 'มุมยิ่งเล็ก แรงบิดยิ่งแรง!', detail: 'ตอนเปิดสูง (θ = 80°) cos θ น้อย ปกเริ่มตกช้า; พอลดต่ำใกล้ 0° cos θ → 1 ปกโดนดึงแรงสุด!' },
              ],
              workedExample: 'หนังสือยาว $L = 0.21\\text{ m}$, $g = 9.81\\text{ m/s}^2$ ปล่อยจาก $\\theta_0 = 60^\\circ$ ($\\cos 60^\\circ = 0.5$):<br/>ความเร่งเชิงมุมเริ่มต้น $\\dot{\\Omega}(0) = \\frac{3 \\times 9.81}{2 \\times 0.21} \\times 0.5 = 70.07 \\times 0.5 \\approx \\mathbf{35.0\\text{ rad/s}^2}$!',
            })}

            ${eq({
              title: 'สูตรความเร็วเชิงมุมในสุญญากาศจากกฎอนุรักษ์พลังงาน (U_g เปลี่ยนเป็น K_cover)',
              latex: '\\frac{1}{2}I_p\\Omega^2 = \\frac{1}{2}mgL(\\sin\\theta_0 - \\sin\\theta) \\implies \\Omega_{\\text{vac}}(\\theta) = \\sqrt{\\frac{3g}{L}(\\sin\\theta_0 - \\sin\\theta)}',
              thaiReading: 'เศษหนึ่งส่วนสอง ไอ-พี โอเมกา กำลังสอง เท่ากับ เศษหนึ่งส่วนสอง เอ็ม จี แอล คูณ วงเล็บ ไซน์ธีตาศูนย์ ลบ ไซน์ธีตา — ย้ายข้างถอดรากได้ โอเมกา-แวคคัม เท่ากับ สแควร์รูทของ สามจีส่วนแอล คูณ ไซน์ธีตาศูนย์ ลบ ไซน์ธีตา',
              breakdown: [
                { raw: '½ mgL sin θ', role: 'พลังงานศักย์โน้มถ่วง U_g', detail: 'จุดกึ่งกลางปกอยู่สูงจากโต๊ะ h_cm = (L/2) sin θ จึงมีพลังงานศักย์ m g h_cm' },
                { raw: 'T_vac ∝ √L', role: 'สเกลเวลาปิดในสุญญากาศ', detail: 'ปกยาวขึ้น 4 เท่า ใช้เวลาปิดนานขึ้น √4 = 2 เท่า (ไม่ขึ้นกับมวล m และไม่ขึ้นกับความกว้าง W!)' },
              ],
              workedExample: 'แทน $L = 0.21\\text{ m}$, ปล่อยจาก $\\theta_0 = 60^\\circ$ ($\\sin 60^\\circ = 0.866$) จนเกือบถึงพื้น $\\theta = 0^\\circ$:<br/>$\\Omega_{\\text{vac}}(0) = \\sqrt{\\frac{3 \\times 9.81}{0.21}(0.866 - 0)} = \\sqrt{140.14 \\times 0.866} = \\sqrt{121.4} \\approx \\mathbf{11.0\\text{ rad/s}}$!',
            })}
          </div>

          <!-- Falling Chimney Effect Interactive Box -->
          <div class="rounded-2xl border-2 border-indigo-300 dark:border-indigo-700 bg-gradient-to-br from-indigo-50/70 to-rose-50/40 dark:from-indigo-950/40 dark:to-rose-950/20 p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[11px] font-bold">ว้าวฟิสิกส์!</span>
              <h3 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">🏭 ปริศนา “ปล่องไฟล้ม” (Falling Chimney Effect) — ปลายปกตกเร็วกว่า $g$ ได้ไง?!</h3>
            </div>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              ลองวางเหรียญบาทไว้ที่ปลายปกหนังสือ แล้วปล่อยปกจากมุมต่ำ ๆ (เช่น $20^\\circ$) เราจะเห็น <strong>ปกหนังสือตกลงไปเร็วกว่าเหรียญจนเหรียญลอยหลุดจากปก!</strong> ทั้งที่ไม่มีใครกดปกเลย ทำไมล่ะ?
            </p>
            <p class="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              เพราะความเร่งตามแนวตั้งฉากปกที่ปลาย ($r = L$) คือ $a_\\perp = L\\dot{\\Omega} = \\frac{3}{2}g\\cos\\theta_0$ พอแตกองค์ประกอบลงแนวดิ่ง (คูณ $\\cos\\theta_0$ อีกครั้ง) จะได้:
            </p>
            ${eq({
              title: 'ความเร่งแนวดิ่งเริ่มต้นของปลายปก (เทียบกับความเร่งโน้มถ่วง g)',
              latex: 'a_y(0) = \\frac{3}{2}g\\cos^2\\theta_0 \\quad > g \\iff \\cos\\theta_0 > \\sqrt{\\frac{2}{3}} \\iff \\theta_0 < 35.26^\\circ',
              thaiReading: 'เอ-วาย ที่เวลาศูนย์ เท่ากับ เศษสามส่วนสอง จี คอสกำลังสอง ธีตาศูนย์ — จะมากกว่า จี ก็ต่อเมื่อ ธีตาศูนย์ น้อยกว่า สามสิบห้าจุดสองหก องศา',
              breakdown: [
                { raw: 'θ₀ < 35.26°', role: 'โซนเร็วกว่าแรงโน้มถ่วง!', detail: 'บานพับที่สันช่วย “งัด” ส่งแรงไปยังปลายปก เหมือนไม้กระดก ทำให้ปลายปกพุ่งลงด้วยความเร่งสูงถึง 1.5g!' },
                { raw: 'θ₀ > 35.26°', role: 'โซนช้ากว่าแรงโน้มถ่วง', detail: 'เช่น ปล่อยที่ 60° ได้ a_y = 1.5 × (0.5)² g = 0.375g เหรียญจะยังคงติดอยู่บนปกตอนเริ่มปล่อย' },
              ],
            })}

            <!-- Mini Interactive Falling Chimney Meter -->
            <div class="rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 p-4 space-y-2.5 text-xs">
              <div class="flex flex-wrap justify-between items-center gap-2">
                <label for="ch3ChimneySlider" class="font-bold text-slate-800 dark:text-slate-100">ลองเลื่อนมุมปล่อยเริ่มต้น $\\theta_0$ เพื่อทดสอบเหรียญลอย:</label>
                <span class="font-mono font-bold text-indigo-700 dark:text-indigo-300">$\\theta_0 = $ <span id="ch3ChimneyDeg">25°</span> → $a_y(0) = $ <span id="ch3ChimneyAy" class="text-base text-rose-600 dark:text-rose-400">1.23 g</span></span>
              </div>
              <input id="ch3ChimneySlider" type="range" min="5" max="85" step="1" value="25" class="lab-slider w-full" />
              <div class="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden relative">
                <div id="ch3ChimneyBar" class="h-full bg-rose-500 transition-all" style="width:82%"></div>
                <div class="absolute top-0 bottom-0 w-0.5 bg-slate-900 dark:bg-white" style="left:66.67%" title="ขีด 1.00 g"></div>
              </div>
              <div class="flex justify-between text-[10px] font-mono text-slate-500">
                <span>0 g</span><span>0.5 g</span><span class="font-bold text-slate-900 dark:text-white">▲ 1.00 g (ตกอิสระ)</span><span>1.50 g</span>
              </div>
              <div id="ch3ChimneyVerdict" class="p-2.5 rounded-lg font-medium"></div>
            </div>
          </div>

          <!-- NEW in Ch 3: Hinge Reaction Forces (Madsen 1977 / Varieschi & Kamiya 2003) -->
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">🧲 เพิ่มเติมจากกลศาสตร์ Falling Chimney: แรงปฏิกิริยาที่สันหนังสือ (${c('F_jet', false)})</h3>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              ตามงานวิจัยคลาสสิกของ <strong>Madsen (1977, AJP)</strong> และ <strong>Varieschi &amp; Kamiya (2003, AJP)</strong> แม้จะอยู่ในสุญญากาศไร้ลม สันหนังสือก็ยังต้องออก <strong>แรงปฏิกิริยาแนวนอน $F_x$</strong> และ <strong>แนวดิ่ง $F_y$</strong> เพื่อยึดจุดหมุนไม่ให้หนังสือไถล เพราะจุดศูนย์กลางมวลของปกมีความเร่งทั้งแนวเส้นสัมผัส ($a_t = \\frac{L}{2}\\dot{\\Omega}$) และแนวเข้าสู่ศูนย์กลาง ($a_r = \\frac{L}{2}\\Omega^2$):
            </p>
            ${eq({
              title: 'แรงปฏิกิริยาแนวนอนที่สันหนังสือ (ทำไมหนังสืออาจไถลได้บนโต๊ะลื่น!)',
              latex: 'F_x = m\\frac{L}{2}\\!\\left(\\dot{\\Omega}\\sin\\theta - \\Omega^2\\cos\\theta\\right)',
              thaiReading: 'เอฟ-เอกซ์ เท่ากับ เอ็ม คูณ แอลส่วนสอง คูณ วงเล็บ โอเมกาดอต ไซน์ธีตา ลบ โอเมกากำลังสอง คอสธีตา',
              breakdown: [
                { raw: 'ช่วงต้น (Ω ≈ 0)', role: 'F_x เป็นบวก (+)', detail: 'สันหนังสือต้องผลักปกไปข้างหน้า (ตัวหนังสือโดนแรงดึงถอยหลังไปทางซ้าย!)' },
                { raw: 'ช่วงท้าย (Ω สูง)', role: 'F_x พลิกกลับเป็นลบ (−)', detail: 'แรงสู่ศูนย์กลาง Ω² มากจนชนะ ทำให้ทิศแรงที่สัน “กลับข้างกลางอากาศ” และไปเสริม/หักล้างกับแรงดีดไอพ่นลมพุ่ง F_jet ในบทที่ 7!' },
              ],
            })}
          </div>
        </div>
      `,
      onMount: () => {
        const sl = document.getElementById('ch3ChimneySlider');
        function updateChimney() {
          if (!sl) return;
          const deg = parseFloat(sl.value);
          const rad = deg * Math.PI / 180;
          const ayG = 1.5 * Math.cos(rad) * Math.cos(rad);
          document.getElementById('ch3ChimneyDeg').textContent = `${deg}°`;
          document.getElementById('ch3ChimneyAy').textContent = `${ayG.toFixed(2)} g`;
          const bar = document.getElementById('ch3ChimneyBar');
          bar.style.width = `${Math.min(100, (ayG / 1.5) * 100).toFixed(1)}%`;
          const v = document.getElementById('ch3ChimneyVerdict');
          if (ayG > 1.0) {
            bar.className = 'h-full bg-rose-500 transition-all';
            v.className = 'p-2.5 rounded-lg font-medium bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 border border-rose-200 dark:border-rose-800';
            v.innerHTML = `🚀 <strong>เหรียญลอยหลุดจากปก!</strong> เพราะ $a_y = ${ayG.toFixed(2)}g > 1.00g$ ปลายปกตกเร็วกว่าลูกบอลตกอิสระ! (ไปกดดูแอนิเมชันเทียบกับลูกบอลสีแดงจริง ๆ ได้ใน <strong>โหมดทำแลป → ภารกิจที่ 1</strong>)`;
          } else {
            bar.className = 'h-full bg-teal-500 transition-all';
            v.className = 'p-2.5 rounded-lg font-medium bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-200 border border-teal-200 dark:border-teal-800';
            v.innerHTML = `🪙 <strong>เหรียญยังติดอยู่บนปก!</strong> เพราะ $a_y = ${ayG.toFixed(2)}g \\le 1.00g$ ปลายปกยังตกช้ากว่าแรงโน้มถ่วง (ลองเลื่อนลงต่ำกว่า $35.3^\\circ$ ดูครับ!)`;
          }
          if (window.FallingBookApp.renderMathIn) window.FallingBookApp.renderMathIn(v);
        }
        if (sl) { sl.addEventListener('input', updateChimney); updateChimney(); }
      },
    });
  }

  window.FallingBookApp.registerChaptersPart1 = registerChaptersPart1;
})();

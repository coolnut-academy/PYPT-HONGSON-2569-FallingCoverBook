/* ==========================================================================
   js/glossary.js
   Complete Interactive Symbol Pronunciation & Meaning Engine (Zero-to-IYPT)
   Supports: Click-to-Read Chips, Floating Searchable Dictionary, Web Speech TTS
   Covers all 44 symbols across Rotational, Fluid 1D/2D, Crease, Bounce, EHL, Acoustics
   ========================================================================== */
(function () {
  'use strict';
  window.FallingBookApp = window.FallingBookApp || {};

  const GLOSSARY = [
    // --- Category: greek (อักษรกรีก) ---
    {
      id: 'theta',
      category: 'greek',
      symbolTex: '\\theta',
      plain: 'θ',
      thaiRead: 'ธี-ตา (หรือ ซี-ตา)',
      enRead: 'theta',
      speechText: 'ธีตา',
      title: 'มุมเปิดของปกหนังสือ',
      kidMeaning: 'บอกว่าปกหนังสือเปิดอ้าขึ้นมาจากหน้ากระดาษมากแค่ไหน (0° คือปิดสนิท, 90° คือตั้งฉาก)',
      unit: 'องศา (°) หรือ เรเดียน (rad) — ในสูตรฟิสิกส์ต้องแปลงเป็นเรเดียนเสมอ!',
      analogy: 'เหมือนบานประตูที่เปิดอ้าออกจากวงกบ ยิ่งเปิดกว้าง ค่า θ ยิ่งมาก',
      example: 'เปิดปกครึ่งทาง θ = 45° ≈ 0.785 rad',
    },
    {
      id: 'theta0',
      category: 'greek',
      symbolTex: '\\theta_0',
      plain: 'θ₀',
      thaiRead: 'ธี-ตา-ศูนย์ (หรือ ธี-ตา-นอต)',
      enRead: 'theta naught / theta zero',
      speechText: 'ธีตาศูนย์',
      title: 'มุมปล่อยเริ่มต้น (Initial Angle)',
      kidMeaning: 'ตัวห้อยเลข 0 (ศูนย์) ในฟิสิกส์แปลว่า "ตอนเริ่มต้น (t = 0)" ดังนั้น θ₀ คือมุมตอนที่ยังยึดปกค้างไว้ก่อนปล่อย',
      unit: 'องศา (°) หรือ เรเดียน (rad)',
      analogy: 'เหมือนความสูงตอนเริ่มปล่อยลูกบอลลงจากมือ',
      example: 'ปล่อยปกจาก θ₀ = 60° (≈ 1.047 rad)',
    },
    {
      id: 'theta_eq',
      category: 'greek',
      symbolTex: '\\theta_{\\text{eq}}',
      plain: 'θ_eq',
      thaiRead: 'ธี-ตา อี-คิว (มุมสมดุล)',
      enRead: 'theta equilibrium',
      speechText: 'ธีตา อีคิว มุมสมดุลของสันหนังสือ',
      title: 'มุมสมดุลธรรมชาติของรอยพับสันหนังสือ',
      kidMeaning: 'ตัวห้อย eq ย่อมาจาก equilibrium (สมดุล) คือมุมที่รอยพับสันหนังสืออยากจะกางค้างอยู่เองตามธรรมชาติเมื่อไม่มีแรงอื่นมากระทำ',
      unit: 'องศา (°) หรือ เรเดียน (rad)',
      analogy: 'หนังสือใหม่ที่เพิ่งเปิดกาง มักจะไม่ปิดแนบสนิทแต่เด้งอ้าค้างไว้แถว θ_eq ≈ 10°–20°',
      example: 'ปกหนังสือใหม่ที่มีรอยพับสปริง: θ_eq ≈ 15°',
    },
    {
      id: 'theta_dot',
      category: 'math',
      symbolTex: '\\dot{\\theta}',
      plain: 'θ̇',
      thaiRead: 'ธี-ตา-ดอต',
      enRead: 'theta dot',
      speechText: 'ธีตาดอต',
      title: 'อัตราการเปลี่ยนมุมเทียบเวลา (dθ/dt)',
      kidMeaning: 'จุด 1 จุดบนหัว (ดอต) แปลว่า "อัตราการเปลี่ยนของตัวนั้นใน 1 วินาที" ตอนปกกำลังปิด มุมลดลง ค่านี้จึงติดลบ',
      unit: 'เรเดียนต่อวินาที (rad/s)',
      analogy: 'เหมือนเข็มไมล์รถ แต่แทนที่จะบอกระยะทางต่อวินาที มันบอก "มุมที่เปลี่ยนต่อวินาที"',
      example: 'ถ้ามุมลดจาก 40° เหลือ 30° ใน 0.05 วิ จะได้ θ̇ ≈ −3.49 rad/s',
    },
    {
      id: 'theta_ddot',
      category: 'math',
      symbolTex: '\\ddot{\\theta}',
      plain: 'θ̈',
      thaiRead: 'ธี-ตา-ดับเบิลดอต',
      enRead: 'theta double dot',
      speechText: 'ธีตาดับเบิลดอต',
      title: 'ความเร่งเชิงมุม (d²θ/dt²)',
      kidMeaning: 'จุด 2 จุดบนหัวแปลว่า "ความเร็วกำลังเพิ่มขึ้นหรือช้าลงเร็วแค่ไหนใน 1 วินาที" (ความเร่งของการหมุน)',
      unit: 'เรเดียนต่อวินาทีกำลังสอง (rad/s²)',
      analogy: 'เหมือนการเร่งหรือการเบรกของประตูที่กำลังเหวี่ยงปิด',
      example: 'ตอนเพิ่งปล่อยปกที่ 60° ปกจะเริ่มเร่งลงด้วยขนาด |θ̈| ≈ 35 rad/s²',
    },
    {
      id: 'omega',
      category: 'greek',
      symbolTex: '\\Omega',
      plain: 'Ω',
      thaiRead: 'โอ-เม-กา (ตัวใหญ่)',
      enRead: 'capital Omega',
      speechText: 'โอเมกา',
      title: 'อัตราเร็วเชิงมุมขณะปกปิด (Ω = −θ̇)',
      kidMeaning: 'ความเร็วในการหมุนปิดของปกหนังสือ (นิยามเป็นบวกตอนกำลังปิด และติดลบตอนเด้งกลับขึ้นด้านบน!)',
      unit: 'เรเดียนต่อวินาที (rad/s) — 1 rad/s ≈ 57.3° ต่อวินาที',
      analogy: 'ถ้า Ω = 10 rad/s แปลว่าปกหมุนเร็วถึง 573° ใน 1 วินาที (หมุนรอบครึ่งใน 1 วิ!)',
      example: 'หนังสือเรียนทั่วไปตกได้ความเร็วสูงสุด Ω_max ≈ 8–11 rad/s',
    },
    {
      id: 'omega_dot',
      category: 'math',
      symbolTex: '\\dot{\\Omega}',
      plain: 'Ω̇',
      thaiRead: 'โอ-เม-กา-ดอต',
      enRead: 'Omega dot',
      speechText: 'โอเมกาดอต',
      title: 'ความเร่งเชิงมุมทิศปิด (dΩ/dt)',
      kidMeaning: 'บอกว่าปกกำลัง "เร่งปิดเร็วขึ้น" (ค่าเป็นบวก) หรือ "โดนอากาศเบรกจนช้าลง" (ค่าติดลบ)',
      unit: 'rad/s²',
      analogy: 'ช่วงแรก Ω̇ > 0 (เร่งลงเหมือนไหลลงเนิน) ช่วงใกล้ปิด Ω̇ < 0 (เบรกหนักเพราะเบาะอากาศอัดแน่นใต้ปก)',
      example: 'จุดที่ Ω̇ = 0 คือจุดที่ความเร็ว Ω สูงสุดพอดี!',
    },
    {
      id: 'alpha',
      category: 'greek',
      symbolTex: '\\alpha',
      plain: 'α',
      thaiRead: 'แอล-ฟา (หรือ อัล-ฟา)',
      enRead: 'alpha',
      speechText: 'แอลฟา',
      title: 'ความเร่งเชิงมุม (Angular Acceleration)',
      kidMeaning: 'สัญลักษณ์ยอดฮิตในตำราสำหรับความเร่งการหมุน ในเว็บนี้ α = Ω̇ (ค่าเดียวกับโอเมกาดอต)',
      unit: 'rad/s²',
      analogy: 'ตัวแทนของ a (ความเร่งแนวตรง) ในโลกของการหมุน',
      example: 'τ = I·α คือสูตรพี่น้องของ F = m·a',
    },
    {
      id: 'tau',
      category: 'greek',
      symbolTex: '\\tau',
      plain: 'τ',
      thaiRead: 'ทาว (หรือ ทอร์ก)',
      enRead: 'tau (torque)',
      speechText: 'ทาว หรือ ทอร์ก',
      title: 'ทอร์ก / โมเมนต์ของแรง (Torque)',
      kidMeaning: 'ความสามารถของแรงในการทำให้วัตถุ "หมุน" รอบจุดหมุน (สันหนังสือ) = ระยะจากบานพับ × แรงที่ตั้งฉาก',
      unit: 'นิวตัน·เมตร (N·m) หรือ มิลลินิวตัน·เมตร (mN·m)',
      analogy: 'ลองเปิดประตูโดยผลักใกล้บานพับ (หนักมาก!) เทียบกับผลักตรงลูกบิด (เบามาก!) ทั้งที่ออกแรงเท่ากัน เพราะทอร์กต่างกัน',
      example: 'ปกหนังสือหนัก 150 g ยาว 21 cm ตอนวางราบมีทอร์กโน้มถ่วง τ_g ≈ 0.154 N·m',
    },
    {
      id: 'tau_f',
      category: 'physics',
      symbolTex: '\\tau_f',
      plain: 'τ_f',
      thaiRead: 'ทาว-เอฟ',
      enRead: 'tau sub f (friction torque)',
      speechText: 'ทาว เอฟ',
      title: 'ทอร์กแรงเสียดทานที่สัน/บานพับ',
      kidMeaning: 'ความฝืดของสันหนังสือหรือบานพับที่คอยต้านการหมุน ตัวห้อย f ย่อมาจาก friction (แรงเสียดทาน)',
      unit: 'N·m หรือ mN·m (1 N·m = 1,000 mN·m)',
      analogy: 'เหมือนบานพับประตูที่ฝืด ถ้าฝืดเกินไป ปล่อยปกแล้วปกจะค้างไม่ยอมตก',
      example: 'บานพับเทปผ้าอย่างดีมี τ_f ≈ 0.5–2.0 mN·m',
    },
    {
      id: 'k_theta',
      category: 'physics',
      symbolTex: 'k_\\theta',
      plain: 'k_θ',
      thaiRead: 'เค-ธี-ตา (ความแข็งสปริงสัน)',
      enRead: 'k sub theta (torsional crease stiffness)',
      speechText: 'เค ธีตา ค่าความแข็งสปริงของสันหนังสือ',
      title: 'ค่าคงที่สปริงบิดของรอยพับสันหนังสือ (Crease Stiffness)',
      kidMeaning: 'บอกว่ารอยพับของสันหนังสือ "ดีดเด้ง" แรงแค่ไหนตามงาน Lechenault et al. (2014 PRL): ทอร์กสปริง = k_θ (θ − θ_eq)',
      unit: 'mN·m/rad หรือ N·m/rad',
      analogy: 'เหมือนค่า k ของสปริง (F = kx) แต่เป็นสปริงแบบงอพับตรงสันหนังสือ ยิ่งหนังสือใหม่สันแข็ง ค่า k_θ ยิ่งสูง!',
      example: 'หนังสือใหม่ปกแข็ง/ปกอ่อนมักมี k_θ ≈ 5–60 mN·m/rad',
    },
    {
      id: 'rho',
      category: 'greek',
      symbolTex: '\\rho_a',
      plain: 'ρₐ',
      thaiRead: 'โร-เอ',
      enRead: 'rho sub a (air density)',
      speechText: 'โร เอ',
      title: 'ความหนาแน่นของอากาศ (Air Density)',
      kidMeaning: 'น้ำหนักของอากาศในกล่องขนาด 1 ลูกบาศก์เมตร อักษร ρ (โร) คือความหนาแน่น ส่วนตัวห้อย a ย่อมาจาก air (อากาศ)',
      unit: 'กิโลกรัมต่อลูกบาศก์เมตร (kg/m³)',
      analogy: 'อากาศ 1 ลบ.ม. (ขนาดประมาณตู้เย็นใบใหญ่) หนักถึง 1.2 กิโลกรัม เท่าขวดน้ำ 1.2 ลิตรเลย!',
      example: 'ที่ห้อง ~22 °C อากาศมี ρₐ ≈ 1.20 kg/m³ (น้ำมี ρ ≈ 1,000 kg/m³)',
    },
    {
      id: 'mu',
      category: 'greek',
      symbolTex: '\\mu',
      plain: 'μ',
      thaiRead: 'มิว',
      enRead: 'mu (dynamic viscosity)',
      speechText: 'มิว',
      title: 'ความหนืดพลวัตของของไหล (Viscosity)',
      kidMeaning: 'ความเหนียวหนืดของอากาศหรือของเหลว ยิ่งค่า μ สูง ยิ่งไหลยาก (เหมือนเปรียบเทียบน้ำเปล่ากับน้ำผึ้ง)',
      unit: 'ปาสคาล·วินาที (Pa·s)',
      analogy: 'อากาศมี μ น้อยมาก (ลื่นมาก) ส่วนกลีเซอรีนหรือน้ำผึ้งมี μ สูงกว่าอากาศเกือบแสนเท่า!',
      example: 'อากาศ: μ ≈ 1.81×10⁻⁵ Pa·s | น้ำ: 1.0×10⁻³ Pa·s | กลีเซอรีน: ~1.4 Pa·s',
    },
    {
      id: 'sigma',
      category: 'greek',
      symbolTex: '\\sigma',
      plain: 'σ',
      thaiRead: 'ซิก-มา (ตัวเล็ก)',
      enRead: 'lowercase sigma',
      speechText: 'ซิกมา',
      title: 'ความหนาแน่นเชิงพื้นที่ (Areal Density = m / LW)',
      kidMeaning: 'น้ำหนักของแผ่นปกต่อพื้นที่ 1 ตารางเมตร (หน่วยเดียวกับคำว่า "กระดาษ 80 แกรม" บนซองกระดาษ A4!)',
      unit: 'กิโลกรัมต่อตารางเมตร (kg/m²) — 1 kg/m² = 1,000 แกรม (gsm)',
      analogy: 'กระดาษ A4 ทั่วไป 80 แกรม = 0.08 kg/m² ส่วนปกหนังสือแข็งหนา ๆ จะราว 1.5–3.0 kg/m²',
      example: 'ปก 150 g ขนาด 21×28 cm มี σ = 0.15 / (0.21×0.28) ≈ 2.55 kg/m²',
    },
    {
      id: 'phi_p',
      category: 'greek',
      symbolTex: '\\phi_p',
      plain: 'φ_p',
      thaiRead: 'ฟี-พี (หรือ ไฟ-พี)',
      enRead: 'phi sub p (porosity / leakage factor)',
      speechText: 'ฟี พี ค่าความพรุนของฐานหรือปก',
      title: 'แฟกเตอร์ความพรุนและการระบายอากาศผ่านฐาน/ปก',
      kidMeaning: 'ตัวเลขระหว่าง 0 ถึง 0.8 บอกว่าลมสามารถรั่วทะลุชั้นหน้ากระดาษหรือรูเจาะได้แค่ไหน (0 = แผ่นอะคริลิกทึบสนิท, 0.2 = ปึกกระดาษจริง, 0.65 = ปกเจาะรู)',
      unit: 'ไม่มีหน่วย (0 ถึง 0.8)',
      analogy: 'ตบมือลงบนโต๊ะกระจก (ทึบ φ_p = 0) เทียบกับตบลงบนตะแกรงหรือปึกกระดาษหลวม ๆ (ลมแทรกหนีได้!)',
      example: 'ฐานอะคริลิก: φ_p = 0 | ปึกกระดาษหนังสือจริง: φ_p ≈ 0.15–0.25',
    },
    {
      id: 'delta_lower',
      category: 'greek',
      symbolTex: '\\delta',
      plain: 'δ',
      thaiRead: 'เดล-ตา (ตัวเล็ก)',
      enRead: 'lowercase delta',
      speechText: 'เดลตาตัวเล็ก',
      title: 'พารามิเตอร์ไร้มิติของ Pantaleone (δ = I_p / J(θ₀))',
      kidMeaning: 'อัตราส่วนระหว่าง "ความเฉื่อยของปก" กับ "ความเฉื่อยเสมือนของอากาศเริ่มต้น" ไม่มีหน่วย ใช้ทำนายทันทีว่าอากาศจะเบรกปกหนักแค่ไหน',
      unit: 'ไม่มีหน่วย (Dimensionless)',
      analogy: 'δ น้อย (< 10) = ปกเบา อากาศคุมเกมเต็มที่ | δ มาก (> 100) = ปกหนัก อากาศเบรกชัดเฉพาะช่วงท้าย',
      example: 'กระดาษ A4: δ ≈ 3–5 | แฟ้มแข็ง: δ ≈ 30 | หนังสือเรียนปกแข็ง: δ ≈ 125',
    },
    {
      id: 'delta_upper',
      category: 'greek',
      symbolTex: '\\Delta p',
      plain: 'Δp',
      thaiRead: 'เดล-ตา-พี',
      enRead: 'capital delta p',
      speechText: 'เดลตา พี',
      title: 'ความดันเกินใต้ปกหนังสือ (Excess Pressure)',
      kidMeaning: 'สามเหลี่ยม Δ (เดลตาตัวใหญ่) แปลว่า "ผลต่าง" ดังนั้น Δp = ความดันใต้ปก ลบ ความดันบรรยากาศภายนอก (บวก = เบาะดันขึ้น, ลบ = แรงดูดลงตอนเด้ง!)',
      unit: 'ปาสคาล (Pa = N/m²)',
      analogy: 'เหมือนเวลาตบถุงลม ความดันข้างในสูงกว่าข้างนอก (Δp > 0) จึงดันกลับ ส่วนตอนดึงแยกออกจะเกิดแรงดูด (Δp < 0)',
      example: 'ปกหนังสือทั่วไปสร้าง Δp ช่วงใกล้ปิดได้ตั้งแต่หลายสิบถึงหลายร้อย Pa',
    },
    {
      id: 'tau_dimless',
      category: 'greek',
      symbolTex: '\\tau_{\\text{dim}}',
      plain: 'τ = t/t_c',
      thaiRead: 'ทาว (เวลาไร้มิติ)',
      enRead: 'dimensionless time tau',
      speechText: 'ทาว เวลาไร้มิติ',
      title: 'เวลาไร้มิติ (Dimensionless Time)',
      kidMeaning: 'ในเปเปอร์ของ Pantaleone ใช้ตัว τ (ทาว) แทน "เวลาที่หารด้วยเวลาอ้างอิง t_c" (แยกจาก τ ที่แปลว่าทอร์กด้วยบริบทของสมการ)',
      unit: 'ไม่มีหน่วย',
      analogy: 'เหมือนนับเวลาเป็น "จำนวนเท่าของจังหวะหลัก" เพื่อเทียบหนังสือเล่มเล็กกับเล่มใหญ่บนกราฟเดียวกันได้',
      example: 'ถ้า t_c = 0.025 s แล้วผ่านไป t = 0.050 s แปลว่า τ = 2',
    },
    {
      id: 'nu_poisson',
      category: 'greek',
      symbolTex: '\\nu',
      plain: 'ν',
      thaiRead: 'นิว (อัตราส่วนปัวซง)',
      enRead: 'nu (Poisson ratio)',
      speechText: 'นิว อัตราส่วนปัวซง',
      title: 'อัตราส่วนปัวซงของวัสดุปก (Poisson’s Ratio)',
      kidMeaning: 'ตัวเลขสมบัติของวัสดุ (ปกติ ~0.3 สำหรับกระดาษแข็งและพลาสติก) ที่โผล่อยู่ในสูตรความแข็งดัดงอแผ่น B = Et³/[12(1−ν²)]',
      unit: 'ไม่มีหน่วย (0 ถึง 0.5)',
      analogy: 'เวลายืดยางรัดให้ยาวขึ้น มันจะผอมลง สัดส่วนความผอมลงต่อความยาวขึ้นคือค่า ν',
      example: 'กระดาษแข็งและอะคริลิกใช้ ν ≈ 0.30–0.35',
    },
    // --- Category: physics (ตัวแปรฟิสิกส์) ---
    {
      id: 'Ip',
      category: 'physics',
      symbolTex: 'I_p',
      plain: 'Iₚ',
      thaiRead: 'ไอ-พี',
      enRead: 'I sub p (moment of inertia)',
      speechText: 'ไอ พี โมเมนต์ความเฉื่อยของปก',
      title: 'โมเมนต์ความเฉื่อยของปก (I_p = ⅓ mL²)',
      kidMeaning: 'ความต้านทานต่อการเปลี่ยนความเร็วหมุนของแผ่นปก ขึ้นกับมวล m และความยาว L กำลังสอง (ยาวขึ้น 2 เท่า หมุนยากขึ้น 4 เท่า!)',
      unit: 'kg·m²',
      analogy: 'ลองหมุนไม้กวาดโดยจับปลายด้ามกับจับตรงหัวแปรง จับตรงปลายด้ามจะหมุนยากกว่ามากเพราะมวลอยู่ไกลจุดหมุน',
      example: 'ปก 150 g ยาว 21 cm มี I_p = (1/3)(0.15)(0.21²) ≈ 0.00221 kg·m²',
    },
    {
      id: 'J_theta',
      category: 'physics',
      symbolTex: 'J(\\theta)',
      plain: 'J(θ)',
      thaiRead: 'เจ-ออฟ-ธีตา',
      enRead: 'J of theta (added inertia)',
      speechText: 'เจ ออฟ ธีตา โมเมนต์ความเฉื่อยเสมือนของอากาศ',
      title: 'โมเมนต์ความเฉื่อยเสมือนของอากาศ (Added Moment of Inertia)',
      kidMeaning: 'ความเฉื่อยที่อากาศใต้ปกมาถ่วงเพิ่มให้กับปกหนังสือ เพราะปกต้องเร่งมวลอากาศให้พุ่งหนี สูตรคือ C_I ρₐ W L⁴ / (16θ)',
      unit: 'kg·m²',
      analogy: 'เหมือนลองโบกพัดใต้น้ำ แผ่นพัดเบาแต่รู้สึกหนักอึ้งเพราะต้องดันมวลน้ำไปด้วย ยิ่งมุม θ แคบ ยิ่งหนักอึ้งแบบ 1/θ!',
      example: 'ที่มุม θ = 2° (0.035 rad) ค่า J(θ) อาจใหญ่กว่า I_p ของปกกระดาษถึง 10 เท่า!',
    },
    {
      id: 'CI',
      category: 'physics',
      symbolTex: 'C_I',
      plain: 'C_I',
      thaiRead: 'ซี-ไอ (แฟกเตอร์ขอบข้าง 2D)',
      enRead: 'C sub I (2D side-leakage factor)',
      speechText: 'ซี ไอ แฟกเตอร์ขอบข้างสองมิติ',
      title: 'แฟกเตอร์การกักลมขอบข้าง 2D (คำนวณจาก W/L ได้โดยตรง!)',
      kidMeaning: 'ตัวเลขระหว่าง 0 ถึง 1 ที่บอกผลของลมรั่วออกด้านข้าง: C_I = 1 คือปิดผนังข้างสนิท (1D), ส่วนเปิดขอบข้างคำนวณตรงจากสัดส่วน W/L ด้วยอนุกรมฟูเรียร์–เบสเซลโดยไม่ต้องแอบ fit!',
      unit: 'ไม่มีหน่วย (0 ถึง 1)',
      analogy: 'หนังสือทรงกว้างเตี้ย (W/L มาก) ลมหนีออกข้างยาก → C_I สูง | หนังสือทรงสูงแคบ (W/L น้อย) ลมรั่วออกข้างง่าย → C_I ต่ำ',
      example: 'W/L = 28/21 = 1.33 → สูตร 2D ให้ C_I ≈ 0.48 เป๊ะ!',
    },
    {
      id: 'AR',
      category: 'dimless',
      symbolTex: '\\mathrm{AR} = W/L',
      plain: 'AR = W/L',
      thaiRead: 'แอส-เปกต์ เร-โช (ดับเบิลยู ส่วน แอล)',
      enRead: 'Aspect Ratio W over L',
      speechText: 'แอสเปกต์เรโช ดับเบิลยู ส่วน แอล',
      title: 'อัตราส่วนความกว้างต่อความยาวปก (Aspect Ratio)',
      kidMeaning: 'เอาความกว้างตามแนวสัน W หารด้วยความยาวจากสันถึงปลาย L เป็นตัวกำหนดค่า C_I(W/L) ในการไหล 2 มิติ',
      unit: 'ไม่มีหน่วย',
      analogy: 'AR น้อย = สมุดทรงแคบยาว (ลมรั่วซ้ายขวาหมด) | AR มาก = อัลบั้มแนวนอนกว้าง ๆ (ลมต้องพุ่งออกด้านหน้าเป็นหลัก)',
      example: 'หนังสือเรียน 28×21 cm มี AR = 1.33 | แบบปิดผนังข้างเทียบเท่า AR → ∞',
    },
    {
      id: 'restitution',
      category: 'dimless',
      symbolTex: 'e',
      plain: 'e',
      thaiRead: 'อี (สัมประสิทธิ์การคืนตัว)',
      enRead: 'coefficient of restitution e',
      speechText: 'อี สัมประสิทธิ์การคืนตัวจากการเด้ง',
      title: 'สัมประสิทธิ์การคืนตัวเมื่อปกกระแทกพื้น (e = Ω_หลัง / Ω_ก่อน)',
      kidMeaning: 'ตัวเลขตั้งแต่ 0 ถึง 1 บอกว่าปก "เด้ง" มากแค่ไหนหลังชน: e = 0 คือแปะติดพื้นไม่เด้งเลย, e = 0.4 คือเด้งกลับด้วยความเร็ว 40% ของตอนชน!',
      unit: 'ไม่มีหน่วย (0 ถึง 1)',
      analogy: 'ลูกปิงปองตกพื้นแข็งมี e ≈ 0.85 ส่วนปกหนังสือตกบนปึกกระดาษมี e ≈ 0.1–0.2 และตกบนอะคริลิกแข็งมี e ≈ 0.3–0.45',
      example: 'ถ้าชนด้วย 6 rad/s แล้วเด้งขึ้น 2.1 rad/s แปลว่า e = 2.1/6 = 0.35',
    },
    {
      id: 'flexural_B',
      category: 'physics',
      symbolTex: 'B = \\frac{E t^3}{12(1-\\nu^2)}',
      plain: 'B (Flexural Rigidity)',
      thaiRead: 'บี เท่ากับ อี ทีกำลังสาม ส่วน สิบสอง วงเล็บ หนึ่งลบนิวกำลังสอง',
      enRead: 'flexural rigidity B',
      speechText: 'บี ความแข็งต้านการดัดงอของแผ่นปก',
      title: 'ความแข็งต้านการแอ่นงอของแผ่นปก (Flexural Rigidity)',
      kidMeaning: 'บอกว่าปกแข็งหรืออ่อนแอ่นงอง่ายแค่ไหน! ดูที่ความหนา t กำลังสาม: ปกหนาขึ้น 2 เท่า จะแข็งต้านการงอขึ้นถึง 2³ = 8 เท่า!',
      unit: 'นิวตัน·เมตร (N·m)',
      analogy: 'กระดาษ A4 บาง ๆ งอพับง่าย (B เล็กมาก) แต่กระดาษจั่วปังหนา 2 mm แข็งโป๊ก (B ใหญ่กว่าเป็นพันเท่า!)',
      example: 'กระดาษ A4: B ≈ 0.0004 N·m | ปกแข็ง 2 mm: B ≈ 2.2 N·m | อะคริลิก 3 mm: B ≈ 8.2 N·m',
    },
    {
      id: 'F_jet',
      category: 'physics',
      symbolTex: 'F_{\\text{jet}}, \\; F_x',
      plain: 'F_jet, F_x',
      thaiRead: 'เอฟ-เจ็ต และ เอฟ-เอกซ์',
      enRead: 'jet thrust and horizontal hinge reaction force',
      speechText: 'เอฟเจ็ต แรงดีดไอพ่น และ เอฟเอกซ์ แรงปฏิกิริยาแนวนอนที่สัน',
      title: 'แรงดีดไอพ่นจากลมพุ่ง & แรงปฏิกิริยาแนวนอนที่สัน',
      kidMeaning: '2 แรงที่ทำให้หนังสือทั้งเล่ม "ไถลถอยหลัง" บนโต๊ะลื่น! F_jet คือแรงถีบกลับจากลมที่พุ่งออกปากหนังสือ (Pantaleone 2024 EJP) ส่วน F_x คือแรงดึง/ผลักจากความเร่งจุดศูนย์กลางมวล (Falling Chimney)',
      unit: 'นิวตัน (N) หรือ มิลลินิวตัน (mN)',
      analogy: 'ปล่อยลูกโป่งไม่ผูกปาก ลมพุ่งไปขวา ลูกโป่งพุ่งไปซ้าย — หนังสือที่กำลังปิดก็พ่นลมไปขวาแล้วถีบตัวเองถอยไปซ้ายเช่นกัน!',
      example: 'วางหนังสือบนหลอดกาแฟเรียงกันแล้วปล่อยปกปิด จะเห็นหนังสือเลื่อนถอยหลังชัดเจน!',
    },
    {
      id: 'CD',
      category: 'physics',
      symbolTex: 'C_D',
      plain: 'C_D',
      thaiRead: 'ซี-ดี',
      enRead: 'C sub D (drag coefficient)',
      speechText: 'ซี ดี สัมประสิทธิ์แรงต้านอากาศ',
      title: 'สัมประสิทธิ์แรงต้านลมภายนอก (Drag Coefficient)',
      kidMeaning: 'บอกว่ารูปร่างของวัตถุต้านลมแค่ไหน แผ่นสี่เหลี่ยมแบนขวางลมมีค่า C_D ≈ 1.2 (รถสปอร์ตลู่ลม C_D ≈ 0.25)',
      unit: 'ไม่มีหน่วย',
      analogy: 'ยื่นมือตั้งฉากออกนอกหน้าต่างรถ (C_D สูง โดนลมดันแรง) vs เอียงมือขนานลม (C_D ต่ำ)',
      example: 'แผ่นปกสี่เหลี่ยมแบนใช้ C_D ≈ 1.20',
    },
    {
      id: 'u_jet',
      category: 'physics',
      symbolTex: 'u(L)',
      plain: 'u(L)',
      thaiRead: 'ยู-ที่-แอล (ความเร็วลมปากช่อง)',
      enRead: 'u of L (exit jet speed)',
      speechText: 'ยู ที่ แอล ความเร็วลมพุ่งออก',
      title: 'ความเร็วลำอากาศที่พุ่งออกจากขอบเปิด r = L',
      kidMeaning: 'ความเร็วของลมที่ถูกบีบพุ่งออกจากปากหนังสือ (ตรงขอบนอกสุด r = L) สูตรคือ u(L) = LΩ / (2θ)',
      unit: 'เมตรต่อวินาที (m/s) — คูณ 3.6 จะได้ กม./ชม.',
      analogy: 'วางเศษกระดาษชิ้นจิ๋วหรือควันธูปหน้าหนังสือแล้วปล่อยปกปิด ลม u(L) จะพัดปลิวและม้วนเป็นวงวน Vortex!',
      example: 'u(L) = 15 m/s เท่ากับลมพัดแรง 54 กม./ชม.!',
    },
    {
      id: 'h0',
      category: 'physics',
      symbolTex: 'h_0',
      plain: 'h₀',
      thaiRead: 'เอช-ศูนย์',
      enRead: 'h naught (hinge gap)',
      speechText: 'เอช ศูนย์ ช่องว่างเริ่มต้นที่สัน',
      title: 'ช่องว่าง/ความขรุขระเริ่มต้นที่สันหนังสือ',
      kidMeaning: 'สันหนังสือจริงไม่ได้แนบสนิทระดับอะตอม แต่มีช่องว่างหรือความขรุขระของกระดาษเล็ก ๆ ประมาณครึ่งมิลลิเมตรอยู่เสมอ',
      unit: 'มิลลิเมตร (mm) หรือ เมตร (m)',
      analogy: 'เหมือนช่องเล็ก ๆ ใต้ประตูที่ลมพอแทรกผ่านได้ ทำให้สูตรความหนืดไม่หารด้วยศูนย์',
      example: 'ค่ามาตรฐานสำหรับหนังสือทั่วไป h₀ ≈ 0.3–1.0 mm',
    },
    {
      id: 'LWm',
      category: 'physics',
      symbolTex: 'L, W, m',
      plain: 'L, W, m',
      thaiRead: 'แอล, ดับเบิลยู, เอ็ม',
      enRead: 'length, width, mass',
      speechText: 'แอล ความยาว, ดับเบิลยู ความกว้าง, เอ็ม มวล',
      title: 'มิติและมวลของปกหนังสือ',
      kidMeaning: 'L (Length) = ความยาววัดจากสันออกไปถึงขอบเปิด | W (Width) = ความกว้างวัดตามแนวสันหนังสือ | m (mass) = มวลของแผ่นปก (กิโลกรัม)',
      unit: 'L, W เป็นเมตร (m), m เป็นกิโลกรัม (kg) ในสูตร SI',
      analogy: 'L คือแขนที่แกว่ง (ยกกำลัง 4 ในสูตรอากาศ!) ส่วน W คือความยาวของแนวบานพับ',
      example: 'หนังสือเรียนมาตรฐาน: L = 0.21 m (21 cm), W = 0.28 m (28 cm), m = 0.15 kg (150 g)',
    },
    // --- Category: dimensionless (ตัวเลขไร้มิติ) ---
    {
      id: 'Re_star',
      category: 'dimless',
      symbolTex: '\\mathrm{Re}^*',
      plain: 'Re*',
      thaiRead: 'เรย์-โนลด์ส-สตาร์ (อาร์-อี สตาร์)',
      enRead: 'reduced Reynolds number',
      speechText: 'เรย์โนลด์ส สตาร์',
      title: 'เลขเรย์โนลด์สของฟิล์มบาง (Reduced Reynolds Number)',
      kidMeaning: 'ตัวเลขตัดสินศึก! บอกว่า "แรงเฉื่อยของอากาศ" ชนะ "ความหนืด" กี่เท่า: Re* > 10 แรงเฉื่อยชนะ, Re* < 10 ความหนืดชนะ',
      unit: 'ไม่มีหน่วย',
      analogy: 'เหมือนกรรมการชูมือตัดสินระหว่าง "ทีมมวลอากาศ (Inertial)" กับ "ทีมความเหนียวหนืด (Viscous)"',
      example: 'หนังสือในอากาศ: Re* ≈ 500 (แรงเฉื่อยชนะขาด!) | แผ่นในกลีเซอรีน: Re* < 0.1 (ความหนืดชนะขาด!)',
    },
    {
      id: 'Ma',
      category: 'dimless',
      symbolTex: '\\mathrm{Ma}',
      plain: 'Ma',
      thaiRead: 'มัค (เลขมัค)',
      enRead: 'Mach number',
      speechText: 'เลขมัค',
      title: 'เลขมัค (อัตราเร็วลม ÷ อัตราเร็วเสียง 343 m/s)',
      kidMeaning: 'เอาความเร็วลม u(L) หารด้วยความเร็วเสียง (343 m/s) ถ้า Ma < 0.3 (< 103 m/s) ถือว่าอากาศไม่อัดตัว หากเข้าใกล้ 0.3 ขึ้นไปความอัดตัวและคลื่นเสียงจะเริ่มเด่น!',
      unit: 'ไม่มีหน่วย',
      analogy: 'ลมหนังสือปิดปกติอยู่ที่ Ma ≈ 0.05 แต่เสี้ยววินาทีสุดท้ายก่อนชน Ma พุ่งขึ้นจนเกิดคลื่นเสียง "ปัง!"',
      example: 'u = 20 m/s → Ma = 20/343 ≈ 0.058 (< 0.3)',
    },
    {
      id: 'R2',
      category: 'dimless',
      symbolTex: 'R^2',
      plain: 'R²',
      thaiRead: 'อาร์-สแควร์ (อาร์กำลังสอง)',
      enRead: 'R-squared',
      speechText: 'อาร์สแควร์',
      title: 'สัมประสิทธิ์การตัดสินใจ (ความแม่นของทฤษฎีเทียบข้อมูล)',
      kidMeaning: 'คะแนนความสอดคล้องระหว่างเส้นทฤษฎีกับจุดทดลอง เต็ม 1.000 ยิ่งใกล้ 1 แปลว่าทฤษฎีทำนายตรงกับผลแลปมาก!',
      unit: 'ไม่มีหน่วย (สูงสุดคือ 1.000)',
      analogy: 'เหมือนคะแนนความตรงเป้า R² = 0.98 แปลว่าสมการอธิบายแนวโน้มข้อมูลได้ถึง 98%',
      example: 'ในงาน IYPT หาก Theory-Experiment Overlay ได้ R² > 0.95 ถือว่ายอดเยี่ยมมาก',
    },
    // --- Category: math (เครื่องหมายคณิตศาสตร์) ---
    {
      id: 'propto',
      category: 'math',
      symbolTex: '\\propto',
      plain: '∝',
      thaiRead: 'แปร-ผัน-ตรง-กับ',
      enRead: 'is proportional to',
      speechText: 'แปรผันตรงกับ',
      title: 'เครื่องหมายการแปรผัน (Proportionality)',
      kidMeaning: 'บอกว่าถ้าฝั่งขวาเพิ่มขึ้นเป็น 2 เท่า ฝั่งซ้ายก็เพิ่มตามในสัดส่วนเดียวกัน (ยังไม่สนใจตัวเลขค่าคงที่ข้างหน้า)',
      unit: 'เครื่องหมายทางคณิตศาสตร์',
      analogy: 'J ∝ θ⁻¹ แปลว่ามุมเล็กลงครึ่งหนึ่ง J เพิ่มขึ้น 2 เท่า | B ∝ t³ แปลว่าหนาขึ้น 2 เท่า แข็งขึ้น 8 เท่า!',
      example: 'T_vac ∝ √L แปลว่าปกยาวขึ้น 4 เท่า เวลาตกจะช้าลง √4 = 2 เท่า',
    },
    {
      id: 'approx',
      category: 'math',
      symbolTex: '\\approx',
      plain: '≈',
      thaiRead: 'มี-ค่า-ประ-มาณ',
      enRead: 'approximately equal to',
      speechText: 'มีค่าประมาณ',
      title: 'เท่ากับโดยประมาณ',
      kidMeaning: 'ไม่เป๊ะ 100% แต่ใกล้เคียงมากพอจะใช้คำนวณได้จริงในฟิสิกส์',
      unit: 'เครื่องหมายทางคณิตศาสตร์',
      analogy: 'เหมือนบอกระยะทางโดยประมาณเพื่อคำนวณเวลาเดินทาง',
      example: 'g ≈ 9.81 m/s² หรือ π ≈ 3.1416',
    },
    {
      id: 'll_gg',
      category: 'math',
      symbolTex: '\\ll \\; / \\; \\gg',
      plain: '≪ / ≫',
      thaiRead: 'น้อย-กว่า-มาก-มาก / มาก-กว่า-มาก-มาก',
      enRead: 'much less than / much greater than',
      speechText: 'น้อยกว่ามากๆ และ มากกว่ามากๆ',
      title: 'เปรียบเทียบขนาดต่างกันเป็นสิบหรือร้อยเท่า',
      kidMeaning: 'เครื่องหมาย < หรือ > สองตัวติดกันแปลว่า "ต่างชั้นกันเยอะมากจนตัดเทอมเล็กทิ้งได้" (เช่น ต่างกันเกิน 10 เท่าขึ้นไป)',
      unit: 'เครื่องหมายทางคณิตศาสตร์',
      analogy: 'เงิน 1 บาท ≪ เงิน 1,000 บาท (ตัดตัวเล็กทิ้งแล้วคำตอบแทบไม่เปลี่ยน)',
      example: 'θ ≪ 1 (มุมเล็กหน่วยเรเดียน) | Re* ≫ 10 (แรงเฉื่อยชนะขาด)',
    },
    {
      id: 'integral',
      category: 'math',
      symbolTex: '\\int_0^L \\! \\dots \\, dr',
      plain: '∫₀ᴸ ... dr',
      thaiRead: 'อิน-ทิ-เกรต ตั้ง-แต่ ศูนย์ ถึง แอล เทียบ ตัว-แปร อาร์',
      enRead: 'integral from 0 to L with respect to r',
      speechText: 'อินทิเกรตตั้งแต่ศูนย์ถึงแอล เทียบตัวแปรอาร์',
      title: 'การอินทิเกรต (ซอยเป็นชิ้นจิ๋วแล้วบวกรวมกัน)',
      kidMeaning: 'เครื่องหมาย ∫ รูปตัว S ยืดยาว มาจากคำว่า Sum (ผลรวม)! เราซอยปกหนังสือเป็นแถบเล็ก ๆ หนา dr แล้วบวกตั้งแต่สัน (r=0) จนถึงปลายปก (r=L)',
      unit: 'ขึ้นอยู่กับสิ่งที่เอามาบวก',
      analogy: 'เหมือนหาปริมาตรขนมปังปอนด์โดยหั่นเป็นแผ่นบาง ๆ นับพันแผ่นแล้วบวกปริมาตรทุกแผ่นเข้าด้วยกัน',
      example: 'หาแรงบิดรวมจากความดันใต้ปก: บวกแรงบิดของแถบกระดาษทุกแถบตั้งแต่ r = 0 ถึง r = L',
    },
    {
      id: 'partial',
      category: 'math',
      symbolTex: '\\frac{\\partial p}{\\partial r}',
      plain: '∂p/∂r',
      thaiRead: 'เคอร์-ลี-ดี พี บาย เคอร์-ลี-ดี อาร์ (ดิฟย่อยความดันเทียบระยะ r)',
      enRead: 'partial derivative of p with respect to r',
      speechText: 'เคอร์ลีดี พี บาย เคอร์ลีดี อาร์ หรือ ดิฟย่อยความดันเทียบระยะอาร์',
      title: 'อนุพันธ์ย่อย (Partial Derivative)',
      kidMeaning: 'ตัว ∂ โค้ง ๆ ใช้เมื่อความดัน p เปลี่ยนได้ทั้งตามระยะ r และเวลา t — พอเขียน ∂p/∂r แปลว่า "หยุดเวลาไว้ก่อน แล้วดูว่าความดันเปลี่ยนเร็วแค่ไหนเมื่อขยับระยะ r"',
      unit: 'Pa/m (ความชันของความดัน)',
      analogy: 'เหมือนวัดความชันของภูเขาไปทางทิศตะวันออกอย่างเดียว โดยยังไม่เดินไปทิศเหนือ',
      example: 'ความดันสูงที่สันแล้วลดเหลือ 0 ที่ปากปก ทำให้ ∂p/∂r ติดลบ → ลมจึงไหลออกสู่ปากปก!',
    },
    {
      id: 'bessel',
      category: 'math',
      symbolTex: 'I_0(z), \\; I_1(z)',
      plain: 'I₀(z), I₁(z)',
      thaiRead: 'ไอ-ศูนย์ ออฟ แซด และ ไอ-หนึ่ง ออฟ แซด (ฟังก์ชันเบสเซล)',
      enRead: 'modified Bessel functions I-naught and I-one',
      speechText: 'ไอศูนย์ ออฟ แซด และ ไอหนึ่ง ออฟ แซด ฟังก์ชันเบสเซล',
      title: 'ฟังก์ชันเบสเซลดัดแปลง (โผล่ในสูตร 2D Aspect Ratio)',
      kidMeaning: 'ชื่อฟังดูขั้นสูง แต่ความจริงมันก็คือ “ฟังก์ชันกราฟเรียบ ๆ คล้าย eᶻ” ที่คอมพิวเตอร์คิดจากผลบวกอนุกรม 1 + (z/2)² + ... ใช้คำนวณค่า C_I(W/L) จากเรขาคณิต 2 มิติโดยตรง!',
      unit: 'ไม่มีหน่วย',
      analogy: 'เหมือนฟังก์ชัน sin, cos ที่เป็นคำตอบของวงกลม ส่วน I₀, I₁ เป็นคำตอบของความดันในลิ่มอากาศรูปลิ่ม 2 มิติ!',
      example: 'ที่ z = 0: I₀(0) = 1, I₁(0) = 0 (เว็บคำนวณให้อัตโนมัติ!)',
    },
    {
      id: 'sincos',
      category: 'math',
      symbolTex: '\\sin\\theta, \\; \\cos\\theta',
      plain: 'sin θ, cos θ',
      thaiRead: 'ไซน์-ธี-ตา และ คอส-ธี-ตา',
      enRead: 'sine theta, cosine theta',
      speechText: 'ไซน์ธีตา และ คอสธีตา',
      title: 'ฟังก์ชันตรีโกณมิติจากสามเหลี่ยมปกหนังสือ',
      kidMeaning: 'sin θ = สัดส่วน "ความสูง" ของปลายปกเทียบความยาวปก | cos θ = สัดส่วน "เงาบนโต๊ะ" ของปกเทียบความยาวปก (ค่าอยู่ระหว่าง 0 ถึง 1 สำหรับมุม 0°–90°)',
      unit: 'ไม่มีหน่วย',
      analogy: 'ฉายไฟตรงลงมาจากเพดาน: เงาปกบนโต๊ะยาว L·cos θ ส่วนความสูงจากโต๊ะคือ L·sin θ',
      example: 'θ = 0°: sin 0° = 0, cos 0° = 1 | θ = 60°: sin 60° = 0.866, cos 60° = 0.5',
    },
    {
      id: 'sech2',
      category: 'math',
      symbolTex: '\\mathrm{sech}^2(x)',
      plain: 'sech²(x)',
      thaiRead: 'เซค-ไฮ-เปอร์-โบ-ลิก กำ-ลัง-สอง ของ เอกซ์',
      enRead: 'hyperbolic secant squared of x',
      speechText: 'เซค ไฮเปอร์โบลิก กำลังสอง ของเอกซ์',
      title: 'ฟังก์ชันผลเฉลยแม่นตรงของ Pantaleone (δ = 0)',
      kidMeaning: 'นิยามสั้นนิดเดียว: sech(x) = 2 / (eˣ + e⁻ˣ) กราฟเริ่มจาก 1 แล้วค่อย ๆ ลาดลงแตะ 0 ช้ามากโดยไม่ชน 0 ในเวลาจำกัด!',
      unit: 'ไม่มีหน่วย (ค่าอยู่ระหว่าง 0 ถึง 1)',
      analogy: 'เหมือนแผ่นกระดาษเบาหวิวที่ร่วงลงมาช้า ๆ พอใกล้ถึงโต๊ะก็ลอยอืดอยู่บนเบาะลม',
      example: 'ที่ x = 0: sech²(0) = 1 | ที่ x = 1: sech²(1) ≈ 0.42 | ที่ x = 3: sech²(3) ≈ 0.01',
    },
    {
      id: 'mean_val',
      category: 'math',
      symbolTex: '\\bar{x}',
      plain: 'x̄ (ค่าเฉลี่ย)',
      thaiRead: 'เอกซ์-บาร์ (ค่าเฉลี่ย)',
      enRead: 'x-bar (mean / average)',
      speechText: 'เอกซ์บาร์ ค่าเฉลี่ย',
      title: 'ค่าเฉลี่ยจากการวัดซ้ำหลายรอบ (Mean)',
      kidMeaning: 'เวลาทำแลปซ้ำ 3–5 ครั้ง ค่าที่วัดได้แต่ละรอบจะใกล้เคียงกัน เราจึงนำทุกตัวมาบวกกันแล้วหารด้วยจำนวนครั้ง เพื่อใช้เป็นค่าตัวแทน 1 จุดบนกราฟ!',
      unit: 'หน่วยเดียวกับสิ่งที่วัด',
      analogy: 'เหมือนจับเวลาปล่อยปก 5 รอบแล้วหาค่ากลาง เพื่อลดความแกว่งจากการจับแต่ละครั้ง',
      example: 'วัด 5 รอบได้ 0.24, 0.25, 0.26, 0.25, 0.25 s → ค่าเฉลี่ย x̄ = 0.250 s',
    },
    // --- Category: iypt (ศัพท์ฟิสิกส์สัประยุทธ์) ---
    {
      id: 'iypt_roles',
      category: 'iypt',
      symbolTex: '\\text{PF}',
      plain: 'Reporter / Opponent / Reviewer',
      thaiRead: 'รี-พอร์ต-เตอร์ / ออป-โพ-เนนต์ / รี-วิว-เวอร์',
      enRead: 'Physics Fight roles',
      speechText: 'รีพอร์ตเตอร์ ฝ่ายนำเสนอ, ออปโพเนนต์ ฝ่ายซักค้าน, รีวิวเวอร์ ฝ่ายวิพากษ์',
      title: '3 บทบาทในศึกฟิสิกส์สัประยุทธ์ (Physics Fight)',
      kidMeaning: 'Reporter = ผู้นำเสนอผลงาน 12 นาที | Opponent = ฝ่ายถามเจาะจุดอ่อนและถกเถียงฟิสิกส์อย่างสร้างสรรค์ | Reviewer = ผู้สรุปจุดเด่น-จุดด้อยของทั้งสองฝ่าย',
      unit: 'รูปแบบการแข่งขัน PYPT / IYPT',
      analogy: 'เหมือนงานประชุมนักวิจัยรุ่นเยาว์ที่มีการแลกเปลี่ยนโต้แย้งอย่างมีเหตุผลด้วยหลักฐานจากแลปและสมการ',
      example: 'ถ้าเราทำ Controlled Ablation ครบ ฝ่าย Opponent จะหาช่องโหว่ได้ยากมาก!',
    },
    {
      id: 'ablation',
      category: 'iypt',
      symbolTex: '\\text{Ablation}',
      plain: 'Controlled Ablation',
      thaiRead: 'คอน-โทรลด์ แอ็บ-เล-ชัน (การทดลองตัดทีละปัจจัย)',
      enRead: 'Controlled Ablation',
      speechText: 'คอนโทรลด์ แอ็บเลชัน การทดลองตัดทีละปัจจัย',
      title: 'การทดลองควบคุมแบบปิด-เปิดทีละกลไก',
      kidMeaning: 'วิธีพิสูจน์แบบนักสืบ! ถ้าอยากรู้ว่า "อากาศ" หรือ "สันหนังสือ" ทำให้ปกตกช้า ก็ใช้สันเดิมแต่ลองเจาะรูที่ปก หรือปิด-เปิดผนังข้าง เทียบกันตรง ๆ เลย!',
      unit: 'ระเบียบวิธีวิจัยทางวิทยาศาสตร์',
      analogy: 'เหมือนอยากรู้ว่าเครื่องปรุงไหนเปลี่ยนรสซุป ก็ต้ม 2 หม้อที่เหมือนกันทุกอย่าง ต่างกันแค่ปัจจัยเดียว',
      example: 'Ablation 1: เปิด vs ปิดขอบข้าง | Ablation 2: ปกทึบ vs ปกเจาะรู',
    },
    {
      id: 'overlay',
      category: 'iypt',
      symbolTex: '\\text{Overlay}',
      plain: 'Theory–Experiment Overlay',
      thaiRead: 'เธีย-รี เอ็กซ์-เพอ-ริ-เมนต์ โอ-เวอร์-เลย์',
      enRead: 'Theory-Experiment Overlay',
      speechText: 'เธียรี เอ็กซ์เพอริเมนต์ โอเวอร์เลย์ การซ้อนเส้นทฤษฎีบนผลทดลองจริง',
      title: 'การวางเส้นทฤษฎีอิสระทับจุดทดลอง (มาตรฐานทองคำ IYPT)',
      kidMeaning: 'วัดค่า L, W, m, τ_f, k_θ แยกมาก่อน แล้วเอาสมการทำนายเส้นโค้งมาพล็อตทับจุดทดลองจริงโดยไม่แอบปรับแต่งเลข (ต่างจาก Curve Fit ที่แอบดัดเส้นให้ตรงจุด)',
      unit: 'มาตรฐานการนำเสนอกราฟ IYPT',
      analogy: 'เหมือนทำนายผลก่อนเปิดเฉลย (Overlay) ย่อมน่าเชื่อถือกว่าเห็นข้อมูลแล้วค่อยแอบจูนตัวเลข (Curve Fit)!',
      example: 'ดูตัวอย่างจริงได้ใน โหมดทำแลป → สมุดบันทึกผลจริง & Mock Data',
    },
  ];

  const GLOSSARY_MAP = {};
  GLOSSARY.forEach(item => { GLOSSARY_MAP[item.id] = item; });

  function speakThai(text) {
    try {
      if (!('speechSynthesis' in window)) {
        window.FallingBookApp.showToast && window.FallingBookApp.showToast('เบราว์เซอร์นี้ไม่รองรับเสียงอ่านอัตโนมัติ (อ่านคำอ่านภาษาไทยบนการ์ดได้เลยครับ)');
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'th-TH';
      utter.rate = 0.92;
      const voices = window.speechSynthesis.getVoices();
      const thVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('th'));
      if (thVoice) utter.voice = thVoice;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      window.FallingBookApp.showToast && window.FallingBookApp.showToast('กำลังแสดงคำอ่านเป็นข้อความ');
    }
  }

  function chip(id, showInlineRead) {
    const item = GLOSSARY_MAP[id];
    if (!item) return `<code>${id}</code>`;
    const shortRead = item.thaiRead.split('(')[0].trim();
    const readSpan = showInlineRead ? ` <span class="sym-read-hint">(${shortRead})</span>` : '';
    return `<button type="button" class="sym-chip" data-sym-id="${id}" title="คลิกเพื่อดูคำอ่านและคำอธิบายของ ${item.plain}"><span>$${item.symbolTex}$</span>${readSpan}</button>`;
  }

  function openSymbolModal(id) {
    const item = GLOSSARY_MAP[id];
    if (!item) return;
    const modal = document.getElementById('symbolModal');
    const body = document.getElementById('symbolModalBody');
    if (!modal || !body) return;

    body.innerHTML = `
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="min-w-[56px] h-14 px-2.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-xl font-bold text-indigo-900 dark:text-indigo-200 shrink-0">
            $${item.symbolTex}$
          </div>
          <div>
            <div class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">คลิกอ่านสัญลักษณ์ทีละตัว</div>
            <h3 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">${item.title}</h3>
          </div>
        </div>
        <button type="button" id="closeSymbolModalBtn" class="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition" aria-label="ปิดหน้าต่าง">✕</button>
      </div>

      <div class="mt-4 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 p-3.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="text-[11px] font-semibold text-indigo-700 dark:text-indigo-300">🗣️ อ่านออกเสียงว่า:</div>
          <div class="text-base font-extrabold text-indigo-950 dark:text-white mt-0.5">“${item.thaiRead}”</div>
          <div class="text-xs font-mono text-indigo-700/80 dark:text-indigo-300/80">English: ${item.enRead}</div>
        </div>
        <button type="button" id="speakSymbolBtn" class="px-3.5 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition">
          🔊 กดฟังเสียงอ่าน
        </button>
      </div>

      <div class="mt-3.5 space-y-2.5 text-xs sm:text-sm">
        <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 border border-slate-200/80 dark:border-slate-700">
          <div class="font-bold text-slate-900 dark:text-white mb-0.5">💡 แปลเป็นภาษาเข้าใจง่าย:</div>
          <p class="text-slate-700 dark:text-slate-300 leading-relaxed">${item.kidMeaning}</p>
        </div>
        <div class="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 p-3 border border-amber-200/80 dark:border-amber-800">
          <div class="font-bold text-amber-900 dark:text-amber-200 mb-0.5">🎯 เทียบกับชีวิตประจำวัน:</div>
          <p class="text-amber-950/90 dark:text-amber-100/90 leading-relaxed">${item.analogy}</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div class="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 p-3 border border-teal-200/80 dark:border-teal-800">
            <div class="font-bold text-teal-900 dark:text-teal-200 text-xs mb-0.5">📏 หน่วยวัด (Unit):</div>
            <p class="text-xs text-teal-950/90 dark:text-teal-100/90">${item.unit}</p>
          </div>
          <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 border border-slate-200/80 dark:border-slate-700">
            <div class="font-bold text-slate-900 dark:text-white text-xs mb-0.5">🔢 ตัวอย่างตัวเลขจริง:</div>
            <p class="text-xs text-slate-700 dark:text-slate-300 font-mono">${item.example}</p>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
    if (window.FallingBookApp.renderMathIn) window.FallingBookApp.renderMathIn(body);

    const closeBtn = document.getElementById('closeSymbolModalBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeSymbolModal);
    const speakBtn = document.getElementById('speakSymbolBtn');
    if (speakBtn) speakBtn.addEventListener('click', () => speakThai(item.speechText + ' คือ ' + item.title));
  }

  function closeSymbolModal() {
    const modal = document.getElementById('symbolModal');
    if (modal) modal.classList.add('hidden');
  }

  function renderGlossaryDrawerList(filterCat, query) {
    const listEl = document.getElementById('glossaryDrawerList');
    if (!listEl) return;
    const q = (query || '').trim().toLowerCase();
    const filtered = GLOSSARY.filter(item => {
      if (filterCat && filterCat !== 'all' && item.category !== filterCat) return false;
      if (!q) return true;
      return (
        item.plain.toLowerCase().includes(q) ||
        item.thaiRead.toLowerCase().includes(q) ||
        item.enRead.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.kidMeaning.toLowerCase().includes(q)
      );
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="text-center py-8 text-xs text-slate-500">ไม่พบสัญลักษณ์ที่ตรงกับ “${query}” ลองพิมพ์เช่น ธีตา, โอเมกา, สปริง, เด้ง, พรุน, เบสเซล</div>`;
      return;
    }

    const catColors = {
      greek: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200',
      math: 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200',
      physics: 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200',
      dimless: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200',
      iypt: 'bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-200',
    };
    const catNames = {
      greek: 'อักษรกรีก',
      math: 'คณิตศาสตร์',
      physics: 'ตัวแปรฟิสิกส์',
      dimless: 'เลขไร้มิติ',
      iypt: 'ศัพท์ IYPT',
    };

    listEl.innerHTML = filtered.map(item => `
      <div class="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 p-3 hover:border-indigo-400 transition">
        <div class="flex items-start justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <div class="min-w-[44px] h-10 px-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 flex items-center justify-center text-sm font-bold text-indigo-900 dark:text-indigo-200 shrink-0">
              $${item.symbolTex}$
            </div>
            <div>
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-xs font-extrabold text-indigo-800 dark:text-indigo-300">อ่านว่า: ${item.thaiRead}</span>
                <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold ${catColors[item.category]}">${catNames[item.category]}</span>
              </div>
              <div class="text-xs font-bold text-slate-900 dark:text-white mt-0.5">${item.title}</div>
            </div>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" data-speak="${item.speechText}" class="drawer-speak-btn p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 text-xs" title="ฟังเสียงอ่าน">🔊</button>
            <button type="button" data-sym-id="${item.id}" class="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">ละเอียด</button>
          </div>
        </div>
        <p class="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${item.kidMeaning}</p>
        <div class="mt-1.5 text-[11px] text-amber-800 dark:text-amber-300">🎯 ${item.analogy}</div>
      </div>
    `).join('');

    if (window.FallingBookApp.renderMathIn) window.FallingBookApp.renderMathIn(listEl);

    listEl.querySelectorAll('.drawer-speak-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        speakThai(btn.dataset.speak);
      });
    });
  }

  function initGlossaryUI() {
    document.body.addEventListener('click', (e) => {
      const symBtn = e.target.closest('[data-sym-id]');
      if (symBtn) {
        e.preventDefault();
        openSymbolModal(symBtn.dataset.symId);
        return;
      }
      const readBtn = e.target.closest('[data-read-aloud]');
      if (readBtn) {
        e.preventDefault();
        speakThai(readBtn.dataset.readAloud);
      }
    });

    const modal = document.getElementById('symbolModal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeSymbolModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeSymbolModal();
        const drawer = document.getElementById('glossaryDrawer');
        if (drawer && !drawer.classList.contains('hidden')) drawer.classList.add('hidden');
      }
    });

    const fab = document.getElementById('glossaryFab');
    const drawer = document.getElementById('glossaryDrawer');
    const closeDrawer = document.getElementById('closeGlossaryDrawer');
    const searchInput = document.getElementById('glossarySearch');
    let activeCat = 'all';

    if (fab && drawer) {
      fab.addEventListener('click', () => {
        drawer.classList.toggle('hidden');
        if (!drawer.classList.contains('hidden')) {
          renderGlossaryDrawerList(activeCat, searchInput ? searchInput.value : '');
          if (searchInput) searchInput.focus();
        }
      });
    }
    if (closeDrawer && drawer) {
      closeDrawer.addEventListener('click', () => drawer.classList.add('hidden'));
    }
    if (searchInput) {
      searchInput.addEventListener('input', () => renderGlossaryDrawerList(activeCat, searchInput.value));
    }
    document.querySelectorAll('.glossary-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.gcat;
        document.querySelectorAll('.glossary-cat-btn').forEach(b => {
          b.className = 'glossary-cat-btn px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition';
        });
        btn.className = 'glossary-cat-btn px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-indigo-700 text-white transition';
        renderGlossaryDrawerList(activeCat, searchInput ? searchInput.value : '');
      });
    });
  }

  function buildEquationCard(opts) {
    const breakdownHtml = (opts.breakdown || []).map(b => `
      <div class="flex items-start gap-2 text-xs p-2 rounded-lg bg-white/80 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/80">
        <div class="shrink-0 mt-0.5">${b.symId ? chip(b.symId, false) : `<span class="px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900 font-mono font-bold text-indigo-900 dark:text-indigo-200">${b.raw}</span>`}</div>
        <div>
          <span class="font-bold text-slate-900 dark:text-white">${b.role}:</span>
          <span class="text-slate-600 dark:text-slate-300">${b.detail}</span>
        </div>
      </div>
    `).join('');

    const workedHtml = opts.workedExample ? `
      <div class="px-4 py-3 bg-emerald-50/60 dark:bg-emerald-950/30 border-t border-emerald-200/70 dark:border-emerald-900 text-xs text-emerald-950 dark:text-emerald-100 leading-relaxed">
        <div class="font-bold text-emerald-800 dark:text-emerald-300 mb-1">🧮 ลองแทนตัวเลขจริงทีละขั้น:</div>
        <div>${opts.workedExample}</div>
      </div>
    ` : '';

    return `
      <div class="eq-box my-3.5">
        ${opts.title ? `<div class="px-4 py-2 bg-slate-100/80 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center justify-between gap-2"><span>${opts.title}</span><span class="text-[10px] font-normal text-indigo-600 dark:text-indigo-400">คลิกสัญลักษณ์ประเพื่อดูคำอ่าน</span></div>` : ''}
        <div class="px-4 py-3 text-center overflow-x-auto">$$${opts.latex}$$</div>
        <div class="eq-reading-strip px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="text-indigo-950 dark:text-indigo-100 leading-relaxed">
            <span class="font-bold text-indigo-700 dark:text-indigo-300">🗣️ คำอ่านเต็มสมการ:</span> “${opts.thaiReading}”
          </div>
          <button type="button" data-read-aloud="${(opts.speechText || opts.thaiReading).replace(/"/g, '')}" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold shrink-0 transition">🔊 ฟังเสียงอ่าน</button>
        </div>
        ${breakdownHtml ? `<div class="p-3 bg-slate-50/70 dark:bg-slate-800/40 border-t border-slate-200/70 dark:border-slate-700/70 grid grid-cols-1 sm:grid-cols-2 gap-2">${breakdownHtml}</div>` : ''}
        ${workedHtml}
      </div>
    `;
  }

  window.FallingBookApp.Glossary = {
    LIST: GLOSSARY,
    MAP: GLOSSARY_MAP,
    chip,
    speakThai,
    openSymbolModal,
    closeSymbolModal,
    renderGlossaryDrawerList,
    initGlossaryUI,
    buildEquationCard,
  };
})();

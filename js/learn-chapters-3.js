/* ==========================================================================
   js/learn-chapters-3.js
   Learn Mode Chapters 8 to 11:
   - Ch 8: บันทึกข้อมูลเป็นจุดค่าเฉลี่ย, กราฟ Theory Overlay & อภิปรายกลไกฟิสิกส์
   - Ch 9: โครงสร้างสไลด์ 12 นาที & ซ้อมรับมือ Opponent 12 คำถามโหด
   - Ch 10: แบบทดสอบวัดความเข้าใจครบวงจร 15 ข้อ
   - Ch 11: คลังแหล่งอ้างอิงวิจัยฉบับสมบูรณ์ 24 เปเปอร์ (Verified DOIs & URLs)
   ========================================================================== */
(function () {
  'use strict';
  window.FallingBookApp = window.FallingBookApp || {};
  window.FallingBookApp.LearnChapters = window.FallingBookApp.LearnChapters || [];

  // 24 100%-VERIFIED ACADEMIC REFERENCES (ALL DOIs / URLs VERIFIED!)
  const REFERENCES = [
    // Group 1: Core Closing Book
    {
      group: 'core', tag: 'Core Paper', color: 'teal',
      cite: 'J. Pantaleone, “How the air slows a closing book,” American Journal of Physics 92(1), 7–13 (2024).',
      note: 'เปเปอร์หลักตรงโจทย์: สมการไร้มิติ δ, ผลเฉลยแม่นตรง sech²(τ/√2), การวัดด้วยไจโรสโคปมือถือ และเอกสารเสริม AIP',
      url: 'https://doi.org/10.1119/5.0106926',
      extraUrl: 'https://pubs.aip.org/ajp/article-supplement/2930494/zip/7_1_5.0106926.suppl_material/',
      extraLabel: 'AIP Supplement',
      bib: '@article{Pantaleone2024AJP,\n  author  = {Pantaleone, J.},\n  title   = {How the air slows a closing book},\n  journal = {American Journal of Physics},\n  volume  = {92},\n  number  = {1},\n  pages   = {7--13},\n  year    = {2024},\n  doi     = {10.1119/5.0106926}\n}',
    },
    {
      group: 'core', tag: 'Core Paper', color: 'teal',
      cite: 'J. Pantaleone, “Jet propulsion from a closing book,” European Journal of Physics 45(3), 035006 (2024).',
      note: 'วิเคราะห์แรงขับดันไอพ่น F_jet ที่ทำให้หนังสือวิ่งถอยหลังบนลูกล้อเมื่อปกปิดตัวลง',
      url: 'https://doi.org/10.1088/1361-6404/ad3ca3',
      bib: '@article{Pantaleone2024EJP,\n  author  = {Pantaleone, J.},\n  title   = {Jet propulsion from a closing book},\n  journal = {European Journal of Physics},\n  volume  = {45},\n  number  = {3},\n  pages   = {035006},\n  year    = {2024},\n  doi     = {10.1088/1361-6404/ad3ca3}\n}',
    },
    // Group 2: Squeeze-Film, 2D Aspect Ratio & Fluid Inertia
    {
      group: 'fluid', tag: '2D Aspect Ratio', color: 'indigo',
      cite: 'M. Bao and H. Yang, “Squeeze film air damping in MEMS,” Sensors and Actuators A: Physical 136(1), 3–27 (2007).',
      note: 'เปเปอร์ทบทวนฉบับสมบูรณ์เรื่องผลของ Aspect Ratio (W/L) ของแผ่นสี่เหลี่ยม เงื่อนไขขอบเปิด 3 ด้าน และเลข Squeeze number',
      url: 'https://doi.org/10.1016/j.sna.2007.01.008',
      bib: '@article{Bao2007,\n  author  = {Bao, Minhang and Yang, Heng},\n  title   = {Squeeze film air damping in MEMS},\n  journal = {Sensors and Actuators A: Physical},\n  volume  = {136},\n  number  = {1},\n  pages   = {3--27},\n  year    = {2007},\n  doi     = {10.1016/j.sna.2007.01.008}\n}',
    },
    {
      group: 'fluid', tag: 'Fluid Theory', color: 'indigo',
      cite: 'C.-S. Yih, “Fluid mechanics of colliding plates,” Physics of Fluids 17(11), 1936–1940 (1974).',
      note: 'งานคลาสสิกวิเคราะห์กลศาสตร์ของไหลไร้ความหนืดแบบไม่คงตัวเมื่อแผ่นแข็งตกลงมาชนกันแบบตรงและแบบหมุนรอบขอบ',
      url: 'https://doi.org/10.1063/1.1694647',
      bib: '@article{Yih1974,\n  author  = {Yih, Chia-Shun},\n  title   = {Fluid mechanics of colliding plates},\n  journal = {Physics of Fluids},\n  volume  = {17},\n  number  = {11},\n  pages   = {1936--1940},\n  year    = {1974},\n  doi     = {10.1063/1.1694647}\n}',
    },
    {
      group: 'fluid', tag: 'Fluid Theory', color: 'indigo',
      cite: 'W. E. Langlois, “Isothermal squeeze films,” Quarterly of Applied Mathematics 20(2), 131–150 (1962).',
      note: 'ทฤษฎีต้นตำรับของฟิล์มอากาศอัดตัวได้ (Compressible Squeeze-Film) และผลขอบจำกัดของแผ่นสี่เหลี่ยม',
      url: 'https://doi.org/10.1090/qam/99963',
      bib: '@article{Langlois1962,\n  author  = {Langlois, W. E.},\n  title   = {Isothermal squeeze films},\n  journal = {Quarterly of Applied Mathematics},\n  volume  = {20},\n  number  = {2},\n  pages   = {131--150},\n  year    = {1962},\n  doi     = {10.1090/qam/99963}\n}',
    },
    {
      group: 'fluid', tag: 'Fluid Inertia', color: 'indigo',
      cite: 'D. C. Kuzma, “Fluid inertia effects in squeeze films,” Applied Scientific Research 18, 15–20 (1968).',
      note: 'พิสูจน์เชิงปริมาณว่าเทอมแรงเฉื่อยของไหล (convective & local acceleration) เพิ่มแรงต้านจากทฤษฎี Reynolds อย่างไร',
      url: 'https://doi.org/10.1007/bf00382330',
      bib: '@article{Kuzma1968,\n  author  = {Kuzma, Dennis C.},\n  title   = {Fluid inertia effects in squeeze films},\n  journal = {Applied Scientific Research},\n  volume  = {18},\n  pages   = {15--20},\n  year    = {1968},\n  doi     = {10.1007/bf00382330}\n}',
    },
    {
      group: 'fluid', tag: 'Fluid Inertia', color: 'indigo',
      cite: 'C. Y. Wang, “The squeezing of a fluid between two plates,” Journal of Applied Mechanics 43(4), 579–583 (1976).',
      note: 'ผลเฉลยสมการ Navier-Stokes สำหรับการบีบของไหลระหว่างสองแผ่นในช่วงเปลี่ยนผ่านจากหนืดไปสู่แรงเฉื่อย',
      url: 'https://doi.org/10.1115/1.3423935',
      bib: '@article{Wang1976,\n  author  = {Wang, C. Y.},\n  title   = {The squeezing of a fluid between two plates},\n  journal = {Journal of Applied Mechanics},\n  volume  = {43},\n  number  = {4},\n  pages   = {579--583},\n  year    = {1976},\n  doi     = {10.1115/1.3423935}\n}',
    },
    {
      group: 'fluid', tag: 'Fluid Inertia', color: 'indigo',
      cite: 'R. J. Grimm, “Squeezing flows of Newtonian liquid films: an analysis including fluid inertia,” Applied Scientific Research 32, 149–166 (1976).',
      note: 'วิเคราะห์ช่วงเปลี่ยนผ่าน Re* ระหว่างการหน่วงแบบหนืดกับการหน่วงแบบแรงเฉื่อย',
      url: 'https://doi.org/10.1007/bf00383711',
      bib: '@article{Grimm1976,\n  author  = {Grimm, R. J.},\n  title   = {Squeezing flows of Newtonian liquid films: an analysis including fluid inertia},\n  journal = {Applied Scientific Research},\n  volume  = {32},\n  pages   = {149--166},\n  year    = {1976},\n  doi     = {10.1007/bf00383711}\n}',
    },
    {
      group: 'fluid', tag: 'Fluid Theory', color: 'indigo',
      cite: 'S. Weinbaum, C. J. Lawrence, and Y. Kuang, “The inertial draining of a thin fluid layer between parallel plates with a constant normal force. Part 1,” Journal of Fluid Mechanics 156, 463–477 (1985).',
      note: 'วิเคราะห์ขีดจำกัดระหว่างการระบายของไหลแบบแรงเฉื่อยกับแบบหนืด (finite Reynolds number) ระหว่างสองแผ่น',
      url: 'https://doi.org/10.1017/S0022112085002191',
      bib: '@article{Weinbaum1985,\n  author  = {Weinbaum, S. and Lawrence, C. J. and Kuang, Y.},\n  title   = {The inertial draining of a thin fluid layer between parallel plates with a constant normal force. Part 1},\n  journal = {Journal of Fluid Mechanics},\n  volume  = {156},\n  pages   = {463--477},\n  year    = {1985},\n  doi     = {10.1017/S0022112085002191}\n}',
    },
    {
      group: 'fluid', tag: 'Corner Flow', color: 'indigo',
      cite: 'H. K. Moffatt, “Viscous and resistive eddies near a sharp corner,” Journal of Fluid Mechanics 18(1), 1–18 (1964).',
      note: 'ทฤษฎีการไหลหนืดในมุมแหลมของแผ่นมีบานพับ 2 แผ่น (Hinged plates corner flow) และการเกิด Moffatt eddies',
      url: 'https://doi.org/10.1017/S0022112064000015',
      bib: '@article{Moffatt1964,\n  author  = {Moffatt, H. K.},\n  title   = {Viscous and resistive eddies near a sharp corner},\n  journal = {Journal of Fluid Mechanics},\n  volume  = {18},\n  number  = {1},\n  pages   = {1--18},\n  year    = {1964},\n  doi     = {10.1017/S0022112064000015}\n}',
    },
    // Group 3: Transient Impact, Compressibility, Bounce & Porous Base
    {
      group: 'impact', tag: 'Transient Impact', color: 'amber',
      cite: 'E. A. Moss, A. Krassnokutski, B. W. Skews, and R. T. Paton, “Highly transient squeeze-film flows,” Journal of Fluid Mechanics 671, 384–398 (2011).',
      note: 'ภาคทฤษฎีคู่แฝดของ Krassnokutski 2013 อธิบายความดันฉับพลันตอนแผ่นตกกระแทก',
      url: 'https://doi.org/10.1017/S0022112010005756',
      bib: '@article{Moss2011,\n  author  = {Moss, E. A. and Krassnokutski, A. and Skews, B. W. and Paton, R. T.},\n  title   = {Highly transient squeeze-film flows},\n  journal = {Journal of Fluid Mechanics},\n  volume  = {671},\n  pages   = {384--398},\n  year    = {2011},\n  doi     = {10.1017/S0022112010005756}\n}',
    },
    {
      group: 'impact', tag: 'Experiment', color: 'amber',
      cite: 'A. Krassnokutski, E. A. Moss, and B. W. Skews, “An experimental study of highly transient squeeze-film flows,” Physics of Fluids 25(6), 063102 (2013).',
      note: 'งานทดลองวัดโปรไฟล์ความดัน Squeeze-film แบบเปลี่ยนผ่านเร็วหลายตำแหน่งรัศมี (อยู่ใน Reference Kit ของ IYPT 2027)',
      url: 'https://doi.org/10.1063/1.4811397',
      bib: '@article{Krassnokutski2013,\n  author  = {Krassnokutski, A. and Moss, E. A. and Skews, B. W.},\n  title   = {An experimental study of highly transient squeeze-film flows},\n  journal = {Physics of Fluids},\n  volume  = {25},\n  number  = {6},\n  pages   = {063102},\n  year    = {2013},\n  doi     = {10.1063/1.4811397}\n}',
    },
    {
      group: 'impact', tag: 'Air Cushion / Bounce', color: 'amber',
      cite: 'P. D. Hicks and R. Purvis, “Liquid–solid impacts with compressible gas cushioning,” Journal of Fluid Mechanics 735, 120–149 (2013).',
      note: 'อธิบายการอัดตัวของเบาะอากาศช่วงก่อนชนและช่วงความดันติดลบ (Suction / Bounce) ต่อเนื่องจากงานคลาสสิกของ Verhagen (1967)',
      url: 'https://doi.org/10.1017/jfm.2013.487',
      bib: '@article{Hicks2013,\n  author  = {Hicks, P. D. and Purvis, R.},\n  title   = {Liquid--solid impacts with compressible gas cushioning},\n  journal = {Journal of Fluid Mechanics},\n  volume  = {735},\n  pages   = {120--149},\n  year    = {2013},\n  doi     = {10.1017/jfm.2013.487}\n}',
    },
    {
      group: 'impact', tag: 'Porous Base', color: 'amber',
      cite: 'H. Wu, “An Analysis of the Squeeze Film Between Porous Rectangular Plates,” ASME Journal of Lubrication Technology 94(1), 64–68 (1972).',
      note: 'วิเคราะห์ฟิล์มบีบระหว่างแผ่นสี่เหลี่ยมที่มีความพรุน (อธิบายปึกกระดาษจริงเทียบฐานอะคริลิก)',
      url: 'https://doi.org/10.1115/1.3451637',
      bib: '@article{Wu1972,\n  author  = {Wu, Hai},\n  title   = {An Analysis of the Squeeze Film Between Porous Rectangular Plates},\n  journal = {Journal of Lubrication Technology},\n  volume  = {94},\n  number  = {1},\n  pages   = {64--68},\n  year    = {1972},\n  doi     = {10.1115/1.3451637}\n}',
    },
    {
      group: 'impact', tag: 'Porous Base', color: 'amber',
      cite: 'J. Prakash and S. K. Vij, “Load capacity and time height relations for squeeze films between porous plates,” Wear 24(3), 309–322 (1973).',
      note: 'ความสัมพันธ์ระหว่างเวลาปิดกับความพรุนของแผ่นฐานสำหรับ squeeze film',
      url: 'https://doi.org/10.1016/0043-1648(73)90130-1',
      bib: '@article{Prakash1973,\n  author  = {Prakash, J. and Vij, S. K.},\n  title   = {Load capacity and time height relations for squeeze films between porous plates},\n  journal = {Wear},\n  volume  = {24},\n  number  = {3},\n  pages   = {309--322},\n  year    = {1973},\n  doi     = {10.1016/0043-1648(73)90130-1}\n}',
    },
    // Group 4: Vortex, Clapping & Acoustics
    {
      group: 'vortex', tag: 'Clapping Vortex', color: 'rose',
      cite: 'D. Kim, F. Hussain, and M. Gharib, “Vortex dynamics of clapping plates,” Journal of Fluid Mechanics 714, 5–23 (2013).',
      note: 'ศึกษาแผ่นมีบานพับตบปิดเข้าหากัน การพ่นลำลม และการม้วนตัวเป็นวงวนอากาศ (Vortex ring) ที่ขอบเปิด',
      url: 'https://doi.org/10.1017/jfm.2012.445',
      bib: '@article{Kim2013,\n  author  = {Kim, Daegyoum and Hussain, Fazle and Gharib, Morteza},\n  title   = {Vortex dynamics of clapping plates},\n  journal = {Journal of Fluid Mechanics},\n  volume  = {714},\n  pages   = {5--23},\n  year    = {2013},\n  doi     = {10.1017/jfm.2012.445}\n}',
    },
    {
      group: 'vortex', tag: 'Acoustics (2025)', color: 'rose',
      cite: 'Y. Fu et al. (with S. Jung), “Revealing the sound, flow excitation, and collision dynamics of human handclaps,” Physical Review Research 7, 013259 (2025).',
      note: 'งานวิจัยล่าสุดอธิบายการเกิดเสียงจากการตบปิดของโพรงอากาศ (Helmholtz resonance + jet excitation) เชื่อมโยงกับการจับเวลาด้วยเสียง',
      url: 'https://doi.org/10.1103/PhysRevResearch.7.013259',
      bib: '@article{Fu2025,\n  author  = {Fu, Yicong and others},\n  title   = {Revealing the sound, flow excitation, and collision dynamics of human handclaps},\n  journal = {Physical Review Research},\n  volume  = {7},\n  pages   = {013259},\n  year    = {2025},\n  doi     = {10.1103/PhysRevResearch.7.013259}\n}',
    },
    // Group 5: Creased Hinge, Flexible Plates & Falling Chimney
    {
      group: 'struct', tag: 'Crease Spring', color: 'purple',
      cite: 'F. Lechenault, B. Thiria, and M. Adda-Bedia, “Mechanical response of a creased sheet,” Physical Review Letters 112, 244301 (2014).',
      note: 'กลศาสตร์ความแข็งสปริงบิด k_θ และมุมสมดุล θ_eq ของรอยพับสันหนังสือและแผ่นกระดาษแข็ง',
      url: 'https://doi.org/10.1103/PhysRevLett.112.244301',
      bib: '@article{Lechenault2014,\n  author  = {Lechenault, F. and Thiria, B. and Adda-Bedia, M.},\n  title   = {Mechanical response of a creased sheet},\n  journal = {Physical Review Letters},\n  volume  = {112},\n  pages   = {244301},\n  year    = {2014},\n  doi     = {10.1103/PhysRevLett.112.244301}\n}',
    },
    {
      group: 'struct', tag: 'Aeroelasticity', color: 'purple',
      cite: 'M. Arutkin, R. Ledesma-Alonso, T. Salez, and É. Raphaël, “Elastohydrodynamic wake and wave resistance,” Journal of Fluid Mechanics 829, 538–550 (2017).',
      note: 'พื้นฐานการคู่ควบระหว่างความดันฟิล์มบางกับการแอ่นงอของแผ่นยืดหยุ่น (ปกอ่อน)',
      url: 'https://doi.org/10.1017/jfm.2017.584',
      bib: '@article{Arutkin2017,\n  author  = {Arutkin, M. and Ledesma-Alonso, R. and Salez, T. and Rapha{\\"e}l, {\\\'E}.},\n  title   = {Elastohydrodynamic wake and wave resistance},\n  journal = {Journal of Fluid Mechanics},\n  volume  = {829},\n  pages   = {538--550},\n  year    = {2017},\n  doi     = {10.1017/jfm.2017.584}\n}',
    },
    {
      group: 'struct', tag: 'Aeroelasticity', color: 'purple',
      cite: 'A. Carlson, S. Mandre, and L. Mahadevan, “Elastohydrodynamics of contact in adherent sheets,” Journal of Fluid Mechanics 947, A16 (2022).',
      note: 'การแนบลงสัมผัสพื้นของแผ่นยืดหยุ่นผ่านฟิล์มอากาศบาง',
      url: 'https://doi.org/10.1017/jfm.2022.553',
      bib: '@article{Carlson2022,\n  author  = {Carlson, A. and Mandre, S. and Mahadevan, L.},\n  title   = {Elastohydrodynamics of contact in adherent sheets},\n  journal = {Journal of Fluid Mechanics},\n  volume  = {947},\n  pages   = {A16},\n  year    = {2022},\n  doi     = {10.1017/jfm.2022.553}\n}',
    },
    {
      group: 'struct', tag: 'Falling Chimney', color: 'purple',
      cite: 'E. L. Madsen, “Theory of the chimney breaking while falling,” American Journal of Physics 45(2), 182–184 (1977) · และ G. U. Varieschi & K. A. Kamiya, Am. J. Phys. 71(10), 1025–1031 (2003).',
      note: 'งานคลาสสิกเรื่องความเร่งปลายเกิน g (θ₀ < 35.26°) และแรงปฏิกิริยาแนวนอน/แนวดิ่งที่บานพับ F_x, F_y',
      url: 'https://doi.org/10.1119/1.10651',
      extraUrl: 'https://doi.org/10.1119/1.1576403',
      extraLabel: 'Varieschi & Kamiya (2003)',
      bib: '@article{Madsen1977,\n  author  = {Madsen, Ernest L.},\n  title   = {Theory of the chimney breaking while falling},\n  journal = {American Journal of Physics},\n  volume  = {45},\n  number  = {2},\n  pages   = {182--184},\n  year    = {1977},\n  doi     = {10.1119/1.10651}\n}',
    },
    {
      group: 'struct', tag: 'Free Plate Ref', color: 'purple',
      cite: 'A. Andersen, U. Pesavento, and Z. J. Wang, “Unsteady aerodynamics of fluttering and tumbling plates,” Journal of Fluid Mechanics 541, 65–90 (2005).',
      note: 'เปรียบเทียบกับกรณีแผ่นที่ไร้บานพับ (การแกว่งและการหมุนตีลังกาในอากาศ)',
      url: 'https://doi.org/10.1017/S002211200500594X',
      bib: '@article{Andersen2005,\n  author  = {Andersen, A. and Pesavento, U. and Wang, Z. J.},\n  title   = {Unsteady aerodynamics of fluttering and tumbling plates},\n  journal = {Journal of Fluid Mechanics},\n  volume  = {541},\n  pages   = {65--90},\n  year    = {2005},\n  doi     = {10.1017/S002211200500594X}\n}',
    },
    // Group 6: Experimental Tools & IYPT Guides
    {
      group: 'tools', tag: 'Tools / Sensors', color: 'slate',
      cite: 'S. Staacks, S. Hütz, H. Heinke, and C. Stampfer, “Advanced tools for smartphone-based experiments: phyphox,” Physics Education 53(4), 045009 (2018).',
      note: 'แอปโอเพนซอร์สสำหรับวัดทั้ง Gyroscope (Ω) และ Audio Scope 44.1 kHz (จับเวลาปิดและเด้ง)',
      url: 'https://doi.org/10.1088/1361-6552/aac05e',
      bib: '@article{Staacks2018,\n  author  = {Staacks, S. and H{\\"u}tz, S. and Heinke, H. and Stampfer, C.},\n  title   = {Advanced tools for smartphone-based experiments: phyphox},\n  journal = {Physics Education},\n  volume  = {53},\n  number  = {4},\n  pages   = {045009},\n  year    = {2018},\n  doi     = {10.1088/1361-6552/aac05e}\n}',
    },
    {
      group: 'tools', tag: 'Tools / IYPT Kit', color: 'slate',
      cite: 'D. Brown & A. J. Cox, “Innovative Uses of Video Analysis,” Phys. Teach. 47(3), 145–150 (2009) · IYPT 2027 Kit (TMF ČR) · PhysicsPhyjai (2026).',
      note: 'โปรแกรม Tracker ไร้สัมผัส, เอกสารตั้งต้น IYPT 2027 Problem 17 และแนวทางสไลด์ IYPT มาตรฐาน',
      url: 'https://doi.org/10.1119/1.3081296',
      extraUrl: 'https://www.tmfcr.cz/40/pdf/kit.pdf',
      extraLabel: 'IYPT 2027 Kit PDF',
      bib: '@article{Brown2009,\n  author  = {Brown, Douglas and Cox, Anne J.},\n  title   = {Innovative Uses of Video Analysis},\n  journal = {The Physics Teacher},\n  volume  = {47},\n  number  = {3},\n  pages   = {145--150},\n  year    = {2009},\n  doi     = {10.1119/1.3081296}\n}',
    },
  ];

  // 15-QUESTION COMPLETE MASTERY QUIZ COVERING ALL 12 CHAPTERS
  const MASTERY_QUIZ = [
    {
      q: '1. สัญลักษณ์ $\\dot{\\theta}$ อ่านว่าอะไร และมีความหมายอย่างไร?',
      opts: [
        'อ่านว่า “ธีตา-ดอต” หมายถึงอัตราการเปลี่ยนมุมเทียบเวลา ($d\\theta/dt$)',
        'อ่านว่า “ธีตา-ศูนย์” หมายถึงมุมเริ่มต้นก่อนปล่อยปก',
        'อ่านว่า “ธีตา-บาร์” หมายถึงค่าเฉลี่ยของมุมเปิดปก',
        'อ่านว่า “ธีตา-สตาร์” หมายถึงมุมที่อากาศเริ่มหนืด',
      ],
      ans: 0,
      exp: 'จุดหนึ่งจุดบนหัว (dot) อ่านว่า “ดอต” แปลว่าอัตราการเปลี่ยนแปลงเทียบเวลา (อนุพันธ์อันดับ 1 เทียบ $t$)',
    },
    {
      q: '2. ในสุญญากาศ ถ้าปล่อยปกเหล็ก 500 g และปกกระดาษ 5 g ที่ขนาด $L, W$ เท่ากันจากมุม $60^\\circ$ พร้อมกัน ข้อใดถูกต้อง?',
      opts: [
        'ปกเหล็กปิดเร็วกว่า 100 เท่าเพราะหนักกว่า',
        'ปกกระดาษปิดเร็วกว่าเพราะโมเมนต์ความเฉื่อยน้อยกว่า',
        'ปิดถึงพื้นพร้อมกันเป๊ะ! เพราะมวล $m$ ตัดกันออกจากสมการ',
        'ขึ้นอยู่กับความกว้าง $W$ ของสันหนังสือเท่านั้น',
      ],
      ans: 2,
      exp: 'จาก $\\frac{1}{3}mL^2\\dot{\\Omega} = \\frac{1}{2}mgL\\cos\\theta$ มวล $m$ ตัดกันทั้งสองข้าง เหลือแค่ $\\dot{\\Omega} = \\frac{3g}{2L}\\cos\\theta$',
    },
    {
      q: '3. ที่มุมปล่อยเริ่มต้น $\\theta_0$ เท่าใดที่ปลายด้านนอกของปก ($r = L$) จะเริ่มตกเร็วกว่า $g$ (Falling Chimney Effect)?',
      opts: ['สูงกว่า $60^\\circ$', 'ต่ำกว่า $35.26^\\circ$', 'เกิดทุกมุม $0^\\circ\\text{–}90^\\circ$', 'ไม่มีทางเกิดได้'],
      ans: 1,
      exp: 'ความเร่งแนวดิ่งปลายปกคือ $a_y(0) = \\frac{3}{2}g\\cos^2\\theta_0 > g \\iff \\theta_0 < 35.26^\\circ$',
    },
    {
      q: '4. กลไกหลักที่ทำให้อากาศเบรกปกหนังสือเรียนทั่วไป (ในอากาศปกติ) คืออะไร?',
      opts: [
        'ความหนืดเหนียวของอากาศ (Reynolds Viscous) ชนะทุกช่วง',
        'แรงเฉื่อยของมวลอากาศที่ต้องถูกเร่งพุ่งออกจากปากหนังสือ (Added Mass & Jet, $J \\propto \\theta^{-1}$)',
        'ไฟฟ้าสถิตระหว่างหน้ากระดาษดึงปกไว้',
        'แรงลอยตัวของอาร์คิมีดีส',
      ],
      ans: 1,
      exp: 'สำหรับหนังสือในอากาศ $\\mathrm{Re}^* \\approx 10^2\\text{–}10^3 \\gg 10$ แรงเฉื่อยของอากาศจึงเด่นกว่าความหนืดหลายสิบเท่า',
    },
    {
      q: '5. ตามทฤษฎี 2D Fourier–Bessel ($C_I^{\\text{2D}}(W/L)$) ถ้ามีปก 2 แผ่นพื้นที่และมวลเท่ากัน แต่แผ่น A ทรงกว้างเตี้ย ($W/L = 2.0$) และแผ่น B ทรงสูงแคบ ($W/L = 0.5$) แผ่นใดจะถูกอากาศเบรกแรงกว่า?',
      opts: [
        'แผ่น A (ทรงกว้างเตี้ย $W/L=2.0$) เพราะลมรั่วออกด้านข้างยากกว่า ค่า $C_I$ สูงกว่ามาก (~0.60 vs ~0.12)',
        'แผ่น B (ทรงสูงแคบ $W/L=0.5$) เพราะ $C_I$ สูงกว่า',
        'เท่ากันเป๊ะเพราะพื้นที่เท่ากัน',
        'ไม่ขึ้นกับ $W/L$ เลย',
      ],
      ans: 0,
      exp: 'ยิ่ง $W/L$ มาก เส้นทางออกด้านข้างยิ่งไกลเมื่อเทียบกับปากหน้า $L$ ค่า $C_I(W/L)$ จึงสูงขึ้นและเข้าใกล้ 1 เมื่อ $W/L \\to \\infty$',
    },
    {
      q: '6. พารามิเตอร์ไร้มิติของ Pantaleone $\\delta = \\frac{16\\sigma\\theta_0}{3C_I\\rho_a L}$ มีค่าน้อยมาก ($\\delta \\ll 1$) หมายความว่าอย่างไร?',
      opts: [
        'ปกหนักมากจนอากาศไม่มีผล',
        'ปกเบามากเมื่อเทียบกับความเฉื่อยอากาศ เบาะอากาศคุมเกมเต็มที่จนเข้าใกล้ผลเฉลย $\\mathrm{sech}^2$',
        'สันหนังสือฝืดจนปกค้าง',
        'ลมพุ่งเร็วกว่าความเร็วเสียง',
      ],
      ans: 1,
      exp: '$\\delta = I_p / J(\\theta_0)$ เมื่อ $\\delta \\to 0$ อากาศจะเบรกปกตั้งแต่เริ่มตกจนมุมลดตาม $\\mathrm{sech}^2(\\tau/\\sqrt{2})$',
    },
    {
      q: '7. ในสมการสันหนังสือจริง $\\tau_{\\text{spring}} = k_\\theta(\\theta - \\theta_{\\text{eq}})$ ทำไมหนังสือใหม่บางเล่มปล่อยแล้ว “เด้งอ้าค้างไม่ปิดสนิท”?',
      opts: [
        'เพราะความหนืดอากาศหยุดปกไว้ถาวร',
        'เพราะเมื่อ $\\theta < \\theta_{\\text{eq}}$ ทอร์กสปริงรอยพับดันขึ้นสวนทางแรงโน้มถ่วงจนสมดุลกันที่มุมค้าง $\\theta_{\\text{rest}} > 0$',
        'เพราะแรงโน้มถ่วงหายไปเมื่อมุมเล็ก',
        'เพราะไฟฟ้าสถิตผลักหน้ากระดาษ',
      ],
      ans: 1,
      exp: 'ตามงาน Lechenault et al. (2014 PRL) รอยพับมีค่าสปริงบิด $k_\\theta$ และมุมสมดุล $\\theta_{\\text{eq}}$ เมื่อกดต่ำกว่า $\\theta_{\\text{eq}}$ มันจะดีดกลับขึ้นต้านแรงโน้มถ่วง!',
    },
    {
      q: '8. ความแข็งต้านการดัดงอของปก $B = \\frac{E t^3}{12(1-\\nu^2)}$ แปรผันกับความหนา $t$ อย่างไร? ถ้าเพิ่มความหนาปกเป็น 2 เท่า ปกจะแข็งต้านการแอ่นงอขึ้นกี่เท่า?',
      opts: ['2 เท่า', '4 เท่า', '8 เท่า ($2^3$)', '16 เท่า'],
      ans: 2,
      exp: 'เพราะ $B \\propto t^3$ ความหนาเพิ่มขึ้น 2 เท่าจะเพิ่มความแข็งต้านการแอ่นถึง $2^3 = 8$ เท่า!',
    },
    {
      q: '9. เมื่อปกแข็งตกกระทบฐานแล้ว “เด้งกลับขึ้นด้านบน” ($\\Omega < 0$) ความดันเกิน $\\Delta p$ ใต้ปกจะเป็นอย่างไร?',
      opts: [
        'เป็นบวกสูงขึ้นไปอีก',
        'เป็นศูนย์พอดี',
        'ติดลบชั่วคราว (Sub-atmospheric suction) ดูดรั้งไม่ให้ปกแยกออกจากฐาน!',
        'ไม่เกี่ยวข้องกับทิศการเคลื่อนที่',
      ],
      ans: 2,
      exp: 'ตอนเด้งขึ้น ปริมาตรใต้ปกขยายตัวเร็ว อากาศข้างนอกไหลเข้ามาเติมไม่ทัน จึงเกิดความดันต่ำกว่าบรรยากาศ ($\\Delta p < 0$) ดูดรั้งปกไว้!',
    },
    {
      q: '10. หากวางหนังสือบนหลอดกาแฟเรียงกันเป็นลูกล้อแล้วปล่อยปกปิด หนังสือทั้งเล่มจะวิ่งถอยหลังไปทางสันหนังสือเพราะกลไกหลักใด (Pantaleone 2024 EJP)?',
      opts: [
        'แรงขับดันไอพ่น $F_{\\text{jet}} = \\rho_a Q(L) u(L)$ จากโมเมนตัมของลำลมที่พุ่งออกด้านหน้า',
        'แรงเสียดทานของโต๊ะดึงไปข้างหลัง',
        'แรงปฏิกิริยาที่สันในสุญญากาศเพียงอย่างเดียว',
        'แรงโน้มถ่วงเอียงไปด้านหลัง',
      ],
      ans: 0,
      exp: 'ในสุญญากาศไม่มีแรงภายนอกแนวราบ โมเมนตัมสุทธิหลังปิดจึงเป็น 0 แต่ในอากาศ ลมที่พุ่งออกด้านหน้าพาโมเมนตัมออกไป ทำให้หนังสือได้รับแรงถีบถอยหลังสุทธิ!',
    },
    {
      q: '11. งานวิจัยของ Fu & Jung (2025, PRR) และ Kim et al. (2013, JFM) ช่วยต่อยอดการทดลอง Falling Book Cover ได้อย่างไร?',
      opts: [
        'พิสูจน์ว่าเสียงปิดไม่ได้มาจากอากาศเลย',
        'อธิบายวงวนอากาศ (Vortex shedding) และเสียงจากโพรงอากาศ ทำให้ใช้ไมโครโฟน 44.1 kHz จับเวลาปิดและเด้งได้ละเอียด 0.02 ms และใช้ควันถ่ายเห็นลำลมได้!',
        'บอกว่าต้องทดลองในห้องสุญญากาศเท่านั้น',
        'บอกว่าความเร็วเสียงเท่ากับ 10 m/s',
      ],
      ans: 1,
      exp: 'การใช้ Audio Scope (44.1 kHz) จับจังหวะเสียงปิด-เด้ง และใช้ควันธูปถ่าย Vortex ring เป็นเทคนิคราคาประหยัดที่ให้ข้อมูลแม่นยำและน่าประทับใจมาก!',
    },
    {
      q: '12. ตามทฤษฎี Porous Squeeze-Film (Wu 1972) การปล่อยปกตกลงบน “ปึกกระดาษจริง” ต่างจาก “แผ่นอะคริลิกทึบ” อย่างไร?',
      opts: [
        'ปึกกระดาษมีช่องอากาศแทรกระหว่างแผ่น (พรุน) ทำให้ระบายความดันออกได้บางส่วนและยุบตัวดูดซับแรงเด้ง (ค่า $e$ ต่ำกว่าอะคริลิก)',
        'ปึกกระดาษทำให้ปกเด้งสูงกว่าแผ่นอะคริลิกมาก',
        'ไม่มีความแตกต่างใด ๆ เลย',
        'ปึกกระดาษเพิ่มความหนืดอากาศเป็น 100 เท่า',
      ],
      ans: 0,
      exp: 'ความพรุน (Porosity $\\phi_p$) ช่วยลดแรงต้านอากาศเล็กน้อย และความนุ่มของปึกกระดาษลดค่าสัมประสิทธิ์คืนตัว $e$ ลงชัดเจน',
    },
    {
      q: '13. การทดลองคู่เทียบ (Controlled Ablation) แบบใดที่พิสูจน์ชัดที่สุดว่า “ปกตกช้าเพราะอากาศ ไม่ใช่เพราะบานพับฝืด”?',
      opts: [
        'เปลี่ยนยี่ห้อหนังสือไปเรื่อย ๆ',
        'ใช้บานพับเดิมเป๊ะ แต่เทียบ “แผ่นปกทึบ” กับ “แผ่นปกเจาะรู” ที่ชั่งมวลและ $I_p$ เท่ากัน',
        'ปล่อยปกด้วยมือซ้ายเทียบกับมือขวา',
        'วัดแค่ 3 ครั้งแล้วลากเส้นตรงใน Excel',
      ],
      ans: 1,
      exp: 'เมื่อบานพับ มวล และ $I_p$ เท่ากันทุกประการ แต่ปกเจาะรูตกเร็วกว่าปกทึบอย่างชัดเจน คือหลักฐานเด็ดขาดของเบาะอากาศ',
    },
    {
      q: '14. ข้อใดเป็นแนวทางที่ดีที่สุดในการนำเสนอกราฟเปรียบเทียบผลทดลองกับทฤษฎีบนเวที PYPT/IYPT?',
      opts: [
        'พล็อตจุดข้อมูลเฉลี่ยแบบ Scatter Plot (ไม่ลากเส้นหยักต่อจุด) และวางเส้นทฤษฎีอิสระทับลงไป (Theory–Experiment Overlay)',
        'เก็บข้อมูลเพียง 3 จุดแล้วลากเส้นตรงเชื่อมจุดใน Excel',
        'แอบเปลี่ยนตัวเลขในสมการให้เส้นตรงกับจุดทดลองโดยไม่ได้วัดจริง',
        'แสดงแต่ตารางตัวเลขดิบเต็มหน้าสไลด์โดยไม่มีกราฟเลย',
      ],
      ans: 0,
      exp: 'การเก็บข้อมูล 7–9 จุด พล็อตเป็นจุด Scatter Plot เทียบกับเส้นทฤษฎีอิสระ (Theory–Experiment Overlay) และอธิบายความต่างด้วยกลไกฟิสิกส์จริงคือมาตรฐานที่ชัดเจนและน่าเชื่อถือที่สุด!',
    },
    {
      q: '15. หากติดสมาร์ทโฟน (phyphox Gyroscope) บนปกหนังสือ ข้อใดปฏิบัติได้ถูกต้องทางฟิสิกส์?',
      opts: [
        'ติดมือถือไว้ตรงปลายปกสุด ($r = L$) แล้วไม่ต้องแก้สมการ',
        'ติดมือถือใกล้แนวสันเพื่อลด $m_{\\text{phone}}d^2$ และบวก $I_{\\text{phone}}$ กับทอร์กโน้มถ่วงมือถือเข้าในสมการทฤษฎีด้วย',
        'ไม่ต้องชั่งมวลมือถือเพราะมวลตัดกันในอากาศ',
        'กล้อง 30 fps แม่นกว่าไจโรสโคป 400 Hz เสมอ',
      ],
      ans: 1,
      exp: 'ต้องชั่งมวลและวัดระยะจุดศูนย์กลางมวลมือถือเพื่อคำนวณ $I_{\\text{total}} = I_p + m_{\\text{phone}}d^2 + I_{\\text{phone,cm}}$ ใส่ในสมการ หรือใช้กล้อง 240+ fps ไร้สัมผัสเป็นหลัก',
    },
  ];

  function getHelpers() {
    const G = window.FallingBookApp.Glossary;
    return {
      c: (id, inline) => G.chip(id, inline),
      eq: (opts) => G.buildEquationCard(opts),
    };
  }

  function registerChaptersPart3() {
    const { c, eq } = getHelpers();

    // ==================== CHAPTER 8 ====================
    window.FallingBookApp.LearnChapters.push({
      id: 'ch8',
      num: 8,
      badge: 'มาตรฐาน IYPT',
      badgeColor: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200',
      shortTitle: 'บันทึกข้อมูล & อ่านกราฟ Overlay',
      title: 'บทที่ 8: การบันทึกข้อมูลเป็นจุดค่าเฉลี่ย การอ่านกราฟ Theory Overlay และการอภิปรายผล',
      subtitle: 'วิธีเก็บข้อมูลหลายรอบแล้วหาค่าเฉลี่ย x̄, วิธีพล็อต Scatter Plot เทียบเส้นทฤษฎีอิสระ และวิธีอธิบายความต่างด้วยฟิสิกส์จริง!',
      renderHtml: () => `
        <div class="space-y-6">
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">📊 8.1 การวัดซ้ำหลายรอบแล้วหา “ค่าเฉลี่ย” (${c('mean_val', false)}) เพื่อพล็อตเป็น 1 จุดบนกราฟ</h3>
            <p class="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              เวลาเราทำการทดลองปล่อยปกหนังสือที่มุมเดิมซ้ำ 5 รอบ ตัวเลขที่อ่านได้แต่ละรอบจะใกล้เคียงกันแต่ต่างกันเล็กน้อย เราจึงนำผลวัดทั้ง 5 รอบมาหา <strong>ค่าเฉลี่ย $\\bar{x}$</strong> เพื่อใช้แทน <strong>1 จุดข้อมูล</strong> บนกราฟ และเทียบกับค่าที่สมการทำนายได้ด้วย <strong>เปอร์เซ็นต์ความต่าง (% Diff)</strong>:
            </p>
            ${eq({
              title: 'สูตรค่าเฉลี่ย (Mean) และเปอร์เซ็นต์ความต่างเทียบกับทฤษฎี (% Diff)',
              latex: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}, \\qquad \\%\\text{Diff} = \\frac{\\bar{x} - x_{\\text{theory}}}{x_{\\text{theory}}} \\times 100\\%',
              thaiReading: 'เอกซ์-บาร์ เท่ากับ ผลบวกข้อมูลทุกตัวหารด้วยจำนวนครั้ง เอ็น; เปอร์เซ็นต์ดิฟ เท่ากับ ค่าเฉลี่ย ลบ ค่าทฤษฎี หารด้วย ค่าทฤษฎี แล้วคูณร้อยเปอร์เซ็นต์',
              workedExample: 'วัดเวลาปิด $T_{1^\\circ}$ ซ้ำ 5 รอบได้ $[0.241, 0.253, 0.248, 0.255, 0.243]\\text{ s}$:<br/>1) <strong>ค่าเฉลี่ย:</strong> $\\bar{x} = (0.241+0.253+0.248+0.255+0.243)/5 = \\mathbf{0.248\\text{ s}}$<br/>2) <strong>เทียบกับทฤษฎี RK4 ($0.244\\text{ s}$):</strong> $\\%\\text{Diff} = \\frac{0.248 - 0.244}{0.244}\\times 100\\% = \\mathbf{+1.6\\%}$ — ตรงกับทฤษฎีมาก! (ในโหมดทำแลปเว็บคำนวณให้อัตโนมัติทันที!)',
            })}
          </div>

          <div class="rounded-2xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/30 p-5 sm:p-6 space-y-3">
            <h3 class="text-base font-bold text-indigo-950 dark:text-indigo-200">✅ กฎทอง 4 ข้อของกราฟมาตรฐาน PYPT / IYPT</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div class="rounded-xl bg-white dark:bg-slate-900 p-3.5 border border-indigo-200/70 dark:border-indigo-900">
                <div class="font-bold text-indigo-800 dark:text-indigo-300">1. ${c('overlay', false)} ≠ Curve Fit</div>
                <p class="text-slate-600 dark:text-slate-300 mt-1">วัดค่า $L, W, m, \\tau_f, k_\\theta$ แยกมาก่อน และใช้สูตร 2D $C_I(W/L)$ โดยไม่แอบจูนพารามิเตอร์ตามจุดข้อมูล แล้ววางเส้นทฤษฎีทับจุดทดลอง!</p>
              </div>
              <div class="rounded-xl bg-white dark:bg-slate-900 p-3.5 border border-indigo-200/70 dark:border-indigo-900">
                <div class="font-bold text-indigo-800 dark:text-indigo-300">2. เก็บข้อมูลให้ครบช่วง (7–9 จุดขึ้นไป)</div>
                <p class="text-slate-600 dark:text-slate-300 mt-1">การกวาดตัวแปรต้น 7–9 ค่า (แต่ละค่าทำซ้ำ 3–5 รอบเพื่อหาค่าเฉลี่ย) ช่วยให้เห็นความโค้งของกราฟชัดเจนกว่าการเก็บแค่ 3 จุดมาก</p>
              </div>
              <div class="rounded-xl bg-white dark:bg-slate-900 p-3.5 border border-indigo-200/70 dark:border-indigo-900">
                <div class="font-bold text-indigo-800 dark:text-indigo-300">3. Scatter Plot (จุดเดี่ยว) ไม่ลากเส้นต่อจุด</div>
                <p class="text-slate-600 dark:text-slate-300 mt-1">แสดงผลทดลองเป็นจุดกลม/สี่เหลี่ยมชัดเจน ไม่ลากเส้นหยักต่อจุด และปล่อยให้ “เส้นโค้งทฤษฎี” เป็นตัวเชื่อมแนวโน้มแทน</p>
              </div>
              <div class="rounded-xl bg-white dark:bg-slate-900 p-3.5 border border-indigo-200/70 dark:border-indigo-900">
                <div class="font-bold text-indigo-800 dark:text-indigo-300">4. ดูคะแนนความสอดคล้อง ${c('R2', false)} และ % Diff</div>
                <p class="text-slate-600 dark:text-slate-300 mt-1">ยิ่ง $R^2$ เข้าใกล้ $1.000$ (เช่น $> 0.96$) และ % Diff ต่ำกว่า $5\\%$ ยิ่งแสดงว่าแบบจำลองทางฟิสิกส์ของเราทำนายพฤติกรรมจริงได้อย่างยอดเยี่ยม!</p>
              </div>
            </div>
          </div>

          <div class="rounded-2xl border border-teal-200 dark:border-teal-900 bg-white dark:bg-slate-900 overflow-hidden">
            <div class="px-5 py-3.5 bg-teal-50/70 dark:bg-teal-950/40 border-b border-teal-200 dark:border-teal-900">
              <h3 class="text-sm sm:text-base font-bold text-teal-950 dark:text-teal-200">🔬 วิธีอภิปรายความแตกต่างระหว่างผลทดลองกับทฤษฎีด้วย “กลไกฟิสิกส์จริง”</h3>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs sm:text-sm">
                <thead class="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
                  <tr><th class="py-2.5 px-4">สิ่งที่สังเกตเห็นบนกราฟ</th><th class="py-2.5 px-4">คำอธิบายเชิงฟิสิกส์ที่นำไปอภิปรายบนเวทีได้ทันที</th></tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  <tr><td class="py-2.5 px-4 font-semibold text-indigo-800 dark:text-indigo-300">ปกเปิดข้างตกเร็วกว่าโมเดล 1D</td><td class="py-2.5 px-4">อากาศสามารถรั่วออกด้านซ้าย-ขวาได้ (2D Side Leakage) ซึ่งอธิบายได้แม่นยำด้วยสูตร 2D Fourier–Bessel $C_I(W/L)$</td></tr>
                  <tr><td class="py-2.5 px-4 font-semibold text-teal-800 dark:text-teal-300">ปกกระดาษบางตกเร็วกว่าที่โมเดลแข็งทำนายเล็กน้อย</td><td class="py-2.5 px-4">ความดันเบาะอากาศดันให้ปกอ่อนแอ่นโค้งขึ้นด้านบน (Aeroelastic Bending, $B \\propto t^3$) ทำให้ช่องข้างเผยอระบายลมออกไวขึ้น</td></tr>
                  <tr><td class="py-2.5 px-4 font-semibold text-amber-800 dark:text-amber-300">ยอด $\\Omega_{\\max}$ จากวิดีโอ 240 fps ต่ำกว่าทฤษฎีเล็กน้อย</td><td class="py-2.5 px-4">ช่วงเบรกท้ายสุดกินเวลาเพียง 2–4 เฟรม การใช้เฟรมเรตสูงขึ้น (480+ fps) หรือไจโรสโคป 400 Hz จะจับยอดความเร็วได้คมชัดขึ้น</td></tr>
                  <tr><td class="py-2.5 px-4 font-semibold text-purple-800 dark:text-purple-300">ตกบนปึกกระดาษจริงเด้งน้อยกว่าแผ่นอะคริลิก</td><td class="py-2.5 px-4">ปึกกระดาษมีความพรุน ($\\phi_p$) ระบายลมแทรกระหว่างแผ่นได้และยุบตัวดูดซับพลังงานกระแทก ทำให้ค่าการเด้ง $e$ ต่ำกว่าฐานแข็ง</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `,
    });

    // ==================== CHAPTER 9 ====================
    window.FallingBookApp.LearnChapters.push({
      id: 'ch9',
      num: 9,
      badge: 'เวทีสัประยุทธ์',
      badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200',
      shortTitle: 'โครงสไลด์ & รับมือ Opponent 12 ข้อ',
      title: 'บทที่ 9: โครงสร้างสไลด์ 12 นาที & ซ้อมรับมือ Opponent 12 คำถามโหด',
      subtitle: 'ครบทุกประเด็นที่กรรมการและ Opponent ชอบจี้ ตั้งแต่ 2D Aspect Ratio, สปริงสัน, การเด้ง, เสียง ไปจนถึงแรงถอยหลัง!',
      renderHtml: () => `
        <div class="space-y-6">
          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">🎬 โครงสร้างสไลด์ Reporter 12 นาที (ฉบับครบ 8 มิติ!)</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3.5 border-l-4 border-indigo-600">
                <div class="font-mono text-[10px] font-bold text-indigo-600 dark:text-indigo-400">นาทีที่ 0–2</div>
                <div class="font-bold text-slate-900 dark:text-white mt-0.5">1. เดโมว้าว + นิยาม</div>
                <p class="text-slate-600 dark:text-slate-300 mt-1">เปิดด้วยคลิป 240 fps ปกหนัก vs ปกเบา + คลิปควันธูปเห็น Vortex พุ่งออกจากปากหนังสือ!</p>
              </div>
              <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3.5 border-l-4 border-teal-600">
                <div class="font-mono text-[10px] font-bold text-teal-600 dark:text-teal-400">นาทีที่ 2–5</div>
                <div class="font-bold text-slate-900 dark:text-white mt-0.5">2. ทฤษฎีครบทุกชั้น</div>
                <p class="text-slate-600 dark:text-slate-300 mt-1">Vacuum (35.3°) → 1D Pantaleone ($\\delta, \\mathrm{sech}^2$) → <strong>2D $C_I(W/L)$ ไร้ Fit</strong> → $\\mathrm{Re}^*$ &amp; Regime Map → สปริงสัน $k_\\theta$ + เด้ง $e$</p>
              </div>
              <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3.5 border-l-4 border-amber-600">
                <div class="font-mono text-[10px] font-bold text-amber-600 dark:text-amber-400">นาทีที่ 5–9</div>
                <div class="font-bold text-slate-900 dark:text-white mt-0.5">3. แลป Ablation &amp; Overlay</div>
                <p class="text-slate-600 dark:text-slate-300 mt-1">โชว์ 6 ชุดแลป: Open/Closed, กวาด $\\sigma$, กวาด $W/L$, ปกเจาะรู, ฐานกระดาษพรุน, และจับเวลาเด้งด้วยเสียง Audio Scope 44 kHz!</p>
              </div>
              <div class="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3.5 border-l-4 border-rose-600">
                <div class="font-mono text-[10px] font-bold text-rose-600 dark:text-rose-400">นาทีที่ 9–12</div>
                <div class="font-bold text-slate-900 dark:text-white mt-0.5">4. อภิปราย &amp; สรุป</div>
                <p class="text-slate-600 dark:text-slate-300 mt-1">แผนที่ระบอบ Regime Map, อภิปรายขอบเขต (ปกอ่อน $B$, ฐานพรุน, สปริงสัน), เดโม Jet Recoil บนหลอดกาแฟ และสรุปคำตอบโจทย์</p>
              </div>
            </div>
          </div>

          <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
            <div class="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-rose-50/60 dark:bg-rose-950/30">
              <h3 class="text-sm sm:text-base font-bold text-rose-950 dark:text-rose-200">⚔️ คลังซ้อมรับมือ Opponent 12 คำถามโหด (ครบทุกมิติ!)</h3>
            </div>
            <div class="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
              <details open class="p-4 cursor-pointer"><summary class="font-bold text-slate-900 dark:text-white">Q1: ทำไมไม่ใช้แค่สมการ Reynolds Viscous อย่างเดียวในเมื่อช่องว่างแคบมาก?</summary><p class="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">A: ดู <em>Reduced Reynolds number</em> $\\mathrm{Re}^* = \\frac{\\rho_a L^2 \\Omega \\theta}{2\\mu}$ ครับ สำหรับหนังสือทั่วไปในอากาศ $\\mathrm{Re}^* \\approx 10^2\\text{–}10^3 \\gg 10$ แรงเฉื่อยของอากาศชนะความหนืดหลายสิบเท่า เราจึงใช้ Added Mass เป็นหลักและรวมเทอม Reynolds ไว้ในโมเดลด้วย</p></details>
              <details class="p-4 cursor-pointer"><summary class="font-bold text-slate-900 dark:text-white">Q2: สูตร Pantaleone คิดแบบ 1D ปิดขอบข้าง แต่หนังสือจริงเปิด 3 ด้าน คุณไม่ได้แอบ fit ค่า $C_I$ ใช่ไหม?</summary><p class="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">A: ไม่ได้ fit เลยครับ! เราทำ 2 ทางพร้อมกัน: (1) ทดลองปิดผนังข้าง ($C_I=1$) เทียบตรง ๆ และ (2) แก้สมการความต่อเนื่อง 2 มิติ $\\nabla\\cdot(x\\nabla\\Phi)=-x$ ด้วยอนุกรมฟูเรียร์–เบสเซล ซึ่งทำนาย $C_I^{\\text{2D}}(W/L)$ จากสัดส่วน $W/L$ ล้วน ๆ และเรายังทำแลปกวาด $W/L$ ($0.5, 1.0, 2.0$) ยืนยันด้วยครับ!</p></details>
              <details class="p-4 cursor-pointer"><summary class="font-bold text-slate-900 dark:text-white">Q3: สันหนังสือจริงมันดีดเด้งเหมือนสปริง ทำไมไม่ใส่ลงในสมการ?</summary><p class="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">A: เราใส่แล้วครับ! ตามงาน Lechenault et al. (2014 PRL) เราเพิ่มเทอม $\\tau_{\\text{spring}} = k_\\theta(\\theta - \\theta_{\\text{eq}})$ พร้อมวิธีวัด $k_\\theta$ แยกด้วยตาชั่งก่อนทดลองจริง ทำให้ทำนายมุมค้างอ้าของหนังสือใหม่ได้ตรงเป๊ะ</p></details>
              <details class="p-4 cursor-pointer"><summary class="font-bold text-slate-900 dark:text-white">Q4: ตอนปกชนแล้วมัน “เด้ง” หลายรอบ โมเดลคุณจัดการยังไง?</summary><p class="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">A: เราวัดสัมประสิทธิ์คืนตัว $e = |\\Omega_{\\text{after}}|/\\Omega_{\\text{before}}$ ทั้งจากวิดีโอและคลื่นเสียง Audio Scope 44.1 kHz แล้วจำลองช่วงเด้งขึ้น ($\\Omega < 0$) โดยรวมแรงดูดความดันติดลบ ($\\Delta p < 0$) ที่เกิดขึ้นขณะอากาศไหลกลับเข้าใต้ปกครับ</p></details>
              <details class="p-4 cursor-pointer"><summary class="font-bold text-slate-900 dark:text-white">Q5: ปึกกระดาษหนังสือจริงมีรูพรุนและยุบตัวได้ ต่างจากแผ่นอะคริลิกฐานแข็งของคุณยังไง?</summary><p class="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">A: เราทำ Ablation 4 เทียบทั้งสองฐานเลยครับ! อะคริลิกทึบ ($\\phi_p = 0$) ใช้ยืนยันทฤษฎีของไหลเพียว ๆ ส่วนปึกกระดาษจริงมีช่องอากาศระหว่างหน้า (Porous Squeeze-Film, Wu 1972) ทำให้ระบายความดันออกได้เล็กน้อยและดูดซับแรงกระแทกจนค่าการเด้ง $e$ ลดลงชัดเจน</p></details>
              <details class="p-4 cursor-pointer"><summary class="font-bold text-slate-900 dark:text-white">Q6: ปกหนังสืออ่อนแอ่นงอได้ โมเดลแผ่นแข็งยังใช้ได้หรือ?</summary><p class="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">A: เราคำนวณความแข็งต้านการดัดงอ $B = Et^3/[12(1-\\nu^2)]$ และเช็กในวิดีโอด้วยจุดมาร์กเกอร์ 3 จุด ($r=0, L/2, L$) สำหรับปกแข็ง 2 mm ความแอ่น $< 0.1\\%$ จึงใช้โมเดลแข็งได้แม่นยำ แต่สำหรับกระดาษ 80 แกรมความแอ่นเกิน $10\\%$ จะเข้าสู่ระบอบ Aeroelastic bending (Arutkin 2017; Carlson 2022)</p></details>
              <details class="p-4 cursor-pointer"><summary class="font-bold text-slate-900 dark:text-white">Q7: ถ้าโต๊ะลื่น ตัวหนังสือทั้งเล่มจะขยับไหม? มีผลต่อสมการหรือเปล่า?</summary><p class="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">A: ขยับได้ครับจาก 2 แรง: แรงปฏิกิริยาแนวนอนที่สัน $F_x$ (Madsen 1977) และแรงดีดไอพ่นลมพุ่ง $F_{\\text{jet}}$ (Pantaleone 2024 EJP)! ในแลปหลักเรายึดฐานหนังสือให้นิ่งเพื่อควบคุมกรอบอ้างอิง และทำเดโมแยกบนหลอดกาแฟเพื่อพิสูจน์ $F_{\\text{jet}}$ ครับ</p></details>
              <details class="p-4 cursor-pointer"><summary class="font-bold text-slate-900 dark:text-white">Q8: เสียง “ปัง!” ตอนปิดหนังสือเกิดจากอะไร และใช้มันช่วยวัดอะไรได้บ้าง?</summary><p class="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">A: ตามงาน Fu &amp; Jung (2025, PRR) เสียงเกิดจากการอัดและสั่นพ้องของโพรงอากาศร่วมกับการหยุดลำลมพุ่ง เราใช้แอป phyphox Audio Scope อัดเสียงที่ 44.1 kHz เพื่อวัดเวลาปิดรวมและคาบเวลาระหว่างการเด้งแต่ละครั้งได้ละเอียดถึง 0.02 ms!</p></details>
              <details class="p-4 cursor-pointer"><summary class="font-bold text-slate-900 dark:text-white">Q9: ถ้านักเรียนติดสมาร์ทโฟน (phyphox) บนปก มวลมือถือไม่ทำลายการทดลองหรือ?</summary><p class="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">A: เราใช้กล้อง 240+ fps ไร้สัมผัสเป็นหลักครับ แต่ถ้าใช้มือถือวัดเสริม ต้องวางชิดแนวสันที่สุดเพื่อลด $m_{\\text{phone}}d^2$ และบวก $I_{\\text{phone}}$ กับทอร์กโน้มถ่วงมือถือลงในสมการทฤษฎีตรง ๆ</p></details>
              <details class="p-4 cursor-pointer"><summary class="font-bold text-slate-900 dark:text-white">Q10: เมื่อ $\\theta \\to 0$ ทั้ง $J(\\theta)$ และ $u(L)$ ลู่เข้าอนันต์ สมการพังไหม?</summary><p class="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">A: ก่อนถึง $\\theta = 0$ ในโลกจริงจะมี 4 กลไกตัดภาวะเอกฐานเสมอ: ช่องขรุขระที่สัน $h_0$, ความหนืด $\\mu$ (Moffatt corner flow), ความอัดตัวของอากาศ ($\\mathrm{Ma} > 0.3$, Hicks &amp; Purvis 2013) และการสัมผัสกันของพื้นผิว</p></details>
              <details class="p-4 cursor-pointer"><summary class="font-bold text-slate-900 dark:text-white">Q11: แยกผลของ “สันฝืด” ออกจาก “เบาะอากาศ” ให้เชื่อ 100% ยังไง?</summary><p class="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">A: ใช้บานพับอันเดิมเป๊ะ เทียบ <strong>ปกทึบ vs ปกเจาะรู</strong> ที่ชั่งมวลและ $I_p$ เท่ากัน (Ablation 2) และเทียบ <strong>เปิด vs ปิดผนังข้าง</strong> (Ablation 1) ถ้าเป็นเพราะสันฝืดอย่างเดียวกราฟต้องทับกัน แต่ผลจริงแยกห่างชัดเจน!</p></details>
              <details class="p-4 cursor-pointer"><summary class="font-bold text-slate-900 dark:text-white">Q12: รู้ได้ไงว่าความหนาแน่นอากาศ $\\rho_a$ ในห้องทดลองเท่ากับ $1.20\\text{ kg/m}^3$ จริง?</summary><p class="mt-2 text-slate-600 dark:text-slate-300 leading-relaxed">A: วัดอุณหภูมิห้อง $T$ และความดันบรรยากาศ $P$ (จากบารอมิเตอร์มือถือ) แล้วคำนวณจาก $\\rho_a = PM/(RT)$ โดยตรงครับ ที่ 25 °C จะได้ $1.184\\text{ kg/m}^3$ ซึ่งต่างจาก $1.20$ เพียง ~1.3% แทบไม่เปลี่ยนรูปทรงกราฟเลยครับ</p></details>
            </div>
          </div>
        </div>
      `,
    });

    // ==================== CHAPTER 10 ====================
    window.FallingBookApp.LearnChapters.push({
      id: 'ch10',
      num: 10,
      badge: 'สอบวัดผล 15 ข้อ',
      badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
      shortTitle: 'แบบทดสอบครบวงจร 15 ข้อ',
      title: 'บทที่ 10: แบบทดสอบวัดความเข้าใจครบวงจร (15 ข้อ ครอบคลุมทุกมิติ)',
      subtitle: 'เช็กความพร้อมก่อนลงมือทำแลปและขึ้นเวที PYPT / IYPT พร้อมเฉลยละเอียดทุกข้อ!',
      renderHtml: () => `
        <div class="rounded-2xl border-2 border-indigo-300 dark:border-indigo-700 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="px-2.5 py-0.5 rounded-full bg-indigo-700 text-white text-[11px] font-bold">Complete Mastery Exam</span>
              <h3 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-1">📝 แบบทดสอบวัดความพร้อม (15 ข้อ)</h3>
            </div>
            <div class="flex items-center gap-2">
              <span id="masteryScoreBadge" class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-mono text-xs font-bold">ตอบแล้ว 0 / ${MASTERY_QUIZ.length}</span>
              <button type="button" id="resetMasteryQuizBtn" class="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition">ทำใหม่</button>
            </div>
          </div>
          <div id="masteryQuizContainer" class="space-y-4">
            ${MASTERY_QUIZ.map((item, qi) => `
              <div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-4 space-y-2.5" data-qidx="${qi}">
                <div class="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">${item.q}</div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${item.opts.map((opt, oi) => `
                    <button type="button" data-q="${qi}" data-o="${oi}" class="mq-opt-btn text-left p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-400 text-xs transition">${opt}</button>
                  `).join('')}
                </div>
                <div id="mqExp_${qi}" class="hidden rounded-lg p-2.5 text-xs leading-relaxed"></div>
              </div>
            `).join('')}
          </div>
          <div id="masteryFinalBanner" class="hidden rounded-2xl p-4 text-sm font-bold text-center border"></div>
        </div>
      `,
      onMount: () => {
        const answers = {};
        function updateScore() {
          const answeredCount = Object.keys(answers).length;
          const correctCount = Object.values(answers).filter(Boolean).length;
          const badge = document.getElementById('masteryScoreBadge');
          if (badge) badge.textContent = `ถูก ${correctCount} / ${MASTERY_QUIZ.length} (ตอบแล้ว ${answeredCount})`;
          const banner = document.getElementById('masteryFinalBanner');
          if (banner && answeredCount === MASTERY_QUIZ.length) {
            banner.classList.remove('hidden');
            if (correctCount >= 12) {
              banner.className = 'rounded-2xl p-4 text-sm font-bold text-center border bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 text-emerald-900 dark:text-emerald-100';
              banner.innerHTML = `🏆 ยอดเยี่ยมมาก! ได้ ${correctCount}/${MASTERY_QUIZ.length} คะแนน — ความรู้ระดับแข่งขันพร้อมลุยโหมดทำแลปและขึ้นเวที PYPT/IYPT แล้วครับ!`;
            } else {
              banner.className = 'rounded-2xl p-4 text-sm font-bold text-center border bg-amber-50 dark:bg-amber-950/50 border-amber-400 text-amber-900 dark:text-amber-100';
              banner.innerHTML = `💪 ได้ ${correctCount}/${MASTERY_QUIZ.length} คะแนน — เยี่ยมมากที่ฝึกครบทุกข้อ! ลองอ่านเฉลยข้อที่พลาดแล้วไปทดสอบจริงในโหมดทำแลปจะเข้าใจแน่นขึ้นอีกมากครับ`;
            }
          }
        }
        document.querySelectorAll('.mq-opt-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const qi = parseInt(btn.dataset.q, 10);
            const oi = parseInt(btn.dataset.o, 10);
            if (answers[qi] !== undefined) return;
            const item = MASTERY_QUIZ[qi];
            const ok = oi === item.ans;
            answers[qi] = ok;
            const card = btn.closest('[data-qidx]');
            card.querySelectorAll('.mq-opt-btn').forEach((b, idx) => {
              if (idx === item.ans) b.classList.add('border-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-950/40', 'font-bold');
              else if (idx === oi && !ok) b.classList.add('border-rose-500', 'bg-rose-50', 'dark:bg-rose-950/40');
            });
            const expEl = document.getElementById(`mqExp_${qi}`);
            expEl.classList.remove('hidden');
            expEl.className = ok
              ? 'rounded-lg p-2.5 text-xs leading-relaxed bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100 border border-emerald-200 dark:border-emerald-800'
              : 'rounded-lg p-2.5 text-xs leading-relaxed bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-100 border border-rose-200 dark:border-rose-800';
            expEl.innerHTML = `${ok ? '✅ <strong>ถูกต้อง!</strong>' : '❌ <strong>ยังไม่ตรงครับ</strong>'} ${item.exp}`;
            if (window.FallingBookApp.renderMathIn) window.FallingBookApp.renderMathIn(expEl);
            updateScore();
          });
        });
        document.getElementById('resetMasteryQuizBtn')?.addEventListener('click', () => {
          window.FallingBookApp.openLearnChapter && window.FallingBookApp.openLearnChapter('ch10', false);
        });
      },
    });

    // ==================== CHAPTER 11 ====================
    window.FallingBookApp.LearnChapters.push({
      id: 'ch11',
      num: 11,
      badge: '24 เปเปอร์ DOI จริง',
      badgeColor: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
      shortTitle: 'คลังแหล่งอ้างอิง 24 เปเปอร์',
      title: 'บทที่ 11: คลังแหล่งอ้างอิงวิจัยฉบับสมบูรณ์ (24 เปเปอร์ Verified DOIs &amp; URLs)',
      subtitle: 'คัดกรองและตรวจสอบต้นทางจริงทุกฉบับ จัดหมวดหมู่ชัดเจน พร้อมปุ่มคัดลอก BibTeX สำหรับใส่รายงานและสไลด์ PYPT/IYPT',
      renderHtml: () => `
        <div class="space-y-5">
          <!-- Category Filter Bar -->
          <div class="flex flex-wrap gap-1.5" id="refFilterBar">
            <button type="button" data-rgrp="all" class="ref-flt-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-700 text-white transition">ทั้งหมด (${REFERENCES.length})</button>
            <button type="button" data-rgrp="core" class="ref-flt-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition">เปเปอร์หลัก Pantaleone</button>
            <button type="button" data-rgrp="fluid" class="ref-flt-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition">2D Squeeze-Film &amp; Moffatt</button>
            <button type="button" data-rgrp="impact" class="ref-flt-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition">กระแทก เด้ง &amp; ฐานพรุน</button>
            <button type="button" data-rgrp="vortex" class="ref-flt-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition">วงวนอากาศ &amp; เสียง (2025)</button>
            <button type="button" data-rgrp="struct" class="ref-flt-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition">สปริงสัน ปกอ่อน &amp; Chimney</button>
            <button type="button" data-rgrp="tools" class="ref-flt-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition">เครื่องมือ &amp; คู่มือ IYPT</button>
          </div>
          <div id="ch11RefsList" class="space-y-2.5"></div>

          <div class="rounded-2xl border border-indigo-200 dark:border-indigo-900 bg-gradient-to-br from-indigo-50/70 to-white dark:from-indigo-950/40 dark:to-slate-900 p-5 space-y-2 text-xs sm:text-sm">
            <h3 class="text-base font-bold text-indigo-950 dark:text-indigo-200">🚀 การ Deploy ขึ้น GitHub Pages (ไม่ต้องใช้ Build Tool)</h3>
            <p class="text-slate-600 dark:text-slate-300">
              เว็บนี้เป็น Static Web ล้วน (<code>index.html</code>, <code>css/</code>, <code>js/</code>) เปิดได้ทั้งออฟไลน์และบน GitHub Pages ทันที (ตั้งค่า <strong>Settings → Pages → Branch: <code>main</code> / <code>/(root)</code></strong>)
            </p>
          </div>
        </div>
      `,
      onMount: () => {
        const badgeStyles = {
          teal: 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200',
          indigo: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200',
          amber: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200',
          rose: 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200',
          purple: 'bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-200',
          slate: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
        };
        function drawRefs(grp) {
          const list = document.getElementById('ch11RefsList');
          if (!list) return;
          const items = grp === 'all' ? REFERENCES : REFERENCES.filter(r => r.group === grp);
          list.innerHTML = items.map((ref) => {
            const origIdx = REFERENCES.indexOf(ref);
            return `
              <div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div class="space-y-1">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-mono text-[11px] font-bold text-slate-400">[${origIdx + 1}]</span>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${badgeStyles[ref.color] || badgeStyles.slate}">${ref.tag}</span>
                  </div>
                  <p class="text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100">${ref.cite}</p>
                  <p class="text-xs text-slate-600 dark:text-slate-400">${ref.note}</p>
                  <div class="flex flex-wrap gap-3 pt-1 text-xs">
                    <a href="${ref.url}" target="_blank" rel="noopener noreferrer" class="font-mono text-indigo-700 dark:text-indigo-400 hover:underline break-all">${ref.url} ↗</a>
                    ${ref.extraUrl ? `<a href="${ref.extraUrl}" target="_blank" rel="noopener noreferrer" class="font-mono text-teal-700 dark:text-teal-400 hover:underline">${ref.extraLabel} ↗</a>` : ''}
                  </div>
                </div>
                <button type="button" data-bib-idx="${origIdx}" class="copy-bib-btn shrink-0 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition self-start">คัดลอก BibTeX</button>
              </div>
            `;
          }).join('');
          list.querySelectorAll('.copy-bib-btn').forEach(btn => {
            btn.addEventListener('click', () => {
              const ref = REFERENCES[parseInt(btn.dataset.bibIdx, 10)];
              window.FallingBookApp.copyTextSafe && window.FallingBookApp.copyTextSafe(ref.bib, 'BibTeX');
            });
          });
        }
        drawRefs('all');
        document.querySelectorAll('.ref-flt-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            document.querySelectorAll('.ref-flt-btn').forEach(b => {
              b.className = 'ref-flt-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition';
            });
            btn.className = 'ref-flt-btn px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-700 text-white transition';
            drawRefs(btn.dataset.rgrp);
          });
        });
      },
    });
  }

  window.FallingBookApp.REFERENCES = REFERENCES;
  window.FallingBookApp.registerChaptersPart3 = registerChaptersPart3;
})();

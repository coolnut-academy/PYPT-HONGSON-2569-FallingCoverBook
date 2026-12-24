/* ==========================================================================
   js/physics-engine.js
   Complete Multi-Physics Engine for IYPT 2027 #17 Falling Book Cover:
   1) Exact 2D Shallow-Wedge Aspect Ratio C_I(W/L) via Fourier–Bessel Series
   2) RK4 + Semi-Implicit Stiff Solver (Vacuum, Inertial, Viscous, Combined)
   3) Crease Torsional Spring k_theta*(theta - theta_eq) (Lechenault 2014 PRL)
   4) Multi-Bounce Impact & Restitution e + Sub-Atmospheric Suction
   5) Porous Base / Perforated Cover Factor phi_p (Wu 1972 / Prakash 1973)
   6) Aeroelastic Bending Indicator B = E t^3 / [12(1-nu^2)]
   7) Hinge Reaction Force F_x (Madsen 1977) & Air Jet Thrust F_jet (Pantaleone 2024 EJP)
   8) Publication-Grade Canvas Plotter + Regime Map (delta vs Re*) + Animation
   ========================================================================== */
(function () {
  'use strict';
  window.FallingBookApp = window.FallingBookApp || {};

  const G = 9.81;
  const DEG2RAD = Math.PI / 180;
  const RAD2DEG = 180 / Math.PI;

  const MATERIALS = {
    hardcover: { name: 'ปกแข็งจั่วปัง (2.0 mm)', E: 2.8e9, t: 0.0020, nu: 0.30 },
    acrylic:   { name: 'อะคริลิกแข็ง (2.5 mm)',   E: 3.1e9, t: 0.0025, nu: 0.35 },
    cardstock: { name: 'การ์ดแข็ง/แฟ้ม (0.4 mm)', E: 2.0e9, t: 0.0004, nu: 0.30 },
    paperback: { name: 'ปกอ่อน Paperback (0.3 mm)', E: 1.8e9, t: 0.0003, nu: 0.30 },
    paper80:   { name: 'กระดาษ A4 80 แกรม (0.1 mm)', E: 3.5e9, t: 0.0001, nu: 0.30 },
  };

  const DEFAULT_PARAMS = {
    theta0Deg: 60,
    L: 0.21,
    W: 0.28,
    m: 0.15,
    ciMode: 'auto2d', // 'auto2d' | 'closed1d' | 'manual'
    CI: 0.48,
    mu: 1.81e-5,
    rho: 1.20,
    h0: 0.0005,
    tauF: 0.002,
    kTheta: 0.0,      // N·m/rad (torsional crease stiffness)
    thetaEqDeg: 0.0,  // deg (natural crease resting angle)
    restitution: 0.0, // 0 = stop at thetaEnd; >0 = simulate multi-bounce!
    porosity: 0.0,    // 0 = solid acrylic; 0.2 = page stack; 0.65 = perforated
    material: 'hardcover',
    CD: 1.20,
    thetaEndDeg: 1.0,
  };

  const PRESETS = {
    textbook:  { ...DEFAULT_PARAMS, ciMode: 'auto2d', material: 'hardcover' },
    folder:    { ...DEFAULT_PARAMS, m: 0.04, L: 0.21, W: 0.28, ciMode: 'auto2d', tauF: 0.001, material: 'cardstock' },
    paper:     { ...DEFAULT_PARAMS, m: 0.006, L: 0.21, W: 0.297, ciMode: 'auto2d', tauF: 0.0002, CD: 1.35, material: 'paper80' },
    closed:    { ...DEFAULT_PARAMS, m: 0.04, ciMode: 'closed1d', CI: 1.0, tauF: 0.0005, thetaEndDeg: 0.5, material: 'cardstock' },
    viscous:   { ...DEFAULT_PARAMS, m: 0.08, mu: 0.18, rho: 1.20, h0: 0.0015, ciMode: 'manual', CI: 0.85, tauF: 0.0, theta0Deg: 35, thetaEndDeg: 1.5, material: 'acrylic' },
    chimney:   { ...DEFAULT_PARAMS, theta0Deg: 25, m: 0.25, L: 0.25, W: 0.28, ciMode: 'auto2d', tauF: 0.0005, material: 'acrylic' },
    newbook:   { ...DEFAULT_PARAMS, theta0Deg: 60, m: 0.07, L: 0.21, W: 0.28, ciMode: 'auto2d', tauF: 0.001, kTheta: 0.26, thetaEqDeg: 32, restitution: 0.25, material: 'hardcover' },
    bounce:    { ...DEFAULT_PARAMS, theta0Deg: 65, m: 0.18, L: 0.21, W: 0.28, ciMode: 'auto2d', tauF: 0.001, restitution: 0.42, porosity: 0.0, material: 'acrylic' },
    narrowAR:  { ...DEFAULT_PARAMS, theta0Deg: 60, m: 0.04, L: 0.28, W: 0.14, ciMode: 'auto2d', tauF: 0.0008, material: 'cardstock' },
    wideAR:    { ...DEFAULT_PARAMS, theta0Deg: 60, m: 0.04, L: 0.14, W: 0.28, ciMode: 'auto2d', tauF: 0.0008, material: 'cardstock' },
  };

  // ---------- 1. EXACT 2D FOURIER–BESSEL ASPECT RATIO C_I(W/L) ----------
  // Ratio I_1(z) / (z * I_0(z)) computed stably for all z >= 0 (no overflow!)
  function besselRatioI1OverZI0(z) {
    if (z < 1e-4) return 0.5 - (z * z) / 16.0;
    if (z <= 18) {
      // Convergent power series for I_0(z) and I_1(z)/z
      const halfZ2 = 0.25 * z * z;
      let term0 = 1.0, sum0 = 1.0;
      let term1 = 0.5, sum1 = 0.5;
      for (let k = 1; k <= 40; k++) {
        term0 *= halfZ2 / (k * k);
        sum0 += term0;
        term1 *= halfZ2 / (k * (k + 1));
        sum1 += term1;
        if (term0 < 1e-15 * sum0 && term1 < 1e-15 * sum1) break;
      }
      return sum1 / sum0;
    }
    // Asymptotic expansion for large z: I_1(z)/I_0(z) ~ 1 - 1/(2z) - 1/(8z^2) - 1/(8z^3)
    const inv = 1.0 / z;
    const ratioI1I0 = 1.0 - 0.5 * inv - 0.125 * inv * inv - 0.125 * inv * inv * inv;
    return ratioI1I0 * inv;
  }

  /**
   * Exact first-principles 2D shallow-wedge added-inertia factor C_I(W/L)
   * solving div(x grad Phi) = -x on (0,L) x (-W/2, W/2) with hinge at x=0 and 3 open edges.
   * Limit W/L -> infinity gives 1.0000 exactly (1D Pantaleone).
   */
  function compute2DAspectFactor(W, L) {
    const ar = Math.max(0.05, W / Math.max(L, 1e-6));
    let sum = 0;
    for (let n = 0; n < 30; n++) {
      const m = 2 * n + 1;
      const lam = (m * Math.PI) / ar;
      const bracket = 0.5 - besselRatioI1OverZI0(lam);
      const contrib = (128.0 / (m * m * Math.PI * Math.PI * lam * lam)) * bracket;
      sum += contrib;
      if (contrib < 1e-9) break;
    }
    return Math.min(1.0, Math.max(0.0, sum));
  }

  function getEffectiveCI(p) {
    let baseCI = p.CI;
    if (p.ciMode === 'closed1d') baseCI = 1.0;
    else if (p.ciMode === 'auto2d') baseCI = compute2DAspectFactor(p.W, p.L);
    const porousScale = Math.max(0.05, 1.0 - (p.porosity || 0));
    return baseCI * porousScale;
  }

  // Aeroelastic bending calculation: B = E*t^3 / [12*(1-nu^2)]
  function computeBendingStats(p, maxDp) {
    const mat = MATERIALS[p.material] || MATERIALS.hardcover;
    const B = (mat.E * Math.pow(mat.t, 3)) / (12 * (1 - mat.nu * mat.nu));
    // Cantilever tip deflection under parabolic/uniform pressure load ~ (dp * L^4) / (8 * B)
    const wMax = (Math.max(0, maxDp) * Math.pow(p.L, 4)) / Math.max(8 * B, 1e-12);
    const ratioPct = (wMax / p.L) * 100;
    return { mat, B, wMax, ratioPct };
  }

  // ---------- 2. CORE FLUID & ROTATIONAL PHYSICS ----------
  function viscousCoeff(theta, L, W, mu, h0) {
    const th = Math.max(theta, 1e-5);
    const f = (r) => {
      const h = h0 + r * th;
      return (r * r * r * r) / (h * h * h);
    };
    const simpson = (a, b, n) => {
      if (b <= a) return 0;
      const h = (b - a) / n;
      let sum = f(a) + f(b);
      for (let i = 1; i < n; i++) sum += (i % 2 === 0 ? 2 : 4) * f(a + i * h);
      return (sum * h) / 3;
    };
    const rm = Math.min(L * 0.5, Math.max(L * 0.02, (5 * h0) / th));
    const integral = simpson(0, rm, 16) + simpson(rm, L, 16);
    return 3 * mu * W * integral;
  }

  function addedInertia(theta, L, W, rho, effCI) {
    if (effCI <= 0) return 0;
    const th = Math.max(theta, 1e-4);
    return (effCI * rho * W * L * L * L * L) / (16 * th);
  }

  function computePressureProfile(theta, omega, alpha, p) {
    const N = 24;
    const rs = [];
    const dps = [];
    const th = Math.max(theta, 1e-4);
    const effCI = getEffectiveCI(p);
    const porousScale = Math.max(0.05, 1.0 - (p.porosity || 0));
    const convFactor = omega >= 0 ? 1.5 : 0.5;
    const coefI = ((effCI * p.rho) / 4) * (alpha / th + (convFactor * omega * Math.abs(omega)) / (th * th));
    const fV = (s) => {
      const h = p.h0 + s * th;
      return (porousScale * 6 * p.mu * omega * s * s) / (h * h * h);
    };
    const dpV = new Array(N + 1).fill(0);
    for (let i = N - 1; i >= 0; i--) {
      const a = (i / N) * p.L;
      const b = ((i + 1) / N) * p.L;
      const mid = 0.5 * (a + b);
      dpV[i] = dpV[i + 1] + ((b - a) / 6) * (fV(a) + 4 * fV(mid) + fV(b));
    }
    for (let i = 0; i <= N; i++) {
      const r = (i / N) * p.L;
      rs.push(r / p.L);
      const pI = coefI * (p.L * p.L - r * r);
      dps.push(pI + dpV[i]);
    }
    return { rs, dps };
  }

  /**
   * Solves single trajectory from theta0 down to thetaEnd (+ optional multi-bounce in 'full' mode).
   * mode: 'vacuum' | 'inertial' | 'viscous' | 'full'
   */
  function solveModel(p, mode) {
    const theta0 = p.theta0Deg * DEG2RAD;
    const thetaEnd = p.thetaEndDeg * DEG2RAD;
    const thetaEq = (p.thetaEqDeg || 0) * DEG2RAD;
    const kTheta = mode === 'full' ? (p.kTheta || 0) : 0;
    const restitution = mode === 'full' ? Math.max(0, Math.min(0.85, p.restitution || 0)) : 0;
    const porousScale = mode === 'full' ? Math.max(0.05, 1.0 - (p.porosity || 0)) : 1.0;

    const effCI = (mode === 'inertial' || mode === 'full')
      ? (p.ciMode === 'closed1d' ? 1.0 : (p.ciMode === 'auto2d' ? compute2DAspectFactor(p.W, p.L) : p.CI)) * (mode === 'full' ? porousScale : 1.0)
      : 0;

    const Ip = (p.m * p.L * p.L) / 3;
    const tauG0 = 0.5 * p.m * G * p.L;
    const useInertial = (mode === 'inertial' || mode === 'full') && effCI > 0;
    const useViscous = (mode === 'viscous' || mode === 'full') && p.mu > 0;
    const useDrag = mode === 'full' && p.CD > 0;
    const useFriction = mode === 'full' && p.tauF > 0;

    const E0 = tauG0 * Math.sin(theta0) + 0.5 * kTheta * Math.pow(theta0 - thetaEq, 2);
    const dragK = 0.125 * p.rho * p.CD * p.W * Math.pow(p.L, 4);

    // Net driving torque at t = 0 (gravity + crease spring)
    const initDrive = tauG0 * Math.cos(theta0) + kTheta * (theta0 - thetaEq);
    if (initDrive <= (useFriction ? p.tauF : 0)) {
      return {
        stuck: true,
        stuckReason: kTheta > 0 && tauG0 * Math.cos(theta0) > (useFriction ? p.tauF : 0) ? 'spring' : 'friction',
        mode,
        samples: [{
          t: 0, theta: theta0, omega: 0, alpha: 0, ayG: 0, uJet: 0, reStar: 0,
          fxHinge: 0, fJet: 0, maxDp: 0,
          tg: tauG0 * Math.cos(theta0), ti: 0, tv: 0, td: 0, tf: p.tauF, ts: kTheta * (theta0 - thetaEq),
          Ug: tauG0 * Math.sin(theta0), Us: 0.5 * kTheta * Math.pow(theta0 - thetaEq, 2),
          Kc: 0, Ka: 0, Ej: 0, Ed: 0, residPct: 0,
        }],
        tEnd: Infinity,
        omegaMax: 0,
        uJetMax: 0,
        maxDpAll: 0,
        reStarMid: 0,
        thetaAtOmegaMax: theta0,
        reached: false,
        bounces: [],
        E0,
      };
    }

    const evalRHS = (th, om) => {
      const safeTh = Math.max(th, 1e-4);
      const tg = tauG0 * Math.cos(safeTh);
      const ts = kTheta * (safeTh - thetaEq); // positive pulls toward closing
      const J = useInertial ? addedInertia(safeTh, p.L, p.W, p.rho, effCI) : 0;
      const Ieff = Ip + J;
      // Outgoing jet (om >= 0) carries kinetic flux (1.5 J/th om^2); suction (om < 0) has smaller inflow inertia
      const conv = useInertial ? (om >= 0 ? 1.5 : 0.5) * (J / safeTh) * om * om : 0;
      const bv = useViscous ? porousScale * viscousCoeff(safeTh, p.L, p.W, p.mu, p.h0) : 0;
      const tv = bv * om;
      const td = useDrag ? dragK * om * Math.abs(om) : 0;
      let tf = 0;
      if (useFriction) {
        if (Math.abs(om) > 1e-7) tf = Math.sign(om) * p.tauF;
        else {
          const drive = tg + ts;
          tf = Math.sign(drive) * Math.min(p.tauF, Math.abs(drive));
        }
      }
      const alpha = (tg + ts - conv - tv - td - tf) / Ieff;
      const ti = J * alpha + conv;
      return { alpha, Ieff, J, bv, tg, ts, conv, tv, td, tf, ti };
    };

    let t = 0, th = theta0, om = 0, Ej = 0, Ed = 0;
    const maxTime = (mode === 'viscous' || mode === 'full')
      ? (p.mu > 0.01 ? 30.0 : (restitution > 0 ? 4.5 : 8.0))
      : 4.0;
    const maxSteps = 55000;
    const targetSamples = 480;
    const samples = [];
    const bounces = [];
    let firstTouchT = Infinity;
    let firstTouchReached = false;
    let maxDpAll = 0;

    const pushSample = () => {
      const r = evalRHS(th, om);
      const safeTh = Math.max(th, 1e-4);
      const uJet = (p.L * Math.max(0, om)) / (2 * safeTh);
      const reStar = (p.rho * p.L * p.L * Math.abs(om) * safeTh) / (2 * Math.max(p.mu, 1e-9));
      const ayDown = p.L * (r.alpha * Math.cos(th) + om * om * Math.sin(th));
      const ayG = ayDown / G;
      // Horizontal hinge reaction force (Madsen 1977): F_x = m*(L/2)*(alpha*sin(th) - om^2*cos(th))
      const fxHinge = 0.5 * p.m * p.L * (r.alpha * Math.sin(th) - om * om * Math.cos(th));
      // Backward jet recoil thrust (Pantaleone 2024 EJP): F_jet = rho * Q * u(L)
      const fJet = (useInertial && om > 0) ? (effCI * p.rho * p.W * Math.pow(p.L, 3) * om * om) / (4 * safeTh) : 0;
      const dpPeak = Math.abs(((effCI * p.rho) / 4) * (r.alpha / safeTh + (1.5 * om * om) / (safeTh * safeTh)) * p.L * p.L);
      if (dpPeak > maxDpAll) maxDpAll = dpPeak;

      const Ug = tauG0 * Math.sin(Math.max(0, th));
      const Us = 0.5 * kTheta * Math.pow(th - thetaEq, 2);
      const Kc = 0.5 * Ip * om * om;
      const Ka = 0.5 * r.J * om * om;
      const totalE = Ug + Us + Kc + Ka + Ej + Ed;
      const residPct = E0 > 1e-9 ? (Math.abs(E0 - totalE) / E0) * 100 : 0;
      samples.push({
        t, theta: th, omega: om, alpha: r.alpha, ayG, uJet, reStar,
        fxHinge, fJet, maxDp: dpPeak,
        tg: r.tg, ts: r.ts, ti: r.ti, tv: r.tv, td: r.td, tf: r.tf,
        Ug, Us, Kc, Ka, Ej, Ed, residPct,
      });
    };

    pushSample();
    let omegaMax = 0, uJetMax = 0, thetaAtOmegaMax = theta0;
    let lastRecTh = th, lastRecT = 0;
    let stillSteps = 0;

    for (let step = 0; step < maxSteps && t < maxTime; step++) {
      if (!firstTouchReached && th <= thetaEnd && om >= 0) {
        firstTouchReached = true;
        firstTouchT = t;
        if (restitution <= 0) break;
      }

      const r0 = evalRHS(th, om);
      const angleStepTarget = Math.max(0.0008, Math.min(0.006, th * 0.04));
      let dt = Math.abs(om) > 1e-4 ? Math.min(0.0025, angleStepTarget / Math.abs(om)) : 0.001;
      if (th < 0.1) dt = Math.min(dt, 0.0004);
      if (p.mu > 0.01 && t > 0.05) dt = Math.min(0.015, Math.max(dt, 0.002));
      if (dt < 1e-6) dt = 1e-6;

      const gamma = (r0.bv + 2 * dragK * Math.abs(om)) / r0.Ieff;
      let thNext, omNext, dEj, dEd;

      if (gamma * dt > 0.25) {
        const thMid = Math.max(thetaEnd * 0.5, th - 0.5 * om * dt);
        const Jm = useInertial ? addedInertia(thMid, p.L, p.W, p.rho, effCI) : 0;
        const Ieffm = Ip + Jm;
        const bvm = useViscous ? porousScale * viscousCoeff(thMid, p.L, p.W, p.mu, p.h0) : 0;
        const tgm = tauG0 * Math.cos(thMid);
        const tsm = kTheta * (thMid - thetaEq);
        const tfm = useFriction ? (Math.abs(om) > 1e-7 ? Math.sign(om) * p.tauF : Math.sign(tgm + tsm) * Math.min(p.tauF, Math.abs(tgm + tsm))) : 0;
        const convm = useInertial ? (om >= 0 ? 1.5 : 0.5) * (Jm / Math.max(thMid, 1e-4)) * om * om : 0;
        const rhsNum = Ieffm * om + dt * (tgm + tsm - tfm - (useDrag ? dragK * om * Math.abs(om) : 0) - convm);
        omNext = rhsNum / (Ieffm + dt * bvm);
        thNext = th - 0.5 * (om + omNext) * dt;
        const omAvg = 0.5 * (om + omNext);
        dEj = (useInertial && omAvg > 0) ? (Jm / Math.max(thMid, 1e-4)) * omAvg * omAvg * omAvg * dt : 0;
        dEd = (bvm * omAvg * omAvg + (useDrag ? dragK * Math.pow(Math.abs(omAvg), 3) : 0) + Math.abs(tfm * omAvg)) * dt;
      } else {
        const k1th = -om, k1om = r0.alpha;
        const th2 = Math.max(1e-4, th + 0.5 * dt * k1th);
        const om2 = om + 0.5 * dt * k1om;
        const r2 = evalRHS(th2, om2);
        const k2th = -om2, k2om = r2.alpha;

        const th3 = Math.max(1e-4, th + 0.5 * dt * k2th);
        const om3 = om + 0.5 * dt * k2om;
        const r3 = evalRHS(th3, om3);
        const k3th = -om3, k3om = r3.alpha;

        const th4 = Math.max(1e-4, th + dt * k3th);
        const om4 = om + dt * k3om;
        const r4 = evalRHS(th4, om4);
        const k4th = -om4, k4om = r4.alpha;

        thNext = th + (dt / 6) * (k1th + 2 * k2th + 2 * k3th + k4th);
        omNext = om + (dt / 6) * (k1om + 2 * k2om + 2 * k3om + k4om);

        const powDiss = (rr, o) => Math.abs((rr.tv + rr.td + rr.tf) * o);
        const thMid = Math.max(1e-4, 0.5 * (th + thNext));
        const Jmid = useInertial ? addedInertia(thMid, p.L, p.W, p.rho, effCI) : 0;
        const omMid = 0.5 * (om + omNext);
        dEj = (useInertial && omMid > 0) ? (Jmid / thMid) * omMid * omMid * omMid * dt : 0;
        dEd = 0.5 * (powDiss(r0, om) + powDiss(r4, omNext)) * dt;
      }

      // Check impact crossing at thetaEnd while moving downward (om > 0)
      if (thNext <= thetaEnd && th > thetaEnd && om > 0) {
        const frac = (th - thetaEnd) / Math.max(th - thNext, 1e-12);
        t += frac * dt;
        const omImp = om + frac * (omNext - om);
        th = thetaEnd;
        Ej += frac * dEj;
        Ed += frac * dEd;
        if (!firstTouchReached) {
          firstTouchReached = true;
          firstTouchT = t;
        }
        if (omImp > omegaMax) { omegaMax = omImp; thetaAtOmegaMax = th; }
        const uNow = (p.L * omImp) / (2 * Math.max(th, 1e-4));
        if (uNow > uJetMax) uJetMax = uNow;

        if (restitution <= 0 || omImp < 0.45 || bounces.length >= 4) {
          om = omImp;
          pushSample();
          break;
        } else {
          // Record impact sample, dissipate (1 - e^2)*K_cover + trapped air K_air, and bounce!
          om = omImp;
          pushSample();
          const Jimp = useInertial ? addedInertia(Math.max(th, 1e-4), p.L, p.W, p.rho, effCI) : 0;
          const omAfter = -restitution * omImp;
          const eLost = 0.5 * Ip * (omImp * omImp - omAfter * omAfter) + 0.5 * Jimp * (omImp * omImp - omAfter * omAfter);
          Ed += Math.max(0, eLost);
          bounces.push({ t, omegaBefore: omImp, omegaAfter: Math.abs(omAfter) });
          om = omAfter;
          th = thetaEnd + 1e-4;
          pushSample();
          continue;
        }
      }

      t += dt;
      th = Math.min(Math.PI * 0.49, thNext);
      om = omNext;
      Ej += Math.max(0, dEj);
      Ed += Math.max(0, dEd);

      if (om > omegaMax) { omegaMax = om; thetaAtOmegaMax = th; }
      const uNow = (p.L * Math.max(0, om)) / (2 * Math.max(th, 1e-4));
      if (uNow > uJetMax) uJetMax = uNow;

      // Detect settling into crease equilibrium (spring stops cover mid-air!)
      if (kTheta > 0 && Math.abs(om) < 0.02 && Math.abs(r0.alpha) < 0.15 && t > 0.12) {
        stillSteps++;
        if (stillSteps > 40) {
          pushSample();
          break;
        }
      } else {
        stillSteps = 0;
      }

      const angleDrop = Math.abs(lastRecTh - th);
      const timeStep = t - lastRecT;
      const shouldRec = angleDrop >= (theta0 - thetaEnd) / 140 || timeStep >= maxTime / 260;
      if (shouldRec && samples.length < targetSamples) {
        pushSample();
        lastRecTh = th;
        lastRecT = t;
      }
    }

    if (samples[samples.length - 1].t < t - 1e-9) pushSample();

    // Representative Re* near theta = 5 deg or midpoint of fall
    let repRe = 0;
    for (const s of samples) {
      if (s.reStar > repRe) repRe = s.reStar;
    }

    return {
      stuck: false,
      mode,
      samples,
      tEnd: firstTouchReached ? firstTouchT : samples[samples.length - 1].t,
      tTotal: samples[samples.length - 1].t,
      omegaMax,
      uJetMax,
      maxDpAll,
      reStarPeak: repRe,
      thetaAtOmegaMax,
      reached: firstTouchReached,
      bounces,
      E0,
    };
  }

  function sampleAtTime(sim, t) {
    const arr = sim.samples;
    if (!arr || arr.length === 0) return null;
    if (t <= arr[0].t) return arr[0];
    if (t >= arr[arr.length - 1].t) return arr[arr.length - 1];
    let lo = 0, hi = arr.length - 1;
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid].t <= t) lo = mid; else hi = mid;
    }
    const a = arr[lo], b = arr[hi];
    const f = (t - a.t) / Math.max(b.t - a.t, 1e-12);
    const lerp = (k) => (a[k] || 0) + f * ((b[k] || 0) - (a[k] || 0));
    return {
      t,
      theta: lerp('theta'),
      omega: lerp('omega'),
      alpha: lerp('alpha'),
      ayG: lerp('ayG'),
      uJet: lerp('uJet'),
      reStar: lerp('reStar'),
      fxHinge: lerp('fxHinge'),
      fJet: lerp('fJet'),
      Ug: lerp('Ug'),
      Us: lerp('Us'),
      Kc: lerp('Kc'),
      Ka: lerp('Ka'),
      Ej: lerp('Ej'),
      Ed: lerp('Ed'),
      residPct: lerp('residPct'),
    };
  }

  // ---------- 3. STATS & PRNG UTILITIES ----------
  function createRng(seed) {
    let a = seed >>> 0;
    const rand = () => {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const gauss = () => {
      const u1 = Math.max(1e-7, rand());
      const u2 = rand();
      return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    };
    return { rand, gauss };
  }

  function meanSd(arr) {
    if (!arr || arr.length === 0) return { mean: NaN, sd: NaN };
    const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
    if (arr.length === 1) return { mean, sd: 0 };
    const variance = arr.reduce((a, b) => a + (b - mean) ** 2, 0) / (arr.length - 1);
    return { mean, sd: Math.sqrt(variance) };
  }

  function calcMetrics(obs, pred) {
    if (!obs.length) return { r2: NaN, rmse: NaN };
    const mObs = obs.reduce((a, b) => a + b, 0) / obs.length;
    let ssRes = 0, ssTot = 0;
    for (let i = 0; i < obs.length; i++) {
      ssRes += (obs[i] - pred[i]) ** 2;
      ssTot += (obs[i] - mObs) ** 2;
    }
    return {
      r2: ssTot > 0 ? 1 - ssRes / ssTot : 1,
      rmse: Math.sqrt(ssRes / obs.length),
    };
  }

  // ---------- 4. HI-DPI CANVAS & PUBLICATION PLOTTER ----------
  function isDarkMode() {
    return document.documentElement.classList.contains('dark');
  }

  function setupCanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(120, Math.round(rect.width));
    const h = Math.max(100, Math.round(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function niceTicks(min, max, count) {
    const range = max - min;
    if (range <= 0 || !isFinite(range)) return [min];
    const raw = range / Math.max(1, count);
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / mag;
    let step = mag;
    if (norm > 5) step = 10 * mag;
    else if (norm > 2) step = 5 * mag;
    else if (norm > 1) step = 2 * mag;
    const start = Math.ceil(min / step) * step;
    const ticks = [];
    for (let v = start; v <= max + step * 1e-6; v += step) {
      ticks.push(parseFloat(v.toFixed(6)));
    }
    return ticks;
  }

  function drawAxesAndSeries(canvas, cfg) {
    const { ctx, w, h } = setupCanvas(canvas);
    const dark = isDarkMode();
    const pad = cfg.pad || { l: 62, r: 22, t: 22, b: 48 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;

    ctx.fillStyle = dark ? '#0f172a' : '#ffffff';
    ctx.fillRect(0, 0, w, h);

    const mapX = (x) => pad.l + ((x - cfg.xMin) / Math.max(cfg.xMax - cfg.xMin, 1e-12)) * pw;
    const mapY = (y) => pad.t + ph - ((y - cfg.yMin) / Math.max(cfg.yMax - cfg.yMin, 1e-12)) * ph;

    // Optional shaded regions (e.g. Regime Map zones!)
    if (cfg.regions) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(pad.l, pad.t, pw, ph);
      ctx.clip();
      cfg.regions.forEach(reg => {
        const x0 = mapX(reg.x0), x1 = mapX(reg.x1);
        const y0 = mapY(reg.y1), y1 = mapY(reg.y0);
        ctx.fillStyle = reg.fill;
        ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
        if (reg.label) {
          ctx.fillStyle = reg.textColor || (dark ? '#cbd5e1' : '#334155');
          ctx.font = '700 11px Inter, Noto Sans Thai, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(reg.label, (x0 + x1) / 2, (y0 + y1) / 2);
        }
      });
      ctx.restore();
    }

    if (cfg.grid) {
      ctx.strokeStyle = dark ? 'rgba(148,163,184,0.14)' : 'rgba(148,163,184,0.28)';
      ctx.lineWidth = 1;
      cfg.xTicks.forEach(t => {
        const x = mapX(t);
        ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, pad.t + ph); ctx.stroke();
      });
      cfg.yTicks.forEach(t => {
        const y = mapY(t);
        ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + pw, y); ctx.stroke();
      });
    }

    if (cfg.zeroLine && cfg.yMin < 0 && cfg.yMax > 0) {
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = dark ? '#64748b' : '#94a3b8';
      ctx.beginPath(); ctx.moveTo(pad.l, mapY(0)); ctx.lineTo(pad.l + pw, mapY(0)); ctx.stroke();
      ctx.restore();
    }

    ctx.strokeStyle = dark ? '#94a3b8' : '#334155';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, pad.t + ph);
    ctx.lineTo(pad.l + pw, pad.t + ph);
    ctx.stroke();

    ctx.fillStyle = dark ? '#cbd5e1' : '#334155';
    ctx.font = '500 11px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    cfg.xTicks.forEach(v => {
      const x = mapX(v);
      ctx.beginPath(); ctx.moveTo(x, pad.t + ph); ctx.lineTo(x, pad.t + ph + 5); ctx.stroke();
      ctx.fillText(cfg.fmtX ? cfg.fmtX(v) : String(v), x, pad.t + ph + 8);
    });
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    cfg.yTicks.forEach(v => {
      const y = mapY(v);
      ctx.beginPath(); ctx.moveTo(pad.l - 5, y); ctx.lineTo(pad.l, y); ctx.stroke();
      ctx.fillText(cfg.fmtY ? cfg.fmtY(v) : String(v), pad.l - 8, y);
    });

    ctx.fillStyle = dark ? '#e2e8f0' : '#0f172a';
    ctx.font = '600 12px Inter, Noto Sans Thai, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(cfg.xLabel, pad.l + pw / 2, h - 4);

    ctx.save();
    ctx.translate(15, pad.t + ph / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(cfg.yLabel, 0, -2);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.rect(pad.l, pad.t, pw, ph);
    ctx.clip();

    (cfg.lines || []).forEach(s => {
      if (!s.points || s.points.length < 2) return;
      ctx.save();
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.width || 2.3;
      if (s.dash) ctx.setLineDash(s.dash);
      ctx.beginPath();
      s.points.forEach((pt, idx) => {
        const x = mapX(pt[0]), y = mapY(pt[1]);
        if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();
    });

    (cfg.scatters || []).forEach(sc => {
      ctx.save();
      sc.points.forEach(pt => {
        const x = mapX(pt.x), y = mapY(pt.y);
        ctx.fillStyle = sc.fill || sc.color;
        ctx.strokeStyle = dark ? '#0f172a' : '#ffffff';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        if (sc.shape === 'square') {
          ctx.rect(x - 4.5, y - 4.5, 9, 9);
        } else if (sc.shape === 'triangle') {
          ctx.moveTo(x, y - 5.2);
          ctx.lineTo(x + 5, y + 4.2);
          ctx.lineTo(x - 5, y + 4.2);
          ctx.closePath();
        } else {
          ctx.arc(x, y, sc.r || 4.8, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.stroke();
        if (pt.label) {
          ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
          ctx.font = '700 10.5px Inter, Noto Sans Thai, sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(pt.label, x + 8, y);
        }
      });
      ctx.restore();
    });

    ctx.restore();

    if (cfg.legend && cfg.legend.length > 0) {
      ctx.font = '500 11px Inter, Noto Sans Thai, sans-serif';
      const items = cfg.legend;
      let maxW = 0;
      items.forEach(it => { maxW = Math.max(maxW, ctx.measureText(it.label).width); });
      const boxW = maxW + 38;
      const boxH = items.length * 18 + 10;
      const bx = cfg.legendPos === 'bl' ? pad.l + 10 : (pad.l + pw - boxW - 8);
      const by = cfg.legendPos === 'bl' ? pad.t + ph - boxH - 8 : pad.t + 8;

      ctx.fillStyle = dark ? 'rgba(15,23,42,0.88)' : 'rgba(255,255,255,0.92)';
      ctx.strokeStyle = dark ? '#334155' : '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(bx, by, boxW, boxH, 8);
      ctx.fill();
      ctx.stroke();

      items.forEach((it, idx) => {
        const iy = by + 13 + idx * 18;
        if (it.type === 'dot') {
          ctx.fillStyle = it.color;
          ctx.beginPath(); ctx.arc(bx + 15, iy, 4, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.save();
          ctx.strokeStyle = it.color;
          ctx.lineWidth = 2.2;
          if (it.dash) ctx.setLineDash(it.dash);
          ctx.beginPath(); ctx.moveTo(bx + 7, iy); ctx.lineTo(bx + 23, iy); ctx.stroke();
          ctx.restore();
        }
        ctx.fillStyle = dark ? '#e2e8f0' : '#1e293b';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(it.label, bx + 29, iy + 0.5);
      });
    }
  }

  // ---------- 5. REAL-TIME BOOK COVER ANIMATION RENDERER ----------
  function drawArrow(ctx, x1, y1, x2, y2, color, lw) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 6) return;
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw || 2.2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 8 * Math.cos(ang - 0.42), y2 - 8 * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - 8 * Math.cos(ang + 0.42), y2 - 8 * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawBookAnimation(canvas, simResults, simParams, playTime, opts) {
    if (!canvas || !simResults) return null;
    const { ctx, w, h } = setupCanvas(canvas);
    const dark = isDarkMode();

    ctx.clearRect(0, 0, w, h);
    const st = sampleAtTime(simResults.full, playTime);
    const vacSt = sampleAtTime(simResults.vacuum, playTime);
    if (!st) return null;

    const baseY = h - 46;
    const hingeX = Math.max(66, w * 0.22);
    const maxCoverPx = Math.min(w * 0.46, h * 0.70);
    const coverPx = maxCoverPx * (0.72 + 0.28 * Math.min(1, (simParams.L - 0.1) / 0.3));
    const bookEndX = hingeX + coverPx;

    // Table surface
    ctx.fillStyle = dark ? '#1e293b' : '#cbd5e1';
    ctx.fillRect(20, baseY + 18, w - 40, 8);

    // Book page stack (dashed pores if porosity > 0)
    ctx.fillStyle = dark ? '#334155' : '#e2e8f0';
    ctx.strokeStyle = dark ? '#64748b' : '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(hingeX - 10, baseY, coverPx + 18, 18, 4);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = dark ? 'rgba(148,163,184,0.35)' : 'rgba(100,116,139,0.3)';
    ctx.lineWidth = 1;
    for (let py = baseY + 5; py < baseY + 16; py += 4) {
      ctx.beginPath();
      ctx.moveTo(hingeX - 6, py);
      ctx.lineTo(hingeX + coverPx + 4, py);
      ctx.stroke();
    }

    // Crease equilibrium angle reference ray (if kTheta > 0)
    if (simParams.kTheta > 0 && simParams.thetaEqDeg > 0.5) {
      const eqRad = simParams.thetaEqDeg * DEG2RAD;
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(hingeX, baseY);
      ctx.lineTo(hingeX + coverPx * 0.85 * Math.cos(eqRad), baseY - coverPx * 0.85 * Math.sin(eqRad));
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = dark ? '#d8b4fe' : '#7e22ce';
      ctx.font = '600 10px JetBrains Mono, monospace';
      ctx.fillText(`θ_eq = ${simParams.thetaEqDeg}°`, hingeX + coverPx * 0.85 * Math.cos(eqRad) + 4, baseY - coverPx * 0.85 * Math.sin(eqRad));
    }

    const tipX = hingeX + coverPx * Math.cos(st.theta);
    const tipY = baseY - coverPx * Math.sin(st.theta);

    // Excess pressure heatmap inside wedge (amber = positive cushion, blue = suction during rebound!)
    const prof = computePressureProfile(st.theta, st.omega, st.alpha, simParams);
    const maxDp = Math.max(1e-3, ...prof.dps.map(Math.abs));
    const refP = (simParams.m / (simParams.L * simParams.W)) * G;
    const intensity = Math.min(1, Math.log10(1 + (maxDp / Math.max(refP, 1)) * 4) / 2.0);
    const isSuction = st.omega < -0.05;

    const nSeg = prof.rs.length - 1;
    for (let i = 0; i < nSeg; i++) {
      const r0 = prof.rs[i], r1 = prof.rs[i + 1];
      const pNorm = Math.abs(prof.dps[i]) / Math.max(maxDp, 1e-6);
      const alphaC = 0.08 + 0.65 * intensity * pNorm;
      const x0c = hingeX + coverPx * r0 * Math.cos(st.theta);
      const y0c = baseY - coverPx * r0 * Math.sin(st.theta);
      const x1c = hingeX + coverPx * r1 * Math.cos(st.theta);
      const y1c = baseY - coverPx * r1 * Math.sin(st.theta);
      const x0b = hingeX + coverPx * r0;
      const x1b = hingeX + coverPx * r1;
      ctx.fillStyle = isSuction
        ? `rgba(56, 189, 248, ${alphaC.toFixed(3)})`
        : `rgba(217, 119, 6, ${alphaC.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(x0b, baseY);
      ctx.lineTo(x1b, baseY);
      ctx.lineTo(x1c, y1c);
      ctx.lineTo(x0c, y0c);
      ctx.closePath();
      ctx.fill();
    }

    // Animated escaping air jet + vortex curl at mouth
    const jetLenMax = Math.min(w - bookEndX - 18, 150);
    const jetNorm = Math.min(1, st.uJet / Math.max(12, simResults.full.uJetMax * 0.95));
    if (jetNorm > 0.03 && jetLenMax > 20 && st.omega > 0) {
      const nRows = 3;
      const mouthH = Math.max(10, coverPx * Math.sin(st.theta));
      for (let k = 0; k < nRows; k++) {
        const frac = (k + 0.5) / nRows;
        const yBase = baseY - Math.min(mouthH, 52) * frac;
        const xStart = hingeX + coverPx * Math.cos(st.theta * frac) + 4;
        const len = Math.max(14, jetNorm * jetLenMax * (1 - 0.12 * Math.abs(k - 1)));
        const phase = (playTime * 14 + k * 0.35) % 1;
        const alphaJet = 0.25 + 0.72 * jetNorm;
        const jetCol = dark ? `rgba(45, 212, 191, ${alphaJet})` : `rgba(13, 148, 136, ${alphaJet})`;
        ctx.strokeStyle = jetCol;
        ctx.lineWidth = 1.6 + 1.8 * jetNorm;
        ctx.beginPath();
        ctx.moveTo(xStart, yBase);
        ctx.lineTo(xStart + len, yBase);
        ctx.stroke();
        ctx.fillStyle = jetCol;
        ctx.beginPath();
        ctx.moveTo(xStart + len + 7, yBase);
        ctx.lineTo(xStart + len - 2, yBase - 4);
        ctx.lineTo(xStart + len - 2, yBase + 4);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.arc(xStart + phase * len, yBase, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
      // Subtle edge vortex swirl at tip when jet is strong
      if (jetNorm > 0.25) {
        const vx = tipX + 18 + 14 * jetNorm;
        const vy = Math.max(24, tipY - 10);
        ctx.strokeStyle = dark ? 'rgba(94,234,212,0.5)' : 'rgba(13,148,136,0.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        const rot = playTime * 22;
        ctx.arc(vx, vy, 7 + 5 * jetNorm, rot, rot + Math.PI * 1.45);
        ctx.stroke();
      }
      ctx.fillStyle = dark ? '#5eead4' : '#0f766e';
      ctx.font = '600 11px JetBrains Mono, monospace';
      ctx.fillText(`ลมพุ่ง u = ${st.uJet.toFixed(1)} m/s`, Math.min(w - 135, bookEndX + 10), baseY - Math.min(62, mouthH + 14));
    }

    // Free-Fall Comparison Ball
    if (opts && opts.showFreeFallBall) {
      const th0 = simParams.theta0Deg * DEG2RAD;
      const startTipX = hingeX + coverPx * Math.cos(th0) + 14;
      const startTipY = baseY - coverPx * Math.sin(th0);
      const pxPerMeter = coverPx / simParams.L;
      const dropPx = 0.5 * G * playTime * playTime * pxPerMeter;
      const ballY = Math.min(baseY - 6, startTipY + dropPx);
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = 'rgba(225, 29, 72, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(startTipX, startTipY);
      ctx.lineTo(startTipX, baseY);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#e11d48';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(startTipX, ballY, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = dark ? '#fda4af' : '#be123c';
      ctx.font = '600 10px Inter, Noto Sans Thai, sans-serif';
      ctx.fillText('ลูกบอลตกอิสระ (a = g)', Math.min(w - 115, startTipX + 10), Math.max(20, ballY + 3));
    }

    // Vacuum Ghost cover
    if (opts && opts.showGhost && vacSt) {
      const vx = hingeX + coverPx * Math.cos(vacSt.theta);
      const vy = baseY - coverPx * Math.sin(vacSt.theta);
      ctx.save();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = dark ? 'rgba(148, 163, 184, 0.55)' : 'rgba(100, 116, 139, 0.55)';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(hingeX, baseY);
      ctx.lineTo(vx, vy);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = dark ? '#94a3b8' : '#64748b';
      ctx.font = '600 10px Inter, sans-serif';
      ctx.fillText('Vacuum (ไร้ลม)', vx + 6, Math.max(18, vy - 4));
    }

    // Rigid or Visually Bowed Cover (if Aeroelastic bending ratio > 1%)
    const bend = computeBendingStats(simParams, maxDp);
    const visualBowPx = Math.min(18, bend.ratioPct * 0.9) * (isSuction ? -0.5 : 1.0);
    ctx.strokeStyle = dark ? '#818cf8' : '#1e1b4b';
    ctx.lineWidth = Math.max(6, Math.min(11, 5 + simParams.m * 16));
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hingeX, baseY);
    if (Math.abs(visualBowPx) > 1.2) {
      const mx = (hingeX + tipX) / 2 - Math.sin(st.theta) * visualBowPx;
      const my = (baseY + tipY) / 2 - Math.cos(st.theta) * visualBowPx;
      ctx.quadraticCurveTo(mx, my, tipX, tipY);
    } else {
      ctx.lineTo(tipX, tipY);
    }
    ctx.stroke();

    // Optional Force Vectors (mg, air cushion, jet recoil thrust!)
    if (opts && opts.showForces) {
      const comX = hingeX + 0.5 * coverPx * Math.cos(st.theta);
      const comY = baseY - 0.5 * coverPx * Math.sin(st.theta);
      drawArrow(ctx, comX, comY, comX, Math.min(baseY - 4, comY + 42), dark ? '#f8fafc' : '#0f172a', 2.4);
      ctx.fillStyle = dark ? '#f8fafc' : '#0f172a';
      ctx.font = '700 11px JetBrains Mono, monospace';
      ctx.fillText('mg', comX - 20, Math.min(baseY - 8, comY + 28));

      const pushLen = Math.min(48, 12 + intensity * 38);
      const nx = -Math.sin(st.theta);
      const ny = -Math.cos(st.theta);
      if (maxDp > 0.5) {
        const dir = isSuction ? -1 : 1;
        drawArrow(ctx, comX + 14 * Math.cos(st.theta), comY - 14 * Math.sin(st.theta),
          comX + 14 * Math.cos(st.theta) + dir * nx * pushLen, comY - 14 * Math.sin(st.theta) + dir * ny * pushLen,
          isSuction ? '#38bdf8' : '#f59e0b', 2.4);
        ctx.fillStyle = isSuction ? '#0284c7' : (dark ? '#fcd34d' : '#b45309');
        ctx.font = '700 10px Inter, Noto Sans Thai, sans-serif';
        ctx.fillText(isSuction ? 'แรงดูดอากาศ' : 'แรงเบาะอากาศ',
          comX + 14 * Math.cos(st.theta) + dir * nx * (pushLen + 10) - 24,
          Math.max(16, comY - 14 * Math.sin(st.theta) + dir * ny * (pushLen + 10)));
      }
      // Backward Jet Recoil arrow at hinge
      if (st.fJet > 0.005) {
        const recLen = Math.min(44, 10 + Math.log10(1 + st.fJet * 100) * 18);
        drawArrow(ctx, hingeX - 8, baseY + 9, hingeX - 8 - recLen, baseY + 9, '#ec4899', 2.3);
        ctx.fillStyle = dark ? '#f472b6' : '#be185d';
        ctx.font = '700 9.5px Inter, Noto Sans Thai, sans-serif';
        ctx.fillText('F_jet', Math.max(8, hingeX - 18 - recLen), baseY - 2);
      }
    }

    // Hinge pivot circle (purple ring if crease spring active)
    ctx.fillStyle = simParams.kTheta > 0 ? '#9333ea' : (dark ? '#e0e7ff' : '#312e81');
    ctx.strokeStyle = dark ? '#0f172a' : '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(hingeX, baseY, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Angle arc
    ctx.strokeStyle = dark ? '#a5b4fc' : '#4f46e5';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(hingeX, baseY, 38, -st.theta, 0);
    ctx.stroke();

    // Top-left status captions
    const effCI = getEffectiveCI(simParams);
    const modeLabel = simParams.ciMode === 'closed1d'
      ? `ปิดขอบข้าง 1D (C_I = ${effCI.toFixed(2)})`
      : (simParams.ciMode === 'auto2d'
        ? `2D อัตโนมัติ AR=${(simParams.W / simParams.L).toFixed(2)} → C_I = ${effCI.toFixed(2)}`
        : `ปรับ C_I เอง = ${effCI.toFixed(2)}`);
    ctx.fillStyle = dark ? '#cbd5e1' : '#475569';
    ctx.font = '600 11px Inter, Noto Sans Thai, sans-serif';
    ctx.fillText(modeLabel + (simParams.porosity > 0 ? ` · พรุน ${Math.round(simParams.porosity * 100)}%` : ''), 16, 22);
    ctx.font = '400 10px Inter, Noto Sans Thai, sans-serif';
    ctx.fillText(
      isSuction
        ? `สีฟ้า = ความดันติดลบดูดกลับ (Suction) ขณะปกเด้งขึ้น!`
        : `สีส้มใต้ปก = ความดันเกิน Δp (สูงสุด ≈ ${maxDp < 1000 ? maxDp.toFixed(0) + ' Pa' : (maxDp / 1000).toFixed(2) + ' kPa'})`,
      16, 38
    );

    return { st, maxDp, bend };
  }

  window.FallingBookApp.Physics = {
    G,
    DEG2RAD,
    RAD2DEG,
    MATERIALS,
    DEFAULT_PARAMS,
    PRESETS,
    compute2DAspectFactor,
    getEffectiveCI,
    computeBendingStats,
    viscousCoeff,
    addedInertia,
    computePressureProfile,
    solveModel,
    sampleAtTime,
    createRng,
    meanSd,
    calcMetrics,
    isDarkMode,
    setupCanvas,
    niceTicks,
    drawAxesAndSeries,
    drawBookAnimation,
  };
})();

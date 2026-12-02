// Motor Físico y Matemático Riguroso - ElectroMag Lab
export const CONSTANTS = {
  MU_0: 4 * Math.PI * 1e-7,
  E_CHARGE: 1.602176634e-19,
  T_REF: 20
};

export const ELECTRICAL_MATERIALS = [
  { id: 'plata', name: 'Plata (Ag)', category: 'Conductor', rho20: 1.59e-8, alpha: 0.0038, n: 5.86e28, source: 'Tema 6 / OpenStax (20°C)', app: 'Contactos de alta frecuencia', pros: 'Menor resistividad', cons: 'Alto costo' },
  { id: 'cobre', name: 'Cobre recocido (Cu)', category: 'Conductor', rho20: 1.68e-8, alpha: 0.0039, n: 8.49e28, source: 'Tema 6 / OpenStax (20°C)', app: 'Cableado industrial y devanados', pros: 'Alta conductividad y ductilidad', cons: 'Mayor densidad que Al' },
  { id: 'aluminio', name: 'Aluminio (Al)', category: 'Conductor', rho20: 2.65e-8, alpha: 0.00429, n: 1.81e29, source: 'Tema 6 / HyperPhysics (20°C)', app: 'Líneas de transmisión aérea', pros: 'Ligero, alta relación conductividad/peso', cons: 'Mayor sección que Cu para igual R' },
  { id: 'tungsteno', name: 'Tungsteno (W)', category: 'Conductor', rho20: 5.60e-8, alpha: 0.0045, n: 1.26e29, source: 'Tema 6 / OpenStax (20°C)', app: 'Filamentos incandescentes', pros: 'Punto de fusión 3422 °C', cons: 'No óhmico por autocalentamiento' },
  { id: 'manganina', name: 'Manganina (Cu-Mn-Ni)', category: 'Aleación precisión', rho20: 4.82e-7, alpha: 0.000002, n: 5.0e28, source: 'Tema 6 - Resistividad (20°C)', app: 'Resistores patrón de metrología', pros: 'Coeficiente α casi nulo', cons: 'No apto para potencia' },
  { id: 'nicrom', name: 'Nicrom (Ni-Cr)', category: 'Aleación calefactora', rho20: 1.10e-6, alpha: 0.0004, n: 4.0e28, source: 'Tema 6 - Resistividad (20°C)', app: 'Resistencias calefactoras', pros: 'Alta resistividad y resistencia térmica', cons: 'Difícil soldadura' },
  { id: 'grafito', name: 'Grafito (C)', category: 'Semimetal', rho20: 3.50e-5, alpha: -0.0005, n: 1.0e25, source: 'Tema 6 - Resistividad (20°C)', app: 'Escobillas de motores', pros: 'α negativo y autolubricante', cons: 'Frágil mecánicamente' },
  { id: 'silicio', name: 'Silicio puro (Si)', category: 'Semiconductor', rho20: 2.30e3, alpha: -0.075, n: 1.5e16, source: 'Tema 6 - Resistividad (20°C)', app: 'Termistores NTC y electrónica', pros: 'Conductividad modulable', cons: 'Alta sensibilidad térmica' }
];

export const MAGNETIC_MATERIALS = [
  { id: 'bismuto', name: 'Bismuto (Bi)', type: 'Diamagnético', chi: -1.7e-4, mur: 1 - 1.7e-4, hc: 0, br: 0, wh: 0, behavior: 'Repulsión débil (opuesta al campo)', app: 'Blindaje diamagnético', source: 'U4.pdf Sec. 4.4' },
  { id: 'cobre_mag', name: 'Cobre (Cu)', type: 'Diamagnético', chi: -9.7e-6, mur: 1 - 9.7e-6, hc: 0, br: 0, wh: 0, behavior: 'Magnetización opuesta débil', app: 'Devanados sin histéresis', source: 'U4.pdf Sec. 4.4' },
  { id: 'aluminio_mag', name: 'Aluminio (Al)', type: 'Paramagnético', chi: 2.1e-5, mur: 1 + 2.1e-5, hc: 0, br: 0, wh: 0, behavior: 'Atracción débil (Ley de Curie)', app: 'Carcasas no ferromagnéticas', source: 'U4.pdf Sec. 4.4' },
  { id: 'acero_silicio', name: 'Acero al Silicio (3% Si)', type: 'Ferromagnético Blando', chi: 3999, mur: 4000, hc: 40, br: 1.2, wh: 250, behavior: 'Ciclo estrecho, bajas pérdidas', app: 'Núcleos de transformadores', source: 'U4.pdf / U4_B.pdf' },
  { id: 'ndfeb', name: 'Neodimio (NdFeB)', type: 'Ferromagnético Duro', chi: 1.05, mur: 1.05, hc: 900000, br: 1.35, wh: 3200000, behavior: 'Alta remanencia y coercitividad', app: 'Imanes permanentes de motores EV', source: 'U4.pdf / U4_B.pdf' }
];

export function solveOhm({ V, I, R }) {
  const known = [V !== null, I !== null, R !== null].filter(Boolean).length;
  if (known !== 2) throw new Error('Ingrese exactamente dos valores y deje una incógnita vacía.');
  if ((V !== null && V < 0) || (I !== null && I < 0) || (R !== null && R <= 0)) {
    throw new Error('Los valores deben ser positivos y R > 0.');
  }
  if (V === null) return { target: 'V', value: I * R, unit: 'V', formula: 'V = I · R', steps: `V = (${I} A) · (${R} Ω) = ${(I * R).toPrecision(5)} V` };
  if (I === null) return { target: 'I', value: V / R, unit: 'A', formula: 'I = V / R', steps: `I = (${V} V) / (${R} Ω) = ${(V / R).toPrecision(5)} A` };
  if (I === 0) throw new Error('I no puede ser 0 para calcular R.');
  return { target: 'R', value: V / I, unit: 'Ω', formula: 'R = V / I', steps: `R = (${V} V) / (${I} A) = ${(V / I).toPrecision(5)} Ω` };
}

export function solvePowerEnergy({ V, I, R, hours }) {
  if (hours < 0) throw new Error('Las horas deben ser ≥ 0.');
  let P = null, formula = '';
  if (V !== null && I !== null) { P = V * I; formula = 'P = V · I'; }
  else if (I !== null && R !== null && R > 0) { P = I * I * R; formula = 'P = I² · R'; }
  else if (V !== null && R !== null && R > 0) { P = (V * V) / R; formula = 'P = V² / R'; }
  else throw new Error('Ingrese (V e I), (I y R) o (V y R > 0).');
  return { P, kW: P / 1000, kWh: (P / 1000) * hours, joules: P * hours * 3600, formula };
}

export function calcResistanceGeometry(rho, L, A_m2) {
  if (rho <= 0 || L <= 0 || A_m2 <= 0) throw new Error('ρ, L y A deben ser > 0.');
  return { R: (rho * L) / A_m2, sigma: 1 / rho };
}

export function calcTempEffect(rho0, R0, alpha, T, T0 = 20) {
  const factor = 1 + alpha * (T - T0);
  if (factor <= 0) throw new Error('Fuera de rango lineal: ρ(T) ≤ 0.');
  const rhoT = rho0 * factor;
  return { rhoT, RT: R0 * factor, sigmaT: 1 / rhoT, pctChange: ((rhoT - rho0) / rho0) * 100 };
}

export function calcToroid(N, I, r_m, mur) {
  if (N <= 0 || r_m <= 0 || mur <= 0) throw new Error('N, r y μr deben ser > 0.');
  const H = (N * I) / (2 * Math.PI * r_m);
  const B = CONSTANTS.MU_0 * mur * H;
  return { H, B, M: (mur - 1) * H };
}

export function calcHysteresisLoss(freq, vol, Wh) {
  if (freq < 0 || vol <= 0 || Wh < 0) throw new Error('Parámetros inválidos.');
  return freq * vol * Wh;
}

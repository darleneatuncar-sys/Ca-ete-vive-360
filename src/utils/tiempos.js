// ============================================================================
// MATRIZ REALISTA DE TIEMPOS DE TRASLADO ENTRE DISTRITOS DE CAÑETE (MINUTOS)
// 1: Lunahuaná | 2: San Vicente | 3: Cerro Azul | 4: Imperial | 5: Pacarán
// 6: Zúñiga    | 7: Asia        | 8: Mala       | 9: Chilca
// ============================================================================
export const TIEMPOS_TRASLADO_MINUTOS = {
  '1-1': 15, // Dentro de Lunahuaná (ej. Incahuasi <-> Catapalla/Río)
  '1-2': 50, // Lunahuaná <-> San Vicente (~40 km)
  '1-3': 65, // Lunahuaná <-> Cerro Azul (~52 km)
  '1-4': 40, // Lunahuaná <-> Imperial (~33 km)
  '1-5': 25, // Lunahuaná <-> Pacarán (~17 km valle arriba)
  '1-6': 35, // Lunahuaná <-> Zúñiga (~25 km valle arriba)
  '1-7': 85, // Lunahuaná <-> Asia (~75 km, 1h 25m)
  '1-8': 95, // Lunahuaná <-> Mala (~88 km, 1h 35m)
  '1-9': 115, // Lunahuaná <-> Chilca (~110 km, 1h 55m)

  '2-2': 15, // Dentro de San Vicente
  '2-3': 20, // San Vicente <-> Cerro Azul (~14 km)
  '2-4': 12, // San Vicente <-> Imperial (~7 km)
  '2-5': 65, // San Vicente <-> Pacarán (~55 km)
  '2-6': 75, // San Vicente <-> Zúñiga (~63 km)
  '2-7': 45, // San Vicente <-> Asia (~45 km)
  '2-8': 55, // San Vicente <-> Mala (~58 km)
  '2-9': 75, // San Vicente <-> Chilca (~80 km, 1h 15m)

  '3-3': 10, // Dentro de Cerro Azul
  '3-4': 25, // Cerro Azul <-> Imperial (~19 km)
  '3-5': 80, // Cerro Azul <-> Pacarán (~68 km)
  '3-6': 90, // Cerro Azul <-> Zúñiga (~76 km)
  '3-7': 35, // Cerro Azul <-> Asia (~33 km)
  '3-8': 45, // Cerro Azul <-> Mala (~46 km)
  '3-9': 65, // Cerro Azul <-> Chilca (~68 km)

  '4-4': 10, // Dentro de Imperial
  '4-5': 55, // Imperial <-> Pacarán (~48 km)
  '4-6': 65, // Imperial <-> Zúñiga (~56 km)
  '4-7': 50, // Imperial <-> Asia (~50 km)
  '4-8': 60, // Imperial <-> Mala (~63 km)
  '4-9': 80, // Imperial <-> Chilca (~85 km)

  '5-5': 10, // Dentro de Pacarán
  '5-6': 15, // Pacarán <-> Zúñiga (~9 km)
  '5-7': 100, // Pacarán <-> Asia (~90 km, 1h 40m)
  '5-8': 110, // Pacarán <-> Mala (~103 km, 1h 50m)
  '5-9': 130, // Pacarán <-> Chilca (~125 km, 2h 10m)

  '6-6': 10, // Dentro de Zúñiga
  '6-7': 110, // Zúñiga <-> Asia
  '6-8': 120, // Zúñiga <-> Mala
  '6-9': 140, // Zúñiga <-> Chilca

  '7-7': 10, // Dentro de Asia
  '7-8': 18, // Asia <-> Mala (~14 km)
  '7-9': 35, // Asia <-> Chilca (~35 km)

  '8-8': 12, // Dentro de Mala
  '8-9': 22, // Mala <-> Chilca (~22 km)

  '9-9': 12, // Dentro de Chilca
}

export function calcularMinutosEntreAtractivos(
  atrOrigen,
  atrDestino,
  extraTuristicoMin,
) {
  if (!atrOrigen || !atrDestino) return 30
  const d1 = Number(atrOrigen.id_distrito)
  const d2 = Number(atrDestino.id_distrito)
  const baseMin =
    TIEMPOS_TRASLADO_MINUTOS[`${d1}-${d2}`] ??
    TIEMPOS_TRASLADO_MINUTOS[`${d2}-${d1}`] ??
    45
  return baseMin + extraTuristicoMin
}

export function formatearMinutos(mins) {
  const h = Math.floor(mins / 60)
  const m = mins % 60
  if (h === 0) return `${m} min`
  if (m === 0) return `${h} hr${h > 1 ? 's' : ''}`
  return `${h}h ${m}m`
}

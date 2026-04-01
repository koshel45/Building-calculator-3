// Дані про трудомісткість встановлення щитів опалубки
export interface FormworkType {
  id: number
  type: string // Wooden, Wood-metal
  panelArea: string // Up to 1, Up to 2, Over 2
  installation: number // людино-години на установку
  dismantling: number // людино-години на розбирання панелей
  dismantlingBoards: number | null // людино-години на розбирання дощок (якщо є)
}

export const formworkTypes: FormworkType[] = [
  {
    id: 1,
    type: 'Wooden',
    panelArea: 'Up to 1',
    installation: 0.62,
    dismantling: 0.15,
    dismantlingBoards: 0.19
  },
  {
    id: 2,
    type: 'Wooden',
    panelArea: 'Up to 2',
    installation: 0.51,
    dismantling: 0.13,
    dismantlingBoards: 0.16
  },
  {
    id: 3,
    type: 'Wooden',
    panelArea: 'Over 2',
    installation: 0.40,
    dismantling: 0.10,
    dismantlingBoards: 0.12
  },
  {
    id: 4,
    type: 'Wood-metal',
    panelArea: 'Up to 2',
    installation: 0.45,
    dismantling: 0.26,
    dismantlingBoards: null
  }
]

/**
 * Отримати норми трудомісткості за типом опалубки та площею панелей
 */
export function getFormworkNorms(typeId: number): FormworkType | undefined {
  return formworkTypes.find(f => f.id === typeId)
}

/**
 * Отримати унікальні типи опалубки
 */
export function getFormworkTypesList(): string[] {
  return [...new Set(formworkTypes.map(f => f.type))]
}

/**
 * Отримати варіанти площ панелей для вибраного типу
 */
export function getPanelAreasByType(type: string): string[] {
  const areas = formworkTypes
    .filter(f => f.type === type)
    .map(f => f.panelArea)
  return [...new Set(areas)]
}

/**
 * Отримати норми трудомісткості за типом та площею
 */
export function getFormworkNormsByTypeAndArea(type: string, panelArea: string): FormworkType | undefined {
  return formworkTypes.find(f => f.type === type && f.panelArea === panelArea)
}

/**
 * Розрахувати загальну трудомісткість
 */
export function calculateFormworkLabor(
  formworkArea: number,
  typeId: number,
  includeBoards: boolean = true
): {
  installation: number
  dismantling: number
  dismantlingBoards: number
  total: number
} | null {
  const norms = getFormworkNorms(typeId)
  if (!norms) return null

  const installation = formworkArea * norms.installation
  const dismantling = formworkArea * norms.dismantling
  const dismantlingBoards = includeBoards && norms.dismantlingBoards ? formworkArea * norms.dismantlingBoards : 0

  return {
    installation,
    dismantling,
    dismantlingBoards,
    total: installation + dismantling + dismantlingBoards
  }
}

// ============================================
// Дані про трудомісткість встановлення арматурних сіток
// ============================================

export interface ReinforcementMeshNorm {
  id: number
  diameter: string // 16-32, 33-45, Over 45
  position: string // Horizontal (bottom and top), Vertical, Inclined
  meshMassRange: string // Up to 0.3t, Up to 0.6t, Up to 1t, Up to 2t, Up to 3t
  laborIntensity: number // людино-години на тонну
}

export const reinforcementMeshNorms: ReinforcementMeshNorm[] = [
  // 16-32 mm
  { id: 1, diameter: '16-32', position: 'Horizontal (bottom and top)', meshMassRange: 'Up to 0.3t', laborIntensity: 0.42 },
  { id: 2, diameter: '16-32', position: 'Horizontal (bottom and top)', meshMassRange: 'Up to 0.6t', laborIntensity: 0.81 },
  { id: 3, diameter: '16-32', position: 'Horizontal (bottom and top)', meshMassRange: 'Up to 1t', laborIntensity: 1.4 },
  { id: 4, diameter: '16-32', position: 'Horizontal (bottom and top)', meshMassRange: 'Up to 2t', laborIntensity: 2.1 },

  { id: 5, diameter: '16-32', position: 'Vertical', meshMassRange: 'Up to 0.3t', laborIntensity: 0.79 },
  { id: 6, diameter: '16-32', position: 'Vertical', meshMassRange: 'Up to 0.6t', laborIntensity: 1.3 },
  { id: 7, diameter: '16-32', position: 'Vertical', meshMassRange: 'Up to 1t', laborIntensity: 2.7 },
  { id: 8, diameter: '16-32', position: 'Vertical', meshMassRange: 'Up to 2t', laborIntensity: 3.4 },

  { id: 9, diameter: '16-32', position: 'Inclined', meshMassRange: 'Up to 0.3t', laborIntensity: 1.0 },
  { id: 10, diameter: '16-32', position: 'Inclined', meshMassRange: 'Up to 0.6t', laborIntensity: 2.1 },
  { id: 11, diameter: '16-32', position: 'Inclined', meshMassRange: 'Up to 1t', laborIntensity: 3.5 },
  { id: 12, diameter: '16-32', position: 'Inclined', meshMassRange: 'Up to 2t', laborIntensity: 5.3 },

  // 33-45 mm
  { id: 13, diameter: '33-45', position: 'Horizontal (bottom and top)', meshMassRange: 'Up to 1t', laborIntensity: 1.3 },
  { id: 14, diameter: '33-45', position: 'Horizontal (bottom and top)', meshMassRange: 'Up to 2t', laborIntensity: 1.7 },
  { id: 15, diameter: '33-45', position: 'Horizontal (bottom and top)', meshMassRange: 'Up to 3t', laborIntensity: 2.4 },

  { id: 16, diameter: '33-45', position: 'Vertical', meshMassRange: 'Up to 1t', laborIntensity: 2.1 },
  { id: 17, diameter: '33-45', position: 'Vertical', meshMassRange: 'Up to 2t', laborIntensity: 3.2 },
  { id: 18, diameter: '33-45', position: 'Vertical', meshMassRange: 'Up to 3t', laborIntensity: 4.1 },

  { id: 19, diameter: '33-45', position: 'Inclined', meshMassRange: 'Up to 1t', laborIntensity: 3.2 },
  { id: 20, diameter: '33-45', position: 'Inclined', meshMassRange: 'Up to 2t', laborIntensity: 4.7 },
  { id: 21, diameter: '33-45', position: 'Inclined', meshMassRange: 'Up to 3t', laborIntensity: 6.3 },

  // Over 45 mm
  { id: 22, diameter: 'Over 45', position: 'Horizontal (top and bottom)', meshMassRange: 'Up to 0.6t', laborIntensity: 0.88 },
  { id: 23, diameter: 'Over 45', position: 'Horizontal (top and bottom)', meshMassRange: 'Up to 1t', laborIntensity: 1.7 },
  { id: 24, diameter: 'Over 45', position: 'Horizontal (top and bottom)', meshMassRange: 'Up to 2t', laborIntensity: 2.6 },
  { id: 25, diameter: 'Over 45', position: 'Horizontal (top and bottom)', meshMassRange: 'Up to 3t', laborIntensity: 3.5 },

  { id: 26, diameter: 'Over 45', position: 'Vertical', meshMassRange: 'Up to 1t', laborIntensity: 1.7 },
  { id: 27, diameter: 'Over 45', position: 'Vertical', meshMassRange: 'Up to 2t', laborIntensity: 2.7 },
  { id: 28, diameter: 'Over 45', position: 'Vertical', meshMassRange: 'Up to 3t', laborIntensity: 3.8 },

  { id: 29, diameter: 'Over 45', position: 'Inclined', meshMassRange: 'Up to 1t', laborIntensity: 2.2 },
  { id: 30, diameter: 'Over 45', position: 'Inclined', meshMassRange: 'Up to 2t', laborIntensity: 3.1 },
  { id: 31, diameter: 'Over 45', position: 'Inclined', meshMassRange: 'Up to 3t', laborIntensity: 4.0 }
]

/**
 * Отримати унікальні діаметри арматури
 */
export function getReinforcementDiameters(): string[] {
  return [...new Set(reinforcementMeshNorms.map(n => n.diameter))]
}

/**
 * Отримати унікальні позиції сіток для вибраного діаметра
 */
export function getReinforcementPositions(diameter: string): string[] {
  return [...new Set(reinforcementMeshNorms
    .filter(n => n.diameter === diameter)
    .map(n => n.position))]
}

/**
 * Отримати варіанти мас сіток для вибраного діаметра та позиції
 */
export function getReinforcementMassRanges(diameter: string, position: string): string[] {
  return [...new Set(reinforcementMeshNorms
    .filter(n => n.diameter === diameter && n.position === position)
    .map(n => n.meshMassRange))]
}

/**
 * Отримати норму трудомісткості за діаметром, позицією та масою
 */
export function getReinforcementNormByDiameterAndPosition(
  diameter: string,
  position: string,
  massRange: string
): ReinforcementMeshNorm | undefined {
  return reinforcementMeshNorms.find(
    n => n.diameter === diameter && n.position === position && n.meshMassRange === massRange
  )
}

/**
 * Розрахувати трудомісткість для встановлення арматурних сіток
 */
export function calculateReinforcementMeshLabor(
  meshMass: number,
  normId: number
): {
  installationLabor: number
  total: number
} | null {
  const norm = reinforcementMeshNorms.find(n => n.id === normId)
  if (!norm) return null

  const installationLabor = meshMass * norm.laborIntensity

  return {
    installationLabor,
    total: installationLabor
  }
}

// ============================================
// Дані про норми часу на вкладання бетонної суміші краном
// ============================================

export interface ConcreteLayingNorm {
  id: number
  structure: string
  standardTime: number // людино-години на м³
}

export const concreteLayingNorms: ConcreteLayingNorm[] = [
  {
    id: 1,
    structure: 'Strip foundations up to 600 mm wide',
    standardTime: 0.30
  },
  {
    id: 2,
    structure: 'Strip foundations over 600 mm wide',
    standardTime: 0.23
  }
]

/**
 * Отримати норму часу на вкладання бетону за типом конструкції
 */
export function getConcreteLayingNorm(normId: number): ConcreteLayingNorm | undefined {
  return concreteLayingNorms.find(n => n.id === normId)
}

/**
 * Розрахувати час на вкладання бетону
 */
export function calculateConcreteLayingTime(
  concreteVolume: number,
  normId: number
): {
  layingTime: number
  total: number
} | null {
  const norm = getConcreteLayingNorm(normId)
  if (!norm) return null

  const layingTime = concreteVolume * norm.standardTime

  return {
    layingTime,
    total: layingTime
  }
}

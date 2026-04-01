import { useState } from 'react'
import './App.css'
import ConcreteTab from './components/ConcreteTab'

function App() {
  const [activeTab, setActiveTab] = useState('earthworks')
  const [buildingWidth, setBuildingWidth] = useState('')
  const [buildingLength, setBuildingLength] = useState('')
  const [foundationWidth, setFoundationWidth] = useState('')
  const [foundationSetback, setFoundationSetback] = useState('')
  // глибина закладання фундаменту (м)
  const [foundationDepth, setFoundationDepth] = useState('')
  // відстань від фундаменту до поверхні землі (м)
  const [foundationAboveGround, setFoundationAboveGround] = useState('')
  // висота поверху (м) для кам'яних робіт
  const [storyHeight, setStoryHeight] = useState('')
  // кількість поверхів для кам'яних робіт
  const [storiesCount, setStoriesCount] = useState('')
  // вікна: масив об'єктів з типами вікон
  const [windows, setWindows] = useState<Array<{ id: string; width: string; height: string; quantity: string }>>([])
  // двері: масив об'єктів з типами дверей
  const [doors, setDoors] = useState<Array<{ id: string; width: string; height: string; quantity: string }>>([])

  // плити перекриття: масив об'єктів з типами плит
  const [slabs, setSlabs] = useState<Array<{ id: string; slabType: string; quantityPerFloor: string }>>([])

  // кладка: масив об'єктів з типами кладки
  const [brickworks, setBrickworks] = useState<Array<{ id: string; width: string; wallLength: string; openings: Array<{ id: string; type: 'window' | 'door'; windowOrDoorIndex?: number; count: string }> }>>([])

  // список типів грунту
  const soils = [
    { soil_ukrainian: 'Пісок', excavator_work_type: '1', bulldozer_work_type: '2', slope_modulus_1_5: '0.5', slope_modulus_3: '1', slope_modulus_5: '1', unit_weight: '1900', residual_loosening_min: '0.02', residual_loosening_max: '0.05' },
    { soil_ukrainian: 'Супісок', excavator_work_type: '1', bulldozer_work_type: '2', slope_modulus_1_5: '0.25', slope_modulus_3: '0.67', slope_modulus_5: '0.85', unit_weight: '1850', residual_loosening_min: '0.03', residual_loosening_max: '0.05' },
    { soil_ukrainian: 'Суглинок', excavator_work_type: '3', bulldozer_work_type: '2', slope_modulus_1_5: '0', slope_modulus_3: '0.5', slope_modulus_5: '0.75', unit_weight: '2000', residual_loosening_min: '0.03', residual_loosening_max: '0.08' },
    { soil_ukrainian: 'Глина', excavator_work_type: '2', bulldozer_work_type: '2', slope_modulus_1_5: '0', slope_modulus_3: '0.25', slope_modulus_5: '0.5', unit_weight: '2100', residual_loosening_min: '0.04', residual_loosening_max: '0.09' },
    { soil_ukrainian: 'Лес', excavator_work_type: '1', bulldozer_work_type: '1', slope_modulus_1_5: '0', slope_modulus_3: '0.5', slope_modulus_5: '0.5', unit_weight: '1750', residual_loosening_min: '0.04', residual_loosening_max: '0.07' }
  ]
  const [selectedSoil, setSelectedSoil] = useState(soils[0].soil_ukrainian)

  // --- Механізація (екскаватори) ---
  // Дані надані користувачем; деякі поля мають кілька варіантів, розділених ';'
  const rawExcavators = [
    { Model: 'ЭО-2621А', BucketCapacity_m3: '0.25', MaxDigDepth_m: '3', MaxDumpHeight_m: '2.2', MaxDigRadius_m: '5', EnginePower_kW: '44', EnginePower_hp: '60', MachineMass_t: '5.45' },
    { Model: 'ЭО-3322 / ЭО-3322А / ЭО-3322Б / ЭО-3322В', BucketCapacity_m3: '0.4;0.5;0.63', MaxDigDepth_m: '5.0;4.2;4.3', MaxDumpHeight_m: '5.2;4.8', MaxDigRadius_m: '8.2;7.5', EnginePower_kW: '59;55', EnginePower_hp: '80;75', MachineMass_t: '14.5' },
    { Model: 'ЭО-5015 / ЭО-5015А / ЭО-221Б (Э-5015Б)', BucketCapacity_m3: '0.5', MaxDigDepth_m: '4.5', MaxDumpHeight_m: '3.9', MaxDigRadius_m: '7.3', EnginePower_kW: '59', EnginePower_hp: '80', MachineMass_t: '13' },
    { Model: 'ЭО-4121 / ЭО-4121А', BucketCapacity_m3: '0.65;1', MaxDigDepth_m: '5.8', MaxDumpHeight_m: '5', MaxDigRadius_m: '9', EnginePower_kW: '95', EnginePower_hp: '129', MachineMass_t: '19.2' },
    { Model: 'ЭО-4321', BucketCapacity_m3: '0.4;0.65;1', MaxDigDepth_m: '6.7;5.5;4', MaxDumpHeight_m: '6.18;5.6;5', MaxDigRadius_m: '10.2;9;6.9', EnginePower_kW: '59', EnginePower_hp: '80', MachineMass_t: '19.2' },
    { Model: 'ЭО-5122', BucketCapacity_m3: '1.25;1.6', MaxDigDepth_m: '6', MaxDumpHeight_m: '5', MaxDigRadius_m: '9.4', EnginePower_kW: '125', EnginePower_hp: '170', MachineMass_t: '35.8' }
  ]
  // Парсимо значення, щоб мати масиви варіантів для полів з ';'
  const excavators = rawExcavators.map(ex => ({
    ...ex,
    BucketCapacity_m3: ex.BucketCapacity_m3.split(';').map(s => s.trim()),
    MaxDigDepth_m: ex.MaxDigDepth_m.split(';').map(s => s.trim()),
    MaxDumpHeight_m: ex.MaxDumpHeight_m.split(';').map(s => s.trim()),
    MaxDigRadius_m: ex.MaxDigRadius_m.split(';').map(s => s.trim()),
    EnginePower_kW: ex.EnginePower_kW.split(';').map(s => s.trim()),
    EnginePower_hp: ex.EnginePower_hp.split(';').map(s => s.trim()),
    MachineMass_t: ex.MachineMass_t.split(';').map(s => s.trim())
  }))
  const [selectedExcavator, setSelectedExcavator] = useState(excavators[0].Model)
  const [selectedExcavatorVariant, setSelectedExcavatorVariant] = useState(0)
  // Вибір методу роботи та групи грунту для розрахунку трудомісткості
  const [workMethod, setWorkMethod] = useState('TransportLoading')
  const [soilGroup, setSoilGroup] = useState('I')
  // Кількість екскаваторів, які працюватим одночасно (для розрахунку машино/годин і машино/змін)
  const [machinesCount, setMachinesCount] = useState('1')
  // Тривалість робочої зміни в годинах (наприклад, 8)
  const [shiftLengthHours, setShiftLengthHours] = useState('8')

  const tabs = [
    { id: 'earthworks', label: 'Земляні роботи' },
    { id: 'concrete', label: 'Бетонні роботи' },
    { id: 'stone', label: 'Кам\'яні роботи' },
    { id: 'insulation', label: 'Теплоізоляційні роботи' },
  ]

  const tabContent = {
    earthworks: {
      title: 'Земляні роботи',
      description: 'Виконання земляних робіт включає розкопку, засипку та вирівнювання грунту.',
      items: ['Розкопка котловану', 'Вирівнювання площадки', 'Ущільнення грунту']
    },
    concrete: {
      title: 'Бетонні роботи',
      description: 'Укладення та обробка бетонних конструкцій для фундаментів та перекриттів.',
      items: ['Влаштування бетонної підготовки', 'Заливка фундаменту', 'Армування та загартування']
    },
    stone: {
      title: 'Кам\'яні роботи',
      description: 'Кладка цегли, облицювання та інші роботи з каменю.',
      items: ['Цегляна кладка стін', 'Облицю��ання фасаду', 'Укладення плитки']
    },
    insulation: {
      title: 'Теплоізоляційні роботи',
      description: 'Встановлення теплоізоляційних матеріалів для енергоефективності.',
      items: ['Укладення мінеральної вати', 'Монтаж пінополістиролу', 'Герметизація швів']
    }
  }

  const current = tabContent[activeTab as keyof typeof tabContent] ?? tabContent.earthworks
  // Розрахункові числові значення для площі низу ко��ловану
  const bw = parseFloat(buildingWidth) || 0
  const bl = parseFloat(buildingLength) || 0
  const fw = parseFloat(foundationWidth) || 0
  const setback = parseFloat(foundationSetback) || 0
  // Нова формула: (ширина будівлі + ширина фундаменту + відступ*2) * (довжина будівлі + ширина фундаменту + відступ*2)
  const pitWidth = bw + fw + 2 * setback
  const pitLength = bl + fw + 2 * setback
  const pitArea = pitWidth * pitLength
  // Глибина закладання фундаменту
  const h = parseFloat(foundationDepth) || 0
  // знайти об'ект грунту
  const soilObj = soils.find(s => s.soil_ukrainian === selectedSoil)
  // Вибір slope_modulus залежно від глибини: <=1.5 -> slope_modulus_1_5, <=3 -> slope_modulus_3, >3 -> slope_modulus_5
  const slopeModulus = (() => {
    if (!soilObj) return 0
    const v1 = parseFloat(soilObj.slope_modulus_1_5) || 0
    const v3 = parseFloat(soilObj.slope_modulus_3) || 0
    const v5 = parseFloat(soilObj.slope_modulus_5) || 0
    if (h <= 1.5) return v1
    if (h <= 3) return v3
    return v5
  })()
  // Розміри по верху котловану
  const topPitWidth = pitWidth + 2 * slopeModulus * h
  const topPitLength = pitLength + 2 * slopeModulus * h
  const topPitArea = topPitWidth * topPitLength
  // Розрахунок об'єм ґрунту: середня площа * h
  // volume = ((площа низу + площа верху) / 2) * h
  const volume = ((pitArea + topPitArea) / 2) * h
  // Розрахунок маси: використовуємо unit_weight з даних грунту (kg/m3) і середній коефіцієнт розпушення
  const unitWeight = soilObj ? parseFloat(soilObj.unit_weight) || 0 : 0
  const residualMin = soilObj ? parseFloat(soilObj.residual_loosening_min) || 0 : 0
  const residualMax = soilObj ? parseFloat(soilObj.residual_loosening_max) || 0 : 0
  const residualAvg = (residualMin + residualMax) / 2
  // Масса грунту з урахуванням розпушення: mass = volume * unitWeight * (1 + residualAvg)
  const massKg = volume * unitWeight * (1 + residualAvg)
  const massTons = massKg / 1000

  // --- Таблиця трудомісткостей (годин на 100 м3) згідно з наданими CSV даними ---
  const laborTable: Record<string, Record<string, Record<string, number>>> = {
    '0.25': {
      TransportLoading: { I: 4.5, II: 5.9, III: 7.8 },
      Stockpiling: { I: 3.8, II: 5, III: 6.7 }
    },
    '0.4': {
      TransportLoading: { I: 3.2, II: 4.1, III: 5.2, IV: 6 },
      Stockpiling: { I: 2.5, II: 3.3, III: 4.2, IV: 4.8 }
    },
    '0.5': {
      TransportLoading: { I: 2.8, II: 3.4, III: 4.2, IV: 5.4, V: 7.1, VI: 8.4 },
      Stockpiling: { I: 2.2, II: 2.7, III: 3.3, IV: 4.3, V: 5.7, VI: 6.6 }
    },
    '0.63-0.65': {
      TransportLoading: { I: 2.1, II: 2.6, III: 3.2, IV: 4.3, V: 5.2, VI: 6.4 },
      Stockpiling: { I: 1.8, II: 2.1, III: 2.8, IV: 3.7, V: 4.7, VI: 5.7 }
    },
    '1': {
      TransportLoading: { I: 1.9, II: 2.2, III: 2.8, IV: 3.7, V: 4.5, VI: 5.5 },
      Stockpiling: { I: 1.6, II: 1.9, III: 2.3, IV: 3.1, V: 3.9, VI: 4.7 }
    },
    '1.25': {
      TransportLoading: { I: 2.6, II: 3.0, III: 4.0, IV: 5.4, V: 6.4, VI: 7.0 },
      Stockpiling: { I: 1.98, II: 2.2, III: 3.2, IV: 4.2, V: 5.0, VI: 5.4 }
    },
    '1.6': {
      TransportLoading: { I: 1.9, II: 2.2, III: 2.8, IV: 4.0, V: 5.0, VI: 5.6 },
      Stockpiling: { I: 1.46, II: 1.74, III: 2.2, IV: 3.0, V: 3.8, VI: 4.4 }
    }
  }

  // --- Таблиця тарифів за машино-годину (UAH/год) ---
  const priceTable: Record<string, number> = {
    '0.1-0.4': 800,
    '0.4-0.6': 950,
    '0.6-0.8': 1100,
    '0.8-1.0': 1400,
    '1.0-1.2': 1600,
    '1.2-1.6': 2000
  }

  // Функція для знаходження ключа у таблиці тарифів по об'єм ковша (див. findLaborKey)
  function findPriceKey(bucketStr: string) {
    const val = parseFloat(bucketStr)
    if (isNaN(val)) return null
    // спробуємо точне співпадіння
    if (priceTable[bucketStr]) return bucketStr
    // перевіримо діапазони
    for (const key of Object.keys(priceTable)) {
      if (key.includes('-')) {
        const [a, b] = key.split('-').map(s => parseFloat(s))
        if (!isNaN(a) && !isNaN(b) && val >= a && val <= b) return key
      } else {
        const kNum = parseFloat(key)
        if (!isNaN(kNum) && Math.abs(kNum - val) < 1e-6) return key
      }
    }
    // знайдемо найближчий за центром інтервалу
    let best: string | null = null
    let bestDiff = Infinity
    for (const key of Object.keys(priceTable)) {
      let centre = parseFloat(key)
      if (key.includes('-')) {
        const [a, b] = key.split('-').map(s => parseFloat(s))
        centre = (a + b) / 2
      }
      if (!isNaN(centre)) {
        const d = Math.abs(centre - val)
        if (d < bestDiff) { bestDiff = d; best = key }
      }
    }
    return best
  }

  // Функція для знаходження відповідного ключа в laborTable по об'єм ковша (враховує діапазони, напр. '0.63-0.65')
  function findLaborKey(bucketStr: string) {
    const val = parseFloat(bucketStr)
    if (isNaN(val)) return null
    // спробуємо точне співпадіння
    if (laborTable[bucketStr]) return bucketStr
    // перевіримо діапазони
    for (const key of Object.keys(laborTable)) {
      if (key.includes('-')) {
        const [a, b] = key.split('-').map(s => parseFloat(s))
        if (!isNaN(a) && !isNaN(b) && val >= a && val <= b) return key
      } else {
        const kNum = parseFloat(key)
        if (!isNaN(kNum) && Math.abs(kNum - val) < 1e-6) return key
      }
    }
    // якщо нічого не знайдено — знайдемо найближчий за числом ключ (по середині інтервалів)
    let best: string | null = null
    let bestDiff = Infinity
    for (const key of Object.keys(laborTable)) {
      let centre = parseFloat(key)
      if (key.includes('-')) {
        const [a, b] = key.split('-').map(s => parseFloat(s))
        centre = (a + b) / 2
      }
      if (!isNaN(centre)) {
        const d = Math.abs(centre - val)
        if (d < bestDiff) { bestDiff = d; best = key }
      }
    }
    return best
  }

  // Отримуємо вибраний об'єм ковша як рядок
  const selectedBucketStr = (() => {
    const ex = excavators.find(x => x.Model === selectedExcavator)
    if (!ex) return ''
    const caps = ex.BucketCapacity_m3 || []
    const idx = Math.min(selectedExcavatorVariant, Math.max(0, caps.length - 1))
    return caps[idx] || ''
  })()

  // Знаходимо ключ laborTable для обраного ковша
  const laborKey = findLaborKey(selectedBucketStr)
  const hoursPer100 = laborKey && laborTable[laborKey] && laborTable[laborKey][workMethod] && laborTable[laborKey][workMethod][soilGroup]
    ? laborTable[laborKey][workMethod][soilGroup]
    : null

  // Розрахунок трудомісткості (години)
  const laborHours = hoursPer100 ? (volume / 100) * hoursPer100 : null

  // Розрахунок машино-годин і машино-змін
  const machinesNum = Math.max(1, parseFloat(machinesCount) || 1)
  const shiftLen = Math.max(1, parseFloat(shiftLengthHours) || 8)
  // Загальні машино-години = laborHours (якщо laborHours є)
  const machineHoursTotal = laborHours !== null ? laborHours : null
  // Розподілені машино-години на одну машину
  const machineHoursPerMachine = machineHoursTotal !== null ? (machineHoursTotal / machinesNum) : null
  // Змін на одну машину (можуть бути дробові)
  const shiftsPerMachine = machineHoursPerMachine !== null ? (machineHoursPerMachine / shiftLen) : null
  // Цілі зміни на одну машину (округлення вгору)
  const shiftsPerMachineRounded = shiftsPerMachine !== null ? Math.ceil(shiftsPerMachine) : null
  // Загальна кількість змін всіма машинами
  const totalShiftsAllMachines = machineHoursTotal !== null ? (machineHoursTotal / shiftLen) : null

  // Знаходимо тариф для обраного ковша
  const priceKey = findPriceKey(selectedBucketStr)
  const pricePerHour = priceKey ? priceTable[priceKey] : null
  // Розрахунки вартості
  const totalCostUAH = (pricePerHour !== null && machineHoursTotal !== null) ? (machineHoursTotal * pricePerHour) : null
  const costPerMachineUAH = (pricePerHour !== null && machineHoursPerMachine !== null) ? (machineHoursPerMachine * pricePerHour) : null
  const costPerShiftPerMachineUAH = (pricePerHour !== null) ? (pricePerHour * shiftLen) : null
  const totalCostPerShiftAllMachines = (pricePerHour !== null && totalShiftsAllMachines !== null) ? (totalShiftsAllMachines * pricePerHour) : null

  // --- Функції для управління вікнами ---
  const addWindow = () => {
    const newId = Date.now().toString()
    setWindows([...windows, { id: newId, width: '', height: '', quantity: '' }])
  }

  const removeWindow = (id: string) => {
    setWindows(windows.filter(w => w.id !== id))
  }

  const updateWindow = (id: string, field: 'width' | 'height' | 'quantity', value: string) => {
    setWindows(windows.map(w =>
      w.id === id ? { ...w, [field]: value } : w
    ))
  }

  // Розрахунок площ вікон
  const windowsData = windows.map(w => {
    const width = parseFloat(w.width) || 0
    const height = parseFloat(w.height) || 0
    const quantity = parseInt(w.quantity) || 0
    const areaPerWindow = width * height
    const totalArea = areaPerWindow * quantity
    return { width, height, quantity, areaPerWindow, totalArea }
  })

  const totalWindowsArea = windowsData.reduce((sum, w) => sum + w.totalArea, 0)

  // --- Функції для управління дверима ---
  const addDoor = () => {
    const newId = Date.now().toString()
    setDoors([...doors, { id: newId, width: '', height: '', quantity: '' }])
  }

  const removeDoor = (id: string) => {
    setDoors(doors.filter(d => d.id !== id))
  }

  const updateDoor = (id: string, field: 'width' | 'height' | 'quantity', value: string) => {
    setDoors(doors.map(d =>
      d.id === id ? { ...d, [field]: value } : d
    ))
  }

  // Розрахунок площ дверей
  const doorsData = doors.map(d => {
    const width = parseFloat(d.width) || 0
    const height = parseFloat(d.height) || 0
    const quantity = parseInt(d.quantity) || 0
    const areaPerDoor = width * height
    const totalArea = areaPerDoor * quantity
    return { width, height, quantity, areaPerDoor, totalArea }
  })

  const totalDoorsArea = doorsData.reduce((sum, d) => sum + d.totalArea, 0)

  // --- Функції для управління плитами перекриття ---
  const slabsCatalog = [
    { id: '1', model: 'ПТ 7,5-15', dimensions: '7500×1500', mass: 2.8 },
    { id: '2', model: 'ПТ 7,5-12', dimensions: '7500×1200', mass: 2.3 },
    { id: '3', model: 'ПТ 7,5-09', dimensions: '7500×900', mass: 1.7 },
    { id: '4', model: 'ПТ 7,2-15', dimensions: '7200×1500', mass: 2.7 },
    { id: '5', model: 'ПТ 7,2-12', dimensions: '7200×1200', mass: 2.2 },
    { id: '6', model: 'ПТ 7,2-09', dimensions: '7200×900', mass: 1.6 },
    { id: '7', model: 'ПТ 6,6-15', dimensions: '6600×1500', mass: 2.5 },
    { id: '8', model: 'ПТ 6,6-12', dimensions: '6600×1200', mass: 2.0 },
    { id: '9', model: 'ПТ 6,6-09', dimensions: '6600×900', mass: 1.5 },
    { id: '10', model: 'ПТ 6,3-15', dimensions: '6300×1500', mass: 2.4 },
    { id: '11', model: 'ПТ 6,3-12', dimensions: '6300×1200', mass: 1.9 },
    { id: '12', model: 'ПТ 6,3-09', dimensions: '6300×900', mass: 1.4 },
    { id: '13', model: 'ПТ 6,0-15', dimensions: '6000×1500', mass: 2.4 },
    { id: '14', model: 'ПТ 6,0-12', dimensions: '6000×1200', mass: 1.8 },
    { id: '15', model: 'ПТ 6,0-09', dimensions: '6000×900', mass: 1.4 },
    { id: '16', model: 'ПТ 5,7-15', dimensions: '5700×1500', mass: 2.1 },
    { id: '17', model: 'ПТ 5,7-12', dimensions: '5700×1200', mass: 1.7 },
    { id: '18', model: 'ПТ 5,7-09', dimensions: '5700×900', mass: 1.3 },
    { id: '19', model: 'ПТ 5,4-15', dimensions: '5400×1500', mass: 2.0 },
    { id: '20', model: 'ПТ 5,4-12', dimensions: '5400×1200', mass: 1.6 },
    { id: '21', model: 'ПТ 5,4-09', dimensions: '5400×900', mass: 1.2 },
    { id: '22', model: 'ПТ 5,1-15', dimensions: '5100×1500', mass: 1.9 },
    { id: '23', model: 'ПТ 5,1-12', dimensions: '5100×1200', mass: 1.5 },
    { id: '24', model: 'ПТ 5,1-09', dimensions: '5100×900', mass: 1.2 },
    { id: '25', model: 'ПТ 4,8-15', dimensions: '4800×1500', mass: 1.8 },
    { id: '26', model: 'ПТ 4,8-12', dimensions: '4800×1200', mass: 1.4 },
    { id: '27', model: 'ПТ 4,8-09', dimensions: '4800×900', mass: 1.1 },
    { id: '28', model: 'ПТ 4,5-15', dimensions: '4500×1500', mass: 1.7 },
    { id: '29', model: 'ПТ 4,5-12', dimensions: '4500×1200', mass: 1.3 },
    { id: '30', model: 'ПТ 4,5-09', dimensions: '4500×900', mass: 1.0 },
    { id: '31', model: 'ПТ 3,6-15', dimensions: '3600×1500', mass: 1.3 },
    { id: '32', model: 'ПТ 3,6-12', dimensions: '3600×1200', mass: 1.1 },
    { id: '33', model: 'ПТ 3,6-09', dimensions: '3600×900', mass: 0.8 },
    { id: '34', model: 'ПТ 3,0-15', dimensions: '3000×1500', mass: 1.2 },
    { id: '35', model: 'ПТ 3,0-12', dimensions: '3000×1200', mass: 0.9 },
    { id: '36', model: 'ПТ 3,0-09', dimensions: '3000×900', mass: 0.7 }
  ]

  const addSlab = () => {
    const newId = Date.now().toString()
    setSlabs([...slabs, { id: newId, slabType: slabsCatalog[0].id, quantityPerFloor: '' }])
  }

  const removeSlab = (id: string) => {
    setSlabs(slabs.filter(s => s.id !== id))
  }

  const updateSlab = (id: string, field: 'slabType' | 'quantityPerFloor', value: string) => {
    setSlabs(slabs.map(s =>
      s.id === id ? { ...s, [field]: value } : s
    ))
  }

  // Розрахунок для плит перекриття
  const slabsData = slabs.map(selectedSlab => {
    const slabCatalogItem = slabsCatalog.find(s => s.id === selectedSlab.slabType)
    const quantityPerFloor = parseInt(selectedSlab.quantityPerFloor) || 0
    const storiesNum = parseInt(storiesCount) || 0
    const massPerSlab = slabCatalogItem ? slabCatalogItem.mass : 0
    const totalMassPerFloor = massPerSlab * quantityPerFloor
    const totalMassAllFloors = totalMassPerFloor * storiesNum
    const totalQuantityAllFloors = quantityPerFloor * storiesNum
    return {
      slabCatalogItem,
      quantityPerFloor,
      storiesNum,
      massPerSlab,
      totalMassPerFloor,
      totalMassAllFloors,
      totalQuantityAllFloors
    }
  })

  // Розрахунок загальної кількості та маси всіх плит
  const totalSlabsQuantity = slabsData.reduce((sum, s) => sum + s.totalQuantityAllFloors, 0)
  const totalSlabsMass = slabsData.reduce((sum, s) => sum + s.totalMassAllFloors, 0)

  // --- Перемички (ПБ, ГОСТ 948-84) ---
  const lintelsCatalog = [
    { model: 'ПБ 10-1', length: 1030, mass: 0.025 },
    { model: 'ПБ 13-1', length: 1290, mass: 0.031 },
    { model: 'ПБ 16-1', length: 1550, mass: 0.038 },
    { model: 'ПБ 19-1', length: 1810, mass: 0.044 },
    { model: 'ПБ 22-1', length: 2090, mass: 0.051 },
    { model: 'ПБ 25-1', length: 2390, mass: 0.058 },
    { model: 'ПБ 28-1', length: 2820, mass: 0.068 },
    { model: 'ПБ 30-1', length: 3020, mass: 0.073 }
  ]

  // Розрахунок перемичок на основі вікон
  const lintelsData = windows.map(window => {
    const windowWidth = parseFloat(window.width) || 0
    const windowQuantity = parseInt(window.quantity) || 0
    const requiredLength = windowWidth * 1000 + 300 // переводимо м в мм та додаємо 300мм

    // Знаходимо найменшу перемичку з довжиною >= потрібній
    const selectedLintel = lintelsCatalog.find(l => l.length >= requiredLength)

    const lintelQuantity = windowQuantity // одна перемичка на вікно (кількість вже загальна, не множимо на поверхи)
    const lintelMass = selectedLintel ? selectedLintel.mass : 0
    const totalLintelMass = lintelMass * lintelQuantity

    return {
      windowId: window.id,
      windowWidth,
      windowQuantity,
      requiredLength,
      selectedLintel,
      lintelQuantity,
      lintelMass,
      totalLintelMass
    }
  })

  // Загальна кількість та маса всіх перемичок
  const totalLintelsQuantity = lintelsData.reduce((sum, l) => sum + l.lintelQuantity, 0)
  const totalLintelsMass = lintelsData.reduce((sum, l) => sum + l.totalLintelMass, 0)

  // --- Функції для управління кладкою ---
  const addBrickwork = () => {
    const newId = Date.now().toString()
    setBrickworks([...brickworks, { id: newId, width: '', wallLength: '', openings: [] }])
  }

  const removeBrickwork = (id: string) => {
    setBrickworks(brickworks.filter(b => b.id !== id))
  }

  const updateBrickwork = (id: string, field: 'width' | 'wallLength', value: string) => {
    setBrickworks(brickworks.map(b =>
      b.id === id ? { ...b, [field]: value } : b
    ))
  }

  // Функции для управління прорізами в кладці
  const updateOpeningInBrickwork = (brickworkId: string, openingId: string, count: string) => {
    setBrickworks(brickworks.map(b =>
      b.id === brickworkId
        ? { ...b, openings: b.openings.map(o => o.id === openingId ? { ...o, count } : o) }
        : b
    ))
  }

  // --- Кладка цегли ---
  // Специфікація ширини кладки та витрати матеріалів на 1 м³
  const brickworkSpecification = [
    { id: '1', width: 250, label: '1к (250 мм)', singleBricks: 0.400, mortar: 0.221 },
    { id: '2', width: 380, label: '1,5к (380 мм)', singleBricks: 0.395, mortar: 0.234 },
    { id: '3', width: 510, label: '2к (510 мм)', singleBricks: 0.394, mortar: 0.24 },
    { id: '4', width: 640, label: '2,5к (640 мм)', singleBricks: 0.392, mortar: 0.245 }
  ]

  // Розрахунок обʼєму кладки та витрат матеріалів
  const totalBuildingHeight = (parseFloat(storyHeight) || 0) * (parseInt(storiesCount) || 0)

  const brickworksData = brickworks.map(brickwork => {
    const wallLengthNum = parseFloat(brickwork.wallLength) || 0
    const brickworkWidthNum = parseFloat(brickwork.width) || 0

    // Брутто об'єм кладки
    const brickworkVolumeBrutto = wallLengthNum * (brickworkWidthNum / 1000) * totalBuildingHeight

    // Розрахунок об'єму прорізів
    let totalOpeningsVolume = 0

    brickwork.openings.forEach(opening => {
      const count = parseInt(opening.count) || 0
      if (count <= 0) return

      if (opening.type === 'window') {
        const windowIndex = opening.windowOrDoorIndex !== undefined ? opening.windowOrDoorIndex : 0
        if (windowIndex >= 0 && windowIndex < windows.length) {
          const window = windows[windowIndex]
          const openingHeight = parseFloat(window.height) || 0
          const openingWidth = parseFloat(window.width) || 0
          totalOpeningsVolume += openingWidth * openingHeight * (brickworkWidthNum / 1000) * count
        }
      } else if (opening.type === 'door') {
        const doorIndex = opening.windowOrDoorIndex !== undefined ? opening.windowOrDoorIndex : 0
        if (doorIndex >= 0 && doorIndex < doors.length) {
          const door = doors[doorIndex]
          const openingHeight = parseFloat(door.height) || 0
          const openingWidth = parseFloat(door.width) || 0
          totalOpeningsVolume += openingWidth * openingHeight * (brickworkWidthNum / 1000) * count
        }
      }
    })

    // Нетто об'єм
    const brickworkVolumeNetto = Math.max(0, brickworkVolumeBrutto - totalOpeningsVolume)

    const selectedBrickworkSpec = brickworkSpecification.find(b => b.width.toString() === brickwork.width)
    const singBricksQuantity = brickworkVolumeNetto * (selectedBrickworkSpec?.singleBricks || 0)
    const mortarVolume = brickworkVolumeNetto * (selectedBrickworkSpec?.mortar || 0)

    return {
      id: brickwork.id,
      width: brickworkWidthNum,
      wallLength: wallLengthNum,
      brickworkVolumeBrutto,
      totalOpeningsVolume,
      brickworkVolumeNetto,
      selectedBrickworkSpec,
      singBricksQuantity,
      mortarVolume,
      openings: brickwork.openings
    }
  })

  // Загальні витрати матеріалів для всієї кладки
  const totalBricksQuantity = brickworksData.reduce((sum, b) => sum + b.singBricksQuantity, 0)
  const totalMortarVolume = brickworksData.reduce((sum, b) => sum + b.mortarVolume, 0)

  return (
    <div className="app-container">
      <h1>Будівельні роботи</h1>

      <div className="tabs-container">
        <div className="tabs-header">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="tab-content">
          <>
            <div className="tab-header">
              <h2>{current.title}</h2>
              <p className="description">{current.description}</p>
            </div>
            {activeTab === 'earthworks' && (
              <div className="input-fields">
                <div className="input-group">
                  <label htmlFor="soilType">Тип ґрунту:</label>
                  <select id="soilType" value={selectedSoil} onChange={(e) => setSelectedSoil(e.target.value)}>
                    {soils.map((s) => (
                      <option key={s.soil_ukrainian} value={s.soil_ukrainian}>{s.soil_ukrainian}</option>
                    ))}
                  </select>
                </div>
                {/* Вибір механізації - переміщено сюди */}
                <div className="input-group">
                  <label htmlFor="excavator">Модель екскаватора:</label>
                  <select id="excavator" value={selectedExcavator} onChange={(e) => { setSelectedExcavator(e.target.value); setSelectedExcavatorVariant(0); }}>
                    {excavators.map((ex) => (
                      <option key={ex.Model} value={ex.Model}>{ex.Model}</option>
                    ))}
                  </select>
                </div>
                <div className="input-group">
                  <label htmlFor="bucketCapacity">Вантажність ковша (м³):</label>
                  {(() => {
                    const ex = excavators.find(x => x.Model === selectedExcavator)
                    const caps = ex ? ex.BucketCapacity_m3 : []
                    return (
                      <select id="bucketCapacity" value={selectedExcavatorVariant} onChange={(e) => setSelectedExcavatorVariant(parseInt(e.target.value, 10))}>
                        {caps.map((c, idx) => (
                          <option key={idx} value={idx}>{c} м³</option>
                        ))}
                      </select>
                    )
                  })()}
                </div>
                {/* Вивантаження / метод роботи */}
                <div className="input-group">
                  <label htmlFor="workMethod">Вивантаження:</label>
                  <select id="workMethod" value={workMethod} onChange={(e) => setWorkMethod(e.target.value)}>
                    <option value="TransportLoading">Вивантаження в транспорт (TransportLoading)</option>
                    <option value="Stockpiling">Насип/ощаблення (Stockpiling)</option>
                  </select>
                </div>
                <div className="input-group">
                  <label htmlFor="soilGroup">Група грунту (для норми часу):</label>
                  <select id="soilGroup" value={soilGroup} onChange={(e) => setSoilGroup(e.target.value)}>
                    <option value="I">I</option>
                    <option value="II">II</option>
                    <option value="III">III</option>
                    <option value="IV">IV</option>
                    <option value="V">V</option>
                    <option value="VI">VI</option>
                  </select>
                </div>
                {/* Параметри для розрахунку машино-годин/змін */}
                <div className="input-group">
                  <label htmlFor="machinesCount">Кількість машин (шт):</label>
                  <input id="machinesCount" type="number" min="1" step="1" value={machinesCount} onChange={(e) => setMachinesCount(e.target.value)} />
                </div>
                <div className="input-group">
                  <label htmlFor="shiftLength">Тривалість зміни (год):</label>
                  <input id="shiftLength" type="number" min="1" step="0.5" value={shiftLengthHours} onChange={(e) => setShiftLengthHours(e.target.value)} />
                </div>
                <div className="input-group">
                  <label htmlFor="width">Ширина будівлі (м):</label>
                  <input
                    id="width"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="Введіть ширину"
                    value={buildingWidth}
                    onChange={(e) => setBuildingWidth(e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="length">Довжина будівлі (м):</label>
                  <input
                    id="length"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="Введіть довжину"
                    value={buildingLength}
                    onChange={(e) => setBuildingLength(e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="foundationWidth">Ширина фундаменту (м):</label>
                  <input
                    id="foundationWidth"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="Введіть ширину фундаменту"
                    value={foundationWidth}
                    onChange={(e) => setFoundationWidth(e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="foundationSetback">Відступ від краю фундаменту до краю котловану (м):</label>
                  <input
                    id="foundationSetback"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="Введіть відступ"
                    value={foundationSetback}
                    onChange={(e) => setFoundationSetback(e.target.value)}
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="foundationDepth">Глибина закладання фундаменту (м):</label>
                  <input
                    id="foundationDepth"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="Введіть глибину"
                    value={foundationDepth}
                    onChange={(e) => setFoundationDepth(e.target.value)}
                  />
                </div>
                {buildingWidth && buildingLength && (
                  <div className="calculation-result">
                    <strong>��лоща будівлі: {(parseFloat(buildingWidth) * parseFloat(buildingLength)).toFixed(2)} м²</strong>
                    {(foundationWidth || foundationSetback) && (
                      <div style={{marginTop: '0.5rem', fontWeight: 500}}>
                        {foundationWidth && <div>Ширина фундаменту: {parseFloat(foundationWidth).toFixed(2)} м</div>}
                        {foundationSetback && <div>Відступ до краю котловану: {parseFloat(foundationSetback).toFixed(2)} м</div>}
                        {foundationDepth && <div>Глибина закладання фундаменту: {parseFloat(foundationDepth).toFixed(2)} м</div>}
                      </div>
                    )}
                    {/* Показати властивості обраного грунту */}
                    {selectedSoil && (
                      (() => {
                        const soil = soils.find(s => s.soil_ukrainian === selectedSoil)
                        if (!soil) return null
                        return (
                          <div className="mechanization" style={{marginTop: '0.75rem', textAlign: 'left'}}>
                            <div><strong>Тип ґрунту:</strong> {soil.soil_ukrainian}</div>
                            <div>Excavator work type: {soil.excavator_work_type}</div>
                            <div>Bulldozer work type: {soil.bulldozer_work_type}</div>
                            <div>Slope modulus (1:1.5): {soil.slope_modulus_1_5}</div>
                            <div>Slope modulus (1:3): {soil.slope_modulus_3}</div>
                            <div>Slope modulus (1:5): {soil.slope_modulus_5}</div>
                            <div>Unit weight: {soil.unit_weight} kg/m³</div>
                            <div>Residual loosening: {soil.residual_loosening_min} – {soil.residual_loosening_max}</div>
                            <div style={{marginTop: '0.5rem'}}>Ширина низу котловану: <strong>{pitWidth.toFixed(2)} м</strong></div>
                            <div>Довжина низу котловану: <strong>{pitLength.toFixed(2)} м</strong></div>
                            <div style={{marginTop: '0.5rem', fontWeight: 600}}>Площа низу котловану: {pitArea.toFixed(2)} м²</div>
                            {/* Розрахунок по верху котловану */}
                            <div style={{marginTop: '0.5rem'}}>Slope modulus (обраний): {slopeModulus}</div>
                            <div>Площа по верху котловану: <strong>{topPitArea.toFixed(2)} м²</strong></div>
                            <div>Ширина по верху котловану: <strong>{topPitWidth.toFixed(2)} м</strong></div>
                            <div>Довжина по верху котловану: <strong>{topPitLength.toFixed(2)} м</strong></div>
                            {/* Об'єм та маса ґрунту */}
                            <div style={{marginTop: '0.5rem'}}>Об'єм грунту (середній): <strong>{volume.toFixed(3)} м³</strong></div>
                            <div>Середній коефіцієнт розпушення: <strong>{residualAvg.toFixed(3)}</strong></div>
                            <div>Маса грунту: <strong>{massKg.toFixed(2)} кг</strong> ({massTons.toFixed(3)} т)</div>
                            {/* Трудомісткість за таблицею */}
                            {hoursPer100 !== null ? (
                              <div style={{marginTop: '0.5rem', fontWeight: 600}}>
                                <div>Норма часу: {hoursPer100} год / 100 м³</div>
                                <div>Трудомісткість: <strong>{laborHours!.toFixed(2)} год</strong></div>
                                {/* Машино-години і машино-зміни */}
                                {machineHoursTotal !== null && (
                                  <div style={{marginTop: '0.5rem', fontWeight: 500}}>
                                    <div>Машино-годин (загалом): <strong>{machineHoursTotal.toFixed(2)} год</strong></div>
                                    <div>Машино-годин на одну машину: <strong>{machineHoursPerMachine!.toFixed(2)} год</strong> (при {machinesNum} машинах)</div>
                                    <div>Змін на одну машину (теоретично): <strong>{shiftsPerMachine!.toFixed(2)}</strong> (по {shiftLen} год/зм)</div>
                                    <div>Змін на одну машину (округлено вгору): <strong>{shiftsPerMachineRounded}</strong></div>
                                    <div>Загальна кількість змін всіма машинами: <strong>{totalShiftsAllMachines!.toFixed(2)}</strong></div>
                                    {/* Вартість механізації */}
                                    {pricePerHour !== null ? (
                                      <div style={{marginTop: '0.5rem'}}>
                                        <div>Тариф: <strong>{pricePerHour} UAH/год</strong> (за ковш {priceKey})</div>
                                        <div>Загальна вартість: <strong>{totalCostUAH!.toFixed(2)} UAH</strong></div>
                                        <div>Вартість на одну машину: <strong>{costPerMachineUAH!.toFixed(2)} UAH</strong></div>
                                        <div>Вартість однієї зміни на машину: <strong>{costPerShiftPerMachineUAH!.toFixed(2)} UAH</strong></div>
                                        <div>Загальна вартість за всі зміни (усі машини): <strong>{totalCostPerShiftAllMachines!.toFixed(2)} UAH</strong></div>
                                      </div>
                                    ) : (
                                      <div style={{marginTop: '0.5rem', color:'#ffd700'}}>Немає тарифу для обраного ковша</div>
                                    )}
                                  </div>
                                )}
                              </div>
                            ) : (
                              <div style={{marginTop: '0.5rem', color:'#ffd700'}}>Немає даних для вибраного ковша/методу/групи</div>
                            )}
                          </div>
                           )
                          })()
                        )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'concrete' && (
              <ConcreteTab
                buildingLength={buildingLength}
                setBuildingLength={setBuildingLength}
                foundationDepth={foundationDepth}
                setFoundationDepth={setFoundationDepth}
                foundationAboveGround={foundationAboveGround}
                setFoundationAboveGround={setFoundationAboveGround}
                foundationWidth={foundationWidth}
                foundationSetback={foundationSetback}
                earthworksLaborHours={laborHours}
              />
            )}

            {activeTab === 'stone' && (
              <div className="input-fields">
                {/* поля для висоти та кількості поверхів */}
                <div className="input-group">
                  <label htmlFor="storyHeight">Висота поверху (м):</label>
                  <input id="storyHeight" type="number" min="0" step="any" placeholder="Введіть висоту поверху" value={storyHeight} onChange={(e) => setStoryHeight(e.target.value)} />
                </div>
                <div className="input-group">
                  <label htmlFor="storiesCount">Кількість поверхів:</label>
                  <input id="storiesCount" type="number" min="0" step="1" placeholder="Введіть кількість поверхів" value={storiesCount} onChange={(e) => setStoriesCount(e.target.value)} />
                </div>
                {storyHeight && storiesCount && (
                  <div className="calculation-result">
                    <strong>Загальна висота будівлі: {(parseFloat(storyHeight) * parseFloat(storiesCount)).toFixed(2)} м</strong>
                  </div>
                )}

                {/* вікна */}
                <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '4px', backgroundColor: '#f9f9f9' }}>
                  <h3 style={{ marginTop: 0, color: '#000000' }}>Специфікація вікон</h3>
                  {windows.length > 0 && (
                    <div style={{ marginBottom: '1.5rem' }}>
                      {windows.map((window, index) => {
                        const windowData = windowsData[index]
                        return (
                          <div key={window.id} style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '4px', backgroundColor: '#fff' }}>
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                              <div style={{ flex: 1, minWidth: '150px' }}>
                                <label htmlFor={`window-width-${window.id}`} style={{ color: '#000000' }}>Ширина вікна (м):</label>
                                <input id={`window-width-${window.id}`} type="number" min="0" step="any" placeholder="Ширина" value={window.width} onChange={(e) => updateWindow(window.id, 'width', e.target.value)} style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }} />
                              </div>
                              <div style={{ flex: 1, minWidth: '150px' }}>
                                <label htmlFor={`window-height-${window.id}`} style={{ color: '#000000' }}>Висота вікна (м):</label>
                                <input id={`window-height-${window.id}`} type="number" min="0" step="any" placeholder="Висота" value={window.height} onChange={(e) => updateWindow(window.id, 'height', e.target.value)} style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }} />
                              </div>
                              <div style={{ flex: 1, minWidth: '150px' }}>
                                <label htmlFor={`window-quantity-${window.id}`} style={{ color: '#000000' }}>Кількість (шт):</label>
                                <input id={`window-quantity-${window.id}`} type="number" min="0" step="1" placeholder="Кількість" value={window.quantity} onChange={(e) => updateWindow(window.id, 'quantity', e.target.value)} style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }} />
                              </div>
                              <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                                <button onClick={() => removeWindow(window.id)} style={{ padding: '0.5rem 1rem', backgroundColor: '#ff6b6b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem' }}>Видалити</button>
                              </div>
                            </div>
                            {(window.width || window.height || window.quantity) && (
                              <div style={{ marginTop: '0.75rem', padding: '0.75rem', backgroundColor: '#e7f5ff', borderRadius: '4px', fontSize: '0.95rem', color: '#000000' }}>
                                <div>Площа одного вікна: <strong>{windowData.areaPerWindow.toFixed(3)} м²</strong></div>
                                {window.quantity && parseInt(window.quantity) > 0 && (
                                  <div>Загальна площа ({parseInt(window.quantity)} вікна): <strong>{windowData.totalArea.toFixed(3)} м²</strong></div>
                                )}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                  <button onClick={addWindow} style={{ padding: '0.75rem 1.5rem', backgroundColor: '#4CAF50', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', fontWeight: 500 }}>+ Додати тип вікна</button>
                  {windows.length > 0 && totalWindowsArea > 0 && (
                    <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: '#fff3cd', border: '2px solid #ffc107', borderRadius: '4px', color: '#000000' }}>
                      <strong style={{ fontSize: '1.1rem' }}>Загальна площа всіх вікон: {totalWindowsArea.toFixed(3)} м²</strong>
                    </div>
                  )}
                </div>

                {/* двері */}
                <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '4px', backgroundColor: '#f9f9f9' }}>
                  <h3 style={{ marginTop: 0, color: '#000000' }}>Специфікація дверей</h3>
                  {doors.length > 0 && (
                    <div style={{ marginBottom: '1.5rem' }}>
                      {doors.map((door, index) => {
                        const doorData = doorsData[index]
                        return (
                          <div key={door.id} style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '4px', backgroundColor: '#fff' }}>
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                              <div style={{ flex: 1, minWidth: '150px' }}>
                                <label htmlFor={`door-width-${door.id}`} style={{ color: '#000000' }}>Ширина двері (м):</label>
                                <input id={`door-width-${door.id}`} type="number" min="0" step="any" placeholder="Ширина" value={door.width} onChange={(e) => updateDoor(door.id, 'width', e.target.value)} style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }} />
                              </div>
                              <div style={{ flex: 1, minWidth: '150px' }}>
                                <label htmlFor={`door-height-${door.id}`} style={{ color: '#000000' }}>Висота двері (м):</label>
                                <input id={`door-height-${door.id}`} type="number" min="0" step="any" placeholder="Висота" value={door.height} onChange={(e) => updateDoor(door.id, 'height', e.target.value)} style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }} />
                              </div>
                              <div style={{ flex: 1, minWidth: '150px' }}>
                                <label htmlFor={`door-quantity-${door.id}`} style={{ color: '#000000' }}>Кількість (шт):</label>
                                <input id={`door-quantity-${door.id}`} type="number" min="0" step="1" placeholder="Кількість" value={door.quantity} onChange={(e) => updateDoor(door.id, 'quantity', e.target.value)} style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }} />
                              </div>
                              <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                                <button onClick={() => removeDoor(door.id)} style={{ padding: '0.5rem 1rem', backgroundColor: '#ff6b6b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem' }}>Видалити</button>
                              </div>
                            </div>
                            {(door.width || door.height || door.quantity) && (
                              <div style={{ marginTop: '0.75rem', padding: '0.75rem', backgroundColor: '#e7f5ff', borderRadius: '4px', fontSize: '0.95rem', color: '#000000' }}>
                                <div>Площа однієї двері: <strong>{doorData.areaPerDoor.toFixed(3)} м²</strong></div>
                                {door.quantity && parseInt(door.quantity) > 0 && (
                                  <div>Загальна площа ({parseInt(door.quantity)} двері): <strong>{doorData.totalArea.toFixed(3)} м²</strong></div>
                                )}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                  <button onClick={addDoor} style={{ padding: '0.75rem 1.5rem', backgroundColor: '#4CAF50', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', fontWeight: 500 }}>+ Додати тип двері</button>
                  {doors.length > 0 && totalDoorsArea > 0 && (
                    <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: '#fff3cd', border: '2px solid #ffc107', borderRadius: '4px', color: '#000000' }}>
                      <strong style={{ fontSize: '1.1rem' }}>Загальна площа всіх дверей: {totalDoorsArea.toFixed(3)} м²</strong>
                    </div>
                  )}
                </div>

                {/* плити перекриття */}
                <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '4px', backgroundColor: '#f9f9f9' }}>
                  <h3 style={{ marginTop: 0, color: '#000000' }}>Вибір плит перекриття</h3>
                  {slabs.length > 0 && (
                    <div style={{ marginBottom: '1.5rem' }}>
                      {slabs.map((slab, index) => {
                        const slabData = slabsData[index]
                        const slabCatalogItem = slabData.slabCatalogItem
                        return (
                          <div key={slab.id} style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '4px', backgroundColor: '#fff' }}>
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
                              <div style={{ flex: 1, minWidth: '200px' }}>
                                <label htmlFor={`slab-type-${slab.id}`} style={{ color: '#000000' }}>Тип плити перекриття:</label>
                                <select id={`slab-type-${slab.id}`} value={slab.slabType} onChange={(e) => updateSlab(slab.id, 'slabType', e.target.value)} style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}>
                                  {slabsCatalog.map(slabItem => (
                                    <option key={slabItem.id} value={slabItem.id}>{slabItem.model} ({slabItem.dimensions}) - {slabItem.mass} т</option>
                                  ))}
                                </select>
                              </div>
                              <div style={{ flex: 1, minWidth: '150px' }}>
                                <label htmlFor={`slab-quantity-${slab.id}`} style={{ color: '#000000' }}>Кількість на 1 поверх:</label>
                                <input id={`slab-quantity-${slab.id}`} type="number" min="0" step="1" placeholder="Кількість" value={slab.quantityPerFloor} onChange={(e) => updateSlab(slab.id, 'quantityPerFloor', e.target.value)} style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }} />
                              </div>
                              <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                                <button onClick={() => removeSlab(slab.id)} style={{ padding: '0.5rem 1rem', backgroundColor: '#ff6b6b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem' }}>Видалити</button>
                              </div>
                            </div>
                            {slabCatalogItem && slab.quantityPerFloor && (
                              <div style={{ marginTop: '0.75rem', padding: '0.75rem', backgroundColor: '#e7f5ff', borderRadius: '4px', fontSize: '0.95rem', color: '#000000' }}>
                                <div>Маса однієї плити: <strong>{slabData.massPerSlab} т</strong></div>
                                <div>Маса всіх плит на 1 поверх: <strong>{slabData.totalMassPerFloor.toFixed(2)} т</strong></div>
                                <div>Кількість плит на всі поверхи: <strong>{slabData.totalQuantityAllFloors} шт</strong></div>
                                <div>Маса всіх плит на всі поверхи: <strong>{slabData.totalMassAllFloors.toFixed(2)} т</strong></div>
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                  <button onClick={addSlab} style={{ padding: '0.75rem 1.5rem', backgroundColor: '#4CAF50', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', fontWeight: 500 }}>+ Додати тип плити</button>
                  {slabs.length > 0 && (totalSlabsQuantity > 0 || totalSlabsMass > 0) && (
                    <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: '#fff3cd', border: '2px solid #ffc107', borderRadius: '4px', color: '#000000' }}>
                      <div style={{ marginBottom: '0.5rem' }}>
                        <strong style={{ fontSize: '1.1rem' }}>Загальна кількість всіх плит: {totalSlabsQuantity} шт</strong>
                      </div>
                      <div>
                        <strong style={{ fontSize: '1.1rem' }}>Загальна маса всіх плит: {totalSlabsMass.toFixed(2)} т</strong>
                      </div>
                    </div>
                  )}
                </div>

                {/* перемички */}
                <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '4px', backgroundColor: '#f9f9f9' }}>
                  <h3 style={{ marginTop: 0, color: '#000000' }}>Розрахунок перемичок (ПБ, ГОСТ 948-84)</h3>
                  {windows.length > 0 ? (
                    <div style={{ marginBottom: '1.5rem' }}>
                      {lintelsData.map((lintelData) => {
                        if (!lintelData.windowWidth) return null
                        return (
                          <div key={lintelData.windowId} style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '4px', backgroundColor: '#fff' }}>
                            <div style={{ marginBottom: '0.75rem', padding: '0.75rem', backgroundColor: '#e7f5ff', borderRadius: '4px', fontSize: '0.95rem', color: '#000000' }}>
                              <div>Ширина вікна: <strong>{lintelData.windowWidth} м</strong></div>
                              <div>Потрібна довжина перемички: <strong>{lintelData.requiredLength} мм</strong></div>
                              {lintelData.selectedLintel ? (
                                <>
                                  <div>Обрана марка перемички: <strong>{lintelData.selectedLintel.model}</strong> ({lintelData.selectedLintel.length} мм)</div>
                                  <div>Маса однієї перемички: <strong>{lintelData.selectedLintel.mass} т</strong></div>
                                  <div style={{ marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid #ccc' }}>
                                    Кількість вікон: <strong>{lintelData.windowQuantity}</strong> = <strong>{lintelData.lintelQuantity} шт</strong>
                                  </div>
                                  <div>Загальна маса перемичок для цього вікна: <strong>{lintelData.totalLintelMass.toFixed(3)} т</strong></div>
                                </>
                              ) : (
                                <div style={{ color: '#d32f2f', fontWeight: 'bold' }}>⚠️ Немає перемички з достатньою довжиною!</div>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div style={{ padding: '1rem', backgroundColor: '#f5f5f5', borderRadius: '4px', color: '#666', textAlign: 'center' }}>
                      Додайте вікна для розрахунку перемичок
                    </div>
                  )}
                  {windows.length > 0 && (totalLintelsQuantity > 0 || totalLintelsMass > 0) && (
                    <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: '#fff3cd', borderRadius: '4px', border: '2px solid #ffc107', color: '#000' }}>
                      <div style={{ marginBottom: '0.5rem' }}>
                        <strong style={{ fontSize: '1.1rem' }}>Загальна кількість всіх перемичок: {totalLintelsQuantity} шт</strong>
                      </div>
                      <div>
                        <strong style={{ fontSize: '1.1rem' }}>Загальна маса всіх перемичок: {totalLintelsMass.toFixed(3)} т</strong>
                      </div>
                    </div>
                  )}
                </div>

                {/* кладка */}
                <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '4px', backgroundColor: '#f9f9f9' }}>
                  <h3 style={{ marginTop: 0, color: '#000000' }}>Специфікація кладки</h3>

                  {brickworks.length > 0 ? (
                    <div style={{ marginBottom: '1.5rem' }}>
                      {brickworks.map((brickwork, index) => {
                        const brickworkData = brickworksData[index]
                        return (
                          <div key={brickwork.id} style={{ marginBottom: '1rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '4px', backgroundColor: '#fff' }}>
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                              <div style={{ flex: 1, minWidth: '200px' }}>
                                <label htmlFor={`brickwork-width-${brickwork.id}`} style={{ color: '#000000' }}>Ширина кладки:</label>
                                <select
                                  id={`brickwork-width-${brickwork.id}`}
                                  value={brickwork.width}
                                  onChange={(e) => updateBrickwork(brickwork.id, 'width', e.target.value)}
                                  style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem', borderRadius: '4px', border: '1px solid #ccc' }}
                                >
                                  <option value="">Оберіть ширину</option>
                                  {brickworkSpecification.map(spec => (
                                    <option key={spec.id} value={spec.width}>{spec.label}</option>
                                  ))}
                                </select>
                              </div>

                              <div style={{ flex: 1, minWidth: '200px' }}>
                                <label htmlFor={`brickwork-length-${brickwork.id}`} style={{ color: '#000000' }}>Довжина стіни (м):</label>
                                <input
                                  id={`brickwork-length-${brickwork.id}`}
                                  type="number"
                                  min="0"
                                  step="any"
                                  placeholder="Довжина"
                                  value={brickwork.wallLength}
                                  onChange={(e) => updateBrickwork(brickwork.id, 'wallLength', e.target.value)}
                                  style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem', borderRadius: '4px', border: '1px solid #ccc' }}
                                />
                              </div>

                              <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                                <button onClick={() => removeBrickwork(brickwork.id)} style={{ padding: '0.5rem 1rem', backgroundColor: '#ff6b6b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem' }}>Видалити</button>
                              </div>
                            </div>

                            {brickwork.width && brickwork.wallLength && storyHeight && storiesCount && (
                              <div style={{ marginTop: '0.75rem', padding: '0.75rem', backgroundColor: '#e3f2fd', borderRadius: '4px', fontSize: '0.95rem', color: '#000000' }}>
                                <div style={{ marginBottom: '0.5rem' }}>
                                  <strong>Розрахунок об'єму:</strong>
                                </div>
                                <div>
                                  Брутто об'єм: <strong>{brickworkData.brickworkVolumeBrutto.toFixed(3)} м³</strong>
                                  <span style={{ fontSize: '0.85rem', color: '#666' }}> ({brickworkData.wallLength.toFixed(2)} м × {(brickworkData.width / 1000).toFixed(3)} м × {totalBuildingHeight.toFixed(2)} м)</span>
                                </div>
                                {brickworkData.totalOpeningsVolume > 0 && (
                                  <div style={{ marginTop: '0.25rem' }}>
                                    Об'єм прорізів: <strong style={{ color: '#d32f2f' }}>-{brickworkData.totalOpeningsVolume.toFixed(3)} м³</strong>
                                  </div>
                                )}
                                <div style={{ marginTop: '0.25rem', paddingTop: '0.25rem', borderTop: '1px solid #ccc' }}>
                                  Нетто об'єм: <strong>{brickworkData.brickworkVolumeNetto.toFixed(3)} м³</strong>
                                </div>
                                {brickworkData.selectedBrickworkSpec && (
                                  <>
                                    <div style={{ marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid #bbb' }}>
                                      <strong>{brickworkData.selectedBrickworkSpec.label}:</strong> {brickworkData.selectedBrickworkSpec.singleBricks} тис. шт цегли, {brickworkData.selectedBrickworkSpec.mortar} м³ розчину
                                    </div>
                                    <div style={{ marginTop: '0.5rem' }}>
                                      Потрібно цегли: <strong>{brickworkData.singBricksQuantity.toFixed(2)} тис. шт</strong> ({(brickworkData.singBricksQuantity * 1000).toFixed(0)} шт)
                                    </div>
                                    <div>Потрібно розчину: <strong>{brickworkData.mortarVolume.toFixed(3)} м³</strong></div>
                                  </>
                                )}
                              </div>
                            )}
                            {/* Прорізи (вікна та двері) */}
                            <div style={{ marginTop: '1rem', padding: '0.75rem', backgroundColor: '#fff9e6', borderRadius: '4px', border: '1px solid #ffe082' }}>
                              <div style={{ marginBottom: '0.75rem' }}>
                                <strong style={{ color: '#000000' }}>Прорізи у кладці:</strong>
                              </div>

                              {/* Вікна */}
                              {windows.length > 0 && (
                                <div style={{ marginBottom: '0.75rem', padding: '0.5rem', backgroundColor: '#fff', borderRadius: '4px', border: '1px solid #ccc' }}>
                                  <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', color: '#000000' }}>Вікна:</div>
                                  {windows.map((window, windowIndex) => {
                                    const existingOpening = brickwork.openings.find(o => o.type === 'window' && o.windowOrDoorIndex === windowIndex)
                                    const currentCount = existingOpening ? parseInt(existingOpening.count) || 0 : 0

                                    // Розраховуємо кількість вікон цього типу, використаних в інших кладках
                                    const usedInOtherBrickworks = brickworks
                                      .filter(bw => bw.id !== brickwork.id)
                                      .reduce((sum, bw) => {
                                        const opening = bw.openings.find(o => o.type === 'window' && o.windowOrDoorIndex === windowIndex)
                                        return sum + (opening ? parseInt(opening.count) || 0 : 0)
                                      }, 0)

                                    const totalWindowQuantity = parseInt(window.quantity) || 0
                                    const maxWindowCount = totalWindowQuantity - usedInOtherBrickworks
                                    const isDisabled = maxWindowCount <= 0

                                    return (
                                      <div key={`window-selection-${windowIndex}`} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                                        <label style={{ color: '#000000', minWidth: '120px', opacity: isDisabled ? 0.5 : 1 }}>
                                          Вікно {windowIndex + 1} ({parseFloat(window.width).toFixed(2)}×{parseFloat(window.height).toFixed(2)} м):
                                        </label>
                                        <input
                                          type="number"
                                          min="0"
                                          max={maxWindowCount}
                                          step="1"
                                          placeholder="Кількість"
                                          value={currentCount}
                                          disabled={isDisabled}
                                          onChange={(e) => {
                                            let newValue = parseInt(e.target.value) || 0

                                            // Обмежуємо максимальне значення
                                            if (newValue > maxWindowCount) {
                                              newValue = maxWindowCount
                                            }

                                            if (newValue < 0) {
                                              newValue = 0
                                            }

                                            if (newValue === 0) {
                                              // Видаляємо прорізу, якщо значення 0
                                              if (existingOpening) {
                                                setBrickworks(brickworks.map(b =>
                                                  b.id === brickwork.id
                                                    ? { ...b, openings: b.openings.filter(o => o.id !== existingOpening.id) }
                                                    : b
                                                ))
                                              }
                                            } else if (existingOpening) {
                                              // Оновлюємо існуючу прорізу
                                              updateOpeningInBrickwork(brickwork.id, existingOpening.id, newValue.toString())
                                            } else {
                                              // Додаємо нову прорізу тільки, якщо її ще немає
                                              const newId = `window-${windowIndex}-${Date.now()}`
                                              setBrickworks(brickworks.map(b =>
                                                b.id === brickwork.id
                                                  ? { ...b, openings: [...b.openings, { id: newId, type: 'window', windowOrDoorIndex: windowIndex, count: newValue.toString() }] }
                                                  : b
                                              ))
                                            }
                                          }}
                                          style={{ width: '80px', padding: '0.25rem', backgroundColor: isDisabled ? '#f0f0f0' : '#fff' }}
                                        />
                                        <span style={{ color: '#000000', fontSize: '0.85rem' }}>
                                          {maxWindowCount === 0 ? '(недоступно)' : `/${maxWindowCount} шт`}
                                        </span>
                                      </div>
                                    )
                                  })}
                                </div>
                              )}

                              {/* Двері */}
                              {doors.length > 0 && (
                                <div style={{ padding: '0.5rem', backgroundColor: '#fff', borderRadius: '4px', border: '1px solid #ccc' }}>
                                  <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', color: '#000000' }}>Двері:</div>
                                  {doors.map((door, doorIndex) => {
                                    const existingOpening = brickwork.openings.find(o => o.type === 'door' && o.windowOrDoorIndex === doorIndex)
                                    const currentCount = existingOpening ? parseInt(existingOpening.count) || 0 : 0

                                    // Розраховуємо кількість дверей цього типу, використаних в інших кладках
                                    const usedInOtherBrickworks = brickworks
                                      .filter(bw => bw.id !== brickwork.id)
                                      .reduce((sum, bw) => {
                                        const opening = bw.openings.find(o => o.type === 'door' && o.windowOrDoorIndex === doorIndex)
                                        return sum + (opening ? parseInt(opening.count) || 0 : 0)
                                      }, 0)

                                    const totalDoorQuantity = parseInt(door.quantity) || 0
                                    const maxDoorCount = totalDoorQuantity - usedInOtherBrickworks
                                    const isDisabled = maxDoorCount <= 0

                                    return (
                                      <div key={`door-selection-${doorIndex}`} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                                        <label style={{ color: '#000000', minWidth: '120px', opacity: isDisabled ? 0.5 : 1 }}>
                                          Двері {doorIndex + 1} ({parseFloat(door.width).toFixed(2)}×{parseFloat(door.height).toFixed(2)} м):
                                        </label>
                                        <input
                                          type="number"
                                          min="0"
                                          max={maxDoorCount}
                                          step="1"
                                          placeholder="Кількість"
                                          value={currentCount}
                                          disabled={isDisabled}
                                          onChange={(e) => {
                                            let newValue = parseInt(e.target.value) || 0

                                            // Обмежуємо максимальне значення
                                            if (newValue > maxDoorCount) {
                                              newValue = maxDoorCount
                                            }

                                            if (newValue < 0) {
                                              newValue = 0
                                            }

                                            if (newValue === 0) {
                                              // Видаляємо прорізу, якщо значення 0
                                              if (existingOpening) {
                                                setBrickworks(brickworks.map(b =>
                                                  b.id === brickwork.id
                                                    ? { ...b, openings: b.openings.filter(o => o.id !== existingOpening.id) }
                                                    : b
                                                ))
                                              }
                                            } else if (existingOpening) {
                                              // Оновлюємо існуючу прорізу
                                              updateOpeningInBrickwork(brickwork.id, existingOpening.id, newValue.toString())
                                            } else {
                                              // Додаємо нову прорізу тільки, якщо її ще немає
                                              const newId = `door-${doorIndex}-${Date.now()}`
                                              setBrickworks(brickworks.map(b =>
                                                b.id === brickwork.id
                                                  ? { ...b, openings: [...b.openings, { id: newId, type: 'door', windowOrDoorIndex: doorIndex, count: newValue.toString() }] }
                                                  : b
                                              ))
                                            }
                                          }}
                                          style={{ width: '80px', padding: '0.25rem', backgroundColor: isDisabled ? '#f0f0f0' : '#fff' }}
                                        />
                                        <span style={{ color: '#000000', fontSize: '0.85rem' }}>
                                          {maxDoorCount === 0 ? '(недоступно)' : `/${maxDoorCount} шт`}
                                        </span>
                                      </div>
                                    )
                                  })}
                                </div>
                              )}

                              {windows.length === 0 && doors.length === 0 && (
                                <div style={{ color: '#000000', fontSize: '0.9rem' }}>Додайте вікна або двері, щоб встановити прорізи</div>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div style={{ padding: '1rem', backgroundColor: '#f5f5f5', borderRadius: '4px', color: '#666', textAlign: 'center', marginBottom: '1rem' }}>
                      Додайте кладку для розрахунку матеріалів
                    </div>
                  )}

                  <button onClick={addBrickwork} style={{ padding: '0.75rem 1.5rem', backgroundColor: '#4caf50', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold', marginBottom: '1rem' }}>+ Додати кладку</button>

                  {brickworks.length > 0 && (totalBricksQuantity > 0 || totalMortarVolume > 0) && storyHeight && storiesCount && (
                    <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: '#fff3cd', border: '2px solid #ffc107', borderRadius: '4px', color: '#000000' }}>
                      <div style={{ marginBottom: '0.5rem' }}>
                        <strong style={{ fontSize: '1.1rem' }}>Загальна кількість цегли: {totalBricksQuantity.toFixed(2)} тис. шт</strong>
                      </div>
                      <div style={{ marginBottom: '0.5rem' }}>
                        <strong style={{ fontSize: '1.1rem' }}>({(totalBricksQuantity * 1000).toFixed(0)} шт)</strong>
                      </div>
                      <div>
                        <strong style={{ fontSize: '1.1rem' }}>Загальний обʼєм розчину: {totalMortarVolume.toFixed(3)} м³</strong>
                      </div>
                    </div>
                  )}
              </div>
            )}

            {activeTab === 'insulation' && (
              <div className="input-fields">
                <div className="input-group">
                  <label htmlFor="insulationArea">Площа для теплоізоляції (м²):</label>
                  <input
                    id="insulationArea"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="Введіть площу"
                    value={buildingWidth}
                    onChange={(e) => setBuildingWidth(e.target.value)}
                  />
                </div>
                {buildingWidth && (
                  <div className="calculation-result">
                    <strong>Площа теплоізоляції: {parseFloat(buildingWidth).toFixed(2)} м²</strong>
                  </div>
                )}
              </div>
            )}
          </div>
          </>
        </div>
      </div>
    </div>
  )
}
}

export default App

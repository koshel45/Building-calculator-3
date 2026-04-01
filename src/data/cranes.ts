// Дані про крани та їх характеристики вантажопідйомності
export interface CraneModel {
  id: string
  name: string
  outreaches: number[] // у метрах (Виліт стріли)
  capacities: Record<number, (number | null)[]> // висота підйому -> масиви вантажопідйомності за кожним виліт
}

// XCMG XCT8L4
export const xct8l4: CraneModel = {
  id: 'xct8l4',
  name: 'XCMG XCT8L4',
  outreaches: [8.2, 11.8, 15.3, 18.9, 22.4, 26],
  capacities: {
    3: [8, null, null, null, null, null],
    3.5: [8, 6.5, null, null, null, null],
    4: [8, 6.5, 6.3, null, null, null],
    4.5: [7.2, 6.5, 6, 6, null, null],
    5: [6.3, 6.3, 6, 5.6, 4.6, null],
    5.5: [5.5, 5.7, 5.3, 5.2, 4.2, 3.7],
    6: [5, 5.1, 4.8, 5, 4.1, 3.5],
    6.5: [null, 4.6, 4.3, 4.5, 3.8, 3.3],
    7: [null, 4.2, 3.5, 4.3, 3.6, 3.1],
    7.5: [null, 3.8, 3.4, 4, 3.4, 2.8],
    8: [null, 3.2, 3, 3.3, 3.2, 2.7],
    9: [null, 2.5, 2.6, 2.6, 2.7, 2.4],
    10: [null, null, 2.1, 2.2, 2.2, 2.2],
    11: [null, null, 1.7, 1.7, 1.8, 1.8],
    12: [null, null, 1.5, 1.5, 1.6, 1.6],
    13: [null, null, null, 1.2, 1.4, 1.3],
    14: [null, null, null, 1.1, 1.2, 1.2],
    15: [null, null, null, 0.9, 1, 1],
    16: [null, null, null, null, 0.9, 0.9],
    17: [null, null, null, null, 0.7, 0.8],
    18: [null, null, null, null, 0.6, 0.7],
    19: [null, null, null, null, null, 0.6],
    20: [null, null, null, null, null, 0.5],
    21: [null, null, null, null, null, 0.3]
  }
}

// XCMG XCT12L
export const xct12l: CraneModel = {
  id: 'xct12l',
  name: 'XCMG XCT12L',
  outreaches: [9.4, 12.8, 16.1, 21.1, 26.2, 31.2, 36.2],
  capacities: {
    3: [12, 11.2, null, null, null, null, null],
    3.5: [12, 11.1, 10.2, 8, null, null, null],
    4: [11.5, 11, 10.1, 8, null, null, null],
    4.5: [11, 10.4, 9.8, 8, 6.4, null, null],
    5: [10.4, 9.5, 9, 7.6, 6.2, null, null],
    5.5: [9.3, 9, 8.4, 7.3, 6.1, 4.5, null],
    6: [8.4, 8.1, 7.8, 7.1, 5.7, 4.5, null],
    6.5: [7.6, 7.3, 7.2, 6.8, 5.4, 4.4, null],
    7: [6.9, 6.7, 6.5, 6.4, 4.9, 4.2, 3.3],
    8: [null, 5.3, 5.3, 5.5, 4.4, 3.8, 3.3],
    9: [null, 4.25, 4.2, 4.55, 4, 3.5, 3.3],
    10: [null, 3.45, 3.3, 3.75, 3.7, 3.2, 3.3],
    11: [null, null, 2.65, 3.15, 3.3, 3, 2.9],
    12: [null, null, 2.15, 2.55, 2.8, 2.8, 2.85],
    14: [null, null, null, 1.75, 2, 2.25, 2.25],
    16: [null, null, null, 1.2, 1.45, 1.6, 1.7],
    18: [null, null, null, 0.8, 1.05, 1.2, 1.3],
    20: [null, null, null, null, 0.7, 0.85, 1.03],
    22: [null, null, null, null, 0.45, 0.6, 0.7],
    24: [null, null, null, null, null, 0.4, 0.5]
  }
}

// XCMG QY30K5C
export const qy30k5c: CraneModel = {
  id: 'qy30k5c',
  name: 'XCMG QY30K5C',
  outreaches: [10.8, 14.9, 18.9, 24.9, 30.9, 37, 43],
  capacities: {
    3: [30, 25, null, null, null, null, null],
    3.5: [25, 24.7, null, null, null, null, null],
    4: [25, 23.2, 17.6, null, null, null, null],
    4.5: [24, 22, 17.6, null, null, null, null],
    5: [23, 21, 17.6, 16.9, null, null, null],
    5.5: [21.3, 20.2, 17.4, 16, null, null, null],
    6: [19.2, 19.4, 16.6, 15.1, null, null, null],
    6.5: [17.2, 17.4, 15.9, 14.3, 12.8, null, null],
    7: [15.2, 15.8, 15.4, 13.7, 12.8, null, null],
    8: [13.2, 13.8, 13.5, 12.6, 12.5, 9.6, null],
    9: [null, 11.1, 10.8, 11.6, 11.5, 9.5, null],
    10: [null, 9.1, 8.8, 9.6, 10.1, 9.1, 6.1],
    11: [null, 7.5, 7.3, 8.1, 8.5, 8.5, 6.1],
    12: [null, null, 6.1, 6.9, 7.3, 7.6, 6.1],
    13: [null, null, 5.1, 5.9, 6.3, 6.6, 5.9],
    14: [null, null, 4.3, 5.1, 5.5, 5.8, 5.5],
    15: [null, null, 3.6, 4.4, 4.8, 5.1, 5.2],
    16: [null, null, null, 3.8, 4.2, 4.5, 4.6],
    18: [null, null, null, 2.8, 3.2, 3.5, 3.7],
    20: [null, null, null, 2.1, 2.5, 2.8, 3],
    22: [null, null, null, null, 1.9, 2.2, 2.4],
    24: [null, null, null, null, 1.4, 1.7, 1.9],
    26: [null, null, null, null, 1, 1.3, 1.5],
    28: [null, null, null, null, null, 0.9, 1.1],
    30: [null, null, null, null, null, 0.7, 0.8],
    32: [null, null, null, null, null, null, 0.6]
  }
}

export const allCranes: CraneModel[] = [xct8l4, xct12l, qy30k5c]

/**
 * Функція для отримання оптимального крану за вантажопідйомністю та виліт стріли
 * @param requiredCapacity - вимагається вантажопідйомність (т)
 * @param requiredOutreach - вимагається виліт стріли (м)
 * @param requiredHeight - вимагається висота підйому (м)
 * @returns масив відповідних моделей кранів із деталями
 */
export function findSuitableCranes(
  requiredCapacity: number,
  requiredOutreach: number,
  requiredHeight: number
): Array<{ crane: CraneModel; capacity: number | null; outreach: number }> {
  const suitable: Array<{ crane: CraneModel; capacity: number | null; outreach: number }> = []

  allCranes.forEach(crane => {
    // Знаходимо найближчий виліт, який дорівнює або більший за необхідний
    const closestOutreach = crane.outreaches.find(r => r >= requiredOutreach)

    if (closestOutreach) {
      const outreachIndex = crane.outreaches.indexOf(closestOutreach)

      // Знаходимо найближчу висоту, яка дорівнює або більша за необхідну
      const availableHeights = Object.keys(crane.capacities)
        .map(h => parseFloat(h))
        .filter(h => h >= requiredHeight)
        .sort((a, b) => a - b)

      if (availableHeights.length > 0) {
        const closestHeight = availableHeights[0]
        const capacities = crane.capacities[closestHeight]
        const capacity = capacities[outreachIndex]

        // Перевіряємо чи кран може піднімати вантаж
        if (capacity !== null && capacity >= requiredCapacity) {
          suitable.push({
            crane,
            capacity,
            outreach: closestOutreach
          })
        }
      }
    }
  })

  // Сортуємо за вантажопідйомністю (менша вантажопідйомність на першому місці)
  return suitable.sort((a, b) => (a.capacity || 0) - (b.capacity || 0))
}


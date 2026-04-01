import React, { useState, useMemo, useEffect } from 'react'
import {
  getReinforcementDiameters,
  getReinforcementPositions,
  getReinforcementMassRanges,
  getReinforcementNormByDiameterAndPosition,
  calculateReinforcementMeshLabor
} from '../data/formwork'
import InputGroup from './common/InputGroup'

interface ReinforcementMeshCalculatorProps {
  totalRebarMass: number | null
  totalRebarLength?: number | null
  onReinforcementHoursChange?: (hours: number | null) => void
}

const MESH_LENGTH = 2 // Довжина однієї сітки в метрах

const ReinforcementMeshCalculator: React.FC<ReinforcementMeshCalculatorProps> = ({ totalRebarMass, totalRebarLength, onReinforcementHoursChange }) => {
  const [selectedDiameter, setSelectedDiameter] = useState<string>('')
  const [selectedPosition, setSelectedPosition] = useState<string>('')
  const [selectedMassRange, setSelectedMassRange] = useState<string>('')
  const [customMeshMass, setCustomMeshMass] = useState<string>('')

  const diametersList = useMemo(() => getReinforcementDiameters(), [])

  const positionsList = useMemo(() => {
    return selectedDiameter ? getReinforcementPositions(selectedDiameter) : []
  }, [selectedDiameter])

  const massRangesList = useMemo(() => {
    return selectedDiameter && selectedPosition
      ? getReinforcementMassRanges(selectedDiameter, selectedPosition)
      : []
  }, [selectedDiameter, selectedPosition])

  const selectedNorms = useMemo(() => {
    if (selectedDiameter && selectedPosition && selectedMassRange) {
      return getReinforcementNormByDiameterAndPosition(selectedDiameter, selectedPosition, selectedMassRange)
    }
    return null
  }, [selectedDiameter, selectedPosition, selectedMassRange])

  // Визначаємо масу сітки для розрахунку
  const meshMassForCalculation = useMemo(() => {
    if (customMeshMass && !isNaN(parseFloat(customMeshMass))) {
      return parseFloat(customMeshMass)
    }
    return totalRebarMass || null
  }, [customMeshMass, totalRebarMass])

  // Розраховуємо кількість сіток на основі довжини
  const calculatedMeshCount = useMemo(() => {
    if (totalRebarLength && totalRebarLength > 0) {
      return Math.ceil(totalRebarLength / MESH_LENGTH)
    }
    return null
  }, [totalRebarLength])

  const laborCalculation = useMemo(() => {
    if (meshMassForCalculation && selectedNorms) {
      return calculateReinforcementMeshLabor(meshMassForCalculation, selectedNorms.id)
    }
    return null
  }, [meshMassForCalculation, selectedNorms])

  // Оновлюємо батьківський компонент при зміні часу
  useEffect(() => {
    if (onReinforcementHoursChange) {
      onReinforcementHoursChange(laborCalculation?.total || null)
    }
  }, [laborCalculation, onReinforcementHoursChange])

  const handleDiameterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const diameter = e.target.value
    setSelectedDiameter(diameter)
    setSelectedPosition('')
    setSelectedMassRange('')
  }

  const handlePositionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const position = e.target.value
    setSelectedPosition(position)
    setSelectedMassRange('')
  }

  const handleMassRangeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedMassRange(e.target.value)
  }

  if (!totalRebarMass && !customMeshMass && !totalRebarLength) {
    return (
      <div style={{padding: '1rem', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '6px', background: '#f9f9f9'}}>
        <p style={{color: '#666', margin: 0}}>
          Маса арматури буде розраховуватися автоматично на основі параметрів армування або введіть вручну
        </p>
      </div>
    )
  }

  return (
    <div style={{padding: '1rem', marginBottom: '1rem', border: '1px solid #444', borderRadius: '6px', background: 'rgba(102, 126, 234, 0.05)'}}>
      <h4 style={{color: '#000000', marginBottom: '1rem'}}>Трудомісткість встановлення арматурних сіток</h4>

      {(totalRebarMass && totalRebarMass > 0) || (totalRebarLength && totalRebarLength > 0) ? (
        <div style={{marginBottom: '1rem', padding: '0.75rem', background: 'rgba(76, 175, 80, 0.1)', borderRadius: '4px', borderLeft: '4px solid #4caf50', color: '#2e7d32', fontWeight: 500}}>
          {totalRebarMass && totalRebarMass > 0 && (
            <div>
              Загальна маса арматури: {(totalRebarMass * 1000).toFixed(2)} кг ({totalRebarMass.toFixed(3)} т)
            </div>
          )}
          {totalRebarLength && totalRebarLength > 0 && (
            <div style={{marginTop: calculatedMeshCount ? '0.5rem' : 0}}>
              Загальна довжина арматури: {totalRebarLength.toFixed(2)} м
            </div>
          )}
          {calculatedMeshCount && (
            <div style={{marginTop: '1rem', paddingTop: '1rem', borderTop: '2px solid #4caf50'}}>
              <div style={{fontSize: '1rem', fontWeight: 700, color: '#1b5e20', marginBottom: '0.75rem'}}>
                📦 Розрахунок сіток:
              </div>

              <div style={{marginLeft: '1rem', fontSize: '0.9rem', lineHeight: '1.7', color: '#2e7d32'}}>
                <div>
                  <strong>Довжина сітки:</strong> <span style={{fontWeight: 600, color: '#1b5e20'}}>{MESH_LENGTH} м</span> (фіксована)
                </div>
                <div>
                  <strong>Кількість сіток на один шар (авто):</strong> <span style={{fontWeight: 600, color: '#1b5e20'}}>{calculatedMeshCount}</span> шт
                </div>
              </div>

              {/* Загальна кількість сіток */}
              <div style={{marginTop: '0.75rem', marginLeft: '1rem', padding: '0.75rem', background: 'rgba(27, 94, 32, 0.15)', borderRadius: '4px', border: '2px solid #4caf50'}}>
                <div style={{fontSize: '0.9rem', fontWeight: 600, color: '#1b5e20', marginBottom: '0.5rem'}}>
                  🔢 Кількість сіток (авто):
                </div>
                <div style={{fontSize: '1.1rem', fontWeight: 700, color: '#1b5e20'}}>
                  {calculatedMeshCount} шт (верхній та нижній шари) = <span style={{fontSize: '1.3rem', marginLeft: '0.5rem'}}>{calculatedMeshCount * 2}</span> шт
                </div>
              </div>

              {/* Середня маса однієї сітки */}
              {totalRebarMass && calculatedMeshCount && calculatedMeshCount > 0 && (
                <div style={{marginTop: '0.75rem', marginLeft: '1rem', padding: '0.75rem', background: 'rgba(255, 193, 7, 0.15)', borderRadius: '4px', border: '2px solid #ffc107'}}>
                  <div style={{fontSize: '0.9rem', fontWeight: 600, color: '#f57f17', marginBottom: '0.5rem'}}>
                    📊 Середня маса однієї сітки (авто):
                  </div>
                  <div style={{fontSize: '1rem', fontWeight: 600, color: '#f57f17'}}>
                    {((totalRebarMass * 1000) / (calculatedMeshCount * 2)).toFixed(2)} кг = {(totalRebarMass / (calculatedMeshCount * 2)).toFixed(4)} т
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ) : null}

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem'}}>
        <InputGroup>
          <label htmlFor="reinforcementDiameter" style={{fontWeight: 500}}>
            Діаметр арматури:
          </label>
          <select
            id="reinforcementDiameter"
            value={selectedDiameter}
            onChange={handleDiameterChange}
            style={{
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #667eea',
              fontSize: '1rem',
              cursor: 'pointer'
            }}
          >
            <option value="">-- Виберіть діаметр --</option>
            {diametersList.map(diam => (
              <option key={diam} value={diam}>
                {diam} мм
              </option>
            ))}
          </select>
        </InputGroup>

        <InputGroup>
          <label htmlFor="reinforcementPosition" style={{fontWeight: 500}}>
            Позиція сітки:
          </label>
          <select
            id="reinforcementPosition"
            value={selectedPosition}
            onChange={handlePositionChange}
            disabled={!selectedDiameter}
            style={{
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #667eea',
              fontSize: '1rem',
              cursor: selectedDiameter ? 'pointer' : 'not-allowed',
              opacity: selectedDiameter ? 1 : 0.5
            }}
          >
            <option value="">-- Виберіть позицію --</option>
            {positionsList.map(pos => (
              <option key={pos} value={pos}>
                {pos}
              </option>
            ))}
          </select>
        </InputGroup>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem'}}>
        <InputGroup>
          <label htmlFor="meshMassRange" style={{fontWeight: 500}}>
            Діапазон маси сітки:
          </label>
          <select
            id="meshMassRange"
            value={selectedMassRange}
            onChange={handleMassRangeChange}
            disabled={!selectedPosition}
            style={{
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #667eea',
              fontSize: '1rem',
              cursor: selectedPosition ? 'pointer' : 'not-allowed',
              opacity: selectedPosition ? 1 : 0.5
            }}
          >
            <option value="">-- Виберіть діапазон маси --</option>
            {massRangesList.map(range => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </InputGroup>

        <InputGroup>
          <label htmlFor="customMeshMass" style={{fontWeight: 500}}>
            Маса сітки (т):
          </label>
          <input
            id="customMeshMass"
            type="number"
            min="0"
            step="0.01"
            placeholder="Введіть масу сітки в тоннах"
            value={customMeshMass}
            onChange={(e) => setCustomMeshMass(e.target.value)}
            style={{
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #667eea',
              fontSize: '1rem'
            }}
          />
        </InputGroup>
      </div>

      {selectedNorms && (
        <div style={{marginBottom: '1rem', padding: '1rem', background: 'rgba(102, 126, 234, 0.15)', borderRadius: '4px', borderLeft: '4px solid #667eea'}}>
          <h5 style={{color: '#333', margin: '0 0 0.5rem 0'}}>Норми трудомісткості:</h5>
          <div style={{fontSize: '0.95rem', color: '#333'}}>
            <div style={{marginBottom: '0.5rem'}}>
              <strong>Діаметр:</strong> {selectedNorms.diameter} мм
            </div>
            <div style={{marginBottom: '0.5rem'}}>
              <strong>Позиція:</strong> {selectedNorms.position}
            </div>
            <div style={{marginBottom: '0.5rem'}}>
              <strong>Діапазон маси:</strong> {selectedNorms.meshMassRange}
            </div>
            <div style={{marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(0,0,0,0.1)'}}>
              <strong>Трудомісткість установки:</strong> {selectedNorms.laborIntensity} люд-год/т
            </div>
          </div>
        </div>
      )}

      {laborCalculation && meshMassForCalculation && (
        <div style={{padding: '1rem', background: 'rgba(76, 175, 80, 0.1)', borderRadius: '4px', borderLeft: '4px solid #4caf50'}}>
          <h5 style={{color: '#2e7d32', margin: '0 0 0.75rem 0'}}>Розраховані трудовитрати:</h5>
          <div style={{padding: '0.75rem', background: 'white', borderRadius: '4px', marginBottom: '0.75rem'}}>
            <div style={{fontSize: '0.85rem', color: '#666'}}>Установка арматурних сіток</div>
            <div style={{fontSize: '1.2rem', fontWeight: 600, color: '#2e7d32'}}>
              {laborCalculation.installationLabor.toFixed(2)} люд-год
            </div>
            <div style={{fontSize: '0.8rem', color: '#999', marginTop: '0.25rem'}}>
              {meshMassForCalculation.toFixed(3)} т × {selectedNorms?.laborIntensity} люд-год/т
            </div>
          </div>

          <div style={{
            padding: '1rem',
            background: '#2e7d32',
            color: 'white',
            borderRadius: '4px',
            textAlign: 'center'
          }}>
            <div style={{fontSize: '0.9rem', marginBottom: '0.25rem'}}>Загальна трудомісткість</div>
            <div style={{fontSize: '1.5rem', fontWeight: 700}}>
              {laborCalculation.total.toFixed(2)} люд-год
            </div>
          </div>

          <div style={{
            marginTop: '1rem',
            padding: '0.75rem',
            background: '#e8f5e9',
            borderRadius: '4px',
            fontSize: '0.85rem',
            color: '#1b5e20'
          }}>
            <strong>Примітка:</strong> Для маси арматури {meshMassForCalculation.toFixed(3)} т, діаметру "{selectedNorms?.diameter}" мм та позиції "{selectedNorms?.position}"
          </div>
        </div>
      )}

      {selectedDiameter && !selectedPosition && (
        <div style={{padding: '1rem', background: '#fff3cd', borderRadius: '4px', color: '#856404', borderLeft: '4px solid #ffc107'}}>
          Виберіть позицію сітки для розрахунку трудомісткості
        </div>
      )}

      {selectedPosition && !selectedMassRange && (
        <div style={{padding: '1rem', background: '#fff3cd', borderRadius: '4px', color: '#856404', borderLeft: '4px solid #ffc107'}}>
          Виберіть діапазон маси сітки для розрахунку трудомісткості
        </div>
      )}

      {!selectedDiameter && !customMeshMass && (
        <div style={{padding: '1rem', background: '#f8f9fa', borderRadius: '4px', color: '#666', borderLeft: '4px solid #dee2e6'}}>
          Виберіть діаметр та позицію арматури або введіть масу сітки вручну для розрахунку трудомісткості
        </div>
      )}
    </div>
  )
}

export default ReinforcementMeshCalculator


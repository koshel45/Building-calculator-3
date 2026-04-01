import React, { useState, useMemo, useEffect } from 'react'
import {
  getConcreteLayingNorm,
  calculateConcreteLayingTime,
  concreteLayingNorms
} from '../data/formwork'
import InputGroup from './common/InputGroup'

interface ConcreteLayingCalculatorProps {
  concreteVolume: number | null
  foundationWidth: string | null
  onLayingHoursChange?: (hours: number | null) => void
  onCraneCostChange?: (cost: number | null) => void
}

const ConcreteLayingCalculator: React.FC<ConcreteLayingCalculatorProps> = ({
  concreteVolume,
  foundationWidth,
  onLayingHoursChange,
  onCraneCostChange
}) => {
  const [selectedNormId, setSelectedNormId] = useState<string>('')

  const selectedNorm = useMemo(() => {
    if (selectedNormId) {
      return getConcreteLayingNorm(parseInt(selectedNormId))
    }
    return null
  }, [selectedNormId])

  const layingTimeCalculation = useMemo(() => {
    if (concreteVolume && selectedNormId) {
      return calculateConcreteLayingTime(concreteVolume, parseInt(selectedNormId))
    }
    return null
  }, [concreteVolume, selectedNormId])

  // Оновлюємо батьківський компонент при зміні часу
  useEffect(() => {
    if (onLayingHoursChange) {
      onLayingHoursChange(layingTimeCalculation?.total || null)
    }
    // Передаємо вартість крану при зміні часу
    if (onCraneCostChange && layingTimeCalculation) {
      const craneHourlyRate = 1200
      const cost = layingTimeCalculation.total * craneHourlyRate
      onCraneCostChange(cost)
    } else if (onCraneCostChange) {
      onCraneCostChange(null)
    }
  }, [layingTimeCalculation, onLayingHoursChange, onCraneCostChange])

  // Рекомендація норми на основі ширини фундаменту
  const recommendedNormId = useMemo(() => {
    if (foundationWidth) {
      const width = parseFloat(foundationWidth)
      if (width <= 0.6) {
        return '1' // Strip foundations up to 600 mm wide
      } else {
        return '2' // Strip foundations over 600 mm wide
      }
    }
    return null
  }, [foundationWidth])

  if (!concreteVolume || concreteVolume <= 0) {
    return (
      <div style={{padding: '1rem', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '6px', background: '#f9f9f9'}}>
        <p style={{color: '#666', margin: 0}}>
          Обʼєм бетону буде розраховуватися автоматично на основі параметрів фундаменту
        </p>
      </div>
    )
  }

  return (
    <div style={{padding: '1rem', marginBottom: '1rem', border: '1px solid #444', borderRadius: '6px', background: 'rgba(102, 126, 234, 0.05)'}}>
      <h4 style={{color: '#000000', marginBottom: '1rem'}}>Час на вкладання бетонної суміші краном</h4>

      {concreteVolume && concreteVolume > 0 && (
        <div style={{marginBottom: '1rem', padding: '0.75rem', background: 'rgba(76, 175, 80, 0.1)', borderRadius: '4px', borderLeft: '4px solid #4caf50', color: '#2e7d32', fontWeight: 500}}>
          <div>
            Обʼєм бетону: {concreteVolume.toFixed(3)} м³
          </div>
          {foundationWidth && (
            <div style={{marginTop: '0.5rem'}}>
              Ширина фундаменту: {foundationWidth} м
            </div>
          )}
        </div>
      )}

      <div style={{marginBottom: '1rem'}}>
        <InputGroup>
          <label htmlFor="concreteLayingNorm" style={{fontWeight: 500}}>
            Тип фундаменту:
          </label>
          <select
            id="concreteLayingNorm"
            value={selectedNormId}
            onChange={(e) => setSelectedNormId(e.target.value)}
            style={{
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #667eea',
              fontSize: '1rem',
              cursor: 'pointer'
            }}
          >
            <option value="">-- Виберіть тип фундаменту --</option>
            {concreteLayingNorms.map(norm => (
              <option key={norm.id} value={norm.id}>
                {norm.structure}
              </option>
            ))}
          </select>
          {recommendedNormId && !selectedNormId && (
            <div style={{marginTop: '0.5rem', fontSize: '0.85rem', color: '#667eea', fontWeight: 500}}>
              💡 Рекомендована норма: {concreteLayingNorms.find(n => n.id === parseInt(recommendedNormId))?.structure}
            </div>
          )}
        </InputGroup>
      </div>

      {selectedNorm && (
        <div style={{marginBottom: '1rem', padding: '1rem', background: 'rgba(102, 126, 234, 0.15)', borderRadius: '4px', borderLeft: '4px solid #667eea'}}>
          <h5 style={{color: '#333', margin: '0 0 0.5rem 0'}}>Норма часу:</h5>
          <div style={{fontSize: '0.95rem', color: '#333'}}>
            <div style={{marginBottom: '0.5rem'}}>
              <strong>Тип конструкції:</strong> {selectedNorm.structure}
            </div>
            <div style={{marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(0,0,0,0.1)'}}>
              <strong>Час на вкладання:</strong> {selectedNorm.standardTime} люд-год/м³
            </div>
          </div>
        </div>
      )}

      {layingTimeCalculation && selectedNorm && concreteVolume && (
        <div style={{padding: '1rem', background: 'rgba(76, 175, 80, 0.1)', borderRadius: '4px', borderLeft: '4px solid #4caf50'}}>
          <h5 style={{color: '#2e7d32', margin: '0 0 0.75rem 0'}}>Розрахунки часу на вкладання:</h5>
          <div style={{padding: '0.75rem', background: 'white', borderRadius: '4px', marginBottom: '0.75rem'}}>
            <div style={{fontSize: '0.85rem', color: '#666'}}>Вкладання бетонної суміші</div>
            <div style={{fontSize: '1.2rem', fontWeight: 600, color: '#2e7d32'}}>
              {layingTimeCalculation.layingTime.toFixed(2)} люд-год
            </div>
            <div style={{fontSize: '0.8rem', color: '#999', marginTop: '0.25rem'}}>
              {concreteVolume.toFixed(3)} м³ × {selectedNorm.standardTime} люд-год/м³
            </div>
          </div>

          <div style={{
            padding: '1rem',
            background: '#2e7d32',
            color: 'white',
            borderRadius: '4px',
            textAlign: 'center'
          }}>
            <div style={{fontSize: '0.9rem', marginBottom: '0.25rem'}}>Загальний час на вкладання</div>
            <div style={{fontSize: '1.5rem', fontWeight: 700}}>
              {layingTimeCalculation.total.toFixed(2)} люд-год
            </div>
          </div>

          {(() => {
            const craneHourlyRate = 1200 // грн/год
            const craneCost = layingTimeCalculation.total * craneHourlyRate
            return (
              <div style={{
                marginTop: '1rem',
                padding: '1rem',
                background: 'rgba(76, 175, 80, 0.2)',
                borderRadius: '4px',
                borderLeft: '4px solid #ff9800'
              }}>
                <h5 style={{color: '#e65100', margin: '0 0 0.75rem 0'}}>💰 Вартість оренди крану:</h5>
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem'}}>
                  <div style={{padding: '0.75rem', background: 'white', borderRadius: '4px'}}>
                    <div style={{fontSize: '0.85rem', color: '#666'}}>Тариф оренди крану</div>
                    <div style={{fontSize: '1.1rem', fontWeight: 600, color: '#e65100'}}>
                      {craneHourlyRate} грн/год
                    </div>
                  </div>
                  <div style={{padding: '0.75rem', background: 'white', borderRadius: '4px'}}>
                    <div style={{fontSize: '0.85rem', color: '#666'}}>Кількість люд-годин</div>
                    <div style={{fontSize: '1.1rem', fontWeight: 600, color: '#2e7d32'}}>
                      {layingTimeCalculation.total.toFixed(2)} год
                    </div>
                  </div>
                </div>
                <div style={{
                  marginTop: '1rem',
                  padding: '1rem',
                  background: '#ff9800',
                  color: 'white',
                  borderRadius: '4px',
                  textAlign: 'center'
                }}>
                  <div style={{fontSize: '0.9rem', marginBottom: '0.25rem'}}>Загальна вартість оренди крану</div>
                  <div style={{fontSize: '1.8rem', fontWeight: 700, letterSpacing: '0.5px'}}>
                    {craneCost.toFixed(2)} грн
                  </div>
                  <div style={{fontSize: '0.8rem', marginTop: '0.5rem', opacity: 0.95}}>
                    {layingTimeCalculation.total.toFixed(2)} год × {craneHourlyRate} грн/год
                  </div>
                </div>
              </div>
            )
          })()}

          <div style={{
            marginTop: '1rem',
            padding: '0.75rem',
            background: '#e8f5e9',
            borderRadius: '4px',
            fontSize: '0.85rem',
            color: '#1b5e20'
          }}>
            <strong>Примітка:</strong> Для обʼєму бетону {concreteVolume.toFixed(3)} м³ та типу конструкції "{selectedNorm.structure}"
          </div>
        </div>
      )}

      {!selectedNormId && (
        <div style={{padding: '1rem', background: '#f8f9fa', borderRadius: '4px', color: '#666', borderLeft: '4px solid #dee2e6'}}>
          Виберіть тип фундаменту для розрахунку часу на вкладання бетону
          {recommendedNormId && (
            <button
              onClick={() => setSelectedNormId(recommendedNormId)}
              style={{
                marginTop: '0.75rem',
                marginLeft: 0,
                display: 'block',
                padding: '0.5rem 1rem',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: 500
              }}
              onMouseOver={(e) => (e.currentTarget.style.background = '#764ba2')}
              onMouseOut={(e) => (e.currentTarget.style.background = '#667eea')}
            >
              Застосувати рекомендовану норму
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default ConcreteLayingCalculator


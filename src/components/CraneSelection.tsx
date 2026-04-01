import React, { useMemo } from 'react'
import { findSuitableCranes } from '../data/cranes'
import InputGroup from './common/InputGroup'

interface CraneSelectionProps {
  requiredCapacity: number | null
  requiredOutreach: number | null
  requiredHeight: number | null
  selectedCrane: string
  setSelectedCrane: (craneId: string) => void
}

const CraneSelection: React.FC<CraneSelectionProps> = ({
  requiredCapacity,
  requiredOutreach,
  requiredHeight,
  selectedCrane,
  setSelectedCrane
}) => {
  const suitableCranes = useMemo(() => {
    if (!requiredCapacity || !requiredOutreach || !requiredHeight) {
      return []
    }
    return findSuitableCranes(requiredCapacity, requiredOutreach, requiredHeight)
  }, [requiredCapacity, requiredOutreach, requiredHeight])

  if (!requiredCapacity || !requiredOutreach || !requiredHeight) {
    return (
      <div style={{padding: '1rem', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '6px', background: '#f9f9f9'}}>
        <p style={{color: '#666', margin: 0}}>
          Заповніть всі параметри крану для автоматичного вибору відповідної моделі
        </p>
      </div>
    )
  }

  if (suitableCranes.length === 0) {
    return (
      <div style={{padding: '1rem', marginBottom: '1rem', border: '1px solid #e74c3c', borderRadius: '6px', background: '#fadbd8'}}>
        <p style={{color: '#c0392b', margin: 0, fontWeight: 600}}>
          ❌ Жодна з доступних моделей кранів не відповідає вказаним параметрам.
        </p>
        <p style={{color: '#c0392b', margin: '0.5rem 0 0 0', fontSize: '0.9rem'}}>
          Вимоги: вантажопідйомність ≥ {requiredCapacity.toFixed(2)} т, виліт ≥ {requiredOutreach.toFixed(2)} м, висота ≥ {requiredHeight.toFixed(2)} м
        </p>
      </div>
    )
  }

  return (
    <InputGroup>
      <label style={{fontWeight: 600, marginBottom: '0.5rem', display: 'block'}}>
        ✓ Вибір крану за характеристиками ({suitableCranes.length} доступні):
      </label>
      <select
        value={selectedCrane}
        onChange={(e) => setSelectedCrane(e.target.value)}
        style={{
          padding: '0.5rem',
          borderRadius: '4px',
          border: '1px solid #667eea',
          fontSize: '1rem',
          cursor: 'pointer'
        }}
      >
        <option value="">-- Виберіть кран --</option>
        {suitableCranes.map(item => (
          <option key={item.crane.id} value={item.crane.id}>
            {item.crane.name} - вантажопідйомність {item.capacity}т на виліті {item.outreach}м
          </option>
        ))}
      </select>

      {selectedCrane && suitableCranes.find(c => c.crane.id === selectedCrane) && (
        <div style={{marginTop: '1rem', padding: '1rem', background: 'rgba(102, 126, 234, 0.1)', borderRadius: '4px'}}>
          <h5 style={{color: '#333', margin: '0 0 0.5rem 0'}}>Вибраний кран:</h5>
          {(() => {
            const selected = suitableCranes.find(c => c.crane.id === selectedCrane)
            return selected ? (
              <>
                <p style={{margin: '0.3rem 0', color: '#333'}}>
                  <strong>Модель:</strong> {selected.crane.name}
                </p>
                <p style={{margin: '0.3rem 0', color: '#333'}}>
                  <strong>Виліт стріли:</strong> {selected.outreach} м
                </p>
                <p style={{margin: '0.3rem 0', color: '#333'}}>
                  <strong>Вантажопідйомність:</strong> {selected.capacity} т
                </p>
                <p style={{margin: '0.5rem 0 0 0', fontSize: '0.9rem', color: '#666'}}>
                  ✓ Відповідає вимогам: мін. {requiredCapacity.toFixed(2)} т на {requiredOutreach.toFixed(2)} м при висоті {requiredHeight.toFixed(2)} м
                </p>
              </>
            ) : null
          })()}
        </div>
      )}

      <div style={{marginTop: '1rem', padding: '1rem', background: '#f0f7ff', borderRadius: '4px', fontSize: '0.9rem', color: '#333', borderLeft: '4px solid #667eea'}}>
        <strong>Параметри для підбору:</strong>
        <div style={{marginTop: '0.5rem', marginLeft: '1rem'}}>
          <div>• Вантажопідйомність крану: {requiredCapacity.toFixed(2)} т</div>
          <div>• Мінімальний виліт: {requiredOutreach.toFixed(2)} м</div>
          <div>• Мінімальна висота підйому: {requiredHeight.toFixed(2)} м</div>
        </div>
      </div>
    </InputGroup>
  )
}

export default CraneSelection


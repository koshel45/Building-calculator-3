import React, { useState, useMemo, useEffect } from 'react'
import {
  getFormworkTypesList,
  getPanelAreasByType,
  getFormworkNormsByTypeAndArea,
  calculateFormworkLabor
} from '../data/formwork'
import InputGroup from './common/InputGroup'

interface FormworkLaborCalculatorProps {
  formworkArea: number | null
  onFormworkHoursChange?: (hours: number | null) => void
}

const FormworkLaborCalculator: React.FC<FormworkLaborCalculatorProps> = ({ formworkArea, onFormworkHoursChange }) => {
  const [selectedTypeId, setSelectedTypeId] = useState<string>('')
  const [selectedType, setSelectedType] = useState<string>('')
  const [selectedPanelArea, setSelectedPanelArea] = useState<string>('')
  const [includeBoards, setIncludeBoards] = useState<boolean>(true)

  const formworkTypesList = useMemo(() => getFormworkTypesList(), [])

  const panelAreasList = useMemo(() => {
    return selectedType ? getPanelAreasByType(selectedType) : []
  }, [selectedType])

  const selectedNorms = useMemo(() => {
    if (selectedType && selectedPanelArea) {
      return getFormworkNormsByTypeAndArea(selectedType, selectedPanelArea)
    }
    return null
  }, [selectedType, selectedPanelArea])

  const laborCalculation = useMemo(() => {
    if (formworkArea && selectedTypeId && !isNaN(parseFloat(selectedTypeId))) {
      return calculateFormworkLabor(formworkArea, parseInt(selectedTypeId), includeBoards)
    }
    return null
  }, [formworkArea, selectedTypeId, includeBoards])

  // Оновлюємо батьківський компонент при зміні часу
  useEffect(() => {
    if (onFormworkHoursChange) {
      onFormworkHoursChange(laborCalculation?.total || null)
    }
  }, [laborCalculation, onFormworkHoursChange])

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const type = e.target.value
    setSelectedType(type)
    setSelectedPanelArea('')
  }

  const handlePanelAreaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const panelArea = e.target.value
    setSelectedPanelArea(panelArea)

    // Автоматично знаходимо ID для вибраного типу та площі
    if (selectedType && panelArea) {
      const norms = getFormworkNormsByTypeAndArea(selectedType, panelArea)
      if (norms) {
        setSelectedTypeId(norms.id.toString())
      }
    }
  }

  if (!formworkArea) {
    return (
      <div style={{padding: '1rem', marginBottom: '1rem', border: '1px solid #ddd', borderRadius: '6px', background: '#f9f9f9'}}>
        <p style={{color: '#666', margin: 0}}>
          Площа опалубки буде розраховується автоматично на основі розмірів фундаменту
        </p>
      </div>
    )
  }

  return (
    <div style={{padding: '1rem', marginBottom: '1rem', border: '1px solid #444', borderRadius: '6px', background: 'rgba(102, 126, 234, 0.05)'}}>
      <h4 style={{color: '#000000', marginBottom: '1rem'}}>Трудомісткість встановлення щитів опалубки</h4>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem'}}>
        <InputGroup>
          <label htmlFor="formworkType" style={{fontWeight: 500}}>
            Тип опалубки:
          </label>
          <select
            id="formworkType"
            value={selectedType}
            onChange={handleTypeChange}
            style={{
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #667eea',
              fontSize: '1rem',
              cursor: 'pointer'
            }}
          >
            <option value="">-- Виберіть тип --</option>
            {formworkTypesList.map(type => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </InputGroup>

        <InputGroup>
          <label htmlFor="panelArea" style={{fontWeight: 500}}>
            Площа панелей:
          </label>
          <select
            id="panelArea"
            value={selectedPanelArea}
            onChange={handlePanelAreaChange}
            disabled={!selectedType}
            style={{
              padding: '0.5rem',
              borderRadius: '4px',
              border: '1px solid #667eea',
              fontSize: '1rem',
              cursor: selectedType ? 'pointer' : 'not-allowed',
              opacity: selectedType ? 1 : 0.5
            }}
          >
            <option value="">-- Виберіть площу --</option>
            {panelAreasList.map(area => (
              <option key={area} value={area}>
                {area} m²
              </option>
            ))}
          </select>
        </InputGroup>
      </div>

      {selectedNorms && (
        <div style={{marginBottom: '1rem', padding: '1rem', background: 'rgba(102, 126, 234, 0.15)', borderRadius: '4px', borderLeft: '4px solid #667eea'}}>
          <h5 style={{color: '#333', margin: '0 0 0.5rem 0'}}>Норми трудомісткості:</h5>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.95rem', color: '#333'}}>
            <div>
              <strong>Установка щитів:</strong> {selectedNorms.installation} люд-год/м²
            </div>
            <div>
              <strong>Розбирання панелей:</strong> {selectedNorms.dismantling} люд-год/м²
            </div>
            {selectedNorms.dismantlingBoards && (
              <div>
                <strong>Розбирання дощок:</strong> {selectedNorms.dismantlingBoards} люд-год/м²
              </div>
            )}
          </div>

          {selectedNorms.dismantlingBoards && (
            <div style={{marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(0,0,0,0.1)'}}>
              <label style={{display: 'flex', alignItems: 'center', cursor: 'pointer', color: '#333', fontWeight: 500}}>
                <input
                  type="checkbox"
                  checked={includeBoards}
                  onChange={(e) => setIncludeBoards(e.target.checked)}
                  style={{marginRight: '0.5rem', cursor: 'pointer'}}
                />
                Включити розбирання дощок
              </label>
            </div>
          )}
        </div>
      )}

      {laborCalculation && (
        <div style={{padding: '1rem', background: 'rgba(76, 175, 80, 0.1)', borderRadius: '4px', borderLeft: '4px solid #4caf50'}}>
          <h5 style={{color: '#2e7d32', margin: '0 0 0.75rem 0'}}>Розраховані трудовитрати:</h5>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '0.75rem'}}>
            <div style={{padding: '0.75rem', background: 'white', borderRadius: '4px'}}>
              <div style={{fontSize: '0.85rem', color: '#666'}}>Установка щитів</div>
              <div style={{fontSize: '1.2rem', fontWeight: 600, color: '#2e7d32'}}>
                {laborCalculation.installation.toFixed(2)} люд-год
              </div>
              <div style={{fontSize: '0.8rem', color: '#999', marginTop: '0.25rem'}}>
                {formworkArea} м² × {selectedNorms?.installation}
              </div>
            </div>

            <div style={{padding: '0.75rem', background: 'white', borderRadius: '4px'}}>
              <div style={{fontSize: '0.85rem', color: '#666'}}>Розбирання панелей</div>
              <div style={{fontSize: '1.2rem', fontWeight: 600, color: '#2e7d32'}}>
                {laborCalculation.dismantling.toFixed(2)} люд-год
              </div>
              <div style={{fontSize: '0.8rem', color: '#999', marginTop: '0.25rem'}}>
                {formworkArea} м² × {selectedNorms?.dismantling}
              </div>
            </div>

            {laborCalculation.dismantlingBoards > 0 && (
              <div style={{padding: '0.75rem', background: 'white', borderRadius: '4px'}}>
                <div style={{fontSize: '0.85rem', color: '#666'}}>Розбирання дощок</div>
                <div style={{fontSize: '1.2rem', fontWeight: 600, color: '#2e7d32'}}>
                  {laborCalculation.dismantlingBoards.toFixed(2)} люд-год
                </div>
                <div style={{fontSize: '0.8rem', color: '#999', marginTop: '0.25rem'}}>
                  {formworkArea} м² × {selectedNorms?.dismantlingBoards}
                </div>
              </div>
            )}
          </div>

          <div style={{
            padding: '1rem',
            background: '#2e7d32',
            color: 'white',
            borderRadius: '4px',
            textAlign: 'center',
            marginTop: '1rem'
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
            <strong>Примітка:</strong> Для площі опалубки {formworkArea.toFixed(2)} м² з типом "{selectedType}" та площею панелей "{selectedPanelArea}"
          </div>
        </div>
      )}

      {selectedType && !selectedPanelArea && (
        <div style={{padding: '1rem', background: '#fff3cd', borderRadius: '4px', color: '#856404', borderLeft: '4px solid #ffc107'}}>
          Виберіть площу панелей для розрахунку трудомісткості
        </div>
      )}

      {!selectedType && (
        <div style={{padding: '1rem', background: '#f8f9fa', borderRadius: '4px', color: '#666', borderLeft: '4px solid #dee2e6'}}>
          Виберіть тип опалубки для розрахунку трудомісткості встановлення щитів
        </div>
      )}
    </div>
  )
}

export default FormworkLaborCalculator



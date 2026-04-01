import React, { useMemo } from 'react'

interface PayrollSummaryProps {
  earthworksLaborHours?: number | null
  concreteLayingHours?: number | null
  formworkHours?: number | null
  reinforcementMeshHours?: number | null
  hourlyRate?: number
  craneCost?: number | null
  materialsCost?: number | null
}

const PayrollSummary: React.FC<PayrollSummaryProps> = ({
  earthworksLaborHours = null,
  concreteLayingHours = null,
  formworkHours = null,
  reinforcementMeshHours = null,
  hourlyRate = 300,
  craneCost = null,
  materialsCost = null
}) => {
  const summary = useMemo(() => {
    const details: Array<{ name: string; hours: number | null; cost: number | null }> = [
      { name: 'Земляні роботи', hours: earthworksLaborHours, cost: earthworksLaborHours !== null ? earthworksLaborHours * hourlyRate : null },
      { name: 'Вкладання бетонної суміші', hours: concreteLayingHours, cost: concreteLayingHours !== null ? concreteLayingHours * hourlyRate : null },
      { name: 'Встановлення опалубки', hours: formworkHours, cost: formworkHours !== null ? formworkHours * hourlyRate : null },
      { name: 'Встановлення арматурних сіток', hours: reinforcementMeshHours, cost: reinforcementMeshHours !== null ? reinforcementMeshHours * hourlyRate : null }
    ]

    const totalHours = details.reduce((sum, item) => sum + (item.hours || 0), 0)
    const totalCost = details.reduce((sum, item) => sum + (item.cost || 0), 0)
    const totalWithCrane = craneCost !== null ? totalCost + craneCost : totalCost
    const grandTotal = totalWithCrane + (materialsCost || 0)

    return { details, totalHours, totalCost, craneCost, totalWithCrane, materialsCost, grandTotal }
  }, [earthworksLaborHours, concreteLayingHours, formworkHours, reinforcementMeshHours, hourlyRate, craneCost, materialsCost])

  // Показуємо компонент тільки якщо є хоча б одне значення
  const hasData = summary.totalHours > 0

  if (!hasData) {
    return (
      <div style={{ padding: '1rem', marginTop: '2rem', border: '1px solid #ddd', borderRadius: '6px', background: '#f9f9f9' }}>
        <p style={{ color: '#666', margin: 0 }}>
          Зарплата робітників буде розраховуватися автоматично на основі введених даних по виконаним роботам
        </p>
      </div>
    )
  }

  return (
    <div style={{
      padding: '1.5rem',
      marginTop: '2rem',
      border: '2px solid #4caf50',
      borderRadius: '6px',
      background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.1) 0%, rgba(56, 142, 60, 0.05) 100%)'
    }}>
      <h3 style={{ color: '#2e7d32', marginTop: 0, marginBottom: '1.5rem', fontSize: '1.3rem' }}>
        💰 Розрахунок зарплати робітників
      </h3>

      <div style={{
        marginBottom: '1rem',
        padding: '0.75rem',
        background: 'rgba(76, 175, 80, 0.1)',
        borderRadius: '4px',
        borderLeft: '4px solid #4caf50',
        color: '#2e7d32'
      }}>
        <div style={{ fontSize: '0.9rem' }}>
          Середня зарплата робітника: <strong>{hourlyRate} грн/год</strong>
        </div>
      </div>

      <div style={{
        background: 'white',
        borderRadius: '4px',
        overflow: 'hidden',
        marginBottom: '1rem',
        border: '1px solid #e0e0e0'
      }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse'
        }}>
          <thead>
            <tr style={{ background: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
              <th style={{
                padding: '0.75rem',
                textAlign: 'left',
                fontWeight: 600,
                color: '#333'
              }}>Вид роботи</th>
              <th style={{
                padding: '0.75rem',
                textAlign: 'right',
                fontWeight: 600,
                color: '#333'
              }}>Людино-години</th>
              <th style={{
                padding: '0.75rem',
                textAlign: 'right',
                fontWeight: 600,
                color: '#333'
              }}>Зарплата (грн)</th>
            </tr>
          </thead>
          <tbody>
            {summary.details.map((item, index) => {
              const hasValue = item.hours !== null && item.hours > 0
              return (
                <tr
                  key={index}
                  style={{
                    borderBottom: '1px solid #eee',
                    background: hasValue ? 'white' : '#fafafa',
                    opacity: hasValue ? 1 : 0.6
                  }}
                >
                  <td style={{
                    padding: '0.75rem',
                    color: '#333'
                  }}>
                    {item.name}
                  </td>
                  <td style={{
                    padding: '0.75rem',
                    textAlign: 'right',
                    color: hasValue ? '#2e7d32' : '#999',
                    fontWeight: hasValue ? 600 : 400
                  }}>
                    {hasValue ? item.hours!.toFixed(2) : '—'} год
                  </td>
                  <td style={{
                    padding: '0.75rem',
                    textAlign: 'right',
                    color: hasValue ? '#2e7d32' : '#999',
                    fontWeight: hasValue ? 600 : 400
                  }}>
                    {hasValue ? item.cost!.toFixed(2) : '—'} грн
                  </td>
                </tr>
              )
            })}
            {summary.craneCost !== null && summary.craneCost > 0 && (
              <tr
                style={{
                  borderBottom: '1px solid #eee',
                  background: '#fff3e0',
                  fontWeight: 600
                }}
              >
                <td style={{
                  padding: '0.75rem',
                  color: '#e65100'
                }}>
                  🏗️ Оренда крану
                </td>
                <td style={{
                  padding: '0.75rem',
                  textAlign: 'right',
                  color: '#999'
                }}>
                  —
                </td>
                <td style={{
                  padding: '0.75rem',
                  textAlign: 'right',
                  color: '#e65100',
                  fontWeight: 600
                }}>
                  {summary.craneCost.toFixed(2)} грн
                </td>
              </tr>
            )}
            {summary.materialsCost !== null && summary.materialsCost > 0 && (
              <tr
                style={{
                  borderBottom: '1px solid #eee',
                  background: '#f3e5f5',
                  fontWeight: 600
                }}
              >
                <td style={{
                  padding: '0.75rem',
                  color: '#6a1b9a'
                }}>
                  📦 Матеріали
                </td>
                <td style={{
                  padding: '0.75rem',
                  textAlign: 'right',
                  color: '#999'
                }}>
                  —
                </td>
                <td style={{
                  padding: '0.75rem',
                  textAlign: 'right',
                  color: '#6a1b9a',
                  fontWeight: 600
                }}>
                  {summary.materialsCost.toFixed(2)} грн
                </td>
              </tr>
            )}
          </tbody>
          <tfoot>
            <tr style={{
              background: '#2e7d32',
              color: 'white',
              fontWeight: 700,
              fontSize: '1.1rem'
            }}>
              <td style={{ padding: '1rem', textAlign: 'left' }}>Зарплата робітників</td>
              <td style={{ padding: '1rem', textAlign: 'right' }}>
                {summary.totalHours.toFixed(2)} год
              </td>
              <td style={{ padding: '1rem', textAlign: 'right' }}>
                {summary.totalCost.toFixed(2)} грн
              </td>
            </tr>
            {summary.craneCost !== null && summary.craneCost > 0 && (
              <tr style={{
                background: '#ff9800',
                color: 'white',
                fontWeight: 700,
                fontSize: '1.1rem'
              }}>
                <td style={{ padding: '1rem', textAlign: 'left' }} colSpan={2}>Вартість оренди крану</td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>
                  {summary.craneCost.toFixed(2)} грн
                </td>
              </tr>
            )}
            {summary.materialsCost !== null && summary.materialsCost > 0 && (
              <tr style={{
                background: '#7b1fa2',
                color: 'white',
                fontWeight: 700,
                fontSize: '1.1rem'
              }}>
                <td style={{ padding: '1rem', textAlign: 'left' }} colSpan={2}>Вартість матеріалів</td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>
                  {summary.materialsCost.toFixed(2)} грн
                </td>
              </tr>
            )}
            {(summary.craneCost !== null && summary.craneCost > 0) || (summary.materialsCost !== null && summary.materialsCost > 0) && (
              <tr style={{
                background: '#1565c0',
                color: 'white',
                fontWeight: 700,
                fontSize: '1.2rem'
              }}>
                <td style={{ padding: '1rem', textAlign: 'left' }} colSpan={2}>ЗАГАЛЬНА ВАРТІСТЬ</td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>
                  {summary.grandTotal.toFixed(2)} грн
                </td>
              </tr>
            )}
          </tfoot>
        </table>
      </div>

      <div style={{
        padding: '1rem',
        background: '#2e7d32',
        borderRadius: '4px',
        color: 'white',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Загальна зарплата робітників</div>
        <div style={{
          fontSize: '2rem',
          fontWeight: 700,
          letterSpacing: '0.5px'
        }}>
          {summary.totalCost.toFixed(2)} грн
        </div>
        <div style={{ fontSize: '0.85rem', marginTop: '0.5rem', opacity: 0.9 }}>
          ({summary.totalHours.toFixed(2)} людино-годин × {hourlyRate} грн/год)
        </div>
      </div>

      {summary.totalHours > 0 && (
        <div style={{
          marginTop: '1rem',
          padding: '0.75rem',
          background: 'rgba(76, 175, 80, 0.1)',
          borderRadius: '4px',
          fontSize: '0.9rem',
          color: '#2e7d32',
          borderLeft: '4px solid #4caf50'
        }}>
          <strong>Примітка:</strong> У розрахунку враховуються людино-години для земляних робіт, вкладання бетону, встановлення опалубки та арматурних сіток.
        </div>
      )}
    </div>
  )
}

export default PayrollSummary


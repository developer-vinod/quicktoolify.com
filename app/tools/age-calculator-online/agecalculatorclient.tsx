'use client'

import { useState } from 'react'

export default function AgeCalculatorClient() {
  const [birthDate, setBirthDate] = useState('')
  const [age, setAge] = useState<any>(null)

  const calculateAge = () => {
    if (!birthDate) {
      alert('Please select your date of birth')
      return
    }

    const today = new Date()
    const birth = new Date(birthDate)

    if (birth > today) {
      alert('Birth date cannot be in the future')
      return
    }

    let years = today.getFullYear() - birth.getFullYear()
    let months = today.getMonth() - birth.getMonth()
    let days = today.getDate() - birth.getDate()

    if (days < 0) {
      months--
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0)
      days += prevMonth.getDate()
    }

    if (months < 0) {
      years--
      months += 12
    }

    const totalDays = Math.floor((today.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24))
    const totalHours = Math.floor((today.getTime() - birth.getTime()) / (1000 * 60 * 60))
    const totalMinutes = Math.floor((today.getTime() - birth.getTime()) / (1000 * 60))

    setAge({
      years,
      months,
      days,
      totalDays,
      totalHours,
      totalMinutes,
      nextBirthday: calculateNextBirthday(birth),
    })
  }

  const calculateNextBirthday = (birthDate: Date) => {
    const today = new Date()
    let nextBday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate())

    if (nextBday < today) {
      nextBday = new Date(today.getFullYear() + 1, birthDate.getMonth(), birthDate.getDate())
    }

    const daysUntil = Math.ceil((nextBday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return daysUntil
  }

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2>Age Calculator</h2>

      <div style={{ marginBottom: '20px' }}>
        <label>
          <strong>Select Your Date of Birth:</strong>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            style={{
              marginTop: '8px',
              padding: '10px',
              width: '100%',
              fontSize: '16px',
              borderRadius: '4px',
              border: '1px solid #d1d5db',
            }}
          />
        </label>
      </div>

      <button
        onClick={calculateAge}
        style={{
          width: '100%',
          padding: '12px',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          fontWeight: 'bold',
          cursor: 'pointer',
          marginBottom: '20px',
        }}
      >
        Calculate Age
      </button>

      {age && (
        <div style={{ marginTop: '20px' }}>
          <h3>Your Age</h3>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '10px',
              marginBottom: '20px',
            }}
          >
            <div style={{ padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '4px', textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#059669' }}>{age.years}</div>
              <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>Years</div>
            </div>
            <div style={{ padding: '15px', backgroundColor: '#fef3c7', borderRadius: '4px', textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#d97706' }}>{age.months}</div>
              <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>Months</div>
            </div>
            <div style={{ padding: '15px', backgroundColor: '#dbeafe', borderRadius: '4px', textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#0284c7' }}>{age.days}</div>
              <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>Days</div>
            </div>
          </div>

          <div style={{ backgroundColor: '#f3f4f6', padding: '15px', borderRadius: '4px', marginBottom: '20px' }}>
            <h4>Additional Information:</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', fontSize: '14px' }}>
              <div>
                <strong>Total Days Lived:</strong>
                <div style={{ color: '#666', marginTop: '5px' }}>{age.totalDays.toLocaleString()}</div>
              </div>
              <div>
                <strong>Total Hours Lived:</strong>
                <div style={{ color: '#666', marginTop: '5px' }}>{age.totalHours.toLocaleString()}</div>
              </div>
              <div>
                <strong>Total Minutes Lived:</strong>
                <div style={{ color: '#666', marginTop: '5px' }}>{age.totalMinutes.toLocaleString()}</div>
              </div>
              <div>
                <strong>Days Until Birthday:</strong>
                <div style={{ color: '#059669', marginTop: '5px', fontWeight: 'bold' }}>{age.nextBirthday} days</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

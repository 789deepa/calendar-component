import React from 'react'
import DayCell from './DayCell'

const CalendarGrid = ({ currentMonth, selectedDate, notes, tags, onDateClick }) => {

  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()

  const today = new Date()
  const todayKey = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`

  const firstDay = new Date(year, month, 1).getDay()

  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const blanks = Array(firstDay).fill(null)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const allCells = [...blanks, ...days]

  const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="p-4">

      {/* Day headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {dayHeaders.map(d => (
          <div key={d} className="text-center text-xs text-slate-400 font-semibold py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-1">
        {allCells.map((day, index) => {
          const dateKey = day ? `${year}-${month + 1}-${day}` : null
          const isToday = dateKey === todayKey
          const isWeekend = index % 7 === 0 || index % 7 === 6

          return (
            <DayCell
              key={index}
              day={day}
              dateKey={dateKey}
              isToday={isToday}
              isWeekend={isWeekend}
              tag={tags[dateKey]}
              note={notes[dateKey]}
              isSelected={selectedDate === dateKey}
              onClick={onDateClick}
            />
          )
        })}
      </div>

    </div>
  )
}

export default CalendarGrid
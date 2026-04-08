import React, { useState, useEffect } from 'react'
import CalendarGrid from './CalendarGrid'
import NotePanel from './NotePanel'

const Calendar = () => {

  // ── STATE ──────────────────────────────────────────
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("calendar-notes")
    return saved ? JSON.parse(saved) : {}
})
  const [tags, setTags] = useState(() => {
    const saved = localStorage.getItem("calendar-tags")
    return saved ? JSON.parse(saved) : {}
})

  // ── LOCALSTORAGE: save on every change ─────────────
  useEffect(() => {
    localStorage.setItem("calendar-notes", JSON.stringify(notes))
  }, [notes])

  useEffect(() => {
    localStorage.setItem("calendar-tags", JSON.stringify(tags))
  }, [tags])

  // ── MONTH NAVIGATION ───────────────────────────────
  const prevMonth = () => {
    setCurrentMonth(new Date(
      currentMonth.getFullYear(), 
      currentMonth.getMonth() - 1
    ))
  }

  const nextMonth = () => {
    setCurrentMonth(new Date(
      currentMonth.getFullYear(), 
      currentMonth.getMonth() + 1
    ))
  }

  // ── HANDLERS ───────────────────────────────────────
  const handleDateClick = (dateKey) => {
    setSelectedDate(dateKey)
  }

  const handleNoteChange = (dateKey, value) => {
    setNotes(prev => ({ ...prev, [dateKey]: value }))
  }

  const handleTagChange = (dateKey, value) => {
    setTags(prev => ({ ...prev, [dateKey]: value }))
  }

  // ── MONTH DISPLAY NAME ─────────────────────────────
  const monthName = currentMonth.toLocaleDateString('en-US', { 
    month: 'long', 
    year: 'numeric' 
  })

  // ── RENDER ─────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col md:flex-row">

      {/* ── LEFT: Hero Section ── */}
      <div className="md:w-1/3 relative flex flex-col">

        {/* hero image */}
        <img
          src="/hero.jpg"
          alt="motivation"
          className="w-full h-64 md:h-full object-cover"
        />

        {/* overlay */}
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-between p-6">

          {/* month name on image */}
          <h1 className="text-white text-3xl font-bold tracking-wide">
            {monthName}
          </h1>

          {/* prev / next buttons */}
          <div className="flex gap-4">
            <button
              onClick={prevMonth}
              className="bg-white/20 hover:bg-white/30 text-white 
                px-4 py-2 rounded-lg transition-all backdrop-blur-sm"
            >
              ← Prev
            </button>
            <button
              onClick={nextMonth}
              className="bg-white/20 hover:bg-white/30 text-white 
                px-4 py-2 rounded-lg transition-all backdrop-blur-sm"
            >
              Next →
            </button>
          </div>

        </div>
      </div>

      {/* ── RIGHT: Calendar + Notes ── */}
      <div className="md:w-2/3 flex flex-col overflow-y-auto">

        {/* tag legend */}
        <div className="flex gap-3 px-6 pt-4 flex-wrap text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-400 inline-block"></span> Busy
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span> Vacation
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-yellow-400 inline-block"></span> Holiday
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-300 inline-block"></span> Note added
          </span>
        </div>

        {/* calendar grid */}
        <CalendarGrid
          currentMonth={currentMonth}
          selectedDate={selectedDate}
          notes={notes}
          tags={tags}
          onDateClick={handleDateClick}
        />

        {/* note panel */}
        <NotePanel
          selectedDate={selectedDate}
          note={notes[selectedDate]}
          tag={tags[selectedDate]}
          onNoteChange={handleNoteChange}
          onTagChange={handleTagChange}
        />

      </div>
    </div>
  )
}

export default Calendar
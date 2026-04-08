import React from 'react'

const NotePanel = ({ selectedDate, note, tag, onNoteChange, onTagChange }) => {

  // format date for display: "2026-4-8" → "April 8, 2026"
  const formatDate = (dateKey) => {
    if (!dateKey) return null
    const [year, month, day] = dateKey.split('-')
    const date = new Date(year, month - 1, day)
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    })
  }

  const tags = [
    { value: 'busy', label: '🔴 Busy' },
    { value: 'vacation', label: '🌴 Vacation' },
    { value: 'holiday', label: '🎉 Holiday' },
    { value: 'free', label: '⚪ Free' },
  ]

  // no date selected
  if (!selectedDate) return (
    <div className="p-6 text-center text-slate-500 italic">
      Click any date to add a reflection
    </div>
  )

  return (
    <div className="p-6 border-t border-slate-700">

      {/* selected date heading */}
      <h3 className="text-amber-400 font-semibold text-lg mb-4">
        {formatDate(selectedDate)}
      </h3>

      {/* tag selector */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {tags.map(t => (
          <button
            key={t.value}
            onClick={() => onTagChange(selectedDate, t.value)}
            className={`px-3 py-1 rounded-full text-sm transition-all
              ${tag === t.value 
                ? 'bg-amber-500 text-white' 
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* reflection textarea */}
      <textarea
        value={note || ''}
        onChange={(e) => onNoteChange(selectedDate, e.target.value)}
        placeholder="How are you feeling today?"
        rows={4}
        className="w-full bg-slate-800 text-slate-200 rounded-lg p-3 
          text-sm resize-none border border-slate-600 
          focus:outline-none focus:border-amber-400
          placeholder-slate-500"
      />

    </div>
  )
}

export default NotePanel
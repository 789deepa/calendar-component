import React from 'react';

const DayCell = ({ day, dateKey, isToday, isWeekend, tag, note, isSelected, onClick }) => {

    if (!day) return <div className="h-10"></div>

    const tagColor = {
        busy: "bg-red-400",
        vacation: "bg-green-400",
        holiday: "bg-yellow-400",
    }[tag] || ""

    const cellClasses = `
        h-10 w-full flex flex-col items-center justify-center
        rounded-lg cursor-pointer relative text-sm font-medium
        transition-all duration-200
        ${isSelected ? "bg-amber-500 text-white" : tagColor || (isWeekend ? "bg-slate-700" : "bg-slate-800")}
        ${isToday ? "ring-2 ring-amber-400" : ""}
        hover:opacity-80
        `

return (
    <div className={cellClasses} onClick={() => onClick(dateKey)}>
      <span>{day}</span>

      {note && (
        <span className="absolute bottom-1 w-1 h-1 rounded-full bg-amber-300"></span>
      )}
    </div>
    );
}

export default DayCell;
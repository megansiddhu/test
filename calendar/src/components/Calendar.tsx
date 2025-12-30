import React from "react";
import { getMonthName, generateCalendarDays } from "../utils/dateUtils";

interface CalendarProps {
  date: Date;
}

const Calendar: React.FC<CalendarProps> = ({ date }) => {
  const monthName = getMonthName(date);
  const year = date.getFullYear();
  const days = generateCalendarDays(date);
  const currentDay = date.getDate();

  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  return (
    <div className="inline-block bg-gray-900 text-gray-400 p-4 rounded">
      {/* Month and Year */}
      <div className="text-center mb-3 text-lg font-medium">
        {monthName} {year}
      </div>

      {/* Day Headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="w-8 text-center text-sm">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Days */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => (
          <div
            key={index}
            className={`w-8 h-8 flex items-center justify-center text-sm ${
              day === currentDay
                ? "bg-gray-700 rounded"
                : day === null
                ? ""
                : ""
            }`}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;

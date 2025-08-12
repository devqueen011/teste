import { ChevronLeft, ChevronRight } from "lucide-react";

export function Calendar() {
  const today = 12;
  const weekDays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

  const calendarDays = [
    [1, 2, 3, 4, 5, 6, 7],
    [8, 9, 10, 11, 12, 13, 14],
    [15, 16, 17, 18, 19, 20, 21],
    [22, 23, 24, 25, 26, 27, 28],
    [29, 30, 31, 1, 2, 3, 4],
    [5, 6, 7, 8, 9, 10, 11],
  ];

  return (
    <div className="w-full bg-white rounded border border-[#CED8E5]/60 p-4 mt-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-4">
        <ChevronLeft className="w-4 h-4 text-gray-600 cursor-pointer" />
        <span className="text-[#0C1E33] text-[10px] font-medium">
          January 2024
        </span>
        <ChevronRight className="w-4 h-4 text-gray-600 cursor-pointer" />
      </div>

      <div className="border-t border-[#CED8E5] pt-3">
        {/* Week Days */}
        <div className="grid grid-cols-7 gap-2 mb-3">
          {weekDays.map((day, index) => (
            <div key={day} className="text-center">
              <span
                className={`text-[9px] font-medium ${index >= 4 ? "text-[#25A7FB]" : "text-[#0C1E33]"}`}
              >
                {day}
              </span>
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="space-y-2">
          {calendarDays.map((week, weekIndex) => (
            <div key={weekIndex} className="grid grid-cols-7 gap-2">
              {week.map((day, dayIndex) => {
                const isToday = day === today && weekIndex === 1;
                const isWeekend = dayIndex >= 5;
                const isNextMonth = weekIndex >= 4 && day <= 11;
                const isPrevMonth = weekIndex === 0 && day >= 29;

                return (
                  <div
                    key={dayIndex}
                    className={`w-4 h-4 flex items-center justify-center text-[9px] rounded-sm cursor-pointer
                      ${
                        isToday
                          ? "bg-[#0C1E33] text-white font-semibold"
                          : isNextMonth || isPrevMonth
                            ? "text-[#BEC7CF]"
                            : isWeekend && !isNextMonth && !isPrevMonth
                              ? "text-[#25A7FB]"
                              : "text-[#737A83]"
                      }`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Date Info */}
      <div className="mt-4 pt-3 border-t border-[#CED8E5]">
        <div className="text-[#495D72] text-[8px] text-center">
          12 Jan 2023, Friday
        </div>
      </div>
    </div>
  );
}

import { Calendar } from "lucide-react";

export function ScheduleTab() {
  return (
    <div className="p-6 bg-white rounded-md border border-gray-200 w-full">
      <h2 className="text-lg font-semibold mb-4 text-[#0C1E33] flex items-center gap-2">
        <Calendar className="w-5 h-5 text-[#0C1E33]" />
        Schedule
      </h2>
      <div className="space-y-6">
        <div className="border-b pb-4">
          <div className="text-[15px] font-semibold text-[#262626] mb-1">Monday & Wednesday</div>
          <div className="text-[13px] text-[#495D72]">09:00 AM - 10:30 AM</div>
          <div className="text-[13px] text-[#495D72]">Design Studio A</div>
        </div>
        <div className="border-b pb-4">
          <div className="text-[15px] font-semibold text-[#262626] mb-1">Tuesday & Thursday</div>
          <div className="text-[13px] text-[#495D72]">01:30 PM - 03:00 PM</div>
          <div className="text-[13px] text-[#495D72]">Computer Lab 3</div>
        </div>
        <div className="border-b pb-4">
          <div className="text-[15px] font-semibold text-[#262626] mb-1">Monday & Saturday</div>
          <div className="text-[13px] text-[#495D72]">11:00 AM - 12:30 AM</div>
          <div className="text-[13px] text-[#495D72]">Design Lab 2</div>
        </div>
        <div>
          <div className="text-[15px] font-semibold text-[#262626] mb-1">Wednesday</div>
          <div className="text-[13px] text-[#495D72]">02:00 PM - 05:00 PM</div>
          <div className="text-[13px] text-[#495D72]">Animation Studio</div>
        </div>
      </div>
    </div>
  );
}

import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { ScheduleView } from "@/components/dashboard/ScheduleView";

export default function Schedule() {
  return (
    <div className="flex h-screen bg-white">
      {/* Left Sidebar */}
      <Sidebar activeItem="schedule" />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        <Header />
        <div className="flex-1 overflow-y-auto">
          <ScheduleView />
        </div>
      </div>
    </div>
  );
}

import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { HomeworksView } from "@/components/dashboard/HomeworksView";

export default function Homeworks() {
  return (
    <div className="flex h-screen bg-white">
      {/* Left Sidebar */}
      <Sidebar activeItem="homeworks" />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        <Header />
        <div className="flex-1 overflow-y-auto">
          <HomeworksView />
        </div>
      </div>
    </div>
  );
}

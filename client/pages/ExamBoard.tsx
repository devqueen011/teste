import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { ExamBoardView } from "@/components/dashboard/ExamBoardView";

export default function ExamBoard() {
  return (
    <div className="flex h-screen bg-white">
      {/* Left Sidebar */}
      <Sidebar activeItem="exam-board" />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        <Header />
        <div className="flex-1 overflow-y-auto">
          <ExamBoardView />
        </div>
      </div>
    </div>
  );
}

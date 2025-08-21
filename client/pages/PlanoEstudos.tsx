import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { PlanoEstudosView } from "@/components/dashboard/PlanoEstudosView";

export default function PlanoEstudos() {
  return (
    <div className="flex h-screen bg-white">
      {/* Left Sidebar */}
      <Sidebar activeItem="plano-estudos" />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        <Header />
        <div className="flex-1 overflow-y-auto">
          <PlanoEstudosView />
        </div>
      </div>
    </div>
  );
}

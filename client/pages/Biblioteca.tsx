import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { BibliotecaView } from "@/components/dashboard/BibliotecaView";

export default function Biblioteca() {
  return (
    <div className="flex h-screen bg-white">
      {/* Left Sidebar */}
      <Sidebar activeItem="biblioteca" />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        <Header />
        <div className="flex-1 overflow-y-auto">
          <BibliotecaView />
        </div>
      </div>
    </div>
  );
}

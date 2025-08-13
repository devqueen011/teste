import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Book,
  Calendar,
  FileText,
  TrendingUp,
  Users,
  DollarSign,
  Bell,
  Settings,
  LogOut,
  MessageSquare,
  ClipboardCheck,
  NotebookPen,
  BarChart3,
  Archive,
  CalendarCheck,
} from "lucide-react";

export function Sidebar({ activeItem = "dashboard" }: { activeItem?: string }) {
  const navigate = useNavigate();
  const location = useLocation();

  const getActiveTab = () => {
    if (location.pathname === "/") return "Painel";
    if (location.pathname === "/horario") return "Horário";
    if (location.pathname === "/exames") return "Exames";
    if (location.pathname === "/trabalhos") return "Trabalhos";
    if (location.pathname === "/notas") return "Notas";
    if (location.pathname === "/cadeiras") return "Cadeiras Inscritas";
    if (location.pathname === "/plano-estudos") return "Plano de Estudos";
    if (location.pathname === "/presencas") return "Presenças";
    if (location.pathname === "/biblioteca") return "Biblioteca";
    return "Painel";
  };

  const activeTab = getActiveTab();

  const tabs = [
    { icon: Calendar, label: "Horário", path: "/horario" },
    { icon: NotebookPen, label: "Exames", path: "/exames" },
    { icon: ClipboardCheck, label: "Trabalhos", path: "/trabalhos" },
    { icon: TrendingUp, label: "Notas", path: "/notas" },
    { icon: Book, label: "Cadeiras Inscritas", path: "/cadeiras" },
    { icon: Archive, label: "Plano de Estudos", path: "/plano-estudos" },
    { icon: CalendarCheck, label: "Presenças", path: "/presencas" },
    { icon: Book, label: "Biblioteca", path: "/biblioteca" },
  ];
  return (
    <div
      className="w-[250px] h-screen bg-white flex flex-col overflow-hidden border-r border-[#CED8E5]"
      style={{ borderRightWidth: "0.5px", fontSize: "15px" }}
    >
      {/* Logo */}
      <div className="flex items-center justify-center px-6 py-4 mt-4">
        <img
          src="/unidesk-logo.png"
          alt="Unidesk Logo"
          className="h-20 w-auto"
        />
      </div>

      {/* Dashboard Active Item */}
      <div className="mt-6 px-6">
        <button
          className={`flex items-center gap-3 py-3 px-4 w-full transition-colors relative`}
          style={{
            color: activeTab === "Painel" ? "#3D3D3C" : "#757574",
            fontWeight: "bold",
          }}
          onClick={() => navigate("/")}
        >
          {activeTab === "Painel" && (
            <span
              style={{
                position: "absolute",
                left: 0,
                top: "50%",
                transform: "translateY(-50%)",
                width: "22px",
                height: "70%",
                background:
                  "linear-gradient(90deg, #DEE70B 55%, rgba(222,231,11,0) 100%)",
                borderTopLeftRadius: "16px",
                borderBottomLeftRadius: "16px",
              }}
            />
          )}
          <svg
            viewBox="0 0 21 20"
            fill="currentColor"
            className="w-5 h-5"
            style={{ color: activeTab === "Painel" ? "#3D3D3C" : "#757574" }}
          >
            <path d="M18.1398 9.11416V3.52494C18.1398 2.29203 17.6138 1.79886 16.3069 1.79886H12.9863C11.6794 1.79886 11.1533 2.29203 11.1533 3.52494V9.11416C11.1533 10.3471 11.6794 10.8402 12.9863 10.8402H16.3069C17.6138 10.8402 18.1398 10.3471 18.1398 9.11416Z" />
            <path d="M9.50935 10.9224V16.5117C9.50935 17.7446 8.98331 18.2377 7.67642 18.2377H4.35576C3.04887 18.2377 2.52283 17.7446 2.52283 16.5117V10.9224C2.52283 9.68952 3.04887 9.19635 4.35576 9.19635H7.67642C8.98331 9.19635 9.50935 9.68952 9.50935 10.9224Z" />
            <path d="M18.1398 16.5117V14.2102C18.1398 12.9773 17.6138 12.4841 16.3069 12.4841H12.9863C11.6794 12.4841 11.1533 12.9773 11.1533 14.2102V16.5117C11.1533 17.7446 11.6794 18.2377 12.9863 18.2377H16.3069C17.6138 18.2377 18.1398 17.7446 18.1398 16.5117Z" />
            <path d="M9.50935 5.82639V3.52494C9.50935 2.29203 8.98331 1.79886 7.67642 1.79886H4.35576C3.04887 1.79886 2.52283 2.29203 2.52283 3.52494V5.82639C2.52283 7.0593 3.04887 7.55247 4.35576 7.55247H7.67642C8.98331 7.55247 9.50935 7.0593 9.50935 5.82639Z" />
          </svg>
          <span className="text-[14px] font-semibold">Painel</span>
        </button>
      </div>

      {/* Navigation Sections - Main Content */}
      <div className="flex-1 px-6 mt-8">
        <hr className="border-t border-[#3D3D3C] opacity-20 mb-6" />
        {/* Academic Section */}
        <div className="mb-8">
          <h3 className="text-white/70 text-[10px] font-medium uppercase mb-6">
            <h3 className="text-[#262626] text-[10px] font-medium uppercase mb-6">
              Académico
            </h3>
          </h3>
          <div className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.label}
                className={`flex items-center gap-3 py-2.5 px-4 w-full transition-colors relative`}
                style={{
                  color: activeTab === tab.label ? "#3D3D3C" : "#757574",
                  fontWeight: activeTab === tab.label ? "bold" : "normal",
                }}
                onClick={() => (tab.path !== "#" ? navigate(tab.path) : null)}
              >
                {activeTab === tab.label && (
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: "22px",
                      height: "70%",
                      background:
                        "linear-gradient(90deg, #DEE70B 55%, rgba(222,231,11,0) 100%)",
                      borderTopLeftRadius: "16px",
                      borderBottomLeftRadius: "16px",
                    }}
                  />
                )}
                <tab.icon
                  className="w-5 h-5"
                  style={{
                    color: activeTab === tab.label ? "#3D3D3C" : "#757574",
                  }}
                />
                <span className="text-[14px] font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Rodapé: Settings e Logout */}
      <div className="px-6 pb-6 pt-6 mt-auto">
        <hr className="border-t border-[#CED8E5] opacity-100 mb-6" />
        <h3 className="text-[#262626] text-[10px] font-medium uppercase mb-6">
          DEFINIÇÕES
        </h3>
        <div className="space-y-1">
          <button className="flex items-center gap-3 py-2.5 px-4 w-full transition-colors text-[#757574] hover:text-[#3D3D3C]">
            <Settings className="w-5 h-5" />
            <span className="text-[13px] font-medium">Definições</span>
          </button>
          <button className="flex items-center gap-3 py-2.5 px-4 w-full transition-colors text-[#757574] hover:text-[#3D3D3C]">
            <LogOut className="w-5 h-5" />
            <span className="text-[13px] font-medium">Sair</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function NavItem({ icon: Icon, label }: { icon: any; label: string }) {
  return (
    <div className="flex items-center gap-3 py-2.5 px-4 rounded-md hover:bg-gray-100 cursor-pointer transition-colors">
      <Icon className="w-5 h-5 text-[#262626]" />
      <span className="text-[#262626] text-[12px] font-medium">{label}</span>
    </div>
  );
}

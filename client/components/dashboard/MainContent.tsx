import { CourseCards } from "@/components/dashboard/CourseCards";
import { ExamBoard } from "@/components/dashboard/ExamBoard";
import { ArrowRight, Book } from "lucide-react";

export function MainContent() {
  return (
    <div className="flex-1">
      {/* Hero Section */}
  <div className="bg-white px-6 py-8 relative">
        <div style={{position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none'}}>
          <img src="/loader.png" alt="" style={{position: 'absolute', left: 0, top: 0, height: '100%', width: '100%', objectFit: 'cover', opacity: 0.35}} />
        </div>
        {/* Welcome Message */}
        <div className="flex items-center gap-2 mb-6">
          <span className="text-lg">👋</span>
          <h1 className="text-[#0C1E33] text-lg font-normal">
            Bem-vindo ao seu painel académico!
          </h1>
        </div>

        {/* Get Involved Section */}
        <div className="max-w-2xl">
          <h2 className="text-[#0C1E33] text-lg font-semibold mb-4">
            Licenciatura em Engenharia Informática
          </h2>
          <p className="text-[#495D72] text-[16px] mb-6 leading-relaxed">
            Bem-vindo ao seu sistema de gestão académica! Aqui pode acompanhar o seu progresso no curso,
            gerir apontamentos, consultar notas e exames, e organizar os seus estudos de forma eficiente.
          </p>
          <button className="inline-flex items-center gap-3 bg-transparent text-[#0C1E33] px-4 py-2 rounded text-[16px] font-medium hover:text-[#D7CE07] transition-colors">
            Ver Estatísticas Completas
            <ArrowRight className="w-5 h-5 text-[#9F8C09]" />
          </button>
        </div>

        {/* SVG decorativo à direita */}
      </div>

      {/* Course Progress */}
      <div className="px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Book className="w-5 h-5 text-[#0C1E33]" />
            <h2 className="text-[#0C1E33] text-[16px] font-medium">
              Cadeiras Inscritas
            </h2>
          </div>
          <button className="text-[#2F80ED] text-[15px] font-medium flex items-center gap-2">
            Ver todas
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <CourseCards />
      </div>

      {/* Exam Board */}
      <div className="px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 text-[#0C1E33]">
              <svg viewBox="0 0 21 20" fill="currentColor">
                <path d="M11.3617 16.6729C11.5875 16.7255 11.6082 17.0212 11.3883 17.0946V17.0946L10.0896 17.522C6.82648 18.5741 5.10862 17.6946 4.04831 14.4315L2.99622 11.1848C1.94413 7.92167 2.81539 6.19558 6.07851 5.1435L6.50921 5.00086C6.84034 4.8912 7.16259 5.22332 7.06857 5.55922C7.02196 5.72573 6.97713 5.89949 6.93333 6.08051L6.12783 9.52446C5.22369 13.3958 6.54702 15.5329 10.4184 16.4534L11.3617 16.6729Z" />
                <path d="M15.0542 2.90781L13.6815 2.58726C10.9363 1.93792 9.30059 2.47218 8.33891 4.46129C8.09233 4.96268 7.89506 5.57091 7.73067 6.26957L6.92517 9.71351C6.11966 13.1492 7.17997 14.8424 10.6075 15.6562L11.9883 15.9849C12.4651 16.1 12.9089 16.174 13.3199 16.2069C15.8844 16.4535 17.2488 15.2534 17.9392 12.2862L18.7447 8.85047C19.5502 5.41474 18.4981 3.71332 15.0542 2.90781Z" />
              </svg>
            </div>
            <h2 className="text-[#0C1E33] text-[13px] font-medium">
              Calendário de Exames
            </h2>
          </div>
          <button className="text-[#2F80ED] text-[12px] font-medium flex items-center gap-2">
            Ver todos
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <ExamBoard />
      </div>
    </div>
  );
}

import { useState } from "react";
import {
  Clock,
  MapPin,
  User,
  Filter,
  Download,
  Plus,
  CalendarDays,
  FileText,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

interface Exame {
  id: number;
  cadeira: string;
  codigo: string;
  professor: string;
  data: string;
  hora: string;
  local: string;
  tipo: "Exame Final" | "Exame de Recurso" | "Teste" | "Defesa de Projeto";
  estado: "agendado" | "concluido" | "em-curso";
  duracao: string;
  materiaisPermitidos: string[];
  epocaExame: "Normal" | "Recurso" | "Especial";
}

const examesData: Exame[] = [
  {
    id: 1,
    cadeira: "Programação II",
    codigo: "PROG2",
    professor: "Prof. Dr. António Silva",
    data: "2024-02-15",
    hora: "09:00 - 12:00",
    local: "Anfiteatro A1",
    tipo: "Exame Final",
    estado: "agendado",
    duracao: "3 horas",
    materiaisPermitidos: ["Calculadora científica", "Cartão de estudante", "Caneta azul"],
    epocaExame: "Normal",
  },
  {
    id: 2,
    cadeira: "Estruturas de Dados",
    codigo: "ED",
    professor: "Prof. Dra. Maria Santos",
    data: "2024-02-18",
    hora: "14:00 - 17:00",
    local: "Laboratório de Informática 2",
    tipo: "Exame Final",
    estado: "agendado",
    duracao: "3 horas",
    materiaisPermitidos: ["Computador fornecido", "Cartão de estudante"],
    epocaExame: "Normal",
  },
  {
    id: 3,
    cadeira: "Bases de Dados",
    codigo: "BD",
    professor: "Prof. Dr. João Pereira",
    data: "2024-01-28",
    hora: "09:30 - 12:30",
    local: "Anfiteatro B2",
    tipo: "Exame Final",
    estado: "concluido",
    duracao: "3 horas",
    materiaisPermitidos: ["Cartão de estudante", "Caneta", "Material de apoio (1 folha A4)"],
    epocaExame: "Normal",
  },
  {
    id: 4,
    cadeira: "Sistemas Operativos",
    codigo: "SO",
    professor: "Prof. Dr. Rui Costa",
    data: "2024-02-22",
    hora: "10:00 - 13:00",
    local: "Laboratório de Sistemas",
    tipo: "Exame Final",
    estado: "agendado",
    duracao: "3 horas",
    materiaisPermitidos: ["Computador fornecido", "Documentação oficial", "Cartão de estudante"],
    epocaExame: "Normal",
  },
  {
    id: 5,
    cadeira: "Matemática Discreta",
    codigo: "MD",
    professor: "Prof. Dra. Ana Rodrigues",
    data: "2024-01-25",
    hora: "14:30 - 16:30",
    local: "Sala 301",
    tipo: "Teste",
    estado: "concluido",
    duracao: "2 horas",
    materiaisPermitidos: ["Calculadora científica", "Cartão de estudante", "Lápis e borracha"],
    epocaExame: "Normal",
  },
  {
    id: 6,
    cadeira: "Programação II",
    codigo: "PROG2",
    professor: "Prof. Dr. António Silva",
    data: "2024-03-08",
    hora: "09:00 - 12:00",
    local: "Anfiteatro A1",
    tipo: "Exame de Recurso",
    estado: "agendado",
    duracao: "3 horas",
    materiaisPermitidos: ["Calculadora científica", "Cartão de estudante", "Caneta azul"],
    epocaExame: "Recurso",
  },
  {
    id: 7,
    cadeira: "Projeto de Engenharia de Software",
    codigo: "PES",
    professor: "Prof. Dr. Carlos Mendes",
    data: "2024-02-25",
    hora: "15:00 - 16:00",
    local: "Sala de Reuniões 1",
    tipo: "Defesa de Projeto",
    estado: "agendado",
    duracao: "1 hora",
    materiaisPermitidos: ["Laptop pessoal", "Projeto impresso", "Cartão de estudante"],
    epocaExame: "Normal",
  },
];

export function ExamBoardView() {
  const [filtroSelecionado, setFiltroSelecionado] = useState("todos");
  const [exameSelecionado, setExameSelecionado] = useState<Exame | null>(null);

  const getCorEstado = (estado: string) => {
    switch (estado) {
      case "agendado":
        return "text-[#D7CE07] bg-[#D7CE07]/10";
      case "concluido":
        return "text-green-600 bg-green-50";
      case "em-curso":
        return "text-blue-600 bg-blue-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getCorTipo = (tipo: string) => {
    switch (tipo) {
      case "Exame Final":
        return "text-red-600 bg-red-50";
      case "Exame de Recurso":
        return "text-orange-600 bg-orange-50";
      case "Teste":
        return "text-blue-600 bg-blue-50";
      case "Defesa de Projeto":
        return "text-purple-600 bg-purple-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getCorEpoca = (epoca: string) => {
    switch (epoca) {
      case "Normal":
        return "text-green-600 bg-green-50";
      case "Recurso":
        return "text-orange-600 bg-orange-50";
      case "Especial":
        return "text-purple-600 bg-purple-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const examesFiltrados = examesData.filter(exame => {
    if (filtroSelecionado === "todos") return true;
    return exame.estado === filtroSelecionado;
  });

  const getDiasAteExame = (dataExame: string) => {
    const hoje = new Date();
    const dataExameObj = new Date(dataExame);
    const diffTime = dataExameObj.getTime() - hoje.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="p-6">
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-base font-semibold text-[#0C1E33] flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#D7CE07]" />
            Calendário de Exames
          </h1>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-1.5 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 text-sm font-medium">
              <Plus className="w-3.5 h-3.5" />
              Agendar Exame
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 border border-[#CED8E5] rounded-md text-[#495D72] hover:bg-gray-50 text-sm">
              <Filter className="w-3.5 h-3.5" />
              Filtrar
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-[#0C1E33] text-white rounded-md hover:bg-[#0C1E33]/90 text-sm font-medium">
              <Download className="w-3.5 h-3.5" />
              Exportar
            </button>
          </div>
        </div>

        {/* Tabs de Filtro */}
        <div className="flex items-center gap-2 mb-6">
          {[
            { key: "todos", label: "Todos os Exames" },
            { key: "agendado", label: "Agendados" },
            { key: "concluido", label: "Concluídos" },
            { key: "em-curso", label: "Em Curso" },
          ].map((filtro) => (
            <button
              key={filtro.key}
              onClick={() => setFiltroSelecionado(filtro.key)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filtroSelecionado === filtro.key
                  ? "bg-[#D7CE07] text-[#0C1E33]"
                  : "bg-gray-100 text-[#495D72] hover:bg-gray-200"
              }`}
            >
              {filtro.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de Cards de Exames */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {examesFiltrados.map((exame) => {
          const diasAteExame = getDiasAteExame(exame.data);
          
          return (
            <div
              key={exame.id}
              className="bg-white border border-[#CED8E5] rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setExameSelecionado(exame)}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-[#0C1E33] text-base mb-1">
                    {exame.cadeira}
                  </h3>
                  <p className="text-[#495D72] text-sm">{exame.codigo}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium ${getCorTipo(
                      exame.tipo
                    )}`}
                  >
                    {exame.tipo}
                  </span>
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium ${getCorEpoca(
                      exame.epocaExame
                    )}`}
                  >
                    Época {exame.epocaExame}
                  </span>
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium ${getCorEstado(
                      exame.estado
                    )}`}
                  >
                    {exame.estado === "agendado" && <AlertCircle className="w-3 h-3 inline mr-1" />}
                    {exame.estado === "concluido" && <CheckCircle className="w-3 h-3 inline mr-1" />}
                    {exame.estado === "agendado" ? "Agendado" :
                     exame.estado === "concluido" ? "Concluído" : "Em Curso"}
                  </span>
                </div>
              </div>

              {/* Detalhes */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#495D72] text-sm">
                  <CalendarDays className="w-4 h-4" />
                  <span>{new Date(exame.data).toLocaleDateString('pt-PT')}</span>
                  {exame.estado === "agendado" && diasAteExame >= 0 && (
                    <span className={`ml-2 text-xs px-2 py-1 rounded ${
                      diasAteExame <= 3 ? "bg-red-100 text-red-600" :
                      diasAteExame <= 7 ? "bg-yellow-100 text-yellow-600" :
                      "bg-green-100 text-green-600"
                    }`}>
                      {diasAteExame === 0 ? "Hoje" :
                       diasAteExame === 1 ? "Amanhã" :
                       `${diasAteExame} dias`}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-[#495D72] text-sm">
                  <Clock className="w-4 h-4" />
                  <span>{exame.hora} ({exame.duracao})</span>
                </div>
                <div className="flex items-center gap-2 text-[#495D72] text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>{exame.local}</span>
                </div>
                <div className="flex items-center gap-2 text-[#495D72] text-sm">
                  <User className="w-4 h-4" />
                  <span>{exame.professor}</span>
                </div>
              </div>

              {/* Materiais Permitidos */}
              <div className="mt-4 pt-4 border-t border-[#CED8E5]">
                <p className="text-xs font-medium text-[#495D72] mb-2">Materiais Permitidos:</p>
                <div className="flex flex-wrap gap-1">
                  {exame.materiaisPermitidos.slice(0, 2).map((material, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-[#F4F6F7] text-[#495D72] text-xs rounded"
                    >
                      {material}
                    </span>
                  ))}
                  {exame.materiaisPermitidos.length > 2 && (
                    <span className="px-2 py-1 bg-[#F4F6F7] text-[#495D72] text-xs rounded">
                      +{exame.materiaisPermitidos.length - 2} mais
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Próximos Exames */}
      <div className="bg-white border border-[#CED8E5] rounded-lg p-6 mb-6">
        <h3 className="text-base font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
          <div className="w-1 h-6 bg-[#D7CE07] rounded"></div>
          Próximos 7 Dias
        </h3>
        <div className="space-y-4">
          {examesData
            .filter((exame) => exame.estado === "agendado" && getDiasAteExame(exame.data) <= 7 && getDiasAteExame(exame.data) >= 0)
            .sort((a, b) => new Date(a.data).getTime() - new Date(b.data).getTime())
            .slice(0, 4)
            .map((exame) => {
              const diasAteExame = getDiasAteExame(exame.data);
              
              return (
                <div
                  key={exame.id}
                  className="flex items-center justify-between p-4 bg-[#F4F6F7] rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#D7CE07]/20 rounded-lg flex items-center justify-center">
                      <CalendarDays className="w-6 h-6 text-[#D7CE07]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#0C1E33] text-sm">
                        {exame.cadeira}
                      </h4>
                      <p className="text-[#495D72] text-sm">
                        {new Date(exame.data).toLocaleDateString('pt-PT')} • {exame.hora}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span
                      className={`px-2 py-1 rounded-md text-xs font-medium ${getCorTipo(
                        exame.tipo
                      )}`}
                    >
                      {exame.tipo}
                    </span>
                    <p className="text-[#495D72] text-sm mt-1">{exame.local}</p>
                    <p className={`text-xs mt-1 font-medium ${
                      diasAteExame <= 1 ? "text-red-600" :
                      diasAteExame <= 3 ? "text-orange-600" :
                      "text-green-600"
                    }`}>
                      {diasAteExame === 0 ? "Hoje" :
                       diasAteExame === 1 ? "Amanhã" :
                       `${diasAteExame} dias`}
                    </p>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* Resumo por Época */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {["Normal", "Recurso", "Especial"].map((epoca) => {
          const examesEpoca = examesData.filter(e => e.epocaExame === epoca);
          const agendados = examesEpoca.filter(e => e.estado === "agendado").length;
          const concluidos = examesEpoca.filter(e => e.estado === "concluido").length;
          
          return (
            <div key={epoca} className="bg-white border border-[#CED8E5] rounded-lg p-6">
              <h3 className="text-base font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
                <div className={`w-1 h-6 rounded ${
                  epoca === "Normal" ? "bg-green-500" :
                  epoca === "Recurso" ? "bg-orange-500" :
                  "bg-purple-500"
                }`}></div>
                Época de {epoca}
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[#495D72]">Agendados</span>
                  <span className="font-semibold text-[#0C1E33]">{agendados}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#495D72]">Concluídos</span>
                  <span className="font-semibold text-[#0C1E33]">{concluidos}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#495D72]">Total</span>
                  <span className="font-semibold text-[#0C1E33]">{examesEpoca.length}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal de Detalhes do Exame */}
      {exameSelecionado && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-[#0C1E33]">
                {exameSelecionado.cadeira} - {exameSelecionado.tipo}
              </h3>
              <button
                onClick={() => setExameSelecionado(null)}
                className="text-[#495D72] hover:text-[#0C1E33] text-xl"
              >
                ×
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-[#0C1E33] mb-3">Informações do Exame</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Código:</span>
                    <span className="text-[#0C1E33]">{exameSelecionado.codigo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Professor:</span>
                    <span className="text-[#0C1E33]">{exameSelecionado.professor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Data:</span>
                    <span className="text-[#0C1E33]">{new Date(exameSelecionado.data).toLocaleDateString('pt-PT')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Hora:</span>
                    <span className="text-[#0C1E33]">{exameSelecionado.hora}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Local:</span>
                    <span className="text-[#0C1E33]">{exameSelecionado.local}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Duração:</span>
                    <span className="text-[#0C1E33]">{exameSelecionado.duracao}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Época:</span>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${getCorEpoca(exameSelecionado.epocaExame)}`}>
                      {exameSelecionado.epocaExame}
                    </span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-[#0C1E33] mb-3">Materiais Permitidos</h4>
                <div className="space-y-2">
                  {exameSelecionado.materiaisPermitidos.map((material, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#D7CE07] rounded-full"></div>
                      <span className="text-sm text-[#0C1E33]">{material}</span>
                    </div>
                  ))}
                </div>
                
                {exameSelecionado.estado === "agendado" && (
                  <div className="mt-6">
                    <h4 className="font-semibold text-[#0C1E33] mb-3">Instruções Importantes</h4>
                    <div className="bg-[#F4F6F7] p-4 rounded-lg">
                      <ul className="text-sm text-[#495D72] space-y-1">
                        <li>• Chegue 15 minutos antes do início</li>
                        <li>• Traga o cartão de estudante válido</li>
                        <li>• Desligue dispositivos eletrónicos</li>
                        <li>• Não é permitido sair nos primeiros 30 minutos</li>
                        <li>• Consulte o regulamento de avaliação</li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-[#CED8E5]">
              <button
                onClick={() => setExameSelecionado(null)}
                className="px-4 py-2 text-[#495D72] border border-[#CED8E5] rounded-md hover:bg-gray-50"
              >
                Fechar
              </button>
              {exameSelecionado.estado === "agendado" && (
                <button className="px-4 py-2 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 font-medium">
                  Adicionar ao Calendário
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import {
  CalendarCheck,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Calendar,
  User,
  MapPin,
  Filter,
  Download,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";

interface Presenca {
  id: number;
  cadeiraId: number;
  cadeira: string;
  codigo: string;
  data: string;
  horaInicio: string;
  horaFim: string;
  professor: string;
  sala: string;
  tipo: "Teórica" | "Prática" | "Laboratorial" | "Seminário";
  estado: "presente" | "falta" | "falta-justificada" | "atraso";
  observacoes?: string;
}

interface CadeiraPresencas {
  id: number;
  nome: string;
  codigo: string;
  professor: string;
  totalAulas: number;
  presencas: number;
  faltas: number;
  faltasJustificadas: number;
  atrasos: number;
  percentualPresencas: number;
  limiteMinimo: number;
  situacao: "adequada" | "atencao" | "critica";
}

const presencasData: Presenca[] = [
  {
    id: 1,
    cadeiraId: 1,
    cadeira: "Programação II",
    codigo: "PROG2",
    data: "2024-01-22",
    horaInicio: "08:30",
    horaFim: "10:00",
    professor: "Prof. Dr. António Silva",
    sala: "Laboratório de Informática 1",
    tipo: "Prática",
    estado: "presente",
  },
  {
    id: 2,
    cadeiraId: 1,
    cadeira: "Programação II",
    codigo: "PROG2",
    data: "2024-01-20",
    horaInicio: "08:30",
    horaFim: "10:00",
    professor: "Prof. Dr. António Silva",
    sala: "Laboratório de Informática 1",
    tipo: "Teórica",
    estado: "presente",
  },
  {
    id: 3,
    cadeiraId: 2,
    cadeira: "Estruturas de Dados",
    codigo: "ED",
    data: "2024-01-19",
    horaInicio: "14:00",
    horaFim: "15:30",
    professor: "Prof. Dra. Maria Santos",
    sala: "Laboratório de Informática 2",
    tipo: "Laboratorial",
    estado: "falta",
    observacoes: "Consulta médica",
  },
  {
    id: 4,
    cadeiraId: 3,
    cadeira: "Bases de Dados",
    codigo: "BD",
    data: "2024-01-18",
    horaInicio: "16:00",
    horaFim: "17:30",
    professor: "Prof. Dr. João Pereira",
    sala: "Sala 301",
    tipo: "Teórica",
    estado: "atraso",
    observacoes: "Chegada 15 min atrasada",
  },
  {
    id: 5,
    cadeiraId: 4,
    cadeira: "Sistemas Operativos",
    codigo: "SO",
    data: "2024-01-17",
    horaInicio: "10:30",
    horaFim: "12:00",
    professor: "Prof. Dr. Rui Costa",
    sala: "Laboratório de Sistemas",
    tipo: "Prática",
    estado: "presente",
  },
  {
    id: 6,
    cadeiraId: 5,
    cadeira: "Matemática Discreta",
    codigo: "MD",
    data: "2024-01-16",
    horaInicio: "14:30",
    horaFim: "16:00",
    professor: "Prof. Dra. Ana Rodrigues",
    sala: "Anfiteatro A1",
    tipo: "Teórica",
    estado: "falta-justificada",
    observacoes: "Atestado médico apresentado",
  },
];

const cadeiraPresencasData: CadeiraPresencas[] = [
  {
    id: 1,
    nome: "Programação II",
    codigo: "PROG2",
    professor: "Prof. Dr. António Silva",
    totalAulas: 45,
    presencas: 42,
    faltas: 2,
    faltasJustificadas: 1,
    atrasos: 0,
    percentualPresencas: 93.3,
    limiteMinimo: 75,
    situacao: "adequada",
  },
  {
    id: 2,
    nome: "Estruturas de Dados",
    codigo: "ED",
    professor: "Prof. Dra. Maria Santos",
    totalAulas: 30,
    presencas: 26,
    faltas: 3,
    faltasJustificadas: 1,
    atrasos: 0,
    percentualPresencas: 86.7,
    limiteMinimo: 75,
    situacao: "adequada",
  },
  {
    id: 3,
    nome: "Bases de Dados",
    codigo: "BD",
    professor: "Prof. Dr. João Pereira",
    totalAulas: 30,
    presencas: 22,
    faltas: 6,
    faltasJustificadas: 2,
    atrasos: 2,
    percentualPresencas: 73.3,
    limiteMinimo: 75,
    situacao: "critica",
  },
  {
    id: 4,
    nome: "Sistemas Operativos",
    codigo: "SO",
    professor: "Prof. Dr. Rui Costa",
    totalAulas: 30,
    presencas: 24,
    faltas: 4,
    faltasJustificadas: 2,
    atrasos: 0,
    percentualPresencas: 80.0,
    limiteMinimo: 75,
    situacao: "atencao",
  },
  {
    id: 5,
    nome: "Matemática Discreta",
    codigo: "MD",
    professor: "Prof. Dra. Ana Rodrigues",
    totalAulas: 45,
    presencas: 40,
    faltas: 3,
    faltasJustificadas: 2,
    atrasos: 0,
    percentualPresencas: 88.9,
    limiteMinimo: 75,
    situacao: "adequada",
  },
];

export function PresencasView() {
  const [filtroSemana, setFiltroSemana] = useState("todas");
  const [filtroCadeira, setFiltroCadeira] = useState("todas");
  const [cadeiraSelecionada, setCadeiraSelecionada] = useState<CadeiraPresencas | null>(null);

  const getCorEstado = (estado: string) => {
    switch (estado) {
      case "presente":
        return "text-green-600 bg-green-50";
      case "falta":
        return "text-red-600 bg-red-50";
      case "falta-justificada":
        return "text-blue-600 bg-blue-50";
      case "atraso":
        return "text-orange-600 bg-orange-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getIconeEstado = (estado: string) => {
    switch (estado) {
      case "presente":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "falta":
        return <XCircle className="w-4 h-4 text-red-600" />;
      case "falta-justificada":
        return <CheckCircle className="w-4 h-4 text-blue-600" />;
      case "atraso":
        return <Clock className="w-4 h-4 text-orange-600" />;
      default:
        return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const getCorSituacao = (situacao: string) => {
    switch (situacao) {
      case "adequada":
        return "text-green-600 bg-green-50 border-green-200";
      case "atencao":
        return "text-orange-600 bg-orange-50 border-orange-200";
      case "critica":
        return "text-red-600 bg-red-50 border-red-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getIconeSituacao = (situacao: string) => {
    switch (situacao) {
      case "adequada":
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case "atencao":
        return <Minus className="w-4 h-4 text-orange-600" />;
      case "critica":
        return <TrendingDown className="w-4 h-4 text-red-600" />;
      default:
        return <Minus className="w-4 h-4 text-gray-600" />;
    }
  };

  const presencasFiltradas = presencasData.filter(presenca => {
    if (filtroCadeira !== "todas" && presenca.codigo !== filtroCadeira) return false;
    // Filtro por semana seria implementado com lógica de datas
    return true;
  });

  const calcularEstatisticasGerais = () => {
    const totalAulas = cadeiraPresencasData.reduce((sum, c) => sum + c.totalAulas, 0);
    const totalPresencas = cadeiraPresencasData.reduce((sum, c) => sum + c.presencas, 0);
    const totalFaltas = cadeiraPresencasData.reduce((sum, c) => sum + c.faltas, 0);
    const mediaPresencas = totalAulas > 0 ? (totalPresencas / totalAulas) * 100 : 0;
    
    return {
      totalAulas,
      totalPresencas,
      totalFaltas,
      mediaPresencas,
      cadeirasEmRisco: cadeiraPresencasData.filter(c => c.situacao === "critica").length,
    };
  };

  const estatisticas = calcularEstatisticasGerais();

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-sm font-medium text-gray-800 flex items-center gap-3">
            <CalendarCheck className="w-4 h-4 text-gray-600" />
            Controlo de Presenças
          </h1>
          <div className="flex items-center gap-3">
            <select
              value={filtroCadeira}
              onChange={(e) => setFiltroCadeira(e.target.value)}
              className="px-3 py-1.5 border border-[#CED8E5] rounded-md text-[#495D72] text-sm"
            >
              <option value="todas">Todas as Cadeiras</option>
              {cadeiraPresencasData.map(cadeira => (
                <option key={cadeira.codigo} value={cadeira.codigo}>
                  {cadeira.codigo} - {cadeira.nome}
                </option>
              ))}
            </select>
            <button className="flex items-center gap-2 px-3 py-1.5 border border-[#CED8E5] rounded-md text-[#495D72] hover:bg-gray-50 text-sm">
              <Filter className="w-3.5 h-3.5" />
              Filtrar
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-[#0C1E33] text-white rounded-md hover:bg-[#0C1E33]/90 text-sm font-medium">
              <Download className="w-3.5 h-3.5" />
              Relatório
            </button>
          </div>
        </div>
      </div>

      {/* Estatísticas Gerais */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        <div className="bg-white border border-[#CED8E5] rounded-lg p-4 text-center">
          <CalendarCheck className="w-6 h-6 text-[#D7CE07] mx-auto mb-2" />
          <h3 className="text-sm font-medium text-[#495D72] mb-1">Total de Aulas</h3>
          <p className="text-lg font-bold text-[#0C1E33]">{estatisticas.totalAulas}</p>
        </div>
        <div className="bg-white border border-[#CED8E5] rounded-lg p-4 text-center">
          <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
          <h3 className="text-sm font-medium text-[#495D72] mb-1">Presenças</h3>
          <p className="text-lg font-bold text-[#0C1E33]">{estatisticas.totalPresencas}</p>
        </div>
        <div className="bg-white border border-[#CED8E5] rounded-lg p-4 text-center">
          <XCircle className="w-6 h-6 text-red-600 mx-auto mb-2" />
          <h3 className="text-sm font-medium text-[#495D72] mb-1">Faltas</h3>
          <p className="text-lg font-bold text-[#0C1E33]">{estatisticas.totalFaltas}</p>
        </div>
        <div className="bg-white border border-[#CED8E5] rounded-lg p-4 text-center">
          <TrendingUp className="w-6 h-6 text-blue-600 mx-auto mb-2" />
          <h3 className="text-sm font-medium text-[#495D72] mb-1">Taxa Geral</h3>
          <p className="text-lg font-bold text-[#0C1E33]">{estatisticas.mediaPresencas.toFixed(1)}%</p>
        </div>
        <div className="bg-white border border-[#CED8E5] rounded-lg p-4 text-center">
          <AlertTriangle className="w-6 h-6 text-red-600 mx-auto mb-2" />
          <h3 className="text-sm font-medium text-[#495D72] mb-1">Em Risco</h3>
          <p className="text-lg font-bold text-[#0C1E33]">{estatisticas.cadeirasEmRisco}</p>
        </div>
      </div>

      {/* Resumo por Cadeira */}
      <div className="bg-white border border-[#CED8E5] rounded-lg mb-8">
        <div className="p-6 border-b border-[#CED8E5]">
          <h3 className="text-lg font-semibold text-[#0C1E33] flex items-center gap-2">
            <div className="w-1 h-6 bg-gray-400 rounded"></div>
            Resumo por Cadeira
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F4F6F7]">
              <tr>
                <th className="text-left p-4 text-[#495D72] text-sm font-medium">Cadeira</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Total Aulas</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Presenças</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Faltas</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">F. Justificadas</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Taxa</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Situação</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Ação</th>
              </tr>
            </thead>
            <tbody>
              {cadeiraPresencasData.map((cadeira) => (
                <tr key={cadeira.id} className="border-b border-[#CED8E5] hover:bg-[#F4F6F7]">
                  <td className="p-4">
                    <div>
                      <p className="font-normal text-gray-600 text-xs">{cadeira.nome}</p>
                      <p className="text-sm text-[#495D72]">{cadeira.codigo} • {cadeira.professor}</p>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <span className="text-gray-600 text-sm font-normal">{cadeira.totalAulas}</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="text-green-400 text-sm font-normal">{cadeira.presencas}</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="text-red-400 text-sm font-normal">{cadeira.faltas}</span>
                  </td>
                  <td className="p-4 text-center">
                    <span className="text-blue-400 text-sm font-normal">{cadeira.faltasJustificadas}</span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className={`text-sm font-normal ${
                        cadeira.percentualPresencas >= 90 ? "text-green-400" :
                        cadeira.percentualPresencas >= 75 ? "text-amber-400" :
                        "text-red-400"
                      }`}>
                        {cadeira.percentualPresencas.toFixed(1)}%
                      </span>
                      <div className="w-16 bg-gray-200 rounded-full h-1 mt-1">
                        <div 
                          className={`h-1 rounded-full ${
                            cadeira.percentualPresencas >= 90 ? "bg-green-500" :
                            cadeira.percentualPresencas >= 75 ? "bg-orange-500" :
                            "bg-red-500"
                          }`}
                          style={{ width: `${Math.min(cadeira.percentualPresencas, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <span className={`px-2 py-1 rounded-md text-xs font-medium flex items-center gap-1 justify-center ${getCorSituacao(cadeira.situacao)}`}>
                      {getIconeSituacao(cadeira.situacao)}
                      {cadeira.situacao.charAt(0).toUpperCase() + cadeira.situacao.slice(1)}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => setCadeiraSelecionada(cadeira)}
                      className="text-[#D7CE07] hover:text-[#D7CE07]/80 text-sm font-medium"
                    >
                      Ver Detalhes
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Histórico de Presenças Recentes */}
      <div className="bg-white border border-[#CED8E5] rounded-lg">
        <div className="p-6 border-b border-[#CED8E5]">
          <h3 className="text-lg font-semibold text-[#0C1E33] flex items-center gap-2">
            <div className="w-1 h-6 bg-green-500 rounded"></div>
            Histórico Recente
          </h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {presencasFiltradas.slice(0, 10).map((presenca) => (
              <div key={presenca.id} className="flex items-center justify-between p-4 bg-[#F4F6F7] rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0">
                    {getIconeEstado(presenca.estado)}
                  </div>
                  <div>
                    <h4 className="font-medium text-[#0C1E33] text-xs">
                      {presenca.cadeira}
                    </h4>
                    <p className="text-[#495D72] text-sm">
                      {new Date(presenca.data).toLocaleDateString('pt-PT')} • {presenca.horaInicio} - {presenca.horaFim}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-[#495D72] mt-1">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {presenca.professor}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {presenca.sala}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded-md text-xs font-medium ${getCorEstado(presenca.estado)}`}>
                    {presenca.estado === "presente" ? "Presente" :
                     presenca.estado === "falta" ? "Falta" :
                     presenca.estado === "falta-justificada" ? "F. Justificada" :
                     "Atraso"}
                  </span>
                  <p className="text-xs text-[#495D72] mt-1">{presenca.tipo}</p>
                  {presenca.observacoes && (
                    <p className="text-xs text-[#495D72] mt-1 italic">"{presenca.observacoes}"</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal de Detalhes da Cadeira */}
      {cadeiraSelecionada && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[#0C1E33]">
                Detalhes de Presenças - {cadeiraSelecionada.nome}
              </h3>
              <button
                onClick={() => setCadeiraSelecionada(null)}
                className="text-[#495D72] hover:text-[#0C1E33] text-lg"
              >
                ×
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-[#F4F6F7] rounded-lg p-4">
                <h4 className="font-semibold text-[#0C1E33] mb-3">Resumo da Cadeira</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Professor:</span>
                    <span className="text-[#0C1E33]">{cadeiraSelecionada.professor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Total de Aulas:</span>
                    <span className="text-[#0C1E33]">{cadeiraSelecionada.totalAulas}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Limite Mínimo:</span>
                    <span className="text-[#0C1E33]">{cadeiraSelecionada.limiteMinimo}%</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-[#F4F6F7] rounded-lg p-4">
                <h4 className="font-semibold text-[#0C1E33] mb-3">Estatísticas</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Presenças:</span>
                    <span className="text-green-600 font-semibold">{cadeiraSelecionada.presencas}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Faltas:</span>
                    <span className="text-red-600 font-semibold">{cadeiraSelecionada.faltas}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">F. Justificadas:</span>
                    <span className="text-blue-600 font-semibold">{cadeiraSelecionada.faltasJustificadas}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Taxa Atual:</span>
                    <span className={`font-semibold ${
                      cadeiraSelecionada.percentualPresencas >= 90 ? "text-green-600" :
                      cadeiraSelecionada.percentualPresencas >= 75 ? "text-orange-600" :
                      "text-red-600"
                    }`}>
                      {cadeiraSelecionada.percentualPresencas.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {cadeiraSelecionada.situacao === "critica" && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-red-800 font-medium">Atenção: Taxa de Presenças Crítica</p>
                    <p className="text-sm text-red-700 mt-1">
                      A sua taxa de presenças está abaixo do limite mínimo de {cadeiraSelecionada.limiteMinimo}%. 
                      É necessário aumentar a frequência às aulas para evitar reprovação por faltas.
                    </p>
                  </div>
                </div>
              </div>
            )}
            
            <div className="flex justify-end gap-3 pt-4 border-t border-[#CED8E5]">
              <button
                onClick={() => setCadeiraSelecionada(null)}
                className="px-4 py-2 text-[#495D72] border border-[#CED8E5] rounded-md hover:bg-gray-50"
              >
                Fechar
              </button>
              <button className="px-4 py-2 bg-gray-400 text-[#0C1E33] rounded-md hover:bg-gray-400/90 font-medium">
                Exportar Relatório
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

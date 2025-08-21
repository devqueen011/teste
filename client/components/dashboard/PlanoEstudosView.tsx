import { useState } from "react";
import {
  Archive,
  CheckCircle,
  Clock,
  AlertTriangle,
  BookOpen,
  Calendar,
  Users,
  Award,
  Target,
  TrendingUp,
  Filter,
  Download,
  Plus,
} from "lucide-react";

interface CadeiraPlano {
  id: number;
  nome: string;
  codigo: string;
  ects: number;
  ano: number;
  semestre: "1º Semestre" | "2º Semestre";
  tipo: "Obrigatória" | "Optativa" | "Livre";
  estado: "concluida" | "inscrita" | "disponivel" | "bloqueada";
  nota?: number;
  prerequisitos: string[];
  competencias: string[];
}

interface AnoAcademico {
  ano: number;
  semestres: {
    [key: string]: CadeiraPlano[];
  };
}

const planoEstudosData: AnoAcademico[] = [
  {
    ano: 1,
    semestres: {
      "1º Semestre": [
        {
          id: 1,
          nome: "Fundamentos de Programação",
          codigo: "FP",
          ects: 6,
          ano: 1,
          semestre: "1º Semestre",
          tipo: "Obrigatória",
          estado: "concluida",
          nota: 16,
          prerequisitos: [],
          competencias: ["Lógica de Programação", "Algoritmos Básicos", "Python"],
        },
        {
          id: 2,
          nome: "Matemática Discreta",
          codigo: "MD",
          ects: 6,
          ano: 1,
          semestre: "1º Semestre",
          tipo: "Obrigatória",
          estado: "concluida",
          nota: 17,
          prerequisitos: [],
          competencias: ["Lógica Matemática", "Grafos", "Combinatória"],
        },
        {
          id: 3,
          nome: "Álgebra Linear",
          codigo: "AL",
          ects: 6,
          ano: 1,
          semestre: "1º Semestre",
          tipo: "Obrigatória",
          estado: "concluida",
          nota: 15,
          prerequisitos: [],
          competencias: ["Matrizes", "Vetores", "Sistemas Lineares"],
        },
        {
          id: 4,
          nome: "Arquitetura de Computadores",
          codigo: "AC",
          ects: 6,
          ano: 1,
          semestre: "1º Semestre",
          tipo: "Obrigatória",
          estado: "concluida",
          nota: 14,
          prerequisitos: [],
          competencias: ["Hardware", "Assembly", "Sistemas Digitais"],
        },
        {
          id: 5,
          nome: "Introdução à Engenharia Informática",
          codigo: "IEI",
          ects: 6,
          ano: 1,
          semestre: "1º Semestre",
          tipo: "Obrigatória",
          estado: "concluida",
          nota: 18,
          prerequisitos: [],
          competencias: ["Metodologias", "Ética", "Comunicação"],
        },
      ],
      "2º Semestre": [
        {
          id: 6,
          nome: "Programação II",
          codigo: "PROG2",
          ects: 6,
          ano: 1,
          semestre: "2º Semestre",
          tipo: "Obrigatória",
          estado: "inscrita",
          prerequisitos: ["FP"],
          competencias: ["POO", "Java", "Estruturas de Dados"],
        },
        {
          id: 7,
          nome: "Estruturas de Dados",
          codigo: "ED",
          ects: 6,
          ano: 1,
          semestre: "2º Semestre",
          tipo: "Obrigatória",
          estado: "inscrita",
          prerequisitos: ["FP", "MD"],
          competencias: ["Algoritmos", "Complexidade", "C++"],
        },
        {
          id: 8,
          nome: "Bases de Dados",
          codigo: "BD",
          ects: 6,
          ano: 1,
          semestre: "2º Semestre",
          tipo: "Obrigatória",
          estado: "inscrita",
          prerequisitos: ["FP"],
          competencias: ["SQL", "Modelação", "Sistemas de BD"],
        },
        {
          id: 9,
          nome: "Sistemas Operativos",
          codigo: "SO",
          ects: 6,
          ano: 1,
          semestre: "2º Semestre",
          tipo: "Obrigatória",
          estado: "inscrita",
          prerequisitos: ["AC", "FP"],
          competencias: ["Unix/Linux", "Concorrência", "Gestão de Recursos"],
        },
        {
          id: 10,
          nome: "Cálculo I",
          codigo: "CALC1",
          ects: 6,
          ano: 1,
          semestre: "2º Semestre",
          tipo: "Obrigatória",
          estado: "inscrita",
          prerequisitos: ["AL"],
          competencias: ["Derivadas", "Integrais", "Limites"],
        },
      ],
    },
  },
  {
    ano: 2,
    semestres: {
      "1º Semestre": [
        {
          id: 11,
          nome: "Redes de Computadores",
          codigo: "RC",
          ects: 6,
          ano: 2,
          semestre: "1º Semestre",
          tipo: "Obrigatória",
          estado: "disponivel",
          prerequisitos: ["SO"],
          competencias: ["TCP/IP", "Protocolos", "Configuração de Rede"],
        },
        {
          id: 12,
          nome: "Engenharia de Software",
          codigo: "ES",
          ects: 6,
          ano: 2,
          semestre: "1º Semestre",
          tipo: "Obrigatória",
          estado: "disponivel",
          prerequisitos: ["PROG2"],
          competencias: ["UML", "Padrões", "Metodologias Ágeis"],
        },
        {
          id: 13,
          nome: "Inteligência Artificial",
          codigo: "IA",
          ects: 6,
          ano: 2,
          semestre: "1º Semestre",
          tipo: "Obrigatória",
          estado: "disponivel",
          prerequisitos: ["ED", "MD"],
          competencias: ["Machine Learning", "Algoritmos de Pesquisa", "Python"],
        },
      ],
      "2º Semestre": [
        {
          id: 14,
          nome: "Segurança Informática",
          codigo: "SI",
          ects: 6,
          ano: 2,
          semestre: "2º Semestre",
          tipo: "Obrigatória",
          estado: "bloqueada",
          prerequisitos: ["RC", "SO"],
          competencias: ["Criptografia", "Segurança de Redes", "Ethical Hacking"],
        },
        {
          id: 15,
          nome: "Computação Gráfica",
          codigo: "CG",
          ects: 6,
          ano: 2,
          semestre: "2º Semestre",
          tipo: "Optativa",
          estado: "bloqueada",
          prerequisitos: ["AL", "CALC1"],
          competencias: ["OpenGL", "3D Modeling", "Shaders"],
        },
      ],
    },
  },
];

export function PlanoEstudosView() {
  const [anoSelecionado, setAnoSelecionado] = useState<number | null>(null);
  const [filtroTipo, setFiltroTipo] = useState("todas");
  const [cadeiraSelecionada, setCadeiraSelecionada] = useState<CadeiraPlano | null>(null);
  const [mostrarAgendamento, setMostrarAgendamento] = useState(false);

  const getCorEstado = (estado: string) => {
    switch (estado) {
      case "concluida":
        return "bg-green-50 border-green-200 text-green-800";
      case "inscrita":
        return "bg-blue-50 border-blue-200 text-blue-800";
      case "disponivel":
        return "bg-yellow-50 border-yellow-200 text-yellow-800";
      case "bloqueada":
        return "bg-gray-50 border-gray-200 text-gray-500";
      default:
        return "bg-gray-50 border-gray-200 text-gray-500";
    }
  };

  const getIconeEstado = (estado: string) => {
    switch (estado) {
      case "concluida":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "inscrita":
        return <Clock className="w-4 h-4 text-blue-600" />;
      case "disponivel":
        return <BookOpen className="w-4 h-4 text-yellow-600" />;
      case "bloqueada":
        return <AlertTriangle className="w-4 h-4 text-gray-400" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const calcularEstatisticas = () => {
    const todasCadeiras = planoEstudosData.flatMap(ano => 
      Object.values(ano.semestres).flat()
    );
    
    return {
      totalEcts: todasCadeiras.reduce((sum, c) => sum + c.ects, 0),
      ectsCompletos: todasCadeiras.filter(c => c.estado === "concluida").reduce((sum, c) => sum + c.ects, 0),
      cadeirasCompletas: todasCadeiras.filter(c => c.estado === "concluida").length,
      totalCadeiras: todasCadeiras.length,
      mediaConcluidas: todasCadeiras.filter(c => c.nota).reduce((sum, c, _, arr) => sum + (c.nota || 0) / arr.length, 0),
    };
  };

  const estatisticas = calcularEstatisticas();
  const progressoEcts = (estatisticas.ectsCompletos / estatisticas.totalEcts) * 100;
  const progressoCadeiras = (estatisticas.cadeirasCompletas / estatisticas.totalCadeiras) * 100;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-semibold text-[#0C1E33] flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-[#D7CE07]" />
            Plano de Estudos
          </h1>
          <div className="flex items-center gap-3">
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
              className="px-3 py-1.5 border border-[#CED8E5] rounded-md text-[#495D72] text-sm"
            >
              <option value="todas">Todas as Cadeiras</option>
              <option value="Obrigatória">Obrigatórias</option>
              <option value="Optativa">Optativas</option>
              <option value="Livre">Livres</option>
            </select>
            <button className="flex items-center gap-2 px-3 py-1.5 border border-[#CED8E5] rounded-md text-[#495D72] hover:bg-gray-50 text-sm">
              <Filter className="w-3.5 h-3.5" />
              Filtrar
            </button>
            <button
              onClick={() => setMostrarAgendamento(true)}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#D7CE07] text-black rounded-md hover:bg-[#D7CE07]/90 text-sm font-medium"
            >
              <Plus className="w-3.5 h-3.5" />
              Agendar Estudo
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-[#0C1E33] text-white rounded-md hover:bg-[#0C1E33]/90 text-sm font-medium">
              <Download className="w-3.5 h-3.5" />
              Exportar Plano
            </button>
          </div>
        </div>
      </div>

      {/* Estatísticas de Progresso */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white border border-[#CED8E5] rounded-lg p-6 text-center">
          <Target className="w-8 h-8 text-[#D7CE07] mx-auto mb-3" />
          <h3 className="text-sm font-medium text-[#495D72] mb-2">Progresso ECTS</h3>
          <p className="text-lg font-bold text-[#0C1E33]">
            {estatisticas.ectsCompletos}/{estatisticas.totalEcts}
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div 
              className="bg-[#D7CE07] h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressoEcts}%` }}
            ></div>
          </div>
          <p className="text-xs text-[#495D72] mt-1">{progressoEcts.toFixed(1)}% completo</p>
        </div>

        <div className="bg-white border border-[#CED8E5] rounded-lg p-6 text-center">
          <BookOpen className="w-8 h-8 text-[#D7CE07] mx-auto mb-3" />
          <h3 className="text-sm font-medium text-[#495D72] mb-2">Cadeiras Completas</h3>
          <p className="text-lg font-bold text-[#0C1E33]">
            {estatisticas.cadeirasCompletas}/{estatisticas.totalCadeiras}
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div 
              className="bg-[#D7CE07] h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressoCadeiras}%` }}
            ></div>
          </div>
          <p className="text-xs text-[#495D72] mt-1">{progressoCadeiras.toFixed(1)}% completo</p>
        </div>

        <div className="bg-white border border-[#CED8E5] rounded-lg p-6 text-center">
          <Award className="w-8 h-8 text-[#D7CE07] mx-auto mb-3" />
          <h3 className="text-sm font-medium text-[#495D72] mb-2">Média Atual</h3>
          <p className="text-lg font-bold text-[#0C1E33]">
            {estatisticas.mediaConcluidas.toFixed(1)}
          </p>
          <p className="text-xs text-[#495D72] mt-1">valores (0-20)</p>
        </div>

        <div className="bg-white border border-[#CED8E5] rounded-lg p-6 text-center">
          <TrendingUp className="w-8 h-8 text-[#D7CE07] mx-auto mb-3" />
          <h3 className="text-sm font-medium text-[#495D72] mb-2">Ano Atual</h3>
          <p className="text-lg font-bold text-[#0C1E33]">1º Ano</p>
          <p className="text-xs text-[#495D72] mt-1">2º Semestre</p>
        </div>
      </div>

      {/* Plano de Estudos por Anos */}
      <div className="space-y-6">
        {planoEstudosData.map((anoData) => (
          <div key={anoData.ano} className="bg-white border border-[#CED8E5] rounded-lg overflow-hidden">
            <div 
              className="bg-[#F4F6F7] px-6 py-4 border-b border-[#CED8E5] cursor-pointer"
              onClick={() => setAnoSelecionado(anoSelecionado === anoData.ano ? null : anoData.ano)}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-[#0C1E33]">
                  {anoData.ano}º Ano
                </h3>
                <div className="flex items-center gap-4">
                  <div className="text-sm text-[#495D72]">
                    {Object.values(anoData.semestres).flat().filter(c => c.estado === "concluida").length}/
                    {Object.values(anoData.semestres).flat().length} cadeiras
                  </div>
                  <div className="text-sm text-[#495D72]">
                    {Object.values(anoData.semestres).flat().reduce((sum, c) => 
                      sum + (c.estado === "concluida" ? c.ects : 0), 0)}/
                    {Object.values(anoData.semestres).flat().reduce((sum, c) => sum + c.ects, 0)} ECTS
                  </div>
                  <div className="transform transition-transform duration-200">
                    {anoSelecionado === anoData.ano ? "▼" : "▶"}
                  </div>
                </div>
              </div>
            </div>

            {anoSelecionado === anoData.ano && (
              <div className="p-6">
                {Object.entries(anoData.semestres).map(([semestre, cadeiras]) => (
                  <div key={semestre} className="mb-8 last:mb-0">
                    <h4 className="font-medium text-[#0C1E33] mb-4 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#D7CE07]" />
                      {semestre}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {cadeiras
                        .filter(cadeira => filtroTipo === "todas" || cadeira.tipo === filtroTipo)
                        .map((cadeira) => (
                        <div
                          key={cadeira.id}
                          className={`border-2 rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${getCorEstado(cadeira.estado)}`}
                          onClick={() => setCadeiraSelecionada(cadeira)}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h5 className="font-semibold text-sm mb-1">{cadeira.nome}</h5>
                              <p className="text-xs opacity-75">{cadeira.codigo}</p>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                              {getIconeEstado(cadeira.estado)}
                              <span className="text-xs font-medium">{cadeira.ects} ECTS</span>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <span className="text-xs px-2 py-1 bg-white/50 rounded">{cadeira.tipo}</span>
                            {cadeira.nota && (
                              <span className="text-xs font-semibold">Nota: {cadeira.nota}</span>
                            )}
                          </div>
                          
                          {cadeira.prerequisitos.length > 0 && (
                            <div className="mt-2">
                              <p className="text-xs opacity-75">
                                Pré-requisitos: {cadeira.prerequisitos.join(", ")}
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal de Detalhes da Cadeira */}
      {cadeiraSelecionada && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[#0C1E33]">
                {cadeiraSelecionada.nome}
              </h3>
              <button
                onClick={() => setCadeiraSelecionada(null)}
                className="text-[#495D72] hover:text-[#0C1E33] text-lg"
              >
                ×
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-[#0C1E33] mb-3">Informações da Cadeira</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Código:</span>
                    <span className="text-[#0C1E33]">{cadeiraSelecionada.codigo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">ECTS:</span>
                    <span className="text-[#0C1E33]">{cadeiraSelecionada.ects}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Ano/Semestre:</span>
                    <span className="text-[#0C1E33]">{cadeiraSelecionada.ano}º/{cadeiraSelecionada.semestre}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Tipo:</span>
                    <span className="text-[#0C1E33]">{cadeiraSelecionada.tipo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Estado:</span>
                    <span className={`font-medium ${
                      cadeiraSelecionada.estado === "concluida" ? "text-green-600" :
                      cadeiraSelecionada.estado === "inscrita" ? "text-blue-600" :
                      cadeiraSelecionada.estado === "disponivel" ? "text-yellow-600" :
                      "text-gray-500"
                    }`}>
                      {cadeiraSelecionada.estado.charAt(0).toUpperCase() + cadeiraSelecionada.estado.slice(1)}
                    </span>
                  </div>
                  {cadeiraSelecionada.nota && (
                    <div className="flex justify-between">
                      <span className="text-[#495D72]">Nota Final:</span>
                      <span className="text-[#0C1E33] font-semibold">{cadeiraSelecionada.nota}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-[#0C1E33] mb-3">Competências Desenvolvidas</h4>
                <div className="space-y-2">
                  {cadeiraSelecionada.competencias.map((competencia, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#D7CE07] rounded-full"></div>
                      <span className="text-sm text-[#0C1E33]">{competencia}</span>
                    </div>
                  ))}
                </div>
                
                {cadeiraSelecionada.prerequisitos.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-[#0C1E33] mb-3">Pré-requisitos</h4>
                    <div className="space-y-1">
                      {cadeiraSelecionada.prerequisitos.map((prereq, index) => (
                        <span key={index} className="inline-block px-2 py-1 bg-[#F4F6F7] text-[#495D72] text-xs rounded mr-2">
                          {prereq}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-[#CED8E5]">
              <button
                onClick={() => setCadeiraSelecionada(null)}
                className="px-4 py-2 text-[#495D72] border border-[#CED8E5] rounded-md hover:bg-gray-50"
              >
                Fechar
              </button>
              {cadeiraSelecionada.estado === "disponivel" && (
                <button className="px-4 py-2 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 font-medium">
                  Inscrever-me
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Agendamento de Estudo */}
      {mostrarAgendamento && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[#0C1E33]">Agendar Sessão de Estudo</h3>
              <button
                onClick={() => setMostrarAgendamento(false)}
                className="text-[#495D72] hover:text-[#0C1E33] text-xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0C1E33] mb-2">
                  Cadeira
                </label>
                <select className="w-full px-3 py-2 border border-[#CED8E5] rounded-md text-sm">
                  <option>Selecionar cadeira...</option>
                  <option>Programação II</option>
                  <option>Estruturas de Dados</option>
                  <option>Bases de Dados</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0C1E33] mb-2">
                  Data e Hora
                </label>
                <input
                  type="datetime-local"
                  className="w-full px-3 py-2 border border-[#CED8E5] rounded-md text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0C1E33] mb-2">
                  Duração (horas)
                </label>
                <input
                  type="number"
                  min="1"
                  max="8"
                  placeholder="2"
                  className="w-full px-3 py-2 border border-[#CED8E5] rounded-md text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0C1E33] mb-2">
                  Tópicos a estudar
                </label>
                <textarea
                  rows={3}
                  placeholder="Ex: Herança, Polimorfismo, Classes abstratas..."
                  className="w-full px-3 py-2 border border-[#CED8E5] rounded-md text-sm"
                ></textarea>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setMostrarAgendamento(false)}
                className="px-4 py-2 text-[#495D72] border border-[#CED8E5] rounded-md hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                onClick={() => setMostrarAgendamento(false)}
                className="px-4 py-2 bg-[#D7CE07] text-black rounded-md hover:bg-[#D7CE07]/90 font-medium"
              >
                Agendar Estudo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

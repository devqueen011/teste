import { useState } from "react";
import {
  Filter,
  Download,
  TrendingUp,
  TrendingDown,
  Minus,
  BarChart3,
  Calendar,
  User,
  BookOpen,
} from "lucide-react";

interface Nota {
  id: number;
  cadeira: string;
  codigo: string;
  professor: string;
  notaAtual: string;
  pontosGrade: number;
  ects: number;
  avaliacoes: Avaliacao[];
  presencas: number;
  semestre: string;
  ano: number;
}

interface Avaliacao {
  id: number;
  nome: string;
  tipo: "trabalho" | "exame" | "projeto" | "teste" | "pratica";
  nota: number;
  peso: number;
  dataEntrega: string;
}

const notasData: Nota[] = [
  {
    id: 1,
    cadeira: "Programação II",
    codigo: "PROG2",
    professor: "Prof. Dr. António Silva",
    notaAtual: "16",
    pontosGrade: 16,
    ects: 6,
    presencas: 92,
    semestre: "2º Semestre",
    ano: 2024,
    avaliacoes: [
      {
        id: 1,
        nome: "Projeto de Programação Orientada a Objetos",
        tipo: "projeto",
        nota: 17,
        peso: 40,
        dataEntrega: "2024-01-15",
      },
      {
        id: 2,
        nome: "Exame Final",
        tipo: "exame",
        nota: 15,
        peso: 50,
        dataEntrega: "2024-01-25",
      },
      {
        id: 3,
        nome: "Trabalhos Práticos",
        tipo: "pratica",
        nota: 16,
        peso: 10,
        dataEntrega: "2024-01-20",
      },
    ],
  },
  {
    id: 2,
    cadeira: "Estruturas de Dados",
    codigo: "ED",
    professor: "Prof. Dra. Maria Santos",
    notaAtual: "18",
    pontosGrade: 18,
    ects: 6,
    presencas: 95,
    semestre: "2º Semestre",
    ano: 2024,
    avaliacoes: [
      {
        id: 4,
        nome: "Implementação de Árvores Binárias",
        tipo: "projeto",
        nota: 19,
        peso: 35,
        dataEntrega: "2024-01-12",
      },
      {
        id: 5,
        nome: "Teste de Algoritmos",
        tipo: "teste",
        nota: 17,
        peso: 30,
        dataEntrega: "2024-01-08",
      },
      {
        id: 6,
        nome: "Exame Final",
        tipo: "exame",
        nota: 18,
        peso: 35,
        dataEntrega: "2024-01-28",
      },
    ],
  },
  {
    id: 3,
    cadeira: "Bases de Dados",
    codigo: "BD",
    professor: "Prof. Dr. João Pereira",
    notaAtual: "14",
    pontosGrade: 14,
    ects: 6,
    presencas: 88,
    semestre: "2º Semestre",
    ano: 2024,
    avaliacoes: [
      {
        id: 7,
        nome: "Projeto de Sistema de BD",
        tipo: "projeto",
        nota: 15,
        peso: 40,
        dataEntrega: "2024-01-18",
      },
      {
        id: 8,
        nome: "Teste SQL",
        tipo: "teste",
        nota: 13,
        peso: 25,
        dataEntrega: "2024-01-10",
      },
      {
        id: 9,
        nome: "Exame Final",
        tipo: "exame",
        nota: 14,
        peso: 35,
        dataEntrega: "2024-01-30",
      },
    ],
  },
  {
    id: 4,
    cadeira: "Sistemas Operativos",
    codigo: "SO",
    professor: "Prof. Dr. Rui Costa",
    notaAtual: "15",
    pontosGrade: 15,
    ects: 6,
    presencas: 90,
    semestre: "2º Semestre",
    ano: 2024,
    avaliacoes: [
      {
        id: 10,
        nome: "Implementação de Scheduler",
        tipo: "projeto",
        nota: 16,
        peso: 45,
        dataEntrega: "2024-01-22",
      },
      {
        id: 11,
        nome: "Teste de Conceitos",
        tipo: "teste",
        nota: 14,
        peso: 25,
        dataEntrega: "2024-01-14",
      },
      {
        id: 12,
        nome: "Exame Final",
        tipo: "exame",
        nota: 15,
        peso: 30,
        dataEntrega: "2024-02-02",
      },
    ],
  },
  {
    id: 5,
    cadeira: "Matemática Discreta",
    codigo: "MD",
    professor: "Prof. Dra. Ana Rodrigues",
    notaAtual: "17",
    pontosGrade: 17,
    ects: 6,
    presencas: 97,
    semestre: "1º Semestre",
    ano: 2024,
    avaliacoes: [
      {
        id: 13,
        nome: "Teste 1 - Lógica",
        tipo: "teste",
        nota: 16,
        peso: 25,
        dataEntrega: "2023-11-15",
      },
      {
        id: 14,
        nome: "Teste 2 - Grafos",
        tipo: "teste",
        nota: 18,
        peso: 25,
        dataEntrega: "2023-12-10",
      },
      {
        id: 15,
        nome: "Exame Final",
        tipo: "exame",
        nota: 17,
        peso: 50,
        dataEntrega: "2024-01-05",
      },
    ],
  },
];

export function GradeReportView() {
  const [semestreSelecionado, setSemestreSelecionado] = useState("atual");
  const [cadeiraSelecionada, setCadeiraSelecionada] = useState<Nota | null>(null);

  const calcularMedia = () => {
    const totalPontos = notasData.reduce((sum, cadeira) => sum + (cadeira.pontosGrade * cadeira.ects), 0);
    const totalEcts = notasData.reduce((sum, cadeira) => sum + cadeira.ects, 0);
    return totalEcts > 0 ? (totalPontos / totalEcts).toFixed(1) : "0.0";
  };

  const getCorNota = (nota: string | number) => {
    const notaNum = typeof nota === 'string' ? parseInt(nota) : nota;
    if (notaNum >= 17) return "text-green-500 bg-green-100";
    if (notaNum >= 14) return "text-blue-400 bg-blue-100";
    if (notaNum >= 10) return "text-amber-400 bg-amber-100";
    return "text-red-400 bg-red-100";
  };

  const getTendencia = (pontosGrade: number) => {
    if (pontosGrade >= 16) return { icon: TrendingUp, color: "text-green-600" };
    if (pontosGrade >= 14) return { icon: Minus, color: "text-yellow-600" };
    return { icon: TrendingDown, color: "text-red-600" };
  };

  const getCorPresencas = (presencas: number) => {
    if (presencas >= 90) return "text-green-500 bg-green-100";
    if (presencas >= 75) return "text-amber-400 bg-amber-100";
    return "text-red-400 bg-red-100";
  };

  const getStatusCadeira = (nota: number) => {
    if (nota >= 10) return { status: "Aprovado", color: "text-green-500" };
    return { status: "Reprovado", color: "text-red-400" };
  };

  return (
    <div className="p-6">
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-sm font-medium text-gray-800 flex items-center gap-3">
            <BarChart3 className="w-4 h-4 text-gray-600" />
            Pauta de Notas
          </h1>
          <div className="flex items-center gap-3">
            <select
              value={semestreSelecionado}
              onChange={(e) => setSemestreSelecionado(e.target.value)}
              className="px-3 py-1.5 border border-[#CED8E5] rounded-md text-[#495D72] text-sm"
            >
              <option value="atual">Semestre Atual</option>
              <option value="primeiro2024">1º Semestre 2023/24</option>
              <option value="segundo2023">2º Semestre 2022/23</option>
            </select>
            <button className="flex items-center gap-2 px-3 py-1.5 border border-[#CED8E5] rounded-md text-[#495D72] hover:bg-gray-50 text-sm">
              <Filter className="w-3.5 h-3.5" />
              Filtrar
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-[#0C1E33] text-white rounded-md hover:bg-[#0C1E33]/90 text-sm font-medium">
              <Download className="w-3.5 h-3.5" />
              Exportar Pauta
            </button>
          </div>
        </div>
      </div>

      {/* Resumo Académico */}
      <div className="bg-white border border-[#CED8E5] rounded-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <h3 className="text-sm font-medium text-[#495D72] mb-2">Média Atual</h3>
            <p className="text-base font-semibold text-gray-700">{calcularMedia()}</p>
            <p className="text-sm text-[#495D72] mt-1">valores (0-20)</p>
          </div>
          <div className="text-center">
            <h3 className="text-sm font-medium text-[#495D72] mb-2">ECTS Realizados</h3>
            <p className="text-base font-semibold text-gray-700">
              {notasData.reduce((sum, cadeira) => sum + cadeira.ects, 0)}
            </p>
            <p className="text-sm text-[#495D72] mt-1">créditos obtidos</p>
          </div>
          <div className="text-center">
            <h3 className="text-sm font-medium text-[#495D72] mb-2">Cadeiras</h3>
            <p className="text-base font-semibold text-gray-700">{notasData.length}</p>
            <p className="text-sm text-[#495D72] mt-1">este semestre</p>
          </div>
          <div className="text-center">
            <h3 className="text-sm font-medium text-[#495D72] mb-2">Presenças Médias</h3>
            <p className="text-base font-semibold text-gray-700">
              {Math.round(notasData.reduce((sum, cadeira) => sum + cadeira.presencas, 0) / notasData.length)}%
            </p>
            <p className="text-sm text-[#495D72] mt-1">taxa de presença</p>
          </div>
        </div>
      </div>

      {/* Tabela de Notas */}
      <div className="bg-white border border-[#CED8E5] rounded-lg mb-6">
        <div className="p-6 border-b border-[#CED8E5]">
          <h3 className="text-base font-semibold text-[#0C1E33] flex items-center gap-2">
            <div className="w-1 h-6 bg-gray-400 rounded"></div>
            Notas por Cadeira
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F4F6F7]">
              <tr>
                <th className="text-left p-4 text-[#495D72] text-sm font-medium">Cadeira</th>
                <th className="text-left p-4 text-[#495D72] text-sm font-medium">Professor</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">ECTS</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Nota Final</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Estado</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Presenças</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Tendência</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Ação</th>
              </tr>
            </thead>
            <tbody>
              {notasData.map((cadeira) => {
                const TendenciaIcon = getTendencia(cadeira.pontosGrade).icon;
                const corTendencia = getTendencia(cadeira.pontosGrade).color;
                const estado = getStatusCadeira(cadeira.pontosGrade);
                
                return (
                  <tr key={cadeira.id} className="border-b border-[#CED8E5] hover:bg-[#F4F6F7]">
                    <td className="p-4">
                      <div>
                        <p className="font-medium text-[#0C1E33] text-sm">{cadeira.cadeira}</p>
                        <p className="text-sm text-[#495D72]">{cadeira.codigo}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-[#495D72]" />
                        <span className="text-[#495D72] text-sm">{cadeira.professor}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <span className="text-[#0C1E33] font-medium">{cadeira.ects}</span>
                    </td>
                    <td className="p-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-md text-sm font-semibold ${getCorNota(
                          cadeira.notaAtual
                        )}`}
                      >
                        {cadeira.notaAtual}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <span className={`text-sm font-medium ${estado.color}`}>
                        {estado.status}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <span
                        className={`px-2 py-1 rounded-md text-sm font-medium ${getCorPresencas(
                          cadeira.presencas
                        )}`}
                      >
                        {cadeira.presencas}%
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <TendenciaIcon className={`w-5 h-5 mx-auto ${corTendencia}`} />
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => setCadeiraSelecionada(cadeira)}
                        className="text-gray-600 hover:text-gray-600/80 text-sm font-medium"
                      >
                        Ver Detalhes
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Gráficos e Estatísticas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
          <h3 className="text-base font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
            <div className="w-1 h-6 bg-gray-400 rounded"></div>
            Distribuição de Notas
          </h3>
          <div className="space-y-4">
            {[
              { faixa: "17-20", descricao: "Muito Bom" },
              { faixa: "14-16", descricao: "Bom" },
              { faixa: "10-13", descricao: "Suficiente" },
              { faixa: "0-9", descricao: "Insuficiente" }
            ].map((faixa) => {
              const count = notasData.filter((cadeira) => {
                const nota = cadeira.pontosGrade;
                if (faixa.faixa === "17-20") return nota >= 17;
                if (faixa.faixa === "14-16") return nota >= 14 && nota <= 16;
                if (faixa.faixa === "10-13") return nota >= 10 && nota <= 13;
                return nota < 10;
              }).length;
              const percentage = (count / notasData.length) * 100;
              
              return (
                <div key={faixa.faixa} className="flex items-center gap-4">
                  <span className="w-16 text-[#0C1E33] font-semibold text-sm">{faixa.faixa}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gray-400 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-[#495D72] text-sm w-20">{count} cadeiras</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
          <h3 className="text-base font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
            <div className="w-1 h-6 bg-green-500 rounded"></div>
            Resumo do Desempenho
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-[#F4F6F7] rounded">
              <span className="text-[#495D72]">Melhor Nota</span>
              <span className="font-semibold text-[#0C1E33]">
                {Math.max(...notasData.map(c => c.pontosGrade))} - {
                  notasData.find(c => c.pontosGrade === Math.max(...notasData.map(c => c.pontosGrade)))?.codigo
                }
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#F4F6F7] rounded">
              <span className="text-[#495D72]">Nota Mais Baixa</span>
              <span className="font-semibold text-[#0C1E33]">
                {Math.min(...notasData.map(c => c.pontosGrade))} - {
                  notasData.find(c => c.pontosGrade === Math.min(...notasData.map(c => c.pontosGrade)))?.codigo
                }
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#F4F6F7] rounded">
              <span className="text-[#495D72]">Melhores Presenças</span>
              <span className="font-semibold text-[#0C1E33]">
                {Math.max(...notasData.map(c => c.presencas))}% - {
                  notasData.find(c => c.presencas === Math.max(...notasData.map(c => c.presencas)))?.codigo
                }
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#F4F6F7] rounded">
              <span className="text-[#495D72]">ECTS Este Semestre</span>
              <span className="font-semibold text-[#0C1E33]">
                {notasData.reduce((sum, cadeira) => sum + cadeira.ects, 0)} créditos
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Detalhes da Cadeira */}
      {cadeiraSelecionada && (
        <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-[#0C1E33] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-gray-600" />
              {cadeiraSelecionada.cadeira} - Detalhes das Avaliações
            </h3>
            <button
              onClick={() => setCadeiraSelecionada(null)}
              className="text-[#495D72] hover:text-[#0C1E33] text-sm"
            >
              Fechar
            </button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-[#0C1E33] mb-3">Informações da Cadeira</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#495D72]">Código:</span>
                  <span className="text-[#0C1E33]">{cadeiraSelecionada.codigo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#495D72]">Professor:</span>
                  <span className="text-[#0C1E33]">{cadeiraSelecionada.professor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#495D72]">ECTS:</span>
                  <span className="text-[#0C1E33]">{cadeiraSelecionada.ects}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#495D72]">Nota Final:</span>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${getCorNota(cadeiraSelecionada.notaAtual)}`}>
                    {cadeiraSelecionada.notaAtual}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#495D72]">Presenças:</span>
                  <span className="text-[#0C1E33]">{cadeiraSelecionada.presencas}%</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-[#0C1E33] mb-3">Breakdown das Avaliações</h4>
              <div className="space-y-3">
                {cadeiraSelecionada.avaliacoes.map((avaliacao) => (
                  <div key={avaliacao.id} className="border border-[#CED8E5] rounded p-3">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-medium text-[#0C1E33] text-sm">{avaliacao.nome}</p>
                        <p className="text-[#495D72] text-xs capitalize">{avaliacao.tipo}</p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getCorNota(avaliacao.nota)}`}>
                        {avaliacao.nota}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-[#495D72]">
                      <span>Peso: {avaliacao.peso}%</span>
                      <span>{new Date(avaliacao.dataEntrega).toLocaleDateString('pt-PT')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

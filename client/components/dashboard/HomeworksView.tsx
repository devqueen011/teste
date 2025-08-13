import { useState } from "react";
import {
  Clock,
  User,
  Filter,
  Download,
  Plus,
  CalendarDays,
  ClipboardCheck,
  AlertTriangle,
  CheckCircle,
  XCircle,
  FileText,
  Link,
  Code,
} from "lucide-react";

interface Trabalho {
  id: number;
  titulo: string;
  cadeira: string;
  codigo: string;
  professor: string;
  dataEntrega: string;
  horaEntrega: string;
  estado: "pendente" | "entregue" | "atrasado" | "avaliado";
  prioridade: "baixa" | "media" | "alta";
  descricao: string;
  anexos: string[];
  tipoEntrega: "ficheiro" | "texto" | "link" | "repositorio";
  nota?: number;
  feedback?: string;
  peso: number;
}

const trabalhosData: Trabalho[] = [
  {
    id: 1,
    titulo: "Sistema de Gestão de Biblioteca em Java",
    cadeira: "Programação II",
    codigo: "PROG2",
    professor: "Prof. Dr. António Silva",
    dataEntrega: "2024-02-10",
    horaEntrega: "23:59",
    estado: "pendente",
    prioridade: "alta",
    descricao: "Desenvolver um sistema completo de gestão de biblioteca usando programação orientada a objetos em Java. O sistema deve incluir gestão de livros, utilizadores, empréstimos e devoluções.",
    anexos: ["especificacoes.pdf", "diagrama-classes.pdf", "base-dados.sql"],
    tipoEntrega: "repositorio",
    peso: 40,
  },
  {
    id: 2,
    titulo: "Implementação de Árvores AVL",
    cadeira: "Estruturas de Dados",
    codigo: "ED",
    professor: "Prof. Dra. Maria Santos",
    dataEntrega: "2024-01-28",
    horaEntrega: "18:00",
    estado: "entregue",
    prioridade: "media",
    descricao: "Implementar uma estrutura de dados árvore AVL em C++ com todas as operações básicas: inserção, remoção, pesquisa e balanceamento automático.",
    anexos: ["template-avl.cpp", "testes-unitarios.cpp"],
    tipoEntrega: "ficheiro",
    peso: 30,
    nota: 18,
    feedback: "Excelente implementação! O código está bem estruturado e os comentários são claros. Apenas pequenos detalhes de otimização poderiam ser melhorados.",
  },
  {
    id: 3,
    titulo: "Projeto de Base de Dados - Sistema Hospitalar",
    cadeira: "Bases de Dados",
    codigo: "BD",
    professor: "Prof. Dr. João Pereira",
    dataEntrega: "2024-02-05",
    horaEntrega: "23:59",
    estado: "atrasado",
    prioridade: "alta",
    descricao: "Modelar e implementar uma base de dados para um sistema hospitalar. Incluir modelo conceptual, lógico, físico e queries SQL complexas.",
    anexos: ["requisitos-sistema.pdf", "modelo-er.png"],
    tipoEntrega: "ficheiro",
    peso: 35,
  },
  {
    id: 4,
    titulo: "Simulador de Scheduler de CPU",
    cadeira: "Sistemas Operativos",
    codigo: "SO",
    professor: "Prof. Dr. Rui Costa",
    dataEntrega: "2024-02-15",
    horaEntrega: "20:00",
    estado: "pendente",
    prioridade: "alta",
    descricao: "Implementar um simulador de algoritmos de scheduling de CPU (FIFO, SJF, Round Robin) em C. O programa deve mostrar estatísticas de performance.",
    anexos: ["makefile-template", "processos-exemplo.txt"],
    tipoEntrega: "ficheiro",
    peso: 45,
  },
  {
    id: 5,
    titulo: "Relatório de Análise de Algoritmos",
    cadeira: "Matemática Discreta",
    codigo: "MD",
    professor: "Prof. Dra. Ana Rodrigues",
    dataEntrega: "2024-01-20",
    horaEntrega: "16:00",
    estado: "avaliado",
    prioridade: "baixa",
    descricao: "Análise matemática da complexidade temporal e espacial de diferentes algoritmos de ordenação. Incluir demonstrações formais e gráficos comparativos.",
    anexos: ["template-relatorio.docx"],
    tipoEntrega: "ficheiro",
    peso: 20,
    nota: 16,
    feedback: "Boa análise teórica. As demonstrações estão corretas, mas os gráficos poderiam ser mais detalhados.",
  },
  {
    id: 6,
    titulo: "Aplicação Web - Portal do Estudante",
    cadeira: "Tecnologias Web",
    codigo: "TW",
    professor: "Prof. Dra. Sandra Oliveira",
    dataEntrega: "2024-02-20",
    horaEntrega: "23:59",
    estado: "pendente",
    prioridade: "media",
    descricao: "Desenvolver uma aplicação web responsiva para gestão académica usando HTML5, CSS3, JavaScript e PHP. Deve incluir autenticação e base de dados.",
    anexos: ["wireframes.pdf", "especificacoes-api.json"],
    tipoEntrega: "link",
    peso: 50,
  },
  {
    id: 7,
    titulo: "Análise de Redes com Wireshark",
    cadeira: "Redes de Computadores",
    codigo: "RC",
    professor: "Prof. Dr. Miguel Fernandes",
    dataEntrega: "2024-01-25",
    horaEntrega: "17:00",
    estado: "entregue",
    prioridade: "media",
    descricao: "Capturar e analisar tráfego de rede usando Wireshark. Identificar protocolos, analisar performance e detectar possíveis anomalias de segurança.",
    anexos: ["guiao-pratico.pdf", "samples.pcap"],
    tipoEntrega: "ficheiro",
    peso: 25,
    nota: 15,
    feedback: "Análise competente do tráfego. Poderia ter explorado mais as questões de segurança identificadas.",
  },
];

export function HomeworksView() {
  const [filtroSelecionado, setFiltroSelecionado] = useState("todos");
  const [trabalhoSelecionado, setTrabalhoSelecionado] = useState<Trabalho | null>(null);

  const getCorEstado = (estado: string) => {
    switch (estado) {
      case "pendente":
        return "text-[#D7CE07] bg-[#D7CE07]/10";
      case "entregue":
        return "text-blue-600 bg-blue-50";
      case "atrasado":
        return "text-red-600 bg-red-50";
      case "avaliado":
        return "text-green-600 bg-green-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getCorPrioridade = (prioridade: string) => {
    switch (prioridade) {
      case "alta":
        return "text-red-600 bg-red-50";
      case "media":
        return "text-orange-600 bg-orange-50";
      case "baixa":
        return "text-green-600 bg-green-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getIconeEstado = (estado: string) => {
    switch (estado) {
      case "pendente":
        return <Clock className="w-4 h-4" />;
      case "entregue":
        return <CheckCircle className="w-4 h-4" />;
      case "atrasado":
        return <XCircle className="w-4 h-4" />;
      case "avaliado":
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getIconeTipoEntrega = (tipo: string) => {
    switch (tipo) {
      case "ficheiro":
        return <FileText className="w-4 h-4" />;
      case "link":
        return <Link className="w-4 h-4" />;
      case "repositorio":
        return <Code className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const trabalhosFiltrados = trabalhosData.filter(trabalho => {
    if (filtroSelecionado === "todos") return true;
    return trabalho.estado === filtroSelecionado;
  });

  const getDiasAteEntrega = (dataEntrega: string) => {
    const hoje = new Date();
    const dataEntregaObj = new Date(dataEntrega);
    const diffTime = dataEntregaObj.getTime() - hoje.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="p-6">
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold text-[#0C1E33] flex items-center gap-3">
            <ClipboardCheck className="w-6 h-6 text-[#D7CE07]" />
            Trabalhos e Projetos
          </h1>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-1.5 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 text-sm font-medium">
              <Plus className="w-3.5 h-3.5" />
              Entregar Trabalho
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
            { key: "todos", label: "Todos os Trabalhos" },
            { key: "pendente", label: "Pendentes" },
            { key: "entregue", label: "Entregues" },
            { key: "atrasado", label: "Atrasados" },
            { key: "avaliado", label: "Avaliados" },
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

      {/* Lista de Trabalhos */}
      <div className="space-y-4 mb-8">
        {trabalhosFiltrados.map((trabalho) => {
          const diasAteEntrega = getDiasAteEntrega(trabalho.dataEntrega);
          
          return (
            <div
              key={trabalho.id}
              className="bg-white border border-[#CED8E5] rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-[#0C1E33] text-lg">
                      {trabalho.titulo}
                    </h3>
                    <span
                      className={`px-2 py-1 rounded-md text-xs font-medium ${getCorPrioridade(
                        trabalho.prioridade
                      )}`}
                    >
                      Prioridade {trabalho.prioridade}
                    </span>
                    <span className="px-2 py-1 bg-[#F4F6F7] text-[#495D72] text-xs rounded">
                      {trabalho.peso}% da nota final
                    </span>
                  </div>
                  <p className="text-[#495D72] text-sm mb-2">
                    {trabalho.cadeira} ({trabalho.codigo}) • {trabalho.professor}
                  </p>
                  <p className="text-[#495D72] text-sm">
                    {trabalho.descricao}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span
                    className={`px-3 py-1 rounded-md text-sm font-medium flex items-center gap-2 ${getCorEstado(
                      trabalho.estado
                    )}`}
                  >
                    {getIconeEstado(trabalho.estado)}
                    {trabalho.estado === "pendente" ? "Pendente" :
                     trabalho.estado === "entregue" ? "Entregue" :
                     trabalho.estado === "atrasado" ? "Atrasado" : "Avaliado"}
                  </span>
                  {trabalho.nota && (
                    <span className="px-2 py-1 bg-green-50 text-green-700 text-sm font-semibold rounded">
                      Nota: {trabalho.nota}/20
                    </span>
                  )}
                </div>
              </div>

              {/* Data de Entrega e Detalhes */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-[#495D72] text-sm">
                    <CalendarDays className="w-4 h-4" />
                    <span>Entrega: {new Date(trabalho.dataEntrega).toLocaleDateString('pt-PT')} às {trabalho.horaEntrega}</span>
                  </div>
                  {trabalho.estado === "pendente" && (
                    <div className={`flex items-center gap-2 text-sm ${
                      diasAteEntrega <= 1 ? "text-red-600" : diasAteEntrega <= 3 ? "text-orange-600" : "text-green-600"
                    }`}>
                      <AlertTriangle className="w-4 h-4" />
                      <span>
                        {diasAteEntrega < 0 
                          ? `${Math.abs(diasAteEntrega)} dias em atraso`
                          : diasAteEntrega === 0 
                            ? "Entrega hoje"
                            : `${diasAteEntrega} dias restantes`
                        }
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#495D72] text-sm">Entregar via:</span>
                  <span className="px-2 py-1 bg-[#F4F6F7] text-[#495D72] text-xs rounded capitalize flex items-center gap-1">
                    {getIconeTipoEntrega(trabalho.tipoEntrega)}
                    {trabalho.tipoEntrega === "repositorio" ? "Repositório Git" : trabalho.tipoEntrega}
                  </span>
                </div>
              </div>

              {/* Anexos */}
              {trabalho.anexos.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs font-medium text-[#495D72] mb-2">Materiais de Apoio:</p>
                  <div className="flex flex-wrap gap-2">
                    {trabalho.anexos.map((anexo, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 px-3 py-1 bg-[#F4F6F7] rounded-md text-sm text-[#495D72] hover:bg-gray-200 cursor-pointer"
                      >
                        <FileText className="w-4 h-4" />
                        {anexo}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Feedback */}
              {trabalho.feedback && (
                <div className="mt-4 pt-4 border-t border-[#CED8E5]">
                  <p className="text-xs font-medium text-[#495D72] mb-2">Feedback do Professor:</p>
                  <p className="text-sm text-[#0C1E33] bg-[#F4F6F7] p-3 rounded">
                    {trabalho.feedback}
                  </p>
                </div>
              )}

              {/* Botões de Ação */}
              <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-[#CED8E5]">
                {trabalho.estado === "pendente" && (
                  <>
                    <button 
                      onClick={() => setTrabalhoSelecionado(trabalho)}
                      className="px-4 py-2 text-[#495D72] border border-[#CED8E5] rounded-md hover:bg-gray-50 text-sm"
                    >
                      Ver Detalhes
                    </button>
                    <button className="px-4 py-2 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 text-sm font-medium">
                      Entregar Trabalho
                    </button>
                  </>
                )}
                {trabalho.estado === "entregue" && (
                  <button className="px-4 py-2 text-[#495D72] border border-[#CED8E5] rounded-md hover:bg-gray-50 text-sm">
                    Ver Submissão
                  </button>
                )}
                {trabalho.estado === "avaliado" && (
                  <button className="px-4 py-2 text-[#495D72] border border-[#CED8E5] rounded-md hover:bg-gray-50 text-sm">
                    Ver Avaliação
                  </button>
                )}
                {trabalho.estado === "atrasado" && (
                  <button className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm font-medium">
                    Entregar (Em Atraso)
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Cards Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
          <h3 className="text-lg font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
            <div className="w-1 h-6 bg-[#D7CE07] rounded"></div>
            Esta Semana
          </h3>
          <div className="space-y-3">
            {trabalhosData
              .filter((trabalho) => trabalho.estado === "pendente" && getDiasAteEntrega(trabalho.dataEntrega) <= 7)
              .slice(0, 3)
              .map((trabalho) => (
                <div key={trabalho.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-[#0C1E33] text-sm">{trabalho.titulo}</p>
                    <p className="text-[#495D72] text-xs">{trabalho.cadeira}</p>
                  </div>
                  <span className="text-xs text-[#495D72]">
                    {getDiasAteEntrega(trabalho.dataEntrega)} dias
                  </span>
                </div>
              ))}
          </div>
        </div>

        <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
          <h3 className="text-lg font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
            <div className="w-1 h-6 bg-green-500 rounded"></div>
            Notas Recentes
          </h3>
          <div className="space-y-3">
            {trabalhosData
              .filter((trabalho) => trabalho.nota)
              .slice(0, 3)
              .map((trabalho) => (
                <div key={trabalho.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-[#0C1E33] text-sm">{trabalho.titulo}</p>
                    <p className="text-[#495D72] text-xs">{trabalho.cadeira}</p>
                  </div>
                  <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded">
                    {trabalho.nota}/20
                  </span>
                </div>
              ))}
          </div>
        </div>

        <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
          <h3 className="text-lg font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
            <div className="w-1 h-6 bg-red-500 rounded"></div>
            Atenção Requerida
          </h3>
          <div className="space-y-3">
            {trabalhosData
              .filter((trabalho) => trabalho.estado === "atrasado" || (trabalho.estado === "pendente" && getDiasAteEntrega(trabalho.dataEntrega) <= 2))
              .slice(0, 3)
              .map((trabalho) => (
                <div key={trabalho.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-[#0C1E33] text-sm">{trabalho.titulo}</p>
                    <p className="text-[#495D72] text-xs">{trabalho.cadeira}</p>
                  </div>
                  <span className="text-xs text-red-600 font-medium">
                    {trabalho.estado === "atrasado" 
                      ? `${Math.abs(getDiasAteEntrega(trabalho.dataEntrega))} dias atraso`
                      : getDiasAteEntrega(trabalho.dataEntrega) === 0 
                        ? "Hoje"
                        : `${getDiasAteEntrega(trabalho.dataEntrega)} dias`
                    }
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Modal de Detalhes */}
      {trabalhoSelecionado && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-[#0C1E33]">
                {trabalhoSelecionado.titulo}
              </h3>
              <button
                onClick={() => setTrabalhoSelecionado(null)}
                className="text-[#495D72] hover:text-[#0C1E33] text-xl"
              >
                ×
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-[#0C1E33] mb-3">Informações do Trabalho</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Cadeira:</span>
                    <span className="text-[#0C1E33]">{trabalhoSelecionado.cadeira} ({trabalhoSelecionado.codigo})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Professor:</span>
                    <span className="text-[#0C1E33]">{trabalhoSelecionado.professor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Data de Entrega:</span>
                    <span className="text-[#0C1E33]">{new Date(trabalhoSelecionado.dataEntrega).toLocaleDateString('pt-PT')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Hora Limite:</span>
                    <span className="text-[#0C1E33]">{trabalhoSelecionado.horaEntrega}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Peso na Avaliação:</span>
                    <span className="text-[#0C1E33]">{trabalhoSelecionado.peso}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Tipo de Entrega:</span>
                    <span className="text-[#0C1E33] capitalize">{trabalhoSelecionado.tipoEntrega}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-[#0C1E33] mb-3">Descrição Detalhada</h4>
                <p className="text-sm text-[#495D72] mb-4">
                  {trabalhoSelecionado.descricao}
                </p>
                
                {trabalhoSelecionado.anexos.length > 0 && (
                  <div>
                    <h4 className="font-semibold text-[#0C1E33] mb-3">Materiais de Apoio</h4>
                    <div className="space-y-2">
                      {trabalhoSelecionado.anexos.map((anexo, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-[#F4F6F7] rounded">
                          <FileText className="w-4 h-4 text-[#495D72]" />
                          <span className="text-sm text-[#0C1E33]">{anexo}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-[#CED8E5]">
              <button
                onClick={() => setTrabalhoSelecionado(null)}
                className="px-4 py-2 text-[#495D72] border border-[#CED8E5] rounded-md hover:bg-gray-50"
              >
                Fechar
              </button>
              <button className="px-4 py-2 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 font-medium">
                Entregar Trabalho
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

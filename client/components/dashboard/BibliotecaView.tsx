import { useState } from "react";
import {
  Book,
  Search,
  Filter,
  Calendar,
  User,
  Clock,
  AlertTriangle,
  CheckCircle,
  BookOpen,
  Download,
  Plus,
  Eye,
  Heart,
  Star,
  MapPin,
  RefreshCw,
  Calendar as CalendarIcon,
} from "lucide-react";

interface LivroEmprestado {
  id: number;
  titulo: string;
  autor: string;
  isbn: string;
  dataEmprestimo: string;
  dataDevolucao: string;
  dataRenovacao?: string;
  estado: "ativo" | "vencido" | "renovado" | "devolvido";
  renovacoesPendentes: number;
  localizacao: string;
  cota: string;
}

interface LivroBiblioteca {
  id: number;
  titulo: string;
  autor: string;
  editora: string;
  ano: number;
  isbn: string;
  categoria: string;
  disponibilidade: "disponivel" | "emprestado" | "reservado";
  localizacao: string;
  cota: string;
  descricao: string;
  avaliacaoMedia: number;
  numeroAvaliacoes: number;
  favorito: boolean;
}

interface Reserva {
  id: number;
  livroId: number;
  titulo: string;
  autor: string;
  dataReserva: string;
  posicaoFila: number;
  estimativaDisponibilidade: string;
  estado: "ativa" | "pronta" | "expirada";
}

const emprestimosData: LivroEmprestado[] = [
  {
    id: 1,
    titulo: "Clean Code: A Handbook of Agile Software Craftsmanship",
    autor: "Robert C. Martin",
    isbn: "978-0132350884",
    dataEmprestimo: "2024-01-10",
    dataDevolucao: "2024-02-10",
    estado: "ativo",
    renovacoesPendentes: 2,
    localizacao: "Biblioteca Central - Piso 2",
    cota: "004.2 MAR",
  },
  {
    id: 2,
    titulo: "Introduction to Algorithms",
    autor: "Thomas H. Cormen",
    isbn: "978-0262033848",
    dataEmprestimo: "2024-01-15",
    dataDevolucao: "2024-02-15",
    dataRenovacao: "2024-02-01",
    estado: "renovado",
    renovacoesPendentes: 1,
    localizacao: "Biblioteca Central - Piso 2",
    cota: "005.1 COR",
  },
  {
    id: 3,
    titulo: "Design Patterns: Elements of Reusable Object-Oriented Software",
    autor: "Erich Gamma",
    isbn: "978-0201633612",
    dataEmprestimo: "2024-01-05",
    dataDevolucao: "2024-01-20",
    estado: "vencido",
    renovacoesPendentes: 0,
    localizacao: "Biblioteca Central - Piso 2",
    cota: "005.1 GAM",
  },
];

const bibliotecaData: LivroBiblioteca[] = [
  {
    id: 1,
    titulo: "Clean Architecture: A Craftsman's Guide to Software Structure",
    autor: "Robert C. Martin",
    editora: "Prentice Hall",
    ano: 2017,
    isbn: "978-0134494166",
    categoria: "Engenharia de Software",
    disponibilidade: "disponivel",
    localizacao: "Biblioteca Central - Piso 2, Secção A",
    cota: "004.2 MAR",
    descricao: "Um guia abrangente sobre arquitetura de software e boas práticas de desenvolvimento.",
    avaliacaoMedia: 4.5,
    numeroAvaliacoes: 127,
    favorito: true,
  },
  {
    id: 2,
    titulo: "Computer Networks",
    autor: "Andrew S. Tanenbaum",
    editora: "Pearson",
    ano: 2021,
    isbn: "978-0132126953",
    categoria: "Redes de Computadores",
    disponibilidade: "emprestado",
    localizacao: "Biblioteca Central - Piso 1, Secção B",
    cota: "004.6 TAN",
    descricao: "Livro fundamental sobre redes de computadores, protocolos e comunicações.",
    avaliacaoMedia: 4.2,
    numeroAvaliacoes: 89,
    favorito: false,
  },
  {
    id: 3,
    titulo: "Database System Concepts",
    autor: "Abraham Silberschatz",
    editora: "McGraw-Hill",
    ano: 2020,
    isbn: "978-0078022159",
    categoria: "Bases de Dados",
    disponibilidade: "reservado",
    localizacao: "Biblioteca Central - Piso 1, Secção C",
    cota: "005.74 SIL",
    descricao: "Texto completo sobre conceitos fundamentais de sistemas de bases de dados.",
    avaliacaoMedia: 4.3,
    numeroAvaliacoes: 156,
    favorito: true,
  },
  {
    id: 4,
    titulo: "Artificial Intelligence: A Modern Approach",
    autor: "Stuart Russell, Peter Norvig",
    editora: "Pearson",
    ano: 2021,
    isbn: "978-0134610993",
    categoria: "Inteligência Artificial",
    disponibilidade: "disponivel",
    localizacao: "Biblioteca Central - Piso 3, Secção D",
    cota: "006.3 RUS",
    descricao: "O livro de referência mais usado mundialmente para ensino de Inteligência Artificial.",
    avaliacaoMedia: 4.7,
    numeroAvaliacoes: 203,
    favorito: false,
  },
];

const reservasData: Reserva[] = [
  {
    id: 1,
    livroId: 2,
    titulo: "Computer Networks",
    autor: "Andrew S. Tanenbaum",
    dataReserva: "2024-01-20",
    posicaoFila: 1,
    estimativaDisponibilidade: "2024-02-05",
    estado: "ativa",
  },
  {
    id: 2,
    livroId: 3,
    titulo: "Database System Concepts",
    autor: "Abraham Silberschatz",
    dataReserva: "2024-01-18",
    posicaoFila: 2,
    estimativaDisponibilidade: "2024-02-12",
    estado: "ativa",
  },
];

export function BibliotecaView() {
  const [abaAtiva, setAbaAtiva] = useState("catalogo");
  const [termoPesquisa, setTermoPesquisa] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("todas");
  const [livroSelecionado, setLivroSelecionado] = useState<LivroBiblioteca | null>(null);

  const getCorDisponibilidade = (disponibilidade: string) => {
    switch (disponibilidade) {
      case "disponivel":
        return "text-green-600 bg-green-50";
      case "emprestado":
        return "text-red-600 bg-red-50";
      case "reservado":
        return "text-orange-600 bg-orange-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getCorEstadoEmprestimo = (estado: string) => {
    switch (estado) {
      case "ativo":
        return "text-blue-600 bg-blue-50";
      case "vencido":
        return "text-red-600 bg-red-50";
      case "renovado":
        return "text-green-600 bg-green-50";
      case "devolvido":
        return "text-gray-600 bg-gray-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const livrosFiltrados = bibliotecaData.filter(livro => {
    if (filtroCategoria !== "todas" && livro.categoria !== filtroCategoria) return false;
    if (termoPesquisa) {
      const termo = termoPesquisa.toLowerCase();
      return (
        livro.titulo.toLowerCase().includes(termo) ||
        livro.autor.toLowerCase().includes(termo) ||
        livro.categoria.toLowerCase().includes(termo)
      );
    }
    return true;
  });

  const getDiasAteVencimento = (dataVencimento: string) => {
    const hoje = new Date();
    const vencimento = new Date(dataVencimento);
    const diffTime = vencimento.getTime() - hoje.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const renderEstrelas = (avaliacao: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((estrela) => (
          <Star
            key={estrela}
            className={`w-4 h-4 ${
              estrela <= avaliacao ? "text-yellow-400 fill-current" : "text-gray-300"
            }`}
          />
        ))}
        <span className="text-sm text-[#495D72] ml-1">{avaliacao.toFixed(1)}</span>
      </div>
    );
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold text-[#0C1E33] flex items-center gap-3">
            <Book className="w-5 h-5 text-[#D7CE07]" />
            Biblioteca Digital
          </h1>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-1.5 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 text-sm font-medium">
              <Plus className="w-3.5 h-3.5" />
              Sugerir Livro
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 border border-[#CED8E5] rounded-md text-[#495D72] hover:bg-gray-50 text-sm">
              <Filter className="w-3.5 h-3.5" />
              Filtros Avançados
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-[#0C1E33] text-white rounded-md hover:bg-[#0C1E33]/90 text-sm font-medium">
              <Download className="w-3.5 h-3.5" />
              Histórico
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-6">
          {[
            { key: "catalogo", label: "Catálogo", icon: Book },
            { key: "emprestimos", label: "Meus Empréstimos", icon: BookOpen },
            { key: "reservas", label: "Reservas", icon: Calendar },
            { key: "favoritos", label: "Favoritos", icon: Heart },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setAbaAtiva(tab.key)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                abaAtiva === tab.key
                  ? "bg-[#D7CE07] text-[#0C1E33]"
                  : "bg-gray-100 text-[#495D72] hover:bg-gray-200"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Catálogo */}
      {abaAtiva === "catalogo" && (
        <div>
          {/* Pesquisa e Filtros */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#495D72]" />
                <input
                  type="text"
                  placeholder="Pesquisar livros, autores..."
                  value={termoPesquisa}
                  onChange={(e) => setTermoPesquisa(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-[#CED8E5] rounded-md text-sm"
                />
              </div>
            </div>
            <select
              value={filtroCategoria}
              onChange={(e) => setFiltroCategoria(e.target.value)}
              className="px-3 py-2 border border-[#CED8E5] rounded-md text-sm"
            >
              <option value="todas">Todas as Categorias</option>
              <option value="Engenharia de Software">Engenharia de Software</option>
              <option value="Redes de Computadores">Redes de Computadores</option>
              <option value="Bases de Dados">Bases de Dados</option>
              <option value="Inteligência Artificial">Inteligência Artificial</option>
            </select>
          </div>

          {/* Lista de Livros */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {livrosFiltrados.map((livro) => (
              <div
                key={livro.id}
                className="bg-white border border-[#CED8E5] rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setLivroSelecionado(livro)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#0C1E33] text-sm mb-2 line-clamp-2">
                      {livro.titulo}
                    </h3>
                    <p className="text-[#495D72] text-sm mb-1">{livro.autor}</p>
                    <p className="text-[#495D72] text-xs">{livro.editora}, {livro.ano}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    {livro.favorito && <Heart className="w-4 h-4 text-red-500 fill-current" />}
                    <span
                      className={`px-2 py-1 rounded-md text-xs font-medium ${getCorDisponibilidade(
                        livro.disponibilidade
                      )}`}
                    >
                      {livro.disponibilidade === "disponivel" ? "Disponível" :
                       livro.disponibilidade === "emprestado" ? "Emprestado" : "Reservado"}
                    </span>
                  </div>
                </div>

                <div className="mb-3">
                  <span className="px-2 py-1 bg-[#F4F6F7] text-[#495D72] text-xs rounded">
                    {livro.categoria}
                  </span>
                </div>

                <div className="mb-3">
                  {renderEstrelas(livro.avaliacaoMedia)}
                  <p className="text-xs text-[#495D72] mt-1">
                    {livro.numeroAvaliacoes} avaliações
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#CED8E5]">
                  <div className="flex items-center gap-1 text-xs text-[#495D72]">
                    <MapPin className="w-3 h-3" />
                    <span>{livro.cota}</span>
                  </div>
                  <button className="text-[#D7CE07] hover:text-[#D7CE07]/80 text-sm font-medium">
                    Ver Detalhes
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Meus Empréstimos */}
      {abaAtiva === "emprestimos" && (
        <div>
          <div className="bg-white border border-[#CED8E5] rounded-lg">
            <div className="p-6 border-b border-[#CED8E5]">
              <h3 className="text-lg font-semibold text-[#0C1E33] flex items-center gap-2">
                <div className="w-1 h-6 bg-[#D7CE07] rounded"></div>
                Empréstimos Ativos ({emprestimosData.filter(e => e.estado !== "devolvido").length})
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {emprestimosData.filter(e => e.estado !== "devolvido").map((emprestimo) => {
                  const diasRestantes = getDiasAteVencimento(emprestimo.dataDevolucao);
                  
                  return (
                    <div key={emprestimo.id} className="border border-[#CED8E5] rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-semibold text-[#0C1E33] text-sm mb-1">
                            {emprestimo.titulo}
                          </h4>
                          <p className="text-[#495D72] text-sm">{emprestimo.autor}</p>
                          <p className="text-[#495D72] text-xs mt-1">
                            Cota: {emprestimo.cota} • {emprestimo.localizacao}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <span
                            className={`px-2 py-1 rounded-md text-xs font-medium ${getCorEstadoEmprestimo(
                              emprestimo.estado
                            )}`}
                          >
                            {emprestimo.estado === "ativo" ? "Ativo" :
                             emprestimo.estado === "vencido" ? "Vencido" :
                             emprestimo.estado === "renovado" ? "Renovado" : "Devolvido"}
                          </span>
                          {emprestimo.estado === "vencido" && (
                            <AlertTriangle className="w-4 h-4 text-red-600" />
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-[#495D72]">Data Empréstimo:</span>
                          <p className="text-[#0C1E33] font-medium">
                            {new Date(emprestimo.dataEmprestimo).toLocaleDateString('pt-PT')}
                          </p>
                        </div>
                        <div>
                          <span className="text-[#495D72]">Data Devolução:</span>
                          <p className={`font-medium ${
                            diasRestantes < 0 ? "text-red-600" :
                            diasRestantes <= 3 ? "text-orange-600" :
                            "text-[#0C1E33]"
                          }`}>
                            {new Date(emprestimo.dataDevolucao).toLocaleDateString('pt-PT')}
                          </p>
                          {diasRestantes >= 0 && (
                            <p className="text-xs text-[#495D72]">
                              {diasRestantes === 0 ? "Vence hoje" :
                               diasRestantes === 1 ? "Vence amanhã" :
                               `${diasRestantes} dias restantes`}
                            </p>
                          )}
                          {diasRestantes < 0 && (
                            <p className="text-xs text-red-600">
                              {Math.abs(diasRestantes)} dias em atraso
                            </p>
                          )}
                        </div>
                        <div>
                          <span className="text-[#495D72]">Renovações:</span>
                          <p className="text-[#0C1E33] font-medium">
                            {emprestimo.renovacoesPendentes} disponíveis
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-[#CED8E5]">
                        {emprestimo.renovacoesPendentes > 0 && emprestimo.estado !== "vencido" && (
                          <button className="flex items-center gap-1 px-3 py-1 bg-[#D7CE07] text-[#0C1E33] rounded text-sm hover:bg-[#D7CE07]/90">
                            <RefreshCw className="w-3 h-3" />
                            Renovar
                          </button>
                        )}
                        <button className="px-3 py-1 border border-[#CED8E5] rounded text-sm text-[#495D72] hover:bg-gray-50">
                          Devolver
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reservas */}
      {abaAtiva === "reservas" && (
        <div>
          <div className="bg-white border border-[#CED8E5] rounded-lg">
            <div className="p-6 border-b border-[#CED8E5]">
              <h3 className="text-lg font-semibold text-[#0C1E33] flex items-center gap-2">
                <div className="w-1 h-6 bg-orange-500 rounded"></div>
                Reservas Ativas ({reservasData.length})
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {reservasData.map((reserva) => (
                  <div key={reserva.id} className="border border-[#CED8E5] rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-[#0C1E33] text-sm mb-1">
                          {reserva.titulo}
                        </h4>
                        <p className="text-[#495D72] text-sm">{reserva.autor}</p>
                      </div>
                      <span className="px-2 py-1 bg-orange-50 text-orange-600 rounded-md text-xs font-medium">
                        Reservado
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-[#495D72]">Data Reserva:</span>
                        <p className="text-[#0C1E33] font-medium">
                          {new Date(reserva.dataReserva).toLocaleDateString('pt-PT')}
                        </p>
                      </div>
                      <div>
                        <span className="text-[#495D72]">Posição na Fila:</span>
                        <p className="text-[#0C1E33] font-medium">#{reserva.posicaoFila}</p>
                      </div>
                      <div>
                        <span className="text-[#495D72]">Estimativa:</span>
                        <p className="text-[#0C1E33] font-medium">
                          {new Date(reserva.estimativaDisponibilidade).toLocaleDateString('pt-PT')}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end mt-4 pt-3 border-t border-[#CED8E5]">
                      <button className="px-3 py-1 border border-[#CED8E5] rounded text-sm text-[#495D72] hover:bg-gray-50">
                        Cancelar Reserva
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Favoritos */}
      {abaAtiva === "favoritos" && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bibliotecaData.filter(livro => livro.favorito).map((livro) => (
              <div
                key={livro.id}
                className="bg-white border border-[#CED8E5] rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setLivroSelecionado(livro)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#0C1E33] text-sm mb-2">
                      {livro.titulo}
                    </h3>
                    <p className="text-[#495D72] text-sm mb-1">{livro.autor}</p>
                    <p className="text-[#495D72] text-xs">{livro.editora}, {livro.ano}</p>
                  </div>
                  <Heart className="w-4 h-4 text-red-500 fill-current" />
                </div>

                <div className="mb-3">
                  {renderEstrelas(livro.avaliacaoMedia)}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#CED8E5]">
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium ${getCorDisponibilidade(
                      livro.disponibilidade
                    )}`}
                  >
                    {livro.disponibilidade === "disponivel" ? "Disponível" :
                     livro.disponibilidade === "emprestado" ? "Emprestado" : "Reservado"}
                  </span>
                  <button className="text-[#D7CE07] hover:text-[#D7CE07]/80 text-sm font-medium">
                    Ver Detalhes
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal de Detalhes do Livro */}
      {livroSelecionado && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-[#0C1E33]">
                {livroSelecionado.titulo}
              </h3>
              <button
                onClick={() => setLivroSelecionado(null)}
                className="text-[#495D72] hover:text-[#0C1E33] text-xl"
              >
                ×
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-[#0C1E33] mb-3">Informações do Livro</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Autor:</span>
                    <span className="text-[#0C1E33]">{livroSelecionado.autor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Editora:</span>
                    <span className="text-[#0C1E33]">{livroSelecionado.editora}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Ano:</span>
                    <span className="text-[#0C1E33]">{livroSelecionado.ano}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">ISBN:</span>
                    <span className="text-[#0C1E33]">{livroSelecionado.isbn}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Categoria:</span>
                    <span className="text-[#0C1E33]">{livroSelecionado.categoria}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Cota:</span>
                    <span className="text-[#0C1E33]">{livroSelecionado.cota}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#495D72]">Localização:</span>
                    <span className="text-[#0C1E33]">{livroSelecionado.localizacao}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-[#0C1E33] mb-3">Avaliações e Descrição</h4>
                <div className="mb-4">
                  {renderEstrelas(livroSelecionado.avaliacaoMedia)}
                  <p className="text-sm text-[#495D72]">
                    Baseado em {livroSelecionado.numeroAvaliacoes} avaliações
                  </p>
                </div>
                
                <div>
                  <h5 className="font-medium text-[#0C1E33] mb-2">Descrição</h5>
                  <p className="text-sm text-[#495D72] leading-relaxed">
                    {livroSelecionado.descricao}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-between items-center mt-6 pt-4 border-t border-[#CED8E5]">
              <span
                className={`px-3 py-2 rounded-md text-sm font-medium ${getCorDisponibilidade(
                  livroSelecionado.disponibilidade
                )}`}
              >
                {livroSelecionado.disponibilidade === "disponivel" ? "Disponível para Empréstimo" :
                 livroSelecionado.disponibilidade === "emprestado" ? "Atualmente Emprestado" : 
                 "Disponível para Reserva"}
              </span>
              
              <div className="flex gap-3">
                <button
                  onClick={() => setLivroSelecionado(null)}
                  className="px-4 py-2 text-[#495D72] border border-[#CED8E5] rounded-md hover:bg-gray-50"
                >
                  Fechar
                </button>
                {livroSelecionado.disponibilidade === "disponivel" && (
                  <button className="px-4 py-2 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 font-medium">
                    Requisitar Empréstimo
                  </button>
                )}
                {livroSelecionado.disponibilidade === "emprestado" && (
                  <button className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 font-medium">
                    Fazer Reserva
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

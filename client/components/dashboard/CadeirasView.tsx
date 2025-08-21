import { useState } from "react";
import {
  Book,
  Plus,
  Search,
  Filter,
  Download,
  Star,
  AlertCircle,
  CheckCircle,
  Clock,
  FileText,
  Code,
  Upload,
  Edit3,
  Trash2,
  Eye,
  Calendar,
  Tag,
  BookOpen,
  FileCode,
  Image,
  Link,
  Save,
  X,
} from "lucide-react";
import { EditorApontamentos } from "./EditorApontamentos";
import { DigitalizacaoDemo } from "./DigitalizacaoDemo";

interface Cadeira {
  id: number;
  nome: string;
  codigo: string;
  professor: string;
  cor: string;
  ects: number;
  semestre: string;
  totalApontamentos: number;
}

interface Apontamento {
  id: number;
  cadeiraId: number;
  titulo: string;
  conteudo: string;
  tipo: "nota" | "resumo" | "codigo" | "exercicio" | "importante";
  importancia: "baixa" | "media" | "alta" | "critica";
  tags: string[];
  dataCriacao: string;
  dataModificacao: string;
  anexos: Anexo[];
  favorito: boolean;
}

interface Anexo {
  id: number;
  nome: string;
  tipo: "imagem" | "documento" | "codigo" | "link";
  url: string;
  tamanho?: string;
  textoOCR?: string;
}

const cadeirasData: Cadeira[] = [
  {
    id: 1,
    nome: "Programação II",
    codigo: "PROG2",
    professor: "Prof. Dr. António Silva",
    cor: "bg-blue-500",
    ects: 6,
    semestre: "2º Semestre",
    totalApontamentos: 15,
  },
  {
    id: 2,
    nome: "Estruturas de Dados",
    codigo: "ED",
    professor: "Prof. Dra. Maria Santos",
    cor: "bg-green-500",
    ects: 6,
    semestre: "2º Semestre",
    totalApontamentos: 23,
  },
  {
    id: 3,
    nome: "Bases de Dados",
    codigo: "BD",
    professor: "Prof. Dr. João Pereira",
    cor: "bg-orange-500",
    ects: 6,
    semestre: "2º Semestre",
    totalApontamentos: 18,
  },
  {
    id: 4,
    nome: "Sistemas Operativos",
    codigo: "SO",
    professor: "Prof. Dr. Rui Costa",
    cor: "bg-purple-500",
    ects: 6,
    semestre: "2º Semestre",
    totalApontamentos: 12,
  },
  {
    id: 5,
    nome: "Matemática Discreta",
    codigo: "MD",
    professor: "Prof. Dra. Ana Rodrigues",
    cor: "bg-pink-500",
    ects: 6,
    semestre: "1º Semestre",
    totalApontamentos: 28,
  },
  {
    id: 6,
    nome: "Redes de Computadores",
    codigo: "RC",
    professor: "Prof. Dr. Miguel Fernandes",
    cor: "bg-indigo-500",
    ects: 6,
    semestre: "2º Semestre",
    totalApontamentos: 9,
  },
];

const apontamentosData: Apontamento[] = [
  {
    id: 1,
    cadeiraId: 1,
    titulo: "Programação Orientada a Objetos - Conceitos Base",
    conteudo: `# Programação Orientada a Objetos

## Conceitos Fundamentais

### Classes e Objetos
- **Classe**: Modelo ou template que define os atributos e métodos
- **Objeto**: Instância de uma classe
- **Atributos**: Variáveis que armazenam o estado do objeto
- **Métodos**: Funções que definem o comportamento do objeto

### Princípios da POO
1. **Encapsulamento**: Ocultar detalhes internos da implementação
2. **Herança**: Reutilização de código através de hierarquias
3. **Polimorfismo**: Capacidade de objetos diferentes responderem à mesma interface
4. **Abstração**: Simplificação de conceitos complexos

## Exemplo em Java
\`\`\`java
public class Pessoa {
    private String nome;
    private int idade;
    
    public Pessoa(String nome, int idade) {
        this.nome = nome;
        this.idade = idade;
    }
    
    public String getNome() {
        return nome;
    }
    
    public void setNome(String nome) {
        this.nome = nome;
    }
}
\`\`\`

**Nota importante**: O encapsulamento é crucial para manter a integridade dos dados!`,
    tipo: "nota",
    importancia: "alta",
    tags: ["POO", "Java", "Conceitos", "Fundamentals"],
    dataCriacao: "2024-01-20",
    dataModificacao: "2024-01-22",
    anexos: [
      {
        id: 1,
        nome: "diagrama-classes.png",
        tipo: "imagem",
        url: "/uploads/diagrama-classes.png",
        tamanho: "245 KB",
      },
    ],
    favorito: true,
  },
  {
    id: 2,
    cadeiraId: 2,
    titulo: "Algoritmos de Ordenação - Complexidade",
    conteudo: `# Algoritmos de Ordenação

## Bubble Sort
- **Complexidade Temporal**: O(n²)
- **Complexidade Espacial**: O(1)
- **Estável**: Sim
- **In-place**: Sim

## Quick Sort
- **Complexidade Temporal**: O(n log n) médio, O(n²) pior caso
- **Complexidade Espacial**: O(log n)
- **Estável**: Não
- **In-place**: Sim

## Merge Sort
- **Complexidade Temporal**: O(n log n)
- **Complexidade Espacial**: O(n)
- **Estável**: Sim
- **In-place**: Não

### Implementação Quick Sort em C++
\`\`\`cpp
void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = (low - 1);
    
    for (int j = low; j <= high - 1; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i + 1], arr[high]);
    return (i + 1);
}
\`\`\``,
    tipo: "codigo",
    importancia: "critica",
    tags: ["Algoritmos", "Ordenação", "Complexidade", "C++"],
    dataCriacao: "2024-01-18",
    dataModificacao: "2024-01-19",
    anexos: [
      {
        id: 2,
        nome: "complexidade-comparacao.pdf",
        tipo: "documento",
        url: "/uploads/complexidade-comparacao.pdf",
        tamanho: "1.2 MB",
      },
    ],
    favorito: false,
  },
  {
    id: 3,
    cadeiraId: 3,
    titulo: "Modelo Relacional - Normalização",
    conteudo: `# Normalização de Bases de Dados

## Formas Normais

### 1ª Forma Normal (1NF)
- Eliminação de grupos repetitivos
- Cada atributo deve conter valores atómicos
- Cada registo deve ser único

### 2ª Forma Normal (2NF)
- Deve estar em 1NF
- Eliminação de dependências parciais
- Todos os atributos não-chave devem depender completamente da chave primária

### 3ª Forma Normal (3NF)
- Deve estar em 2NF
- Eliminação de dependências transitivas
- Nenhum atributo não-chave deve depender de outro atributo não-chave

## Exemplo de Normalização

**Tabela não normalizada:**
| ID_Funcionario | Nome | Departamento | Chefe_Departamento | Projeto1 | Projeto2 |

**Após normalização:**

**Funcionarios:**
| ID_Funcionario | Nome | ID_Departamento |

**Departamentos:**
| ID_Departamento | Nome_Departamento | Chefe |

**Projetos:**
| ID_Projeto | Nome_Projeto |

**Funcionario_Projetos:**
| ID_Funcionario | ID_Projeto |

## Notas Manuscritas Digitalizadas

**Texto digitalizado de apontamentos_aula_bd.jpg:**

Dependências funcionais:
- ID → Nome, Departamento
- Departamento → Chefe_Departamento
- Projeto → Descrição_Projeto

Passos de normalização:
1. Identificar dependências
2. Eliminar grupos repetitivos
3. Criar tabelas separadas
4. Estabelecer relações

**Professor enfatizou:** "A normalização reduz redundância mas pode aumentar complexidade de queries"`,
    tipo: "resumo",
    importancia: "alta",
    tags: ["Normalização", "Modelo Relacional", "BD", "Teoria", "Aula"],
    dataCriacao: "2024-01-15",
    dataModificacao: "2024-01-16",
    anexos: [
      {
        id: 10,
        nome: "apontamentos_aula_bd.jpg",
        tipo: "imagem",
        url: "/uploads/apontamentos_aula_bd.jpg",
        tamanho: "2.1 MB",
        textoOCR: `Dependências funcionais:
- ID → Nome, Departamento
- Departamento → Chefe_Departamento
- Projeto → Descrição_Projeto

Passos de normalização:
1. Identificar dependências
2. Eliminar grupos repetitivos
3. Criar tabelas separadas
4. Estabelecer relações

Professor enfatizou: "A normalização reduz redundância mas pode aumentar complexidade de queries"`
      }
    ],
    favorito: true,
  },
  {
    id: 4,
    cadeiraId: 1,
    titulo: "Resumo da Aula - Herança em Java",
    conteudo: `# Herança em Java - Aula 15

## Conceitos Principais

### Definição
A herança permite que uma classe (subclasse) herde atributos e métodos de outra classe (superclasse).

### Palavra-chave extends
\`\`\`java
public class Estudante extends Pessoa {
    private String matricula;
    private String curso;

    public Estudante(String nome, int idade, String matricula, String curso) {
        super(nome, idade); // Chama construtor da superclasse
        this.matricula = matricula;
        this.curso = curso;
    }
}
\`\`\`

### Override de Métodos
- Redefinir comportamento de métodos herdados
- Usar @Override para garantir correção
- super.metodo() para chamar versão da superclasse

## Vantagens da Herança
1. **Reutilização de código**
2. **Extensibilidade**
3. **Polimorfismo**
4. **Manutenibilidade**

## Cuidados
- Java só suporta herança simples
- Preferir composição quando apropriado
- Evitar hierarquias muito profundas

**Texto digitalizado de exercicios_heranca.pdf:**

Exercício 1: Criar hierarquia Animal → Mamífero → Cão
- Animal: nome, idade, som()
- Mamífero: tipoPelo, amamentar()
- Cão: raca, latir()

Exercício 2: Sistema de Funcionários
- Pessoa: nome, cpf
- Funcionario: salario, cargo
- Gerente: bonus, equipe[]`,
    tipo: "resumo",
    importancia: "alta",
    tags: ["Java", "Herança", "POO", "Resumo", "Aula"],
    dataCriacao: "2024-01-22",
    dataModificacao: "2024-01-22",
    anexos: [
      {
        id: 11,
        nome: "exercicios_heranca.pdf",
        tipo: "documento",
        url: "/uploads/exercicios_heranca.pdf",
        tamanho: "856 KB",
        textoOCR: `Exercício 1: Criar hierarquia Animal → Mamífero → Cão
- Animal: nome, idade, som()
- Mamífero: tipoPelo, amamentar()
- Cão: raca, latir()

Exercício 2: Sistema de Funcionários
- Pessoa: nome, cpf
- Funcionario: salario, cargo
- Gerente: bonus, equipe[]`
      },
      {
        id: 12,
        nome: "diagrama_heranca.jpg",
        tipo: "imagem",
        url: "/uploads/diagrama_heranca.jpg",
        tamanho: "1.8 MB",
        textoOCR: `Diagrama UML - Herança:

[Pessoa]
  ↑
[Funcionario]
  ↑
[Gerente]

Relação "is-a": Gerente é um Funcionario é uma Pessoa`
      }
    ],
    favorito: false,
  },
  {
    id: 5,
    cadeiraId: 2,
    titulo: "Notas de Estudo - Árvores Binárias de Pesquisa",
    conteudo: `# Árvores Binárias de Pesquisa (BST)

## Propriedades Fundamentais

### Definição
Uma BST é uma árvore binária onde:
- Todos os valores na subárvore esquerda são **menores** que o nó raiz
- Todos os valores na subárvore direita são **maiores** que o nó raiz
- Ambas as subárvores são também BSTs

### Operações Principais

#### Inserção
1. Começar na raiz
2. Se valor < nó atual → ir para esquerda
3. Se valor > nó atual → ir para direita
4. Inserir quando encontrar posição vazia

#### Pesquisa
- Complexidade: O(h) onde h é a altura da árvore
- Melhor caso: O(log n) - árvore balanceada
- Pior caso: O(n) - árvore degenerada

#### Remoção
**Três casos:**
1. **Nó folha**: simplesmente remover
2. **Nó com um filho**: substituir pelo filho
3. **Nó com dois filhos**: substituir pelo sucessor in-order

## Implementação em C++

\`\`\`cpp
struct No {
    int valor;
    No* esquerda;
    No* direita;

    No(int v) : valor(v), esquerda(nullptr), direita(nullptr) {}
};

class BST {
private:
    No* raiz;

    No* inserir(No* no, int valor) {
        if (no == nullptr) return new No(valor);

        if (valor < no->valor)
            no->esquerda = inserir(no->esquerda, valor);
        else if (valor > no->valor)
            no->direita = inserir(no->direita, valor);

        return no;
    }
};
\`\`\`

**Texto digitalizado de apontamentos_mao_bst.jpg:**

Exemplo prático BST:
Inserir sequência: 50, 30, 70, 20, 40, 60, 80

       50
      /  \\
    30    70
   / \\   / \\
  20 40 60 80

Traversal In-Order: 20, 30, 40, 50, 60, 70, 80 (ordenado!)

Altura = 3
Balanceamento: OK (diferença ≤ 1)`,
    tipo: "nota",
    importancia: "critica",
    tags: ["Árvores", "BST", "Estruturas de Dados", "C++", "Algoritmos"],
    dataCriacao: "2024-01-20",
    dataModificacao: "2024-01-21",
    anexos: [
      {
        id: 13,
        nome: "apontamentos_mao_bst.jpg",
        tipo: "imagem",
        url: "/uploads/apontamentos_mao_bst.jpg",
        tamanho: "3.2 MB",
        textoOCR: `Exemplo prático BST:
Inserir sequência: 50, 30, 70, 20, 40, 60, 80

       50
      /  \\
    30    70
   / \\   / \\
  20 40 60 80

Traversal In-Order: 20, 30, 40, 50, 60, 70, 80 (ordenado!)

Altura = 3
Balanceamento: OK (diferença ≤ 1)`
      }
    ],
    favorito: true,
  },
];

export function CadeirasView() {
  const [cadeiraSelecionada, setCadeiraSelecionada] = useState<Cadeira | null>(null);
  const [apontamentoSelecionado, setApontamentoSelecionado] = useState<Apontamento | null>(null);
  const [modoEdicao, setModoEdicao] = useState(false);
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [filtroImportancia, setFiltroImportancia] = useState("todas");
  const [termoPesquisa, setTermoPesquisa] = useState("");
  const [novoApontamento, setNovoApontamento] = useState({
    titulo: "",
    conteudo: "",
    tipo: "nota" as const,
    importancia: "media" as const,
    tags: [] as string[],
    anexos: [] as Anexo[],
  });
  const [mostrarDemo, setMostrarDemo] = useState(false);

  const getCorImportancia = (importancia: string) => {
    switch (importancia) {
      case "critica": return "text-red-600 bg-red-50 border-red-200";
      case "alta": return "text-orange-600 bg-orange-50 border-orange-200";
      case "media": return "text-blue-600 bg-blue-50 border-blue-200";
      case "baixa": return "text-green-600 bg-green-50 border-green-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getIconeTipo = (tipo: string) => {
    switch (tipo) {
      case "nota": return <FileText className="w-4 h-4" />;
      case "resumo": return <BookOpen className="w-4 h-4" />;
      case "codigo": return <Code className="w-4 h-4" />;
      case "exercicio": return <Edit3 className="w-4 h-4" />;
      case "importante": return <AlertCircle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getIconeImportancia = (importancia: string) => {
    switch (importancia) {
      case "critica": return <AlertCircle className="w-4 h-4 text-red-600" />;
      case "alta": return <Star className="w-4 h-4 text-orange-600" />;
      case "media": return <Clock className="w-4 h-4 text-blue-600" />;
      case "baixa": return <CheckCircle className="w-4 h-4 text-green-600" />;
      default: return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const apontamentosFiltrados = apontamentosData.filter(apontamento => {
    if (!cadeiraSelecionada || apontamento.cadeiraId !== cadeiraSelecionada.id) return false;
    
    if (filtroTipo !== "todos" && apontamento.tipo !== filtroTipo) return false;
    if (filtroImportancia !== "todas" && apontamento.importancia !== filtroImportancia) return false;
    
    if (termoPesquisa) {
      const termo = termoPesquisa.toLowerCase();
      return (
        apontamento.titulo.toLowerCase().includes(termo) ||
        apontamento.conteudo.toLowerCase().includes(termo) ||
        apontamento.tags.some(tag => tag.toLowerCase().includes(termo))
      );
    }
    
    return true;
  });

  const salvarApontamento = () => {
    // Lógica para salvar o novo apontamento
    console.log("Salvando apontamento:", novoApontamento);
    setModoEdicao(false);
    setNovoApontamento({
      titulo: "",
      conteudo: "",
      tipo: "nota",
      importancia: "media",
      tags: [],
      anexos: [],
    });
  };

  if (!cadeiraSelecionada) {
    // Vista de seleção de cadeira
    return (
      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-base font-semibold text-[#0C1E33] flex items-center gap-3 mb-2">
                <Book className="w-5 h-5 text-[#D7CE07]" />
                Cadeiras Inscritas
              </h1>
              <p className="text-[#495D72]">
                Selecione uma cadeira para ver e gerir os seus apontamentos
              </p>
            </div>
            <button
              onClick={() => setMostrarDemo(!mostrarDemo)}
              className="px-4 py-2 bg-[#0C1E33] text-white rounded-md hover:bg-[#0C1E33]/90 text-sm font-medium flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              {mostrarDemo ? "Ocultar" : "Ver"} Guia de Digitalização
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cadeirasData.map((cadeira) => (
            <div
              key={cadeira.id}
              className="bg-white border border-[#CED8E5] rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setCadeiraSelecionada(cadeira)}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-[#0C1E33] text-base mb-1">
                    {cadeira.nome}
                  </h3>
                  <p className="text-[#495D72] text-sm">{cadeira.codigo}</p>
                </div>
                <div className={`w-4 h-4 ${cadeira.cor} rounded-full`}></div>
              </div>

              <div className="space-y-2 text-sm text-[#495D72] mb-4">
                <p>{cadeira.professor}</p>
                <p>{cadeira.semestre} • {cadeira.ects} ECTS</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#CED8E5]">
                <span className="text-sm text-[#495D72]">
                  {cadeira.totalApontamentos} apontamentos
                </span>
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#D7CE07]" />
                  <span className="text-sm font-medium text-[#D7CE07]">
                    Ver Apontamentos
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Demo de Digitalização */}
        {mostrarDemo && (
          <div className="mt-8">
            <DigitalizacaoDemo />
          </div>
        )}

        {/* Estatísticas Gerais */}
        <div className="mt-8 bg-white border border-[#CED8E5] rounded-lg p-6">
          <h3 className="text-base font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
            <div className="w-1 h-6 bg-[#D7CE07] rounded"></div>
            Resumo dos Apontamentos
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <h4 className="text-sm font-medium text-[#495D72] mb-2">Total de Apontamentos</h4>
              <p className="text-lg font-bold text-[#0C1E33]">
                {cadeirasData.reduce((total, cadeira) => total + cadeira.totalApontamentos, 0)}
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-sm font-medium text-[#495D72] mb-2">Cadeiras Ativas</h4>
              <p className="text-lg font-bold text-[#0C1E33]">{cadeirasData.length}</p>
            </div>
            <div className="text-center">
              <h4 className="text-sm font-medium text-[#495D72] mb-2">Média por Cadeira</h4>
              <p className="text-lg font-bold text-[#0C1E33]">
                {Math.round(cadeirasData.reduce((total, cadeira) => total + cadeira.totalApontamentos, 0) / cadeirasData.length)}
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-sm font-medium text-[#495D72] mb-2">Total ECTS</h4>
              <p className="text-lg font-bold text-[#0C1E33]">
                {cadeirasData.reduce((total, cadeira) => total + cadeira.ects, 0)}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Vista detalhada da cadeira com apontamentos
  return (
    <div className="p-6">
      {/* Header da Cadeira */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCadeiraSelecionada(null)}
              className="text-[#495D72] hover:text-[#0C1E33] transition-colors"
            >
              ← Voltar às Cadeiras
            </button>
            <div className={`w-6 h-6 ${cadeiraSelecionada.cor} rounded-full`}></div>
            <div>
              <h1 className="text-base font-semibold text-[#0C1E33]">
                {cadeiraSelecionada.nome}
              </h1>
              <p className="text-[#495D72]">
                {cadeiraSelecionada.codigo} • {cadeiraSelecionada.professor}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setModoEdicao(true)}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 text-sm font-medium"
            >
              <Plus className="w-3.5 h-3.5" />
              Novo Apontamento
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 border border-[#CED8E5] rounded-md text-[#495D72] hover:bg-gray-50 text-sm">
              <Upload className="w-3.5 h-3.5" />
              Importar
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-[#0C1E33] text-white rounded-md hover:bg-[#0C1E33]/90 text-sm font-medium">
              <Download className="w-3.5 h-3.5" />
              Exportar
            </button>
          </div>
        </div>

        {/* Filtros e Pesquisa */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#495D72]" />
              <input
                type="text"
                placeholder="Pesquisar apontamentos..."
                value={termoPesquisa}
                onChange={(e) => setTermoPesquisa(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#CED8E5] rounded-md text-sm"
              />
            </div>
          </div>
          <select
            value={filtroTipo}
            onChange={(e) => setFiltroTipo(e.target.value)}
            className="px-3 py-2 border border-[#CED8E5] rounded-md text-sm"
          >
            <option value="todos">Todos os Tipos</option>
            <option value="nota">Notas</option>
            <option value="resumo">Resumos</option>
            <option value="codigo">Código</option>
            <option value="exercicio">Exercícios</option>
            <option value="importante">Importantes</option>
          </select>
          <select
            value={filtroImportancia}
            onChange={(e) => setFiltroImportancia(e.target.value)}
            className="px-3 py-2 border border-[#CED8E5] rounded-md text-sm"
          >
            <option value="todas">Todas as Importâncias</option>
            <option value="critica">Crítica</option>
            <option value="alta">Alta</option>
            <option value="media">Média</option>
            <option value="baixa">Baixa</option>
          </select>
        </div>
      </div>

      {modoEdicao ? (
        // Formulário de criação/edição
        <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-base font-semibold text-[#0C1E33]">
              Novo Apontamento
            </h3>
            <button
              onClick={() => setModoEdicao(false)}
              className="text-[#495D72] hover:text-[#0C1E33]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-[#0C1E33] mb-2">
                Título
              </label>
              <input
                type="text"
                value={novoApontamento.titulo}
                onChange={(e) => setNovoApontamento({...novoApontamento, titulo: e.target.value})}
                className="w-full px-3 py-2 border border-[#CED8E5] rounded-md text-sm"
                placeholder="Título do apontamento..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#0C1E33] mb-2">
                  Tipo
                </label>
                <select
                  value={novoApontamento.tipo}
                  onChange={(e) => setNovoApontamento({...novoApontamento, tipo: e.target.value as any})}
                  className="w-full px-3 py-2 border border-[#CED8E5] rounded-md text-sm"
                >
                  <option value="nota">Nota</option>
                  <option value="resumo">Resumo</option>
                  <option value="codigo">Código</option>
                  <option value="exercicio">Exercício</option>
                  <option value="importante">Importante</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0C1E33] mb-2">
                  Importância
                </label>
                <select
                  value={novoApontamento.importancia}
                  onChange={(e) => setNovoApontamento({...novoApontamento, importancia: e.target.value as any})}
                  className="w-full px-3 py-2 border border-[#CED8E5] rounded-md text-sm"
                >
                  <option value="baixa">Baixa</option>
                  <option value="media">Média</option>
                  <option value="alta">Alta</option>
                  <option value="critica">Crítica</option>
                </select>
              </div>
            </div>

            {/* Editor Avançado */}
            <EditorApontamentos
              conteudo={novoApontamento.conteudo}
              onConteudoChange={(conteudo) => setNovoApontamento({...novoApontamento, conteudo})}
              anexos={novoApontamento.anexos}
              onAnexosChange={(anexos) => setNovoApontamento({...novoApontamento, anexos})}
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setModoEdicao(false)}
                className="px-4 py-2 text-[#495D72] border border-[#CED8E5] rounded-md hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                onClick={salvarApontamento}
                className="px-4 py-2 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 font-medium flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Salvar Apontamento
              </button>
            </div>
          </div>
        </div>
      ) : (
        // Lista de apontamentos
        <div className="space-y-4">
          {apontamentosFiltrados.length === 0 ? (
            <div className="text-center py-12 bg-white border border-[#CED8E5] rounded-lg">
              <FileText className="w-12 h-12 text-[#495D72] mx-auto mb-4" />
              <h3 className="text-lg font-medium text-[#0C1E33] mb-2">
                Nenhum apontamento encontrado
              </h3>
              <p className="text-[#495D72] mb-4">
                {termoPesquisa || filtroTipo !== "todos" || filtroImportancia !== "todas"
                  ? "Tente ajustar os filtros de pesquisa."
                  : "Comece por criar o seu primeiro apontamento para esta cadeira."
                }
              </p>
              <button
                onClick={() => setModoEdicao(true)}
                className="px-4 py-2 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 font-medium"
              >
                Criar Primeiro Apontamento
              </button>
            </div>
          ) : (
            apontamentosFiltrados.map((apontamento) => (
              <div
                key={apontamento.id}
                className="bg-white border border-[#CED8E5] rounded-lg p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-[#0C1E33] text-base">
                        {apontamento.titulo}
                      </h3>
                      {apontamento.favorito && (
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-[#495D72] mb-3">
                      <div className="flex items-center gap-1">
                        {getIconeTipo(apontamento.tipo)}
                        <span className="capitalize">{apontamento.tipo}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {getIconeImportancia(apontamento.importancia)}
                        <span className="capitalize">{apontamento.importancia}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(apontamento.dataCriacao).toLocaleDateString('pt-PT')}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {apontamento.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-[#F4F6F7] text-[#495D72] text-xs rounded flex items-center gap-1"
                        >
                          <Tag className="w-3 h-3" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className={`px-2 py-1 rounded text-xs border ${getCorImportancia(apontamento.importancia)}`}>
                      {apontamento.importancia}
                    </div>
                  </div>
                </div>

                <div className="prose max-w-none text-sm text-[#495D72] mb-4">
                  {apontamento.conteudo.substring(0, 200)}...
                </div>

                {apontamento.anexos.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {apontamento.anexos.map((anexo) => (
                      <div
                        key={anexo.id}
                        className="flex items-center gap-2 px-3 py-1 bg-[#F4F6F7] rounded text-sm text-[#495D72]"
                      >
                        {anexo.tipo === "imagem" && <Image className="w-4 h-4" />}
                        {anexo.tipo === "documento" && <FileText className="w-4 h-4" />}
                        {anexo.tipo === "codigo" && <Code className="w-4 h-4" />}
                        {anexo.tipo === "link" && <Link className="w-4 h-4" />}
                        <span>{anexo.nome}</span>
                        {anexo.tamanho && <span className="text-xs">({anexo.tamanho})</span>}
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-[#CED8E5]">
                  <div className="text-xs text-[#495D72]">
                    Modificado em {new Date(apontamento.dataModificacao).toLocaleDateString('pt-PT')}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setApontamentoSelecionado(apontamento)}
                      className="p-2 text-[#495D72] hover:text-[#0C1E33] hover:bg-gray-100 rounded"
                      title="Ver detalhes"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      className="p-2 text-[#495D72] hover:text-[#0C1E33] hover:bg-gray-100 rounded"
                      title="Editar"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded"
                      title="Eliminar"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Modal de visualização detalhada */}
      {apontamentoSelecionado && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-base font-semibold text-[#0C1E33]">
                {apontamentoSelecionado.titulo}
              </h3>
              <button
                onClick={() => setApontamentoSelecionado(null)}
                className="text-[#495D72] hover:text-[#0C1E33] text-xl"
              >
                ×
              </button>
            </div>

            <div className="flex items-center gap-4 mb-6 text-sm text-[#495D72]">
              <div className="flex items-center gap-1">
                {getIconeTipo(apontamentoSelecionado.tipo)}
                <span className="capitalize">{apontamentoSelecionado.tipo}</span>
              </div>
              <div className="flex items-center gap-1">
                {getIconeImportancia(apontamentoSelecionado.importancia)}
                <span className="capitalize">{apontamentoSelecionado.importancia}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{new Date(apontamentoSelecionado.dataCriacao).toLocaleDateString('pt-PT')}</span>
              </div>
            </div>

            <div className="prose max-w-none mb-6">
              <pre className="whitespace-pre-wrap font-sans text-sm text-[#0C1E33]">
                {apontamentoSelecionado.conteudo}
              </pre>
            </div>

            {apontamentoSelecionado.anexos.length > 0 && (
              <div className="mb-6">
                <h4 className="font-semibold text-[#0C1E33] mb-3">Anexos</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {apontamentoSelecionado.anexos.map((anexo) => (
                    <div
                      key={anexo.id}
                      className="flex items-center gap-3 p-3 border border-[#CED8E5] rounded"
                    >
                      {anexo.tipo === "imagem" && <Image className="w-5 h-5 text-[#495D72]" />}
                      {anexo.tipo === "documento" && <FileText className="w-5 h-5 text-[#495D72]" />}
                      {anexo.tipo === "codigo" && <Code className="w-5 h-5 text-[#495D72]" />}
                      {anexo.tipo === "link" && <Link className="w-5 h-5 text-[#495D72]" />}
                      <div className="flex-1">
                        <p className="font-medium text-[#0C1E33] text-sm">{anexo.nome}</p>
                        {anexo.tamanho && (
                          <p className="text-xs text-[#495D72]">{anexo.tamanho}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#CED8E5]">
              <button
                onClick={() => setApontamentoSelecionado(null)}
                className="px-4 py-2 text-[#495D72] border border-[#CED8E5] rounded-md hover:bg-gray-50"
              >
                Fechar
              </button>
              <button className="px-4 py-2 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 font-medium">
                Editar Apontamento
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

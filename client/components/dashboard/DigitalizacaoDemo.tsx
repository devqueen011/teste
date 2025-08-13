import { useState } from "react";
import {
  Camera,
  Scan,
  FileText,
  Image,
  CheckCircle,
  AlertCircle,
  Download,
  Copy,
  Eye,
  Zap,
} from "lucide-react";

export function DigitalizacaoDemo() {
  const [exemplosAbertos, setExemplosAbertos] = useState(false);

  const exemplosDigitalizacao = [
    {
      id: 1,
      tipo: "Apontamentos de Aula",
      imagem: "/demo/apontamentos_matematica.jpg",
      textoOriginal: `Demonstração: Teorema de Pitágoras

a² + b² = c²

Exemplo:
- Cateto a = 3
- Cateto b = 4
- Hipotenusa c = ?

c² = 3² + 4²
c² = 9 + 16 = 25
c = √25 = 5

Aplicação prática:
- Construção civil
- Navegação
- Geometria analítica`,
      textoDigitalizado: `Demonstração: Teorema de Pitágoras

a² + b² = c²

Exemplo:
- Cateto a = 3
- Cateto b = 4
- Hipotenusa c = ?

c² = 3² + 4²
c² = 9 + 16 = 25
c = √25 = 5

Aplicação prática:
- Construção civil
- Navegação
- Geometria analítica`,
      precisao: 98,
    },
    {
      id: 2,
      tipo: "Esquemas e Diagramas",
      imagem: "/demo/diagrama_rede.jpg",
      textoOriginal: `Topologia de Rede

Router Central
├── Switch A (192.168.1.0/24)
│   ├── PC1: 192.168.1.10
│   ├── PC2: 192.168.1.11
│   └── Servidor: 192.168.1.100
│
└── Switch B (192.168.2.0/24)
    ├── PC3: 192.168.2.10
    └── PC4: 192.168.2.11

Protocolos:
- DHCP ativo
- DNS: 8.8.8.8
- Gateway: 192.168.1.1`,
      textoDigitalizado: `Topologia de Rede

Router Central
├── Switch A (192.168.1.0/24)
│   ├── PC1: 192.168.1.10
│   ├── PC2: 192.168.1.11
│   └── Servidor: 192.168.1.100
│
└── Switch B (192.168.2.0/24)
    ├── PC3: 192.168.2.10
    └── PC4: 192.168.2.11

Protocolos:
- DHCP ativo
- DNS: 8.8.8.8
- Gateway: 192.168.1.1`,
      precisao: 95,
    },
    {
      id: 3,
      tipo: "Código Manuscrito",
      imagem: "/demo/codigo_java.jpg",
      textoOriginal: `public class Calculadora {
    private double resultado;
    
    public double somar(double a, double b) {
        resultado = a + b;
        return resultado;
    }
    
    public double subtrair(double a, double b) {
        resultado = a - b;
        return resultado;
    }
    
    public double getResultado() {
        return resultado;
    }
}`,
      textoDigitalizado: `public class Calculadora {
    private double resultado;
    
    public double somar(double a, double b) {
        resultado = a + b;
        return resultado;
    }
    
    public double subtrair(double a, double b) {
        resultado = a - b;
        return resultado;
    }
    
    public double getResultado() {
        return resultado;
    }
}`,
      precisao: 92,
    },
  ];

  const dicas = [
    {
      icone: <Camera className="w-5 h-5 text-blue-600" />,
      titulo: "Fotografar Documentos",
      descricao: "Use boa iluminação e mantenha o documento plano. Evite sombras e reflexos.",
      exemplo: "💡 Fotografe em ambiente bem iluminado, de preferência com luz natural"
    },
    {
      icone: <Scan className="w-5 h-5 text-green-600" />,
      titulo: "OCR Automático",
      descricao: "O sistema automaticamente extrai texto de imagens e documentos digitalizados.",
      exemplo: "🤖 Precisão típica: 95-98% para texto dactilografado, 85-95% para manuscrito claro"
    },
    {
      icone: <FileText className="w-5 h-5 text-purple-600" />,
      titulo: "Edição Pós-OCR",
      descricao: "Revise e corrija o texto extraído antes de inserir nos apontamentos.",
      exemplo: "✏️ Sempre verifique números, fórmulas e termos técnicos específicos"
    },
    {
      icone: <Zap className="w-5 h-5 text-yellow-600" />,
      titulo: "Templates Inteligentes",
      descricao: "Use templates pré-definidos para estruturar resumos e apontamentos.",
      exemplo: "📋 Templates disponíveis: Resumo de Aula, Análise de Algoritmo, Capítulo de Livro"
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#D7CE07]/10 to-[#D7CE07]/5 border border-[#D7CE07]/20 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-[#0C1E33] mb-3 flex items-center gap-2">
          <Scan className="w-6 h-6 text-[#D7CE07]" />
          Digitalização de Documentos com OCR
        </h3>
        <p className="text-[#495D72] mb-4">
          Transforme apontamentos manuscritos, diagramas e documentos físicos em texto digital editável.
          Ideal para digitalizar notas de aula, exercícios resolvidos e esquemas.
        </p>
        <div className="flex items-center gap-2 text-sm text-[#0C1E33]">
          <CheckCircle className="w-4 h-4 text-green-600" />
          <span>Reconhecimento automático de texto (OCR)</span>
          <CheckCircle className="w-4 h-4 text-green-600" />
          <span>Suporte para múltiplos idiomas</span>
          <CheckCircle className="w-4 h-4 text-green-600" />
          <span>Preservação de formatação</span>
        </div>
      </div>

      {/* Dicas de Uso */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {dicas.map((dica, index) => (
          <div key={index} className="bg-white border border-[#CED8E5] rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                {dica.icone}
              </div>
              <div>
                <h4 className="font-semibold text-[#0C1E33] text-sm mb-1">
                  {dica.titulo}
                </h4>
                <p className="text-[#495D72] text-sm mb-2">
                  {dica.descricao}
                </p>
                <div className="bg-[#F4F6F7] rounded p-2 text-xs text-[#495D72]">
                  {dica.exemplo}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Botão para Ver Exemplos */}
      <div className="text-center">
        <button
          onClick={() => setExemplosAbertos(!exemplosAbertos)}
          className="px-6 py-3 bg-[#D7CE07] text-[#0C1E33] rounded-lg hover:bg-[#D7CE07]/90 font-medium flex items-center gap-2 mx-auto"
        >
          <Eye className="w-4 h-4" />
          {exemplosAbertos ? "Ocultar" : "Ver"} Exemplos de Digitalização
        </button>
      </div>

      {/* Exemplos de Digitalização */}
      {exemplosAbertos && (
        <div className="space-y-6">
          <h4 className="text-lg font-semibold text-[#0C1E33] text-center">
            Exemplos de Digitalização com OCR
          </h4>
          
          {exemplosDigitalizacao.map((exemplo) => (
            <div key={exemplo.id} className="bg-white border border-[#CED8E5] rounded-lg overflow-hidden">
              <div className="bg-[#F4F6F7] px-6 py-4 border-b border-[#CED8E5]">
                <div className="flex items-center justify-between">
                  <h5 className="font-semibold text-[#0C1E33]">{exemplo.tipo}</h5>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-[#495D72]">Precisão OCR:</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      exemplo.precisao >= 95 ? "bg-green-100 text-green-700" :
                      exemplo.precisao >= 90 ? "bg-yellow-100 text-yellow-700" :
                      "bg-red-100 text-red-700"
                    }`}>
                      {exemplo.precisao}%
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h6 className="font-medium text-[#0C1E33] mb-3 flex items-center gap-2">
                      <Image className="w-4 h-4" />
                      Documento Original
                    </h6>
                    <div className="bg-gray-100 rounded-lg p-4 h-64 flex items-center justify-center text-[#495D72]">
                      <div className="text-center">
                        <Image className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Imagem: {exemplo.imagem}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h6 className="font-medium text-[#0C1E33] flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        Texto Extraído (OCR)
                      </h6>
                      <button
                        onClick={() => navigator.clipboard.writeText(exemplo.textoDigitalizado)}
                        className="text-[#D7CE07] hover:text-[#D7CE07]/80 p-1"
                        title="Copiar texto"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="bg-[#F4F6F7] border border-[#CED8E5] rounded-lg p-4 h-64 overflow-y-auto">
                      <pre className="text-sm text-[#0C1E33] whitespace-pre-wrap font-mono">
                        {exemplo.textoDigitalizado}
                      </pre>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-green-800 font-medium">Digitalização Concluída</p>
                      <p className="text-sm text-green-700">
                        O texto foi extraído com {exemplo.precisao}% de precisão e está pronto para ser inserido nos seus apontamentos.
                        Recomenda-se sempre uma revisão final para garantir 100% de precisão.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Formatos Suportados */}
      <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
        <h4 className="font-semibold text-[#0C1E33] mb-4">Formatos Suportados</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-[#F4F6F7] rounded-lg">
            <Image className="w-8 h-8 mx-auto mb-2 text-[#495D72]" />
            <p className="text-sm font-medium text-[#0C1E33]">Imagens</p>
            <p className="text-xs text-[#495D72]">JPG, PNG, WEBP</p>
          </div>
          <div className="text-center p-3 bg-[#F4F6F7] rounded-lg">
            <FileText className="w-8 h-8 mx-auto mb-2 text-[#495D72]" />
            <p className="text-sm font-medium text-[#0C1E33]">Documentos</p>
            <p className="text-xs text-[#495D72]">PDF, DOC, DOCX</p>
          </div>
          <div className="text-center p-3 bg-[#F4F6F7] rounded-lg">
            <Camera className="w-8 h-8 mx-auto mb-2 text-[#495D72]" />
            <p className="text-sm font-medium text-[#0C1E33]">Foto Direta</p>
            <p className="text-xs text-[#495D72]">Câmara do dispositivo</p>
          </div>
          <div className="text-center p-3 bg-[#F4F6F7] rounded-lg">
            <Scan className="w-8 h-8 mx-auto mb-2 text-[#495D72]" />
            <p className="text-sm font-medium text-[#0C1E33]">Scanner</p>
            <p className="text-xs text-[#495D72]">Documentos físicos</p>
          </div>
        </div>
      </div>
    </div>
  );
}

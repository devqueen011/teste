import { useState, useRef } from "react";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Heading1,
  Heading2,
  Heading3,
  Code,
  Quote,
  Upload,
  Camera,
  FileText,
  Image,
  Scan,
  X,
  Download,
  Eye,
  EyeOff,
} from "lucide-react";

interface EditorApontamentosProps {
  conteudo: string;
  onConteudoChange: (conteudo: string) => void;
  anexos: any[];
  onAnexosChange: (anexos: any[]) => void;
}

export function EditorApontamentos({ 
  conteudo, 
  onConteudoChange, 
  anexos, 
  onAnexosChange 
}: EditorApontamentosProps) {
  const [modoPreview, setModoPreview] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const inserirTexto = (antes: string, depois: string = "") => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const inicio = textarea.selectionStart;
    const fim = textarea.selectionEnd;
    const textoSelecionado = conteudo.substring(inicio, fim);
    
    const novoTexto = 
      conteudo.substring(0, inicio) + 
      antes + textoSelecionado + depois + 
      conteudo.substring(fim);
    
    onConteudoChange(novoTexto);
    
    // Reposicionar cursor
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        inicio + antes.length, 
        inicio + antes.length + textoSelecionado.length
      );
    }, 0);
  };

  const inserirTemplate = (template: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const inicio = textarea.selectionStart;
    const novoTexto = 
      conteudo.substring(0, inicio) + 
      template + 
      conteudo.substring(inicio);
    
    onConteudoChange(novoTexto);
    
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(inicio + template.length, inicio + template.length);
    }, 0);
  };

  const handleFileUpload = async (files: FileList | null) => {
    if (!files) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fileId = `${Date.now()}-${i}`;
      
      // Simular progress de upload
      setUploadProgress(prev => ({ ...prev, [fileId]: 0 }));
      
      // Simular OCR se for imagem
      if (file.type.startsWith('image/')) {
        // Simular processamento OCR
        for (let progress = 0; progress <= 100; progress += 10) {
          await new Promise(resolve => setTimeout(resolve, 100));
          setUploadProgress(prev => ({ ...prev, [fileId]: progress }));
        }
        
        // Simular texto extraído (em produção seria feito OCR real)
        const textoOCR = await simularOCR(file);
        
        const novoAnexo = {
          id: Date.now() + i,
          nome: file.name,
          tipo: "imagem" as const,
          url: URL.createObjectURL(file),
          tamanho: formatarTamanho(file.size),
          textoOCR: textoOCR,
        };
        
        onAnexosChange([...anexos, novoAnexo]);
      } else {
        // Para outros tipos de arquivo
        const novoAnexo = {
          id: Date.now() + i,
          nome: file.name,
          tipo: file.type.includes('pdf') ? "documento" as const : "documento" as const,
          url: URL.createObjectURL(file),
          tamanho: formatarTamanho(file.size),
        };
        
        onAnexosChange([...anexos, novoAnexo]);
      }
      
      setUploadProgress(prev => {
        const newProgress = { ...prev };
        delete newProgress[fileId];
        return newProgress;
      });
    }
  };

  const simularOCR = async (file: File): Promise<string> => {
    // Em produção, aqui seria feita a chamada para um serviço de OCR real
    // como Google Vision API, Azure Computer Vision, ou Tesseract.js
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(`Texto extraído de ${file.name}:\n\nEste é um exemplo de texto que seria extraído da imagem digitalizada através de OCR (Optical Character Recognition).\n\n• Reconhecimento de texto manuscrito\n• Conversão de imagens para texto\n• Preservação da formatação original`);
      }, 1000);
    });
  };

  const formatarTamanho = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const renderMarkdown = (texto: string) => {
    // Renderização básica de Markdown
    return texto
      .replace(/^# (.*$)/gm, '<h1 class="text-lg font-bold mb-4 text-gray-900">$1</h1>')
      .replace(/^## (.*$)/gm, '<h2 class="text-base font-semibold mb-3 text-gray-800">$1</h2>')
      .replace(/^### (.*$)/gm, '<h3 class="text-sm font-medium mb-2 text-gray-700">$1</h3>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
      .replace(/`(.*?)`/g, '<code class="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">$1</code>')
      .replace(/^- (.*$)/gm, '<li class="ml-4 list-disc">$1</li>')
      .replace(/^1\. (.*$)/gm, '<li class="ml-4 list-decimal">$1</li>')
      .replace(/```([\s\S]*?)```/g, '<pre class="bg-gray-100 p-4 rounded-md font-mono text-sm overflow-x-auto mb-4"><code>$1</code></pre>')
      .replace(/\n/g, '<br/>');
  };

  const templates = [
    {
      nome: "Resumo de Aula",
      template: `# Resumo da Aula - [Data]

## Tópicos Abordados
- 
- 
- 

## Conceitos Importantes
### [Conceito 1]


### [Conceito 2]


## Exemplos Práticos
\`\`\`
// Código de exemplo

\`\`\`

## Pontos a Rever
- 
- 

## Para a Próxima Aula
- 
`
    },
    {
      nome: "Resumo de Capítulo",
      template: `# [Nome do Capítulo]

## Introdução


## Conceitos Principais
### [Conceito 1]
**Definição:** 

**Características:**
- 
- 
- 

### [Conceito 2]
**Definição:** 

**Características:**
- 
- 
- 

## Exemplos e Aplicações


## Conclusões
- 
- 
- 

## Questões para Revisão
1. 
2. 
3. 
`
    },
    {
      nome: "Análise de Algoritmo",
      template: `# Análise do Algoritmo: [Nome]

## Descrição
**Objetivo:** 

**Funcionamento:** 

## Complexidade
- **Temporal:** O()
- **Espacial:** O()

## Implementação
\`\`\`[linguagem]


\`\`\`

## Vantagens
- 
- 

## Desvantagens
- 
- 

## Casos de Uso
- 
- 
`
    }
  ];

  return (
    <div className="space-y-6">
      {/* Barra de Ferramentas */}
      <div className="border border-[#CED8E5] rounded-lg p-4 bg-[#F4F6F7]">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-[#0C1E33]">Editor de Apontamentos</h4>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setModoPreview(!modoPreview)}
              className={`px-3 py-1 rounded text-sm flex items-center gap-2 ${
                modoPreview 
                  ? "bg-[#D7CE07] text-[#0C1E33]" 
                  : "bg-white text-[#495D72] border border-[#CED8E5]"
              }`}
            >
              {modoPreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {modoPreview ? "Editar" : "Preview"}
            </button>
          </div>
        </div>

        {!modoPreview && (
          <>
            {/* Ferramentas de Formatação */}
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <div className="flex items-center gap-1 bg-white rounded border border-[#CED8E5] p-1">
                <button
                  onClick={() => inserirTexto("# ", "")}
                  className="p-1 hover:bg-gray-100 rounded"
                  title="Título 1"
                >
                  <Heading1 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => inserirTexto("## ", "")}
                  className="p-1 hover:bg-gray-100 rounded"
                  title="Título 2"
                >
                  <Heading2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => inserirTexto("### ", "")}
                  className="p-1 hover:bg-gray-100 rounded"
                  title="Título 3"
                >
                  <Heading3 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1 bg-white rounded border border-[#CED8E5] p-1">
                <button
                  onClick={() => inserirTexto("**", "**")}
                  className="p-1 hover:bg-gray-100 rounded"
                  title="Negrito"
                >
                  <Bold className="w-4 h-4" />
                </button>
                <button
                  onClick={() => inserirTexto("*", "*")}
                  className="p-1 hover:bg-gray-100 rounded"
                  title="Itálico"
                >
                  <Italic className="w-4 h-4" />
                </button>
                <button
                  onClick={() => inserirTexto("`", "`")}
                  className="p-1 hover:bg-gray-100 rounded"
                  title="Código Inline"
                >
                  <Code className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1 bg-white rounded border border-[#CED8E5] p-1">
                <button
                  onClick={() => inserirTexto("- ", "")}
                  className="p-1 hover:bg-gray-100 rounded"
                  title="Lista"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() => inserirTexto("1. ", "")}
                  className="p-1 hover:bg-gray-100 rounded"
                  title="Lista Numerada"
                >
                  <ListOrdered className="w-4 h-4" />
                </button>
                <button
                  onClick={() => inserirTexto("> ", "")}
                  className="p-1 hover:bg-gray-100 rounded"
                  title="Citação"
                >
                  <Quote className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => inserirTexto("```\n", "\n```")}
                className="px-3 py-1 bg-white rounded border border-[#CED8E5] hover:bg-gray-100 text-sm flex items-center gap-2"
                title="Bloco de Código"
              >
                <Code className="w-4 h-4" />
                Código
              </button>
            </div>

            {/* Templates */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-[#0C1E33] mb-2">
                Templates Rápidos:
              </label>
              <div className="flex gap-2 flex-wrap">
                {templates.map((template, index) => (
                  <button
                    key={index}
                    onClick={() => inserirTemplate(template.template)}
                    className="px-3 py-1 bg-white border border-[#CED8E5] rounded text-sm hover:bg-[#D7CE07]/10 hover:border-[#D7CE07]"
                  >
                    {template.nome}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Editor/Preview */}
      <div className="grid grid-cols-1 gap-6">
        {modoPreview ? (
          <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
            <h4 className="font-semibold text-[#0C1E33] mb-4">Preview</h4>
            <div 
              className="prose max-w-none"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(conteudo) }}
            />
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-[#0C1E33] mb-2">
              Conteúdo do Apontamento
            </label>
            <textarea
              ref={textareaRef}
              value={conteudo}
              onChange={(e) => onConteudoChange(e.target.value)}
              rows={16}
              className="w-full px-4 py-3 border border-[#CED8E5] rounded-lg text-sm font-mono resize-none focus:outline-none focus:ring-2 focus:ring-[#D7CE07] focus:border-transparent"
              placeholder="Escreva o seu apontamento aqui... (Suporta Markdown)&#10;&#10;Exemplos:&#10;# Título Principal&#10;## Subtítulo&#10;**Texto em negrito**&#10;*Texto em itálico*&#10;- Lista de itens&#10;1. Lista numerada&#10;`código inline`&#10;&#10;Bloco de código&#10;```"
            />
            <div className="mt-2 text-xs text-[#495D72] flex items-center gap-4">
              <span>Suporta formatação Markdown</span>
              <span>Ctrl+B para negrito, Ctrl+I para itálico</span>
            </div>
          </div>
        )}
      </div>

      {/* Upload de Ficheiros e Digitalização */}
      <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
        <h4 className="font-semibold text-[#0C1E33] mb-4">Anexos e Digitalização</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-[#CED8E5] rounded-lg hover:border-[#D7CE07] hover:bg-[#D7CE07]/5 transition-colors"
          >
            <Upload className="w-8 h-8 text-[#495D72] mb-2" />
            <span className="text-sm font-medium text-[#0C1E33]">Carregar Ficheiros</span>
            <span className="text-xs text-[#495D72]">PDF, Word, imagens</span>
          </button>

          <button
            onClick={() => {
              const input = document.createElement('input');
              input.type = 'file';
              input.accept = 'image/*';
              input.capture = 'environment';
              input.onchange = (e) => handleFileUpload((e.target as HTMLInputElement).files);
              input.click();
            }}
            className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-[#CED8E5] rounded-lg hover:border-[#D7CE07] hover:bg-[#D7CE07]/5 transition-colors"
          >
            <Camera className="w-8 h-8 text-[#495D72] mb-2" />
            <span className="text-sm font-medium text-[#0C1E33]">Fotografar</span>
            <span className="text-xs text-[#495D72]">Documentos escritos</span>
          </button>

          <button
            onClick={() => {
              const input = document.createElement('input');
              input.type = 'file';
              input.accept = 'image/*';
              input.onchange = (e) => handleFileUpload((e.target as HTMLInputElement).files);
              input.click();
            }}
            className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-[#CED8E5] rounded-lg hover:border-[#D7CE07] hover:bg-[#D7CE07]/5 transition-colors"
          >
            <Scan className="w-8 h-8 text-[#495D72] mb-2" />
            <span className="text-sm font-medium text-[#0C1E33]">Digitalizar</span>
            <span className="text-xs text-[#495D72]">Com OCR automático</span>
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.txt,image/*"
          onChange={(e) => handleFileUpload(e.target.files)}
          className="hidden"
        />

        {/* Progress de Upload */}
        {Object.keys(uploadProgress).length > 0 && (
          <div className="mb-4 space-y-2">
            {Object.entries(uploadProgress).map(([fileId, progress]) => (
              <div key={fileId} className="flex items-center gap-3">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-[#D7CE07] h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <span className="text-sm text-[#495D72]">{progress}%</span>
              </div>
            ))}
          </div>
        )}

        {/* Lista de Anexos */}
        {anexos.length > 0 && (
          <div className="space-y-3">
            <h5 className="font-medium text-[#0C1E33]">Anexos ({anexos.length})</h5>
            {anexos.map((anexo) => (
              <div key={anexo.id} className="flex items-start gap-3 p-3 bg-[#F4F6F7] rounded-lg">
                <div className="flex-shrink-0">
                  {anexo.tipo === "imagem" && <Image className="w-5 h-5 text-[#495D72]" />}
                  {anexo.tipo === "documento" && <FileText className="w-5 h-5 text-[#495D72]" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-[#0C1E33] text-sm truncate">{anexo.nome}</p>
                    <button
                      onClick={() => onAnexosChange(anexos.filter(a => a.id !== anexo.id))}
                      className="text-red-600 hover:text-red-700 p-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {anexo.tamanho && (
                    <p className="text-xs text-[#495D72] mb-2">{anexo.tamanho}</p>
                  )}
                  
                  {/* Texto OCR */}
                  {anexo.textoOCR && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-[#0C1E33]">Texto extraído (OCR):</span>
                        <button
                          onClick={() => {
                            const textoParaInserir = `\n\n**Texto digitalizado de ${anexo.nome}:**\n${anexo.textoOCR}\n\n`;
                            onConteudoChange(conteudo + textoParaInserir);
                          }}
                          className="text-xs text-[#D7CE07] hover:text-[#D7CE07]/80 font-medium"
                        >
                          Inserir no Texto
                        </button>
                      </div>
                      <div className="bg-white border border-[#CED8E5] rounded p-3 text-sm text-[#495D72] max-h-32 overflow-y-auto">
                        {anexo.textoOCR}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dicas de Uso */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h5 className="font-medium text-blue-900 mb-2">💡 Dicas de Uso</h5>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Use <strong>#</strong> para títulos principais, <strong>##</strong> para subtítulos</li>
          <li>• Fotografe documentos com boa iluminação para melhor OCR</li>
          <li>• Os templates são ideais para criar resumos estruturados</li>
          <li>• Use <strong>```</strong> para blocos de código com syntax highlighting</li>
          <li>• O texto extraído por OCR pode ser editado antes de inserir</li>
        </ul>
      </div>
    </div>
  );
}

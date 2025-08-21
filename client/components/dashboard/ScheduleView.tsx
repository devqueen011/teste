import { useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Filter,
  Download,
  Plus,
} from "lucide-react";
import { EventModal, ScheduleEvent } from "./EventModal";

const horasAulas = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
];

const diasSemana = [
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
];

const dadosHorario: ScheduleEvent[] = [
  {
    id: 1,
    course: "Programação II",
    code: "PROG2",
    professor: "Prof. Dr. António Silva",
    time: "08:30 - 10:00",
    location: "Laboratório de Informática 1",
    day: "Segunda-feira",
    color: "bg-blue-100 text-black",
    startHour: 8.5,
    duration: 1.5,
  },
  {
    id: 2,
    course: "Matemática Discreta",
    code: "MD",
    professor: "Prof. Dra. Ana Rodrigues",
    time: "10:30 - 12:00",
    location: "Anfiteatro A1",
    day: "Segunda-feira",
    color: "bg-purple-100 text-black",
    startHour: 10.5,
    duration: 1.5,
  },
  {
    id: 3,
    course: "Estruturas de Dados",
    code: "ED",
    professor: "Prof. Dra. Maria Santos",
    time: "14:00 - 15:30",
    location: "Laboratório de Informática 2",
    day: "Segunda-feira",
    color: "bg-green-100 text-black",
    startHour: 14,
    duration: 1.5,
  },
  {
    id: 4,
    course: "Bases de Dados",
    code: "BD",
    professor: "Prof. Dr. João Pereira",
    time: "16:00 - 17:30",
    location: "Sala 301",
    day: "Segunda-feira",
    color: "bg-orange-100 text-black",
    startHour: 16,
    duration: 1.5,
  },
  {
    id: 5,
    course: "Estruturas de Dados",
    code: "ED",
    professor: "Prof. Dra. Maria Santos",
    time: "08:30 - 10:00",
    location: "Laboratório de Informática 2",
    day: "Terça-feira",
    color: "bg-green-100 text-black",
    startHour: 8.5,
    duration: 1.5,
  },
  {
    id: 6,
    course: "Sistemas Operativos",
    code: "SO",
    professor: "Prof. Dr. Rui Costa",
    time: "10:30 - 12:00",
    location: "Laboratório de Sistemas",
    day: "Terça-feira",
    color: "bg-[#FCE4EC]",
    startHour: 10.5,
    duration: 1.5,
  },
  {
    id: 7,
    course: "Tecnologias Web",
    code: "TW",
    professor: "Prof. Dra. Sandra Oliveira",
    time: "14:00 - 17:00",
    location: "Laboratório Web",
    day: "Terça-feira",
    color: "bg-[#E0F2F1]",
    startHour: 14,
    duration: 3,
  },
  {
    id: 8,
    course: "Programação II",
    code: "PROG2",
    professor: "Prof. Dr. António Silva",
    time: "08:30 - 10:00",
    location: "Laboratório de Informática 1",
    day: "Quarta-feira",
    color: "bg-blue-100 text-black",
    startHour: 8.5,
    duration: 1.5,
  },
  {
    id: 9,
    course: "Redes de Computadores",
    code: "RC",
    professor: "Prof. Dr. Miguel Fernandes",
    time: "10:30 - 12:00",
    location: "Laboratório de Redes",
    day: "Quarta-feira",
    color: "bg-yellow-100 text-black",
    startHour: 10.5,
    duration: 1.5,
  },
  {
    id: 10,
    course: "Engenharia de Software",
    code: "ES",
    professor: "Prof. Dr. Carlos Mendes",
    time: "14:00 - 15:30",
    location: "Sala 205",
    day: "Quarta-feira",
    color: "bg-[#F1F8E9]",
    startHour: 14,
    duration: 1.5,
  },
  {
    id: 11,
    course: "Bases de Dados",
    code: "BD",
    professor: "Prof. Dr. João Pereira",
    time: "08:30 - 10:00",
    location: "Laboratório de BD",
    day: "Quinta-feira",
    color: "bg-orange-100 text-black",
    startHour: 8.5,
    duration: 1.5,
  },
  {
    id: 12,
    course: "Sistemas Operativos",
    code: "SO",
    professor: "Prof. Dr. Rui Costa",
    time: "10:30 - 12:00",
    location: "Laboratório de Sistemas",
    day: "Quinta-feira",
    color: "bg-[#FCE4EC]",
    startHour: 10.5,
    duration: 1.5,
  },
  {
    id: 13,
    course: "Projeto de Engenharia de Software",
    code: "PES",
    professor: "Prof. Dr. Carlos Mendes",
    time: "14:00 - 17:00",
    location: "Sala de Projetos",
    day: "Quinta-feira",
    color: "bg-[#EFEBE9]",
    startHour: 14,
    duration: 3,
  },
  {
    id: 14,
    course: "Matemática Discreta",
    code: "MD",
    professor: "Prof. Dra. Ana Rodrigues",
    time: "08:30 - 10:00",
    location: "Anfiteatro A1",
    day: "Sexta-feira",
    color: "bg-purple-100 text-black",
    startHour: 8.5,
    duration: 1.5,
  },
  {
    id: 15,
    course: "Redes de Computadores",
    code: "RC",
    professor: "Prof. Dr. Miguel Fernandes",
    time: "10:30 - 12:00",
    location: "Laboratório de Redes",
    day: "Sexta-feira",
    color: "bg-yellow-100 text-black",
    startHour: 10.5,
    duration: 1.5,
  },
  {
    id: 16,
    course: "Seminário de Investigação",
    code: "SI",
    professor: "Prof. Dr. Vários",
    time: "14:00 - 15:30",
    location: "Auditório",
    day: "Sexta-feira",
    color: "bg-[#F9FBE7]",
    startHour: 14,
    duration: 1.5,
  },
];

export function ScheduleView() {
  // Obter dia atual para destacar
  const diaAtual = new Date().toLocaleDateString("pt-PT", {
    weekday: "long",
  });

  // Capitalizar primeira letra e normalizar
  const diaAtualFormatado = diaAtual.charAt(0).toUpperCase() + diaAtual.slice(1);

  // Estado
  const [dadosHorarioState, setDadosHorarioState] = useState<ScheduleEvent[]>(dadosHorario);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [eventoSelecionado, setEventoSelecionado] = useState<ScheduleEvent | null>(null);
  const [diaSelecionado, setDiaSelecionado] = useState<string>("");
  const [horaSelecionada, setHoraSelecionada] = useState<number>(0);

  // Handlers de eventos
  const handleEventoClick = (evento: ScheduleEvent) => {
    setEventoSelecionado(evento);
    setIsModalOpen(true);
  };

  const handleSlotClick = (dia: string, horaIndex: number) => {
    const hora = horaIndex + 8; // Começar às 8h
    setDiaSelecionado(dia);
    setHoraSelecionada(hora);
    setEventoSelecionado(null);
    setIsModalOpen(true);
  };

  const handleSalvarEvento = (evento: ScheduleEvent) => {
    if (eventoSelecionado) {
      // Atualizar evento existente
      setDadosHorarioState((prev) =>
        prev.map((item) => (item.id === evento.id ? evento : item)),
      );
    } else {
      // Adicionar novo evento
      setDadosHorarioState((prev) => [...prev, evento]);
    }
  };

  const handleApagarEvento = (eventoId: number) => {
    setDadosHorarioState((prev) => prev.filter((item) => item.id !== eventoId));
  };

  const handleAdicionarEventoClick = () => {
    setEventoSelecionado(null);
    setDiaSelecionado("");
    setHoraSelecionada(0);
    setIsModalOpen(true);
  };

  const obterDataDia = (dia: string) => {
    const hoje = new Date();
    const diaSemana = hoje.getDay(); // 0 = domingo, 1 = segunda, etc.
    
    const mapaDias: { [key: string]: number } = {
      "Segunda-feira": 1,
      "Terça-feira": 2,
      "Quarta-feira": 3,
      "Quinta-feira": 4,
      "Sexta-feira": 5,
      "Sábado": 6,
    };

    const diaTarget = mapaDias[dia];
    const diferenca = diaTarget - diaSemana;
    const dataTarget = new Date(hoje);
    dataTarget.setDate(hoje.getDate() + diferenca);
    
    return dataTarget.getDate();
  };

  return (
    <div className="p-6">
      {/* Secção do Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-semibold text-[#0C1E33] flex items-center gap-3">
            <Calendar className="w-5 h-5 text-[#D7CE07]" />
            Horário de Aulas
          </h1>
          <div className="flex items-center gap-3">
            <button
              onClick={handleAdicionarEventoClick}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 text-sm font-medium"
            >
              <Plus className="w-3.5 h-3.5" />
              Adicionar Aula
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

        {/* Navegação da Semana */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium text-[#0C1E33]">
            2º Semestre 2023/24 • Semana 3
          </h2>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-[#D7CE07]/10 rounded transition-colors">
              <svg
                className="w-5 h-5 text-[#495D72]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <span className="text-sm text-[#D7CE07] font-medium bg-[#D7CE07]/10 px-3 py-1 rounded">
              Atual
            </span>
            <button className="p-2 hover:bg-[#D7CE07]/10 rounded transition-colors">
              <svg
                className="w-5 h-5 text-[#495D72]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Grelha do Horário */}
      <div className="bg-white border border-[#CED8E5] rounded-lg overflow-hidden">
        {/* Linha do Header */}
        <div className="grid grid-cols-7 border-b border-[#CED8E5]">
          <div className="p-4 bg-[#F4F6F7] text-[#495D72] text-sm font-medium"></div>
          {diasSemana.map((dia) => (
            <div
              key={dia}
              className={`p-4 text-center ${
                dia === diaAtualFormatado
                  ? "bg-[#D7CE07]/20 border-t-2 border-[#D7CE07]"
                  : "bg-[#F4F6F7]"
              }`}
            >
              <div
                className={`font-medium text-sm ${
                  dia === diaAtualFormatado ? "text-[#0C1E33]" : "text-[#0C1E33]"
                }`}
              >
                {dia}
              </div>
              <div
                className={`text-xs mt-1 ${
                  dia === diaAtualFormatado ? "text-[#0C1E33]" : "text-[#495D72]"
                }`}
              >
                {obterDataDia(dia)} Jan
              </div>
            </div>
          ))}
        </div>

        {/* Slots de Tempo */}
        <div className="grid grid-cols-7">
          {/* Coluna de Tempo */}
          <div className="border-r border-[#CED8E5]">
            {horasAulas.map((hora) => (
              <div
                key={hora}
                className="h-16 p-3 border-b border-[#CED8E5] flex items-center"
              >
                <span className="text-[#495D72] text-sm">{hora}</span>
              </div>
            ))}
          </div>

          {/* Colunas do Horário */}
          {diasSemana.map((dia) => (
            <div
              key={dia}
              className={`border-r border-[#CED8E5] relative ${
                dia === diaAtualFormatado ? "bg-[#D7CE07]/5" : ""
              }`}
            >
              {horasAulas.map((hora, index) => (
                <div
                  key={hora}
                  className="h-16 border-b border-[#CED8E5] hover:bg-gray-50 cursor-pointer group transition-colors"
                  onClick={() => handleSlotClick(dia, index)}
                >
                  <div className="opacity-0 group-hover:opacity-100 flex items-center justify-center h-full text-[#495D72] text-xs transition-opacity">
                    <Plus className="w-4 h-4" />
                  </div>
                </div>
              ))}

              {/* Items do Horário */}
              {dadosHorarioState
                .filter((item) => item.day === dia)
                .map((item) => {
                  const posicaoTop = (item.startHour - 8) * 64; // 64px por hora
                  const altura = item.duration * 64;

                  return (
                    <div
                      key={item.id}
                      className={`absolute left-1 right-1 ${item.color} border border-gray-200 rounded-md p-2 shadow-sm cursor-pointer hover:shadow-md transition-shadow hover:border-[#D7CE07]`}
                      style={{
                        top: `${posicaoTop}px`,
                        height: `${altura - 4}px`,
                        zIndex: 10,
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEventoClick(item);
                      }}
                    >
                      <div className="text-[#0C1E33] text-xs font-semibold mb-1 truncate">
                        {item.course}
                      </div>
                      <div className="text-[#0C1E33] text-xs opacity-75 mb-1">
                        {item.code}
                      </div>
                      <div className="flex items-center gap-1 text-[#495D72] text-xs mb-1">
                        <Clock className="w-3 h-3" />
                        <span className="truncate">{item.time}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#495D72] text-xs mb-1">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate">{item.location}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#495D72] text-xs">
                        <User className="w-3 h-3" />
                        <span className="truncate">{item.professor}</span>
                      </div>
                    </div>
                  );
                })}
            </div>
          ))}
        </div>
      </div>

      {/* Resumo de Hoje */}
      <div className="mt-8 bg-white border border-[#CED8E5] rounded-lg p-6">
        <h3 className="text-lg font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
          <div className="w-1 h-6 bg-[#D7CE07] rounded"></div>
          Aulas de Hoje
        </h3>
        <div className="space-y-4">
          {dadosHorarioState
            .filter((item) => item.day === "Quarta-feira") // Assumindo que hoje é quarta
            .sort((a, b) => a.startHour - b.startHour)
            .map((item) => (
              <div
                key={item.id}
                className={`${item.color} border border-gray-200 rounded-lg p-4`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-[#0C1E33] font-semibold text-sm">
                    {item.course}
                  </h4>
                  <span className="text-[#495D72] text-sm">{item.code}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm text-[#495D72]">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {item.time}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {item.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {item.professor}
                  </div>
                </div>
              </div>
            ))}
        </div>
        
        {/* Estatísticas do Horário */}
        <div className="mt-6 pt-6 border-t border-[#CED8E5]">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <h4 className="text-sm font-medium text-[#495D72] mb-1">Total de Horas/Semana</h4>
              <p className="text-lg font-bold text-[#0C1E33]">
                {dadosHorarioState.reduce((total, item) => total + item.duration, 0)}h
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-sm font-medium text-[#495D72] mb-1">Cadeiras Diferentes</h4>
              <p className="text-lg font-bold text-[#0C1E33]">
                {new Set(dadosHorarioState.map(item => item.code)).size}
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-sm font-medium text-[#495D72] mb-1">Professores</h4>
              <p className="text-lg font-bold text-[#0C1E33]">
                {new Set(dadosHorarioState.map(item => item.professor)).size}
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-sm font-medium text-[#495D72] mb-1">Laboratórios</h4>
              <p className="text-lg font-bold text-[#0C1E33]">
                {dadosHorarioState.filter(item => item.location.includes("Laboratório")).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Evento */}
      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSalvarEvento}
        onDelete={handleApagarEvento}
        event={eventoSelecionado}
        selectedDay={diaSelecionado}
        selectedTime={horaSelecionada}
      />
    </div>
  );
}

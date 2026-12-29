export type Project = {
  id: string;
  name: string;
  niche: string;
  city: string;
  url: string;
  title: string;
  description: string;
  story: [string, string, string];
  focal: string;
};
export const projects: Project[] = [
  {
    id: "sitio-paraiso",
    name: "Sítio Paraíso",
    niche: "Espaço para eventos",
    city: "Marituba, PA",
    url: "https://www.sitioparaisomarituba.com.br",
    title: "Um espaço para reunir a turma.",
    description: "Estrutura, eventos e orçamento de locação em uma conversa.",
    story: [
      "Quem procura um espaço para eventos precisa conhecer a estrutura e consultar uma data.",
      "O site apresenta as piscinas, o campo, a área coberta e os tipos de evento recebidos no sítio.",
      "O visitante informa a data e a quantidade de pessoas para combinar os detalhes pelo WhatsApp.",
    ],
    focal: "50% 50%",
  },
  {
    id: "addsky",
    name: "Addsky",
    niche: "Escola de pilotagem",
    city: "Blumenau, SC",
    url: "https://www.addsky.com.br",
    title: "O primeiro passo para aprender a voar.",
    description: "Cursos, equipe e aeronaves com contato direto com a escola.",
    story: [
      "Quem quer aprender a voar precisa conhecer as opções de formação e seus requisitos.",
      "O site apresenta os cursos de piloto e instrutor de voo aerodesportivo, a história, a equipe e a frota da ADD SKY.",
      "Os botões levam ao WhatsApp da escola para consultar cursos, duração, valores e próximos passos.",
    ],
    focal: "50% 50%",
  },
  {
    id: "nos-trinks",
    name: "Nos Trinks Lava Car",
    niche: "Centro automotivo",
    city: "Porto Belo, SC",
    url: "https://www.nostrinkslavacar.com.br",
    title: "Do serviço ao orçamento, sem complicar.",
    description:
      "Lavação, estética e manutenção organizadas para quem precisa.",
    story: [
      "Quem precisa cuidar do veículo procura os serviços disponíveis e como pedir uma avaliação.",
      "O site organiza lavação, estética, pintura, estofados, mecânica, elétrica e vidros, com fotos reais dos trabalhos.",
      "O visitante escolhe o serviço e pede uma avaliação ou orçamento à equipe pelo WhatsApp.",
    ],
    focal: "50% 50%",
  },
  {
    id: "salao-jose-leal",
    name: "Salão José Leal",
    niche: "Cabelo e maquiagem",
    city: "Belém, PA",
    url: "https://www.salaojoseleal.com.br",
    title: "Conhecer o cuidado antes de agendar.",
    description: "Serviços, resultados reais e atendimento com hora marcada.",
    story: [
      "Quem procura mechas, correção de cor ou maquiagem precisa conhecer o trabalho e combinar um horário.",
      "O site mostra os serviços, resultados de cabelo e maquiagem e as etapas do atendimento no salão.",
      "A cliente chama no WhatsApp, conta o que deseja e pode enviar uma foto do cabelo para combinar o atendimento.",
    ],
    focal: "50% 50%",
  },
];

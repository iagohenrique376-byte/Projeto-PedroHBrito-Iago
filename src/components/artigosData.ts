// src/components/artigosData.ts
export interface ArtigoData {
  id: number;
  titulo: string;
  resumo: string;
  imagem?: string;
}

export const artigos: ArtigoData[] = [
  {
    id: 1,
    titulo: "Xbox Adaptive Controller",
    imagem: "https://cms-assets.xboxservices.com/assets/ee/f0/eef04526-0f96-463f-bfe5-7783af6f3627.jpg?n=Assistive-Tech_Feature-Adaptive-Controller_1040x585.jpg",
    resumo: "Desenvolvido para ampliar a acessibilidade nos jogos, o Xbox Adaptive Controller permite a conexão de diversos dispositivos adaptados para diferentes necessidades motoras."
  },
  {
    id: 2,
    titulo: "Mouses Oculares nos Games",
    imagem: "https://imagens.usp.br/wp-content/uploads/Poli_Febrace_81-16_foto-Cec%C3%ADlia-Bastos-16.jpg",
    resumo: "Tecnologias de rastreamento ocular possibilitam que jogadores controlem ações e naveguem por interfaces utilizando apenas o movimento dos olhos."
  },
  {
    id: 3,
    titulo: "Inclusão e Acessibilidade nos Jogos",
    imagem: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEieAZy_rrWZMTBtksZx5gq2IB2VmD5mFgDnHzvWb4-ez3hv7-U5eI1EWy50nkSZazlt01LXWQJ7GzhLBI8-J4Eyf9VvxTgNTv7wTqT2dld0bKi8c_M8Pb2PngMKdlB-qY4kjuOeAl0WKv4/s1600/tmp_eQix6k_d2c2bfd9bb65f9f8_Xbox_Adaptive_Controller_Launch_Ablegamers_Steve_Spohn_Bryce_Johnson_1.png",
    resumo: "Controles adaptados e recursos assistivos permitem que pessoas com deficiência participem do universo gamer com mais autonomia, conforto e competitividade."
  }
];
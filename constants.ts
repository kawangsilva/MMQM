
import { BoardSpace, Card, CardType, PlayerState } from './types';

export const COLORS = {
  verdeSi: '#108160',
  laranjaFa: '#FB7832',
  azulMi: '#2C649E',
  amareloSol: '#FFC700',
  azulDo: '#4D82B8',
  rosaLa: '#E55C9B',
};

export const INITIAL_PLAYER_STATE: PlayerState = {
  position: 0,
  coins: 3,
  impact: 0,
};

export const MAX_IMPACT = 10;

export const BOARD_SPACES: BoardSpace[] = [
  { name: 'Escola de Música', cardType: CardType.Desafio },
  { name: 'Prefeitura', cardType: CardType.Oportunidade },
  { name: 'Jornal Local', cardType: CardType.Oportunidade },
  { name: 'Praça Cultural', cardType: CardType.Desafio },
  { name: 'Casa dos Moradores', cardType: CardType.HistoriaECultura },
  { name: 'Empresa Patrocinadora', cardType: CardType.Oportunidade },
  { name: 'Centro Comunitário', cardType: CardType.Desafio },
  { name: 'Teatro Municipal', cardType: CardType.HistoriaECultura },
];

export const CHALLENGE_CARDS: Card[] = [
  {
    id: 'desafio1',
    type: CardType.Desafio,
    title: 'Transporte Escasso',
    text: 'O maestro precisa cancelar ensaios porque não há transporte para os alunos. Rafa e Joaquim não podem vir. O que você faz?',
    options: [
      { text: 'Buscar apoio na prefeitura.', effect: 'MOVE_TO', value: 'Prefeitura' },
      { text: 'Fazer vaquinha online.', effect: 'CHOICE', value: { loseCoins: 1, gainImpact: 1 } },
      { text: 'Desistir e cancelar.', effect: 'LOSE_IMPACT', value: 2 },
    ],
  },
  {
    id: 'desafio2',
    type: CardType.Desafio,
    title: 'Evasão',
    text: 'Rafa faltou aos ensaios. Você ouve que ele pode estar se envolvendo com atividades criminosas. O seu projeto foca na "redução da criminalidade juvenil". O que você faz?',
    options: [
      { text: 'Visitar a família e conversar.', effect: 'GAIN_IMPACT', value: 2 },
      { text: 'Esperar que ele volte sozinho.', effect: 'LOSE_IMPACT', value: 1 },
    ],
  },
  {
    id: 'desafio3',
    type: CardType.Desafio,
    title: 'Instrumentos Quebrados',
    text: 'Dois violinos essenciais para a próxima apresentação quebraram. O conserto é caro.',
    options: [
      { text: 'Usar fundos da orquestra.', effect: 'LOSE_COINS', value: 2 },
      { text: 'Pedir ajuda a um patrocinador.', effect: 'MOVE_TO', value: 'Empresa Patrocinadora' },
      { text: 'Apresentar com instrumentos a menos.', effect: 'LOSE_IMPACT', value: 1 },
    ]
  }
];

export const OPPORTUNITY_CARDS: Card[] = [
  {
    id: 'oportunidade1',
    type: CardType.Oportunidade,
    title: 'Parceria Local',
    text: 'Uma empresa local oferece parceria se a filarmônica se apresentar em um evento educativo. Você aceita e a apresentação é um sucesso!',
    resultText: 'Ganhe 3 moedas e avance 2 casas.',
    resultAction: { effect: 'CHOICE', value: { gainCoins: 3, moveSpaces: 2 } },
  },
  {
    id: 'oportunidade2',
    type: CardType.Oportunidade,
    title: 'Mais do que Notas!',
    text: 'O "Jornal Local" quer publicar uma matéria. Você usa o slogan: "Mais do que notas, lições para a vida!". A matéria viraliza! A música "conecta histórias e fortalece laços sociais".',
    resultText: 'Ganhe 2 Moedas de Incentivo e 2 pontos de Impacto.',
    resultAction: { effect: 'CHOICE', value: { gainCoins: 2, gainImpact: 2 } },
  },
  {
    id: 'oportunidade3',
    type: CardType.Oportunidade,
    title: 'Voluntariado',
    text: 'A Professora Jacy se oferece para dar aulas de teoria musical de graça para os alunos, impressionada com o impacto do projeto.',
    resultText: 'Seu projeto ganha força na comunidade! Ganhe 2 pontos de Impacto.',
    resultAction: { effect: 'GAIN_IMPACT', value: 2 },
  }
];

export const HISTORY_CARDS: Card[] = [
  {
    id: 'historia1',
    type: CardType.HistoriaECultura,
    title: 'História das Bandas',
    // FIX: Added empty text property to satisfy the Card interface. The question property is used for display.
    text: '',
    question: 'Qual foi a primeira filarmônica do Brasil?',
    answers: [
      { text: 'Filarmônica 21 de Abril', effect: 'CHOICE', value: { moveSpaces: 1, gainImpact: 1 } },
      { text: 'Lira Carlos Gomes', effect: 'LOSE_IMPACT', value: 1 },
      { text: 'Sociedade Musical União Beneficente', effect: 'LOSE_IMPACT', value: 1 },
    ],
    correctAnswerIndex: 0,
  },
  {
    id: 'historia2',
    type: CardType.HistoriaECultura,
    title: 'Foco Sergipano',
    // FIX: Added empty text property to satisfy the Card interface. The question property is used for display.
    text: '',
    question: 'O projeto "Muito Mais Que Música" investiga o impacto sociocultural das filarmônicas com foco especial em qual estado?',
    answers: [
      { text: 'São Paulo', effect: 'LOSE_COINS', value: 1 },
      { text: 'Bahia', effect: 'LOSE_COINS', value: 1 },
      { text: 'Sergipe', effect: 'GAIN_COINS', value: 2 },
    ],
    correctAnswerIndex: 2,
  },
  {
    id: 'historia3',
    type: CardType.HistoriaECultura,
    title: 'Maestro Famoso',
    // FIX: Added empty text property to satisfy the Card interface. The question property is used for display.
    text: '',
    question: 'Quem foi Heitor Villa-Lobos?',
    answers: [
      { text: 'Um político brasileiro', effect: 'LOSE_IMPACT', value: 1 },
      { text: 'Um famoso compositor e maestro brasileiro', effect: 'GAIN_IMPACT', value: 2 },
      { text: 'Um jogador de futebol', effect: 'LOSE_IMPACT', value: 1 },
    ],
    correctAnswerIndex: 1,
  }
];

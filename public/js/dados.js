// Tudo o que muda de uma academia para outra fica aqui.
export const ACADEMIA = {
  nome: "FORJA",
  // Só dígitos, com 55 e DDD. Vazio = demonstração: o site mostra a mensagem, mas não abre o WhatsApp.
  whatsapp: "",
};

// Cada modalidade é uma anilha. altura: de 0 a 1, o tamanho dela na barra.
export const MODALIDADES = [
  { id: "musculacao", nome: "Musculação", preco: 99, cor: "#e5392c", letra: "#ffffff", altura: 1 },
  { id: "funcional", nome: "Funcional", preco: 40, cor: "#ffc42e", letra: "#14162b", altura: 0.92 },
  { id: "luta", nome: "Muay thai", preco: 45, cor: "#14162b", letra: "#ffffff", altura: 0.86 },
  { id: "bike", nome: "Bike", preco: 35, cor: "#18a05e", letra: "#0b1510", altura: 0.82 },
  { id: "alongamento", nome: "Alongamento", preco: 20, cor: "#f3f4f7", letra: "#14162b", altura: 0.78 },
];
export const COMECA_COM = ["musculacao", "funcional", "luta"];

// 0 = domingo. abre e fecha valem para a musculação.
export const DIAS = [
  { nome: "Domingo", curto: "Dom", abre: "08:00", fecha: "13:00", aulas: [["09:00", "alongamento", 50]] },
  { nome: "Segunda", curto: "Seg", abre: "06:00", fecha: "22:00", aulas: [["06:30", "funcional", 45], ["12:15", "bike", 40], ["18:00", "luta", 60], ["19:15", "funcional", 45], ["20:15", "alongamento", 50]] },
  { nome: "Terça", curto: "Ter", abre: "06:00", fecha: "22:00", aulas: [["07:00", "bike", 40], ["12:15", "funcional", 45], ["18:30", "bike", 40], ["19:30", "luta", 60]] },
  { nome: "Quarta", curto: "Qua", abre: "06:00", fecha: "22:00", aulas: [["06:30", "funcional", 45], ["12:15", "bike", 40], ["18:00", "luta", 60], ["19:15", "funcional", 45], ["20:15", "alongamento", 50]] },
  { nome: "Quinta", curto: "Qui", abre: "06:00", fecha: "22:00", aulas: [["07:00", "bike", 40], ["12:15", "funcional", 45], ["18:30", "bike", 40], ["19:30", "luta", 60]] },
  { nome: "Sexta", curto: "Sex", abre: "06:00", fecha: "21:00", aulas: [["06:30", "funcional", 45], ["12:15", "alongamento", 50], ["18:00", "luta", 60], ["19:15", "bike", 40]] },
  { nome: "Sábado", curto: "Sáb", abre: "08:00", fecha: "16:00", aulas: [["09:00", "funcional", 45], ["10:00", "luta", 60], ["11:15", "alongamento", 50]] },
];

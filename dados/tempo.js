// Linha do tempo e próximos livros da trilha. Datas aproximadas; nada aqui é texto bíblico.
// livros: que capítulos de cada livro pronto contam aquela parte, para mostrar “você está aqui”
window.LAMPADA = window.LAMPADA || {};
LAMPADA.tempo = [
  { d: "criacao", t: "Criação", r: "Gênesis 1", q: "sem data" },
  { d: "estrelas", t: "Deus chama Abrão", r: "Gênesis 12", q: "2000 a.C." },
  { d: "ondas", t: "Saída do Egito", r: "Êxodo 14", q: "1446 ou 1260 a.C." },
  { d: "coroa", t: "Davi vira rei", r: "2 Samuel 5", q: "1000 a.C." },
  { d: "muro", t: "Exílio na Babilônia", r: "2 Reis 25", q: "586 a.C." },
  { d: "estrela", t: "Jesus nasce em Belém", r: "Mateus 1 e 2", q: "5 a.C.", trilha: 1, livros: { MAT: [1, 2] } },
  { d: "lampada", t: "Jesus ensina e faz sinais", r: "Mateus 3 a 25, João 1 a 17", q: "27 a 30 d.C.", trilha: 1, livros: { MAT: [3, 25], JHN: [1, 17] } },
  { d: "cruz", t: "Cruz e ressurreição", r: "Mateus 26 a 28, João 18 a 21", q: "30 d.C.", trilha: 1, livros: { MAT: [26, 28], JHN: [18, 21] } },
  { d: "chama", t: "A igreja se espalha", r: "Atos 2 a 28", q: "30 a 62 d.C.", trilha: 1 },
  { d: "carta", t: "Paulo escreve a Roma", r: "Romanos", q: "57 d.C.", trilha: 1 }
];
LAMPADA.proximos = [
  { n: "Marcos", c: 16, f: "onda", x: "A história de Jesus em ritmo rápido, uma ação atrás da outra." },
  { n: "Lucas", c: 24, f: "folha", x: "O relato mais longo, com o bom samaritano e o filho pródigo." },
  { n: "Atos", c: 28, f: "chama", x: "O que os discípulos fizeram depois." },
  { n: "Romanos", c: 16, f: "coluna", x: "A fé explicada passo a passo." }
];

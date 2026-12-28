// Lições de João, capítulos 1 a 7.
// Tudo que está entre “aspas curvas” é citação do texto bíblico e é conferido por ferramentas/conferir.mjs.
// O resto é explicação do app, não é Bíblia.
// b: [do versículo, ao versículo, título, explicação]
// q: [versículo, trecho, pergunta, [certa, errada, errada], explicação]
// k: [versículo, trecho, palavra que some, [três erradas], explicação]
window.LAMPADA = window.LAMPADA || {}; LAMPADA.licoes = LAMPADA.licoes || {}; LAMPADA.licoes.JHN = LAMPADA.licoes.JHN || [];
LAMPADA.licoes.JHN.push(
{ c: 1, t: [14, "E o Verbo se fez carne"],
  ctx: { h: "Antes de tudo começar",
    p: ["Mateus e Lucas começam pelo nascimento de Jesus. João começa muito antes, com a mesma expressão que abre Gênesis: “No princípio”. Ele quer que a gente saiba logo quem é Jesus, antes de contar o que ele fez.",
        "Depois da abertura entra em cena João Batista, que é outro João, não o autor do livro. Ele prega do outro lado do Jordão, e é dali que saem os primeiros discípulos."],
    f: [["Quem escreveu", "João, segundo a tradição da igreja"], ["Para quê", "“para que creiais que Jesus é o Cristo” (20:31)"], ["Quem aparece", "João Batista, André, Pedro, Filipe e Natanael"]],
    fora: "O livro não diz o próprio ano. A maioria dos estudiosos coloca entre os anos 90 e 110." },
  b: [
    [1, 5, "O Verbo", "*Verbo* quer dizer Palavra. João diz que a Palavra já existia no começo, estava com Deus e era Deus, e que tudo foi feito por ela. No versículo 14 fica claro que ele está falando de Jesus. Nele está a vida, e essa vida ilumina as pessoas mesmo no meio da escuridão."],
    [6, 13, "A luz chega ao mundo", "João Batista não era a luz, veio para apontar para ela. A luz verdadeira veio ao mundo que ela mesma fez, e muita gente não a recebeu. Quem recebe Jesus, quem crê no nome dele, passa a ser filho de Deus. Isso não vem de família nem de esforço, vem de Deus."],
    [14, 18, "Deus perto da gente", "O Verbo virou gente de verdade e morou entre nós. Por Moisés veio a lei; por Jesus Cristo vieram a graça e a verdade. Ninguém viu a Deus, mas o Filho, que vive junto do Pai, mostrou como ele é."],
    [19, 28, "A voz no deserto", "As autoridades de Jerusalém querem saber quem é João Batista. Ele responde que não é o Cristo, nem Elias, nem o profeta que esperavam. É só uma voz que manda preparar o caminho, e diz que não merece nem desatar a sandália de quem vem depois dele."],
    [29, 34, "O Cordeiro de Deus", "João Batista vê Jesus chegando e o chama de Cordeiro de Deus, que tira o pecado do mundo. Para quem ouvia, cordeiro lembrava os sacrifícios e a Páscoa (Êxodo 12). Ele conta que viu o Espírito descer sobre Jesus como uma pomba e afirma que ele é o Filho de Deus."],
    [35, 42, "Os primeiros discípulos", "Dois discípulos de João Batista passam a seguir Jesus. Um deles é André, que vai logo buscar o irmão, Simão. Jesus dá a Simão um nome novo, *Cefas*, que quer dizer Pedro, pedra."],
    [43, 51, "Filipe e Natanael", "Filipe chama Natanael, que duvida que venha coisa boa de Nazaré. A resposta é um convite: “Vem, e vê.” Jesus mostra que já conhecia Natanael, e ele crê. O céu aberto com anjos subindo e descendo lembra o sonho de Jacó (Gênesis 28)."]
  ],
  q: [
    [14, "E o Verbo se fez carne", "Quem é o Verbo de que João está falando?", ["Jesus", "João Batista", "Um anjo enviado por Deus"], "O versículo 14 diz que o Verbo se fez carne e habitou entre nós, e o 17 dá o nome: Jesus Cristo."],
    [12, "a todos quantos o receberam", "O que recebem os que creem no nome de Jesus?", ["O poder de serem feitos filhos de Deus", "A promessa de nunca sofrer", "Um lugar entre os sacerdotes"], "É o que diz o versículo 12. E o 13 completa que isso vem de Deus, não da família nem da vontade humana."],
    [23, "Eu sou a voz do que clama no deserto", "Como João Batista se apresenta?", ["Como uma voz que prepara o caminho do Senhor", "Como o Cristo que todos esperavam", "Como o profeta Elias"], "Ele nega ser o Cristo e nega ser Elias. Diz que é só a voz que manda endireitar o caminho, como Isaías tinha escrito."]
  ],
  pr: "Filipe não discutiu com Natanael. Só disse: “Vem, e vê.” Quem é a pessoa que você poderia convidar, sem discussão, para conhecer Jesus com você?",
  k: [
    [1, "No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.", "Verbo", ["Filho", "Caminho", "Pastor"], "*Verbo* traduz o grego logos, palavra. João está falando de Jesus."],
    [5, "E a luz resplandece nas trevas, e as trevas não a compreenderam.", "luz", ["vida", "voz", "lei"], "O tema da luz abre o livro e volta no capítulo 8."],
    [12, "a todos quantos o receberam, deu-lhes o poder de serem feitos filhos de Deus", "filhos", ["servos", "amigos", "profetas"], "Quem recebe Jesus passa a ser chamado filho de Deus."],
    [29, "Eis aqui o Cordeiro de Deus, que tira o pecado do mundo.", "Cordeiro", ["Servo", "Profeta", "Filho"], "Palavras de João Batista ao ver Jesus chegando."]
  ] },

{ c: 2, t: [5, "Fazei tudo quanto ele vos disser"],
  ctx: { h: "Uma festa que quase deu errado",
    p: ["Casamento naquele tempo era festa da aldeia inteira. Faltar vinho era uma vergonha para a família. É nessa hora que a mãe de Jesus vai falar com ele.",
        "De Caná, o capítulo passa para Jerusalém, na Páscoa, quando gente de todo lado ia ao templo. João põe as duas cenas juntas: primeiro a alegria, depois a indignação."],
    f: [["Onde", "Caná da Galileia e o templo de Jerusalém"], ["Quando", "Perto da Páscoa (2:13)"], ["Quem aparece", "A mãe de Jesus, os discípulos e os vendedores do templo"]],
    fora: "As festas de casamento judaicas podiam durar sete dias, como em Juízes 14." },
  b: [
    [1, 12, "A água que virou vinho", "Falta vinho, e a mãe de Jesus avisa o filho. Ele manda encher de água seis talhas de pedra, e a água vira vinho, melhor que o primeiro. João chama isso de *sinal*: um milagre que aponta para quem Jesus é. Os discípulos creram nele."],
    [13, 17, "O templo virou comércio", "No templo, Jesus encontra vendedores de animais e cambistas. Ele põe todos para fora e derruba as mesas, porque a casa do Pai não é casa de venda. Os discípulos se lembram do Salmo 69: “O zelo da tua casa me comeu.”"],
    [18, 22, "O templo do corpo", "Pedem um sinal que prove a autoridade dele. Jesus diz que, se derrubarem o templo, ele o levanta em três dias. Todos pensam no prédio, mas “ele falava do templo do seu corpo”. Os discípulos só entenderam depois da ressurreição."],
    [23, 25, "Fé só pelo milagre", "Muitos creram por causa dos sinais, mas Jesus não se confiava a eles, porque sabia o que havia dentro de cada um. Fé que depende só de milagre ainda é rasa."]
  ],
  q: [
    [5, "Fazei tudo quanto ele vos disser", "Quem disse essa frase aos serventes?", ["A mãe de Jesus", "O mestre-sala", "João Batista"], "Foi a mãe de Jesus. Ela não explicou como ele ia resolver, só mandou obedecer."],
    [11, "Jesus principiou assim os seus sinais em Caná da Galileia", "Qual foi o resultado desse primeiro sinal?", ["Ele manifestou a sua glória e os discípulos creram nele", "Os noivos passaram a seguir Jesus", "Os fariseus tentaram prendê-lo"], "O versículo 11 diz as duas coisas: a glória apareceu e os discípulos creram."],
    [19, "Derribai este templo, e em três dias o levantarei", "De que templo Jesus estava falando?", ["Do próprio corpo", "Do prédio de Jerusalém", "De um templo novo em Caná"], "É o que João explica no versículo 21. A frase aponta para a ressurreição."]
  ],
  pr: "A mãe de Jesus levou o problema a ele e deixou a solução com ele. Que falta você tem hoje para levar em oração, sem ditar como tem que ser resolvida?",
  k: [
    [5, "Fazei tudo quanto ele vos disser.", "tudo", ["pouco", "isto", "bem"], "Conselho da mãe de Jesus aos serventes."],
    [11, "Jesus principiou assim os seus sinais em Caná da Galileia", "sinais", ["ensinos", "caminhos", "trabalhos"], "João chama os milagres de *sinais*, porque apontam para quem Jesus é."],
    [16, "não façais da casa de meu Pai casa de venda", "venda", ["festa", "pranto", "juízo"], "Jesus fala isso aos que vendiam pombos no templo."],
    [19, "Derribai este templo, e em três dias o levantarei.", "três", ["sete", "dois", "quarenta"], "Ele falava do próprio corpo (versículo 21)."]
  ] },

{ c: 3, t: [16, "Porque Deus amou o mundo"],
  ctx: { h: "Uma conversa no escuro",
    p: ["Nicodemos era fariseu e uma das autoridades dos judeus. Ele procura Jesus de noite. João não diz o motivo: pode ter sido medo, ou vontade de conversar com calma. Mas noite e luz são assunto importante neste livro.",
        "Nicodemos começa elogiando, e Jesus vai direto ao ponto: é preciso nascer de novo. No fim do capítulo quem volta a falar é João Batista."],
    f: [["Quem aparece", "Nicodemos e João Batista"], ["Quando", "De noite (3:2)"], ["Volta a aparecer", "Nicodemos volta nos capítulos 7 e 19"]] },
  b: [
    [1, 8, "Nascer de novo", "Nicodemos reconhece que Jesus vem de Deus. Jesus responde que ninguém vê o reino de Deus sem nascer de novo, e Nicodemos leva ao pé da letra. É um nascimento que vem do Espírito. Como o vento, a gente não controla, mas percebe o efeito. Sobre o que é nascer da água, as igrejas têm explicações diferentes."],
    [9, 15, "A serpente no deserto", "Jesus lembra uma história de Números 21: o povo picado por serpentes olhava para a serpente de bronze que Moisés levantou e vivia. Do mesmo jeito, o Filho do homem seria levantado, e quem crê nele tem a vida eterna."],
    [16, 21, "Amor e luz", "Deus amou o mundo e deu o seu Filho único. A intenção não era condenar, era salvar. Mas a luz mostra tudo: quem faz o mal foge dela para não ser descoberto, e quem vive a verdade vem para a luz."],
    [22, 30, "Ele cresce, eu diminuo", "Os discípulos de João Batista se incomodam, porque agora todos vão atrás de Jesus. João não se incomoda. Ele se compara ao amigo do noivo, que se alegra com a festa do outro."],
    [31, 36, "Quem vem do céu", "Jesus fala do que viu e ouviu junto do Pai. O Pai ama o Filho e entregou tudo na mão dele. Por isso a resposta que cada um dá ao Filho decide tudo."]
  ],
  q: [
    [3, "aquele que não nascer de novo, não pode ver o reino de Deus", "De onde vem esse novo nascimento?", ["Do Espírito", "Do esforço de cumprir a lei", "De nascer numa família religiosa"], "O versículo 8 compara com o vento: “assim é todo aquele que é nascido do Espírito”."],
    [14, "como Moisés levantou a serpente no deserto", "O que Jesus quis mostrar com essa história?", ["Que ele seria levantado para dar vida a quem crê", "Que o povo devia voltar para o deserto", "Que as serpentes eram um castigo merecido"], "Nos versículos 14 e 15 ele liga as duas coisas: assim como a serpente foi levantada, o Filho do homem também seria."],
    [17, "Porque Deus enviou o seu Filho ao mundo", "Para que o Filho foi enviado?", ["Para que o mundo fosse salvo por ele", "Para condenar o mundo", "Para escolher um novo rei em Israel"], "O versículo 17 diz com todas as letras que não foi para condenar."]
  ],
  pr: "João Batista não disputou espaço: “A ele convém crescer, porém a mim diminuir.” Onde você tem brigado para aparecer? Escolha uma situação de hoje para deixar outra pessoa em destaque.",
  k: [
    [3, "aquele que não nascer de novo, não pode ver o reino de Deus", "nascer", ["orar", "andar", "falar"], "Jesus disse isso a Nicodemos."],
    [16, "Porque Deus amou o mundo de tal maneira, que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.", "mundo", ["povo", "justo", "homem"], "O versículo mais conhecido do livro."],
    [17, "não para que condenasse o mundo, mas para que o mundo fosse salvo por ele", "salvo", ["julgado", "visto", "ensinado"], "A intenção de Deus ao enviar o Filho."],
    [30, "A ele convém crescer, porém a mim diminuir.", "diminuir", ["descansar", "ensinar", "partir"], "João Batista falando de Jesus."]
  ] },

{ c: 4, t: [7, "Dá-me de beber"],
  ctx: { h: "Um poço ao meio-dia",
    p: ["Judeus e samaritanos não se davam. Eram parentes distantes, mas brigavam sobre o lugar certo de adorar a Deus. Além disso, os próprios discípulos estranham ver Jesus conversando com uma mulher. Ele quebra as duas barreiras com um pedido simples: água.",
        "João anota a hora, “quase à hora sexta”, perto do meio-dia, a parte mais quente do dia."],
    f: [["Onde", "Sicar, em Samaria, junto da fonte de Jacó"], ["Quando", "Perto do meio-dia (4:6)"], ["Quem aparece", "A mulher samaritana e, no fim, um régulo"]],
    fora: "A hora era contada a partir do nascer do sol, por isso a sexta dá perto do meio-dia. Alguns estudiosos contam de outro jeito." },
  b: [
    [1, 15, "Água viva", "Cansado da viagem, Jesus pede água a uma samaritana, e ela estranha. Ele oferece outra água, que mata a sede de vez e vira fonte dentro da pessoa. Ela ainda pensa na água do poço."],
    [16, 26, "Adorar de verdade", "Jesus mostra que conhece a vida dela, com cinco maridos no passado. Ela pergunta então onde se deve adorar. Ele responde que o lugar não é o principal: Deus procura quem o adore em espírito e em verdade. E se apresenta como o Messias."],
    [27, 42, "A notícia corre", "A mulher larga o cântaro e vai chamar a cidade. Enquanto isso, Jesus diz aos discípulos que a comida dele é fazer a vontade de quem o enviou, e que o campo já está pronto para a colheita. Muitos samaritanos creem, primeiro pelo que ela contou, depois por ouvirem Jesus."],
    [43, 54, "O filho do régulo", "Um oficial do rei pede que Jesus desça para curar o filho. Jesus só diz que o menino vive, e o homem acredita e volta para casa. No caminho descobre que a febre passou na mesma hora. É o segundo sinal na Galileia."]
  ],
  q: [
    [14, "aquele que beber da água que eu lhe der nunca terá sede", "Que água é essa que Jesus oferece?", ["Uma que vira fonte dentro da pessoa, para a vida eterna", "A água do poço de Jacó, abençoada", "A água usada nas purificações"], "O versículo 14 diz que ela se faz “uma fonte d’água que salte para a vida eterna”."],
    [24, "Deus é Espírito", "Como Deus quer ser adorado?", ["Em espírito e em verdade", "Só no templo de Jerusalém", "Só no monte dos samaritanos"], "Jesus tira o peso do lugar. Nem aquele monte nem Jerusalém (versículo 21), e sim o jeito de adorar."],
    [50, "E o homem creu na palavra que Jesus lhe disse", "O que o pai do menino fez ao ouvir que o filho vivia?", ["Acreditou e foi embora", "Pediu que Jesus fosse junto", "Esperou um sinal no céu"], "Ele creu antes de ver. A confirmação veio só no caminho."]
  ],
  pr: "A mulher foi ao poço buscar água e voltou com uma notícia. Com quem você pode dividir hoje uma coisa que aprendeu aqui? Vale uma mensagem curta.",
  k: [
    [14, "aquele que beber da água que eu lhe der nunca terá sede", "sede", ["fome", "medo", "sono"], "Jesus falando com a mulher samaritana."],
    [24, "Deus é Espírito, e importa que os que o adoram o adorem em espírito e em verdade.", "verdade", ["silêncio", "alegria", "segredo"], "O jeito de adorar importa mais que o lugar."],
    [34, "A minha comida é fazer a vontade daquele que me enviou, e cumprir a sua obra.", "vontade", ["lei", "casa", "festa"], "Resposta de Jesus quando os discípulos trouxeram comida."],
    [42, "este é verdadeiramente o Cristo, o Salvador do mundo", "Salvador", ["Mestre", "Profeta", "Senhor"], "Foi o que os samaritanos concluíram depois de ouvir Jesus."]
  ] },

{ c: 5, t: [6, "Queres ficar são?"],
  ctx: { h: "Trinta e oito anos esperando",
    p: ["Em Jerusalém havia um tanque chamado Betesda, com cinco alpendres cheios de doentes. Um homem estava enfermo havia trinta e oito anos e não tinha ninguém que o ajudasse.",
        "Jesus cura esse homem num sábado, dia de descanso. Daí nasce a briga: para as autoridades, carregar a cama no sábado quebrava a lei. A resposta de Jesus aumenta a tensão, porque ele chama Deus de seu próprio Pai."],
    f: [["Onde", "Tanque de Betesda, em Jerusalém"], ["Quando", "Num sábado, durante uma festa dos judeus"], ["Quem aparece", "Um homem enfermo havia 38 anos"]],
    fora: "Escavações em Jerusalém, perto da antiga porta das ovelhas, acharam um tanque com restos de cinco alpendres." },
  b: [
    [1, 9, "Levanta-te e anda", "O tanque atraía doentes que esperavam a água se mexer. Jesus pergunta ao homem se ele quer ficar são. Ele explica que não tem quem o leve até a água. Jesus manda levantar, e ele anda na hora. A parte do anjo (fim do versículo 3 e versículo 4) não aparece nos manuscritos mais antigos, e muitas Bíblias avisam isso."],
    [10, 18, "A briga do sábado", "As autoridades reclamam da cama carregada no sábado, e não comemoram a cura. Jesus responde que o Pai continua trabalhando, e ele também. Passam a querer matá-lo ainda mais, porque ele chamava Deus de seu próprio Pai."],
    [19, 30, "O que o Pai faz, o Filho faz", "Jesus diz que não age por conta própria: faz o que vê o Pai fazer. Recebeu do Pai o poder de dar vida e de julgar. Quem ouve a palavra dele e crê já passou da morte para a vida, e um dia os mortos vão ouvir a sua voz."],
    [31, 47, "As testemunhas", "Jesus aponta quem confirma o que ele diz: João Batista, as obras, o Pai e as Escrituras. O problema não era falta de prova. Eles estudavam a Escritura, mas não queriam ir até ele, de quem Moisés escreveu."]
  ],
  q: [
    [6, "Queres ficar são?", "Há quanto tempo aquele homem estava enfermo?", ["Trinta e oito anos", "Doze anos", "Desde que nasceu"], "Está no versículo 5."],
    [17, "Meu Pai obra até agora, e eu obro também", "Por que essa resposta deixou as autoridades com tanta raiva?", ["Porque ele se fazia igual a Deus", "Porque ele negou a cura", "Porque ele mandou destruir o templo"], "O versículo 18 explica: ele dizia que Deus era seu próprio Pai."],
    [39, "são elas que de mim testificam", "O que Jesus diz sobre as Escrituras?", ["Que elas falam dele", "Que elas já não valem mais", "Que só os escribas podem ler"], "E o versículo 40 mostra o problema: eles liam, mas não queriam ir até ele."]
  ],
  pr: "“Queres ficar são?” parece uma pergunta óbvia, mas não é. Tem alguma coisa na sua vida com a qual você se acostumou e que precisa mudar? Dê nome a ela hoje.",
  k: [
    [8, "Levanta-te, toma a tua cama, e anda.", "anda", ["ora", "espera", "come"], "Ordem de Jesus ao homem do tanque de Betesda."],
    [17, "Meu Pai obra até agora, e eu obro também.", "Pai", ["Deus", "Rei", "Mestre"], "*Obra*, aqui, é o verbo obrar: trabalhar."],
    [24, "quem ouve a minha palavra, e crê naquele que me enviou, tem a vida eterna", "crê", ["olha", "manda", "fala"], "Quem crê já passou da morte para a vida."],
    [39, "Examinai as Escrituras", "Escrituras", ["Profecias", "Promessas", "Parábolas"], "Elas falam de Jesus, segundo ele mesmo."]
  ] },

{ c: 6, t: [35, "Eu sou o pão da vida"],
  ctx: { h: "Cinco pães para uma multidão",
    p: ["É perto da Páscoa, e uma multidão segue Jesus até o outro lado do mar da Galileia por causa dos sinais que ele fazia. João fala em quase cinco mil homens.",
        "No dia seguinte o povo volta querendo mais pão. Jesus aproveita para falar de outra fome. O capítulo termina com muita gente indo embora e Pedro ficando."],
    f: [["Onde", "Mar da Galileia e Cafarnaum"], ["Quando", "Perto da Páscoa (6:4)"], ["Quem aparece", "A multidão, Filipe, André e Pedro"]] },
  b: [
    [1, 15, "O lanche de um rapaz", "Filipe faz as contas e vê que o dinheiro não dá. André acha um rapaz com cinco pães e dois peixinhos. Jesus dá graças e reparte, todos comem e sobram doze cestos. O povo quer fazê-lo rei à força, e ele se retira sozinho para o monte."],
    [16, 21, "Sobre o mar", "De noite, com vento forte, os discípulos veem Jesus andando sobre o mar e ficam com medo. A resposta dele é curta: “Sou eu, não temais.”"],
    [22, 40, "O pão que dura", "A multidão o encontra em Cafarnaum, e Jesus diz a verdade: vieram por causa do pão. Ele aponta para a comida que permanece e diz que é o pão da vida. A obra que Deus pede é crer em quem ele enviou. Quem vem a Jesus não é mandado embora."],
    [41, 59, "O pão que desceu do céu", "Eles reclamam, porque conhecem a família dele. Jesus compara com o maná: quem comeu no deserto morreu, quem come deste pão vive para sempre. Fala em comer a sua carne e beber o seu sangue. Algumas igrejas ligam essa parte à ceia; outras entendem como figura de crer nele."],
    [60, 71, "Para quem iremos nós?", "Muitos discípulos acham duro demais e vão embora. Jesus pergunta aos doze se também querem ir. Pedro responde que só ele tem as palavras da vida eterna. Mesmo assim, um dos doze, Judas, ia entregá-lo."]
  ],
  q: [
    [9, "cinco pães de cevada e dois peixinhos", "De quem eram?", ["De um rapaz que estava ali", "De Filipe", "De Pedro e André"], "André contou a Jesus, mas achava que era pouco para tanta gente."],
    [29, "A obra de Deus é esta", "Que obra Deus pede, segundo Jesus?", ["Crer naquele que ele enviou", "Oferecer sacrifícios todo dia", "Dar pão a todos os pobres"], "O povo perguntou o que fazer. Jesus respondeu com crer."],
    [68, "Senhor, para quem iremos nós?", "Por que Pedro decidiu ficar?", ["Porque Jesus tinha as palavras da vida eterna", "Porque queria mais pão", "Porque tinha medo da multidão"], "Versículos 68 e 69. Ficar com Jesus não dependia de entender tudo."]
  ],
  pr: "O rapaz tinha pouco, e Jesus fez muito com aquilo. O que você tem hoje que parece pouco demais para servir? Escolha uma coisa pequena e ofereça: tempo, ajuda, uma ligação.",
  k: [
    [20, "Sou eu, não temais.", "temais", ["faleis", "corrais", "choreis"], "Jesus aos discípulos, andando sobre o mar."],
    [35, "Eu sou o pão da vida; aquele que vem a mim não terá fome", "pão", ["vinho", "sal", "caminho"], "Depois de multiplicar os pães, Jesus fala de outra fome."],
    [37, "o que vem a mim de maneira nenhuma o lançarei fora", "fora", ["dentro", "acima", "cedo"], "Quem vem a Jesus não é mandado embora."],
    [68, "Senhor, para quem iremos nós? Tu tens as palavras da vida eterna.", "palavras", ["chaves", "promessas", "obras"], "Resposta de Pedro quando muitos foram embora."]
  ] },

{ c: 7, t: [37, "Se alguém tem sede"],
  ctx: { h: "A festa das cabanas",
    p: ["A Festa dos Tabernáculos lembrava os anos em que Israel morou em tendas no deserto (Levítico 23). Por uma semana o povo vinha a Jerusalém e ficava em cabanas feitas de ramos.",
        "As autoridades já queriam matar Jesus. Ele vai à festa em segredo, ensina no templo no meio da semana e, no último dia, faz um convite em voz alta."],
    f: [["Onde", "Galileia e depois o templo, em Jerusalém"], ["Quando", "Festa dos Tabernáculos (7:2)"], ["Quem aparece", "Os irmãos de Jesus, a multidão, os fariseus e Nicodemos"]],
    fora: "Segundo a Mishná (Sucá 4), em cada dia da festa tiravam água do tanque de Siloé e derramavam no altar. Isso ajuda a entender o convite sobre sede." },
  b: [
    [1, 13, "Nem os irmãos criam", "Os irmãos de Jesus querem que ele se mostre em público, mas não criam nele. Ele diz que o seu tempo ainda não chegou e vai à festa mais tarde, sem alarde. A multidão já cochicha sobre ele, uns a favor e outros contra."],
    [14, 24, "De onde vem esse ensino?", "Estranham que ele saiba tanto sem ter estudado. Jesus responde que a doutrina é de quem o enviou, e que quem quer fazer a vontade de Deus vai reconhecer isso. E pede que não julguem pela aparência."],
    [25, 36, "Será que é o Cristo?", "O povo se divide: uns acham que ninguém saberia de onde o Cristo vem, outros creem por causa dos sinais. Mandam guardas prendê-lo, mas ninguém põe a mão nele, porque a hora dele ainda não tinha chegado."],
    [37, 44, "Rios de água viva", "No grande dia da festa, Jesus chama quem tem sede. A água de que ele fala é o Espírito, que os que creem receberiam depois. A discussão continua: o Cristo não devia vir de Belém? João deixa a pergunta no ar; Mateus 2 conta que Jesus nasceu lá."],
    [45, 53, "Nicodemos se arrisca", "Os guardas voltam sem o preso: “Nunca homem algum falou assim como este homem.” Nicodemos, aquele da noite, pede que ao menos o escutem antes de condenar, e é respondido com desprezo."]
  ],
  q: [
    [16, "A minha doutrina não é minha", "De quem é o ensino, segundo Jesus?", ["De quem o enviou", "Dos mestres de Jerusalém", "De João Batista"], "E o versículo 17 dá o teste: quem quer fazer a vontade de Deus reconhece."],
    [38, "rios d’água viva manarão do seu ventre", "O que são esses rios?", ["O Espírito, que os que creem receberiam", "A água do tanque de Siloé", "As chuvas depois da festa"], "João explica no versículo 39."],
    [51, "Porventura condena a nossa lei um homem sem primeiro o ouvir", "Quem defendeu que Jesus fosse ouvido antes de ser condenado?", ["Nicodemos", "Pilatos", "Pedro"], "É o mesmo que procurou Jesus de noite no capítulo 3."]
  ],
  pr: "“Não julgueis segundo a aparência”. Pense em alguém sobre quem você já formou opinião sem ouvir direito. O que você pode fazer hoje para escutar essa pessoa?",
  k: [
    [16, "A minha doutrina não é minha, mas daquele que me enviou.", "doutrina", ["vontade", "casa", "glória"], "*Doutrina* quer dizer ensino."],
    [24, "Não julgueis segundo a aparência, mas julgai segundo a reta justiça.", "aparência", ["lei", "multidão", "riqueza"], "Jesus fala isso por causa da cura no sábado."],
    [37, "Se alguém tem sede, venha a mim, e beba.", "beba", ["descanse", "coma", "veja"], "Convite no último dia da festa."],
    [46, "Nunca homem algum falou assim como este homem.", "falou", ["andou", "sofreu", "julgou"], "Resposta dos guardas que voltaram sem prender Jesus."]
  ] }
);

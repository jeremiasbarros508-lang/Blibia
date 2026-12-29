// Lições de Mateus, capítulos 1 a 7.
// Tudo que está entre “aspas curvas” é citação do texto bíblico e é conferido por ferramentas/conferir.mjs.
// O resto é explicação do app, não é Bíblia.
// b: [do versículo, ao versículo, título, explicação]
// q: [versículo, trecho, pergunta, [certa, errada, errada], explicação]
// k: [versículo, trecho, palavra que some, [três erradas], explicação]
window.LAMPADA = window.LAMPADA || {}; LAMPADA.licoes = LAMPADA.licoes || {}; LAMPADA.licoes.MAT = LAMPADA.licoes.MAT || [];
LAMPADA.licoes.MAT.push(
{ c: 1, t: [23, "Deus conosco"],
  ctx: { h: "A família de Jesus",
    p: ["Mateus escreve para gente que conhece o Antigo Testamento. Por isso começa com uma lista de nomes: ele quer mostrar que Jesus é o rei prometido, da família de Davi e de Abraão.",
        "Parece uma parte sem graça, mas a lista tem surpresas. Entram nela mulheres, estrangeiros e pecadores. Depois vem a história de José, um carpinteiro que recebe em sonho a notícia mais importante da vida."],
    f: [["Quem escreveu", "Mateus, o cobrador de impostos, segundo a tradição da igreja"], ["Para quem", "Principalmente judeus que creram em Jesus"], ["Quem aparece", "José, Maria e o anjo do Senhor"]],
    fora: "O livro não diz o próprio ano. Boa parte dos estudiosos coloca entre os anos 70 e 90; outros, antes de 70." },
  b: [
    [1, 6, "De Abraão a Davi", "Mateus abre com os dois nomes que mais importam para um judeu: Davi, o rei, e Abraão, o pai do povo. Na lista entram Tamar, Raabe, Rute e a mulher de Urias. Elas lembram histórias difíceis e gente de fora de Israel. Deus trabalhou com essa família do jeito que ela era."],
    [7, 11, "Os reis de Judá", "Vêm os reis, bons e maus, um atrás do outro. A parte termina mal: o povo é levado à força para a Babilônia e o trono de Davi fica vazio. *Deportação* é isso, ser arrancado da própria terra."],
    [12, 17, "Até o Cristo", "Depois do exílio a lista segue com pessoas quase desconhecidas, até José. Mateus não diz que José gerou Jesus: diz que Jesus nasceu de Maria. Ele organiza tudo em três grupos de quatorze gerações, para mostrar que a história tinha um rumo."],
    [18, 21, "O sonho de José", "Maria estava *desposada*, prometida em casamento, e aparece grávida antes de morar com José. Ele não quer envergonhá-la e pensa em deixá-la sem alarde. O anjo explica: a criança é obra do Espírito Santo, e o nome dela será Jesus, porque ele vai salvar o povo dos seus pecados."],
    [22, 25, "Deus conosco", "Mateus lembra uma promessa antiga de Isaías: uma virgem teria um filho chamado Emanuel, que quer dizer Deus conosco. José acorda, obedece e recebe Maria. Ao dar o nome ao menino, ele o assume como filho."]
  ],
  q: [
    [21, "ele salvará o seu povo dos seus pecados", "Por que o menino se chamaria Jesus?", ["Porque ele salvaria o seu povo dos pecados", "Porque era o nome do pai de José", "Porque ele expulsaria os romanos"], "O anjo dá o nome e explica o motivo no mesmo versículo: ele salvará o seu povo dos seus pecados."],
    [19, "como era justo, e a não queria infamar", "O que José pensou em fazer quando soube da gravidez?", ["Deixar Maria em segredo, sem envergonhá-la", "Levar Maria ao tribunal", "Mandar Maria para o Egito"], "Ele era justo e não queria expor Maria. O sonho com o anjo mudou o plano."],
    [23, "Deus conosco", "O que quer dizer o nome Emanuel?", ["Deus conosco", "O Senhor salva", "Filho de Davi"], "O próprio versículo traduz: Deus conosco. O Senhor salva é o sentido do nome Jesus."]
  ],
  pr: "José fez o que era certo mesmo sem entender tudo, e sem fazer barulho. Existe uma situação hoje em que você pode proteger alguém em vez de expor essa pessoa?",
  k: [
    [1, "Livro da geração de Jesus Cristo, filho de Davi, filho d’Abraão.", "Davi", ["Moisés", "Isaías", "Elias"], "Davi, o rei, e Abraão, o pai do povo, abrem o livro."],
    [21, "chamarás o seu nome JESUS; porque ele salvará o seu povo dos seus pecados.", "pecados", ["inimigos", "impostos", "medos"], "Jesus quer dizer o Senhor salva."],
    [23, "Eis que a virgem conceberá e dará à luz um filho, e chamá-lo-ão pelo nome EMANUEL", "virgem", ["rainha", "viúva", "serva"], "Mateus cita Isaías 7:14."],
    [24, "José, despertando do sonho, fez como o anjo do Senhor lhe ordenara", "anjo", ["servo", "profeta", "sacerdote"], "José não discute: acorda e obedece."]
  ] },

{ c: 2, t: [2, "vimos a sua estrela no oriente"],
  ctx: { h: "Um rei com medo de um menino",
    p: ["Herodes, o Grande, governava a Judeia com apoio de Roma. Construiu muito, inclusive o templo novo de Jerusalém, e desconfiava de todo mundo.",
        "É nesse clima que chegam os magos perguntando por outro rei. Eles vêm de longe, talvez da Babilônia ou da Pérsia, guiados por uma estrela. O capítulo coloca lado a lado quem procura Jesus para adorar e quem procura para matar."],
    f: [["Onde", "Jerusalém, Belém, Egito e Nazaré"], ["Quando", "Antes da morte de Herodes, em 4 a.C."], ["Quem aparece", "Os magos, Herodes, José, Maria e o menino"]],
    fora: "O historiador judeu Flávio Josefo conta que Herodes mandou matar a esposa Mariana e três dos próprios filhos, com medo de perder o trono." },
  b: [
    [1, 6, "Onde está o rei?", "Magos, estudiosos das estrelas, chegam a Jerusalém perguntando pelo rei dos judeus que nasceu. Herodes se assusta e consulta os entendidos. Eles sabem a resposta de cor: Belém, como disse o profeta Miqueias. Sabem, mas não vão até lá."],
    [7, 12, "Presentes para o menino", "Herodes finge que também quer adorar. A estrela guia os magos até a casa, e eles se ajoelham diante da criança. Dão oiro, incenso e mirra, presentes dignos de um rei. Avisados em sonho, voltam por outro caminho."],
    [13, 15, "Fuga para o Egito", "José é acordado de noite: era preciso fugir. O Egito estava fora do poder de Herodes. Assim como o povo de Israel, Jesus também vai para o Egito e é chamado de lá por Deus."],
    [16, 18, "A raiva de Herodes", "Enganado, Herodes manda matar os meninos pequenos de Belém. Mateus não tenta explicar essa dor. Ele a coloca ao lado do choro de Raquel, no livro de Jeremias: uma mãe que não aceita consolo."],
    [19, 23, "Nazaré", "Morto Herodes, a família volta. Mas quem governa a Judeia é Arquelau, filho dele, e José tem medo. Avisado em sonho, vai para a Galileia e mora em Nazaré, uma vila pequena e sem fama."]
  ],
  q: [
    [2, "vimos a sua estrela no oriente, e viemos a adorá-lo", "Quem foram os primeiros, em Mateus, a procurar Jesus para adorar?", ["Magos vindos do oriente", "Os sacerdotes de Jerusalém", "Os pastores de Belém"], "Gente de fora, que nem era do povo judeu. Os pastores aparecem no Evangelho de Lucas."],
    [3, "ouvindo isto, perturbou-se, e toda Jerusalém com ele", "Como Herodes reagiu à notícia?", ["Ficou perturbado", "Fez uma festa", "Foi junto com os magos"], "Ele tinha medo de perder o trono. Depois mentiu para os magos, dizendo que também queria adorar."],
    [13, "foge para o Egito", "Por que a família foi para o Egito?", ["Porque Herodes queria matar o menino", "Porque José foi procurar trabalho", "Porque houve fome em Belém"], "O anjo avisou José em sonho, e ele saiu na mesma noite."]
  ],
  pr: "Os escribas sabiam onde o Cristo ia nascer e não deram um passo. Os magos sabiam pouco e andaram muito. O que você já sabe sobre Deus e ainda não pôs em prática?",
  k: [
    [2, "Onde está aquele que é nascido rei dos judeus?", "rei", ["mestre", "profeta", "pastor"], "O mesmo título aparece na placa da cruz, em 27:37."],
    [11, "e, prostrando-se, o adoraram", "prostrando-se", ["levantando-se", "escondendo-se", "despedindo-se"], "Prostrar-se é se abaixar até o chão, em sinal de respeito."],
    [11, "lhe ofertaram dádivas: oiro, incenso e mirra", "incenso", ["azeite", "trigo", "vinho"], "Oiro é ouro. Eram presentes para um rei."],
    [15, "Do Egito chamei o meu Filho", "Egito", ["Líbano", "Oriente", "Jordão"], "Mateus cita o profeta Oseias (11:1), que falava do povo de Israel."]
  ] },

{ c: 3, t: [17, "Este é o meu Filho amado"],
  ctx: { h: "A voz no deserto",
    p: ["Passaram-se quase trinta anos. Fazia séculos que não aparecia um profeta em Israel, e de repente surge João Batista no deserto, vestido como o antigo profeta Elias.",
        "Ele não prega no templo nem na sinagoga. Prega na beira do Jordão, o rio que o povo atravessou para entrar na terra prometida. As multidões vão até lá, e um dia, no meio da fila, chega Jesus."],
    f: [["Onde", "Deserto da Judeia, na beira do rio Jordão"], ["Quando", "Por volta do ano 27 ou 28"], ["Quem aparece", "João Batista, fariseus, saduceus e Jesus"]],
    fora: "Flávio Josefo também escreveu sobre João Batista. Diz que era um homem bom, que chamava os judeus a viver com justiça e a se batizar, e que muita gente o seguia." },
  b: [
    [1, 6, "Arrependei-vos", "João anuncia que o reino de Deus está perto e pede uma mudança de rumo. É isso que quer dizer *arrepender-se*: não só sentir culpa, mas voltar para Deus. O povo confessa os pecados e é batizado no rio."],
    [7, 10, "Fruto que prove", "Aos líderes religiosos João fala duro: não adianta dizer que é filho de Abraão. O arrependimento verdadeiro dá fruto, aparece na vida. O machado encostado na raiz avisa que o tempo é curto."],
    [11, 12, "Aquele que vem", "João se compara com quem vem depois e se acha indigno até de carregar as sandálias dele. A água de João preparava. O outro vai batizar com o Espírito Santo e com fogo, e vai separar o trigo da palha."],
    [13, 17, "O batismo de Jesus", "Jesus entra na fila dos pecadores, sem ter pecado. João estranha, e Jesus responde que os dois devem fazer tudo o que Deus quer. O céu se abre, o Espírito desce como pomba e o Pai fala. Pai, Filho e Espírito aparecem na mesma cena."]
  ],
  q: [
    [8, "Produzi pois frutos dignos de arrependimento", "O que João pedia aos fariseus e saduceus?", ["Uma mudança que aparecesse na vida", "Uma oferta maior no templo", "Uma prova de que eram filhos de Abraão"], "Ele diz que ser da família de Abraão não basta. O arrependimento tem de dar fruto."],
    [14, "Eu careço de ser batizado por ti, e vens tu a mim?", "Por que João não queria batizar Jesus?", ["Porque achava que ele é que precisava ser batizado por Jesus", "Porque Jesus já tinha sido batizado", "Porque não era dia de batismo"], "João sabia que Jesus era maior do que ele. Mesmo assim Jesus quis descer à água com o povo."],
    [17, "Este é o meu Filho amado, em quem me comprazo", "O que a voz dos céus disse?", ["Que Jesus é o Filho amado de Deus", "Que João é o maior profeta", "Que o povo devia temer"], "*Comprazer-se* é ter alegria em alguém. O Pai diz isso antes de Jesus fazer qualquer milagre."]
  ],
  pr: "João fala de frutos, não de promessas. Escolha uma atitude pequena e concreta que mostre hoje uma mudança que você já pediu a Deus. Qual vai ser?",
  k: [
    [2, "Arrependei-vos, porque é chegado o reino dos céus", "reino", ["fogo", "juízo", "fim"], "Jesus começa a pregar com a mesma frase, em 4:17."],
    [3, "preparai o caminho do Senhor, endireitai as suas veredas", "caminho", ["templo", "banquete", "trono"], "Isaías 40:3. Veredas são caminhos estreitos."],
    [11, "ele vos batizará com o Espírito Santo, e com fogo", "fogo", ["azeite", "vento", "sangue"], "João batizava com água, para preparar o povo."],
    [17, "Este é o meu Filho amado, em quem me comprazo.", "amado", ["enviado", "servo", "eleito"], "A voz dos céus no batismo de Jesus."]
  ] },

{ c: 4, t: [19, "Vinde após mim"],
  ctx: { h: "Provado antes de começar",
    p: ["O deserto da Judeia é seco, quente de dia e frio de noite. Foi num deserto que Israel passou quarenta anos sendo provado, e muitas vezes caiu.",
        "Jesus passa quarenta dias ali e responde às tentações com palavras do livro de Deuteronômio, que contam justamente aquela história. Depois começa a pregar na Galileia, na beira do lago, e chama os primeiros discípulos."],
    f: [["Onde", "Deserto da Judeia e mar da Galileia"], ["Quem aparece", "O diabo, Pedro, André, Tiago e João"], ["Livro que Jesus cita", "Deuteronômio, capítulos 6 e 8"]],
    fora: "O mar da Galileia é um lago de água doce com uns 21 quilômetros de comprimento. Em 1986 acharam na lama dele um barco de pesca do tempo de Jesus, com 8 metros." },
  b: [
    [1, 4, "Pão no deserto", "Jesus está com fome de verdade. O diabo sugere que ele use o poder para si mesmo. Jesus responde que a vida não depende só de pão, mas da palavra de Deus. Ele confia no Pai para cuidar dele."],
    [5, 7, "No alto do templo", "Agora o próprio diabo cita a Bíblia, um pedaço do Salmo 91. Ele quer que Jesus se jogue para ver se Deus segura. Jesus responde com outro texto: não se põe Deus à prova."],
    [8, 11, "Os reinos do mundo", "A última oferta é o mundo inteiro sem precisar da cruz, em troca de adoração. Jesus manda Satanás embora: só Deus merece ser adorado. Então os anjos vêm cuidar dele."],
    [12, 17, "Luz na Galileia", "Com João preso, Jesus vai morar em Cafarnaum, no norte, região desprezada e cheia de estrangeiros. Mateus vê nisso a promessa de Isaías: quem estava no escuro viu uma grande luz. A mensagem é a mesma de João: mudem de vida, o reino chegou."],
    [18, 22, "Pescadores de homens", "Jesus chama dois pares de irmãos no meio do trabalho. Eles deixam rede, barco e pai e vão com ele. Não são estudiosos nem gente importante, são pescadores."],
    [23, 25, "Ensinar, pregar, curar", "Um resumo do que Jesus fazia: ensinava, anunciava a boa notícia e curava. A fama corre, e chega gente de todos os lados. É a multidão que vai ouvir o sermão do monte."]
  ],
  q: [
    [4, "Nem só de pão viverá o homem", "Como Jesus respondeu às três tentações?", ["Com palavras da Escritura", "Com um milagre", "Com o silêncio"], "As três vezes ele responde com o que está escrito, sempre do livro de Deuteronômio."],
    [6, "porque está escrito: Que aos seus anjos ordenará a respeito de ti", "O que o diabo usou na segunda tentação?", ["Um trecho da Bíblia fora do lugar", "Uma ameaça de morte", "Uma oferta de dinheiro"], "Ele citou o Salmo 91 para empurrar Jesus a se arriscar à toa. Conhecer o versículo não é o mesmo que entendê-lo."],
    [19, "eu vos farei pescadores de homens", "O que Pedro e André faziam quando Jesus os chamou?", ["Lançavam as redes ao mar", "Oravam no templo", "Cobravam impostos"], "Eram pescadores, e estavam trabalhando. Deixaram logo as redes e foram com ele."]
  ],
  pr: "Jesus tinha a Palavra na ponta da língua na hora difícil. Escolha um versículo deste capítulo para guardar de cor esta semana. Qual você escolhe, e para que situação?",
  k: [
    [4, "Nem só de pão viverá o homem, mas de toda a palavra que sai da boca de Deus.", "palavra", ["promessa", "bênção", "força"], "Jesus cita Deuteronômio 8:3."],
    [10, "Ao Senhor teu Deus adorarás, e só a ele servirás.", "servirás", ["pedirás", "cantarás", "seguirás"], "Resposta à terceira tentação (Deuteronômio 6:13)."],
    [16, "O povo, assentado em trevas, viu uma grande luz", "luz", ["estrela", "nuvem", "cidade"], "Mateus cita Isaías 9 para falar de Jesus na Galileia."],
    [19, "Vinde após mim, e eu vos farei pescadores de homens.", "pescadores", ["pastores", "mestres", "juízes"], "O chamado a Pedro e André, na beira do lago."]
  ] },

{ c: 5, t: [14, "Vós sois a luz do mundo"],
  ctx: { h: "O sermão do monte",
    p: ["Jesus vê a multidão, sobe a um monte e se senta para ensinar, como faziam os mestres. Começa aqui o discurso mais conhecido dele, que vai até o capítulo 7.",
        "Ele fala como é a vida de quem já pertence ao reino de Deus. Não é uma lista de exigências para Deus gostar da gente. Primeiro vêm as bênçãos, *bem-aventurado* quer dizer feliz, e só depois as ordens."],
    f: [["Onde", "Um monte perto do lago da Galileia"], ["Quem ouve", "Os discípulos, com a multidão em volta"], ["Assunto", "O coração de quem segue Jesus"]],
    fora: "Na lamparina de barro daquele tempo cabia pouco azeite, e a chama era pequena como a de uma vela. Mesmo assim ela clareava a casa simples, que tinha um cômodo só." },
  b: [
    [1, 12, "Felizes", "Jesus chama de felizes pessoas que o mundo não costuma invejar: quem sabe que precisa de Deus, quem chora, quem é manso, quem tem fome de justiça. Ele não diz que sofrer é bom. Diz que Deus está do lado delas, e que o reino é delas."],
    [13, 16, "Sal e luz", "O sal dava sabor e conservava a comida. A luz só serve se aparece. O discípulo está no mundo para fazer diferença, e o elogio deve ir para o Pai, não para ele."],
    [17, 20, "Jesus e a lei", "Jesus não veio jogar fora o Antigo Testamento, veio completar. *Jota* é a menor letra. A justiça que ele pede vai além da dos fariseus porque não fica só no que se vê: chega ao coração."],
    [21, 26, "Raiva", "Não basta não matar. A raiva guardada e o desprezo já são da mesma família. *Raca* era um insulto, cabeça vazia. Fazer as pazes com o irmão vem antes até da oferta no altar."],
    [27, 32, "Desejo e casamento", "A traição começa no olhar que cobiça e no coração. Arrancar o olho é um exagero de propósito: quer dizer cortar logo o que faz cair. Sobre o divórcio, Jesus protege o casamento, numa época em que o marido despedia a mulher com muita facilidade. As igrejas entendem de formas diferentes a exceção do versículo 32."],
    [33, 37, "Palavra que vale", "Havia gente que jurava para parecer séria e depois dava um jeito de não cumprir. Jesus quer que o sim seja sim e o não seja não. Quem fala sempre a verdade não precisa jurar."],
    [38, 42, "Sem vingança", "“Olho por olho” punha limite na vingança. Jesus vai além: não devolver o mal. A outra face, a capa e a segunda milha são exemplos de quem surpreende o ofensor em vez de revidar."],
    [43, 48, "Amar o inimigo", "Deus manda sol e chuva para todos, bons e maus. Os filhos se parecem com o Pai quando amam também quem não os ama. Ser *perfeito* aqui é amar por inteiro, sem escolher só os amigos."]
  ],
  q: [
    [3, "Bem-aventurados os pobres de espírito, porque deles é o reino dos céus", "Quem são os pobres de espírito?", ["Quem sabe que precisa de Deus", "Quem tem pouca inteligência", "Quem vive triste"], "Pobre aqui é quem não tem do que se gabar diante de Deus e chega de mãos vazias."],
    [16, "Assim resplandeça a vossa luz diante dos homens", "Para que as boas obras devem aparecer?", ["Para que glorifiquem o Pai", "Para que elogiem o discípulo", "Para que os fariseus tenham vergonha"], "O versículo 16 diz: para que vejam as boas obras e glorifiquem o Pai que está nos céus."],
    [44, "Amai a vossos inimigos", "O que Jesus manda fazer com quem persegue a gente?", ["Orar por essa pessoa", "Pagar na mesma moeda", "Fugir para longe"], "Amar, abençoar, fazer o bem e orar. Assim os filhos se parecem com o Pai, que faz o sol nascer para todos."]
  ],
  pr: "Jesus manda deixar a oferta no altar e ir primeiro fazer as pazes. Existe alguém que tem alguma coisa contra você? Qual seria o primeiro passo, ainda esta semana?",
  k: [
    [3, "Bem-aventurados os pobres de espírito, porque deles é o reino dos céus;", "pobres", ["fortes", "puros", "sábios"], "A primeira das bem-aventuranças."],
    [14, "Vós sois a luz do mundo: não se pode esconder uma cidade edificada sobre um monte", "luz", ["paz", "voz", "porta"], "Em João 8:12 Jesus diz de si mesmo que é a luz do mundo."],
    [37, "Seja, porém, o vosso falar: Sim, sim, Não, não", "falar", ["orar", "jurar", "pensar"], "Quem fala a verdade não precisa de juramento."],
    [44, "Amai a vossos inimigos, bendizei os que vos maldizem", "inimigos", ["vizinhos", "irmãos", "amigos"], "Assim como o Pai manda sol e chuva para todos."]
  ] },

{ c: 6, t: [33, "buscai primeiro o reino de Deus"],
  ctx: { h: "O que só o Pai vê",
    p: ["O sermão continua. Dar esmola, orar e jejuar eram os três costumes mais respeitados entre os judeus. Jesus não critica nenhum deles. Critica fazer para ser visto.",
        "No meio do capítulo está a oração mais conhecida do mundo. E no final Jesus fala de dinheiro e preocupação para gente que vivia com pouco e não sabia se teria comida no dia seguinte."],
    f: [["Onde", "Ainda no monte, na Galileia"], ["Palavra que se repete", "Pai"], ["Oração do capítulo", "O Pai Nosso, versículos 9 a 13"]],
    fora: "A Didaquê, um manual cristão de por volta do ano 100, manda orar o Pai Nosso três vezes por dia." },
  b: [
    [1, 4, "Dar sem plateia", "*Hipócrita* era o nome do ator de teatro. Quem ajuda para ganhar aplauso já recebeu o pagamento. Jesus quer uma bondade tão discreta que a mão esquerda nem saiba o que a direita fez."],
    [5, 8, "Orar de porta fechada", "Oração não é apresentação nem quantidade de palavras. É conversa de filho com o Pai, que já sabe do que a gente precisa antes de pedir."],
    [9, 15, "Pai nosso", "A oração começa por Deus: o nome, o reino e a vontade dele. Depois vêm o pão, o perdão e a ajuda contra o mal. Pedimos no plural: é a oração de uma família. Jesus só explica uma parte, a do perdão: quem quer ser perdoado precisa perdoar."],
    [16, 18, "Jejum com o rosto lavado", "Jejuar é ficar sem comer por um tempo para se dedicar a Deus. Jesus conta que os discípulos vão jejuar, mas sem cara de sofrimento. Isso fica entre a pessoa e o Pai."],
    [19, 24, "Onde está o tesouro", "Riqueza na terra estraga ou é roubada. O coração vai atrás daquilo que a gente guarda. *Mamom* é a riqueza tratada como um senhor. Não dá para obedecer aos dois."],
    [25, 34, "Pássaros e lírios", "Jesus não manda ficar parado: os pássaros também buscam comida. Ele manda largar a aflição. O Pai cuida deles e das flores, e vocês valem mais. Buscando primeiro o reino, o resto encontra o lugar. E cada dia já tem o seu peso."]
  ],
  q: [
    [1, "Guardai-vos de fazer a vossa esmola diante dos homens, para serdes vistos por eles", "Qual é o problema apontado aqui?", ["Ajudar para ser visto", "Ajudar com pouco dinheiro", "Ajudar pessoas desconhecidas"], "Dar esmola é bom. O problema é fazer disso um espetáculo."],
    [14, "se perdoardes aos homens as suas ofensas", "Que parte da oração Jesus explica logo depois?", ["O perdão", "O pão de cada dia", "O reino"], "Os versículos 14 e 15 falam só do perdão que damos e recebemos."],
    [24, "Não podeis servir a Deus e a Mamom", "O que é Mamom?", ["O dinheiro, tratado como um senhor", "Um rei inimigo de Israel", "Um anjo mau"], "É uma palavra aramaica para riqueza. Jesus fala dela como de um patrão que disputa o lugar de Deus."]
  ],
  pr: "“Basta a cada dia o seu mal.” Qual preocupação com o futuro está pesando hoje? Diga essa preocupação ao Pai com suas palavras, e escolha a única coisa que dá para fazer hoje.",
  k: [
    [9, "Pai nosso, que estás nos céus, santificado seja o teu nome;", "nome", ["reino", "trono", "povo"], "O começo do Pai Nosso."],
    [12, "E perdoa-nos as nossas dívidas, assim como nós perdoamos aos nossos devedores;", "dívidas", ["mentiras", "dúvidas", "fraquezas"], "Dívida aqui é o pecado, o que devemos a Deus."],
    [21, "onde estiver o vosso tesouro, aí estará também o vosso coração", "tesouro", ["trabalho", "amigo", "campo"], "O coração vai atrás daquilo que guardamos."],
    [33, "buscai primeiro o reino de Deus, e a sua justiça", "justiça", ["glória", "vontade", "paz"], "E as outras coisas serão acrescentadas."]
  ] },

{ c: 7, t: [7, "Pedi, e dar-se-vos-á"],
  ctx: { h: "O fim do sermão",
    p: ["Jesus termina o sermão do monte com comparações que ninguém esquece: o cisco e a trave, a porta estreita, a árvore e o fruto, a casa na rocha.",
        "Todas empurram para uma decisão. Não basta ter gostado de ouvir: as duas casas do final ouviram as mesmas palavras. O que muda é o que cada uma fez com elas."],
    f: [["Onde", "No monte, na Galileia"], ["Quem ouve", "Os discípulos e a multidão"], ["Como termina", "A multidão fica admirada"]],
    fora: "O rabino Hillel, um pouco antes de Jesus, ensinava: o que é odioso para você, não faça ao seu próximo. A frase está no Talmude (Shabat 31a)." },
  b: [
    [1, 6, "O cisco e a trave", "*Argueiro* é um cisco. Jesus não proíbe ter opinião nem ajudar a corrigir. Ele proíbe condenar o outro sem olhar para si. Quem tira primeiro a própria trave enxerga melhor para ajudar. E nem toda hora é hora de falar: há quem só queira pisar."],
    [7, 12, "Pedi, buscai, batei", "Um pai comum, com todos os defeitos, não dá pedra a um filho com fome. Deus é muito melhor do que isso. No versículo 12 está a regra de ouro: tratar os outros como queremos ser tratados."],
    [13, 14, "Duas portas", "Uma porta é larga e cheia de gente, e leva à ruína. A outra é estreita, e leva à vida. Seguir a maioria não garante o caminho certo."],
    [15, 23, "Árvore e fruto", "Falso profeta parece ovelha. O jeito de reconhecer é o fruto, a vida que a pessoa leva e o que ela causa. Nem milagre nem falar o nome de Jesus prova alguma coisa sozinho: importa fazer a vontade do Pai."],
    [24, 29, "A casa na rocha", "As duas casas pegam a mesma tempestade. Fica de pé a de quem ouviu e praticou. O povo se espanta, porque Jesus não repete o que outros disseram: fala com autoridade própria."]
  ],
  q: [
    [5, "tira primeiro a trave do teu olho", "O que fazer antes de corrigir o outro?", ["Olhar para o próprio erro", "Contar o erro dele a todos", "Esperar que ele peça desculpas"], "Jesus não proíbe ajudar o irmão. Ele muda a ordem: primeiro eu, depois ele."],
    [16, "Por seus frutos os conhecereis", "Como reconhecer um falso profeta?", ["Pelo que a vida dele produz", "Pelo tamanho da multidão", "Pelos milagres que ele faz"], "Fruto é o resultado da vida da pessoa. O versículo 22 avisa que até quem fez maravilhas pode não conhecer Jesus."],
    [24, "que edificou a sua casa sobre a rocha", "Qual a diferença entre as duas casas?", ["Uma é de quem ouve e pratica, a outra de quem só ouve", "Uma pegou chuva e a outra não", "Uma era de rico e a outra de pobre"], "A chuva e o vento vieram para as duas. O que muda é o alicerce: praticar o que Jesus ensinou."]
  ],
  pr: "Pense no que você já ouviu neste sermão, dos capítulos 5 a 7. Escolha uma única frase e transforme em prática. O que você vai fazer, com quem e quando?",
  k: [
    [1, "Não julgueis, para que não sejais julgados.", "julgados", ["perdoados", "amados", "enganados"], "Jesus fala de condenar, não de ter discernimento."],
    [7, "Pedi, e dar-se-vos-á; buscai, e encontrareis; batei, e abrir-se-vos-á.", "buscai", ["esperai", "chorai", "vigiai"], "Três verbos de quem não desiste."],
    [14, "Porque estreita é a porta, e apertado o caminho que leva à vida", "vida", ["paz", "cidade", "luz"], "A porta larga leva à perdição (7:13)."],
    [25, "e não caiu, porque estava edificada sobre a rocha", "rocha", ["areia", "terra", "montanha"], "A rocha é ouvir e praticar as palavras de Jesus."]
  ] }
);

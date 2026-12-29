// Lições de Mateus, capítulos 8 a 14.
// Tudo que está entre “aspas curvas” é citação do texto bíblico e é conferido por ferramentas/conferir.mjs.
// O resto é explicação do app, não é Bíblia.
// b: [do versículo, ao versículo, título, explicação]
// q: [versículo, trecho, pergunta, [certa, errada, errada], explicação]
// k: [versículo, trecho, palavra que some, [três erradas], explicação]
window.LAMPADA = window.LAMPADA || {}; LAMPADA.licoes = LAMPADA.licoes || {}; LAMPADA.licoes.MAT = LAMPADA.licoes.MAT || [];
LAMPADA.licoes.MAT.push(
{ c: 8, t: [27, "Quem é este"],
  ctx: { h: "As mãos do Mestre",
    p: ["Jesus desce do monte. Ele ensinou com autoridade, e agora Mateus mostra essa autoridade em ação: doença, distância, vento, mar e demônios, tudo obedece.",
        "Repare em quem recebe ajuda primeiro: um leproso, um oficial romano e uma mulher doente. Eram justamente pessoas que ficavam de fora na religião daquele tempo."],
    f: [["Onde", "Cafarnaum e o outro lado do lago"], ["Quem aparece", "Um leproso, um centurião, a sogra de Pedro e dois endemoninhados"], ["Pergunta do capítulo", "Quem é este?"]],
    fora: "Em Cafarnaum os arqueólogos acharam, debaixo de uma igreja antiga, uma casa simples do primeiro século. Nas paredes havia rabiscos com o nome de Jesus. Desde cedo os cristãos diziam que ali era a casa de Pedro." },
  b: [
    [1, 4, "O leproso", "O leproso vivia afastado de todos. Jesus toca nele antes de curar, e em vez de ficar impuro, é o homem que fica limpo. Depois manda mostrar a cura ao sacerdote, para ele poder voltar à vida com os outros."],
    [5, 13, "Basta uma palavra", "Um centurião, oficial do exército que ocupava o país, pede pelo criado. Ele sabe o que é dar ordem e ser obedecido, e crê que a doença obedece a Jesus. Jesus se admira: não tinha visto tanta fé nem em Israel. E avisa que virá gente do mundo todo para a mesa de Deus."],
    [14, 17, "Ele levou nossas dores", "Jesus cura a sogra de Pedro, que logo se levanta e serve. À noite chega muita gente doente. Mateus lembra Isaías 53: o servo de Deus toma sobre si as nossas enfermidades."],
    [18, 22, "O preço de seguir", "Um promete ir a qualquer lugar, e Jesus avisa que não tem nem travesseiro. Outro quer deixar para depois. A resposta parece dura, mas o ponto é um só: seguir Jesus não pode esperar tudo se ajeitar."],
    [23, 27, "A tempestade", "Os discípulos obedeceram, entraram no barco, e veio a tempestade. Jesus dormia. Eles gritam por socorro, ele acalma o vento e o mar, e fica a pergunta: quem é este?"],
    [28, 34, "Os dois endemoninhados", "Do outro lado do lago, terra de gente que não era judia, dois homens viviam entre os túmulos. Jesus os liberta. Os demônios sabem quem ele é. A cidade, vendo o prejuízo dos porcos, pede que Jesus vá embora."]
  ],
  q: [
    [3, "estendendo a mão, tocou-o", "O que tinha de surpreendente no gesto de Jesus?", ["Ninguém tocava em leproso", "Ele usou a mão esquerda", "O homem não queria ser curado"], "Pela lei, quem tocasse um leproso ficava impuro. Com Jesus aconteceu o contrário: o homem ficou limpo."],
    [8, "dize somente uma palavra, e o meu criado sarará", "O que o centurião entendeu sobre Jesus?", ["Que a palavra dele tem autoridade, mesmo de longe", "Que ele precisava tocar no doente", "Que ele cobraria pela cura"], "Como oficial, ele sabia que uma ordem basta quando há autoridade por trás."],
    [26, "Por que temeis, homens de pouca fé?", "O que Jesus fez depois de dizer isso?", ["Repreendeu os ventos e o mar", "Voltou para a praia", "Escolheu outro barco"], "E veio uma grande bonança. Bonança é calmaria."]
  ],
  pr: "Os discípulos estavam no caminho certo e mesmo assim pegaram tempestade. Qual é a sua tempestade agora? Fale com Jesus do jeito deles, em poucas palavras: “Senhor, salva-nos”.",
  k: [
    [2, "Senhor, se tu queres, podes purificar-me.", "purificar-me", ["perdoar-me", "ensinar-me", "levar-me"], "O leproso não duvida do poder, só pergunta pela vontade."],
    [8, "dize somente uma palavra, e o meu criado sarará", "palavra", ["oração", "bênção", "ordem"], "A fé do centurião, que admirou Jesus."],
    [17, "Ele tomou sobre si as nossas enfermidades, e levou as nossas doenças.", "enfermidades", ["culpas", "tristezas", "tribulações"], "Mateus cita Isaías 53:4."],
    [27, "Quem é este, que até os ventos e o mar lhe obedecem?", "obedecem", ["respondem", "servem", "conhecem"], "A pergunta que o capítulo deixa no ar."]
  ] },

{ c: 9, t: [12, "Não necessitam de médico os sãos"],
  ctx: { h: "O médico e os doentes",
    p: ["Começam as críticas a Jesus. Os escribas acham que ele ofende a Deus quando perdoa pecados. Os fariseus se escandalizam porque ele come com gente de má fama.",
        "É neste capítulo que Jesus chama Mateus, o próprio autor segundo a tradição. Ele era publicano: cobrava imposto dos judeus para os romanos, e muitos cobravam a mais para ficar com a diferença."],
    f: [["Onde", "Cafarnaum e as aldeias da Galileia"], ["Quem aparece", "Um paralítico, Mateus, Jairo, a mulher doente e dois cegos"], ["Frase de Oseias", "“Misericórdia quero, e não sacrifício” (9:13)"]],
    fora: "O nome de Jairo está em Marcos 5 e Lucas 8. Mateus conta a mesma história de forma mais curta e só diz que era um chefe." },
  b: [
    [1, 8, "Perdão e cura", "Jesus diz ao paralítico que os pecados dele estão perdoados. Os escribas pensam: só Deus pode fazer isso. Jesus cura o homem para mostrar, com uma coisa que se vê, a autoridade que não se vê."],
    [9, 13, "Um cobrador de impostos", "Mateus larga a *alfândega*, o posto onde cobrava, e segue Jesus. Depois há uma refeição com gente mal falada. Jesus se compara a um médico, que vai atrás de quem está doente. Deus quer misericórdia mais do que cerimônia."],
    [14, 17, "Vinho novo", "Perguntam por que os discípulos dele não jejuam. Ninguém jejua em festa de casamento com o noivo presente. O que Jesus traz não cabe como remendo no costume velho: precisa de lugar novo."],
    [18, 26, "Uma menina e uma mulher", "Um pai pede pela filha que acabou de morrer. No caminho, uma mulher doente há doze anos toca na roupa de Jesus. Ela esperava ser curada escondida, e Jesus a chama de filha. Na casa, ele pega a menina pela mão, e ela se levanta."],
    [27, 34, "Dois cegos e um mudo", "Os cegos chamam Jesus de filho de Davi, título do rei prometido. Ele pergunta se eles creem, e abre os olhos deles. A multidão se admira com a cura do mudo, mas os fariseus dizem que aquilo vem do demônio."],
    [35, 38, "Ovelhas sem pastor", "Jesus olha a multidão cansada e sente compaixão. Há muita gente pronta e poucos trabalhadores. A primeira coisa que ele pede é oração."]
  ],
  q: [
    [6, "o Filho do homem tem na terra autoridade para perdoar pecados", "O que a cura do paralítico provava?", ["Que Jesus podia perdoar pecados", "Que a doença era fingimento", "Que os escribas estavam certos"], "Perdão não dá para ver. A cura, sim. Uma mostrou a outra."],
    [12, "Não necessitam de médico os sãos, senão os doentes", "Por que Jesus comia com pecadores?", ["Porque veio buscar quem precisa de ajuda", "Porque não sabia quem eles eram", "Porque a comida era melhor"], "Como o médico vai até o doente, Jesus vai até quem está longe de Deus."],
    [36, "teve grande compaixão deles", "Como Jesus via a multidão?", ["Como ovelhas sem pastor", "Como um incômodo", "Como um exército"], "Desgarrados e errantes. Por isso ele pede que oremos por trabalhadores."]
  ],
  pr: "Quem é a pessoa mal falada, ou deixada de lado, que você poderia convidar para sentar à mesa com você, como Jesus fez?",
  k: [
    [9, "Segue-me. E ele, levantando-se, o seguiu.", "levantando-se", ["escondendo-se", "calando-se", "queixando-se"], "Mateus deixa a mesa da cobrança e vai."],
    [13, "Misericórdia quero, e não sacrifício.", "Misericórdia", ["Obediência", "Justiça", "Oração"], "Jesus cita Oseias 6:6."],
    [22, "Tem ânimo, filha, a tua fé te salvou.", "fé", ["coragem", "oração", "esperança"], "Dito à mulher que sofria havia doze anos."],
    [37, "A seara é realmente grande, mas poucos os ceifeiros.", "ceifeiros", ["semeadores", "pastores", "discípulos"], "*Seara* é a plantação pronta para colher; ceifeiro é quem colhe."]
  ] },

{ c: 10, t: [8, "de graça recebestes, de graça dai"],
  ctx: { h: "Doze enviados",
    p: ["Jesus tinha pedido oração por trabalhadores. Agora ele escolhe doze e os manda à frente. Doze era o número das tribos de Israel: é um povo novo começando.",
        "O capítulo é um manual de viagem. A primeira parte serve para aquela missão curta, só entre os judeus. Depois a conversa se alarga, e Jesus fala de perseguições que viriam mais tarde."],
    f: [["Quem é enviado", "Os doze apóstolos"], ["Para onde", "Às cidades de Israel"], ["O que levar", "Quase nada"]],
    fora: "O asse, que a Almeida chama de ceitil, era uma moeda pequena de cobre. Um trabalhador ganhava dezesseis por dia." },
  b: [
    [1, 4, "Os doze", "*Apóstolo* quer dizer enviado. O grupo é uma mistura improvável: pescadores, um cobrador de impostos que servia a Roma e Simão, do grupo que odiava Roma. E Judas também está na lista."],
    [5, 15, "Instruções de viagem", "Nesta primeira viagem eles vão só aos judeus. Pregam, curam e não cobram nada, porque também receberam de graça. Vão leves, dependendo de quem os hospedar. Se alguém não quiser ouvir, eles seguem em frente sem brigar."],
    [16, 23, "Ovelhas no meio de lobos", "Jesus não esconde o perigo. Fala de tribunais, açoites e famílias divididas. Pede duas coisas juntas: esperteza de serpente e pureza de pomba. Na hora de falar, o Espírito do Pai ajuda."],
    [24, 33, "Não tenham medo", "Três vezes Jesus diz para não temer. O que está escondido vai aparecer, os homens não alcançam a alma, e o Pai cuida até dos passarinhos. Quem assume Jesus diante dos outros será assumido por ele diante do Pai."],
    [34, 39, "A espada e a cruz", "A *espada* aqui é divisão, não guerra: seguir Jesus pode separar até parentes. Ele pede o primeiro lugar. Tomar a cruz é estar disposto a perder a vida por ele, e é assim que se encontra a vida."],
    [40, 42, "Um copo d’água", "Quem recebe um enviado de Jesus recebe o próprio Jesus. E ninguém é pobre demais para ajudar: até um copo de água fria conta."]
  ],
  q: [
    [8, "de graça recebestes, de graça dai", "Por que os discípulos não podiam cobrar?", ["Porque tinham recebido tudo de graça", "Porque o povo não tinha dinheiro", "Porque os romanos proibiam"], "O poder não era deles. Tinham recebido de Jesus sem pagar nada."],
    [16, "sede prudentes como as serpentes e símplices como as pombas", "O que Jesus pede nessa comparação?", ["Esperteza sem maldade", "Força e velocidade", "Silêncio total"], "*Símplices* quer dizer simples, sem mistura, sem malícia."],
    [31, "mais valeis vós do que muitos passarinhos", "Por que os discípulos não precisavam ter medo?", ["Porque o Pai cuida deles", "Porque ninguém os perseguiria", "Porque tinham armas"], "Jesus avisa que haveria perseguição. A segurança está no cuidado do Pai."]
  ],
  pr: "Existe algum lugar em que você fica com vergonha de dizer que segue Jesus? Pense numa forma simples e respeitosa de não esconder isso esta semana.",
  k: [
    [8, "de graça recebestes, de graça dai", "recebestes", ["vivestes", "pregastes", "viestes"], "Jesus fala aos doze antes da viagem."],
    [16, "Eis que vos envio como ovelhas ao meio de lobos", "lobos", ["leões", "ladrões", "espinhos"], "Jesus não esconde o perigo da missão."],
    [30, "até mesmo os cabelos da vossa cabeça estão todos contados", "cabelos", ["passos", "pensamentos", "dias"], "O Pai conhece vocês em cada detalhe."],
    [39, "quem perder a sua vida por amor de mim achá-la-á", "vida", ["casa", "família", "paz"], "Volta em 16:25, depois que Jesus fala da cruz."]
  ] },

{ c: 11, t: [28, "Vinde a mim"],
  ctx: { h: "A dúvida de João",
    p: ["João Batista está preso. Ele tinha anunciado um Messias com machado e fogo, e as notícias que chegam são de curas e de refeições com pecadores. Da cadeia, ele manda perguntar se Jesus é mesmo quem ele esperava.",
        "O capítulo mostra jeitos diferentes de reagir a Jesus: a dúvida sincera de João, a birra daquela geração, a indiferença das cidades e a confiança dos simples."],
    f: [["Onde", "Galileia, com João preso longe dali"], ["Quem aparece", "Os discípulos de João, a multidão e as cidades do lago"], ["Convite", "“Vinde a mim” (11:28)"]],
    fora: "O historiador judeu Flávio Josefo, que viveu no primeiro século, também conta que Herodes prendeu João Batista. Ele diz que foi na fortaleza de Maqueronte, a leste do mar Morto." },
  b: [
    [1, 6, "És tu mesmo?", "João está preso e manda perguntar. Jesus não se zanga com a dúvida. Manda contar o que estão vendo: cegos veem, coxos andam, pobres ouvem boa notícia. Eram os sinais que Isaías tinha anunciado."],
    [7, 15, "Quem era João", "Assim que os mensageiros saem, Jesus elogia João na frente de todos. Ele não era uma cana que balança com o vento. Era o mensageiro que prepara o caminho, o Elias prometido por Malaquias."],
    [16, 19, "Gente difícil de agradar", "Aquela geração parece criança emburrada na praça. João jejuava, e disseram que tinha demônio. Jesus comia com as pessoas, e o chamaram de comilão. Quem não quer ouvir sempre acha defeito."],
    [20, 24, "Cidades que viram e não mudaram", "Corazim, Betsaida e Cafarnaum viram mais milagres do que qualquer outra cidade, e continuaram iguais. Quem recebe mais luz responde por mais."],
    [25, 27, "Escondido dos sábios", "Jesus agradece ao Pai, porque os simples entenderam o que os orgulhosos não viram. E diz que só o Filho conhece o Pai de verdade e pode mostrá-lo."],
    [28, 30, "Descanso", "*Jugo* é a canga que prende dois bois para puxarem juntos. Jesus oferece o dele a quem está cansado de carregar peso demais. Ele não promete vida sem trabalho, promete descanso para a alma e companhia na carga."]
  ],
  q: [
    [5, "o evangelho é anunciado aos pobres", "Como Jesus respondeu à dúvida de João?", ["Mostrou o que estava acontecendo", "Mandou soltá-lo da cadeia", "Reclamou da falta de fé dele"], "As obras de Jesus eram as mesmas que Isaías tinha anunciado para o tempo do Messias."],
    [19, "amigo de publicanos e pecadores", "O que diziam de Jesus como xingamento?", ["Que era amigo de gente mal falada", "Que jejuava demais", "Que gostava de palácios"], "Quiseram ofender, e disseram uma verdade bonita."],
    [28, "todos os que estais cansados e oprimidos", "Quem Jesus convida a vir?", ["Quem está cansado", "Quem já é santo", "Quem estudou a lei"], "O convite é para quem não aguenta mais o peso."]
  ],
  pr: "Que peso você está carregando sozinho hoje? Diga a Jesus o nome desse peso e peça para puxar junto com ele. O que muda quando você lembra que ele é manso?",
  k: [
    [6, "bem-aventurado é aquele que se não escandalizar em mim", "escandalizar", ["gloriar", "esconder", "alegrar"], "Escandalizar-se, aqui, é tropeçar, desistir dele."],
    [27, "ninguém conhece o Pai, senão o Filho", "Pai", ["Reino", "Caminho", "Juízo"], "É o Filho quem revela o Pai."],
    [28, "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.", "aliviarei", ["ensinarei", "curarei", "perdoarei"], "Um dos convites mais conhecidos da Bíblia."],
    [30, "Porque o meu jugo é suave e o meu fardo é leve.", "leve", ["novo", "justo", "eterno"], "*Fardo* é carga."]
  ] },

{ c: 12, t: [7, "Misericórdia quero, e não sacrifício"],
  ctx: { h: "O dono do sábado",
    p: ["O sábado era o dia de descanso que Deus deu a Israel. Com o tempo, juntaram tantas regras que descansar virou um peso. Os fariseus vigiam Jesus para pegá-lo numa dessas regras.",
        "O conflito cresce. No começo do capítulo é uma reclamação sobre espigas. No meio, já planejam matá-lo. No fim, dizem que o poder dele vem do demônio."],
    f: [["Quando", "Num sábado e nos dias seguintes"], ["Quem aparece", "Os discípulos, os fariseus, um homem com a mão seca e a família de Jesus"], ["Sinal prometido", "O “do profeta Jonas” (12:39)"]],
    fora: "Entre os Manuscritos do Mar Morto há regras de um grupo judeu que não deixava nem tirar da cova, no sábado, um animal que caísse nela. O exemplo da ovelha era assunto do dia." },
  b: [
    [1, 8, "Espigas no sábado", "Com fome, os discípulos colhem umas espigas. Os fariseus dizem que isso é trabalho. Jesus lembra Davi, que comeu o pão sagrado quando teve fome, e repete Oseias: Deus quer misericórdia. E diz que ele mesmo é o Senhor do sábado."],
    [9, 14, "A mão seca", "Se alguém tira da cova uma ovelha no sábado, quanto mais se deve ajudar um homem. Jesus cura a mão dele. A resposta dos fariseus é combinar como matar Jesus."],
    [15, 21, "O servo que não grita", "Jesus se afasta e pede silêncio. Mateus explica com Isaías 42: o servo de Deus não faz barulho, e não acaba de quebrar o que já está quebrado. A *cana quebrada* e o *murrão*, o pavio quase apagado, são gente no limite."],
    [22, 37, "De que lado vem esse poder", "Dizem que Jesus expulsa demônios pelo chefe deles. Jesus responde: ninguém luta contra si mesmo. E faz um aviso sério a quem vê a obra do Espírito de Deus e a chama de obra do mal. A boca mostra o que está no coração."],
    [38, 45, "O sinal de Jonas", "Pedem mais um sinal. Jesus promete só um: como Jonas ficou três dias no peixe, ele ficará no seio da terra. É a primeira pista clara da morte e da ressurreição. Uma casa limpa e vazia não basta: alguém precisa morar nela."],
    [46, 50, "A família de Jesus", "A mãe e os irmãos chegam. Jesus aponta para os discípulos e abre a porta: quem faz a vontade do Pai é da família."]
  ],
  q: [
    [8, "o Filho do homem até do sábado é Senhor", "O que Jesus afirma sobre o sábado?", ["Que ele tem autoridade sobre esse dia", "Que o sábado foi um erro", "Que só os sacerdotes descansam"], "Quem deu o dia de descanso sabe para que ele serve."],
    [20, "Não esmagará a cana quebrada", "O que essa imagem diz sobre Jesus?", ["Que ele trata com cuidado quem está fraco", "Que ele não gosta de plantas", "Que ele evita os doentes"], "Cana quebrada e pavio quase apagado são pessoas no limite."],
    [50, "qualquer que fizer a vontade de meu Pai", "Quem Jesus chama de família?", ["Quem faz a vontade do Pai", "Só os parentes dele", "Só os doze"], "A porta da família está aberta para qualquer um que obedece a Deus."]
  ],
  pr: "Jesus disse que “do que é em abundância no coração fala a boca”. Preste atenção no que você falou hoje. O que as suas palavras mostram do seu coração, e o que você quer pedir a Deus sobre isso?",
  k: [
    [8, "Porque o Filho do homem até do sábado é Senhor.", "sábado", ["templo", "mundo", "tempo"], "Fim da conversa sobre as espigas."],
    [20, "Não esmagará a cana quebrada, e não apagará o murrão que fumega", "quebrada", ["agitada", "plantada", "seca"], "Isaías 42:3. Murrão é o pavio da lamparina."],
    [34, "do que é em abundância no coração fala a boca", "boca", ["alma", "língua", "voz"], "As palavras mostram o que há por dentro."],
    [50, "qualquer que fizer a vontade de meu Pai que está nos céus, este é meu irmão, e irmã e mãe", "vontade", ["obra", "oração", "festa"], "Jesus fala da família dele."]
  ] },

{ c: 13, t: [16, "bem-aventurados os vossos olhos, porque veem"],
  ctx: { h: "Histórias com segredo",
    p: ["*Parábola* é uma história curta do dia a dia que ensina outra coisa. Jesus conta sete neste capítulo, e todas falam do reino dos céus: como ele chega, cresce, se mistura com o mal e vale mais do que tudo.",
        "A parábola serve como peneira. Quem só quer se distrair ouve uma historinha de roça. Quem quer entender chega perto e pergunta, como fizeram os discípulos."],
    f: [["Onde", "Na praia, dentro de um barco, e depois em casa"], ["Quem aparece", "A multidão, os discípulos e a gente de Nazaré"], ["Quantas parábolas", "Sete"]],
    fora: "O joio é uma erva muito parecida com o trigo enquanto é nova. Só dá para ter certeza quando a espiga aparece, e aí as raízes já estão enroscadas." },
  b: [
    [1, 9, "O semeador", "A semente é a mesma, e quem muda é a terra: a dura do caminho, a rasa das pedras, a cheia de espinhos e a boa. Só a última dá fruto."],
    [10, 23, "Por que parábolas", "Jesus explica que há gente que ouve sem querer entender. Depois traduz a história: a semente é a palavra do reino, e as terras são os corações. O que rouba o fruto é a falta de entendimento, a falta de raiz, a preocupação e o amor ao dinheiro."],
    [24, 30, "O joio no trigo", "O *joio* é uma erva ruim que parece trigo. O dono do campo não deixa arrancar antes da hora, para não perder trigo junto. A separação fica para o fim, na mão de Deus."],
    [31, 35, "Pequeno e escondido", "O reino começa pequeno como um grão de mostarda e some na massa como fermento. Ninguém repara, e ele cresce assim mesmo."],
    [36, 43, "A explicação do joio", "Em casa, Jesus explica: quem semeia o bem é ele, o campo é o mundo e a colheita é o fim. O mal tem prazo. E os justos vão brilhar como o sol."],
    [44, 52, "Tesouro, pérola e rede", "Quem descobre o reino troca tudo por ele, e com alegria. A rede puxa peixe de todo tipo, e a separação vem depois. Quem entende essas coisas fica como um dono de casa com tesouros novos e antigos para repartir."],
    [53, 58, "Profeta sem honra em casa", "Em Nazaré todos conheciam a família dele, e por isso acharam que já sabiam quem ele era. A incredulidade deles foi a causa de haver poucos milagres ali."]
  ],
  q: [
    [22, "os cuidados deste mundo, e a sedução das riquezas, sufocam a palavra", "O que os espinhos representam?", ["Preocupação e amor ao dinheiro", "Doença e tristeza", "Os fariseus"], "A palavra até nasce, mas não sobra espaço para ela crescer."],
    [30, "Deixai crescer ambos juntos até à ceifa", "Por que o joio não é arrancado logo?", ["Para não arrancar o trigo junto", "Porque o dono não se importa", "Porque joio é bom para comer"], "Deus espera por cuidado com o trigo, não por descuido com o mal."],
    [44, "vende tudo quanto tem, e compra aquele campo", "Como o homem fez essa troca?", ["Com alegria", "Com medo", "Por obrigação"], "O texto diz “pelo gozo dele”. Gozo é alegria."]
  ],
  pr: "Das quatro terras, qual parece mais com você neste mês: a dura, a rasa, a dos espinhos ou a boa? O que você pode tirar do caminho para a palavra crescer?",
  k: [
    [23, "o que foi semeado em boa terra é o que ouve e compreende a palavra", "compreende", ["anuncia", "guarda", "recebe"], "A explicação do semeador."],
    [31, "O reino dos céus é semelhante ao grão de mostarda", "mostarda", ["trigo", "cevada", "areia"], "Começa pequeno e vira abrigo para as aves."],
    [43, "Então os justos resplandecerão como o sol, no reino de seu Pai.", "sol", ["fogo", "ouro", "relâmpago"], "O fim da explicação do joio."],
    [46, "encontrando uma pérola de grande valor, foi, vendeu tudo quanto tinha, e comprou-a", "pérola", ["coroa", "herança", "vinha"], "O reino vale mais do que tudo."]
  ] },

{ c: 14, t: [27, "Tende bom ânimo, sou eu"],
  ctx: { h: "Duas mesas bem diferentes",
    p: ["Este capítulo tem dois banquetes. No palácio, Herodes faz festa com bebida, dança e exibição, e a noite termina com uma morte. No deserto, Jesus parte pão para uma multidão pobre, e todos se levantam satisfeitos.",
        "João Batista morre por ter falado a verdade. Jesus, ao saber, procura um lugar para ficar só. A multidão não deixa, e ele cuida dela assim mesmo."],
    f: [["Onde", "O palácio de Herodes, um lugar deserto e o lago"], ["Quem aparece", "Herodes, Herodias, a multidão e Pedro"], ["Quantos comeram", "Cinco mil homens, fora mulheres e crianças"]],
    fora: "A quarta vigília da noite ia das três às seis da manhã. Os romanos dividiam a noite em quatro turnos de guarda." },
  b: [
    [1, 12, "A morte de João", "João tinha dito a Herodes que era errado ficar com a mulher do irmão. Numa festa, o rei promete demais e tem vergonha de voltar atrás. Por orgulho, manda matar um homem que respeitava."],
    [13, 21, "Pão para todos", "Jesus vê a multidão e sente compaixão. Os discípulos querem mandar o povo embora. Jesus responde: deem vocês de comer. Com cinco pães e dois peixes na mão dele, todos comem e sobram doze *alcofas*, que são cestos."],
    [22, 24, "Sozinho no monte", "Jesus manda os discípulos à frente, despede o povo e sobe para orar sozinho. Enquanto isso, o barco luta contra o vento."],
    [25, 33, "Por cima do mar", "Jesus vem andando sobre a água. Pedro pede para ir até ele, e vai. Quando presta atenção no vento, começa a afundar e grita. Jesus o segura na hora. No barco, eles dizem: “És verdadeiramente o Filho de Deus”."],
    [34, 36, "Em Genesaré", "Do outro lado o povo o reconhece e traz os doentes de toda a região. Quem toca na *orla* da roupa dele, a barra, fica são."]
  ],
  q: [
    [9, "por causa do juramento, e dos que estavam com ele", "Por que Herodes mandou matar João, mesmo triste?", ["Para não passar vergonha na frente dos convidados", "Porque João tinha fugido", "Porque os romanos mandaram"], "Ele ligou mais para a opinião dos outros do que para o que era certo."],
    [16, "dai-lhes vós de comer", "O que Jesus queria que os discípulos fizessem?", ["Entregassem o pouco que tinham", "Comprassem pão na cidade", "Mandassem o povo embora"], "Eles só tinham cinco pães e dois peixes. Na mão de Jesus foi suficiente."],
    [30, "sentindo o vento forte, teve medo", "Quando Pedro começou a afundar?", ["Quando passou a olhar para o perigo", "Assim que pisou na água", "Quando Jesus foi embora"], "O vento já estava lá antes. O que mudou foi para onde ele olhava."]
  ],
  pr: "O que você tem de pouco (tempo, dinheiro, paciência) e poderia pôr na mão de Jesus esta semana, em vez de esperar ter mais?",
  k: [
    [17, "Não temos aqui senão cinco pães e dois peixes.", "peixes", ["cestos", "cachos", "denários"], "E sobraram doze alcofas cheias."],
    [27, "Tende bom ânimo, sou eu, não tenhais medo.", "medo", ["dúvida", "pressa", "tristeza"], "Jesus anda sobre o mar e fala com os discípulos."],
    [31, "Homem de pouca fé, por que duvidaste?", "duvidaste", ["fugiste", "demoraste", "dormiste"], "Jesus já segurava Pedro pela mão."],
    [33, "És verdadeiramente o Filho de Deus.", "Filho", ["Profeta", "Servo", "Santo"], "Os discípulos, dentro do barco."]
  ] }
);

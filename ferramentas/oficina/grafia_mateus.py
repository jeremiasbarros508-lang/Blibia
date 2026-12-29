# Atualiza a grafia do Evangelho de Mateus de 1911. Usa a lista revisada de João e acrescenta o que é novo em Mateus.
import json, re, sys
import grafia_joao as g
from norm import existe
MAPA = dict(g.MAPA); APOS = dict(g.APOS); COMPOSTOS = dict(g.COMPOSTOS)
def m(txt, onde=MAPA):
    for par in txt.split():
        a, b = par.split('>'); onde[a.replace("'", '’')] = b.replace('_', ' ').replace("'", '’')
m('''accende>acende accommettidos>acometidos accrescentadas>acrescentadas accrescentar>acrescentar accusado>acusado accusarem>acusarem actos>atos acção>ação adeante>adiante adornaes>adornais adulterios>adultérios adversario>adversário affligis>afligis affligiu>afligiu affrontosa>afrontosa aggravo>agravo aguias>águias ajuizaes>ajuizais ajuntae>ajuntai alliviarei>aliviarei amae>amai andaes>andais annunciado>anunciado annunciae>anunciai apezar>apesar apostolos>apóstolos apparece>aparece apparecera>aparecera appareceram>apareceram apparecerá>aparecerá appareceu>apareceu appellidado>apelidado approximaram>aproximaram aquellas>aquelas aridos>áridos arrazoaes>arrazoais associariamos>associaríamos atraz>atrás attenda>atenda attentar>atentar auctoridade>autoridade
baptismo>batismo baptista>batista bemaventurado>bem-aventurado bemditos>benditos bemdizei>bendizei blasphema>blasfema blasphemavam>blasfemavam blasphemias>blasfêmias blasphemou>blasfemou buscae>buscai cabello>cabelo cadaver>cadáver cae>cai camaras>câmaras canna>cana cançados>cansados capitaes>capitais celleiro>celeiro celleiros>celeiros christos>cristos coaes>coais colloca>coloca collocou>colocou commetta>cometa commettem>cometem commetterás>cometerás commetteu>cometeu comnosco>conosco comprehende>compreende comprehendeis>compreendeis comprehendem>compreendem comprehendereis>compreendereis comprehendes>compreendes comsigo>consigo condemnar>condenar condemnarieis>condenaríeis condemnará>condenará condemnarão>condenarão conductores>condutores consequencia>consequência considerae>considerai consummação>consumação convidae>convidai creada>criada creado>criado creancinhas>criancinhas creanças>crianças curae>curai cyreneo>cireneu côxo>coxo côxos>coxos circumdou>circundou
dae>dai dalem>dalém deixaes>deixais deixámos>deixamos demonios>demônios descanço>descanso desfalleça>desfaleça desoccupada>desocupada desperdicio>desperdício desprezaes>desprezais destroes>destróis detraz>detrás devoraes>devorais didrachmas>didracmas differençar>diferençar difficeis>difíceis difficilmente>dificilmente digaes>digais dirieis>diríeis dizimaes>dizimais domesticos>domésticos démos>demos dêem>deem dôres>dores edificaes>edificais effigie>efígie egreja>igreja egualaste>igualaste eisque>eis_que emmudecer>emudecer emmudeceu>emudeceu encolerisar>encolerizar encolerisou>encolerizou engulis>engolis ensinae>ensinai entrae>entrai entraes>entrais erraes>errais escabello>escabelo escandalo>escândalo escandalos>escândalos escutae>escutai espiritos>espíritos estrella>estrela estrellas>estrelas estructura>estrutura eunuchos>eunucos exactamente>exatamente exercitos>exércitos existissemos>existíssemos experimentaes>experimentais expulsae>expulsai expulsámos>expulsamos exultae>exultai
facil>fácil fallaes>falais fallara>falara fallára>falara fallarem>falarem falleceu>faleceu familia>família fechaes>fechais femea>fêmea ficae>ficai fructificou>frutificou fructos>frutos gallinha>galinha guardasseis>guardásseis hombros>ombros hospedámos>hospedamos hymno>hino hypocrisia>hipocrisia hypocrita>hipócrita hypocritas>hipócritas illudido>iludido immediatamente>imediatamente immundicia>imundícia immundo>imundo immundos>imundos impossivel>impossível impozesse>impusesse incredula>incrédula infructifera>infrutífera innocente>inocente innocentes>inocentes inscripção>inscrição instruida>instruída instruido>instruído instruidos>instruídos intelligentes>inteligentes inutil>inútil
jejuaes>jejuais juizes>juízes labios>lábios lembraes>lembrais limpaes>limpais lirios>lírios lunatico>lunático lunaticos>lunáticos magestade>majestade maritima>marítima misericordia>misericórdia molestias>moléstias muitissima>muitíssima mysterios>mistérios natalicio>natalício necessitaes>necessitais nú>nu obraes>obrais observae>observai occasião>ocasião occidente>ocidente occultamente>ocultamente occultas>ocultas occultaste>ocultaste offende>ofende offerece>oferece offensas>ofensas offerta>oferta offertaram>ofertaram offertas>ofertas olhae>olhai omittir>omitir omittirá>omitirá operario>operário opportunidade>oportunidade opprimidos>oprimidos oppunha>opunha orae>orai ordenára>ordenara outrosim>outrossim
paiz>país panno>pano paralytico>paralítico paralyticos>paralíticos passára>passara pateo>pátio peccar>pecar peccará>pecará pedregaes>pedregais peiores>piores pellos>pelos pensaes>pensais phantasma>fantasma phariseo>fariseu phylacterias>filactérias pinaculo>pináculo pizem>pisem podémos>podemos possivel>possível possuaes>possuais possuia>possuía possuido>possuído possuiram>possuíram practicae>praticai preparae>preparai presumaes>presumais primogenito>primogênito procedaes>procedais procedencia>procedência procurae>procurai prodigios>prodígios projectando>projetando prometteu>prometeu prophecia>profecia prophetiza>profetiza prophetizaram>profetizaram prophetizámos>profetizamos propoz>propôs proselyto>prosélito provincia>província prégado>pregado prégae>pregai prégando>pregando prégar>pregar purificae>purificai permitte>permite
queiraes>queirais quizeram>quiseram quizeramos>quiséramos quizesse>quisesse realisou>realizou receiaram>recearam receiou>receou recommendava>recomendava relampago>relâmpago repousae>repousai reprehendeu>repreendeu reprehendia>repreendia reprehendiam>repreendiam reprehende>repreende reprehender>repreender resistaes>resistais resurgirão>ressurgirão resuscitados>ressuscitados resuscitae>ressuscitai resuscitará>ressuscitará rogae>rogai
sabbados>sábados sabios>sábios sacco>saco sacrificio>sacrifício sahiam>saíam saiaes>saiais saidas>saídas saistes>saístes sancta>santa sanctas>santas sanctificado>santificado sanctos>santos saude>saúde saudo>saúdo saudae>saudai seccou>secou seducção>sedução sellando>selando setimo>sétimo similhante>semelhante similhantes>semelhantes assimilhar>assemelhar assimilharei>assemelharei simplices>símplices soccorre>socorre soffre>sofre soffrem>sofrem soffrerei>sofrerei soffrereis>sofrereis soffri>sofri solicitos>solícitos soubesseis>soubésseis succedido>sucedido suffocam>sufocam suffocaram>sufocaram suffocava>sufocava supplicaste>suplicaste supportámos>suportamos surprehenderiam>surpreenderiam synhedrio>sinédrio synhedrios>sinédrios státer>estáter
territorio>território testificaes>testificais thesouros>tesouros throno>trono thronos>tronos tivesseis>tivésseis trahe>trai trahido>traído trahindo>traindo trahira>traíra trahiu>traiu tribus>tribos triumphar>triunfar tunicas>túnicas undecima>undécima vallado>valado varios>vários velae>velai vestibulo>vestíbulo viboras>víboras vigiae>vigiai vigilia>vigília violencia>violência viuvas>viúvas ámanhã>amanhã
acautelae>acautelai alegrae>alegrai apartae>apartai assentae>assentai atae>atai hospedae>hospedai mostrae>mostrai participae>participai retirae>retirai comprae>comprai amarrae>amarrai cantámos>cantamos tocámos>tocamos
adultera>adúltera alfandega>alfândega angulo>ângulo angustia>angústia arvore>árvore arvores>árvores carcere>cárcere contrario>contrário covado>côvado credito>crédito dadivas>dádivas diluvio>dilúvio dividas>dívidas divida>dívida divorcio>divórcio gravida>grávida gravidas>grávidas insipido>insípido intima>íntima lampadas>lâmpadas malicia>malícia medico>médico memoria>memória noticia>notícia perola>pérola perolas>pérolas potencias>potências seculo>século silencio>silêncio trafico>tráfico varias>várias
aminadab>aminadabe naason>naassom salmon>salmom rachab>raabe ruth>rute obed>obede josaphat>josafá joathão>joatão achaz>acaz amon>amom jechonias>jeconias babylonia>babilônia salathiel>salatiel abiud>abiúde eliakim>eliaquim sadoc>sadoque achim>aquim eliud>eliúde matthan>matã emmanuel>emanuel egypto>egito judah>judá archelau>arquelau satanaz>satanás zabulon>zabulom naphtali>naftali thiago>tiago syria>síria decapolis>decápolis mammon>mamom mattheus>mateus bartholomeo>bartolomeu alpheo>alfeu lebbeo>lebeu thaddeo>tadeu gomorrah>gomorra beelzebú>belzebu corazin>corazim sidon>sidom tyro>tiro genezareth>genesaré cesarea>cesareia philippo>filipo bethphage>betfagé zacharias>zacarias gethsemane>getsêmani poncio>pôncio poderam>puderam podeste>pudeste baptizará>batizará derogar>derrogar concertando>consertando assimilheis>assemelheis azas>asas grangeou>granjeou grangeei>granjeei cananea>cananeia galileo>galileu sadduceos>saduceus rama>ramá rachel>raquel sabachthani>sabactâni''')
m('''d'abel>d'Abel d'abrahão>d'Abraão d'ahi>daí d'alabastro>d'alabastro d'alem>dalém d'além>dalém d'anjos>d'anjos d'aquellas>daquelas d'aquelles>daqueles d'arvores>d'árvores d'ella>dela d'espinhos>d'espinhos d'esses>desses d'estes>destes d'hoje>d'hoje d'isaac>d'Isaac d'isaias>d'Isaías d'ossos>d'ossos d'uma>duma d'ámanhã>d'amanhã n'alguma>nalguma n'aquelles>naqueles n'esta>nesta''', APOS)
COMPOSTOS.update({a.replace("'", '’'): b.replace("'", '’') for a, b in (p.split('>') for p in '''eis-que>eis_que fel-o>fê-lo matemol-o>matemo-lo participae-m'o>participai-mo trazei-m'o>trazei-mo trazei-m'os>trazei-mos derramou-lh'o>derramou-lho fazei-lh'o>fazei-lho pozeram-lh'a>puseram-lha'''.split())})
COMPOSTOS = {a: b.replace('_', ' ') for a, b in COMPOSTOS.items()}
PORQUE = set('6:28 7:3 8:26 9:4 9:11 9:14 13:10 13:27 14:31 15:2 15:3 16:8 17:10 17:19 19:7 19:17 20:6 21:25 22:18 26:8 26:10 27:46'.split())
CORRECOES = {
 '3:9': ('de vós mesuros', 'de vós mesmos', 'de vós mesmos', 'letras trocadas'),
 '6:3': ('Mas, quanto tu', 'Mas, quando tu', 'Mas, quando tu', 'letra trocada'),
 '10:19': ('quando vos entregaram', 'quando vos entregarem', 'quando vos entregarem', 'letra trocada'),
 '15:28': ('disse-lhe: O mulher', 'disse-lhe: Ó mulher', 'disse-lhe: Ó mulher', 'faltava o acento'),
 '26:66': ('disseram: E réu', 'disseram: É réu', 'disseram: É réu', 'faltava o acento'),
}
FUT = {'ha': 'á', 'hei': 'ei', 'hão': 'ão', 'heis': 'eis', 'has': 'ás', 'hemos': 'emos'}
def simples(w):
    l = w.lower()
    if '’' in w:
        if l not in APOS: raise SystemExit('apóstrofo sem regra: ' + w)
        r = APOS[l]
        return r[0].upper() + r[1:] if w[0].isupper() else r
    return g.caixa(w, MAPA[l]) if l in MAPA else w
def palavra(w):
    l = w.lower()
    if l in COMPOSTOS: return g.caixa(w, COMPOSTOS[l])
    if '-' in w:
        fim = ''
        x = re.fullmatch(r'(.+)-(ha|hei|hão|heis|has|hemos)', w)
        if x: w, fim = x[1], '-' + FUT[x[2]]
        x = re.fullmatch(r'(.+?)([aeio])l-(os?|as?)', w)
        if x: # comprar + o = comprá-lo
            inf = simples(x[1] + x[2] + 'r')[:-1]
            return inf[:-1] + {'a': 'á', 'e': 'ê', 'i': 'í' if inf[-2] in 'aeou' else 'i', 'o': 'ô'}[inf[-1]] + '-l' + x[3] + fim
        return '-'.join(simples(p) for p in w.split('-')) + fim
    return simples(w)
def atualiza(ref, t):
    if ref in CORRECOES:
        a, b, _, _ = CORRECOES[ref]; assert t.count(a) == 1, (ref, t.count(a)); t = t.replace(a, b)
    if ref in ('7:15', '13:32'): t = t.replace('que veem', 'que vêm') # do verbo vir
    if ref == '27:46': t = t.replace(', lama ', ', lamá ')
    s = g.RX.sub(lambda k: palavra(k.group(0)), t)
    if ref in PORQUE: # "por que" separado quando faz a pergunta
        ini = s.rfind('orque ', 0, s.rfind('?')); s = s[:ini - 1] + ('Por que ' if s[ini - 1] == 'P' else 'por que ') + s[ini + 6:]
    return s
if __name__ == '__main__':
    J = json.load(open('/home/claude/fontes/mateus1911.json')); N = {k: atualiza(k, v) for k, v in J.items()}
    json.dump(N, open('/home/claude/oficina/mateus_hoje.json', 'w'), ensure_ascii=False, indent=0)
    faltam = {}
    for k, v in N.items():
        for w in g.RX.findall(v):
            for p in w.split('-'):
                p2 = p.split('’')[-1]
                if not existe(p2): faltam.setdefault(p2, k)
    print('SEM DICIONÁRIO:', ' '.join(f'{a}@{b}' for a, b in sorted(faltam.items())))
    comp = sorted({(w, palavra(w)) for v in J.values() for w in g.RX.findall(v) if ('-' in w or '’' in w) and palavra(w).lower() != w.lower()})
    print('HÍFEN:', ' ; '.join(f'{a}>{b}' for a, b in comp))
    for k in sorted(PORQUE, key=lambda r: tuple(map(int, r.split(':')))): i = N[k].find('or que '); print(k, N[k][max(0, i - 25):i + 40])

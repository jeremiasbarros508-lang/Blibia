# Atualiza a grafia do Evangelho de João de 1911. Só entra o que está nesta lista, revisada à mão.
import json, re
from norm import existe
MAPA = {}
def m(txt):
    for par in txt.split():
        a, b = par.split('>'); MAPA[a] = b.replace('_', ' ')
m('''abrahão>abraão acceita>aceita acceitaes>aceitais acceitareis>aceitareis acceitou>aceitou accusa>acusa accusadores>acusadores accusados>acusados accusar>acusar accusação>acusação
achámos>achamos acto>ato adoraes>adorais adulterio>adultério afflicção>aflição agua>água aguas>águas ahi>aí alguem>alguém aloes>aloés amaes>amais amarieis>amaríeis amasseis>amásseis amen>amém andae>andai
anno>ano annos>anos annullada>anulada annunciar>anunciar annunciaram>anunciaram annunciará>anunciará annunciou>anunciou annás>anás apedrejaes>apedrejais apparencia>aparência approxima>aproxima aproveitaes>aproveitais
aquella>aquela aquelle>aquele aquelles>aqueles aquillo>aquilo arimathea>arimateia arrateis>arráteis arratel>arrátel atemorisado>atemorizado attrahirei>atrairei audiencia>audiência animo>ânimo afim>a_fim
baptiza>batiza baptizado>batizado baptizados>batizados baptizando>batizando baptizar>batizar baptizas>batizas baptizava>batizava baptizo>batizo barrabbás>barrabás bemaventurados>bem-aventurados bemdito>bendito
bethania>betânia bethesda>betesda bethlehem>belém bethsaida>betsaida blasphemas>blasfemas blasphemia>blasfêmia bocca>boca brazas>brasas buscaes>buscais
cabellos>cabelos caiphás>caifás cairam>caíram calix>cálice cantaro>cântaro cançado>cansado capernaum>cafarnaum cedron>cedrom celestiaes>celestiais cephas>cefas cesar>césar chamaes>chamais christo>cristo cincoenta>cinquenta
circumcidaes>circuncidais circumcisão>circuncisão cleophas>cleofas cohorte>coorte commette>comete communicam>comunicam comprehendam>compreendam comprehenderam>compreenderam comprehendeu>compreendeu
comtigo>contigo comtudo>contudo comvosco>convosco condemna>condena condemnado>condenado condemnasse>condenasse condemnação>condenação condemno>condeno condemnou>condenou condiscipulos>condiscípulos
conhecerieis>conheceríeis conhecesseis>conhecêsseis conheçaes>conheçais consciencia>consciência consideraes>considerais constitui>constituí consummado>consumado convem>convém cordeis>cordéis corôa>coroa covados>côvados
creados>criados creança>criança creiaes>creiais crerieis>creríeis cresseis>crêsseis crêde>crede crêdes>credes crêem>creem crêmos>cremos crêr>crer crêram>creram crêres>creres crêstes>crestes cuidaes>cuidais curára>curara
david>davi decima>décima deixae>deixai demonio>demônio derribae>derribai descendencia>descendência deshonraes>desonrais didymo>dídimo discipulo>discípulo discipulos>discípulos désse>desse déste>deste
edade>idade egual>igual egualmente>igualmente ella>ela ellas>elas elle>ele elles>eles emquanto>enquanto endireitae>endireitai enon>enom entregariamos>entregaríamos ephraim>efraim escripta>escrita escripto>escrito escriptos>escritos
escriptura>escritura escripturas>escrituras escutaes>escutais esperaes>esperais espirito>espírito estadios>estádios estae>estai estaes>estais estejaes>estejais examinae>examinai exultarieis>exultaríeis
falla>fala fallado>falado fallando>falando fallar>falar fallarei>falarei fallará>falará fallas>falas fallasse>falasse fallava>falava fallecera>falecera fallei>falei fallo>falo fallou>falou farieis>faríeis faxas>faixas façaes>façais
fosseis>fôsseis fructo>fruto fóra>fora fôr>for fôra>fora gabbatha>gabatá galilea>galileia galileos>galileus galiléa>galileia gallo>galo gloria>glória golgotha>gólgota guardae>guardai
ha>há has>hás hebreo>hebreu herva>erva hontem>ontem hosanna>hosana hyssope>hissope incredulo>incrédulo indagaes>indagais isaias>isaías jacob>jacó jantae>jantai jerusalem>jerusalém judea>judeia judéa>judeia judeo>judeu judeos>judeus
juizo>juízo julgae>julgai julgaes>julgais lançae>lançai lazaro>lázaro lençoes>lençóis lettras>letras levae>levai levantae>levantai licito>lícito lithostrótos>litóstrotos magdalena>madalena manná>maná maravilhaes>maravilhais martha>marta
mercenario>mercenário metta>meta mette>mete metter>meter mezes>meses moysés>moisés myrrha>mirra nathanael>natanael nazareth>nazaré necessario>necessário ninguem>ninguém numero>número occulto>oculto orphãos>órfãos
pae>pai paes>pais parabola>parábola parabolas>parábolas paschoa>páscoa patria>pátria peccado>pecado peccador>pecador peccadores>pecadores peccados>pecados peccou>pecou peior>pior permittisse>permitisse permittiu>permitiu
phariseos>fariseus philippe>filipe pozeram>puseram pozeste>puseste pozestes>pusestes principaes>principais principe>príncipe principes>príncipes principio>princípio procuraes>procurais prompto>pronto propheta>profeta prophetas>profetas
prophetizou>profetizou proposito>propósito propria>própria proprias>próprias proprio>próprio proxima>próxima proximo>próximo prégação>pregação purpura>púrpura quaes>quais quasi>quase queriamos>queríamos quiz>quis quizer>quiser quizerdes>quiserdes quizestes>quisestes
rabbi>rabi rabboni>raboni recta>reta regulo>régulo logar>lugar logares>lugares abundancia>abundância resicados>ressicados resurreição>ressurreição resuscita>ressuscita resuscitado>ressuscitado resuscitar>ressuscitar resuscitara>ressuscitara resuscitarei>ressuscitarei resuscitasse>ressuscitasse resuscite>ressuscite resuscitou>ressuscitou
sabbado>sábado sae>sai sahi>saí saibaes>saibais saido>saído saira>saíra sairam>saíram saiste>saíste sanctificados>santificados sanctifico>santifico sanctificou>santificou sanctifica>santifica sancto>santo seccará>secará seculos>séculos sejaes>sejais sellou>selou
sepulchro>sepulcro sepulchros>sepulcros signaes>sinais signal>sinal similhantemente>semelhantemente somno>sono succeda>suceda summo>sumo supportar>suportar synagoga>sinagoga synagogas>sinagogas sêde>sede sómente>somente
tabernaculos>tabernáculos taes>tais tambem>também teem>têm temaes>temais tenhaes>tenhais terieis>teríeis thesouro>tesouro thomé>tomé tiberiades>tiberíades tirae>tirai titulo>título trabalhae>trabalhai traz>traz trahia>traía trahir>trair trahisse>traísse tres>três tunica>túnica
ultimo>último ultimos>últimos unico>único unigenito>unigênito vae>vai vaes>vais veiu>veio visinhos>vizinhos visseis>vísseis vêde>vede vêdes>vedes vêem>veem vêr>ver zebedeo>zebedeu ácerca>acerca áquelle>àquele áquelles>àqueles á>à ás>às
lembrae>lembrai indignaes>indignais desligae>desligai crucificae>crucificai perguntae>perguntai tomae>tomai occultou>ocultou approximando>aproximando approximou>aproximou poz>pôs dizel>dizê''')
APOS = {a.replace("'", '’'): b.replace("'", '’') for a, b in (p.split('>') for p in '''d'agua>d'água d'ali>dali d'alto>d'alto d'antes>dantes d'aquella>daquela d'aquelle>daquele d'aqui>daqui d'ellas>delas d'elle>dele d'elles>deles d'entre>dentre d'essa>dessa d'esse>desse
d'esta>desta d'estas>destas d'este>deste d'israel>d'Israel d'isto>disto d'onde>donde d'um>dum lh'a>lha lh'o>lho m'a>m'a m'as>m'as m'o>m'o m'os>m'os n'aquella>naquela n'aquelle>naquele n'ella>nela n'ellas>nelas n'elle>nele n'elles>neles n'este>neste n'estes>nestes n'isto>nisto
n'um>num n'uma>numa t'o>t'o n'o>no n'a>na n'os>nos n'as>nas lh'os>lhos'''.split())}
COMPOSTOS = {'eil-o':'ei-lo','vol-o':'vo-lo','vol-a':'vo-la','nol-o':'no-lo','dize-nol-o':'dize-no-lo','enviar-vol-o-hei':'enviar-vo-lo-ei','guardal-a-ha':'guardá-la-á','perdel-a-ha':'perdê-la-á','salvar-se-ha':'salvar-se-á','buscar-me-heis':'buscar-me-eis',
 'ver-me-heis':'ver-me-eis','expulsar-vos-hão':'expulsar-vos-ão','tirar-nos-hão':'tirar-nos-ão','fal-o':'fá-lo','pôl-o':'pô-lo','trahil-o':'traí-lo','eis-aqui':'eis aqui','porque-vos':'porque vos','dés-te':'deste','disseram-t’o':'disseram-to'}
def caixa(orig, novo):
    if orig.isupper() and len(orig) > 1: return novo.upper()
    if orig[:1].isupper(): return novo[:1].upper() + novo[1:]
    return novo
def simples(w):
    l = w.lower()
    if '’' in w:
        if l not in APOS: raise SystemExit('apóstrofo sem regra: ' + w)
        r = APOS[l]
        if l == "d’israel": r = "d’Israel"
        return caixa(w, r)
    return caixa(w, MAPA[l]) if l in MAPA else w
def palavra(w):
    l = w.lower()
    if l in COMPOSTOS: return caixa(w, COMPOSTOS[l])
    if '-' in w:
        x = re.fullmatch(r"(.+?)([aei])l-(os?|as?)", w)
        if x: return simples_base(x.group(1) + x.group(2)) + '-l' + x.group(3)
        return '-'.join(simples(p) for p in w.split('-'))
    return simples(w)
def simples_base(b): return b[:-1] + {'a':'á','e':'ê','i':'i'}[b[-1]]
PORQUE = {'1:25','7:19','7:45','8:43','8:46','10:20','12:5','13:37','18:23','20:13','20:15'}
# Deslizes de digitação do arquivo de origem (o original continua guardado como está)
CORRECOES = {
 '2:22': ('isto e crêram; na', 'isto; e crêram na', 'isto; e creram na', 'ponto e vírgula fora do lugar'),
 '3:5': ('reino de Deus,', 'reino de Deus.', 'reino de Deus.', 'vírgula no lugar do ponto final'),
 '5:3': ('N’este jazia', 'N’estes jazia', 'Nestes jazia', 'faltava o “s”: são os cinco alpendres'),
 '6:27': ('Trabalhao', 'Trabalhae', 'Trabalhai', 'letra trocada'),
 '6:47': ('a vida eterna,', 'a vida eterna.', 'a vida eterna.', 'vírgula no lugar do ponto final'),
 '8:18': ('de num testifica', 'de mim testifica', 'de mim testifica', 'letras trocadas'),
 '8:42': ('Jesus; Se', 'Jesus: Se', 'Jesus: Se', 'ponto e vírgula no lugar de dois pontos'),
 '11:17': ('na sepultura', 'na sepultura.', 'na sepultura.', 'faltava o ponto final'),
 '12:12': ('ia de Jerusalem', 'vinha a Jerusalem', 'vinha a Jerusalém', 'a ARC publicada em Portugal traz “vinha a”'),
 '13:1': ('d’este mando', 'd’este mundo', 'deste mundo', 'letra trocada'),
 '16:17': ('e; porquanto', 'e: porquanto', 'e: porquanto', 'ponto e vírgula no lugar de dois pontos'),
 '20:19': ('de aquelle dia', 'd’aquelle dia', 'daquele dia', 'faltava juntar, como no resto do livro'),
 '21:16': ('segunda vez.', 'segunda vez:', 'segunda vez:', 'ponto no lugar de dois pontos'),
 '21:20': ('trahir.', 'trahir?', 'trair?', 'faltava a interrogação'),
}
RX = re.compile(r"[A-Za-zÀ-ÿ]+(?:[’'-][A-Za-zÀ-ÿ]+)*")
def atualiza(ref, t):
    if ref in CORRECOES:
        a, b, _, _ = CORRECOES[ref]; assert t.count(a) == 1, ref; t = t.replace(a, b)
    if ref in ('6:66', '20:14'): t = t.replace('para traz', 'para trás')
    if ref == '1:21': t = t.replace('Então que?', 'Então quê?')
    s = RX.sub(lambda k: palavra(k.group(0)), t)
    if ref in PORQUE:
        # "por que" separado quando abre a pergunta
        ini = max(s.rfind(p, 0, s.rfind('?')) for p in ('orque ',))
        s2 = s[:ini-1] + ('Por que ' if s[ini-1] == 'P' else 'por que ') + s[ini+6:]
        s = s2
    return s
if __name__ == '__main__':
    J = json.load(open('/home/claude/fontes/joao1911.json'))
    N = {k: atualiza(k, v) for k, v in J.items()}
    json.dump(N, open('joao_hoje.json', 'w'), ensure_ascii=False, indent=0)
    pares = {}
    for k, v in J.items():
        for w in RX.findall(v):
            n = palavra(w)
            if n.lower() != w.lower(): pares.setdefault((w.lower(), n.lower()), k)
    usados = {a for a, _ in pares}
    faltam = {}
    for k, v in N.items():
        for w in RX.findall(v):
            for p in w.split('-'):
                p2 = p.split('’')[-1]
                if not existe(p2): faltam.setdefault(p2.lower(), k)
    print('trocas de grafia', len(pares)); 
    print('SEM DICIONÁRIO:', ' '.join(f'{a}@{b}' for a, b in sorted(faltam.items())))
    print('HÍFEN/APÓSTROFO:', ' ; '.join(f'{a}>{b}' for (a, b) in sorted(pares) if '-' in a or '’' in a))
    print('regras não usadas:', [a for a in MAPA if a not in usados and not any(a in x.split('-') for x in usados)])
    for k in sorted(PORQUE, key=lambda r: tuple(map(int, r.split(':')))): print(k, N[k][-70:])
    for k in ['1:3','6:27','10:29','15:16','17:4','19:39','5:3','20:22']: print(k, N[k])

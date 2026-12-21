const P=[1000,2000,3000,5000,7500,10000,15000,25000,40000,60000,100000,150000,250000,400000,650000,1000000,2000000,3500000,6000000,10000000];
const F1=[
["Qual é a capital de Angola?",["Benguela","Luanda","Huambo","Lubango"],1,"Luanda é a capital e a maior cidade do país."],
["Qual é a língua oficial de Angola?",["Umbundu","Português","Kimbundu","Francês"],1,"O português é a língua oficial; o umbundu e o kimbundu são línguas nacionais."],
["Que oceano banha a costa de Angola?",["Índico","Pacífico","Atlântico","Ártico"],2,"A costa angolana fica no Atlântico, a oeste."],
["Qual é a moeda de Angola?",["Metical","Kwanza","Escudo","Rand"],1,"O kwanza deve o nome ao rio Kwanza."],
["Qual destes países faz fronteira com Angola a sul?",["Moçambique","África do Sul","Zimbabué","Namíbia"],3,"A Namíbia fica a sul de Angola."],
["Como se chama a seleção nacional de futebol de Angola?",["Leões Indomáveis","Palancas Negras","Super Águias","Elefantes"],1,"O nome vem da palanca negra gigante, símbolo nacional."],
["Em que ano Angola alcançou a independência?",["1961","1975","1980","2002"],1,"A independência foi proclamada a 11 de novembro de 1975."],
["Qual é o acompanhamento típico angolano feito de farinha de mandioca ou de milho?",["Cachupa","Matapa","Funge","Jollof"],2,"O funge acompanha muamba, calulu e muitos outros pratos."],
["Quais são as duas cores principais da bandeira de Angola?",["Verde e amarelo","Vermelho e preto","Azul e branco","Vermelho e verde"],1,"A bandeira tem uma faixa vermelha, outra preta e um emblema amarelo."]
];
const F2=[
["Quem foi o primeiro Presidente de Angola?",["José Eduardo dos Santos","Agostinho Neto","Jonas Savimbi","Holden Roberto"],1,"Agostinho Neto era também poeta."],
["Que província está separada do resto de Angola por um corredor da RD Congo?",["Zaire","Uíge","Cabinda","Malanje"],2,"Cabinda é um enclave, a norte."],
["Em que província ficam as Quedas de Kalandula?",["Huíla","Malanje","Bié","Cuando Cubango"],1,"Ficam no rio Lucala, em Malanje."],
["Qual é o maior rio que corre inteiramente em território angolano?",["Cunene","Kwanza","Zaire","Cubango"],1,"O Kwanza nasce no planalto central e desagua no Atlântico."],
["Quem escreveu o romance “Mayombe”?",["Ondjaki","Pepetela","José Eduardo Agualusa","Luandino Vieira"],1,"Pepetela é o pseudónimo literário de Artur Pestana."],
["Que cidade angolana se chamava Nova Lisboa no tempo colonial?",["Lubango","Huambo","Malanje","Saurimo"],1,"O Huambo foi fundado como Nova Lisboa."],
["Qual é o género musical nascido nos musseques de Luanda, antepassado da kizomba?",["Semba","Kuduro","Funaná","Coladeira"],0,"O semba é a raiz de vários géneros angolanos."],
["Com quantos países faz Angola fronteira?",["3","4","5","6"],1,"Namíbia, Zâmbia, RD Congo e República do Congo (em Cabinda)."]
];
const F3=[
["Quem compôs a música do hino nacional “Angola Avante”?",["Bonga","Rui Mingas","Paulo Flores","David Zé"],1,"A letra é de Manuel Rui Monteiro."],
["Quem fundou o grupo N’gola Ritmos, ligado ao nacionalismo angolano?",["Liceu Vieira Dias","Carlos Burity","Waldemar Bastos","Teta Lando"],0,"O grupo nasceu nos anos 1940, na Luanda colonial."],
["Que cidade angolana foi inscrita na lista do Património Mundial da UNESCO em 2017?",["Benguela","Mbanza Kongo","Massangano","Caconda"],1,"Mbanza Kongo foi a capital do antigo Reino do Kongo."],
["Qual é o ponto mais alto de Angola?",["Morro do Môco","Serra da Leba","Pungo Andongo","Fenda da Tundavala"],0,"O Morro do Môco tem cerca de 2.620 metros e fica no Huambo."],
["Em que ano foram assinados os Acordos de Bicesse?",["1988","1991","1994","2002"],1,"Foram assinados em Portugal, a 31 de maio de 1991."],
["Que acontecimento em Portugal, em 1974, acelerou a descolonização de Angola?",["A Revolução dos Cravos","A entrada na CEE","A queda da monarquia","O Ultimato Britânico"],0,"O 25 de Abril de 1974 derrubou o Estado Novo."],
["Quem escreveu o livro “Os da Minha Rua”?",["Pepetela","Ondjaki","Manuel Rui","Luandino Vieira"],1,"Ondjaki publicou-o em 2007."],
["Que cidade angolana se chamava Henrique de Carvalho no tempo colonial?",["Luena","Menongue","Saurimo","Dundo"],2,"Saurimo é a capital da Lunda Sul."],
["Qual é o género musical e de dança angolano criado nos anos 1980 e associado a Tony Amado?",["Kuduro","Rebita","Semba","Kazukuta"],0,"O kuduro nasceu em Luanda e cresceu nos musseques."]
];
const TH={
"História":[
["Que acordo, assinado em janeiro de 1975, fixou a data da independência de Angola?",["Acordo do Alvor","Acordos de Bicesse","Protocolo de Lusaka","Acordo de Nova Iorque"],0,"O Acordo do Alvor foi assinado por Portugal, MPLA, FNLA e UNITA."],
["Que batalha de 1987–1988, no sul de Angola, foi decisiva para o fim da guerra regional?",["Quifangondo","Cuito Cuanavale","Mavinga","Catengue"],1,"Cuito Cuanavale levou às negociações dos Acordos de Nova Iorque."],
["Em que ano foi fundada Luanda por Paulo Dias de Novais?",["1482","1576","1648","1836"],1,"Foi fundada como São Paulo da Assunção de Loanda."]],
"Música":[
["Que cantor lançou, em 1972, o álbum “Angola 72”?",["Ruy Mingas","Bonga","Waldemar Bastos","Paulo Flores"],1,"“Angola 72” é um disco histórico do semba de protesto."],
["Como se chama o instrumento de raspar, de bambu, típico do semba?",["Marimba","Dikanza","Ngoma","Kissange"],1,"A dikanza é um reco-reco de bambu."],
["Kizomba significa “festa” em que língua angolana?",["Umbundu","Kimbundu","Kikongo","Cokwe"],1,"Em kimbundu, kizomba quer dizer festa."]],
"Geografia":[
["Como se chama a fenda espetacular junto ao Lubango, na Serra da Chela?",["Tundavala","Leba","Môco","Humpata"],0,"A Tundavala tem mais de mil metros de desnível."],
["Em que província fica o Parque Nacional do Iona, o maior do país?",["Cunene","Namibe","Huíla","Benguela"],1,"O Iona fica no deserto do Namibe."],
["Qual é a capital da província da Lunda Norte?",["Saurimo","Dundo","Luena","Malanje"],1,"O Dundo fica numa região de diamantes."]],
"Literatura":[
["Quem escreveu “O Vendedor de Passados”?",["Ondjaki","José Eduardo Agualusa","Pepetela","Luandino Vieira"],1,"É um romance de Agualusa publicado em 2004."],
["Quem escreveu “A Vida Verdadeira de Domingos Xavier”?",["Luandino Vieira","Ondjaki","Manuel Rui","Mia Couto"],0,"Luandino Vieira escreveu-o quando estava preso."],
["Quem é o autor do livro de poemas “Sagrada Esperança”?",["Viriato da Cruz","Agostinho Neto","António Jacinto","Pepetela"],1,"Agostinho Neto publicou-o em 1974."]],
"Desporto":[
["Em que ano Angola participou pela primeira vez num Campeonato do Mundo de futebol?",["1998","2002","2006","2010"],2,"Angola esteve no Mundial de 2006, na Alemanha."],
["Em que ano Angola organizou a Taça das Nações Africanas?",["2006","2008","2010","2012"],2,"A CAN de 2010 teve jogos em Luanda, Benguela, Cabinda e Lubango."],
["Em que estádio de Luanda se realizou o jogo de abertura da CAN 2010?",["Estádio 11 de Novembro","Estádio da Cidadela","Estádio dos Coqueiros","Estádio de Ombaka"],0,"O jogo de abertura foi Angola 4–4 Mali."]]
};
const rnd=a=>[...a].sort(()=>Math.random()-.5);
const mk=q=>{const r=rnd(q[1].map((t,j)=>[t,j==q[2]]));return [q[0],r.map(x=>x[0]),r.findIndex(x=>x[1]),q[3]]};
const draw=(a,n)=>rnd(a).slice(0,n).map(mk);
function phase(i){return (i<4?"Fase 1 · Iniciante":i<8?"Fase 2 · Aprendiz":i<12?"Fase 3 · Conhecedor":i<16?"Fase 4 · Especialista":i<19?"Fase 5 · Mestre":"Fase final · "+S.th)+" · pergunta "+(i+1)+" de 20"}
const THEMES=["História","Geografia","Literatura","Música","Cálculo"];
const pk=a=>a[Math.floor(Math.random()*a.length)],cp=t=>t[0].toUpperCase()+t.slice(1),uq=a=>[...new Set(a)];
const hs=t=>{let h=5381;for(let k=0;k<t.length;k++)h=((h*33)^t.charCodeAt(k))>>>0;return h.toString(36)};
const pn=(a,n,x)=>rnd(a.filter(v=>!x.includes(v))).slice(0,n);
const qb=(q,c,w,e,id)=>{const o=rnd([c,...w]);return[q,o,o.indexOf(c),e,id]};
const EV=[["foi fundada a cidade de Luanda",1576],["foi fundada Benguela, com o nome de São Filipe de Benguela",1617],["Njinga tornou-se rainha do Ndongo",1624],["os holandeses conquistaram Luanda",1641],["Salvador de Sá reconquistou Luanda aos holandeses",1648],["morreu a rainha Njinga",1663],["foi travada a batalha de Ambuíla, que abalou o Reino do Kongo",1665],["Kimpa Vita (Dona Beatriz) foi condenada à morte",1706],["a escravatura foi abolida nas colónias portuguesas",1869],["foi fundado o MPLA",1956],["começou a luta armada de libertação",1961],["foi criada a FNLA",1962],["foi fundada a UNITA",1966],["a Revolução dos Cravos derrubou o Estado Novo em Portugal",1974],["foi assinado o Acordo do Alvor",1975],["Angola proclamou a independência",1975],["Angola foi admitida na ONU",1976],["foi introduzido o kwanza como moeda",1977],["morreu Agostinho Neto",1979],["Pepetela publicou “Mayombe”",1980],["Pepetela publicou “Yaka”",1984],["começou a batalha do Cuito Cuanavale",1987],["foram assinados os Acordos de Nova Iorque",1988],["Angola venceu o seu primeiro Afrobasket",1989],["foram assinados os Acordos de Bicesse",1991],["realizaram-se as primeiras eleições multipartidárias",1992],["foi assinado o Protocolo de Lusaka",1994],["foi fundada a CPLP",1996],["terminou a guerra civil",2002],["Angola jogou pela primeira vez um Campeonato do Mundo de futebol",2006],["Angola aderiu à OPEP",2007],["Ondjaki publicou “Os da Minha Rua”",2007],["Angola organizou a Taça das Nações Africanas",2010],["foi aprovada a atual Constituição",2010],["Mbanza Kongo foi inscrita na lista do Património Mundial da UNESCO",2017],["José Eduardo dos Santos assumiu a Presidência",1979],["ocorreu o 27 de Maio",1977],["morreu Jonas Savimbi",2002],["se realizaram as segundas eleições legislativas do pós-guerra",2008],["foi realizado o primeiro Censo Geral da População após a independência",2014],["João Lourenço tomou posse como Presidente",2017],["foi criada a Sonangol",1976],["foi criada a Endiama",1981],["foi criado o Fundo Soberano de Angola",2012],["terminou a missão da ONU conhecida como MONUA",1999],["começou o campeonato nacional de futebol, o Girabola",1979]];
const BP=[["Agostinho Neto",1922,"p"],["José Eduardo dos Santos",1942,"p"],["Jonas Savimbi",1934,"p"],["Holden Roberto",1923,"p"],["Lúcio Lara",1929,"p"],["Mário Pinto de Andrade",1928,"p"],["a rainha Njinga",1583,"p"],["Pepetela",1941,"l"],["Luandino Vieira",1935,"l"],["José Eduardo Agualusa",1960,"l"],["Ondjaki",1977,"l"],["Viriato da Cruz",1928,"l"],["António Jacinto",1924,"l"],["Bonga",1942,"m"],["Rui Mingas",1939,"m"],["Paulo Flores",1972,"m"],["Liceu Vieira Dias",1919,"m"],["David Zé",1953,"m"],["Waldemar Bastos",1954,"m"],["Anselmo Ralph",1981,"m"]];
const CAP=[["Benguela","Benguela"],["Bié","Cuito"],["Cabinda","Cabinda"],["Cuanza Norte","N’dalatando"],["Cuanza Sul","Sumbe"],["Cunene","Ondjiva"],["Huambo","Huambo"],["Huíla","Lubango"],["Lunda Norte","Dundo"],["Lunda Sul","Saurimo"],["Malanje","Malanje"],["Uíge","Uíge"],["Zaire","M’banza Kongo"],["Moxico","Luena"],["Namibe","Moçâmedes"]];
const LOC=[["as Quedas de Kalandula","Malanje"],["as Pedras Negras de Pungo Andongo","Malanje"],["o Parque Nacional de Cangandala","Malanje"],["a Fenda da Tundavala","Huíla"],["o Parque Nacional do Bicuar","Huíla"],["o Cristo Rei do Lubango","Huíla"],["o Parque Nacional do Iona","Namibe"],["o Parque Nacional do Mupa","Cunene"],["o Morro do Môco","Huambo"],["a cidade do Lobito","Benguela"],["a cidade da Catumbela","Benguela"],["a cidade do Caála","Huambo"],["a cidade do Soyo","Zaire"],["a cidade de Maquela do Zombo","Uíge"],["a cidade do Negage","Uíge"],["a cidade de Caxito","Bengo"],["a cidade de N’dalatando","Cuanza Norte"],["a cidade do Sumbe","Cuanza Sul"],["a cidade do Waku Kungo","Cuanza Sul"],["a cidade de Ondjiva","Cunene"],["a cidade do Dundo","Lunda Norte"],["a cidade de Saurimo","Lunda Sul"],["a cidade do Cuito","Bié"],["a floresta do Maiombe","Cabinda"]];
const OB=[["Mayombe","Pepetela"],["Yaka","Pepetela"],["Predadores","Pepetela"],["A Gloriosa Família","Pepetela"],["O Vendedor de Passados","José Eduardo Agualusa"],["Nação Crioula","José Eduardo Agualusa"],["Os da Minha Rua","Ondjaki"],["Bom Dia Camaradas","Ondjaki"],["A Vida Verdadeira de Domingos Xavier","Luandino Vieira"],["Luuanda","Luandino Vieira"],["Sagrada Esperança","Agostinho Neto"],["Quem Me Dera Ser Onda","Manuel Rui"]];
const PV=uq(LOC.map(x=>x[1])),AU=uq(OB.map(x=>x[1]));
function quad(A,lv){const G=lv<4?40:lv<8?20:lv<12?10:lv<16?5:2;for(let t=0;t<80;t++){const s=rnd(A).slice(0,4).sort((x,y)=>x[1]-y[1]);if(s.every((x,k)=>!k||x[1]-s[k-1][1]>=G))return s}return null}
function gY(lv){const e=pk(EV),sp=lv<8?[10,20,30]:lv<14?[3,5,8]:[1,2,3],w=new Set;let g=0;while(w.size<3&&g++<80){const y=e[1]+pk([-3,-2,-1,1,2,3])*pk(sp);if(y!=e[1]&&y<=2026)w.add(y)}return qb("Em que ano "+e[0]+"?",e[1],[...w],"Foi em "+e[1]+".","y"+hs(e[0]))}
function gO(lv){const s=quad(EV,lv);if(!s)return null;const f=Math.random()<.5,c=f?s[0]:s[3];return qb(f?"Qual destes acontecimentos ocorreu primeiro?":"Qual destes acontecimentos ocorreu por último?",cp(c[0]),s.filter(x=>x!=c).map(x=>cp(x[0])),"Cronologia: "+s.map(x=>x[1]+" — "+x[0]).join("; ")+".","o"+(f?1:0)+hs(s.map(x=>x[0]).sort().join()))}
function gG(lv){if(lv<8)return null;const s=rnd(EV).slice(0,2).sort((x,y)=>x[1]-y[1]),d=s[1][1]-s[0][1];if(d<2)return null;const st=lv<14?[5,10,20]:[1,2,3,5],w=new Set;let g=0;while(w.size<3&&g++<80){const v=d+pk([-1,1])*pk(st);if(v>0&&v!=d)w.add(v)}return qb("Quantos anos passaram entre o ano em que "+s[0][0]+" e o ano em que "+s[1][0]+"?",d+" anos",[...w].map(v=>v+" anos"),s[0][1]+" → "+s[1][1]+": "+d+" anos.","g"+hs(s[0][0]+s[1][0]))}
function gB(lv,tg){const s=quad(tg?BP.filter(x=>x[2]==tg):BP,lv);if(!s)return null;const f=Math.random()<.5,c=f?s[0]:s[3];return qb(f?"Quem nasceu primeiro?":"Quem é o mais novo destes quatro?",cp(c[0]),s.filter(x=>x!=c).map(x=>cp(x[0])),"Nascimentos: "+s.map(x=>x[0]+" ("+x[1]+")").join("; ")+".","b"+(f?1:0)+hs(s.map(x=>x[0]).sort().join()))}
function gC(){const c=pk(CAP),f=Math.random()<.5;return f?qb("Qual é a capital da província «"+c[0]+"»?",c[1],pn(CAP.map(x=>x[1]),3,[c[1]]),c[1]+" é a capital de "+c[0]+".","c"+hs(c[0]+1)):qb("A cidade de "+c[1]+" é a capital de que província?",c[0],pn(CAP.map(x=>x[0]),3,[c[0]]),c[1]+" é a capital de "+c[0]+".","c"+hs(c[0]+0))}
function gL(){const l=pk(LOC),f=Math.random()<.5,e=cp(l[0])+" fica na província de "+l[1]+".";return f?qb("Em que província fica "+l[0]+"?",l[1],pn(PV,3,[l[1]]),e,"l"+hs(l[0]+1)):qb("Qual destes locais fica na província «"+l[1]+"»?",cp(l[0]),rnd(LOC.filter(x=>x[1]!=l[1])).slice(0,3).map(x=>cp(x[0])),e,"l"+hs(l[0]+0))}
function gA(){const o=pk(OB),f=Math.random()<.5;return f?qb("Quem escreveu «"+o[0]+"»?",o[1],pn(AU,3,[o[1]]),"«"+o[0]+"» é de "+o[1]+".","a"+hs(o[0]+1)):qb("Qual destas obras é de "+o[1]+"?",o[0],rnd(OB.filter(x=>x[1]!=o[1])).slice(0,3).map(x=>x[0]),"«"+o[0]+"» é de "+o[1]+".","a"+hs(o[0]+0))}
function gM(lv){const hd=lv>=10,r=Math.random(),K=v=>v+" Kz";
 if(r<.4){const N=2+Math.floor(Math.random()*(hd?8:4)),P=pk(hd?[75,125,150,350,450,650]:[50,100,200,250]),c=N*P,X=pk([1000,2000,5000,10000,20000].filter(x=>x>c)),it=pk(["pães","bananas","sumos","cadernos","bilhetes de candongueiro","pacotes de bolachas"]),a=X-c;
  return qb("Compraste "+N+" "+it+" a "+P+" Kz cada e pagaste com uma nota de "+X+" Kz. Qual é o troco?",K(a),rnd(uq([a+P,a-P,a+100,a-100,a+N*10,a-N*10,a+50,a+200,a+500]).filter(v=>v>0&&v!=a)).slice(0,3).map(K),N+" × "+P+" = "+c+" Kz; "+X+" − "+c+" = "+a+" Kz.","m1"+hs([N,P,X,it].join()))}
 if(r<.7){const P=pk([4000,8000,12000,20000,25000,40000,60000,80000]),D=pk(hd?[10,20,25,30,40,50]:[10,50]),it=pk(["telemóvel","par de ténis","fogão","televisor","saco de cimento"]),d=P*D/100,a=P-d;
  return qb("Um "+it+" custa "+P+" Kz e tem um desconto de "+D+"%. Quanto pagas?",K(a),rnd(uq([d,a+P/10,a-P/10,a+P/20,a-P/20,a+P/5]).filter(v=>v>0&&v!=a)).slice(0,3).map(K),"Desconto: "+d+" Kz; "+P+" − "+d+" = "+a+" Kz.","m3"+hs([P,D,it].join()))}
 if(r<.85){const N=2+Math.floor(Math.random()*(hd?10:5)),q=pk(hd?[750,1250,2250,3500,4500]:[500,1000,1500,2000]);
  return qb("Um grupo de "+N+" amigos dividiu a conta de "+N*q+" Kz em partes iguais. Quanto pagou cada um?",K(q),rnd(uq([q+250,q-250,q+500,q-500,q*2,Math.round(q/2)]).filter(v=>v>0&&v!=q)).slice(0,3).map(K),N*q+" ÷ "+N+" = "+q+" Kz.","m6"+hs([N,q].join()))}
 const H=5+Math.floor(Math.random()*10),T=2+Math.floor(Math.random()*(hd?10:6)),f=h=>String((h%24+24)%24).padStart(2,"0")+"h00";
 return qb("Um autocarro sai de Luanda às "+f(H)+" e a viagem dura "+T+" horas. A que horas chega?",f(H+T),uq([f(H+T+1),f(H+T-1),f(H+T+2),f(H+T-2)]).slice(0,3),f(H)+" + "+T+" horas = "+f(H+T)+".","m5"+hs([H,T].join()))}
function gBank(lv){const q=mk(pk(lv<4?F1:lv<10?F2:F3.concat(...Object.values(TH))));q[4]="k"+hs(q[0]);return q}
function gTH(t){const q=mk(pk(TH[t]));q[4]="k"+hs(q[0]);return q}
const DT=[["a independência nacional","11 de Novembro"],["o início da luta armada de libertação nacional","4 de Fevereiro"],["a fundação da UNITA","13 de Março"],["o Dia da Paz e da Reconciliação Nacional","4 de Abril"],["o Dia da Mulher Angolana","2 de Março"],["o Dia do Herói Nacional","17 de Setembro"],["o Dia da Libertação da África Austral","23 de Março"],["o Dia da Criança Africana","16 de Junho"],["o Dia da Cultura Nacional","8 de Janeiro"]];
const PS=[["o líder do MPLA na altura da independência","Agostinho Neto"],["o líder da UNITA na altura da independência","Jonas Savimbi"],["o líder da FNLA na altura da independência","Holden Roberto"],["o autor da letra do hino nacional","Manuel Rui Monteiro"],["o segundo Presidente de Angola","José Eduardo dos Santos"],["o terceiro Presidente de Angola","João Lourenço"]];
const PP=["Agostinho Neto","Jonas Savimbi","Holden Roberto","Manuel Rui Monteiro","João Lourenço","José Eduardo dos Santos","Rui Mingas","Lúcio Lara"];
const CT=[["a norte, através de Cabinda","República do Congo"],["a sul","Namíbia"],["a leste","Zâmbia"],["a norte e nordeste","República Democrática do Congo"]];
const NB=["Moçambique","África do Sul","Zimbabué","Gabão","Tanzânia","Malawi"];
const CL=[["o Protocolo de Lusaka","Zâmbia"],["os Acordos de Alvor","Portugal"],["os Acordos de Bicesse","Portugal"]];
const DG=[[DT,x=>"Em que data se assinala "+x+"?",DT.map(v=>v[1])],[PS,x=>"Quem foi "+x+"?",PP],[CT,x=>"Que país faz fronteira com Angola "+x+"?",NB],[CL,x=>"Em que país foram assinados "+x+"?",["Zâmbia","Portugal","Cuba","Namíbia","Brasil","África do Sul"]]];
function gD(){const g=pk(DG),x=pk(g[0]),q=g[1](x[0]);return qb(q,x[1],pn(g[2],3,[x[1]]),"Resposta: "+x[1]+".","d"+hs(q))}
const DX=[
["Qual é a empresa petrolífera nacional de Angola?","Sonangol",["Endiama","Sodiam","Prodel"]],
["Qual é a empresa pública de diamantes criada em 1981?","Endiama",["Sonangol","ENDE","EPAL"]],
["Qual é a empresa nacional que comercializa os diamantes angolanos?","Sodiam",["Sonangol","ENDE","EPAL"]],
["Qual é a empresa pública de águas de Luanda?","EPAL",["ENDE","PRODEL","Sonangol"]],
["Qual é a empresa nacional de distribuição de eletricidade?","ENDE",["EPAL","Sonangol","Endiama"]],
["Qual é a empresa pública de produção de eletricidade?","PRODEL",["EPAL","Sodiam","Sonangol"]],
["Qual é o nome do banco central de Angola?","Banco Nacional de Angola",["Banco de Fomento Angola","Banco Económico","Banco de Poupança e Crédito"]],
["Qual é a bolsa de valores de Angola?","BODIVA",["BVM","JSE","BVCV"]],
["Que linha ferroviária liga o Lobito ao interior e à África Central?","Caminho de Ferro de Benguela",["Caminho de Ferro de Luanda","Caminho de Ferro de Moçâmedes","Caminho de Ferro de Malanje"]],
["Qual é o principal produto de exportação de Angola?","Petróleo",["Café","Diamantes","Algodão"]],
["Que região de Angola é conhecida pela exploração de diamantes?","As Lundas",["Cabinda","O Namibe","O Huambo"]],
["Qual é a moeda que antecedeu o kwanza?","Escudo angolano",["Metical","Rand","Franco"]],
["Que operação militar sul-africana invadiu Angola em 1975?","Operação Savannah",["Operação Carlota","Operação Argon","Operação Askari"]],
["Que país enviou tropas para apoiar o Governo do MPLA depois da independência?","Cuba",["Brasil","Venezuela","México"]],
["Que país apoiou militarmente a UNITA no tempo do apartheid?","África do Sul",["Cuba","Brasil","Moçambique"]],
["Como se chamava o braço armado da UNITA?","FALA",["FAPLA","ELNA","FAA"]],
["Como se chamava o exército governamental ligado ao MPLA até 1991?","FAPLA",["FALA","ELNA","FAA"]],
["Que missão da ONU acompanhou o processo de paz de Bicesse, em 1991?","UNAVEM II",["UNAVEM III","MONUA","UNTAG"]],
["Qual é o órgão responsável pela organização das eleições em Angola?","Comissão Nacional Eleitoral",["Tribunal Constitucional","Provedor de Justiça","Assembleia Nacional"]],
["Qual é o tribunal que fiscaliza a constitucionalidade das leis?","Tribunal Constitucional",["Tribunal Supremo","Tribunal de Contas","Provedor de Justiça"]],
["Quem era o Presidente de Angola nas eleições de 1992?","José Eduardo dos Santos",["Agostinho Neto","João Lourenço","Jonas Savimbi"]],
["Qual destes nomes é o de uma cantora angolana de semba?","Lourdes Van-Dúnem",["Anselmo Ralph","Bonga","Paulo Flores"]],
["Qual é a televisão pública de Angola?","Televisão Pública de Angola (TPA)",["Rádio Nacional de Angola (RNA)","TV Zimbo","Jornal de Angola"]],
["Quem treinava a seleção de Angola no Mundial de 2006?","Luís Oliveira Gonçalves",["Manuel José","Romeu Filemón","Gustavo Ferrín"]],
["Quem foi o primeiro adversário de Angola no Mundial de 2006?","Portugal",["México","Irão","Brasil"]],
["Que seleção venceu a CAN de 2010, organizada por Angola?","Egito",["Gana","Camarões","Nigéria"]],
["Qual é o clube angolano ligado às Forças Armadas?","Primeiro de Agosto",["Petro de Luanda","Sagrada Esperança","Recreativo do Libolo"]]];
function gX(){const x=pk(DX);return qb(x[0],x[1],x[2],"Resposta: "+x[1]+".","x"+hs(x[0]))}
const THF={"História":[gY,gO,gG,gD,gX,l=>gB(l,"p"),()=>gTH("História")],"Geografia":[gC,gL,()=>gTH("Geografia")],"Literatura":[gA,l=>gB(l,"l"),()=>gTH("Literatura")],"Música":[l=>gB(l,"m"),()=>gTH("Música")],"Cálculo":[gM]};
const QF=[gBank,gBank,gC,gL,gA,gY,gO,gB,gM,gM,gG,gD,gD,gX,gX];
let SEEN=new Set;try{SEEN=new Set(JSON.parse(localStorage.getItem("sn_ids")||"[]"))}catch(e){}
function keep(q){SEEN.add(q[4]);try{localStorage.setItem("sn_ids",JSON.stringify([...SEEN].slice(-4000)))}catch(e){}return q}
function nq(i,th){const F=th?THF[th]:QF;let last=null;for(let t=0;t<80;t++){const q=pk(F)(i);if(!q)continue;last=q;if(!SEEN.has(q[4]))return keep(q)}return keep(last||gBank(i))}
const qd=A=>{let c=0;const n=A.length;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let d=b+1;d<n;d++)for(let e=d+1;e<n;e++)if(new Set([A[a][1],A[b][1],A[d][1],A[e][1]]).size==4)c+=2;return c};
const QC=String(Math.floor((qd(EV)+qd(BP)+EV.length*(EV.length-1)/2+EV.length+(CAP.length+LOC.length+OB.length)*2)/1000)*1000).replace(/\B(?=(\d{3})+(?!\d))/g,".")
const app=document.getElementById("app"),lad=document.getElementById("lad");
const fm=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,".")+" Kz";
const L="ABCD";
let S=null;
const safe=i=>i>=10?P[9]:i>=5?P[4]:0;
function begin(){S={i:0,used:{},hid:[],sel:null,ph:"ask",pub:null,kb:null,end:null,th:null,qs:[]};render()}
function ladder(){
 if(!S||S.end){lad.innerHTML="";return}
 let h='<div class="card"><ol>';
 for(let k=19;k>=0;k--)h+='<li class="'+(k==S.i?"cur ":k<S.i?"done ":"")+([3,7,11,15,18,19].includes(k)?"ms":"")+'"><span>'+(k+1)+'</span><span>'+fm(P[k])+'</span></li>';
 lad.innerHTML=h+"</ol></div>";
}
function pick(j){if(S.ph!="ask"||S.hid.includes(j))return;S.sel=j;render()}
function fin(){S.ph="wait";render();setTimeout(()=>{S.ph="rev";render()},1400)}
function help(t){
 const q=S.qs[S.i],c=q[2];S.used[t]=1;
 const wr=[0,1,2,3].filter(x=>x!=c&&!S.hid.includes(x));
 if(t=="a"){wr.sort(()=>Math.random()-.5);S.hid.push(wr[0],wr[1]);if(S.hid.includes(S.sel))S.sel=null}
 if(t=="p"){const top=Math.max(38,92-S.i*4)-Math.floor(Math.random()*8);let rest=100-top;const a=[0,0,0,0];a[c]=top;
  wr.forEach((x,n)=>{const v=n==wr.length-1?rest:Math.floor(Math.random()*rest*.7);a[x]=v;rest-=v});S.pub=a}
 if(t=="k"){const ok=Math.random()<Math.max(.55,.96-S.i*.03);const vis=[0,1,2,3].filter(x=>!S.hid.includes(x));
  const g=ok?c:wr[Math.floor(Math.random()*wr.length)];
  S.kb=S.i<5?"Kamba, isso é canja! É a "+L[g]+", tenho a certeza.":ok?"Hmm… eu acho que é a "+L[g]+". Estou confiante, mas a decisão é tua.":"Pá, deixa ver… acho que é a "+L[g]+", mas não garanto nada."}
 render();
}
function nxt(){
 const ok=S.sel==S.qs[S.i][2];
 if(ok&&S.i==19){S.end={t:"win",p:P[19]}}
 else if(ok){S.i++;S.hid=[];S.sel=null;S.ph=S.i==19?"theme":"ask";S.pub=null;S.kb=null}
 else S.end={t:"lose",p:0};
 render();
}
function quit(){S.end={t:"quit",p:S.i?P[S.i-1]:0};render()}
function theme(t){S.th=t;S.ph="ask";render()}
function render(){
 ladder();
 if(!S){app.innerHTML='<h1 class="logo"><img src="img/logo.jpg" alt="Sabes ou Não Sabes?" width="320" height="320"></h1><div class="card"><p>20 perguntas sobre Angola, de 1.000 Kz até 10.000.000 Kz, em cinco fases cada vez mais difíceis. As perguntas são sorteadas e não se repetem de jogo para jogo. Há mais de '+QC+' perguntas diferentes e o jogo funciona sem internet. Na fase final escolhes o tema da pergunta de <span class="prize">10.000.000 Kz</span>.</p><p>Não há patamares seguros: se errares, perdes tudo. Só levas o prémio se acertares ou se desistires a tempo.</p><p>Tens três ajudas: 50:50, público e kamba.</p><button class="go" data-a="begin">Começar a jogar</button><div class="row"><button class="l" data-a="multi">Multiplayer online</button></div></div>';return}
 if(S.end){const e=S.end,m={win:"És milionário! 🎉",lose:"Errou, e perdeste tudo.",quit:"Desististe a tempo."}[e.t];
  app.innerHTML='<h1>'+(e.t=="win"?"Sabes!":e.t=="quit"?"Boa decisão":"Não sabias")+'</h1><div class="card"><p>'+m+'</p><div class="big">'+fm(e.p)+'</div>'+(e.t=="lose"?'<div class="note">A resposta certa era a '+L[S.qs[S.i][2]]+": "+S.qs[S.i][1][S.qs[S.i][2]]+". "+S.qs[S.i][3]+'</div>':"")+'<div class="row"><button class="go" data-a="begin">Jogar outra vez</button></div></div>';return}
 if(S.ph=="theme"){app.innerHTML=`<h1>Fase final</h1><div class="card"><p>Chegaste à pergunta de <span class="prize">10.000.000 Kz</span>. Escolhe o tema da pergunta final.</p><div class="opts">`+THEMES.map(t=>`<button class="o" data-t="${t}" data-a="theme"><span>${t}</span></button>`).join("")+`</div><div class="row"><button class="sec" data-a="quit">Desistir com ${fm(P[18])}</button></div></div>`;return}
 if(!S.qs[S.i])S.qs[S.i]=nq(S.i,S.i==19?S.th:null);
 const q=S.qs[S.i],c=q[2],rev=S.ph=="rev",ok=S.sel==c;
 let h='<div class="card"><div>'+phase(S.i)+" · vale <span class=\"prize\">"+fm(P[S.i])+'</span></div><div class="q">'+q[0]+'</div><div class="opts">';
 q[1].forEach((t,j)=>{let k="o";if(S.hid.includes(j))k+=" off";else if(rev&&j==c)k+=" ok";else if(rev&&j==S.sel)k+=" bad";else if(S.ph=="wait"&&j==S.sel)k+=" wait";else if(j==S.sel)k+=" sel";
  h+='<button class="'+k+'" '+(S.ph=="ask"?"":"disabled")+' data-a="pick" data-v="'+j+'"><b>'+L[j]+'</b><span>'+t+'</span></button>'});
 h+="</div>";
 if(S.pub)h+='<div class="pub">'+S.pub.map((v,j)=>S.hid.includes(j)?'<div></div>':'<div><i style="height:'+Math.max(v,2)*.8+'px"></i>'+L[j]+" "+v+"%</div>").join("")+"</div>";
 if(S.kb)h+='<div class="note">'+S.kb+"</div>";
 if(rev)h+='<div class="note"><b>'+(ok?"Certo! ":"Errado. ")+"</b>"+q[3]+'</div><div class="row"><button class="go" data-a="nxt">'+(!ok?"Ver resultado":S.i==14?"Receber o prémio":"Próxima pergunta")+"</button></div>";
 else{const d=S.ph!="ask";
  h+='<div class="row"><button class="go" '+(S.sel===null||d?"disabled":"")+' data-a="fin">Resposta final</button>'
  +[["a","50:50"],["p","Público"],["k","Kamba"]].map(x=>'<button class="l" '+(S.used[x[0]]||d?"disabled":"")+' data-a="help" data-v="'+x[0]+'">'+x[1]+"</button>").join("")
  +'<button class="sec" '+(d?"disabled":"")+' data-a="quit">Desistir com '+fm(S.i?P[S.i-1]:0)+"</button></div>"}
 app.innerHTML=h+"</div>";
}
render();
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,v=b.dataset.v!==undefined?b.dataset.v:b.dataset.t;
 if(a=="multi"){const questions=Array.from({length:20},(_,i)=>{const q=nq(i,null);return {text:q[0],options:q[1],correct:q[2]}});window.dispatchEvent(new CustomEvent("sn:multi",{detail:{questions}}));}else if(a=="begin")begin();else if(a=="pick")pick(+v);else if(a=="fin")fin();else if(a=="help")help(v);else if(a=="quit")quit();else if(a=="nxt")nxt();else if(a=="theme")theme(v)});
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol)){addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{})})}

/* DidáticaIA v6.0 — Dados complementares das fichas por artigo.
   Base legal (texto/regência/jurisprudência/link) vem de tooltips.js (LEGAL_ARTICLES_DB).
   Aqui ficam apenas: tema, comentário didático, caso prático, questão formativa
   com feedback imediato e palavras-chave para trabalhos vinculados no Drive.
   As questões são FORMATIVAS e independentes das provas da pasta 07. */
window.FICHA_EXTRA = {
    "cpm-9": {
        tema: "Competência da Justiça Militar",
        comentario: "O art. 9º define quando um fato é crime militar em tempo de paz. O ponto didático central é o nexo com o serviço ou com a administração militar: sem esse vínculo, a conduta pode migrar para a Justiça comum. A Lei nº 13.491/2017 ampliou o alcance para crimes da legislação penal comum praticados nas condições do dispositivo, e a Lei nº 14.688/2023 atualizou o texto.",
        caso: "Militar em serviço, em razão da função, pratica fato previsto também na lei penal comum contra civil. Pergunta-guia: há relação com o serviço militar? Se sim, tende a ser crime militar por extensão; se o fato é doloso contra a vida de civil, a competência é do Tribunal do Júri (CF, art. 125, § 4º).",
        questao: {
            enunciado: "Para reconhecer um crime militar em tempo de paz (art. 9º do CPM), o elemento decisivo é:",
            alternativas: ["O fato ter ocorrido dentro do quartel, em qualquer hipótese", "A relação da conduta com o serviço ou com a administração militar, nas condições do art. 9º", "A vítima ser sempre militar", "O autor ser sempre militar em serviço"],
            correta: 1,
            explicacao: "O art. 9º exige o nexo funcional (em razão do serviço ou em lugar sujeito à administração militar). Nem todo fato no quartel é crime militar, e a condição de militar, sozinha, não basta."
        },
        trabalhos: ["competencia", "art9", "justica militar"]
    },
    "cpm-163": {
        tema: "Hierarquia e disciplina — obediência",
        comentario: "Recusa de obediência é crime próprio do subordinado: exige ordem emanada de superior hierárquico, sem motivo justo para a recusa. A pena aumenta quando a ordem é relativa ao serviço militar. Ordem manifestamente ilegal não deve ser cumprida — o dever de obedecer pressupõe ordem legal.",
        caso: "Em operação, o subordinado se recusa expressamente a cumprir ordem de serviço do superior, sem motivo justo. A recusa expressa, em serviço, aproxima o fato do art. 163 (reclusão, se a ordem é relativa ao serviço).",
        questao: {
            enunciado: "O subordinado que, sem motivo justo, recusa cumprir ordem de superior hierárquico relativa ao serviço militar responde por:",
            alternativas: ["Deserção (art. 203)", "Recusa de obediência (art. 163), com pena mais grave por ser ordem de serviço", "Invasão de domicílio (art. 226)", "Peculato (art. 305)"],
            correta: 1,
            explicacao: "Art. 163 do CPM: detenção de 6 meses a 2 anos se a ordem não é relativa ao serviço; reclusão de 2 a 4 anos se é. O núcleo é a recusa sem motivo justo."
        },
        trabalhos: ["163", "obediencia", "hierarquia"]
    },
    "cpm-166": {
        tema: "Liberdade de expressão do militar",
        comentario: "O militar conserva direitos fundamentais, mas o exercício da liberdade de expressão sofre limites funcionais: publicar sem licença ato/documento oficial ou criticar publicamente ato de autoridade expondo a administração militar é o núcleo do art. 166. Crítica interna, pelos canais próprios, é distinta da exposição pública.",
        caso: "Militar publica em rede social, sem licença, documento oficial e critica publicamente ato de autoridade, expondo a administração. O fato se aproxima do art. 166; já a manifestação reservada, pelos canais funcionais, não tem o mesmo enquadramento.",
        questao: {
            enunciado: "Publicar sem licença ato ou documento oficial, expondo a administração militar, configura em tese:",
            alternativas: ["Crime militar do art. 166 do CPM", "Deserção", "Abandono de posto", "Nenhum fato típico, em qualquer hipótese"],
            correta: 0,
            explicacao: "Art. 166 do CPM: publicar sem licença ato/documento oficial ou criticar publicamente ato de autoridade expondo a administração militar — detenção de 2 meses a 1 ano."
        },
        trabalhos: ["166", "publicacao", "critica"]
    },
    "cpm-187": {
        tema: "Deveres funcionais — posto, guarda e vigilância",
        comentario: "Abandonar posto, guarda ou vigilância designados é crime contra o dever funcional específico de quem está escalado. O bem jurídico é a segurança do serviço: quem abandona a vigilância expõe pessoas, instalações e a própria missão.",
        caso: "Sentinela abandona o posto durante o turno noturno sem autorização. A conduta se aproxima do art. 187, ainda que nenhum dano concreto tenha ocorrido — o tipo pune o abandono em si.",
        questao: {
            enunciado: "O militar que abandona o posto de sentinela a que estava designado, sem autorização, pratica em tese:",
            alternativas: ["Abandono de posto (art. 187 do CPM)", "Deserção (art. 203)", "Recusa de obediência (art. 163)", "Falsidade ideológica (art. 312)"],
            correta: 0,
            explicacao: "Art. 187 do CPM: abandonar posto, guarda ou vigilância a que estiver designado — detenção de 6 meses a 2 anos. Deserção exige ausência por mais de 30 dias (art. 203)."
        },
        trabalhos: ["187", "abandono", "posto"]
    },
    "cpm-195": {
        tema: "Missão e serviço encarregado",
        comentario: "O art. 195 pune abandonar, sem ordem superior, a missão ou o serviço de que o militar esteja encarregado. Diferencia-se do abandono de posto (art. 187) pelo objeto: aqui é a missão/serviço como um todo, não o posto físico de vigilância.",
        caso: "Encarregado de uma missão operacional, o militar a abandona por conta própria, sem ordem superior. O enquadramento tende ao art. 195, conforme o objeto abandonado seja a missão/serviço.",
        questao: {
            enunciado: "Abandonar, sem ordem superior, a missão de que está encarregado configura em tese:",
            alternativas: ["Art. 195 do CPM (abandono de missão)", "Art. 226 do CPM", "Art. 312 do CPM", "Art. 305 do CPM"],
            correta: 0,
            explicacao: "Art. 195 do CPM: abandonar, sem ordem superior, a missão ou o serviço de que esteja encarregado — detenção de 3 meses a 1 ano."
        },
        trabalhos: ["195", "missao", "abandono"]
    },
    "cpm-196": {
        tema: "Missão e serviço encarregado",
        comentario: "O art. 196 pune deixar de cumprir missão sem justa causa, ou cumpri-la com negligência. Não há abandono (art. 195) nem recusa direta a ordem (art. 163): há inadimplemento ou execução negligente da missão recebida.",
        caso: "O militar recebe a missão, não a abandona formalmente, mas a cumpre com negligência injustificada, comprometendo o resultado. O fato se aproxima do art. 196.",
        questao: {
            enunciado: "Cumprir a missão com negligência, sem justa causa, aproxima-se de qual tipo?",
            alternativas: ["Art. 196 do CPM (descumprimento de missão)", "Art. 203 do CPM (deserção)", "Art. 226 do CPM (invasão de domicílio)", "Art. 166 do CPM"],
            correta: 0,
            explicacao: "Art. 196 do CPM: deixar de cumprir missão sem justa causa, ou cumpri-la com negligência — detenção de 6 meses a 2 anos."
        },
        trabalhos: ["196", "missao", "negligencia"]
    },
    "cpm-203": {
        tema: "Ausência prolongada",
        comentario: "Deserção é a ausência da unidade ou do serviço por mais de 30 dias. O marco temporal é decisivo: ausências menores podem configurar outras infrações (disciplinares ou o abandono de posto/missão), mas a deserção exige o lapso superior a 30 dias.",
        caso: "Militar ausenta-se da unidade por mais de 30 dias sem licença. Ultrapassado o marco legal, o fato tende à deserção (art. 203), com reclusão de 2 a 4 anos.",
        questao: {
            enunciado: "A deserção (art. 203 do CPM) se caracteriza, em regra, pela ausência:",
            alternativas: ["Por mais de 30 dias da unidade ou do serviço", "Por um único dia de atraso", "Apenas durante o turno de serviço", "Somente com dano ao patrimônio"],
            correta: 0,
            explicacao: "Art. 203 do CPM: reclusão de 2 a 4 anos se o militar se ausentar da unidade ou do serviço por mais de 30 dias. O elemento temporal distingue a deserção de infrações menores."
        },
        trabalhos: ["203", "desercao"]
    },
    "cpm-226": {
        tema: "Inviolabilidade do domicílio",
        comentario: "A inviolabilidade do domicílio (CF, art. 5º, XI) só cede nas hipóteses constitucionais: consentimento do morador, flagrante delito, desastre, prestação de socorro, ou determinação judicial durante o dia. Entrar sem autorização legal, ou permanecer contra a vontade do morador, é o núcleo do art. 226.",
        caso: "Militar entra em domicílio alheio sem autorização legal e sem hipótese constitucional de ingresso. O fato se aproxima do art. 226, ainda que a intenção fosse fiscalizar.",
        questao: {
            enunciado: "Entrar em domicílio alheio sem autorização legal, ou nele permanecer contra a vontade do morador, configura em tese:",
            alternativas: ["Art. 226 do CPM (invasão de domicílio)", "Art. 163 do CPM", "Art. 187 do CPM", "Art. 312 do CPM"],
            correta: 0,
            explicacao: "Art. 226 do CPM: detenção de 6 meses a 2 anos. A CF (art. 5º, XI) só admite ingresso sem consentimento nas hipóteses expressas (flagrante, desastre, socorro, ordem judicial diurna)."
        },
        trabalhos: ["226", "domicilio", "inviolabilidade"]
    },
    "cpm-298": {
        tema: "Desacato e disciplina",
        comentario: "Desacatar militar no exercício da função ou em razão dela atinge a autoridade funcional e a disciplina. O contexto operacional (blitz, abordagem) não muda o tipo, mas pode revelar outros crimes em concurso — por isso a análise deve separar cada conduta.",
        caso: "Durante blitz, militar é desacatado no exercício da função. O fato tende ao art. 298; se houver exigência de vantagem indevida por agente, surge outro tipo (corrupção), a ser analisado em separado.",
        questao: {
            enunciado: "Desacatar militar no exercício da função ou em razão dela é, em tese:",
            alternativas: ["Art. 298 do CPM", "Art. 203 do CPM", "Art. 195 do CPM", "Art. 166 do CPM"],
            correta: 0,
            explicacao: "Art. 298 do CPM: desacatar militar no exercício da função ou em razão dela — detenção de 6 meses a 2 anos."
        },
        trabalhos: ["298", "desacato"]
    },
    "cpm-305": {
        tema: "Crimes contra a administração militar",
        comentario: "Peculato militar exige que o agente tenha o bem sob sua guarda em razão da função e dele se aproprie ou o desvie em proveito próprio ou alheio. Sem a posse funcional do bem, o fato pode migrar para outro tipo (furto, por exemplo) — a guarda é o elemento-chave.",
        caso: "Sargento encarregado de valores do rancho apropria-se deles em proveito próprio. Presente a guarda funcional, o fato tende ao peculato (art. 305).",
        questao: {
            enunciado: "Apropriar-se de dinheiro sob sua guarda em razão da função, em proveito próprio, é em tese:",
            alternativas: ["Peculato (art. 305 do CPM)", "Deserção", "Abandono de posto", "Invasão de domicílio"],
            correta: 0,
            explicacao: "Art. 305 do CPM: reclusão de 2 a 12 anos e multa, se o militar, tendo a seu cargo dinheiro, valor ou bem móvel, se apropria dele ou o desvia em proveito próprio ou alheio."
        },
        trabalhos: ["305", "peculato"]
    },
    "cpm-312": {
        tema: "Fé pública militar — REDS",
        comentario: "A falsidade ideológica (art. 312) pune inserir ou fazer inserir declaração falsa em documento público, com o fim de prejudicar direito ou criar obrigação. No REDS, a declaração falsa compromete a fé pública do registro: o documento deixa de refletir a verdade dos fatos e passa a induzir terceiros e a própria administração.",
        caso: "Estudo dirigido (art. 312): militar, ao lavrar o REDS de uma ocorrência, insere declaração falsa sobre a abordagem, com o fim de prejudicar direito de terceiro. Perguntas-guia: (1) houve inserção de declaração falsa em documento público? (2) havia o fim especial de prejudicar direito ou criar obrigação? Se sim às duas, o fato tende ao art. 312 — reclusão de 2 a 6 anos.",
        questao: {
            enunciado: "Caso de estudo — art. 312: militar insere declaração falsa no REDS (documento público) com o fim de prejudicar direito de terceiro. O enquadramento em tese é:",
            alternativas: ["Falsidade ideológica (art. 312 do CPM)", "Deserção (art. 203 do CPM)", "Recusa de obediência (art. 163 do CPM)", "Invasão de domicílio (art. 226 do CPM)"],
            correta: 0,
            explicacao: "Correta: art. 312 do CPM — inserir ou fazer inserir declaração falsa em documento público, com o fim de prejudicar direito ou criar obrigação (reclusão de 2 a 6 anos). Deserção exige ausência >30 dias; recusa de obediência exige ordem de superior; invasão de domicílio exige ingresso sem autorização legal."
        },
        trabalhos: ["312", "REDS", "falsidade"]
    },
    "lei-13869-2019": {
        tema: "Abuso de autoridade",
        comentario: "A Lei nº 13.869/2019 define crimes de abuso de autoridade praticados por agente público no exercício das funções, com finalidade específica de prejudicar outrem, beneficiar a si ou a terceiro, ou por mero capricho/satisfação pessoal. A finalidade é elemento central: nem todo excesso é abuso de autoridade.",
        caso: "Agente, em abordagem, pratica ato contrário ao dever legal com o fim de prejudicar o abordado. Presente a finalidade específica, o fato tende à Lei nº 13.869/2019; sem ela, pode restar outro tipo penal ou infração disciplinar.",
        questao: {
            enunciado: "Nos crimes de abuso de autoridade (Lei nº 13.869/2019), elemento indispensável é:",
            alternativas: ["A finalidade específica de prejudicar outrem, beneficiar a si/terceiro ou mero capricho", "O simples erro de procedimento", "A ausência de dano patrimonial", "A prática em serviço, em qualquer hipótese"],
            correta: 0,
            explicacao: "A lei exige a finalidade específica (prejudicar, beneficiar ou capricho/satisfação pessoal). Erro sem essa finalidade não configura, por si só, abuso de autoridade."
        },
        trabalhos: ["13869", "abuso de autoridade"]
    },
    "cf88-art5": {
        tema: "Direitos e garantias fundamentais",
        comentario: "O art. 5º da CF é a base dos direitos do militar-cidadão: vida, liberdade, igualdade, segurança e propriedade, além das garantias processuais. No DPM, o art. 5º, XI (inviolabilidade do domicílio) e o devido processo legal são os pontos de contato mais frequentes com o CPM.",
        caso: "Busca domiciliar sem mandado e fora das hipóteses do art. 5º, XI: além do crime militar (art. 226), há violação da garantia constitucional — a análise deve ser feita nos dois planos.",
        questao: {
            enunciado: "A inviolabilidade do domicílio (CF, art. 5º, XI) admite ingresso sem consentimento, entre outras hipóteses, em caso de:",
            alternativas: ["Flagrante delito, desastre, prestação de socorro ou ordem judicial durante o dia", "Suspeita genérica, em qualquer horário", "Ordem verbal de superior, sempre", "Interesse administrativo, sem exceção"],
            correta: 0,
            explicacao: "CF, art. 5º, XI: a casa é asilo inviolável; só se pode nela penetrar sem consentimento em flagrante delito, desastre, prestação de socorro, ou durante o dia por determinação judicial."
        },
        trabalhos: ["constituicao", "art5", "domicilio"]
    },
    "cf88-art42": {
        tema: "Militares dos Estados",
        comentario: "O art. 42 da CF organiza PMs e CBMs com base na hierarquia e na disciplina e os qualifica como militares dos Estados. É o fundamento constitucional do CPM estadual e da Justiça Militar Estadual para os crimes militares definidos em lei.",
        caso: "Policial militar pratica crime militar definido em lei estadual/federal: a competência tende à Justiça Militar Estadual, ressalvado o Tribunal do Júri nos dolosos contra a vida de civil (art. 125, § 4º).",
        questao: {
            enunciado: "Segundo o art. 42 da CF, as Polícias Militares organizam-se com base em:",
            alternativas: ["Hierarquia e disciplina", "Eleição interna de comandos", "Contratos temporários", "Autonomia sindical plena"],
            correta: 0,
            explicacao: "CF, art. 42: PMs e CBMs são instituições organizadas com base na hierarquia e na disciplina, militares dos Estados, DF e Territórios."
        },
        trabalhos: ["constituicao", "art42"]
    },
    "cf88-art125": {
        tema: "Justiça Militar Estadual",
        comentario: "Compete à Justiça Militar estadual processar e julgar os militares dos Estados nos crimes militares definidos em lei. A exceção expressa é o Tribunal do Júri para os crimes dolosos contra a vida praticados contra civil — ponto clássico de prova e de prática forense.",
        caso: "Militar pratica crime doloso contra a vida de civil: competência do Tribunal do Júri. Nos demais crimes militares definidos em lei, a competência é da Justiça Militar Estadual.",
        questao: {
            enunciado: "Crime doloso contra a vida praticado por militar contra civil é julgado por:",
            alternativas: ["Tribunal do Júri", "Justiça Militar Estadual", "Justiça Federal", "Conselho de Disciplina"],
            correta: 0,
            explicacao: "CF, art. 125, § 4º: ressalva-se a competência do Tribunal do Júri para os crimes dolosos contra a vida praticados contra civil; os demais crimes militares definidos em lei são da Justiça Militar Estadual."
        },
        trabalhos: ["constituicao", "art125", "competencia"]
    },
    "lei-13491-2017": {
        tema: "Crime militar por extensão",
        comentario: "A Lei nº 13.491/2017 alterou o art. 9º do CPM para abranger crimes previstos na legislação penal comum praticados por militar nas condições do dispositivo (crimes militares por extensão), sem alcançar os dolosos contra a vida de civis, que permanecem no Júri.",
        caso: "Militar, em razão do serviço, pratica fato previsto na lei penal comum: com a Lei nº 13.491/2017, o fato pode ser crime militar por extensão, conforme o nexo funcional.",
        questao: {
            enunciado: "A Lei nº 13.491/2017, ao alterar o art. 9º do CPM:",
            alternativas: ["Ampliou o conceito de crime militar para crimes da lei penal comum nas condições do dispositivo", "Extinguiu a Justiça Militar Estadual", "Transferiu todos os crimes militares ao Júri", "Revogou o CPM"],
            correta: 0,
            explicacao: "A lei ampliou o art. 9º (crimes militares por extensão), mantida a ressalva do Júri para dolosos contra a vida de civis (CF, art. 125, § 4º)."
        },
        trabalhos: ["13491", "art9", "competencia"]
    }
};

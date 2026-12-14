const types = { todos: 'Todos', artigos: 'Artigos', videos: 'Vídeos', cursos: 'Cursos', manuais: 'Manuais', diagnosticos: 'Diagnóstico de falhas', recursos: 'Recursos', downloads: 'Downloads', testes: 'Teste seus conhecimentos' };
const labels = { artigos: 'Artigo', videos: 'Vídeos externos', cursos: 'Minicurso', manuais: 'Manual do fabricante', diagnosticos: 'Caso de diagnóstico', recursos: 'Recurso' };
const subjects = ['Geração elétrica', 'Motores diesel', 'Sistemas auxiliares', 'Segurança', 'Manutenção'];
const woodward = 'https://www.woodward.com/products/wp-content/uploads/sites/3/2024/08/82389_U.pdf';
const entries = [
 {type:'testes',label:'Simulado',subject:'Sistemas auxiliares',title:'Bombas centrífugas',summary:'40 questões comentadas sobre operação e manutenção em navios e plataformas.',url:'bombas-centrifugas.html',cta:'Iniciar simulado'},
 {type:'testes',label:'Google Forms',title:'Questionário Sobre os Mares',url:'https://docs.google.com/forms/d/1ToghdGt_aO1ApPfTM0ZhJqz9QXLXIqJHauTbEWMQS1U/viewform',cta:'Responder no Google Forms'},
  {
    type: 'artigos',
    subject: 'Sistemas auxiliares',
    title: 'Caldeiras auxiliares marítimas',
    summary: 'Como caldeiras auxiliares geram vapor em navios-tanque e FPSOs, com foco em operação, tratamento de água e segurança.',
    articlePage: 'Caldeiras_Auxiliares_Maritimas.html',
    download: 'assets/Caldeiras_Auxiliares_Maritimas.pdf',
    cta: 'Baixar artigo em PDF'
  },
  {
    type: 'artigos',
    subject: 'Sistemas auxiliares',
    title: 'Bombas de carga acionadas por turbinas a vapor',
    summary: 'Como o sistema transfere petróleo cru e por que o acionamento a vapor é usado em navios-tanque e FPSOs.',
    articlePage: 'Sobre_os_Mares_Bombas_de_Carga.html',
    download: 'assets/Sobre_os_Mares_Bombas_de_Carga.pdf',
    cta: 'Baixar artigo em PDF'
  },
  {
    type: 'artigos',
    subject: 'Sistemas auxiliares',
    title: 'Produção de água a bordo: destiladores e unidades de osmose reversa',
    summary: 'Como navios e unidades offshore produzem água doce, controlam sua qualidade e monitoram o desempenho dos equipamentos.',
    articlePage: 'producao_de_agua_sobre_os_mares.html',
    download: 'assets/producao_de_agua_sobre_os_mares.pdf',
    cta: 'Baixar artigo em PDF'
  },
  {
    "type": "artigos",
    "subject": "Sistemas auxiliares",
    "title": "Unidades de osmose reversa",
    "summary": "Princípio de funcionamento, tratamento da água e falhas comuns",
    "author": "Paulo Cruz | Original: 20/09/2019 | Revisão: dezembro de 2026",
    "sections": [
      [
        "1. Aplicação marítima e princípio físico",
        "As unidades de osmose reversa (ROU – Reverse Osmosis Unit) produzem água dessalinizada a bordo de navios e FPSOs. A destinação depende da qualidade exigida: consumo humano, serviços industriais ou alimentação de sistemas térmicos. Caldeiras e circuitos de resfriamento podem exigir tratamento complementar ou água de destiladores, conforme o projeto.",
        "Na osmose natural, a água atravessa uma membrana seletiva em direção à solução de maior concentração de solutos, até o equilíbrio. Na osmose reversa, uma diferença de pressão hidráulica superior à diferença de pressão osmótica promove o transporte de água no sentido inverso. A membrana retém grande parte dos sais, mas não é absolutamente impermeável a todos os solutos.",
        "A alimentação pré-tratada (pretreated seawater feed) origina duas correntes: o permeado (permeate), coletado pelo tubo central, e o concentrado (concentrate ou brine), encaminhado ao descarte autorizado. A pressão de trabalho depende da salinidade, temperatura e recuperação."
      ],
      [
        "2. Configuração e construção das membranas",
        "Na instalação apresentada no artigo original, a unidade possui dois trens, Train A e Train B, capazes de operar individualmente ou em paralelo conforme a lógica de controle. A configuração descrita é de oito vasos por trem, com seis a oito elementos por vaso, totalizando 96 a 128 elementos na unidade. Essa disposição é específica do exemplo, não uma regra universal.",
        "Os elementos espirais contêm folhas de membrana, espaçadores de alimentação e canais coletores de permeado. A alimentação percorre axialmente o elemento; a água que atravessa a membrana segue até o tubo central. Os conectores unem os tubos de permeado de elementos consecutivos. Seus O-rings impedem a passagem indevida de água salgada para o produto. O brine seal restringe o desvio da alimentação pelo espaço entre elemento e vaso; o suporte antitelescópico limita deslocamentos axiais das camadas."
      ],
      [
        "3. Sequência operacional da unidade",
        "1. A água do mar chega após o filtro multimídia (MMF – Multi Media Filter), descrito no artigo como de 30 µm. Essa classificação deve ser confirmada no manual do filtro.",
        "2. O pré-tratamento químico inclui anti-incrustante (antiscalant) e bissulfito de sódio (SBS), quando necessário para neutralizar oxidantes. A dosagem depende da qualidade da alimentação e do projeto.",
        "3. Os filtros de cartucho de 5 µm retêm partículas remanescentes. O diferencial de pressão indica a resistência ao escoamento; a lógica pode interromper a operação ao atingir o limite configurado.",
        "4. A bomba de alta pressão recebe água a aproximadamente 3–4 bar no exemplo original. O inversor de frequência (VFD – Variable Frequency Drive) regula a rotação do motor e, em conjunto com o controle hidráulico, a pressão e a produção. A descarga pode superar 70 bar nesta instalação, respeitando os limites dos componentes.",
        "5. A água pressurizada alimenta os vasos de membranas. O concentrado é descarregado pelo circuito de rejeito e o permeado segue ao controle de qualidade.",
        "6. O permeado aprovado é encaminhado ao pós-tratamento e armazenamento. A dosagem de hidróxido de sódio (NaOH), quando prevista, corrige o pH. Produto fora de especificação deve ser desviado conforme a lógica da unidade."
      ],
      [
        "4. Tratamento e controle da qualidade",
        "TDS – Total Dissolved Solids. Representa a concentração de sólidos dissolvidos, em mg/L. Reduzir uma alimentação de 38.000 mg/L para 500 mg/L corresponde a uma rejeição de aproximadamente 98,68%. Trata-se de uma meta ilustrativa, não de garantia universal. A OMS relaciona TDS à aceitabilidade sensorial: abaixo de aproximadamente 600 mg/L a água geralmente apresenta boa palatabilidade; não estabelece limite sanitário baseado exclusivamente em TDS [3].",
        "ORP – Oxidation-Reduction Potential. Expresso em mV, indica a tendência oxidante ou redutora da água. É influenciado por pH, temperatura e espécies químicas, não sendo uma medição direta de cloro livre. O valor de 600 mV citado originalmente é uma referência da instalação, não um limite universal seguro. A proteção das membranas de poliamida exige controle de oxidantes e verificação do residual de cloro conforme o fabricante [1].",
        "A descloração pode empregar SBS ou carvão ativado, conforme o projeto. O excesso de redutor também deve ser evitado. A cloração da água destinada ao consumo ocorre após as membranas, com residual e tempo de contato definidos pelo plano de segurança da água e pela legislação aplicável. A faixa histórica de 0,2–2,0 mg/L não constitui especificação universal.",
        "pH. Indica a atividade dos íons hidrogênio. A água do mar apresenta pH geralmente próximo de 8, mas o permeado pode ter pH inferior devido à passagem de CO2 e à redução da alcalinidade. A faixa histórica de 6,5–9,5 deve ser interpretada como referência operacional. O pós-tratamento pode incluir NaOH, remineralização e estabilização da água, conforme análise de corrosividade e destino.",
        "Condutividade. Mede a capacidade de condução elétrica, normalmente em µS/cm, e permite estimar a concentração iônica. A conversão para TDS depende da composição e temperatura. O limite de 700 µS/cm mencionado no artigo é um ajuste de projeto, não um critério universal de potabilidade. A água produzida requer avaliação microbiológica e físico-química antes da liberação para consumo."
      ],
      [
        "5. Instrumentação e análise de desempenho",
        "A IHM (Interface Homem-Máquina) permite acompanhar pressão, vazão, recuperação, ORP, pH e condutividade. Na instalação original, sensores recebem fluxo contínuo de amostra, posteriormente encaminhado à drenagem prevista. A ausência de fluxo, incrustação ou descalibração pode comprometer a leitura. Os permissivos e alarmes devem seguir a matriz de causa e efeito; não devem ser inibidos para manter a produção.",
        "A recuperação é calculada por R = 100 × Qp/Qf, em que Qp é a vazão de permeado e Qf a alimentação. O balanço hidráulico, em regime estável e sem outras derivações, é Qf = Qp + Qc, sendo Qc o concentrado. A rejeição de sais é 100 × (1 − Cp/Cf), utilizando concentrações comparáveis.",
        "A tela histórica do Train B mostra recuperação de 40,56% e pressão de alimentação das membranas de 7.230 kPa(g), equivalente a 72,3 bar(g). Esses registros ilustram a operação de um equipamento específico e não estabelecem setpoints para outras unidades. Para avaliar tendências, normalizar vazão, passagem de sais e perda de carga conforme temperatura, pressão e salinidade."
      ],
      [
        "6. CIP e flushing",
        "O CIP (Cleaning in Place) é a limpeza química das membranas sem remoção dos elementos. A solução circula pelo circuito de limpeza para remover depósitos minerais, orgânicos ou biológicos. A seleção do produto, sequência, pH, temperatura, vazão e duração depende do contaminante e da compatibilidade com a membrana [1,2].",
        "O flushing é uma lavagem hidráulica, normalmente com permeado sem cloro, destinada a deslocar água salgada residual. Na unidade original, o tanque CIP também armazena água para flushing automático ou manual. O tanque deve estar livre de resíduos químicos antes de servir a essa função. A sequência de lavagem na partida, parada ou preservação depende do fabricante.",
        "Como referência de manutenção por condição, a DuPont recomenda avaliar limpeza quando a produção normalizada cair 10%, a passagem normalizada de sais aumentar 5–10% ou a perda de carga normalizada aumentar 10–15% [2]. Não se deve aguardar uma perda extrema de produção. Após o CIP, enxaguar e desviar o permeado até atender aos critérios de liberação. Resíduos químicos devem seguir o procedimento ambiental da unidade."
      ],
      [
        "7. Diagnóstico de falhas",
        "Baixa pressão na sucção da bomba de alta pressão: verificar diferencial dos filtros, pressão da fonte, alinhamento de válvulas, bomba de alimentação e entrada de ar. Substituir cartuchos conforme condição e procedimento.",
        "Alta pressão na descarga: verificar restrições no concentrado, posição das válvulas, referência e realimentação do VFD, instrumentos e perda de carga dos vasos. Se houver evidência de depósitos, avaliar CIP; flushing não substitui limpeza química de incrustações aderidas.",
        "Alta condutividade do permeado: confirmar leitura com instrumento independente e verificar temperatura, salinidade de alimentação e recuperação. Comparar a qualidade por vaso, quando houver pontos de amostragem. Investigar oxidação, danos nas membranas, conectores, adaptadores e O-rings. Ruído não confirma ruptura de membrana.",
        "ORP elevado: confirmar a medição e o residual de oxidantes; verificar concentração do reagente, nível do tanque, bomba dosadora, injeção e mistura. Coordenar ajustes com o responsável pelo pré-tratamento, sem ultrapassar os limites aprovados.",
        "Antes de abrir vasos ou intervir em bombas e tubulações, aplicar bloqueio e etiquetagem (LOTO), isolamento, drenagem e verificação de ausência de pressão. Para produtos químicos, seguir a ficha de segurança e os procedimentos da unidade."
      ],
      [
        "8. Interpretação das condições internas",
        "A redução da vazão normalizada de permeado pode indicar scaling, fouling ou compactação. Uma queda de vazão bruta também pode decorrer de menor temperatura ou pressão. A elevação da perda de carga sugere obstrução dos canais, mas não identifica isoladamente o contaminante.",
        "O aumento da vazão de permeado associado à piora da rejeição pode indicar dano químico ou mecânico. A redução do rejeito com permeado constante exige verificar a alimentação, o balanço de vazões e os instrumentos; não comprova falha de O-rings ou brine seal. O-ring defeituoso pode contaminar diretamente o permeado, enquanto o brine seal danificado favorece bypass externo ao elemento.",
        "O diagnóstico deve combinar tendências normalizadas, amostras por vaso, histórico químico e inspeção quando necessária. A identificação precoce de desvios protege a disponibilidade da unidade e reduz o custo de manutenção."
      ],
      [
        "Conclusão",
        "A confiabilidade das unidades de osmose reversa depende da integração entre pré-tratamento, controle hidráulico, integridade das membranas e pós-tratamento. O acompanhamento sistemático dos parâmetros e a manutenção por condição permitem identificar degradações antes que comprometam a produção e a qualidade da água a bordo."
      ],
      [
        "Referências",
        "[1] DuPont FilmTec. Reverse Osmosis/Nanofiltration Membranes Technical Manual, rev. 19, fevereiro de 2026. https://www.dupont.com/content/dam/water/amer/us/en/water/public/documents/en/RO-NF-FilmTec-Manual-45-D01504-en.pdf",
        "[2] DuPont FilmTec. Cleaning Procedures for FilmTec Elements, rev. 13, fevereiro de 2026. https://www.dupont.com/content/dam/water/amer/us/en/water/public/documents/en/RO-NF-FilmTec-Cleaning-Procedures-Manual-Exc-45-D01696-en.pdf",
        "[3] OMS. Guidelines for drinking-water quality, 4ª edição com adendos: aspectos de aceitabilidade. https://cdn.who.int/media/docs/default-source/wash-documents/water-safety-and-quality/dwq-guidelines-4/gdwq_4ed_with_third-addenda_acceptability-aspects.pdf",
        "Nota: manual específico da instalação não fornecido; parâmetros históricos não confirmados como ajustes de fábrica."
      ]
    ],
    "figures": {
      "0": { "src": "assets/osmose-000.jpg", "caption": "Unidade de osmose reversa. Acervo da publicação original." },
      "1": { "src": "assets/osmose-001.jpg", "caption": "Elemento em corte, com conectores, O-rings e brine seal. Imagem reproduzida do artigo original, com fonte primária não identificada." },
      "4": { "src": "assets/osmose-002.jpg", "caption": "IHM histórica do Train B em operação. Registro da publicação original." },
      "5": { "src": "assets/osmose-003.jpg", "caption": "Tela de CIP e flushing com os parâmetros históricos da unidade." }
    },
    "download": "assets/Osmose_Reversa_Sobre_os_Mares.pdf",
    "cta": "Baixar artigo em PDF"
  },
  {
    type: "manuais",
    title: "Manual de bombas centrífugas da SHINKO",
    label: "Manual de equipamento",
    subject: "Sistemas auxiliares",
    url: "https://drive.google.com/file/d/149-jaJo4pAlBs47swucjjnA9mU_tHdvW/view?usp=sharing",
    cta: "Abrir no Google Drive"
  },
  {
    type: "downloads",
    title: "E-book sobre bombas centrífugas do canal Sobre os Mares",
    label: "E-book",
    subject: "Sistemas auxiliares",
    url: "https://drive.google.com/file/d/1vWbtc5ZeHIRaON_ZB0eZ_VLNdRiBXrfy/view?usp=drivesdk",
    cta: "Abrir no Google Drive"
  },
  {
    type: "downloads",
    title: "Simulador Kongsberg completo",
    label: "Simulador · RAR",
    url: "https://drive.google.com/file/d/1buQ4YWQsI3Dynb8RXYjO9JFs4EjmsX5B/view?usp=sharing",
    cta: "Abrir no Google Drive"
  },
  {
    type: "downloads",
    title: "Simulador de vapor completo",
    label: "Simulador · EXE",
    subject: "Sistemas auxiliares",
    url: "https://drive.google.com/file/d/1mdEGiYiwZsu1yKDvJyerZ0fvaEj0PI8g/view?usp=sharing",
    cta: "Abrir no Google Drive"
  },
  {
    type: "manuais",
    title: "Manual de turbinas e bombas de carga da SHINKO",
    label: "Manual de equipamento",
    subject: "Sistemas auxiliares",
    url: "https://drive.google.com/file/d/11QTGyKFHATZk2t797rN3LqpeVcyLEqjS/view?usp=drivesdk",
    cta: "Abrir no Google Drive"
  },
  {
    type: "manuais",
    title: "Manual de tratamento de água Drew Marine",
    label: "Manual técnico",
    subject: "Sistemas auxiliares",
    url: "https://drive.google.com/file/d/11sreij2G_giWj-xcjt-fUtz33YSvfnKW/view?usp=drivesdk",
    cta: "Abrir no Google Drive"
  },
  {
    type: "manuais",
    title: "Manual de operação do destilador Alfa Laval – Unitest",
    label: "Manual de operação",
    subject: "Sistemas auxiliares",
    url: "https://drive.google.com/file/d/1dijAzXB6OAiMeqxoESiyi6k3vGQrqXIb/view?usp=sharing",
    cta: "Abrir no Google Drive"
  },
  {
    type: "manuais",
    title: "Manual e catálogo do destilador Sasakura",
    label: "Manual e catálogo",
    subject: "Sistemas auxiliares",
    url: "https://drive.google.com/file/d/1vwnELCsIMFf20WtDYrC-HgXSigVZKQxD/view?usp=sharing",
    cta: "Abrir no Google Drive"
  },
  {
    type: "manuais",
    title: "Manual do purificador GEA Westfalia",
    label: "Manual de equipamento",
    subject: "Sistemas auxiliares",
    url: "https://drive.google.com/file/d/1AuxDwO3gjsAxJa31OtDxP7zlaEzqIq18/view?usp=sharing",
    cta: "Abrir no Google Drive"
  },
  {
    type: "manuais",
    title: "Manual do sistema de carga da Hyundai",
    label: "Manual de sistema",
    subject: "Sistemas auxiliares",
    url: "https://drive.google.com/file/d/1agfkVbMtpX0oI5yN9rrTKTf06kXY3NdF/view?usp=sharing",
    cta: "Abrir no Google Drive"
  },
  {
    type: "manuais",
    title: "Ficha técnica de bombas de carga da SHINKO (data sheet)",
    label: "Ficha técnica",
    subject: "Sistemas auxiliares",
    url: "https://drive.google.com/file/d/192CvjGES9Jv2DMcL4BldHMfyAeu6zwTQ/view?usp=sharing",
    cta: "Abrir no Google Drive"
  },
  {
    type: "downloads",
    title: "Catálogo Marine Stores Guide – código IMPA",
    label: "Catálogo",
    subject: "Manutenção",
    url: "https://drive.google.com/file/d/1ULSUF2LxYoZQegQs9LL49AZHSmmnPs3V/view?usp=sharing",
    cta: "Abrir no Google Drive"
  },
  {
    type: 'cursos', subject: 'Manutenção', title: 'Fundamentos da ronda de máquinas',
    summary: 'Três módulos de autoestudo sobre observação, tendências e passagem de serviço.',
    sections: [
      ['Módulo 1 — Conheça o circuito', 'Escolha um sistema, localize seus equipamentos no desenho e marque no fluxograma os pontos onde os parâmetros são acompanhados. Exercício: descreva a função de uma bomba, seu acionador e seus instrumentos em uma frase cada.'],
      ['Módulo 2 — Registre a condição', 'Monte uma tabela com horário, TAG, condição de carga e leitura. Exercício: compare duas rondas em cargas diferentes e indique quais comparações precisam de mais contexto.'],
      ['Módulo 3 — Prepare a passagem de serviço', 'Organize cada anotação em condição observada, evidência, comunicação e pendência. Exercício: transforme “bomba com ruído” em uma anotação com hora, equipamento, situação e próximo responsável.']
    ]
  },
  {
    type: 'videos', subject: 'Sistemas auxiliares', title: 'Hidráulica e pneumática marítima',
    summary: 'Seleção externa da Marine Learn sobre componentes, circuitos e leitura de sistemas.',
    url: 'https://www.youtube.com/@MarineLearnIN/search?query=hydraulics', cta: 'Ver vídeos no YouTube'
  },
  {
    type: 'manuais', subject: 'Geração elétrica', title: 'Woodward 2301A · Manual 82389',
    summary: 'PDF em inglês sobre controle de velocidade e divisão de carga nas séries 9905/9907. Revisão U.',
    url: woodward, cta: 'Abrir PDF oficial'
  },
  {
    type: 'diagnosticos',
    subject: 'Geração elétrica',
    title: 'Falha no sistema de resfriamento de motores diesel marítimos',
    summary: 'Um gerador desligou por alta temperatura da água de camisas. Um segundo atingiu 103 °C sem atuação do shutdown.',
    sections: [
      ['Contexto do sistema', 'O circuito HT-JCW retira calor das camisas dos cilindros. Em uma configuração central típica, o calor passa do circuito HT ao circuito LT e daí à água do mar pelo trocador central. O diagrama do PDF ilustra esse princípio.'],
      ['Sequência da ocorrência', 'O gerador 1 sofreu um TRIP por alta temperatura da água de camisas, associado à perda de modulação da válvula de três vias. A válvula não respondeu ao sinal da controladora pneumática Nakakita nem ao teste pneumático direto. O gerador 3 atingiu 103 °C e continuou em operação devido à falha do comando de shutdown. A causa dessa falha de proteção ficou em aberto.'],
      ['Intervenção registrada', 'Na ocorrência, o comando pneumático foi desconectado para manter a válvula na posição fail-open. Os geradores 1 e 3 permaneceram a 74 °C e 76 °C, respectivamente, por cerca de seis horas. Posteriormente, as temperaturas subiram de forma controlada para 76 °C e 79 °C. A posição fail-open exige confirmação da rota hidráulica. A intervenção é um registro histórico do caso.'],
      ['Condições agravantes', 'Uma caixa de mar estava tamponada, a outra apresentava obstrução e o trocador central apresentava incrustação. A capacidade de remoção de calor ficou comprometida. Os sistemas HVAC da sala de compressores e da acomodação também operavam próximos dos limites.'],
      ['Evidências de instrumentação', 'No cilindro 4 do gerador 3, o supervisório indicou 773 °C na exaustão, enquanto o registro local indicava 320 °C. Os horários dos registros não permitem confirmar que as medições foram simultâneas. Os 773 °C permanecem como indicação a investigar. A medição infravermelha de 75,3 °C registrada nas fotos corresponde à superfície observada. O PDF reúne as leituras por cilindro, as telas e as fotos de campo.'],
      ['Diagnóstico e lições aprendidas', 'A investigação deixou em aberto a causa raiz da perda de modulação e da falha de shutdown. As frentes de análise incluem o controle pneumático e o curso da válvula, a capacidade de troca térmica, a confiabilidade das medições e a cadeia de proteção. A redução de temperatura após a intervenção mostra a resposta do sistema naquele período. Confirmar a causa raiz exige evidências adicionais.']
    ],
    download: 'assets/Sobre_os_Mares_Estudo_de_Caso_Resfriamento.pdf',
    cta: 'Baixar estudo de caso em PDF'
  },
  {
    type: 'videos', subject: 'Motores diesel', title: 'Motores marítimos e equipamentos de bordo',
    summary: 'Canal Engine Room Academy em inglês, com aulas sobre propulsão, auxiliares e geração.',
    url: 'https://www.youtube.com/@EngineRoomAcademyME/videos', cta: 'Ver vídeos no YouTube'
  },
  {
    type: 'cursos', subject: 'Sistemas auxiliares', title: 'Leitura de fluxogramas de bordo',
    summary: 'Trilha de autoestudo para seguir o percurso do fluido e relacionar desenho e instalação.',
    sections: [
      ['Módulo 1 — Identifique os símbolos', 'Escolha um desenho aprovado para estudo e consulte a legenda. Faça uma lista de símbolos de equipamentos, válvulas e instrumentos que aparecem nele.'],
      ['Módulo 2 — Siga o fluxo', 'Identifique a origem e o destino do fluido. Acompanhe as setas, as derivações e as referências de continuidade para outras folhas.'],
      ['Módulo 3 — Organize a verificação', 'Selecione três TAGs do desenho e liste as informações que você usaria para identificá-los em campo. Registre eventuais divergências pelo fluxo de revisão documental da unidade.']
    ]
  },
  {
    type: 'recursos', subject: 'Segurança', title: 'Glossário de bordo',
    summary: 'Siglas comuns de segurança, automação e operação offshore.',
    sections: [
      ['FPSO', 'Unidade flutuante de produção, armazenamento e transferência.'],
      ['POB', 'Persons on board. Total de pessoas a bordo.'],
      ['QCV', 'Quick-closing valve. Válvula de fechamento rápido.'],
      ['P&ID', 'Piping and instrumentation diagram. Diagrama que representa tubulações, equipamentos e instrumentação.'],
      ['PMS', 'Power management system, no contexto de geração elétrica. Em manutenção, a mesma sigla pode indicar planned maintenance system.']
    ]
  }
];
const channelEntries = channelVideos.map(video => ({
  ...video,
  type: 'videos',
  summary: 'Canal Sobre os Mares',
  url: 'https://www.youtube.com/watch?v=' + video.videoId
}));

const nav = document.querySelector('#nav');
const filterBar = document.querySelector('#filters');
const topicBar = document.querySelector('#topics');
const search = document.querySelector('#search');
const shelf = document.querySelector('#acervo');
const cards = document.querySelector('#cards');
const detail = document.querySelector('#detail');
const body = document.querySelector('#detail-body');
let subject = '';

function make(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function currentType() {
  const value = location.hash.slice(1);
  return Object.hasOwn(types, value) ? value : 'todos';
}

function externalLink(url, label, className) {
  const link = make('a', label, className);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function downloadLink(entry, className) {
  const link = make('a', entry.cta, className);
  link.href = entry.download;
  link.download = '';
  return link;
}

function openEntry(entry) {
  const title = make('h2', entry.title);
  title.id = 'detail-title';
  body.replaceChildren(make('p', labels[entry.type] + ' · ' + entry.subject, 'meta'), title, make('p', entry.summary));
  if (entry.author) body.append(make('p', entry.author, 'byline'));
  for (const [index, [heading, ...paragraphs]] of entry.sections.entries()) {
    body.append(make('h3', heading));
    for (const paragraph of paragraphs) {
      const linkStart = paragraph.indexOf('https://');
      if (linkStart < 0) {
        body.append(make('p', paragraph));
      } else {
        const reference = make('p');
        reference.append(externalLink(paragraph.slice(linkStart), paragraph.slice(0, linkStart).trim()));
        body.append(reference);
      }
    }
    const illustration = entry.figures?.[index];
    if (illustration) {
      const { src, caption } = illustration;
      const figure = make('figure');
      const image = make('img');
      image.src = src;
      image.alt = caption;
      figure.append(image, make('figcaption', caption));
      body.append(figure);
    }
  }
  if (entry.url) body.append(externalLink(entry.url, entry.cta, 'button'));
  if (entry.download) body.append(downloadLink(entry, 'button'));
  detail.showModal();
}

function openVideo(entry) {
  const title = make('h2', entry.title);
  title.id = 'detail-title';
  const player = make('iframe', '', 'video-player');
  player.src = 'https://www.youtube-nocookie.com/embed/' + entry.videoId + '?autoplay=1';
  player.title = entry.title;
  player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.allowFullscreen = true;
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  body.replaceChildren(title, player, externalLink(entry.url, 'Assistir no YouTube'));
  detail.showModal();
}

function makeVideoCard(entry) {
  const card = make('article', '', 'card video-card');
  const thumbnail = make('img', '', 'video-thumbnail');
  thumbnail.src = 'https://i.ytimg.com/vi/' + entry.videoId + '/mqdefault.jpg';
  thumbnail.alt = '';
  thumbnail.loading = 'lazy';
  thumbnail.width = 320;
  thumbnail.height = 180;
  const meta = [entry.summary, entry.duration].filter(Boolean).join(' · ');
  const button = make('button', 'Assistir no site');
  button.setAttribute('aria-label', 'Assistir no site: ' + entry.title);
  button.onclick = () => openVideo(entry);
  card.append(thumbnail, make('p', meta, 'meta'), make('h3', entry.title), button);
  return card;
}

function makeDriveActions(entry) {
  const actions = make('div', '', 'drive-actions');
  const open = make('a', entry.cta);
  open.href = entry.url;
  open.target = '_top';

  const address = make('input', '', 'drive-address');
  address.type = 'url';
  address.value = entry.url;
  address.readOnly = true;
  address.hidden = true;
  address.setAttribute('aria-label', 'Endereço do arquivo no Google Drive');

  const copy = make('button', 'Copiar link');
  copy.type = 'button';
  const status = make('span', '', 'drive-status');
  status.setAttribute('role', 'status');
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(entry.url);
      status.textContent = 'Link copiado.';
    } catch {
      address.hidden = false;
      address.focus();
      address.select();
      status.textContent = 'Copie o endereço selecionado e abra no navegador.';
    }
  };
  actions.append(open, copy, address, status);
  return actions;
}

function makeCard(entry) {
  if (entry.videoId) return makeVideoCard(entry);
  const card = make('article', '', 'card');
  const meta = [entry.label ?? labels[entry.type], entry.subject].filter(Boolean).join(' · ');
  card.append(make('p', meta, 'meta'), make('h3', entry.title));
  if (entry.summary) card.append(make('p', entry.summary));
  if (entry.articlePage) {
    const link = make('a', 'Ler artigo');
    link.href = entry.articlePage;
    card.append(link, downloadLink(entry));
  } else if (entry.sections) {
    const actions = {
      artigos: 'Ler artigo',
      cursos: 'Abrir os módulos',
      diagnosticos: 'Ler estudo de caso',
      recursos: 'Consultar glossário'
    };
    const button = make('button', actions[entry.type]);
    button.onclick = () => openEntry(entry);
    card.append(button);
    if (entry.download) card.append(downloadLink(entry));
  } else if (entry.download) {
    card.append(downloadLink(entry));
  } else if (entry.url?.startsWith('https://drive.google.com/')) {
    card.append(makeDriveActions(entry));
  } else {
    card.append(externalLink(entry.url, entry.cta));
  }
  return card;
}

function normalize(text) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

function render() {
  const active = currentType();
  const terms = normalize(search.value).trim().split(/\s+/);
  const catalog = active === 'videos' ? [...channelEntries, ...entries] : [...entries, ...channelEntries];
  const visible = catalog.filter(entry => {
    const searchable = normalize([entry.title, entry.subject, entry.summary, entry.label ?? labels[entry.type], entry.sections?.flat().join(' ')].join(' '));
    const matchesType = active === 'todos' || active === entry.type;
    return matchesType &&
      (!subject || subject === entry.subject) &&
      terms.every(term => searchable.includes(term));
  });

  for (const button of filterBar.children) button.setAttribute('aria-pressed', String(button.dataset.type === active));
  for (const button of topicBar.children) button.setAttribute('aria-pressed', String(button.textContent === subject));
  for (const link of nav.children) {
    if (link.hash === location.hash || (link.hash === '#inicio' && !location.hash)) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  document.querySelector('#channel-info').hidden = active !== 'videos';
  document.querySelector('#section-title').textContent = active === 'todos' ? 'Acervo técnico' : types[active];
  document.querySelector('#count').textContent = visible.length + (visible.length === 1 ? ' conteúdo' : ' conteúdos') + (subject ? ' · ' + subject : '');
  const emptyMessage = active === 'downloads' && !catalog.some(entry => entry.type === 'downloads')
    ? 'Nenhum arquivo disponível para download.'
    : 'Nenhum conteúdo encontrado. Experimente outro termo ou filtro.';
  cards.replaceChildren(...(visible.length ? visible.map(makeCard) : [make('p', emptyMessage, 'empty')]));
}

function chooseType(type) {
  const hash = '#' + type;
  if (location.hash !== hash) location.hash = hash;
  else render();
  shelf.scrollIntoView();
}

const home = make('a', 'Início');
home.href = '#inicio';
nav.append(home);
for (const [type, label] of Object.entries(types)) {
  const button = make('button', label, 'filter');
  button.dataset.type = type;
  button.onclick = () => chooseType(type);
  filterBar.append(button);
  if (type === 'todos') continue;
  const link = make('a', label);
  link.href = '#' + type;
  link.addEventListener('click', event => {
    event.preventDefault();
    subject = '';
    search.value = '';
    chooseType(type);
  });
  nav.append(link);
}
for (const topic of subjects) {
  const button = make('button', topic);
  button.onclick = () => {
    subject = subject === topic ? '' : topic;
    search.value = '';
    chooseType('todos');
  };
  topicBar.append(button);
}

detail.addEventListener('close', () => {
  if (!detail.open) body.replaceChildren();
});
search.addEventListener('input', render);
window.addEventListener('hashchange', () => {
  render();
  if (Object.hasOwn(types, location.hash.slice(1))) shelf.scrollIntoView();
});
render();
if (Object.hasOwn(types, location.hash.slice(1))) shelf.scrollIntoView();

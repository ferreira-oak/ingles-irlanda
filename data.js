const COURSE_DATA = {
  survivalPhrases: [
    { en: "Sorry, could you repeat that, please?", pt: "Desculpe, poderia repetir?" },
    { en: "Could you speak more slowly, please?", pt: "Poderia falar mais devagar?" },
    { en: "I don't understand.", pt: "Eu não entendo." },
    { en: "What does this mean?", pt: "O que isso significa?" },
    { en: "How do you spell that?", pt: "Como se soletra isso?" },
    { en: "Could you help me, please?", pt: "Poderia me ajudar?" },
    { en: "I'm looking for this address.", pt: "Estou procurando este endereço." },
    { en: "Is this the right bus?", pt: "Este é o ônibus certo?" },
    { en: "Can I pay by card?", pt: "Posso pagar com cartão?" },
    { en: "Could I have a receipt, please?", pt: "Poderia me dar um recibo?" },
    { en: "I have a reservation under...", pt: "Tenho uma reserva em nome de..." },
    { en: "I'm here to study English.", pt: "Estou aqui para estudar inglês." },
    { en: "I need to make an appointment.", pt: "Preciso marcar um horário." },
    { en: "I don't feel well.", pt: "Não estou me sentindo bem." },
    { en: "Could you show me on the map?", pt: "Poderia me mostrar no mapa?" }
  ],

  speakingTestModels: [
    {
      question: "Tell me about yourself.",
      answer: "My name is Jefferson. I'm from Brazil and I live in Brasília. I'm learning English because I want to study in Ireland."
    },
    {
      question: "What do you do?",
      answer: "I work as an IT support analyst. (Ou: I'm a student.)"
    },
    {
      question: "Why are you visiting Ireland?",
      answer: "I'm here to study English. My course is in Dublin."
    },
    {
      question: "Where are you staying?",
      answer: "I'm staying at [nome ou endereço real da acomodação]."
    },
    {
      question: "What are your plans?",
      answer: "I'm going to study English, meet new people and explore Dublin."
    },
    {
      question: "What did you do yesterday?",
      answer: "Yesterday, I worked, had dinner and studied English."
    }
  ],

  weeks: {
    1: {
      title: "Semana 1 — Quem sou eu e minha rotina",
      goal: "Apresentar-se, falar de onde vem, descrever a rotina, gostos e atividades habituais.",
      patterns: [
        { pattern: "I am...", example: "I am Brazilian. / I am a student." },
        { pattern: "I live in...", example: "I live in Brasília." },
        { pattern: "I work as...", example: "I work as a support analyst." },
        { pattern: "I work at/in...", example: "I work at a hospital. / I work in an office." },
        { pattern: "I like + noun / -ing", example: "I like music. / I like walking." },
        { pattern: "Every day, I...", example: "Every day, I study English." }
      ],
      vocabulary: "first name — primeiro nome • surname — sobrenome • Brazilian — brasileiro(a) • address — endereço • single — solteiro(a) • married — casado(a) • usually — geralmente • sometimes — às vezes • always — sempre • free time — tempo livre",
      days: [
        {
          title: "Apresentação pessoal",
          situation: "Cumprimente alguém e diga nome, idade, nacionalidade e cidade.",
          pattern: "I am... / My name is...",
          phrase: "Hello. My name is Jefferson. I'm 31 years old. I'm Brazilian. I live in Brasília.",
          exercise: "Complete: My name ___ Jefferson. I ___ Brazilian. I ___ in Brazil.",
          answer: "is; am; live",
          homework: "Grave uma apresentação de 30 segundos sem ler."
        },
        {
          title: "Países, cidades e origem",
          situation: "Explique de onde você é e onde mora.",
          pattern: "I'm from... / I live in...",
          phrase: "I'm from Brazil. I live in Brasília, but I'm going to Ireland for an English course.",
          exercise: "Complete: I'm ___ Brazil. I live ___ Brasília.",
          answer: "from; in",
          homework: "Fale por 45 segundos sobre sua cidade."
        },
        {
          title: "Profissão e estudos",
          situation: "Explique sua profissão ou curso sem entrar em detalhes técnicos.",
          pattern: "I work as... / I study...",
          phrase: "I work in an office and I study English every day.",
          exercise: "Complete: I work ___ a support analyst. I ___ English.",
          answer: "as; study",
          homework: "Explique em 30 segundos o que você faz no dia a dia."
        },
        {
          title: "Minha rotina diária",
          situation: "Conte sua rotina de manhã, tarde e noite.",
          pattern: "Every day, I... / I usually...",
          phrase: "Every day, I wake up at seven, have breakfast and go to work.",
          exercise: "Complete: Every day, I ___ breakfast. I usually ___ at seven.",
          answer: "have; wake up",
          homework: "Descreva sua rotina diária em voz alta sem ler."
        },
        {
          title: "Gostos e tempo livre",
          situation: "Fale sobre hobbies, comidas e atividades no tempo livre.",
          pattern: "I like... / In my free time, I...",
          phrase: "I like listening to music and walking in the park in my free time.",
          exercise: "Complete: I ___ music. In my free ___, I watch movies.",
          answer: "like; time",
          homework: "Fale sobre três coisas que você gosta de fazer."
        },
        {
          title: "Família e amigos",
          situation: "Apresente um familiar ou amigo.",
          pattern: "This is my... / He/She is...",
          phrase: "This is my brother. He is 30 years old and he lives in São Paulo.",
          exercise: "Complete: This is ___ brother. ___ is 30 years old.",
          answer: "my; He",
          homework: "Apresente duas pessoas da sua família em inglês."
        },
        {
          title: "Revisão e mini conversa",
          situation: "Faça uma conversa de um minuto sobre você.",
          pattern: "Tell me about yourself.",
          phrase: "Hi, I'm Jefferson. I'm from Brazil, I live in Brasília and I'm learning English to study in Ireland.",
          exercise: "Responda em voz alta: Where are you from? What do you do?",
          answer: "Resposta pessoal usando 'I'm from...' e 'I work as... / I'm a student.'",
          homework: "Grave um áudio de 1 minuto juntando apresentação, rotina e gostos."
        }
      ],
      weeklyTest: {
        partC: [
          { q: "Complete: I ___ from Brazil.", a: "am" },
          { q: "Complete: I ___ in Brasília.", a: "live" },
          { q: "Complete: Every day, I ___ English.", a: "study" }
        ]
      }
    },

    2: {
      title: "Semana 2 — Perguntas, pedidos simples e conversa social",
      goal: "Fazer perguntas básicas, responder com clareza e manter conversas curtas com colegas, funcionários e anfitriões.",
      patterns: [
        { pattern: "Do you...?", example: "Do you speak English?" },
        { pattern: "Where do you...?", example: "Where do you live?" },
        { pattern: "What time do you...?", example: "What time do you start work?" },
        { pattern: "Can you...?", example: "Can you repeat that, please?" },
        { pattern: "Could I...?", example: "Could I have some water, please?" },
        { pattern: "How often do you...?", example: "How often do you go there?" }
      ],
      vocabulary: "please — por favor • thank you — obrigado(a) • sorry — desculpe • excuse me — com licença • repeat — repetir • slowly — devagar • spell — soletrar • mean — significar • near — perto • available — disponível",
      days: [
        {
          title: "Cumprimentar e iniciar conversa",
          situation: "Conheça um colega na escola.",
          pattern: "Hi, how are you? / Nice to meet you.",
          phrase: "Hi, I'm Jefferson. Nice to meet you. Where are you from?",
          exercise: "Organize: you / are / where / from?",
          answer: "Where are you from?",
          homework: "Inicie uma conversa de cinco falas com um colega imaginário."
        },
        {
          title: "Perguntas sobre rotina e gostos",
          situation: "Pergunte sobre estudos, trabalho e tempo livre de outra pessoa.",
          pattern: "Do you...? / What do you...?",
          phrase: "Do you live near the school? What do you do in your free time?",
          exercise: "Complete: ___ you speak Spanish? Where ___ you work?",
          answer: "Do; do",
          homework: "Faça cinco perguntas para conhecer um colega de classe."
        },
        {
          title: "Perguntar lugares e horários",
          situation: "Pergunte onde fica um local ou que horas algo começa.",
          pattern: "Where is...? / What time...?",
          phrase: "Excuse me, where is the nearest supermarket? What time does the class start?",
          exercise: "Complete: ___ is the nearest supermarket? ___ time is it?",
          answer: "Where; What",
          homework: "Faça seis perguntas úteis para a vida em Dublin."
        },
        {
          title: "Pedir para repetir ou falar devagar",
          situation: "Lide com uma conversa que não entendeu.",
          pattern: "Can you repeat that, please?",
          phrase: "Sorry, could you say that again, please? Could you speak more slowly?",
          exercise: "Complete: Could you ___ that, please?",
          answer: "repeat",
          homework: "Pratique três maneiras educadas de pedir repetição."
        },
        {
          title: "Pedidos educados",
          situation: "Peça água, café ou ajuda.",
          pattern: "Can I have...? / Could I get...?",
          phrase: "Could I have a coffee, please? Can I have the bill?",
          exercise: "Complete: Could I ___ some water, please?",
          answer: "have",
          homework: "Pratique cinco pedidos educados usando 'Could I have...'."
        },
        {
          title: "Soletrar e confirmar informações",
          situation: "Confirme nome, endereço ou reserva.",
          pattern: "How do you spell that?",
          phrase: "My surname is Ferreira. F-E-R-R-E-I-R-A. Could you spell your name, please?",
          exercise: "Complete: How ___ you spell that?",
          answer: "do",
          homework: "Soletre seu nome e sobrenome em voz alta."
        },
        {
          title: "Revisão: conversa social",
          situation: "Converse com um colega novo por dois minutos.",
          pattern: "Questions and short answers",
          phrase: "Hi! Are you a new student? Yes, I am. Where are you from? I'm from Brazil.",
          exercise: "Responda: Do you study English? Does your friend work?",
          answer: "Yes, I do / No, I don't; Yes, he does / No, he doesn't.",
          homework: "Grave uma conversa simulada de dois minutos."
        }
      ],
      weeklyTest: {
        partC: [
          { q: "Complete: ___ you live near here?", a: "Do" },
          { q: "Complete: Could you speak more ___, please?", a: "slowly" },
          { q: "Complete: How ___ you spell your surname?", a: "do" }
        ]
      }
    },

    3: {
      title: "Semana 3 — Sobrevivência na viagem: aeroporto e chegada",
      goal: "Passar por situações comuns de viagem: aeroporto, imigração, bagagem, transporte e check-in.",
      patterns: [
        { pattern: "I'm here to...", example: "I'm here to study English." },
        { pattern: "I'm staying at...", example: "I'm staying at a hostel." },
        { pattern: "I have a reservation.", example: "I have a reservation under Jefferson." },
        { pattern: "Where can I...?", example: "Where can I get a taxi?" },
        { pattern: "My bag is...", example: "My bag is missing." },
        { pattern: "I need help with...", example: "I need help with my luggage." }
      ],
      vocabulary: "boarding pass — cartão de embarque • passport — passaporte • luggage — bagagem • suitcase — mala • backpack — mochila • arrival — chegada • departure — partida • reservation — reserva • hostel — hostel • customs — alfândega",
      days: [
        {
          title: "No aeroporto",
          situation: "Encontre o portão de embarque e peça orientação.",
          pattern: "Where is...? / I need to...",
          phrase: "Excuse me, where is gate twenty? I need to find my boarding gate.",
          exercise: "Complete: Where ___ the check-in desk?",
          answer: "is",
          homework: "Pratique pedir informações sobre portão e voo."
        },
        {
          title: "Imigração: motivo da viagem",
          situation: "Explique o motivo da viagem com respostas verdadeiras e curtas.",
          pattern: "I'm here to... / I'm going to...",
          phrase: "I'm here to study English. My course starts in February. I'm staying in Dublin.",
          exercise: "Complete: I'm ___ to study English.",
          answer: "here",
          homework: "Responda em voz alta: Why are you visiting Ireland? How long are you staying?"
        },
        {
          title: "Imigração: documentos e hospedagem",
          situation: "Apresente carta da escola, passagem de volta e endereço.",
          pattern: "Here is my... / I'm staying at...",
          phrase: "Here is my passport and my school letter. I'm staying at a host family in Dublin.",
          exercise: "Complete: I'm ___ at a hostel.",
          answer: "staying",
          homework: "Pratique apresentar seus documentos em inglês com frases curtas."
        },
        {
          title: "Bagagem e problemas na esteira",
          situation: "Explique problema com mala ou bagagem de mão.",
          pattern: "My bag is... / I lost my...",
          phrase: "Excuse me, my bag is missing. It is a large black suitcase.",
          exercise: "Complete: My bag ___ missing.",
          answer: "is",
          homework: "Simule uma reclamação sobre bagagem extraviada."
        },
        {
          title: "Transporte do aeroporto",
          situation: "Pergunte sobre ônibus, trem, táxi e destino.",
          pattern: "Where can I get...? / Does this bus go to...?",
          phrase: "Where can I get a bus to the city centre? Does this bus go to O'Connell Street?",
          exercise: "Complete: Where ___ I get a taxi?",
          answer: "can",
          homework: "Pergunte como chegar do aeroporto ao centro de Dublin."
        },
        {
          title: "Check-in na acomodação",
          situation: "Faça check-in no hotel, hostel ou casa de família.",
          pattern: "I have a reservation under...",
          phrase: "Hello, I have a reservation under Jefferson. What time is breakfast?",
          exercise: "Complete: I ___ a reservation under my name.",
          answer: "have",
          homework: "Simule o check-in perguntando sobre Wi-Fi e chave."
        },
        {
          title: "Revisão: chegada completa",
          situation: "Simule todo o trajeto desde a imigração até o check-in.",
          pattern: "Airport to accommodation",
          phrase: "I'm here to study English. Where can I get a bus? Hello, I have a reservation.",
          exercise: "Traduza: Estou aqui para estudar inglês e tenho uma reserva.",
          answer: "I'm here to study English and I have a reservation.",
          homework: "Grave um áudio de 90 segundos simulando sua chegada em Dublin."
        }
      ],
      weeklyTest: {
        partC: [
          { q: "Complete: I'm ___ to study English.", a: "here" },
          { q: "Complete: My suitcase ___ missing.", a: "is" },
          { q: "Complete: I have a ___ under Jefferson.", a: "reservation" }
        ]
      }
    },

    4: {
      title: "Semana 4 — Comida, compras e dinheiro",
      goal: "Pedir comida, entender preços, comprar itens básicos e resolver pagamentos.",
      patterns: [
        { pattern: "I'd like...", example: "I'd like a chicken sandwich, please." },
        { pattern: "How much is...?", example: "How much is this?" },
        { pattern: "Do you have...?", example: "Do you have this in medium?" },
        { pattern: "Can I pay by...?", example: "Can I pay by card?" },
        { pattern: "To eat in or take away?", example: "To take away, please." },
        { pattern: "I'm looking for...", example: "I'm looking for a SIM card." }
      ],
      vocabulary: "menu — cardápio • bill — conta • receipt — recibo • cash — dinheiro em espécie • card — cartão • change — troco • size — tamanho • cheap — barato • expensive — caro • queue — fila",
      days: [
        {
          title: "No café",
          situation: "Peça uma bebida e algo para comer.",
          pattern: "I'd like... / Can I have...?",
          phrase: "Hi, I'd like a black coffee and a croissant, please. To take away.",
          exercise: "Complete: I'd ___ a tea, please.",
          answer: "like",
          homework: "Faça três pedidos diferentes como se estivesse em um café."
        },
        {
          title: "No restaurante",
          situation: "Peça o cardápio, faça o pedido e peça a conta.",
          pattern: "Could we see the menu? / Can I have the bill?",
          phrase: "Could we see the menu, please? I'll have the fish and chips. Can I have the bill, please?",
          exercise: "Complete: Can I ___ the bill, please?",
          answer: "have",
          homework: "Simule um diálogo completo no restaurante."
        },
        {
          title: "No supermercado",
          situation: "Pergunte onde encontrar produtos básicos.",
          pattern: "Where can I find...? / Excuse me, where is...?",
          phrase: "Excuse me, where can I find bread and milk? Do you have bags?",
          exercise: "Complete: Where can I ___ the water?",
          answer: "find",
          homework: "Liste cinco itens de mercado e pergunte onde ficam."
        },
        {
          title: "Preços e pagamentos",
          situation: "Pergunte o preço e escolha a forma de pagamento.",
          pattern: "How much is it? / Can I pay by card?",
          phrase: "How much is this altogether? Can I pay by card? Could I have a receipt, please?",
          exercise: "Complete: How ___ is this? Can I pay ___ card?",
          answer: "much; by",
          homework: "Pratique perguntar preços e pedir recibo."
        },
        {
          title: "Comprando roupas e itens pessoais",
          situation: "Peça tamanhos diferentes e pergunte sobre provador.",
          pattern: "Do you have this in...? / Where are the fitting rooms?",
          phrase: "I'm looking for a warm jacket. Do you have this in large? Can I try it on?",
          exercise: "Complete: Do you ___ this in medium?",
          answer: "have",
          homework: "Simule a compra de um casaco para o frio da Irlanda."
        },
        {
          title: "Chip de celular e serviços básicos",
          situation: "Compre um chip pré-pago (SIM card) e pergunte sobre internet.",
          pattern: "I need a... / How much data...?",
          phrase: "Hi, I'm looking for a prepaid SIM card with internet data.",
          exercise: "Complete: I'm ___ for a SIM card.",
          answer: "looking",
          homework: "Simule a compra de um chip de celular em uma loja."
        },
        {
          title: "Revisão: compras e alimentação",
          situation: "Resolva um pedido de comida e uma compra em loja.",
          pattern: "Ordering and paying",
          phrase: "I'd like a sandwich to eat in. How much is it? Can I pay by card?",
          exercise: "Responda: To eat in or take away?",
          answer: "To eat in, please. / To take away, please.",
          homework: "Grave um áudio de 1 minuto fazendo pedidos e pagando."
        }
      ],
      weeklyTest: {
        partC: [
          { q: "Complete: I'd ___ a coffee, please.", a: "like" },
          { q: "Complete: How ___ is this?", a: "much" },
          { q: "Complete: Can I pay ___ card?", a: "by" }
        ]
      }
    },

    5: {
      title: "Semana 5 — Contar o que aconteceu: passado simples",
      goal: "Contar experiências recentes e acontecimentos simples usando moldes frequentes no passado.",
      patterns: [
        { pattern: "Yesterday, I...", example: "Yesterday, I went shopping." },
        { pattern: "I went to...", example: "I went to the city centre." },
        { pattern: "I had...", example: "I had breakfast at home." },
        { pattern: "I saw...", example: "I saw a beautiful park." },
        { pattern: "It was...", example: "It was cold and rainy." },
        { pattern: "I stayed...", example: "I stayed at a hostel." }
      ],
      vocabulary: "yesterday — ontem • last night — ontem à noite • last weekend — no fim de semana passado • went — fui • had — tive/comi • saw — vi • bought — comprei • met — conheci/encontrei • stayed — fiquei • enjoyed — gostei/aproveitei",
      days: [
        {
          title: "O que fiz ontem",
          situation: "Descreva suas atividades do dia anterior.",
          pattern: "Yesterday, I...",
          phrase: "Yesterday, I went to the shop, studied English and cooked dinner.",
          exercise: "Complete: Yesterday, I ___ (go) to the shop.",
          answer: "went",
          homework: "Conte seu dia de ontem em cinco frases."
        },
        {
          title: "Fim de semana",
          situation: "Fale sobre lazer e lugares visitados.",
          pattern: "Last weekend, I...",
          phrase: "Last weekend, I visited a friend and went to a café.",
          exercise: "Complete: I ___ (see) my friend yesterday.",
          answer: "saw",
          homework: "Conte uma pequena história sobre um encontro."
        },
        {
          title: "Como foi o dia ou o clima",
          situation: "Descreva como estava o lugar, a comida ou o tempo.",
          pattern: "It was... / The food was...",
          phrase: "Yesterday it was very cold and windy, but the class was great.",
          exercise: "Complete: The weather ___ cold yesterday.",
          answer: "was",
          homework: "Descreva como foi sua última viagem ou passeio."
        },
        {
          title: "Compras e refeições no passado",
          situation: "Conte o que comprou ou comeu.",
          pattern: "I bought... / I had...",
          phrase: "I went to the supermarket and bought fruit. Then I had lunch at home.",
          exercise: "Complete: I ___ (buy) a new jacket.",
          answer: "bought",
          homework: "Fale três coisas que você comprou ou comeu ontem."
        },
        {
          title: "Perguntas no passado",
          situation: "Pergunte sobre o fim de semana de outra pessoa.",
          pattern: "Did you...? / Where did you...?",
          phrase: "Did you go out yesterday? Where did you go? Did you enjoy it?",
          exercise: "Complete: ___ you study English yesterday?",
          answer: "Did",
          homework: "Crie quatro perguntas no passado para um amigo."
        },
        {
          title: "O que não fiz (negativa no passado)",
          situation: "Explique algo que não aconteceu ou não deu tempo de fazer.",
          pattern: "I didn't...",
          phrase: "I didn't go out last night because I was tired. I stayed home.",
          exercise: "Complete: I ___ (not go) to work yesterday.",
          answer: "didn't go",
          homework: "Diga três coisas que você não fez ontem."
        },
        {
          title: "Revisão: contando uma história curta",
          situation: "Relate um dia completo no passado.",
          pattern: "Yesterday, I... It was...",
          phrase: "Last Saturday, I went to the park, met a friend and had coffee. It was a good day.",
          exercise: "Complete: We ___ (have) a great time.",
          answer: "had",
          homework: "Grave um áudio de 60 segundos contando seu último fim de semana."
        }
      ],
      weeklyTest: {
        partC: [
          { q: "Complete: Yesterday, I ___ (go) to the shop.", a: "went" },
          { q: "Complete: I ___ (have) breakfast at eight.", a: "had" },
          { q: "Complete: The food ___ delicious.", a: "was" }
        ]
      }
    },

    6: {
      title: "Semana 6 — Moradia, transporte e resolver problemas",
      goal: "Falar sobre acomodação, regras da casa, deslocamento e pedir ajuda em situações comuns.",
      patterns: [
        { pattern: "Is there a... nearby?", example: "Is there a bus stop nearby?" },
        { pattern: "How do I get to...?", example: "How do I get to the city centre?" },
        { pattern: "Can I use...?", example: "Can I use the washing machine?" },
        { pattern: "The... isn't working.", example: "The heater isn't working." },
        { pattern: "What time is...?", example: "What time is dinner?" },
        { pattern: "Could you show me...?", example: "Could you show me how to use it?" }
      ],
      vocabulary: "room — quarto • kitchen — cozinha • bathroom — banheiro • key — chave • heater — aquecedor • washing machine — máquina de lavar • bus stop — ponto de ônibus • station — estação • ticket — bilhete • stop — parada",
      days: [
        {
          title: "Regras da casa e convivência",
          situation: "Pergunte sobre horários e uso das áreas comuns.",
          pattern: "Can I...? / What time can I...?",
          phrase: "Can I use the kitchen now? What time can I use the washing machine?",
          exercise: "Complete: ___ I use the kitchen?",
          answer: "Can",
          homework: "Faça quatro perguntas sobre regras de convivência em uma casa."
        },
        {
          title: "Problemas na acomodação",
          situation: "Avise que algo não está funcionando no quarto ou banheiro.",
          pattern: "The... isn't working. / There is no...",
          phrase: "Excuse me, the heater in my room isn't working, and there is no hot water.",
          exercise: "Complete: The Wi-Fi ___ working.",
          answer: "isn't",
          homework: "Simule avisar o anfitrião sobre dois problemas no quarto."
        },
        {
          title: "Pegando ônibus e trem",
          situation: "Pergunte qual ônibus pegar e onde descer.",
          pattern: "Which bus goes to...? / Does this bus stop at...?",
          phrase: "Excuse me, which bus goes to the city centre? Does this bus stop near Trinity College?",
          exercise: "Complete: Is ___ a bus stop nearby?",
          answer: "there",
          homework: "Grave uma conversa pedindo ajuda no ponto de ônibus."
        },
        {
          title: "Pedindo direções na rua",
          situation: "Peça orientação usando mapa ou pontos de referência.",
          pattern: "How do I get to...? / Could you show me on the map?",
          phrase: "Excuse me, how do I get to the train station? Could you show me on the map?",
          exercise: "Complete: How do I ___ to the station?",
          answer: "get",
          homework: "Pratique pedir direções para três lugares diferentes."
        },
        {
          title: "Bilhetes e cartão de transporte",
          situation: "Compre ou recarregue um cartão de transporte (como o Leap Card).",
          pattern: "I'd like to top up... / How much is a ticket to...?",
          phrase: "Hi, I'd like to top up my Leap Card by twenty euros, please.",
          exercise: "Complete: How much is a ___ to Dublin?",
          answer: "ticket",
          homework: "Simule comprar e recarregar um bilhete de transporte."
        },
        {
          title: "Procurando quarto ou moradia",
          situation: "Faça perguntas básicas sobre aluguel e contas.",
          pattern: "Is the room available? / Are bills included?",
          phrase: "Hi, I'm interested in the room. Is it still available? Are bills included in the rent?",
          exercise: "Complete: Are bills ___ in the price?",
          answer: "included",
          homework: "Liste cinco perguntas para fazer ao visitar um quarto."
        },
        {
          title: "Revisão: moradia e deslocamento",
          situation: "Resolva um problema em casa e peça informação de transporte.",
          pattern: "House issues and directions",
          phrase: "The shower isn't working. Also, is there a bus stop nearby to go to school?",
          exercise: "Traduza: O aquecedor não está funcionando.",
          answer: "The heater isn't working.",
          homework: "Grave uma conversa pedindo ajuda ao anfitrião."
        }
      ],
      weeklyTest: {
        partC: [
          { q: "Complete: Is ___ a bus stop nearby?", a: "there" },
          { q: "Complete: The heater ___ working.", a: "isn't" },
          { q: "Complete: How do I ___ to the city centre?", a: "get" }
        ]
      }
    },

    7: {
      title: "Semana 7 — Saúde, rotina prática e situações inesperadas",
      goal: "Explicar necessidades básicas, pedir ajuda, marcar horários e lidar com pequenos imprevistos.",
      patterns: [
        { pattern: "I don't feel well.", example: "I don't feel well today." },
        { pattern: "I have a...", example: "I have a headache." },
        { pattern: "I need to see...", example: "I need to see a doctor." },
        { pattern: "Can I make an appointment?", example: "Can I make an appointment?" },
        { pattern: "I lost my...", example: "I lost my wallet." },
        { pattern: "Could you tell me...?", example: "Could you tell me where the pharmacy is?" }
      ],
      vocabulary: "headache — dor de cabeça • stomachache — dor de estômago • pharmacy — farmácia • appointment — consulta/horário marcado • emergency — emergência • lost — perdido • wallet — carteira • police station — delegacia • help — ajuda • address — endereço",
      days: [
        {
          title: "Como estou me sentindo",
          situation: "Explique como está se sentindo em uma situação cotidiana.",
          pattern: "I feel... / I don't feel...",
          phrase: "I don't feel well. I have a headache and I need to rest.",
          exercise: "Complete: I ___ feel well today.",
          answer: "don't",
          homework: "Pratique dizer quatro sintomas diferentes em inglês."
        },
        {
          title: "Na farmácia",
          situation: "Peça um remédio simples para dor ou gripe.",
          pattern: "Do you have something for...?",
          phrase: "Hello, I have a sore throat and a headache. Do you have something for that?",
          exercise: "Complete: Do you have something ___ a headache?",
          answer: "for",
          homework: "Simule um atendimento rápido na farmácia."
        },
        {
          title: "Marcando consulta ou horário",
          situation: "Marque um horário no médico, dentista ou escola.",
          pattern: "Can I make an appointment for...?",
          phrase: "Hi, I need to see a doctor. Can I make an appointment for tomorrow morning?",
          exercise: "Complete: Can I make an ___ for tomorrow?",
          answer: "appointment",
          homework: "Pratique marcar e remarcar um horário."
        },
        {
          title: "Perdi um documento ou objeto",
          situation: "Relate a perda de carteira, celular ou passaporte.",
          pattern: "I lost my... / Where is the police station?",
          phrase: "Excuse me, I lost my wallet on the bus. Could you tell me where the police station is?",
          exercise: "Complete: I ___ my phone yesterday.",
          answer: "lost",
          homework: "Simule pedir ajuda após perder sua mochila."
        },
        {
          title: "Atrasos e imprevistos na escola/trabalho",
          situation: "Avise que vai se atrasar ou não poderá ir.",
          pattern: "I'm sorry, I'm running late. / I can't go today because...",
          phrase: "Hi, I'm sorry, I'm running late because of the bus. I'll be there in fifteen minutes.",
          exercise: "Complete: I can't go today ___ I'm sick.",
          answer: "because",
          homework: "Grave uma mensagem de áudio avisando que vai se atrasar."
        },
        {
          title: "Pedindo ajuda em emergência simples",
          situation: "Peça auxílio imediato de forma clara.",
          pattern: "Could you help me, please? / It's an emergency.",
          phrase: "Excuse me, could you help me, please? I need to call this number.",
          exercise: "Complete: Could you ___ me, please?",
          answer: "help",
          homework: "Pratique frases curtas de pedido de ajuda."
        },
        {
          title: "Revisão: imprevistos resolvidos",
          situation: "Combine sintoma, farmácia e remarcação de compromisso.",
          pattern: "Health and emergencies",
          phrase: "I don't feel well today, so I'm going to the pharmacy. Can we meet tomorrow?",
          exercise: "Complete: Could you tell me where the ___ is?",
          answer: "pharmacy",
          homework: "Grave um áudio de 60 segundos explicando um imprevisto e como resolveu."
        }
      ],
      weeklyTest: {
        partC: [
          { q: "Complete: I ___ tired today.", a: "feel / am" },
          { q: "Complete: Is there anything ___ tomorrow?", a: "available" },
          { q: "Complete: I ___ my phone yesterday.", a: "lost" }
        ]
      }
    },

    8: {
      title: "Semana 8 — Planos, convites e preparação para o Speaking Test",
      goal: "Falar sobre planos, intenções, preferências, convites e responder perguntas comuns de uma entrevista oral escolar.",
      patterns: [
        { pattern: "I'm going to...", example: "I'm going to study English." },
        { pattern: "I want to...", example: "I want to improve my English." },
        { pattern: "I need to...", example: "I need to practise every day." },
        { pattern: "Would you like to...?", example: "Would you like to have a coffee?" },
        { pattern: "I'd love to, but...", example: "I'd love to, but I'm busy." },
        { pattern: "I think...", example: "I think Dublin is an interesting city." }
      ],
      vocabulary: "plan — plano • goal — objetivo • course — curso • improve — melhorar • practise — praticar • invite — convidar • free — livre/disponível • busy — ocupado • because — porque • maybe — talvez",
      days: [
        {
          title: "Planos próximos",
          situation: "Explique o que fará nos próximos dias ou semanas.",
          pattern: "I'm going to...",
          phrase: "I'm going to travel to Ireland. I'm going to study English in Dublin.",
          exercise: "Complete: I'm ___ to study English.",
          answer: "going",
          homework: "Fale quatro planos seus para os próximos meses."
        },
        {
          title: "Objetivos e motivos",
          situation: "Explique por que está estudando inglês e o que quer alcançar.",
          pattern: "I want to... because...",
          phrase: "I want to improve my English because I want to travel and communicate well.",
          exercise: "Complete: I want to learn English ___ I want to travel.",
          answer: "because",
          homework: "Explique em 45 segundos seus objetivos com o intercâmbio."
        },
        {
          title: "Convites: convidar, aceitar e recusar",
          situation: "Convide um colega para sair e responda a convites.",
          pattern: "Would you like to...? / I'd love to, but...",
          phrase: "Would you like to have a coffee after class? I'd love to! / I'd love to, but I'm busy today.",
          exercise: "Complete: Would you like ___ join us?",
          answer: "to",
          homework: "Faça três convites e pratique aceitar ou recusar educadamente."
        },
        {
          title: "Preferências e opiniões simples",
          situation: "Dê opiniões sobre comida, clima, lazer e estudo.",
          pattern: "I prefer... / I think...",
          phrase: "I prefer tea to coffee. I think learning English is important.",
          exercise: "Complete: I ___ learning English is very useful.",
          answer: "think",
          homework: "Dê sua opinião sobre três temas do dia a dia."
        },
        {
          title: "Misturando presente, passado e futuro",
          situation: "Alterne presente e passado em respostas curtas.",
          pattern: "What do you do every day? / What did you do yesterday?",
          phrase: "I usually study at night. Yesterday, I studied for one hour. Tomorrow, I'm going to practice speaking.",
          exercise: "Complete: Yesterday I studied, and tomorrow I'm ___ to rest.",
          answer: "going",
          homework: "Responda três perguntas misturando rotina, passado e planos."
        },
        {
          title: "Simulado de entrevista oral (Speaking Test)",
          situation: "Responda às perguntas clássicas de nivelamento de escola de idiomas.",
          pattern: "Tell me about yourself / Why are you here?",
          phrase: "My name is Jefferson. I'm from Brazil. I'm here to study English and explore Dublin.",
          exercise: "Responda em voz alta: What are your plans for this year?",
          answer: "I'm going to study English and improve my speaking.",
          homework: "Grave respostas de 30 segundos para cada pergunta do Speaking Test."
        },
        {
          title: "Revisão final das 8 semanas",
          situation: "Faça uma apresentação completa sem consultar anotações.",
          pattern: "Full fluency check",
          phrase: "Hi, I'm Jefferson from Brazil. Yesterday I practiced English, and next month I'm going to Dublin.",
          exercise: "Autoavaliação final: você consegue falar por 60 segundos sem travar?",
          answer: "Revise os moldes principais sempre que precisar.",
          homework: "Grave seu áudio final de 90 segundos e compare com o áudio da Semana 1."
        }
      ],
      weeklyTest: {
        partC: [
          { q: "Complete: I'm going ___ study.", a: "to" },
          { q: "Complete: Would you like ___ join us?", a: "to" },
          { q: "Complete: I'm learning English ___ I want to travel.", a: "because" }
        ]
      }
    }
  }
};
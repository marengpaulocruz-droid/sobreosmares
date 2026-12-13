const channelVideos = [
  {
    "videoId": "_G1PdUNIJFU",
    "title": "What are quick-closing valves? QCVs EXPLAINED in DETAIL - Part 2",
    "subject": "Segurança",
    "duration": "17:52"
  },
  {
    "videoId": "Nj0LlKPTPbg",
    "title": "What are quick-closing valves? QCVs EXPLAINED in DETAIL!!! - Part 1",
    "subject": "Segurança",
    "duration": "9:07"
  },
  {
    "videoId": "oCQZQZAYmEI",
    "title": "Centrifugal pumps - part 5 - How to READ a pump manual to obtain VALUABLE information!!!",
    "subject": "Sistemas auxiliares",
    "duration": "25:28"
  },
  {
    "videoId": "3NO-gk0Vb8g",
    "title": "Centrifugal Pumps - Part 4 - How to READ and INTERPRET a pump performance curve?!",
    "subject": "Sistemas auxiliares",
    "duration": "36:19"
  },
  {
    "videoId": "nR1WxyMqe38",
    "title": "Centrifugal Pumps Part 3 - Exploded View and Key Parts Highlighted and Explained",
    "subject": "Sistemas auxiliares",
    "duration": "21:53"
  },
  {
    "videoId": "g2GBMIngcTg",
    "title": "Centrifugal pumps PART 2 - Important precautions and details for safe post-maintenance assembly",
    "subject": "Sistemas auxiliares",
    "duration": "4:05"
  },
  {
    "videoId": "GEjLm8m08Rw",
    "title": "Centrifugal Pumps PART 1 - Main components, their applications, and maintenance precautions.",
    "subject": "Sistemas auxiliares",
    "duration": "9:26"
  },
  {
    "videoId": "fwDinaiZWKE",
    "title": "Positive Displacement Pumps - Types, Operation, Care, and the Myth",
    "subject": "Sistemas auxiliares",
    "duration": "26:16"
  },
  {
    "videoId": "Go2meNwqrks",
    "title": "Ship simulator available for download!!!",
    "subject": "",
    "duration": "26:27"
  },
  {
    "videoId": "UsGi9hhApOo",
    "title": "COMO dar CARGA de GÁS correta no sistema de REFRIGERAÇÃO? SAIBA as 6 coisas que você DEVE CHECAR!!!",
    "subject": "Sistemas auxiliares",
    "duration": "24:33"
  },
  {
    "videoId": "7Fdfj8eJeJQ",
    "title": "HOW and WHY to properly pull a vacuum in a REFRIGERATION system???",
    "subject": "Sistemas auxiliares",
    "duration": "28:10"
  },
  {
    "videoId": "CRjTHMNJDZQ",
    "title": "LEARN about the OPERATION of a REVERSE OSMOSIS unit!!!",
    "subject": "Sistemas auxiliares",
    "duration": "30:20"
  },
  {
    "videoId": "JBk0PmQpkmQ",
    "title": "How ships carry fuel but don't explode. Learn about a ship's inert gas system!!!",
    "subject": "Segurança",
    "duration": "11:46"
  },
  {
    "videoId": "tyNxq4RvDAY",
    "title": "English Words You Might NOT Know - OFFSHORE ENGLISH",
    "subject": "",
    "duration": "29:57"
  },
  {
    "videoId": "A4O14s6ZE2Y",
    "title": "UNDERSTAND THE ELEMENTS OF A SHIP'S STEAM PLANT AND LEARN THEM THROUGH A SIMPLE SIMULATOR!",
    "subject": "Sistemas auxiliares",
    "duration": "12:27"
  },
  {
    "videoId": "gP2EXJf2cbc",
    "title": "LEARN ABOUT THE BASIC REFRIGERATION CYCLE (ANIMATED VIDEO)",
    "subject": "Sistemas auxiliares",
    "duration": "18:19"
  },
  {
    "videoId": "DGIn56EctMg",
    "title": "APRENDA QUEM É ISA E COMO FAZER LEITURA DE P&IDs!!!",
    "subject": "",
    "duration": "29:04"
  },
  {
    "videoId": "JTkf7ytqC0w",
    "title": "LEARN THE NAMES OF TOOLS IN ENGLISH!!!",
    "subject": "",
    "duration": "37:19"
  },
  {
    "videoId": "YMibBcfyJFA",
    "title": "Safety and control components of a boiler (boiler mountings)",
    "subject": "Segurança",
    "duration": "30:31"
  },
  {
    "videoId": "_T842k2St5E",
    "title": "O QUE É SEWAGE??? COMO SÃO TRATADOS OS EFLUENTES DE UM NAVIO???",
    "subject": "Sistemas auxiliares",
    "duration": "14:24"
  },
  {
    "videoId": "997SD_lXKVY",
    "title": "HYDROPHORE SYSTEM? What is it? Where is it used? See operation and failure simulation!!!",
    "subject": "Sistemas auxiliares",
    "duration": "23:11"
  },
  {
    "videoId": "EG4Y2hROfxg",
    "title": "OSMOSE REVERSA Como funcionam? Para que serve? Onde usam?",
    "subject": "Sistemas auxiliares",
    "duration": "9:49"
  },
  {
    "videoId": "pacJzSnz9nM",
    "title": "DO SHIPS HAVE WATER TANKS??? Learn how water supply works on ships!",
    "subject": "Sistemas auxiliares",
    "duration": "8:57"
  },
  {
    "videoId": "Pb2IAIg-ODA",
    "title": "OIL PURIFIER PROCESS, OPERATION, AND FAULTS",
    "subject": "Sistemas auxiliares",
    "duration": "34:00"
  },
  {
    "videoId": "24Pv3aRpBJU",
    "title": "OPERAÇÃO DE PURIFICADOR ALFA LAVAL --- DETALHES E CONDIÇÕES DE PARTIDA",
    "subject": "Sistemas auxiliares",
    "duration": "19:42"
  },
  {
    "videoId": "NZOoVWCi6Jo",
    "title": "WESTFALIA CENTRIFUGE SEPARATOR (PURIFIER) AUTOMATIC DISCHARGE PROCESS",
    "subject": "Sistemas auxiliares",
    "duration": "2:31"
  },
  {
    "videoId": "VYzpvGnSN-0",
    "title": "COMO FAZER CURRICULOS COM MODELOS PRONTOS NA PRATICA",
    "subject": "",
    "duration": "14:46"
  },
  {
    "videoId": "UnntRTUVveY",
    "title": "HOW DO SHIP PURIFIERS WORK???",
    "subject": "Sistemas auxiliares",
    "duration": "37:55"
  },
  {
    "videoId": "4s8ugv3_TD4",
    "title": "HOW DO BOILERS WORK??? Get to know boiler types, applications, and operating principles",
    "subject": "Sistemas auxiliares",
    "duration": "37:23"
  },
  {
    "videoId": "yu4MXzyrL54",
    "title": "COMO ESTUDAR INGLÊS DE GRAÇA PELO CELULAR? | 4 SUPER APP's GRATUITOS!!!",
    "subject": "",
    "duration": "12:54"
  },
  {
    "videoId": "Fg5qte_LyZM",
    "title": "How do ships convert seawater into domestic water? How do distillers work?",
    "subject": "Sistemas auxiliares",
    "duration": "14:18"
  },
  {
    "videoId": "LTrwp9QtH_w",
    "title": "Learn EVERYTHING about CENTRIFUGAL PUMPS!!! and STAND OUT for a job working offshore!!!",
    "subject": "Sistemas auxiliares",
    "duration": "1:12:14"
  },
  {
    "videoId": "SRaX0hv33Y4",
    "title": "15 SUPER DICAS DE INGLÊS PT2!!! AS DEMAIS DICAS TAMBÉM SÃO MUITO BOAS!!!",
    "subject": "",
    "duration": "15:25"
  },
  {
    "videoId": "oeeEvDYPYg0",
    "title": "15 SUPER ENGLISH TIPS PT1!!! SEE TIPS THAT CAN HELP IMPROVE YOUR COMMUNICATION ON BOARD!!!",
    "subject": "",
    "duration": "14:58"
  },
  {
    "videoId": "vX2sX0r9yZU",
    "title": "WELCOME ON BOARD! BEM-VINDO A BORDO! INTRO VIDEO",
    "subject": "",
    "duration": "0:13"
  }
];

const catalogo = [
    // --- GRANDES SAGAS ---
    {
        categoria: "Star Wars",
        filmes: [
            { id: 1893, name: "Star Wars: Ep I - A Ameaça Fantasma" },
            { id: 1894, name: "Star Wars: Ep II - Ataque dos Clones" },
            { id: 1895, name: "Star Wars: Ep III - A Vingança dos Sith" },
            { id: 330459, name: "Rogue One: Uma História Star Wars" },
            { id: 11, name: "Star Wars: Ep IV - Uma Nova Esperança" },
            { id: 1891, name: "Star Wars: Ep V - O Império Contra-Ataca" },
            { id: 1892, name: "Star Wars: Ep VI - O Retorno de Jedi" },
            { id: 140607, name: "Star Wars: Ep VII - O Despertar da Força" },
            { id: 181808, name: "Star Wars: Ep VIII - Os Últimos Jedi" },
            { id: 181812, name: "Star Wars: Ep IX - A Ascensão Skywalker" }
        ]
    },
    {
        categoria: "Indiana Jones",
        filmes: [
            { id: 85, name: "Indiana Jones e os Caçadores da Arca Perdida" },
            { id: 87, name: "Indiana Jones e o Templo da Perdição" },
            { id: 89, name: "Indiana Jones e a Última Cruzada" },
            { id: 217, name: "Indiana Jones e o Reino da Caveira de Cristal" },
            { id: 335977, name: "Indiana Jones e a Relíquia do Destino" }
        ]
    },
    {
        categoria: "Saga Alien",
        filmes: [
            { id: 348, name: "Alien: O 8º Passageiro" },
            { id: 679, name: "Aliens: O Resgate" },
            { id: 8077, name: "Alien 3" },
            { id: 8078, name: "Alien: A Ressurreição" },
            { id: 70981, name: "Alien: Prometheus" },
            { id: 126889, name: "Alien: Covenant" },
            { id: 945961, name: "Alien: Romulus" }
        ]
    },
    {
        categoria: "Saga Karate Kid",
        filmes: [
            { id: 1885, name: "Karate Kid: A Hora da Verdade" },
            { id: 8856, name: "Karate Kid 2" },
            { id: 10495, name: "Karate Kid 3" },
            { id: 11231, name: "Karate Kid 4: A Nova Aventura" },
            { id: 38575, name: "Karate Kid (2010)" },
            { id: 1011477, name: "Karate Kid: Legends" }
        ]
    },
    {
        categoria: "Harry Potter",
        filmes: [
            { id: 671, name: "Harry Potter e a Pedra Filosofal" },
            { id: 672, name: "Harry Potter e a Câmara Secreta" },
            { id: 673, name: "Harry Potter e o Prisioneiro de Azkaban" },
            { id: 674, name: "Harry Potter e o Cálice de Fogo" },
            { id: 675, name: "Harry Potter e a Ordem da Fênix" },
            { id: 767, name: "Harry Potter e o Enigma do Príncipe" },
            { id: 12444, name: "Harry Potter e as Relíquias da Morte - Parte 1" },
            { id: 12445, name: "Harry Potter e as Relíquias da Morte - Parte 2" }
        ]
    },
    {
        categoria: "Rocky Balboa",
        filmes: [
            { id: 1366, name: "Rocky: Um Lutador" },
            { id: 1367, name: "Rocky II" },
            { id: 1371, name: "Rocky III" },
            { id: 1374, name: "Rocky IV" },
            { id: 1375, name: "Rocky V" },
            { id: 1246, name: "Rocky Balboa" }
        ]
    },
    {
        categoria: "Rambo",
        filmes: [
            { id: 1368, name: "Rambo: Programado para Matar" },
            { id: 1369, name: "Rambo II: A Missão" },
            { id: 1370, name: "Rambo III" },
            { id: 7555, name: "Rambo IV" },
            { id: 522938, name: "Rambo: Até o Fim" }
        ]
    },
    {
        categoria: "Exterminador do Futuro",
        filmes: [
            { id: 218, name: "Terminator - O Exterminador do Futuro" },
            { id: 280, name: "Terminator II - O Exterminador do Futuro 2" },
            { id: 296, name: "Terminator III - O Exterminador do Futuro 3" }
        ]
    },
    {
        categoria: "De Volta para o Futuro",
        filmes: [
            { id: 105, name: "De Volta para o Futuro 1" },
            { id: 165, name: "De Volta para o Futuro 2" },
            { id: 196, name: "De Volta para o Futuro 3" }
        ]
    },
    {
        categoria: "Matrix",
        filmes: [
            { id: 603, name: "Matrix" },
            { id: 604, name: "Matrix Reloaded" },
            { id: 605, name: "Matrix Revolutions" },
            { id: 55931, name: "Animatrix" }
        ]
    },
    {
        categoria: "O Poderoso Chefão",
        filmes: [
            { id: 238, name: "Godfather - O Poderoso Chefão" },
            { id: 240, name: "Godfather - O Poderoso Chefão: Parte II" },
            { id: 242, name: "Godfather - O Poderoso Chefão: Parte III" }
        ]
    },
    {
        categoria: "Vingadores",
        filmes: [
            { id: 24428, name: "Os Vingadores" },
            { id: 99861, name: "Vingadores: Era de Ultron" },
            { id: 299536, name: "Vingadores: Guerra Infinita" },
            { id: 299534, name: "Vingadores: Ultimato" }
        ]
    },
    {
        categoria: "Capitão América",
        filmes: [
            { id: 1771, name: "Capitão América: O Primeiro Vingador" },
            { id: 100402, name: "Capitão América: O Soldado Invernal" },
            { id: 271110, name: "Capitão América: Guerra Civil" }
        ]
    },
    {
        categoria: "Homem-Aranha",
        filmes: [
            { id: 557, name: "Homem-Aranha (Tobey 1)" },
            { id: 558, name: "Homem-Aranha 2 (Tobey 2)" },
            { id: 559, name: "Homem-Aranha 3 (Tobey 3)" },
            { id: 1930, name: "O Espetacular Homem-Aranha" },
            { id: 102382, name: "O Espetacular Homem-Aranha 2" },
            { id: 315635, name: "Homem-Aranha: De Volta ao Lar" },
            { id: 429617, name: "Homem-Aranha: Longe de Casa" },
            { id: 634649, name: "Homem-Aranha: Sem Volta para Casa" },
            { id: 324857, name: "Homem-Aranha: No Aranhaverso" },
            { id: 569094, name: "Homem-Aranha: Através do Aranhaverso" }
        ]
    },
    {
        categoria: "DC Universe",
        filmes: [
            { id: 268, name: "Batman (1989)" },
            { id: 382322, name: "Batman: A Piada Mortal" },
            { id: 618353, name: "Batman: Morte em Família" },
            { id: 40662, name: "Batman Contra o Capuz Vermelho" },
            { id: 1155089, name: "Liga da Justiça: Crise nas Infinitas Terras - Parte 1" },
            { id: 1209288, name: "Liga da Justiça: Crise nas Infinitas Terras - Parte 2" },
            { id: 1209290, name: "Liga da Justiça: Crise nas Infinitas Terras - Parte 3" }
        ]
    },
    {
        categoria: "Disney",
        filmes: [
            { id: 420817, name: "Aladdin - Live Action" },
            { id: 862, name: "Toy Story" },
            { id: 277217, name: "Descendentes" },
            { id: 417320, name: "Descendentes 2" },
            { id: 22, name: "Piratas do Caribe: A Maldição do Pérola Negra" },
            { id: 58, name: "Piratas do Caribe: O Baú da Morte" },
            { id: 285, name: "Piratas do Caribe: No Fim do Mundo" },
            { id: 1865, name: "Piratas do Caribe: Navegando em Águas Misteriosas" },
            { id: 166426, name: "Piratas do Caribe: A Vingança de Salazar" }
        ]
    },
    {
        categoria: "Cinema Nacional",
        filmes: [
            { id: 7347, name: "Tropa de Elite" },
            { id: 47931, name: "Tropa de Elite 2" },
            { id: 73624, name: "O Homem do Futuro" },
            { id: 117534, name: "E aí comeu?" },
            { id: 40096, name: "O Auto da Compadecida" },
            { id: 52345, name: "Lisbela e o Prisioneiro" },
            { id: 59474, name: "Cazuza: O Tempo Não Pára" },
            { id: 569071, name: "Erasmo - Minha Fama de Mau" },
            { id: 195423, name: "Faroeste Caboclo" },
            { id: 191034, name: "Somos Tão Jovens" },
            { id: 540734, name: "Eduardo e Mônica" },
            { id: 1173558, name: "O Lado Bom de Ser Traída" },
            { id: 459670, name: "Turma da Mônica: Laços" },
            { id: 662745, name: "Turma da Mônica: Lições" }
        ]
    },
    {
        categoria: "Ação e Aventura",
        filmes: [
            { id: 744, name: "Top Gun: Ases Indomáveis" },
            { id: 550, name: "Clube da Luta" },
            { id: 23483, name: "Kick-Ass" },
            { id: 59859, name: "Kick-Ass 2" },
            { id: 9874, name: "Cobra" },
            { id: 11037, name: "Águia de Aço" },
            { id: 10135, name: "Matador de Aluguel" },
            { id: 187, name: "Sin City: A Cidade do Pecado" },
            { id: 189, name: "Sin City: A Dama Fatal" }
        ]
    },
    {
        categoria: "Terror",
        filmes: [
            { id: 591273, name: "Rua do Medo: 1994 - Parte 1" },
            { id: 591274, name: "Rua do Medo: 1978 - Parte 2" },
            { id: 591275, name: "Rua do Medo: 1666 – Parte 3" },
            { id: 36685, name: "The Rocky Horror Picture Show" }
        ]
    },
    {
        categoria: "Clássicos",
        filmes: [
            { id: 621, name: "Grease: Nos Tempos da Brilhantina" },
            { id: 88, name: "Dirty Dancing" },
            { id: 78, name: "Blade Runner" },
            { id: 680, name: "Pulp Fiction" },
            { id: 48482, name: "Ladrão de Corações" },
            { id: 2108, name: "Clube dos Cinco" },
            { id: 10246, name: "Porky's" },
            { id: 19698, name: "Porky's 2" },
            { id: 23919, name: "Porky's 3" },
            { id: 11824, name: "O Garoto do Futuro (Teen Wolf)" },
            { id: 860, name: "War Games: Jogos de Guerra" },
            { id: 6978, name: "Os Aventureiros do Bairro Proibido" }
        ]
    },
    {
        categoria: "Fantasia",
        filmes: [
            { id: 4011, name: "Beetlejuice - Os Fantasmas se Divertem" },
            { id: 917496, name: "Beetlejuice 2 - Os Fantasmas Ainda se Divertem" },
            { id: 39254, name: "Gigantes de Aço" },
            { id: 46529, name: "Eu sou o Número 4" },
            { id: 97, name: "Tron" },
            { id: 849, name: "Krull" },
            { id: 73209, name: "O Arqueiro e a Feiticeira" }
        ]
    },
    {
        categoria: "Drama",
        filmes: [
            { id: 7214, name: "Coach Carter - Treino para a vida" },
            { id: 281, name: "Estranhos Prazeres" },
            { id: 194, name: "O Fabuloso destino de Amelie Poulin" }
        ]
    },
    {
        categoria: "Desenhos",
        filmes: [
            { id: 1139087, name: "Era uma vez um estúdio" },
            { id: 82690, name: "Detona Ralph" },
            { id: 404368, name: "Wifi Ralph" },
            { id: 62177, name: "Valente" }
        ]
    },
    {
        categoria: "Informática",
        filmes: [
            { id: 10428, name: "Hackers" },
            { id: 3293, name: "Piratas da Informática - Vale do Silício" },
            { id: 115782, name: "Jobs" },
            { id: 321697, name: "Steve Jobs" },
            { id: 266856, name: "Stephen Hawking - A Teoria de Tudo" },
            { id: 205596, name: "Turing - O Jogo da Imitação" },
            { id: 381284, name: "Estrelas Além do Tempo" }
        ]
    }
];
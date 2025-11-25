const catalogo = [
    // --- GRANDES SAGAS ---
    {
        categoria: "Star Wars",
        filmes: [
            { id: 1893 },   // Star Wars: Ep I - A Ameaça Fantasma
            { id: 1894 },   // Star Wars: Ep II - Ataque dos Clones
            { id: 1895 },   // Star Wars: Ep III - A Vingança dos Sith
            { id: 330459 }, // Rogue One: Uma História Star Wars
            { id: 11 },     // Star Wars: Ep IV - Uma Nova Esperança
            { id: 1891 },   // Star Wars: Ep V - O Império Contra-Ataca
            { id: 1892 },   // Star Wars: Ep VI - O Retorno de Jedi
            { id: 140607 }, // Star Wars: Ep VII - O Despertar da Força
            { id: 181808 }, // Star Wars: Ep VIII - Os Últimos Jedi
            { id: 181812 }  // Star Wars: Ep IX - A Ascensão Skywalker
        ]
    },
    {
        categoria: "Indiana Jones",
        filmes: [
            { id: 85 },     // Indiana Jones e os Caçadores da Arca Perdida
            { id: 87 },     // Indiana Jones e o Templo da Perdição
            { id: 89 },     // Indiana Jones e a Última Cruzada
            { id: 217 },    // Indiana Jones e o Reino da Caveira de Cristal
            { id: 335977 }  // Indiana Jones e a Relíquia do Destino
        ]
    },
    {
        categoria: "Saga Alien",
        filmes: [
            { id: 348 },    // Alien: O 8º Passageiro
            { id: 679 },    // Aliens: O Resgate
            { id: 8077 },   // Alien 3
            { id: 8078 },   // Alien: A Ressurreição
            { id: 70981 },  // Prometheus
            { id: 126889 }, // Alien: Covenant
            { id: 945961 }  // Alien: Romulus
        ]
    },
    {
        categoria: "Saga Karate Kid",
        filmes: [
            { id: 1885 },    // Karate Kid: A Hora da Verdade (1984)
            { id: 8856 },    // Karate Kid 2 (1986)
            { id: 10495 },   // Karate Kid 3 (1989)
            { id: 11231 },   // Karate Kid 4: A Nova Aventura (1994)
            { id: 38575 },   // Karate Kid (2010 - Jackie Chan)
            { id: 1011477 }  // Karate Kid: Legends (2025)
        ]
    },
    {
        categoria: "Harry Potter",
        filmes: [
            { id: 671 },    // Harry Potter e a Pedra Filosofal
            { id: 672 },    // Harry Potter e a Câmara Secreta
            { id: 673 },    // Harry Potter e o Prisioneiro de Azkaban
            { id: 674 },    // Harry Potter e o Cálice de Fogo
            { id: 675 },    // Harry Potter e a Ordem da Fênix
            { id: 767 },    // Harry Potter e o Enigma do Príncipe
            { id: 12444 },  // Harry Potter e as Relíquias da Morte - Parte 1
            { id: 12445 }   // Harry Potter e as Relíquias da Morte - Parte 2
        ]
    },
    {
        categoria: "Rocky Balboa",
        filmes: [
            { id: 1366 },   // Rocky: Um Lutador
            { id: 1367 },   // Rocky II
            { id: 1371 },   // Rocky III
            { id: 1374 },   // Rocky IV
            { id: 1375 },   // Rocky V
            { id: 1246 }    // Rocky Balboa
        ]
    },
    {
        categoria: "Rambo",
        filmes: [
            { id: 1368 },   // Rambo: Programado para Matar
            { id: 1369 },   // Rambo II: A Missão
            { id: 1370 },   // Rambo III
            { id: 7555 },   // Rambo IV (2008)
            { id: 522938 }  // Rambo: Até o Fim
        ]
    },
    {
        categoria: "Exterminador do Futuro",
        filmes: [
            { id: 218 },    // O Exterminador do Futuro (1984)
            { id: 280 },    // O Exterminador do Futuro 2 (1991)
            { id: 296 }     // O Exterminador do Futuro 3 (2003)
        ]
    },
    {
        categoria: "De Volta para o Futuro",
        filmes: [
            { id: 105 },    // De Volta para o Futuro 1
            { id: 165 },    // De Volta para o Futuro 2
            { id: 196 }     // De Volta para o Futuro 3
        ]
    },

    // --- UNIVERSO MARVEL ---
    {
        categoria: "Vingadores",
        filmes: [
            { id: 24428 },  // Os Vingadores (2012)
            { id: 99861 },  // Vingadores: Era de Ultron
            { id: 299536 }, // Vingadores: Guerra Infinita
            { id: 299534 }  // Vingadores: Ultimato
        ]
    },
    {
        categoria: "Capitão América",
        filmes: [
            { id: 1771 },   // Capitão América: O Primeiro Vingador
            { id: 100402 }, // Capitão América: O Soldado Invernal
            { id: 271110 }  // Capitão América: Guerra Civil
        ]
    },
    {
        categoria: "Homem-Aranha",
        filmes: [
            { id: 557 },    // Homem-Aranha (Tobey 1)
            { id: 558 },    // Homem-Aranha 2 (Tobey 2)
            { id: 559 },    // Homem-Aranha 3 (Tobey 3)
            { id: 1930 },   // O Espetacular Homem-Aranha (Andrew 1)
            { id: 102382 }, // O Espetacular Homem-Aranha 2 (Andrew 2)
            { id: 315635 }, // Homem-Aranha: De Volta ao Lar (Tom 1)
            { id: 429617 }, // Homem-Aranha: Longe de Casa (Tom 2)
            { id: 634649 }, // Homem-Aranha: Sem Volta para Casa (Tom 3)
            { id: 324857 }, // Homem-Aranha: No Aranhaverso
            { id: 569094 } // Homem-Aranha: Através do Aranhaverso
        ]
    },

    // --- NACIONAL ---
    {
        categoria: "Cinema Nacional",
        filmes: [
            { id: 7347 },   // Tropa de Elite
            { id: 47931 },  // Tropa de Elite 2
            { id: 73624 },   // O Homem do Futuro
            { id: 40096 },  // O Auto da Compadecida
            { id: 52345 },  // Lisbela e o Prisioneiro
            { id: 59474 },  // Cazuza: O Tempo Não Pára
            { id: 195423 }, // Faroeste Caboclo
            { id: 191034 }, // Somos Tão Jovens
            { id: 540734 }, // Eduardo e Mônica
            { id: 459670 }, // Turma da Mônica: Laços
            { id: 662745 }  // Turma da Mônica: Lições
        ]
    },

    // --- CATEGORIAS POR GÊNERO ---
    {
        categoria: "Ação e Aventura",
        filmes: [
            { id: 744 },    // Top Gun: Ases Indomáveis
            { id: 497698 }, // Viúva Negra
            { id: 23483 },  // Kick-Ass: Quebrando Tudo
            { id: 59859 }, // Kick-Ass 2
            { id: 9874 },  // Cobra (Stallone)
            { id: 11037 },  // Águia de Aço
            { id: 10135 },  // Matador de Aluguel (1989)
            { id: 187 },    // Sin City: A Cidade do Pecado
            { id: 189 }    // Sin City: A Dama Fatal
        ]
    },
    {
        categoria: "Clássicos",
        filmes: [ 
            { id: 621 },    // Grease: Nos Tempos da Brilhantina
            { id: 88 },     // Dirty Dancing: Ritmo Quente
            { id: 48482 },  // Ladrão de Corações (1984)
            { id: 10246 },  // Porky's
            { id: 19698 },  // Porky's 2
            { id: 23919 },  // Porky's 3 - Porky's Contra-Ataca
            { id: 10428 },  // Hackers: Piratas de Computador
            { id: 11824 },  // O Garoto do Futuro (Teen Wolf)
            { id: 860 },    // Jogos de Guerra (WarGames)
            { id: 6978 }    // Os Aventureiros do Bairro Proibido
        ]
    },
    {
        categoria: "Fantasia",
        filmes: [
            { id: 4011 },   // Beetlejuice (1988)
            { id: 917496 }, // Beetlejuice 2 (2024)
            { id: 97 },     // Tron (1982)
            { id: 849 },    // Krull
            { id: 73209 }   // O Arqueiro e a Feiticeira
        ]
    },
    {
        categoria: "Drama",
        filmes: [
            { id: 7214 },   // Coach Carter: Treino para a Vida
            { id: 381284 }  // Estrelas Além do Tempo
        ]
    }
];
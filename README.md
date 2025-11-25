<div align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" height="100" alt="Netflix Logo" style="margin-right: 20px;" />
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://www.themoviedb.org/assets/2/v4/logos/v2/blue_square_2-d537fb228cf3ded904ef09b136fe3fec72548ebc1fea3fbbd1ad9e36364db38b.svg" height="100" alt="TMDB Logo" />
</div>

<br>

# 🎬 My Netflix - Local Media Center

Um front-end moderno e responsivo que transforma sua pasta de vídeos locais em uma experiência de streaming estilo Netflix. O projeto consome a API do [TheMovieDB (TMDB)](https://www.themoviedb.org/) para obter capas, sinopses, elenco e biografias automaticamente.

![Status](https://img.shields.io/badge/Status-Concluído-green)
![Tech](https://img.shields.io/badge/Tech-HTML%20%7C%20CSS%20%7C%20JS-blue)

## ✨ Funcionalidades

- **Interface Imersiva:** Design escuro inspirado na Netflix com animação de introdução ("Tudum").
- **Player Profissional:** Utiliza a biblioteca **Plyr.js** para reprodução de vídeo.
- **Suporte a Legendas:** Converte automaticamente arquivos locais `.srt` para o formato web, com estilo personalizado (Fonte Nunito arredondada amarela).
- **Dados Automáticos:** Busca pôsteres, backdrops e sinopses via API do TMDB.
- **Informações de Elenco:**
  - Lista de atores com fotos.
  - Perfil individual do ator com biografia (com fallback para inglês) e filmografia visual.
- **Organização:** Sistema de categorias (Sagas, Gêneros, etc.).
- **Navegação:** Fluxo completo: Categorias -> Lista de Filmes -> Detalhes -> Player.
- **Google Drive (Opcional):** Suporte para rodar vídeos hospedados no Drive.

## 🛠️ Tecnologias Utilizadas

- **HTML5 & CSS3** (Flexbox/Grid, Animações, Responsividade)
- **JavaScript (Vanilla ES6+)**
- **Plyr.js** (Player de Vídeo)
- **TheMovieDB API** (Metadados)
- **Google Fonts** (Nunito)

---

## 🚀 Como Rodar o Projeto

### Pré-requisitos
Como o projeto carrega arquivos locais (legendas `.srt` e vídeos), os navegadores bloqueiam o acesso direto (CORS) se você apenas clicar duas vezes no `index.html`. **É necessário usar um servidor local.**

### Passo a Passo

1. **Clone ou baixe este repositório.**
2. **Instale uma extensão de servidor local:**
   - Se usa **VS Code**: Instale a extensão **"Live Server"**.
   - Se tem **Python** instalado: Rode `python -m http.server` no terminal.
   - Se tem **Node.js**: Rode `npx http-server`.
3. **Inicie o Servidor:**
   - No VS Code, clique com o botão direito no `index.html` e escolha **"Open with Live Server"**.

---

## 📂 Estrutura de Pastas Obrigatória

Para que o sistema reconheça os filmes, seus arquivos devem ser renomeados com o **ID do TMDB**.

```text
/projeto
  ├── index.html
  ├── style.css
  ├── script.js
  ├── filmes.js       <-- Onde você configura as categorias
  ├── drive.js        <-- (Opcional) Para links do Google Drive
  ├── tudum.mp3       <-- Som da intro
  ├── /movies         <-- Coloque seus arquivos .mp4 aqui
  │    ├── 11.mp4     (Star Wars IV)
  │    └── 1771.mp4   (Capitão América)
  └── /srt            <-- Coloque suas legendas .srt aqui
       ├── 11.srt
       └── 1771.srt
````

### Como descobrir o ID do Filme?

1.  Vá até [themoviedb.org](https://www.themoviedb.org/).
2.  Pesquise o filme.
3.  O ID é o número na URL. Ex: `https://www.themoviedb.org/movie/11-star-wars`. O ID é **11**.

-----

## ⚙️ Configuração (`filmes.js`)

Abra o arquivo `filmes.js` para editar seu catálogo. Siga este padrão:

```javascript
const catalogo = [
    {
        categoria: "Minha Categoria Favorita",
        filmes: [
            { id: 11 },    // ID do filme 1
            { id: 1771 },  // ID do filme 2
            { id: 550 }    // ID do filme 3
        ]
    },
    // ... outras categorias
];
```

-----

## 📺 Formatos de Vídeo

O projeto foi otimizado para navegadores web modernos.

  - **Vídeo:** Use **.mp4** (Codec H.264). Arquivos `.mkv` ou `.avi` **não** rodarão nativamente. Use o [HandBrake](https://handbrake.fr/) para converter se necessário.
  - **Áudio:** O navegador toca apenas a primeira faixa de áudio. Se tiver Dual Audio, remova a faixa indesejada na conversão.

-----

## ☁️ Integração com Google Drive

Para usar vídeos do Drive ao invés da pasta local:

1.  Compartilhe o arquivo no Drive como "Qualquer pessoa com o link".
2.  Pegue o ID do arquivo (a parte alfanumérica do link).
3.  No arquivo `drive.js`, adicione:

<!-- end list -->

```javascript
const driveMap = {
    "11": "ID_DO_ARQUIVO_NO_DRIVE_AQUI",
    "1771": "OUTRO_ID_DO_DRIVE_AQUI"
};
```

*Nota: As legendas devem continuar na pasta local `/srt`.*

-----

## 🎨 Customização

  - **Legendas:** A aparência (amarela, fonte Nunito, borda preta) pode ser alterada no `style.css` na classe `.plyr__caption`.
  - **Cores:** As variáveis CSS no topo do `style.css` controlam as cores principais (`--netflix-red`, etc).

-----

## 📝 Licença

Este é um projeto de estudo e uso pessoal. Todo o conteúdo de mídia (pôsteres, informações) é propriedade de seus respectivos donos e fornecido pela API do TMDB.

-----

Desenvolvido com 💻 e 🍿.

```
```

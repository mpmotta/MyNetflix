const API_KEY = "ec332d19e6fed067df0160ce34067cc4";
const BASE_URL = "https://api.themoviedb.org/3";
const LANGUAGE = "&language=pt-BR";
const IMG_URL = "https://image.tmdb.org/t/p/w500";
const BACKDROP_URL = "https://image.tmdb.org/t/p/original";
const PLACEHOLDER_IMG = "https://via.placeholder.com/500x750/111/fff?text=Sem+Imagem";

let player = null;

// --- 1. LÓGICA DE BUSCA (NOVO) ---
const searchInput = document.getElementById('search-input');
searchInput.addEventListener('input', function(e) {
    const term = e.target.value.toLowerCase();
    
    // Se estiver vazio, volta para a Home
    if (term.length === 0) {
        document.getElementById("search-results-view").style.display = "none";
        document.getElementById("categories-menu").style.display = "block";
        return;
    }

    // Esconde tudo e mostra tela de busca
    document.getElementById("categories-menu").style.display = "none";
    document.getElementById("movies-view").style.display = "none";
    document.getElementById("actor-details-view").style.display = "none";
    
    const searchView = document.getElementById("search-results-view");
    searchView.style.display = "block";
    const searchGrid = document.getElementById("search-grid");
    searchGrid.innerHTML = "";

    // Filtra no catalogo
    let foundMovies = [];
    catalogo.forEach(cat => {
        cat.filmes.forEach(film => {
            if (film.name.toLowerCase().includes(term)) {
                foundMovies.push(film);
            }
        });
    });

    // Remove duplicados (caso o mesmo filme esteja em 2 categorias)
    foundMovies = [...new Map(foundMovies.map(item => [item.id, item])).values()];

    // Renderiza
    if (foundMovies.length === 0) {
        searchGrid.innerHTML = "<h3>Nenhum filme encontrado.</h3>";
    } else {
        foundMovies.forEach(async (movieRef) => {
            const movieData = await fetchMovieData(movieRef.id);
            if (movieData) {
                const posterSrc = movieData.poster_path ? `${IMG_URL}${movieData.poster_path}` : PLACEHOLDER_IMG;
                const card = document.createElement("div");
                card.className = "movie-card";
                card.innerHTML = `<img src="${posterSrc}"><p class="movie-title">${movieData.title}</p>`;
                card.onclick = () => openMovieDetails(movieData);
                searchGrid.appendChild(card);
            }
        });
    }
});


// --- 2. INTRODUÇÃO ---
function startExperience() {
    const introDiv = document.getElementById("intro-animation");
    const logo = document.querySelector(".intro-logo");
    const btn = document.getElementById("start-btn");
    const audio = document.getElementById("intro-sound");

    enterFullScreen();

    if(audio) {
        audio.volume = 0.5;
        audio.play().catch(e => console.log("Erro som:", e));
    }

    btn.style.display = "none";
    logo.classList.add("animate");

    setTimeout(() => { introDiv.classList.add("fade-out"); }, 2500);
    setTimeout(() => { introDiv.style.display = "none"; }, 4000);

    if(document.getElementById("categories-grid").innerHTML === "") {
        renderCategoryMenu();
    }
}

function enterFullScreen() {
    const elem = document.documentElement;
    if (elem.requestFullscreen) elem.requestFullscreen().catch(err => {});
    else if (elem.webkitRequestFullscreen) elem.webkitRequestFullscreen();
}

// --- 3. API FETCHERS ---
async function fetchMovieData(id) {
    try {
        let response = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}${LANGUAGE}`);
        let data = await response.json();
        
        if (!response.ok || !data.overview) {
            response = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`);
            data = await response.json();
        }

        if (!response.ok) return null;
        return data;
    } catch (error) { return null; }
}

async function fetchCast(id) {
    try {
        const response = await fetch(`${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}${LANGUAGE}`);
        const data = await response.json();
        return data.cast || [];
    } catch (error) { return []; }
}

// BUSCA DETALHES DA PESSOA
async function fetchActorDetails(personId) {
    try {
        let response = await fetch(`${BASE_URL}/person/${personId}?api_key=${API_KEY}${LANGUAGE}`);
        let data = await response.json();

        if (!data.biography || data.biography.trim() === "") {
            const responseEn = await fetch(`${BASE_URL}/person/${personId}?api_key=${API_KEY}&language=en-US`);
            const dataEn = await responseEn.json();
            if (dataEn.biography) {
                data.biography = dataEn.biography;
            }
        }
        return data;
    } catch (error) { return null; }
}

async function fetchActorCredits(personId) {
    try {
        const response = await fetch(`${BASE_URL}/person/${personId}/movie_credits?api_key=${API_KEY}${LANGUAGE}`);
        const data = await response.json();
        return data.cast.sort((a, b) => b.popularity - a.popularity) || [];
    } catch (error) { return []; }
}


// --- 4. MENU CATEGORIAS ---
async function renderCategoryMenu() {
    const menuGrid = document.getElementById("categories-grid");
    menuGrid.innerHTML = "";

    if (typeof catalogo === 'undefined') return;

    for (const cat of catalogo) {
        const card = document.createElement("div");
        card.className = "category-card";
        const bgId = "bg-" + cat.categoria.replace(/\s+/g, ''); 
        
        card.innerHTML = `<img src="" class="category-bg" id="${bgId}"><div class="category-name">${cat.categoria}</div>`;
        card.onclick = () => openCategoryPage(cat);
        menuGrid.appendChild(card);

        if (cat.filmes.length > 0) {
            const firstMovie = await fetchMovieData(cat.filmes[0].id);
            if (firstMovie) {
                const bgImage = firstMovie.backdrop_path ? `${BACKDROP_URL}${firstMovie.backdrop_path}` : 
                                (firstMovie.poster_path ? `${IMG_URL}${firstMovie.poster_path}` : null);
                if(bgImage) document.getElementById(bgId).src = bgImage;
            }
        }
    }
}

// --- 5. LISTA FILMES ---
async function openCategoryPage(categoryObj) {
    document.getElementById("categories-menu").style.display = "none";
    document.getElementById("movies-view").style.display = "block";
    document.getElementById("category-header-title").innerText = categoryObj.categoria;
    
    const moviesGrid = document.getElementById("movies-grid");
    moviesGrid.innerHTML = "<p>Carregando...</p>";
    moviesGrid.innerHTML = ""; 

    for (const filmeRef of categoryObj.filmes) {
        const movieData = await fetchMovieData(filmeRef.id);
        if (movieData) {
            const posterSrc = movieData.poster_path ? `${IMG_URL}${movieData.poster_path}` : PLACEHOLDER_IMG;
            const card = document.createElement("div");
            card.className = "movie-card";
            card.innerHTML = `<img src="${posterSrc}"><p class="movie-title">${movieData.title}</p>`;
            card.onclick = () => openMovieDetails(movieData);
            moviesGrid.appendChild(card);
        }
    }
}

// --- 6. DETALHES DO FILME ---
function openMovieDetails(movie) {
    // Esconde tela de busca se estiver aberta
    document.getElementById("search-results-view").style.display = "none";
    document.getElementById("movies-view").style.display = "none";
    document.getElementById("actor-details-view").style.display = "none"; 

    const detailsView = document.getElementById("movie-details-view");
    detailsView.style.display = "flex";
    
    const bgUrl = movie.backdrop_path ? `${BACKDROP_URL}${movie.backdrop_path}` : 
                 (movie.poster_path ? `${IMG_URL}${movie.poster_path}` : "");
    detailsView.style.backgroundImage = `url(${bgUrl})`;
    
    document.getElementById("detail-title").innerText = movie.title;
    document.getElementById("detail-overview").innerText = movie.overview || "Sinopse não disponível.";
    document.getElementById("detail-year").innerText = movie.release_date ? movie.release_date.split('-')[0] : "";

    document.getElementById("btn-watch").onclick = () => playWithPlyr(movie);
    document.getElementById("btn-cast").onclick = () => openCastScreen(movie);
}

// --- 7. ATORES (LISTA) ---
async function openCastScreen(movie) {
    document.getElementById("movie-details-view").style.display = "none";
    document.getElementById("cast-view").style.display = "block";
    const castGrid = document.getElementById("cast-grid");
    castGrid.innerHTML = "<p>Carregando elenco...</p>";
    
    const cast = await fetchCast(movie.id);
    castGrid.innerHTML = ""; 

    cast.slice(0, 18).forEach(actor => {
        const profileSrc = actor.profile_path ? `${IMG_URL}${actor.profile_path}` : PLACEHOLDER_IMG;
        const div = document.createElement("div");
        div.className = "actor-card";
        div.style.cursor = "pointer"; 
        div.innerHTML = `<img src="${profileSrc}" class="actor-img"><p class="actor-name">${actor.name}</p>`;
        div.onclick = () => openActorView(actor.id);
        castGrid.appendChild(div);
    });
}

// --- 8. PERFIL DO ATOR ---
async function openActorView(actorId) {
    document.getElementById("cast-view").style.display = "none";
    const actorView = document.getElementById("actor-details-view");
    actorView.style.display = "block";

    const details = await fetchActorDetails(actorId);
    const credits = await fetchActorCredits(actorId);

    if (!details) return;

    const profileSrc = details.profile_path ? `${IMG_URL}${details.profile_path}` : PLACEHOLDER_IMG;
    document.getElementById("actor-profile-img").src = profileSrc;
    document.getElementById("actor-name").innerText = details.name;
    
    const bday = details.birthday ? details.birthday.split('-').reverse().join('/') : "?";
    const place = details.place_of_birth ? ` (${details.place_of_birth})` : "";
    document.getElementById("actor-birth").innerText = `Nascimento: ${bday}${place}`;
    
    const bioText = details.biography || "Biografia não disponível.";
    document.getElementById("actor-bio").innerHTML = bioText.replace(/\n/g, '<br>');

    // Filmografia
    const grid = document.getElementById("actor-movies-grid");
    grid.innerHTML = "";

    credits.forEach(movie => {
        if (movie.poster_path) {
            const card = document.createElement("div");
            card.className = "movie-card";
            card.style.cursor = "default";
            card.innerHTML = `<img src="${IMG_URL}${movie.poster_path}"><p class="movie-title">${movie.title}</p>`;
            grid.appendChild(card);
        }
    });
}

// --- 9. PLAYER PLYR ---
async function playWithPlyr(movie) {
    const overlay = document.getElementById("video-overlay");
    const container = document.getElementById("video-container");
    const pausedScreen = document.getElementById("paused-screen");
    
    let videoUrl = "";
    if (typeof driveMap !== 'undefined' && driveMap[movie.id]) {
        videoUrl = `https://drive.google.com/uc?export=download&id=${driveMap[movie.id]}`;
    } else {
        videoUrl = `movies/${movie.id}.mp4`;
    }

    const srtPath = `srt/${movie.id}.srt`;

    overlay.style.display = "flex";
    pausedScreen.style.display = "none"; 

    let trackHTML = "";
    try {
        const response = await fetch(srtPath);
        if (response.ok) {
            const srtText = await response.text();
            if(srtText.length > 10) {
                const vttText = srtToVtt(srtText);
                const vttBlob = new Blob([vttText], { type: 'text/vtt' });
                const vttUrl = URL.createObjectURL(vttBlob);
                trackHTML = `<track kind="captions" label="Português" srclang="pt" src="${vttUrl}" default>`;
            }
        }
    } catch (e) { console.log("Legenda erro:", e); }

    container.innerHTML = `
        <video id="player" playsinline controls crossorigin="anonymous">
            <source src="${videoUrl}" type="video/mp4" />
            ${trackHTML}
        </video>
    `;

    player = new Plyr('#player', {
        controls: ['play-large', 'play', 'progress', 'current-time', 'mute', 'volume', 'captions', 'settings', 'fullscreen'],
        autoplay: true,
        captions: { active: true, language: 'pt', update: true }
    });

    player.on('ready', () => {
        player.toggleCaptions(true);
        player.play();
    });

    // EVENTOS PAUSE/PLAY
    player.on('pause', () => {
        if (!player.ended) {
            pausedScreen.style.display = "flex";
        }
    });

    player.on('play', () => {
        pausedScreen.style.display = "none";
    });
}

window.resumeVideo = function() {
    if (player) {
        player.play();
    }
}

function srtToVtt(srtData) {
    return "WEBVTT\n\n" + srtData.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2').replace(/\r\n/g, '\n'); 
}

// --- NAVEGAÇÃO ---
window.goHome = function() {
    document.getElementById("movies-view").style.display = "none";
    document.getElementById("search-results-view").style.display = "none";
    document.getElementById("categories-menu").style.display = "block";
    document.getElementById("movies-grid").innerHTML = "";
    
    // Limpa a busca
    document.getElementById('search-input').value = "";
}

window.goBackToMovies = function() {
    document.getElementById("movie-details-view").style.display = "none";
    
    // Se estava buscando, volta pra busca. Se não, volta pra categoria.
    if (document.getElementById('search-input').value !== "") {
        document.getElementById("search-results-view").style.display = "block";
    } else {
        document.getElementById("movies-view").style.display = "block";
    }
}

window.closeCastView = function() {
    document.getElementById("cast-view").style.display = "none";
    document.getElementById("movie-details-view").style.display = "flex";
}

window.closeActorView = function() {
    document.getElementById("actor-details-view").style.display = "none";
    document.getElementById("cast-view").style.display = "block";
}

window.closeVideoPlayer = function() {
    document.getElementById("video-overlay").style.display = "none";
    document.getElementById("paused-screen").style.display = "none";
    if (player) {
        player.destroy();
        player = null;
    }
    document.getElementById("video-container").innerHTML = "";
}

// FECHAR COM ESC
document.addEventListener('keydown', function(event) {
    if (event.key === "Escape") {
        if(document.getElementById("video-overlay").style.display === "flex") {
            window.closeVideoPlayer();
        }
    }
});

if (typeof catalogo !== 'undefined') renderCategoryMenu();
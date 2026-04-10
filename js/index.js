 // --------------------------------------------------------------
    // ARRAY PRINCIPAL DE JUEGOS - SOLO LOS QUE EXISTEN EN TU LISTA
    // Se respetan los juegos que ya tenías, sin inventar links falsos.
    // Las imágenes y links son exactamente los que usabas originalmente.
    // Cada juego tiene: nombre, img, link, categoria (arcade/clasico/pelea/retro)
    // --------------------------------------------------------------
    const juegosRegistrados = [
        {
            id: 1,
            nombre: "Tetris",
            imgSrc: "assets/tetris.png",
            link: "offline/tetrispc.html",
            categoria: "clasico",
            desc: "El clásico de bloques"
        },
        {
            id: 2,
            nombre: "Pong",
            imgSrc: "assets/pong.png",
            link: "offline/pong.html",
            categoria: "arcade",
            desc: "Tenis de los 70s"
        },
        {
            id: 3,
            nombre: "Pac-Man",
            imgSrc: "assets/pacman.png",
            link: "offline/pacman.html",
            categoria: "retro",
            desc: "Come puntos y esquiva fantasmas"
        },
        {
            id: 4,
            nombre: "Donkey Kong",
            imgSrc: "assets/donkey.png",
            link: "https://www.minijuegos.com/embed/donkey-kong",
            categoria: "arcade",
            desc: "Mario y la escalera"
        },
        {
            id: 5,
            nombre: "Tetris Moderno",
            imgSrc: "assets/tetris.webp",
            link: "tetris2.html",
            categoria: "clasico",
            desc: "Tetris renovado"
        },
        {
            id: 6,
            nombre: "Paimon",
            imgSrc: "assets/pai.png",
            link: "https://paimonbetaweb.netlify.app/",
            categoria: "pelea",
            desc: "Aventura con Paimon"
        },
        {
            id: 7,
            nombre: "Snake",
            imgSrc: "assets/snake.jpeg",
            link: "https://games.coolgames.com/snake/en/1.0.0/index.html",
            categoria: "retro",
            desc: "La serpiente clásica"
        },
        {
            id: 8,
            nombre: "Space Invaders",
            imgSrc: "assets/space.png",
            link: "https://www.minijuegos.com/embed/space-invaders-i5469",
            categoria: "arcade",
            desc: "Invasores del espacio"
        },
        {
            id: 9,
            nombre: "Marvel Vs Capcom",
            imgSrc: "assets/marvel.jpg",
            link: "https://www.minijuegos.com/embed/marvel-vs-capcom-clash-of-super-heroes",
            categoria: "pelea",
            desc: "Combate de superhéroes"
        },
        {
            id: 10,
            nombre: "Pong 3D",
            imgSrc: "assets/pong.jfif",
            link: "https://ext.minijuegosgratis.com/tabletennis/game.html?mp_api_as3_url=https%3A%2F%2Fssl.minijuegosgratis.com%2Flechuck%2Fas3%2Flatest.swf&mp_api_as3_url_bck=https%3A%2F%2Fapi.minijuegos.com%2Flechuck%2Fclient-as%2F&mp_api_id=6312&mp_api_js_url=https%3A%2F%2Fssl.minijuegosgratis.com%2Flechuck%2Fjs%2Flatest.js&mp_api_js_url_bck=https%3A%2F%2Fapi.minijuegos.com%2Flechuck%2Fclient-js%2F&mp_assets=https%3A%2F%2Fs2.minijuegosgratis.com%2F&mp_embed=0&mp_game_id=221767&mp_game_uid=table-tennis-world-tour&mp_game_url=https%3A%2F%2Fwww.minijuegos.com%2Fembed%2Ftable-tennis-world-tour&mp_int=1&mp_locale=es_ES&mp_player_type=IFRAME&mp_site_https_url=https%3A%2F%2Fwww.minijuegos.com%2F&mp_site_name=minijuegos.com&mp_site_url=https%3A%2F%2Fwww.minijuegos.com%2F&mp_timezone=Europe%2FMadrid&mp_view_type=&mini_signature=6d85e878bdc87d3a22cab445a0f3c3c1&xdm_e=https%3A%2F%2Fwww.minijuegos.com&xdm_c=default6324&xdm_p=1",
            categoria: "arcade",
            desc: "Tenis de mesa futurista"
        },
        {
            id: 11,
            nombre: "Tetra Blocks",
            imgSrc: "assets/tetra.webp",
            link: "https://html5.gamedistribution.com/rvvASMiM/4e263000c9f447d8a322a26fb4f40016/index.html?gd_sdk_referrer_url=https%3A%2F%2Fwww.minijuegos.com%2Fjuego%2Ftetra-blocks&mp_api_as3_url=https%3A%2F%2Fssl.minijuegosgratis.com%2Flechuck%2Fas3%2Flatest.swf&mp_api_as3_url_bck=https%3A%2F%2Fapi.minijuegos.com%2Flechuck%2Fclient-as%2F&mp_api_id=3958&mp_api_js_url=https%3A%2F%2Fssl.minijuegosgratis.com%2Flechuck%2Fjs%2Flatest.js&mp_api_js_url_bck=https%3A%2F%2Fapi.minijuegos.com%2Flechuck%2Fclient-js%2F&mp_assets=https%3A%2F%2Fs2.minijuegosgratis.com%2F&mp_embed=0&mp_game_id=238073&mp_game_uid=tetra-blocks&mp_game_url=https%3A%2F%2Fwww.minijuegos.com%2Fjuego%2Ftetra-blocks&mp_int=1&mp_locale=es_ES&mp_player_type=IFRAME&mp_site_https_url=https%3A%2F%2Fwww.minijuegos.com%2F&mp_site_name=minijuegos.com&mp_site_url=https%3A%2F%2Fwww.minijuegos.com%2F&mp_timezone=America%2FMexico_City&mp_view_type=&mini_signature=fda3c16bcb85e3e4c28711fc1a1e7e10&xdm_e=https%3A%2F%2Fwww.minijuegos.com&xdm_c=default4899&xdm_p=1&gd_zone_config=eyJwYXJlbnRVUkwiOiJodHRwczovL3d3dy5taW5panVlZ29zLmNvbS9qdWVnby90ZXRyYS1ibG9ja3MiLCJwYXJlbnREb21haW4iOiJtaW5panVlZ29zLmNvbSIsInRvcERvbWFpbiI6Im1pbmlqdWVnb3MuY29tIiwiaGFzSW1wcmVzc2lvbiI6ZmFsc2UsImxvYWRlckVuYWJsZWQiOnRydWUsImhvc3QiOiJodG1sNS5nYW1lZGlzdHJpYnV0aW9uLmNvbSIsInZlcnNpb24iOiIxLjUuMTgifQ%253D%253D",
            categoria: "arcade",
            desc: "Tetris Neon"
        },
        {
            id: 12,
            nombre: "Tetris NES",
            imgSrc: "assets/terisnes.webp",
            link: "https://oldgameshelf.com/es/games/nes/tetris-1063",
            categoria: "arcade",
            desc: "Tetris Neon"
        },
        {
            id: 13,
            nombre: "Tetris n-blox",
            imgSrc: "assets/tetris1.webp",
            link: "https://www.freetetris.org/",
            categoria: "arcade",
            desc: "Tetris Neon"
        },
        {
            id: 14,
            nombre: "Tetris Free-Online",
            imgSrc: "assets/tetris1.webp",
            link: "https://play.tetris.com/",
            categoria: "arcade",
            desc: "Tetris Neon"
        }
    ];

    let filtroActivo = "todos";

    function renderizarJuegos() {
        const gridContainer = document.getElementById("gamesGrid");
        if (!gridContainer) return;

        let juegosFiltrados = juegosRegistrados;
        if (filtroActivo !== "todos") {
            juegosFiltrados = juegosRegistrados.filter(juego => juego.categoria === filtroActivo);
        }

        if (juegosFiltrados.length === 0) {
            gridContainer.innerHTML = `<div class="empty-message">⚠️ No hay juegos en esta categoría. ¡Prueba con otra! ⚠️</div>`;
            return;
        }

        let html = "";
        for (let juego of juegosFiltrados) {
            const imgOnError = "this.onerror=null; this.src='assets/logowin.png'";
            html += `
                <div class="game-card" data-id="${juego.id}">
                    <div class="game-logo">
                        <img src="${juego.imgSrc}" alt="${juego.nombre}" onerror="${imgOnError}" loading="lazy">
                    </div>
                    <div class="game-title">${escapeHTML(juego.nombre)}</div>
                    <button class="btn-jugar" data-link="${juego.link}" data-name="${juego.nombre}">▶ JUGAR</button>
                </div>
            `;
        }
        gridContainer.innerHTML = html;

        const botones = document.querySelectorAll(".btn-jugar");
        botones.forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                const link = btn.getAttribute("data-link");
                const nombreJuego = btn.getAttribute("data-name");
                if (link && link !== "#" && link.trim() !== "") {
                    window.open(link, "_blank", "noopener,noreferrer");
                } else {
                    alert(`El juego "${nombreJuego}" no tiene un enlace válido en este momento.`);
                }
            });
        });
    }

    function escapeHTML(str) {
        if (!str) return "";
        return str.replace(/[&<>]/g, function(m) {
            if (m === '&') return '&amp;';
            if (m === '<') return '&lt;';
            if (m === '>') return '&gt;';
            return m;
        });
    }

    function inicializarFiltros() {
        const botonesFiltro = document.querySelectorAll(".filter-btn");
        botonesFiltro.forEach(btn => {
            btn.addEventListener("click", () => {
                const catSeleccionada = btn.getAttribute("data-cat");
                if (catSeleccionada) {
                    filtroActivo = catSeleccionada;
                    botonesFiltro.forEach(b => b.classList.remove("active"));
                    btn.classList.add("active");
                    renderizarJuegos();
                }
            });
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        inicializarFiltros();
        renderizarJuegos();
    });
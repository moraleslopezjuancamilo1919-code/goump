/**
 * MOTOR GOUMP v4.0
 * Lógica en español para interacción de usuario
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. CONTROL DE PRELOADER (PANTALLA DE CARGA)
    const preloader = document.getElementById('preloader');
    const barra = document.getElementById('preloader-bar');
    let progreso = 0;
    
    const intervaloCarga = setInterval(() => {
        progreso += Math.random() * 25;
        if (progreso > 100) progreso = 100;
        if (barra) barra.style.width = `${progreso}%`;
        
        if (progreso >= 100) {
            clearInterval(intervaloCarga);
            setTimeout(() => {
                if (preloader) {
                    preloader.style.opacity = '0';
                    setTimeout(() => preloader.remove(), 1000);
                }
            }, 500);
        }
    }, 150);

    // 2. MODO INGENIERÍA (BLUEPRINT)
    const botonPlano = document.getElementById('blueprint-toggle');
    if (botonPlano) {
        botonPlano.addEventListener('click', () => {
            document.body.classList.toggle('blueprint');
            const activo = document.body.classList.contains('blueprint');
            botonPlano.innerText = activo ? "MODO INGENIERÍA: ON" : "MODO INGENIERÍA: OFF";
        });
    }

    // 3. MENÚ MÓVIL
    const btnMenu = document.getElementById('btnMenu');
    const panelMenu = document.getElementById('panelMenu');
    if (btnMenu && panelMenu) {
        btnMenu.addEventListener('click', () => {
            panelMenu.classList.toggle('hidden');
        });
    }

    // 4. CALCULADORA DE PROYECTOS
    const checks = document.querySelectorAll('.service-check');
    const totalDisplay = document.getElementById('total-val');
    
    checks.forEach(check => {
        check.addEventListener('change', () => {
            let acumulado = 0;
            checks.forEach(c => {
                if (c.checked) acumulado += parseInt(c.value);
            });
            animarNumero(totalDisplay, parseInt(totalDisplay.innerText.replace(/\./g, '')), acumulado, 500);
        });
    });

    function animarNumero(elemento, inicio, fin, duracion) {
        let startTime = null;
        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duracion, 1);
            const actual = Math.floor(progress * (fin - inicio) + inicio);
            elemento.innerText = actual.toLocaleString('es-CO');
            if (progress < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
    }

    // 5. EFECTO REVEAL (INTERSECTION OBSERVER)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('show');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // 6. SIMULADOR DE LATENCIA
    const latencyVal = document.getElementById('latency-val');
    if (latencyVal) {
        setInterval(() => {
            const ms = Math.floor(Math.random() * (26 - 14) + 14);
            latencyVal.innerText = ms;
        }, 3000);
    }
});
function activarVozHero() {
    const video = document.getElementById('vid-hero');
    const btnTexto = document.getElementById('txt-audio');

    if (video.muted) {
        // 1. Quitar el silencio
        video.muted = false;
        video.volume = 1.0; 
        
        // 2. Reiniciar para que se escuche desde el principio
        video.currentTime = 0;

        // 3. Forzar reproducción (Esto soluciona el bloqueo del navegador)
        const playPromise = video.play();

        if (playPromise !== undefined) {
            playPromise.then(_ => {
                // El audio empezó a sonar correctamente
                btnTexto.innerText = "Silenciar Audio";
                console.log("Audio de IA activado correctamente");
            }).catch(error => {
                // Si el navegador aún bloquea, lo intentamos de nuevo sin reiniciar
                console.log("Error de reproducción, reintentando...");
                video.play();
            });
        }
    } else {
        // SILENCIAR
        video.muted = true;
        btnTexto.innerText = "Escuchar Presentación";
    }
}
/**
 * CONTROL DE AUDIO PARA SECCIÓN NOSOTROS
 */
function activarVozNosotros() {
    const video = document.getElementById('vid-nosotros');
    const btnTexto = document.getElementById('txt-nosotros');

    if (video.muted) {
        // ACTIVAR AUDIO
        video.muted = false;
        video.volume = 1.0; 
        video.currentTime = 0; // Reinicia para escuchar desde el inicio

        const playPromise = video.play();

        if (playPromise !== undefined) {
            playPromise.then(_ => {
                btnTexto.innerText = "Silenciar";
                console.log("Audio de Nosotros activado");
            }).catch(error => {
                video.play();
            });
        }
    } else {
        // SILENCIAR
        video.muted = true;
        btnTexto.innerText = "Oír Historia";
    }
}
/**
 * CONTROL DE AUDIO MULTIPLE PARA PROYECTOS
 */
function toggleProyectoAudio(id, btn) {
    const todosLosVideos = document.querySelectorAll('#proyectos video');
    const videoActual = document.getElementById(id);

    // 1. Si vamos a activar este video, silenciamos todos los demás primero
    if (videoActual.muted) {
        todosLosVideos.forEach(v => {
            v.muted = true;
            // Quitamos el color activo a todos los botones de la sección proyectos
            v.parentElement.querySelector('button').classList.remove('bg-[#00f5a0]', 'bg-[#38bdf8]', 'bg-purple-400', 'text-black');
        });

        // 2. Activamos el actual
        videoActual.muted = false;
        videoActual.volume = 0.8;
        videoActual.currentTime = 0;
        videoActual.play();
        
        // Coloreamos el botón según el tipo de proyecto
        if(id === 'vid-p1') btn.classList.add('bg-[#00f5a0]', 'text-black');
        if(id === 'vid-p2') btn.classList.add('bg-[#38bdf8]', 'text-black');
        if(id === 'vid-p3') btn.classList.add('bg-purple-400', 'text-black');
        
    } else {
        // 3. Si ya estaba sonando, lo silenciamos
        videoActual.muted = true;
        btn.classList.remove('bg-[#00f5a0]', 'bg-[#38bdf8]', 'bg-purple-400', 'text-black');
    }
}
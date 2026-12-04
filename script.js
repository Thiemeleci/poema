/* ==========================================================================
   Carta digital para Hellen — interações
   JavaScript puro (Vanilla JS). Sem frameworks nem dependências.

   Responsabilidades:
   1. Validação da senha e transição de entrada
   2. Partículas luminosas / corações discretos no fundo
   3. Revelação gradual dos parágrafos ao rolar a página
   4. Indicador de progresso da leitura
   5. Botão flutuante "voltar ao início"
   6. Trilha sonora opcional (tolerante à ausência do arquivo MP3)
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     0. CONSTANTES E REFERÊNCIAS DE ELEMENTOS
     ------------------------------------------------------------------------ */

  // Senha de acesso.
  // IMPORTANTE (segurança): por ser um site estático, esta senha fica visível
  // no código-fonte. A validação está isolada na função `isValidPassword`,
  // o que facilita migrá-la para o servidor caso o site seja publicado.
  // Em produção, substitua por uma chamada ao backend que compara um hash.
  var ACCESS_PASSWORD = "151126";

  // Elementos da tela de acesso
  var loginScreen = document.getElementById("login-screen");
  var loginForm = document.getElementById("login-form");
  var loginInner = document.querySelector(".login__inner");
  var passwordInput = document.getElementById("password");
  var loginError = document.getElementById("login-error");
  var loginParticles = document.getElementById("login-particles");

  // Elementos da tela da carta
  var letterScreen = document.getElementById("letter-screen");
  var letterParticles = document.getElementById("letter-particles");
  var progressBar = document.getElementById("progress-bar");
  var toTopBtn = document.getElementById("to-top");
  var musicBtn = document.getElementById("music-toggle");
  var audio = document.getElementById("bg-music");

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. VALIDAÇÃO DA SENHA E TRANSIÇÃO
     ------------------------------------------------------------------------ */

  // Função única e isolada de validação — fácil de migrar para o servidor.
  function isValidPassword(value) {
    return String(value).trim() === ACCESS_PASSWORD;
  }

  // Mostra a mensagem delicada de erro, sem alertas nativos do navegador.
  function showError() {
    loginError.textContent =
      "Ops... parece que essa não é a chave certa. Tente mais uma vez. ❤️";
    loginError.classList.add("is-shown");

    // Pequena tremida discreta para reforçar o aviso
    loginInner.classList.remove("is-shaking");
    // Reflow para permitir reiniciar a animação caso ela já tenha rodado
    void loginInner.offsetWidth;
    loginInner.classList.add("is-shaking");
  }

  function clearError() {
    loginError.textContent = "";
    loginError.classList.remove("is-shown");
    loginInner.classList.remove("is-shaking");
  }

  // Revela a carta com uma transição suave (fade-out do login -> fade-in da carta).
  function unlockLetter() {
    loginScreen.classList.add("is-leaving");

    window.setTimeout(function () {
      loginScreen.classList.remove("is-active");
      loginScreen.hidden = true;

      letterScreen.hidden = false;
      // Força a rolagem para o topo ANTES de exibir o conteúdo,
      // usando behavior 'auto' para ignorar o scroll-behavior: smooth.
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });

      window.requestAnimationFrame(function () {
        letterScreen.classList.add("is-active");
        updateProgress();
      });
    }, prefersReducedMotion ? 0 : 700);
  }

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (isValidPassword(passwordInput.value)) {
      clearError();
      passwordInput.blur();
      unlockLetter();
    } else {
      showError();
      passwordInput.value = "";
      passwordInput.focus();
    }
  });

  // Limpa a mensagem assim que Hellen volta a digitar
  passwordInput.addEventListener("input", function () {
    if (loginError.classList.contains("is-shown")) {
      clearError();
    }
  });

  /* ------------------------------------------------------------------------
     2. PARTÍCULAS / CORAÇÕES DISCRETOS NO FUNDO
     ------------------------------------------------------------------------ */

  function createParticles(container, options) {
    if (!container) return;

    var count = options.count || 18;
    var allowHearts = options.hearts !== false;
    var fragment = document.createDocumentFragment();

    for (var i = 0; i < count; i++) {
      var particle = document.createElement("span");
      var isHeart = allowHearts && Math.random() < 0.18;

      particle.className = "particle" + (isHeart ? " particle--heart" : "");

      var size = isHeart ? 10 + Math.random() * 8 : 3 + Math.random() * 6;

      if (isHeart) {
        particle.textContent = "❤";
        particle.style.fontSize = size + "px";
      } else {
        particle.style.width = size + "px";
        particle.style.height = size + "px";
      }

      particle.style.left = Math.random() * 100 + "%";
      particle.style.setProperty("--drift", Math.random() * 80 - 40 + "px");

      var duration = 12 + Math.random() * 16; // 12s a 28s
      particle.style.animationDuration = duration + "s";
      particle.style.animationDelay = "-" + Math.random() * duration + "s";

      fragment.appendChild(particle);
    }

    container.appendChild(fragment);
  }

  // Fundo da tela de acesso: partículas mais presentes e luminosas
  createParticles(loginParticles, { count: 26, hearts: true });
  // Fundo da carta: partículas mais discretas
  createParticles(letterParticles, { count: 16, hearts: true });

  /* ------------------------------------------------------------------------
     3. REVELAÇÃO GRADUAL DOS PARÁGRAFOS AO ROLAR
     ------------------------------------------------------------------------ */

  var revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target); // revela apenas uma vez
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    // Sem suporte: exibe tudo imediatamente
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ------------------------------------------------------------------------
     4. INDICADOR DE PROGRESSO DA LEITURA + BOTÃO VOLTAR AO TOPO
     ------------------------------------------------------------------------ */

  function updateProgress() {
    var doc = document.documentElement;
    var scrollTop = window.pageYOffset || doc.scrollTop || 0;
    var scrollable = doc.scrollHeight - doc.clientHeight;
    var percent = scrollable > 0 ? (scrollTop / scrollable) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = percent.toFixed(2) + "%";
    }

    if (toTopBtn) {
      if (scrollTop > 400) {
        toTopBtn.classList.add("is-shown");
      } else {
        toTopBtn.classList.remove("is-shown");
      }
    }
  }

  // Throttle simples via requestAnimationFrame para manter leve no celular
  var ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        updateProgress();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateProgress);

  if (toTopBtn) {
    toTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     5. TRILHA SONORA OPCIONAL
     O botão só aparece se o arquivo de áudio existir. Se não existir,
     nada quebra: o site continua funcionando normalmente.
     Para adicionar música, coloque o arquivo em assets/audio/trilha.mp3
     ------------------------------------------------------------------------ */

  if (audio && musicBtn) {
    var isPlaying = false;

    audio.addEventListener("loadedmetadata", function () {
      musicBtn.hidden = false; // arquivo disponível: mostra o botão
    });

    audio.addEventListener("error", function () {
      musicBtn.hidden = true; // arquivo ausente: esconde o botão, sem erros
    });

    // Sincroniza o estado visual do botão com o áudio
    audio.addEventListener("play", function () {
      isPlaying = true;
      musicBtn.classList.add("is-playing");
      musicBtn.setAttribute("aria-pressed", "true");
      musicBtn.setAttribute("aria-label", "Pausar música");
    });

    audio.addEventListener("pause", function () {
      isPlaying = false;
      musicBtn.classList.remove("is-playing");
      musicBtn.setAttribute("aria-pressed", "false");
      musicBtn.setAttribute("aria-label", "Reproduzir música");
    });

    musicBtn.addEventListener("click", function () {
      if (isPlaying) {
        audio.pause();
        return;
      }

      var playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(function () {
          // Falha ao reproduzir (arquivo ausente/travado): esconde o botão discretamente
          musicBtn.hidden = true;
        });
      }
    });

    // Tenta carregar apenas os metadados para descobrir se o arquivo existe
    audio.preload = "metadata";
    if (audio.load) {
      audio.load();
    }
  }

  /* ------------------------------------------------------------------------
     6. ESTADO INICIAL
     ------------------------------------------------------------------------ */
  updateProgress();
})();

document.documentElement.classList.add('js');

window.addEventListener('load', function () {
    if (window.VLibras && typeof window.VLibras.Widget === 'function') {
        new window.VLibras.Widget('https://vlibras.gov.br/app');
    }
});

document.addEventListener('DOMContentLoaded', function () {
    var reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function atualizarProgresso() {
        var barra = document.getElementById('progressoFill');
        if (!barra) return;

        var alturaMaxima = document.documentElement.scrollHeight - window.innerHeight;
        var progresso = alturaMaxima > 0 ? (window.scrollY / alturaMaxima) * 100 : 0;
        barra.style.width = Math.min(100, Math.max(0, progresso)) + '%';
    }

    window.addEventListener('scroll', atualizarProgresso, { passive: true });
    atualizarProgresso();

    function trocarPorFallback(img) {
        if (img.dataset.falhou) return;
        img.dataset.falhou = '1';

        var circulo = document.createElement('span');
        circulo.className = 'guia-fallback';
        circulo.setAttribute('role', 'img');
        circulo.setAttribute('aria-label', img.getAttribute('alt') || 'Personagem');
        circulo.textContent = img.dataset.inicial || '?';
        img.replaceWith(circulo);
    }

    document.querySelectorAll('img.guia-img').forEach(function (img) {
        img.addEventListener('error', function () {
            trocarPorFallback(img);
        });

        if (img.complete && img.naturalWidth === 0) {
            trocarPorFallback(img);
        }
    });

    document.querySelectorAll('[data-abas]').forEach(function (grupo) {
        var abas = Array.prototype.slice.call(grupo.querySelectorAll('[role="tab"]'));

        function ativar(aba, focar) {
            abas.forEach(function (item) {
                var selecionada = item === aba;
                item.setAttribute('aria-selected', selecionada ? 'true' : 'false');
                item.tabIndex = selecionada ? 0 : -1;

                var painel = document.getElementById(item.getAttribute('aria-controls'));
                if (painel) painel.hidden = !selecionada;
            });

            if (focar) aba.focus();
        }

        abas.forEach(function (aba, indice) {
            aba.addEventListener('click', function () {
                ativar(aba, false);
            });

            aba.addEventListener('keydown', function (evento) {
                var destino = null;

                if (evento.key === 'ArrowRight') {
                    destino = abas[(indice + 1) % abas.length];
                } else if (evento.key === 'ArrowLeft') {
                    destino = abas[(indice - 1 + abas.length) % abas.length];
                } else if (evento.key === 'Home') {
                    destino = abas[0];
                } else if (evento.key === 'End') {
                    destino = abas[abas.length - 1];
                }

                if (destino) {
                    evento.preventDefault();
                    ativar(destino, true);
                }
            });
        });

        document.querySelectorAll('.passo-botao').forEach(function (botao) {
            botao.addEventListener('click', function () {
                var aberto = botao.getAttribute('aria-expanded') === 'true';
                botao.setAttribute('aria-expanded', aberto ? 'false' : 'true');
                var detalhe = document.getElementById(botao.getAttribute('aria-controls'));
                if (detalhe) detalhe.hidden = aberto;
            });
        });

        document.querySelectorAll('[data-painel-alvo]').forEach(function (botao) {
            botao.addEventListener('click', function () {
                var alvo = document.querySelector(botao.dataset.painelAlvo);
                if (!alvo) return;

                document.querySelectorAll('[data-painel-alvo]').forEach(function (item) {
                    item.setAttribute('aria-pressed', item === botao ? 'true' : 'false');
                });
                alvo.hidden = false;
                if (botao.dataset.painelTexto) {
                    alvo.textContent = botao.dataset.painelTexto;
                } else {
                    alvo.innerHTML = botao.dataset.painelConteudo || '';
                }
                alvo.focus();
            });
        });
    });

    var secoes = document.querySelectorAll('main .etapa');
    var links = document.querySelectorAll('.trilha-nav a');

    function marcarSecao(id) {
        links.forEach(function (link) {
            var ativa = link.dataset.alvo === id;
            link.classList.toggle('ativa-etapa', ativa);

            if (ativa) {
                link.setAttribute('aria-current', 'step');
                if (!reduzMovimento && typeof link.scrollIntoView === 'function') {
                    link.scrollIntoView({
                        block: 'nearest',
                        inline: 'center',
                        behavior: 'smooth'
                    });
                }
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    if ('IntersectionObserver' in window) {
        var observadorSecoes = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) marcarSecao(entrada.target.id);
            });
        }, {
            rootMargin: '-20% 0px -60% 0px',
            threshold: 0
        });

        var observadorReveal = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('visivel');
                    observadorReveal.unobserve(entrada.target);
                }
            });
        }, {
            rootMargin: '0px 0px -10% 0px',
            threshold: 0.05
        });

        secoes.forEach(function (secao) {
            observadorSecoes.observe(secao);
            observadorReveal.observe(secao);
        });

        document.querySelectorAll('.revelar').forEach(function (elemento) {
            observadorReveal.observe(elemento);
        });
    } else {
        secoes.forEach(function (secao) {
            secao.classList.add('visivel');
        });
        document.querySelectorAll('.revelar').forEach(function (elemento) {
            elemento.classList.add('visivel');
        });
    }
});

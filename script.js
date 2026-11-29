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
        var maximo = document.documentElement.scrollHeight - window.innerHeight;
        var progresso = maximo > 0 ? (window.scrollY / maximo) * 100 : 0;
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
        img.addEventListener('error', function () { trocarPorFallback(img); });
        if (img.complete && img.naturalWidth === 0) trocarPorFallback(img);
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
            aba.addEventListener('click', function () { ativar(aba, false); });
            aba.addEventListener('keydown', function (evento) {
                var destino = null;
                if (evento.key === 'ArrowRight') destino = abas[(indice + 1) % abas.length];
                if (evento.key === 'ArrowLeft') destino = abas[(indice - 1 + abas.length) % abas.length];
                if (evento.key === 'Home') destino = abas[0];
                if (evento.key === 'End') destino = abas[abas.length - 1];
                if (destino) {
                    evento.preventDefault();
                    ativar(destino, true);
                }
            });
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

    document.querySelectorAll('button[data-painel-alvo]').forEach(function (botao) {
        var ativarPainel = function () {
            var alvo = document.querySelector(botao.dataset.painelAlvo);
            if (!alvo) return;

            var trocandoPainel = Array.prototype.some.call(
                document.querySelectorAll('button[data-painel-alvo]'),
                function (item) {
                    return item !== botao && item.getAttribute('aria-pressed') === 'true';
                }
            );
            document.querySelectorAll('button[data-painel-alvo]').forEach(function (item) {
                item.setAttribute('aria-pressed', item === botao ? 'true' : 'false');
            });

            alvo.hidden = false;
            var botaoFechar = alvo.querySelector('[data-fechar-painel]');
            if (botaoFechar) botaoFechar.hidden = false;
            var titulo = alvo.querySelector('[data-painel-titulo]');
            var inciso = alvo.querySelector('[data-painel-inciso]');
            var texto = alvo.querySelector('[data-painel-texto]');

            if (titulo) titulo.textContent = botao.dataset.painelTitulo || '';
            if (inciso) inciso.textContent = botao.dataset.painelInciso || '';
            if (texto) texto.textContent = botao.dataset.painelTexto || '';

            var retangulo = alvo.getBoundingClientRect();
            if (retangulo.top < 0 || retangulo.bottom > window.innerHeight) {
                alvo.scrollIntoView({
                    block: 'nearest',
                    behavior: reduzMovimento ? 'auto' : 'smooth'
                });
            }

            var maria = document.querySelector('.guia-mapa img');
            if (maria) {
                maria.setAttribute(
                    'src',
                    trocandoPainel ? (maria.dataset.poseNormal || 'assets/maria-talk.png') : 'assets/mariawuw.png'
                );
            }
        };

        botao.addEventListener('click', ativarPainel);
    });

    document.querySelectorAll('[data-fechar-painel]').forEach(function (botao) {
        botao.addEventListener('click', function () {
            var painel = document.querySelector(botao.dataset.fecharPainel);
            if (!painel) return;
            var focoRetorno = document.querySelector('button[data-painel-alvo][aria-pressed="true"]');
            painel.hidden = true;
            botao.hidden = true;
            document.querySelectorAll('button[data-painel-alvo]').forEach(function (item) {
                item.setAttribute('aria-pressed', 'false');
            });
            var maria = document.querySelector('.guia-mapa img');
            if (maria) maria.setAttribute('src', maria.dataset.poseNormal || 'assets/maria-talk.png');
            if (focoRetorno) focoRetorno.focus();
        });
    });

    document.querySelectorAll('g[data-painel-alvo]').forEach(function (grupo) {
        var ativarDoSvg = function () {
            var seletor = grupo.dataset.painelAlvo;
            var rotulo = grupo.getAttribute('aria-label');
            var botao = Array.prototype.find.call(
                document.querySelectorAll('button[data-painel-alvo="' + seletor + '"]'),
                function (item) {
                    var nome = item.dataset.painelTitulo;
                    if (rotulo === 'Posto de saúde') return nome === 'Saúde';
                    return nome === rotulo || nome === 'Trilha e comunidade';
                }
            );
            if (botao) botao.click();
        };
        grupo.addEventListener('click', ativarDoSvg);
        grupo.addEventListener('keydown', function (evento) {
            if (evento.key === 'Enter' || evento.key === ' ') {
                evento.preventDefault();
                ativarDoSvg();
            }
        });
    });

    var secoes = document.querySelectorAll('main .etapa');
    var linksHub = document.querySelectorAll('.trilha-nav a');
    var linksInternos = document.querySelectorAll('.menu-paginas a[href^="#"]');

    function marcarSecao(id) {
        linksHub.forEach(function (link) {
            var ativa = link.dataset.alvo === id;
            link.classList.toggle('ativa-etapa', ativa);
            if (ativa) link.setAttribute('aria-current', 'step');
            else link.removeAttribute('aria-current');
        });

        linksInternos.forEach(function (link) {
            var ativa = link.getAttribute('href') === '#' + id;
            if (ativa) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
        });
    }

    var elementosVisiveis = function () {
        document.querySelectorAll('.etapa, .revelar').forEach(function (elemento) {
            elemento.classList.add('visivel');
        });
    };

    if ('IntersectionObserver' in window) {
        var observadorSecoes = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) marcarSecao(entrada.target.id);
            });
        }, { rootMargin: '-20% 0px -60% 0px', threshold: 0 });

        var observadorReveal = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add('visivel');
                    observadorReveal.unobserve(entrada.target);
                }
            });
        }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });

        secoes.forEach(function (secao) {
            observadorSecoes.observe(secao);
            observadorReveal.observe(secao);
        });
        document.querySelectorAll('.revelar').forEach(function (elemento) {
            observadorReveal.observe(elemento);
        });

        window.requestAnimationFrame(elementosVisiveis);
    } else {
        elementosVisiveis();
    }

    window.setTimeout(elementosVisiveis, 1500);
    document.documentElement.classList.add('js');

    if (window.location.hash) {
        var destino = document.querySelector(window.location.hash);
        if (destino) window.requestAnimationFrame(function () {
            destino.classList.add('visivel');
            destino.scrollIntoView({ block: 'start', behavior: reduzMovimento ? 'auto' : 'smooth' });
        });
    }
});

document.addEventListener('DOMContentLoaded', function () {
    var dialog = document.getElementById('jornada-dialog');
    if (!dialog) return;

    var storageKey = 'trilha-cidadania-jornada';
    var estado = { concluidas: [], atual: 'assistir' };
    try {
        var salvo = JSON.parse(localStorage.getItem(storageKey) || 'null');
        if (salvo && Array.isArray(salvo.concluidas)) estado = salvo;
    } catch (erro) {
        estado = { concluidas: [], atual: 'assistir' };
    }

    var paradas = {
        assistir: {
            titulo: 'Assistir à apresentação',
            fala: 'Maria: veja primeiro o caminho geral da trilha.',
            personagem: 'assets/maria-aceno.png',
            cards: [
                'A apresentação explica cidadania como direitos e deveres.',
                'A trilha apresenta direitos constitucionais e marcos históricos.',
                'No final, conheça as duas propostas estudantis.'
            ],
            quiz: [{
                pergunta: 'As propostas nº 18/2026 e nº 19/2026 são leis em vigor?',
                opcoes: ['Sim', 'Não'],
                correta: 1,
                explicacao: 'Elas são propostas elaboradas por estudantes e não são leis em vigor.',
                fonte: 'Texto das propostas no README do projeto',
                link: '#propor'
            }]
        },
        conhecer: {
            titulo: 'Conhecer os direitos',
            fala: 'Millena: o direito ganha sentido quando conseguimos enxergar onde ele aparece.',
            personagem: 'assets/milena-vogal.png',
            cards: [
                'Educação e saúde são direitos sociais previstos na Constituição.',
                'Crianças e jovens têm prioridade absoluta na proteção de seus direitos.',
                'O meio ambiente equilibrado é direito das gerações presentes e futuras.'
            ],
            quiz: [
                {
                    pergunta: 'Aos 16 e 17 anos, o voto é:',
                    opcoes: ['Obrigatório', 'Facultativo', 'Proibido'],
                    correta: 1,
                    explicacao: 'A Constituição prevê voto facultativo aos 16 e 17 anos e obrigatório a partir dos 18.',
                    fonte: 'Constituição Federal, art. 14',
                    link: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'
                },
                {
                    pergunta: 'O Art. 225 trata de:',
                    opcoes: ['Meio ambiente equilibrado', 'Direito ao trabalho', 'Sistema eleitoral'],
                    correta: 0,
                    explicacao: 'O Art. 225 garante a todos o meio ambiente ecologicamente equilibrado.',
                    fonte: 'Constituição Federal, art. 225',
                    link: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'
                }
            ]
        }
    };

    var pararId = null;
    var cardIndice = 0;
    var quizIndice = 0;
    var modo = 'card';
    var acaoContinuar = null;
    var nodoAnterior = null;
    var titulo = document.getElementById('jornada-titulo');
    var fala = document.getElementById('jornada-fala');
    var card = document.getElementById('jornada-card');
    var continuar = document.getElementById('jornada-continuar');
    var feedback = document.getElementById('jornada-feedback');
    var etapa = document.getElementById('jornada-etapa');
    var personagem = document.getElementById('jornada-personagem-img');

    function salvar() {
        try {
            localStorage.setItem(storageKey, JSON.stringify(estado));
        } catch (erro) {
            return;
        }
    }

    function atualizarJornada() {
        var completadas = estado.concluidas.length;
        var contagem = document.getElementById('jornada-contagem');
        if (contagem) contagem.textContent = completadas + ' de 8 paradas concluídas';

        var segmentacoes = document.getElementById('jornada-segmentos');
        if (segmentacoes) {
            segmentacoes.innerHTML = '';
            ['assistir', 'conhecer', 'compreender', 'questionar', 'propor', 'apoio', 'participar', 'fontes'].forEach(function (id) {
                var segmento = document.createElement('i');
                if (estado.concluidas.indexOf(id) !== -1) segmento.className = 'concluido';
                segmentacoes.appendChild(segmento);
            });
        }

        document.querySelectorAll('[data-parada]').forEach(function (node) {
            var id = node.dataset.parada;
            var estadoNode = estado.concluidas.indexOf(id) !== -1 ? 'concluido' : (estado.atual === id ? 'atual' : 'novo');
            node.dataset.estado = estadoNode;
            var texto = node.querySelector('.node-estado');
            if (texto) {
                texto.innerHTML = estadoNode === 'concluido'
                    ? '<svg class="node-check" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8 3 3 7-7"/></svg> concluído'
                    : estadoNode;
            }
        });

        document.querySelectorAll('.album-slot').forEach(function (slot) {
            var conquistado = estado.concluidas.indexOf(slot.dataset.sticker) !== -1;
            slot.classList.toggle('conquistado', conquistado);
            if (conquistado) {
                var imagem = slot.querySelector('img');
                if (!imagem) {
                    imagem = document.createElement('img');
                    imagem.alt = '';
                    imagem.src = slot.dataset.sticker === 'conhecer'
                        ? 'assets/milenawow.png'
                        : 'assets/mariawuw.png';
                    slot.insertBefore(imagem, slot.firstChild);
                }
            }
        });
    }

    function moverGuia(id) {
        var node = document.querySelector('[data-parada="' + id + '"]');
        var guia = document.querySelector('.jornada-guia');
        if (!node || !guia) return;
        node.appendChild(guia);
    }

    function renderCard() {
        var dados = paradas[pararId];
        modo = 'card';
        acaoContinuar = null;
        card.className = 'jornada-card';
        card.textContent = dados.cards[cardIndice];
        continuar.textContent = cardIndice === dados.cards.length - 1 ? 'Responder' : 'Continuar';
        feedback.textContent = '';
    }

    function renderQuiz() {
        var dados = paradas[pararId];
        var quiz = dados.quiz[quizIndice];
        modo = 'quiz';
        acaoContinuar = null;
        card.className = 'jornada-card';
        card.innerHTML = '<fieldset class="jornada-opcoes"><legend>' + quiz.pergunta + '</legend></fieldset>';
        var fieldset = card.querySelector('fieldset');
        quiz.opcoes.forEach(function (opcao, indice) {
            var label = document.createElement('label');
            label.className = 'jornada-opcao';
            var input = document.createElement('input');
            input.type = 'radio';
            input.name = 'jornada-resposta';
            input.value = String(indice);
            label.appendChild(input);
            label.appendChild(document.createTextNode(opcao));
            fieldset.appendChild(label);
        });
        continuar.textContent = 'Verificar';
        feedback.textContent = '';
    }

    function abrirParada(id, node) {
        if (!paradas[id]) {
            var alvo = node && node.dataset.alvo;
            if (alvo) document.querySelector(alvo)?.scrollIntoView({ block: 'start' });
            return;
        }
        pararId = id;
        cardIndice = 0;
        quizIndice = 0;
        nodoAnterior = node;
        var dados = paradas[id];
        titulo.textContent = dados.titulo;
        fala.textContent = dados.fala;
        personagem.src = dados.personagem;
        etapa.textContent = 'Parada ' + (id === 'assistir' ? '1' : '2') + ' de 8';
        renderCard();
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
        continuar.focus();
    }

    function concluir() {
        if (estado.concluidas.indexOf(pararId) === -1) estado.concluidas.push(pararId);
        estado.atual = pararId === 'assistir' ? 'conhecer' : 'compreender';
        salvar();
        atualizarJornada();
        moverGuia(estado.atual);
        if (estado.concluidas.length === 8) {
            feedback.innerHTML = '<strong>Trilha concluída.</strong> Obrigado por participar. Confira as propostas e o Apoio.';
        } else {
            feedback.textContent = 'Parada concluída. Sua figurinha entrou no álbum.';
        }
        var dados = paradas[pararId];
        personagem.src = pararId === 'conhecer' ? 'assets/milenawow.png' : 'assets/mariawuw.png';
        var slot = document.querySelector('[data-sticker="' + pararId + '"]');
        if (slot) slot.classList.add('conquistado');
    }

    continuar.addEventListener('click', function () {
        if (acaoContinuar) {
            var acao = acaoContinuar;
            acaoContinuar = null;
            acao();
            return;
        }
        var dados = paradas[pararId];
        if (modo === 'card') {
            cardIndice++;
            if (cardIndice < dados.cards.length) renderCard();
            else renderQuiz();
            return;
        }

        var quiz = dados.quiz[quizIndice];
        var selecionada = card.querySelector('input[name="jornada-resposta"]:checked');
        if (!selecionada) {
            feedback.textContent = 'Escolha uma resposta para continuar.';
            return;
        }

        if (Number(selecionada.value) === quiz.correta) {
            card.className = 'jornada-card acerto';
            feedback.innerHTML = '<strong>Acertou.</strong> ' + quiz.explicacao +
                ' <a href="' + quiz.link + '" target="_blank" rel="noopener">Consultar fonte</a>';
            if (quizIndice < dados.quiz.length - 1) {
                continuar.textContent = 'Próxima pergunta';
                acaoContinuar = function () {
                    quizIndice++;
                    renderQuiz();
                };
            } else {
                continuar.textContent = 'Concluir parada';
                acaoContinuar = function () {
                    concluir();
                    continuar.textContent = 'Fechar';
                    acaoContinuar = function () { dialog.close(); };
                };
            }
        } else {
            card.className = 'jornada-card quase';
            feedback.innerHTML = '<strong>Quase.</strong> ' + quiz.explicacao +
                ' <a href="' + quiz.link + '" target="_blank" rel="noopener">Consultar fonte</a>';
            continuar.textContent = 'Tentar novamente';
            acaoContinuar = function () {
                renderQuiz();
            };
        }
    });

    document.querySelectorAll('[data-parada="assistir"], [data-parada="conhecer"]').forEach(function (node) {
        node.addEventListener('click', function (evento) {
            evento.preventDefault();
            abrirParada(node.dataset.parada, node);
        });
    });

    document.getElementById('jornada-fechar').addEventListener('click', function () {
        dialog.close();
    });

    dialog.addEventListener('cancel', function () {
        if (nodoAnterior) window.requestAnimationFrame(function () { nodoAnterior.focus(); });
    });

    dialog.addEventListener('close', function () {
        if (nodoAnterior) nodoAnterior.focus();
        acaoContinuar = null;
    });

    document.getElementById('recomecar-trilha').addEventListener('click', function () {
        estado = { concluidas: [], atual: 'assistir' };
        salvar();
        document.querySelectorAll('.album-slot.conquistado img').forEach(function (img) { img.remove(); });
        atualizarJornada();
        moverGuia('assistir');
    });

    window.addEventListener('resize', function () { moverGuia(estado.atual); });
    atualizarJornada();
    window.requestAnimationFrame(function () { moverGuia(estado.atual); });
});

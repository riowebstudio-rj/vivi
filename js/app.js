/* Vianevi Ateliê: grade de bolsas, detalhe e painéis. Os dados ficam em js/produtos.js. */
(function () {
  "use strict";

  var PASTA = "assets/produtos/";
  var moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

  function formatarPreco(valor) { return moeda.format(valor); }
  function temPreco(p) { return typeof p.preco === "number" && p.preco > 0; }
  // Só as bolsas ativas existem para o site: grade, link direto, sacola e contagem
  var ativos = produtos.filter(function (p) { return p.ativo !== false; });
  function acharProduto(id) {
    for (var i = 0; i < ativos.length; i++) if (ativos[i].id === id) return ativos[i];
    return null;
  }
  function esc(texto) {
    return String(texto == null ? "" : texto).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Enquanto o número da Vivi não estiver em produtos.js, o link abre o WhatsApp
  // para escolher o contato, com a mensagem já escrita (serve para testar).
  function linkWhatsApp(texto) {
    var numero = String(WHATSAPP).replace(/\D/g, "");
    var base = /^\d{12,13}$/.test(numero) ? "https://wa.me/" + numero : "https://wa.me/";
    return base + (texto ? "?text=" + encodeURIComponent(texto) : "");
  }
  function foto(nome) { return PASTA + nome; }
  function capaPequena(nome) { return PASTA + nome.replace(/\.webp$/, "-480.webp"); }
  function textoAlt(p, i) {
    var base = p.nome + ", " + p.visual;
    return p.fotos.length > 1 ? base + " (foto " + (i + 1) + " de " + p.fotos.length + ")" : base;
  }

  var icones = {
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3ZM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.3-1.7A11.8 11.8 0 0 0 12 23.8 11.8 11.8 0 0 0 20.4 3.6Z"/></svg>',
    sacola: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/></svg>'
  };

  /* ---------- Painéis (detalhe e sacola) com o botão voltar do celular ---------- */
  var detalhe = document.querySelector("[data-detalhe]");
  var paineis = { bolsa: detalhe, sacola: null };
  var atual = null;
  var veioDeLink = false; // o detalhe aberto veio de um link com #id, não de um clique no site

  function estado() { return history.state || {}; }
  function atualizarTrava() {
    var algum = Array.prototype.some.call(document.querySelectorAll("dialog"), function (d) { return d.open; });
    document.body.classList.toggle("travado", algum);
  }
  // Abre um painel e cria uma entrada no histórico, para o "voltar" fechar.
  function abrirPainel(chave, valor, hash) {
    if (estado()[chave] === valor && paineis[chave] && paineis[chave].open) return; // já aberto
    var novo = Object.assign({}, estado());
    novo[chave] = valor;
    history.pushState(novo, "", hash || location.pathname + location.search);
    aplicar(novo);
  }
  // Fecha pelo histórico quando o painel foi aberto por ele; senão, fecha direto.
  function fecharPainel(chave) {
    if (chave === "bolsa" && estado().direto) {
      // chegou pelo link da bolsa: tira o #id e continua no site
      history.replaceState(null, "", location.pathname + location.search);
      aplicar({});
      return;
    }
    if (estado()[chave]) { history.back(); return; }
    var d = paineis[chave];
    if (d && d.open) d.close();
    atualizarTrava();
  }
  function aplicar(s) {
    var sacola = paineis.sacola;
    var mostrarGrade = detalhe.open && veioDeLink && !s.bolsa && !s.sacola;
    veioDeLink = Boolean(s.direto);
    if (sacola && sacola.open && !s.sacola) sacola.close();
    if (s.bolsa) {
      if (!detalhe.open || atual !== s.bolsa) {
        if (sacola && sacola.open) sacola.close();
        mostrarDetalhe(s.bolsa);
      }
    } else if (detalhe.open) {
      detalhe.close();
    }
    if (sacola && s.sacola && !sacola.open) {
      sacola.showModal();
      if (window.Sacola) window.Sacola.desenhar();
    }
    atualizarTrava();
    if (mostrarGrade) irParaGrade(atual);
  }
  // Leva à grade da coleção da bolsa
  function irParaGrade(id) {
    var grade = document.querySelector('[data-grade="' + acharProduto(id).colecao + '"]');
    if (grade) grade.scrollIntoView({ behavior: "instant", block: "start" });
  }
  // Bolsa indicada no endereço (ex.: .../#iris), ou null
  function bolsaDoEndereco() {
    var id;
    try { id = decodeURIComponent(location.hash.slice(1)).toLowerCase(); } catch (e) { return null; }
    return acharProduto(id) ? id : null;
  }
  window.addEventListener("popstate", function (e) {
    var id = e.state ? null : bolsaDoEndereco();
    // trocaram o #id no endereço com o site já aberto
    if (id) history.replaceState({ bolsa: id }, "", "#" + id);
    aplicar(id ? { bolsa: id } : e.state || {});
  });

  function ligarPainel(chave, dialogo) {
    paineis[chave] = dialogo;
    dialogo.addEventListener("cancel", function (e) { e.preventDefault(); fecharPainel(chave); });
    dialogo.addEventListener("close", atualizarTrava);
    dialogo.addEventListener("click", function (e) {
      if (e.target === dialogo) fecharPainel(chave); // toque no fundo escuro
      if (e.target.closest("[data-fechar]")) fecharPainel(chave);
    });
  }
  ligarPainel("bolsa", detalhe);

  /* ---------- Grade ---------- */
  function cardHTML(p) {
    var capa = p.fotos[0];
    var preco = temPreco(p)
      ? '<p class="card-preco">' + formatarPreco(p.preco) + "</p>"
      : '<p class="card-preco card-preco--consulta">Consulte o valor</p>';
    return '<li><a class="card" href="#' + esc(p.id) + '" data-id="' + esc(p.id) + '">' +
      '<div class="card-foto"><img src="' + capaPequena(capa) + '" srcset="' + capaPequena(capa) + " 480w, " + foto(capa) + ' 960w"' +
      ' sizes="(min-width: 700px) 30vw, 46vw" width="960" height="1200" loading="lazy" decoding="async"' +
      ' alt="' + esc(textoAlt(p, 0)) + '"></div>' +
      '<h3 class="card-nome">' + esc(p.nome) + "</h3>" + preco +
      "</a></li>";
  }
  // Uma grade por coleção: data-grade tem o mesmo valor do campo "colecao" em produtos.js
  Array.prototype.forEach.call(document.querySelectorAll("[data-grade]"), function (grade) {
    grade.innerHTML = ativos.filter(function (p) { return p.colecao === grade.dataset.grade; }).map(cardHTML).join("");
    grade.addEventListener("click", function (e) {
      var card = e.target.closest(".card");
      if (!card) return;
      e.preventDefault();
      abrirPainel("bolsa", card.dataset.id, "#" + card.dataset.id);
    });
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-total]"), function (el) {
    el.textContent = ativos.length;
  });

  /* ---------- Detalhe ---------- */
  var trilho = detalhe.querySelector("[data-trilho]");
  var galeria = detalhe.querySelector(".galeria");
  var miniaturas = detalhe.querySelector("[data-miniaturas]");
  var setas = detalhe.querySelectorAll("[data-seta]");
  var acao = detalhe.querySelector("[data-detalhe-acao]");
  var posicao = detalhe.querySelector("[data-posicao]");

  function mostrarDetalhe(id) {
    var p = acharProduto(id);
    if (!p) return;
    atual = id;
    detalhe.querySelector("[data-detalhe-nome]").textContent = p.nome;

    var preco = detalhe.querySelector("[data-detalhe-preco]");
    preco.textContent = temPreco(p) ? formatarPreco(p.preco) : "Consulte o valor";
    preco.classList.toggle("detalhe-preco--consulta", !temPreco(p));
    detalhe.querySelector("[data-detalhe-encomenda]").hidden = !p.sobEncomenda;

    var desc = detalhe.querySelector("[data-detalhe-descricao]");
    desc.textContent = (p.descricao || "").trim();
    desc.hidden = !desc.textContent;

    var detalhes = p.detalhes || {};
    var ficha = detalhe.querySelector("[data-detalhe-ficha]");
    ficha.innerHTML = Object.keys(detalhes).map(function (rotulo) {
      return "<div><dt>" + esc(rotulo) + "</dt><dd>" + esc(detalhes[rotulo]) + "</dd></div>";
    }).join("");
    ficha.hidden = !ficha.innerHTML;

    trilho.innerHTML = p.fotos.map(function (f, i) {
      return '<img src="' + foto(f) + '" width="960" height="1200"' + (i ? ' loading="lazy"' : "") +
        ' decoding="async" alt="' + esc(textoAlt(p, i)) + '">';
    }).join("");
    galeria.classList.toggle("uma-foto", p.fotos.length < 2);
    miniaturas.innerHTML = p.fotos.length < 2 ? "" : p.fotos.map(function (f, i) {
      return '<button class="miniatura" type="button" data-ir="' + i + '" aria-label="Ver foto ' + (i + 1) + ' de ' + p.fotos.length + '"' +
        (i === 0 ? ' aria-current="true"' : "") + '><img src="' + capaPequenaOuFoto(f) + '" alt="" loading="lazy" width="56" height="70"></button>';
    }).join("");

    desenharAcao(p);
    detalhe.querySelector("[data-detalhe-duvida]").href =
      linkWhatsApp("Oi, Vivi! Vi a bolsa " + p.nome + " no site e queria saber mais.");

    if (!detalhe.open) detalhe.showModal();
    detalhe.scrollTop = 0;
    trilho.scrollLeft = 0;
    marcarFoto(0);
    atualizarTrava();
  }
  // Botão principal do detalhe: perguntar, colocar na sacola ou "já está na sacola"
  function desenharAcao(p) {
    if (!temPreco(p)) {
      var msg = "Oi, Vivi! Vim pelo site e queria saber o valor da " + p.nome + ".";
      acao.innerHTML = '<a class="botao botao--largo" href="' + esc(linkWhatsApp(msg)) + '" target="_blank" rel="noopener">' + icones.whatsapp + "Perguntar no WhatsApp</a>";
    } else if (window.Sacola && window.Sacola.tem(p.id)) {
      acao.innerHTML = '<button class="botao botao--claro botao--largo" type="button" data-ver-sacola>' + icones.sacola + "Na sacola · Ver a sacola</button>";
    } else {
      acao.innerHTML = '<button class="botao botao--largo" type="button" data-colocar="' + esc(p.id) + '">' + icones.sacola + "Colocar na sacola</button>";
    }
  }
  document.addEventListener("sacola:mudou", function () {
    if (detalhe.open && atual) desenharAcao(acharProduto(atual));
  });

  function capaPequenaOuFoto(f) { return /-1\.webp$/.test(f) ? capaPequena(f) : foto(f); }

  function indiceAtual() {
    return trilho.clientWidth ? Math.round(trilho.scrollLeft / trilho.clientWidth) : 0;
  }
  function irPara(i) {
    var total = trilho.children.length;
    i = Math.max(0, Math.min(total - 1, i));
    var reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    trilho.scrollTo({ left: i * trilho.clientWidth, behavior: reduzir ? "auto" : "smooth" });
  }
  function marcarFoto(i) {
    var total = trilho.children.length;
    Array.prototype.forEach.call(miniaturas.children, function (b, n) {
      if (n === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
    posicao.textContent = total > 1 ? (i + 1) + "/" + total : "";
    setas[0].disabled = i <= 0;
    setas[1].disabled = i >= total - 1;
  }
  var espera;
  trilho.addEventListener("scroll", function () {
    clearTimeout(espera);
    espera = setTimeout(function () { marcarFoto(indiceAtual()); }, 60);
  }, { passive: true });
  trilho.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); irPara(indiceAtual() + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); irPara(indiceAtual() - 1); }
  });
  Array.prototype.forEach.call(setas, function (b) {
    b.addEventListener("click", function () { irPara(indiceAtual() + Number(b.dataset.seta)); });
  });
  miniaturas.addEventListener("click", function (e) {
    var b = e.target.closest("[data-ir]");
    if (b) irPara(Number(b.dataset.ir));
  });
  acao.addEventListener("click", function (e) {
    var b = e.target.closest("[data-colocar]");
    if (b && window.Sacola) window.Sacola.colocar(b.dataset.colocar);
    if (e.target.closest("[data-ver-sacola]")) trocarPorSacola();
  });

  /* ---------- Links gerais do WhatsApp (rodapé e botão flutuante) ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-whatsapp]"), function (a) {
    a.href = linkWhatsApp("Oi, Vivi! Vim pelo site.");
  });

  /* ---------- Topo ---------- */
  // "Cuidados" só entra no menu quando a seção estiver visível
  document.querySelector("[data-menu-cuidados]").hidden = document.getElementById("cuidados").hidden;
  var topo = document.querySelector(".topo");
  function marcarTopo() { topo.classList.toggle("rolou", window.scrollY > 8); }
  window.addEventListener("scroll", marcarTopo, { passive: true });
  marcarTopo();

  /* ---------- Link direto para uma bolsa (ex.: .../#azura) ---------- */
  var inicial = bolsaDoEndereco();
  if (inicial && estado().bolsa === inicial) {
    aplicar(estado()); // recarregou com a bolsa aberta: o histórico já está certo
  } else if (inicial) {
    // põe a página inicial antes da bolsa no histórico, para o "voltar" fechar o detalhe
    // (rolagem manual nela, para o navegador não desfazer a ida até a grade)
    history.replaceState(null, "", location.pathname + location.search);
    history.scrollRestoration = "manual";
    history.pushState({ bolsa: inicial, direto: true }, "", "#" + inicial);
    history.scrollRestoration = "auto";
    aplicar(estado());
  } else if (history.state && (history.state.bolsa || history.state.sacola)) {
    history.replaceState(null, "", location.pathname + location.search); // recarregou com painel aberto
  }

  // Fecha o detalhe e abre a sacola no lugar dele (um painel por vez)
  function trocarPorSacola() {
    var novo = { sacola: true };
    history.replaceState(novo, "", location.pathname + location.search);
    aplicar(novo);
  }

  window.Vianevi = {
    trocarPorSacola: trocarPorSacola,
    formatarPreco: formatarPreco,
    temPreco: temPreco,
    acharProduto: acharProduto,
    linkWhatsApp: linkWhatsApp,
    esc: esc,
    foto: foto,
    capaPequena: capaPequena,
    icones: icones,
    ligarPainel: ligarPainel,
    abrirPainel: abrirPainel,
    fecharPainel: fecharPainel
  };
})();

/* Vianevi Ateliê: sacola guardada no navegador (localStorage) e pedido pelo WhatsApp. */
(function () {
  "use strict";

  var V = window.Vianevi;
  var CHAVE = "vianevi-sacola";
  var painel = document.querySelector("[data-sacola]");
  var lista = painel.querySelector("[data-sacola-itens]");
  var vazia = painel.querySelector("[data-sacola-vazia]");
  var rodape = painel.querySelector("[data-sacola-rodape]");
  var totalEl = painel.querySelector("[data-sacola-total]");
  var finalizar = painel.querySelector("[data-finalizar]");
  var botaoTopo = document.querySelector("[data-abrir-sacola]");
  var contador = document.querySelector("[data-contador]");

  function ler() {
    try {
      var dados = JSON.parse(localStorage.getItem(CHAVE) || "[]");
      if (!Array.isArray(dados)) dados = [null];
      // tira bolsas que saíram do catálogo ou mudaram de id e guarda a lista já limpa
      var validos = dados.filter(function (i) { return i && V.acharProduto(i.id) && i.qtd > 0; });
      if (validos.length !== dados.length) gravar(validos);
      return validos;
    } catch (e) { return []; }
  }
  function gravar(itens) {
    try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch (e) { /* modo privado: segue sem guardar */ }
  }
  var itens = ler();

  function quantidade() { return itens.reduce(function (s, i) { return s + i.qtd; }, 0); }
  function total() {
    return itens.reduce(function (s, i) {
      var p = V.acharProduto(i.id);
      return V.temPreco(p) ? s + p.preco * i.qtd : s;
    }, 0);
  }
  function algumSemPreco() {
    return itens.some(function (i) { return !V.temPreco(V.acharProduto(i.id)); });
  }

  function mensagem() {
    var linhas = ["Oi, Vivi! Vim pelo site e quero:"];
    itens.forEach(function (i) {
      var p = V.acharProduto(i.id);
      var valor = V.temPreco(p) ? V.formatarPreco(p.preco * i.qtd) : "valor a consultar";
      linhas.push("• " + i.qtd + "x " + p.nome + " — " + valor);
    });
    if (total() > 0) linhas.push("Total: " + V.formatarPreco(total()) + (algumSemPreco() ? " (sem as bolsas a consultar)" : ""));
    if (itens.some(function (i) { return V.acharProduto(i.id).sobEncomenda; })) linhas.push("As bolsas são feitas sob encomenda.");
    linhas.push("Meu nome:");
    linhas.push("Meu bairro/CEP:");
    return linhas.join("\n");
  }

  function atualizarContador(animar) {
    var n = quantidade();
    contador.textContent = n;
    contador.hidden = n === 0;
    botaoTopo.setAttribute("aria-label", "Abrir sacola, " + n + (n === 1 ? " item" : " itens"));
    if (animar && n) {
      contador.classList.remove("pulo");
      void contador.offsetWidth;
      contador.classList.add("pulo");
    }
  }

  function desenhar() {
    var vazio = itens.length === 0;
    vazia.hidden = !vazio;
    lista.hidden = vazio;
    rodape.hidden = vazio;
    lista.innerHTML = itens.map(function (i) {
      var p = V.acharProduto(i.id);
      var preco = V.temPreco(p) ? V.formatarPreco(p.preco) : "Consulte o valor";
      return '<li class="item" data-item="' + V.esc(p.id) + '">' +
        '<img src="' + V.capaPequena(p.fotos[0]) + '" alt="" width="64" height="80" loading="lazy">' +
        '<div class="item-info">' +
          '<p class="item-nome">' + V.esc(p.nome) + "</p>" +
          '<p class="item-preco">' + preco + "</p>" +
          '<div class="item-controles">' +
            '<div class="qtd" role="group" aria-label="Quantidade de ' + V.esc(p.nome) + '">' +
              '<button type="button" data-menos aria-label="Diminuir">−</button>' +
              '<span aria-live="polite">' + i.qtd + "</span>" +
              '<button type="button" data-mais aria-label="Aumentar">+</button>' +
            "</div>" +
            '<button class="remover" type="button" data-remover>Remover</button>' +
          "</div>" +
        "</div></li>";
    }).join("");
    totalEl.textContent = total() === 0 && algumSemPreco() ? "A consultar"
      : V.formatarPreco(total()) + (algumSemPreco() ? " + a consultar" : "");
    finalizar.href = V.linkWhatsApp(mensagem());
    finalizar.innerHTML = V.icones.whatsapp + "Finalizar pelo WhatsApp";
  }

  function mudar(id, delta) {
    var item = itens.filter(function (i) { return i.id === id; })[0];
    if (!item) { if (delta > 0) itens.push({ id: id, qtd: delta }); }
    else item.qtd += delta;
    itens = itens.filter(function (i) { return i.qtd > 0; });
    gravar(itens);
    atualizarContador(delta > 0);
    desenhar();
    avisar();
  }
  function avisar() { document.dispatchEvent(new CustomEvent("sacola:mudou")); }

  lista.addEventListener("click", function (e) {
    var li = e.target.closest("[data-item]");
    if (!li) return;
    var id = li.dataset.item;
    if (e.target.closest("[data-mais]")) mudar(id, 1);
    else if (e.target.closest("[data-menos]")) mudar(id, -1);
    else if (e.target.closest("[data-remover]")) {
      itens = itens.filter(function (i) { return i.id !== id; });
      gravar(itens);
      atualizarContador(false);
      desenhar();
      avisar();
      painel.querySelector("h2").focus({ preventScroll: true });
    }
    // mantém o foco no mesmo controle depois de redesenhar
    var alvo = e.target.closest("[data-mais], [data-menos]");
    if (alvo) {
      var novo = lista.querySelector('[data-item="' + id + '"] [' + (alvo.hasAttribute("data-mais") ? "data-mais" : "data-menos") + "]");
      if (novo) novo.focus();
    }
  });

  painel.querySelector("[data-ver-bolsas]").addEventListener("click", function () {
    V.fecharPainel("sacola");
    setTimeout(function () { document.getElementById("pura-cor").scrollIntoView(); }, 50);
  });

  botaoTopo.addEventListener("click", function () { V.abrirPainel("sacola", true); });

  // outra aba mudou a sacola
  window.addEventListener("storage", function (e) {
    if (e.key !== CHAVE) return;
    itens = ler();
    atualizarContador(false);
    desenhar();
  });

  painel.querySelector("h2").setAttribute("tabindex", "-1");
  V.ligarPainel("sacola", painel);
  atualizarContador(false);
  desenhar();

  window.Sacola = {
    desenhar: desenhar,
    tem: function (id) { return itens.some(function (i) { return i.id === id; }); },
    // chamado pelo botão "Colocar na sacola" do detalhe
    colocar: function (id) {
      if (!this.tem(id)) mudar(id, 1);
      V.trocarPorSacola();
    }
  };
})();

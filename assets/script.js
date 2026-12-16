// Efeito 3D leve nos cartões: inclina conforme o mouse (só onde há mouse).
(function () {
  if (!window.matchMedia("(hover: hover)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".cartao").forEach(function (cartao) {
    cartao.addEventListener("mousemove", function (e) {
      var r = cartao.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      cartao.style.transform =
        "rotateY(" + (x * 10) + "deg) rotateX(" + (-y * 10) + "deg) translateY(-4px)";
    });
    cartao.addEventListener("mouseleave", function () {
      cartao.style.transform = "";
    });
  });
})();

// Calculadora de economia + formulário que cai no WhatsApp.
(function () {
  var campos = ["colab", "horas", "dias", "custo", "reducao"];
  var els = {};
  campos.forEach(function (c) { els[c] = document.getElementById("calc-" + c); });
  if (!els.colab) return;
  var simulacao = "";
  function dinheiro(v) {
    return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  }
  function calcular() {
    var colab = +els.colab.value, horas = +els.horas.value, dias = +els.dias.value;
    var custo = +els.custo.value, reducao = +els.reducao.value;
    campos.forEach(function (c) {
      document.getElementById("calc-" + c + "-saida").textContent = els[c].value;
    });
    var liberadas = colab * horas * dias * reducao / 100;
    var mes = liberadas * custo;
    document.getElementById("calc-horas-liberadas").textContent =
      liberadas.toLocaleString("pt-BR", { maximumFractionDigits: 0 }) + " h";
    document.getElementById("calc-economia-mes").textContent = dinheiro(mes);
    document.getElementById("calc-economia-ano").textContent = dinheiro(mes * 12);
    simulacao = "Simulação da calculadora: " + colab + " colaborador(es), " + horas +
      "h/dia em tarefa repetitiva, " + dias + " dias/mês, custo de " + dinheiro(custo) +
      "/hora, redução estimada de " + reducao + "% = " +
      liberadas.toLocaleString("pt-BR", { maximumFractionDigits: 0 }) +
      "h liberadas/mês e economia estimada de " + dinheiro(mes) + "/mês.";
  }
  campos.forEach(function (c) { els[c].addEventListener("input", calcular); });
  calcular();

  var form = document.getElementById("form-orcamento");
  var botaoCalc = document.getElementById("calc-orcamento");
  if (botaoCalc && form) {
    botaoCalc.addEventListener("click", function () {
      var desc = form.querySelector("[name=descricao]");
      if (desc && !desc.value.includes("Simulação da calculadora")) {
        desc.value = (desc.value ? desc.value + "\n\n" : "") + simulacao;
      }
    });
  }
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var dados = new FormData(form);
      var texto = "Olá! Sou " + dados.get("nome") + " e vim pelo site da CrescerSL.\n" +
        "Procuro: " + dados.get("servico") + "\n" +
        (dados.get("descricao") ? dados.get("descricao") + "\n" : "") +
        "Meu WhatsApp: " + dados.get("whatsapp");
      window.open("https://wa.me/5511993198292?text=" + encodeURIComponent(texto), "_blank");
    });
  }
})();

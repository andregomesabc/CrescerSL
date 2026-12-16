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
  var tarefas = {
    atendimento: ["um assistente de IA que responde as dúvidas frequentes no WhatsApp e no site, a qualquer hora, e chama uma pessoa quando o assunto pede gente.",
      "atendendo o que precisa de gente, vendendo e resolvendo problema de verdade."],
    agendamento: ["confirmação e lembrete automáticos por mensagem, com reagendamento simples, para reduzir faltas e o vai-e-vem da recepção.",
      "recebendo o cliente, cuidando do atendimento e organizando o dia, sem ficar no telefone confirmando horário."],
    planilha: ["uma automação que recebe as informações, preenche e organiza a planilha sozinha, sem digitação repetida e sem erro de cópia.",
      "conferindo os números, decidindo e usando a informação — em vez de só digitar."],
    cobranca: ["mensagens automáticas e educadas lembrando vencimentos e enviando o meio de pagamento, na hora certa.",
      "negociando quando necessário e cuidando do relacionamento, sem constrangimento de cobrar na mão."],
    orcamento: ["um formulário inteligente que já coleta o que importa e monta a base do orçamento, chegando organizado para você só revisar.",
      "ajustando o preço, negociando e fechando a venda, em vez de montar o mesmo documento toda vez."],
    redes: ["respostas rápidas e automáticas para as perguntas que se repetem no Instagram e no Facebook, direcionando para o WhatsApp.",
      "criando conteúdo, conversando com quem quer comprar e cuidando da imagem do negócio."]
  };
  var tarefaAtual = "atendimento";
  function mostrarTarefa() {
    document.getElementById("calc-aplica").textContent = tarefas[tarefaAtual][0];
    document.getElementById("calc-equipe").textContent = tarefas[tarefaAtual][1];
  }
  document.querySelectorAll(".calc-tarefa").forEach(function (botao) {
    botao.addEventListener("click", function () {
      document.querySelectorAll(".calc-tarefa").forEach(function (b) { b.classList.remove("ativa"); });
      botao.classList.add("ativa");
      tarefaAtual = botao.dataset.tarefa;
      mostrarTarefa(); calcular();
    });
  });
  mostrarTarefa();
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
    document.getElementById("calc-frase").textContent =
      "Na prática: " + colab + " colaborador(es) deixam de gastar " +
      liberadas.toLocaleString("pt-BR", { maximumFractionDigits: 0 }) +
      "h por mês com a parte repetitiva e ganham esse tempo de volta para atendimento e estratégia.";
    simulacao = "Simulação da calculadora (" + tarefaAtual + "): " + colab + " colaborador(es), " + horas +
      "h/dia em tarefa repetitiva, " + dias + " dias/mês, custo de " + dinheiro(custo) +
      "/hora, tempo devolvido de " + reducao + "% = " +
      liberadas.toLocaleString("pt-BR", { maximumFractionDigits: 0 }) +
      "h devolvidas/mês e economia estimada de " + dinheiro(mes) + "/mês.";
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
      var texto = "Olá! Sou *" + dados.get("nome") + "* e vim pelo site da CrescerSL.\n\n" +
        "*Procuro:* " + dados.get("servico") + "\n" +
        (dados.get("empresa") ? "*Empresa:* " + dados.get("empresa") + "\n" : "") +
        (dados.get("segmento") ? "*Segmento:* " + dados.get("segmento") + "\n" : "") + "\n" +
        (dados.get("descricao") ? "*Detalhes:*\n" + dados.get("descricao") + "\n\n" : "") +
        "*Meu WhatsApp:* " + dados.get("whatsapp") + "\n" +
        "*Meu e-mail:* " + dados.get("email");
      // Grava na planilha ao mesmo tempo, sem travar o WhatsApp se falhar.
      try {
        fetch("https://script.google.com/macros/s/AKfycbzCfAUjSkhg3_nIu_KGercve-Pl2snJWvLi0PIymYr17f79o69_PeLUJDY5cN4kH3YE/exec", {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            nome: dados.get("nome"),
            email: dados.get("email"),
            whatsapp: dados.get("whatsapp"),
            servico: dados.get("servico"),
            empresa: dados.get("empresa"),
            segmento: dados.get("segmento"),
            descricao: String(dados.get("descricao") || "").replace(simulacao, "").trim(),
            simulacao: simulacao,
            origem: location.href,
            empresa_site: dados.get("empresa_site")
          }),
          keepalive: true
        }).catch(function () {});
      } catch (e) {}
      window.open("https://wa.me/5511993198292?text=" + encodeURIComponent(texto), "_blank");
    });
  }
})();

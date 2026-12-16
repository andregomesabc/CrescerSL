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

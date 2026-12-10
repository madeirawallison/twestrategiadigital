// Pedido Já · menu, link ativo e simulador (sem dependências)
(function () {
  var botao = document.querySelector('.abre-menu');
  var gaveta = document.getElementById('gaveta');
  if (botao && gaveta) {
    var fecha = function () {
      gaveta.classList.remove('aberta');
      botao.setAttribute('aria-expanded', 'false');
    };
    botao.addEventListener('click', function () {
      var aberto = gaveta.classList.toggle('aberta');
      botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    });
    // Esc fecha a gaveta e devolve o foco ao botão
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && gaveta.classList.contains('aberta')) { fecha(); botao.focus(); }
    });
    gaveta.addEventListener('click', function (e) { if (e.target.closest('a')) fecha(); });
    var desktop = window.matchMedia('(min-width:1000px)');
    var aoMudar = function (m) { if (m.matches) fecha(); };
    if (desktop.addEventListener) desktop.addEventListener('change', aoMudar); else desktop.addListener(aoMudar);
  }

  // submenu de funcionalidades: fecha ao clicar fora, com Esc e quando o foco sai dele
  var sub = document.querySelector('.menu details');
  document.addEventListener('click', function (e) {
    if (sub && sub.open && !sub.contains(e.target)) sub.open = false;
  });
  if (sub) {
    sub.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sub.open) { sub.open = false; sub.querySelector('summary').focus(); }
    });
    sub.addEventListener('focusout', function (e) { if (!sub.contains(e.relatedTarget)) sub.open = false; });
  }

  // marca o link da página atual
  var aqui = location.href.split('#')[0].replace(/index\.html$/, '');
  document.querySelectorAll('.menu a, .gaveta a, .sub a').forEach(function (a) {
    if (a.href.replace(/index\.html$/, '') === aqui) a.setAttribute('aria-current', 'page');
  });

  // simulador de economia (página de planos)
  var faixa = document.getElementById('faturamento');
  if (faixa) {
    var reais = function (v) { return 'R$ ' + Math.round(v).toLocaleString('pt-BR'); };
    var atualiza = function () {
      var f = +faixa.value, comissao = f * 0.12, mensal = 300;
      document.getElementById('fat-valor').textContent = reais(f) + (f >= 60000 ? '+' : '');
      faixa.setAttribute('aria-valuetext', reais(f) + (f >= 60000 ? ' ou mais' : '') + ' por mês');
      document.getElementById('sim-comissao').textContent = reais(comissao);
      document.getElementById('sim-plano').textContent = reais(mensal);
      document.getElementById('sim-sobra').textContent = reais(Math.max(comissao - mensal, 0));
    };
    faixa.addEventListener('input', atualiza);
    atualiza();
  }
})();

/* ===== CONFIGURAÇÃO: nomes dos arquivos em imagens/ ===== */
const LOGO = 'imagens/logo-lilidoces.png';
const ICONE = 'imagens/logo-lilidoces.png';

document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);

  /* ---------- Ícone da aba (igual em todas as páginas) ---------- */
  $$('link[rel~="icon"]').forEach(l => l.remove());
  const icone = document.createElement('link');
  icone.rel = 'icon';
  icone.type = 'image/png';
  icone.href = ICONE;
  document.head.appendChild(icone);

  /* ---------- Página atual e grupo do menu ---------- */
  const pag = location.pathname.split('/').pop() || 'index.html';
  const GRUPOS = {
    'cardapio.html': 'card', 'ocasioes.html': 'card', 'tamanhos.html': 'card',
    'sobre.html': 'sobre', 'contato.html': 'sobre'
  };
  const grupo = GRUPOS[pag];
  const at = (cond) => cond ? ' class="ativo"' : '';

  /* ---------- Logo (igual em todas as páginas) ---------- */
  $$('.logo-img, .sobre-logo').forEach(img => { img.src = LOGO; });

  /* ---------- Menu (páginas que não usam o Navbar Bootstrap) ---------- */
  const menu = $('.cabecalho .menu');
  if (menu) {
    menu.innerHTML = `
      <a href="index.html"${at(pag === 'index.html')}>Início</a>
      <div class="sub">
        <a href="cardapio.html"${at(grupo === 'card')}>Cardápio <small>▾</small></a>
        <div class="sub-menu">
          <a href="cardapio.html"${at(pag === 'cardapio.html')}>Cardápio e preços</a>
          <a href="ocasioes.html"${at(pag === 'ocasioes.html')}>Bolos por ocasião</a>
          <a href="tamanhos.html"${at(pag === 'tamanhos.html')}>Tamanhos e fatias</a>
        </div>
      </div>
      <a href="galeria.html"${at(pag === 'galeria.html')}>Galeria</a>
      <div class="sub">
        <a href="sobre.html"${at(grupo === 'sobre')}>Sobre nós <small>▾</small></a>
        <div class="sub-menu">
          <a href="sobre.html"${at(pag === 'sobre.html')}>Sobre nós</a>
          <a href="contato.html"${at(pag === 'contato.html')}>Contato</a>
        </div>
      </div>
      <a href="pedido.html" class="menu-cta">Fazer pedido</a>`;
  }

  /* ---------- Rodapé (igual em todas as páginas) ---------- */
  const rodape = $('footer.rodape');
  if (rodape) {
    rodape.innerHTML = `
      <div class="wrap rodape-grid">
        <div><strong>Lili Doces</strong><p>Confeitaria artesanal em Rio Branco - AC.</p></div>
        <div>
          <a href="cardapio.html">Cardápio</a>
          <a href="galeria.html">Galeria</a>
          <a href="sobre.html">Sobre nós</a>
          <a href="pedido.html">Fazer pedido</a>
        </div>
        <div><p>Encomendas via WhatsApp:</p><a href="https://wa.me/556899963545" target="_blank">(68) 9996-3545</a></div>
      </div>
      <p class="copy">&copy; 2026 Bolos da lilidoces. Todos os direitos reservados.</p>`;
  }

  /* ---------- Bolinhas flutuantes em todas as páginas ---------- */
  let caixa = document.getElementById('particulas');
  if (!caixa) {
    caixa = document.createElement('div');
    caixa.id = 'particulas';
    caixa.setAttribute('aria-hidden', 'true');
    document.body.prepend(caixa);
  }
  if (!caixa.children.length) {
    const cores = ['#f783ac', '#ffd8a8', '#fff', '#d6336c', '#d0bfff'];
    for (let i = 0; i < 24; i++) {
      const p = document.createElement('span'), t = 6 + Math.random() * 18;
      p.className = 'particula';
      p.style.cssText = `width:${t}px;height:${t}px;left:${Math.random() * 100}%;top:${40 + Math.random() * 70}%;background:${cores[i % 5]};animation-duration:${14 + Math.random() * 20}s;animation-delay:${-Math.random() * 20}s`;
      caixa.appendChild(p);
    }
    if (!window.gsap) {
      addEventListener('mousemove', e => {
        const x = (e.clientX / innerWidth - 0.5) * -24;
        const y = (e.clientY / innerHeight - 0.5) * -24;
        caixa.style.transform = `translate(${x}px, ${y}px)`;
      });
    }
  }

  /* ---------- Elementos flutuantes (WhatsApp, progresso, topo) ---------- */
  document.body.insertAdjacentHTML('beforeend',
    '<div id="progresso"></div><button id="topo" aria-label="Voltar ao topo">↑</button>' +
    '<a href="https://wa.me/556899963545?text=Olá!%20Gostaria%20de%20fazer%20uma%20encomenda%20em%20Rio%20Branco%20-%20AC." class="whats-flutuante" target="_blank" aria-label="Encomendar pelo WhatsApp">' +
    '<svg viewBox="0 0 32 32" width="30" height="30" fill="#fff"><path d="M16 3C9 3 3.4 8.6 3.4 15.5c0 2.3.6 4.4 1.7 6.3L3 29l7.4-2c1.8 1 3.8 1.5 5.9 1.5 6.9 0 12.6-5.6 12.6-12.5S22.9 3 16 3zm0 22.8c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-4.4 1.2 1.2-4.3-.3-.4a10.2 10.2 0 0 1-1.6-5.5C5.2 9.5 10 5 16 5s10.8 4.5 10.8 10.1S22 25.8 16 25.8zm5.9-7.6c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.7c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.1 1.1-1.1 2.6 1.1 3 1.3 3.2 2.2 3.4 5.4 4.7c2 .8 2.8.9 3.8.7.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5l-.6-.3z"/></svg></a>');

  const barra = $('#progresso');
  const topo = $('#topo');
  const rolar = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    barra.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
    topo.classList.toggle('visivel', scrollY > 600);
  };
  addEventListener('scroll', rolar, { passive: true });
  rolar();
  topo.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Entrada suave em todas as páginas ---------- */
  const DURACAO = 1400;      // quanto tempo cada elemento leva para aparecer
  const PASSO_ATRASO = 180;  // intervalo entre um elemento e o seguinte
  const MAX_ATRASO = 1080;   // atraso máximo para quem aparece junto

  const estiloEntrada = document.createElement('style');
  estiloEntrada.textContent = 'html.js [data-reveal]{opacity:0!important}';
  document.head.appendChild(estiloEntrada);

  $$('.titulo, .subtitulo-galeria, .filtros-galeria, .filtros-pilula, .cartao, .card-lili, .carousel, .painel, .passo, .form, .resumo, .mapa, .tabela-wrap, .table-responsive, .accordion, .faq-lista, .sobre, .video-wrap, .acoes-galeria')
    .forEach(el => { if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', ''); });

  $$('[data-reveal]').forEach(el => {
    if (el.parentElement && el.parentElement.closest('[data-reveal]')) el.removeAttribute('data-reveal');
  });

  const itens = $$('[data-reveal]');

  const revelar = (el, atraso = 0) => {
    if (!el.hasAttribute('data-reveal')) return;
    el.removeAttribute('data-reveal');
    el.animate(
      [
        { opacity: 0, transform: 'translateY(50px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ],
      { duration: DURACAO, delay: atraso, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'backwards' }
    );
  };

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(lista => {
      lista.filter(e => e.isIntersecting).forEach((e, i) => {
        revelar(e.target, Math.min(i * PASSO_ATRASO, MAX_ATRASO));
        obs.unobserve(e.target);
      });
    }, { threshold: 0.08 });
    requestAnimationFrame(() => requestAnimationFrame(() => itens.forEach(el => obs.observe(el))));
  }

  setTimeout(() => itens.forEach((el, i) => revelar(el, Math.min(i * 80, 800))), 6000);

  /* ---------- Filtros do cardápio (versão sem Bootstrap) ---------- */
  $$('.filtro').forEach(b => b.addEventListener('click', () => {
    $$('.filtro').forEach(o => o.classList.remove('ativo'));
    b.classList.add('ativo');
    $$('.cartao[data-cat]').forEach(c =>
      c.classList.toggle('oculto', b.dataset.filtro !== 'todos' && c.dataset.cat !== b.dataset.filtro));
  }));

  /* ---------- Pedido ---------- */
  const form = $('#formPedido');
  if (form) {
    const catalogo = {
      'Bolo Confeitado': { tam: ['P', 'M', 'G'], preco: 'R$ 90,00', img: 'imagens/bolo_laco_azul_fundo_rosa.jpg' },
      'Bolo Vulcão': { tam: ['Tamanho único'], preco: 'R$ 50,00', img: 'imagens/bolo_vulcao_chocolate.jpeg' },
      'Bolo no Pote': { tam: ['Pequeno', 'Grande'], preco: 'R$ 12,00', img: 'imagens/varios_bolo_no_pote.jpg' },
      'Caseirinho': { tam: ['Padrão', 'Família'], preco: 'R$ 18,00', img: 'imagens/caserinho.jpg' }
    };
    const tipo = $('#pTipo'), tam = $('#pTamanho'), data = $('#pData'), foto = $('#pFoto');
    Object.keys(catalogo).forEach(n => tipo.add(new Option(n, n)));
    data.min = new Date().toISOString().split('T')[0];
    const pre = new URLSearchParams(location.search).get('bolo');
    if (catalogo[pre]) tipo.value = pre;
    const fmt = v => v ? v.split('-').reverse().join('/') : 'a combinar';

    const montar = () => [
      $('#pNome').value.trim() ? `Olá! Meu nome é *${$('#pNome').value.trim()}*.` : 'Olá!',
      'Gostaria de fazer uma encomenda:',
      `• Bolo: ${tipo.value}`,
      `• Tamanho: ${tam.value}`,
      $('#pRecheio').value.trim() && `• Recheio/sabor: ${$('#pRecheio').value.trim()}`,
      `• Data: ${fmt(data.value)}`,
      $('#pObs').value.trim() && `• Observações: ${$('#pObs').value.trim()}`
    ].filter(Boolean).join('\n');

    const atualizar = troca => {
      const c = catalogo[tipo.value];
      if (troca) {
        tam.innerHTML = '';
        c.tam.forEach(t => tam.add(new Option(t, t)));
        foto.classList.add('troca');
        setTimeout(() => { foto.src = c.img; foto.classList.remove('troca'); }, 250);
      }
      $('#rTipo').textContent = tipo.value;
      $('#rPreco').textContent = 'A partir de ' + c.preco;
      $('#rMsg').textContent = montar();
    };
    tipo.addEventListener('change', () => atualizar(true));
    form.addEventListener('input', () => atualizar(false));
    atualizar(true);
    form.addEventListener('submit', e => {
      e.preventDefault();
      open('https://wa.me/556899963545?text=' + encodeURIComponent(montar()), '_blank');
    });
  }

  /* ---------- Galeria: filtros, "mostrar mais" e lightbox ---------- */
  const grade = $('#grade-galeria');
  if (grade) {
    const fotos = [...grade.querySelectorAll('.foto')];
    const botoesFiltro = [...$$('.filtro-btn')];
    const btnMais = $('#btn-ver-mais');
    const PASSO = 9;
    let filtroAtual = 'todos', limite = PASSO;

    const btTodos = botoesFiltro.find(b => b.dataset.filtro === 'todos');
    if (btTodos) btTodos.textContent = `Todos (${fotos.length})`;

    const atualizarGrade = () => {
      const doFiltro = fotos.filter(f => filtroAtual === 'todos' || f.dataset.categoria === filtroAtual);
      fotos.forEach(f => {
        const passa = doFiltro.includes(f);
        f.classList.toggle('oculta-filtro', !passa);
        f.classList.toggle('oculta-limite', passa && doFiltro.indexOf(f) >= limite);
      });
      if (btnMais) btnMais.style.display = doFiltro.length > limite ? '' : 'none';
    };

    botoesFiltro.forEach(b => b.addEventListener('click', () => {
      botoesFiltro.forEach(o => o.classList.remove('ativo'));
      b.classList.add('ativo');
      filtroAtual = b.dataset.filtro;
      limite = PASSO;
      atualizarGrade();
    }));
    if (btnMais) btnMais.addEventListener('click', () => { limite += PASSO; atualizarGrade(); });
    atualizarGrade();

    const lb = $('#lightbox'), lbImg = $('#lb-img'), lbLeg = $('#lb-legenda'), lbCont = $('#lb-contador');
    let lista = [], atual = 0;

    const mostrar = () => {
      const f = lista[atual], im = f.querySelector('img');
      lbImg.src = im.currentSrc || im.src;
      lbImg.alt = im.alt;
      lbLeg.textContent = f.dataset.legenda || im.alt;
      lbCont.textContent = `${atual + 1} / ${lista.length}`;
    };
    const abrir = f => {
      lista = fotos.filter(x => !x.classList.contains('oculta-filtro'));
      atual = lista.indexOf(f);
      mostrar();
      lb.classList.add('aberto');
      lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };
    const fechar = () => {
      lb.classList.remove('aberto');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
    const mover = d => { atual = (atual + d + lista.length) % lista.length; mostrar(); };

    fotos.forEach(f => f.addEventListener('click', () => abrir(f)));
    $('#lb-fechar').addEventListener('click', fechar);
    $('#lb-prev').addEventListener('click', () => mover(-1));
    $('#lb-next').addEventListener('click', () => mover(1));
    lb.addEventListener('click', e => { if (e.target === lb) fechar(); });
    addEventListener('keydown', e => {
      if (!lb.classList.contains('aberto')) return;
      if (e.key === 'Escape') fechar();
      if (e.key === 'ArrowLeft') mover(-1);
      if (e.key === 'ArrowRight') mover(1);
    });

    let x0 = null;
    lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mover(dx > 0 ? -1 : 1);
      x0 = null;
    });
  }

  /* ---------- FAQ: uma aberta por vez ---------- */
  const faq = $$('.faq details');
  faq.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) faq.forEach(o => { if (o !== d) o.open = false; });
  }));

  /* ---------- Contato: valida nome, telefone e CPF e abre o WhatsApp ---------- */
  const fc = $('#formContato');
  if (fc) {
    const DDDS = ['11','12','13','14','15','16','17','18','19','21','22','24','27','28','31','32','33','34','35','37','38','41','42','43','44','45','46','47','48','49','51','53','54','55','61','62','63','64','65','66','67','68','69','71','73','74','75','77','79','81','82','83','84','85','86','87','88','89','91','92','93','94','95','96','97','98','99'];

    const telOk = v => {
      let t = String(v).replace(/\D/g, '');
      if (t.length === 13 && t.startsWith('55')) t = t.slice(2);
      return t.length === 11 && DDDS.includes(t.slice(0, 2)) && t[2] === '9' && !/^(\d)\1+$/.test(t.slice(2));
    };

    const cpfOk = v => {
      const c = String(v).replace(/\D/g, '');
      if (c.length !== 11 || /^(\d)\1{10}$/.test(c)) return false;
      const dig = n => {
        let s = 0;
        for (let i = 0; i < n; i++) s += parseInt(c[i]) * (n + 1 - i);
        const r = (s * 10) % 11;
        return r === 10 ? 0 : r;
      };
      return dig(9) === parseInt(c[9]) && dig(10) === parseInt(c[10]);
    };

    const campoNome = $('#nome'), campoTel = $('#telefone'), campoCpf = $('#cpf'), campoMsg = $('#mensagem');

    let fb = $('#mensagemFeedback');
    if (!fb) {
      fb = document.createElement('p');
      fb.id = 'mensagemFeedback';
      fb.className = 'feedback';
      fc.appendChild(fb);
    }
    fb.setAttribute('role', 'alert');
    fb.style.display = 'block';

    const aviso = (texto, ok) => {
      fb.textContent = texto;
      fb.style.color = ok ? '#2e9b53' : '#d9534f';
      fb.style.background = ok ? 'rgba(46,155,83,.1)' : 'rgba(217,83,79,.1)';
      fb.style.padding = '.7rem 1rem';
      fb.style.borderRadius = '10px';
    };

    campoTel.setAttribute('inputmode', 'tel');
    campoTel.placeholder = '(68) 99999-9999';
    campoTel.addEventListener('input', () => {
      let d = campoTel.value.replace(/\D/g, '');
      if (d.startsWith('55') && d.length > 11) d = d.slice(2);
      campoTel.value = d.slice(0, 11)
        .replace(/^(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d{1,4})$/, '$1-$2');
      campoTel.style.borderColor = d.length < 11 ? '' : telOk(campoTel.value) ? '#2e9b53' : '#d9534f';
    });

    campoCpf.setAttribute('inputmode', 'numeric');
    campoCpf.addEventListener('input', () => {
      const d = campoCpf.value.replace(/\D/g, '').slice(0, 11);
      campoCpf.value = d
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
      campoCpf.style.borderColor = d.length < 11 ? '' : cpfOk(campoCpf.value) ? '#2e9b53' : '#d9534f';
    });

    fc.setAttribute('novalidate', '');
    fc.addEventListener('submit', e => {
      e.preventDefault();
      const falha = (texto, campo) => {
        aviso(texto, false);
        campo.focus();
        campo.style.borderColor = '#d9534f';
      };

      if (!campoNome.value.trim()) return falha('Digite seu nome completo.', campoNome);
      if (!telOk(campoTel.value)) return falha('Telefone inválido. Digite um celular com DDD, ex: (68) 99999-3545.', campoTel);
      if (!cpfOk(campoCpf.value)) return falha('CPF inválido. Confira os números digitados.', campoCpf);
      if (!campoMsg.value.trim()) return falha('Escreva sua mensagem ou dúvida.', campoMsg);

      aviso('Dados validados com sucesso! Abrindo o WhatsApp...', true);
      const texto = `Olá! Meu nome é *${campoNome.value.trim()}*.\n\n${campoMsg.value.trim()}`;
      const link = 'https://api.whatsapp.com/send?phone=556899963545&text=' + encodeURIComponent(texto);
      setTimeout(() => window.open(link, '_blank'), 1000);
    });
  }
});
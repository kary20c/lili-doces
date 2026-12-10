document.addEventListener('DOMContentLoaded', () => {
  const $ = s => document.querySelector(s);

  /* Tooltips (Bootstrap) */
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => new bootstrap.Tooltip(el));

  /* Modal reaproveitado pelos cards (ocasioes.html) */
  const modal = $('#modalPedido');
  if (modal) modal.addEventListener('show.bs.modal', e => {
    const b = e.relatedTarget;
    $('#modalTitulo').textContent = b.dataset.titulo;
    $('#modalTexto').textContent = b.dataset.texto;
    $('#modalLink').href = 'pedido.html?bolo=' + encodeURIComponent(b.dataset.bolo);
  });

  /* Sugestão de bolo pelo número de pessoas (tamanhos.html) */
  const resultado = $('#resultadoSugestao');
  document.querySelectorAll('[data-sugestao]').forEach(i => i.addEventListener('click', e => {
    e.preventDefault();
    $('#btnPessoas').textContent = i.textContent;
    resultado.innerHTML = `Sugestão: <strong>${i.dataset.sugestao}</strong>. ` +
      `<a href="pedido.html?bolo=${encodeURIComponent(i.dataset.bolo)}">Montar pedido</a>`;
    resultado.classList.remove('d-none');
  }));

  /* Filtro por categoria (cardapio.html) */
  const botoes = document.querySelectorAll('[data-filtro-bs]');
  const colunas = document.querySelectorAll('[data-cat-bs]');
  botoes.forEach(b => b.addEventListener('click', () => {
    botoes.forEach(o => o.classList.remove('active'));
    b.classList.add('active');
    const f = b.dataset.filtroBs;
    colunas.forEach(c => c.classList.toggle('d-none', f !== 'todos' && c.dataset.catBs !== f));
  }));
});
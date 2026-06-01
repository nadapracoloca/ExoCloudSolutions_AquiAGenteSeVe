const contactForm = document.querySelector('#contactForm');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const form = new FormData(contactForm);
  const nome = form.get('nome');
  const email = form.get('email');
  const telefone = form.get('telefone') || 'Não informado';
  const mensagem = form.get('mensagem');

  const destino = 'contato@seudominio.com.br';
  const assunto = encodeURIComponent('Contato pelo portal Araraquara');
  const corpo = encodeURIComponent(
`Nome: ${nome}
E-mail: ${email}
Telefone/WhatsApp: ${telefone}

Mensagem:
${mensagem}`
  );

  window.location.href = `mailto:${destino}?subject=${assunto}&body=${corpo}`;
});

const formContato = document.getElementById('formContato');
const mensagemForm = document.getElementById('mensagemForm');

function emailValido(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

formContato.addEventListener('submit', function (event) {
  event.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  mensagemForm.textContent = '';
  mensagemForm.className = 'mensagem-form';

  if (nome === '' || email === '' || mensagem === '') {
    mensagemForm.textContent = 'Preencha todos os campos antes de enviar.';
    mensagemForm.classList.add('erro');
    return;
  }

  if (!emailValido(email)) {
    mensagemForm.textContent = 'Digite um e-mail válido.';
    mensagemForm.classList.add('erro');
    return;
  }

  mensagemForm.textContent = 'Mensagem enviada com sucesso!';
  mensagemForm.classList.add('sucesso');
  formContato.reset();
});

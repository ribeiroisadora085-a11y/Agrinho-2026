// Captura o formulário
const form = document.getElementById('formContato');
const resposta = document.getElementById('resposta');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    if(nome && email && mensagem) {
        resposta.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
        resposta.style.color = 'green';
        form.reset();
    } else {
        resposta.textContent = 'Por favor, preencha todos os campos.';
        resposta.style.color = 'red';
    }
});

//selecionar o formulario e o campo de texto pelo id 
const formNewsletter = document.getElementById('form-newsletter');
const emailInput = document.getElementById('email-input');

//criando um "ouvinte" para o evento de envio
formNewsletter.addEventListener('submit', function(event){
    event.preventDefault();

    const email = emailInput.ariaValueMax;

    alert('Obrigado por se inscrever \n Novidades serão envidas para: ${email}');
    emailInput.value = "";
});
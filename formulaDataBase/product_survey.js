// Pegar o botão de envio
const submitButton = document.getElementById('submitBtn');

function submitFeedback() {
    // Pegar valores dos campos do formulário
    const username = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const email = document.getElementById('email').value;
    const job = document.getElementById('job').value;
    const designation = document.getElementById('designation').value;
    const productType = document.getElementById('productType').value;
    const feedback = document.getElementById('feedbackText').value;
    const experiencia = document.getElementById('userExperience').value;

    // Preencher os spans na seção de informações do usuário
    document.getElementById('userName').innerText = username;
    document.getElementById('userAge').innerText = age;
    document.getElementById('userEmail').innerText = email;
    document.getElementById('userJob').innerText = job;
    document.getElementById('userDesignation').innerText = designation;
    document.getElementById('userProductChoice').innerText = productType;
    document.getElementById('userFeedback').innerText = feedback;
    document.getElementById('experProductChoice').innerText = productType;
    document.getElementById('expeFeedback').innerText = experiencia;

    // Mostrar a área de informações do usuário
    document.getElementById('userInfo').style.display = 'block';

    // Exibir alerta de agradecimento
    alert('Thank you for your valuable feedback');
}

// Executa a função quando clicar no botão
submitButton.onclick = submitFeedback;

// Executa a função quando pressionar Enter
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        submitFeedback();
    }
});

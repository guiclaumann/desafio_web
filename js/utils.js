let vagas = [];
let reservas = [];
let veiculoParaExcluir = null;

function inicializarVagas() {
    if (!localStorage.getItem('vagas')) {
        localStorage.setItem('vagas', JSON.stringify([]));
    }
    
    if (!localStorage.getItem('reservas')) {
        localStorage.setItem('reservas', JSON.stringify([]));
    }
    
    vagas = JSON.parse(localStorage.getItem('vagas'));
    reservas = JSON.parse(localStorage.getItem('reservas'));
}

function mostrarNotificacao(mensagem, tipo) {
    const notification = document.getElementById('notification');
    notification.textContent = mensagem;
    notification.className = `notification ${tipo} show`;
    
    setTimeout(() => {
        notification.className = 'notification';
    }, 3000);
}

function validarPlaca(placa) {
    const regexPlaca = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;
    return regexPlaca.test(placa.replace(/-/g, '').toUpperCase());
}

function mostrarModal() {
    document.getElementById('modal-confirmacao').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal-confirmacao').style.display = 'none';
}

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    document.getElementById(sectionId).classList.add('active');
    
    if (sectionId === 'veiculos') {
        listarVeiculos();
    } else if (sectionId === 'admin') {
        listarVagasAdmin();
    }
}
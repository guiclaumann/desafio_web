document.addEventListener('DOMContentLoaded', function() {
    inicializarVagas();
    preencherSelectVagas();
    listarVagas();
    
    document.getElementById('form-cadastro').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            placa: document.getElementById('placa').value,
            proprietario: document.getElementById('proprietario').value,
            apartamento: parseInt(document.getElementById('apartamento').value),
            bloco: document.getElementById('bloco').value,
            modelo: document.getElementById('modelo').value,
            cor: document.getElementById('cor').value,
            vaga: document.getElementById('vaga').value ? parseInt(document.getElementById('vaga').value) : null
        };
        
        if (validarFormulario(formData)) {
            const vagaIndex = vagas.findIndex(v => v.numero === formData.vaga);
            
            if (vagaIndex !== -1 && vagas[vagaIndex].disponivel) {
                vagas[vagaIndex].disponivel = false;
                vagas[vagaIndex].reserva = formData.placa;
                localStorage.setItem('vagas', JSON.stringify(vagas));
                
                reservas.push(formData);
                localStorage.setItem('reservas', JSON.stringify(reservas));
                
                mostrarModal();
                document.getElementById('form-cadastro').reset();
                
                preencherSelectVagas();
                listarVagas();
                listarVagasAdmin();
            } else {
                document.getElementById('vaga-error').textContent = 'Esta vaga não está mais disponível. Por favor, selecione outra.';
            }
        }
    });
});
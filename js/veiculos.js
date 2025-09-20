function listarVeiculos() {
    const tabelaBody = document.getElementById('tabela-veiculos-body');
    tabelaBody.innerHTML = '';
    
    const filtroPlaca = document.getElementById('filtro-placa').value.toLowerCase();
    const filtroProprietario = document.getElementById('filtro-proprietario').value.toLowerCase();
    
    reservas.forEach(reserva => {
        if (filtroPlaca && !reserva.placa.toLowerCase().includes(filtroPlaca)) return;
        if (filtroProprietario && !reserva.proprietario.toLowerCase().includes(filtroProprietario)) return;
        
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${reserva.placa}</td>
            <td>${reserva.proprietario}</td>
            <td>${reserva.apartamento}</td>
            <td>${reserva.bloco}</td>
            <td>${reserva.modelo}</td>
            <td>${reserva.cor}</td>
            <td>${reserva.vaga}</td>
            <td>
                <button class="btn-excluir" onclick="solicitarExclusao('${reserva.placa}', ${reserva.vaga})">Excluir</button>
            </td>
        `;
        
        tabelaBody.appendChild(row);
    });
}

function filtrarVeiculos() {
    listarVeiculos();
}

function solicitarExclusao(placa, vaga) {
    veiculoParaExcluir = { placa, vaga };
    
    const reserva = reservas.find(r => r.placa === placa && r.vaga === vaga);
    
    if (reserva) {
        document.getElementById('texto-exclusao').innerHTML = `
            Tem certeza que deseja excluir o veículo de placa <strong>${placa}</strong>?<br>
            Proprietário: ${reserva.proprietario}<br>
            Vaga: ${vaga}
        `;
    }
    
    document.getElementById('modal-exclusao').style.display = 'flex';
}

function confirmarExclusao() {
    if (!veiculoParaExcluir) return;
    
    const { placa, vaga } = veiculoParaExcluir;
    
    reservas = reservas.filter(r => !(r.placa === placa && r.vaga === vaga));
    localStorage.setItem('reservas', JSON.stringify(reservas));
    
    const vagaIndex = vagas.findIndex(v => v.numero === vaga);
    if (vagaIndex !== -1) {
        vagas[vagaIndex].disponivel = true;
        vagas[vagaIndex].reserva = null;
        localStorage.setItem('vagas', JSON.stringify(vagas));
    }
    
    listarVagas();
    listarVeiculos();
    preencherSelectVagas();
    
    cancelarExclusao();
    mostrarNotificacao('Veículo excluído com sucesso!', 'success');
}

function cancelarExclusao() {
    document.getElementById('modal-exclusao').style.display = 'none';
    veiculoParaExcluir = null;
}

function validarFormulario(formData) {
    let valido = true;
    
    if (!validarPlaca(formData.placa)) {
        document.getElementById('placa-error').textContent = 'Formato de placa inválido. Use o formato ABC1234 ou ABC1D23.';
        valido = false;
    } else {
        document.getElementById('placa-error').textContent = '';
    }
    
    if (!formData.proprietario.trim()) {
        document.getElementById('proprietario-error').textContent = 'Informe o nome do proprietário.';
        valido = false;
    } else {
        document.getElementById('proprietario-error').textContent = '';
    }
    
    if (!formData.apartamento || formData.apartamento <= 0) {
        document.getElementById('apartamento-error').textContent = 'Número de apartamento inválido.';
        valido = false;
    } else {
        document.getElementById('apartamento-error').textContent = '';
    }
    
    if (!formData.bloco.trim()) {
        document.getElementById('bloco-error').textContent = 'Informe o bloco do apartamento.';
        valido = false;
    } else {
        document.getElementById('bloco-error').textContent = '';
    }
    
    if (!formData.modelo.trim()) {
        document.getElementById('modelo-error').textContent = 'Informe o modelo do veículo.';
        valido = false;
    } else {
        document.getElementById('modelo-error').textContent = '';
    }
    
    if (!formData.cor.trim()) {
        document.getElementById('cor-error').textContent = 'Informe a cor do veículo.';
        valido = false;
    } else {
        document.getElementById('cor-error').textContent = '';
    }
    
    if (!formData.vaga) {
        document.getElementById('vaga-error').textContent = 'Selecione uma vaga.';
        valido = false;
    } else {
        document.getElementById('vaga-error').textContent = '';
    }
    
    return valido;
}
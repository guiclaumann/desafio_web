function adicionarVaga() {
    const novaVagaInput = document.getElementById('nova-vaga');
    const numeroVaga = parseInt(novaVagaInput.value);
    
    if (!numeroVaga || numeroVaga <= 0) {
        mostrarNotificacao('Por favor, insira um número de vaga válido.', 'error');
        return;
    }
    
    if (vagas.some(vaga => vaga.numero === numeroVaga)) {
        mostrarNotificacao(`A vaga ${numeroVaga} já existe no sistema.`, 'error');
        return;
    }
    
    vagas.push({
        numero: numeroVaga,
        disponivel: true,
        reserva: null
    });
    
    localStorage.setItem('vagas', JSON.stringify(vagas));
    novaVagaInput.value = '';
    preencherSelectVagas();
    listarVagas();
    listarVagasAdmin();
    mostrarNotificacao(`Vaga ${numeroVaga} adicionada com sucesso!`, 'success');
}

function preencherSelectVagas() {
    const selectVaga = document.getElementById('vaga');
    selectVaga.innerHTML = '<option value="">Selecione uma vaga</option>';
    
    const vagasOrdenadas = [...vagas].sort((a, b) => a.numero - b.numero);
    
    vagasOrdenadas.forEach(vaga => {
        if (vaga.disponivel) {
            const option = document.createElement('option');
            option.value = vaga.numero;
            option.textContent = `Vaga ${vaga.numero}`;
            selectVaga.appendChild(option);
        }
    });
}

function listarVagas() {
    const vagasContainer = document.getElementById('vagas-container');
    vagasContainer.innerHTML = '';
    
    const filtroStatus = document.getElementById('filtro-status').value;
    const filtroNumero = document.getElementById('filtro-vaga').value;
    
    const vagasOrdenadas = [...vagas].sort((a, b) => a.numero - b.numero);
    
    vagasOrdenadas.forEach(vaga => {
        if (filtroStatus !== 'todos') {
            if (filtroStatus === 'disponivel' && !vaga.disponivel) return;
            if (filtroStatus === 'ocupada' && vaga.disponivel) return;
        }
        
        if (filtroNumero && vaga.numero != filtroNumero) return;
        
        const vagaCard = document.createElement('div');
        vagaCard.className = `vaga-card ${vaga.disponivel ? 'vaga-disponivel' : 'vaga-ocupada'}`;
        
        const vagaNumero = document.createElement('div');
        vagaNumero.className = 'vaga-numero';
        vagaNumero.textContent = `Vaga ${vaga.numero}`;
        
        const vagaStatus = document.createElement('div');
        vagaStatus.className = `vaga-status ${vaga.disponivel ? 'disponivel' : 'ocupada'}`;
        vagaStatus.textContent = vaga.disponivel ? 'Disponível' : 'Ocupada';
        
        vagaCard.appendChild(vagaNumero);
        vagaCard.appendChild(vagaStatus);
        
        if (!vaga.disponivel) {
            const reserva = reservas.find(r => r.vaga === vaga.numero);
            
            if (reserva) {
                const vagaInfo = document.createElement('div');
                vagaInfo.className = 'vaga-info';
                vagaInfo.innerHTML = `
                    <p><strong>Placa:</strong> ${reserva.placa}</p>
                    <p><strong>Proprietário:</strong> ${reserva.proprietario}</p>
                    <p><strong>Apartamento:</strong> ${reserva.apartamento} - Bloco ${reserva.bloco}</p>
                    <p><strong>Veículo:</strong> ${reserva.modelo} (${reserva.cor})</p>
                `;
                vagaCard.appendChild(vagaInfo);
            }
        }
        
        vagasContainer.appendChild(vagaCard);
    });
}

function listarVagasAdmin() {
    const adminVagasContainer = document.getElementById('admin-vagas-container');
    adminVagasContainer.innerHTML = '';
    
    const vagasOrdenadas = [...vagas].sort((a, b) => a.numero - b.numero);
    
    vagasOrdenadas.forEach(vaga => {
        const vagaCard = document.createElement('div');
        vagaCard.className = `vaga-card ${vaga.disponivel ? 'vaga-disponivel' : 'vaga-ocupada'}`;
        
        const vagaNumero = document.createElement('div');
        vagaNumero.className = 'vaga-numero';
        vagaNumero.textContent = `Vaga ${vaga.numero}`;
        
        const vagaStatus = document.createElement('div');
        vagaStatus.className = `vaga-status ${vaga.disponivel ? 'disponivel' : 'ocupada'}`;
        vagaStatus.textContent = vaga.disponivel ? 'Disponível' : 'Ocupada';
        
        vagaCard.appendChild(vagaNumero);
        vagaCard.appendChild(vagaStatus);
        
        if (!vaga.disponivel) {
            const reserva = reservas.find(r => r.vaga === vaga.numero);
            
            if (reserva) {
                const vagaInfo = document.createElement('div');
                vagaInfo.className = 'vaga-info';
                vagaInfo.innerHTML = `
                    <p><strong>Placa:</strong> ${reserva.placa}</p>
                    <p><strong>Proprietário:</strong> ${reserva.proprietario}</p>
                `;
                vagaCard.appendChild(vagaInfo);
            }
        }
        
        if (vaga.disponivel) {
            const btnRemover = document.createElement('button');
            btnRemover.className = 'btn-excluir';
            btnRemover.textContent = 'Remover Vaga';
            btnRemover.onclick = () => removerVaga(vaga.numero);
            vagaCard.appendChild(btnRemover);
        }
        
        adminVagasContainer.appendChild(vagaCard);
    });
}

function removerVaga(numeroVaga) {
    if (confirm(`Tem certeza que deseja remover a vaga ${numeroVaga}?`)) {
        vagas = vagas.filter(vaga => vaga.numero !== numeroVaga);
        localStorage.setItem('vagas', JSON.stringify(vagas));
        preencherSelectVagas();
        listarVagas();
        listarVagasAdmin();
        mostrarNotificacao(`Vaga ${numeroVaga} removida com sucesso!`, 'success');
    }
}

function filtrarVagas() {
    listarVagas();
}
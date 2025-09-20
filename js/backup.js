function exportarDados() {
    const dados = {
        vagas: JSON.parse(localStorage.getItem('vagas') || '[]'),
        reservas: JSON.parse(localStorage.getItem('reservas') || '[]')
    };
    
    const dadosStr = JSON.stringify(dados, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dadosStr);
    
    const exportFileDefaultName = `backup_estacionamento_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    mostrarNotificacao('Backup exportado com sucesso!', 'success');
}

function importarDados() {
    const fileInput = document.getElementById('arquivo-backup');
    const file = fileInput.files[0];
    
    if (!file) {
        mostrarNotificacao('Selecione um arquivo de backup primeiro.', 'error');
        return;
    }
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const dados = JSON.parse(e.target.result);
            
            if (!dados.vagas || !dados.reservas) {
                throw new Error('Formato de arquivo inválido');
            }
            
            if (confirm('Isso substituirá todos os dados atuais. Tem certeza?')) {
                localStorage.setItem('vagas', JSON.stringify(dados.vagas));
                localStorage.setItem('reservas', JSON.stringify(dados.reservas));
                
                vagas = dados.vagas;
                reservas = dados.reservas;
                
                preencherSelectVagas();
                listarVagas();
                listarVagasAdmin();
                listarVeiculos();
                
                fileInput.value = '';
                mostrarNotificacao('Dados importados com sucesso!', 'success');
            }
        } catch (error) {
            mostrarNotificacao('Erro ao importar arquivo. Verifique se é um backup válido.', 'error');
            console.error(error);
        }
    };
    
    reader.readAsText(file);
}
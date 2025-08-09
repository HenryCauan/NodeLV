const fs = require('fs'); // Esse módulo serve para ler, escrever, apagar, criar arquivos e pastas no seu sistema.

fs.readFile('text.txt', 'utf8', (err, data) => { // utf8 e pra dizer que queremos ler em texto e nao em binario
    if (err) {
        console.error('Erro ao ler arquivo:', err);
        return;
    }

    // Modificar o conteúdo (exemplo: deixar tudo em maiúsculo)
    const modificado = data.toUpperCase();

    // Adicionar (append) o conteúdo modificado ao arquivo saida.txt
    fs.appendFile('saida.txt', modificado, (err) => {
        if (err) {
            console.error('Erro ao adicionar ao arquivo:', err);
            return;
        }
        console.log('Conteúdo modificado adicionado ao arquivo com sucesso!');

        // Agora ler o arquivo saida.txt e imprimir no console
        fs.readFile('saida.txt', 'utf8', (err, dataSaida) => {
            if (err) {
                console.error('Erro ao ler arquivo saida.txt:', err);
                return;
            }
            console.log('Conteúdo atual do arquivo saida.txt:');
            console.log(dataSaida);
        });
    });
});

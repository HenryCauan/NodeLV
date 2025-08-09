const axios = require('axios'); // Importa a biblioteca axios, que serve para fazer requisições HTTP (pedir dados a servidores, APIs).
const readline = require('readline'); // permite criar uma interface para ler linhas digitadas pelo usuário no terminal.

const r1 = readline.createInterface({ // Cria uma interface de leitura no terminal, conectando:
    input: process.stdin, //  → entrada do teclado (o que o usuário digita)
    output: process.stdout // → saída para o terminal (onde mostramos mensagens)
});

r1.question('Digite o valor em BRL que quer converter para USD: ', async (valorBRL) => { // exibe a pergunta e espera o usuário digitar e pressionar Enter.
    const valor = parseFloat(valorBRL.replace(',','.')); // parseFloat -> Converte o texto digitado para número decimal (float).
    // Substitui vírgula por ponto, pois no Brasil o decimal usa vírgula (1,23) e no JS o ponto (1.23).

    if (isNaN(valor)) { // Se não for um número (NaN = Not a Number), avisa o usuário que o valor está errado.
        console.log('Por favor, digite um numero valido.');
        r1.close(); // Fecha a interface (rl.close()), pois não vai continuar.
        return; // Para a função com return.
    }

    try {
        const response = await axios.get('https://api.exchangerate-api.com/v4/latest/BRL'); // Faz uma requisição HTTP GET para a API pública que retorna as taxas de câmbio mais recentes.
        const taxaUSD = response.data.rates.USD; // Pega dentro da resposta a taxa de câmbio para o dólar americano (USD).
        // A estrutura da resposta é um JSON com várias taxas, acessamos rates.USD.

        const valorUSD = valor * taxaUSD;
        console.log(`R$ ${valor.toFixed(2)} equivalem a US$ ${valorUSD.toFixed(2)}`);
    } catch(err) {
        console.error('Erro ao  buscar cotacao: ', error.message);
    } finally {
        r1.close();
    }
})
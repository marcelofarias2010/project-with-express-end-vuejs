const mongoose = require('mongoose');

// Define a string de conexão
const uri = 'mongodb://localhost:27017/knowledge_stats';

// Conecta ao MongoDB
mongoose.connect(uri)
    .then(() => {
        // Mensagem de sucesso (em verde)
        console.log('\x1b[32m%s\x1b[0m', 'MongoDB conectado com sucesso!');
    })
    .catch(err => {
        // Mensagem de erro (em vermelho)
        const msg = 'ERRO! Não foi possível conectar com o MongoDB!';
        console.log('\x1b[41m%s\x1b[37m', msg, '\x1b[0m');
        console.error(err); // Mostra o erro detalhado no console
    });

// Exporta o mongoose para ser usado em outros lugares da aplicação, se necessário
module.exports = mongoose;
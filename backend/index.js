const app = require('express')();
const consign = require('consign');
const db = require('./config/db');
const mongoose = require('mongoose');

// --- INÍCIO DA LÓGICA DE CONEXÃO ---

// 1. Define o endereço do seu MongoDB
const mongoUri = 'mongodb://127.0.0.1:27017/knowledge_stats';;

// 2. Tenta se conectar ao banco de dados ANTES de fazer qualquer outra coisa
mongoose.connect(mongoUri)
    .then(() => {
        // 3. SÓ DEPOIS QUE A CONEXÃO FOR BEM-SUCEDIDA, execute o resto do código
        console.log('\x1b[32m%s\x1b[0m', 'MongoDB conectado com sucesso!');

        // Agora injetamos as dependências no app
        app.db = db; // Conexão com Postgres
        app.mongoose = mongoose; // Instância do Mongoose

        // Carrega os módulos da aplicação
        consign()
            .include('./config/passport.js')
            .include('./config/middlewares') // Corrigido para .then()
            .include('./api/validation')     // Corrigido para .then()
            .include('./api')                  // Corrigido para .then()
            .include('./config/routes')     // Corrigido para .then()
            .into(app);

        // Inicia o servidor
        app.listen(3000, () => {
            console.log('Backend executando na porta 3000');
        });
    })
    .catch(err => {
        // Se a conexão falhar, exibe o erro e não inicia o servidor
        const msg = 'ERRO! Não foi possível conectar com o MongoDB!';
        console.log('\x1b[41m%s\x1b[37m', msg, '\x1b[0m');
        console.error(err);
    });
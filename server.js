/* const mqtt = require('mqtt');
const WebSocket = require('ws');

// CHAVE API 
const usuario = 'lucasbet';  
const senha = 'e927018d47bb713c2dd57e0dc967ad55'; 

const topicoFutebol = 'thesports/football/#'; 

console.log('Iniciando motor MQTT para latência zero...');

// conexão MQTT corrigida e com bypass de SSL
const clienteMqtt = mqtt.connect('mqtts://mq.thesports.com:8883', {
    username: usuario,
    password: senha,
    reconnectPeriod: 3000, // tenta reconectar a cada 3s
    rejectUnauthorized: false // ESSA É A SOLUÇÃO: ignora a verificação rigorosa do certificado
});



// servidor local
const meuServidorLocal = new WebSocket.Server({ port: 8081 });

//  Conectado
clienteMqtt.on('connect', () => {
    console.log('CONECTADO NA THESPORTS!');

    if (topicoFutebol && topicoFutebol !== 'futebol_topico_aqui') {
        clienteMqtt.subscribe(topicoFutebol, (err) => {
            if (!err) {
                console.log(`📡 Ouvindo o tópico: ${topicoFutebol}`);
            } else {
                console.error('Erro ao assinar o tópico:', err);
            }
        });
    } else {
        console.log('Você ainda não definiu o tópico corretamente!');
    }
});

// Reconectando
clienteMqtt.on('reconnect', () => {
    console.log('Tentando reconectar...');
});

// Offline
clienteMqtt.on('offline', () => {
    console.log('Cliente MQTT está offline.');
});

// Conexão fechada
clienteMqtt.on('close', () => {
    console.log(' Conexão foi fechada pelo servidor.');
});

// Mensagens
clienteMqtt.on('message', (topico, mensagemBruta) => {
    const lance = mensagemBruta.toString();
    console.log(`LANCE [${topico}]: ${lance}`);

    meuServidorLocal.clients.forEach((telaHtml) => {
        if (telaHtml.readyState === WebSocket.OPEN) { 
            telaHtml.send(lance);
        }
    });
});

// 🚨 Erros detalhados
clienteMqtt.on('error', (erro) => {
    console.error('ERRO MQTT:', erro.message);
    console.error('DETALHES:', erro);
    console.log('Verifique: usuário, senha, IP liberado e endpoint!');
});

*/ 

const mqtt = require('mqtt');
const WebSocket = require('ws');

// ==================== SUAS CREDENCIAIS (atualize aqui) ====================
const usuario = 'lucasbet';  
const senha = 'e927018d47bb713c2dd57e0dc967ad55'; 

// Tópico confirmado pelo suporte da TheSports
// const topicoFutebol = 'thesports/football/match/v1'; 
const topicoFutebol = 'thesports/football/#'; 

console.log('🚀 Iniciando conexão MQTT TheSports...');

// Conexão com WebSocket (o jeito que mais funciona com eles)
const client = mqtt.connect('wss://mq.thesports.com:443', {
    username: usuario,
    password: senha,
    reconnectPeriod: 5000,
    rejectUnauthorized: false,        // ignora certificado (necessário em dev)
    protocolVersion: 4,               // MQTT 3.1.1 (mais compatível)
    clean: true,
});

// ==================== EVENTOS ====================
client.on('connect', () => {
    console.log('✅ CONECTADO COM SUCESSO NA THESPORTS!');

    client.subscribe(topicoFutebol, (err) => {
        if (!err) {
            console.log(`📡 Assinado no tópico: ${topicoFutebol}`);
        } else {
            console.error('❌ Erro ao assinar tópico:', err);
        }
    });
});

client.on('message', (topic, message) => {
    const dados = message.toString();
    console.log(`📥 [${topic}] ${dados.substring(0, 300)}...`); // mostra só o início

    // Aqui você já pode enviar pro seu WebSocket (frontend)
    // Exemplo:
    // meuServidorLocal.clients.forEach(cliente => {
    //     if (cliente.readyState === WebSocket.OPEN) cliente.send(dados);
    // });
});

client.on('error', (err) => {
    console.error('❌ ERRO MQTT:', err.message);
    if (err.message.includes('authorized') || err.message.includes('IP')) {
        console.log('🔑 IP provavelmente não liberado ou credenciais erradas!');
    }
});

client.on('reconnect', () => console.log('🔄 Tentando reconectar...'));
client.on('offline', () => console.log('⛔ Offline'));
client.on('close', () => console.log('🔌 Conexão fechada'));

// Servidor WebSocket (mantendo o que você já tinha)
const wss = new WebSocket.Server({ port: 8081 });
console.log('✅ WebSocket local rodando na porta 8081');
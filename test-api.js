const axios = require('axios');

const username = 'lucasbet'; 
const password = 'e927018d47bb713c2dd57e0dc967ad55';

console.log('🔍 Testando API REST TheSports (match/diary)...');

async function testarAPI() {
    try {
        // Data de hoje no formato YYYY-MM-DD
        const hoje = new Date().toISOString().split('T')[0];
        console.log(`📅 Buscando partidas do dia: ${hoje}`);

        const response = await axios.get('https://api.thesports.com/v1/football/match/diary', {
            auth: {
                username: username,
                password: password
            },
            params: {
                date: hoje          // ← Parâmetro obrigatório
            }
        });

        console.log('✅ Sucesso! Status:', response.status);

        const data = response.data;
        console.log('📊 Total de resultados:', data.results || 0);

        if (data.results && data.results.length > 0) {
            console.log(`\n✅ Encontradas ${data.results.length} partidas!`);
            
            // Mostra as primeiras 3 partidas de forma legível
            data.results.slice(0, 3).forEach((match, index) => {
                console.log(`\n--- Partida ${index + 1} ---`);
                console.log(`ID: ${match.match_id || match.id}`);
                console.log(`Competição: ${match.competition_name || 'N/A'}`);
                console.log(`Casa: ${match.home_team_name || match.home?.name || 'N/A'}`);
                console.log(`Fora: ${match.away_team_name || match.away?.name || 'N/A'}`);
                console.log(`Status: ${match.status || 'N/A'}`);
                console.log(`Placar: ${match.home_score || 0} x ${match.away_score || 0}`);
            });

            console.log('\n💡 Dica: Use "results_extra" para pegar nomes completos de times e competições.');
        } else {
            console.log('⚠️ Nenhuma partida encontrada para hoje. Tente outra data.');
        }

    } catch (error) {
        console.error('❌ Erro na requisição:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Resposta:', error.response.data);
        } else {
            console.error(error.message);
        }
    }
}

testarAPI();
import http from 'k6/http';
import { sleep, check } from 'k6';
import { pegarBaseUrl } from '../../utils/variaveis.js';
const postRegistrar = JSON.parse(open('../rest/fixture/requisicoes/registrar/postRegistrar.json'));

const BASE_URL = pegarBaseUrl();

export const options = {

    stages: [
        { duration: '5s', target: 10 },
        { duration: '20s', target: 10 },
        { duration: '10s', target: 0 },
    ],
    thresholds: {
        http_req_duration: ['p(90)<3000', 'max<5000'], // 90% das requisições devem ser respondidas em menos de 3 segundos
        http_req_failed: ['rate<0.01'] // Menos de 1% das requisições devem falhar
    }
};

// Função para gerar dados aleatórios
function gerarUsuarioAleatorio() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);

    return {
        username: `user_${timestamp}_${random}`,
        password: `senha_${random}`,
        favorecidos: [`fav_${timestamp}_${random}`]
    };
}

export default function () {
    const url = BASE_URL + '/users/register';

    // Gerar dados únicos para cada execução
    const usuarioAleatorio = gerarUsuarioAleatorio();
    const payload = JSON.stringify(usuarioAleatorio);

    console.log('Criando usuário:', usuarioAleatorio.username);


    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const res = http.post(url, payload, params);

    check(res, {
        'Validar que o Status é 201 para novo usuário': (r) => r.status === 201,
        'Validar que a resposta não está vazia': (r) => r.body.length > 0
    });

    sleep(1);
}
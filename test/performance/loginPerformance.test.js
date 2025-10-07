import http from 'k6/http';
import { sleep, check } from 'k6';
import { pegarBaseUrl } from '../../utils/variaveis.js';
const postLogin = JSON.parse(open('../rest/fixture/requisicoes/login/postLogin.json'));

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

export default function () {
    const url = BASE_URL + '/users/login';

    const payload = JSON.stringify(postLogin);

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    const res = http.post(url, payload, params);

    check(res, {
        'Validar que o Status é 200': (r) => r.status === 200,
        'Validar que a resposta não está vazia': (r) => r.body.length > 0,
        'Validar que o Token é string': (r) => typeof (r.json().token) == 'string'
    });

    sleep(1);
}
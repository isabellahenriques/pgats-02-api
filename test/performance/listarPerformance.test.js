import http from 'k6/http';
import { sleep, check } from 'k6';
import { pegarBaseUrl } from '../../utils/variaveis.js';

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
    const res = http.get(BASE_URL + '/users');

    check(res, {
        'Validar que o status code é 200': (r) => r.status === 200,
        'Validar que é uma lista': (r) => Array.isArray(JSON.parse(r.body)),
        'Validar que a lista não está vazia': (r) => JSON.parse(r.body).length > 0,
    });

    sleep(1);
}
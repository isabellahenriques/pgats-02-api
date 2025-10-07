import http from 'k6/http';
import { sleep, check } from 'k6';
import { obterToken } from '../../helpers/autenticacao.js';
import { pegarBaseUrl } from '../../utils/variaveis.js';

export const options = {
    stages: [
      { duration: '5s', target: 10 },
      { duration: '20s', target: 10 },
      { duration: '5s', target: 0 }
    ],
    thresholds: {
      http_req_duration: ['p(90)<3000', 'max<5000'],
      http_req_failed: ['rate<0.01']
    }
  };

export default function () {
    const token = obterToken()

    const url = pegarBaseUrl() + '/transfers';  
    const params = {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        },
    };

    let res = http.get(url, params)

    check(res, {
        "status is 200": (res) => res.status === 200
    });

    sleep(1);
}
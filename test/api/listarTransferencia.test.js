const request = require('supertest');
const { expect } = require('chai');
const app = require('../../app');
describe('Transferir', () => {
    let token;
    describe('GET /transfers', () => {

        beforeEach(async () => {
            // Logar
            const respostaLogin = await request(app)
                .post('/users/login')
                .send({
                    "username": "julio",
                    "password": "123456"
                });
            token = respostaLogin.body.token;

            // Realiza uma transferência para que haja algo a listar
            const resposta = await request(app)
                .post('/transfers')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    from: "julio",
                    to: "priscila",
                    value: 100
                })
        });
        it('Deve retornar status code 200 e a lista de transferência realizada', async function () {
            const resposta = await request(app)
                .get('/transfers')
                .set('Authorization', `Bearer ${token}`)
            //console.log(resposta.body);
            expect(resposta.status).to.equal(200);
        })
    });
});


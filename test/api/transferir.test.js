const request = require('supertest');
const { expect } = require('chai');
const app = require('../../app');
describe('Transferir', () => {
    let token;
    describe('POST /users/register', () => {

        beforeEach(async () => {
            // Logar
            const respostaLogin = await request(app)
                .post('/users/login')
                .send({
                    "username": "julio",
                    "password": "123456"
                });
            token = respostaLogin.body.token;
        });
        it('Deve retornar status code 201 ao realizar uma transferência com sucesso', async function () {
            const resposta = await request(app)
                .post('/transfers')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    from: "julio",
                    to: "priscila",
                    value: 100
                })
            expect(resposta.status).to.equal(201);
        })
    });
});


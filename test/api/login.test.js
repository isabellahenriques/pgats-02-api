const request = require('supertest');
const { expect } = require('chai');
const app = require('../../app');
describe('Login', () => {
    describe('POST /users/login', () => {
        it('Deve retornar status code 200 ao logar com usuário e senha correto', async function () {
            const resposta = await request(app)
                .post('/users/login')
                .send({
                    "username": "julio",
                    "password": "123456"
                });

            expect(resposta.status).to.equal(200);
        })
        it('Deve retornar o token ao realizar login com sucesso', async function () {
            const resposta = await request(app)
                .post('/users/login')
                .send({
                    "username": "julio",
                    "password": "123456"
                });

            expect(resposta.body).to.have.property('token');
        })
        it('Deve retornar status code 400 ao logar com usuário errado', async function () {
            const resposta = await request(app)
                .post('/users/login')
                .send({
                    "username": "user nao existe",
                    "password": "senha123"
                });

            expect(resposta.status).to.equal(400);
        })
    });
});
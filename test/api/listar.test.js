const request = require('supertest');
const { expect } = require('chai');
const app = require('../../app');
describe('Listar', () => {
    describe('GET /users', () => {
        it('Deve retornar status code 200 ao listar os usuários', async function () {
            const resposta = await request(app)
                .get('/users')
            expect(resposta.status).to.equal(200);
        })
        it('Deve retornar uma lista de usuários', async function () {
            const resposta = await request(app)
                .get('/users')
            expect(resposta.status).to.equal(200);
            expect(resposta.body).to.be.an('array');
        })
    });
});
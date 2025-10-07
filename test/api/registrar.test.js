const request = require('supertest');
const { expect } = require('chai');
const app = require('../../app');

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
describe('Registrar', () => {
    describe('POST /users/register', () => {
        it('Deve retornar status code 201 ao criar usuário com sucesso', async function () {
            // Gerar dados únicos para cada execução
            const usuarioAleatorio = gerarUsuarioAleatorio();

            const resposta = await request(app)
                .post('/users/register')
                .send(usuarioAleatorio);
            expect(resposta.status).to.equal(201);
        })

        it('Deve retornar status code 400 ao criar usuário já cadastrado no sistema', async function () {
            const resposta = await request(app)
                .post('/users/register')
                .send({
                    "username": "julio",
                    "password": "senha123",
                    "favorecidos": ["priscila"]
                });
            expect(resposta.status).to.equal(400);
        })
    });
});
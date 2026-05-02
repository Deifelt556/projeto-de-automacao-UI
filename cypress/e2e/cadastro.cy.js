/// <reference types="cypress"/>
import { faker } from '@faker-js/faker';

describe('Funcionalidade: Confirmar retirada', () => {

    beforeEach(() => {
        cy.visit('register.html')
    });

    it('Deve aparecer senhas não coincidem', () => {
        let email = faker.internet.email()
        let nome = faker.person.fullName()
        cy.get('#name').type(nome)
        cy.get('#email').type(email)
        cy.get('#phone').type('5111111111')
        cy.get('#password').type('Teste@123')
        cy.get('#confirm-password').type('Teste123')
        cy.get('#terms-agreement').check()
        cy.get('#register-btn').click()
        //Resultado esperado
        cy.get(':nth-child(5) > .invalid-feedback').should('contain', 'Senhas não coincidem')
        
    });

});
/// <reference types="cypress"/>
import { faker } from '@faker-js/faker';

describe('Funcionalidade: Confirmar retirada', () => {

    beforeEach(() => {
        cy.visit('index.html')
    });

    it('Deve logar como admin', () => {
        cy.visit('index.html')
        cy.get('#account-link > span').click()
        cy.get('.mt-3 > .btn').click()
        cy.get('#login-btn').click()
        cy.get('.modal-footer > .btn').click()
        cy.get('.btn-outline-info').click()
        cy.get('.btn-success').click()
        cy.get('#alert-container').should('contain', 'Sistema conectado - Dados em tempo real')
        cy.get('#confirmButton').click()
        //Resultado esperado
        cy.get(':nth-child(1) > :nth-child(3) > .status-badge').should('contain', 'Livro Retirado')

    });

});
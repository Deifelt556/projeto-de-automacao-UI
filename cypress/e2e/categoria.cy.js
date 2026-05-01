/// <reference types="cypress"/>
import { faker } from '@faker-js/faker';

describe('Funcionalidade: Explorar categoria', () => {

  beforeEach(() => {
    cy.visit('index.html')
  });

  it('Deve adcionar varios livros na mesma cesta', () => {
    cy.visit('index.html')
    cy.get('.hero-btn-primary').click()
    cy.get('#category-filter').select("Ficção")
    cy.contains('O Apanhador no Campo de Centeio').click()
    cy.get('#add-to-cart-btn').click()
    cy.get('#alert-container').should('contain', 'Livro adicionado à cesta com sucesso!')
    cy.get('.breadcrumb > :nth-child(2) > a').click()

    cy.get(':nth-child(2) > .page-link').click()
    cy.contains('Morro dos Ventos Uivantes').click()
    cy.get('#add-to-cart-btn').click()
    cy.get('#alert-container').should('contain', 'Livro adicionado à cesta com sucesso!')
    cy.get('.breadcrumb > :nth-child(2) > a').click()

    cy.get(':nth-child(2) > .page-link').click()
    cy.contains('O Hobbit').click()
    cy.get('#add-to-cart-btn').click()
    cy.get('#alert-container').should('contain', 'Livro adicionado à cesta com sucesso!')
    cy.get(':nth-child(2) > .nav-link').click()

  });

});

describe('Funcionalidade: Confirmar retirada', () => {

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
    cy.get(':nth-child(1) > :nth-child(3) > .status-badge').should('contain', 'Livro Retirado')

  });

});

describe('Funcionalidade: Cadastro no Hub de Leitura', () => {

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
    cy.get(':nth-child(5) > .invalid-feedback').should('contain', 'Senhas não coincidem')
    cy.get('#terms-agreement').check()
    cy.get('#register-btn').click()

  });

});
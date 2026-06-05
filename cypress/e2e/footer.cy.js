/// <reference types="cypress" />

describe('Visualización del footer de la aplicación', () => {
    beforeEach(() => {
        cy.visit('/');
    });

    it('El footer muestra los nombres de todos los miembros del equipo', () => {
        cy.get('footer').should('exist');
        cy.get('footer').contains('Alejandro Rivero');
        cy.get('footer').contains('Alberto Bacigalupe');
        cy.get('footer').contains('Ivan Martinez');
        cy.get('footer').contains('Juan Carlos Garcia');
    });
});
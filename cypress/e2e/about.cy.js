/// <reference types="cypress" />

describe('Visualización de la página About', () => {
    beforeEach(() => {
        cy.visit('/about');
    });

    it('La página about muestra el número de equipo', () => {
        cy.contains('23').should('exist');
    });

    it('La página about muestra los nombres de todos los miembros', () => {
        cy.contains('Alejandro Rivero').should('exist');
        cy.contains('Alberto Bacigalupe').should('exist');
        cy.contains('Ivan Martinez').should('exist');
        cy.contains('Juan Carlos Garcia').should('exist');
    });

    it('La página about muestra la aportación de cada miembro', () => {
        cy.contains('Desarrollo frontend y pruebas Cypress').should('exist');
        cy.contains('Desarrollo de componentes y estilos').should('exist');
        cy.contains('Integración con la API y gestión de datos').should('exist');
        cy.contains('Configuración del proyecto y documentación').should('exist');
    });
});
/// <reference types="cypress" />

describe('Filtros del buscador de gasolineras', () => {
    beforeEach(() => {
        cy.intercept('GET', '**/EstacionesTerrestres/**').as('getFuelPrices');
        cy.visit('/lista');
        cy.wait('@getFuelPrices');
    });

    it('El usuario puede filtrar gasolineras por provincia', () => {
        cy.get('tbody tr').its('length').then(totalRows => {
            cy.get('select').first().select('CEUTA');
            cy.get('tbody tr').its('length').should('be.lessThan', totalRows);
        });
    });

    it('Al seleccionar provincia se actualizan las ciudades disponibles', () => {
        cy.get('select').first().select('CEUTA');
        cy.get('select').eq(1).find('option').should('have.length.greaterThan', 1);
    });

    it('El usuario puede filtrar por tipo de combustible', () => {
        cy.get('select').eq(2).select('Precio Gasoleo A');
        cy.get('tbody tr').should('have.length.greaterThan', 0);
    });
});
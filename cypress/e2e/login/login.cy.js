describe('OrangeHRM Login', () => {
  it('logs in', () => {
    cy.visit('/');
    cy.wait(1000)
        cy.get('input[name="username"]').type(Cypress.env('username'));
        cy.get('input[name="password"]').type(Cypress.env('password'));
        cy.get('button[type="submit"]').click();

        cy.url().should('include', '/dashboard');
        cy.contains('Dashboard').should('be.visible');
  });
});


//cy.contains('Welcome').should('be.visible'); }); });
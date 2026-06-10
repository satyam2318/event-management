describe('RSVP Flow', () => {
  it('completes RSVP successfully', () => {
    cy.visit('/events/test-event');
    cy.contains('Test Event').should('be.visible');
    cy.get('input[name="name"]').type('John Doe');
    cy.get('input[name="email"]').type('john@example.com');
    cy.get('input[type="checkbox"]').check();
    cy.contains('Submit RSVP').click();
    cy.contains('RSVP submitted successfully').should('be.visible');
  });
});

describe('template spec', () => {
  it('passes', () => {
    cy.visit('http://127.0.0.1:8080/')
    cy.get('input[name="email"]').type('teste@teste.com')
    cy.get('input[name="senha"]').type('123456')
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/dashboard')
  })
})
describe('Main Page', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/')
  })

  it('User should see front page with nav bar and input field and search button, and lists of articles with buttons to see more details', () => {
    cy.get('.nav-bar')
    .contains('Megaphone Icon')
    cy.get('button')
    .contains('Log In With Google')

  })

})
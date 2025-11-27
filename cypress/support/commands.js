const { loginActions } = require("../pages/login-page/login-page-actions");

Cypress.Commands.add('getByTestId', (id) => {
    return cy.get(`[data-test=${id}]`)
})

Cypress.Commands.add('addOrRemoveItem', (addOrRemove, item) => {
    return addOrRemove === 'add' ? cy.getByTestId(`add-to-cart-${item}`) : cy.getByTestId(`remove-${item}`)
})

Cypress.Commands.add('loginUI', (username, password) => {

    loginActions.loginPage();
    loginActions.login(username, password);
 
});
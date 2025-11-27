import { loginSelectors as selectors} from "./login-page-selectors";

export const loginActions = {
    loginPage: () => cy.visit('/'),
    login: (username, password) => {
        cy.getByTestId(selectors.userName).type(username);
        cy.getByTestId(selectors.password).type(password); 
        cy.getByTestId(selectors.loginBtn).click();
    },

    getErrorText: () => cy.getByTestId(selectors.errorCard)
};



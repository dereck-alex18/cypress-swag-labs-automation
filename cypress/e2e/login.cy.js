import { loginActions } from "../pages/login-page/login-page-actions";
import { productsActions } from "../pages/products-page/products-page-actions";

describe('This is a Login Test with different users', () => {
    beforeEach(() => {
        loginActions.loginPage();
    });

    it('Login standard user', () => {
        loginActions.login('standard_user', 'secret_sauce');
        productsActions.getLogo().invoke('text').should('eq', 'Swag Labs');
    });

    it('Login locked out user', () => {
        loginActions.login('locked_out_user', 'secret_sauce');
        loginActions.getErrorText().invoke('text').should('eq', 'Epic sadface: Sorry, this user has been locked out.');
    });

    it('Login invalid user', () => {
        loginActions.login('invalid_user', 'invalid_pass');
        loginActions.getErrorText().invoke('text').should('eq', 'Epic sadface: Username and password do not match any user in this service');
    });
});
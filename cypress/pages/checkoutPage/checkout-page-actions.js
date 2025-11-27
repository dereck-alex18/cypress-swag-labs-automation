import { checkoutPageSelectors } from "./checkout-page-selectors";

export const checkoutPageActions = {
    getCartItemCard: () => cy.getByTestId(checkoutPageSelectors.cartItemCard),
    clickOnCheckoutButton: () => cy.getByTestId(checkoutPageSelectors.checkoutButton).click(),
    clickOnContinueShoppingButton: () => cy.getByTestId(checkoutPageSelectors.continueShoppingButton).click(),
    fillOutCheckoutForm: (firstName, lastName, postalCode) => {
        cy.getByTestId(checkoutPageSelectors.firstNameField).type(firstName);
        cy.getByTestId(checkoutPageSelectors.lastNameField).type(lastName);
        cy.getByTestId(checkoutPageSelectors.postalCodeField).type(postalCode);
        cy.getByTestId(checkoutPageSelectors.continueButton).click();
    },
    clickOnFinishButton: () => cy.getByTestId(checkoutPageSelectors.finishButton).click(),
    clickOnCancelButton: () => cy.getByTestId(checkoutPageSelectors.cancelButton).click(),
    getSuccessfullCheckoutText: () => cy.getByTestId(checkoutPageSelectors.completeHeader),
}
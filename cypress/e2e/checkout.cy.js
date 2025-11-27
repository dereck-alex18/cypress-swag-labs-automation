import { productsActions } from "../pages/products-page/products-page-actions";
import { checkoutPageActions } from "../pages/checkoutPage/checkout-page-actions";


describe("Suite to test checkout flow", () => {
    beforeEach(() => {
        cy.loginUI("standard_user", "secret_sauce");    
    })

    it("Makes the checkout flow with multiple items", () => {
        productsActions.addItemToCart(["sauce-labs-backpack", "sauce-labs-bolt-t-shirt"]);
        productsActions.clickOnCartLink();
        
        checkoutPageActions.clickOnCheckoutButton();
        checkoutPageActions.fillOutCheckoutForm("John", "Doe", "12345");
        checkoutPageActions.clickOnFinishButton();
        checkoutPageActions.getSuccessfullCheckoutText().invoke('text').should('eq', 'Thank you for your order!');
    })

    it("Adds an item to the cart and remove it in the checkout flow and continue shopping", () => {
        productsActions.addItemToCart(["sauce-labs-backpack"]);
        productsActions.clickOnCartLink();
        productsActions.removeItemFromCart(["sauce-labs-backpack"]);

        checkoutPageActions.getCartItemCard().should('not.exist');
        checkoutPageActions.clickOnContinueShoppingButton();

        productsActions.addItemToCart(["sauce-labs-backpack"]);
        productsActions.clickOnCartLink();

        checkoutPageActions.getCartItemCard().should('be.visible');
        checkoutPageActions.clickOnCheckoutButton();
        checkoutPageActions.fillOutCheckoutForm("John", "Doe", "12345");
        checkoutPageActions.clickOnFinishButton();
        checkoutPageActions.getSuccessfullCheckoutText().invoke('text').should('eq', 'Thank you for your order!');
    })

    it.only("Cancel the checkout in the checkout overview page", () => {
        productsActions.addItemToCart(["sauce-labs-backpack"]);
        productsActions.clickOnCartLink();
        
        checkoutPageActions.clickOnCheckoutButton();
        checkoutPageActions.fillOutCheckoutForm("John", "Doe", "12345");
        checkoutPageActions.clickOnCancelButton();
        
        checkoutPageActions.getSuccessfullCheckoutText().should('not.exist');
        productsActions.getInventoryContainer().should('be.visible');
    })
})
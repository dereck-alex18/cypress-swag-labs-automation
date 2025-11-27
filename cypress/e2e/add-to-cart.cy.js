import { productsActions } from "../pages/products-page/products-page-actions"


describe('Suite to test add and remove items from cart', () => {
    beforeEach(() => {
        cy.loginUI('standard_user', 'secret_sauce');
    })

    it('Add an item to the cart', () => {
        productsActions.addItemToCart(['sauce-labs-backpack']);
        productsActions.shoppingCartGetValue().invoke('text').should('eq', '1')
    })

    it('Add multiple items to the cart', () => {
        productsActions.addItemToCart(['sauce-labs-backpack', 'sauce-labs-bolt-t-shirt'])
        productsActions.shoppingCartGetValue().invoke('text').should('eq', '2')
    })

    it('Add and remove one item from the cart', () => {
        productsActions.addItemToCart(['sauce-labs-backpack', 'sauce-labs-bolt-t-shirt']);
        productsActions.removeItemFromCart(['sauce-labs-backpack', 'sauce-labs-bolt-t-shirt'])
        productsActions.shoppingCartGetValue().should('not.exist')
    })
})
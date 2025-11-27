import { productsPageSelectors as selectors} from "./products-page-selectors"

export const productsActions = {
    goToProductsPage: () => cy.visit('/inventory.html'),
    getLogo: () => cy.get(selectors.logo),
    getInventoryContainer: () => cy.getByTestId(selectors.inventoryContainer),
    addItemToCart: (items) => {
        for(let item of items) {
            cy.getByTestId(`add-to-cart-${item}`).click();
        }
    },
    removeItemFromCart: (items) => {
        for(let item of items) {
            cy.getByTestId(`remove-${item}`).click();
        }
    },
    clickOnCartLink: () => cy.getByTestId(selectors.shoppingCartLink).click(),
    shoppingCartGetValue: () => cy.get(selectors.shoppingCart)
}


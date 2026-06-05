describe('Carrito - Sauce Demo', () => {

  beforeEach(()=>{
    cy.login('standard_user','secret_sauce') 
  })

  it('Agregar productos al carrito y verificar', () => {
    //agregar productos al carrito
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('.shopping_cart_badge').should('have.text','1')

    //verificar que el botón cambió a "Remove"
    cy.get('[data-test="remove-sauce-labs-backpack"]').should('be.visible')

    //verificar productos en el carrito
    cy.get('.shopping_cart_link').click()
    cy.url().should('include','/cart.html')
    cy.get('.cart_item').should('have.length',1)
    cy.get('.inventory_item_name').eq(0).should('have.text','Sauce Labs Backpack')
  })

  it('Agregar tres productos al carrito y verificar el badge del carrito', () => {
    //agregar productos al carrito
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-onesie"]').click()

    //verificar que los botones cambiaron a "Remove"
    cy.get('[data-test="remove-sauce-labs-backpack"]').should('be.visible')
    cy.get('[data-test="remove-sauce-labs-bike-light"]').should('be.visible')
    cy.get('[data-test="remove-sauce-labs-onesie"]').should('be.visible')

    //verificar badge del carrito
    cy.get('.shopping_cart_badge').should('have.text','3')
  })

  it('Agregar dos productos y eliminar uno del carrito', () => {
    //agregar productos al carrito
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

    //verificar badge del carrito
    cy.get('.shopping_cart_badge').should('have.text','2')

    //ir al carrito y eliminar un producto
    cy.get('.shopping_cart_link').click()
    cy.url().should('include','/cart.html')
    cy.get('[data-test="remove-sauce-labs-backpack"]').click()

    //verificar que el producto se eliminó y el badge se actualizó
    cy.get('.cart_item').should('have.length',1)
    cy.get('.inventory_item_name').should('have.text','Sauce Labs Bike Light')
    cy.get('.shopping_cart_badge').should('have.text','1')
  })

})
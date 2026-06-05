describe('Checkout - Sauce Demo', () => {

    it('agregar un producto al carrito y realizar checkout', () => {
        cy.login('standard_user','secret_sauce')
        cy.agregarAlCarrito()

        //completar formulario de información del cliente
        cy.get('[data-test="firstName"]').type('Juan')
        cy.get('[data-test="lastName"]').type('Pérez')
        cy.get('[data-test="postalCode"]').type('5000')
        cy.get('[data-test="continue"]').click()
        cy.get('[data-test="finish"]').click()

        //verificar mensaje de orden completada
        cy.url().should('include','/checkout-complete.html')
        cy.get('.complete-header').should('have.text','Thank you for your order!')
    })
    
    it('intentar realizar checkout con campos vacíos', () => {
        cy.login('standard_user','secret_sauce')
        cy.agregarAlCarrito()
        
        //dejar campos vacíos y hacer click en continue
        cy.get('[data-test="continue"]').click()

        //verificar mensaje de error
        cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain','Error: First Name is required')
    })

    it('intentar realizar checkout con problem user', () => {
        cy.login('problem_user','secret_sauce')
        cy.agregarAlCarrito()

        //completar formulario de información del cliente
        cy.get('[data-test="firstName"]').type('Ana')

        //intentar completar el campo de last name y verificar que no se pueda escribir
        cy.get('[data-test="lastName"]').type('García').should('have.value','')

        //esto funciona pero no debería (creo)
        // cy.get('[data-test="postalCode"]').type('6000')
        // cy.get('[data-test="continue"]').click()
        // cy.get('[data-test="finish"]').click()
    })

})
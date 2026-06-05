# 🧪 Cypress E2E Testing - SauceDemo

Proyecto de automatización de pruebas End-to-End (E2E) utilizando **Cypress** sobre la aplicación SauceDemo.

---

## 🚀 Objetivo

Automatizar y validar los principales flujos de la aplicación:

* Login de usuarios
* Navegación por inventario
* Agregado de productos al carrito
* Proceso de checkout
* Validación de errores y comportamientos especiales

---

## 🛠️ Tecnologías

* Cypress
* JavaScript
* Node.js

---

## 📂 Estructura del proyecto

```bash
cypress/
 ├── e2e/
 │    ├── login.cy.js
 │    ├── inventario.cy.js
 │    ├── carrito.cy.js
 │    ├── checkout.cy.js
 │
 ├── fixtures/
 │    └── example.json
 │
 ├── support/
 │    ├── commands.js
 │    └── e2e.js
 │
cypress.config.js
package.json
```

---

## 🔐 Usuarios de prueba

* `standard_user` → flujo normal
* `problem_user` → comportamiento defectuoso
* `locked_out_user` → acceso bloqueado

---

## ✅ Casos de prueba

### 🔐 Autenticación (Login)

* Autenticación exitosa con credenciales válidas de usuario estándar
* Intento de autenticación con contraseña inválida
* Intento de autenticación con campos obligatorios vacíos
* Autenticación con usuario bloqueado (`locked_out_user`)
* Cierre de sesión desde el menú hamburguesa

---

### 📦 Inventario

* Validación de la cantidad total de productos en el inventario
* Verificación de la correcta visualización de imágenes con `problem_user`
* Validación de la funcionalidad de ordenamiento por precio (menor a mayor)
* Verificación de consistencia en el ordenamiento de productos por precio ascendente

---

### 🛒 Carrito

* Agregado de un producto al carrito
* Agregado de múltiples productos y validación del contador del carrito
* Eliminación de un producto desde la página del carrito

---

### 💳 Checkout

* Finalización del proceso de checkout con datos válidos
* Validación del checkout con campos obligatorios incompletos
* Validación del campo "Last Name" durante el checkout con `problem_user`


---

## ⚙️ Instalación

Clonar el repositorio:

```bash
git clone https://github.com/tu-usuario/cypress-saucedemo-e2e.git
```

Instalar dependencias:

```bash
npm install
```

---

## ▶️ Ejecución

Modo interactivo:

```bash
npx cypress open
```

Modo headless:

```bash
npx cypress run
```

---

## 💡 Buenas prácticas implementadas

* Uso de selectores `data-test`
* Tests independientes
* Reutilización de lógica con custom commands
* Validaciones claras con assertions

---

## 📈 Mejoras futuras

* Implementar `cy.session()` para optimizar login
* Uso de fixtures para datos dinámicos
* Integración con CI/CD
* Reportes de ejecución (Allure / Mochawesome)

---

## 👨‍💻 Autor

Proyecto realizado como práctica de automatización QA con Cypress.
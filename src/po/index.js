const LoginPage = require("./pages/login.page");
const loginPage = new LoginPage();

const InventoryPage = require("./pages/inventory.page");
const inventoryPage = new InventoryPage();

const CartPage = require("./pages/cart.page");
const cartPage = new CartPage();

const CheckoutPage = require("./pages/checkout-one.page");
const checkoutPage = new CheckoutPage();

module.exports = {
  loginPage,
  inventoryPage,
  cartPage,
  checkoutPage,
};

const HeaderComponent = require("../components/header.component");
const InventoryItems = require("../components/inventory.component");
const SideMenuComponent = require("../components/sidemenu.component");
const BasePage = require("./base.page");

class InventoryPage extends BasePage {
  constructor() {
    super("/inventory.html");
    this.header = new HeaderComponent();
    this.sideMenu = new SideMenuComponent();
    this.inventoryItems = new InventoryItems();
  }
}

module.exports = InventoryPage;

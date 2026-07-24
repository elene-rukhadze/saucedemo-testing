const BaseComponent = require("./base.component");

class InventoryItems extends BaseComponent {
  constructor() {
    super("#inventory_container");
  }

  async addToCart(name) {
    const items = await this.root.$$(".inventory_item");

    for (const item of items) {
      const productName = await item.$(".inventory_item_name").getText();

      if (productName === name) {
        await item.$(".btn_inventory").click();
        return;
      }
    }

    throw new Error(`product ${name} was not found`);
  }
}

module.exports = InventoryItems;

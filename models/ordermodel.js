/*
  Model defines the structure of an order.
  Every order follows this format.
*/

class Order {
  constructor(id, items) {
    this.id = id;        // unique order id
    this.items = items;  // food items
    this.status = "Pending";
  }
}

module.exports = Order;

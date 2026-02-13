const path = require("path");
const { v4: uuidv4 } = require("uuid");
const Order = require("../models/ordermodel");
const emitter = require("../config/events");
const { readData, writeData } = require("../utils/fileHandler");

const ordersPath = path.join(__dirname, "..", "data", "orders.json");

function validateItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return "items must be a non-empty array";
  }

  const allStrings = items.every(
    (item) => typeof item === "string" && item.trim().length > 0
  );

  if (!allStrings) {
    return "items must contain only non-empty strings";
  }

  return null;
}

exports.getAllOrders = (req, res) => {
  try {
    const orders = readData(ordersPath);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: "Failed to load orders" });
  }
};

exports.getOrderById = (req, res) => {
  try {
    const orders = readData(ordersPath);
    const order = orders.find((item) => item.id === req.params.id);

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: "Failed to load order" });
  }
};

exports.createOrder = (req, res) => {
  try {
    const validationError = validateItems(req.body.items);
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const orders = readData(ordersPath);
    const newOrder = new Order(uuidv4(), req.body.items.map((item) => item.trim()));
    orders.push(newOrder);
    writeData(ordersPath, orders);
    emitter.emit("orderCreated", newOrder);
    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ error: "Failed to create order" });
  }
};

exports.updateOrder = (req, res) => {
  try {
    const orders = readData(ordersPath);
    const index = orders.findIndex((item) => item.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ error: "Order not found" });
    }

    const updates = {};

    if (req.body.items !== undefined) {
      const validationError = validateItems(req.body.items);
      if (validationError) {
        return res.status(400).json({ error: validationError });
      }
      updates.items = req.body.items.map((item) => item.trim());
    }

    if (req.body.status !== undefined) {
      if (typeof req.body.status !== "string" || req.body.status.trim().length === 0) {
        return res.status(400).json({ error: "status must be a non-empty string" });
      }
      updates.status = req.body.status.trim();
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "No valid fields to update" });
    }

    orders[index] = { ...orders[index], ...updates };
    writeData(ordersPath, orders);
    res.json(orders[index]);
  } catch (error) {
    res.status(500).json({ error: "Failed to update order" });
  }
};

exports.deleteOrder = (req, res) => {
  try {
    const orders = readData(ordersPath);
    const index = orders.findIndex((item) => item.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ error: "Order not found" });
    }

    const [deletedOrder] = orders.splice(index, 1);
    writeData(ordersPath, orders);
    res.json({ message: "Order deleted", order: deletedOrder });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete order" });
  }
};

/*
  This file communicates with the backend REST API.
  It sends requests and updates the webpage.
*/

async function createOrder() {
  const food = document.getElementById("food").value;
  const message = document.getElementById("message");

  if (!food.trim()) {
    message.textContent = "Please enter a food item.";
    return;
  }

  try {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: [food] })
    });

    if (!res.ok) {
      const data = await res.json();
      message.textContent = data.error || "Failed to create order.";
      return;
    }

    document.getElementById("food").value = "";
    message.textContent = "Order created.";
    loadOrders();
  } catch (error) {
    message.textContent = "Network error. Please try again.";
  }
}

async function loadOrders() {
  const list = document.getElementById("orders");
  const message = document.getElementById("message");
  list.innerHTML = "";

  try {
    const res = await fetch("/api/orders");
    if (!res.ok) {
      message.textContent = "Failed to load orders.";
      return;
    }

    const orders = await res.json();
    orders.forEach((order) => {
      const li = document.createElement("li");
      li.textContent = `${order.items.join(", ")} [${order.status}]`;
      list.appendChild(li);
    });
  } catch (error) {
    message.textContent = "Network error. Could not load orders.";
  }
}

loadOrders();

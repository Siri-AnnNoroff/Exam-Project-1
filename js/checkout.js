"use strict";

import { getCart, setCart, addToCart } from "./cart-logic.js";

const API = "https://v2.api.noroff.dev";
const currencySymbol = "$";
const cartSection = document.getElementById("cart-section");

if (getCart().length === 0) window.location.replace("../cart/index.html");

function listTop() {
  const productTop = document.createElement("span");
  productTop.textContent = "Product";

  const quantityTop = document.createElement("span");
  quantityTop.textContent = "Quantity";

  const totalTop = document.createElement("span");
  totalTop.textContent = "Total";
  const header = document.createElement("div");
  header.classList.add("cart-header");
  header.append(productTop, quantityTop, totalTop);
  cartSection.appendChild(header);
}

function productsInCart() {
  getCart().forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("cart-row");

    const link = document.createElement("a");
    link.href = `../product/index.html?id=${product.id}`;

    const image = document.createElement("img");
    image.src = product.image.url;
    image.alt = product.image.alt || product.title;

    const title = document.createElement("h2");
    title.textContent = product.title;
    link.append(image, title);

    const quantitySection = document.createElement("div");
    quantitySection.classList.add("quantity-section");

    const quantityText = document.createElement("span");
    quantityText.textContent = product.quantity;

    quantitySection.append(quantityText);
    const itemPrice = product.discountedPrice || product.price;
    const rowTotal = document.createElement("p");
    rowTotal.textContent =
      currencySymbol + (itemPrice * product.quantity).toFixed(2);
    rowTotal.classList.add("row-total");
    if (product.discountedPrice < product.price)
      rowTotal.classList.add("onSale");

    card.append(link, quantitySection, rowTotal);
    cartSection.appendChild(card);
  });
}

const totalSection = document.getElementById("total-section");

function calculateTotal() {
  let totalCost = 0;
  getCart().forEach((product) => {
    const itemPrice =
      product.discountedPrice < product.price
        ? product.discountedPrice
        : product.price;
    totalCost += itemPrice * product.quantity;
  });
  return totalCost;
}

function validate({ name, address, zip, city, country }) {
  const errors = [];

  if (!/^[\p{L} .'-]+$/u.test(name)) {
    errors.push(
      "Name can only contain letters, spaces, periods, hyphens, and apostrophes.",
    );
  }

  if (!/^[\p{L}\p{N} .,'-]+$/u.test(address)) {
    errors.push(
      "Address can only contain letters, numbers, spaces, periods, commas, hyphens and apostrophes.",
    );
  }

  if (!/^[\p{L}\p{N} -]+$/u.test(zip)) {
    errors.push(
      "Zip code can only contain letters, spaces, numbers, and hyphens.",
    );
  }

  if (!/^[\p{L} .'-]+$/u.test(city)) {
    errors.push(
      "City can only contain letters, spaces, periods, hyphens, and apostrophes.",
    );
  }

  if (!/^[\p{L} -]+$/u.test(country)) {
    errors.push("Country can only contain letters, spaces, and hyphens.");
  }

  return errors;
}

function displayTotal() {
  const totalSum = document.createElement("p");
  const shipping = document.createElement("p");
  shipping.textContent = "Shipping: Free";
  totalSum.textContent =
    "Subtotal: " + currencySymbol + calculateTotal().toFixed(2);
  totalSum.classList.add("total-sum");
  totalSection.appendChild(shipping);
  totalSection.appendChild(totalSum);
}

const message = document.querySelector("#form-message");

function showMessage(text, type = "error") {
  message.textContent = text;
  message.style.color = type === "error" ? "crimson" : "green";
}

const form = document.querySelector(".checkout-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  showMessage("");

  const formInput = new FormData(form);
  const input = {
    name: formInput.get("firstname"),
    address: formInput.get("address"),
    zip: formInput.get("zip"),
    city: formInput.get("city"),
    country: formInput.get("country"),
  };

  const errors = validate(input);
  if (errors.length) {
    showMessage(errors.join(" "));
    return;
  }
  setCart([]);
  window.location.href = "../success/index.html";
});

function displayCart() {
  listTop();
  productsInCart();
  displayTotal();
}
displayCart();

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getDatabase, ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCznOLzwbWs6apum32Vl8mpDHDzCQiKtGg",
  authDomain: "podrabotka-6ea0c.firebaseapp.com",
  databaseURL: "https://podrabotka-6ea0c-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "podrabotka-6ea0c",
  storageBucket: "podrabotka-6ea0c.firebasestorage.app",
  messagingSenderId: "813320483497",
  appId: "1:813320483497:web:6b8d8c6fd0acace9bd6fb8"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const ordersRef = ref(db, "orders");

const form = document.getElementById("order-form");
const title = document.getElementById("order-title");
const price = document.getElementById("order-price");
const desc = document.getElementById("order-desc");
const tg = document.getElementById("order-telegram");
const orderList = document.getElementById("orders-ul");

// Добавление заказа
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const order = {
    title: title.value.trim(),
    price: price.value.trim(),
    desc: desc.value.trim(),
    tg: tg.value.trim()
  };
  if (order.title && order.price && order.desc && order.tg) {
    push(ordersRef, order);
    form.reset();
    title.focus();
  }
});

// Отображение заказов
onValue(ordersRef, (snapshot) => {
  orderList.innerHTML = "";
  snapshot.forEach((child, index) => {
    const order = child.val();
    const id = child.key;

    const li = document.createElement("li");
    li.innerHTML = `
      <div class="li-header">
        <span>${order.title}</span>
        <span>${order.price}₽</span>
      </div>
      <div class="details">
        <p>${order.desc}</p>
        <a href="https://t.me/${order.tg.replace('@','')}" target="_blank" class="contact-btn">Связаться</a>
        <button data-id="${id}" style="margin-top:8px;background:#f8d2b2;color:#5a1e0e;border:none;border-radius:8px;padding:6px 10px;cursor:pointer;">Удалить</button>
      </div>
    `;

    // Удаление
    li.querySelector("button").addEventListener("click", () => {
      remove(ref(db, `orders/${id}`));
    });

    orderList.appendChild(li);
  });
});

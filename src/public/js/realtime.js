const socket = io();

const form = document.getElementById("productForm");

form.addEventListener("submit", e => {
  e.preventDefault();

  const data = {
    title: form.title.value,
    price: form.price.value
  };

  socket.emit("newProduct", data);
});

socket.on("products", products => {

  const list = document.getElementById("productList");
  list.innerHTML = "";

  products.forEach(p => {
    const li = document.createElement("li");
    li.innerText = `${p.title} - $${p.price}`;
    list.appendChild(li);
  });

});
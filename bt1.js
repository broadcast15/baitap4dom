let products = [];
let currentId = 1;

const productTable = document.getElementById("productTable");
const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", addProduct);

function addProduct() {
  const name = document.getElementById("productName").value.trim();
  const price = document.getElementById("productPrice").value.trim();

  if (!name || !price) return alert("Vui lòng nhập đầy đủ thông tin!");

  const product = {
    id: currentId++,
    name,
    price: parseInt(price).toLocaleString("vi-VN")
  };

  products.push(product);
  renderTable();
  clearForm();
}

function renderTable() {
  productTable.innerHTML = "";

  products.forEach(product => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td class="border p-2 text-center">${product.id}</td>
      <td class="border p-2">${product.name}</td>
      <td class="border p-2 text-right">${product.price}</td>
      <td class="border p-2 text-center">
        <button class="text-white bg-yellow-500 px-3 py-1 rounded mr-2 hover:bg-yellow-600" onclick="editProduct(${product.id})">Sửa</button>
        <button class="text-white bg-red-500 px-3 py-1 rounded hover:bg-red-600" onclick="deleteProduct(${product.id})">Xóa</button>
      </td>
    `;

    productTable.appendChild(row);
  });
}

function clearForm() {
  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
}

function deleteProduct(id) {
  products = products.filter(p => p.id !== id);
  renderTable();
}

function editProduct(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const newName = prompt("Sửa tên sản phẩm:", product.name);
  const newPrice = prompt("Sửa giá sản phẩm:", product.price.replace(/\./g, "").replace(/,/g, ""));

  if (newName && newPrice) {
    product.name = newName;
    product.price = parseInt(newPrice).toLocaleString("vi-VN");
    renderTable();
  }
}

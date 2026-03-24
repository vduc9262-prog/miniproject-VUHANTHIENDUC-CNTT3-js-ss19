let products = [
  {
    id: 1,
    name: "Tai nghe Bluetooth TWS",
    price: 320000,
    image:
      "https://picsum.photos/seed/mp19-tws/1200/800",
    description: "Chống ồn nhẹ, pin 20h, kết nối ổn định.",
  },
  {
    id: 2,
    name: "Bàn phím cơ 87 phím",
    price: 790000,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1200&q=60",
    description: "Switch blue, led trắng, gõ sướng tay.",
  },
  {
    id: 3,
    name: "Chuột không dây công thái học",
    price: 450000,
    image:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1200&q=60",
    description: "Thiết kế ergonomic, sạc USB-C.",
  },
  {
    id: 4,
    name: "USB 64GB",
    price: 120000,
    image:
      "https://picsum.photos/seed/mp19-usb/1200/800",
    description: "Nhỏ gọn, tốc độ đọc/ghi ổn định.",
  },
  {
    id: 5,
    name: "Đế tản nhiệt laptop",
    price: 210000,
    image:
      "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&w=1200&q=60",
    description: "2 quạt gió, đỡ mỏi cổ tay.",
  },
  {
    id: 6,
    name: "Cáp sạc Type-C 1m",
    price: 80000,
    image:
      "https://picsum.photos/seed/mp19-cable/1200/800",
    description: "Bọc dù, hỗ trợ sạc nhanh.",
  },
];
// let listItemElement=document.getElementById("products-grid")

// const renderData = () => {
//      products = JSON.parse(localStorage.getItem("listProduct")) || products;

//     products.forEach((product) => {
//         let item_productElement = document.createElement("article");
//         item_productElement.classList.add("card");
//         item_productElement.innerHTML = `
//             <div class="card-img">
//                 <img 
//                     src="${product.image}" 
//                     alt="${product.name}"
//                     loading="lazy"
//                 />
//             </div>
//             <div class="card-body">
//                 <h3 class="card-title">${product.name}</h3>
//                 <p class="card-desc">${product.description}</p>
//                 <div class="card-footer">
//                     <div class="price">${product.price} VND</div>
//                     <button class="btn btn-primary">Thêm vào giỏ</button>
//                 </div>
//             </div>
//         `;

//         listItemElement.appendChild(item_productElement);
//     });

//     localStorage.setItem("listProduct", JSON.stringify(products));

//     handleRenderTotalProduct(products);
// };

// renderData();
let cart = [];

// Load từ localStorage
products = JSON.parse(localStorage.getItem("listProduct")) || products;
cart = JSON.parse(localStorage.getItem("cart")) || [];

// Elements chính
const productsGrid = document.getElementById("products-grid");
const cartTbody = document.getElementById("cart-tbody");
const cartEmpty = document.getElementById("cart-empty");
const tableWrap = document.querySelector(".table-wrap");
const clearCartBtn = document.getElementById("clear-cart-btn");

// Format tiền
let formatTien = (so) => {
  return so.toLocaleString("vi-VN") + " VND";
}

// Lưu giỏ hàng
let luuCart = () => {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Hiển thị tổng số sản phẩm 
let handleRenderTotalProduct = (danhSach) => {
  document.getElementById("product-count-badge").innerText = danhSach.length + " sản phẩm";
}

let renderProducts = () =>  {
  productsGrid.innerHTML = "";

  if (products.length === 0) {
    productsGrid.style.display = "none";
    document.getElementById("products-empty").style.display = "block";
    handleRenderTotalProduct(products);
    return;
  }

  productsGrid.style.display = "grid";
  document.getElementById("products-empty").style.display = "none";

  products.forEach((product) => {
    let article = document.createElement("article");
    article.classList.add("card");
    article.innerHTML = `
      <div class="card-img">
        <img 
          src="${product.image}" 
          alt="${product.name}"
          loading="lazy"
        />
      </div>
      <div class="card-body">
        <h3 class="card-title">${product.name}</h3>
        <p class="card-desc">${product.description || ""}</p>
        <div class="card-footer">
          <div class="price">${formatTien(product.price)}</div>
          <button class="btn btn-primary" onclick="themVaoGio(${product.id})">
            Thêm vào giỏ
          </button>
        </div>
      </div>
    `;
    productsGrid.appendChild(article);
  });

  handleRenderTotalProduct(products);
}

// Render giỏ hàng
let renderCart=()=> {
  cartTbody.innerHTML = "";

  tableWrap.style.display = "block";
  cartEmpty.style.display = "none";

  let tongSL = 0;
  let tongTien = 0;

  cart.forEach((item) => {
    const thanhTien = item.price * item.quantity;
    tongSL += item.quantity;
    tongTien += thanhTien;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${item.name}</td>
      <td class="right">${formatTien(item.price)}</td>
      <td class="center">
        <button onclick="tangGiam(${item.id}, -1)">-</button>
        ${item.quantity}
        <button onclick="tangGiam(${item.id}, 1)">+</button>
      </td>
      <td class="right">${formatTien(thanhTien)}</td>
      <td class="center">
        <button onclick="xoaItem(${item.id})">Xóa</button>
      </td>
    `;
    cartTbody.appendChild(tr);
  });

  document.getElementById("cart-lines-badge").innerText = cart.length + " dòng";
  document.getElementById("cart-qty-badge").innerText = tongSL + " món";
  document.getElementById("stat-lines").innerText = cart.length;
  document.getElementById("stat-qty").innerText = tongSL;
  document.getElementById("stat-total").innerText = formatTien(tongTien);
}

// Thêm vào giỏ
let themVaoGio=(id) => {
  const sp = products.find(p => p.id === id);
  if (!sp) return;

  const daCo = cart.find(item => item.id === id);

  if (daCo) {
    daCo.quantity += 1;
  } else {
    cart.push({ ...sp, quantity: 1 });
  }

  luuCart();
  renderCart();
}

// Tăng / giảm số lượng
let  tangGiam = (id, delta)=> {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.quantity += delta;

  if (item.quantity < 1) {
    if (confirm(`Xóa ${item.name} khỏi giỏ?`)) {
      cart = cart.filter(i => i.id !== id);
    } else {
      item.quantity = 1;
    }
  }

  luuCart();
  renderCart();
}

// Xóa 1 item
let  xoaItem=(id) =>{
  const item = cart.find(i => i.id === id);
  if (item && confirm(`Xóa ${item.name} thật không?`)) {
    cart = cart.filter(i => i.id !== id);
    luuCart();
    renderCart();
  }
}

// Xóa hết giỏ
let xoaHet=() =>  {
  if (confirm("Xóa hết giỏ hàng?\nChắc chắn chưa?")) {
    cart = [];
    luuCart();
    renderCart();
  }
}

// Gắn sự kiện nút xóa hết
clearCartBtn.onclick = xoaHet;

// Chạy khi load trang
renderProducts();
renderCart();

localStorage.setItem("listProduct", JSON.stringify(products));
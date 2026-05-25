const API = "http://127.0.0.1:8000"

let cart = []

async function loadProducts() {
  const res = await fetch(`${API}/products`)
  const products = await res.json()

  const container = document.getElementById("products")

  products.forEach(p => {
    const div = document.createElement("div")
    div.classList.add("card", "reveal")

    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>R$ ${p.price}</p>
      <button class="btn" onclick="addToCart(${p.id}, ${p.price})">Comprar</button>
    `

    container.appendChild(div)
  })
}

function addToCart(id, price) {
  cart.push({ product_id: id, quantity: 1 })
}

async function checkout() {
  const token = localStorage.getItem("token")

  const res = await fetch(`${API}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(cart)
  })

  const data = await res.json()

  const modal = document.createElement("div")
  modal.style.position = "fixed"
  modal.style.top = "50%"
  modal.style.left = "50%"
  modal.style.transform = "translate(-50%, -50%)"
  modal.style.background = "black"
  modal.style.padding = "40px"
  modal.style.border = "1px solid white"

  modal.innerHTML = `
    <h2>Pagamento PIX</h2>
    <img src="data:image/png;base64,${data.pix.qr_code_base64}" width="200"/>
    <p>Escaneie para pagar</p>
  `

  document.body.appendChild(modal)
}

loadProducts()

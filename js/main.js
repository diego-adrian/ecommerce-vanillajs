/* ============================================================
   main.js — Lógica de UI: search modal, cart drawer y carrito
   ============================================================ */

const CART_STORAGE_KEY = "jusux:cart";

/* ------------------------------------------------------------
   Carrito — estructura en localStorage:
   [{ id: number, cantidad: number }, ...]
   ------------------------------------------------------------ */
const carrito = {
  obtenerItems() {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  },

  guardar(items) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  },

  agregar(id) {
    const items = this.obtenerItems();
    const existente = items.find((i) => i.id === id);
    if (existente) {
      existente.cantidad += 1;
    } else {
      items.push({ id, cantidad: 1 });
    }
    this.guardar(items);
  },

  eliminar(id) {
    const items = this.obtenerItems().filter((i) => i.id !== id);
    this.guardar(items);
  },

  cantidadTotal() {
    return this.obtenerItems().reduce((acc, i) => acc + i.cantidad, 0);
  },

  precioTotal() {
    return this.obtenerItems().reduce((acc, i) => {
      const producto = buscarProductoPorId(i.id);
      return producto ? acc + producto.precio * i.cantidad : acc;
    }, 0);
  },
};

/* ------------------------------------------------------------
   Renderizado del grid de productos
   ------------------------------------------------------------ */
function renderizarBotonAgregar(producto) {
  return `
    <button type="button" class="btn-add product-card__add" data-add-id="${Number(producto.idDrink)}" aria-label="Agregar ${producto.strDrink} al carrito">+</button>
  `;
}

function renderizarTarjetaProducto(producto) {
  const estrellas = "★".repeat(producto.rating ?? 4);
  return `
    <li>
      <div class="product-card" aria-label="Ver detalle de ${producto.strDrink}">
        <img src="${producto.strDrinkThumb}" alt="" class="product-card__img" />
        <div class="product-card__body">
          <p class="product-card__label">${producto.strDrink}</p>
          <p class="product-card__price">$${producto?.precio?.toFixed(2) ?? "1000$"}</p>
          <div class="rating" aria-label="Calificación: ${producto.rating} de 5 estrellas">
            <span class="rating__stars" aria-hidden="true">${estrellas}</span>
          </div>
          <p class="product-card__volume">${producto.strMeasure1} ml</p>
        </div>
        ${renderizarBotonAgregar(producto)}
      </div>
    </li>
  `;
}

function renderizarGridProductos(data) {
  const grid = document.querySelector("[data-product-grid]");
  if (!grid) return;

  // El producto id 0 es el del hero, no va en el grid
  const productosGrid = data.filter((p) => p.id !== 0);
  grid.innerHTML = productosGrid.map(renderizarTarjetaProducto).join("");
}

/* ------------------------------------------------------------
   Renderizado del carrito (badge + drawer)
   ------------------------------------------------------------ */
function actualizarBadge() {
  const badge = document.querySelector("[data-cart-badge]");
  if (!badge) return;

  const count = carrito.cantidadTotal();
  badge.textContent = count;
  badge.hidden = count === 0;
}

function renderizarCarrito() {
  const lista = document.querySelector("[data-cart-list]");
  const vacio = document.querySelector("[data-cart-empty]");
  const totalEl = document.querySelector("[data-cart-total]");
  if (!lista || !vacio || !totalEl) return;

  const items = carrito.obtenerItems();
  console.log("Items en carrito:", items);

  if (items.length === 0) {
    lista.innerHTML = "";
    vacio.hidden = false;
    totalEl.textContent = "$0.00";
    return;
  }

  vacio.hidden = true;
  lista.innerHTML = items
    .map((item) => {
      const p = buscarProductoPorId(item.id);
      if (!p) return "";
      const subtotal = (p.precio * item.cantidad).toFixed(2);
      return `
        <li class="cart-item">
          <img src="${p.strDrinkThumb}" alt="" class="cart-item__img" />
          <div class="cart-item__body">
            <p class="cart-item__name">${p.strDrink}</p>
            <p class="cart-item__meta">${item.cantidad} × $${p?.precio?.toFixed(2) ?? 1000}</p>
          </div>
          <div class="cart-item__right">
            <p class="cart-item__subtotal">$${subtotal}</p>
            <button type="button" class="cart-item__remove" data-remove-id="${p.idDrink}" aria-label="Quitar ${p.strDrink}">×</button>
          </div>
        </li>
      `;
    })
    .join("");

  totalEl.textContent = `$${carrito.precioTotal().toFixed(2)}`;
}

/* ------------------------------------------------------------
   Render de resultados del search
   ------------------------------------------------------------ */
function renderizarResultadoBusqueda(producto) {
  return `
    <li class="search-result">
      <img src="${producto.imagen}" alt="" class="search-result__img" />
      <div class="search-result__body">
        <p class="search-result__name">${producto.nombre}</p>
        <p class="search-result__price">$${producto.precio.toFixed(2)} · ${producto.volumen_ml} ml</p>
      </div>
      <button type="button" class="btn-add" data-add-id="${producto.id}" aria-label="Agregar ${producto.nombre} al carrito">+</button>
    </li>
  `;
}

function renderizarResultadosBusqueda(query) {
  const lista = document.querySelector("[data-search-results]");
  const vacio = document.querySelector("[data-search-empty]");
  if (!lista || !vacio) return;

  const q = query.trim().toLowerCase();
  const resultados = q
    ? PRODUCTOS.filter((p) => p.nombre.toLowerCase().includes(q))
    : PRODUCTOS;

  if (resultados.length === 0) {
    lista.innerHTML = "";
    vacio.hidden = false;
    return;
  }

  vacio.hidden = true;
  lista.innerHTML = resultados.map(renderizarResultadoBusqueda).join("");
}

/* ------------------------------------------------------------
   Login — handler del submit (pendiente de lógica real)
   ------------------------------------------------------------ */
async function procesarLogin(e) {
  try {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    if (!email) {
      alert("Por favor ingresa tu correo electrónico.");
      return;
    }

    const password = document.getElementById("login-password").value;
    if (!password) {
      alert("Por favor ingresa tu contraseña.");
      return;
    }

    const remember = document.getElementsByName("remember")[0].checked;
    console.log("Remember me:", remember);
    console.log("Procesando login... (esto es un placeholder, no hace nada)");
    const credentials = { username: email, password };

    const response = await fetch("https://fakestoreapi.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    const user = await response.json();

    return "SUCCESS";
  } catch (error) {
    return "ERROR";
  }

  // TODO: implementar autenticación
}

/* ------------------------------------------------------------
   Open / close de modal y drawer
   ------------------------------------------------------------ */
function abrirOverlay(el) {
  el.hidden = false;
  void el.offsetWidth; // forzar reflow para que la transición CSS se dispare
  el.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function cerrarOverlay(el) {
  el.classList.remove("is-open");
  document.body.style.overflow = "";
  setTimeout(() => {
    el.hidden = true;
  }, 250);
}

function resetLoginForm() {
  const form = document.querySelector("[data-login-form]");
  if (form) form.reset();
}
/* ------------------------------------------------------------
   Wiring de eventos
   ------------------------------------------------------------ */
document.addEventListener("DOMContentLoaded", () => {
  const searchModal = document.querySelector("[data-search-modal]");
  const cartDrawer = document.querySelector("[data-cart-drawer]");
  const loginModal = document.querySelector("[data-login-modal]");

  // --- Abrir search ---
  document
    .querySelector("[data-open-search]")
    ?.addEventListener("click", () => {
      renderizarResultadosBusqueda("");
      abrirOverlay(searchModal);
      setTimeout(() => searchModal.querySelector("input")?.focus(), 50);
    });

  // --- Abrir login ---
  document.querySelector("[data-open-login]")?.addEventListener("click", () => {
    abrirOverlay(loginModal);
    setTimeout(() => loginModal.querySelector("input")?.focus(), 50);
  });

  // --- Submit del login ---
  document
    .querySelector("[data-login-form]")
    ?.addEventListener("submit", async (e) => {
      const resultado = await procesarLogin(e);
      if (resultado === "OK") {
        resetLoginForm();
        cerrarOverlay(loginModal);
      } else if (resultado === "ERROR") {
        // Quedamos en el modal para que el usuario pueda intentar de nuevo
        console.error("Login fallido");
        resetLoginForm();
        cerrarOverlay(loginModal);
      } else {
        console.log("Resultado del login:", resultado);
      }
    });

  // --- Filtrado en vivo del search ---
  document
    .querySelector("[data-search-input]")
    ?.addEventListener("input", (e) => {
      renderizarResultadosBusqueda(e.target.value);
    });

  // --- Abrir cart ---
  document.querySelector("[data-open-cart]")?.addEventListener("click", () => {
    renderizarCarrito();
    abrirOverlay(cartDrawer);
  });

  // --- Botones de cierre (× internos) ---
  document.querySelectorAll("[data-close-overlay]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const overlay = btn.closest(
        "[data-search-modal], [data-cart-drawer], [data-login-modal]",
      );
      if (overlay) cerrarOverlay(overlay);
    });
  });

  // --- Cerrar haciendo click en el backdrop ---
  [searchModal, cartDrawer, loginModal].forEach((overlay) => {
    overlay?.addEventListener("click", (e) => {
      if (e.target === overlay) cerrarOverlay(overlay);
    });
  });

  // --- Cerrar con Escape ---
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    [searchModal, cartDrawer, loginModal].forEach((overlay) => {
      if (overlay && !overlay.hidden) cerrarOverlay(overlay);
    });
  });

  // --- Add to cart desde el hero ---
  document
    .querySelector("[data-add-to-cart]")
    ?.addEventListener("click", (e) => {
      const id = Number(e.currentTarget.dataset.productId);
      carrito.agregar(id);
      actualizarBadge();
      renderizarCarrito();
      abrirOverlay(cartDrawer);
    });

  // --- Add to cart desde tarjetas o resultados de búsqueda (delegación) ---
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-id]");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const id = Number(btn.dataset.addId);
    carrito.agregar(id);
    actualizarBadge();
    renderizarCarrito();
  });

  // --- Quitar item del carrito (delegación) ---
  document.querySelector("[data-cart-list]")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-id]");
    if (!btn) return;
    console.log(btn.dataset.removeId, "btn.dataset.removeId");
    carrito.eliminar(Number(btn.dataset.removeId));
    actualizarBadge();
    renderizarCarrito();
  });

  actualizarBadge();
});

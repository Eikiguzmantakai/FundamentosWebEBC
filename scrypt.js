document.addEventListener("DOMContentLoaded", () => {
	const encabezado = document.querySelector("header");
	encabezado?.classList.add("dom-ready");

	const botonColor = document.getElementById("cambiarColor");
	const cajas = document.getElementsByClassName("caja");
	const primeraCaja = document.querySelector(".caja");
	if (primeraCaja) {
		primeraCaja.style.backgroundColor = "lightgreen";
	}
	botonColor?.addEventListener("click", () => {
		for (let i = 0; i < cajas.length; i++) {
			cajas[i].style.backgroundColor = "lightcoral";
		}
	});

	const botonTexto = document.getElementById("cambiarTexto");
	const titulo = document.getElementById("titulo");
	botonTexto?.addEventListener("click", () => {
		if (!titulo) return;

		titulo.textContent = "¡Texto cambiado!";
	});

	const heroTitle = document.getElementById("hero-title");
	const botonCambiarTexto = document.getElementById("change-title");
	botonCambiarTexto?.addEventListener("click", () => {
		if (!heroTitle) return;

		heroTitle.textContent = "restaurante americano";
		console.log("el texto ha sido cambiado");
	});

	const elementosPorClase = document.getElementsByClassName("menu-item");
	const parrafos = document.getElementsByTagName("p");
	const primerDiv = document.querySelector("div");
	const elementoClase = document.querySelector(".site-header");
	const elementoId = document.querySelector("#menu-search");
	const todosLosDivs = document.querySelectorAll("div");
	const todosLosElementosClase = document.querySelectorAll(".menu-item");
	const elementosPorNombre = document.getElementsByName("menu-search");

	console.log("El DOM ha sido completamente cargado", {
		elementosPorClase,
		parrafos,
		primerDiv,
		elementoClase,
		elementoId,
		todosLosDivs,
		todosLosElementosClase,
		elementosPorNombre
	});
});

(() => {
	const searchInput = document.querySelector("#menu-search");
	const menuItemsContainer = document.querySelector("#menu-items");
	const searchStatus = document.querySelector("#menu-search-status");
	const filterButtons = [...document.querySelectorAll("[data-menu-filter]")];

	if (!searchInput || !menuItemsContainer || !searchStatus || filterButtons.length === 0) return;

	const menuItems = [...menuItemsContainer.querySelectorAll(".menu-item")];
	const categoryLabels = {
		food: "comida",
		drink: "bebidas"
	};
	const productDialog = document.querySelector("#product-dialog");
	const cartDialog = document.querySelector("#cart-dialog");
	const cart = new Map();
	const comboPrice = 79;
	const formatPrice = (amount) => new Intl.NumberFormat("es-MX", {
		style: "currency",
		currency: "MXN",
		maximumFractionDigits: 0
	}).format(amount);
	const products = {
		"double-route": {
			title: "La Doble Ruta",
			weight: "Aprox. 320 g",
			ingredients: "Carne de res, queso cheddar, cebolla caramelizada, pan brioche y salsa de la casa.",
			price: 189,
			image: "burger-art"
		},
		"house-fries": {
			title: "Papas de la casa",
			weight: "Aprox. 250 g",
			ingredients: "Papa, aceite vegetal, sal y especias de la casa.",
			price: 79,
			image: "fries-art"
		},
		"club-sandwich": {
			title: "Club Sandwich",
			weight: "Aprox. 300 g",
			ingredients: "Pollo a la plancha, tocino, jitomate, lechuga, mayonesa y pan tostado.",
			price: 159,
			image: "sandwich-art"
		},
		"route-hot-dog": {
			title: "Hot Dog de la Ruta",
			weight: "Aprox. 250 g",
			ingredients: "Salchicha de res, pan, relish, mostaza y cebolla crujiente.",
			price: 119,
			image: "hotdog-art"
		},
		"bbq-ribs": {
			title: "Costillas BBQ",
			weight: "Aprox. 450 g (con hueso)",
			ingredients: "Costillas de cerdo, salsa BBQ de la casa, especias y papas.",
			price: 259,
			image: "ribs-art"
		},
		"pulled-pork": {
			title: "Pulled Pork",
			weight: "Aprox. 280 g",
			ingredients: "Cerdo cocido lento, salsa BBQ, ensalada de col y pan brioche.",
			price: 189,
			image: "pulled-pork-art"
		},
		"smoked-brisket": {
			title: "Brisket ahumado",
			weight: "Aprox. 300 g",
			ingredients: "Pecho de res ahumado, salsa BBQ y ensalada de col.",
			price: 279,
			image: "brisket-art"
		},
		"house-pizza": {
			title: "Pizza de la casa",
			weight: "12 pulgadas · 8 rebanadas",
			ingredients: "Pepperoni, queso mozzarella, salsa de tomate y orégano.",
			price: 219,
			image: "pizza-art"
		},
		"shake-chocolate": {
			title: "Malteada de chocolate",
			weight: "Aprox. 450 ml",
			ingredients: "Leche, helado y chocolate.",
			price: 80,
			image: "milkshake-art shake-chocolate-art",
			combo: false
		},
		"shake-strawberry": {
			title: "Malteada de fresa",
			weight: "Aprox. 450 ml",
			ingredients: "Leche, helado y fresa.",
			price: 80,
			image: "milkshake-art shake-strawberry-art",
			combo: false
		},
		"shake-vanilla": {
			title: "Malteada de vainilla",
			weight: "Aprox. 450 ml",
			ingredients: "Leche, helado y vainilla.",
			price: 80,
			image: "milkshake-art shake-vanilla-art",
			combo: false
		},
		"shake-oreo": {
			title: "Malteada de Oreo",
			weight: "Aprox. 450 ml",
			ingredients: "Leche, helado y galleta Oreo.",
			price: 80,
			image: "milkshake-art shake-oreo-art",
			combo: false
		}
	};
	const productTitle = document.querySelector("#product-dialog-title");
	const productWeight = document.querySelector("#product-weight");
	const productIngredients = document.querySelector("#product-ingredients");
	const productPrice = document.querySelector("#product-price");
	const productImage = document.querySelector("#product-dialog-image");
	const productTotal = document.querySelector("#product-total");
	const comboOption = document.querySelector(".combo-option");
	const productQuantity = document.querySelector("#product-quantity");
	const comboCheckbox = document.querySelector("#combo-check");
	const comboDrink = document.querySelector("#combo-drink");
	const cartCount = document.querySelector("#cart-count");
	const cartOpenButton = document.querySelector("#cart-open");
	const cartLines = document.querySelector("#cart-lines");
	const cartEmpty = document.querySelector("#cart-empty");
	const cartTotal = document.querySelector("#cart-total");
	let activeProductKey = null;
	let activeCategory = "all";
	const normalize = (value) => value
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLocaleLowerCase("es");
	const getQuantity = () => Math.max(1, Math.min(20, Number.parseInt(productQuantity.value, 10) || 1));

	function updateProductTotal() {
		const product = products[activeProductKey];
		if (!product) return;

		const unitPrice = product.price + (comboCheckbox.checked ? comboPrice : 0);
		productTotal.textContent = formatPrice(unitPrice * getQuantity());
	}

	function openProduct(card) {
		activeProductKey = card.dataset.product;
		const product = products[activeProductKey];
		if (!product) return;

		productTitle.textContent = product.title;
		productWeight.textContent = product.weight;
		productIngredients.textContent = product.ingredients;
		productPrice.textContent = formatPrice(product.price);
		productImage.className = `product-dialog-image ${product.image}`;
		comboOption.hidden = product.combo === false;
		productQuantity.value = "1";
		comboCheckbox.checked = false;
		comboDrink.disabled = true;
		updateProductTotal();
		productDialog.showModal();
	}

	function renderCart() {
		cartLines.replaceChildren();
		let itemCount = 0;
		let total = 0;

		cart.forEach((item, key) => {
			const product = products[item.productKey];
			const unitPrice = product.price + (item.combo ? comboPrice : 0);
			const lineTotal = unitPrice * item.quantity;
			itemCount += item.quantity;
			total += lineTotal;

			const line = document.createElement("li");
			line.className = "cart-line";
			const description = item.combo
				? `Combo · Bebida: ${item.drink} · Cantidad: ${item.quantity}`
				: `Cantidad: ${item.quantity}`;
			const details = document.createElement("div");
			const title = document.createElement("h3");
			const detailText = document.createElement("p");
			const priceBox = document.createElement("div");
			const price = document.createElement("strong");
			const removeButton = document.createElement("button");

			title.textContent = product.title;
			detailText.textContent = description;
			priceBox.className = "cart-line-price";
			price.textContent = formatPrice(lineTotal);
			removeButton.type = "button";
			removeButton.dataset.cartKey = key;
			removeButton.textContent = "Quitar";
			details.append(title, detailText);
			priceBox.append(price, removeButton);
			line.append(details, priceBox);
			cartLines.append(line);
		});

		cartCount.textContent = itemCount;
		cartOpenButton.setAttribute("aria-label", `Abrir carrito, ${itemCount} ${itemCount === 1 ? "artículo" : "artículos"}`);
		cartEmpty.hidden = itemCount > 0;
		cartTotal.textContent = formatPrice(total);
	}

	function filterMenu() {
		const query = normalize(searchInput.value.trim());
		let visibleCount = 0;

		menuItems.forEach((item) => {
			const matchesCategory = activeCategory === "all" || item.dataset.category === activeCategory;
			const matchesSearch = normalize(item.textContent).includes(query);
			const matches = matchesCategory && matchesSearch;
			item.hidden = !matches;
			if (matches) visibleCount += 1;
		});

		searchStatus.hidden = query.length === 0 && activeCategory === "all";
		searchStatus.textContent = visibleCount === 0
			? "No encontramos productos que coincidan con esos filtros."
			: activeCategory === "all"
				? `Mostrando ${visibleCount} de ${menuItems.length} productos.`
				: `Mostrando ${visibleCount} ${visibleCount === 1 ? "producto" : "productos"} de ${categoryLabels[activeCategory]}.`;
	}

	searchInput.addEventListener("input", filterMenu);
	filterButtons.forEach((button) => {
		button.addEventListener("click", () => {
			activeCategory = button.dataset.menuFilter;
			filterButtons.forEach((filterButton) => {
				filterButton.setAttribute("aria-pressed", String(filterButton === button));
			});
			filterMenu();
		});
	});
	menuItems.forEach((item) => {
		item.addEventListener("click", () => openProduct(item));
		item.addEventListener("keydown", (event) => {
			if (event.key !== "Enter" && event.key !== " ") return;
			event.preventDefault();
			openProduct(item);
		});
	});
	comboCheckbox.addEventListener("change", () => {
		comboDrink.disabled = !comboCheckbox.checked;
		updateProductTotal();
	});
	productQuantity.addEventListener("input", updateProductTotal);
	document.querySelector("#add-to-cart").addEventListener("click", () => {
		const isCombo = comboCheckbox.checked;
		const drink = isCombo ? comboDrink.value : "";
		const cartKey = `${activeProductKey}|${isCombo ? drink : "solo"}`;
		const currentItem = cart.get(cartKey);
		cart.set(cartKey, {
			productKey: activeProductKey,
			combo: isCombo,
			drink,
			quantity: (currentItem?.quantity || 0) + getQuantity()
		});
		renderCart();
		productDialog.close();
		cartDialog.showModal();
	});
	cartOpenButton.addEventListener("click", () => cartDialog.showModal());
	cartLines.addEventListener("click", (event) => {
		const removeButton = event.target.closest("button[data-cart-key]");
		if (!removeButton) return;

		cart.delete(removeButton.dataset.cartKey);
		renderCart();
	});
	document.querySelectorAll("[data-close-dialog]").forEach((button) => {
		button.addEventListener("click", () => button.closest("dialog").close());
	});
	[productDialog, cartDialog].forEach((dialog) => {
		dialog.addEventListener("click", (event) => {
			if (event.target === dialog) dialog.close();
		});
	});
	renderCart();
})();

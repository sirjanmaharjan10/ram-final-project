const menuItems = {
  drinks: [
    {
      name: "Masala Chiya",
      price: 90,
      description: "Nepali milk tea steeped with warming spices. A cozy cup for any time of day.",
      image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=700&q=80",
      alt: "A warm cup of spiced tea"
    },
    {
      name: "Mango Lassi",
      price: 180,
      description: "Smooth yogurt blended with ripe mango for a sweet, sunny refreshment.",
      image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=700&q=80",
      alt: "A refreshing mango drink"
    },
    {
      name: "Fresh Lemon Soda",
      price: 130,
      description: "Bright lemon, a little fizz, and just the right balance of sweet and tangy.",
      image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80",
      alt: "A chilled citrus drink"
    },
    {
      name: "Iced Coffee",
      price: 190,
      description: "Chilled coffee over ice with a creamy finish—your cool afternoon pick-me-up.",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80",
      alt: "Iced coffee in a glass"
    }
  ],
  fastfood: [
    {
      name: "Chicken Momo",
      price: 220,
      description: "Juicy, hand-folded dumplings served hot with a punchy tomato achar.",
      image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=700&q=80",
      alt: "A plate of freshly steamed dumplings"
    },
    {
      name: "Crispy Chicken Burger",
      price: 320,
      description: "Crunchy chicken, crisp lettuce, and house sauce tucked into a soft bun.",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80",
      alt: "A crispy chicken burger with fresh lettuce"
    },
    {
      name: "Masala Fries",
      price: 160,
      description: "Golden, crunchy fries tossed in a lively house masala seasoning.",
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80",
      alt: "Golden crispy fries"
    },
    {
      name: "Veggie Pizza Slice",
      price: 250,
      description: "A cheesy slice loaded with colorful vegetables and savory tomato sauce.",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80",
      alt: "A fresh vegetable pizza"
    }
  ]
};

const menuGrid = document.querySelector("#menu-grid");
const categoryTabs = document.querySelectorAll(".menu-tab");
const toast = document.querySelector("#toast");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
let toastTimeout;

function renderMenu(category) {
  menuGrid.replaceChildren();

  menuItems[category].forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "menu-card";

    const imageWrap = document.createElement("div");
    imageWrap.className = "card-image-wrap";
    const image = document.createElement("img");
    image.className = "card-image";
    image.src = item.image;
    image.alt = item.alt;
    image.loading = "lazy";
    imageWrap.append(image);

    const number = document.createElement("span");
    number.className = "card-number";
    number.textContent = String(index + 1).padStart(2, "0");
    imageWrap.append(number);

    const details = document.createElement("div");
    details.className = "card-details";
    const titleRow = document.createElement("div");
    titleRow.className = "card-title-row";
    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = item.name;
    const price = document.createElement("span");
    price.className = "card-price";
    price.textContent = `Rs. ${item.price}`;
    titleRow.append(title, price);

    const description = document.createElement("p");
    description.className = "card-description";
    description.textContent = item.description;

    const addButton = document.createElement("button");
    addButton.className = "add-button";
    addButton.type = "button";
    addButton.setAttribute("aria-label", `Add ${item.name} to your order`);
    addButton.innerHTML = "<span aria-hidden=\"true\">+</span> Add to order";
    addButton.addEventListener("click", () => showToast(`${item.name} added to your order`));

    details.append(titleRow, description, addButton);
    card.append(imageWrap, details);
    menuGrid.append(card);
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

categoryTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    categoryTabs.forEach((categoryTab) => {
      const isActive = categoryTab === tab;
      categoryTab.classList.toggle("is-active", isActive);
      categoryTab.setAttribute("aria-selected", String(isActive));
    });
    renderMenu(tab.dataset.category);
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("is-open");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
renderMenu("drinks");

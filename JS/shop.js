window.addEventListener("scroll", function () {
  const header = document.getElementById("header");
  if (window.scrollY > 50) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
});

// Get the button
let mybutton = document.getElementById("backToTopBtn");

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function () {
  scrollFunction();
};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}

// Add event listener for the button
mybutton.addEventListener("click", topFunction);

document.addEventListener("DOMContentLoaded", () => {
  const registerLink = document.getElementById("registerLink");
  const registerModal = document.getElementById("registerModal");
  const closeModal = document.getElementsByClassName("close")[0];

  registerLink.onclick = function (event) {
    event.preventDefault();
    registerModal.style.display = "block";
    document.body.classList.add("modal-open");
  };

  closeModal.onclick = function () {
    registerModal.style.display = "none";
    document.body.classList.remove("modal-open");
  };

  window.onclick = function (event) {
    if (event.target == registerModal) {
      registerModal.style.display = "none";
      document.body.classList.remove("modal-open");
    }
  };

  document.getElementById("defaultOpen").click();
});

document.addEventListener("DOMContentLoaded", () => {
  const registerLink = document.getElementById("registerLink_2");
  const registerModal = document.getElementById("registerModal");
  const closeModal = document.getElementsByClassName("close")[0];

  registerLink.onclick = function (event) {
    event.preventDefault();
    registerModal.style.display = "block";
    document.body.classList.add("modal-open");
  };

  closeModal.onclick = function () {
    registerModal.style.display = "none";
    document.body.classList.remove("modal-open");
  };

  window.onclick = function (event) {
    if (event.target == registerModal) {
      registerModal.style.display = "none";
      document.body.classList.remove("modal-open");
    }
  };

  document.getElementById("defaultOpen").click();
});

function openForm(evt, formName) {
  var i, tabcontent, tablinks;
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }
  tablinks = document.getElementsByClassName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }
  document.getElementById(formName).style.display = "block";
  evt.currentTarget.className += " active";
}

document.getElementById("toggle-sidebar-icon").addEventListener("click", function () {
  var sidebar = document.getElementById("mySidebar");
  if (sidebar.style.display === "block") {
    sidebar.style.display = "none";
  } else {
    sidebar.style.display = "block";
  }
});

document.addEventListener("DOMContentLoaded", function () {
  let cartCount = 0;

  // Add event listeners to cart icons
  document.querySelectorAll(".add-to-cart-icon").forEach((icon) => {
    icon.addEventListener("click", function () {
      cartCount++;
      document.getElementById("cartzzzCount").textContent = cartCount;
      document.getElementById("cartCount").textContent = cartCount;
    });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  // Retrieve cart count and products from localStorage or initialize empty
  let cartProducts = JSON.parse(localStorage.getItem("cartProducts")) || [];

  // Update cart products display on page load
  updateCartProductsDisplay(cartProducts);

  // Update subtotal display on page load
  updateSubtotal(cartProducts);

  // Calculate and update cart count on page load
  updateCartCount(cartProducts);

  // Select all elements with class .add-to-cart-icon
  const addToCartIcons = document.querySelectorAll(".add-to-cart-icon");

  // Add click event listener to each .add-to-cart-icon element
  addToCartIcons.forEach((icon) => {
    icon.addEventListener("click", function (event) {
      // Find the parent product container
      const productContainer = event.target.closest(".image-wrapper");

      // Extract product details
      const productName = productContainer.querySelector(".product-details h4").innerText;
      const productPrice = parseFloat(
        productContainer.querySelector(".product-details p").innerText.replace("$", "")
      );
      const productImage = productContainer.querySelector("img").getAttribute("src");

      // Check if product already exists in cart
      let existingProduct = cartProducts.find((p) => p.name === productName);
      if (existingProduct) {
        existingProduct.quantity++;
      } else {
        cartProducts.push({
          name: productName,
          image: productImage,
          price: productPrice,
          quantity: 1,
        });
      }

      // Update local storage with cart products
      localStorage.setItem("cartProducts", JSON.stringify(cartProducts));

      // Update cart count and display
      updateCartCount(cartProducts);

      // Update cart products display
      updateCartProductsDisplay(cartProducts);

      // Update subtotal display
      updateSubtotal(cartProducts);
    });
  });

  function updateCartProductsDisplay(products) {
    const cartProductsContainer = document.querySelector(".cart-products");
    if (cartProductsContainer) {
      cartProductsContainer.innerHTML = ""; // Clear previous products
      if (products.length > 0) {
        products.forEach((product) => {
          // Ensure price is defined and a number
          const price = typeof product.price === "number" ? `₦${product.price.toFixed(2)}` : "N/A";

          const productElement = document.createElement("div");
          productElement.classList.add("cart-product");
          productElement.innerHTML = `
            <div class="pro-wrapper">
              <div class="ima-wrapper">
                <img src="${product.image}" alt="${product.name}">
              </div>
              <div class="pro-details">
                <div class="pro-info">
                  <h4>${product.name}</h4>
                  <p>${price} <span class="pro-count">x${product.quantity}</span></p>
                </div>
              </div>
              <button class="delete-product" data-name="${product.name}">
                <i class="fas fa-times"></i>
              </button>
            </div>
          `;
          cartProductsContainer.appendChild(productElement);

          // Add event listener for delete product button
          const deleteButton = productElement.querySelector(".delete-product");
          deleteButton.addEventListener("click", function () {
            // Remove product from cartProducts array
            cartProducts = cartProducts.filter((p) => p.name !== product.name);
            localStorage.setItem("cartProducts", JSON.stringify(cartProducts));

            // Update cart count and display
            updateCartCount(cartProducts);

            // Update cart products display
            updateCartProductsDisplay(cartProducts);

            // Update subtotal display
            updateSubtotal(cartProducts);
          });
        });
      } else {
        cartProductsContainer.innerHTML = "<p>No products in the cart.</p>";
      }
    }
  }

  function updateCartCount(products) {
    let cartCount = products.reduce((count, product) => count + product.quantity, 0);
    localStorage.setItem("cartCount", cartCount);
    document.getElementById("cartzzzCount").textContent = cartCount;
    document.getElementById("cartCount").textContent = cartCount;
  }

  function updateSubtotal(products) {
    const subtotalAmountElement = document.querySelector(".subtotal-amount");
    if (subtotalAmountElement) {
      let subtotal = products.reduce((acc, product) => acc + product.price * product.quantity, 0);
      subtotalAmountElement.innerText = `₦${subtotal.toFixed(2)}`;
    }
  }
});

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
  const cartContainer = document.querySelector(".sub_cart");
  let cartProducts = JSON.parse(localStorage.getItem("cartProducts")) || [];

  function updateCartProductsDisplay(products) {
    cartContainer.innerHTML = ""; // Clear previous products

    if (products.length > 0) {
      products.forEach((product, index) => {
        const productElement = document.createElement("div");
        productElement.classList.add("pro-wrapper");
        productElement.innerHTML = `
        <div class="container">
          <div class="ima-wrapper">
            <img src="${product.image}" alt="${product.name}">
            <h4>${product.name}</h4>
          </div>
           <p>₦${product.price.toFixed(2)} <span class="pro-count"></span></p>
          <div class="pro-details">
            <div class="pro-info">         
              <input type="number" class="quantity-input" value="${
                product.quantity
              }" min="1" data-index="${index}">
              <button class="delete-product" data-index="${index}"><i class="fas fa-times"></i></button>
            </div>
          </div> 
        </div>  
        `;
        cartContainer.appendChild(productElement);
      });

      const subtotal = products.reduce((sum, product) => sum + product.price * product.quantity, 0);
      const subtotalElement = document.createElement("div");
      subtotalElement.classList.add("subtotal");
      subtotalElement.innerHTML = `Subtotal: ₦<span class="subtotal-amount">${subtotal.toFixed(
        2
      )}</span>`;
      cartContainer.appendChild(subtotalElement);
    } else {
      cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    }

    // Add event listeners to quantity inputs
    document.querySelectorAll(".quantity-input").forEach((input) => {
      input.addEventListener("change", function (event) {
        const newQuantity = parseInt(event.target.value, 10);
        const productIndex = event.target.getAttribute("data-index");
        cartProducts[productIndex].quantity = newQuantity;

        // Update localStorage with new quantity
        localStorage.setItem("cartProducts", JSON.stringify(cartProducts));

        // Update subtotal display
        updateSubtotal(cartProducts);

        // Update quantity in shop page if open
        const shopProductElements = document.querySelectorAll(
          `.product[data-name="${cartProducts[productIndex].name}"]`
        );
        shopProductElements.forEach((shopProduct) => {
          shopProduct.querySelector(".pro-count").textContent = `x${newQuantity}`;
        });
      });
    });

    // Add event listeners to delete buttons
    document.querySelectorAll(".delete-product").forEach((button) => {
      button.addEventListener("click", function () {
        const productIndex = button.getAttribute("data-index");
        const deletedProductName = cartProducts[productIndex].name;

        // Remove product from cartProducts array
        cartProducts.splice(productIndex, 1);

        // Update localStorage with new cartProducts
        localStorage.setItem("cartProducts", JSON.stringify(cartProducts));

        // Update cart products display and subtotal
        updateCartProductsDisplay(cartProducts);
        updateSubtotal(cartProducts);

        // Update quantity in shop page if open
        const shopProductElements = document.querySelectorAll(
          `.product[data-name="${deletedProductName}"]`
        );
        shopProductElements.forEach((shopProduct) => {
          const proCountElement = shopProduct.querySelector(".pro-count");
          if (proCountElement) {
            proCountElement.textContent = `x0`; // or remove product display from shop page if needed
          }
        });
      });
    });
  }

  function updateSubtotal(products) {
    const subtotalAmountElement = document.querySelector(".subtotal-amount");
    if (subtotalAmountElement) {
      let subtotal = products.reduce((acc, product) => acc + product.price * product.quantity, 0);
      subtotalAmountElement.innerText = subtotal.toFixed(2);
    }
  }

  // Initialize cart products display on page load
  updateCartProductsDisplay(cartProducts);
});

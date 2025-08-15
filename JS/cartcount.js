document.addEventListener("DOMContentLoaded", function () {
  // Get the current cart count from local storage, or default to 0
  let cartCount = localStorage.getItem("cartCount")
    ? parseInt(localStorage.getItem("cartCount"))
    : 0;

  // Update the cart count display in the header
  updateCartCountDisplay(cartCount);

  // Add event listener for all add-to-cart icons
  document.querySelectorAll(".add-to-cart-icon").forEach((addToCartIcon) => {
    addToCartIcon.addEventListener("click", function () {
      // Increment the cart count
      cartCount++;

      // Update local storage with the new cart count
      localStorage.setItem("cartCount", cartCount);

      // Update the cart count display in the header
      updateCartCountDisplay(cartCount);
    });
  });
});

function updateCartCountDisplay(count) {
  const cartCountElement = document.querySelector(".cart-count");
  if (cartCountElement) {
    cartCountElement.innerText = count;
  }

  const cartzzzCountElement = document.querySelector(".cartzzz-count");
  if (cartzzzCountElement) {
    cartzzzCountElement.innerText = count;
  }
}

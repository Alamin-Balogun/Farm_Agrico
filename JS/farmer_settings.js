function searchSection(event) {
  event.preventDefault();
  const searchInput = document.getElementById("search-input").value.toLowerCase();
  const sectionMap = {
    dashboard: "dashboard-section",
    "recent sales": "recent-sales-section",
    "top selling": "top-selling-section",
    "products uploaded": "products-uploaded",
  };
  const targetId = sectionMap[searchInput];

  if (targetId) {
    document.getElementById(targetId).scrollIntoView({behavior: "smooth"});
  } else {
    alert(
      "Section not found. Please try searching for 'dashboard', 'recent sales', 'top selling', or 'products uploaded'."
    );
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const toggleSidebarIcon = document.getElementById("toggle-sidebar-icon");
  const sidebar = document.querySelector(".sidebar");

  toggleSidebarIcon.addEventListener("click", function () {
    sidebar.classList.toggle("overlay");
  });
});

function toggleSearchMenu() {
  const searchMenu = document.getElementById("search-menu");
  searchMenu.style.display = searchMenu.style.display === "block" ? "none" : "block";
}

document.addEventListener("DOMContentLoaded", () => {
  const darkModeSwitch = document.getElementById("darkModeSwitch");

  // Load the saved dark mode preference
  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
    darkModeSwitch.checked = true;
  }

  darkModeSwitch.addEventListener("change", () => {
    if (darkModeSwitch.checked) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("darkMode", "enabled");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("darkMode", "disabled");
    }
  });
});

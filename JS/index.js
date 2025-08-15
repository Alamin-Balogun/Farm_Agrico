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

const descriptions = {
  2000: " Evulates vast a real proven works discount secure care. Market invigorate a awesome handcrafted bigger comes newer recommended lifetime. Odor to yummy high racy bonus soaking mouthwatering. First superior full-bodied drink. Like outstanding odor economical deal clinically.",
  2010: "Market invigorate a awesome handcrafted bigger comes newer recommended lifetime. Odor to yummy high racy bonus soaking mouthwatering. First superior full-bodied drink. Like outstanding odor economical deal clinically. Evulates vast a real proven works discount secure care.",
  2015: "Like outstanding odor economical deal clinically. Evulates vast a real proven works discount secure care. Market invigorate a awesome handcrafted bigger comes newer recommended lifetime. Odor to yummy high racy bonus soaking mouthwatering. First superior full-bodied drink.",
  2020: "Odor to yummy high racy bonus soaking mouthwatering. Evulates vast a real proven works discount secure care. Market invigorate a awesome handcrafted bigger comes newer recommended lifetime. First superior full-bodied drink. Like outstanding odor economical deal clinically.",
  2022: "First superior full-bodied drink. Evulates vast a real proven works discount secure care. Market invigorate a awesome handcrafted bigger comes newer recommended lifetime. Odor to yummy high racy bonus soaking mouthwatering. Like outstanding odor economical deal clinically.",
  2024: "First superior full-bodied drink. Like outstanding odor economical deal clinically. Evulates vast a real proven works discount secure care. Market invigorate a awesome handcrafted bigger comes newer recommended lifetime. Odor to yummy high racy bonus soaking mouthwatering.",
};

function changeText(year) {
  document.getElementById("description").innerText = descriptions[year];

  const buttons = document.querySelectorAll(".btn-group .btn");
  buttons.forEach((btn) => btn.classList.remove("active"));

  const activeBtn = Array.from(buttons).find((btn) => btn.textContent === year);
  if (activeBtn) {
    activeBtn.classList.add("active");
  }
}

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

window.onload = function () {
  if (window.innerWidth <= 992) {
    var header = document.getElementById("header");
    header.classList.add("collapsed");
  }
};

function toggleMenu() {
  var header = document.getElementById("header");
  header.classList.toggle("collapsed");
}

document.getElementById("toggle-sidebar-icon").addEventListener("click", function () {
  var sidebar = document.getElementById("mySidebar");
  if (sidebar.style.display === "block") {
    sidebar.style.display = "none";
  } else {
    sidebar.style.display = "block";
  }
});

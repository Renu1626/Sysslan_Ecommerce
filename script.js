let count = 0;

function addToCart(btn) {
  count++;
  document.getElementById("cartCount").innerText = count;
  btn.innerText = "Added ✓";
  btn.classList.add("added");
  setTimeout(() => {
    btn.innerText = "Add to Cart";
    btn.classList.remove("added");
  }, 1500);
}

function toggleDetails(btn) {
  let details = btn.parentElement.querySelector(".more-details");
  if (details.style.display === "none") {
    details.style.display = "block";
    btn.innerText = "Hide Details";
  } else {
    details.style.display = "none";
    btn.innerText = "Show Details";
  }
}

function submitForm(e) {
  e.preventDefault();
  document.getElementById("formMsg").innerText = "Thank you! Your message has been sent successfully.";
  e.target.reset();
}
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const pass = document.getElementById('password').value.trim();

  if (email !== "" && pass !== "") {
    // Redirect ke halaman portfolio
    window.location.href = "portfolio-dav.html";
  } else {
    alert("Silakan isi Email dan Password terlebih dahulu!");
  }
});

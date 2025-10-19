<script>
document.getElementById("searchForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let ville = document.getElementById("searchVille").value.toLowerCase().trim();

  if (ville === "kribi") {
    window.location.href = "kribi.html";
  } else if (ville === "maldives") {
    window.location.href = "maldives.html";
  } else if (ville === "new york" || ville === "new-york") {
    window.location.href = "newyork.html";
  } else if (ville === "yaoundé" || ville === "yaounde") {
    window.location.href = "yaoundé.html";
  } else {
    alert("Désolé, cette destination n'est pas encore disponible 😅");
  }
});
</script>

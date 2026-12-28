// Кнопка меню для мобільних пристроїв
const button = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

button.addEventListener("click", function () {
  const opened = menu.classList.toggle("open");
  button.setAttribute("aria-expanded", opened);
});

// Фільтр таблиці за виробником чипа (є лише на сторінці models.html)
const vendor = document.getElementById("vendor");

function filterModels() {
  const rows = document.querySelectorAll("#models tbody tr");
  let shown = 0;
  rows.forEach(function (row) {
    row.hidden = vendor.value !== "" && row.dataset.vendor !== vendor.value;
    if (!row.hidden) {
      shown++;
    }
  });
  document.getElementById("count").textContent = "Показано моделей: " + shown;
}

if (vendor) {
  vendor.addEventListener("change", filterModels);
  filterModels();
}

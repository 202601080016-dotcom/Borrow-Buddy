const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
}
document.querySelectorAll('input[type="date"][name="return_date"]').forEach((field) => {
  const start = field.form?.querySelector('input[name="start_date"]');
  if (start) {
    start.addEventListener("change", () => {
      field.min = start.value;
      if (field.value && field.value <= start.value) field.value = "";
    });
  }
});

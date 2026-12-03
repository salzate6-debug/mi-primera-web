const form = document.querySelector("#formCita");
const preview = document.querySelector("#previewMail");
const fieldNames = ["nombre", "correo", "servicio", "barbero", "fecha", "hora"];
const fields = Object.fromEntries(fieldNames.map(name => [name, document.getElementById(name)]));

function localDate(now) {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

fields.fecha.min = localDate(new Date());
fields.fecha.value = fields.fecha.min;
fields.nombre.addEventListener("input", () => fields.nombre.setCustomValidity(""));

form.addEventListener("submit", event => {
  event.preventDefault();

  const name = fields.nombre.value.trim();
  if (!name) {
    fields.nombre.setCustomValidity("Escribe tu nombre.");
    fields.nombre.reportValidity();
    return;
  }

  for (const field of fieldNames) {
    const value = fields[field].value.trim();
    preview.querySelector('[data-preview="' + field + '"]').textContent = value;
  }

  preview.hidden = false;
});

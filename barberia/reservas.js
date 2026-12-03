const form = document.querySelector("#formCita");
const preview = document.querySelector("#previewMail");
const statusMessage = document.querySelector("#estadoCita");
const fieldNames = ["nombre", "correo", "servicio", "barbero", "fecha", "hora"];
const fields = Object.fromEntries(fieldNames.map(name => [name, document.getElementById(name)]));

function localDate(now) {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

const dateFormat = new Intl.DateTimeFormat("es-CO", { dateStyle: "long" });

function refreshMinimumDate() {
  fields.fecha.min = localDate(new Date());
}

function displayDate(isoDate) {
  const date = new Date(isoDate + "T12:00:00");
  return Number.isFinite(date.getTime()) ? dateFormat.format(date) : isoDate;
}

refreshMinimumDate();
fields.fecha.defaultValue = fields.fecha.min;
fields.fecha.addEventListener("focus", refreshMinimumDate);
fields.nombre.addEventListener("input", () => fields.nombre.setCustomValidity(""));

for (const link of document.querySelectorAll("[data-servicio]")) {
  link.addEventListener("click", () => {
    fields.servicio.value = link.dataset.servicio;
    fields.servicio.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

function hidePreview() {
  preview.hidden = true;
  statusMessage.textContent = "";
}

form.addEventListener("input", hidePreview);
form.addEventListener("change", hidePreview);
form.addEventListener("reset", () => {
  refreshMinimumDate();
  fields.fecha.defaultValue = fields.fecha.min;
  fields.nombre.setCustomValidity("");
  hidePreview();
  for (const detail of preview.querySelectorAll("[data-preview]")) {
    detail.textContent = "";
  }
});

form.addEventListener("submit", event => {
  event.preventDefault();
  refreshMinimumDate();
  if (!fields.fecha.reportValidity()) return;

  const name = fields.nombre.value.trim();
  if (!name) {
    fields.nombre.setCustomValidity("Escribe tu nombre.");
    fields.nombre.reportValidity();
    return;
  }

  for (const field of fieldNames) {
    let value = field === "servicio"
      ? fields.servicio.selectedOptions[0].text
      : fields[field].value.trim();
    if (field === "fecha") value = displayDate(value);
    preview.querySelector('[data-preview="' + field + '"]').textContent = value;
  }

  preview.hidden = false;
  statusMessage.textContent = "Vista previa actualizada debajo del formulario.";
});

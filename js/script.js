function nav(id){
    document.querySelectorAll(".seccion").forEach(s => {
        s.classList.remove("activo");
    });

    document.getElementById(id).classList.add("activo");
}

<script>
function scrollCarrusel(direccion){
    const contenedor = document.getElementById("carrusel");
    contenedor.scrollBy({
        left: direccion * 100,
        behavior: 'smooth'
    });
}
</script>

function doPost(e) {

  var hoja = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var datos = JSON.parse(e.postData.contents);

  hoja.appendRow([
    new Date(),
    datos.paciente,
    datos.edad,
    datos.sexo,
    datos.doctor,
    datos.diagnostico,
    datos.tratamiento,
    datos.observaciones
  ]);

  return ContentService.createTextOutput("OK");
}

headers: {
  "Content-Type": "application/json"
},
body: JSON.stringify({...})

function enviarCita(){

fetch("https://script.google.com/macros/s/AKfycby2o5CaIpc0d4MQzEEUf5zJ7glYojDVIAB96ptMOO7oadZ4FnPrOozyKNV9O2ZiArah/exec", {
method: "POST",
body: new URLSearchParams({
nombre: document.getElementById("nombreCita").value,
telefono: document.getElementById("telefonoCita").value,
fecha: document.getElementById("fechaCita").value,
hora: document.getElementById("horaCita").value,
motivo: document.getElementById("motivoCita").value
})
})
.then(r => r.text())
.then(res => {
  console.log(res);
  alert("Cita enviada correctamente");
})
.catch(err => {
  console.log(err);
  alert("Error al enviar");
});

}
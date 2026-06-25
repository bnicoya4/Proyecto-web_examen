let solicitudes= JSON.parse(localStorage.getItem("solicitudes")) || []

let editandoId=null;

mostrarSolicitudes();

function guardarSolicitud() 
{

    let nombre = document.getElementById("nombre").value.trim();
    let telefono = document.getElementById("telefono").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let servicio = document.getElementById("servicio").value;
    let mensaje = document.getElementById("mensaje").value.trim();

        if (nombre==="" ||telefono=== "" || correo==="" || mensaje==="" )
        {
            alert("Todos los campos son obligatorios");
            return;
        }

     if (editandoId === null)
        {
            const solicitud =
            {
                id:Date.now(),nombre,telefono,correo,servicio,mensaje
            }

            solicitudes.push(solicitud);

        }

        else
        {
            let solicitud= 
            solicitudes.find(
                s=> s.id=== editandoId);

            solicitud.nombre = nombre;
            solicitud.telefono = telefono;
            solicitud.servicio = servicio;
            solicitud.correo = correo;
            solicitud.mensaje = mensaje;

        editandoId=null;
        document.getElementById(btnGuardar).innerText="Guadar solicitud";
        }

    guardarLocalStorage();
    mostrarSolicitudes();
// limipiarFormulario();
        
}
    
function  mostrarSolicitudes()
{
let tbody = document.getElementById("datosSolicitudes");
tbody.innerHTML = "";

solicitudes.forEach(solicitud => {
  tbody.innerHTML += `
    <tr>
        <td>${solicitud.nombre}</td>
        <td>${solicitud.servicio}</td>
        <td>${solicitud.telefono}</td>
        <td>${solicitud.correo}</td>
        <td>
            <button OnClick= "editarSolicitud(${solicitud.id})">
                Editar
            </button>

            <button OnClick= "eliminarSolicitud(${solicitud.id})">
                Eliminar
            </button>

        </td>
    </tr>
    `;

});
}

function editarSolicitud(id) {

    let solicitud= 
    solicitudes.find(
        s=> s.id=== id);
    
    document.getElementById("nombre").value = solicitud.nombre;
    document.getElementById("telefono").value = solicitud.telefono;
    document.getElementById("correo").value = solicitud.correo;
    document.getElementById("servicio").value = solicitud.servicio;
    document.getElementById("mensaje").value = solicitud.mensaje;

    editandoId=id;
    document.getElementById("btnGuardar").innerText = "Actualizar solicitud";
}
 
function eliminarSolicitud(id) {

    if(
    !confirm ("Desea elminar el registro")
    )
    {
        return;
    }
    
    solicitudes = solicitudes.filter(
    s => s.id !== id
    );

guardarLocalStorage();
mostrarSolicitudes();

}

function guardarLocalStorage() {
    
    localStorage.setItem("solicitudes",JSON.stringify(solicitudes));
}

// nueva funcion para mostrar la fecha y hora actual
function mostrarFechaHora(){

    const fecha = new Date();

    document.getElementById("fechaHora").innerHTML =
    "Fecha y hora actual: " + fecha.toLocaleString();
}

setInterval(mostrarFechaHora,1000);

mostrarFechaHora();
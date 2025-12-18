function mostrarDatos() {

    let nombre = document.getElementById("nombre").value;
    let fecha = document.getElementById("fecha").value;
    let sangre = document.getElementById("sangre").value;
    let alturaPulgadas = document.getElementById("altura").value;
    let pesoKg = document.getElementById("peso").value;
    let sexo = document.getElementById("sexo").value;

    // Conversiones
    let alturaCm = (alturaPulgadas * 2.54).toFixed(2);
    let pesoLb = (pesoKg * 2.20462).toFixed(2);

    // Edad
    let nacimiento = new Date(fecha);
    let hoy = new Date();
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    let mes = hoy.getMonth() - nacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
        edad--;
    }

    // Icono
    let icono = sexo === "masculino" ? "👨" : "👩";

    document.getElementById("resultado").innerHTML = `
        <h2>${icono}</h2>
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Tipo de sangre:</strong> ${sangre}</p>
        <p><strong>Altura:</strong> ${alturaCm} cm</p>
        <p><strong>Peso:</strong> ${pesoLb} lb</p>
        <p><strong>Edad:</strong> ${edad} años</p>
    `;
}
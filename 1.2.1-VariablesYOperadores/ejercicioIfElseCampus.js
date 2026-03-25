let alumnos = {
    "Axel": 95,
    "Brandon": 80,
    "Carlos": 70,
    "David": 60,
    "Eduardo": 75,
    "Luis": 85,
    "Miguel": 55,
    "Sofia": 90,
    "Valeria": 65,
    "Ximena": 78
};
let nombre = prompt("Cual es tu nombre");
let calificacion = alumnos[nombre];


if (calificacion === undefined) {
    alert("Alumno no encontrado")
} else {
    if (calificacion >= 90) {
        alert(nombre + " tu calificación es Excelente");
    } else if (calificacion >= 75 && calificacion <= 89) {
        alert(nombre + " tu calificacion esta bien")
    } else if (calificacion >= 60 && calificacion <= 74) {
        alert(nombre + " tu calificacion es suficiente")
    } else {
        alert(nombre + " tu calificacion es reprobada")
    }
}
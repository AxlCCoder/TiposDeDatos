let eresMexicano = prompt("¿Eres mexicano? Responde con 'sí' o 'no'");
let eresExtranjero = prompt("Eres extrajero? Responde con 'sí' o 'no'");
let eresNaturalizado = prompt("¿Eres naturalizado? Responde con 'sí' o 'no'");
if (eresMexicano === "sí"){
    console.log("Puedes votar");
    }
    else if (eresExtranjero === "sí" && eresNaturalizado === "sí"){
        console.log("Puedes votar")
} else {
    alert("No puedes votar, tramita tu credencial")
}

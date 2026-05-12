//let dates = new Date();
//let day = dates.getDate();
//let month = dates.getMonth() + 1;
//let year = dates.getFullYear();

//console.log(`Hoy es ${day}/${month}/${year}`);

const nombre = prompt("¿Cuál es tu nombre? ");

let edad = parseInt(prompt("¿Cuál es tu edad? "));

if (edad < 18) {
    alert(`Hola ${nombre}, eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`);
} else {
    alert(`Hola ${nombre}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo laboral de la programación!`);
}

const botonBuscar = document.getElementById("btnBuscar");
const inputNombre = document.getElementById("nombre");
const id = document.getElementById("id");
const imagen = document.getElementById("imagen");
const sonido = document.getElementById("sonido");
const olHabilidades = document.getElementById("olHabilidades");

async function buscarPokemon(){
    const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/" + inputNombre.value);
    const  infoPokemon = await respuesta.json();
    console.log(infoPokemon.id);

    //poner el id en el parrafo llamado "id"
    id.innerText = infoPokemon.id;

    //mostrar imagen
    imagen.src = infoPokemon.sprites.other.home.front_default;

    //cargar sonido
    sonido.src = infoPokemon.cries.latest;

    //mostrar habilidades
    olHabilidades.innerHTML = "";
    infoPokemon.abilities.forEach(a => {
        const item = document.createElement("li");
        item.innerText = a.ability.name;
        olHabilidades.appendChild(item);
    });


}

botonBuscar.addEventListener("click", e => {
    e.preventDefault();
    buscarPokemon();
});
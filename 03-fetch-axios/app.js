

/* fetch("https://swapi.dev/api/starships/9/")
    .then( res => {
        console.log(res)
        console.log(res.ok)
        console.log(res.status)
        if(!res.ok){
            throw new Error(`Error HTTP. Status: ${res.status}`);
        }
        return res.json()
    })
    .then( data => {
        console.log(data)
    } )
    .catch(error => {console.error(error)})
    .finally( () => {console.log("Esto se ejecuta independientemente del fetch")} ) */

/* fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: {
        "Content-Type": "application/json"
    },
        body: JSON.stringify({
            nombre: "Mary",
            correo: "Mary@correo.com",
            pass: "12345"
        })
    })
    .then( res => res.json() )
    .then( data => console.log(data) ) */

/* const inputBusqueda = document.getElementById("Búsqueda");
const btnBuscar = document.getElementById("btnBuscar");
const resultado = document.getElementById("resultado");

async function buscarPersonaje ( nombre ) {
  try {
    resultado.innerHTML = "<p>Cargando personajes...</p>"
    const respuesta = await fetch(`https://rickandmortyapi.com/api/character/?name=${nombre}`)
    if( !respuesta.ok ){
      throw new Error ("Personaje no encontrado") 
    }
    const data = await respuesta.json()
    const personaje = data.results[0]
    resultado.innerHTML = `
    <div class="card">
      <h2>${personaje.name}</h2>
      <img src="${personaje.image}">
      <p>Status: ${personaje.status}</p>
    </div>
    `
    
  } catch (error) {
    resultado.innerHTML = `Personaje no encontrado en la biblioteca ❎`
    console.log(error)
  }
}

btnBuscar.addEventListener("click", () => {
  const nombre = inputBusqueda.value.trim()
  if( nombre === "" ){
    resultado.innerHTML = "<p>⚠️ Escribe un nombre para buscar...</p>"
    return
  }
  buscarPersonaje(nombre)
})
inputBusqueda.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        btnBuscar.click();
    }
}) */
/* 
 async function mostrarPosts() {
    try {
    const respuesta = await axios.get("https://jsonplaceholder.typicode.com/posts")
    } catch (error) {
        console.error(error)
    }
 
}
    mostrarPosts() */

async function enviarDatos() {
try {
    const respuesta = await axios.post("https://jsonplaceholder.typicode.com/posts", {
        nombre: "Mary",
        correo: "mary@correo.com"
    })
    console.log(respuesta.data)

    } catch (error) {
        console.error("Error al enviar la solicitud:", error)
}
}
enviarDatos()
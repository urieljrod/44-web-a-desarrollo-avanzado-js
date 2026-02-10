
/* let tiendaAbierta = true

let pedido = ( tiempo, proceso ) => {

    return new Promise( ( resolve, reject ) => {
        if( tiendaAbierta ) {
            setTimeout( () => {
                resolve( proceso ())
            }, tiempo )
        }else {
            reject( console.log('La tienda está cerrada') )
        }
    } )
}

pedido ( 3000, () => console.log('Ingredientes reunidos') )
.then( () => {
    return pedido ( 2000, () => console.log('Carne cocinada') )
} )
.then( () => {
    return pedido ( 1000, () => console.log('Pan tostado') )
} )
.then( () => {
    return pedido ( 3000, () => console.log('Hamburguesa hecha') )
} )
.then( () => {
    return pedido ( 2000, () => console.log('Pedido listo') )
} )
.catch( () => {
    console.log('El pedido no se pudo completar')
} )
.finally( () => {
    console.log('Fin de la jornada. Tienda cerrada')
} ) */



/* function registrarUsuario( nombre ) {
    return new Promise ( ( resolve, reject ) => {
        setTimeout( () => { 1500
            if( nombre ) {
                resolve( `Usuario ${nombre} registrado correctamente` )
            } else {
                reject( 'Error en el registro del usuario' )
        }
        }, 1500 )
    } )
    }
function enviarCorreoBienvenida( nombre ) {
    return new Promise ( ( resolve) => {
    setTimeout( () => {
            resolve( `Correo de bienvenida enviado a ${nombre}` )
        }, 1500 )
    } )
}
const form = document.getElementById('registroForm')
const mensaje = document.getElementById('mensaje')
form.addEventListener('submit', (event) => {
    event.preventDefault()
    const usuario = document.getElementById('usuario').value
    const password = document.getElementById('password').value

    if( !usuario || !password ) {
        mensaje.textContent = 'Por favor, complete todos los campos.'
        mensaje.style.color = 'red'
        return
    }
    registrarUsuario( usuario )
    .then( ( result ) => { 
        mensaje.textContent = result
        mensaje.style.color = 'green'
        return enviarCorreoBienvenida( usuario )
    } )
    .then( ( result ) => {
        alert( result )
    } )
    .catch( ( error ) => {
        mensaje.textContent = error
        mensaje.style.color = 'red'
    } )
}) */



/* let isOpen = true
let eleccion_salsas = () => {
    return new Promise( ( resolve, reject ) => {
        setTimeout( () => {
        resolve( console.log('Escoger salsas') );
    }, 3000 );
    } )
}
let cocina = async () => {
    console.log('A');
    console.log('B');
    console.log('C');
    await eleccion_salsas();
    console.log('D');
    console.log('E');
}
cocina()

console.log('Lavando platos')
console.log('Limpiando mesas')
console.log('Atendiendo clientes') */

const mesasDisponibles = 5;  // Número de mesas disponibles para reservar
function verificarDisponibilidad(mesasSolicitadas) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
       if (mesasSolicitadas <= mesasDisponibles) {
        resolve(`Reserva confirmada: ${mesasSolicitadas} mesas disponibles`);
      } else {
        reject(`No hay suficientes mesas. Solo hay ${mesasDisponibles} disponibles`);
      }
    }, 2000); 
  });
}
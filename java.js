
//________________________boton de wsp________________________________ 
//Funciones para cambiar la imagen de WhatsApp en el footer
function cambiarImagen(nuevaImagen) {
  const imagenWhatsapp = document.getElementById('miImagen');

  if (imagenWhatsapp) {
    imagenWhatsapp.src = nuevaImagen;
  }
}

function restaurarImagen(imagenOriginal) {
  const imagenWhatsapp = document.getElementById('miImagen');

  if (imagenWhatsapp) {
    imagenWhatsapp.src = imagenOriginal;
  }
}

//_________________________Funciones para el sitio________________________________
document.addEventListener('DOMContentLoaded', () => {     //primero carga y luego hace
  activarFormularioContacto();
  activarCambioImagenProductos();
  activarMenuHamburguesa();
});

//___________________formulario de contacto____________________
function activarFormularioContacto() {                          //nos seguramos de que exista el form.
  const formulario = document.querySelector('#formContacto');

  if (!formulario) {
    return;
  }

  formulario.addEventListener('submit', validarFormulario);       //evento
}


function validarFormulario(event) {                         //valida form.
  event.preventDefault();

  const nombre = document.querySelector('#nombre').value.trim();    //corta espacios.
  const email = document.querySelector('#email').value.trim();
  const mensaje = document.querySelector('#mensaje').value.trim();

  if (!nombre || !email || !mensaje) {                             //si no existen...
    alert('Por favor completa todos los campos.');
    return;
  }

  alert('Formulario enviado correctamente.');             //alerta de exito.
  event.target.reset();
}


// ___________________menú hamburguesa_____________________________________
function activarMenuHamburguesa() {      
  const botonMenu = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.menu');

  if (!botonMenu || !menu) {     //verificamos que existan los elementos por si una pagina no tiene menu
    return;
  }

  botonMenu.addEventListener('click', () => {                //cuando hacemos click.
    const menuAbierto = menu.classList.toggle('activo');     // cambia de estado.
    botonMenu.classList.toggle('activo', menuAbierto);       //abre menu.
    botonMenu.setAttribute('aria-expanded', String(menuAbierto));    
  });

  menu.querySelectorAll('a').forEach((enlace) => {   //recorre los links.
    enlace.addEventListener('click', () => {         // al hacer click
      menu.classList.remove('activo');               //cambia de estado
      botonMenu.classList.remove('activo');
      botonMenu.setAttribute('aria-expanded', 'false');
    });
  });
}

//________________________cambio de imagen en productos________________________
function activarCambioImagenProductos() {
  const imagenesProductos = document.querySelectorAll('.producto-img');   //para las imagenes de productos...

  imagenesProductos.forEach((imagen) => {              //las recorre-
    const imagenOriginal = imagen.src;                //guarda la imagen original
    const imagenHover = imagen.dataset.hover;         //muestra la otra imagen al pasar el mouse hover.

    if (!imagenHover) {                            //ignora si no hay. en casode perder una imagen.
      return;
    }

    imagen.addEventListener('mouseover', () => {    //eventos
      imagen.src = imagenHover;
    });

    imagen.addEventListener('mouseout', () => {     //eventos
      imagen.src = imagenOriginal;
    });
  });
}



let biblioteca = JSON.parse(localStorage.getItem("biblioteca")) || [];

const form = document.getElementById("form-libro");
const listaLibros = document.getElementById("lista-libros");


function mostrarLibros() {
  listaLibros.innerHTML = "";

  if (biblioteca.length === 0) {
    listaLibros.innerHTML = "<p>No hay libros agregados.</p>";
    return;
  }

  biblioteca.forEach((libro, i) => {
    let div = document.createElement("div");
    div.classList.add("libro");
    div.innerHTML = `
      <h3>${libro.titulo}</h3>
      <p>Autor: ${libro.autor}</p>
      <p>Género: ${libro.genero}</p>
      <p>Estado: ${libro.leido ? "✅ Leído" : "📖 No leído"}</p>
      <button onclick="cambiarEstado(${i})">${libro.leido ? "Marcar como no leído" : "Marcar como leído"}</button>
      <button onclick="eliminarLibro(${i})">Eliminar</button>
    `;
    listaLibros.appendChild(div);
  });
}


function guardarDatos() {
  localStorage.setItem("biblioteca", JSON.stringify(biblioteca));
}


form.addEventListener("submit", function (e) {
  e.preventDefault();

  let titulo = document.getElementById("titulo").value;
  let autor = document.getElementById("autor").value;
  let genero = document.getElementById("genero").value;

  let nuevoLibro = {
    titulo: titulo,
    autor: autor,
    genero: genero,
    leido: false
  };

  biblioteca.push(nuevoLibro);
  guardarDatos();
  mostrarLibros();
  form.reset();
});


function cambiarEstado(index) {
  biblioteca[index].leido = !biblioteca[index].leido;
  guardarDatos();
  mostrarLibros();
}

function eliminarLibro(index) {
  biblioteca.splice(index, 1);
  guardarDatos();
  mostrarLibros();
}

mostrarLibros();
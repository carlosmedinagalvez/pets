import './App.css'

export function App() {

    console.log("********");
    //document.getElementById("xyz").addEventListener

    /*document.addEventListener('DOMContentLoaded', function () {

        setInterval(siguienteImagen, 2000)
    })*/

    let y = 9;
    const imagenes = document.querySelectorAll('.imagen');
    console.log("img#" + imagenes.length);
    let index = 0;
    function mostrarImagen(index) {
        console.log(index);
        imagenes.forEach(imagen => imagen.classList.remove('activo'));
        imagenes[index].classList.add('activo')
    }
    function siguienteImagen() {
        index++
        if (index >= imagenes.length) {
            index = 0;
        }
        mostrarImagen(index);
    }
    setInterval(siguienteImagen, 2000);
  return (
      <div className=".container">
          <div className=".carrousel" itemID="xyz">
                  <img src="./src/cat1.jpg" className="imagen" alt="Imagen 1" />
                  <img src="./src/cat2.jpg" className="imagen activo" alt="Imagen 2" />
                  <img src="./src/cat3.jpg" className="imagen" alt="Imagen 3" />
              </div>
      </div>
  )
}

export default App

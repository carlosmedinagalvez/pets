import './App.css'

export function App() {
  //const imagenesss = document.querySelectorAll('.imagen');
  //console.log("t=="+imagenesss.length);
    //setInterval()

    const refresch = () => {
        console.log("********");
        document.addEventListener('DOMContentLoaded', function () {
            const imagenes = document.querySelectorAll('.imagen');
            console.log("img#" + imagenes.length);
            let index = 0;
            function mostrarImagen() {
                imagenes.forEach(imagen => imagen.classList.remove('active'));
                imagenes[index].classList.add('activo')
            }
            function siguienteImagen() {
                index++
                if (index >= imagenes.length) {
                    index = 0;
                }
                mostrarImagen();
                console.log("--------------------");
            }
            setInterval(siguienteImagen(), 1000)
        })
    }
    const cambios = () => {
        let x = 0;
        console.log("inicio");
        const imagenesss = document.querySelectorAll('.pintura');
        while (true) {
            alert("x=" + x);
            //alert("len=" + imagenesss.length);
            alert(imagenesss[x].className);
            if (x > imagenesss.length) {
                console.log("break");
                break;
            }
            x++;

        }
        console.log("finish=" +x);
    }
    refresch();

  return (
       <div className=".container">
             <div className=".carrousel">
                  <img src="./src/cat1.jpg" className="imagen activo" alt="Imagen 1" display="false" />
                  <img src="./src/cat2.jpg" className="imagen" alt="Imagen 2" display="false" />
                  <img src="./src/cat3.jpg" className="imagen" alt="Imagen 3" display="false" />
              </div>
      </div>
  )
}

export default App

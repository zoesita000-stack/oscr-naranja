function mensajeBienvenida(){

  alert(
    "Bienvenido a la plataforma oficial de PLANILLA ROJA / NARANJA"
  );

}

const darkModeBtn =
document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click",()=>{

  document.body.classList.toggle("dark");

});

const formulario =
document.getElementById("formulario");

formulario.addEventListener("submit",(e)=>{

  e.preventDefault();

  alert(
    "Mensaje enviado correctamente."
  );

  formulario.reset();

})
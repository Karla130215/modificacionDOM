const mainTitle = document.getElementById("mainTitle");
const nameIpt = document.getElementById("nameIpt");
const emailIpt = document.getElementById("emailIpt");
const edadIpt = document.getElementById("edadIpt");

const greeting = document.getElementById("greeting");
const feedbackAlert = document.getElementById("feedbackAlert");
const feedbackAlertCorreo = document.getElementById("feedbackAlertCorreo"); 
const feedbackAlertEdad = document.getElementById("feedbackAlertEdad");


const formBtn = document.getElementById("formBtn");
const formBtnClean = document.getElementById("formBtnClean"); 

formBtn.addEventListener("click", (evento) => {
  evento.preventDefault();
  // Expresión regular: permite letras (mayúsculas/minúsculas) con acentos, la ñ y espacios
  const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  // Regex estándar para correos electrónicos
  const regexCorreo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const nombreInvalido = nameIpt.value.length < 3 || !regexLetras.test(nameIpt.value);
  const correoInvalido = !regexCorreo.test(emailIpt.value);
  const edadFormateada = parseInt(edadIpt.value, 10);
  const edadInvalida = isNaN(edadFormateada) || edadFormateada <= 0;
 


  if (nombreInvalido ) {
    feedbackAlert.style.display = "block";
   
   
  } 
  else if(correoInvalido){
    feedbackAlertCorreo.style.display="block";
    greeting.innerText = "";
       


  }
    else if(edadInvalida){
    feedbackAlertEdad.style.display="block";
    greeting.innerText = "";
  

  }
  
  
  
  else {
    // Si todo está correcto
    greeting.innerText = `¡Hola, ${nameIpt.value}! Tu correo ha sido registrado.`;
    feedbackAlert.style.display = "none";
  }
});


formBtnClean.addEventListener("click", () => {
  
  nameIpt.value = "";
  emailIpt.value = "";
  edadIpt.value = "";
  
  greeting.innerText = "";

  feedbackAlert.style.display = "none";
  feedbackAlertCorreo.style.display = "none";
  feedbackAlertEdad.style.display = "none";
});






// La función que maneja la lógica de inicio de sesión
function validarLogin(event) {
  // Previene el envío del formulario por defecto (evita la recarga)
  event.preventDefault();

  // Clave estática para la demo
  const CLAVE_SECRETA = "ok";
  // Obtiene el valor del campo de contraseña
  const passwordInput = document.getElementById("password").value;

  // 2. Realizar la verificación
  // Compara el valor del input (convertido a minúsculas para mayor flexibilidad) con la clave secreta
  if (passwordInput.toLowerCase() === CLAVE_SECRETA) {
    alert("¡Acceso concedido! Bienvenido.");
    // Redirige a tu página principal renombrada: landingpage.html
    window.location.href = "landingpage.html";
  } else {
    alert("Clave incorrecta. Inténtalo de nuevo.");
    // Limpia el campo de contraseña
    document.getElementById("password").value = "";
  }

  // Detiene el proceso de envío del formulario
  return false;
}

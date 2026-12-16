'use strict';
(async()=>{try{await Database.init();Controlador.init();Vista.$('estado').textContent='● Guardado local activo';}catch(e){Vista.$('estado').textContent='Sin conexión a la base de datos';Vista.$('contenido').textContent='No se ha podido iniciar la aplicación. Comprueba Internet y que el navegador permita IndexedDB para archivos locales.';Vista.message(Vista.errorText(e),true);}})();

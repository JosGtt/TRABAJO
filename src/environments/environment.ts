// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: true,
  apiAnadirDetalleArchivo: "http://localhost:8888/backKardex/addArchivoKardex.php",
  apiTablaKardex: "http://localhost:8888/backKardex/consultaTablakardex.php",
  apiEditarKardex: "http://localhost:8888/backKardex/EditarDatosKardex.php",
  apiDeleteItemKardex: "http://localhost:8888/backKardex/DeleteItemKardex.php",
  apiTakeHOliday: "http://localhost:8888/backKardex/sacarVacacion.php",
  apiSearchKardex: "http://localhost:8888/backKardex/buscarKardex.php",
  apiRetiro: "http://localhost:8888/backKardex/addRetiro.php",
  apiCargo: "http://localhost:8888/backKardex/tablaCargo.php",
  apiRepetItem: "http://localhost:8888/backKardex/verificarRepetItem.php",
  apiBuscarCIVacacion: "http://localhost:8888/backKardex/tablaVacacion.php",
  apiObtenerFecha: "http://localhost:8888/backKardex/libreriaFechas.php"
};


/* Prueba Sergio local
  apiAnadirDetalleArchivo: "http://localhost:8888/backKardex/addArchivoKardex.php",
  apiTablaKardex: "http://localhost:8888/backKardex/consultaTablakardex.php",
  apiEditarKardex: "http://localhost:8888/backKardex/EditarDatosKardex.php",
  apiDeleteItemKardex: "http://localhost:8888/backKardex/DeleteItemKardex.php",
  apiTakeHOliday: "http://localhost:8888/backKardex/addACuentaVacacion.php",
  apiSearchKardex: "http://localhost:8888/backKardex/buscarKardex.php",
  apiRetiro: "http://localhost:8888/backKardex/addRetiro.php"
*/

/* Prueba Servidor 
    apiAnadirDetalleArchivo: "http://192.168.2.13/backKardex/addArchivoKardex.php",
    apiTablaKardex: "http://192.168.2.13/backKardex/consultaTablakardex.php"
    apiEditarKardex: "http://192.168.2.13/backKardex/EditarDatosKardex.php"
*/
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.

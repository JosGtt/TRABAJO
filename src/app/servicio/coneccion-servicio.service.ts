import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from  '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { TablaKardex } from 'src/app/interfaces/tabla-kardex';
import { DatosKardex } from 'src/app/interfaces/datos-kardex';
import { DateHoliday } from 'src/app/interfaces/date-holiday';
import { DatosRetiroItem } from 'src/app/interfaces/datos-retiro-item';
import { DatosEnvioKardex } from 'src/app/interfaces/datos-envio-kardex';
import { Cargo } from 'src/app/interfaces/cargo';
import { Repetido } from 'src/app/interfaces/repetido';
import { ObjFecha } from 'src/app/interfaces/obj-fecha';

@Injectable({
  providedIn: 'root'
})
export class ConeccionServicioService {
  public baseUrlAnadirDetalleKardex  = environment.apiAnadirDetalleArchivo;
  public baseUrlTablaKardex = environment.apiTablaKardex;
  public baseUrlEditarKardex = environment.apiEditarKardex;
  public baseUrlDeleteItemKardex = environment.apiDeleteItemKardex;
  public baseUrlTakeHoliday = environment.apiTakeHOliday;
  public baseUrlSearchKardex = environment.apiSearchKardex;
  public baseUrlRetiro = environment.apiRetiro;
  public baseUrlCargo = environment.apiCargo;
  public baseUrlRepetirItemCI  = environment.apiRepetItem;
  public baseUrlBuscarCIVacacion = environment.apiBuscarCIVacacion;
  public baseUrlObtenerFecha = environment.apiObtenerFecha;

  constructor(private http: HttpClient) { 
    
  }
  public anadirArchivoKardex(kadex: DetalleKardex): Observable<DetalleKardex>{
      return this.http.post<DetalleKardex>(this.baseUrlAnadirDetalleKardex, kadex);
  }

  public consultarTablakardex():Observable<TablaKardex[]>{
    return this.http.get<any>(this.baseUrlTablaKardex);
  }

  public obtenerFecha(): Observable<ObjFecha[]>{
    return this.http.get<any>(this.baseUrlObtenerFecha);
  }

  public consultaTablaCargo():Observable<Cargo[]> {
    return this.http.get<any>(this.baseUrlCargo);
  }

  public editarKardex(datosKardex: DatosKardex): Observable<any> {  
    return this.http.post<any>(this.baseUrlEditarKardex, datosKardex);
  }

  public verificarRepetido(repetido: Repetido): Observable<any>{
    return this.http.post<any>(this.baseUrlRepetirItemCI, repetido);
  }

  public eliminarArchivoKArdex(idKardex: string): Observable<any> {
    return this.http.post<any>(this.baseUrlDeleteItemKardex , idKardex)
  }

  

  public buscarVacacionCI(CI: number): Observable<any> {
    return this.http.post<any>(this.baseUrlBuscarCIVacacion, CI)
  }

  public takeHoliday(dateHoliday: DateHoliday): Observable<any> {
    return this.http.post<any>(this.baseUrlTakeHoliday, dateHoliday);
  }

  public searchKardex(datosEnvioKardex: DatosEnvioKardex):Observable<any>{
    return this.http.post<any>(this.baseUrlSearchKardex, datosEnvioKardex);
  }

  public retiro_item(datosRetiroItem: DatosRetiroItem): Observable<any> {
    return this.http.post<any>(this.baseUrlRetiro, datosRetiroItem)
  }

  
}

export interface DetalleKardex{
  id: number,
  ap_paterno: string,
  ap_materno: string,
  nombres: string,
  ci: number,
  fecha_ingreso: string; 
  cas: number,
  cargo: string,
  item: number  
}
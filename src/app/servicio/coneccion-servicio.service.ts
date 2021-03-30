import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from  '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { TablaKardex } from 'src/app/interfaces/tabla-kardex';
import { DatosKardex } from 'src/app/interfaces/datos-kardex';
import { DateHoliday } from 'src/app/interfaces/date-holiday';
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
  constructor(private http: HttpClient) { 

  }
  public anadirArchivoKardex(kadex: DetalleKardex): Observable<DetalleKardex>{
      return this.http.post<DetalleKardex>(this.baseUrlAnadirDetalleKardex, kadex);
  }

  public consultarTablakardex():Observable<TablaKardex[]>{
    return this.http.get<any>(this.baseUrlTablaKardex);
  }

  public editarKardex(datosKardex: DatosKardex): Observable<any> {  
    return this.http.post<any>(this.baseUrlEditarKardex, datosKardex);
  }

  public eliminarArchivoKArdex(idKardex: string): Observable<any> {
    return this.http.post<any>(this.baseUrlDeleteItemKardex , idKardex)
  }

  public takeHoliday(dateHoliday: DateHoliday): Observable<any> {
    return this.http.post<any>(this.baseUrlTakeHoliday, dateHoliday);
  }

  public searchKardex(estado: number):Observable<any>{
    return this.http.post<any>(this.baseUrlSearchKardex, estado);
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
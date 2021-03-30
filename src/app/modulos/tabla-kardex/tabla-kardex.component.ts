import { Component, OnInit, ViewChild } from '@angular/core';
import { Tools } from '../../tool/tools';
import { SiapGridTemplate, SiapGridTemplateMobile } from 'src/app/tool/siap-model';
import { SdgGridSelectionComponent } from 'src/app/lib/sdg-grid-selection/sdg-grid-selection.component';
import { GridSelectionComponent } from 'src/app/lib/grid-selection/grid-selection.component';
import { TablaKardex } from 'src/app/interfaces/tabla-kardex';
import { ConeccionServicioService } from "src/app/servicio/coneccion-servicio.service"; 
import { ToastrService } from 'ngx-toastr';
import { SiapNotificationComponent } from 'src/app/lib/siap-notification/siap-notification.component'
import * as moment from 'moment';
import { MsgSiapComponent, MsgSiapDefault } from 'src/app/lib/msg-siap/msg-siap.component';
/*Componente Dialogo para Editar  */ 
import { DialogEditarKardex } from 'src/app/modulos/tabla-kardex/dialog-editar-kardex';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { isGeneratedFile } from '@angular/compiler/src/aot/util';
import { DialogACuentaVacacion } from './dialog-a-cuenta-vacacion';
import { DialogItemRetiro } from './dialog-item-retiro';

export interface Kardex {
  indice: number,
  paterno: string,
  materno: string,
  nombre: string,
  ci: number,
  ingreso: string,
  cas: number,
  corresponde: string
}
@Component({
  selector: 'app-tabla-kardex',
  templateUrl: './tabla-kardex.component.html',
  styleUrls: ['./tabla-kardex.component.css']
})

export class TablaKardexComponent implements OnInit {

  public ngPaterno = '';
  public ngMaterno = '';
  public ngNombre = '';
  public ngCI:any;
  public ngFechaIngreso = '';
  public ngCAS:any;  
  public estado: number;
  public arrKardex = new Array<TablaKardex>();   
  public copiaArrKardex = new Array<TablaKardex>();
  public arrPrueba:any;
  public idEliminar: any;
  // arrKardex.push()

                      /*  1: habilitado, 2: inhabilitado */ 
  public arrEstado = [ {id:1, estado: 'Activo'},{id:2, estado: 'Pasivo'} ];
  /* @ViewChild(SdgGridSelectionComponent) dgTablaArchivo: SdgGridSelectionComponent; */
  @ViewChild(GridSelectionComponent) dgTablaKardex: GridSelectionComponent;
  @ViewChild(SiapNotificationComponent)  sntNotificacion: SiapNotificationComponent;
  // @ViewChild(SiapNotificationComponent) sntNotificacion: SiapNotificationComponent;

  public dgTemplate: Array<SiapGridTemplate> = [
    {width: '5%', title: 'Nro', label: 'indice', description: 'Item', align: 'left'},
    {width: '5%', title: 'Item', label: 'item', description: 'Item', align: 'left'},
    {width: '10%', title: 'Paterno', label: 'ap_paterno', description: 'Paterno', align: 'left'},
    {width: '10%', title: 'Materno', label: 'ap_materno', description: 'Materno', align: 'left'},
    {width: '11.5%', title: 'Nombres', label: 'nombres', description: 'Nombre', align: 'left'},
    {width: '13.5%', title: 'Cargo', label: 'cargo', description: 'Cargo', align: 'left'},
    {width: '10%', title: 'CI', label: 'ci', description: 'CI', align: 'left'},
    {width: '10%', title: 'Ingreso', label: 'fecha_ingreso', description: 'Ingreso', align: 'left'},
    {width: '7%', title: 'CAS', label: 'cas', description: 'Certificado de Calificación Unica', align: 'left'},
    {width: '8%', title: 'Corresponde', label: 'cantidad_vacaciones', description: 'corresponde', align: 'left'},
    {width: '5%', title: 'A cuenta', label: 'total_dias_a_cuenta', description: 'A cuenta', align: 'left'},
    {width: '5%', title: 'Queda', label: 'queda', description: 'Queda', align: 'left'}
  ];

  public dgTemplateMobile: SiapGridTemplateMobile = {
    LT: 'indice',
    LTLabel: 'Indice: ',
    LB: 'paterno',
    LBLabel: 'Paterno: ',
    RT: 'materno',
    RTLabel : 'Materno: ',
    RB: 'nombre',
    RBLabel: 'Nombre: ',
    LTBotomI: 'ci',
    LTLabelBotomI: 'CI:',
    RTBotomD: 'ingreso',
    RTLabelBotomD: 'Ingreso:'
  };


  public ver(){
    /* console.log("Fecha"); */
    /* console.log(this.ngFechaIngreso); */
  }


  constructor(private servicio: ConeccionServicioService, private toastr: ToastrService, public dialog: MatDialog, public snbMensaje: MatSnackBar){

  }

  ngOnInit(): void {
    //var fecha1 = '2016-07-12';
    //var fecha2 = '2016-08-01';
    this.actualizarTabla();

    const fechaP = moment().format('L');
    //var diff = fechaP.diff("endDate");
    var a = moment([2007, 0, 29]);
    var b = moment([2007, 0, 28]);
    const aa = a.diff(b, 'days') // 1

    /* console.log(Tools.dateToString(this.ngFechaIngreso)); */
    var fecha1 = moment('2015-11-24');
    var fecha2 = moment('2021-11-24');

    /* console.log(fecha2.diff(fecha1, 'years'), ' dias de diferencia'); */
    /* console.log("Prueba de fecha"); */
    ///* console.log(aa); */
  }
  

  public actualizarTabla(){
    /* Siempre Vaciar al volver a consultar*/ 
    this.copiaArrKardex = new Array<TablaKardex>();

    this.servicio.consultarTablakardex().subscribe((usersFromAPI: TablaKardex[]) => 
    {
        this.arrKardex = usersFromAPI;
        console.log("Datos De Tabla Kardex ");
        console.log(this.arrKardex);
        this.arrKardex.forEach((row, index) =>{
          const fechaIngreso =  Tools.stringToDate(row.fecha_ingreso);
          var cntVacaciones: number;
          /*if (row.cas >= 1 && row.cas <= 4){
            cntVacaciones = 15;
          }else {
            if (row.cas >= 5 && row.cas < 10){
              cntVacaciones = 20; 
            }else {
              if (row.cas >= 10){
                cntVacaciones = 30;
              }else {
                cntVacaciones = 0;
              }
            }
          }*/
          var cntVacacionesDias = cntVacaciones + " dias"; 

            this.copiaArrKardex.push({
              id : row.id,
              ap_paterno: row.ap_materno,
              ap_materno: row.ap_materno,
              nombres: row.nombres,
              ci: row.ci,
              fecha_ingreso: Tools.dateToString(fechaIngreso, 2) ,
              cas: row.cas,
              cargo: row.cargo,
              item: row.item,
              cantidad_vacaciones: row.cantidad_vacaciones,
              total_dias_a_cuenta: row.total_dias_a_cuenta,
              queda: row.queda,
              indice: row.indice
            })
          });

          // corresponde: cntVacacionesDias,

          console.log("Array Kardex");

          console.log(this.copiaArrKardex);

    }, error => console.error(error));
  }

  public Buscar(){
    /* console.log(Tools.dateToString(this.ngFechaIngreso)); */
    const fecha1 = moment(Tools.dateToString(this.ngFechaIngreso));
    var fecha2 = moment('2021-11-24');
    /* console.log(fecha2.diff(fecha1, 'years'), ' dias de diferencia'); */
    //const fecha2 = Tools.dateToString(this.ngFechaIngreso);
    /* console.log(this.ngFechaIngreso); */
    

    this.copiaArrKardex = new Array<TablaKardex>();
    this.servicio.searchKardex(this.estado).subscribe((Response: any) =>
    {
      this.arrKardex = Response;
      console.log("Datos De Tabla Kardex ");
      console.log(this.arrKardex);
      this.arrKardex.forEach((row, index) =>{
        const fechaIngreso =  Tools.stringToDate(row.fecha_ingreso);
        var cntVacaciones: number;
        /*if (row.cas >= 1 && row.cas <= 4){
          cntVacaciones = 15;
        }else {
          if (row.cas >= 5 && row.cas < 10){
            cntVacaciones = 20; 
          }else {
            if (row.cas >= 10){
              cntVacaciones = 30;
            }else {
              cntVacaciones = 0;
            }
          }
        }*/
        var cntVacacionesDias = cntVacaciones + " dias"; 

          this.copiaArrKardex.push({
            id : row.id,
            ap_paterno: row.ap_materno,
            ap_materno: row.ap_materno,
            nombres: row.nombres,
            ci: row.ci,
            fecha_ingreso: Tools.dateToString(fechaIngreso, 2) ,
            cas: row.cas,
            cargo: row.cargo,
            item: row.item,
            cantidad_vacaciones: row.cantidad_vacaciones,
            total_dias_a_cuenta: row.total_dias_a_cuenta,
            queda: row.queda,
            indice: row.indice
          })
        });

        // corresponde: cntVacacionesDias,
        console.log("Array Kardex");
        console.log(this.copiaArrKardex);
    },error => console.error(error));



  }

  public botonPrueba(){

    console.log("Entra al boton Prueba");
    this.sntNotificacion.open(null, 'Es una Prueba de archivo de kardex');

  }

  public editar(){
    if(this.dgTablaKardex.getSelectedItem().length === 0){
      this.toastr.warning('Seleccione un item para editar', 'Mensaje');
      return;
    }else {
      new MsgSiapComponent(this.dialog).msgCustom(DialogEditarKardex,{
        id :this.dgTablaKardex.getSelectedItem()[0].id,
        ap_paterno:this.dgTablaKardex.getSelectedItem()[0].ap_paterno,
        ap_materno:this.dgTablaKardex.getSelectedItem()[0].ap_materno,
        nombres:this.dgTablaKardex.getSelectedItem()[0].nombres,
        ci:this.dgTablaKardex.getSelectedItem()[0].ci,
        fecha_ingreso:this.dgTablaKardex.getSelectedItem()[0].fecha_ingreso,
        cas:this.dgTablaKardex.getSelectedItem()[0].cas,
        cargo:this.dgTablaKardex.getSelectedItem()[0].cargo,
        item:this.dgTablaKardex.getSelectedItem()[0].item,      
      },
        result => {
          if(result.opcAction === 1){
            this.sntNotificacion.open(null, 'Un item de Kardex fue modificado');
            this.actualizarTabla();
          }
        }
      )
    }
  }

  public vacacion(){

    console.log("Sergio Datos");
    console.log(this.copiaArrKardex);
    if (this.dgTablaKardex.getSelectedItem().length === 0){
      this.toastr.warning('Seleccione un item para sacar vacacion', 'Mensaje');
      return;
    } else {
      new MsgSiapComponent(this.dialog).msgCustom(DialogACuentaVacacion, {
          item: this.dgTablaKardex.getSelectedItem()[0].item,
          id: this.dgTablaKardex.getSelectedItem()[0].id,
          queda: this.dgTablaKardex.getSelectedItem()[0].queda,
          a_cuenta: this.dgTablaKardex.getSelectedItem()[0].total_dias_a_cuenta,
          corresponde: this.dgTablaKardex.getSelectedItem()[0].cantidad_vacaciones
      }, result => {
          if(result.opcAction === 1){
              this.sntNotificacion.open(null, 'Un item de kardex saco una vacacion');
              this.actualizarTabla();
          }
      }) 
    }
  }

  public retiro(){
    if (this.dgTablaKardex.getSelectedItem().length === 0){
      this.toastr.warning('Seleccione un item para sacar retiro', 'Mensaje');
      return;
    } else {
      new MsgSiapComponent(this.dialog).msgCustom(DialogItemRetiro, {
        
      }, result => {
          if(result.opcAction === 1){
              this.sntNotificacion.open(null, 'Un item de kardex saco una vacacion');
          }
      }) 
    }
  }

  public eliminar(){
    if (this.dgTablaKardex.getSelectedItem().length === 0) {
      this.toastr.warning('Seleccione un item para eliminar un item de kardex', 'Mensaje');
      return;
    }else {
      new MsgSiapComponent(this.dialog).msgDialog({title: MsgSiapDefault.ALERT, message: '¿Esta seguro de eliminar el item seleccionado?'}, 'Si', action => {
        if(action === true){
          // TODO Sergio En la siguiente linea de codigo se manda el id Correspondiente para eliminar el archivo
            this.idEliminar = this.dgTablaKardex.getSelectedItem()[0].id;

            this.servicio.eliminarArchivoKArdex(this.idEliminar).subscribe((response: any) =>
            {
              if (response == 1){
                this.sntNotificacion.open(null, 'El item Kardex fue Eliminado con exito');
                this.actualizarTabla();
              }
            }, error => console.error(error));
        }
      });
    }
  }


  

}

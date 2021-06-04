import { Component, OnInit, ViewChild, ɵConsole } from '@angular/core';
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
import { DatosEnvioKardex } from 'src/app/interfaces/datos-envio-kardex';
// Importacion Para generar PDF

// import { PdfMakeWrapper , Txt, Columns, Table, Cell, Img } from 'pdfmake-wrapper';
import { PdfMakeWrapper , Txt, Columns, Table, Cell, Img } from 'pdfmake-wrapper';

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
export interface  Cargo {
  id: number;
  nom_cargo: string;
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

  public arrCargo =  new Array<Cargo>();
  public datosEnvioKardex: DatosEnvioKardex = {ap_paterno: '', ap_materno: '', nombre: '', ci: 0, estado: 0, fecha_ingreso: '', cas: 0}; 

  public arrDatosPrueba = [{id:1, nom:'Sergio'}, {id:2, nom:'Gary'},{id:1, nom:'Brenda'}];
  public filterPost = '';
  
  public arrKardex = new Array<TablaKardex>();   
  public copiaArrKardex = new Array<TablaKardex>();
  public arrPrueba:any;
  public idEliminar: any;
  public gestionI = null;
  public gestionF = null;
  // arrKardex.push()

                      /*  1: habilitado, 2: inhabilitado */ 
  public arrEstado = [ {id:1, estado: 'Activo'},{id:2, estado: 'Pasivo'} ];
  /* @ViewChild(SdgGridSelectionComponent) dgTablaArchivo: SdgGridSelectionComponent; */
  @ViewChild(GridSelectionComponent) dgTablaKardex: GridSelectionComponent;
  @ViewChild(SiapNotificationComponent)  sntNotificacion: SiapNotificationComponent;
  // @ViewChild(SiapNotificationComponent) sntNotificacion: SiapNotificationComponent;

  public dgTemplate: Array<SiapGridTemplate> = [
    {width: '4%', title: 'Nro', label: 'indice', description: 'Indice', align: 'left'},
    {width: '4%', title: 'Item', label: 'item', description: 'Item', align: 'left'},
    {width: '6.5%', title: 'Estado', label: 'estado', description: 'Estado', align: 'left'},
    {width: '10%', title: 'Paterno', label: 'ap_paterno', description: 'Paterno', align: 'left'},
    {width: '10%', title: 'Materno', label: 'ap_materno', description: 'Materno', align: 'left'},
    {width: '10%', title: 'Nombres', label: 'nombre', description: 'Nombre', align: 'left'},
    {width: '8.5%', title: 'Cargo', label: 'cargo', description: 'Cargo', align: 'left'},
    {width: '8%', title: 'CI', label: 'ci', description: 'CI', align: 'left'},
    {width: '8%', title: 'Ingreso', label: 'fecha_ingreso', description: 'Ingreso', align: 'left'},
    {width: '4%', title: 'CAS', label: 'cas', description: 'Certificado de Calificación Unica', align: 'left'},
    {width: '6%', title: 'Pertenece', label: 'corresponde', description: 'Corresponde dias de Vacación', align: 'left'},
    {width: '5%', title: 'A cuenta', label: 'a_cuenta_i', description: 'A cuenta', align: 'left'},
    {width: '5%', title: 'Queda', label: 'queda_i', description: 'Queda', align: 'left'},
    {width: '5%', title: 'A Cuenta', label: 'a_cuenta_f', description: 'Queda', align: 'left'},
    {width: '5%', title: 'Queda', label: 'queda_f', description: 'Queda', align: 'left'},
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


  constructor(private servicio: ConeccionServicioService, 
             private toastr: ToastrService, 
             public dialog: MatDialog, 
             public snbMensaje: MatSnackBar){

  }

  ngOnInit(): void {
    //var fecha1 = '2016-07-12';
    //var fecha2 = '2016-08-01';
    this.actualizarTabla();

    // TODO Sergio Carga de datos en cargos de sistema
    this.arrCargo.push({id:1,nom_cargo:'Jefe de Sistemas'});
    this.arrCargo.push({id:1,nom_cargo:'Jefe de Activos Fijos'});
    this.arrCargo.push({id:1,nom_cargo:'Jefe de comunicacion'});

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
        console.log("tabla kardex " );
        
        this.arrKardex = usersFromAPI;
        console.log(this.arrKardex );

        this.gestionI = this.arrKardex[0].gestionI; 
        this.gestionF = this.arrKardex[0].gestionF;
        console.log("Datos De Tabla Kardex ");
        console.log(this.arrKardex);

    }, error => console.error(error));
  }

  /*
    TODO: Sergio Morga
    DATE: 21-05-2021
  */
  public Buscar(){
    /* console.log(Tools.dateToString(this.ngFechaIngreso)); */
    const fecha1 = moment(Tools.dateToString(this.ngFechaIngreso));
    var fecha2 = moment('2021-11-24');
    /* console.log(fecha2.diff(fecha1, 'years'), ' dias de diferencia'); */
    //const fecha2 = Tools.dateToString(this.ngFechaIngreso);
    /* console.log(this.ngFechaIngreso); */
    
    
    /* Interface de Datos envio Kardex */
    this.datosEnvioKardex.ap_paterno = this.ngPaterno;
    this.datosEnvioKardex.ap_materno = this.ngMaterno;
    this.datosEnvioKardex.ci =  this.ngCI;
    this.datosEnvioKardex.nombre =  this.ngNombre;
    this.datosEnvioKardex.estado = this.estado;
    this.datosEnvioKardex.cas = this.ngCAS;

    // TODO Sergio DatetoString 
    this.datosEnvioKardex.fecha_ingreso = Tools.dateToString(this.ngFechaIngreso,2);
    console.log("Datos kardex ");
    console.log(this.datosEnvioKardex);
    console.log('Paterno: ' +  this.datosEnvioKardex.ap_paterno + 
                ' Materno ' + this.datosEnvioKardex.ap_materno + 
                ' Nombre ' +  this.datosEnvioKardex.nombre + 
                ' CI ' + this.datosEnvioKardex.ci + 
                ' Estados ' +  this.datosEnvioKardex.estado +
                ' Fecha Ingreso ' + this.datosEnvioKardex.fecha_ingreso);

    this.copiaArrKardex = new Array<TablaKardex>();
    /* TODO Sergio Datos nuevos */

    this.servicio.searchKardex(this.datosEnvioKardex).subscribe((Response: any) =>
    {
      this.arrKardex = Response;
      console.log("Tabla de busqueda de kardex Prueba ");
      console.log(this.arrKardex);
      /*this.arrKardex.forEach((row, index) =>{
        const fechaIngreso =  Tools.stringToDate(row.fecha_ingreso);
        var cntVacaciones: number;
        var cntVacacionesDias = cntVacaciones + " dias"; 
        var estadoLiteral = '';
        estadoLiteral = row.estado === '1' ? "Activo": "Inactivo";
          this.copiaArrKardex.push({
            id : row.id,
            ap_paterno: row.ap_paterno,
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
            indice: row.indice,
            estado: estadoLiteral
          })
        });*/

        // corresponde: cntVacacionesDias,
        /* console.log("Array Kardex");
        console.log(this.copiaArrKardex); */
    },error => console.error(error));



  }

  public clearDate(){
    /*
      Limpieza de filtros
    */ 
    this.ngFechaIngreso = '';
    this.ngPaterno = '';
    this.ngMaterno = '';
    this.ngNombre = '';
    this.ngCI = '';
    this.ngCAS = '';
    this.estado = 0;
    this.sntNotificacion.open(null, 'Se limpio filtros de busqueda');

  }
  public botonPrueba() {

    console.log("Entra al boton Prueba");
    this.sntNotificacion.open(null, 'Es una Prueba de archivo de kardex');

  }

  public editar() {
    console.log("Cuando se manda " + this.dgTablaKardex.getSelectedItem()[0].fecha_ingreso);
    console.log("Cuando se transforma");
    var fecha = Tools.stringToDate(this.dgTablaKardex.getSelectedItem()[0].fecha_ingreso);
    console.log(fecha);
    /*fecha = Tools.dateToString(fecha, 2);
    console.log(fecha);*/
    //const fechaIngreso =  Tools.stringToDate(row.fecha_ingreso);
    console.log("Dato ingresado del ID");
    console.log(this.dgTablaKardex.getSelectedItem()[0].id);
    if(this.dgTablaKardex.getSelectedItem().length === 0){
      this.toastr.warning('Seleccione un item para editar', 'Mensaje');
      return;
    }else {
      new MsgSiapComponent(this.dialog).msgCustom(DialogEditarKardex,{
        
        id :this.dgTablaKardex.getSelectedItem()[0].id,
        ap_paterno:this.dgTablaKardex.getSelectedItem()[0].ap_paterno,
        ap_materno:this.dgTablaKardex.getSelectedItem()[0].ap_materno,
        nombres:this.dgTablaKardex.getSelectedItem()[0].nombre,
        ci:this.dgTablaKardex.getSelectedItem()[0].ci,
        fecha_ingreso:fecha,
        cas:this.dgTablaKardex.getSelectedItem()[0].cas,
        cargo:this.dgTablaKardex.getSelectedItem()[0].cargo,
        idCargo: this.dgTablaKardex.getSelectedItem()[0].idcargo,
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

  public vacacion() {
    console.log("Sergio Datos");
    console.log(this.arrKardex);
    if (this.dgTablaKardex.getSelectedItem().length === 0){
      this.toastr.warning('Seleccione un item para sacar vacacion', 'Mensaje');
      return;
    } else {
      if(this.dgTablaKardex.getSelectedItem()[0].queda == 0){
        this.toastr.warning('No puede Sacar Vacacion por que no cuenta con dias disponibles', 'Mensaje');
      }else {
        new MsgSiapComponent(this.dialog).msgCustom(DialogACuentaVacacion, {
          item: this.dgTablaKardex.getSelectedItem()[0].item,
          id: this.dgTablaKardex.getSelectedItem()[0].id,                  
          corresponde: this.dgTablaKardex.getSelectedItem()[0].corresponde,
          ci: this.dgTablaKardex.getSelectedItem()[0].ci,
          queda_f: this.dgTablaKardex.getSelectedItem()[0].queda_f,
          queda_i: this.dgTablaKardex.getSelectedItem()[0].queda_i,
          a_cuenta_i: this.dgTablaKardex.getSelectedItem()[0].a_cuenta_i,
          a_cuenta_f: this.dgTablaKardex.getSelectedItem()[0].a_cuenta_f,
          gestion_f: this.dgTablaKardex.getSelectedItem()[0].gestionF,
          gestion_i: this.dgTablaKardex.getSelectedItem()[0].gestionI,        
      }, result => {
          if(result.opcAction === 1){
              this.sntNotificacion.open(null, 'Un item de kardex saco una vacacion');
              // this.Buscar();

              this.actualizarTabla();
          }
      });
      }
       
    }
  }

  public retiro(){
    if (this.dgTablaKardex.getSelectedItem().length === 0){
      this.toastr.warning('Seleccione un item para inhabilitar', 'Mensaje');
      return;
    } else {
      console.log("Datos ");
      console.log(this.dgTablaKardex.getSelectedItem()[0].estado);
      if(this.dgTablaKardex.getSelectedItem()[0].estado === "Inactivo"){
        this.toastr.info("Este Item ya esta desabilitado");
        return;
      }else {
        new MsgSiapComponent(this.dialog).msgCustom(DialogItemRetiro, {
          id: this.dgTablaKardex.getSelectedItem()[0].id,
          item: this.dgTablaKardex.getSelectedItem()[0].item,
          estado: this.dgTablaKardex.getSelectedItem()[0].estado
        }, result => {
            if(result.opcAction === 1){
                this.sntNotificacion.open(null, 'Un item Fue Inabilitado ');
                this.actualizarTabla();
            }
        });
      }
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


  public async imprimir()
  {
    const pdf = new PdfMakeWrapper();
    pdf.add(
      new Txt(' ').bold().end
    );
    pdf.pageSize('letter');
    
    pdf.add(
      new Table([
        [
          [
            new Txt('').bold().alignment('center').color('white').end,
            ],
          [
            new Txt("Fecha: " + "12/04/2021").fontSize(9).alignment('right').end
            ]
       
          ]
    ]).layout('noBorders').widths([440,80]).end
    );

    pdf.add(
      new Table([
        [
          await new Img('./assets/fotoLogoSedegesPDF.jpg').fontSize(10).build(),
                new Table([
                  [
                    new Txt('GOBIERNO AUTONOMO DEPARTAMENTAL DE LA PAZ').bold().alignment('center').end,
                    ],
                  [
                    new Txt(' SERVICIO DEPARTAMENTAL DE GESTION SOCIAL ').bold().alignment('center').end
                    ]
              ]).layout('noBorders').widths([400]).end
          ]
    ]).layout('noBorders').widths([60,460]).end
    );

    pdf.add(
      new Table([
        [
                new Table([
                  [
                    new Txt('KARDEX/RRHH').bold().alignment('center').end,
                    ],
                  [
                    new Txt('REPORTE MENSUAL MES  ').bold().alignment('center').end
                    ]
              ]).layout('noBorders').widths([400]).end
          ]
    ]).layout('noBorders').widths([60,460]).end
    );

    pdf.create().open();

  }

  public validaSoloNumeros(event): boolean {
    return /[\-0-9]/.test(event.key);
  }

  public pruebaMoment() {

    var fecha1 = moment('2015-11-24');
    var fecha2 = moment('2021-10-24');
    console.log("Fecha 1: " + fecha1 + " Fecha 2: " +  fecha2 );
    console.log("Esta es la fecha ya con la diferencia");

    console.log(fecha2.diff(fecha1, 'years'), ' dias de diferencia');
    
   let date: Date = new Date();
   console.log("Fecha de hoy = " + date); 
   var fechaHoy = Tools.dateToString(date, 2);
   console.log("Esta es la Fecha de hoy " + fechaHoy);
  }


}

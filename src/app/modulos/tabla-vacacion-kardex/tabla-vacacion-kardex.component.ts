import { Component, OnInit, ViewChild } from '@angular/core';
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
import { DatosEnvioKardex } from 'src/app/interfaces/datos-envio-kardex';
import { TablaSacarVacacion } from 'src/app/interfaces/tabla-sacar-vacacion';
// Importación para impresiones en PDF
import { PdfMakeWrapper , Txt, Columns, Table, Cell, Img } from 'pdfmake-wrapper';

@Component({
  selector: 'app-tabla-vacacion-kardex',
  templateUrl: './tabla-vacacion-kardex.component.html',
  styleUrls: ['./tabla-vacacion-kardex.component.css']
})
export class TablaVacacionKardexComponent implements OnInit {

  public ngCI: number;
  //public arrKardex = [];
  public arrKardex = new Array<TablaSacarVacacion>(); 
  public copiaArrKardex = new Array<TablaSacarVacacion>();   
  public dgTemplate: Array<SiapGridTemplate> = [
    {width: '4%', title: 'Nro', label: 'indice', description: 'Indice', align: 'left'},
    {width: '6%', title: 'Nombre', label: 'nombre', description: 'Nombre', align: 'left'},
    {width: '6%', title: 'Ap Paterno', label: 'ap_paterno', description: 'Apellido Paterno', align: 'left'},
    {width: '6%', title: 'Ap MAterno', label: 'ap_paterno', description: 'Apellido Materno', align: 'left'},
    {width: '6%', title: 'fecha del ', label: 'fecha_del', description: 'Fecha del', align: 'left'},
    {width: '6%', title: 'Fecha Hasta', label: 'fecha_hasta', description: 'Fecha Hasta', align: 'left'},
    {width: '6%', title: 'Fecha Solicitud', label: 'fecha_solicitud', description: 'Fecha de Solicitud', align: 'left'},
    {width: '5%', title: 'Total dias', label: 'queda', description: 'Total dias Queda', align: 'left'},
    {width: '6%', title: 'Fecha de Incorporacion', label: 'fecha_incorporacion', description: 'Fecha de incorporacion', align: 'left'},
  ];

  public dgTemplateMobile: SiapGridTemplateMobile = {
    LT: 'indice',
    LTLabel: 'Indice: ',
    LB: 'ap_paterno',
    LBLabel: 'Paterno: ',
    RT: 'ap_materno',
    RTLabel : 'Materno: ',
    RB: 'nombre',
    RBLabel: 'Nombre: ',
    LTBotomI: 'fecha_del',
    LTLabelBotomI: 'Fecha del: ',
    RTBotomD: 'fecha_solicitud',
    RTLabelBotomD: 'Fecha de solicitud: '
  };

  @ViewChild(GridSelectionComponent) dgTablaKardex: GridSelectionComponent;
  @ViewChild(SiapNotificationComponent)  sntNotificacion: SiapNotificationComponent;
  
  constructor(private servicio: ConeccionServicioService, 
    private toastr: ToastrService, 
    public dialog: MatDialog, 
    public snbMensaje: MatSnackBar) { 

  }

  public buscar(){
    
    this.copiaArrKardex = new Array<TablaSacarVacacion>();
    if (this.ngCI){
      this.servicio.buscarVacacionCI(this.ngCI).subscribe((usersFromAPI: TablaSacarVacacion[]) => 
      {
        this.copiaArrKardex = usersFromAPI;

        /*this.gestionI = this.arrKardex[0].gestionI; 
        this.gestionF = this.arrKardex[0].gestionF;*/
        console.log("Datos De Tabla Kardex ");
        console.log(this.copiaArrKardex);

      }, error => console.error(error));
    }else {
      this.toastr.success('No hay ninguna CI en el cuadro de texto', 'Mensaje');
      console.log("NO se encontro datos");
    }
       // this.copiaArrKardex = new Array<TablaKardex>();
    
  }

  /* 
    @author Sergio Morga
    @date 12-05-2021
    @description esta funcion  realiza la impresion del reporte 
  */
  public async imprimir() {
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
            new Txt("Fecha: " + "12/05/2021").fontSize(9).alignment('right').end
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
                    ],
                  [
                    new Txt(' KARDEX/RRHH ').bold().alignment('center').end
                    ],
                  [
                    new Txt(' REPORTE MENSUAL ').bold().alignment('center').end
                    ]
              ]).layout('noBorders').widths([400]).end
          ]
    ]).layout('noBorders').widths([60,460]).end
    );

    pdf.add(
      new Txt(' ').bold().end
    );


    pdf.add(
      new Table([
        [ new Txt('Nro').alignment('left').fontSize(9).color('red').end,
          new Txt('Nombre').alignment('left').fontSize(9).color('red').end,
          new Txt('Apellido Paterno').alignment('left').fontSize(9).color('red').end,
          new Txt('Apellido Materno').alignment('left').fontSize(9).color('red').end,
          new Txt('Fecha del ').alignment('left').fontSize(9).color('red').end,
          new Txt('Fecha hasta').alignment('left').fontSize(9).color('red').end,
          new Txt('Fecha Solicitud').alignment('left').fontSize(9).color('red').end,
          new Txt('Total dias').alignment('left').fontSize(9).color('red').end,
          new Txt('Retorno ').alignment('left').fontSize(9).color('red').end,
        ],
    ]).widths([25, 45, 60, 80, 50, 50, 50, 40, 60]).end
    );
  
    this.copiaArrKardex.forEach(row => {
      pdf.add(
        new Table([
          [ new Txt(String(row.indice)).alignment('left').fontSize(9).end,
            new Txt(row.nombre +'').alignment('left').fontSize(9).end,
            new Txt(row.ap_paterno +'').alignment('left').fontSize(9).end,
            new Txt(row.ap_materno +'').alignment('left').fontSize(9).end,
            new Txt(row.fecha_del +'').alignment('left').fontSize(9).end,
            new Txt(row.fecha_hasta +'').alignment('left').fontSize(9).end,
            new Txt(row.fecha_solicitud +'').alignment('left').fontSize(9).end,
            new Txt(row.a_cuenta +'').alignment('left').fontSize(9).end,
            new Txt(row.fecha_incorporacion +'').alignment('left').fontSize(9).end,
          ],
      ]).widths([25, 45, 60, 80, 50, 50, 50, 40, 60]).end
      );
    });

    pdf.create().open();
  }

  public validaSoloNumeros(event): boolean {
    return /[\-0-9]/.test(event.key);
  }
  ngOnInit(): void {
  }

}

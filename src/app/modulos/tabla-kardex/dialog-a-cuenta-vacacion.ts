import { OnInit, Inject, ViewChild, Component, ViewChildren, QueryList } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatInput } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from  '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service';
/*import { TablaUnidad } from '../../interfaces/tabla-unidad'*/
import { ToastrService } from 'ngx-toastr';
import { Tools } from '../../tool/tools';


export interface Gestion {
    id: number,
    gestion: number
  }
  

@Component({
  // tslint:disable-next-line:component-selector
  selector: 'dialog-a-cuenta-vacacion',
  templateUrl: './dialog-a-cuenta-vacacion.html',
  styleUrls: ['./dialog-a-cuenta-vacacion.css']
  //providers: [SiapHttpService]
})
// tslint:disable-next-line:component-class-suffix
export class DialogACuentaVacacion implements OnInit {
  public loading = false;
  // public objSistema: ObjectSistema;
  // public validator = new SiapValidator();

  public arrGestionesS = new Array<Gestion>();
  public formDatosVacacion: FormGroup;

  @ViewChildren(MatInput) arrTxt: QueryList<MatInput>;
// @ViewChild(SiapGridSelection) dgImpuestos: SiapGridSelection;
  constructor(public dialogRef: MatDialogRef<DialogACuentaVacacion>,
              @Inject(MAT_DIALOG_DATA) public data: any,
             // private service: SiapHttpService,
              public snbMensaje: MatSnackBar,
              private fb: FormBuilder,
              private servicio: ConeccionServicioService,
              private toastr: ToastrService)
            {
                this.formDatosVacacion = this.fb.group({
                id : new FormControl('', [Validators.required]),
                fecha_solicitud: new FormControl('', [Validators.required]),
                total_dias: new FormControl('', [Validators.required]),
                gestion: new FormControl('', [Validators.required]),
                fecha_del: new FormControl('', [Validators.required]),
                fecha_hasta: new FormControl('', [Validators.required]),
                fecha_incorporacion: new FormControl('', [Validators.required]),
                item: new FormControl('')
    });
  }

  ngOnInit(): void {    
    this.formDatosVacacion.get('item').setValue(this.data.item);
    this.formDatosVacacion.get('id').setValue(this.data.id);

    console.log("Datos recibidos para cargar la vacacion");
    
    console.log("Datos recibidos");
    console.log(this.data.queda);
    console.log(this.data.a_cuenta);
    console.log(this.data.corresponde);
    
    //this.formDatosVacacion.get('fecha_solicitud').setValue(Tools.stringToDate((this.formDatosVacacion.get('fecha_solicitud'), 1)));

    console.log(this.formDatosVacacion.value);

   /*  for (let i = 1; i <= 50; i++){  
       this.arrGestionesS.push({id:i, gestion:i});
    }*/
    /* this.formDatosVacacion.get('nroCarpeta').setValue(this.data.idCarpeta); */

   /* console.log("Datos Fecha");
    console.log(this.data.fecha_ingreso);
    console.log(this.data.cas);

    this.formDatosVacacion.get('id').setValue(this.data.id);
    this.formDatosVacacion.get('ap_paterno').setValue(this.data.ap_paterno);
    this.formDatosVacacion.get('ap_materno').setValue(this.data.ap_materno);
    this.formDatosVacacion.get('nombres').setValue(this.data.nombres);
    this.formDatosVacacion.get('ci').setValue(this.data.ci);
    this.formDatosVacacion.get('fecha_ingreso').setValue(Tools.stringToDate(this.data.fecha_ingreso));
    this.formDatosVacacion.get('cas').setValue(this.arrGestionesS[this.data.cas-1].id);
    this.formDatosVacacion.get('cargo').setValue(this.data.cargo);
    this.formDatosVacacion.get('item').setValue(this.data.item);*/
  }

 
 public grabar(): void {
    // console.log(this.formDatosVacacion.value);
    if (this.formDatosVacacion.invalid) {
      console.log(this.formDatosVacacion.value);
      this.toastr.warning('Algunos datos no fueron seleccionados', 'Error');
      return;
    }


    if (this.data.queda < this.formDatosVacacion.get('total_dias').value){
      this.toastr.warning('Sobrepaso el limite de vacaciones', 'Error');
      return;
    }

    this.formDatosVacacion.get('fecha_solicitud').setValue(Tools.dateToString(this.formDatosVacacion.get('fecha_solicitud').value,2));
    this.formDatosVacacion.get('fecha_del').setValue(Tools.dateToString(this.formDatosVacacion.get('fecha_del').value,2));
    this.formDatosVacacion.get('fecha_hasta').setValue(Tools.dateToString(this.formDatosVacacion.get('fecha_hasta').value,2));
    this.formDatosVacacion.get('fecha_incorporacion').setValue(Tools.dateToString(this.formDatosVacacion.get('fecha_incorporacion').value,2));
    console.log(this.formDatosVacacion.value);
    this.servicio.takeHoliday(this.formDatosVacacion.value).subscribe((userFromApi: any)=>
    {
      this.onCancelarClick(userFromApi = 1 ? 1 : 2, userFromApi);
    }, error =>console.error(error));

     
  }

  public validaSoloNumeros(event): boolean {
    return /[\-0-9]/.test(event.key);
  }
  
  /*public grabarFn(self: this, re) {
    if (re) {
      self.onCancelarClick(self.data.id ? 2 : 1, re.id);
    }
  }*/

  /**
   * Acción al cerrar el diálogo
   * @param opcAction 1: Adicionar, 2: Modificar
   * @param id
   */
  public onCancelarClick(opcAction: number, id?: number): void {
    this.dialogRef.close({opcAction: opcAction, id: id});
  }

  public getErrorMensaje(campo: string) {
    let message = '';
    if (this.formDatosVacacion.get(campo).hasError('required')) {
      message = 'Éste es un campo obligatorio';
    }
    return message;
  }
}

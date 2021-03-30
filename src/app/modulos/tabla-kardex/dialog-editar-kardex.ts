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
  selector: 'dialog-editar-kardex',
  templateUrl: './dialog-editar-kardex.html',
  styleUrls: ['./dialog-editar-kardex.css']
  //providers: [SiapHttpService]
})
// tslint:disable-next-line:component-class-suffix
export class DialogEditarKardex implements OnInit {
  public loading = false;
  // public objSistema: ObjectSistema;
  // public validator = new SiapValidator();

  public arrGestionesS = new Array<Gestion>();
  public formDatosKardex: FormGroup;

  @ViewChildren(MatInput) arrTxt: QueryList<MatInput>;
// @ViewChild(SiapGridSelection) dgImpuestos: SiapGridSelection;
  constructor(public dialogRef: MatDialogRef<DialogEditarKardex>,
              @Inject(MAT_DIALOG_DATA) public data: any,
             // private service: SiapHttpService,
              public snbMensaje: MatSnackBar,
              private fb: FormBuilder,
              private servicio: ConeccionServicioService,
              private toastr: ToastrService)
            {
                this.formDatosKardex = this.fb.group({
                id : new FormControl('', [Validators.required]),
                ap_paterno: new FormControl('', [Validators.required]),
                ap_materno: new FormControl('', [Validators.required]),
                nombres: new FormControl('', [Validators.required]),
                ci: new FormControl('', [Validators.required]),
                fecha_ingreso: new FormControl('', [Validators.required]),
                cas: new FormControl('', [Validators.required]),
                cargo: new FormControl('', [Validators.required]),
                item: new FormControl('', [Validators.required]),
                
    });
  }

  ngOnInit(): void {

    
    for (let i = 1; i <= 50; i++){
       this.arrGestionesS.push({id:i, gestion:i});
    }
    /* this.formDatosKardex.get('nroCarpeta').setValue(this.data.idCarpeta); */

    console.log("Datos Fecha");
    console.log(this.data.fecha_ingreso);
    console.log(this.data.cas);

    this.formDatosKardex.get('id').setValue(this.data.id);
    this.formDatosKardex.get('ap_paterno').setValue(this.data.ap_paterno);
    this.formDatosKardex.get('ap_materno').setValue(this.data.ap_materno);
    this.formDatosKardex.get('nombres').setValue(this.data.nombres);
    this.formDatosKardex.get('ci').setValue(this.data.ci);
    this.formDatosKardex.get('fecha_ingreso').setValue(Tools.stringToDate(this.data.fecha_ingreso));
    this.formDatosKardex.get('cas').setValue(this.arrGestionesS[this.data.cas-1].id);
    this.formDatosKardex.get('cargo').setValue(this.data.cargo);
    this.formDatosKardex.get('item').setValue(this.data.item);
  }

 
 public grabar(): void {
    // console.log(this.formDatosKardex.value);
    if (this.formDatosKardex.invalid) {
        this.toastr.warning('No selecciono ningun dato', 'Error');
      return;
    }

    this.servicio.editarKardex(this.formDatosKardex.value).subscribe((userFromApi: any)=>
    {
        // console.log("Entra en la respuesta del Update");
        // console.log(userFromApi);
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
    if (this.formDatosKardex.get(campo).hasError('required')) {
      message = 'Éste es un campo obligatorio';
    }
    return message;
  }
}

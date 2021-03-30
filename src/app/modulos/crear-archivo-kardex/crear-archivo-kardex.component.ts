import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { ConeccionServicioService } from 'src/app/servicio/coneccion-servicio.service'

export interface Gestion {
  id: number,
  gestion: number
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
@Component({
  selector: 'app-crear-archivo-kardex',
  templateUrl: './crear-archivo-kardex.component.html',
  styleUrls: ['./crear-archivo-kardex.component.css']
})
export class CrearArchivoKardexComponent implements OnInit {

  public arrGestionesS = new Array<Gestion>();
  public formKardex: FormGroup;
  // public 
  constructor(private router: Router, private servicio: ConeccionServicioService, private toastr: ToastrService, public fb: FormBuilder) { 
    this.formKardex = this.fb.group({
      paterno: new FormControl('', [Validators.required]),
      materno: new FormControl('', [Validators.required]),
      nombres: new FormControl('', [Validators.required]),
      item: new FormControl('', [Validators.required]),
      cargo: new FormControl('', [Validators.required]),
      ci: new FormControl('', [Validators.required]),
      FechaIngreso: new FormControl('', [Validators.required]),
      // El CAS =  Certificado de Calificacion Unica 
      cas: new FormControl('', [Validators.required])
    });
  }

  ngOnInit(): void {
    var datoGestion = 0;
    for (let i = 0; i < 50; i++){
        datoGestion = datoGestion + 1;
       this.arrGestionesS.push({id:i, gestion:datoGestion});
    }
  }

  public anadirArchivoKardex()
  {
    if(this.formKardex.invalid){
      this.toastr.warning('No ingreso algunos Datos', 'Error');
      return;
    }

    this.servicio.anadirArchivoKardex(this.formKardex.value).subscribe((response:DetalleKardex)=>{
        if(response){
          this.toastr.success('Los datos se añadieron correctamente', 'Mensaje');
          // TODO Limpieza de datos despues de que se grabaron correctamente
          //  Se realiza esta accion por que esta accion con las que se realiza la prueba  
          this.formKardex.get('paterno').setValue('');
          this.formKardex.get('materno').setValue('');
          this.formKardex.get('nombres').setValue('');
          this.formKardex.get('item').setValue('');
          this.formKardex.get('cargo').setValue(''),
          this.formKardex.get('FechaIngreso').setValue('');
          this.formKardex.get('cas').setValue('');
          this.formKardex.get('ci').setValue('');

          this.router.navigate(['/menu',3]);
        }
    }, error => console.error(error));

  }


  public validaSoloNumeros(event): boolean {
    return /[\-0-9]/.test(event.key);
  }
  public getErrorMensaje(campo: string){
    let mensaje = '';
    if (this.formKardex.get(campo).hasError('required')){
        mensaje = 'Este es un campo Obligatorio';
    }
    return mensaje;
  } 
}

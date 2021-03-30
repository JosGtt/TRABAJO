import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, NavigationExtras } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-sesion',
  templateUrl: './sesion.component.html',
  styleUrls: ['./sesion.component.css']
})
export class SesionComponent implements OnInit {
  public item: number;
  public formLogin: FormGroup;
  constructor(private router: Router,public fb: FormBuilder, private toastr: ToastrService) { 
    this.formLogin = this.fb.group({
      usuario: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required])
    });
    // TODO Sergio Morga
  
  }

  ngOnInit(): void {
  }



  public verificarLogin(){
    console.log("Emtra");
    console.log(this.formLogin.value);
    if(this.formLogin.invalid){
      this.toastr.error('Datos incorrectos', 'Error');
      return;
    }

    if(this.formLogin.get('usuario').value == "Liliana" && this.formLogin.get('password').value == "123456" ){
      this.router.navigate(['/menu']);
    }else {
      this.toastr.error('El Usuario o la contraseña no es correcta', 'Error');
    }


  }

  public getErrorMensaje(campo: string){
    let mensaje = '';
    if (this.formLogin.get(campo).hasError('required')){
      mensaje = 'Este es un campo Obligatorio';
    }
    return mensaje;
  }

}

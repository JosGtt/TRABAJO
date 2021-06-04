import { Component, OnInit, ViewChild } from '@angular/core';
import { SiapNotificationComponent } from 'src/app/lib/siap-notification/siap-notification.component';
import { Router, ActivatedRoute } from '@angular/router';
import { FnParam } from '@angular/compiler/src/output/output_ast';
@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  public item:number;

  @ViewChild(SiapNotificationComponent) sntNotificacion: SiapNotificationComponent;
  constructor(private router: Router,
              private route: ActivatedRoute
              ) { 

    this.route.paramMap.subscribe(param =>{
      if(param.has('swCambio')){
        this.item = Number(param.get('swCambio'))
      }else {
        console.log("Primera vez iniciado");
      }
    });

    switch(this.item){
      case 1: this.bienvenida(); break;
      case 2: this.crearUsuarioKardex(); break;
      case 3: this.verTablaKardex(); break;
      case 4: this.verTablaVacaciones(); break;
      default: this.bienvenida(); break;

    }
  }

  ngOnInit(): void {
  }

  public bienvenida(){
    this.item = 1;
  }

  public crearUsuarioKardex(){
    this.item = 2;
    console.log("Entra a Crear Usuario Kardex");
  }

  public verTablaKardex(){
    this.item = 3;
    console.log("Entra a ver tabla Kardex");
  }

  public verTablaVacaciones(){
    this.item = 4;

  }

  cerrar(){
    this.router.navigate(['/sesion']);
  }
}

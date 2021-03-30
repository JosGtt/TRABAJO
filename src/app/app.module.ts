import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { MatToolbarModule } from '@angular/material/toolbar';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
// MatFormField debe contener MatInputModule
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { MatButtonModule } from '@angular/material/button';
// Importaciones para formularios Reactivos
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; 
// Instalar Toast->   // npm install ngx-toastr --save
// Tambien ->         // npm install @angular/animations --save
import { ToastrModule } from 'ngx-toastr';
import { SesionComponent } from './modulos/sesion/sesion.component';
import { TablaKardexComponent } from './modulos/tabla-kardex/tabla-kardex.component';
import { CrearArchivoKardexComponent } from './modulos/crear-archivo-kardex/crear-archivo-kardex.component';
import { MenuComponent } from './modulos/menu/menu.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { SiapNotificationComponent } from './lib/siap-notification/siap-notification.component'; 
import { MatSelectModule } from '@angular/material/select';

// Importaciones para Fecha Utilizar los dos 
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
// Tabla para Datos de Kardex
import { SdgGridSelectionComponent } from './lib/sdg-grid-selection/sdg-grid-selection.component';
import { GridSelectionComponent } from './lib/grid-selection/grid-selection.component';
import { MatListModule } from '@angular/material/list';
// Para Coneccion servicio para el Back 
import { HttpClientModule } from '@angular/common/http';
import { ConeccionServicioService } from '././servicio/coneccion-servicio.service'; 

// Actualizacion de rutas
import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { MsgSiapComponent } from './lib/msg-siap/msg-siap.component';

// TODO Sergio Forman Parte del msgSiap
import { DialogMessage, DialogSelectionOptions, DialogOptions } from './lib/msg-siap/msg-siap.component';
import { DialogEditarKardex  } from './modulos/tabla-kardex/dialog-editar-kardex';
import { DialogACuentaVacacion } from './modulos/tabla-kardex/dialog-a-cuenta-vacacion'; 
import { DialogItemRetiro } from './modulos/tabla-kardex/dialog-item-retiro';

import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';


@NgModule({
  declarations: [
    AppComponent,
    SesionComponent,
    TablaKardexComponent,
    MenuComponent,
    SiapNotificationComponent,
    CrearArchivoKardexComponent,
    SdgGridSelectionComponent,
    GridSelectionComponent,
    MsgSiapComponent,
    DialogMessage,
    DialogSelectionOptions,
    DialogOptions,
    DialogEditarKardex,
    DialogACuentaVacacion,
    DialogItemRetiro
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatToolbarModule,
    BrowserAnimationsModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatMenuModule,
    MatDividerModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSlideToggleModule,
    MatListModule,
    HttpClientModule,
    MatTooltipModule,
    MatSnackBarModule,
    ToastrModule.forRoot({
      positionClass: 'toast-bottom-center'
    })
  ],
  providers: [ConeccionServicioService, {provide: LocationStrategy, useClass: HashLocationStrategy}],
  bootstrap: [AppComponent]
})
export class AppModule { }


import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importante para que funcionen los *ngIf y *ngFor
import { WeatherComponent } from './weather.component';

@NgModule({
  declarations: [
    WeatherComponent // Registramos el componente aquí
  ],
  imports: [
    CommonModule // Le damos herramientas básicas de Angular
  ],
  exports: [
    WeatherComponent // ¡ESTO ES LO MÁS IMPORTANTE! Permite usar <app-weather> en otros lados
  ]
})
export class WeatherModule { }
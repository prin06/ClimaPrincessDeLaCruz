import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; 

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ServiceWorkerModule } from '@angular/service-worker';

// Firebase
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import {
  provideFirestore,
  getFirestore,
} from '@angular/fire/firestore';
import { enableMultiTabIndexedDbPersistence } from 'firebase/firestore';

// 1. IMPORTAMOS EL MÓDULO, NO EL COMPONENTE
// Esto es lo que permite que la arquitectura sea como la de tu profesor
import { WeatherModule } from './weather/weather.module';

@NgModule({
  declarations: [
    AppComponent
    // 2. IMPORTANTE: El WeatherComponent SE BORRA DE AQUÍ.
    // Un componente no puede estar en dos declaraciones (AppModule y WeatherModule).
  ],
  imports: [
    BrowserModule,
    FormsModule, 
    AppRoutingModule,
    WeatherModule, // 3. AGREGAMOS EL MÓDULO AQUÍ para activar la etiqueta <app-weather>
    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000'
    }),
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: "AIzaSyDU0qbQy7Xyj8o_C8zBypGXNVRPEJLgn18",
        authDomain: "pwa-2026-40fc0.firebaseapp.com",
        projectId: "pwa-2026-40fc0",
        storageBucket: "pwa-2026-40fc0.firebasestorage.app",
        messagingSenderId: "394027970835",
        appId: "1:394027970835:web:8bf2f1554201c216b46ae6"
      }),
    ),
    provideFirestore(() => {
      const firestore = getFirestore();
      enableMultiTabIndexedDbPersistence(firestore).catch((err) =>
        console.error('Persistence failed', err),
      );
      return firestore;
    }),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
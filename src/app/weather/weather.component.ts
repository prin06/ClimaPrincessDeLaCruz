import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../weather.service';

@Component({
  selector: 'app-weather',
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css']
})
export class WeatherComponent implements OnInit {
  loading: boolean = false;
  error: string = '';
  latitude: number | null = null;
  longitude: number | null = null;
  pronosticoPorHora: any[] = [];

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    this.requestDeviceLocation();
  }

  private requestDeviceLocation(): void {
    if (!navigator.geolocation) {
      this.error = 'Tu navegador no soporta geolocalización';
      return;
    }

    this.loading = true;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
        this.fetchWeather(); 
      },
      (err) => {
        this.error = 'No se pudo obtener la ubicación del dispositivo';
        this.loading = false;
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  }

  // FUNCIÓN CLAVE: Clasifica la temperatura y elige la imagen
  definirImagen(temp: number): string {
    if (temp >= 30) return 'assets/bruma.png';           // Bruma y Calima Seca (~30°C+)
    if (temp >= 26) return 'assets/ocaso.png';           // Ocaso Cálido (26°C a 29°C)
    if (temp >= 18) return 'assets/soleado.png';         // Soleado y Despejado (~24°C)
    if (temp >= 12) return 'assets/crepusculo.png';      // Crepúsculo Fresco (14°C a 17°C)
    if (temp >= 3)  return 'assets/noche.png';           // Noche Estrellada (8°C a 11°C)
    return 'assets/invierno.png';                        // Invierno y Nieve (<3°C)
  }

  async fetchWeather() {
    try {
      if (this.latitude && this.longitude) {
        const result = await this.weatherService.getClima(this.latitude, this.longitude);
        
        this.pronosticoPorHora = result.hourly.time.slice(0, 24).map((horaIso: string, index: number) => {
          const temperaturaActual = result.hourly.temperature_2m[index];
          
          return {
            hora: horaIso.split('T')[1],
            temp: temperaturaActual,
            // Aquí asignamos la imagen correspondiente a cada hora
            imagen: this.definirImagen(temperaturaActual) 
          };
        });
      }
    } catch (err) {
      this.error = 'Error al conectar con la API de clima';
    } finally {
      this.loading = false;
    }
  }
}
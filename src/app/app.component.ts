import { Component, OnInit } from '@angular/core';
import { PersonasService } from './services/personas.service';
import { Persona } from './persona.interface';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'angular15-pwa';

  // --- VARIABLES CRUD (Firebase) ---
  // Ahora el componente solo se encarga de lo que le corresponde: las Personas
  personas: Persona[] = [];
  nuevaPersona: Persona = { fist_name: '', last_name: '', age: 0 };
  editando: boolean = false;

  constructor(private personasService: PersonasService) {}

  ngOnInit() {
    // Solo cargamos la lista de personas desde Firestore al iniciar
    this.personasService.getPersonas().subscribe(res => {
      this.personas = res;
    });
    
    // NOTA: La lógica del clima ya no vive aquí, 
    // ahora se ejecuta automáticamente dentro de <app-weather>
  }

  // --- MÉTODOS CRUD PERSONAS ---

  async guardarPersona() {
    if (this.editando) {
      await this.personasService.updatePersona(this.nuevaPersona);
      this.editando = false;
    } else {
      await this.personasService.addPersona(this.nuevaPersona);
    }
    this.limpiarForm();
  }

  editarPersona(persona: Persona) {
    this.nuevaPersona = { ...persona };
    this.editando = true;
  }

  async eliminarPersona(persona: Persona) {
    if (confirm(`¿Eliminar a ${persona.fist_name}?`)) {
      await this.personasService.deletePersona(persona);
    }
  }

  limpiarForm() {
    this.nuevaPersona = { fist_name: '', last_name: '', age: 0 };
    this.editando = false;
  }
}


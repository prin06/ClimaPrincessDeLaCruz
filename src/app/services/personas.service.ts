import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Persona } from '../persona.interface';

@Injectable({
  providedIn: 'root'
})
export class PersonasService {

  constructor(private firestore: Firestore) {}

  // Crear
  addPersona(persona: Persona) {
    const personaRef = collection(this.firestore, 'test');
    return addDoc(personaRef, persona);
  }

  // Leer (Obtener todos)
  getPersonas(): Observable<Persona[]> {
    const personaRef = collection(this.firestore, 'test');
    return collectionData(personaRef, { idField: 'id' }) as Observable<Persona[]>;
  }

  // Eliminar
  deletePersona(persona: Persona) {
    const personaDocRef = doc(this.firestore, `test/${persona.id}`);
    return deleteDoc(personaDocRef);
  }

  // Actualizar
  updatePersona(persona: Persona) {
    const personaDocRef = doc(this.firestore, `test/${persona.id}`);
    return updateDoc(personaDocRef, { ...persona });
  }
}
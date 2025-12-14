// GestorPersonajes.ts
import { Personaje } from './Personaje';

export class GestorPersonajes {
    private personajes: Personaje[];

    constructor() {
        this.personajes = [];
    }

    agregarPersonaje(personaje: Personaje): void {
        this.personajes.push(personaje);
        console.log(`[+] Personaje ${personaje.getNombre()} agregado a la colección`);
    }

    seleccionarPersonaje(): Personaje | null {
        if (this.personajes.length === 0) {
            console.log('No hay personajes disponibles');
            return null;
        }
        const indice = Math.floor(Math.random() * this.personajes.length);
        const personaje = this.personajes[indice];
        console.log(`\n>> Seleccionado para jugar: ${personaje.getNombre()}`);
        return personaje;
    }

    mostrarTodos(): void {
        console.log(`\n=== Colección de Personajes (${this.personajes.length}) ===`);
        this.personajes.forEach(p => p.mostrarInfo());
    }
}

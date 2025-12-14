// Elfo.ts
import { Personaje } from './Personaje';

export class Elfo extends Personaje {
    constructor(nombre: string) {
        super(
            nombre,
            'elfo.jpg',
            9,
            5,
            9,
            1.80,
            ['Magia Arcana', 'Arquería', 'Agilidad']
        );
        console.log(`[Alianza] Creando Elfo mago: ${nombre}`);
    }
}

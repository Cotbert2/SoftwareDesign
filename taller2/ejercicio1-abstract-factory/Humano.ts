// Humano.ts
import { Personaje } from './Personaje';

export class Humano extends Personaje {
    constructor(nombre: string) {
        super(
            nombre,
            'humano.jpg',
            7,
            8,
            3,
            1.75,
            ['Esgrima', 'Liderazgo', 'Resistencia']
        );
        console.log(`[Alianza] Creando Humano guerrero: ${nombre}`);
    }
}

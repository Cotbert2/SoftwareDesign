// NoMuerto.ts
import { Personaje } from './Personaje';

export class NoMuerto extends Personaje {
    constructor(nombre: string) {
        super(
            nombre,
            'nomuerto.jpg',
            8,
            3,
            10,
            1.70,
            ['Nigromancia', 'Magia Oscura', 'Drenar Vida']
        );
        console.log(`[Horda] Creando No Muerto mago: ${nombre}`);
    }
}

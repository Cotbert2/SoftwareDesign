// Orco.ts
import { Personaje } from './Personaje';

export class Orco extends Personaje {
    constructor(nombre: string) {
        super(
            nombre,
            'orco.jpg',
            4,
            10,
            2,
            2.00,
            ['Fuerza Bruta', 'Combate Cuerpo a Cuerpo', 'Intimidación']
        );
        console.log(`[Horda] Creando Orco guerrero: ${nombre}`);
    }
}

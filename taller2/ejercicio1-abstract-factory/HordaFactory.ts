// HordaFactory.ts
import { PersonajeFactory } from './PersonajeFactory';
import { Personaje } from './Personaje';
import { Orco } from './Orco';
import { NoMuerto } from './NoMuerto';

export class HordaFactory implements PersonajeFactory {
    crearGuerrero(): Personaje {
        return new Orco(`Orco-${Math.floor(Math.random() * 1000)}`);
    }

    crearMago(): Personaje {
        return new NoMuerto(`NoMuerto-${Math.floor(Math.random() * 1000)}`);
    }
}

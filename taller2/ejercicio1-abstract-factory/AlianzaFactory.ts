// AlianzaFactory.ts
import { PersonajeFactory } from './PersonajeFactory';
import { Personaje } from './Personaje';
import { Humano } from './Humano';
import { Elfo } from './Elfo';

export class AlianzaFactory implements PersonajeFactory {
    crearGuerrero(): Personaje {
        return new Humano(`Humano-${Math.floor(Math.random() * 1000)}`);
    }

    crearMago(): Personaje {
        return new Elfo(`Elfo-${Math.floor(Math.random() * 1000)}`);
    }
}

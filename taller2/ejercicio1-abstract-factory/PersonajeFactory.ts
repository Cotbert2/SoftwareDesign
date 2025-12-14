// PersonajeFactory.ts
import { Personaje } from './Personaje';

export interface PersonajeFactory {
    crearGuerrero(): Personaje;
    crearMago(): Personaje;
}

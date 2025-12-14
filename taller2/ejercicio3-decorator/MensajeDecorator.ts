// MensajeDecorator.ts
import { IMensaje } from './IMensaje';

export abstract class MensajeDecorator implements IMensaje {
    protected mensaje: IMensaje;

    constructor(mensaje: IMensaje) {
        this.mensaje = mensaje;
    }

    abstract enviar(): string;
}

// MensajeTextoPlano.ts
import { IMensaje } from './IMensaje';

export class MensajeTextoPlano implements IMensaje {
    private contenido: string;

    constructor(contenido: string) {
        this.contenido = contenido;
    }

    enviar(): string {
        console.log('[Texto Plano] Enviando mensaje sin procesar...');
        return this.contenido;
    }
}

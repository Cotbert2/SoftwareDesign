// CifradoDecorator.ts
import { MensajeDecorator } from './MensajeDecorator';

export class CifradoDecorator extends MensajeDecorator {
    enviar(): string {
        const contenido = this.mensaje.enviar();
        console.log('[Cifrado] Cifrando mensaje...');
        return `[CIFRADO]${contenido}[/CIFRADO]`;
    }
}

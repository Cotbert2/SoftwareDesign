// CompresionLempelZivDecorator.ts
import { MensajeDecorator } from './MensajeDecorator';

export class CompresionLempelZivDecorator extends MensajeDecorator {
    enviar(): string {
        const contenido = this.mensaje.enviar();
        console.log('[Lempel-Ziv] Comprimiendo mensaje...');
        return `[LZ]${contenido}[/LZ]`;
    }
}

// FirmaDigitalDecorator.ts
import { MensajeDecorator } from './MensajeDecorator';

export class FirmaDigitalDecorator extends MensajeDecorator {
    enviar(): string {
        const contenido = this.mensaje.enviar();
        console.log('[Firma] Firmando mensaje digitalmente...');
        return `[FIRMA]${contenido}[/FIRMA]`;
    }
}

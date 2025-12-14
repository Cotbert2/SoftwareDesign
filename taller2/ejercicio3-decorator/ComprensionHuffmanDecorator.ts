// ComprensionHuffmanDecorator.ts
import { MensajeDecorator } from './MensajeDecorator';

export class ComprensionHuffmanDecorator extends MensajeDecorator {
    enviar(): string {
        const contenido = this.mensaje.enviar();
        console.log('[Huffman] Comprimiendo mensaje...');
        return `[HUFFMAN]${contenido}[/HUFFMAN]`;
    }
}

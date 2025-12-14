// main.ts
import { MensajeTextoPlano } from './MensajeTextoPlano';
import { ComprensionHuffmanDecorator } from './ComprensionHuffmanDecorator';
import { CompresionLempelZivDecorator } from './CompresionLempelZivDecorator';
import { CifradoDecorator } from './CifradoDecorator';
import { FirmaDigitalDecorator } from './FirmaDigitalDecorator';
import { IMensaje } from './IMensaje';

console.log('=== Sistema de Mensajería MAPWER ===\n');

// Ejemplo 1: Mensaje simple en texto plano
console.log('1. Mensaje en texto plano:');
let mensaje: IMensaje = new MensajeTextoPlano('Comprar acciones de ACME a $150');
console.log('Resultado:', mensaje.enviar());
console.log();

// Ejemplo 2: Mensaje con compresión Huffman
console.log('2. Mensaje con compresión Huffman:');
mensaje = new ComprensionHuffmanDecorator(
    new MensajeTextoPlano('Vender acciones de XYZ a $200')
);
console.log('Resultado:', mensaje.enviar());
console.log();

// Ejemplo 3: Mensaje con compresión Lempel-Ziv
console.log('3. Mensaje con compresión Lempel-Ziv:');
mensaje = new CompresionLempelZivDecorator(
    new MensajeTextoPlano('Mantener posición en ABC')
);
console.log('Resultado:', mensaje.enviar());
console.log();

// Ejemplo 4: Mensaje comprimido y cifrado
console.log('4. Mensaje con compresión Huffman + cifrado:');
mensaje = new CifradoDecorator(
    new ComprensionHuffmanDecorator(
        new MensajeTextoPlano('Información sensible del mercado')
    )
);
console.log('Resultado:', mensaje.enviar());
console.log();

// Ejemplo 5: Mensaje completo (comprimido, cifrado y firmado)
console.log('5. Mensaje con compresión LZ + cifrado + firma:');
mensaje = new FirmaDigitalDecorator(
    new CifradoDecorator(
        new CompresionLempelZivDecorator(
            new MensajeTextoPlano('Alerta: Cambio crítico en el mercado')
        )
    )
);
console.log('Resultado:', mensaje.enviar());
console.log();

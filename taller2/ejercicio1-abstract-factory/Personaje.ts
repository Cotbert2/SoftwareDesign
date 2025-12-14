// Personaje.ts
export abstract class Personaje {
    protected nombre: string;
    protected foto: string;
    protected inteligencia: number;
    protected fuerza: number;
    protected poderMagico: number;
    protected altura: number;
    protected habilidades: string[];

    constructor(
        nombre: string,
        foto: string,
        inteligencia: number,
        fuerza: number,
        poderMagico: number,
        altura: number,
        habilidades: string[]
    ) {
        this.nombre = nombre;
        this.foto = foto;
        this.inteligencia = inteligencia;
        this.fuerza = fuerza;
        this.poderMagico = poderMagico;
        this.altura = altura;
        this.habilidades = habilidades;
    }

    mostrarInfo(): void {
        console.log(`\n--- ${this.nombre} ---`);
        console.log(`Tipo: ${this.constructor.name}`);
        console.log(`Foto: ${this.foto}`);
        console.log(`Inteligencia: ${this.inteligencia}`);
        console.log(`Fuerza: ${this.fuerza}`);
        console.log(`Poder Mágico: ${this.poderMagico}`);
        console.log(`Altura: ${this.altura}m`);
        console.log(`Habilidades: ${this.habilidades.join(', ')}`);
    }

    getNombre(): string {
        return this.nombre;
    }
}

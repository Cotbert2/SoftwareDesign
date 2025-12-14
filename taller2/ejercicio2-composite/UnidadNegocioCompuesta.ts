// UnidadNegocioCompuesta.ts
import { UnidadNegocio } from './UnidadNegocio';

export class UnidadNegocioCompuesta implements UnidadNegocio {
    private gerente: string;
    private unidades: UnidadNegocio[];

    constructor(gerente: string) {
        this.gerente = gerente;
        this.unidades = [];
    }

    agregarUnidad(unidad: UnidadNegocio): void {
        this.unidades.push(unidad);
    }

    eliminarUnidad(unidad: UnidadNegocio): void {
        const index = this.unidades.indexOf(unidad);
        if (index > -1) {
            this.unidades.splice(index, 1);
        }
    }

    getEmpleados(): number {
        console.log(`[${this.gerente}] Calculando total de empleados...`);
        const total = this.unidades.reduce((sum, unidad) => sum + unidad.getEmpleados(), 0);
        console.log(`[${this.gerente}] Total empleados: ${total}`);
        return total;
    }

    getBeneficios(): number {
        console.log(`[${this.gerente}] Calculando beneficios totales...`);
        const total = this.unidades.reduce((sum, unidad) => sum + unidad.getBeneficios(), 0);
        console.log(`[${this.gerente}] Total beneficios: $${total}`);
        return total;
    }

    getInversion(): number {
        console.log(`[${this.gerente}] Calculando inversión total...`);
        const total = this.unidades.reduce((sum, unidad) => sum + unidad.getInversion(), 0);
        console.log(`[${this.gerente}] Total inversión: $${total}`);
        return total;
    }

    getPromedioContratos(): number {
        console.log(`[${this.gerente}] Calculando promedio de contratos...`);
        if (this.unidades.length === 0) return 0;
        const suma = this.unidades.reduce((sum, unidad) => sum + unidad.getPromedioContratos(), 0);
        const promedio = suma / this.unidades.length;
        console.log(`[${this.gerente}] Promedio contratos: ${promedio.toFixed(2)}`);
        return promedio;
    }

    getGerente(): string {
        return this.gerente;
    }
}

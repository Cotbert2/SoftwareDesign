// UnidadNegocioSimple.ts
import { UnidadNegocio } from './UnidadNegocio';

export class UnidadNegocioSimple implements UnidadNegocio {
    private gerente: string;
    private empleados: number;
    private beneficiosBrutos: number;
    private inversionEdificios: number;
    private promedioContratos: number;

    constructor(
        gerente: string,
        empleados: number,
        beneficiosBrutos: number,
        inversionEdificios: number,
        promedioContratos: number
    ) {
        this.gerente = gerente;
        this.empleados = empleados;
        this.beneficiosBrutos = beneficiosBrutos;
        this.inversionEdificios = inversionEdificios;
        this.promedioContratos = promedioContratos;
    }

    getEmpleados(): number {
        console.log(`[${this.gerente}] Empleados: ${this.empleados}`);
        return this.empleados;
    }

    getBeneficios(): number {
        console.log(`[${this.gerente}] Beneficios: $${this.beneficiosBrutos}`);
        return this.beneficiosBrutos;
    }

    getInversion(): number {
        console.log(`[${this.gerente}] Inversión: $${this.inversionEdificios}`);
        return this.inversionEdificios;
    }

    getPromedioContratos(): number {
        console.log(`[${this.gerente}] Promedio contratos: ${this.promedioContratos}`);
        return this.promedioContratos;
    }

    getGerente(): string {
        return this.gerente;
    }
}

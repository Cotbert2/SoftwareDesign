// Empresa.ts
import { UnidadNegocio } from './UnidadNegocio';

export class Empresa {
    private presidente: string;
    private ruc: string;
    private direccionPostal: string;
    private unidadRaiz: UnidadNegocio;

    constructor(presidente: string, ruc: string, direccionPostal: string, unidadRaiz: UnidadNegocio) {
        this.presidente = presidente;
        this.ruc = ruc;
        this.direccionPostal = direccionPostal;
        this.unidadRaiz = unidadRaiz;
    }

    mostrarInformacion(): void {
        console.log('='.repeat(50));
        console.log(`Empresa: ${this.presidente}`);
        console.log(`RUC: ${this.ruc}`);
        console.log(`Dirección: ${this.direccionPostal}`);
        console.log('='.repeat(50));
    }

    getEmpleadosTotales(): number {
        return this.unidadRaiz.getEmpleados();
    }

    getBeneficiosTotales(): number {
        return this.unidadRaiz.getBeneficios();
    }

    getInversionTotal(): number {
        return this.unidadRaiz.getInversion();
    }

    getPromedioContratos(): number {
        return this.unidadRaiz.getPromedioContratos();
    }
}

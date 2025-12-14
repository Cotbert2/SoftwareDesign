// main.ts
import { Empresa } from './Empresa';
import { UnidadNegocioSimple } from './UnidadNegocioSimple';
import { UnidadNegocioCompuesta } from './UnidadNegocioCompuesta';

console.log('=== Sistema de Gestión Empresarial ===\n');

// Crear unidades de negocio simples (hojas)
const ventas1 = new UnidadNegocioSimple('Ana García', 50, 150000, 200000, 25);
const ventas2 = new UnidadNegocioSimple('Carlos Ruiz', 30, 100000, 150000, 20);
const marketing = new UnidadNegocioSimple('Laura Martín', 20, 80000, 100000, 15);
const desarrollo = new UnidadNegocioSimple('Pedro López', 40, 200000, 250000, 30);
const soporte = new UnidadNegocioSimple('María Sánchez', 25, 90000, 120000, 35);

// Crear unidad compuesta de Ventas
const divisionVentas = new UnidadNegocioCompuesta('Director de Ventas');
divisionVentas.agregarUnidad(ventas1);
divisionVentas.agregarUnidad(ventas2);
divisionVentas.agregarUnidad(marketing);

// Crear unidad compuesta de Tecnología
const divisionTecnologia = new UnidadNegocioCompuesta('Director de TI');
divisionTecnologia.agregarUnidad(desarrollo);
divisionTecnologia.agregarUnidad(soporte);

// Crear unidad raíz de la empresa (compuesta de divisiones)
const unidadCorporativa = new UnidadNegocioCompuesta('CEO');
unidadCorporativa.agregarUnidad(divisionVentas);
unidadCorporativa.agregarUnidad(divisionTecnologia);

// Crear la empresa
const empresa = new Empresa(
    'MGSoftwareDev S.A.',
    '17099752543',
    'Sangloqui, Espe',
    unidadCorporativa
);

// Mostrar información de la empresa
empresa.mostrarInformacion();

console.log('\n--- Consultando información de toda la empresa ---\n');
console.log('Total de empleados en la empresa:', empresa.getEmpleadosTotales());
console.log();
console.log('Beneficios totales de la empresa: $', empresa.getBeneficiosTotales());
console.log();
console.log('Inversión total de la empresa: $', empresa.getInversionTotal());
console.log();
console.log('Promedio de contratos por semana:', empresa.getPromedioContratos().toFixed(2));

console.log('\n--- Consultando solo División de Ventas ---\n');
console.log('Empleados en Ventas:', divisionVentas.getEmpleados());
console.log();
console.log('Beneficios de Ventas: $', divisionVentas.getBeneficios());

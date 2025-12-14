// main.ts
import { GestorPersonajes } from './GestorPersonajes';
import { AlianzaFactory } from './AlianzaFactory';
import { HordaFactory } from './HordaFactory';
import { PersonajeFactory } from './PersonajeFactory';

console.log('=== Sistema de Creación de Personajes ===\n');

// Crear el gestor de personajes
const gestor = new GestorPersonajes();

// Crear factories
const alianzaFactory: PersonajeFactory = new AlianzaFactory();
const hordaFactory: PersonajeFactory = new HordaFactory();

console.log('--- Creando personajes de la Alianza ---');
const guerreroAlianza = alianzaFactory.crearGuerrero();
const magoAlianza = alianzaFactory.crearMago();

console.log('\n--- Creando personajes de la Horda ---');
const guerreroHorda = hordaFactory.crearGuerrero();
const magoHorda = hordaFactory.crearMago();

console.log('\n--- Agregando personajes a la colección ---');
gestor.agregarPersonaje(guerreroAlianza);
gestor.agregarPersonaje(magoAlianza);
gestor.agregarPersonaje(guerreroHorda);
gestor.agregarPersonaje(magoHorda);

// Crear más personajes de diferentes facciones
console.log('\n--- Creando más personajes ---');
gestor.agregarPersonaje(alianzaFactory.crearGuerrero());
gestor.agregarPersonaje(hordaFactory.crearMago());

// Mostrar todos los personajes
gestor.mostrarTodos();

// Seleccionar un personaje para jugar
console.log('\n--- Seleccionando personaje para jugar ---');
const personajeSeleccionado = gestor.seleccionarPersonaje();
if (personajeSeleccionado) {
    personajeSeleccionado.mostrarInfo();
}

import { calcularSalario } from './modules/moduloSalario.js';
import { criarFrota } from './modules/moduloCarro.js';

console.log('=== SISTEMA COMPLETO ===\n');

// Salários
const salario = calcularSalario(160, 25.50);
console.log('💰 SALÁRIO:', salario);

// Carros
const frota = criarFrota();
console.log('\n🚗 FROTA:');
frota.forEach((carro, index) => {
    console.log(`${index + 1}. ${carro.obterDescricao()}`);
});
// modules/moduloSalario.js
export function calcularSalario(horasTrabalhadas, valorPorHora) {
    if (horasTrabalhadas < 0 || valorPorHora < 0) {
        throw new Error('Valores devem ser positivos');
    }
    
    const salarioBruto = horasTrabalhadas * valorPorHora;
    const inss = salarioBruto * 0.08;
    const ir = salarioBruto * 0.05;
    const salarioLiquido = salarioBruto - inss - ir;
    
    return {
        horasTrabalhadas,
        valorPorHora,
        salarioBruto: salarioBruto.toFixed(2),
        salarioLiquido: salarioLiquido.toFixed(2)
    };
}
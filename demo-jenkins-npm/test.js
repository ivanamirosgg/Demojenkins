const { sumar } = require('./index');

const resultado = sumar(2, 3);

if (resultado === 5) {
  console.log('✅ Test pasado: sumar(2,3) = 5');
  process.exit(0);
} else {
  console.error(`❌ Test falló: esperado 5, obtenido ${resultado}`);
  process.exit(1);
}

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { reply } = require('../src/bot');
test('consulta de precios', () => assert.match(reply('¿Cuáles son los precios?'), /Café/));
test('consulta de horario', () => assert.match(reply('horario'), /lunes/));
test('pedido', () => assert.match(reply('pedido'), /producto/));
test('respuesta por defecto', () => assert.match(reply('hola'), /Hola/));

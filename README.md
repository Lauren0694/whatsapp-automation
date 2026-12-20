# Automatización conversacional para WhatsApp — demo

Proyecto de portafolio independiente con datos ficticios. Simula la recepción de mensajes de un canal de mensajería mediante un webhook y devuelve respuestas JSON. No se conecta a WhatsApp ni a un modelo de IA real.

## Arquitectura

```mermaid
flowchart LR
 A[Cliente simulado] -->|POST JSON| B[Webhook Node.js]
 B --> C[Motor de reglas]
 C --> D[Respuesta JSON]
```

## Requisitos e inicio

Node.js 18 o superior. No requiere dependencias externas.

```bash
npm start
```

En otra terminal (PowerShell):

```powershell
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:3000/webhook -ContentType 'application/json' -Body '{"message":"¿Cuáles son los precios?"}'
```

En macOS/Linux:

```bash
curl -X POST http://127.0.0.1:3000/webhook -H 'Content-Type: application/json' -d '{"message":"precios"}'
```

Respuesta de ejemplo:

```json
{"reply":"Café: ₡3500\nTé: ₡2500","mode":"simulation"}
```

## Endpoints
- `GET /health`: estado del servicio.
- `POST /webhook`: recibe `{"message":"hola"}`. Devuelve 400 si falta el mensaje o el JSON es inválido.

## Pruebas

```bash
npm test
```

## Alcance y mejoras futuras

El motor actual usa reglas deterministas, no IA generativa. Una siguiente versión podría incorporar un proveedor de WhatsApp, validación de firmas de webhooks, autenticación, un modelo de lenguaje y un flujo de Power Automate. Esas integraciones no están implementadas. El servidor escucha solo en localhost y no está preparado para producción.

No contiene código ni datos de empleadores o clientes.

# ABYSS Manager Web Edition — V2.1

Código consolidado de las actualizaciones entregadas, no copia del servidor ni de datos reales. Para otra IA: reconstruye y mejora esta SPA privada sin perder funcionalidades. No publiques registros personales ni credenciales. Configura tu URL y clave pública Supabase en app.js; nunca uses service_role en el navegador. Ejecuta supabase.sql en un proyecto nuevo si procede. Mantén RLS por usuario, acceso por correo y contraseña sin registro público. GitHub Pages, sin dominio propio del gestor.

## Diseño
Organic Luxury: marfil #F8F5EF, arena #E8DECE, travertino #CDBCA4, bronce #A68C65, cacao #68533C, obsidiana #211F1C. Serif editorial, tarjetas redondeadas, animaciones suaves, modo oscuro, responsive iPhone/iPad/Mac, PWA, inputs 16px en móvil. Calendario desplegable abierto al entrar.

## Requisitos funcionales
- Inicio: resumen económico, actividad, pedidos, producción, acciones rápidas, avisos, agenda, inventario, evolución y actividad reciente.
- Pedidos: catálogo o personalizados, múltiples líneas, variantes, precios editables, descuento individual y general en euros o porcentaje, envío, cobros parciales, tareas y progreso, historial, alertas entrega 3 días/hoy/vencido e inactividad 3/7 días. QR privado 50x15 mm.
- Catálogo independiente de la tienda: categorías, colecciones, fotos, atributos arbitrarios (color, peso, tamaño, material), combinaciones y precio independiente, coste y rentabilidad.
- Presupuestos: validez 30 días, PDF profesional con ABYSS tipográfico y ola, columnas alineadas, descuentos individuales y generales, conversión a pedido o factura borrador sin duplicados.
- Facturas: borrador, series anuales F y R, cobros parciales, rectificación e historial protegido; verificar requisitos fiscales antes de emisión real.
- Producción manual Bambu Lab A1 Mini: cola, prioridad, pedido y bobina, gramos decimales, horas/minutos, inicio y fin previsto, barra y cuenta atrás dinámica, pausa/reanudación, fallos y reimpresión, confirmación manual al finalizar. Sin conexión real con impresora.
- Finanzas: ingresos cobrados, gastos pagados, cuentas manuales, transferencias, importación sin duplicados, rentabilidad, informes.
- Calculadora: filamento multicolor, purgas, soportes, electricidad, desgaste, embalaje, mano de obra, extras, margen e IGIC. Reserva de envío 0 EUR.
- Inventario: bobinas individuales, peso y tara, NFC reutilizable con URL privada, movimientos, reservas, reposición y valoración. Umbral 100 g y 5 unidades.
- Agenda: vistas semana/mes/día, eventos manuales y derivados de registros, exportación calendario. Avisos configurables.
- Configuración: datos fiscales, series, métodos de pago, tarifas, exportación y restauración. Gestos izquierda eliminar con confirmación, derecha editar, excepto registros protegidos.

## Reglas comerciales
Canarias 5,20 EUR, gratis desde 29,99 EUR; Península 11,37 EUR, gratis desde 59,99 EUR; Baleares manual; recogida Gran Canaria gratis. Umbral tras descuentos, antes del envío. Descuento general sobre neto tras individuales. No cambiar precios históricos. IGIC 7% configurable, margen objetivo 60%, filamento 16 EUR/kg, electricidad 0,40 EUR/kWh, potencia 120 W, Bizum/transferencia/efectivo, Atlantic/Canary.

## Verificación pendiente
El código existente es punto de partida, no garantía de que todos los requisitos estén implementados. Revisar cada módulo, persistencia, concurrencia, seguridad, PDF, gestos y Safari iOS. No afirmar cumplimiento fiscal ni notificaciones push reales sin implementación y pruebas. El PDF adjunto es referencia histórica. No incluye datos de Supabase, contraseña ni copia del repositorio remoto.

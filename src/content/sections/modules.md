---
title: "Módulos de Drenpos"
description: "Facturación, inventario, producción y fichajes van dentro de los planes. El TPV y lo demás lo activas solo si lo necesitas."
badge: "Módulos"

modules:
  - name: "Facturación"
    description: "Presupuestos, pedidos, albaranes y facturas, clientes y proveedores, cobros y pagos. Viene en todos los planes."
    price_monthly: "Incluido"
    price_yearly: "Incluido"
    included_in:
      - "Facturación"
      - "Almacén"
      - "Producción"
    features:
      - "Verifactu en facturas y tickets"
      - "Presupuesto, pedido, albarán y factura sin volver a teclear"
      - "Clientes y proveedores con sus tarifas, descuentos y forma de pago"
      - "Cobros, pagos y remesas SEPA"
      - "DeCA del transporte desde el albarán o desde el móvil del chófer, con PDF y QR"
      - "Tarifas sobre coste con margen mínimo y cambios de precio para aprobar"
      - "Exportación de facturas a A3 para la gestoría"
      - "Facturas de proveedor leídas con OCR"
      - "Envío de documentos por email y WhatsApp"
      - "Informes de ventas, compras y márgenes"

  - name: "TPV"
    description: "Un solo módulo para tienda y para hostelería. Se añade al plan Almacén o al de Producción por [[p:tpv]]/mes."
    price_monthly: "[[p:tpv]]"
    price_yearly: "[[p:tpv×factor_anual]]"
    included_in: []
    features:
      - "Venta con lector de códigos, tallas y colores"
      - "Tickets, devoluciones y cierre de caja"
      - "Mapa de sala con mesas abiertas y lo que lleva cada una"
      - "Comanderos en móvil o tablet"
      - "Pantallas de cocina y barra por familias de producto"
      - "Combinados y extras con su precio"
      - "QR en las mesas"

  - name: "Inventario"
    description: "El módulo de almacén completo, sin versiones recortadas. Viene en Almacén y Producción."
    price_monthly: "Incluido"
    price_yearly: "Incluido"
    included_in:
      - "Almacén"
      - "Producción"
    features:
      - "Stock en tiempo real en varios almacenes"
      - "Ubicaciones con QR y plano del almacén por plantas"
      - "Lotes, caducidades y salida FEFO"
      - "Picking con ruta según el plano, preparación con PDA y oleadas de varios pedidos"
      - "Recepciones, entrada rápida y traslados en dos pasos"
      - "Mínimo y máximo por almacén, avisos y propuesta de compra"
      - "Tallas, colores y otras variantes con rejilla"
      - "Palets con etiqueta SSCC y depósito de terceros"
      - "Inventarios por zonas y valoración"

  - name: "Producción"
    description: "Órdenes de trabajo con fases, consumo de material y horas de cada operario. Viene en el plan Producción."
    price_monthly: "Incluido"
    price_yearly: "Incluido"
    included_in:
      - "Producción"
    features:
      - "Órdenes de trabajo por fases y puestos"
      - "Escandallos con semielaborados"
      - "Consumo de material leyendo el código"
      - "Horas de cada operario en cada fase"
      - "Coste real de cada orden frente al previsto"
      - "Trazabilidad de la materia prima al producto acabado"

  - name: "Fichajes"
    description: "Control horario completo en todos los planes. Cada persona más que fiche o apruebe vacaciones, [[p:fichaje]]/mes."
    price_monthly: "[[p:fichaje]]"
    price_yearly: "[[p:fichaje×factor_anual]]"
    included_in:
      - "Facturación"
      - "Almacén"
      - "Producción"
    features:
      - "Fichaje por web, app, QR o llavero"
      - "Terminal propio que guarda los fichajes si se cae internet"
      - "Vacaciones y permisos pedidos desde el móvil, con su saldo"
      - "Avisos de retrasos, olvidos y horas de más"
      - "Calendarios con los festivos de cada comunidad"
      - "Turnos rotativos 4x4, 5/2 o 6/3 y bonos de horas"
      - "Planificación del año con PDF por trabajador"
      - "Geolocalización si la activas"

  - name: "Órdenes de servicio (SAT)"
    description: "Opcional. Partes de trabajo en el móvil del operario y cobro desde la oficina. No hace falta el plan Producción. Precio por persona: consúltanos."
    price_monthly: "Consultar"
    price_yearly: "Consultar"
    included_in: []
    features:
      - "Trabajos del día en el móvil con crono, fotos y material"
      - "Dirección del trabajo, «Cómo llegar» y «Llamar»"
      - "Pasar lo terminado a albarán por cliente"
      - "Factura y remesa SEPA con lo listo para cobrar"

  - name: "Usuarios"
    description: "Personas de más que entran al sistema, aparte de las que trae tu plan."
    price_monthly: "[[p:usuario]]"
    price_yearly: "[[p:usuario×factor_anual]]"
    included_in: []
    features:
      - "Permisos por persona"
      - "Entra desde el ordenador, la tablet o el móvil"
      - "Sin límite de dispositivos"

  - name: "Puntos de venta"
    description: "Cajas o comanderos de más sobre los que trae tu plan."
    price_monthly: "[[p:caja]]"
    price_yearly: "[[p:caja×factor_anual]]"
    included_in: []
    features:
      - "Otra caja en el mismo local o en otro"
      - "Comanderos para la terraza o la segunda planta"

  - name: "Comerciales"
    description: "Opcional. Agentes comerciales con su cartera de clientes y sus comisiones."
    price_monthly: "[[p:comerciales]]"
    price_yearly: "[[p:comerciales×factor_anual]]"
    included_in: []
    features:
      - "Cada comercial ve y vende solo a sus clientes"
      - "Documentos, cobros e informes acotados a su cartera"
      - "Comisiones fijas, por tramo mayor o por tramos"
      - "Informe de comisiones por comercial; las rectificativas restan"

  - name: "Catálogos digitales y portal B2B"
    description: "Sin coste en cualquier plan. Catálogo por enlace con el precio de cada cliente y portal para que tus clientes y comerciales te hagan pedidos desde el móvil. La carta del bar no es este módulo: va incluida en el TPV."
    price_monthly: "0 €"
    price_yearly: "0 €"
    included_in: []
    features:
      - "Diseñador con plantillas; artículos y precios salen de Drenpos"
      - "Cada cliente ve su tarifa, su descuento y sus tramos"
      - "El pedido entra pendiente de aceptar, con el riesgo del cliente"
      - "Los comerciales piden por los clientes de su cartera"
      - "Sin límite de clientes invitados ni de pedidos"
      - "Sin pago online"

  - name: "Agencias de transporte"
    description: "Opcional y sin coste. MRW, UPS, DHL y CTT Express, y tu propio reparto con hoja de ruta. Los portes los cobra cada agencia."
    price_monthly: "Sin coste"
    price_yearly: "Sin coste"
    included_in: []
    features:
      - "Etiqueta y seguimiento desde el albarán"
      - "Hoja de ruta y hoja de entrega para tu reparto"

  - name: "Conectores"
    description: "Opcionales y sin coste. Holded, WooCommerce y Faire."
    price_monthly: "Sin coste"
    price_yearly: "Sin coste"
    included_in: []
    features:
      - "Holded: sigues facturando allí y el almacén lo llevas en Drenpos"
      - "WooCommerce: los pedidos entran solos y el stock vuelve a la web"
      - "Faire: los pedidos del marketplace entran como pedidos de venta"

  - name: "Conector con ChatGPT o Claude"
    description: "Opcional. Preguntas a tu asistente por ventas, clientes o stock y te contesta con tus datos, con los permisos de cada usuario."
    price_monthly: "[[p:mcp]]"
    price_yearly: "[[p:mcp×factor_anual]]"
    included_in: []
    features:
      - "Ventas por fechas, compras y ventas netas"
      - "Fichas de clientes, proveedores y productos con su stock"
      - "Solo consulta: no cambia nada en el sistema"
      - "Un precio por empresa, para todos los usuarios"

  - name: "Serigrafía y rotulación"
    description: "Para talleres de serigrafía, DTF, bordado, vinilo, rótulos, lonas e imprenta. Se añade a cualquier plan; la parte textil necesita el Inventario (plan Almacén) y en el plan Producción ya va incluido."
    price_monthly: "[[p:serigrafia]]"
    price_yearly: "[[p:serigrafia×factor_anual]]"
    included_in:
      - "Producción"
    features:
      - "Calculadora de rotulación por m², perímetro, horas o unidad, con merma y plantillas"
      - "Orden de serigrafía con tallas, colores, marcajes por zona y nombres pegados desde Excel"
      - "Pide al proveedor solo las prendas que faltan"
      - "Taller en tableta: empezar, pausa y terminar, con el tiempo de cada fase"
      - "Albarán de lo hecho con entregas parciales por talla"

  - name: "API pública"
    description: "Para conectar tus programas (una web, un Power BI, el ERP de la central) con Drenpos. La básica va incluida en cualquier plan; Pro y Empresa dan más llamadas y más claves."
    price_monthly: "Desde 0 €"
    price_yearly: "Desde 0 €"
    included_in: []
    features:
      - "Básica, incluida: 10.000 llamadas al mes y 3 claves"
      - "Pro: [[p:api_pro]]/mes, 100.000 llamadas y 10 claves"
      - "Empresa: [[p:api_empresa]]/mes, 1.000.000 de llamadas y 50 claves"
      - "Solo lectura: contactos, artículos, stock por almacén y facturas"
      - "Cada clave con los permisos de su usuario, caducidad e IPs permitidas"

  - name: "Soporte prioritario"
    description: "Opcional. Respuesta en 4 horas laborables y teléfono directo."
    price_monthly: "[[p:soporte]]"
    price_yearly: "[[p:soporte×factor_anual]]"
    included_in: []
    features:
      - "Respuesta en 4 horas laborables"
      - "Teléfono directo"
      - "Una revisión de la configuración cada trimestre"

notes:
  - "Precios sin IVA"
  - "Pagando el año, [[n:anual_descuento]] % de descuento"
  - "Los módulos opcionales se activan y se quitan cuando quieras"
  - "Sin permanencia"
---

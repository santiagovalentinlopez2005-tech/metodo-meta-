/**
 * CONFIGURACIÓN CENTRALIZADA — Método META / Sueldo Real
 * Único lugar donde editar precio, datos de transferencia y WhatsApp.
 * Usado por: pago.html (y disponible para index.html si hiciera falta).
 *
 * IMPORTANTE: los campos marcados "_AQUI" son placeholders. No se inventó
 * ningún dato bancario ni número de teléfono — reemplazar antes de lanzar.
 */
window.PAYMENT_CONFIG = {
  // Producto y precio (ya definidos y validados en 01-OFERTA/OFERTA_COMPLETA.md)
  productName: "Método META",
  priceFormatted: "$14.900",
  currency: "ARS",
  guaranteeDays: 7,

  // Datos para la transferencia (reales, provistos por el usuario el 2026-08-27).
  bank: "",                 // Ej: "Banco Galicia" — opcional, no provisto
  accountHolder: "Santiago Valentín López",
  accountHolderNote: "Santiago Valentín López es quien creó el Método META — por eso el nombre de la cuenta coincide con el del autor.",
  taxId: "",                // CUIT o DNI — opcional, no provisto
  alias: "santilop.ok",
  cbu: "",                  // no provisto — se usa el CVU de abajo
  cvu: "0000003100056400122426",

  // WhatsApp
  // whatsappNumber: si se completa (formato 549XXXXXXXXXX, sin espacios ni "+"),
  // se arma un link wa.me/<numero>?text=... con el mensaje ya escrito.
  // Si se deja vacío, se usa whatsappLink tal cual (sin poder precargar el mensaje).
  whatsappNumber: "",
  whatsappLink: "https://wa.me/message/6Y53QOLRGNC6G1",
  whatsappMessageComprobante:
    "Hola! Ya hice la transferencia de $14.900 por el Método META. Te envío el comprobante.",
  whatsappMessageConsulta:
    "Hola! Tengo una duda sobre cómo pagar el Método META antes de transferir.",
};

/**
 * Devuelve la URL de WhatsApp a usar, con mensaje precargado si hay número real configurado.
 */
window.getWhatsAppUrl = function (message) {
  var cfg = window.PAYMENT_CONFIG;
  if (cfg.whatsappNumber) {
    return "https://wa.me/" + cfg.whatsappNumber + "?text=" + encodeURIComponent(message || "");
  }
  return cfg.whatsappLink;
};

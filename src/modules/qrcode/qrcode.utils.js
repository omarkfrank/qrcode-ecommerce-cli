// src/modules/qrcode/qrcode.utils.js

/**
 * Remove caracteres problemáticos para nomes de arquivos.
 *
 * Exemplo:
 * "Minha Loja.com.br" vira "minha-loja-com-br"
 */
export function sanitizeFileName(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9-_]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}

/**
 * Cria um nome automático para o arquivo do QR Code
 * baseado no domínio da URL e na data/hora atual.
 *
 * Exemplo:
 * qrcode-mercadolivre-com-br-2026-06-16-143000.svg
 */
export function buildQrCodeFileName(url, extension) {
  const parsedUrl = new URL(url);

  const hostname = parsedUrl.hostname.replace(/^www\./, "");
  const safeHostName = sanitizeFileName(hostname);

  const timestamp = new Date()
    .toISOString()
    .replace(/T/, "-")
    .replace(/\..+/, "")
    .replace(/:/g, "");

  return `qrcode-${safeHostName}-${timestamp}.${extension}`;
}

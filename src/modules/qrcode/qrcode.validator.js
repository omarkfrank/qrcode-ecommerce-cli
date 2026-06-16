// src/modules/qrcode/qrcode.validator.js

/**
 * Valida se o valor informado é uma URL válida
 * e se utiliza protocolo http ou https.
 *
 * Para um QR Code de e-commerce, não queremos aceitar:
 * - texto aleatório;
 * - link sem protocolo;
 * - protocolos inseguros ou inválidos para navegação comum.
 */
export function validateProductUrl(value) {
  const url = value?.trim();

  if (!url) {
    return {
      isValid: false,
      message: "Informe o link do produto ou página de venda."
    };
  }

  try {
    const parsedUrl = new URL(url);

    const isHttpProtocol =
      parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:";

    if (!isHttpProtocol) {
      return {
        isValid: false,
        message: "A URL deve começar com http:// ou https://."
      };
    }

    if (!parsedUrl.hostname) {
      return {
        isValid: false,
        message: "A URL precisa possuir um domínio válido."
      };
    }

    return {
      isValid: true,
      message: "URL válida.",
      normalizedUrl: parsedUrl.href
    };
  } catch {
    return {
      isValid: false,
      message: "Informe uma URL válida. Exemplo: https://loja.com/produto/123"
    };
  }
}

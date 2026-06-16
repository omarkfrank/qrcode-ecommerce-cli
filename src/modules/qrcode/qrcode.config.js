// src/modules/qrcode/qrcode.config.js

/**
 * Configurações centralizadas do QR Code.
 *
 * Mantemos essas opções separadas para facilitar manutenção,
 * personalização e futuras melhorias.
 */
export const qrCodeConfig = {
  terminal: {
    type: "terminal",
    small: true,
    errorCorrectionLevel: "M"
  },

  image: {
    errorCorrectionLevel: "H",
    margin: 2,
    width: 600,

    /**
     * Cores em padrão hexadecimal.
     *
     * dark  -> cor principal do QR Code
     * light -> cor de fundo
     */
    color: {
      dark: "#111827",
      light: "#ffffff"
    }
  }
};

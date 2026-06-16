// src/modules/qrcode/qrcode.controller.js

import { input, select } from "@inquirer/prompts";

import {
  generatePngQrCode,
  generateSvgQrCode,
  generateTerminalQrCode
} from "./qrcode.service.js";

import { validateProductUrl } from "./qrcode.validator.js";
import { logger } from "../../shared/logger.js";

/**
 * Controller responsável pelo fluxo de geração de QR Code.
 *
 * Aqui controlamos a interação com o usuário:
 * - solicita o link;
 * - valida a URL;
 * - pergunta o formato desejado;
 * - chama o serviço responsável pela geração real.
 */
export async function handleQrCodeGeneration() {
  logger.info("Módulo de QR Code selecionado.");

  const productUrl = await input({
    message: "Informe o link do produto ou página de venda:",
    validate: (value) => {
      const result = validateProductUrl(value);

      return result.isValid || result.message;
    }
  });

  const { normalizedUrl } = validateProductUrl(productUrl);

  const outputType = await select({
    message: "Como deseja gerar o QR Code?",
    choices: [
      {
        name: "Exibir no terminal",
        value: "TERMINAL",
        description: "Mostra o QR Code diretamente no console."
      },
      {
        name: "Salvar como SVG",
        value: "SVG",
        description: "Gera um arquivo vetorial dentro da pasta output."
      },
      {
        name: "Salvar como PNG",
        value: "PNG",
        description: "Gera uma imagem PNG dentro da pasta output."
      }
    ]
  });

  switch (outputType) {
    case "TERMINAL": {
      const qrCode = await generateTerminalQrCode(normalizedUrl);

      logger.success("QR Code gerado com sucesso no terminal.");
      console.log("\n");
      console.log(qrCode);
      break;
    }

    case "SVG": {
      const outputPath = await generateSvgQrCode(normalizedUrl);

      logger.success("QR Code SVG gerado com sucesso.");
      console.log(`\nArquivo salvo em: ${outputPath}`);
      break;
    }

    case "PNG": {
      const outputPath = await generatePngQrCode(normalizedUrl);

      logger.success("QR Code PNG gerado com sucesso.");
      console.log(`\nArquivo salvo em: ${outputPath}`);
      break;
    }

    default:
      logger.warning("Formato inválido. Escolha uma das opções disponíveis.");
  }
}

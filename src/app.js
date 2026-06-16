// src/app.js

import { showMainMenu } from "./cli/menu.js";
import { handleQrCodeGeneration } from "./modules/qrcode/qrcode.controller.js";
import { handlePasswordGeneration } from "./modules/password/password.controller.js";
import { logger } from "./shared/logger.js";

/**
 * Função principal da aplicação.
 *
 * O loop mantém o programa em execução até o usuário escolher "Sair".
 * Cada opção do menu direciona para um módulo específico.
 */
export async function bootstrap() {
  logger.success("QR Code E-commerce CLI iniciado.");

  let shouldContinue = true;

  while (shouldContinue) {
    const selectedOption = await showMainMenu();

    switch (selectedOption) {
      case "GENERATE_QRCODE":
        await handleQrCodeGeneration();
        break;

      case "GENERATE_PASSWORD":
        await handlePasswordGeneration();
        break;

      case "EXIT":
        logger.success("Aplicação finalizada com sucesso.");
        shouldContinue = false;
        break;

      default:
        logger.warning(
          "Opção inválida. Escolha uma das opções disponíveis no menu."
        );
    }
  }
}

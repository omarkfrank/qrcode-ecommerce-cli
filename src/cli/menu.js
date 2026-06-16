// src/cli/menu.js

import { select } from "@inquirer/prompts";

/**
 * Exibe o menu principal da aplicação.
 *
 * Usamos select para limitar as opções do usuário.
 * Assim, ele não consegue escolher um valor fora do que foi definido.
 */
export async function showMainMenu() {
  return select({
    message: "Escolha como deseja prosseguir:",
    choices: [
      {
        name: "1 - Gerar QR Code para produto",
        value: "GENERATE_QRCODE",
        description:
          "Cria um QR Code a partir de um link de produto ou venda online."
      },
      {
        name: "2 - Gerar senha segura",
        value: "GENERATE_PASSWORD",
        description:
          "Gera uma senha forte para uso em lojas, painéis ou acessos internos."
      },
      {
        name: "0 - Sair",
        value: "EXIT",
        description: "Finaliza a aplicação."
      }
    ]
  });
}

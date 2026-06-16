// src/modules/password/password.controller.js

import { checkbox, number } from "@inquirer/prompts";

import { passwordConfig, passwordTypeChoices } from "./password.config.js";

import { generateSecurePassword } from "./password.service.js";
import { validatePasswordLength } from "./password.validator.js";
import { logger } from "../../shared/logger.js";

/**
 * Controller responsável pelo fluxo de geração de senha.
 *
 * Aqui controlamos a interação com o usuário:
 * - pergunta o tamanho da senha;
 * - pergunta quais tipos de caracteres serão utilizados;
 * - chama o service para gerar a senha;
 * - exibe o resultado no terminal.
 */
export async function handlePasswordGeneration() {
  logger.info("Módulo de senha selecionado.");

  const passwordLength = await number({
    message: "Informe o tamanho da senha:",
    default: passwordConfig.defaultLength,
    validate: (value) => {
      const result = validatePasswordLength(value);

      return result.isValid || result.message;
    }
  });

  const selectedTypes = await checkbox({
    message: "Selecione os tipos de caracteres:",
    choices: passwordTypeChoices,
    validate: (value) => {
      return value.length > 0 || "Selecione pelo menos um tipo de caractere.";
    }
  });

  const password = generateSecurePassword({
    length: passwordLength,
    selectedTypes
  });

  logger.success("Senha segura gerada com sucesso.");

  console.log(`
Senha gerada:

${password}

Atenção:
- Não salve senhas sensíveis em arquivos de texto sem proteção.
- Use um gerenciador de senhas sempre que possível.
`);
}

// src/modules/password/password.service.js

import { randomInt } from "node:crypto";

import { passwordCharacterSets } from "./password.config.js";
import { validatePasswordOptions } from "./password.validator.js";

/**
 * Retorna um caractere aleatório de um conjunto informado.
 *
 * Usamos randomInt do node:crypto em vez de Math.random(),
 * porque Math.random() não é indicado para geração de valores sensíveis.
 */
function getRandomCharacter(characterSet) {
  const randomIndex = randomInt(0, characterSet.length);

  return characterSet[randomIndex];
}

/**
 * Embaralha os caracteres usando Fisher-Yates Shuffle
 * com randomInt do node:crypto.
 *
 * Isso evita que a senha fique previsível, por exemplo:
 * sempre começando com maiúscula, depois número, depois símbolo.
 */
function shuffleSecurely(characters) {
  const shuffledCharacters = [...characters];

  for (let index = shuffledCharacters.length - 1; index > 0; index--) {
    const randomIndex = randomInt(0, index + 1);

    [shuffledCharacters[index], shuffledCharacters[randomIndex]] = [
      shuffledCharacters[randomIndex],
      shuffledCharacters[index]
    ];
  }

  return shuffledCharacters;
}

/**
 * Gera uma senha segura com base nas opções escolhidas pelo usuário.
 *
 * Regras aplicadas:
 * - valida o tamanho;
 * - valida os tipos selecionados;
 * - garante pelo menos um caractere de cada tipo escolhido;
 * - completa o restante da senha com caracteres aleatórios;
 * - embaralha o resultado final.
 */
export function generateSecurePassword({ length, selectedTypes }) {
  const validation = validatePasswordOptions({
    length,
    selectedTypes
  });

  if (!validation.isValid) {
    throw new Error(validation.message);
  }

  const selectedCharacterSets = selectedTypes.map((type) => {
    return passwordCharacterSets[type];
  });

  const fullCharacterSet = selectedCharacterSets.join("");

  const passwordCharacters = [];

  /**
   * Garante pelo menos um caractere de cada tipo selecionado.
   *
   * Exemplo:
   * Se o usuário escolheu letras, números e símbolos,
   * a senha final obrigatoriamente terá pelo menos um de cada.
   */
  for (const characterSet of selectedCharacterSets) {
    passwordCharacters.push(getRandomCharacter(characterSet));
  }

  /**
   * Completa a senha até atingir o tamanho solicitado.
   */
  while (passwordCharacters.length < length) {
    passwordCharacters.push(getRandomCharacter(fullCharacterSet));
  }

  return shuffleSecurely(passwordCharacters).join("");
}

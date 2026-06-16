// src/modules/password/password.validator.js

import { passwordConfig } from "./password.config.js";

/**
 * Valida o tamanho da senha.
 *
 * A senha precisa respeitar os limites definidos em password.config.js.
 */
export function validatePasswordLength(length) {
  if (!Number.isInteger(length)) {
    return {
      isValid: false,
      message: "Informe um número inteiro para o tamanho da senha."
    };
  }

  if (length < passwordConfig.minLength) {
    return {
      isValid: false,
      message: `A senha deve ter no mínimo ${passwordConfig.minLength} caracteres.`
    };
  }

  if (length > passwordConfig.maxLength) {
    return {
      isValid: false,
      message: `A senha deve ter no máximo ${passwordConfig.maxLength} caracteres.`
    };
  }

  return {
    isValid: true,
    message: "Tamanho válido."
  };
}

/**
 * Valida se pelo menos um tipo de caractere foi selecionado.
 */
export function validateSelectedPasswordTypes(selectedTypes) {
  if (!Array.isArray(selectedTypes) || selectedTypes.length === 0) {
    return {
      isValid: false,
      message: "Selecione pelo menos um tipo de caractere."
    };
  }

  return {
    isValid: true,
    message: "Tipos de caracteres válidos."
  };
}

/**
 * Validação completa das opções de senha.
 */
export function validatePasswordOptions({ length, selectedTypes }) {
  const lengthValidation = validatePasswordLength(length);

  if (!lengthValidation.isValid) {
    return lengthValidation;
  }

  const typesValidation = validateSelectedPasswordTypes(selectedTypes);

  if (!typesValidation.isValid) {
    return typesValidation;
  }

  return {
    isValid: true,
    message: "Opções de senha válidas."
  };
}

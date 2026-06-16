// src/modules/password/password.config.js

/**
 * Configurações centralizadas do módulo de senha.
 *
 * Manter essas regras em um arquivo separado facilita futuras alterações,
 * como mudar tamanho mínimo, máximo ou conjuntos de caracteres.
 */
export const passwordConfig = {
  minLength: 8,
  maxLength: 64,
  defaultLength: 16
};

/**
 * Conjuntos de caracteres disponíveis para geração de senha.
 *
 * Evitamos caracteres extremamente ambíguos em alguns cenários,
 * mas mantemos uma boa variedade para gerar senhas fortes.
 */
export const passwordCharacterSets = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%&*()-_=+[]{};:,.<>?"
};

/**
 * Opções exibidas no prompt do terminal.
 *
 * O checked: true deixa todas as opções selecionadas por padrão,
 * melhorando a experiência do usuário.
 */
export const passwordTypeChoices = [
  {
    name: "Letras maiúsculas",
    value: "uppercase",
    checked: true
  },
  {
    name: "Letras minúsculas",
    value: "lowercase",
    checked: true
  },
  {
    name: "Números",
    value: "numbers",
    checked: true
  },
  {
    name: "Símbolos",
    value: "symbols",
    checked: true
  }
];

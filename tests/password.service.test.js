// tests/password.service.test.js

import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { generateSecurePassword } from "../src/modules/password/password.service.js";
import { passwordCharacterSets } from "../src/modules/password/password.config.js";

function hasCharacterFromSet(value, characterSet) {
  return [...value].some((character) => characterSet.includes(character));
}

describe("generateSecurePassword", () => {
  test("deve gerar senha com o tamanho solicitado", () => {
    const password = generateSecurePassword({
      length: 16,
      selectedTypes: ["uppercase", "lowercase", "numbers", "symbols"]
    });

    assert.equal(password.length, 16);
  });

  test("deve gerar senha contendo pelo menos um caractere de cada tipo selecionado", () => {
    const password = generateSecurePassword({
      length: 32,
      selectedTypes: ["uppercase", "lowercase", "numbers", "symbols"]
    });

    assert.equal(
      hasCharacterFromSet(password, passwordCharacterSets.uppercase),
      true
    );
    assert.equal(
      hasCharacterFromSet(password, passwordCharacterSets.lowercase),
      true
    );
    assert.equal(
      hasCharacterFromSet(password, passwordCharacterSets.numbers),
      true
    );
    assert.equal(
      hasCharacterFromSet(password, passwordCharacterSets.symbols),
      true
    );
  });

  test("deve gerar senha apenas com letras maiúsculas quando somente uppercase for selecionado", () => {
    const password = generateSecurePassword({
      length: 16,
      selectedTypes: ["uppercase"]
    });

    assert.match(password, /^[A-Z]+$/);
  });

  test("deve gerar senha apenas com números quando somente numbers for selecionado", () => {
    const password = generateSecurePassword({
      length: 16,
      selectedTypes: ["numbers"]
    });

    assert.match(password, /^[0-9]+$/);
  });

  test("deve lançar erro quando o tamanho da senha for inválido", () => {
    assert.throws(
      () =>
        generateSecurePassword({
          length: 4,
          selectedTypes: ["uppercase"]
        }),
      /A senha deve ter no mínimo 8 caracteres./
    );
  });

  test("deve lançar erro quando nenhum tipo de caractere for selecionado", () => {
    assert.throws(
      () =>
        generateSecurePassword({
          length: 16,
          selectedTypes: []
        }),
      /Selecione pelo menos um tipo de caractere./
    );
  });
});

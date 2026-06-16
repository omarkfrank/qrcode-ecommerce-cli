// tests/password.validator.test.js

import { describe, test } from "node:test";
import assert from "node:assert/strict";

import {
  validatePasswordLength,
  validatePasswordOptions,
  validateSelectedPasswordTypes
} from "../src/modules/password/password.validator.js";

describe("validatePasswordLength", () => {
  test("deve aceitar tamanho válido", () => {
    const result = validatePasswordLength(16);

    assert.equal(result.isValid, true);
    assert.equal(result.message, "Tamanho válido.");
  });

  test("deve rejeitar tamanho menor que o mínimo", () => {
    const result = validatePasswordLength(4);

    assert.equal(result.isValid, false);
    assert.equal(result.message, "A senha deve ter no mínimo 8 caracteres.");
  });

  test("deve rejeitar tamanho maior que o máximo", () => {
    const result = validatePasswordLength(100);

    assert.equal(result.isValid, false);
    assert.equal(result.message, "A senha deve ter no máximo 64 caracteres.");
  });

  test("deve rejeitar valor que não seja número inteiro", () => {
    const result = validatePasswordLength(10.5);

    assert.equal(result.isValid, false);
    assert.equal(
      result.message,
      "Informe um número inteiro para o tamanho da senha."
    );
  });
});

describe("validateSelectedPasswordTypes", () => {
  test("deve aceitar tipos selecionados", () => {
    const result = validateSelectedPasswordTypes(["uppercase", "numbers"]);

    assert.equal(result.isValid, true);
    assert.equal(result.message, "Tipos de caracteres válidos.");
  });

  test("deve rejeitar lista vazia de tipos", () => {
    const result = validateSelectedPasswordTypes([]);

    assert.equal(result.isValid, false);
    assert.equal(result.message, "Selecione pelo menos um tipo de caractere.");
  });
});

describe("validatePasswordOptions", () => {
  test("deve aceitar opções válidas de senha", () => {
    const result = validatePasswordOptions({
      length: 16,
      selectedTypes: ["uppercase", "lowercase", "numbers", "symbols"]
    });

    assert.equal(result.isValid, true);
    assert.equal(result.message, "Opções de senha válidas.");
  });

  test("deve rejeitar opções com tamanho inválido", () => {
    const result = validatePasswordOptions({
      length: 4,
      selectedTypes: ["uppercase"]
    });

    assert.equal(result.isValid, false);
    assert.equal(result.message, "A senha deve ter no mínimo 8 caracteres.");
  });

  test("deve rejeitar opções sem tipos selecionados", () => {
    const result = validatePasswordOptions({
      length: 16,
      selectedTypes: []
    });

    assert.equal(result.isValid, false);
    assert.equal(result.message, "Selecione pelo menos um tipo de caractere.");
  });
});

// tests/qrcode.validator.test.js

import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { validateProductUrl } from "../src/modules/qrcode/qrcode.validator.js";

describe("validateProductUrl", () => {
  test("deve aceitar uma URL HTTPS válida", () => {
    const result = validateProductUrl("https://loja.com/produto/123");

    assert.equal(result.isValid, true);
    assert.equal(result.message, "URL válida.");
    assert.equal(result.normalizedUrl, "https://loja.com/produto/123");
  });

  test("deve aceitar uma URL HTTP válida", () => {
    const result = validateProductUrl("http://loja.com/produto/123");

    assert.equal(result.isValid, true);
    assert.equal(result.normalizedUrl, "http://loja.com/produto/123");
  });

  test("deve rejeitar valor vazio", () => {
    const result = validateProductUrl("");

    assert.equal(result.isValid, false);
    assert.equal(
      result.message,
      "Informe o link do produto ou página de venda."
    );
  });

  test("deve rejeitar URL sem protocolo", () => {
    const result = validateProductUrl("loja.com/produto/123");

    assert.equal(result.isValid, false);
    assert.equal(
      result.message,
      "Informe uma URL válida. Exemplo: https://loja.com/produto/123"
    );
  });

  test("deve rejeitar protocolo diferente de HTTP ou HTTPS", () => {
    const result = validateProductUrl("ftp://loja.com/produto/123");

    assert.equal(result.isValid, false);
    assert.equal(result.message, "A URL deve começar com http:// ou https://.");
  });
});

// tests/qrcode.utils.test.js

import { describe, test } from "node:test";
import assert from "node:assert/strict";

import {
  buildQrCodeFileName,
  sanitizeFileName
} from "../src/modules/qrcode/qrcode.utils.js";

describe("sanitizeFileName", () => {
  test("deve transformar texto em um nome seguro para arquivo", () => {
    const result = sanitizeFileName("Minha Loja.com.br");

    assert.equal(result, "minha-loja-com-br");
  });

  test("deve remover acentos e caracteres especiais", () => {
    const result = sanitizeFileName("Café & Açaí - Produto 01");

    assert.equal(result, "cafe-acai-produto-01");
  });

  test("deve remover hífens duplicados e hífens nas extremidades", () => {
    const result = sanitizeFileName("---Produto!!! Especial---");

    assert.equal(result, "produto-especial");
  });
});

describe("buildQrCodeFileName", () => {
  test("deve criar nome de arquivo SVG baseado no domínio da URL", () => {
    const fileName = buildQrCodeFileName(
      "https://www.mercadolivre.com.br/produto/123",
      "svg"
    );

    assert.match(
      fileName,
      /^qrcode-mercadolivre-com-br-\d{4}-\d{2}-\d{2}-\d{6}\.svg$/
    );
  });

  test("deve criar nome de arquivo PNG baseado no domínio da URL", () => {
    const fileName = buildQrCodeFileName(
      "https://www.amazon.com.br/produto/123",
      "png"
    );

    assert.match(
      fileName,
      /^qrcode-amazon-com-br-\d{4}-\d{2}-\d{2}-\d{6}\.png$/
    );
  });
});

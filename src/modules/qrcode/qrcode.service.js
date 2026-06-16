// src/modules/qrcode/qrcode.service.js

import QRCode from "qrcode";
import { mkdir } from "node:fs/promises";
import path from "node:path";

import { qrCodeConfig } from "./qrcode.config.js";
import { buildQrCodeFileName } from "./qrcode.utils.js";

const OUTPUT_DIRECTORY = path.resolve("output");

/**
 * Gera um QR Code diretamente no terminal.
 *
 * Esse modo é ideal para uso rápido, testes e demonstração
 * direta no console.
 */
export async function generateTerminalQrCode(url) {
  return QRCode.toString(url, qrCodeConfig.terminal);
}

/**
 * Gera um QR Code em arquivo SVG.
 *
 * SVG é excelente para portfólio, documentação, sites e materiais digitais,
 * porque é vetorial e não perde qualidade ao redimensionar.
 */
export async function generateSvgQrCode(url) {
  await mkdir(OUTPUT_DIRECTORY, { recursive: true });

  const fileName = buildQrCodeFileName(url, "svg");
  const outputPath = path.join(OUTPUT_DIRECTORY, fileName);

  await QRCode.toFile(outputPath, url, {
    ...qrCodeConfig.image,
    type: "svg"
  });

  return outputPath;
}

/**
 * Gera um QR Code em arquivo PNG.
 *
 * PNG é útil para uso prático em lojas, imagens de produto,
 * catálogos, posts, banners e materiais de venda.
 */
export async function generatePngQrCode(url) {
  await mkdir(OUTPUT_DIRECTORY, { recursive: true });

  const fileName = buildQrCodeFileName(url, "png");
  const outputPath = path.join(OUTPUT_DIRECTORY, fileName);

  await QRCode.toFile(outputPath, url, {
    ...qrCodeConfig.image,
    type: "png"
  });

  return outputPath;
}

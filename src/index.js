// src/index.js

import { bootstrap } from "./app.js";

/**
 * Ponto de entrada da aplicação.
 *
 * Centralizamos o try/catch aqui para capturar erros inesperados
 * e evitar que a aplicação quebre sem uma mensagem amigável.
 */
bootstrap().catch((error) => {
  console.error("\n❌ Erro inesperado ao executar a aplicação:");
  console.error(error.message);

  process.exit(1);
});

// src/shared/logger.js

/**
 * Logger simples e centralizado da aplicação.
 *
 * A ideia é evitar espalhar console.log, console.error e console.warn
 * diretamente por todo o projeto.
 */
export const logger = {
  success(message) {
    console.log(`\n✅ ${message}`);
  },

  info(message) {
    console.log(`\nℹ️  ${message}`);
  },

  warning(message) {
    console.log(`\n⚠️  ${message}`);
  },

  error(message) {
    console.error(`\n❌ ${message}`);
  }
};

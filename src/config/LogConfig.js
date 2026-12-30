import pino from 'pino';
import pretty from 'pino-pretty';

/**
 * Leaves out the SQL that Sequelize adds to its errors. It holds the original values of thousands of rows.
 */
export function serializeError(error) {
  const {name, message, stack} = error;
  return {type: name, message, stack, code: error.code ?? error.original?.code};
}

/**
 * To see debug logs, set the environment variable PINO_LOG_LEVEL to 'debug'. ex:
 *    Linux: export PINO_LOG_LEVEL=debug
 *    Windows: set PINO_LOG_LEVEL=debug
 */
export default pino({
  level: process.env.PINO_LOG_LEVEL || 'info',
  timestamp: pino.stdTimeFunctions.isoTime,
  serializers: {err: serializeError},
  // Written right away, because process.exit() would drop lines that are still waiting.
}, pretty({colorize: true, sync: true}));

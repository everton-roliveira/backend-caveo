export interface LoggerPort {
  setContext(context: string): void;
  log(message: string): void;
  error(message: string, trace?: string): void;
  warn(message: string): void;
  debug(message: string): void;
}
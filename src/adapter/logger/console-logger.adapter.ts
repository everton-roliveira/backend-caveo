import { LoggerPort } from "../../core/ports/outbound/logger/logger.port";

export class ConsoleLoggerAdapter implements LoggerPort {
    private context = "AppLogger";

    setContext(context: string): void {
        this.context = context;
    }

    private format(level: string, message: string) {
        const time = new Date().toISOString();
        const ctx = this.context ? `[${this.context}]` : "";
        return `${time} ${level} ${ctx} ${message}`;
    }

    log(message: string): void {
        console.log(this.format("INFO", message));
    }
    error(message: string, trace?: string): void {
        console.error(this.format("ERROR", message));
        if (trace) console.error(trace);
    }
    warn(message: string): void {
        console.warn(this.format("WARN", message));
    }
    debug(message: string): void {
        if (process.env.NODE_ENV === 'production') return;
        console.debug(this.format("DEBUG", message));
    }
}

export const consoleLogger = new ConsoleLoggerAdapter();

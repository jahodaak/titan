type LogLevel = "INFO" | "WARN" | "ERROR" | "SCAN" | "SSH";

type LogEvent = {
    time: string;
    level: LogLevel;
    message: string;
};

type Listener = (e: LogEvent) => void;

class LoggerBus {
    private listeners: Listener[] = [];

    log(level: LogLevel, message: string) {
        const event: LogEvent = {
            time: new Date().toLocaleTimeString(),
            level,
            message
        };

        this.listeners.forEach(l => l(event));
    }

    subscribe(listener: Listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }
}

export const Logger = new LoggerBus();

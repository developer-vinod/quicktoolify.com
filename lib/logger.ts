export function writeLog(level: string, module: string, message: string, extra?: unknown) {
  const prefix = `[${level.toUpperCase()}] [${module}] ${message}`;
  if (extra !== undefined) {
    console.log(prefix, extra);
  } else {
    console.log(prefix);
  }
}

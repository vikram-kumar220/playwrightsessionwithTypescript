export class customLogger {


 private timestamp(): string {
   return new Date().toISOString();
 }


 info(message: string, ...args: any[]) {
   console.log('\u001b[32m',`[${this.timestamp()}] INFO: ${message}`, ...args);
 }


 error(message: string, ...args: any[]) {
   console.error('\u001b[31m',`[${this.timestamp()}] ERROR: ${message}`, ...args);
 }


 warn(message: string, ...args: any[]) {
   console.warn(`[${this.timestamp()}] WARN: ${message}`, ...args);
 }
}

export class Span {
  async traceAsyncFn(fn: Function) {
    console.log("Tracing function execution.");
    await fn();
  }
}
class CustomError extends Error {
  constructor(message, statusCode) {
    super(message); // pass message to the base error class
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.success = false;
    this.isOperational = true;
    Error.captureStackTrace(this, this.contructor); // Clean the stack trace
  }
}

export default CustomError;

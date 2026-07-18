const { createLogger, format, transports, level } = require("winston");
//const { stack } = require("../routes");
// const { combine, timestamp, label, printf ,errors,json,stack} = format;
const { combine, timestamp, label, printf, errors, splat } = format;

const fs = require("fs");
const path=require("path")
const logDir = path.join(__dirname, "../logs");

if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}
const myFormat = printf((info) => {
  const { level, timestamp, stack } = info;

  const msg =stack ||(typeof info.message === "object"? JSON.stringify(info.message): info.message);
  return `${timestamp}|[${info.label || "app"}]|${level}:${msg}`;
});
const getLogger=(fileName)=>{
    const logger = createLogger({
        level: "info",
      format: combine(
        timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        label({ label: "auth" }),
        errors({ stack: true }),
        // json(),
        // format.colorize({ all: true }),
        myFormat,
      ),
      transports: [
        new transports.File({ filename: path.join(logDir, `${fileName}.log`) }),
        new transports.File({ filename: path.join(logDir, "all.log") }),
        new transports.Console(),
      ],
    });
 return logger;
};
module.exports = getLogger;
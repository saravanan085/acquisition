import fs from 'fs'

import winston from 'winston'
import DailyRotateFile from 'winston-daily-rotate-file'

// Check if logs folder exists
if (!fs.existsSync('logs')) {
  fs.mkdirSync('logs')
}

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  defaultMeta: { service: 'user-service' },
  transports: [
    // DAILY ERROR LOG
    new DailyRotateFile({
      dirname: 'logs',
      filename: '%DATE%.error.log',
      datePattern: 'YYYYMMDD',
      level: 'error',
      zippedArchive: false,
      maxFiles: '30d'
    }),

    // DAILY COMBINED LOG
    new DailyRotateFile({
      dirname: 'logs',
      filename: '%DATE%.combined.log',
      datePattern: 'YYYYMMDD',
      zippedArchive: false,
      maxFiles: '30d'
    })
  ]
})

if (process.env.NODE_ENV !== 'production') {
  logger.add(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        winston.format.printf(
          (info) => `[${info.timestamp}] ${info.level}: ${info.message}`
        )
      )
    })
  )
}

export default logger

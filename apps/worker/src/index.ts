import { loadWorkerConfig } from './config.js'

const config = loadWorkerConfig(process.env)
console.info(`ad.agentic worker in ${config.INTEGRATION_MODE} mode. No jobs are registered.`)

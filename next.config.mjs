import { fileURLToPath } from 'node:url'
import { dirname } from 'node:path'

const projectRoot = dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the file-tracing root to this project so an unrelated lockfile higher
  // up the filesystem doesn't get picked as the workspace root.
  outputFileTracingRoot: projectRoot,
}

export default nextConfig

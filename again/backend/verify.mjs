import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const read = name => readFileSync(name, 'utf8')
const scripts = [...read('../index.html').matchAll(/<script>([\s\S]*?)<\/script>/g)]
const main = scripts.find(m=>m[1].includes('function follow12()'))[1]
const code = [read('mock.txt'), main, read('scenarios.txt')].join('\n')
const result = spawnSync(process.execPath, ['--input-type=module','-'], {input:code, stdio:['pipe','inherit','inherit']})
if(result.error) throw result.error
process.exitCode = result.status ?? 1

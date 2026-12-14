import { handleMockRequest } from './../src/mock/adapter.js'
import * as db from './../src/mock/db.js'
const call = (o) =>
  handleMockRequest({
    method: o.method || 'GET',
    url: o.path,
    params: o.params,
    data: o.body === undefined ? undefined : JSON.stringify(o.body),
    headers: { ...(o.token ? { Authorization: `Bearer ${o.token}` } : {}), ...(o.headers || {}) }
  })
const login = await call({
  method: 'POST',
  path: '/auth/login',
  body: { username: 'admin', password: 'admin123' }
})
const TOKEN = login.data.token
const spec = []
const probe = async (id, method, path, body, params) => {
  const e = await call({ method, path, body, params, token: TOKEN })
  spec.push({ id, method, path, body, params, code: e.code, message: e.message, data: e.data })
}
await probe('A01', 'POST', '/auth/login', { username: 'admin', password: 'admin123' }, undefined)
await probe('A02', 'GET', '/auth/me')
await probe('A03', 'GET', '/iot/devices', undefined, { page: 1, size: 2 })
await probe('A03b', 'GET', '/iot/devices/' + db.devices[0].code)
await probe('A06', 'GET', '/iot/realtime', undefined, { plotId: db.plots[0].id })
await probe('A07', 'GET', '/iot/history', undefined, {
  deviceCode: db.devices[0].code,
  interval: 60
})
await probe('A08', 'GET', '/ctl/strategies', undefined, { page: 1, size: 2 })
await probe('A09', 'GET', '/ctl/logs', undefined, { page: 1, size: 2 })
await probe('A10', 'GET', '/gis/plots')
await probe('A10b', 'GET', '/gis/plots/' + db.plots[0].id + '/boundary')
await probe('A11', 'GET', '/farm/plans', undefined, { page: 1, size: 2 })
await probe('A12', 'GET', '/farm/records', undefined, { page: 1, size: 2 })
await probe('A13', 'GET', '/farm/tasks', undefined, { page: 1, size: 2 })
await probe('A14', 'GET', '/supply/stock', undefined, { page: 1, size: 2 })
await probe('A15', 'GET', '/supply/pesticide-logs', undefined, { page: 1, size: 2 })
await probe('A16', 'GET', '/harvest/batches', undefined, { page: 1, size: 2 })
await probe('A17', 'GET', '/trace/codes', undefined, { page: 1, size: 2 })
await probe('A18', 'GET', '/trace/inspections', undefined, { page: 1, size: 2 })
await probe('A19', 'GET', '/alarms', undefined, { page: 1, size: 2 })
await probe('A19b', 'GET', '/alarms/statistics')
await probe('A20', 'GET', '/ai/diagnosis', undefined, { page: 1, size: 2 })
await probe('A21', 'GET', '/reports', undefined, { page: 1, size: 2 })
await probe('A22', 'GET', '/trade/orders', undefined, { page: 1, size: 2 })
await probe('A23', 'GET', '/trade/goods', undefined, { page: 1, size: 2 })
await probe('A24', 'GET', '/trade/customers', undefined, { page: 1, size: 2 })
await probe('A25', 'GET', '/system/users', undefined, { page: 1, size: 2 })
await probe('A26', 'GET', '/system/roles', undefined, { page: 1, size: 2 })
await probe('A27', 'GET', '/open/apps')
await probe('A28', 'GET', '/gis/statistics')
await probe('A29', 'GET', '/supply/statistics')
await probe('A30', 'GET', '/ctl/safety-lock')
import fs from 'node:fs'
import { resolve } from 'node:path'
// 输出路径：命令行第一个参数 > 环境变量 SPEC_OUT > 当前工作目录下的 spec.json
const OUT = resolve(process.argv[2] || process.env.SPEC_OUT || 'spec.json')
fs.writeFileSync(OUT, JSON.stringify(spec, null, 1))
for (const s of spec)
  console.log(
    s.id.padEnd(5),
    s.method.padEnd(5),
    s.path.padEnd(34),
    'code=' + s.code,
    'keys=' +
      (s.data && typeof s.data === 'object' ? Object.keys(s.data).join(',') : typeof s.data).slice(
        0,
        90
      )
  )

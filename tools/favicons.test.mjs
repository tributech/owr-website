import { test } from 'node:test'
import assert from 'node:assert/strict'
import { refreshFavicons } from '../src/lib/favicons.ts'

test('returns to the original icon on a failed read or unknown theme', async () => {
  const icon = { href: '/favicon.ico' }
  for (const theme of ['christmas', 'new_year']) {
    await refreshFavicons([icon], async () => ({ theme }))
    assert.equal(icon.href, `/${theme}/favicon.ico`)
    await refreshFavicons([icon], async () => null)
    assert.equal(icon.href, '/favicon.ico')
  }
  await refreshFavicons([icon], async () => ({ theme: 'other' }))
  assert.equal(icon.href, '/favicon.ico')
})

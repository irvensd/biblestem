import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { JSDOM } from 'jsdom'
import { act } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { AccountField, AccountNotice, AccountSubmit } from './AccountFields'

describe('Account forms', () => {
  it('associates each field with its label and autofill purpose', () => {
    for (const field of ['name', 'email', 'current-password', 'new-password'] as const) {
      const dom = JSDOM.fragment(
        renderToStaticMarkup(
          <AccountField field={field} value="" disabled={false} onChange={() => {}} />,
        ),
      )
      const input = dom.querySelector('input')!
      assert.equal(input.autocomplete, field)
      assert.equal(input.labels?.length, 1)
      assert.ok(input.required)
      assert.equal(input.getAttribute('minlength'), field === 'new-password' ? '6' : null)
      assert.equal(
        Boolean(dom.querySelector('a[href="/forgot-password"]')),
        field === 'current-password',
      )
    }
  })

  it('keeps the reveal control separate from submission, preserving the entered value', async () => {
    const dom = new JSDOM('<div id="app"></div>', { url: 'http://localhost/' })
    Object.assign(globalThis, {
      window: dom.window,
      document: dom.window.document,
      IS_REACT_ACT_ENVIRONMENT: true,
    })
    const { createRoot } = await import('react-dom/client')
    const root = createRoot(document.getElementById('app')!)
    try {
      await act(async () => {
        root.render(
          <AccountField
            field="new-password"
            value="example"
            onChange={() => {}}
            disabled={false}
          />,
        )
      })
      const button = document.querySelector('button')!
      const password = document.querySelector('input')!
      assert.equal(button.type, 'button')
      assert.equal(password.type, 'password')
      await act(async () => button.click())
      assert.equal(button.getAttribute('aria-label'), 'Hide password')
      assert.equal(password.type, 'text')
      await act(async () => button.click())
      assert.equal(button.getAttribute('aria-label'), 'Show password')
      assert.equal(password.type, 'password')
      assert.equal(password.value, 'example')
    } finally {
      await act(async () => root.unmount())
      dom.window.close()
    }
  })

  it('disables entry, reveal and submission together while waiting', () => {
    const dom = JSDOM.fragment(
      renderToStaticMarkup(
        <form>
          <AccountField field="new-password" value="" disabled onChange={() => {}} />
          <AccountSubmit disabled>Save password</AccountSubmit>
        </form>,
      ),
    )
    assert.equal(dom.querySelectorAll(':disabled').length, 3)
  })

  it('announces errors and keeps a successful form free of alerts', () => {
    const notice = (error: string | null) =>
      JSDOM.fragment(
        renderToStaticMarkup(<AccountNotice configured error={error} />),
      ).querySelector('[role="alert"]')
    assert.equal(notice(null), null)
    assert.equal(notice('Try again')?.textContent, 'Try again')
  })
})

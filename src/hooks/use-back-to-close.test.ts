import { test } from 'node:test'
import assert from 'node:assert/strict'
import { backToCloseCore, shouldCloseOnDrag } from './use-back-to-close.ts'

test('a long drag, or a fast flick of at least 30 px, to the right closes the menu', () => {
  assert.equal(shouldCloseOnDrag(81, 0), true)
  assert.equal(shouldCloseOnDrag(31, 401), true)
})

test('a thumb slip during a tap does not close it, however fast', () => {
  assert.equal(shouldCloseOnDrag(10, 500), false)
  assert.equal(shouldCloseOnDrag(0, 401), false)
  assert.equal(shouldCloseOnDrag(30, 2000), false)
})

test('short, slow or leftward drags keep it open', () => {
  assert.equal(shouldCloseOnDrag(80, 0), false)
  assert.equal(shouldCloseOnDrag(-200, -900), false)
  assert.equal(shouldCloseOnDrag(40, 100), false)
})

/** A fake window: a history stack and popstate listeners */
function fakeWin() {
  const stack: unknown[] = ['page']
  const listeners = new Set<() => void>()
  let backs = 0
  const win = {
    history: {
      pushState: (s: unknown) => { stack.push(s) },
      back: () => { backs++; stack.pop(); for (const l of [...listeners]) l() },
    },
    addEventListener: (_: 'popstate', l: () => void) => { listeners.add(l) },
    removeEventListener: (_: 'popstate', l: () => void) => { listeners.delete(l) },
  }
  return { win, stack, backs: () => backs, pressBack: () => win.history.back() }
}

test('opening pushes one { menu: true } entry', () => {
  const f = fakeWin()
  backToCloseCore(f.win, () => {})
  assert.deepEqual(f.stack, ['page', { menu: true }])
})

test('the back button while open closes the menu once and leaves the page', () => {
  const f = fakeWin()
  let closes = 0
  backToCloseCore(f.win, () => { closes++ })
  f.pressBack()
  assert.equal(closes, 1)
  assert.deepEqual(f.stack, ['page'])
})

test('closing another way pops the pushed entry exactly once', () => {
  const f = fakeWin()
  let closes = 0
  const done = backToCloseCore(f.win, () => { closes++ })
  done()
  assert.equal(f.backs(), 1)
  assert.equal(closes, 0)
  assert.deepEqual(f.stack, ['page'])
})

test('after a back-button close, cleanup does not go back again', () => {
  const f = fakeWin()
  const done = backToCloseCore(f.win, () => {})
  f.pressBack()
  done()
  assert.equal(f.backs(), 1)
})

test('re-opening does not stack a second entry', () => {
  const f = fakeWin()
  backToCloseCore(f.win, () => {})()
  backToCloseCore(f.win, () => {})
  assert.deepEqual(f.stack, ['page', { menu: true }])
})

test('closing for a menu link leaves the entry for the link to replace', () => {
  const f = fakeWin()
  const done = backToCloseCore(f.win, () => {})
  done(true)
  assert.equal(f.backs(), 0)
})

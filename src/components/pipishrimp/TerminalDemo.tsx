/**
 * The hero's terminal window: a static, illustrative session.
 *
 * It is decoration for the product pitch, so it is hidden from assistive tech
 * and the real copy lives in the heading and description next to it.
 */
export function TerminalDemo() {
  return (
    <div className="ps-term" aria-hidden="true">
      <div className="ps-term-bar">
        <span className="ps-term-dot" />
        <span className="ps-term-dot" />
        <span className="ps-term-dot" />
        <span className="ml-2">pipishrimp — zsh</span>
      </div>
      <div className="ps-term-body">
        <span className="ps-term-line ps-term-cmd" data-step="1">
          <span className="ps-term-prompt">❯</span> pipishrimp
        </span>
        <span className="ps-term-line ps-term-dim" data-step="2">
          pipishrimp 0.1.6 · session restored · 3 tools allowed
        </span>
        <span className="ps-term-line ps-term-cmd" data-step="3">
          <span className="ps-term-prompt">❯</span> rename the auth module and run the tests
        </span>
        <span className="ps-term-line ps-term-dim" data-step="4">
          ● read &nbsp;src/auth/session.rs &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;12ms
        </span>
        <span className="ps-term-line ps-term-dim" data-step="5">
          ● edit &nbsp;src/auth/session.rs → auth/session/mod.rs &nbsp;31ms
        </span>
        <span className="ps-term-line ps-term-dim" data-step="6">
          ● run &nbsp;&nbsp;cargo test --lib auth &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;1.2s
        </span>
        <span className="ps-term-line ps-term-ok" data-step="6">
          ✓ 4 files changed · 18 tests passed
        </span>
      </div>
    </div>
  );
}

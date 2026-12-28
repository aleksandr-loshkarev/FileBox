# FileBox

### Task 1.2

- When running `app.js`, variables declared with `var` or `const` are not added to `global`/`globalThis`, so `globalThis.hello` or `globalThis.replacedNode` returns `undefined`.
- When running the code in a browser, a `var` variable is hoisted and added to `globalThis`/`window`, but a `const` variable is not. As a result, `globalThis.replacedNode`/`window.replacedNode` returns `undefined`.


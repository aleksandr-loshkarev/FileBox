# FileBox

### Task 1.2

`var` declarations are hoisted, but they do not become global variables in Node.js because Node.js wraps each file in a function. In a browser, scripts execute in the global scope, where `window` is the global object.

Data should not be stored in a global variable because each request could overwrite data from another request, potentially causing data leaks.


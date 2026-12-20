# DevKit Lite

A lightweight, open-source browser toolkit for everyday developer tasks. No installation, account, external library, analytics, or API key is needed. All processing takes place in the browser.

**Project status:** Initial release (v0.1.0). Community adoption and contribution metrics have not yet been established.

## Features

| Utility | Function |
| --- | --- |
| JSON formatter | Pretty-print, minify and validate JSON; choose indentation |
| Password generator | Generate 8–128-character passwords with selected character sets |
| Base64 | Encode and decode UTF-8 text, including emoji |
| Regex tester | Test JavaScript patterns and flags; inspect offsets and capture groups |
| UUID generator | Generate up to 100 random RFC 4122-style version 4 UUIDs |
| Text comparison | Compare up to 1,000 lines per input with a line-based diff |
| Theme | Dark and light modes; preference saved locally when supported |

## Run it

1. Extract the ZIP if you received the project as an archive.
2. Open `index.html` in a current Chrome, Edge, Firefox or Safari browser.

No build is required. Alternatively, from this directory with Python installed, run:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. This is useful if your browser restricts workers or clipboard access for local files.

## Test it

Install Node.js 20 or newer. No npm packages are required.

```sh
npm run check
npm test
```

The tests cover the core functions, including invalid inputs, Unicode, password character sets, UUID format, zero-length regex matches, and diff reconstruction. GitHub Actions is configured to run the checks on pushes and pull requests.

## Privacy and limits

- There are no network calls in the application. The theme is stored using localStorage when allowed; editor contents are retained in memory while the page is open, not persisted across reloads.
- Passwords and UUIDs use the browser's cryptographic random source, not Math.random.
- Regex execution is isolated in a worker with a 1.5-second timeout and a 200-match display limit. Test strings are limited to 200,000 characters.
- Text comparison is line-based, limited to 1,000 lines and 500,000 characters per input; it does not perform character-level highlighting.
- JSON formatting uses JavaScript's native parser and can alter large integer precision or discard duplicate object keys. Do not use it for lossless numeric data.
- Base64 is encoding, not encryption. It handles standard padded Base64 representing UTF-8 text.
- Copying places output on your system clipboard. Avoid copying secrets on shared devices.
- The toolkit is provided as-is; there has been no independent security audit.

## Project structure

```
index.html            App entry point
src/app.js            Interface and event handling
src/tools.js          Reusable utility functions
src/styles.css        Responsive layout and themes
tests/tools.test.js   Automated unit tests
.github/workflows/ci.yml
PUBLISHING.md         GitHub publishing instructions
CONTRIBUTING.md       Contribution process
LICENSE               MIT license
```

## Contribute

Report reproducible bugs, propose improvements or open a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Roadmap

- Add URL encoding and decoding.
- Add accessibility and browser-integration coverage.
- Explore character-level text comparison.

These are proposed improvements, not completed features.

## License

[MIT](LICENSE).

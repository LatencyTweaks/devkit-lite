# Contributing to DevKit Lite

Thanks for your interest. Contributions are welcome.

## Report an issue

Describe what you expected, what happened, the browser/version and reproducible steps. Use fabricated sample data, not passwords, private tokens or personal information.

## Submit a change

1. Fork the repository and clone your fork.
2. Create a branch: `git switch -c fix/short-description`.
3. Keep changes focused and dependency-free where practical.
4. Add or update automated tests for changes to utility functions.
5. Run `npm run check` and `npm test`, then try the affected feature in a browser.
6. Open a pull request explaining the change and any limitations.

Keep application inputs local, avoid introducing telemetry, render user content as text, and preserve accessible names and keyboard navigation. All contributions are offered under the project's MIT license.

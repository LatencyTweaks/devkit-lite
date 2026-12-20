# Testing checklist

Run `npm run check` and `npm test` from the project directory. The unit tests exercise the pure utility functions independently of the browser UI.

For a manual browser smoke test, open index.html or serve the folder locally, then verify:

- JSON formatter: click Example, then Format, Minify and Validate; try malformed JSON and confirm that the error is reported.
- Base64: click Example, Swap input and result, then Decode; confirm that the original emoji is preserved.
- Password: generate a password with each checkbox enabled, change the length and try a digits-only password. Uncheck all groups and confirm the error.
- Regex: use Example and confirm that two matches are shown. Try an invalid pattern and verify error feedback. A pattern such as `(a+)+$` on a long string of a characters followed by ! should be safely stopped by the worker timeout.
- UUID: generate five IDs and then one ID. Check that zero is rejected.
- Text comparison: click Example; expect two additions and one removal. Compare identical text and empty input.
- Theme and navigation: toggle the theme, reload, check persistence, and navigate between tools. Check that input contents persist during tool navigation.
- Copy output: copy a generated result and paste into a local text editor. Confirm the fallback behaviour if the clipboard API is unavailable.
- Responsive layout: try a narrow mobile viewport and keyboard-only navigation.

The initial packaged release passed the automated unit tests and syntax checks. Full browser interaction and visual checks were not completed in the packaging environment because the browser executable could not launch.

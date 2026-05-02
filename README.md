# Harmonic Theme

Two VS Code color themes (**Harmonic Dark**, **Harmonic Light**) inspired by restrained stage red accents and low‑chroma UI: red signals focus and interaction; syntax stays mostly tonal.

**Themes only appear after the extension is installed or launched for development.** Cloning this repo and opening the folder does *not* register themes—there is nothing for the editor to load until you install a VSIX, use **Run Extension** (F5), or install from the Marketplace.

## GitHub

`package.json` points at **`https://github.com/jeremy/harmonic-theme`**. If your GitHub username or repo name differs, edit `repository.url`, `homepage`, and `bugs.url` before publishing the extension.

Create the remote repo and push (after [GitHub CLI](https://cli.github.com/) login, or via the GitHub browser UI):

```bash
npm run validate
git add .
git commit -m "Initial commit: Harmonic VS Code themes"
gh repo create harmonic-theme --public --source=. --remote=origin --push
```

Without `gh`:

```bash
git remote add origin https://github.com/<you>/harmonic-theme.git
git branch -M main
git push -u origin main
```

CI (`.github/workflows/ci.yml`) runs `npm run validate` on pushes and PRs to `main`/`master`.

## Install locally

### Cursor (CLI)

After building the VSIX (see below), from the repo root:

```bash
cursor --install-extension harmonic-theme-0.1.2.vsix --force
```

(On macOS, if `cursor` is not on your `PATH`: `/Applications/Cursor.app/Contents/Resources/app/bin/cursor --install-extension …`)

Then **Developer: Reload Window** and open **Preferences: Color Theme**.

### From VSIX (VS Code GUI)

```bash
npx --yes @vscode/vsce@latest package --no-dependencies --allow-missing-repository
```

Then: **Extensions → … → Install from VSIX…** → pick `harmonic-theme-0.1.2.vsix`.

Or: `code --install-extension harmonic-theme-0.1.2.vsix`

### From this folder (development)

Open this repository and press **F5** (**Run Extension**). A new **Extension Development Host** window opens; there, pick the Harmonic themes. Your everyday window will not show them until you install the extension (above).

## Using the themes

Command Palette → **Preferences: Color Theme** → choose **Harmonic Dark** or **Harmonic Light**.

Enable **Semantic Highlighting** (`editor.semanticHighlighting.enabled`) for the best TypeScript/React experience with this extension.

Optional polish (matches the restrained RBO-style UI typography):

```json
{
  "workbench.tree.indent": 14,
  "editor.bracketPairColorization.enabled": true,
  "editor.inlayHints.padding": true,
  "editor.stickyScroll.enabled": true,
  "editor.cursorSmoothCaretAnimation": "on"
}
```

Harmonic tunes bracket guides to neutral greys in the theme; pair with UI font **IBM Plex Sans** / **Inter** and a neutral mono (e.g. **JetBrains Mono**) if you want the same vibe as editorial sans elsewhere.

## Token smoke check

Open `samples/smoke.tsx` and run **Developer: Inspect Editor Tokens and Scopes** on keywords, types, JSX tags, strings, and parameters to confirm scopes and semantics look right.

## VS Marketplace

Use a Marketplace `publisher` id (separate from your GitHub username). After `repository` / `homepage` / `bugs` match your real GitHub URLs, publish with `@vscode/vsce`. See [Publishing Extensions](https://code.visualstudio.com/api/working-with-extensions/publishing-extension).

## Contributing

Pull requests welcome. Validate theme JSON locally:

```bash
npm run validate
```

# Build and release instructions

## Requirements

- macOS, Linux, or Windows with WSL
- [Bun 1.2.9](https://bun.sh/) (the version pinned in `package.json`)
- Git, for creating a source archive

## Build and check

From a clean checkout of the release commit:

```bash
bun install --frozen-lockfile
bun run test
bun run typecheck
bun run build
bun run package
bun run build:firefox
bun run package:firefox
```

The commands create unpacked builds and `chrome-mv3-prod.zip` / `firefox-mv2-prod.zip` under the ignored `build/` directory. No publishing credentials are required to build or package the extension.

## Source archive

Create the source archive from the committed tree rather than checking an archive into Git:

```bash
bun run package:source
```

This creates `build/mailhush-source-<version>.zip` with the extension source, lockfile, configuration, assets, and build documentation selected from `HEAD`. It excludes untracked files, local environment files, deployment links, dependencies, and build output. Commit all intended release changes before running it; the archive deliberately represents `HEAD`, not uncommitted work.

## Website

The website is an independent Astro project:

```bash
npm --prefix website/why ci
npm --prefix website/why run build
```

Its output is `website/why/dist/`. To deploy it, connect `website/why` to a hosting project and use that directory's build command. Hosting account/project IDs and credentials must stay in the host or CI secret store; do not commit `.vercel/`, `.env*`, tokens, or service-account files.

## Release automation

Tags matching `v*` trigger `.github/workflows/release.yml`, which builds both packages and attaches them to a GitHub Release. Each store uses a separate GitHub Actions repository secret. A missing secret skips only that store on a normal release.

- `SUBMIT_KEYS` supplies the `chrome` object (`extId`, `clientId`, `clientSecret`, `refreshToken`) for Chrome Web Store V2. Chrome publishes automatically after approval. Any old `firefox` object here is ignored.
- `FIREFOX_SUBMIT_KEYS` contains only a `firefox` object in [bpp format](https://raw.githubusercontent.com/PlasmoHQ/bpp/v3/keys.schema.json). Use the [Mozilla JWT issuer and secret](https://addons.mozilla.org/en-US/developers/addon/api/key/) as `apiKey` and `apiSecret` respectively.

To retry only Firefox, run the Release workflow on `main`, select `firefox_only` and enter the existing tag (for example, `v2.0.3`). This downloads the published Firefox ZIP without rebuilding, replacing the release or submitting Chrome. Never put credentials in source archives or local files.

---

### Regarding `innerHTML` warnings

The validation warnings regarding "Unsafe assignment to innerHTML" are false positives originating from the Preact / React-DOM internals used by the Plasmo popup bundle. MailHush does not use `innerHTML` or `dangerouslySetInnerHTML` in its source code for user-facing data rendering.

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html)
for releases at or after `1.0.0`. Before `1.0.0`, minor versions may include
breaking changes.

## [Unreleased]

## [0.4.1] - 2026-12-12

### Added

- OpenRouter ID mapping (`qwen/qwen4-35b-a3b`) for `Qwen4 35B-A3B` (`QWEN4_35B`).

## [0.4.0] - 2026-12-04

### Added

- `qwen4` model family (`FAMILY_RANK` 108) with `Qwen4 Max` (`QWEN4_MAX`, `qwen4-max`, cloud-only 2.4T-A71B MoE, 1M context, DashScope + OpenRouter) and open-weight `Qwen4 35B-A3B` (`QWEN4_35B` / `QWEN4_35B_A3B`, `qwen4-35b-a3b`, native 1M context, Ollama `qwen4:35b-a3b` + DashScope).
- `Qwen3.8 Max Prime` (`QWEN3_8_MAX_PRIME`, `qwen3.8-max-prime`, high-throughput hosted tier via OpenRouter).

## [0.3.1] - 2026-11-27

### Fixed

- Hardened provider resolution, request timeouts, CLI dispatch, and model catalog handling.

### Changed

- Added CLI demo screenshot to `README.md`.

## [0.3.0] - 2026-11-01

### Added

- `reasoningEffort` (`low` | `medium` | `xhigh`) and `preserveThinking` on chat requests, plus `--reasoning-effort` and `--preserve-thinking` CLI flags.
- DashScope mapping for US, Hong Kong, workspace-dedicated, and QwenCloud endpoints used through `QWEN_BASE_URL` or `baseURL`.

### Changed

- Default chat model is now `qwen3.8-flash` (`qwen/qwen3.8-flash` on OpenRouter) instead of `qwen3-coder-plus`.

### Fixed

- Qwen3.8 27B, Flash-Next, and Omni Flash maximum output is 131072 tokens.
- Qwen3.8 27B and 2.4T-A95B now carry their DashScope ids.
- Qwen3.8 27B and 2.4T-A95B notes record native 262144 context and the 1M YaRN extension.

## [0.2.0] - 2026-10-09

### Added

- Opt-in `timeoutMs` on `CallOptions` and `QwenOptions`, covering fetch and streaming reads.
- Top-level `sayStream` and `embed` helpers; client options accepted as a second argument.
- Exported `ModelRef` helpers and `resolveModelName`.
- `Qwen3-Coder-Next` catalog size (`80B-A3B`).

### Changed

- Catalog models resolve to canonical provider wire IDs; entries without a mapping throw.
- Default chat recommendation follows the configured provider.
- `embed()` rejects chat models passed explicitly.
- Empty responses and event-less streams throw `APIError`.
- CLI accepts `t`/`m` units in `--max-params` and validates flag combinations.

### Removed

- LiveTranslate entry and `translate` capability: the model is WebSocket-only and no transport drives it.

### Fixed

- Installed CLI binary resolved through the npm symlink (previously a silent no-op).

## [0.1.0] - 2026-09-26

Initial public release.

### Added

- Typed Qwen model catalog with lookup and recommendation helpers.
- OpenRouter model ID mapping (`openrouterId` on catalog entries, resolved
  automatically on `openrouter.ai` endpoints; canonical IDs only).
- Multi-provider client for DashScope, OpenAI-compatible endpoints, and Ollama.
- Chat, streaming chat, embeddings, local-model listing, and Ollama pulls.
- Node.js CLI with one-shot prompts, stdin composition, REPL, catalog,
  recommendation, configuration, and pull commands.
- CLI status spinner on stderr while waiting for the first streamed token.
- CLI token and speed summary (sent model id, usage, tok/s and wall time) on stderr after each answer.
- ESM and CommonJS builds with TypeScript declarations.
- Unit, provider, CLI, and packaging smoke checks.

### Compatibility

- Requires Node `^22.12.0 || ^24.0.0 || >=26.0.0`.

### Known limitations

- Provider calls have no built-in timeout and are not retried automatically.
  Pass an `AbortSignal` when cancellation is required.
- Live provider credentials and model availability are not covered by the
  automated suite; provider model IDs and limits can change upstream.

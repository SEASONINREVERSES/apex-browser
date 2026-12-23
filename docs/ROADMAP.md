# Paragon Browser → Paragon OS Integration Roadmap (Phase 0 to Live QEMU Testing)

This roadmap defines the phased engineering path for **Paragon Browser** (`SEASONINREVERSES/paragon-browser` + `SEASONINREVERSES/paragon-uxp`) from initial unbranded UXP bootstrap to digest-pinned integration and live QEMU qualification inside **Paragon OS** (`SEASONINREVERSES/paragon-os`).

> **Governance:** The Paragon OS Dev Team holds architectural oversight and override authority over ABI, memory, graphics, storage, and subsystem integration choices. Never push directly to `SEASONINREVERSES/paragon-os`; deliver versioned Win64 release tarballs + SHA-256 manifests for review.

---

## Completed Baseline

### Phase 0: Repository Bootstrap, De-Branding & Provenance (`DONE`)
- Mirrored `SEASONINREVERSES/paragon-uxp` (`0ac0ef1da7`, `paragon-main`) and `SEASONINREVERSES/paragon-browser` (`92faded157`, `paragon-main`) directly from `repo.palemoon.org` with `upstream` remotes preserved.
- Verified `platform/` submodule points to `SEASONINREVERSES/paragon-uxp` at upstream commit `789efe17ec2200b26c3034355a7a475e359bca15`.
- Added verbatim 373-line SPDX `COPYING.MPL-2.0` and `UPSTREAM_PROVENANCE.md` to both repositories.
- Created `palemoon/branding/paragon/` with original placeholder graphics, fresh `MOZ_APP_ID` (`{a9e705b2-4c1f-4e8a-9b3d-2f6e1c8a5d04}`), `MOZ_APP_NAME=paragonbrowser`, software/GDI default prefs, and zero Moonchild/Pale Moon trademarks or active `palemoon.org` endpoints.

---

## Browser-Side Track (Parallel With `apex-os` `v0.5.2` `M61`–`M65`)

### Phase 1: Minimal Win64 `.mozconfig` & Automated Windows x64 Reference Build (`IN PROGRESS`)
- Author `mozconfigs/paragon-win64.mozconfig` targeting Win64 MSVC (`x86_64-pc-mingw32`) + Python 3 with `--with-branding=palemoon/branding/paragon` and stripped Win32 subsystems (`--disable-updater`, `--disable-crashreporter`, `--disable-maintenance-service`, `--disable-parental-controls`, `--disable-gamepad`, `--disable-webrtc`, `--disable-accessibility`, `--disable-directshow`).
- Add `.github/workflows/build-win64.yml` on `windows-2022` to compile, package, smoke-test on Windows x64, and publish a portable Win64 artifact + `SHA256SUMS.txt`.
- **Exit Gate:** Green `build-win64.yml` run on `paragon-main` with verified `paragonbrowser.exe` launch on Windows x64.

### Phase 2: Automated Import-Gap Audit Against `apex-os` & Bucket A Trimming
- Run `apex-os/tools/apex_deps.py` against every compiled Win64 `.exe` and `.dll` (`paragonbrowser.exe`, `xul.dll`, `mozglue.dll`, `nss3.dll`, `freebl3.dll`, `softokn3.dll`, etc.) compared to Paragon OS's live 11 native PE64 DLLs + Wine `10.0` (`SHLWAPI.DLL`, `VERSION.DLL`) + 15 MIT Tier 2 DLLs.
- Publish `docs/APEX_OS_COMPAT_GAP.md` categorizing every unresolved DLL/export into:
  - **Bucket A (Browser-Side Trimming):** Optional Windows features removable via `.mozconfig` or thin build guards (D3D/DXGI/Direct2D, WMF, taskbar jump lists, WinInet, etc.). Drive Bucket A to zero first and re-run `apex_deps.py`.
  - **Bucket B (Required `apex-os` Subsystems):** Core Win32/NT exports genuinely required by UXP (`CreateFileMapping`/`MapViewOfFile`, dynamic heap, `ole32`/`oleaut32`, `usp10`, `imm32`, `winmm`, `ws2_32` additions, etc.) ranked by load-time criticality and frequency for post-`v0.5.2` scheduling.
- **Exit Gate:** Bucket A zeroed; `docs/APEX_OS_COMPAT_GAP.md` handed off to the Paragon OS Dev Team.

### Phase 3: Modular Apex Customizations ("Wrinkles") & Low-Footprint Tuning
- Lock pure software GDI/Cairo rendering and low-RAM cache/GC bounds in `palemoon/branding/paragon/pref/paragon-branding.js`.
- Integrate final Ape X icons/logo assets (when provided), lightweight local `about:home` start page (zero external requests on startup), and clean Apex UI theme/chrome.
- Add optional `OutputDebugStringA` (`[ODS]`) startup/teardown diagnostic hooks aligned with Paragon OS WO 6 zero-leak teardown.
- Keep `paragon-uxp` engine diffs minimal, documented, and cleanly rebaseable onto `upstream`.
- **Exit Gate:** Software-only GDI Windows x64 smoke pass with zero external startup traffic and verified minimized Bucket B import list.

---

## Parallel OS-Side Dependency Gate (Owned by Paragon OS Dev Team)

Do **not** attempt to force-boot UXP inside QEMU on `v0.5.1.1` or `v0.5.2`. Live Paragon OS testing unlocks after:
1. **`v0.5.2` Storage, Volume Management & UEFI Overhaul (`M61`–`M65`)** completes.
2. **Post-`v0.5.2` Runtime Scaling & Bucket B Wave** lands:
   - Dynamic `VirtualAlloc`-backed `MSVCRT.DLL` heap and lifted `POOL64_SIZE` (above current `2 MiB` ceiling).
   - Scaled Shadow SSDT64 GDI pools (above current `32` DCs / `16` DIBs / `16` HRGNs).
   - Closure of all ranked Bucket B load-time Win32/NT imports (`tools/apex_deps.py` = 0 unresolved load-time imports).

---

## Convergence & Qualification

### Phase 4: Reproducible Release Packaging & `apex-os` Manifest Handoff
- Cut matching annotated tags on both `SEASONINREVERSES/paragon-uxp` and `SEASONINREVERSES/paragon-browser` (strict MPL-2.0 corresponding-source parity).
- Publish portable Win64 tarball + `SHA256SUMS.txt` on `SEASONINREVERSES/paragon-browser` Releases.
- Prepare a ready-to-review entry for `apex-os/third_party/UPSTREAM_MANIFEST.json` (URL + SHA-256 + MPL-2.0 source tags).

### Phase 5: Live Testing in Paragon OS (QEMU 4-Gate Qualification)
Staged into `\APEX\BROWSER\UXP\` via `apex-os/tools/m57_browser/stage_uxp_browser.py` and verified on BGA and `virtio-gpu` 2D (`1024x768` / `1280x720`) + SLIRP RTL8139:
1. **Gate 1 — PE64 Load & Link (`[DBG_LOAD]`):** `APEXBROWSER.EXE` + `XUL.DLL` + companion DLLs load, relocate, initialize TLS, and enter `WinMain` with zero fatal `[STUB_HIT]` or `.pdata` faults.
2. **Gate 2 — Software GDI Paint & Input:** Main window paints over `win32k.sys`, renders local `about:home` and `file://` HTML/CSS, and handles PS/2 + USB xHCI input and Win32 Clipboard.
3. **Gate 3 — Live SLIRP Network & Persistence:** Fetches live HTTP/1.1 & HTTPS via `WS2_32.DLL`/`IPHLPAPI.DLL` + `BCRYPT.DLL`/`CRYPT32.DLL`/NSS, persists cache/profile to writable VFAT LFN / `ext2`, and passes `fsck.fat -n` / `e2fsck -fn`.
4. **Gate 4 — Clean Teardown (WO 6):** Clean exit to `APEXSHELL.EXE` with zero leaked pool, PFN frames, or GDI/sync handles.

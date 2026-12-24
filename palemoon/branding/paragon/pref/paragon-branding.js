/* This Source Code Form is subject to the terms of the Mozilla Public
   License, v. 2.0. If a copy of the MPL was not distributed with this
   file, You can obtain one at http://mozilla.org/MPL/2.0/. */

pref("app.vendorURL", "https://github.com/SEASONINREVERSES/paragon-browser");
pref("app.releaseNotesURL", "https://github.com/SEASONINREVERSES/paragon-browser/releases");
pref("app.support.baseURL", "https://github.com/SEASONINREVERSES/paragon-browser");
pref("startup.homepage_welcome_url", "about:home");
pref("startup.homepage_override_url", "about:home");
pref("browser.newtab.url", "about:blank");
pref("browser.identity.ssl_domain_display", 1);

/* Disable all upstream auto-update, blocklist, add-on discovery, sync, and telemetry endpoints */
pref("app.update.enabled", false);
pref("app.update.auto", false);
pref("app.update.url", "");
pref("extensions.blocklist.enabled", false);
pref("extensions.blocklist.url", "");
pref("extensions.blocklist.detailsURL", "");
pref("extensions.blocklist.itemURL", "");
pref("extensions.update.enabled", false);
pref("extensions.update.autoUpdateDefault", false);
pref("extensions.update.url", "");
pref("extensions.getAddons.cache.enabled", false);
pref("extensions.getAddons.maxResults", 0);
pref("extensions.getMoreThemesURL", "");
pref("browser.feedback.url", "");
pref("browser.slowstartup.help.url", "");
pref("browser.geolocation.warning.infoURL", "");
pref("browser.mixedcontent.warning.infoURL", "");
pref("browser.push.warning.infoURL", "");
pref("geo.enabled", false);
pref("geo.wifi.uri", "");

pref("services.sync.serverURL", "");
pref("services.sync.jpake.serverURL", "");
pref("services.sync.termsURL", "");
pref("services.sync.privacyURL", "");
pref("services.sync.statusURL", "");
pref("services.sync.syncKeyHelpURL", "");
pref("services.sync.outdated.url", "");
pref("services.sync.APILevel", 1);

/* Paragon OS software/GDI rendering and initial bring-up defaults */
pref("gfx.direct2d.disabled", true);
pref("layers.acceleration.disabled", true);
pref("webgl.disabled", true);
pref("accessibility.force_disabled", 1);
pref("dom.max_chrome_script_run_time", 90);
pref("dom.max_script_run_time", 20);
pref("nglayout.initialpaint.delay", 300);
pref("image.mem.max_ms_before_yield", 50);
pref("image.mem.decode_bytes_at_a_time", 65536);
pref("devtools.selfxss.count", 5);

// Disable Windows Media Foundation at runtime for Paragon OS (WMF DLLs not present)
pref("media.wmf.enabled", false);

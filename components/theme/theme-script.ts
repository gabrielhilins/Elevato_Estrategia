export const THEME_STORAGE_KEY = "elevato-theme-override";
export const THEME_OVERRIDE_TTL_MS = 15 * 60 * 1000;

/**
 * Script síncrono executado no <head> antes do primeiro paint (Anti-FOUC).
 * Regra horária (horário local do dispositivo):
 * - 06:00 às 17:59 -> Modo Claro (light)
 * - 18:00 às 05:59 -> Modo Escuro (dark)
 *
 * Se houver override manual salvo para o período atual (day/night) e dentro do TTL de 15 minutos,
 * ele é respeitado; após expirar ou na virada de horário (06:00 / 18:00), volta ao modo automático.
 */
export const themeInitScript = `
(function() {
  try {
    var key = ${JSON.stringify(THEME_STORAGE_KEY)};
    var hour = new Date().getHours();
    var period = (hour >= 6 && hour < 18) ? "day" : "night";
    var autoTheme = period === "day" ? "light" : "dark";
    var theme = autoTheme;

    var raw = window.localStorage.getItem(key);
    if (raw) {
      var parsed = JSON.parse(raw);
      var notExpired = parsed && typeof parsed.expiresAt === "number" && Date.now() < parsed.expiresAt;
      if (notExpired && parsed.period === period && (parsed.theme === "light" || parsed.theme === "dark")) {
        theme = parsed.theme;
      } else {
        window.localStorage.removeItem(key);
      }
    }

    var root = document.documentElement;
    root.setAttribute("data-theme", theme);
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    root.style.colorScheme = theme;
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();
`;

/**
 * Stylelint — une seule mission : faire respecter les tokens de design dans les CSS Modules.
 * Dans les *.module.css, toute couleur ou police passe par une variable (var(--…)) définie
 * dans le fichier de tokens. Les feuilles globales (tokens, reset, styles de base) restent libres.
 *
 * `npm run lint:css` liste tout. Pendant le travail, le hook de Claude Code ne bloque que les
 * valeurs en dur AJOUTÉES par rapport au dernier commit (l'existant est toléré).
 */
const MESSAGE = "Valeur en dur : utilise une variable du fichier de tokens";
const COULEURS_EN_DUR = ["rgb", "rgba", "hsl", "hsla", "hwb", "lab", "lch", "oklab", "oklch"];

/** @type {import("stylelint").Config} */
export default {
  ignoreFiles: ["**/node_modules/**", "**/.next/**", "**/dist/**", "**/build/**"],
  rules: {},
  overrides: [
    {
      files: ["**/*.module.css"],
      rules: {
        "color-no-hex": [true, { message: MESSAGE }],
        "color-named": ["never", { message: MESSAGE }],
        "function-disallowed-list": [COULEURS_EN_DUR, { message: MESSAGE }],
        "declaration-property-value-allowed-list": [
          { "font-family": ["/^var\\(--/", "inherit"] },
          { message: "Police en dur : utilise var(--font-…) du fichier de tokens" },
        ],
      },
    },
  ],
};

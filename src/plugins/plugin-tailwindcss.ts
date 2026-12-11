import tailwindcss from "@tailwindcss/postcss";
import type { Plugin, PostCssOptions } from "@docusaurus/types";

export default function pluginTailwindCss(): Plugin {
  return {
    name: "docusaurus-plugin-tailwindcss",
    configurePostCss(postcssOptions: PostCssOptions) {
      postcssOptions.plugins.push(tailwindcss());
      return postcssOptions;
    },
  };
}

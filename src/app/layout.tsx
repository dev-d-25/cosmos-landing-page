import { themesConfig } from "@/components/notio-themes";
import { ThemeVariables } from "@/components/theme-variables";
import { ColorThemeProvider } from "@/hooks/color-theme-context";
import { ThemeProvider } from "@/components/theme-provider";
import { Aleo } from "next/font/google";
import "./index.css";

const aleo = Aleo({ subsets: ["latin"], variable: "--font-cosmos-aleo" });
const cosmosSansFont =
  '-apple-system, BlinkMacSystemFont, "San Francisco", "Helvetica Neue", Helvetica, ui-sans-serif, sans-serif';

export default function CosmosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${aleo.variable} min-h-screen bg-background text-foreground`}
        style={{ fontFamily: cosmosSansFont }}
      >
        <div
          className={`${aleo.variable} min-h-screen bg-background text-foreground`}
          style={{ fontFamily: cosmosSansFont }}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <ColorThemeProvider>
              <ThemeVariables themesConfig={themesConfig} />
              {children}
            </ColorThemeProvider>
          </ThemeProvider>
        </div>
      </body>
    </html>
  );
}

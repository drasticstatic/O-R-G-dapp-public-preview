"use client";

import { useEffect, useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createAppKit } from "@reown/appkit/react";
import { WagmiProvider } from "wagmi";
import { networks, wagmiAdapter, wagmiConfig, walletConnectProjectId } from "@/lib/web3-config";
import { useTheme } from "@/lib/experience";

// The connect modal follows the site's three lights, as RainbowKit's themes did.
const WALLET_THEMES = {
  night: { mode: "dark", vars: { "--w3m-accent": "#e9be72", "--w3m-border-radius-master": "2px" } },
  prism: { mode: "light", vars: { "--w3m-accent": "#6b4fa0", "--w3m-border-radius-master": "2px" } },
  stone: { mode: "light", vars: { "--w3m-accent": "#22408a", "--w3m-border-radius-master": "0px" } },
} as const;

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Once, at module load, as AppKit asks, and only in the browser: on the server (the static export's
// prerender) AppKit would call Reown's API during the build. Wallets only: no email or social
// sign-in, swaps, on-ramp or analytics. (If the Reown project's dashboard turns any of these on,
// its setting wins.)
const appKit = typeof window === "undefined" ? null : createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId: walletConnectProjectId,
  metadata: {
    name: "O-R-G — Octagon Research Group and Spirituality Centers",
    description: "ORG dApp preview from the drasticstatic ORG lab",
    url: window.location.origin,
    icons: [`${window.location.origin}${basePath}/icon.png`],
  },
  features: {
    analytics: false,
    email: false,
    socials: false,
    swaps: false,
    onramp: false,
    send: false,
    history: false,
  },
  // No Coinbase or Base Account SDKs, as in psychedelic-policy-reform-dapp: they ship a third-party
  // analytics client, and next.config.ts aliases them out of the bundle. Coinbase Wallet still
  // connects through its extension or WalletConnect.
  enableCoinbase: false,
  enableBaseAccount: false,
  themeMode: WALLET_THEMES.night.mode,
  themeVariables: WALLET_THEMES.night.vars,
});

function WalletTheme() {
  const theme = useTheme();
  useEffect(() => {
    appKit?.setThemeMode(WALLET_THEMES[theme].mode);
    appKit?.setThemeVariables(WALLET_THEMES[theme].vars);
  }, [theme]);
  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <WalletTheme />
        {children}
      </QueryClientProvider>
    </WagmiProvider>
  );
}

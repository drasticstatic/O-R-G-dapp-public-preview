import type { NextConfig } from "next";
import webpack from "webpack";

// GitHub Pages project-page path — set NEXT_PUBLIC_BASE_PATH in the deploy
// workflow (e.g. "/O-R-G-dapp-public-preview") so assets resolve correctly
// under https://drasticstatic.github.io/O-R-G-dapp-public-preview/
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  // Stops Next's build from handing an upgrade to an AI agent; upgrades come as pinned, tested PRs.
  experimental: { agentUpgrade: false },
  // @coinbase/cdp-sdk (pulled in transitively by the Base Account connector,
  // via Reown AppKit) imports x402 payment packages (@x402/*) this site never
  // uses. They're never reached at runtime; ignoring them keeps webpack from
  // resolving and bundling them during the build.
  webpack: (config) => {
    // The Coinbase Wallet and Base Account SDKs (optional connectors in wagmi and AppKit) ship a
    // third-party analytics client. AppKit runs with enableCoinbase and enableBaseAccount off, so
    // they're kept out of the bundle entirely, as in psychedelic-policy-reform-dapp.
    config.resolve.alias = { ...config.resolve.alias, "@coinbase/wallet-sdk": false, "@base-org/account": false, "cbw-sdk": false };
    config.plugins.push(
      new webpack.IgnorePlugin({
        resourceRegExp: /^@x402\//,
      }),
      // React Native's storage never exists in a browser build (wagmi 2's MetaMask SDK imported
      // it; WalletConnect's storage still names it). Same treatment as @x402 above.
      new webpack.IgnorePlugin({
        resourceRegExp: /^@react-native-async-storage\/async-storage$/,
      })
    );
    return config;
  },
};

export default nextConfig;

import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
import { mainnet, sepolia, type AppKitNetwork } from "@reown/appkit/networks";

// WalletConnect requires a real project ID before this goes live — get one
// free at https://cloud.reown.com and set NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID
// in the deploy workflow / .env.local. The fallback below is a public demo
// ID and is rate-limited; wallet connections will be unreliable until swapped.
export const walletConnectProjectId =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ||
  "00000000000000000000000000000000";

export const networks: [AppKitNetwork, ...AppKitNetwork[]] = [mainnet, sepolia];

// wagmi 3 through Reown AppKit's adapter: RainbowKit 2.x declares wagmi ^2 only, while
// @reown/appkit-adapter-wagmi 2.0.0 declares wagmi >=3. The adapter builds the config the hooks read.
export const wagmiAdapter = new WagmiAdapter({
  networks,
  projectId: walletConnectProjectId,
  ssr: true,
});

export const wagmiConfig = wagmiAdapter.wagmiConfig;

// Donation / gifts wallet address — placeholder until ORG designates and
// verifies a real treasury address. Do not treat this as a live address.
export const DONATION_ADDRESS =
  (process.env.NEXT_PUBLIC_DONATION_ADDRESS as `0x${string}` | undefined) ||
  ("0x0000000000000000000000000000000000dEaD" as const);

export const DONATION_ADDRESS_IS_PLACEHOLDER =
  !process.env.NEXT_PUBLIC_DONATION_ADDRESS;

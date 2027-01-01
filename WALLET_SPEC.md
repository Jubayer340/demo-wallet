# Multi-chain wallet app: build spec

Follow AGENTS.md, DESIGN.md and BLOCKCHAIN.md. Reply in Banglish.
Build a mobile wallet (Expo, React Native, TypeScript) with features like OKX Wallet and Bitget Wallet. Use own name, logo, colours and icons. Do not copy their brand, art or text. Temporary name: "Demo Wallet".

## How we work
1. Show the plan and screen list first, then wait.
2. Build one phase at a time. After each, show screenshots of every screen and wait for design changes.
3. No screen or button from this list may be missing. Unbuilt features show "Coming soon", never fake results.

## Bottom navigation
Home, Markets, Trade, Pay, Wallet.

## Screens
Common: profile button, app search, QR scan, rewards button.
Home: wallet selector, copy address, total balance; Add funds, Send, Scan, Card, Earn, Perps, DApps, More; banner carousel; news feed with filter and price chips.
Markets: fear and greed card, stock index card, meme market card; Crypto, Stocks, Perps, Predictions; favourites, Trending, Top tokens, New picks; token rows with chain badge, market cap, price, change.
Trade: Swap and Limit; pay token, receive token, Max, flip button, quote, fees, slippage, chart, order history.
Pay: country selector; Virtual account, Mobile top-up, eSIM, Scan; card banner, offers; Shopping: hotels, eSIMs, online shopping.
Wallet: balance and daily change; Add funds, Send, History, More; Cash (stablecoins, APY), Crypto list, View more; Explore: Perps, Stocks, Earn, Card, Predictions, GetGas, Rewards.
Add funds sheet: Receive crypto, Quick buy (Nagad, Coming soon), Bank deposit (ACH/SEPA).
Receive: recently used; Token tab and Network tab; search; address, QR and copy for each network.
Send sheet: Send crypto, Bank transfer.
Wallet More: Buy, Sell, Get SOL rent, Token activation, Dust swap, NFT, Approvals, EIP-7702, Explorer, Gas tracker.
Home More: Manage assets (Add funds, Send, Dust swap, P2P, Earn, Batch send, NFT); Trade (Swap + Bridge, Meme, Perps, Alpha, MemeScan, Predictions, Stocks); Payment (Mobile top-up, Card, Shop, eSIM, Scan, Bank transfer, Virtual account); Rewards (Gifts, Referrals, Frontier Traders, Rewards); Others (DApps, Explorer, GetGas).
Side drawer: Add wallet, Manage wallet, Security center, Profile, Notifications, Referrals, Watchlist, Recently used, Settings, Support.
Rewards hub: campaign card with countdown (real end date only), Referral center, event list.

## Networks
Ethereum, BNB Chain, Arbitrum, Base, Polygon, Avalanche C, Sonic, HyperEVM, Morph, Ink, Solana, Bitcoin, Tron. Add new ones through one config file.

## Phases
1. All screens and navigation with clearly labelled demo data.
2. Real non-custodial wallet on TESTNET: create, import, backup, receive, send, history. EVM first, then Solana, then Bitcoin and Tron.
3. Market prices from a real API, token swap and bridge through an established aggregator, approvals list and revoke.
4. Only with licensed partners and approval: buy/sell, bank, Nagad, card, stocks, perps, predictions, P2P, shop, eSIM, top-up, earn.

## Security (required)
Keys generated and kept only on device, encrypted with Keystore/Keychain, unlocked by biometrics or PIN. Never send to server, log or analytics.
Well-reviewed libraries for seed and signing. No homemade cryptography.
Before signing, show chain, recipient, amount, fee and approval limit.
Flag or hide unknown airdrop tokens, especially names containing links.
No mainnet release before independent security audit and approval.

## Logos
Every network and token shows its real official logo, with small chain badge on token icons.
Take logos from each project's official brand or press kit, or a well-maintained open logo set checked against it. Bundle them in the app. Never draw, recolour or AI-generate a logo.
Record source of each logo and follow brand rules.
Unknown tokens get neutral placeholder, not look-alike logo.
Do not use Bitget or OKX logos.
Logo na pele placeholder rakho ar list dao.

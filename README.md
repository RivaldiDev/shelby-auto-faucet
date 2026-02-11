# Shelby Auto Faucet CLI

<div align="center">

```
╔══════════════════════════════════════╗
║       SHELBY AUTO FAUCET CLI         ║
║       by @0xRivval                   ║
╚══════════════════════════════════════╝
```

**Automate claiming APT and ShelbyUSD testnet tokens on the Shelby Devnet faucet.**

Generate wallets, store them locally, and batch-claim tokens — 10 requests per wallet per run.

</div>

---

## Features

- Generate unlimited Aptos wallets (saved to `wallets.json`)
- Auto-claim **APT** (gas) + **ShelbyUSD** tokens per wallet
- 10x faucet claims per wallet (daily limit)
- Explorer links for every successful transaction
- 3-second delay between requests to avoid rate limits
- Simple interactive CLI menu

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)
- Git

## Installation

```bash
# Clone the repository
git clone https://github.com/RivaldiDev/shelby-auto-faucet.git

# Navigate to the project directory
cd shelby-auto-faucet

# Install dependencies
npm install
```

## Usage

```bash
node index.js
```

You'll see the interactive menu:

```
╔══════════════════════════════════════╗
║       SHELBY AUTO FAUCET CLI         ║
║       by @0xRivval                   ║
╚══════════════════════════════════════╝

  [1] Create wallets
  [2] Show wallets
  [3] Run faucet (10x per wallet)
  [4] Exit

  Select option:
```

### Step 1: Create Wallets

Select option `1` and enter how many wallets you want to generate. Wallets are saved to `wallets.json` with their address and private key.

```
How many wallets to generate? 3
  Wallet #1: 0xabc...111
  Wallet #2: 0xabc...222
  Wallet #3: 0xabc...333

✓ 3 wallet(s) created. Total: 3 wallets saved to ./wallets.json
```

### Step 2: Show Wallets

Select option `2` to view all saved wallets.

```
--- Wallets (3) ---
  #1 0xabc...111
  #2 0xabc...222
  #3 0xabc...333
```

### Step 3: Run Faucet

Select option `3` to start auto-claiming. The tool will loop through all wallets and claim both **APT** and **ShelbyUSD** tokens 10 times per wallet.

```
Loaded 3 wallet(s).
Will claim 10x per wallet (APT + ShelbyUSD each run).
Delay between requests: 3s

=== Wallet #1/3: 0xabc...111 ===

  --- Run 1/10 ---
  ✓ [APT] Success! TX: https://explorer.aptoslabs.com/txn/0x...?network=shelbynet
  ✓ [ShelbyUSD] Success! TX: https://explorer.aptoslabs.com/txn/0x...?network=shelbynet

  --- Run 2/10 ---
  ...

================================
Done! 60 success, 0 failed.
================================
```

## Wallet Storage

Wallets are stored locally in `wallets.json`:

```json
[
  {
    "address": "0x...",
    "privateKey": "0x..."
  }
]
```

> **Warning:** Keep your `wallets.json` safe. Never share your private keys. The file is excluded from git via `.gitignore`.

## Network Info

| Detail | Value |
|--------|-------|
| Network | Shelby Devnet (shelbynet) |
| Faucet API | `https://faucet.shelbynet.shelby.xyz/fund` |
| Explorer | `https://explorer.aptoslabs.com/?network=shelbynet` |
| Daily Limit | 10 requests per wallet |
| Claim Amount | 1 APT + 1 ShelbyUSD per request |

## Disclaimer

This tool is for **testnet use only**. These are not real tokens. Use responsibly and in accordance with the Shelby network's terms of service.

## License

This project is open source and available for personal use.

---

<div align="center">

**Built by [@0xRivval](https://x.com/0xRivval)**

Follow me on X for more tools and updates!

[![X](https://img.shields.io/badge/X-@0xRivval-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/0xRivval)

</div>

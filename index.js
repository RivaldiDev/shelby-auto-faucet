const readline = require("readline");
const fs = require("fs");
const axios = require("axios");
const { Account, Ed25519PrivateKey } = require("@aptos-labs/ts-sdk");

const WALLETS_FILE = "./wallets.json";
const BASE_URL = "https://faucet.shelbynet.shelby.xyz/fund";
const AMOUNT = 1000000000;
const FAUCET_LIMIT = 10;
const DELAY_MS = 3000;
const EXPLORER_URL = "https://explorer.aptoslabs.com/txn";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function loadWallets() {
  if (!fs.existsSync(WALLETS_FILE)) return [];
  const data = fs.readFileSync(WALLETS_FILE, "utf8");
  return JSON.parse(data);
}

function saveWallets(wallets) {
  fs.writeFileSync(WALLETS_FILE, JSON.stringify(wallets, null, 2));
}

function generateWallet() {
  const account = Account.generate();
  return {
    address: account.accountAddress.toString(),
    privateKey: account.privateKey.toString(),
  };
}

async function claimFaucet(address, asset) {
  const url = asset === "shelbyusd" ? `${BASE_URL}?asset=shelbyusd` : BASE_URL;
  const label = asset === "shelbyusd" ? "ShelbyUSD" : "APT";

  try {
    const response = await axios.post(
      url,
      { address, amount: AMOUNT },
      { timeout: 30000 }
    );

    const txHash = response.data.txn_hashes?.[0];
    if (txHash) {
      console.log(
        `  \x1b[32m✓\x1b[0m [${label}] Success! TX: ${EXPLORER_URL}/${txHash}?network=shelbynet`
      );
      return { success: true, txHash, asset: label };
    }
    console.log(`  \x1b[32m✓\x1b[0m [${label}] Success! (no tx hash returned)`);
    return { success: true, txHash: null, asset: label };
  } catch (error) {
    const status = error.response?.status || "TIMEOUT";
    const msg = error.response?.data?.message || error.message;
    console.log(`  \x1b[31m✗\x1b[0m [${label}] Failed (${status}): ${msg}`);
    return { success: false, error: msg, asset: label };
  }
}

async function createWallets() {
  const countStr = await ask("\nHow many wallets to generate? ");
  const count = parseInt(countStr, 10);
  if (isNaN(count) || count < 1) {
    console.log("Invalid number.");
    return;
  }

  const wallets = loadWallets();
  const newWallets = [];

  for (let i = 0; i < count; i++) {
    const wallet = generateWallet();
    newWallets.push(wallet);
    wallets.push(wallet);
    console.log(`  Wallet #${wallets.length}: ${wallet.address}`);
  }

  saveWallets(wallets);
  console.log(
    `\n\x1b[32m✓\x1b[0m ${count} wallet(s) created. Total: ${wallets.length} wallets saved to ${WALLETS_FILE}`
  );
}

async function showWallets() {
  const wallets = loadWallets();
  if (wallets.length === 0) {
    console.log("\nNo wallets found. Create some first.");
    return;
  }

  console.log(`\n--- Wallets (${wallets.length}) ---`);
  wallets.forEach((w, i) => {
    console.log(`  #${i + 1} ${w.address}`);
  });
}

async function runFaucet() {
  const wallets = loadWallets();
  if (wallets.length === 0) {
    console.log("\nNo wallets found. Create some first.");
    return;
  }

  console.log(`\nLoaded ${wallets.length} wallet(s).`);
  console.log(
    `Will claim ${FAUCET_LIMIT}x per wallet (APT + ShelbyUSD each run).`
  );
  console.log(`Delay between requests: ${DELAY_MS / 1000}s`);
  console.log("");

  let totalSuccess = 0;
  let totalFail = 0;

  for (let w = 0; w < wallets.length; w++) {
    const wallet = wallets[w];
    console.log(
      `\n=== Wallet #${w + 1}/${wallets.length}: ${wallet.address} ===`
    );

    for (let r = 0; r < FAUCET_LIMIT; r++) {
      console.log(`\n  --- Run ${r + 1}/${FAUCET_LIMIT} ---`);

      // Claim APT
      const aptResult = await claimFaucet(wallet.address, "apt");
      if (aptResult.success) totalSuccess++;
      else totalFail++;

      await sleep(DELAY_MS);

      // Claim ShelbyUSD
      const shelbyResult = await claimFaucet(wallet.address, "shelbyusd");
      if (shelbyResult.success) totalSuccess++;
      else totalFail++;

      if (r < FAUCET_LIMIT - 1) {
        await sleep(DELAY_MS);
      }
    }
  }

  console.log("\n================================");
  console.log(`Done! ${totalSuccess} success, ${totalFail} failed.`);
  console.log("================================\n");
}

async function main() {
  console.log("");
  console.log("╔══════════════════════════════════════╗");
  console.log("║       SHELBY AUTO FAUCET CLI         ║");
  console.log("║       by @0xRivval                   ║");
  console.log("╚══════════════════════════════════════╝");
  console.log("");

  let running = true;

  while (running) {
    console.log("  [1] Create wallets");
    console.log("  [2] Show wallets");
    console.log("  [3] Run faucet (10x per wallet)");
    console.log("  [4] Exit");
    console.log("");

    const choice = await ask("  Select option: ");

    switch (choice.trim()) {
      case "1":
        await createWallets();
        console.log("");
        break;
      case "2":
        await showWallets();
        console.log("");
        break;
      case "3":
        await runFaucet();
        break;
      case "4":
        running = false;
        console.log("\nGoodbye!\n");
        break;
      default:
        console.log("\nInvalid option.\n");
    }
  }

  rl.close();
}

main();

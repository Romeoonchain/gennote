# GenNotes

On-chain notes app on **GenLayer testnet**. React (Vite) + ethers.js + MetaMask, glassmorphism UI.

## Project structure

```
gennotes/
├── contracts/
│   └── GenNotes.sol          # Solidity contract (deploy this)
├── src/
│   ├── components/           # Header, WalletConnect, NoteEditor, NotesList
│   ├── contract/
│   │   └── contract.js       # ⬅ paste CONTRACT_ADDRESS + ABI here
│   ├── utils/
│   │   ├── network.js        # ⬅ paste GenLayer RPC + chainId here
│   │   └── wallet.js         # MetaMask connect + contract helper
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── vite.config.js
└── package.json
```

## Setup

### 1. Install
```bash
npm install
```

### 2. Deploy the contract
Compile and deploy `contracts/GenNotes.sol` to the GenLayer testnet (Remix, Hardhat, or Foundry all work). Copy the deployed address.

### 3. Paste your contract address & ABI
Open `src/contract/contract.js` and replace the placeholder:

```js
export const CONTRACT_ADDRESS = "0xYourContractAddressHere"; // ← paste here

export const CONTRACT_ABI = [
  "function addNote(string content) external",
  "function getNotes(address user) external view returns (tuple(string content, uint256 timestamp)[])",
  "event NoteAdded(address indexed user, string content, uint256 timestamp)"
];
```
The ABI above already matches `GenNotes.sol`. If you change the contract, paste the new ABI (human-readable or JSON — ethers.js accepts both).

### 4. Paste the GenLayer testnet RPC
Open `src/utils/network.js` and fill in:

```js
export const GENLAYER_NETWORK = {
  rpcUrl: "https://YOUR_GENLAYER_RPC_HERE", // ← RPC URL
  chainId: 0,                               // ← decimal chainId (e.g. 9999)
  name: "GenLayer Testnet",
  currencySymbol: "GEN",
  blockExplorer: ""
};
```
On first connect the app will auto-prompt MetaMask to add/switch to this network.

### 5. Run locally
```bash
npm run dev
```
Open the URL Vite prints (usually http://localhost:5173).

## How it works

- **Connect Wallet** → MetaMask prompts, then app switches to GenLayer testnet.
- **Save Note** → sends `addNote(content)` transaction; button shows loading state until confirmed.
- After confirmation the app calls `getNotes(address)` and re-renders the list.
- Each card shows the note plus its on-chain timestamp.

Keep it simple: one contract, one wallet, notes on-chain. Happy hacking.

// ============================================================
// GenNotes smart contract config
// ------------------------------------------------------------
// 1. Deploy the Solidity contract (see contracts/GenNotes.sol)
//    to GenLayer testnet.
// 2. Paste the deployed contract address below.
// 3. If you change the contract, paste the new ABI below as well.
// ============================================================

// TODO: paste your deployed contract address here
export const CONTRACT_ADDRESS = "0x72eE585084331a3e2e55D77f158f998E5E284f9F";

// Per-note fee charged on-chain (must match NOTE_FEE in the Solidity contract).
export const NOTE_FEE_GEN = "0.25";

// Treasury address that receives every note fee.
export const TREASURY_ADDRESS = "0xE0D08ff508aDcB9Edf02F61A686c7b6B519061e4";

// Minimal ABI matching contracts/GenNotes.sol
export const CONTRACT_ABI = [
  "function addNote(string content) external payable",
  "function getNotes(address user) external view returns (tuple(string content, uint256 timestamp)[])",
  "function NOTE_FEE() external view returns (uint256)",
  "function TREASURY() external view returns (address)",
  "event NoteAdded(address indexed user, string content, uint256 timestamp, uint256 feePaid)",
  "event FeeForwarded(address indexed to, uint256 amount)"
];

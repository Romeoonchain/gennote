// ============================================================
// GenLayer testnet network config
// ------------------------------------------------------------
// Paste the RPC URL / chainId your instructor gave you below.
// The app will prompt MetaMask to add / switch to this network.
// ============================================================

export const GENLAYER_NETWORK = {
  rpcUrl: "https://rpc-bradbury.genlayer.com",
  chainId: 4221,
  name: "GenLayer Bradbury Testnet",
  currencySymbol: "GEN",
  blockExplorer: "" // optional
};

// Convert a decimal chainId to the 0x-prefixed hex string MetaMask expects
export const toHexChainId = (id) => "0x" + Number(id).toString(16);

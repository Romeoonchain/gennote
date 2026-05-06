// ============================================================
// GenNotes deploy script (ethers.js v6 + solc)
// ------------------------------------------------------------
// Usage:
//   1. Fill .env (see .env.example)
//   2. npm run deploy
// ------------------------------------------------------------
// What this does:
//   - reads contracts/GenNotes.sol
//   - compiles it with solc
//   - deploys it to the RPC in .env using your PRIVATE_KEY
//   - prints the deployed address + ABI, and writes deployment.json
// ============================================================

import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import solc from 'solc';
import { JsonRpcProvider, Wallet, ContractFactory, formatEther } from 'ethers';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

function compile() {
  const source = fs.readFileSync(path.join(root, 'contracts', 'GenNotes.sol'), 'utf8');
  const input = {
    language: 'Solidity',
    sources: { 'GenNotes.sol': { content: source } },
    settings: {
      optimizer: { enabled: true, runs: 200 },
      outputSelection: { '*': { '*': ['abi', 'evm.bytecode.object'] } },
    },
  };
  const output = JSON.parse(solc.compile(JSON.stringify(input)));
  if (output.errors) {
    const fatal = output.errors.filter((e) => e.severity === 'error');
    output.errors.forEach((e) => console.log(e.formattedMessage));
    if (fatal.length) throw new Error('Solidity compilation failed');
  }
  const c = output.contracts['GenNotes.sol']['GenNotes'];
  return { abi: c.abi, bytecode: '0x' + c.evm.bytecode.object };
}

async function main() {
  const { RPC_URL, PRIVATE_KEY, CHAIN_ID } = process.env;
  if (!RPC_URL) throw new Error('Missing RPC_URL in .env');
  if (!PRIVATE_KEY) throw new Error('Missing PRIVATE_KEY in .env');

  console.log('› Compiling GenNotes.sol…');
  const { abi, bytecode } = compile();

  console.log('› Connecting to', RPC_URL);
  const provider = new JsonRpcProvider(RPC_URL, CHAIN_ID ? Number(CHAIN_ID) : undefined);
  const wallet = new Wallet(PRIVATE_KEY, provider);
  const balance = await provider.getBalance(wallet.address);
  console.log('› Deployer :', wallet.address);
  console.log('› Balance  :', formatEther(balance));
  if (balance === 0n) console.warn('⚠️  Deployer has zero balance — get testnet funds first.');

  console.log('› Sending deploy transaction…');
  const factory = new ContractFactory(abi, bytecode, wallet);
  const contract = await factory.deploy();
  console.log('  tx hash:', contract.deploymentTransaction().hash);

  console.log('› Waiting for confirmation…');
  await contract.waitForDeployment();
  const address = await contract.getAddress();

  console.log('\n✅ Deployed GenNotes at:', address);

  // Save deployment artifacts
  const out = { address, abi, deployer: wallet.address, rpc: RPC_URL, timestamp: Date.now() };
  fs.writeFileSync(path.join(root, 'deployment.json'), JSON.stringify(out, null, 2));
  console.log('› Wrote deployment.json');

  console.log('\nNext steps:');
  console.log('  1. Paste this address into src/contract/contract.js (CONTRACT_ADDRESS)');
  console.log('  2. Set RPC + chainId in src/utils/network.js');
  console.log('  3. npm run dev');
}

main().catch((e) => { console.error(e); process.exit(1); });

import ChromaticClash from "../src/artifacts/contracts/ChromaticClash.sol/ChromaticClash.json";

export const CONTRACT_ADDRESS = (process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || "0xA5ce40c7BDFcA1d7cA7C9c3582cE52eb84eCD174") as `0x${string}`;
export const CONTRACT_ABI = ChromaticClash.abi;

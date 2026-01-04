# 🎨 Chromatic Clash (Base Sepolia)

**Chromatic Clash** is a fast-paced, reflex-based color matching game built on the **Base Sepolia** testnet. Test your reaction time, score points, and immortalize your high score on the blockchain!

## 🌟 Features

-   **⚡ Fast-Paced Gameplay**: Match colors instantly to survive and score.
-   **🔗 On-Chain Leaderboard**: High scores are secured and ranked on the Base blockchain.
-   **👛 Wallet Integration**: Seamless authentication using **Coinbase Wallet** / **OnchainKit**.
-   **✨ Premium UI**: Responsive, glassmorphic design built with **Next.js** and **Tailwind CSS**.

## 🛠️ Tech Stack

-   **Frontend**: Next.js 15 (App Router), Tailwind CSS v4, Framer Motion
-   **Web3**: Wagmi v2, Viem, OnchainKit
-   **Smart Contract**: Solidity 0.8.19, Hardhat
-   **Network**: Base Sepolia

## 📜 Smart Contract

The `ChromaticClash` contract manages the leaderboard and high scores.

-   **Deployment Address**: `0xA5ce40c7BDFcA1d7cA7C9c3582cE52eb84eCD174`
-   **Network**: Base Sepolia (Chain ID: 84532)

## 🚀 Getting Started

### Prerequisites

-   Node.js 20+
-   npm / yarn / pnpm

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/Start-Farming-Hackathon/miniBase.git
    cd miniBase
    ```

2.  **Install Frontend Dependencies**:
    ```bash
    cd web
    npm install
    ```

3.  **Install Hardhat Dependencies** (for contract interaction/testing):
    ```bash
    cd ..
    npm install
    ```

4.  **Run the Application**:
    ```bash
    cd web
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) to play!

## 🧪 Testing (Contracts)

Run the Hardhat test suite to verify contract logic:

```bash
npx hardhat test
```

## 📄 License

MIT

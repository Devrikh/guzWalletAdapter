import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction } from "@solana/web3.js";
import { ed25519 } from "@noble/curves/ed25519";
import bs58 from "bs58";

export function Airdrop(){


    const wallet = useWallet();
    const { connection } = useConnection();

    async function requestAirdrop() {
      await connection.requestAirdrop(
        wallet.publicKey,
        2 * LAMPORTS_PER_SOL
      );
      alert("Airdropped " + "2" + " SOL to " + wallet.publicKey.toBase58());
    }


    return (
      <>
        <h2 className="text-xl font-semibold mb-2">Request Airdrop</h2>
        <p className="text-gray-500 mb-6">
          Get 2 SOL tokens instantly for testing on Solana devnet.
        </p>
        <button onClick={requestAirdrop} className="w-full bg-purple-500 text-white py-3 rounded-lg font-medium hover:bg-purple-600 transition">
          Request 2 SOL
        </button>
      </>
    );
}

export function Transfer() {

    const wallet = useWallet();
    const { connection } = useConnection();

    async function sendTokens() {
      let to = document.getElementById("to").value;
      let amount = document.getElementById("amount").value;
      const transaction = new Transaction();
      transaction.add(
        SystemProgram.transfer({
          fromPubkey: wallet.publicKey,
          toPubkey: new PublicKey(to),
          lamports: amount * LAMPORTS_PER_SOL,
        })
      );

      await wallet.sendTransaction(transaction, connection);
      alert("Sent " + amount + " SOL to " + to);
    }


  return (
    <>
      <h2 className="text-xl font-semibold mb-2">Send Tokens</h2>
      <p className="text-gray-500 mb-6">
        Transfer SOL tokens to another wallet address.
      </p>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Recipient Address
        </label>
        <input
          type="text"
          id="to"
          className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          placeholder="Enter wallet address"
        />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Amount (SOL)
        </label>
        <input
          type="number"
          id="amount"
          className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          placeholder="0.1"
          step="0.01"
          min="0"
        />
      </div>
      <button onClick={sendTokens} className="w-full bg-purple-500 text-white py-3 rounded-lg font-medium hover:bg-purple-600 transition">
        Send Transaction
      </button>
    </>
  );
}

export function Balance() {

    const { connection } = useConnection();
    const wallet = useWallet();

    async function getBalance() {
      if (wallet.publicKey) {
        const balance = await connection.getBalance(wallet.publicKey);
        document.getElementById("balance").innerHTML =
          balance / LAMPORTS_PER_SOL;
      }
    }

    getBalance();

  return (
    <>
      <h2 className="text-xl font-semibold mb-2">Wallet Balance</h2>
      <p className="text-gray-500 mb-6">View your current wallet balance.</p>
      <div className="text-center my-8">
        <div id="balance" className="text-4xl font-light text-gray-900"></div>
        <div className="text-gray-500 mt-2 text-sm uppercase tracking-wide">
          SOL
        </div>
      </div>
      <button className="w-full bg-purple-500 text-white py-3 rounded-lg font-medium hover:bg-purple-600 transition">
        Refresh Balance
      </button>
    </>
  );
}

export function Signature(){
  const { publicKey, signMessage } = useWallet();

  async function onClick() {
    if (!publicKey) throw new Error("Wallet not connected!");
    if (!signMessage)
      throw new Error("Wallet does not support message signing!");

    const message = document.getElementById("message").value;
    const encodedMessage = new TextEncoder().encode(message);
    const signature = await signMessage(encodedMessage);

    if (!ed25519.verify(signature, encodedMessage, publicKey.toBytes()))
      throw new Error("Message signature invalid!");
    alert("success", `Message signature: ${bs58.encode(signature)}`);
  }

  return (
    <>
      <h2 className="text-xl font-semibold mb-2">Sign Message</h2>
      <p className="text-gray-500 mb-6">
        Cryptographically sign a message to prove wallet ownership.
      </p>
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Message to Sign
        </label>
        <textarea id="message"
          className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 min-h-[100px]"
          placeholder="Enter your message here..."
        />
      </div>
      <button onClick={onClick} className="w-full bg-purple-500 text-white py-3 rounded-lg font-medium hover:bg-purple-600 transition">
        Sign Message
      </button>
    </>
  );
}
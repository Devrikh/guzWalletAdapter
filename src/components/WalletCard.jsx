import { useWallet } from "@solana/wallet-adapter-react";
import { WalletDisconnectButton, WalletMultiButton } from "@solana/wallet-adapter-react-ui";

export default function WalletCard() {
  const wallet=useWallet();
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition">
      <div className="flex justify-between items-center mb-4 flex-col sm:flex-row gap-4 sm:gap-8">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          {wallet.publicKey &&
            <>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span>Connected</span>
            </>
          }
        </div>
        <div className=" grid grid-cols-1 sm:flex  gap-1">
          <WalletMultiButton />
          <WalletDisconnectButton />
        </div>
      </div>

      <div className="font-mono text-sm text-gray-500 bg-gray-50 p-3 rounded-lg break-words">
        7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
      </div>
    </div>
  );
}

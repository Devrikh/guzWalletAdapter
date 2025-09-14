import { useState } from "react";
import Header from "./components/Header";
import WalletCard from "./components/WalletCard";
import ActionsGrid from "./components/ActionsGrid";
import Modal from "./components/Modal";
import InfiniteScroller from "./components/InfiniteScroller";
import { Footer } from "./components/Footer";
import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react";
import { WalletDisconnectButton, WalletModalProvider, WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import "@solana/wallet-adapter-react-ui/styles.css";




import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import { UnsafeBurnerWalletAdapter } from "@solana/wallet-adapter-wallets";
import { clusterApiUrl } from "@solana/web3.js";
import { Airdrop, Balance, Signature, Transfer } from "./components/Modals";












export default function App() {


  return (
    <ConnectionProvider
      endpoint={"https://api.devnet.solana.com"}
    >
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <Main />
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}


function Main(){

    const [modalType, setModalType] = useState(null);

    const closeModal = () => setModalType(null);


  return <div className="font-mono">
    <div className="grid grid-cols-1 md:flex justify-between mb-8 px-16 pt-8">
      <Header />
      <WalletCard />
    </div>
    <div>
      <InfiniteScroller />
    </div>
    <div className=" flex justify-center px-10 pt-4">
      <ActionsGrid onAction={(type) => setModalType(type)} />
    </div>

    <Modal open={!!modalType} onClose={closeModal}>
      {modalType === "airdrop" && (
        <Airdrop/>
      )}
      {modalType === "transfer" && (
        <Transfer/>
      )}
      {modalType === "balance" && (
        <Balance/>
      )}
      {modalType === "signature" && (
        <Signature/>
      )}
    </Modal>

    <Footer />
  </div>;
}

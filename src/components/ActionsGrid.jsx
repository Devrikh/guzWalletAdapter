import ActionCard from "./ActionCard";

export default function ActionsGrid({ onAction }) {
  return (
    <div className="grid gap-6 grid-cols-2  sm:grid-cols-4 mt-25 mb-42">
      <ActionCard
        title="Request Airdrop"
        desc="Get test SOL tokens for development"
        onClick={() => onAction("airdrop")}
        icon={
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 2L2 7L12 12L22 7L12 2Z"></path>
            <path d="M2 17L12 22L22 17"></path>
          </svg>
        }
      />
      <ActionCard
        title="Send Tokens"
        desc="Transfer SOL to another wallet"
        onClick={() => onAction("transfer")}
        icon={
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="7" y1="17" x2="17" y2="7"></line>
            <polyline points="7,7 17,7 17,17"></polyline>
          </svg>
        }
      />
      <ActionCard
        title="Check Balance"
        desc="View current wallet balance"
        onClick={() => onAction("balance")}
        icon={
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="2" y="3" width="20" height="14" rx="2"></rect>
            <line x1="8" y1="21" x2="16" y2="21"></line>
          </svg>
        }
      />
      <ActionCard
        title="Sign Message"
        desc="Cryptographically sign messages"
        onClick={() => onAction("signature")}
        icon={
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14,2 14,8 20,8"></polyline>
          </svg>
        }
      />
    </div>
  );
}

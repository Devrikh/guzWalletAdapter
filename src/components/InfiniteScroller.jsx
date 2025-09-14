
export default function InfiniteScroller() {
const items = [
  "Secure",
  "•",
  "Instant",
  "•",
  "Decentralized",
  "•",
  "One-Click",
  "•",
  "Private",
  "•",
  "Fast",
  "•",
  "Trustless",
  "•",
  "Seamless",
  "•",
  "Reliable",
  "•",
  "Encrypted",
];


  return (
    <div className="overflow-hidden relative w-full bg-purple-600 py-1 mb-10">
      <div className="flex animate-scroll whitespace-nowrap">
        {[...items, ...items].map((item, index) => (
          <div
            key={index}
            className="text-white mx-10 text-2xl uppercase rounded-lg font-extrabold"
          >
            {item}
          </div>
        ))}
      </div>

      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            display: inline-flex;
            animation: scroll 20s linear infinite;
          }
        `}
      </style>
    </div>
  );
}

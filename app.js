const tablebody = document.getElementById("tableBody");
const cryptocurrencies = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    founder: "Satoshi Nakamoto",
    launchYear: 2009,
    consensus: "Proof of Work",
    maxSupply: 21000000,
    description:
      "اولین و بزرگ‌ترین ارز دیجیتال غیرمتمرکز که به عنوان طلای دیجیتال شناخته می‌شود.",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    founder: "Vitalik Buterin",
    launchYear: 2015,
    consensus: "Proof of Stake",
    maxSupply: null,
    description:
      "پلتفرم قراردادهای هوشمند که امکان ساخت برنامه‌های غیرمتمرکز (DApps) را فراهم می‌کند.",
  },
  {
    name: "Binance Coin",
    symbol: "BNB",
    founder: "Changpeng Zhao",
    launchYear: 2017,
    consensus: "Proof of Staked Authority",
    maxSupply: 200000000,
    description:
      "توکن بومی صرافی بایننس که برای پرداخت کارمزد و استفاده در اکوسیستم بایننس کاربرد دارد.",
  },
  {
    name: "Cardano",
    symbol: "ADA",
    founder: "Charles Hoskinson",
    launchYear: 2017,
    consensus: "Proof of Stake",
    maxSupply: 45000000000,
    description:
      "پلتفرم بلاکچینی مبتنی بر تحقیقات علمی با تمرکز بر امنیت و مقیاس‌پذیری.",
  },
  {
    name: "Solana",
    symbol: "SOL",
    founder: "Anatoly Yakovenko",
    launchYear: 2020,
    consensus: "Proof of History + Proof of Stake",
    maxSupply: null,
    description:
      "بلاکچینی با سرعت بالا و کارمزد پایین که برای برنامه‌های غیرمتمرکز و NFT محبوب است.",
  },
  {
    name: "Ripple",
    symbol: "XRP",
    founder: "Chris Larsen & Jed McCaleb",
    launchYear: 2012,
    consensus: "Ripple Protocol Consensus Algorithm",
    maxSupply: 100000000000,
    description:
      "پروژه‌ای با تمرکز بر انتقال سریع و کم‌هزینه پول بین بانک‌ها و مؤسسات مالی.",
  },
];
cryptocurrencies.forEach((item) => {
  const tr = document.createElement("tr");
  tr.innerHTML =
    "<td>" +
    item.name +
    "</td>" +
    "<td>" +
    item.symbol +
    "</td>" +
    "<td>" +
    item.founder +
    "</td>" +
    "<td>" +
    item.launchYear +
    "</td>" +
    "<td>" +
    item.consensus +
    "</td>" +
    "<td>" +
    (item.maxSupply ? item.maxSupply : "Unlimited") +
    "</td>" +
    "<td>" +
    item.description +
    "</td>";
  tablebody.appendChild(tr);
});


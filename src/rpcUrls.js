import config from "appConfig";

export const rpcUrls = {
  Ethereum: {
    devnet: ["http://0.0.0.0:7545"],
    testnet: [],
    mainnet: [
      "https://ethereum-rpc.publicnode.com",
      "https://rpc.mevblocker.io",
      "https://gateway.tenderly.co/public/mainnet",
      "https://eth.drpc.org", // rate-limits bursts, keep it last among the public ones
      config.INFURA_PROJECT_ID && `https://mainnet.infura.io/v3/${config.INFURA_PROJECT_ID}`,
      config.NODEREAL_PROJECT_ID && `https://eth-mainnet.nodereal.io/v1/${config.NODEREAL_PROJECT_ID}`,
    ].filter(Boolean),
  },
  BSC: {
    devnet: [],
    testnet: ["https://bsc-testnet.publicnode.com"],
    mainnet: [
      "https://bsc-rpc.publicnode.com",
      "https://bsc-dataseed.binance.org", // no eth_getLogs
      "https://bsc.drpc.org",
    ],
  },
  Polygon: {
    devnet: [],
    testnet: ["https://lb.drpc.org/ogrpc?network=polygon-mumbai&dkey=Ao-5EFErO0GtsfoqNeD3Dc0fTzGeU_0R77XZvmJKmvm9"],
    mainnet: [
      "https://polygon-bor-rpc.publicnode.com",
      "https://polygon.drpc.org",
      "https://gateway.tenderly.co/public/polygon",
    ],
  },
  Kava: {
    devnet: [],
    testnet: ["https://evm.testnet.kava.io"],
    mainnet: [
      "https://evm.kava.io",
      "https://kava-evm-rpc.publicnode.com",
      "https://kava.drpc.org",
    ],
  },
};

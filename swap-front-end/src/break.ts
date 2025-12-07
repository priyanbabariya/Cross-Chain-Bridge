export const breakAbi = [
    {
      "inputs": [],
      "stateMutability": "nonpayable",
      "type": "constructor"
    },
    {
      "anonymous": false,
      "inputs": [
        {
          "indexed": false,
          "internalType": "address",
          "name": "user",
          "type": "address"
        },
        {
          "indexed": false,
          "internalType": "uint256",
          "name": "amount",
          "type": "uint256"
        }
      ],
      "name": "LockEvent",
      "type": "event"
    },
    {
      "inputs": [],
      "name": "attake",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    }
  ] as const;
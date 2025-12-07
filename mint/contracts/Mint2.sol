// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.26;

// Uncomment this line to use console.log
// import "hardhat/console.sol";

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";


contract Mint2 is ERC20 {

    struct BunchTx {
        address to;
        uint256 amount;
    }

    constructor () ERC20("Swap Token" , "ST") {
        
    }

    function mint(address to , uint256 amount) public {
        require(to != address(0) && amount > 0, "Invalid address or amount");
        _mint(to, amount);
    }

    function bunchMint(BunchTx[] calldata data)  public {
        // require(data.length > 0 && data.length <= 200 , "Invalid data length");
        for(uint64 i = 0 ; i < data.length ; i ++){
            require(data[i].amount > 1 ether , "Invalid Amount");
            _mint(data[i].to, data[i].amount);     
          
        }
    }
    
}

// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.26;

// Uncomment this line to use console.log
// import "hardhat/console.sol";

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract Swap is ERC20 {

    uint public constant INITIAL_SUPPLY = 1000000 * 10 ** 18;

    constructor () ERC20("Swap Token" , "ST")  {
        _mint(msg.sender , INITIAL_SUPPLY);
    }    
  
}

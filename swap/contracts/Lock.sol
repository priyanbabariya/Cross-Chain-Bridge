// SPDX-License-Identifier: MIT

pragma solidity ^0.8.26;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

contract Lock {
    using SafeERC20 for IERC20;

    address public owner;
    IERC20 public token;

    mapping(bytes32 => bool) public memo;
    bytes32[] public resiptes;

    event LockEvent(address sender, uint256 amount , bytes32 resipteId);

    constructor(address tokenAddess) {
        require(tokenAddess != address(0), "Token address cannot be zero");
        owner = msg.sender;
        token = IERC20(tokenAddess);
    }

    function LockToken(uint256 amount) public payable {
        require(amount > 0, "Amount must be greater than zero");
        require(token.balanceOf(msg.sender) >= amount, "Insufficient balance");
        require(
            token.allowance(msg.sender, address(this)) >= amount,   
            "Allowance not sufficient"
        );
        require(
            msg.value >= 0.00001 ether,
            "You must pay at least 0.001 ether to lock tokens"
        );

        token.safeTransferFrom(msg.sender, address(this), amount);

        bytes32 resipte = keccak256(
            abi.encodePacked(msg.sender , amount , block.timestamp)
        );
        memo[resipte] = false;
        resiptes.push(resipte);

        emit LockEvent(msg.sender, amount , resipte);
    }

    function withdraw(uint256 amount) public {
        require(msg.sender == owner, "Only owner can withdraw");
        require(amount > 0, "Amount must be greater than zero");
        require(
            address(this).balance >= amount,
            "Insufficient contract balance"
        );

        (bool success, ) = owner.call{value: amount}("");

        require(success, "Transfer failed");
    }

    function getResiptes() public view returns(bytes32[] memory) {
        return resiptes;
    }

    function updateMemo(bytes32 resipte) public {
        memo[resipte] = true;
    }

    function getMemoStutes(bytes32 resipte) public view returns(bool) {
        return memo[resipte];
    }

    receive() external payable {}

    fallback() external payable {}
}

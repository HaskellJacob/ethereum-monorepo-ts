// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

import "./Ownable.sol";
import "@openzeppelin/token/ERC20/IERC20.sol";

contract TokenRecoverable is Ownable {
    function recoverERC20(address token_, uint256 amount_) public onlyOwner {
        IERC20(token_).transfer(owner, amount_);
    }

	function recoverETH(uint256 amount_) public onlyOwner {
		payable(msg.sender).transfer(amount_);
    }
}
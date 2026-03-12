// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

import "./ITokenWallet.sol";
import "@openzeppelin/token/ERC20/IERC20.sol";

contract DepositKey {
	address payable internal wallet;

	constructor(address _wallet) {
		wallet = payable(_wallet);
	}

	receive() external payable {
		(bool sent,/* bytes memory data*/) = wallet.call{value: msg.value}("");
        require(sent, "EtherTransferFailed");
		address token = ITokenWallet(wallet).token();
		uint256 tokenBalance = IERC20(token).balanceOf(address(this));
		if (tokenBalance != 0) {
			IERC20(token).transfer(wallet, tokenBalance);
			ITokenWallet(wallet).onDeposit(tokenBalance);
		}
	}
}
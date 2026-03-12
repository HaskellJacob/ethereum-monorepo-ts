// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

import "./IController.sol";
import "@openzeppelin/token/ERC20/IERC20.sol";

contract DepositKey {
	address payable internal controller;

	constructor(address _controller) {
		controller = payable(_controller);
	}

	receive() external payable {
		(bool sent,/* bytes memory data*/) = controller.call{value: msg.value}("");
    require(sent, "EtherTransferFailed");
		address token = IController(controller).token();
		uint256 tokenBalance = IERC20(token).balanceOf(address(this));
		if (tokenBalance != 0) {
			IERC20(token).transfer(IController(controller).wallet(), tokenBalance);
			IController(controller).onDeposit(tokenBalance);
		}
	}
}
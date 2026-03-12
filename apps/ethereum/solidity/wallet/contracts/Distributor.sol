// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

import "./MetaTransactionExecutable.sol";

interface IERC20 {
    function totalSupply() external view returns (uint256);
    function balanceOf(address account) external view returns (uint256);
    function transfer(address recipient, uint256 amount) external returns (bool);
    function allowance(address owner, address spender) external view returns (uint256);
    function approve(address spender, uint256 amount) external returns (bool);
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
}

contract Distributor is MetaTransactionExecutable {
	constructor(address operator_) MetaTransactionExecutable(operator_) {}

	function distributeToken(address token_, address to_, uint256 amount_) public onlyOperator {
        IERC20(token_).transfer(to_, amount_);
    }

    function distributeETH(address to_, uint256 amount_) public onlyOperator {
        payable(to_).transfer(amount_);
    }

    receive() external payable {}
}
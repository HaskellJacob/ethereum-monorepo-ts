// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

import "./IWhitelistable.sol";
import "./MetaTransactionExecutable.sol";

contract Whitelistable is IWhitelistable, MetaTransactionExecutable {
	mapping (address => bool) internal whitelistedWallets;
	constructor(address operator_) MetaTransactionExecutable(operator_) {}
	function _whitelist(address target) internal {
		whitelistedWallets[target] = true;
		emit Whitelist(_msgSender(), target);
	}
	function _dewhitelist(address target) internal {
		whitelistedWallets[target] = false;
		emit Dewhitelist(_msgSender(), target);
	}
	function whitelist(address target) external override onlyOperator {
		_whitelist(target);
	}
	function batchWhitelist(address[] memory targets) external override onlyOperator {
		for (uint256 i = 0; i < targets.length; i++) {
			address target = targets[i];
            _whitelist(target);
        }
	}
	function dewhitelist(address target) external override onlyOperator {
		_dewhitelist(target);
	}
	function batchDehitelist(address[] memory targets) external override onlyOperator {
		for (uint256 i = 0; i < targets.length; i++) {
			address target = targets[i];
            _dewhitelist(target);
        }
	}
	function isWhitelisted(address target) external view override returns (bool) {
		return whitelistedWallets[target];
	}
}
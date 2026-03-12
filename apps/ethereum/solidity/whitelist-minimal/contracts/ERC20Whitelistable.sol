// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

import "./Whitelistable.sol";
import "./ERC20.sol";

contract ERC20Whitelistable is KVPMegaERC20, Whitelistable {
    constructor(string memory name, string memory symbol, uint8 decimals, uint256 cap, string memory jsonKvp, address operator)
        KVPMegaERC20(name, symbol, decimals, cap, jsonKvp)
        Whitelistable(operator)
    {}

    modifier onlyWhitelisted(address to) {
		require(whitelistedWallets[to], "The receiving wallet needs to be whitelisted.");
		_;
	}

    function _transfer(address from, address to, uint256 value) internal override onlyWhitelisted(to) {
        super._transfer(from, to, value);
    }
}
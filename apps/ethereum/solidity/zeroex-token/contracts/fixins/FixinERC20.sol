// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

import "@openzeppelin/utils/Context.sol";
import "../features/interfaces/IAccessControlFeature.sol";
import "../features/interfaces/IERC20Feature_.sol";
import "../storage/LibERC20Storage.sol";

abstract contract FixinERC20 is Context, IERC20Header {
	function _transfer(
        address sender,
        address recipient,
        uint256 amount
    ) internal virtual {
		LibERC20Storage.Storage storage erc20Stor = LibERC20Storage.getStorage();

        require(sender != address(0), "ERC20: transfer from the zero address");
        require(recipient != address(0), "ERC20: transfer to the zero address");
        _beforeTokenTransfer(sender, recipient, amount);
        uint256 senderBalance = erc20Stor.balances[sender];
        require(senderBalance >= amount, "ERC20: transfer amount exceeds balance");
        unchecked {
            erc20Stor.balances[sender] = senderBalance - amount;
        }
        erc20Stor.balances[recipient] += amount;
        emit Transfer(sender, recipient, amount);
        _afterTokenTransfer(sender, recipient, amount);
    }

    function _transferFrom(
        address sender,
        address recipient,
        uint256 amount
    ) internal virtual returns (bool) {
		LibERC20Storage.Storage storage erc20Stor = LibERC20Storage.getStorage();

        _transfer(sender, recipient, amount);
        uint256 currentAllowance = erc20Stor.allowances[sender][_msgSender()];
        require(currentAllowance >= amount, "ERC20: transfer amount exceeds allowance");
        unchecked {
            _approve(sender, _msgSender(), currentAllowance - amount);
        }
        return true;
    }

	function _mint(address account, uint256 amount) internal virtual {
		LibERC20Storage.Storage storage erc20Stor = LibERC20Storage.getStorage();

        require(account != address(0), "ERC20: mint to the zero address");
        _beforeTokenTransfer(address(0), account, amount);
        erc20Stor.totalSupply += amount;
        erc20Stor.balances[account] += amount;
        emit Transfer(address(0), account, amount);
        _afterTokenTransfer(address(0), account, amount);
    }

	function _burn(address account, uint256 amount) internal virtual {
		LibERC20Storage.Storage storage erc20Stor = LibERC20Storage.getStorage();

        require(account != address(0), "ERC20: burn from the zero address");
        _beforeTokenTransfer(account, address(0), amount);
        uint256 accountBalance = erc20Stor.balances[account];
        require(accountBalance >= amount, "ERC20: burn amount exceeds balance");
        unchecked {
            erc20Stor.balances[account] = accountBalance - amount;
        }
        erc20Stor.totalSupply -= amount;
        emit Transfer(account, address(0), amount);
        _afterTokenTransfer(account, address(0), amount);
    }

	function _approve(
        address owner,
        address spender,
        uint256 amount
    ) internal virtual {
		LibERC20Storage.Storage storage erc20Stor = LibERC20Storage.getStorage();

        require(owner != address(0), "ERC20: approve from the zero address");
        require(spender != address(0), "ERC20: approve to the zero address");
        erc20Stor.allowances[owner][spender] = amount;
        emit Approval(owner, spender, amount);
    }

	function _beforeTokenTransfer(
        address from,
        address to,
        uint256 amount
    ) internal virtual {}

	function _afterTokenTransfer(
        address from,
        address to,
        uint256 amount
    ) internal virtual {}
}
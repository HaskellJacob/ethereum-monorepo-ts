// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

import "./ICentralizedWallet.sol";
import "./DepositKey.sol";
import "./TokenRecoverable.sol";
import "@openzeppelin/token/ERC20/IERC20.sol";

contract CentralizedWallet is ICentralizedWallet, TokenRecoverable {
	struct IdentifierData {
		uint identifier;
		bool exist;
	}

	//uint public constant GAS_LIMIT_DEPLOY_DEPOSIT_KEY = 35e4;
	uint public constant GAS_LIMIT_WITHDRAW = 1e5;

	address public override immutable token;

	mapping(uint => uint) internal _ethBalancesByIdentifier;
	mapping(uint => address) internal _depositKeysByIdentifier;
	mapping(address => IdentifierData) internal _identifiersByDepositKey;

	constructor(address token_) {
		token = token_;
		owner = msg.sender;
	}

	modifier onlyDepositKey() {
		require(_identifiersByDepositKey[msg.sender].exist, "OnlyDepositKey");
		_;
	}

	receive() external payable {
		IdentifierData storage id = _identifiersByDepositKey[msg.sender];
		if (id.exist) {
			_ethBalancesByIdentifier[id.identifier] += msg.value;
			emit DepositEther(msg.sender, id.identifier, msg.value, _ethBalancesByIdentifier[id.identifier]);
		}
	}

	function deployDepositKey(uint identifier_) public {
		DepositKey depositKey_ = new DepositKey(address(this));
		_depositKeysByIdentifier[identifier_] = address(depositKey_);
		_identifiersByDepositKey[address(depositKey_)] = IdentifierData({identifier: identifier_, exist: true});
		emit CreateDepositKey(address(depositKey_), identifier_);
	}

	function withdraw(uint identifier_, address to_, uint256 amount_) public onlyOwner {
		uint txFee = tx.gasprice * GAS_LIMIT_WITHDRAW;
		if (_ethBalancesByIdentifier[identifier_] < txFee) {
			require(false, "InsufficientEthBalance");
		} else {
			_ethBalancesByIdentifier[identifier_] -= txFee;
			IERC20(token).transfer(to_, amount_);
			payable(msg.sender).transfer(txFee);
			emit Withdraw(identifier_, amount_, to_);
		}
	}

	function onDeposit(uint amount_) external override onlyDepositKey {
		uint identifier_ = _identifiersByDepositKey[msg.sender].identifier;
		emit Deposit(msg.sender, identifier_, amount_);
	}

	function balanceOfETH(uint identifier_) public override view returns (uint balance_) {
		balance_ = _ethBalancesByIdentifier[identifier_];
	}

	function depositKey(uint identifier_) public override view returns (address depositKey_) {
		depositKey_ = _depositKeysByIdentifier[identifier_];
	}

	function identifier(address depositKey_) public override view returns (uint identifier_) {
		identifier_ = _identifiersByDepositKey[depositKey_].identifier;
	}
}
// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

import "./ITokenWallet.sol";
import "./DepositKey.sol";
import "@openzeppelin/token/ERC20/IERC20.sol";

interface IAccessControl {
	function grantRole(bytes32 role, address account) external;
}

contract CentralWallet is ITokenWallet {
	event DepositEtherFromSender(address sender, uint amount, uint total);
	event Deposit(address depositKey, uint identifier, uint amount);
	event DepositEther(address depositKey, uint identifier, uint amount, uint total);
	event CreateDepositKey(address depositKey, uint identifier);

	struct IdentifierData {
		uint identifier;
		bool exist;
	}

	uint public constant GAS_LIMIT_SET_DEPOSIT_KEY_DEPLOYER = 1e5;
	uint public constant GAS_LIMIT_WITHDRAW = 8e4;
	uint public constant GAS_LIMIT_WHITELIST = 1e5;
    bytes32 public constant WHITELISTED_ROLE = keccak256("WHITELISTED_ROLE");

	address public override immutable token;
	address public owner;

	mapping(address => uint) internal _etherBalancesBySender;
	mapping(uint => uint) internal _etherBalancesByIdentifier;
	mapping(uint => address) internal _depositKeysByIdentifier;
	mapping(address => IdentifierData) internal _identifiersByDepositKey;
	mapping(address => IdentifierData) internal _identifiersByDepositKeyDeployer;

	constructor(address token_) {
		token = token_;
		owner = msg.sender;
	}

	modifier onlyOwner() {
		require(msg.sender == owner, "OnlyOwner");
		_;
	}

	modifier onlyDepositKey() {
		require(_identifiersByDepositKey[msg.sender].exist, "OnlyDepositKey");
		_;
	}

	receive() external payable {
		_etherBalancesBySender[msg.sender] += msg.value;
		emit DepositEtherFromSender(msg.sender, msg.value, _etherBalancesBySender[msg.sender]);
		IdentifierData storage id = _identifiersByDepositKey[msg.sender];
		if (id.exist) {
			_etherBalancesByIdentifier[id.identifier] += msg.value;
			emit DepositEther(msg.sender, id.identifier, msg.value, _etherBalancesByIdentifier[id.identifier]);
		}
		onReceive();
	}

	function onReceive() internal {
		IdentifierData storage id = _identifiersByDepositKeyDeployer[msg.sender];
		if (id.exist && _depositKeysByIdentifier[id.identifier] == address(0)) {
			DepositKey depositKey_ = new DepositKey(address(this));
			uint identifier_ = _identifiersByDepositKeyDeployer[msg.sender].identifier;
			_depositKeysByIdentifier[identifier_] = address(depositKey_);
			_identifiersByDepositKey[address(depositKey_)] = IdentifierData({identifier: identifier_, exist: true});
			_etherBalancesByIdentifier[identifier_] += msg.value;
			emit DepositEther(address(depositKey_), identifier_, msg.value, _etherBalancesByIdentifier[identifier_]);
			emit CreateDepositKey(address(depositKey_), identifier_);
		}
	}

	function withdraw(uint identifier_, address to_, uint256 amount_) public onlyOwner {
		uint balance = _etherBalancesByIdentifier[identifier_];
		uint txFee = tx.gasprice * GAS_LIMIT_WITHDRAW;
		if (balance < txFee) {
			require(false, "InsufficientBalance");
		} else {
			_etherBalancesByIdentifier[identifier_] -= txFee;
			IERC20(token).transfer(to_, amount_);
			payable(msg.sender).transfer(txFee);
		}
	}

	function etherBalance_0(address sender) public view onlyOwner returns (uint balance_) {
		balance_ = _etherBalancesBySender[sender];
	}

	function etherBalance(uint identifier_) public view returns (uint balance_) {
		balance_ = _etherBalancesByIdentifier[identifier_];
	}

	function collectToken() public onlyOwner {
		uint256 tokenBalance = IERC20(token).balanceOf(address(this));
		if (tokenBalance != 0) {
			IERC20(token).transfer(msg.sender, tokenBalance);
		}
	}

	function depositKey(uint identifier_) public view returns (address depositKey_) {
		depositKey_ = _depositKeysByIdentifier[identifier_];
	}

	function identifier(address depositKey_) public view returns (uint identifier_) {
		identifier_ = _identifiersByDepositKey[depositKey_].identifier;
	}

	function identifier_0(address depositKeyDeployer_) public view returns (uint identifier_) {
		IdentifierData storage id = _identifiersByDepositKeyDeployer[depositKeyDeployer_];
		require(id.exist, "DepositKeyDeployerUnused");
		identifier_ = id.identifier;
	}

	function setDepositKeyDeployer(uint identifier_, address deployer_) public onlyOwner {
		require(!_identifiersByDepositKeyDeployer[deployer_].exist, "DeployerAddressUsed");
		uint balance = _etherBalancesBySender[deployer_];
		uint txFee = tx.gasprice * GAS_LIMIT_SET_DEPOSIT_KEY_DEPLOYER;
		require(!(balance < txFee), "InsufficientBalance");
		_etherBalancesBySender[deployer_] -= txFee;
		_identifiersByDepositKeyDeployer[deployer_] = IdentifierData({identifier: identifier_, exist: true});
		payable(msg.sender).transfer(txFee);
	}

	function onDeposit(uint amount_) external override onlyDepositKey {
		emit Deposit(msg.sender, _identifiersByDepositKey[msg.sender].identifier, amount_);
	}

	function _whitelist(uint identifier_) internal {
		address depositKey_ = _depositKeysByIdentifier[identifier_];
		if (depositKey_ != address(0)) {
			uint txFee = tx.gasprice * GAS_LIMIT_WHITELIST;
			uint balance = _etherBalancesByIdentifier[identifier_];
			if (balance < txFee) {
			} else {
				_etherBalancesByIdentifier[identifier_] -= txFee;
				IAccessControl(token).grantRole(WHITELISTED_ROLE, depositKey_);
				payable(msg.sender).transfer(txFee);
			}
		}
	}

	function whitelist(uint identifier_) public onlyOwner {
		uint balance = _etherBalancesByIdentifier[identifier_];
		_whitelist(identifier_);
		require(_etherBalancesByIdentifier[identifier_] < balance, "InsufficientBalance");
	}
}
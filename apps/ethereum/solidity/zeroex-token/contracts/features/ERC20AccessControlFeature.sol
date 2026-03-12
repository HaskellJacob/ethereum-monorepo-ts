// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

import "./interfaces/IFeature.sol";
import "./interfaces/IERC20Feature_.sol";
import "./interfaces/IERC20AccessControlFeature.sol";
import "./interfaces/IAccessControlFeature.sol";
import "../storage/LibERC20Storage.sol";
import "../storage/LibAccessControlStorage.sol";
import "../migration/LibBootstrap.sol";
import "./interfaces/ISimpleFunctionRegistryFeature.sol";
import "../fixins/FixinCommon.sol";
import "../fixins/FixinOwnable.sol";
import "../fixins/FixinAccessControl.sol";
import "../fixins/FixinERC20.sol";
import "@openzeppelin/security/Pausable.sol";

contract ERC20AccessControlFeature is
    IFeature,
    IERC20Feature_,
	IERC20AccessControlFeature,
    FixinCommon,
    FixinOwnable,
	FixinAccessControl,
	FixinERC20,
    Pausable
{
    string public constant override FEATURE_NAME = "ERC20AccessControl";
    //uint256 public immutable override FEATURE_VERSION = _encodeVersion(1, 0, 0);

	bytes32 public constant override MINTER_ROLE = keccak256("MINTER_ROLE");
    bytes32 public constant override PAUSER_ROLE = keccak256("PAUSER_ROLE");
    bytes32 public constant override WHITELISTER_ROLE = keccak256("WHITELISTER_ROLE");
    bytes32 public constant override WHITELISTED_ROLE = keccak256("WHITELISTED_ROLE");

	function bootstrap(
        address owner, 
        string memory name_, 
        string memory symbol_,
        uint8 decimals_,
        uint256 initialSupply
    )
        external
        returns (bytes4 success)
    {
		LibERC20Storage.Storage storage erc20Stor = LibERC20Storage.getStorage();
		IAccessControlFeature accessControl = IAccessControlFeature(address(this));
		ISimpleFunctionRegistryFeature registry = ISimpleFunctionRegistryFeature(address(this));
        
        erc20Stor.name = name_;
        erc20Stor.symbol = symbol_;
        erc20Stor.decimals = decimals_;
		_mint(owner, initialSupply);

        accessControl.setupRole(MINTER_ROLE, owner);
		accessControl.setupRole(PAUSER_ROLE, owner);
        accessControl.setupRole(WHITELISTER_ROLE, owner);
        accessControl.setupRole(WHITELISTED_ROLE, owner);
        accessControl.setRoleAdmin(WHITELISTED_ROLE, WHITELISTER_ROLE);

        registry._extendSelf(this.MINTER_ROLE.selector, _implementation);
        registry._extendSelf(this.PAUSER_ROLE.selector, _implementation);
        registry._extendSelf(this.WHITELISTER_ROLE.selector, _implementation);
        registry._extendSelf(this.WHITELISTED_ROLE.selector, _implementation);
        registry._extendSelf(this.name.selector, _implementation);
        registry._extendSelf(this.symbol.selector, _implementation);
        registry._extendSelf(this.decimals.selector, _implementation);
        registry._extendSelf(this.totalSupply.selector, _implementation);
        registry._extendSelf(this.balanceOf.selector, _implementation);
        registry._extendSelf(this.allowance.selector, _implementation);
        registry._extendSelf(this.approve.selector, _implementation);
        registry._extendSelf(this.mint.selector, _implementation);
        registry._extendSelf(this.burn.selector, _implementation);
        registry._extendSelf(this.transfer.selector, _implementation);
        registry._extendSelf(this.transferFrom.selector, _implementation);
        registry._extendSelf(this.pause.selector, _implementation);
        registry._extendSelf(this.unpause.selector, _implementation);

        return LibBootstrap.BOOTSTRAP_SUCCESS;
    }

    function name() public view override returns (string memory) {
        return LibERC20Storage.getStorage().name;
	}

	function symbol() public view override returns (string memory) {
        return LibERC20Storage.getStorage().symbol;
    }

	function decimals() public view override returns (uint8) {
        return LibERC20Storage.getStorage().decimals;
    }

	function totalSupply() public view override returns (uint256) {
        return LibERC20Storage.getStorage().totalSupply;
    }
    
	function balanceOf(address account) public view override returns (uint256) {
        return LibERC20Storage.getStorage().balances[account];
    }

	function allowance(address owner, address spender) public view override returns (uint256) {
        return LibERC20Storage.getStorage().allowances[owner][spender];
    }

	function approve(address spender, uint256 amount) public override returns (bool) {
        _approve(_msgSender(), spender, amount);
        return true;
    }

    function mint(address to, uint256 amount) public override 
        onlyRole(MINTER_ROLE) 
        onlyRole_(WHITELISTED_ROLE, to) {
		_mint(to, amount);
    }

    function burn(address account, uint256 amount) public override 
        onlyRole(MINTER_ROLE) {
		_burn(account, amount);
    }

    function transfer(address recipient, uint256 amount) public override
        onlyRole_(WHITELISTED_ROLE, recipient) 
        returns (bool) {
        _transfer(_msgSender(), recipient, amount);
        return true;
    }

    function transferFrom(address sender, address recipient, uint256 amount) public override
        onlyRole_(WHITELISTED_ROLE, recipient) 
        returns (bool) {
        _transferFrom(sender, recipient, amount);
        return true;
    }

    function pause() public override
        onlyRole(PAUSER_ROLE) {
        _pause();
    }

    function unpause() public override
        onlyRole(PAUSER_ROLE) {
        _unpause();
    }

    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 amount
    ) internal override {
        super._beforeTokenTransfer(from, to, amount);
        require(!paused(), "ERC20Pausable: token transfer while paused");
    }
}
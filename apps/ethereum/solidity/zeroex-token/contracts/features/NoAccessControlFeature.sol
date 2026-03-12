// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

import "./interfaces/IFeature.sol";
import "./interfaces/IAccessControlFeature.sol";
import "./interfaces/IERC20AccessControlFeature.sol";
import "../storage/LibAccessControlStorage.sol";
import "../migration/LibBootstrap.sol";
import "./interfaces/ISimpleFunctionRegistryFeature.sol";
import "../fixins/FixinCommon.sol";
import "../fixins/FixinOwnable.sol";
import "../fixins/FixinAccessControl.sol";
import "@openzeppelin/utils/Strings.sol";

contract NoAccessControlFeature is
    IFeature,
	IAccessControlFeature,
    FixinCommon,
    FixinOwnable,
    FixinAccessControl
{
    string public constant override FEATURE_NAME = "NoAccessControl";
    //uint256 public immutable override FEATURE_VERSION = _encodeVersion(1, 0, 0);

	bytes32 public constant override DEFAULT_ADMIN_ROLE = 0x00;

	function bootstrap(
        address owner
    )
        external
        returns (bytes4 success)
    {
        ISimpleFunctionRegistryFeature registry = ISimpleFunctionRegistryFeature(address(this));

        _grantRole(DEFAULT_ADMIN_ROLE, owner);

        registry._extendSelf(this.DEFAULT_ADMIN_ROLE.selector, _implementation);
        registry._extendSelf(this.hasRole.selector, _implementation);
		registry._extendSelf(this.getRoleAdmin.selector, _implementation);
		registry._extendSelf(this.grantRole.selector, _implementation);
		registry._extendSelf(this.revokeRole.selector, _implementation);
		//registry._extendSelf(this.renounceRole.selector, _implementation);
        registry._extendSelf(this.checkRole.selector, _implementation);
		registry._extendSelf(this.setupRole.selector, _implementation);
		registry._extendSelf(this.forceRevokeRole.selector, _implementation);
		registry._extendSelf(this.setRoleAdmin.selector, _implementation);

        return LibBootstrap.BOOTSTRAP_SUCCESS;
    }

    function hasRole(bytes32 role, address account) public view override returns (bool) {
        return LibAccessControlStorage.getStorage().roles[role].members[account];
    }

    function checkRole(bytes32 role, address account) public view override {
        _checkRole(role, account);
    }

    function setupRole(bytes32 role, address account) public override onlyOwner {
        _grantRole(role, account);
    }

    function forceRevokeRole(bytes32 role, address account) public override onlyOwner {
        _revokeRole(role, account);
    }

    function getRoleAdmin(bytes32 role) public view override returns (bytes32) {
        return LibAccessControlStorage.getStorage().roles[role].adminRole;
    }

    function grantRole(bytes32 role, address account) public override onlyRole(getRoleAdmin(role)) {
        require(role != DEFAULT_ADMIN_ROLE, "InsufficientPermission");
        _grantRole(role, account);
    }

    function revokeRole(bytes32 role, address account) public override onlyRole(getRoleAdmin(role)) {
        require(role != DEFAULT_ADMIN_ROLE, "InsufficientPermission");
        _revokeRole(role, account);
    }
    /*
    function renounceRole(bytes32 role, address account) public override {
        require(account == _msgSender(), "AccessControl: can only renounce roles for self");
        _revokeRole(role, account);
    }
    */
    function setRoleAdmin(bytes32 role, bytes32 adminRole) public override onlyOwner {
        _setRoleAdmin(role, adminRole);
    }

    function _checkRole(bytes32 role, address account) internal view {
        if (role == IERC20AccessControlFeature(address(this)).WHITELISTED_ROLE()) {
        } else if (!hasRole(role, account)) {
            revert(
                string(
                    abi.encodePacked(
                        "AccessControl: account ",
                        Strings.toHexString(uint160(account), 20),
                        " is missing role ",
                        Strings.toHexString(uint256(role), 32)
                    )
                )
            );
        }
    }
    function _setRoleAdmin(bytes32 role, bytes32 adminRole) internal virtual {
		LibAccessControlStorage.Storage storage accessControlStor = LibAccessControlStorage.getStorage();

        emit RoleAdminChanged(role, getRoleAdmin(role), adminRole);
        accessControlStor.roles[role].adminRole = adminRole;
    }

    function _grantRole(bytes32 role, address account) private {
		LibAccessControlStorage.Storage storage accessControlStor = LibAccessControlStorage.getStorage();

        if (!hasRole(role, account)) {
            accessControlStor.roles[role].members[account] = true;
            emit RoleGranted(role, account, _msgSender());
        }
    }

    function _revokeRole(bytes32 role, address account) private {
		LibAccessControlStorage.Storage storage accessControlStor = LibAccessControlStorage.getStorage();

        if (hasRole(role, account)) {
            accessControlStor.roles[role].members[account] = false;
            emit RoleRevoked(role, account, _msgSender());
        }
    }
}
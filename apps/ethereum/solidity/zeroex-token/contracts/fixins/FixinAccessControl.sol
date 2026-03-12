// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

import "@openzeppelin/utils/Context.sol";
import "../features/interfaces/IAccessControlFeature.sol";

abstract contract FixinAccessControl is Context {
	/**
     * @dev Modifier that checks that an account has a specific role. Reverts
     * with a standardized message including the required role.
     *
     * The format of the revert reason is given by the following regular expression:
     *
     *  /^AccessControl: account (0x[0-9a-f]{20}) is missing role (0x[0-9a-f]{32})$/
     *
     * _Available since v4.1._
     */
    modifier onlyRole(bytes32 role) {
        IAccessControlFeature(address(this)).checkRole(role, _msgSender());
        _;
    }

    modifier onlyRole_(bytes32 role, address target) {
        IAccessControlFeature(address(this)).checkRole(role, target);
        _;
    }
}
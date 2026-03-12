// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

import "./LibStorage.sol";

library LibAccessControlStorage {
	struct RoleData {
		mapping(address => bool) members;
		bytes32 adminRole;
	}

    struct Storage {
		mapping(bytes32 => RoleData) roles;
    }

    function getStorage() internal pure returns (Storage storage stor) {
        uint256 storageSlot = LibStorage.getStorageSlot(
            LibStorage.StorageId.AccessControl
        );
        assembly { stor.slot := storageSlot }
    }
}

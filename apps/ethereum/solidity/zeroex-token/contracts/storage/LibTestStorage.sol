// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

import "./LibStorage.sol";

library LibTestStorage {
    struct Storage {
        string testMsg;
    }

    function getStorage() internal pure returns (Storage storage stor) {
        uint256 storageSlot = LibStorage.getStorageSlot(
            LibStorage.StorageId.Test
        );
        assembly {
            stor.slot := storageSlot
        }
    }
}

// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

import "../util/errors/LibRichErrors.sol";
import "../errors/LibOwnableRichErrors.sol";

library LibMigrate {
    bytes4 internal constant MIGRATE_SUCCESS = bytes4(keccak256("BOOTSTRAP_SUCCESS"));
    //bytes4 internal constant MIGRATE_SUCCESS = bytes4(keccak256("MIGRATE_SUCCESS"));

    using LibRichErrors for bytes;

    function delegatecallMigrateFunction(
        address target,
        bytes memory data
    )
        internal
    {
        (bool success, bytes memory resultData) = target.delegatecall(data);
        if (!success ||
            resultData.length != 32 ||
            abi.decode(resultData, (bytes4)) != MIGRATE_SUCCESS)
        {
            LibOwnableRichErrors.MigrateCallFailedError(target, resultData).rrevert();
        }
    }
}

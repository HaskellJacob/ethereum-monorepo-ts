// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

library LibSimpleFunctionRegistryRichErrors {
    function NotInRollbackHistoryError(bytes4 selector, address targetImpl)
        internal
        pure
        returns (bytes memory encodedError)
    {
        return abi.encodeWithSelector(
            bytes4(keccak256("NotInRollbackHistoryError(bytes4,address)")),
            selector,
            targetImpl
        );
    }
}

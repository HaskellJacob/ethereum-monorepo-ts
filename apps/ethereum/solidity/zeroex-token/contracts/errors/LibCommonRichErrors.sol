// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

library LibCommonRichErrors {
    function OnlyCallableBySelfError(address sender)
        internal
        pure
        returns (bytes memory encodedError)
    {
        return abi.encodeWithSelector(
            bytes4(keccak256("OnlyCallableBySelfError(address)")),
            sender
        );
    }

    function IllegalReentrancyError(bytes4 selector, uint256 reentrancyFlags)
        internal
        pure
        returns (bytes memory encodedError)
    {
        return abi.encodeWithSelector(
            bytes4(keccak256("IllegalReentrancyError(bytes4,uint256)")),
            selector,
            reentrancyFlags
        );
    }
}

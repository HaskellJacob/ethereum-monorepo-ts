// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

library LibRichErrors {
	bytes4 internal constant STANDARD_ERROR_SELECTOR = bytes4(keccak256("Error(string)"));

    function StandardError(string memory message)
        internal
        pure
        returns (bytes memory encodedError)
    {
        return abi.encodeWithSelector(
            STANDARD_ERROR_SELECTOR,
            bytes(message)
        );
    }

    function rrevert(bytes memory encodedError)
        internal
        pure
    {
        assembly {
            revert(add(encodedError, 0x20), mload(encodedError))
        }
    }
}

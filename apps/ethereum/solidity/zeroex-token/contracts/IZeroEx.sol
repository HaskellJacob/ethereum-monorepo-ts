// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

import "./features/interfaces/IOwnableFeature.sol";
import "./features/interfaces/ISimpleFunctionRegistryFeature.sol";
import "./features/interfaces/IERC20Feature.sol";
import "./features/interfaces/IAccessControlFeature.sol";
import "./features/interfaces/IERC20AccessControlFeature.sol";

interface IZeroEx is
    IOwnableFeature,
    ISimpleFunctionRegistryFeature,
    IERC20Feature,
    IAccessControlFeature,
    IERC20AccessControlFeature
{
    receive() external payable;
}

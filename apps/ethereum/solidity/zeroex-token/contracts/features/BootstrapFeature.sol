// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

import "../util/errors/LibRichErrors.sol";
import "../migration/LibBootstrap.sol";
import "../storage/LibProxyStorage.sol";
import "./interfaces/IBootstrapFeature.sol";

/// @dev Detachable `bootstrap()` feature.
contract BootstrapFeature is
    IBootstrapFeature
{
    // immutable -> persist across delegatecalls
    /// @dev aka ZeroEx.
    address immutable private _deployer;
    /// @dev The implementation address of this contract.
    address immutable private _implementation;
    /// @dev aka InitialMigration.
    address immutable private _bootstrapCaller;

    using LibRichErrors for bytes;

    constructor(address bootstrapCaller) {
        _deployer = msg.sender;
        _implementation = address(this);
        _bootstrapCaller = bootstrapCaller;
    }

    modifier onlyBootstrapCaller() {
        if (msg.sender != _bootstrapCaller) {
            LibProxyRichErrors.InvalidBootstrapCallerError(msg.sender, _bootstrapCaller).rrevert();
        }
        _;
    }

    modifier onlyDeployer() {
        if (msg.sender != _deployer) {
            LibProxyRichErrors.InvalidDieCallerError(msg.sender, _deployer).rrevert();
        }
        _;
    }

    function bootstrap(address target, bytes calldata callData) external override onlyBootstrapCaller {
        LibProxyStorage.getStorage().impls[this.bootstrap.selector] = address(0);
        BootstrapFeature(_implementation).die();
        LibBootstrap.delegatecallBootstrapFunction(target, callData);
    }

    function die() external onlyDeployer {
        assert(address(this) == _implementation);
        selfdestruct(payable(msg.sender));
    }
}

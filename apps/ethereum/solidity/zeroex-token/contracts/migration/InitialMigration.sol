// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

import "../ZeroEx.sol";
import "../features/interfaces/IBootstrapFeature.sol";
import "../features/SimpleFunctionRegistryFeature.sol";
import "../features/OwnableFeature.sol";
import "../features/AccessControlFeature.sol";
import "../features/ERC20AccessControlFeature.sol";
import "./LibBootstrap.sol";

contract InitialMigration {
    struct BootstrapFeatures {
        SimpleFunctionRegistryFeature registry;
        OwnableFeature ownable;
        AccessControlFeature accessControl;
        ERC20AccessControlFeature erc20AccessControl;
    }

    address public immutable initializeCaller;
    address private immutable _implementation;

    constructor(address initializeCaller_) {
        initializeCaller = initializeCaller_;
        _implementation = address(this);
    }

    modifier onlyInitializeCaller() {
        require(msg.sender == initializeCaller, "InitialMigration/ONLY_INITIALIZE_CALLER");
        _;
    }

    modifier onlyImplementation() {
        require(msg.sender == _implementation, "InitialMigration/ONLY_IMPLEMENTATION");
        _;
    }

    function initializeZeroEx(
        address payable owner,
        string memory name, 
        string memory symbol,
        uint8 decimals,
        uint256 initialSupply,
        ZeroEx zeroEx,
        BootstrapFeatures memory features
    )
        public
        virtual
        onlyInitializeCaller
        returns (ZeroEx _zeroEx)
    {
        IBootstrapFeature(address(zeroEx)).bootstrap(
            address(this),
            abi.encodeWithSelector(this.bootstrap.selector, owner, name, symbol, decimals, initialSupply, features)
        );
        this.die(owner);
        return zeroEx;
    }

    /// @dev ZeroEx will delegatecall into this function.
    function bootstrap(
        address owner,
        string memory name, 
        string memory symbol,
        uint8 decimals,
        uint256 initialSupply,
        BootstrapFeatures memory features
    )
        public
        virtual
        returns (bytes4 success)
    {
        // Order matters.
        LibBootstrap.delegatecallBootstrapFunction(
            address(features.registry),
            abi.encodeWithSelector(
                SimpleFunctionRegistryFeature.bootstrap.selector
            )
        );
        LibBootstrap.delegatecallBootstrapFunction(
            address(features.ownable),
            abi.encodeWithSelector(
                OwnableFeature.bootstrap.selector
            )
        );
        LibBootstrap.delegatecallBootstrapFunction(
            address(features.accessControl),
            abi.encodeWithSelector(
                AccessControlFeature.bootstrap.selector,
                owner
            )
        );
        LibBootstrap.delegatecallBootstrapFunction(
            address(features.erc20AccessControl),
            abi.encodeWithSelector(
                ERC20AccessControlFeature.bootstrap.selector,
                owner, name, symbol, decimals, initialSupply
            )
        );

        SimpleFunctionRegistryFeature(address(this)).rollback(
            SimpleFunctionRegistryFeature._extendSelf.selector,
            address(0)
        );
        OwnableFeature(address(this)).transferOwnership(owner);

        success = LibBootstrap.BOOTSTRAP_SUCCESS;
    }

    function die(address payable ethRecipient) public virtual onlyImplementation {
        selfdestruct(ethRecipient);
    }
}

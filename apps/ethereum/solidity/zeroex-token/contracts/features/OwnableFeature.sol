// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

import "../util/errors/LibRichErrors.sol";
import "../fixins/FixinCommon.sol";
import "../fixins/FixinOwnable.sol";
import "../errors/LibOwnableRichErrors.sol";
import "../storage/LibOwnableStorage.sol";
import "../migration/LibBootstrap.sol";
import "../migration/LibMigrate.sol";
import "./interfaces/IFeature.sol";
import "./interfaces/IOwnableFeature.sol";
import "./interfaces/ISimpleFunctionRegistryFeature.sol";

contract OwnableFeature is
    IFeature,
    IOwnableFeature,
    FixinCommon,
    FixinOwnable
{
    string public constant override FEATURE_NAME = "Ownable";
    //uint256 public immutable override FEATURE_VERSION = _encodeVersion(1, 0, 0);

    using LibRichErrors for bytes;

    modifier noNullAddress(address target) {
        if (target == address(0)) {
            LibOwnableRichErrors.TransferOwnerToZeroError().rrevert();
        }
        _;
    }

    function bootstrap() external returns (bytes4 success) {
        ISimpleFunctionRegistryFeature registry = ISimpleFunctionRegistryFeature(address(this));

        // allow bootstrappers to call `extend()`.
        LibOwnableStorage.getStorage().owner = address(this);

        registry._extendSelf(this.transferOwnership.selector, _implementation);
        registry._extendSelf(this.owner.selector, _implementation);
        registry._extendSelf(this.migrate.selector, _implementation);
        registry._extendSelf(this.migration.selector, _implementation);
        registry._extendSelf(this.setMigration.selector, _implementation);
        
        return LibBootstrap.BOOTSTRAP_SUCCESS;
    }

    function transferOwnership(address newOwner)
        external
        override
        onlyOwner
		noNullAddress(newOwner)
    {
        LibOwnableStorage.Storage storage proxyStor = LibOwnableStorage.getStorage();

        proxyStor.owner = newOwner;
		proxyStor.migration = newOwner;
		emit OwnershipTransferred(msg.sender, newOwner);
    }

    function migrate(address target, bytes calldata data, address newOwner)
        external
        override
        onlyMigration
		noNullAddress(newOwner)
    {
        LibOwnableStorage.Storage storage stor = LibOwnableStorage.getStorage();
        
        stor.owner = address(this);
        LibMigrate.delegatecallMigrateFunction(target, data);
        stor.owner = newOwner;

        emit Migrated(msg.sender, target, newOwner);
    }

    function owner() external override view returns (address owner_) {
        return LibOwnableStorage.getStorage().owner;
    }

    function migration() external override view returns (address) {
        return LibOwnableStorage.getStorage().migration;
    }

    function setMigration(address migration_) external override onlyOwner {
        LibOwnableStorage.getStorage().migration = migration_;
    }
}

// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

//import "../features/TestFeature.sol";
import "../features/NoAccessControlFeature.sol";
import "../features/interfaces/IOwnableFeature.sol";
import "../features/OwnableFeature.sol";
import "./LibMigrate.sol";
import "./LibBootstrap.sol";
import "../ZeroEx.sol";
import "../errors/LibOwnableRichErrors.sol";
import "../util/errors/LibRichErrors.sol";

contract Migration {
    using LibRichErrors for bytes;

	struct MigrationFeatures {
        NoAccessControlFeature accessControl;
		//TestFeature test;
	}

	address public immutable _migrateCaller;
    address private immutable _implementation;

	constructor(address migrateCaller) {
        _migrateCaller = migrateCaller;
        _implementation = address(this);
    }

    modifier onlyMigrateCaller() {
        require(msg.sender == _migrateCaller, "Migration/ONLY_MIGRATE_CALLER");
        _;
    }

    modifier onlyImplementation() {
        require(msg.sender == _implementation, "Migration/ONLY_IMPLEMENTATION");
        _;
    }

	function migrateZeroEx(
        address payable newOwner,
        ZeroEx zeroEx,
        MigrationFeatures memory features
    )
        public
        virtual
        onlyMigrateCaller
    {
        IOwnableFeature(address(zeroEx)).migrate(
            address(this),
            abi.encodeWithSelector(
				this.migrate.selector, 
				newOwner, features
			),
			newOwner
        );

        this.die(newOwner);
    }

	function migrate(
        address newOwner,
        MigrationFeatures memory features
    )
        public
        virtual
        returns (bytes4 success)
	{
        LibMigrate.delegatecallMigrateFunction(
            address(features.accessControl),
            abi.encodeWithSelector(
                NoAccessControlFeature.bootstrap.selector,
                newOwner
            )
        );
        /*
		LibMigrate.delegatecallMigrateFunction(
            address(features.test),
            abi.encodeWithSelector(
                TestFeature.migrate.selector
            )
        );
        */

		success = LibMigrate.MIGRATE_SUCCESS;
	}

	function die(address payable ethRecipient) public virtual onlyImplementation {
        selfdestruct(ethRecipient);
    }
}
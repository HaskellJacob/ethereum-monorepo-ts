// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

import "../util/errors/LibRichErrors.sol";
import "../errors/LibOwnableRichErrors.sol";
import "../features/interfaces/IOwnableFeature.sol";
import "@openzeppelin/utils/Context.sol";

abstract contract FixinOwnable is Context {
	using LibRichErrors for bytes;

    modifier onlyOwner() virtual {
        {
            address owner = IOwnableFeature(address(this)).owner();
            if (msg.sender != owner) {
                LibOwnableRichErrors.OnlyOwnerError(
                    msg.sender,
                    owner
                ).rrevert();
            }
        }
        _;
    }

    modifier onlyMigration() virtual {
        {
            address migration = IOwnableFeature(address(this)).migration();
            if (msg.sender != migration) {
                LibOwnableRichErrors.OnlyMigrationError(
                    msg.sender,
                    migration
                ).rrevert();
            }
        }
        _;
    }
}
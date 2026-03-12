// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;
pragma experimental ABIEncoderV2;

import "./interfaces/IFeature.sol";
import "./interfaces/ITestFeature.sol";
import "../migration/LibBootstrap.sol";
import "../migration/LibMigrate.sol";
import "./interfaces/ISimpleFunctionRegistryFeature.sol";
import "../fixins/FixinCommon.sol";
import "../fixins/FixinOwnable.sol";
import "../storage/LibTestStorage.sol";

contract TestFeature is
    IFeature,
	ITestFeature,
    FixinCommon,
    FixinOwnable
{
    string public constant override FEATURE_NAME = "Test";
    //uint256 public immutable override FEATURE_VERSION = _encodeVersion(1, 0, 0);

	function bootstrap()
        external
        returns (bytes4 success)
    {
        ISimpleFunctionRegistryFeature registry = ISimpleFunctionRegistryFeature(address(this));

        registry._extendSelf(this.echo.selector, _implementation);
        registry._extendSelf(this.keccak256Bytes4.selector, _implementation);
        registry._extendSelf(this.repeatString.selector, _implementation);
        registry._extendSelf(this.testMessage.selector, _implementation);
        registry._extendSelf(this.setTestMessage.selector, _implementation);

        return LibBootstrap.BOOTSTRAP_SUCCESS;
    }
    /*
    function migrate()
        external
        returns (bytes4 success)
    {
        _registerFeatureFunction(this.echo.selector);
        _registerFeatureFunction(this.keccak256Bytes4.selector);
        _registerFeatureFunction(this.repeatString.selector);
        _registerFeatureFunction(this.testMessage.selector);
        _registerFeatureFunction(this.setTestMessage.selector);

        return LibMigrate.MIGRATE_SUCCESS;
    }
    */
    function echo() external override pure returns (string memory) {
		return "Hello World";
	}

    function repeatString(string memory data) external override pure returns (string memory) {
		return data;
	}

	function keccak256Bytes4(string memory data) external override pure returns (bytes4) {
		return bytes4(keccak256(abi.encodePacked(data)));
	}

    function testMessage() external override view returns (string memory _msg) {
        _msg = LibTestStorage.getStorage().testMsg;
    }

    function setTestMessage(string memory _msg) external override {
        LibTestStorage.getStorage().testMsg = _msg;
    }
}
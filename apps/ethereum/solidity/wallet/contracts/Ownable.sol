// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

import "./Context.sol";

abstract contract Ownable is Context {
    address public owner;

    event OwnershipTransferred(address indexed prevOwner_, address indexed owner_);

    modifier onlyOwner() {
        require(owner == _msgSender(), "OnlyOwner");
        _;
    }

    function transferOwnership(address newOwner_) public virtual onlyOwner {
        owner = newOwner_;
        emit OwnershipTransferred(owner, newOwner_);
    }
}
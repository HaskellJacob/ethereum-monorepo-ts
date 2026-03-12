// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

import "./IController.sol";
import "./DepositKey.sol";

contract Controller is IController {
    struct DepositKeyData {
        uint index;
        bool exist;
    }
    address public override wallet;
    address public override token;
    address public owner;
    mapping(uint => address) internal _depositKeysByIndex;
    mapping(address => DepositKeyData) internal _datasByDepositKey;

    //mapping(uint => uint) internal _balancesByIndex;
    constructor(address _wallet, address _token) {
        wallet = payable(_wallet);
        token = _token;
        owner = msg.sender;
    }

    modifier onlyDepositKey() {
        require(_datasByDepositKey[msg.sender].exist, "OnlyDepositKey");
        _;
    }
    modifier onlyOwner() {
        require(msg.sender == owner, "OnlyOwner");
        _;
    }

    function onDeposit(uint amount) external override onlyDepositKey {
        uint index = _datasByDepositKey[msg.sender].index;
        //_balancesByIndex[index] += amount;
        emit Deposit(msg.sender, index, amount);
    }

    receive() external payable {}

    function createDepositKey(uint index) public override {
        require(_depositKeysByIndex[index] == address(0), "DepositKeyExists");
        _createDepositKey(index);
    }

    function updateDepositKey(uint index) public onlyOwner {
        _createDepositKey(index);
    }

    function _createDepositKey(uint index) internal {
        DepositKey depositKey_ = new DepositKey(address(this));
        _depositKeysByIndex[index] = address(depositKey_);
        _datasByDepositKey[address(depositKey_)] = DepositKeyData({
            index: index,
            exist: true
        });
        emit CreateDepositKey(address(depositKey_), index);
    }

    function getDepositKey(uint index) public override view returns (address depositKey) {
      depositKey = _depositKeysByIndex[index];
    }

    /*function balanceOf(uint index) public override view returns (uint balance) {
      balance = _balancesByIndex[index];
    }*/
    function setOwner(address _owner) public onlyOwner {
        owner = _owner;
    }

    function updateToken(address _token) public onlyOwner {
        token = _token;
    }
}

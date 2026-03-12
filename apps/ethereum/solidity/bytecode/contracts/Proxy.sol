// SPDX-License-Identifier: MIT
pragma solidity ^0.8.4;

import "./Bytecode.sol";

contract Proxy {
  event Deploy(address _sender, address _contract);

  function deploy(bytes memory _code) external payable returns (address pointer) {
    bytes memory code = Bytecode.creationCodeFor(_code);
    assembly { 
      pointer := create(0, add(code, 32), mload(code)) 
    }
    emit Deploy(address(this), pointer);
  }

  function deploy_(bytes memory _data) external payable returns (address pointer) {
    /*
      0x00    0x63         0x63XXXXXX  PUSH4 _data.length  size
      0x01    0x80         0x80        DUP1                size size
      0x02    0x60         0x600e      PUSH1 14            14 size size
      0x03    0x60         0x6000      PUSH1 00            0 14 size size
      0x04    0x39         0x39        CODECOPY            size
      0x05    0x60         0x6000      PUSH1 00            0 size
      0x06    0xf3         0xf3        RETURN
      <CODE>
    */
    bytes memory code = abi.encodePacked(
        hex"63",
        uint32(_data.length),
        hex"80_60_0E_60_00_39_60_00_F3",
        _data
    );

    assembly { 
        pointer := create(0, add(code, 32), mload(code)) 
    }
    emit Deploy(address(this), pointer);
  }

  function staticcall(address _contract, bytes memory functionSignature) external view returns (bytes memory) {
    (bool success, bytes memory returnData) = address(_contract).staticcall(functionSignature);
    require(success, "FunctionNotCalled");
    return returnData;
  }
  
  function call(address _contract, bytes memory functionSignature) external returns (bytes memory) {
    (bool success, bytes memory returnData) = address(_contract).call(functionSignature);
    require(success, "FunctionNotCalled");
    return returnData;
  }

  function addressFrom(address _origin, uint _nonce) public pure returns (address) {
    if(_nonce == 0x00)     return address(bytes20(keccak256(abi.encodePacked(hex'd6', hex'94', _origin, hex'80'))));
    if(_nonce <= 0x7f)     return address(bytes20(keccak256(abi.encodePacked(hex'd6', hex'94', _origin, _nonce))));
    if(_nonce <= 0xff)     return address(bytes20(keccak256(abi.encodePacked(hex'd7', hex'94', _origin, hex'81', uint8(_nonce)))));
    if(_nonce <= 0xffff)   return address(bytes20(keccak256(abi.encodePacked(hex'd8', hex'94', _origin, hex'82', uint16(_nonce)))));
    if(_nonce <= 0xffffff) return address(bytes20(keccak256(abi.encodePacked(hex'd9', hex'94', _origin, hex'83', uint24(_nonce)))));
    return address(bytes20(keccak256(abi.encodePacked(hex'da', hex'94', _origin, hex'84', uint32(_nonce))))); // more than 2^32 nonces not realistic
  }
}
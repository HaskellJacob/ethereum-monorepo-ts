// SPDX-License-Identifier: MIT

pragma solidity ^0.8.0;

import "@openzeppelin/token/ERC721/presets/ERC721PresetMinterPauserAutoId.sol";

/**
 * @title Roles
 * @dev Library for managing addresses assigned to a Role.
 */
library Roles {
    struct Role {
        mapping (address => bool) bearer;
    }

    /**
     * @dev Give an account access to this role.
     */
    function add(Role storage role, address account) internal {
        require(!has(role, account), "Roles: account already has role");
        role.bearer[account] = true;
    }

    /**
     * @dev Remove an account's access to this role.
     */
    function remove(Role storage role, address account) internal {
        require(has(role, account), "Roles: account does not have role");
        role.bearer[account] = false;
    }

    /**
     * @dev Check if an account has this role.
     * @return bool
     */
    function has(Role storage role, address account) internal view returns (bool) {
        require(account != address(0), "Roles: account is the zero address");
        return role.bearer[account];
    }
}

contract SignerRole is Context {
    using Roles for Roles.Role;

    event SignerAdded(address indexed account);
    event SignerRemoved(address indexed account);

    Roles.Role private _signers;

    constructor () {
        _addSigner(_msgSender());
    }

    modifier onlySigner() {
        require(isSigner(_msgSender()), "SignerRole: caller does not have the Signer role");
        _;
    }

    modifier onlySigner_(address target) {
        require(isSigner(target), "SignerRole: target does not have the Signer role");
        _;
    }

    function isSigner(address account) public view returns (bool) {
        return _signers.has(account);
    }

    function addSigner(address account) public onlySigner {
        _addSigner(account);
    }

    function renounceSigner() public {
        _removeSigner(_msgSender());
    }

    function _addSigner(address account) internal {
        _signers.add(account);
        emit SignerAdded(account);
    }

    function _removeSigner(address account) internal {
        _signers.remove(account);
        emit SignerRemoved(account);
    }
}

contract SimpleERC721 is
  ERC721PresetMinterPauserAutoId,
  SignerRole
{
  // Mapping from token ID to uri
  mapping(uint256 => string) private _uris;

  constructor(
    string memory name,
    string memory symbol,
    string memory baseTokenURI
  ) ERC721PresetMinterPauserAutoId(name, symbol, baseTokenURI) {
  }

  function strictMint(address to, uint256 tokenId, uint256 supply, uint8 v, bytes32 r, bytes32 s, string memory uri) 
  public
  onlySigner_(ecrecover(keccak256(abi.encodePacked(this, to, tokenId, supply)), v, r, s)) 
  {
    _uris[tokenId] = uri;
    _mint(to, tokenId);
  }

  function mint(address to) public virtual override {
    require(false, "this is disabled");
  }

  function tokenURI(uint256 tokenId) public view virtual override returns (string memory) {
    require(_exists(tokenId), "ERC721Metadata: URI query for nonexistent token");

    string memory baseURI = _baseURI();
    return bytes(baseURI).length > 0 ? string(abi.encodePacked(baseURI, _uris[tokenId])) : "";
  }
}
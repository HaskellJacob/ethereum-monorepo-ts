pragma solidity ^0.8.0;

contract SignatureUtil_ {
    string public constant ERC712_VERSION = "1";
    string public constant name = "OpenSea Collections";

    bytes32 public constant EIP712_DOMAIN_TYPEHASH =
        keccak256(
            bytes(
                "EIP712Domain(string name,string version,address verifyingContract,bytes32 salt)"
            )
        );

    bytes32 public constant META_TRANSACTION_TYPEHASH =
        keccak256(
            bytes(
                "MetaTransaction(uint256 nonce,address from,bytes functionSignature)"
            )
        );

	/*
     * Meta transaction structure.
     * No point of including value field here as if user is doing value transfer then he has the funds to pay for gas
     * He should call the desired function directly in that case.
     */
    struct MetaTransaction {
        uint256 nonce;
        address from;
        bytes functionSignature;
    }

	function abiEncodeDomainSeperator() public view returns (bytes memory) {
        return
			abi.encode(
				EIP712_DOMAIN_TYPEHASH,
				keccak256(bytes(name)),
				keccak256(bytes(ERC712_VERSION)),
				address(this),
				bytes32(getChainId())
			);
    }

	function domainSeperator() public view returns (bytes32 _domainSeperator) {
        _domainSeperator = keccak256(
            abi.encode(
                EIP712_DOMAIN_TYPEHASH,
                keccak256(bytes(name)),
                keccak256(bytes(ERC712_VERSION)),
                address(this),
                bytes32(getChainId())
            )
        );
    }

	function abiEncodeTypedMessage(bytes32 messageHash)
        public
        view
        returns (bytes memory)
    {
        return abi.encodePacked("\x19\x01", domainSeperator(), messageHash);
    }

	/**
     * Accept message hash and returns hash message in EIP712 compatible form
     * So that it can be used to recover signer from signature signed using EIP712 formatted data
     * https://eips.ethereum.org/EIPS/eip-712
     * "\\x19" makes the encoding deterministic
     * "\\x01" is the version byte to make it compatible to EIP-191
     */
    function toTypedMessageHash(bytes32 messageHash)
        public
        view
        returns (bytes32)
    {
        return
            keccak256(
                abi.encodePacked("\x19\x01", domainSeperator(), messageHash)
            );
    }

	function getChainId() public view returns (uint256) {
        uint256 id;
        assembly {
            id := chainid()
        }
        return id;
    }

	function abiEncodeMetaTransaction(MetaTransaction memory metaTx)
        public
        pure
        returns (bytes memory)
    {
        return
			abi.encode(
				META_TRANSACTION_TYPEHASH,
				metaTx.nonce,
				metaTx.from,
				keccak256(metaTx.functionSignature)
			);
    }

	function hashMetaTransaction(MetaTransaction memory metaTx)
        public
        pure
        returns (bytes32)
    {
        return
            keccak256(
                abi.encode(
                    META_TRANSACTION_TYPEHASH,
                    metaTx.nonce,
                    metaTx.from,
                    keccak256(metaTx.functionSignature)
                )
            );
    }

	function typedMessageHash(MetaTransaction memory metaTx)
        public
		view
        returns (bytes32)
    {
        return toTypedMessageHash(hashMetaTransaction(metaTx));
    }

	function recoverSigner(
        MetaTransaction memory metaTx,
        bytes32 sigR,
        bytes32 sigS,
        uint8 sigV
    ) public view returns (address) {
        return ecrecover(
			toTypedMessageHash(hashMetaTransaction(metaTx)),
			sigV,
			sigR,
			sigS
		);
    }
}   
// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.0;

import "./Context.sol";

contract MetaTransactionExecutable is Context {
	struct MetaTransaction {
        uint256 nonce;
        address sender;
        bytes functionSignature;
    }

	event MetaTransactionExecuted(
        address payable relayer,
        bytes functionSignature
    );

	address public operator;
	mapping(address => uint256) internal noncesBySender;
	bytes32 public domainSeparator;

	constructor(address operator_) {
		operator = operator_;
		domainSeparator = getDomainSeparator();
	}

	modifier onlyOperator() {
        address sender = _msgSender();
		require(sender == address(this) || sender == operator, "OnlyOperator");
		_;
	}

    modifier onlySignedByOperator(
        bytes memory functionSignature,
		uint8 v,
        bytes32 r,
        bytes32 s
    ) {
        address sender = _msgSender();
		MetaTransaction memory metaTx =
            MetaTransaction({
                nonce: noncesBySender[sender],
                sender: sender,
                functionSignature: functionSignature
            });
        require(operator == recoverSigner(metaTx, v, r, s), "OnlySignedByOperator");
		_;
	}

	bytes32 public constant DOMAIN_TYPEHASH =
        keccak256(bytes(
			"Domain(address verifyingContract,bytes32 chainId)"
		));

	bytes32 public constant META_TRANSACTION_TYPEHASH =
        keccak256(bytes(
			"MetaTransaction(uint256 nonce,address sender,bytes functionSignature)"
		));

	function executeMetaTransaction(
        bytes memory functionSignature,
		uint8 v,
        bytes32 r,
        bytes32 s
    ) public payable onlySignedByOperator(functionSignature, v, r, s) returns (bytes memory) {
        address sender = _msgSender();
        noncesBySender[sender] += 1;
        emit MetaTransactionExecuted(payable(sender), functionSignature);

        (bool success, bytes memory returnData) =
            address(this).call(functionSignature);
        require(success, "FunctionNotCalled");

        return returnData;
	}

	function hashMetaTransaction(MetaTransaction memory metaTx)
        public
        pure
        returns (bytes32)
    {
        return
            keccak256(abi.encode(
				META_TRANSACTION_TYPEHASH,
				metaTx.nonce,
				metaTx.sender,
				keccak256(metaTx.functionSignature)
			));
    }

	function hashWithDomainSeparator(bytes32 messageHash)
        public
        view
        returns (bytes32)
    {
        return keccak256(abi.encodePacked("\x19\x01", domainSeparator, messageHash));
    }

	function getDomainSeparator() internal view returns (bytes32) {
        return
			keccak256(abi.encode(
				DOMAIN_TYPEHASH,
				address(this),
				bytes32(getChainId())
			));
    }

	function getChainId() public view returns (uint256) {
        uint256 id;
        assembly {
            id := chainid()
        }
        return id;
    }

	function getNonce() public view returns (uint256 nonce) {
        nonce = noncesBySender[_msgSender()];
    }

	function recoverSigner(MetaTransaction memory metaTx, uint8 v, bytes32 r, bytes32 s) public view returns (address signer) {
        signer = ecrecover(hashWithDomainSeparator(hashMetaTransaction(metaTx)), v, r, s);
    }

    function testExecuteMetaTransaction() public onlyOperator {}
}
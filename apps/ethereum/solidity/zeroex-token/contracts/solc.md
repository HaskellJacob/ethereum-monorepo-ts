ZeroEx.sol
ZeroEx_.sol
IZeroEx.sol
migration/InitialMigration.sol
migration/Migration.sol

(1) abi
solc --allow-paths "D:\rootfs\git\g\solidity-delegateproxy-101\contracts" ^
@openzeppelin/utils="D:\rootfs\git\g\solidity-delegateproxy-101\contracts\openzeppelin\contracts\utils" ^
@openzeppelin/token="D:\rootfs\git\g\solidity-delegateproxy-101\contracts\openzeppelin\contracts\token" ^
@openzeppelin/access="D:\rootfs\git\g\solidity-delegateproxy-101\contracts\openzeppelin\contracts\access" ^
@openzeppelin/utils="D:\rootfs\git\g\solidity-delegateproxy-101\contracts\openzeppelin\contracts\utils" ^
@openzeppelin/security="D:\rootfs\git\g\solidity-delegateproxy-101\contracts\openzeppelin\contracts\security" ^
--abi -o abi ^
--overwrite ^
ZeroEx.sol

(2) bin
solc --allow-paths "D:\rootfs\git\g\solidity-delegateproxy-101\contracts" ^
@openzeppelin/utils="D:\rootfs\git\g\solidity-delegateproxy-101\contracts\openzeppelin\contracts\utils" ^
@openzeppelin/token="D:\rootfs\git\g\solidity-delegateproxy-101\contracts\openzeppelin\contracts\token" ^
@openzeppelin/access="D:\rootfs\git\g\solidity-delegateproxy-101\contracts\openzeppelin\contracts\access" ^
@openzeppelin/utils="D:\rootfs\git\g\solidity-delegateproxy-101\contracts\openzeppelin\contracts\utils" ^
@openzeppelin/security="D:\rootfs\git\g\solidity-delegateproxy-101\contracts\openzeppelin\contracts\security" ^
--bin -o bin ^
--overwrite ^
ZeroEx.sol
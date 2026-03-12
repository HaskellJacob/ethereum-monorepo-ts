pragma solidity ^0.8.0;

import "./ERC20.sol";
import "./Address.sol";
import "./SafeMath.sol";
import "./Ownable.sol";

contract GreenXPlatformToken is ERC20, Ownable {
    using SafeMath for uint;
    using Address for address;

    mapping(address => bool) public allowedContracts;
    mapping(address => Manager) public managers;
    mapping(address => bool) internal frozen;

    uint256 private _maxSupply;
    uint256 private _minSupply;
    address public treasury;
    bool public paused = false;

    struct Manager {
        bool active;
        Limits burn;
        Limits mint;
    }

    struct Limits {
        uint256 max;
        uint256 actual;
    }

    event Received(address indexed sender, uint256 a);
    event AddressFrozen(address indexed addr);
    event AddressUnfrozen(address indexed addr);
    event Pause();
    event Unpause();

    modifier onlyAllowedContracts() {
        bool isContract = address(msg.sender).isContract();
        require(
            (isContract && allowedContracts[msg.sender]) || !isContract,
            "The address should be allowed"
        );
        _;
    }

    modifier onlyManager() {
        require(managers[msg.sender].active, "The address is not a manager");
        _;
    }

    constructor (string memory name, string memory symbol, uint256 maxSupply, uint256 minSupply) ERC20(name, symbol) public {
        _maxSupply = maxSupply;
        _minSupply = minSupply;
    }

    function addManager(uint256 maxBurn, uint256 maxMint, address manager) public onlyOwner returns(bool) {
        require(!managers[manager].active, "The manager already exists");
        managers[manager].active = true;
        managers[manager].mint.max = maxMint;
        managers[manager].burn.max = maxBurn;
        return true;
    }

    function removeManager(address manager) public onlyOwner returns(bool) {
        require(managers[manager].active, "The manager not exists");
        managers[manager].active = false;
        managers[manager].mint.max = 0;
        managers[manager].burn.max = 0;
        return true;
    }

    function addAllowedContract(address _contract) external onlyOwner returns (bool) {
        require(_contract.isContract(), "The address is not a deployed contract");
        allowedContracts[_contract] = true;
        return true;
    }

    function removeAllowedContract(address _contract) external onlyOwner returns (bool) {
        require(_contract.isContract(), "The address is not a deployed contract");
        allowedContracts[_contract] = false;
        return true;
    }

    function changeTreasury(address _treasury) public onlyOwner returns(bool) {
        treasury = _treasury;
        return true;
    }

    function transfer(address recipient, uint256 amount) override public onlyAllowedContracts whenNotPaused whenNotFrozen_2(msg.sender, recipient) returns (bool) {
        return super.transfer(recipient, amount);
    }

    function transferFrom(address sender, address recipient, uint256 amount) override public onlyAllowedContracts whenNotPaused whenNotFrozen_3(msg.sender, recipient, sender) returns (bool) {
        return super.transferFrom(sender, recipient, amount);
    }

    function approve(address spender, uint256 amount) override public whenNotPaused returns (bool) {
        return super.approve(spender, amount);
    }

    function mint(uint256 amount) onlyManager public returns(bool) {
        require(managers[msg.sender].mint.max >= managers[msg.sender].mint.actual.add(amount), "The mint limit is exceeded");
        uint256 supply = totalSupply();
        require(_maxSupply >= supply.add(amount), "The supply exceeded the maximum capacity");
        managers[msg.sender].mint.actual = managers[msg.sender].mint.actual.add(amount);
        _mint(treasury, amount);
        return true;
    }

    function burn(uint256 amount) onlyManager public returns(bool) {
        require(managers[msg.sender].burn.max >= managers[msg.sender].burn.actual.add(amount), "The burn limit is exceeded");
        uint256 supply = totalSupply();
        require(_minSupply >= supply.sub(amount), "The supply dropped below the minimum capacity");
        managers[msg.sender].burn.actual = managers[msg.sender].burn.actual.add(amount);
        _burn(treasury, amount);
        return true;
    }

    function receiveStuckTokens(address token) public onlyOwner returns(bool) {
        IERC20 coin = IERC20(token);
        require(coin.balanceOf(address(this)) > 0, "This contract has zero balance");
        require(coin.transfer(treasury, coin.balanceOf(address(this))), "The transfer failed");
        return true;
    }

    function claim() public onlyOwner {
        address payable recipient = payable(treasury);
        (bool sent,) = recipient.call{value: address(this).balance}("");
        require(sent, "This contract failed to send");
    }

    function _whenNotFrozen(address[] memory targets) internal {
        address frozenTarget = address(0);
        for (uint256 i = 0; i < targets.length; i++) {
            address target = targets[i];
            if (frozen[target]) {
                frozenTarget = target;
                break;
            }
        }
        require(frozenTarget == address(0), string(abi.encodePacked("The address is frozen for ", frozenTarget)));
    }
    
    modifier whenNotFrozen_2(address target0, address target1) {
        address[] memory targets = new address[](2);
        targets[0] = target0;
        targets[1] = target1;
        _whenNotFrozen(targets);
        _;
    }
    
    modifier whenNotFrozen_3(address target0, address target1, address target2) {
        address[] memory targets = new address[](3);
        targets[0] = target0;
        targets[1] = target1;
        targets[2] = target2;
        _whenNotFrozen(targets);
        _;
    }

    function freeze(address target) public onlyManager {
        require(!frozen[target], "The address has already been frozen");
        frozen[target] = true;
        emit AddressFrozen(target);
    }

    function unfreeze(address target) public onlyManager {
        require(frozen[target], "The address has already been unfrozen");
        frozen[target] = false;
        emit AddressUnfrozen(target);
    }

    function isFrozen(address target) public view returns (bool) {
        return frozen[target];
    }

    modifier whenNotPaused() {
        require(!paused, "The contract is paused");
        _;
    }

    function pause() public onlyOwner {
        require(!paused, "The contract has already been paused");
        paused = true;
        emit Pause();
    }

    function unpause() public onlyOwner {
        require(paused, "The contract has already been unpaused");
        paused = false;
        emit Unpause();
    }
    
    receive() external payable {
        emit Received(msg.sender, msg.value);
    }
}

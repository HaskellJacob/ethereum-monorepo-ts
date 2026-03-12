CCT
    ERC20Proxy 0x8469e5158fb3c043cf88ce769c94e4b9fc8d79b5 0x3c23dBF412D58F5Af2323bAE71283AD0932223F6 v0.4.24+commit.e67f0147
    ERC20Impl 0xfD2DD09A3d876C767d8F16894BD96b94B22a8Edb 0xfabB52B2E80C7BB0E17eA2cc0F16EeF626f53cC7 v0.4.24+commit.e67f0147
    ERC20Store 0xe2ecE29F3F63a1ea13B7ee04d47E11a4B76f829D v0.4.24+commit.e67f0147
    Proxy 0x2Be753DD5f5400f5fFC896D6cAd195B5DB56f857 v0.4.24+commit.e67f0147

    AuthModule 0x864ABe3BaebDb1cB2aF5e1Aac4D004FD82A6C280 unverified

    StorageModule 0x8A3C03Dfcacc3677E838d4E3159f5fD411156E5f v0.4.24+commit.e67f0147
    TokenModule 0xaEf61989c209942Fb3e26d3b2fc23f81829C1c34 v0.4.24+commit.e67f0147
    ComplianceModule 0xcA0A0bEE4816E1bb38606316A490d5A1EEbDF6F7 v0.4.24+commit.e67f0147
    Dividend 0xeEfFac86aD3F3844a184086eE7929539517F0d43 v0.4.24+commit.e67f0147

    HongKongCompliance 0xb475f12d37e17FAD328eAe9208EDE8b0cD6bfAC5 v0.4.24+commit.e67f0147
    SingaporeCompliance 0x91c19A64EEcCC42547F810B38DED23248b83aC5A v0.4.24+commit.e67f0147
    CaymanIslandsCompliance 0x421b9718F061c59229426ad999366a8150376A54 v0.4.24+commit.e67f0147
    IsraelCompliance 0xB45a4f3686AC33cCDFdb394FbeB3c6ab82e32572 v0.4.24+commit.e67f0147
    DubaiCompliance 0x775611c1B714f0f41CCfF97204805Bd952D0e312 v0.4.24+commit.e67f0147
    SouthKoreaCompliance 0xCdbbFca03F6ed84D4B679e4BD9D6836Ef377f17D v0.4.24+commit.e67f0147

    HKDOracle 0xd63f267e8536D1896212dBbd8C041B49A9B5956C v0.4.24+commit.e67f0147
    SGDOracle 0x399213EFC0d4a63aCCe8FB36d877EFFdF6e600F9 v0.4.24+commit.e67f0147
Libraries
    LibMapAddressBool 0xAE76C72A142eDBCFa2C6047a8D492D0fFb1d2007 v0.4.24+commit.e67f0147
    StringUtils 0xa5447E2173dB8d2235DEb6e3032445fA82b37D78 v0.4.24+commit.e67f0147
    ItMapUintAddress 0x5364c7F1c79D0d5baCdA00b1792F6e7CA4579145 unverified

# ERC20Proxy
Arg [0] : _name (string): Cyber Credit Token
Arg [1] : _symbol (string): CCT
Arg [2] : _decimals (uint8): 0
Arg [3] : _tokenDetails (string): Cyber Credit Token
Arg [4] : _proxy (address): 0x2Be753DD5f5400f5fFC896D6cAd195B5DB56f857

# ERC20Impl
Arg [0] : _erc20Proxy (address): 0x8469e5158fB3c043Cf88cE769c94E4b9fc8d79B5
Arg [1] : _erc20Store (address): 0xe2ecE29F3F63a1ea13B7ee04d47E11a4B76f829D
Arg [2] : _proxy (address): 0x2Be753DD5f5400f5fFC896D6cAd195B5DB56f857

# ERC20Store
Arg [0] : _proxy (address): 0x2Be753DD5f5400f5fFC896D6cAd195B5DB56f857

updateProxy(address _erc20Proxy),0x3c23dBF412D58F5Af2323bAE71283AD0932223F6
updateProxy(address _erc20Proxy),0x8469e5158fB3c043Cf88cE769c94E4b9fc8d79B5

# Proxy
Arg [0] : authModule (address): 0x864ABe3BaebDb1cB2aF5e1Aac4D004FD82A6C280

updateModule(string _moduleName, address _module, bool _insideContract),"StorageModule",0x8A3C03Dfcacc3677E838d4E3159f5fD411156E5f,true
updateModule(string _moduleName, address _module, bool _insideContract),"TokenModule",0xaEf61989c209942Fb3e26d3b2fc23f81829C1c34,true
updateModule(string _moduleName, address _module, bool _insideContract),"ComplianceModule",0xcA0A0bEE4816E1bb38606316A490d5A1EEbDF6F7,true
addInsideContracts(address[] _contracts)
    0x3c23dBF412D58F5Af2323bAE71283AD0932223F6
    0xe2ecE29F3F63a1ea13B7ee04d47E11a4B76f829D
    0xfabB52B2E80C7BB0E17eA2cc0F16EeF626f53cC7
updateModule(string _moduleName, address _module, bool _insideContract),"Dividend",0xeEfFac86aD3F3844a184086eE7929539517F0d43,false
addInsideContracts(address[] _contracts)
    0x8469e5158fB3c043Cf88cE769c94E4b9fc8d79B5
    0xe2ecE29F3F63a1ea13B7ee04d47E11a4B76f829D
    0xfD2DD09A3d876C767d8F16894BD96b94B22a8Edb

# AuthModule
0x000000000000000000000000d4aa0affc89597a7b189a9b658249a97e1c74e580000000000000000000000001e39645d854f266825e32f37a7318126ad5845be0000000000000000000000009fd2a498572bf569f2ee3f5041a6d6d34cce95db
Arg [0] : _admin (address): 0xd4aa0affc89597a7b189a9b658249a97e1c74e58(Creator)
Arg [1] : _issuer (address): 0x1e39645d854F266825E32f37A7318126ad5845bE
Arg [2] : _exchange (address): 0x9fd2A498572bF569f2Ee3F5041a6d6D34cCe95DB

0x53555fe300000000000000000000000026d7f10a8d0c247afd566513e14563bcce903a55
transferExchange(address _addr),0x26d7f10a8d0c247afd566513e14563bcce903a55

# StorageModule
Arg [0] : _proxy (address): 0x2Be753DD5f5400f5fFC896D6cAd195B5DB56f857
Libraries: LibMapAddressBool, StringUtils

addAllowCountrys(string _country),"HK"
addAllowCountrys(string _country),"KY"
addAllowCountrys(string _country),"DUB"
addAllowCountrys(string _country),"IL"
addAllowCountrys(string _country),"SG"
addAllowCountrys(string _country),"KR"
setShareholderMaxAmount(uint256 _shareholderMaxAmount),100000000
addInvestorsToWhitelist(address[] _investors),0xd676bad1e5C51b2AB327173e6B138ab64241901B
addInvestorsToWhitelist(address[] _investors),0x9BD5B98007E4C1eaa585C3a012FCeB10135ce842
addInvestorsToWhitelist(address[] _investors),0xBC56B3662C25D9836E45656c1008771B2b919584
addInvestorsToWhitelist(address[] _investors),
	0x243ADe5E9c2e0CB96BB35e6a3388a76Ef2215Df0
    0xB71B55103C9d84eca65B76902A0df4857c9FD99c
    0xC8B29b9A9DDd2AfCa9aE961fB53bF65AAeA1E594
    0x96d99fA7104725E5628F1B3D61cA4f67A9Ad0a3F
    0xBecA3b09D96c5e08FF4f2947e7271B032737ad20
    0x57603348aff6Ed636759EE76e1b9B08C4007a04A
    0x9bdc6fB89F164bF69e38D4CD799f8a88df7e10c9
    0xd77a82720d98b158175a1E658dbCbE10eE748445
    0x35d6C674816F31bB5773DAe5076cE6eEc3de2e74
    0x2923475Ddd9e3d6A26c071C00cbDFBA7BEabaA17

# TokenModule
Arg [0] : _proxy (address): 0x2Be753DD5f5400f5fFC896D6cAd195B5DB56f857
Libraries: ItMapUintAddress

addToken(uint256 _tag, address _token),0,0x3c23dBF412D58F5Af2323bAE71283AD0932223F6
mint(uint256 _tokenTag, address[] _investors, uint256[] _balances, uint256[] _timestamps, bool _originals),
    0,0xd676bad1e5C51b2AB327173e6B138ab64241901B,9282000,0,true
updateToken(uint256 _tag, address _token),0,0x8469e5158fB3c043Cf88cE769c94E4b9fc8d79B5
mint(uint256 _tokenTag, address[] _investors, uint256[] _balances, uint256[] _timestamps, bool _originals)
    0,0xBC56B3662C25D9836E45656c1008771B2b919584,3000000,0,true

# ComplianceModule
Arg [0] : _proxy (address): 0x2Be753DD5f5400f5fFC896D6cAd195B5DB56f857

updateNationalCompliance(bytes32 _country, address _compliance),"HK",0xb475f12d37e17FAD328eAe9208EDE8b0cD6bfAC5
updateNationalCompliance(bytes32 _country, address _compliance),"SG",0x91c19A64EEcCC42547F810B38DED23248b83aC5A
updateNationalCompliance(bytes32 _country, address _compliance),"KY",0x421b9718F061c59229426ad999366a8150376A54
updateNationalCompliance(bytes32 _country, address _compliance),"IL",0xB45a4f3686AC33cCDFdb394FbeB3c6ab82e32572
updateNationalCompliance(bytes32 _country, address _compliance),"AE",0x775611c1B714f0f41CCfF97204805Bd952D0e312
updateNationalCompliance(bytes32 _country, address _compliance),"KR",0xCdbbFca03F6ed84D4B679e4BD9D6836Ef377f17D

# Dividend
Arg [0] : _proxy (address): 0x2Be753DD5f5400f5fFC896D6cAd195B5DB56f857

# HongKongCompliance
Arg [0] : _proxy (address): 0x2Be753DD5f5400f5fFC896D6cAd195B5DB56f857
Arg [1] : _Oracle (address): 0xd63f267e8536D1896212dBbd8C041B49A9B5956C

# SingaporeCompliance
Arg [0] : _proxy (address): 0x2Be753DD5f5400f5fFC896D6cAd195B5DB56f857
Arg [1] : _Oracle (address): 0x399213EFC0d4a63aCCe8FB36d877EFFdF6e600F9

# CaymanIslandsCompliance

# IsraelCompliance
Arg [0] : _proxy (address): 0x2Be753DD5f5400f5fFC896D6cAd195B5DB56f857

# DubaiCompliance
Arg [0] : _proxy (address): 0x2Be753DD5f5400f5fFC896D6cAd195B5DB56f857

# SouthKoreaCompliance
Arg [0] : _proxy (address): 0x2Be753DD5f5400f5fFC896D6cAd195B5DB56f857

# HKDOracle
schedulePriceUpdatesRolling(uint256 _startTime, uint256 _interval, uint256 _iters),1582631896,10,1

# SGDOracle
schedulePriceUpdatesRolling(uint256 _startTime, uint256 _interval, uint256 _iters),1582632119,10,1
import * as express from 'express'
import * as ethers from 'ethers'
import {T, TG, $} from '@jacob-haskell-curry/core'
import {promisify} from '@jacob-haskell-curry/ethereum/util/common'
import {RpcApex, apex} from '@jacob-haskell-curry/ethereum/app/Store/RpcApex'
import {WebSocketPlus} from '@jacob-haskell-curry/ethereum/WebSocket/WebSocketPlus'
import BN from 'bignumber.js'
import {sha256} from 'emn178/sha256'

let infosByProductId: Record<[ProductId: T.Int][0], {
  InitialPurchaseAmount: T.Number;
  MinAmount: T.Number;
  Price: T.Number;
}> = {
  45: {
    InitialPurchaseAmount: 5000,
    MinAmount: 5000,
    Price: 0.06,
  },
  47: {
    InitialPurchaseAmount: 5000,
    MinAmount: 1,
    Price: 0.2,
  }
};

let getAccountHandle_RemainingPurchaseAmount: (ProductId: T.Int) => T.String;
getAccountHandle_RemainingPurchaseAmount = ProductId => `RemainingPurchaseAmount_${ProductId}`;

let makeAccountConfig: (Key: T.String, Value: T.String) => {Key: T.String; Value: T.String};
makeAccountConfig = (Key, Value) => ({Key, Value});

TG.ApexHandlers = {} as typeof TG['ApexHandlers'];

let GetBalanceTG = {
  Body: TG.Object({
    OMSId: TG.Int(),
    AccountId: TG.Int(),
    ProductId: TG.Int(),
  })
};
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace ApexHandlers {
      namespace GetBalance {
        let Body: typeof GetBalanceTG['Body'];
      }
    }
  }
}
TG.ApexHandlers.GetBalance = GetBalanceTG;
let getBalance: (rpcApex: RpcApex, wsPlus: WebSocketPlus) => express.RequestHandler;
getBalance = (rpcApex, wsPlus) => (req, res, next) => {
  let {body} = req;
  new T.Promise.ES6(TG.ApexHandlers.GetBalance.Body.asyncGuard(body))
    .then(({OMSId, AccountId, ProductId}) => (
      promisify(apex.GetBalance(rpcApex, wsPlus)({OMSId, AccountId, ProductId}))
        .then(balance => {
          res.send({balance});
        })
    ))
    .catch(next);
};

let GetRemainingPurchaseAmountTG = {
  Body: TG.Object({
    OMSId: TG.Int(),
    AccountId: TG.Int(),
    ProductId: TG.Int(),
  })
};
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace ApexHandlers {
      namespace GetRemainingPurchaseAmount {
        let Body: typeof GetRemainingPurchaseAmountTG['Body'];
      }
    }
  }
}
TG.ApexHandlers.GetRemainingPurchaseAmount = GetRemainingPurchaseAmountTG;
let getRemainingPurchaseAmount: (rpcApex: RpcApex, wsPlus: WebSocketPlus) => express.RequestHandler;
getRemainingPurchaseAmount = (rpcApex, wsPlus) => (req, res, next) => {
  let {body} = req;
  new T.Promise.ES6(TG.ApexHandlers.GetRemainingPurchaseAmount.Body.asyncGuard(body))
    .then(({OMSId, AccountId, ProductId}) => {
      let AccountHandle = getAccountHandle_RemainingPurchaseAmount(ProductId);
      return 0 ||
      promisify(rpcApex.send(0, 'GetAccountConfig', {
        OMSId,
        AccountId,
      })(wsPlus.ws))
        .then(resp => {
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            let Config: {Key: T.String; Value: T.String} | undefined = undefined;
            resp.forEach(({Key, Value}) => {
              if (Key === AccountHandle) {
                Config = {Key, Value}
              }
            })
            if (typeof Config === 'undefined')
              throw new Error('The account config is not found.');
            return Config as {Key: T.String; Value: T.String};
          }
        })
        .catch(() => {
          let tokenInfo = infosByProductId[ProductId];
          if (typeof tokenInfo === 'undefined')
            throw new Error(`The product is not supported for ProductId=${ProductId}.`)
          return 0 ||
          promisify(rpcApex.send(0, 'SetAccountConfig', {
            AccountId,
            Config: [{Key: AccountHandle, Value: `${tokenInfo.InitialPurchaseAmount}`}]
          })(wsPlus.ws))
            .then(resp => {
              if (resp.isError) {
                throw new Error(resp.errormsg);
              } else {
                return makeAccountConfig(AccountHandle, `${tokenInfo.InitialPurchaseAmount}`);
              }
            })
        })
        .then(({Value}) => {
          let RemainingPurchaseAmount = parseFloat(Value);
          if (isNaN(RemainingPurchaseAmount))
            throw new Error(`The account config ${AccountHandle} is invalid for AccountId=${AccountId}.`);
          return RemainingPurchaseAmount;
        });
    })
    .then(RemainingPurchaseAmount => res.send({RemainingPurchaseAmount}))
    .catch(next);
};

let GetTokenInfoTG = {
  Body: TG.Object({
    OMSId: TG.Int(),
    ProductId: TG.Int(),
  })
};
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace ApexHandlers {
      namespace GetTokenInfo {
        let Body: typeof GetTokenInfoTG['Body'];
      }
    }
  }
}
TG.ApexHandlers.GetTokenInfo = GetTokenInfoTG;
let getTokenInfo: (rpcApex: RpcApex, wsPlus: WebSocketPlus) => express.RequestHandler;
getTokenInfo = (rpcApex, wsPlus) => (req, res, next) => {
  let {body} = req;
  new T.Promise.ES6(TG.ApexHandlers.GetTokenInfo.Body.asyncGuard(body))
    .then(({OMSId, ProductId}) => {
      let info = infosByProductId[ProductId];
      if (typeof info === 'undefined')
        throw new Error(`The product ${ProductId} cannot be bought.`);
      return info;
    })
    .then(tokenInfo => res.send({tokenInfo}))
    .catch(next);
};

let BuyTokenTG = {
  Body: TG.Object({
    OMSId: TG.Int(),
    AccountId: TG.Int(),
    BaseProductId: TG.Int(),
    QuoteProductId: TG.Int(),
    BaseAmount: TG.Number(),
  })
};
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace ApexHandlers {
      namespace BuyToken {
        let Body: typeof BuyTokenTG['Body'];
      }
    }
  }
}
TG.ApexHandlers.BuyToken = BuyTokenTG;
let buyToken: (rpcApex: RpcApex, wsPlus: WebSocketPlus) => express.RequestHandler;
buyToken = (rpcApex, wsPlus) => (req, res, next) => {
  let {body} = req;
  new T.Promise.ES6(TG.ApexHandlers.BuyToken.Body.asyncGuard(body))
    .then(({OMSId, AccountId, BaseProductId, QuoteProductId, BaseAmount}) => {
      let info = infosByProductId[BaseProductId];
      if (typeof info === 'undefined')
        throw new Error(`The product ${BaseProductId} cannot be bought.`);
      let {MinAmount, Price} = info;
      if (BaseAmount < MinAmount)
        throw new Error(`The product ${BaseProductId} cannot be bought.`);
      let QuoteAmount = new BN(BaseAmount).times(Price).toNumber();
      return 0 ||
      T.Promise.resolve()
        .then(() => (
          promisify(apex.GetBalance(rpcApex, wsPlus)({OMSId, AccountId, ProductId: QuoteProductId}))
            .then(balance => {
              if (balance < QuoteAmount)
                throw new Error(`The balance "${balance}" is insufficient and ${QuoteAmount} is required for ProductId=${QuoteProductId} and AcountId=${AccountId}.`);
            })
        ))
        .then(() => {
          let AccountHandle = getAccountHandle_RemainingPurchaseAmount(BaseProductId);
          return 0 ||
          promisify(rpcApex.send(0, 'GetAccountConfig', {
            OMSId,
            AccountId,
          })(wsPlus.ws))
            .then(resp => {
              if (resp.isError) {
                let tokenInfo = infosByProductId[BaseProductId];
                if (typeof tokenInfo === 'undefined')
                  throw new Error(`The product is not supported for ProductId=${BaseProductId}.`);
                let RemainingPurchaseAmount = tokenInfo.InitialPurchaseAmount - BaseAmount;
                if (RemainingPurchaseAmount < 0)
                  throw new Error(`No more can be purchased for ProductId=${BaseProductId}`);
                return makeAccountConfig(AccountHandle, `${RemainingPurchaseAmount}`);
              } else {
                let Config: {Key: T.String; Value: T.String} | undefined = undefined;
                resp.forEach(({Key, Value}) => {
                  if (Key === AccountHandle) {
                    Config = {Key, Value};
                  }
                })
                if (typeof Config === 'undefined') {
                  let tokenInfo = infosByProductId[BaseProductId];
                  if (typeof tokenInfo === 'undefined')
                    throw new Error(`The product is not supported for ProductId=${BaseProductId}.`);
                  Config = makeAccountConfig(AccountHandle, `${tokenInfo.InitialPurchaseAmount}`);
                }
                let RemainingPurchaseAmount = parseFloat((Config as {Key: T.String; Value: T.String}).Value);
                if (isNaN(RemainingPurchaseAmount))
                  throw new Error(`The account config ${AccountHandle} is invalid for AccountId=${AccountId}.`);
                RemainingPurchaseAmount -= BaseAmount;
                if (RemainingPurchaseAmount < 0)
                  throw new Error(`No more can be purchased for ProductId=${BaseProductId}`);
                return makeAccountConfig(AccountHandle, `${RemainingPurchaseAmount}`);
              }
            })
        })
        .then(Config => (
          promisify(rpcApex.send(0, 'SetAccountConfig', {
            AccountId,
            Config: [Config]
          })(wsPlus.ws))
            .then(resp => {
              if (resp.isError) {
                throw new Error(resp.errormsg);
              } else {
                return resp;
              }
            })
        ))
        .then(() => (
          promisify(rpcApex.send(0, 'SubmitAccountLedgerEntry', {
            OMSId,
            AccountId,
            ProductId: BaseProductId,
            CR_Amt: BaseAmount,
            DR_Amt: undefined,
            "Comment": `buy ${BaseAmount} units of product ${BaseProductId} with ${QuoteAmount} units of product ${QuoteProductId}`,
          })(wsPlus.ws))
            .then(resp => {
              if (resp.isError) {
                throw new Error(resp.errormsg);
              } else {
                return resp;
              }
            })
        ))
        .then(() => (
          promisify(rpcApex.send(0, 'SubmitAccountLedgerEntry', {
            OMSId,
            AccountId,
            ProductId: QuoteProductId,
            CR_Amt: undefined,
            DR_Amt: QuoteAmount,
            "Comment": `buy ${BaseAmount} units of product ${BaseProductId} with ${QuoteAmount} units of product ${QuoteProductId}`,
          })(wsPlus.ws))
            .then(resp => {
              if (resp.isError) {
                throw new Error(resp.errormsg);
              } else {
                return resp;
              }
            })
        ))
        .then(() => {
          res.send({
            BaseAmount,
            QuoteAmount,
          })
        });
    })
    .catch(next);
};

let BuyTokenSimpleTG = {
  Body: TG.Object({
    OMSId: TG.Int(),
    AccountId: TG.Int(),
    BaseProductId: TG.Int(),
    QuoteProductId: TG.Int(),
    BaseAmount: TG.Number(),
  })
};
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace ApexHandlers {
      namespace BuyTokenSimple {
        let Body: typeof BuyTokenSimpleTG['Body'];
      }
    }
  }
}
TG.ApexHandlers.BuyTokenSimple = BuyTokenSimpleTG;
let buyTokenSimple: (rpcApex: RpcApex, wsPlus: WebSocketPlus) => express.RequestHandler;
buyTokenSimple = (rpcApex, wsPlus) => (req, res, next) => {
  let {body} = req;
  new T.Promise.ES6(TG.ApexHandlers.BuyTokenSimple.Body.asyncGuard(body))
    .then(({OMSId, AccountId, BaseProductId, QuoteProductId, BaseAmount}) => {
      let info = infosByProductId[BaseProductId];
      if (typeof info === 'undefined')
        throw new Error(`The product ${BaseProductId} cannot be bought.`);
      let {MinAmount, Price} = info;
      if (BaseAmount < MinAmount)
        throw new Error(`The product ${BaseProductId} cannot be bought. BaseAmount=${BaseAmount} and MinAmount=${MinAmount}`);
      let QuoteAmount = new BN(BaseAmount).times(Price).toNumber();
      return 0 ||
      T.Promise.resolve()
        .then(() => (
          promisify(apex.GetBalance(rpcApex, wsPlus)({OMSId, AccountId, ProductId: QuoteProductId}))
            .then(balance => {
              if (balance < QuoteAmount)
                throw new Error(`The balance "${balance}" is insufficient and ${QuoteAmount} is required for ProductId=${QuoteProductId} and AcountId=${AccountId}.`);
            })
        ))
        .then(() => (
          promisify(rpcApex.send(0, 'SubmitAccountLedgerEntry', {
            OMSId,
            AccountId,
            ProductId: BaseProductId,
            CR_Amt: BaseAmount,
            DR_Amt: undefined,
            "Comment": `buy ${BaseAmount} units of product ${BaseProductId} with ${QuoteAmount} units of product ${QuoteProductId}`,
          })(wsPlus.ws))
            .then(resp => {
              if (resp.isError) {
                throw new Error(resp.errormsg);
              } else {
                return resp;
              }
            })
        ))
        .then(() => (
          promisify(rpcApex.send(0, 'SubmitAccountLedgerEntry', {
            OMSId,
            AccountId,
            ProductId: QuoteProductId,
            CR_Amt: undefined,
            DR_Amt: QuoteAmount,
            "Comment": `buy ${BaseAmount} units of product ${BaseProductId} with ${QuoteAmount} units of product ${QuoteProductId}`,
          })(wsPlus.ws))
            .then(resp => {
              if (resp.isError) {
                throw new Error(resp.errormsg);
              } else {
                return resp;
              }
            })
        ))
        .then(() => {
          if (BaseProductId == 47) {
            return 0 ||
            promisify(rpcApex.send(0, 'SubmitAccountLedgerEntry', {
              OMSId,
              AccountId,
              ProductId: 46,
              CR_Amt: QuoteAmount,
              DR_Amt: undefined,
              "Comment": `lock ${QuoteAmount} units of product ${46} when buying ${BaseAmount} units of product ${BaseProductId}`,
            })(wsPlus.ws))
              .then(resp => {
                if (resp.isError) {
                  throw new Error(resp.errormsg);
                } else {
                  return resp;
                }
              })
              .then(() => {});
          }
          return T.Promise.resolve();
        })
        .then(() => {
          res.send({
            BaseAmount,
            QuoteAmount,
          })
        });
    })
    .catch(next);
};

let RegisterUserTG = {
  Body: TG.Object({
    OMSId: TG.Int(),
    Email: TG.String(),
    FirstName: TG.String(),
    LastName: TG.String(),
    Country: TG.Optional(TG.String()),
  })
};
declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace ApexHandlers {
      namespace RegisterUser {
        let Body: typeof RegisterUserTG['Body'];
      }
    }
  }
}
TG.ApexHandlers.RegisterUser = RegisterUserTG;
let registerUser: (rpcApex: RpcApex, wsPlus: WebSocketPlus, secretKey: T.String) => express.RequestHandler;
registerUser = (rpcApex, wsPlus, secretKey) => (req, res, next) => {
  let {body} = req;
  new T.Promise.ES6(TG.ApexHandlers.RegisterUser.Body.asyncGuard(body))
    .then(({OMSId, Email, FirstName, LastName, Country}) => {
      let Password = sha256.hmac(secretKey, Email);
      return 0 ||
      promisify(rpcApex.send(0, 'RegisterNewUser', {
        "UserInfo": {
          "UserName": Email,
          "passwordHash": Password,
          "Email": Email
        },
        "UserConfig": [
          {
            "Name": "campaign",
            "Value": null
          },
          {
            "Name": "GovID_FirstName",
            "Value": FirstName
          },
          {
            "Name": "GovID_LastName",
            "Value": LastName
          },
          {
            "Name": "GovID_Country",
            "Value": Country || 'IND'
          }
        ],
        "AffiliateTag": null,
        "OperatorId": 1
      })(wsPlus.ws))
        .then(resp => {
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            return resp;
          }
        })
        .then(user => {
          res.send({user});
          return user;
        })
        .then(user => (
          promisify(rpcApex.send(0, 'GetUserInfo', {
            OMSId: 1,
            UserId: user.UserId,
          })(wsPlus.ws))
            .then(resp => {
              if (resp.isError) {
                throw new Error(resp.errormsg);
              } else {
                return resp;
              }
            })
            .then(userInfo => (
              userInfo['EmailVerified'] = true,
              promisify(rpcApex.send(0, 'SetUserInfo', userInfo)(wsPlus.ws))
                .then(resp => {
                  if (resp.isError) {
                    throw new Error(resp.errormsg);
                  } else {
                    return resp;
                  }
                })
            ))
        ))
        .then(() => (
          promisify(rpcApex.send(0, 'GetEmailSenderParams', {
            OperatorId: 1,
            TemplateName: 'SetPasswordNotification'
          })(wsPlus.ws))
            .then(resp => {
              if (resp.isError) {
                throw new Error(resp.errormsg);
              } else {
                return resp;
              }
            })
            .then(senderParams => {
              senderParams.ToAddresses.push(Email);
              senderParams.TemplateTokens.UserName = Email;
              senderParams.TemplateTokens.Email = Email;
              senderParams.TemplateTokens.TempPassword = Password;
              senderParams.TemplateTokens.WebsiteURL = `https://green-exchange.io/login?pwnu_email=${Email}`;
              console.log(senderParams);
              return 0 ||
              promisify(rpcApex.send(0, 'SendEmail', senderParams)(wsPlus.ws))
                .then(resp => {
                  if (resp.isError) {
                    throw new Error(resp.errormsg);
                  } else {
                    return resp;
                  }
                })
                .then(console.log);
            })
            .catch(console.error)
        ));
    })
    .catch(next);
};

export {
  getBalance,
  getRemainingPurchaseAmount,
  getTokenInfo,
  buyToken,
  buyTokenSimple,
  registerUser,
}
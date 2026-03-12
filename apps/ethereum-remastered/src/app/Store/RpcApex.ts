import { WebSocketPlus } from '@jacob-haskell-curry/ethereum/WebSocket/WebSocketPlus'
import { RpcApex } from '@jacob-haskell-curry/ethereum/WebSocket/Rpc/RpcApex'
import WebSocket from 'ws'
import { T, TG, $ } from '@jacob-haskell-curry/core'
import {config} from '@local/config/app/main'
import BN from 'bignumber.js'

let {
  apex: {
    ws: {
      gatewayUrl,
      auth
    },
    wsPublic,
  },
} = config();

TG.Apex = {} as typeof TG.Apex;

let ErrorResponseTG = () => TG.Object({
  result: TG.Union(TG.Equal<T.Bool>()(false), TG.Undefined()),
  errormsg: TG.String(),
  errorcode: TG.Optional(TG.Union(TG.Number(), TG.Undefined())),
  detail: TG.Union(TG.Null(), TG.Undefined()),

  isError: TG.Equal<T.Bool>()(true),
});
TG.Apex.ErrorResponse = ErrorResponseTG;

let SuccessResponseTG = () => TG.Object({
  errormsg: TG.Union(TG.Undefined(), TG.Null()),

  isError: TG.Equal<T.Bool>()(false),
});
TG.Apex.SuccessResponse = SuccessResponseTG;

let CommentTG = () => TG.Object({
  "CommentId": TG.Int(),
  "EnteredBy": TG.Int(),
  "EnteredDateTime": TG.String(),
  "Comment": TG.String(),
  "OperatorId": TG.Int(),
  "OMSId": TG.Int(),
  "TicketCode": TG.String(),
  "TicketId": TG.Int()
});
TG.Apex.Comment = CommentTG;
let DepositTicketTG = () => TG.Object({
  "AssetManagerId": TG.Int(),
  "AccountProviderId": TG.Int(),
  "AccountId": TG.Int(),
  "AssetId": TG.Int(),
  "AccountName": TG.String(),
  "AssetName": TG.String(),
  "Amount": TG.Number(),
  "OMSId": TG.Int(),
  "RequestCode": TG.String(),
  "ReferenceId": TG.String(),
  "RequestIP": TG.String(),
  "RequestUser": TG.Int(),
  "RequestUserName": TG.String(),
  "OperatorId": TG.Int(),
  "Status": TG.Union(TG.String(), TG.String._('New'), TG.String._('Accepted')),
  "FeeAmt": TG.Number(),
  "UpdatedByUser": TG.Int(),
  "UpdatedByUserName": TG.String(),
  "TicketNumber": TG.Int(),
  "DepositInfo": TG.String(),
  "RejectReason": TG.Any(),
  "CreatedTimestamp": TG.String(),
  "LastUpdateTimeStamp": TG.String(),
  "Comments": TG.Array(TG.Apex.Comment()),
});
TG.Apex.DepositTicket = DepositTicketTG;

let WithdrawTicketTG = () => TG.Object({
  AssetManagerId: TG.Int(),
  AccountProviderId: TG.Int(),
  AccountId: TG.Int(),
  AccountName: TG.String(),
  AssetId: TG.Int(),
  AssetName: TG.String(),
  Amount: TG.Number(),
  OMSId: TG.Int(),
  RequestCode: TG.String(),
  RequestIP: TG.String(),
  RequestUserId: TG.Int(),
  RequestUserName: TG.String(),
  OperatorId: TG.Int(),
  Status: TG.Union(
    TG.String(), 
    TG.String._('Failed'), 
    TG.String._('Pending2Fa'), 
    TG.String._('AdminProcessing'), 
    TG.String._('FullyProcessed'), 
    TG.String._('Pending'), 
    TG.String._('AdminCancelled'), 
    TG.String._('SystemProcessing'),
    TG.String._('PendingSubmission'),
  ),
  FeeAmt: TG.Number(),
  UpdatedByUser: TG.Int(),
  UpdatedByUserName: TG.String(),
  TicketNumber: TG.Int(),
  WithdrawTransactionDetails: TG.String(),
  //WithdrawTransactionDetails: TG.Apex.WithdrawTransactionDetails(),
  LastUpdateTimestamp: TG.String(),
  Comments: TG.Array(TG.Any()),
});
TG.Apex.WithdrawTicket = WithdrawTicketTG;

let WithdrawTransactionDetailsTG = () => TG.Stringified(JSON.parse)(TG.Object({
  TxId: TG.Union(TG.String(), TG.Null()),
  ExternalAddress: TG.String(),
  //Amount: TG.Number(),
  Confirmed: TG.Bool(),
}));
TG.Apex.WithdrawTransactionDetails = WithdrawTransactionDetailsTG;

type Level2Data = [
  MDUpdateId: T.Int,
  NumUniqueAccounts: T.Int,
  ActionDateTime: T.Int,
  ActionType: [New: 0][0] | [Update: 1][0] | [Delete: 2][0],
  LastTradePrice: T.Number,
  NumOrders: T.Int,
  Price: T.Number,
  ProductPairCode: T.Int,
  Quantity: T.Number,
  Side: [Buy: 0][0] | [Sell: 1][0]
];
let Level2DataTG = () => TG.Tuple(
  TG.Int(), 
  TG.Int(), 
  TG.Int(), 
  TG.Union(TG.Equal<T.Int>()(0), TG.Equal<T.Int>()(1), TG.Equal<T.Int>()(2)), 
  TG.Number(), 
  TG.Int(), 
  TG.Number(), 
  TG.Int(), 
  TG.Number(), 
  TG.Union(TG.Equal<T.Int>()(0), TG.Equal<T.Int>()(1))
) as TG.TypeGuard<Level2Data>;
TG.Apex.Level2Data = Level2DataTG;

let Level1DataTG = () => TG.Object({
  OMSId: TG.Int(),
  InstrumentId: TG.Int(),
  BestBid: TG.Number(),
  BestOffer: TG.Number(),
  LastTradedPx: TG.Number(), //LastTradedPrice
  LastTradedQty: TG.Number(),
  LastTradeTime: TG.Int(),
  SessionOpen: TG.Number(),
  SessionHigh: TG.Number(),
  SessionLow: TG.Number(),
  SessionClose: TG.Number(),
  Volume: TG.Number(),
  CurrentDayVolume: TG.Number(),
  CurrentDayNotional: TG.Number(), // CurrentDayVolume * Price
  CurrentDayNumTrades: TG.Int(),
  CurrentDayPxChange: TG.Number(), // CurrentDayPriceChange
  Rolling24HrVolume: TG.Number(),
  Rolling24HrNotional: TG.Number(), // Rolling24HrNotional * Price
  Rolling24NumTrades: TG.Int(),
  Rolling24HrPxChange: TG.Number(), // Rolling24HrPriceChange
  BidQty: TG.Number(),
  AskQty: TG.Number(),
  Rolling24HrPxChangePercent: TG.Number(),
});
TG.Apex.Level1Data = Level1DataTG;

let TradeTG = () => TG.Object({
  OMSId: TG.Int(),
  ExecutionId: TG.Int(),
  TradeId: TG.Int(),
  OrderId: TG.Int(),
  AccountId: TG.Int(),
  AccountName: TG.Optional(TG.String()),
  InstrumentId: TG.Int(),
  Side: TG.Union(TG.String._('Sell'), TG.String._('Buy')),
  OrderType: TG.Union(TG.String(), TG.String._('Limit')),
  Quantity: TG.Number(),
  RemainingQuantity: TG.Number(),
  Price: TG.Number(),
  Value: TG.Number(),// Price * Quantity
  CounterParty: TG.String(),
  UserName: TG.Optional(TG.String()),
  TradeTimeMS: TG.Int(),
  MakerTaker: TG.Union(TG.String(), TG.String._('Maker')),
});
TG.Apex.Trade = TradeTG;

let AccountPositionTG = () => TG.Object({
  OMSId: TG.Int(),
  AccountId: TG.Int(),
  ProductSymbol: TG.String(),
  ProductId: TG.Int(),
  Amount: TG.Number(),
  Hold: TG.Number(),
});
TG.Apex.AccountPosition = AccountPositionTG;

let AccountLedgerEntryTG = () => TG.Object({
  AccountId: TG.Int(),
  ProductId: TG.Int(),
  CR_Amt: TG.Number(),
  DR_Amt: TG.Number(),
  EnteredBy: TG.Int(),
  Comments: TG.Array(TG.String()),
  AccountLedgerEntryId: TG.Int(),
  TimeStamp: TG.Int(),
  Status: TG.String(),
  CounterPartyId: TG.Int(),
});
TG.Apex.AccountLedgerEntry = AccountLedgerEntryTG;

let AccountConfigTG = () => TG.Object({
  Key: TG.String(),
  Value: TG.String(),
});
TG.Apex.AccountConfig = AccountConfigTG;

let UserConfigTG = () => TG.Object({
  Key: TG.String(),
  Value: TG.Union(TG.String(), TG.Null()),
});
TG.Apex.UserConfig = UserConfigTG;

let UserConfigAliasTG = () => TG.Object({
  Name: TG.String(),
  Value: TG.Union(TG.String(), TG.Null()),
});
TG.Apex.UserConfigAlias = UserConfigAliasTG;

let AccountInfoTG = () => TG.Object({
  OMSID: TG.Int(),
  AccountId: TG.Int(),
  AccountName: TG.String(),
  VerificationLevel: TG.Int(),
  Frozen: TG.Bool(),
});
TG.Apex.AccountInfo = AccountInfoTG;

let UserInfoTG = () => TG.Object({
  UserId: TG.Int(),
  UserName: TG.String(),
  Email: TG.String(),
  AccountId: TG.Int(),
  PendingEmailCode: TG.String(),
});
TG.Apex.UserInfo = UserInfoTG;

let EmailSenderParamsTG = () => TG.Object({
  OperatorId: TG.Int(),
  TemplateName: TG.String(),
  Language: TG.String(),
  FromAddress: TG.String(),
  ReplyTo: TG.String(),
  IsEnabled: TG.Bool(),
  ToAddresses: TG.Array(TG.String()),
  CcAddresses: TG.Array(TG.String()),
  BccAddresses: TG.Array(TG.String()),
  TemplateTokens: TG.Record(TG.String()),
  Subject: TG.Union(TG.String(), TG.Null()),
});
TG.Apex.EmailSenderParams = EmailSenderParamsTG;

let OrderTG = () => TG.Object({
  OMSId: TG.Int(),
  Side: TG.String(),
  OrderId: TG.Int(),
  Price: TG.Number(),
  Quantity: TG.Number(),
  Instrument: TG.Int(),
  Account: TG.Int(),
  AccountName: TG.Optional(TG.String()),
  OrderType: TG.String(),
  OrderState: TG.String(),
  ReceiveTime: TG.Int(),
  LastUpdatedTime: TG.Int(),
  OrigQuantity: TG.Number(),
  QuantityExecuted: TG.Number(),
  GrossValueExecuted: TG.Number(),
  EnteredBy: TG.Int(),
  UserName: TG.Optional(TG.String()),
  IpAddress: TG.Optional(TG.String()),
});
TG.Apex.Order = OrderTG;

declare module '@jacob-haskell-curry/core' {
  namespace TG {
    namespace Apex {
      let ErrorResponse: typeof ErrorResponseTG;
      let SuccessResponse: typeof SuccessResponseTG;
      let Comment: typeof CommentTG;
      let DepositTicket: typeof DepositTicketTG;
      let WithdrawTicket: typeof WithdrawTicketTG;
      let WithdrawTransactionDetails: typeof WithdrawTransactionDetailsTG;
      let Level2Data: typeof Level2DataTG;
      let Level1Data: typeof Level1DataTG;
      let Trade: typeof TradeTG;
      let AccountPosition: typeof AccountPositionTG;
      let AccountLedgerEntry: typeof AccountLedgerEntryTG;
      let AccountConfig: typeof AccountConfigTG;
      let UserConfig: typeof UserConfigTG;
      let UserConfigAlias: typeof UserConfigAliasTG;
      let AccountInfo: typeof AccountInfoTG;
      let UserInfo: typeof UserInfoTG;
      let EmailSenderParams: typeof EmailSenderParamsTG;
      let Order: typeof OrderTG;
    }
  }
}

let RequestTG = {
  AuthenticateUser: TG.Object({
    APIKey: TG.String(),
    "Signature": TG.String(),
    "UserId": TG.Int.String(),
    "Nonce": TG.Int.String(),
  }),
  CreateDepositTicket: TG.Object({
    "AccountProviderId": TG.Int(),
    "AccountId": TG.Int(),
    "AssetId": TG.Int(),
    "Amount": TG.Number(),
    "OMSId": TG.Int(),
    //"AssetName": "TESTPRODUCT",
    "OperatorId": TG.Int(),
    //"RequestUser": TG.Int(),
    DepositInfo: TG.Stringified(JSON.parse)(TG.Object({
      TemplateType: TG.String._('Standard'),
      Fullname: TG.String(),
      Comments: TG.String(),
    })),
    //"DepositInfo": "{\"TemplateType\":\"Standard\",\"Fullname\":\"lol\",\"Comments\":\"test\"}",
    "Status": TG.Union(TG.String._('New'), TG.String._('FullyProcessed')),
  }),
  GetDepositTicket: TG.Object({
    OMSId: TG.Int(),
    AccountId: TG.Int(),
    RequestCode: TG.String(),
  }),
  UpdateDepositTicket: TG.Apex.DepositTicket(),
  GetAllWithdrawTickets: TG.Object({
    "TicketId": TG.Union(TG.Int(), TG.Null()),
    "ProductId": TG.Union(TG.Int(), TG.Null()),
    "OMSId": TG.Int(),
    "OperatorId": TG.Union(TG.Int(), TG.Equal<T.Int>()(1)),
    "StartIndex": TG.Int(),
    "Limit": TG.Int(),
    Status: TG.Optional(TG.Union(
      TG.String._('0'), // New
      TG.String._('1'), // AdminProcessing
      TG.String._('2'), // Accepted
      TG.String._('3'), // Rejected
      TG.String._('4'), // SystemProcessing
      TG.String._('5'), // FullyProcessed
      TG.String._('6'), // Failed
      TG.String._('7'), // Pending
      TG.String._('8'), // Pending2Fa
      TG.String._('12'), // AdminCancelled
    )),
  }),
  UpdateWithdrawTicket: TG.Apex.WithdrawTicket(),
  SubmitWithdrawTicketComment: TG.Object({
    Comment: TG.String(),
    TicketId: TG.Int(),
    TicketCode: TG.String(),
    OperatorId: TG.Int(),
    OMSId: TG.Int(),
  }),
  MarkWithdrawTicketAsConfirmed: TG.Object({
    OMSId: TG.Int(),
    TicketId: TG.Int(),
  }),
  GetWithdrawTicket: TG.Object({
    OMSId: TG.Int(),
    AccountId: TG.Int(),
    TicketId: TG.Optional(TG.Int()),
    RequestCode: TG.Optional(TG.String()),
  }),
  GetL2Snapshot: TG.Object({
    OMSId: TG.Int(),
    InstrumentId: TG.Int(),
    Depth: TG.Int(),
  }),
  GetLevel1: TG.Object({
    OMSId: TG.Int(),
    InstrumentId: TG.Int(),
  }),
  GetTradesHistory: TG.Object({
    OMSId: TG.Int(),
    InstrumentId: TG.Optional(TG.Int()),
    AccountId: TG.Optional(TG.Int()),
    Depth: TG.Int(),
    StartIndex: TG.Optional(TG.Int()),
    UserId: TG.Optional(TG.Int()),
    StartTimestamp: TG.Optional(TG.Int()),
    EndTimestamp: TG.Optional(TG.Int()),
    ExecutionId: TG.Optional(TG.Int()),
    TradeId: TG.Optional(TG.Int()),
    OrderId: TG.Optional(TG.Int()),
  }),
  GetAccountPositions: TG.Object({
    OMSId: TG.Int(),
    AccountId: TG.Int(),
  }),
  SubmitAccountLedgerEntry: TG.Object({
    OMSId: TG.Int(),
    AccountId: TG.Int(),
    ProductId: TG.Int(),
    CR_Amt: TG.Optional(TG.Number()),
    DR_Amt: TG.Optional(TG.Number()),
    Comment: TG.String(),
  }),
  GetAccountConfig: TG.Object({
    OMSId: TG.Int(),
    AccountId: TG.Optional(TG.Int()),
  }),
  SetAccountConfig: TG.Object({
    AccountId: TG.Int(),
    Config: TG.Array(TG.Apex.AccountConfig()),
  }),
  GetAccountInfo: TG.Object({
    OMSId: TG.Int(),
    AccountId: TG.Optional(TG.Int()),
  }),
  RegisterNewUser: TG.Object({
    UserInfo: TG.Object({
      UserName: TG.String(),
      passwordHash: TG.String(),
      Email: TG.String(),
    }),
    UserConfig: TG.Array(TG.Apex.UserConfigAlias()),
    AffiliateTag: TG.Union(TG.String(), TG.Null()),
    OperatorId: TG.Int(),
  }),
  GetEmailSenderParams: TG.Object({
    OperatorId: TG.Int(),
    TemplateName: TG.String(),
  }),
  GetUserInfo: TG.Object({
    OMSId: TG.Int(),
    UserId: TG.Optional(TG.Int()),
  }),
  GetUserConfig: TG.Object({
    OMSId: TG.Int(),
    UserId: TG.Optional(TG.Int()),
  }),
  SendEmail: TG.Apex.EmailSenderParams(),
  GetLoggedInUserBySessionToken: TG.Object({
    SessionToken: TG.String(),
  }),
  WebAuthenticateUser: TG.Object({
    UserName: TG.String(),
    Password: TG.String(),
  }),
  SetUserInfo: TG.Apex.UserInfo(),
  ResetPassword: TG.Object({
    UserName: TG.String(),
  }),
  GetOrdersHistory: TG.Object({
    OMSId: TG.Int(),
    AccountId: TG.Int(),
    InstrumentId: TG.Int(),
    UserId: TG.Int(),
    "OrderState": TG.Union(TG.String(), TG.Null()),
    "ClientOrderId": TG.Int(),
    "OriginalOrderId": TG.Int(),
    "OriginalClientOrderId": TG.Int(),
    "Limit": TG.Int(),
    "StartIndex": TG.Int()
  }),
  GetInstruments: TG.Object({
    OMSId: TG.Int(),
  })
};

let ResponseTG = {
  AuthenticateUser: TG.Object({
    Authenticated: TG.Bool(),
    SessionToken: TG.String(),
  }),
  CreateDepositTicket: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Object({
        success: TG.Bool(),
        requestcode: TG.String(),
        ticketnumber: TG.Int(),
        referenceid: TG.String(),
      })
    )
  ),
  GetDepositTicket: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Apex.DepositTicket(),
    )
  ),
  UpdateDepositTicket: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
    )
  ),
  UpdateWithdrawTicket: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
    )
  ),
  GetAllWithdrawTickets: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Array(TG.Apex.WithdrawTicket()),
    )
  ),
  SubmitWithdrawTicketComment: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Object({
        commentid: TG.Int(),
      })
    )
  ),
  MarkWithdrawTicketAsConfirmed: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
    )
  ),
  GetWithdrawTicket: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Apex.WithdrawTicket(),
    )
  ),
  GetL2Snapshot: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Array(TG.Apex.Level2Data()),
    )
  ),
  GetLevel1: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Apex.Level1Data(),
    )
  ),
  GetTradesHistory: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Array(TG.Apex.Trade()),
    )
  ),
  GetAccountPositions: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Array(TG.Apex.AccountPosition()),
    )
  ),
  SubmitAccountLedgerEntry: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Apex.AccountLedgerEntry(),
    )
  ),
  GetAccountConfig: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Array(TG.Apex.AccountConfig()),
    )
  ),
  SetAccountConfig: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
    )
  ),
  GetAccountInfo: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Apex.AccountInfo(),
    )
  ),
  RegisterNewUser: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Object({
        UserId: TG.Int(),
      }),
    )
  ),
  GetEmailSenderParams: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Apex.EmailSenderParams(),
    )
  ),
  GetUserInfo: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Apex.UserInfo(),
    )
  ),
  GetUserConfig: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
    )
  ),
  SendEmail: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
    )
  ),
  GetLoggedInUserBySessionToken: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
    )
  ),
  WebAuthenticateUser: TG.Union(
    TG.Intersection(
      TG.Apex.ErrorResponse(),
      TG.Object({
        Authenticated: TG.Equal<T.Bool>()(false),
      })
    ),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Object({
        Authenticated: TG.Equal<T.Bool>()(true),
        UserId: TG.Int(),
        SessionToken: TG.String(),
      })
    )
  ),
  SetUserInfo: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Apex.UserInfo(),
    )
  ),
  ResetPassword: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
    )
  ),
  GetOrdersHistory: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
      TG.Array(TG.Apex.Order()),
    )
  ),
  GetInstruments: TG.Union(
    TG.Apex.ErrorResponse(),
    TG.Intersection(
      TG.Apex.SuccessResponse(),
    )
  ),
};

let url = gatewayUrl;
let wsPlus = new WebSocketPlus(() => new WebSocket(url));

let rpcApex = new RpcApex(RequestTG, ResponseTG);
function authenticate() {
  return new Promise<any>((resolve, reject) => {
    ;(function loop0(i = 0) {
      console.log(`auth ${i}`);
      rpcApex.send(0, 'AuthenticateUser', {
        "APIKey": auth.apiKey,
        "Signature": auth.signature,
        "UserId": auth.userId,
        "Nonce": auth.nonce,
      })(wsPlus.ws)
        .then(
          auth => {
            console.log(auth);
            return resolve(auth);
          },
          reason => (
            Promise.resolve()
              .then(() => console.error(reason))
              .then(() => new Promise(r => setTimeout(r, 3e3)))
              .then(() => loop0(i + 1))
          )
        );
    })();
  })
}
;(function ping(i = 0) {
  console.log(`ping ${i}`);
  rpcApex.send(0, 'GetUserInfo', {
    OMSId: 1,
    UserId: undefined,
  })(wsPlus.ws)
    .then(resp => {
      if (resp.isError) {
        throw new Error(resp.errormsg);
      } else {
        return resp;
      }
    })
    .then(console.log)
    .catch(reason => (
      Promise.resolve(reason)
        .then(console.error)
        .then(() => wsPlus.reconnect())
        .then(() => (
          authenticate()
        ))
        .then(console.log)
        .catch(console.log)
    ))
    .then(() => new Promise(r => setTimeout(r, 10e3)))
    .then(() => ping(i + 1));
})();
type ThisRpcApex = typeof rpcApex;

type RpcApexRequest = {[K in keyof typeof RequestTG]: TG.TypeGuard.TValue<(typeof RequestTG)[K]>};
type RpcApexResponse = {[K in keyof typeof ResponseTG]: TG.TypeGuard.TValue<(typeof ResponseTG)[K]>};

let wsPlusPublic = () => new WebSocketPlus(() => new WebSocket(wsPublic.gatewayUrl));
let wsPlusPublicList = [wsPlusPublic()] as [WebSocketPlus];
; (function loop(i = 0, j = 0) {
  if (j < wsPublic.auths.length && j < wsPlusPublicList.length) {
    let auth = wsPublic.auths[j];
    console.log(`loop ${i}`);
    rpcApex.send(0, 'AuthenticateUser', {
      "APIKey": auth.apiKey,
      "Signature": auth.signature,
      "UserId": auth.userId,
      "Nonce": auth.nonce,
    })(wsPlusPublicList[j].ws)
      .then(
        auth => {
          console.log(auth);
          loop(0, j + 1)
        },
        reason => (
          Promise.resolve()
            .then(() => console.error(reason))
            .then(() => new Promise(r => setTimeout(r, 3e3)))
            .then(() => loop(i + 1, j))
        )
      );
  }
})();

export {
  rpcApex,
  ThisRpcApex as RpcApex,
  apex, wsPlus, wsPlusPublicList, RpcApexRequest, RpcApexResponse,
  wsPlusPublic,
}
export default rpcApex

let CreateDepositTicket: 
  (rpcApex: ThisRpcApex, wsPlus: WebSocketPlus) =>
  (req: TG.TypeGuard.TValue<typeof RequestTG['CreateDepositTicket']>) => Promise<void>;
CreateDepositTicket = (rpcApex, wsPlus) => req => (
  rpcApex.send(0, 'CreateDepositTicket', req)(wsPlus.ws)
    .then(resp => {
      console.log(resp);
      if (resp.isError) {
        throw new Error(resp.errormsg);
      } else {
        return resp.requestcode;
      }
    })
    .then((RequestCode) => (
      rpcApex.send(0, 'GetDepositTicket', {
        OMSId: 1,
        AccountId: req.AccountId,
        RequestCode,
      })(wsPlus.ws)
        .then(resp => {
          console.log(resp);
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            return resp;
          }
        })
    ))
    .then(ticket => (
      rpcApex.send(0, 'UpdateDepositTicket', {
        ...ticket,
        Status: 'Accepted',
      })(wsPlus.ws)
        .then(resp => {
          console.log(resp);
          if (resp.isError) {
            throw new Error(resp.errormsg);
          } else {
            return;
          }
        })
    ))
);

let GetBalance:
  (rpcApex: ThisRpcApex, wsPlus: WebSocketPlus) =>
  (req: {
    OMSId: T.Int;
    AccountId: T.Int;
    ProductId: T.Int;
  }) => Promise<T.Number>;
GetBalance = (rpcApex, wsPlus) => ({OMSId, AccountId, ProductId}) => (
  rpcApex.send(0, 'GetAccountPositions', {
    OMSId,
    AccountId,
  })(wsPlus.ws)
    .then(resp => {
      if (resp.isError) {
        throw new Error(resp.errormsg);
      } else {
        return resp;
      }
    })
    .then(positions => {
      let position = positions.find(position => position.ProductId === ProductId);
      if (typeof position === 'undefined')
        throw new Error(`The product ID "${ProductId}" is not available.`);
      return new BN(position.Amount).minus(position.Hold).toNumber();
    })
);

let apex = {
  CreateDepositTicket,
  GetBalance,
};
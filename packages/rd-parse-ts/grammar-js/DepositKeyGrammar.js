let StringParser = require('lib/StringParser').default; 
let Ast = require('lib/Ast').default;
let {Y} = require('lib/Y');
let fs = require('fs');

let {Rule} = StringParser;

let {
  Char,
  NotChar,
  EOF,
  Terminator,
  Optional,
  Any,
  All,
  Capture,
  Before,
  After,
  Plus,
  Star,
  Ignore,
  GlobalIgnore,
  Constant,
} = Rule;

let Space = Plus(Char(" \t\n\r"));

let str = `
3246, "[""0x615344fb2af9a3b202c64135144943da69dc0950"",""0x68e5326b0ca406c42053f7afa12f12b77630ed8a"",""0x17648b45f92808231fda4103f65274ea89177742"",""0x4228ba76407444156d2c5ff0d304b8cd99ccf4db"",""0x0c90805b59f74dd555e04bbe6f4f6212aacd35a5"",""0x0d4a2f25851cf970f801163e3366ebf6e3da2d66"",""0x871bca68f0a1e91adcb34384c742663f703e93af"",""0xf88151c460ca76f10839dc0a559102973ce9a6d6""]"
`;

let Grammar = Y(Grammar => {
  let Digit = Capture(Char('0123456789'), t => parseInt(t));
  let Digits = Capture(
    Y(Digits => (
      Any(All(Digit, Digits), Digit)
    )),
    t => parseInt(t)
  );
  let AccountId = Capture(Digits, t => parseInt(t));

  let DepositKey = (
    All(
      Constant(`""`), 
      Capture(
        Y(DepositKey => (
          Any(All(NotChar(`"`), DepositKey), NotChar(`"`))
        )),
        t => t
      ), 
      Constant(`""`)
    )
  );
  let DepositKeys = (function () {
    let F = (
      After(
        All(DepositKey, Optional(Constant(`,`))),
        (keys, key) => keys.concat([key])
      )
    );
    return 0 ||
    Before(
      Y(DepositKeys => (
        Any(All(F, DepositKeys), F)
      )),
      () => []
    );
  })();

  let DepositTx = (
    Before(
      All(
        Constant(`""`),
        After(
          Capture(
            Y(Tx => (
              Any(All(NotChar(`"|`), Tx), NotChar(`"|`))
            )),
            t => t
          ),
          (o, tx) => Object.assign(o, {tx})
        ),
        Constant(`|`),
        After(
          Capture(
            Y(DepositKey => (
              Any(All(NotChar(`"`), DepositKey), NotChar(`"`))
            )),
            t => t
          ),
          (o, depositKey) => Object.assign(o, {depositKey})
        ), 
        Constant(`""`)
      ),
      () => ({})
    )
  );
  let DepositTxs = (function () {
    let F = (
      After(
        All(DepositTx, Optional(Constant(`,`))),
        (depositTxs, depositTx) => depositTxs.concat([depositTx])
      )
    );
    return 0 ||
    Before(
      Y(DepositTxs => (
        Any(All(F, DepositTxs), F)
      )),
      () => []
    );
  })();

  let EmptyList = (
    Before(
      All(
        Constant(`"[`),
        Constant(`]"`),
      ),
      () => []
    )
  );

  let DepositKeyList = (
    All(
      Constant(`"[`),
      DepositKeys,
      Constant(`]"`),
    )
  );
  DepositKeyList = Any(DepositKeyList, EmptyList);

  let DepositTxList = (
    All(
      Constant(`"[`),
      DepositTxs,
      Constant(`]"`),
    )
  );
  DepositTxList = Any(DepositTxList, EmptyList);

  let DepositKeyLists = (function () {
    let F = (
      After(
        All(DepositKeyList, Optional(Constant(`,`))),
        (keys, subKeys) => keys.concat(subKeys)
      )
    );
    return 0 ||
    Before(
      Y(DepositKeyLists => (
        Any(All(F, DepositKeyLists), F)
      )),
      () => []
    );
  })();

  return 0 ||
  Before(
    All(
      After(
        AccountId,
        (obj, accountId) => Object.assign(obj, {accountId})
      ), 
      Constant(`,`), 
      After(
        DepositKeyList,
        (obj, depositKeys) => Object.assign(obj, {depositKeys})
      ), 
      Constant(`,`), 
      After(
        DepositTxList,
        (obj, depositTxs) => Object.assign(obj, {depositTxs})
      )
    ),
    () => ({})
  );
});

let lines = fs.readFileSync('deposit-keys/eth-keys.csv', 'utf8').split('\n');
let array = [];
lines.forEach((line, i) => {
  if (i == 0) return;
  let ast = (
    Rule.parse(
      GlobalIgnore(
        Any(
          Space,
        )
      )(
        Grammar
      ),
      line,
      null
    )
  );
  array.push(ast);
  console.log(JSON.stringify(ast, null, 2));
});
fs.writeFileSync('deposit-keys/keys.json', JSON.stringify(array, null, 2));

/*
let ast = (
  Rule.parse(
    GlobalIgnore(
      Any(
        Space,
      )
    )(
      Grammar
    ),
    str,
    null
  )
);

console.log(JSON.stringify(ast, null, 2));
*/
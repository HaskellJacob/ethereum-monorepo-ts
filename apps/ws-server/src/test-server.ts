import { WebSocketServer } from 'ws';
import {T, $} from '@jacob-haskell-curry/core'

let cleanUp = runSimpleServer();

let shutdown: NodeJS.SignalsListener = signals => {
  cleanUp().catch(console.error).then(() => process.exit());
};

process.addListener('uncaughtException', err => {
  console.error(err.message)
});
process.removeAllListeners('SIGTERM');
process.removeAllListeners('SIGINT');
process.removeAllListeners('exit');
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
process.on('exit', (code) => {
    console.log('the process gracefully shuts down');
    console.log({code});
});

function runSimpleServer() {
  let deferred = new T.Deferred.ES6<void>();
  let wss = new WebSocketServer({ port: 8080 });
  wss
    .on('listening', function (this) {
      console.log('The server receives "listening" event.');
    })
    .on('close', function (this) {
      console.log('The server receives "close" event.');
      deferred.resolve();
    })
    .on('connection', function connection(this, ws) {
      console.log('The server receives "connection" event.');
      ws
        .on('error', console.error)
        .on('message', function message(this, data) {
          console.log({size: wss.clients.size});
          console.log('The server receives "message" event from a client.');
          console.log('received: %s', data.toString());
          this.send(`The server received from you "${data.toString()}"`);
        })
        .on('close', function (this) {
          console.log('The server receives "close" event from a client.');
        });
      //ws.send('something');
    });
  return () => {
    wss.close();
    return deferred.promise;
  };
}
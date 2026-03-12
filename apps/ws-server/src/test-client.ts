import {WebSocket} from 'ws';
import {T, $} from '@jacob-haskell-curry/core'

let ws = new WebSocket('ws://127.0.0.1:8080/');
ws
  .on('open', function (this) {
    console.log('The client receives "open" event.');
    ws.send('abc-123 ?');

  })
  .on('message', function (this, data, isBinary) {
    console.log('The client receives "message" event.');
    console.log(data.toString());
  });
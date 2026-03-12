import { T } from "@jacob-haskell-curry/core";

let randomInt = (min: T.Int, max: T.Int) => {
  let r = Math.random();
  let a = min + Math.round((max - min) * r);
  return a;
};

let getTickets = (firstTicketId: T.Int, minTicketId: T.Int, minStep: T.Int, maxStep: T.Int) => {
  let tickets: T.Int[] = [];
  let createTicket = (ticketId: T.Int) => ticketId;
  for (let ticketId = firstTicketId; !(ticketId < minTicketId); ticketId -= randomInt(minStep, maxStep)) {
    tickets.push(createTicket(ticketId));
  }
  tickets.reverse();
  // tickets ascend
  ;(function update() {
    setTimeout(() => {
      let step = randomInt(minStep, maxStep);
      let lastTicket = tickets[tickets.length - 1];
      tickets.push(createTicket(lastTicket + step));
      update();
    }, 5e2);
  })();
  return (startIndex: T.Int, limit: T.Int) => (
    Promise.resolve()
      .then(() => {
        let i = tickets.length - startIndex;
        let subTickets = tickets.slice(Math.max(i - limit, 0), i);
        return subTickets.reverse();
      })
  );
};

export {getTickets}

function test() {
  let minTicketId = 950;
  let getSomeTickets = getTickets(1000, minTicketId, 3, 3);
  ;(function loop(nextMinTicketId, startIndex = 0, minTicketId = nextMinTicketId, maxTicketId = Infinity) {
    getSomeTickets(startIndex, 10)
      .then(tickets => (
        new Promise(r => setTimeout(r, 2e3))
          .then(() => {
            let n = tickets.length;
            tickets = tickets.filter(_ => minTicketId < _ && _ < maxTicketId);
            console.log(tickets);
            if (tickets.length == 0) {
              loop(nextMinTicketId);
            } else {
              maxTicketId = tickets[tickets.length - 1];
              if (startIndex == 0)
                nextMinTicketId = tickets[0];
              loop(nextMinTicketId, startIndex + n, minTicketId, maxTicketId);
            }
          })
      ));
  })(minTicketId);
}

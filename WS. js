const WebSocket = require("ws");
const server = require("./http");

const wss = new WebSocket.Server({ server });

wss.on("connection",(ws) =>{
 ws.on("message",(event) =>{
 console.log("Hi Havoc")
const message = event.toString();
 console.log(message)
})
})

server.on("groqReply",(reply)=> {
 wss.clients.forEach((client) =>{
  if (client.readyState === WebSocket.OPEN){
    client.send(reply)
}
})
})

server.listen(3000, "0.0.0.0", () => {
    console.log("Havoc is listening");

});

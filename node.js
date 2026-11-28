
const http = require("http");
const { WebSocketServer } = require("ws");

const page = `<!doctype html>
<html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="font-family:sans-serif;text-align:center;padding:40px">
<h2>Roblox remote</h2>
<button style="font-size:24px;padding:16px" onclick="send()">Send "hi" to Roblox</button>
<p id="status">connecting...</p>
<script>
const ws = new WebSocket((location.protocol === "https:" ? "wss://" : "ws://") + location.host);
ws.onopen = () => document.getElementById("status").textContent = "connected";
ws.onclose = () => document.getElementById("status").textContent = "disconnected";
function send() { ws.send("hi"); }
</script></body></html>`;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");
  res.end(page);
});

const wss = new WebSocketServer({ server });
wss.on("connection", (socket) => {
  socket.on("message", (data) => {
    for (const client of wss.clients) {
      if (client !== socket && client.readyState === 1) {
        client.send(data.toString());
      }
    }
  });
});

server.listen(process.env.PORT || 8080, "0.0.0.0", () => {
  console.log("running");
});

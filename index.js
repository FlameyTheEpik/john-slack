require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/john-slack-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command("/john-slack-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text:
`Available Commands:
/john-slack-ping - Check bot latency
/john-slack-date - tells the date, simple as`
  });
});

(async () => {
  await app.start();
  console.log("bot is running!");
})();

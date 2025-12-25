const dotenv = require("dotenv");
const { MezonClient } = require("mezon-sdk");

dotenv.config();

const fortunes = [
  "🌟 Hôm nay bạn sẽ gặp điều may mắn bất ngờ!",
  "🍀 Có lộc ăn uống, nhớ rủ bạn bè nha.",
  "😴 Hôm nay nên nghỉ ngơi, đừng suy nghĩ nhiều.",
  "🔥 Năng lượng cao, làm gì cũng thuận lợi.",
  "💸 Cẩn thận chi tiêu, coi chừng hết tiền.",
  "❤️ Có người đang để ý bạn đó~",
  "📚 Học hay làm việc đều vô não hơn mọi ngày.",
  "😆 Cười nhiều lên, vận may sẽ tới."
];

async function main() {
  const client = new MezonClient({
    botId: process.env.BOT_ID,
    token: process.env.APPLICATION_TOKEN,
  });

  await client.login();
  console.log("🔮 Bot xem bói đã online!");

  client.onChannelMessage(async (event) => {
    if (event.content && event.content.startsWith("*xemboi")) {
      const randomFortune =
        fortunes[Math.floor(Math.random() * fortunes.length)];

      const replyText = `🔮XEM BÓI HÔM NAY\n👉 ${randomFortune}`;

      await event.reply({
        content: replyText,
      });
    }
  });
}

main().catch(console.error);

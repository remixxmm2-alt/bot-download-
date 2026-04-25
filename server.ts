import express from "express";
import { createServer as createViteServer } from "vite";
import { Telegraf } from "telegraf";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import youtubedl from "youtube-dl-exec";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

let bot: Telegraf | null = null;
let botStatus = "stopped";
let botInfo: any = null;
let downloadLogs: any[] = [];

// Helper to add logs
function addLog(type: string, message: string, data?: any) {
  const log = {
    id: uuidv4(),
    timestamp: new Date().toISOString(),
    type,
    message,
    data,
  };
  downloadLogs.unshift(log);
  if (downloadLogs.length > 100) {
    downloadLogs.pop();
  }
  console.log(`[${type}] ${message}`);
}

// Ensure temp directory exists
const tempDir = path.join(__dirname, "temp");
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir);
}

// Serve downloads folder
app.use("/downloads", express.static(tempDir));

// API Routes
app.get("/api/status", (req, res) => {
  res.json({
    status: botStatus,
    info: botInfo,
  });
});

app.get("/api/logs", (req, res) => {
  res.json(downloadLogs);
});

app.post("/api/start", async (req, res) => {
  const { token, appUrl } = req.body;
  if (!token) {
    return res.status(400).json({ error: "Token is required" });
  }

  try {
    if (bot) {
      bot.stop();
    }

    bot = new Telegraf(token);

    bot.start((ctx) => {
      ctx.reply("سلام! لینک فایل خود را بفرستید تا آن را برای شما آماده کنم.\n(فایل‌های زیر ۵۰ مگابایت مستقیم در تلگرام ارسال می‌شوند و فایل‌های بزرگ‌تر یک لینک دانلود و نیم‌بها برای شما تولید می‌کنند.)");
      addLog("info", `User ${ctx.from.id} started the bot.`);
    });

    bot.on("text", async (ctx) => {
      const text = ctx.message.text;
      
      // Basic URL validation
      let url;
      try {
        url = new URL(text);
      } catch (_) {
        return ctx.reply("لطفاً یک لینک معتبر ارسال کنید.");
      }

      const chatId = ctx.chat.id;
      const messageId = ctx.message.message_id;

      addLog("info", `Received link from ${ctx.from.id}: ${url.href}`);
      
      const statusMessage = await ctx.reply("در حال بررسی لینک...", { reply_parameters: { message_id: messageId } });

      try {
        const isYoutube = url.hostname.includes("youtube.com") || url.hostname.includes("youtu.be");
        const isInstagram = url.hostname.includes("instagram.com");
        const isUploadboy = url.hostname.includes("uploadboy.com");

        let filePath = "";
        let fileName = "downloaded_file";

        if (isYoutube || isInstagram) {
          await ctx.telegram.editMessageText(chatId, statusMessage.message_id, undefined, "در حال دانلود از پلتفرم (ممکن است کمی طول بکشد)...");
          
          const id = uuidv4();
          const filePathTemplate = path.join(tempDir, `${id}.%(ext)s`);
          
          try {
            await youtubedl(url.href, {
              output: filePathTemplate,
              format: "best[filesize<2000M]/best",
              noWarnings: true,
              noCheckCertificates: true,
              maxFilesize: "2000M",
            });
            
            const files = fs.readdirSync(tempDir);
            const downloadedFile = files.find(f => f.startsWith(id));
            
            if (!downloadedFile) {
              throw new Error("فایل دانلود نشد یا حجم آن بیشتر از حد مجاز است.");
            }
            
            filePath = path.join(tempDir, downloadedFile);
            fileName = downloadedFile.replace(`${id}.`, "video.");
          } catch (dlError: any) {
            if (dlError.message.includes("Sign in")) {
              throw new Error("برای دانلود از این پلتفرم نیاز به لاگین یا کوکی است که در سرور فعلی مقدور نیست.");
            }
            throw new Error(`خطا در دانلود: ${dlError.message.substring(0, 100)}`);
          }
        } else if (isUploadboy) {
          await ctx.telegram.editMessageText(chatId, statusMessage.message_id, undefined, "لینک آپلودبوی تشخیص داده شد. در حال تلاش برای استخراج لینک مستقیم...");
          // Placeholder for Uploadboy logic. Real scraping requires handling captchas and timers.
          throw new Error("دانلود مستقیم از آپلودبوی در حال حاضر به دلیل محدودیت‌های امنیتی (کپچا/تایمر) پشتیبانی نمی‌شود. لطفاً لینک مستقیم فایل را ارسال کنید.");
        } else {
          // Direct link download
          await ctx.telegram.editMessageText(chatId, statusMessage.message_id, undefined, "در حال بررسی حجم فایل...");
          const headResponse = await axios.head(url.href).catch(() => null);
          let fileSize = 0;
          
          if (headResponse && headResponse.headers["content-length"]) {
            fileSize = parseInt(headResponse.headers["content-length"], 10);
          }

          if (fileSize > 2000 * 1024 * 1024) {
             addLog("warning", `File too large: ${fileSize} bytes`);
             return ctx.telegram.editMessageText(chatId, statusMessage.message_id, undefined, "حجم فایل بیشتر از ۲ گیگابایت است و قابل پردازش نیست.");
          }

          await ctx.telegram.editMessageText(chatId, statusMessage.message_id, undefined, "در حال قرارگیری فایل روی سرور دانلود...");

          const response = await axios({
            method: "GET",
            url: url.href,
            responseType: "stream",
          });

          const contentDisposition = response.headers["content-disposition"];
          if (contentDisposition && contentDisposition.includes("filename=")) {
            const match = contentDisposition.match(/filename="?([^"]+)"?/);
            if (match && match[1]) {
              fileName = match[1];
            }
          } else {
            const urlPath = url.pathname;
            const lastSegment = urlPath.substring(urlPath.lastIndexOf("/") + 1);
            if (lastSegment) {
              fileName = lastSegment;
            }
          }

          filePath = path.join(tempDir, `${uuidv4()}_${fileName}`);
          const writer = fs.createWriteStream(filePath);

          response.data.pipe(writer);

          await new Promise((resolve, reject) => {
            writer.on("finish", () => resolve(true));
            writer.on("error", reject);
          });
        }

        const stats = fs.statSync(filePath);
        
        if (stats.size > 50 * 1024 * 1024) {
           await ctx.telegram.editMessageText(chatId, statusMessage.message_id, undefined, `✅ فایل با موفقیت دریافت شد.\n\nبه دلیل اینکه حجم فایل (${(stats.size / 1024 / 1024).toFixed(1)} مگابایت) بیشتر از محدودیت تلگرام است، می‌توانید آن را از سرور و از لینک مستقیم زیر دانلود کنید:\n\n📥 ${appUrl}/downloads/${encodeURIComponent(path.basename(filePath))}\n\n* این لینک تا ۲ ساعت معتبر است.`);
           addLog("success", `Provided direct link for ${ctx.from.id}`);
           
           // Cleanup after 2 hours
           setTimeout(() => {
             if (fs.existsSync(filePath)) {
               fs.unlinkSync(filePath);
             }
           }, 2 * 60 * 60 * 1000);
        } else {
           await ctx.telegram.editMessageText(chatId, statusMessage.message_id, undefined, "آماده‌سازی تمام شد. در حال آپلود فایل در تلگرام...");

           // Send file
           await ctx.replyWithDocument({ source: filePath, filename: fileName }, { reply_parameters: { message_id: messageId } });
           
           // Clean up
           if (fs.existsSync(filePath)) {
             fs.unlinkSync(filePath);
           }
           
           await ctx.telegram.deleteMessage(chatId, statusMessage.message_id).catch(() => {});
           addLog("success", `File sent successfully to ${ctx.from.id}`);
        }

      } catch (error: any) {
        addLog("error", `Error processing link: ${error.message}`);
        ctx.telegram.editMessageText(chatId, statusMessage.message_id, undefined, `خطا: ${error.message}`);
      }
    });

    botInfo = await bot.telegram.getMe();
    bot.launch();
    botStatus = "running";
    addLog("system", `Bot started successfully as @${botInfo.username}`);

    res.json({ success: true, info: botInfo });
  } catch (error: any) {
    addLog("error", `Failed to start bot: ${error.message}`);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/stop", (req, res) => {
  if (bot) {
    bot.stop();
    bot = null;
    botStatus = "stopped";
    botInfo = null;
    addLog("system", "Bot stopped by user.");
  }
  res.json({ success: true });
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

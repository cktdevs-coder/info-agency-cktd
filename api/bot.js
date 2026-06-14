const TelegramBot = require('node-telegram-bot-api');

const token = process.env.BOT_TOKEN;
const adminId = process.env.ADMIN_CHAT_ID;

const bot = new TelegramBot(token);

// Main Menu Buttons Layout
const mainMenuInlineKeyboard = {
    reply_markup: {
        inline_keyboard: [
            [
                { text: '🚀 About Our Agency', callback_data: 'about' },
                { text: '💼 Our Portfolio', callback_data: 'portfolio' }
            ],
            [
                { text: '🛠️ Services & Pricing', callback_data: 'services' },
                { text: '⭐ Client Reviews', callback_data: 'reviews' }
            ],
            [
                { text: '💬 Chat With Admin (Contact)', callback_data: 'contact_admin' }
            ]
        ]
    }
};

module.exports = async (req, res) => {
    try {
        if (req.method === 'POST') {
            const { message, callback_query } = req.body;

            // 1. HANDLER: Normal Messages (/start aur Contact Messages)
            if (message) {
                const chatId = message.chat.id;
                const text = message.text;
                const firstName = message.from.first_name || 'Rockstar';
                const username = message.from.username ? `@${message.from.username}` : 'No Username';

                // Command: /start
                if (text === '/start') {
                    const welcomeMsg = `👋 **Hey ${firstName}! Welcome to our Digital Arena!** 🚀\n\n` +
                                       `We build high-converting, lightning-fast ⚡ websites and web applications that scale your business to the moon! 🌙\n\n` +
                                       `👇 **Explore what we can do for you using the menu below:**`;
                    
                    await bot.sendMessage(chatId, welcomeMsg, { parse_mode: 'Markdown', ...mainMenuInlineKeyboard });
                } 
                // Admin replying to a user's message
                else if (chatId.toString() === adminId.toString() && message.reply_to_message) {
                    const replyText = message.reply_to_message.text;
                    if (replyText && replyText.includes("Client ID:")) {
                        const lines = replyText.split("\n");
                        const targetUserId = lines[0].replace("Client ID: ", "").trim();
                        
                        await bot.sendMessage(targetUserId, `🔔 **Message from Agency Founder:**\n\n${text}`);
                        await bot.sendMessage(adminId, "✅ Your reply has been delivered successfully!");
                    }
                } 
                // Standard User messaging the bot (acting as contact)
                else {
                    const adminReport = `📩 **New Inquiry Received!** 📥\n\n` +
                                        `👥 **Client ID:** ${chatId}\n` +
                                        `👤 **Name:** ${firstName}\n` +
                                        `🏷️ **Username:** ${username}\n\n` +
                                        `💬 **Message:**\n${text}\n\n` +
                                        `👉 _Tip: Reply to this message to chat with the client directly._`;
                    
                    await bot.sendMessage(adminId, adminReport);
                    await bot.sendMessage(chatId, "✅ **Message Sent!** Our team/admin has received your message and will get back to you shortly. Stay tuned! 🕒🚀");
                }
            }

            // 2. HANDLER: Inline Button Clicks (Callback Queries)
            if (callback_query) {
                const queryId = callback_query.id;
                const chatId = callback_query.message.chat.id;
                const data = callback_query.data;

                // Answer callback to stop loading animation on button
                await bot.answerCallbackQuery(queryId);

                if (data === 'about') {
                    const aboutText = `✨ **About Our Agency** ✨\n\n` +
                                      `We are a team of passionate developers, designers, and tech-wizards 🧙‍♂️ dedicated to turning your ideas into stunning digital realities.\n\n` +
                                      `💡 **Why Choose Us?**\n` +
                                      `• 🚀 Pixel-Perfect & Modern Designs\n` +
                                      `• ⚡ SEO Optimized & Blazing Fast Speed\n` +
                                      `• 📱 100% Responsive on Mobile & Desktop\n` +
                                      `• 🛠️ 24/7 Dedicated Support`;
                    await bot.sendMessage(chatId, aboutText, { parse_mode: 'Markdown', ...mainMenuInlineKeyboard });
                }
                
                else if (data === 'portfolio') {
                    const portfolioText = `💼 **Our Masterpieces (Portfolio)** 💼\n\n` +
                                          `We don't just write code; we craft experiences. Check out our latest live projects:\n\n` +
                                          `🌐 [E-Commerce Platform](https://your-portfolio-link.com) - Fullstack scalable shop.\n` +
                                          `📱 [SaaS Dashboard](https://your-portfolio-link.com) - Sleek UI/UX with rich analytics.\n` +
                                          `🎨 [Agency Portfolio](https://your-portfolio-link.com) - Minimalist & fast brand website.\n\n` +
                                          `👉 _Click any link above to view, or talk to us to build yours!_`;
                    await bot.sendMessage(chatId, portfolioText, { parse_mode: 'Markdown', ...mainMenuInlineKeyboard });
                }

                else if (data === 'services') {
                    const servicesText = `🛠️ **Services & Investment** 💳\n\n` +
                                         `• 🌐 **Landing Page / Portfolio:** Clean 1-page business site.\n` +
                                         `• 🛒 **E-Commerce Store:** Full-featured shop with payment gateways.\n` +
                                         `• 💻 **Custom Web Apps:** Tailor-made SaaS, CRM, or Portal solutions.\n\n` +
                                         `💰 _Every project has unique requirements. Click the button below to get a custom, budget-friendly quote!_`;
                    await bot.sendMessage(chatId, servicesText, { parse_mode: 'Markdown', ...mainMenuInlineKeyboard });
                }

                else if (data === 'reviews') {
                    const reviewsText = `⭐ **What Our Clients Say** ⭐\n\n` +
                                        `🗣️ *"Absolute professionals! They delivered my portfolio website 2 days before the deadline and the design blew my mind."* \n- **Alex M. (SaaS Founder)**\n\n` +
                                        `🗣️ *"Our sales increased by 40% after they revamped our slow e-commerce store into a lightning-fast experience."* \n- **Priya R. (D2C Brand Owner)**`;
                    await bot.sendMessage(chatId, reviewsText, { parse_mode: 'Markdown', ...mainMenuInlineKeyboard });
                }

                else if (data === 'contact_admin') {
                    const contactText = `💬 **Let's Build Something Great Together!** 🤝\n\n` +
                                        `Aapko jo bhi website ya project banwana hai, uski details niche type karke send karein.\n\n` +
                                        `👇 **Type your message now (e.g., "Hi, I want an e-commerce website for my brand...")**\n` +
                                        `Main (Admin) aapse direct isi chat me baat karunga!`;
                    await bot.sendMessage(chatId, contactText);
                }
            }

            res.status(200).send('OK');
        } else {
            res.status(200).send('Agency Bot is running smoothly...');
        }
    } catch (error) {
        console.error("Error occured:", error);
        res.status(500).send('Error');
    }
};

import fs from 'fs';
import path from 'path';
import chalk from 'chalk';
import 'dotenv/config';
import OpenAI from 'openai';

const delay = ms => new Promise(res => setTimeout(res, ms));

export async function generateBackupPage(username, platform) {
  console.log(chalk.blue(`[1/3] Mock authenticating with ${platform.toUpperCase()} for @${username}...`));
  await delay(1500);

  const mockFollowers = Math.floor(Math.random() * (500000 - 10000 + 1)) + 10000;
  console.log(chalk.green(`Success! Pulled follower count: ${mockFollowers.toLocaleString()} followers.`));

  console.log(chalk.blue(`[2/3] Asking LLM to generate an incentivized email-capture landing page HTML...`));
  
  const apiKey = process.env.OPENAI_API_KEY;
  let htmlContent = '';

  if (!apiKey) {
    console.warn(chalk.yellow('\nWarning: OPENAI_API_KEY not found. Using fallback HTML template.'));
    htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <title>@${username}'s VIP List</title>
  <style>body { font-family: sans-serif; text-align: center; padding: 50px; }</style>
</head>
<body>
  <h1>Don't let the algorithm hide my content!</h1>
  <p>Join my VIP email list to get exclusive updates and a free gift.</p>
  <form>
    <input type="email" placeholder="Enter your email" required />
    <button type="submit">Join Now</button>
  </form>
</body>
</html>`;
  } else {
    const openai = new OpenAI({ apiKey });
    const prompt = `Generate a complete, single-file HTML landing page (with embedded CSS) for the creator "@${username}" who has ${mockFollowers.toLocaleString()} followers on ${platform.toUpperCase()}. 
The goal of this page is to act as an "anti-algorithm backup" — capturing fans' emails in exchange for a digital freebie.
Make it look modern, mobile-friendly, and persuasive. Include a form (just visual, no backend needed).`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
      });
      htmlContent = response.choices[0].message.content;
      // Strip markdown code blocks if present
      htmlContent = htmlContent.replace(/^\`\`\`html/m, '').replace(/\`\`\`$/m, '').trim();
    } catch (error) {
      console.error(chalk.red(`OpenAI API error: ${error.message}`));
      return;
    }
  }

  console.log(chalk.blue(`[3/3] Saving HTML to disk...`));
  const outputPath = path.join(process.cwd(), `backup_${username}.html`);
  fs.writeFileSync(outputPath, htmlContent, 'utf8');

  console.log(chalk.magenta(`\n=== Landing Page Generated ===`));
  console.log(chalk.green(`Saved to: ${outputPath}`));
  console.log(chalk.magenta(`==============================\n`));
}

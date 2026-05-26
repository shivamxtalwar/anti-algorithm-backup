# anti-algorithm-backup

Tired of the TikTok/IG algorithm throttling your reach? This CLI mocks pulling your follower count and uses an LLM to generate a slick, incentivized email-capture landing page (HTML+CSS) to back up your audience.

## Getting Started

1. Set your `OPENAI_API_KEY`.
2. Run the tool:
   ```bash
   node bin/cli.js <username> <platform>
   ```

## Example
```bash
node bin/cli.js "coolcreator99" "tiktok"
```

A shiny new `backup_coolcreator99.html` will be generated in your current directory!

/* Lesson notes shown under each Education video. Written from each video's own script.
   Each lesson: intro line, then sections of { h: heading, p: [paragraphs], li: [bullet points], img: picture }. */
window.SDX_EDU_NOTES = {
  "01-welcome.mp4": {
    intro: "The SDX Trade Service is a free signal group where Sam shares the exact trades he's taking, every single day. Here's how it all works.",
    sections: [
      { h: "Getting in: three steps", img: "edu/01-023.jpg",
        li: ["Sign up with our partner broker, QuoMarkets, using the link on the Brokers page.", "Fund your trading account with at least $500.", "Message the support bot (@sdxsupportbot), send your proof, and you'll get your access."] },
      { h: "Staying verified", img: "edu/01-035.jpg",
        p: ["To keep your access, your account needs to stay above $500. Support checks every Friday."],
        li: ["Balance stays above $500", "Support checks every Friday", "Your Telegram has a username", "Your full name (first and last) is on your Telegram, or you won't be verified"] },
      { h: "Live signals", img: "edu/01-049.jpg",
        p: ["Signals come through the SDX Trade Ideas channel on Telegram, and land on your dashboard at the same time. Every one has an entry, a stop loss and a take profit, sent before the trade is taken."] },
      { h: "Live every day", img: "edu/01-066.jpg",
        p: ["Sam trades live every morning from 08:00 to 10:30 UK time, and there's a full breakdown every evening at 19:00. When he goes live, you'll know straight away."] },
      { h: "Your dashboard is home base",
        p: ["Your results for the day, week, month and all time. The trade tracker. Breakdowns of every trade. The news calendar. Lot sizing. And the AI coach.", "In My Trade Tracker, tick the signals you took and log your profit or loss. Your own balance tracks itself, so you always know where you stand."] },
      { h: "Before your first trade",
        p: ["Watch the next lessons: broker setup, risk management, and how to read the tracker. Any questions, message the support bot. Welcome in."] }
    ]
  },
  "02-broker-setup.mp4": {
    intro: "In this lesson we get your broker set up, and show you exactly how to put a signal into MetaTrader 5.",
    sections: [
      { h: "1. Sign up with our link", img: "edu/02-012.jpg",
        p: ["Open the Brokers page on your dashboard and sign up to QuoMarkets using our link. Using the link matters. It's how we know you're part of the group."] },
      { h: "2. Verify your account", img: "edu/02-023.jpg",
        p: ["Upload your ID and a proof of address. It usually only takes a few minutes."] },
      { h: "3. Open a live MT5 account", img: "edu/02-030.jpg",
        p: ["Open a live MetaTrader 5 account inside QuoMarkets, and fund it with at least $500."] },
      { h: "4. Log in on MetaTrader 5", img: "edu/02-038.jpg",
        p: ["Download the MetaTrader 5 app, search for QuoMarkets as your server, and log in with the account number and password they give you."] },
      { h: "5. Send your deposit proof",
        p: ["Send your deposit proof to the support bot, and you'll get access to the trade service."] },
      { h: "Every signal, same format", img: "edu/02-048.jpg",
        p: ["Every signal follows the same format: the pair, buy or sell, the order type, the entry, the stop loss and the take profit."] },
      { h: "Buy now / sell now", img: "edu/02-062.jpg",
        p: ["If it says buy now or sell now, it's a market order. In MetaTrader, tap the plus, pick the pair, enter your lot size, add the stop loss and take profit, then tap buy or sell."] },
      { h: "Buy limit / sell limit", img: "edu/02-072.jpg",
        p: ["If it says buy limit or sell limit, it's a pending order. Change the type to the limit order, type in the entry price, then your stop loss and take profit, and tap place."] },
      { h: "Work out your lot size first", img: "edu/02-082.jpg",
        p: ["Always work out your lot size first, using the Lot Sizing calculator on the dashboard. 1% risk, every time."] },
      { h: "Check the chart", img: "edu/02-092.jpg",
        p: ["Once you're in, check that your stop loss and take profit are both showing on the chart. If either one is missing, fix it straight away."] },
      { h: "Follow the updates", img: "edu/02-102.jpg",
        p: ["Then just follow the updates in the channel: risk free, stop loss, take profit or breakeven. If you're ever unsure, ask the support bot before you do anything."] }
    ]
  },
  "03-risk-management.mp4": {
    intro: "Every signal in the SDX Trade Service follows the same format. In this lesson we break down exactly what each part means, and how to protect your account.",
    sections: [
      { h: "The pair", img: "edu/03-017.jpg",
        p: ["This is the market we're trading. Here it's XAUUSD, which is gold against the US dollar."] },
      { h: "The direction", img: "edu/03-022.jpg",
        p: ["Buy means we expect price to go up. Sell means we expect it to go down."] },
      { h: "The order type and entry", img: "edu/03-027.jpg",
        p: ["Buy now or sell now means you get in straight away, at the current price. The @ sign is the entry. That's the price we're getting in at."] },
      { h: "Stop loss (SL)", img: "edu/03-037.jpg",
        p: ["If price hits it, the trade closes and you take a small, planned loss. Never trade without it."] },
      { h: "Take profit (TP) and pips", img: "edu/03-047.jpg",
        p: ["TP is the take profit. If price gets there, the trade closes in profit.", "The numbers in brackets are pips. That's the distance from your entry to the stop loss, and from your entry to the take profit."] },
      { h: "What is a pip?", img: "edu/03-063.jpg",
        p: ["A pip is just a unit of movement. On gold, one pip is ten cents. So from 3903 down to 3896 is 68 pips."] },
      { h: "Risk vs reward", img: "edu/03-077.jpg",
        p: ["Compare the two. 68 pips of risk for 156 pips of reward is about 1 to 2.3. You're risking one to make more."] },
      { h: "Limit orders", img: "edu/03-092.jpg",
        p: ["Some signals are limit orders, like this sell limit on EURUSD. The order sits at 1.2554 and only opens if price climbs up to it. Stop loss 10 pips above, take profit 20 pips below."] },
      { h: "How much should you risk?", img: "edu/03-103.jpg",
        p: ["We recommend 1% of your account per trade. On a $1,000 account, that's $10. On $10,000, it's $100."] },
      { h: "Why 1% matters", img: "edu/03-117.jpg",
        p: ["Even good traders hit losing streaks. Five losses in a row at 1% and you're down about 5%. At 10% per trade you've lost 41%, and you'd need nearly 70% just to get back to even."] },
      { h: "Your lot size", img: "edu/03-133.jpg",
        p: ["Your lot size is what turns the stop loss into that 1%. Take this gold buy with an 87 pip stop. On $10,000, 1% is $100. Spread over 87 pips, that's about $1.15 a pip, or roughly 0.11 lots."] },
      { h: "Let the calculator do it", img: "edu/03-147.jpg",
        p: ["You don't need to do that maths yourself. Put your balance and the stop loss into the Lot Sizing calculator on the dashboard, and it works it out for you, every time."] },
      { h: "What is R?", img: "edu/03-157.jpg",
        p: ["Every result is tracked in R. 1R is whatever you risked. Hit take profit on a 1 to 2 and you make 2R. Get stopped out and you lose 1R. It works the same on any account size."] },
      { h: "What happens after a signal", img: "edu/03-207.jpg",
        p: ["The next update you'll get is one of two things: risk free, or stop loss hit.", "Risk free means price has moved in our favour, so the stop loss gets moved up to the entry. From that point the worst case is you lose nothing.", "Stop loss hit means price went against us and the trade closed for a small, planned loss of 1R. That's it. On to the next one.", "Once a trade is risk free, there are only two endings. Take profit hit and you bank the full win. Or price comes back to entry and it closes at breakeven. No loss."] },
      { h: "The five rules", img: "edu/03-218.jpg",
        li: ["Risk 1% per trade", "Always use the stop loss", "Work out your lot size every time", "Never move your stop further away", "Never chase a loss"],
        p: ["Log every trade you take in My Trade Tracker, and if you're ever unsure, ask the AI coach to check your risk. This isn't financial advice. Protect your account first, and the results will follow."] }
    ]
  },
  "04-real-vs-fake.mp4": {
    intro: "Social media is full of trading groups showing nothing but wins. So how do you tell what's real and what's fake? Here's what to look for.",
    sections: [
      { h: "Red flag 1: only showing wins", img: "edu/04-012.jpg",
        p: ["Every trader loses. If a group never posts a loss, they're hiding them."] },
      { h: "Red flag 2: results posted after the move", img: "edu/04-022.jpg",
        p: ["A screenshot of a trade that already hit take profit proves nothing. Anyone can do that."] },
      { h: "Red flag 3: lifestyle over trading", img: "edu/04-032.jpg",
        p: ["Cars, cash and watches, but no trades sent before they happen, and no live sessions."] },
      { h: "Red flag 4: promises", img: "edu/04-037.jpg",
        p: ["Guaranteed profits, or a 100% win rate. No real trader can promise that."] },
      { h: "Real trading: sent before", img: "edu/04-047.jpg",
        p: ["Every signal is sent before the trade is taken, with the entry, stop loss and take profit, so you can watch it play out."] },
      { h: "Real trading: losses posted", img: "edu/04-057.jpg",
        p: ["Losses are posted, just like the wins. Our tracker shows every trade since the first of October. Nothing deleted."] },
      { h: "Real trading: watch it live", img: "edu/04-065.jpg",
        p: ["Sam trades live every morning, so you see the decisions in real time, not just the results. And results are tracked in R, so they're honest on any account size. Not a balance screenshot."] },
      { h: "What real looks like", img: "edu/04-087.jpg",
        p: ["Real trading isn't about never losing. It's about small losses, bigger wins, and being honest about both. That's what we do here."] }
    ]
  },
  "05-trade-tracker.mp4": {
    intro: "The trade tracker shows the results from the trade service since the very first trade. Here's how to read it.",
    sections: [
      { h: "Each trade", img: "edu/05-012.jpg",
        p: ["Each trade has the month, the pair, and whether it was a win, a loss or a breakeven."] },
      { h: "Risk to reward (RR)", img: "edu/05-017.jpg",
        p: ["RR is the risk to reward. 1 to 2 means the take profit was twice as far as the stop loss."] },
      { h: "Risk per trade", img: "edu/05-022.jpg",
        p: ["Risk is the percent of the account that was risked on that trade. Most trades are 1%. Some are less."] },
      { h: "The result", img: "edu/05-027.jpg",
        p: ["Result is what the trade made, in R. A win on a 1 to 2 is +2R. A loss is -1R. A breakeven is zero."] },
      { h: "What the colours mean", img: "edu/05-041.jpg",
        li: ["Green: the take profit was hit", "Red: the stop loss was hit", "Breakeven: the trade went risk free, then came back to entry. No loss."] },
      { h: "Month by month", img: "edu/05-057.jpg",
        p: ["The monthly summary adds it all up: trades, wins, losses, breakevens and the win rate."] },
      { h: "Why % gain and R are both shown", img: "edu/05-066.jpg",
        p: ["Percent gain is what the month means for the account, using the risk on each trade. It can be lower than the R total, because some trades used less than 1% risk."] },
      { h: "Your own results", img: "edu/05-082.jpg",
        p: ["The tracker is the group's results. Your own results live in My Trade Tracker. Tick the trades you took, log your profit or loss, and your balance tracks itself.", "If you skipped a trade or changed the risk, your numbers will be different, and that's fine. Just track everything, and stay honest with yourself."] }
    ]
  }
};

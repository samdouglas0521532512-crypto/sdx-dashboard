/* Free Bootcamp lesson text (free public account). Shown under each lesson's video.
   Keyed by the lesson id in PUB_EDU (pages.js). Same format as edu-notes.js:
   intro line, then sections of { h: heading, p: [paragraphs], li: [bullet points], img: picture }. */
window.SDX_EDU_NOTES = window.SDX_EDU_NOTES || {};
Object.assign(window.SDX_EDU_NOTES, {
  "bc-1": {
    intro: "Before you learn any strategy, you need to know what you're actually trading, who's moving price and how money is made and lost. That's what Day 1 is about.",
    sections: [
      { h: "What forex is",
        p: ["Forex is the foreign exchange market. It's where one currency gets swapped for another. Banks, institutions, investors, businesses and us all trade it, and it's the biggest market in the world by a long way.",
          "Currencies are always traded in pairs. When you trade EURUSD, you're buying one currency and selling the other at the same time. If you think the euro will get stronger against the dollar, you buy. If you think it'll get weaker, you sell."] },
      { h: "Reading a pair",
        li: ["The first currency is the base. The second is the quote.", "The price tells you how much of the quote currency one unit of the base costs. EURUSD at 1.0850 means one euro costs 1.0850 dollars.", "Majors are pairs with the US dollar on one side, like EURUSD, GBPUSD and USDJPY.", "Minors are pairs without the dollar, like GBPJPY and EURGBP.", "Gold (XAUUSD) and indices like US30 and NAS100 are traded on the same platforms, so you'll see them a lot here too."] },
      { h: "Who moves price",
        p: ["Price doesn't move by itself. It moves because big players are buying and selling huge amounts. Banks, institutions, investors and businesses move significantly more money than retail traders.",
          "Our job isn't to fight them. It's to read where they're likely to push price and position ourselves with them. Everything you learn in this bootcamp is built around that idea."] },
      { h: "When the market moves",
        p: ["Forex is open 24 hours a day from Sunday night to Friday night. Price moves the most when the countries that trade it are awake and working."],
        li: ["Asia: 00:00 to 09:00 UK time. Usually slower, and it builds a range.", "London: 08:00 to 17:00. This is where the big moves of the day often start.", "New York: 13:00 to 22:00. The London and New York overlap is the busiest time of the day."] },
      { h: "Pips, lots and leverage",
        li: ["A pip is how we measure a move. On most pairs it's the fourth decimal place, so EURUSD going from 1.0850 to 1.0860 is 10 pips.", "A lot is your position size. 1.00 is a standard lot, 0.10 is a mini lot and 0.01 is a micro lot.", "Leverage lets you control a bigger position with less money. It makes wins bigger, and it makes losses bigger too. That's why risk management matters more than anything."] },
      { h: "How traders actually make money",
        p: ["Nobody wins every trade. Good traders make money because their wins are bigger than their losses and they risk the same small amount every time.",
          "We measure trades in R. 1R is the amount you risked. A win of 2R means you made twice what you risked. A loss is -1R. Thinking in R keeps it simple and works on any account size."] },
      { h: "Your homework",
        li: ["Open a free TradingView account and add EURUSD, GBPUSD and XAUUSD to your watchlist.", "Watch how price moves in the London and New York sessions this week.", "Add the free SDX indicator from the Indicator page so you're ready for Day 2."] }
    ]
  },
  "bc-2": {
    intro: "Market structure tells you which way price is going. If you can read structure, you always know whether you should be looking for buys or sells.",
    sections: [
      { h: "Highs and lows",
        p: ["Price never moves in a straight line. It moves in legs, making highs and lows as it goes.",
          "When price makes higher highs and higher lows, structure is bullish and we only look for buys. When it makes lower highs and lower lows, structure is bearish and we only look for sells."] },
      { h: "Break of structure (BOS)",
        p: ["A BOS is when price breaks past the last high in a bullish trend, or the last low in a bearish trend. It confirms the trend is carrying on.",
          "We only count a break when a candle body closes past the level. A wick through it isn't a break. That one rule keeps you out of a lot of fake moves."] },
      { h: "Strong and weak highs and lows",
        li: ["Only a BOS makes structure strong.", "In a bullish trend, the low that caused the BOS is the strong low. That's the level that has to hold for the trend to stay bullish.", "The new high that price just made is the weak high. It's weak because price is likely to come back and take it.", "In a bearish trend it's the other way round: a strong high and a weak low."] },
      { h: "Market structure shift (MSS)",
        p: ["An MSS is when the swing that caused the last BOS gets taken. In a bearish trend, that's the high that broke the last low. When that high gets taken, structure has shifted.",
          "An MSS doesn't make structure strong. It's a warning that the trend might be changing. We wait for a new BOS in the new direction to confirm it."] },
      { h: "External and internal structure",
        p: ["External structure is the main swings, the big picture. Internal structure is the smaller swings inside one leg of the external structure.",
          "An internal BOS sets an internal protected high or low. Reading both tells you the main direction and what price is doing right now inside it."] },
      { h: "Your homework",
        li: ["Open a 4H chart on any pair and mark the last BOS.", "Mark the strong and weak high or low.", "Drop to the 15 minute and mark the internal structure inside that leg.", "Check your marking against the free indicator."] }
    ]
  },
  "bc-3": {
    intro: "Liquidity is where the orders are sitting. Price moves from one pool of liquidity to the next, so knowing where it is tells you where price is likely to go.",
    sections: [
      { h: "What liquidity is",
        p: ["Every trade needs someone on the other side. Big players need lots of orders to fill their positions, so they push price into areas where those orders are sitting.",
          "Those orders are stop losses, pending orders and breakout entries. They sit above highs and below lows."] },
      { h: "Buy side and sell side",
        li: ["Buy side liquidity sits above highs. That's where sellers have their stop losses and breakout buyers have their entries.", "Sell side liquidity sits below lows. That's where buyers have their stop losses and breakout sellers have their entries."] },
      { h: "Structural liquidity",
        p: ["Not every high or low matters. We frame liquidity around market structure. The weak high in a bullish trend is liquidity, because price is likely to come back and take it.",
          "The strong low isn't a target in a bullish trend. It's the level that protects the trend. If it gets taken, structure has changed."] },
      { h: "Time-based liquidity",
        li: ["The previous day high and low.", "The previous week high and low.", "Session highs and lows, especially the Asia range before London opens."] },
      { h: "Sweeps",
        p: ["A sweep is when price runs through a high or low, takes the orders sitting there, and then comes back the other way. It's one of the clearest signs that big players have filled their orders.",
          "A sweep into a key area, followed by a break of structure the other way, is one of the strongest setups you'll see."] },
      { h: "Draws on liquidity",
        p: ["A draw on liquidity is where price is most likely heading next. In a bullish trend, the weak high above is the draw. That's usually where we take profit."] },
      { h: "Your homework",
        li: ["Mark the previous day high and low on XAUUSD.", "Mark the Asia range before London opens.", "Watch what London does with it. Does it sweep one side first?"] }
    ]
  },
  "bc-4": {
    intro: "A point of interest (POI) is the area where we look to enter. It's where big players left orders behind, so price often reacts there.",
    sections: [
      { h: "Order blocks",
        p: ["An order block is the last candle in the opposite direction before a strong move that breaks structure. In a bullish move, it's the last down candle before price pushed up and broke the high.",
          "That candle is where big players got positioned. When price comes back to it, it often reacts."] },
      { h: "Fair value gaps (FVG)",
        p: ["An FVG is a gap left by a fast move. Look at three candles: if the wick of the first candle and the wick of the third don't overlap, the space between them is the gap.",
          "Price moved so fast there that it left orders unfilled, so it often comes back to fill the gap."] },
      { h: "Which POIs count",
        li: ["Only POIs from the leg that caused the break. If the move up broke structure, the POIs from that move are the ones we care about.", "Never from the leg that pushes into an MSS.", "In bullish structure, only POIs in discount. In bearish structure, only POIs in premium. You'll learn premium and discount on Day 5."] },
      { h: "Reaction points",
        p: ["A POI is a reaction point, not a guarantee. We don't just buy because price touched an order block. We wait for price to show us it's reacting, then we look for our entry."] },
      { h: "Your homework",
        li: ["Find the last BOS on a 15 minute chart.", "Mark the order block and any FVG in the leg that caused it.", "Watch whether price comes back to them and how it reacts."] }
    ]
  },
  "bc-5": {
    intro: "Premium and discount tell you whether price is cheap or expensive inside the current range. It's how we decide which POIs are worth trading.",
    sections: [
      { h: "Premium and discount",
        p: ["Take the last BOS range, from the strong low to the high (or the strong high to the low), and split it in half at the 50%.",
          "Everything above 50% is premium. Everything below 50% is discount. In bullish structure we want to buy in discount. In bearish structure we want to sell in premium."] },
      { h: "Which range to use",
        li: ["Always the last BOS range.", "Premium and discount are never taken from an MSS range. They stay on the last BOS range until another BOS confirms the new trend.", "Use the external range for the main picture and the internal range for your entry."] },
      { h: "Putting an entry together",
        li: ["1. Structure: what's the direction? Only trade with it.", "2. Location: is price in discount for buys, or premium for sells?", "3. POI: is there an order block or FVG there from the leg that caused the break?", "4. Confirmation: drop down a timeframe and wait for a BOS in your direction from the POI.", "5. Entry, stop loss and target: stop loss beyond the POI, target the draw on liquidity."] },
      { h: "Stop loss and target",
        p: ["Your stop loss goes where the trade idea is wrong, usually just past the POI or the swing that made your confirmation.",
          "Your target is the liquidity. In a bullish trade, that's normally the weak high. One entry, one stop loss and one target. Keep it simple."] },
      { h: "Your homework",
        li: ["Find two setups on past price that tick all five steps.", "Log them in your Trade Journal with the setup, the confluences and the R they would have made, so you start building your own data."] }
    ]
  },
  "bc-6": {
    intro: "A good strategy with bad risk management still blows accounts. This lesson is about keeping you in the game long enough to get good.",
    sections: [
      { h: "Risk the same every trade",
        p: ["Pick a small amount to risk on every trade, like 0.5% or 1% of your account, and stick to it. Win or lose, the next trade gets the same risk.",
          "Use the Lot Size Calculator in your Tool Kit to work out your lot size every single time. Don't guess it."] },
      { h: "Why it matters",
        li: ["At 1% risk, ten losses in a row is about a 10% drawdown. You can recover from that.", "At 10% risk, three or four losses can wipe out a third of your account.", "Losing streaks happen to everyone. Small risk is what gets you through them."] },
      { h: "Prop firms",
        p: ["A prop firm gives you a funded account if you pass their challenge. They have a daily loss limit and a max drawdown, and breaking either one fails the account.",
          "Use the Prop Firm Calculator in your Tool Kit to see how many losses in a row you can take before you fail, and adjust your risk to fit."] },
      { h: "Your mindset",
        li: ["Only trade your setup. No setup, no trade.", "Don't revenge trade after a loss.", "Don't move your stop loss further away.", "Take breaks when you're tired or frustrated."] },
      { h: "Your routine from here",
        li: ["Before the session: check the news calendar, mark structure, liquidity and POIs.", "During the session: only take trades that tick every step from Day 5.", "After the session: log every trade in your journal, with the grade, how you felt and any mistakes.", "Every week: look at your Stats tab and find what's working and what isn't."] },
      { h: "What's next",
        p: ["You've got the full foundation now. The best next step is to watch the setups play out live. Join the free Trade Service to see the exact trades I take, and when you're ready for the full journal, 1-1 calls and the complete education, look at the Elite Pack."] }
    ]
  }
});

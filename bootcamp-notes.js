/* Free Bootcamp lesson text (free public account). Shown under each lesson's video.
   Keyed by the lesson id in PUB_EDU (pages.js). Same format as edu-notes.js:
   intro line, then sections of { h: heading, p: [paragraphs], li: [bullet points], img: picture }. */
window.SDX_EDU_NOTES = window.SDX_EDU_NOTES || {};
Object.assign(window.SDX_EDU_NOTES, {
  "bc-1": {
    "intro": "Forex is the biggest financial market in the world. It’s where currencies are bought and sold 24 hours a day, 5 days a week. Price is moved by banks, institutions, businesses and traders like us, and every move happens for a reason. Before you start trading, you need to understand how the market works and what moves the market",
    "sections": [
      {
        "h": "WHAT IS FOREX",
        "li": [
          "Forex -> Foreign Exchange -> swapping one currency for another",
          "Biggest market in the world  -> trillions traded every day",
          "Open 24 hours a day  -> 5 days a week (Sunday night to Friday night)",
          "No central exchange  -> traded between banks, brokers and traders all over the world"
        ]
      },
      {
        "h": "WHO MOVES PRICE",
        "li": [
          "There are 5 main groups moving the market:",
          "Central Banks -> set interest rates -> biggest influence",
          "Commercial Banks -> trade huge amounts for themselves and their clients",
          "Hedge Funds / Institutions -> big money, big positions",
          "Businesses -> swap currency to pay for goods abroad",
          "Retail Traders -> us -> smallest part of the market",
          "Big money moves price -> we follow it, we don’t fight it"
        ]
      },
      {
        "h": "CURRENCY PAIRS",
        "li": [
          "Currencies are always traded in pairs -> EUR/USD",
          "First currency -> Base",
          "Second currency -> Quote",
          "EUR/USD going up -> EUR getting stronger against USD",
          "EUR/USD going down -> EUR getting weaker against USD",
          "There are 3 types of pairs:",
          "Majors -> pairs with USD -> EUR/USD, GBP/USD, USD/JPY -> tightest spreads",
          "Minors -> no USD -> EUR/GBP, GBP/JPY",
          "Exotics -> a major currency with a smaller economy -> USD/TRY -> wide spreads, avoid",
          "We stick to the majors"
        ]
      },
      {
        "h": "WHAT MOVES THE MARKET",
        "li": [
          "Interest rates -> higher rates usually means a stronger currency",
          "Inflation -> how fast prices are rising",
          "Jobs data -> NFP, unemployment",
          "GDP -> how well the economy is doing",
          "Politics and big world events -> elections, wars, trade deals",
          "All of this comes out on the economic calendar -> check it every morning",
          "Red folder news -> high impact -> expect big moves"
        ]
      },
      {
        "h": "FUNDAMENTAL VS TECHNICAL",
        "li": [
          "Fundamental Analysis -> news, economics, interest rates -> WHY price moves",
          "Technical Analysis -> reading the chart -> WHERE and WHEN price moves",
          "We are technical traders -> we use the news to stay safe, not to pick trades"
        ]
      },
      {
        "h": "BUY AND SELL",
        "li": [
          "Buy (Long) -> you think price is going up",
          "Sell (Short) -> you think price is going down",
          "You can make money in both directions"
        ]
      },
      {
        "h": "PIPS, LOTS AND SPREAD",
        "li": [
          "Pip -> smallest normal price move -> 1.1000 to 1.1001 = 1 pip",
          "Lot -> size of your trade",
          "1.00 lot -> standard -> around $10 a pip on USD pairs",
          "0.10 lot -> mini -> around $1 a pip",
          "0.01 lot -> micro -> around $0.10 a pip",
          "Spread -> gap between the buy price and the sell price -> the broker’s cut",
          "Every trade starts slightly in minus because of the spread"
        ]
      },
      {
        "h": "LEVERAGE",
        "li": [
          "Leverage -> lets you control a bigger trade with less money",
          "1:30 -> $1,000 controls $30,000",
          "Bigger wins AND bigger losses",
          "Leverage is a tool -> risk management is what keeps you safe"
        ]
      },
      {
        "h": "ORDER TYPES",
        "li": [
          "Market Order -> get in now at the current price",
          "Buy Limit -> buy lower than the current price",
          "Sell Limit -> sell higher than the current price",
          "Buy Stop -> buy higher than the current price",
          "Sell Stop -> sell lower than the current price"
        ]
      },
      {
        "h": "STOP LOSS AND TAKE PROFIT",
        "li": [
          "Stop Loss -> where you get out if you’re wrong -> EVERY trade has one",
          "Take Profit -> where you get out and get paid",
          "Plan both before you enter -> never move your stop further away"
        ]
      },
      {
        "h": "TRADING SESSIONS (UK TIME)",
        "li": [
          "Asian Session -> roughly 12am to 9am -> quieter",
          "London Session -> roughly 8am to 5pm -> big volume",
          "New York Session -> roughly 1pm to 10pm -> big volume",
          "London / New York overlap -> 1pm to 5pm -> most movement of the day",
          "Exact times shift when the clocks change -> check your session indicator"
        ]
      },
      {
        "h": "TRADING STYLES",
        "li": [
          "Scalping -> in and out within minutes",
          "Day Trading -> trades opened and closed the same day",
          "Swing Trading -> trades held for days to weeks",
          "Pick the one that fits your life"
        ]
      },
      {
        "h": "RISK AND PSYCHOLOGY",
        "li": [
          "Risk a small % of your account on every trade -> 1%",
          "Losses are part of the business -> keep them small",
          "Fear -> makes you close good trades early",
          "Greed -> makes you overtrade and risk too much",
          "Revenge -> makes you chase losses",
          "Follow the plan -> journal every trade"
        ]
      }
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

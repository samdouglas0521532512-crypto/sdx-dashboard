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
        ],
        "img": [
          "edu/bootcamp/d1-who-moves-price.jpg"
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
        ],
        "img": [
          "edu/bootcamp/d1-currency-pair.jpg"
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
        ],
        "img": [
          "edu/bootcamp/d1-economic-calendar.jpg"
        ]
      },
      {
        "h": "FUNDAMENTAL VS TECHNICAL",
        "li": [
          "Fundamental Analysis -> news, economics, interest rates -> WHY price moves",
          "Technical Analysis -> reading the chart -> WHERE and WHEN price moves",
          "We are technical traders -> we use the news to stay safe, not to pick trades"
        ],
        "img": [
          "edu/bootcamp/d1-fundamental-vs-technical.jpg"
        ]
      },
      {
        "h": "BUY AND SELL",
        "li": [
          "Buy (Long) -> you think price is going up",
          "Sell (Short) -> you think price is going down",
          "You can make money in both directions"
        ],
        "img": [
          "edu/bootcamp/d1-long-and-short.jpg"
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
        ],
        "img": [
          "edu/bootcamp/d1-pips-lots-spread.jpg"
        ]
      },
      {
        "h": "LEVERAGE",
        "li": [
          "Leverage -> lets you control a bigger trade with less money",
          "1:30 -> $1,000 controls $30,000",
          "Bigger wins AND bigger losses",
          "Leverage is a tool -> risk management is what keeps you safe"
        ],
        "img": [
          "edu/bootcamp/d1-leverage.jpg"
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
        ],
        "img": [
          "edu/bootcamp/d1-order-types.jpg"
        ]
      },
      {
        "h": "STOP LOSS AND TAKE PROFIT",
        "li": [
          "Stop Loss -> where you get out if you’re wrong -> EVERY trade has one",
          "Take Profit -> where you get out and get paid",
          "Plan both before you enter -> never move your stop further away"
        ],
        "img": [
          "edu/bootcamp/d1-sl-and-tp.jpg"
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
        ],
        "img": [
          "edu/bootcamp/d1-forex-sessions.jpg",
          "edu/bootcamp/d1-sessions-on-chart.jpg"
        ]
      },
      {
        "h": "TRADING STYLES",
        "li": [
          "Scalping -> in and out within minutes",
          "Day Trading -> trades opened and closed the same day",
          "Swing Trading -> trades held for days to weeks",
          "Pick the one that fits your life"
        ],
        "img": [
          "edu/bootcamp/d1-trading-styles.jpg"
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
        ],
        "img": [
          "edu/bootcamp/d1-three-enemies.jpg"
        ]
      }
    ]
  },
  "bc-2": {
    "intro": "Market structure is the highs and lows price makes. It's the first thing we read on any chart, because it tells you which way price is moving and who's in control. In this lesson you'll learn how to mark structure properly, what a real break of structure is, how to spot a trend change, and how to tell strong structure from weak structure. We then go through internal and external structure, premium and discount and put it all together into a step-by-step framework and a trade plan you can use every session.",
    "sections": [
      {
        "h": "WHAT MARKET STRUCTURE IS",
        "li": [
          "Market structure -> the highs and lows price makes",
          "Direction -> tells you which way price is moving",
          "Control -> tells you if buyers or sellers are in charge",
          "Flow -> keeps you trading with the market, not against it",
          "Entries -> shows you where to get in",
          "Stop and target -> gives you a clear place for both",
          "Warning signs -> shows you when things are starting to change"
        ],
        "img": [
          "edu/bootcamp/d2-what-is-structure.jpg"
        ]
      },
      {
        "h": "BASIC MARKET STRUCTURE",
        "li": [
          "Bullish -> higher highs and higher lows -> uptrend",
          "Bearish -> lower highs and lower lows -> downtrend",
          "Ranging -> price stuck between a high and a low -> no clear direction",
          "Entry areas -> the higher low in an uptrend, the lower high in a downtrend",
          "We always mark structure from the wicks"
        ],
        "img": [
          "edu/bootcamp/d2-basic-structure.jpg"
        ]
      },
      {
        "h": "BREAK OF STRUCTURE",
        "li": [
          "Break of structure (BOS) -> a candle close past the last high or low",
          "Uptrend -> candle closes above the previous high",
          "Downtrend -> candle closes below the previous low",
          "The close is what matters -> the close shows the move is real",
          "Wick through the level, close back inside -> fractal break of structure",
          "Fractal break -> we class it as a failed break -> price tried to break the level but couldn't hold it",
          "Failed breaks -> a more advanced topic -> we go through them properly later in the education",
          "A break of structure needs a candle close"
        ],
        "img": [
          "edu/bootcamp/d2-bos-candle-close.jpg"
        ]
      },
      {
        "h": "TREND CHANGES",
        "li": [
          "A trend changes -> when price stops doing what it's expected to do",
          "Bullish trend change -> price breaks the last lower high with a body close",
          "Bearish trend change -> price breaks the last higher low with a body close",
          "No break yet -> the old trend is still in play"
        ],
        "img": [
          "edu/bootcamp/d2-trend-changes.jpg"
        ]
      },
      {
        "h": "WEAK VS STRONG STRUCTURE",
        "li": [
          "Strong high or low -> caused a break of structure",
          "Strong lows -> make the higher highs",
          "Strong highs -> make the lower lows",
          "Weak high or low -> hasn't broken anything -> these are the ones that get targeted",
          "We buy or sell from strong structure and target weak structure"
        ],
        "img": [
          "edu/bootcamp/d2-weak-vs-strong.jpg"
        ]
      },
      {
        "h": "INTERNAL VS EXTERNAL STRUCTURE",
        "li": [
          "External structure -> the main structure -> boxed in by the external high and external low",
          "Internal structure -> everything inside that high and low",
          "Internal -> shows the pullbacks inside the bigger move",
          "External -> gives the biggest and strongest moves"
        ],
        "img": [
          "edu/bootcamp/d2-internal-vs-external.jpg"
        ]
      },
      {
        "h": "PREMIUM & DISCOUNT",
        "li": [
          "Take the range -> swing low to swing high -> find the 50%",
          "Above the 50% -> premium -> expensive",
          "Below the 50% -> discount -> cheap",
          "We buy in discount and sell in premium -> never the other way round"
        ]
      }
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
  },
  "bc-idm": {
    "intro": "The IDM (inducement) entry model is the model I built when I was starting out, to flip accounts and pass fundeds quickly. It's high trade frequency and high win rate, which makes it perfect for beginners. In this lesson you'll learn how the model uses everything from the last four days: structure to build the idea, points of interest to find the zone and liquidity to get a precise entry. We go through the full entry, when a setup isn't valid, bullish and bearish examples and live examples on gold. We also take a first look at the free indicator and the free dashboard.",
    "sections": [
      {
        "h": "PROOF IT WORKS",
        "li": [
          "Every trade is sent to the group live -> no screenshots after the fact",
          "QTX gold results July to December -> over 127.4R in six months",
          "Think about that at 2-3% risk per trade",
          "The model works because it's based on market mechanics"
        ],
        "img": [
          "edu/bootcamp/d5-results-tracker.jpg"
        ]
      },
      {
        "h": "WHY A HIGH WIN RATE MODEL",
        "li": [
          "Confidence -> the biggest thing beginners struggle with",
          "Confidence comes from applying a simple framework that pays you, not watching someone else win",
          "More trades -> more chances to learn the market",
          "Win rate -> around 60-70%",
          "Risk to reward -> 1:1 to 1:2",
          "No crazy losing streaks -> the most annoying thing will be breakevens",
          "Easier to pass accounts, scale accounts and keep your emotions in check"
        ]
      },
      {
        "h": "START ON THE HIGH TIME FRAME",
        "li": [
          "High time frame -> gives us the picture and the idea",
          "Mark the break of structure -> this gives us our trading range (the high and the low)",
          "Price taps a high time frame POI after the break -> we expect a pullback",
          "The internal pullback goes to EQ -> the 50% of the range",
          "Most traders only trade the big moves -> we also catch the move down to EQ"
        ],
        "img": [
          "edu/bootcamp/d5-htf-range.jpg"
        ]
      },
      {
        "h": "CONFIRMING THE INTERNAL PULLBACK",
        "li": [
          "Green liquidity taken -> market structure shift (MSS) on the lower time frame",
          "MSS on its own -> not confirmed, no trade yet",
          "Break of structure after the MSS -> the internal pullback is confirmed",
          "Now we're confident price is heading to EQ -> this is where we start setting up entries"
        ],
        "img": [
          "edu/bootcamp/d5-internal-pullback.jpg"
        ]
      },
      {
        "h": "THE INDUCEMENT",
        "li": [
          "Inducement -> getting someone to do something by offering them a reward",
          "Price breaks and makes a little pullback -> early traders jump in",
          "Fib traders, FVG traders, anyone entering early -> their stops sit above the high",
          "Strong (protected) structure -> doesn't get used as liquidity",
          "The little high from the pullback -> that's the liquidity",
          "We don't want to be the liquidity -> we wait for the sweep",
          "Best inducement -> liquidity price creates itself, then sweeps -> not old liquidity"
        ],
        "img": [
          "edu/bootcamp/d5-inducement.jpg"
        ]
      },
      {
        "h": "THE ENTRY",
        "li": [
          "1. 5 minute break of structure",
          "2. Inducement -> price sweeps the liquidity",
          "3. Into a point of interest -> premium for sells, discount for buys",
          "4. Enter on the candle close from the POI",
          "5. Stop loss -> at the protected high (sells) or protected low (buys)",
          "6. Take profit -> the low / high, or a fixed 1-2R",
          "Passing or flipping accounts -> I take 1R, 1.5R or 2R",
          "Don't force it -> no sweep, no trade, move on to the next structure"
        ],
        "img": [
          "edu/bootcamp/d5-bullish-diagram.jpg"
        ]
      },
      {
        "h": "WHEN THE IDEA CHANGES",
        "li": [
          "Red, orange and green -> our internal pullback liquidity",
          "Green -> the shift",
          "Orange -> sits around the 50% level (EQ)",
          "Orange gets hit -> we're at EQ, so no more sells",
          "Red gets taken -> we start looking for buys",
          "Same model in the other direction -> MSS, BOS, inducement, POI, entry"
        ],
        "img": [
          "edu/bootcamp/d5-idea-changes.jpg"
        ]
      },
      {
        "h": "BEARISH EXAMPLE",
        "li": [
          "Exact same model, just flipped",
          "Break of structure -> gives us the high and the low",
          "Tap into a POI -> the internal pullback can start",
          "Green taken -> MSS -> 5 minute BOS",
          "Fake out leg -> price pulls back to tempt early traders in",
          "Early traders get swept -> POI tap -> enter on the candle close",
          "Target the high or a fixed R"
        ],
        "img": [
          "edu/bootcamp/d5-bearish-diagram.jpg"
        ]
      },
      {
        "h": "VALID POINTS OF INTEREST",
        "li": [
          "A POI has to break structure -> no break, not valid",
          "A POI needs a liquidity sweep or a break of structure",
          "Break and sweep together -> even better",
          "Always ask -> what's the story behind this POI?"
        ],
        "img": [
          "edu/bootcamp/d5-valid-poi.jpg"
        ]
      },
      {
        "h": "THE CONTEXT IS WHAT PAYS",
        "li": [
          "The entry model is the easy part",
          "The context is what gets you paid -> structure, liquidity and points of interest",
          "The entry model on its own won't work",
          "Mark the context first, then let the entry model do the rest"
        ]
      },
      {
        "h": "FREE INDICATOR",
        "li": [
          "Built to be like having me marking your charts for you",
          "Marks structure, points of interest, inducements and liquidity sweeps",
          "Only shows POIs in discount for buys and premium for sells",
          "Also marks -> internal and external structure, 50% of the range, order blocks, FVGs, BPRs, flip zones, sessions and previous day levels",
          "Works on all time frames",
          "Completely free -> find it on the Indicator page"
        ],
        "img": [
          "edu/bootcamp/d5-free-indicator.jpg"
        ]
      },
      {
        "h": "FREE DASHBOARD",
        "li": [
          "Built to be useful, not to look good",
          "Trade journal -> win rate, total R, average per trade, did you follow your plan, emotional and financial journal",
          "Free bootcamp -> every lesson with the video and full notes",
          "News calendar -> what each event is, what happens if it comes in higher or lower, and which pairs it moves",
          "Lot size and prop firm calculators",
          "QTX members -> custom lot size on every trade sent, trade trackers and trade breakdowns",
          "Trade review -> send in your trade and I review it personally",
          "AI coach -> built on 36-40 hours of my own trainings, so it answers the way I would"
        ],
        "img": [
          "edu/bootcamp/d5-dashboard-home.jpg",
          "edu/bootcamp/d5-news-calendar.jpg",
          "edu/bootcamp/d5-trade-tracker.jpg",
          "edu/bootcamp/d5-trade-review.jpg",
          "edu/bootcamp/d5-ai-coach.jpg"
        ]
      },
      {
        "h": "LIVE EXAMPLES",
        "li": [
          "5 minute break -> mark the weak and strong high or low",
          "Trade from the strong side towards the weak side",
          "Wait for the inducement -> price creates liquidity, then sweeps it",
          "Find the POI in premium (sells) or discount (buys)",
          "Candle close entry, stop at the protected high or low, target the liquidity",
          "No sweep -> no trade -> move on"
        ],
        "img": [
          "edu/bootcamp/d5-live-1.jpg",
          "edu/bootcamp/d5-live-2.jpg",
          "edu/bootcamp/d5-live-3.jpg"
        ]
      },
      {
        "h": "YOUR HOMEWORK",
        "li": [
          "Find five IDM setups on past gold charts",
          "Check each one ticks every step -> break, inducement, POI, candle close",
          "Log them in your Trade Journal with the R they would have made"
        ]
      }
    ]
  }
});

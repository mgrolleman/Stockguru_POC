(function(){

  var SECTIONS = [
    {
      title:"Finance basics",
      sub:"What you actually own",
      learnMore:"Imagine buying a single share of a company you believe in. That purchase makes you a tiny owner — not a lender, not a customer, an actual owner. If the company thrives, profits can come back to you as dividends, and the value of your slice can grow. If it struggles, your slice can shrink in value, and if it goes under, owners are the last to get anything back, well behind lenders and bondholders. That's the trade at the heart of investing: as an owner you take on more risk than a lender does, but you also get to share directly in the upside with no ceiling on how well things can go. Every time you check a stock price, you're seeing what the market currently thinks your slice of that business is worth — a number that shifts constantly as new information arrives, but one that doesn't erase your ownership. Understanding that distinction — owner versus lender — is the single most useful mental model for everything else you'll learn about investing.",
      questions:[
        {
          q:"When you buy a share of stock, what are you actually buying?",
          options:["A small ownership stake","A loan to the company","A guaranteed yearly dividend payment","A seat on the board"],
          correct:0,
          explain:"A share represents partial ownership of a company. As an owner, you're entitled to a slice of its profits and assets — though never a guaranteed one."
        },
        {
          q:"If a stock you own goes up in price, what does that mean for you?",
          options:["Your shares are worth more on paper — you only earn real money once you sell","The company sends you a cash bonus","Nothing, until the company makes an announcement","The extra money is automatically transferred to your bank account within a few days"],
          correct:0,
          explain:"A rising price only means your shares are worth more on paper — that's called an \u201Cunrealized\u201D gain. You only actually make money once you sell your shares again on a platform; only then does it become real, realized profit."
        },
        {
          q:"What is a dividend?",
          options:["A portion of company profit paid to shareholders","The price you pay for a share","A fee that brokers charge for every trade you make","A tax on stock market gains"],
          correct:0,
          explain:"Not every company pays one — many reinvest profits into growth instead. When they do, it's cash paid straight to shareholders, usually every quarter."
        },
        {
          q:"What is the stock market, in plain terms?",
          options:["A single building where stocks are printed","A government agency that decides daily stock prices","A marketplace where investors buy and sell shares","A savings account for company profits"],
          correct:2,
          explain:"It's a network of exchanges — like the NYSE or Nasdaq — where buyers and sellers agree on a price for shares, all day, every trading day."
        },
        {
          q:"If a company's stock price drops, what happens to your shares?",
          options:["You still own the same number of shares, just worth less","The company takes them back","They're automatically sold and converted to cash in your account","You owe the company money"],
          correct:0,
          explain:"Ownership doesn't change with price. You still hold the same shares — their market value has just fallen, on paper, until you sell."
        }
      ],
      intermediate:[
        {
          q:"If a company goes bankrupt, where do common shareholders rank in getting paid back?",
          options:["First, before all creditors","At the same time as employees' wages","After bondholders and other creditors are paid","Shareholders are guaranteed a fixed payout every quarter"],
          correct:2,
          explain:"Common shareholders sit last in line — bondholders and other creditors get paid first, part of why stocks carry more risk than bonds."
        },
        {
          q:"What does it mean if a company issues \u201Cpreferred stock\u201D?",
          options:["A special class of stock that only company insiders, founders and employees are allowed to buy","A stock that can't lose value","Shares with typically fixed dividends and priority over common stock, but no voting rights","A guaranteed loan"],
          correct:2,
          explain:"Preferred shares sit between bonds and common stock — steadier income and priority in a payout, but usually you give up a vote."
        }
      ],
      advanced:[
        {
          q:"A stock buyback (share repurchase) typically does what to existing shareholders?",
          options:["Reduces shares outstanding, so each remaining share is a bigger slice of the company","Has no effect on ownership","Forces them to sell","Dilutes their ownership, because the company now has fewer shares to spread value over"],
          correct:0,
          explain:"By retiring shares, a company shrinks the share count — so each remaining share represents a slightly bigger slice of the company."
        }
      ]
    },
    {
      title:"How markets move",
      sub:"Price, sentiment, scale",
      learnMore:"Prices don't move because of some fixed formula — they move because millions of buyers and sellers are constantly re-negotiating what a company is worth, in real time, based on new information, expectations, and mood. A run of optimism and rising prices is called a bull market; a sustained slide is a bear market. Somewhere between the two sits ordinary daily noise: volatility, the natural up-and-down wobble of any actively traded asset. None of this is meaningless randomness — it reflects genuine disagreement about the future. A stock's price today already contains everyone's best guess about tomorrow's earnings, so news only moves the price when it changes that guess. That's why even \u201Cgood\u201D news can send a price down, if it wasn't quite as good as everyone secretly expected. Zoom out far enough, across an index like the S&P 500 tracking hundreds of companies at once, and the day-to-day noise smooths into a longer story — one that has, historically, tended to trend upward over long stretches of time, even though no single day is ever guaranteed.",
      questions:[
        {
          q:"What's a \u201Cbull market\u201D?",
          options:["A market only for commodities","A period of falling prices","A period of rising prices and optimism","A single day of exceptionally high trading volume"],
          correct:2,
          explain:"Bull markets are sustained upswings, usually tied to growth and confidence. A bear market is its counterpart — a sustained downturn."
        },
        {
          q:"What mainly determines a stock's price at any moment?",
          options:["A fixed number set by the exchange","The average price over the last decade","The price the company's founders set on its first day","What buyers will pay and sellers will accept"],
          correct:3,
          explain:"Prices move on supply and demand, moment to moment — shaped by earnings, news, and shifting expectations about the future."
        },
        {
          q:"What does \u201Cvolatility\u201D mean in investing?",
          options:["How many shares are available to buy","How often a company changes its name","The total value of a company's outstanding shares","How much a price swings up and down over time"],
          correct:3,
          explain:"A volatile stock swings sharply in price; a stable one moves gradually. Higher volatility usually means higher risk — and higher potential reward."
        },
        {
          q:"What is a stock market index, like the S&P 500?",
          options:["A price ceiling that the government sets on stocks","The stock of a single large company","A basket tracking many stocks together","A type of bond"],
          correct:2,
          explain:"An index bundles many stocks — the S&P 500 tracks roughly 500 large U.S. companies — to give a snapshot of \u201Cthe market,\u201D not just one stock."
        },
        {
          q:"A company's \u201Cmarket cap\u201D is calculated as:",
          options:["Share price \u00D7 total number of shares","Annual profit ÷ the dividend yield of the year","Revenue minus expenses","Total employees \u00D7 average salary"],
          correct:0,
          explain:"Market capitalization is the value the market assigns a company — a $50 share price with 2 billion shares outstanding is a $100 billion market cap."
        }
      ],
      intermediate:[
        {
          q:"What's a \u201Ccorrection\u201D in market terminology?",
          options:["A change in a company's earnings report","A 10%+ drop from a recent high","Any single down day","An adjustment to a stock's ticker symbol"],
          correct:1,
          explain:"A correction is a decline of roughly 10% or more from a recent peak — smaller and more common than a full bear market."
        },
        {
          q:"Why can a stock keep falling even after strong earnings?",
          options:["The exchange fixes the price for a day","It's illegal for a stock to fall after a company reports good earnings","The results still missed what the market had already priced in","Earnings never affect price"],
          correct:2,
          explain:"Prices react to results versus expectations, not results in isolation — even \u201Cgood\u201D earnings can miss a high bar and send a stock down."
        },
        {
          q:"When a central bank raises interest rates to fight inflation, what does that typically do to stock prices?",
          options:["Stock prices usually rise, since higher rates mean businesses earn much more on their cash","Stock prices often fall, since borrowing gets pricier and future profits are worth less","Interest rates only affect bond prices, never stocks","Stock prices are completely unaffected by interest rates"],
          correct:1,
          explain:"Higher rates raise borrowing costs for companies and consumers, and make future profits worth less in today's money — both tend to weigh on stock valuations, which is why markets often react negatively to rate hikes."
        },
        {
          q:"What does “competitor risk” mean when you look at a stock?",
          options:["Rivals can win over its customers and squeeze its profits", "The chance that the company's top managers leave to work for a rival firm", "The risk that a competitor's share price rises faster than the company's own price", "The fee a company pays to compete with other companies listed on the same exchange"],
          correct:0,
          explain:"Competitor risk is how easily others can take a company's place. Firms with a strong brand, patents or loyal customers are harder to replace. In Guide, this is the Competitor risk step."
        },
        {
          q:"Why is it smarter to compare stocks within the same industry than across industries?",
          options:["Stocks in different industries are not allowed to be listed on the same exchange", "Industries with more famous brands always have the highest share prices, whatever their profits", "Normal P/E and margin levels differ per industry, so similar companies compare fairly", "Comparing within one industry is a legal requirement for anyone who invests"],
          correct:2,
          explain:"A bank and a software firm have very different profit margins and valuations, so a “cheap” P/E means little across industries. That's why Guide starts by asking you to pick an industry."
        },
        {
          q:"What does an analyst consensus like “Buy” or “Hold” tell you?",
          options:["A promise from the stock exchange itself that the share price will rise", "The share of all investors who already own the stock and plan to keep it", "A rating from the government that decides whether you may buy the stock", "The combined opinion of analysts, which can still be wrong"],
          correct:3,
          explain:"The consensus is the combined opinion of professional analysts. A Hold or Sell is a warning sign, but analysts are often wrong, so it should never be the only reason to decide. In Guide, this feeds the Future outlook step."
        }
      ],
      advanced:[
        {
          q:"What does the Consumer Confidence Index measure, and why do investors watch it?",
          options:["How confident central bankers feel about their own interest rate policies","How optimistic households feel about the economy and their finances","The stock market's overall trading volume","How many new companies are listed on an exchange"],
          correct:1,
          explain:"It's a survey-based gauge of household optimism. Since consumer spending drives a large share of economic activity, a rising index often hints at stronger future spending — and a falling one can be an early warning sign."
        },
        {
          q:"In the Eurozone, which institution sets the main interest rate that ripples through European borrowing costs?",
          options:["The European Central Bank (ECB)","The national government of each country individually","The London Stock Exchange","Individual commercial banks, independently of each other"],
          correct:0,
          explain:"The ECB sets the benchmark interest rate for the euro area. Its decisions influence everything from mortgage rates to how expensive it is for companies to borrow and invest."
        },
        {
          q:"In the 2008 financial crisis, a wave of mortgage defaults badly damaged major banks. What generally happens to stock prices during this kind of systemic crisis?",
          options:["Prices stay completely flat, since crises don't affect the stock market","Only bank stocks are affected; every other sector is untouched","Prices tend to fall sharply, as fear and forced selling spread","Prices spike upward on the uncertainty"],
          correct:2,
          explain:"2008 saw broad, sharp declines — not just in bank stocks. Fear and forced selling tend to spread across nearly every sector during a systemic financial crisis, not just the one at the center of it."
        },
        {
          q:"If a country unexpectedly reports much higher unemployment than economists forecast, what's the typical initial reaction in the stock market?",
          options:["Stock prices are never affected by employment data","Prices often fall, since it signals a weakening economy and lower spending","It only affects the currency, never stocks","Prices usually rise, since fewer people working means lower costs for companies"],
          correct:1,
          explain:"Weak employment data suggests the economy may be slowing, which can mean lower consumer spending and weaker company earnings ahead — a combination markets typically price in quickly, and negatively."
        }
      ]
    },
    {
      title:"Reading the numbers",
      sub:"The vocabulary of a quote",
      learnMore:"Every stock quote hides a small vocabulary that turns a raw price into something you can actually reason about. A P/E ratio tells you how many dollars investors are paying for each dollar of a company's current profit — a rough shorthand for whether a stock looks expensive or cheap relative to its earnings. EPS breaks total profit down to a per-share basis, so you can compare a giant company to a tiny one on equal footing. Dividend yield reframes a company's payout as a percentage of its share price, so a $2 dividend means something different on a $20 stock than on a $200 one. None of these numbers hands you a verdict on their own — a low P/E might be a bargain, or it might be the market quietly pricing in real trouble ahead. They're tools for asking better questions, not answers in themselves. And when you're ready to act on what you've found, the type of order matters too: a market order trades speed for certainty of price, while a limit order lets you name your price and wait.",
      questions:[
        {
          q:"What does a stock's P/E (price-to-earnings) ratio tell you?",
          options:["The dividend paid per share","How many of the company's shares are traded per day on the exchange","The company's total debt","How much investors pay for each dollar of the company's profit"],
          correct:3,
          explain:"A P/E of 20 means investors are paying $20 for every $1 of annual earnings — a rough gauge of whether a stock looks expensive relative to its profits."
        },
        {
          q:"What is EPS (earnings per share)?",
          options:["Total profit divided by the number of shares outstanding","The exchange fee per trade","A company's total revenue","The price you pay today to buy one single share of the company"],
          correct:0,
          explain:"EPS translates total profit into a per-share figure, making it easier to compare profitability across companies of very different sizes."
        },
        {
          q:"What's the difference between a market order and a limit order?",
          options:["Market orders execute at once at the current price; limit orders only at a price you set","They're two names for the same type of order, used by different brokers around the world","Limit orders are only for selling","Market orders can only be placed once a day"],
          correct:0,
          explain:"A market order prioritizes speed — you get the current price. A limit order prioritizes price — it only fills at the level you specify."
        },
        {
          q:"Why does compound interest matter so much for long-term investors?",
          options:["It only applies to bonds","It guarantees a fixed rate every year","Returns earn returns on top of returns, so growth accelerates","It doesn't — it's only relevant to savings accounts and bonds"],
          correct:2,
          explain:"Reinvested gains generate their own gains. Over decades, that compounding effect often drives more wealth than the amount originally invested."
        },
        {
          q:"What does dividend yield measure?",
          options:["The tax rate on dividend income","The total dollar amount a company pays in dividends","Annual dividend as a percentage of the share price","The number of dividends paid per year"],
          correct:2,
          explain:"A $2 annual dividend on a $50 stock is a 4% yield — it lets you compare dividend income across stocks regardless of their price."
        }
      ],
      intermediate:[
        {
          q:"A stock with a very low P/E compared to its industry could mean:",
          options:["It pays no tax","It has no earnings","It might be undervalued — or the market sees real problems ahead","It's always a bargain, because prices of cheap stocks always recover over time"],
          correct:2,
          explain:"A cheap-looking P/E can be a genuine opportunity or a warning sign — it takes more digging to tell which."
        },
        {
          q:"A company has €200 million in revenue and €30 million in net profit. What is its net profit margin?",
          options:["30%", "15%", "6.7%", "85%"],
          correct:1,
          explain:"Net profit margin = net profit ÷ revenue: €30m ÷ €200m = 15%. It shows how much of every euro of sales stays as profit. In Guide, 15% or more counts as healthy and under 5% as fragile."
        },
        {
          q:"What is the difference between a trailing P/E and a forward P/E?",
          options:["Trailing uses last year's profit, forward uses the profit analysts expect", "Trailing is for bonds and funds, forward is only for shares of single companies", "Forward P/E includes the dividend, while trailing P/E leaves the dividend out", "They only differ in which stock exchange publishes the number each day"],
          correct:0,
          explain:"Trailing P/E looks back at the last 12 months of profit. Forward P/E uses expected profit, so it says more about what you are paying for the future. Guide's Guide score uses the forward P/E."
        },
        {
          q:"A stock is 35% below its 3-year high. What does that tell you on its own?",
          options:["It is a guaranteed bargain, because prices always recover to their old high", "The company is almost certainly going bankrupt and should be avoided", "It is overpriced, because only rising stocks are worth owning", "It is cheaper than before, but you still need to check why"],
          correct:3,
          explain:"A big drop can mean a bargain or a company in real trouble. That's why Guide combines the drop with P/E, profit margin and outlook before a stock reaches the shortlist. The Historical potential step starts by looking at how far a stock is below its high."
        },
        {
          q:"Why is revenue alone not enough to judge a company?",
          options:["Revenue is the same number as profit, just reported under another name", "A company can sell a lot and still make little or no profit", "Revenue only counts for banks, while other companies report something else", "Revenue changes every second, so it can never be compared between companies"],
          correct:1,
          explain:"Revenue is total sales; profit is what remains after costs. High revenue with a thin margin is a warning sign. That's why the Guide table shows revenue next to the margin."
        }
      ],
      advanced:[
        {
          q:"Why might two analysts disagree sharply on a stock's \u201Cfair value\u201D?",
          options:["One of them made a math error by definition","Valuation depends on assumptions about future growth and risk","Fair value is a single fixed number that regulators calculate and publish","Only one analyst is allowed to be right"],
          correct:1,
          explain:"Valuation isn't a single formula — it's built on assumptions about the future, so reasonable analysts can land on different numbers."
        }
      ]
    },
    {
      title:"Investment types",
      sub:"Stocks, ETFs, metals, crypto, bonds",
      learnMore:"Not all investments play the same role. Company stocks hand you ownership and a claim on future growth, with no ceiling and no floor. Government bonds do the opposite: you're lending money for a fixed return, trading upside for predictability. ETFs sit in between as a wrapper — a single tradeable basket that can hold dozens or thousands of underlying stocks or bonds at once, so you get instant diversification without buying each piece yourself. Gold and silver behave differently again: they don't pay you anything and don't grow a business, but many investors hold them as a hedge, a store of value when everything else feels uncertain. Cryptocurrency is the newest and most distinct of the group — it isn't a claim on any company's profits or backed by any government, so its value rests entirely on supply, demand, and belief in the technology behind it. None of these is simply \u201Cbetter\u201D than another; they behave differently in different conditions, which is exactly why mixing them, deliberately, is itself a strategy.",
      questions:[
        {
          q:"What is the main difference between owning a company stock and owning a government bond?",
          options:["They are the same thing, just sold under different names by different kinds of brokers","Stocks are ownership with variable returns; bonds are loans with set interest","Stocks are always safer than bonds","Bonds can only be purchased by governments"],
          correct:1,
          explain:"Stocks make you a part-owner riding the company's ups and downs. Bonds make you a lender, typically for a fixed interest rate over a set term."
        },
        {
          q:"What is an ETF (exchange-traded fund)?",
          options:["A type of savings account offered by banks, with a fixed yearly interest rate","A cryptocurrency","A basket of many assets that trades on an exchange like a single stock","A single company's stock"],
          correct:2,
          explain:"An ETF bundles many holdings into one tradeable security, giving instant diversification without buying each underlying asset separately."
        },
        {
          q:"What role do gold and silver typically play in a portfolio?",
          options:["A type of company stock","A store of value some investors use to hedge against inflation","A guaranteed fixed income","High-growth assets that are expected to multiply in value very quickly"],
          correct:1,
          explain:"Precious metals don't produce earnings or interest — they're usually held as a hedge, and their price is driven by supply, demand, and sentiment."
        },
        {
          q:"What makes cryptocurrency different from a traditional stock?",
          options:["It represents no ownership and isn't backed by earnings or government currency","It always pays a dividend","It's regulated in exactly the same way as stocks, in every country around the world","It has no price volatility"],
          correct:0,
          explain:"Crypto isn't a claim on a company's profits — its value comes from supply, demand, and belief in the underlying network, a fundamentally different asset class."
        },
        {
          q:"Which of these is generally considered the most conservative, income-focused investment type?",
          options:["Cryptocurrency","Precious metals","Individual growth stocks","Government bonds"],
          correct:3,
          explain:"Government bonds, especially from stable economies, are typically viewed as lower-risk — steady, predictable interest rather than high growth potential."
        }
      ],
      intermediate:[
        {
          q:"Why might an investor hold both stocks and bonds together?",
          options:["It's required by every broker","There's no real reason, because bonds and stocks always move in exactly the same way","Bonds always outperform stocks","Bonds and stocks often behave differently in downturns, smoothing portfolio swings"],
          correct:3,
          explain:"Bonds have historically cushioned some stock downturns, which is why a mixed strategy is common for balancing growth and stability."
        },
        {
          q:"What's a key structural risk specific to many crypto assets that traditional stocks don't share?",
          options:["They can only be traded on weekdays, during normal stock market opening hours","They can never be sold","Exchange or wallet security risk, alongside limited regulatory protection","They pay corporate taxes"],
          correct:2,
          explain:"Beyond price swings, crypto adds risks around exchange hacks, lost keys, and thinner regulatory safety nets compared to listed securities."
        },
        {
          q:"Roughly how many stocks, ETFs, and cryptocurrencies exist worldwide today?",
          options:["About 10,000 stocks, 60,000 ETFs, and fewer than 500 cryptocurrencies","About 60,000 stocks, 15,000 ETFs, and 10,000+ cryptocurrencies","About 500 stocks, 5,000 ETFs, and 60,000 cryptocurrencies","About 1,000 stocks, 1,000 ETFs, and 1,000 cryptocurrencies"],
          correct:1,
          explain:"There are roughly 60,000 publicly listed companies worldwide, about 15,000 ETFs, and — as covered with Bitcoin above — well over 10,000 different cryptocurrencies. That's a lot of choice, which is exactly why diversification and knowing what you're buying matters."
        }
      ],
      advanced:[
        {
          q:"An ETF that tracks gold prices without holding physical metal is exposed to which extra risk versus owning gold directly?",
          options:["It can't be traded on any regular stock exchange","It pays a mandatory dividend","Counterparty or fund-structure risk","None, they're identical"],
          correct:2,
          explain:"Depending on structure, a gold ETF may rely on derivatives or unallocated holdings rather than physical bars — worth understanding upfront."
        }
      ]
    },
    {
      title:"Building a portfolio",
      sub:"Risk, mix, discipline",
      learnMore:"No single stock pick, however good it feels, should carry your entire financial future — that's the simple insight behind diversification. Spread your money across many holdings, and one bad outcome stops being catastrophic. Pair that with an honest read on risk and return: taking on more risk is how you earn the possibility of more return, never a guarantee of it. From there, the real decisions aren't about picking the \u201Cbest\u201D stock — they're about allocation: how much goes into stocks versus bonds versus cash, since that mix tends to matter more for your results than which individual company you chose. Two simple habits do a lot of the heavy lifting here. Dollar-cost averaging — investing a fixed amount on a regular schedule — means you naturally buy more when prices are cheap and less when they're expensive, without needing to predict anything. And rebalancing — periodically nudging your mix back to your original target — quietly forces you to trim what's grown too large and top up what's lagged, a disciplined way of buying low and selling high without ever trying to time the market.",
      questions:[
        {
          q:"Why do investors diversify across many stocks instead of buying just one?",
          options:["It guarantees higher returns","To spread risk, so one bad performer doesn't sink everything","Brokers charge much lower fees if you own multiple different stocks","It's required by law"],
          correct:1,
          explain:"If one holding drops sharply, a diversified portfolio absorbs the hit better than a concentrated one — one of the few genuine free lunches in investing."
        },
        {
          q:"What's the general relationship between risk and expected return?",
          options:["Lower risk always beats higher risk over the long term","Risk and return are unrelated","Higher risk usually means higher potential return","Higher risk always means lower return"],
          correct:2,
          explain:"It's a trade-off, not a guarantee — riskier assets need to offer more potential upside to compensate investors for the extra uncertainty."
        },
        {
          q:"What is an index fund?",
          options:["A fund that buys and holds all — or most — stocks in an index","A fund only available to institutional investors","A fund that tries to beat the market by picking winning stocks","A savings bond issued by the government"],
          correct:0,
          explain:"Instead of guessing which stocks will win, an index fund owns the whole basket — low cost, broad diversification, and a common starting point."
        },
        {
          q:"What is dollar-cost averaging?",
          options:["Converting your portfolio to cash once a year","Only buying when the price hits its lowest point","Investing a fixed amount at regular intervals, regardless of price","Averaging the price of every single stock in the S&P 500 index each month"],
          correct:2,
          explain:"By investing the same amount regularly, you buy more shares when prices are low and fewer when they're high — smoothing out the effect of timing."
        },
        {
          q:"What does \u201Casset allocation\u201D mean?",
          options:["The fees your broker charges","The order in which you decide to sell your holdings over time","The specific stocks you own","How you split your money across stocks, bonds, and cash"],
          correct:3,
          explain:"Allocation is the big-picture mix — stocks vs. bonds vs. cash — and it's usually a bigger driver of long-term results than which stocks you pick."
        },
        {
          q:"Lesson from long-term investors: what usually matters more than finding the perfect moment to buy?",
          options:["Time in the market — staying invested for years","Waiting for a guaranteed tip","Timing the market — buying exactly at the bottom","Checking prices every day"],
          correct:0,
          explain:"Nobody times the market consistently. Investors who stay invested through ups and downs usually beat those who jump in and out, because the best days often come right after the worst."
        },
        {
          q:"Lesson from investors: why are broad ETFs a strong starting point for beginners compared with picking separate stocks?",
          options:["They spread risk over many companies at low cost, and few pickers beat them","They can never lose value","They are the only thing a beginner is legally allowed to buy on any platform","They guarantee a profit every year"],
          correct:0,
          explain:"A broad ETF owns hundreds of companies at a low fee. Beating that after costs is hard, even for professionals, so it is a hard benchmark for a beginner's stock picks."
        },
        {
          q:"Lesson from investors: which behaviour tends to beat emotional decisions?",
          options:["Following greed, because it pays off quickly","Buying whatever is rising fastest out of excitement and fear of missing out on gains","Selling everything at the first drop","Staying rational: be careful when markets are hot, buy when others are fearful"],
          correct:3,
          explain:"Greed and fear are the investor's biggest enemies. Buying in a hot market and selling in a crisis locks in losses; a plan and rational rules keep emotions from driving your money."
        }
      ],
      intermediate:[
        {
          q:"What's \u201Crebalancing\u201D a portfolio?",
          options:["Selling everything you own and starting over from scratch","Adjusting holdings back to your target allocation","Only buying more of your winners","A tax filing requirement"],
          correct:1,
          explain:"As some holdings grow faster than others, your mix drifts. Rebalancing trims the winners and tops up laggards to restore your intended risk level."
        },
        {
          q:"What's the main risk of over-diversifying?",
          options:["There's no such thing as over-diversifying","It automatically increases fees to zero","Returns can start to resemble the market average, diluting your best picks","It's illegal to hold more than a certain number of different stocks in one account"],
          correct:2,
          explain:"Spread too thin, a portfolio can start to just track the broad market — not necessarily bad, but your winners have less room to move the needle."
        }
      ],
      advanced:[
        {
          q:"What does \u201Ccorrelation\u201D between two assets describe?",
          options:["Their combined market cap","Which one has a higher price","How closely their prices move together","Which one pays out a bigger dividend each year"],
          correct:2,
          explain:"Low or negative correlation is what makes diversification actually reduce risk — assets that don't move in lockstep smooth out the ride."
        }
      ]
    },
    {
      title:"Getting started",
      sub:"Platforms & tools",
      learnMore:"The gap between wanting to invest and actually doing it is usually smaller than it feels. Opening an account on a European platform — Bitvavo and Kraken are two well-known names — typically takes a verified ID, a linked bank account, and a few minutes of your time; the identity check (KYC) is a routine legal requirement everywhere, not a red flag specific to any one platform. From there, a small transaction fee applies whenever you actually buy or sell, so it's worth a quick glance at a platform's fee page before committing, since those small percentages add up over many trades or many years. Plenty of investors also lean on separate tools purely for research: TradingView for charting price movements, Yahoo Finance for free quotes, news, and company fundamentals — neither requires you to trade through them, they're just for looking. Put those pieces together — a verified account, an understanding of fees, and a place to do your homework — and you have everything you actually need to place your first trade.",
      questions:[
        {
          q:"What do you typically need to open an account on a European trading or crypto platform?",
          options:["A verified ID, a bank account, and a few minutes to sign up","A minimum of ten thousand euros","A registered business and a lawyer","A written referral from an existing, experienced professional trader"],
          correct:0,
          explain:"Most platforms — like Bitvavo or Kraken — just need identity verification and a linked bank account. Sign-up itself is usually free and takes minutes."
        },
        {
          q:"Why do platforms require identity verification (KYC)?",
          options:["To sell your data to advertisers","It's legally required to prevent fraud and money laundering","Only crypto platforms require it, and regular stock brokers never do","Just to make sign-up harder"],
          correct:1,
          explain:"\u201CKnow Your Customer\u201D checks are a regulatory requirement across both stock brokers and crypto exchanges — a routine step, not a red flag."
        },
        {
          q:"What are transaction (trading) fees?",
          options:["A small cost per trade, often a percentage or a flat fee","A fee only advanced traders pay","A tax that you pay directly to the government on every trade","A one-time signup cost only"],
          correct:0,
          explain:"Nearly every platform charges something per trade — usually a small percentage or flat fee — worth checking a platform's fee schedule before you start."
        },
        {
          q:"What is TradingView commonly used for?",
          options:["Verifying your identity and address for a new broker account","Buying groceries online","Filing taxes","Charting and analyzing price movements across markets"],
          correct:3,
          explain:"TradingView is a widely used charting tool — many investors use it to study price trends even if they execute trades on a separate platform."
        },
        {
          q:"What is Yahoo Finance typically used for?",
          options:["Sending international bank transfers between your own accounts","Placing high-frequency trades","Free access to stock quotes, financial news, and company data","Verifying crypto wallet addresses"],
          correct:2,
          explain:"Yahoo Finance is a popular free source for quotes, news, and basic company financials — a common starting point for research."
        }
      ],
      intermediate:[
        {
          q:"What's a practical reason to compare fee structures across platforms before choosing one?",
          options:["Small percentage fees compound over many trades and can affect long-term returns","Fees are refunded after a year","Only professional traders pay fees","Fees are identical at every platform in the world, so it makes no difference which you pick"],
          correct:0,
          explain:"A seemingly small fee difference per trade adds up significantly if you trade often or invest over decades — worth a few minutes of comparison upfront."
        },
        {
          q:"What's a \u201Climit order\u201D useful for when starting out on a new platform?",
          options:["Avoiding all fees","Controlling exactly what price you buy or sell at, instead of accepting the market's","Bypassing identity verification","Guaranteeing that you always get the lowest possible price on every single order you place"],
          correct:1,
          explain:"For a new trader still getting comfortable with a platform, a limit order adds a safety net — you won't get filled at a price you didn't intend."
        }
      ],
      advanced:[
        {
          q:"Why might an investor use more than one platform or tool — say, a broker plus TradingView?",
          options:["To pay double the fees on purpose","Charting/research tools and execution platforms often specialize in different things","Because no regulated platform is legally allowed to offer both stock buying and price charts","It's required by law"],
          correct:1,
          explain:"Many investors research and chart on one tool and execute trades on their broker or exchange of choice — the two jobs don't have to be in the same place."
        }
      ]
    }
  ];

  var ALLWORLD_DATA = [
    {label:"Aug 2021", value:100.0},{label:"Sep 2021", value:99.5},{label:"Oct 2021", value:101.0},
    {label:"Nov 2021", value:103.0},{label:"Dec 2021", value:104.0},
    {label:"Jan 2022", value:101.0},{label:"Feb 2022", value:98.0},{label:"Mar 2022", value:97.0},
    {label:"Apr 2022", value:95.0},{label:"May 2022", value:90.0},{label:"Jun 2022", value:85.0},
    {label:"Jul 2022", value:86.0},{label:"Aug 2022", value:89.0},{label:"Sep 2022", value:83.0},
    {label:"Oct 2022", value:81.0},{label:"Nov 2022", value:87.0},{label:"Dec 2022", value:86.0},
    {label:"Jan 2023", value:89.0},{label:"Feb 2023", value:91.0},{label:"Mar 2023", value:90.0},
    {label:"Apr 2023", value:92.0},{label:"May 2023", value:91.0},{label:"Jun 2023", value:96.0},
    {label:"Jul 2023", value:99.0},{label:"Aug 2023", value:97.0},{label:"Sep 2023", value:95.0},
    {label:"Oct 2023", value:92.0},{label:"Nov 2023", value:97.0},{label:"Dec 2023", value:102.0},
    {label:"Jan 2024", value:104.0},{label:"Feb 2024", value:108.0},{label:"Mar 2024", value:111.0},
    {label:"Apr 2024", value:108.0},{label:"May 2024", value:111.0},{label:"Jun 2024", value:113.0},
    {label:"Jul 2024", value:115.0},{label:"Aug 2024", value:114.0},{label:"Sep 2024", value:117.0},
    {label:"Oct 2024", value:119.0},{label:"Nov 2024", value:121.0},{label:"Dec 2024", value:123.0},
    {label:"Jan 2025", value:122.0},{label:"Feb 2025", value:124.0},{label:"Mar 2025", value:118.0},
    {label:"Apr 2025", value:112.0},{label:"May 2025", value:120.0},{label:"Jun 2025", value:124.0},
    {label:"Jul 2025", value:129.0},{label:"Aug 2025", value:132.0},{label:"Sep 2025", value:136.0},
    {label:"Oct 2025", value:139.0},{label:"Nov 2025", value:140.0},{label:"Dec 2025", value:142.0},
    {label:"Jan 2026", value:144.0},{label:"Feb 2026", value:143.0},{label:"Mar 2026", value:139.0},
    {label:"Apr 2026", value:145.0},{label:"May 2026", value:153.0},{label:"Jun 2026", value:154.0},
    {label:"Jul 2026", value:156.0}
  ];

  var GOLD_DATA = [
    {label:"Aug 2021", value:1780},{label:"Sep 2021", value:1750},{label:"Oct 2021", value:1783},
    {label:"Nov 2021", value:1800},{label:"Dec 2021", value:1828},
    {label:"Jan 2022", value:1817},{label:"Feb 2022", value:1900},{label:"Mar 2022", value:1945},
    {label:"Apr 2022", value:1920},{label:"May 2022", value:1850},{label:"Jun 2022", value:1820},
    {label:"Jul 2022", value:1765},{label:"Aug 2022", value:1750},{label:"Sep 2022", value:1660},
    {label:"Oct 2022", value:1656},{label:"Nov 2022", value:1750},{label:"Dec 2022", value:1824},
    {label:"Jan 2023", value:1928},{label:"Feb 2023", value:1830},{label:"Mar 2023", value:1969},
    {label:"Apr 2023", value:1990},{label:"May 2023", value:1960},{label:"Jun 2023", value:1919},
    {label:"Jul 2023", value:1950},{label:"Aug 2023", value:1940},{label:"Sep 2023", value:1866},
    {label:"Oct 2023", value:1997},{label:"Nov 2023", value:2036},{label:"Dec 2023", value:2063},
    {label:"Jan 2024", value:2050},{label:"Feb 2024", value:2044},{label:"Mar 2024", value:2214},
    {label:"Apr 2024", value:2286},{label:"May 2024", value:2327},{label:"Jun 2024", value:2327},
    {label:"Jul 2024", value:2426},{label:"Aug 2024", value:2503},{label:"Sep 2024", value:2635},
    {label:"Oct 2024", value:2743},{label:"Nov 2024", value:2643},{label:"Dec 2024", value:2625},
    {label:"Jan 2025", value:2798},{label:"Feb 2025", value:2860},{label:"Mar 2025", value:2983},
    {label:"Apr 2025", value:3300},{label:"May 2025", value:3300},{label:"Jun 2025", value:3300},
    {label:"Jul 2025", value:3350},{label:"Aug 2025", value:3450},{label:"Sep 2025", value:3850},
    {label:"Oct 2025", value:4379},{label:"Nov 2025", value:4300},{label:"Dec 2025", value:4250},
    {label:"Jan 2026", value:5414},{label:"Feb 2026", value:5100},{label:"Mar 2026", value:4900},
    {label:"Apr 2026", value:4700},{label:"May 2026", value:4500},{label:"Jun 2026", value:4300},
    {label:"Jul 2026", value:4200}
  ];

  var BITCOIN_DATA = [
    {label:"Aug 2021", value:47000},{label:"Sep 2021", value:43800},{label:"Oct 2021", value:61300},
    {label:"Nov 2021", value:57000},{label:"Dec 2021", value:46266},
    {label:"Jan 2022", value:38500},{label:"Feb 2022", value:43200},{label:"Mar 2022", value:45500},
    {label:"Apr 2022", value:37700},{label:"May 2022", value:31800},{label:"Jun 2022", value:19900},
    {label:"Jul 2022", value:23300},{label:"Aug 2022", value:20000},{label:"Sep 2022", value:19400},
    {label:"Oct 2022", value:20500},{label:"Nov 2022", value:17200},{label:"Dec 2022", value:16536},
    {label:"Jan 2023", value:23300},{label:"Feb 2023", value:23100},{label:"Mar 2023", value:28400},
    {label:"Apr 2023", value:29200},{label:"May 2023", value:27200},{label:"Jun 2023", value:30500},
    {label:"Jul 2023", value:29200},{label:"Aug 2023", value:25900},{label:"Sep 2023", value:26900},
    {label:"Oct 2023", value:34500},{label:"Nov 2023", value:37700},{label:"Dec 2023", value:42233},
    {label:"Jan 2024", value:43000},{label:"Feb 2024", value:61100},{label:"Mar 2024", value:71300},
    {label:"Apr 2024", value:60600},{label:"May 2024", value:67500},{label:"Jun 2024", value:60700},
    {label:"Jul 2024", value:64700},{label:"Aug 2024", value:59000},{label:"Sep 2024", value:63300},
    {label:"Oct 2024", value:70200},{label:"Nov 2024", value:96500},{label:"Dec 2024", value:93400},
    {label:"Jan 2025", value:102400},{label:"Feb 2025", value:84400},{label:"Mar 2025", value:82500},
    {label:"Apr 2025", value:94200},{label:"May 2025", value:104600},{label:"Jun 2025", value:107100},
    {label:"Jul 2025", value:116000},{label:"Aug 2025", value:110000},{label:"Sep 2025", value:114000},
    {label:"Oct 2025", value:120000},{label:"Nov 2025", value:95000},{label:"Dec 2025", value:87000},
    {label:"Jan 2026", value:93000},{label:"Feb 2026", value:98000},{label:"Mar 2026", value:89000},
    {label:"Apr 2026", value:96000},{label:"May 2026", value:105000},{label:"Jun 2026", value:112000},
    {label:"Jul 2026", value:108000}
  ];

  var NFLX_DATA = [
    {label:"Aug 2021", value:57.0},{label:"Sep 2021", value:61.0},{label:"Oct 2021", value:66.0},
    {label:"Nov 2021", value:69.0},{label:"Dec 2021", value:60.0},
    {label:"Jan 2022", value:43.0},{label:"Feb 2022", value:39.0},{label:"Mar 2022", value:36.6},
    {label:"Apr 2022", value:21.8},{label:"May 2022", value:19.7},{label:"Jun 2022", value:17.4},
    {label:"Jul 2022", value:22.4},{label:"Aug 2022", value:23.5},{label:"Sep 2022", value:23.5},
    {label:"Oct 2022", value:29.1},{label:"Nov 2022", value:30.5},{label:"Dec 2022", value:29.4},
    {label:"Jan 2023", value:35.3},{label:"Feb 2023", value:33.7},{label:"Mar 2023", value:34.5},
    {label:"Apr 2023", value:33.0},{label:"May 2023", value:37.5},{label:"Jun 2023", value:44.0},
    {label:"Jul 2023", value:43.7},{label:"Aug 2023", value:41.2},{label:"Sep 2023", value:37.7},
    {label:"Oct 2023", value:41.2},{label:"Nov 2023", value:47.3},{label:"Dec 2023", value:48.6},
    {label:"Jan 2024", value:56.4},{label:"Feb 2024", value:58.2},{label:"Mar 2024", value:62.8},
    {label:"Apr 2024", value:56.1},{label:"May 2024", value:64.1},{label:"Jun 2024", value:68.7},
    {label:"Jul 2024", value:64.8},{label:"Aug 2024", value:67.6},{label:"Sep 2024", value:71.3},
    {label:"Oct 2024", value:75.6},{label:"Nov 2024", value:89.1},{label:"Dec 2024", value:89.1},
    {label:"Jan 2025", value:97.7},{label:"Feb 2025", value:100.5},{label:"Mar 2025", value:96.2},
    {label:"Apr 2025", value:104.6},{label:"May 2025", value:117.7},{label:"Jun 2025", value:133.9},
    {label:"Jul 2025", value:125.0},{label:"Aug 2025", value:122.0},{label:"Sep 2025", value:118.0},
    {label:"Oct 2025", value:112.0},{label:"Nov 2025", value:108.0},{label:"Dec 2025", value:103.0},
    {label:"Jan 2026", value:100.0},{label:"Feb 2026", value:98.0},{label:"Mar 2026", value:92.0},
    {label:"Apr 2026", value:88.0},{label:"May 2026", value:82.0},{label:"Jun 2026", value:78.0},
    {label:"Jul 2026", value:71.0}
  ];

  var AAPL_DATA = [
    {label:"Aug 2021", value:150.0},{label:"Sep 2021", value:154.7},{label:"Oct 2021", value:156.73},
    {label:"Nov 2021", value:160.76},{label:"Dec 2021", value:164.62},{label:"Jan 2022", value:170.8},
    {label:"Feb 2022", value:175.0},{label:"Mar 2022", value:165.73},{label:"Apr 2022", value:156.86},
    {label:"May 2022", value:145.0},{label:"Jun 2022", value:136.9},{label:"Jul 2022", value:130.73},
    {label:"Aug 2022", value:125.0},{label:"Sep 2022", value:129.71},{label:"Oct 2022", value:135.72},
    {label:"Nov 2022", value:142.84},{label:"Dec 2022", value:147.75},{label:"Jan 2023", value:153.9},
    {label:"Feb 2023", value:161.89},{label:"Mar 2023", value:168.62},{label:"Apr 2023", value:175.0},
    {label:"May 2023", value:176.26},{label:"Jun 2023", value:179.77},{label:"Jul 2023", value:183.8},
    {label:"Aug 2023", value:183.37},{label:"Sep 2023", value:188.11},{label:"Oct 2023", value:191.25},
    {label:"Nov 2023", value:192.36},{label:"Dec 2023", value:195.0},{label:"Jan 2024", value:192.08},
    {label:"Feb 2024", value:193.87},{label:"Mar 2024", value:191.15},{label:"Apr 2024", value:188.02},
    {label:"May 2024", value:185.86},{label:"Jun 2024", value:187.69},{label:"Jul 2024", value:186.83},
    {label:"Aug 2024", value:185.0},{label:"Sep 2024", value:193.14},{label:"Oct 2024", value:200.23},
    {label:"Nov 2024", value:206.17},{label:"Dec 2024", value:214.77},{label:"Jan 2025", value:219.27},
    {label:"Feb 2025", value:225.0},{label:"Mar 2025", value:226.13},{label:"Apr 2025", value:228.68},
    {label:"May 2025", value:229.18},{label:"Jun 2025", value:231.24},{label:"Jul 2025", value:231.07},
    {label:"Aug 2025", value:230.0},{label:"Sep 2025", value:225.31},{label:"Oct 2025", value:216.41},
    {label:"Nov 2025", value:210.12},{label:"Dec 2025", value:204.42},{label:"Jan 2026", value:197.63},
    {label:"Feb 2026", value:195.0},{label:"Mar 2026", value:201.15},{label:"Apr 2026", value:207.2},
    {label:"May 2026", value:214.84},{label:"Jun 2026", value:225.0},{label:"Jul 2026", value:230.0},
  ];

  var MSFT_DATA = [
    {label:"Aug 2021", value:300.0},{label:"Sep 2021", value:306.87},{label:"Oct 2021", value:311.14},
    {label:"Nov 2021", value:316.2},{label:"Dec 2021", value:320.32},{label:"Jan 2022", value:325.72},
    {label:"Feb 2022", value:335.0},{label:"Mar 2022", value:306.64},{label:"Apr 2022", value:274.15},
    {label:"May 2022", value:240.0},{label:"Jun 2022", value:233.97},{label:"Jul 2022", value:225.11},
    {label:"Aug 2022", value:220.0},{label:"Sep 2022", value:235.09},{label:"Oct 2022", value:246.13},
    {label:"Nov 2022", value:259.74},{label:"Dec 2022", value:277.57},{label:"Jan 2023", value:291.11},
    {label:"Feb 2023", value:304.17},{label:"Mar 2023", value:318.58},{label:"Apr 2023", value:330.0},
    {label:"May 2023", value:338.5},{label:"Jun 2023", value:345.07},{label:"Jul 2023", value:346.47},
    {label:"Aug 2023", value:348.17},{label:"Sep 2023", value:354.27},{label:"Oct 2023", value:359.68},
    {label:"Nov 2023", value:364.64},{label:"Dec 2023", value:375.0},{label:"Jan 2024", value:383.58},
    {label:"Feb 2024", value:389.49},{label:"Mar 2024", value:389.23},{label:"Apr 2024", value:394.58},
    {label:"May 2024", value:396.89},{label:"Jun 2024", value:405.42},{label:"Jul 2024", value:407.31},
    {label:"Aug 2024", value:410.0},{label:"Sep 2024", value:410.08},{label:"Oct 2024", value:411.15},
    {label:"Nov 2024", value:416.2},{label:"Dec 2024", value:416.86},{label:"Jan 2025", value:421.81},
    {label:"Feb 2025", value:425.0},{label:"Mar 2025", value:431.75},{label:"Apr 2025", value:431.06},
    {label:"May 2025", value:430.0},{label:"Jun 2025", value:439.15},{label:"Jul 2025", value:439.69},
    {label:"Aug 2025", value:440.0},{label:"Sep 2025", value:440.45},{label:"Oct 2025", value:442.6},
    {label:"Nov 2025", value:446.82},{label:"Dec 2025", value:457.33},{label:"Jan 2026", value:467.05},
    {label:"Feb 2026", value:470.0},{label:"Mar 2026", value:472.83},{label:"Apr 2026", value:471.83},
    {label:"May 2026", value:476.97},{label:"Jun 2026", value:485.0},{label:"Jul 2026", value:500.0},
  ];

  var NVDA_DATA = [
    {label:"Aug 2021", value:25.0},{label:"Sep 2021", value:26.49},{label:"Oct 2021", value:27.52},
    {label:"Nov 2021", value:28.93},{label:"Dec 2021", value:30.16},{label:"Jan 2022", value:30.71},
    {label:"Feb 2022", value:32.0},{label:"Mar 2022", value:27.15},{label:"Apr 2022", value:22.16},
    {label:"May 2022", value:17.0},{label:"Jun 2022", value:16.18},{label:"Jul 2022", value:15.25},
    {label:"Aug 2022", value:14.5},{label:"Sep 2022", value:15.99},{label:"Oct 2022", value:17.24},
    {label:"Nov 2022", value:18.71},{label:"Dec 2022", value:20.17},{label:"Jan 2023", value:21.89},
    {label:"Feb 2023", value:23.45},{label:"Mar 2023", value:24.59},{label:"Apr 2023", value:26.0},
    {label:"May 2023", value:28.88},{label:"Jun 2023", value:31.5},{label:"Jul 2023", value:34.84},
    {label:"Aug 2023", value:37.97},{label:"Sep 2023", value:40.42},{label:"Oct 2023", value:43.43},
    {label:"Nov 2023", value:46.34},{label:"Dec 2023", value:49.0},{label:"Jan 2024", value:61.96},
    {label:"Feb 2024", value:76.17},{label:"Mar 2024", value:89.69},{label:"Apr 2024", value:103.83},
    {label:"May 2024", value:117.06},{label:"Jun 2024", value:130.0},{label:"Jul 2024", value:132.33},
    {label:"Aug 2024", value:138.0},{label:"Sep 2024", value:138.55},{label:"Oct 2024", value:138.34},
    {label:"Nov 2024", value:142.01},{label:"Dec 2024", value:144.28},{label:"Jan 2025", value:145.84},
    {label:"Feb 2025", value:145.0},{label:"Mar 2025", value:150.11},{label:"Apr 2025", value:154.56},
    {label:"May 2025", value:162.94},{label:"Jun 2025", value:170.44},{label:"Jul 2025", value:173.45},
    {label:"Aug 2025", value:180.0},{label:"Sep 2025", value:175.77},{label:"Oct 2025", value:169.79},
    {label:"Nov 2025", value:167.67},{label:"Dec 2025", value:164.5},{label:"Jan 2026", value:158.26},
    {label:"Feb 2026", value:155.0},{label:"Mar 2026", value:158.65},{label:"Apr 2026", value:162.65},
    {label:"May 2026", value:165.35},{label:"Jun 2026", value:170.0},{label:"Jul 2026", value:178.0},
  ];

  var TSLA_DATA = [
    {label:"Aug 2021", value:81.7},{label:"Sep 2021", value:91.59},{label:"Oct 2021", value:100.07},
    {label:"Nov 2021", value:108.21},{label:"Dec 2021", value:117.67},{label:"Jan 2022", value:127.56},
    {label:"Feb 2022", value:136.0},{label:"Mar 2022", value:124.73},{label:"Apr 2022", value:114.36},
    {label:"May 2022", value:105.0},{label:"Jun 2022", value:90.44},{label:"Jul 2022", value:74.4},
    {label:"Aug 2022", value:58.0},{label:"Sep 2022", value:74.38},{label:"Oct 2022", value:90.97},
    {label:"Nov 2022", value:106.46},{label:"Dec 2022", value:122.55},{label:"Jan 2023", value:139.11},
    {label:"Feb 2023", value:156.57},{label:"Mar 2023", value:172.09},{label:"Apr 2023", value:190.0},
    {label:"May 2023", value:195.87},{label:"Jun 2023", value:201.59},{label:"Jul 2023", value:210.94},
    {label:"Aug 2023", value:217.1},{label:"Sep 2023", value:227.56},{label:"Oct 2023", value:236.28},
    {label:"Nov 2023", value:239.6},{label:"Dec 2023", value:248.0},{label:"Jan 2024", value:246.62},
    {label:"Feb 2024", value:248.74},{label:"Mar 2024", value:247.09},{label:"Apr 2024", value:245.88},
    {label:"May 2024", value:250.4},{label:"Jun 2024", value:250.52},{label:"Jul 2024", value:250.09},
    {label:"Aug 2024", value:250.0},{label:"Sep 2024", value:253.46},{label:"Oct 2024", value:256.18},
    {label:"Nov 2024", value:254.46},{label:"Dec 2024", value:253.81},{label:"Jan 2025", value:256.45},
    {label:"Feb 2025", value:260.0},{label:"Mar 2025", value:272.81},{label:"Apr 2025", value:286.16},
    {label:"May 2025", value:301.45},{label:"Jun 2025", value:315.45},{label:"Jul 2025", value:331.72},
    {label:"Aug 2025", value:340.0},{label:"Sep 2025", value:373.68},{label:"Oct 2025", value:411.85},
    {label:"Nov 2025", value:448.91},{label:"Dec 2025", value:489.88},{label:"Jan 2026", value:471.64},
    {label:"Feb 2026", value:444.16},{label:"Mar 2026", value:418.83},{label:"Apr 2026", value:400.0},
    {label:"May 2026", value:379.51},{label:"Jun 2026", value:360.0},{label:"Jul 2026", value:342.27},
  ];

  var ASML_DATA = [
    {label:"Aug 2021", value:720.0},{label:"Sep 2021", value:740.22},{label:"Oct 2021", value:758.36},
    {label:"Nov 2021", value:777.53},{label:"Dec 2021", value:811.37},{label:"Jan 2022", value:829.57},
    {label:"Feb 2022", value:850.0},{label:"Mar 2022", value:773.59},{label:"Apr 2022", value:687.28},
    {label:"May 2022", value:600.0},{label:"Jun 2022", value:537.23},{label:"Jul 2022", value:490.01},
    {label:"Aug 2022", value:430.0},{label:"Sep 2022", value:461.34},{label:"Oct 2022", value:492.72},
    {label:"Nov 2022", value:522.04},{label:"Dec 2022", value:549.74},{label:"Jan 2023", value:567.88},
    {label:"Feb 2023", value:594.99},{label:"Mar 2023", value:618.04},{label:"Apr 2023", value:650.0},
    {label:"May 2023", value:679.56},{label:"Jun 2023", value:703.76},{label:"Jul 2023", value:736.94},
    {label:"Aug 2023", value:780.85},{label:"Sep 2023", value:804.56},{label:"Oct 2023", value:842.57},
    {label:"Nov 2023", value:870.4},{label:"Dec 2023", value:900.0},{label:"Jan 2024", value:904.51},
    {label:"Feb 2024", value:922.05},{label:"Mar 2024", value:934.94},{label:"Apr 2024", value:934.44},
    {label:"May 2024", value:941.09},{label:"Jun 2024", value:934.36},{label:"Jul 2024", value:937.37},
    {label:"Aug 2024", value:950.0},{label:"Sep 2024", value:918.98},{label:"Oct 2024", value:873.46},
    {label:"Nov 2024", value:829.1},{label:"Dec 2024", value:790.14},{label:"Jan 2025", value:736.68},
    {label:"Feb 2025", value:700.0},{label:"Mar 2025", value:726.53},{label:"Apr 2025", value:750.84},
    {label:"May 2025", value:782.27},{label:"Jun 2025", value:796.9},{label:"Jul 2025", value:832.91},
    {label:"Aug 2025", value:850.0},{label:"Sep 2025", value:907.04},{label:"Oct 2025", value:970.45},
    {label:"Nov 2025", value:1045.62},{label:"Dec 2025", value:1119.23},{label:"Jan 2026", value:1176.86},
    {label:"Feb 2026", value:1250.0},{label:"Mar 2026", value:1213.36},{label:"Apr 2026", value:1206.01},
    {label:"May 2026", value:1170.49},{label:"Jun 2026", value:1150.0},{label:"Jul 2026", value:1100.0},
  ];

  var GOOGL_DATA = [
    {label:"Aug 2021", value:132.5},{label:"Sep 2021", value:134.9},{label:"Oct 2021", value:137.24},
    {label:"Nov 2021", value:138.76},{label:"Dec 2021", value:141.13},{label:"Jan 2022", value:143.15},
    {label:"Feb 2022", value:145.0},{label:"Mar 2022", value:131.41},{label:"Apr 2022", value:114.77},
    {label:"May 2022", value:100.0},{label:"Jun 2022", value:96.52},{label:"Jul 2022", value:91.65},
    {label:"Aug 2022", value:88.0},{label:"Sep 2022", value:93.01},{label:"Oct 2022", value:98.79},
    {label:"Nov 2022", value:103.39},{label:"Dec 2022", value:108.31},{label:"Jan 2023", value:114.61},
    {label:"Feb 2023", value:118.41},{label:"Mar 2023", value:124.05},{label:"Apr 2023", value:130.0},
    {label:"May 2023", value:132.89},{label:"Jun 2023", value:134.97},{label:"Jul 2023", value:133.57},
    {label:"Aug 2023", value:133.94},{label:"Sep 2023", value:134.92},{label:"Oct 2023", value:138.32},
    {label:"Nov 2023", value:140.48},{label:"Dec 2023", value:140.0},{label:"Jan 2024", value:142.59},
    {label:"Feb 2024", value:142.71},{label:"Mar 2024", value:142.63},{label:"Apr 2024", value:145.64},
    {label:"May 2024", value:147.32},{label:"Jun 2024", value:148.45},{label:"Jul 2024", value:151.04},
    {label:"Aug 2024", value:150.0},{label:"Sep 2024", value:154.76},{label:"Oct 2024", value:156.69},
    {label:"Nov 2024", value:162.94},{label:"Dec 2024", value:166.06},{label:"Jan 2025", value:171.22},
    {label:"Feb 2025", value:175.0},{label:"Mar 2025", value:180.29},{label:"Apr 2025", value:181.0},
    {label:"May 2025", value:182.88},{label:"Jun 2025", value:185.41},{label:"Jul 2025", value:190.43},
    {label:"Aug 2025", value:195.0},{label:"Sep 2025", value:214.6},{label:"Oct 2025", value:236.61},
    {label:"Nov 2025", value:258.87},{label:"Dec 2025", value:277.01},{label:"Jan 2026", value:299.46},
    {label:"Feb 2026", value:320.0},{label:"Mar 2026", value:323.08},{label:"Apr 2026", value:328.93},
    {label:"May 2026", value:337.85},{label:"Jun 2026", value:340.0},{label:"Jul 2026", value:353.47},
  ];

  var AMZN_DATA = [
    {label:"Aug 2021", value:170.0},{label:"Sep 2021", value:170.63},{label:"Oct 2021", value:167.35},
    {label:"Nov 2021", value:166.69},{label:"Dec 2021", value:165.33},{label:"Jan 2022", value:163.11},
    {label:"Feb 2022", value:165.0},{label:"Mar 2022", value:147.66},{label:"Apr 2022", value:129.21},
    {label:"May 2022", value:110.0},{label:"Jun 2022", value:100.73},{label:"Jul 2022", value:92.95},
    {label:"Aug 2022", value:84.0},{label:"Sep 2022", value:91.74},{label:"Oct 2022", value:99.13},
    {label:"Nov 2022", value:105.5},{label:"Dec 2022", value:112.55},{label:"Jan 2023", value:122.25},
    {label:"Feb 2023", value:131.13},{label:"Mar 2023", value:138.26},{label:"Apr 2023", value:145.0},
    {label:"May 2023", value:146.84},{label:"Jun 2023", value:147.16},{label:"Jul 2023", value:146.04},
    {label:"Aug 2023", value:145.71},{label:"Sep 2023", value:146.51},{label:"Oct 2023", value:149.43},
    {label:"Nov 2023", value:150.82},{label:"Dec 2023", value:150.0},{label:"Jan 2024", value:151.98},
    {label:"Feb 2024", value:153.44},{label:"Mar 2024", value:151.87},{label:"Apr 2024", value:151.54},
    {label:"May 2024", value:151.12},{label:"Jun 2024", value:153.82},{label:"Jul 2024", value:155.89},
    {label:"Aug 2024", value:155.0},{label:"Sep 2024", value:159.63},{label:"Oct 2024", value:165.3},
    {label:"Nov 2024", value:168.69},{label:"Dec 2024", value:176.21},{label:"Jan 2025", value:182.26},
    {label:"Feb 2025", value:185.0},{label:"Mar 2025", value:193.11},{label:"Apr 2025", value:199.37},
    {label:"May 2025", value:205.82},{label:"Jun 2025", value:207.57},{label:"Jul 2025", value:215.04},
    {label:"Aug 2025", value:220.0},{label:"Sep 2025", value:224.89},{label:"Oct 2025", value:233.68},
    {label:"Nov 2025", value:240.32},{label:"Dec 2025", value:246.99},{label:"Jan 2026", value:252.98},
    {label:"Feb 2026", value:255.0},{label:"Mar 2026", value:257.24},{label:"Apr 2026", value:263.62},
    {label:"May 2026", value:264.21},{label:"Jun 2026", value:270.0},{label:"Jul 2026", value:274.48},
  ];

  var META_DATA = [
    {label:"Aug 2021", value:355.0},{label:"Sep 2021", value:354.1},{label:"Oct 2021", value:351.39},
    {label:"Nov 2021", value:342.46},{label:"Dec 2021", value:340.99},{label:"Jan 2022", value:335.15},
    {label:"Feb 2022", value:330.0},{label:"Mar 2022", value:258.73},{label:"Apr 2022", value:190.94},
    {label:"May 2022", value:120.0},{label:"Jun 2022", value:109.25},{label:"Jul 2022", value:98.47},
    {label:"Aug 2022", value:90.0},{label:"Sep 2022", value:117.84},{label:"Oct 2022", value:146.3},
    {label:"Nov 2022", value:177.14},{label:"Dec 2022", value:207.91},{label:"Jan 2023", value:234.12},
    {label:"Feb 2023", value:263.64},{label:"Mar 2023", value:291.15},{label:"Apr 2023", value:320.0},
    {label:"May 2023", value:327.64},{label:"Jun 2023", value:329.77},{label:"Jul 2023", value:336.03},
    {label:"Aug 2023", value:334.2},{label:"Sep 2023", value:342.33},{label:"Oct 2023", value:341.56},
    {label:"Nov 2023", value:349.78},{label:"Dec 2023", value:350.0},{label:"Jan 2024", value:364.1},
    {label:"Feb 2024", value:377.63},{label:"Mar 2024", value:395.56},{label:"Apr 2024", value:415.71},
    {label:"May 2024", value:429.61},{label:"Jun 2024", value:447.84},{label:"Jul 2024", value:464.06},
    {label:"Aug 2024", value:480.0},{label:"Sep 2024", value:495.24},{label:"Oct 2024", value:513.58},
    {label:"Nov 2024", value:526.88},{label:"Dec 2024", value:547.91},{label:"Jan 2025", value:556.96},
    {label:"Feb 2025", value:580.0},{label:"Mar 2025", value:591.22},{label:"Apr 2025", value:593.71},
    {label:"May 2025", value:600.13},{label:"Jun 2025", value:606.22},{label:"Jul 2025", value:610.72},
    {label:"Aug 2025", value:610.0},{label:"Sep 2025", value:614.57},{label:"Oct 2025", value:615.57},
    {label:"Nov 2025", value:628.67},{label:"Dec 2025", value:633.29},{label:"Jan 2026", value:638.63},
    {label:"Feb 2026", value:650.0},{label:"Mar 2026", value:645.57},{label:"Apr 2026", value:636.2},
    {label:"May 2026", value:619.96},{label:"Jun 2026", value:610.0},{label:"Jul 2026", value:592.0},
  ];

  var NKE_DATA = [
    {label:"Aug 2021", value:155.0},{label:"Sep 2021", value:155.92},{label:"Oct 2021", value:157.59},
    {label:"Nov 2021", value:159.24},{label:"Dec 2021", value:160.45},{label:"Jan 2022", value:161.2},
    {label:"Feb 2022", value:165.0},{label:"Mar 2022", value:144.71},{label:"Apr 2022", value:126.25},
    {label:"May 2022", value:105.0},{label:"Jun 2022", value:99.77},{label:"Jul 2022", value:94.82},
    {label:"Aug 2022", value:88.0},{label:"Sep 2022", value:92.27},{label:"Oct 2022", value:95.66},
    {label:"Nov 2022", value:99.94},{label:"Dec 2022", value:102.67},{label:"Jan 2023", value:106.73},
    {label:"Feb 2023", value:111.15},{label:"Mar 2023", value:115.79},{label:"Apr 2023", value:120.0},
    {label:"May 2023", value:118.58},{label:"Jun 2023", value:116.37},{label:"Jul 2023", value:114.27},
    {label:"Aug 2023", value:111.64},{label:"Sep 2023", value:110.13},{label:"Oct 2023", value:109.6},
    {label:"Nov 2023", value:108.08},{label:"Dec 2023", value:105.0},{label:"Jan 2024", value:102.89},
    {label:"Feb 2024", value:101.01},{label:"Mar 2024", value:100.55},{label:"Apr 2024", value:99.99},
    {label:"May 2024", value:98.34},{label:"Jun 2024", value:98.07},{label:"Jul 2024", value:97.14},
    {label:"Aug 2024", value:95.0},{label:"Sep 2024", value:92.06},{label:"Oct 2024", value:87.92},
    {label:"Nov 2024", value:84.16},{label:"Dec 2024", value:80.29},{label:"Jan 2025", value:77.17},
    {label:"Feb 2025", value:75.0},{label:"Mar 2025", value:74.12},{label:"Apr 2025", value:73.95},
    {label:"May 2025", value:72.03},{label:"Jun 2025", value:71.28},{label:"Jul 2025", value:70.87},
    {label:"Aug 2025", value:70.0},{label:"Sep 2025", value:71.45},{label:"Oct 2025", value:74.08},
    {label:"Nov 2025", value:76.03},{label:"Dec 2025", value:77.52},{label:"Jan 2026", value:80.06},
    {label:"Feb 2026", value:82.0},{label:"Mar 2026", value:80.0},{label:"Apr 2026", value:80.01},
    {label:"May 2026", value:79.54},{label:"Jun 2026", value:78.0},{label:"Jul 2026", value:80.0},
  ];

  var ETH_DATA = [
    {label:"Aug 2021", value:3200.0},{label:"Sep 2021", value:3696.61},{label:"Oct 2021", value:4237.7},
    {label:"Nov 2021", value:4800.0},{label:"Dec 2021", value:4165.97},{label:"Jan 2022", value:3626.63},
    {label:"Feb 2022", value:3012.44},{label:"Mar 2022", value:2377.99},{label:"Apr 2022", value:1780.46},
    {label:"May 2022", value:1200.0},{label:"Jun 2022", value:1143.2},{label:"Jul 2022", value:1070.15},
    {label:"Aug 2022", value:1000.0},{label:"Sep 2022", value:1158.67},{label:"Oct 2022", value:1310.34},
    {label:"Nov 2022", value:1473.46},{label:"Dec 2022", value:1616.76},{label:"Jan 2023", value:1778.85},
    {label:"Feb 2023", value:1934.26},{label:"Mar 2023", value:2074.25},{label:"Apr 2023", value:2200.0},
    {label:"May 2023", value:2413.16},{label:"Jun 2023", value:2607.44},{label:"Jul 2023", value:2827.14},
    {label:"Aug 2023", value:3018.13},{label:"Sep 2023", value:3241.45},{label:"Oct 2023", value:3442.73},
    {label:"Nov 2023", value:3620.34},{label:"Dec 2023", value:3800.0},{label:"Jan 2024", value:3702.57},
    {label:"Feb 2024", value:3615.95},{label:"Mar 2024", value:3570.63},{label:"Apr 2024", value:3521.12},
    {label:"May 2024", value:3437.16},{label:"Jun 2024", value:3366.56},{label:"Jul 2024", value:3264.64},
    {label:"Aug 2024", value:3200.0},{label:"Sep 2024", value:3100.24},{label:"Oct 2024", value:3034.04},
    {label:"Nov 2024", value:2966.92},{label:"Dec 2024", value:2903.94},{label:"Jan 2025", value:2855.18},
    {label:"Feb 2025", value:2800.0},{label:"Mar 2025", value:3307.33},{label:"Apr 2025", value:3831.45},
    {label:"May 2025", value:4409.1},{label:"Jun 2025", value:4950.0},{label:"Jul 2025", value:4284.5},
    {label:"Aug 2025", value:3545.28},{label:"Sep 2025", value:2868.83},{label:"Oct 2025", value:2200.0},
    {label:"Nov 2025", value:2114.75},{label:"Dec 2025", value:2021.81},{label:"Jan 2026", value:1921.78},
    {label:"Feb 2026", value:1850.0},{label:"Mar 2026", value:1858.78},{label:"Apr 2026", value:1892.11},
    {label:"May 2026", value:1900.08},{label:"Jun 2026", value:1900.0},{label:"Jul 2026", value:1908.76},
  ];

  var SOL_DATA = [
    {label:"Aug 2021", value:72.0},{label:"Sep 2021", value:108.53},{label:"Oct 2021", value:145.64},
    {label:"Nov 2021", value:180.0},{label:"Dec 2021", value:153.51},{label:"Jan 2022", value:125.04},
    {label:"Feb 2022", value:96.31},{label:"Mar 2022", value:69.31},{label:"Apr 2022", value:42.56},
    {label:"May 2022", value:15.0},{label:"Jun 2022", value:12.78},{label:"Jul 2022", value:10.5},
    {label:"Aug 2022", value:8.0},{label:"Sep 2022", value:19.46},{label:"Oct 2022", value:31.16},
    {label:"Nov 2022", value:42.66},{label:"Dec 2022", value:54.24},{label:"Jan 2023", value:65.19},
    {label:"Feb 2023", value:76.28},{label:"Mar 2023", value:87.94},{label:"Apr 2023", value:100.0},
    {label:"May 2023", value:113.65},{label:"Jun 2023", value:128.7},{label:"Jul 2023", value:144.93},
    {label:"Aug 2023", value:159.58},{label:"Sep 2023", value:173.3},{label:"Oct 2023", value:188.92},
    {label:"Nov 2023", value:202.51},{label:"Dec 2023", value:220.0},{label:"Jan 2024", value:211.9},
    {label:"Feb 2024", value:200.41},{label:"Mar 2024", value:192.24},{label:"Apr 2024", value:184.58},
    {label:"May 2024", value:173.96},{label:"Jun 2024", value:167.01},{label:"Jul 2024", value:157.07},
    {label:"Aug 2024", value:150.0},{label:"Sep 2024", value:177.33},{label:"Oct 2024", value:202.6},
    {label:"Nov 2024", value:230.43},{label:"Dec 2024", value:260.0},{label:"Jan 2025", value:238.27},
    {label:"Feb 2025", value:218.25},{label:"Mar 2025", value:200.51},{label:"Apr 2025", value:180.0},
    {label:"May 2025", value:166.99},{label:"Jun 2025", value:155.74},{label:"Jul 2025", value:144.02},
    {label:"Aug 2025", value:130.0},{label:"Sep 2025", value:119.26},{label:"Oct 2025", value:108.51},
    {label:"Nov 2025", value:98.12},{label:"Dec 2025", value:90.0},{label:"Jan 2026", value:87.42},
    {label:"Feb 2026", value:85.77},{label:"Mar 2026", value:82.23},{label:"Apr 2026", value:79.74},
    {label:"May 2026", value:77.4},{label:"Jun 2026", value:74.0},{label:"Jul 2026", value:75.8},
  ];

  var SILVER_DATA = [
    {label:"Aug 2021", value:23.5},{label:"Sep 2021", value:23.17},{label:"Oct 2021", value:22.85},
    {label:"Nov 2021", value:22.59},{label:"Dec 2021", value:21.84},{label:"Jan 2022", value:21.16},
    {label:"Feb 2022", value:21.0},{label:"Mar 2022", value:20.16},{label:"Apr 2022", value:19.4},
    {label:"May 2022", value:19.0},{label:"Jun 2022", value:20.72},{label:"Jul 2022", value:22.35},
    {label:"Aug 2022", value:23.9},{label:"Sep 2022", value:23.87},{label:"Oct 2022", value:24.21},
    {label:"Nov 2022", value:24.49},{label:"Dec 2022", value:24.34},{label:"Jan 2023", value:24.6},
    {label:"Feb 2023", value:24.88},{label:"Mar 2023", value:24.7},{label:"Apr 2023", value:25.0},
    {label:"May 2023", value:25.7},{label:"Jun 2023", value:26.41},{label:"Jul 2023", value:26.45},
    {label:"Aug 2023", value:26.65},{label:"Sep 2023", value:27.19},{label:"Oct 2023", value:27.97},
    {label:"Nov 2023", value:28.81},{label:"Dec 2023", value:29.0},{label:"Jan 2024", value:28.55},
    {label:"Feb 2024", value:28.37},{label:"Mar 2024", value:27.64},{label:"Apr 2024", value:27.51},
    {label:"May 2024", value:27.22},{label:"Jun 2024", value:26.53},{label:"Jul 2024", value:26.45},
    {label:"Aug 2024", value:26.0},{label:"Sep 2024", value:27.24},{label:"Oct 2024", value:28.19},
    {label:"Nov 2024", value:28.83},{label:"Dec 2024", value:30.27},{label:"Jan 2025", value:31.36},
    {label:"Feb 2025", value:32.0},{label:"Mar 2025", value:32.87},{label:"Apr 2025", value:33.87},
    {label:"May 2025", value:34.82},{label:"Jun 2025", value:35.91},{label:"Jul 2025", value:36.81},
    {label:"Aug 2025", value:38.0},{label:"Sep 2025", value:59.41},{label:"Oct 2025", value:80.78},
    {label:"Nov 2025", value:100.32},{label:"Dec 2025", value:121.58},{label:"Jan 2026", value:107.01},
    {label:"Feb 2026", value:90.0},{label:"Mar 2026", value:84.03},{label:"Apr 2026", value:78.27},
    {label:"May 2026", value:71.97},{label:"Jun 2026", value:65.0},{label:"Jul 2026", value:64.96},
  ];

  var NASDAQ100_DATA = [
    {label:"Aug 2021", value:370.0},{label:"Sep 2021", value:373.56},{label:"Oct 2021", value:380.24},
    {label:"Nov 2021", value:387.91},{label:"Dec 2021", value:387.18},{label:"Jan 2022", value:394.1},
    {label:"Feb 2022", value:395.0},{label:"Mar 2022", value:355.34},{label:"Apr 2022", value:315.02},
    {label:"May 2022", value:275.0},{label:"Jun 2022", value:269.57},{label:"Jul 2022", value:266.32},
    {label:"Aug 2022", value:260.0},{label:"Sep 2022", value:268.44},{label:"Oct 2022", value:281.65},
    {label:"Nov 2022", value:293.25},{label:"Dec 2022", value:298.58},{label:"Jan 2023", value:312.23},
    {label:"Feb 2023", value:319.1},{label:"Mar 2023", value:329.24},{label:"Apr 2023", value:340.0},
    {label:"May 2023", value:348.46},{label:"Jun 2023", value:354.42},{label:"Jul 2023", value:357.93},
    {label:"Aug 2023", value:370.91},{label:"Sep 2023", value:374.96},{label:"Oct 2023", value:380.94},
    {label:"Nov 2023", value:393.35},{label:"Dec 2023", value:400.0},{label:"Jan 2024", value:408.36},
    {label:"Feb 2024", value:423.16},{label:"Mar 2024", value:433.78},{label:"Apr 2024", value:439.47},
    {label:"May 2024", value:444.22},{label:"Jun 2024", value:462.2},{label:"Jul 2024", value:466.25},
    {label:"Aug 2024", value:480.0},{label:"Sep 2024", value:487.67},{label:"Oct 2024", value:491.21},
    {label:"Nov 2024", value:498.8},{label:"Dec 2024", value:504.3},{label:"Jan 2025", value:509.02},
    {label:"Feb 2025", value:510.0},{label:"Mar 2025", value:513.22},{label:"Apr 2025", value:520.39},
    {label:"May 2025", value:516.58},{label:"Jun 2025", value:517.97},{label:"Jul 2025", value:526.49},
    {label:"Aug 2025", value:530.0},{label:"Sep 2025", value:537.38},{label:"Oct 2025", value:549.79},
    {label:"Nov 2025", value:559.52},{label:"Dec 2025", value:570.2},{label:"Jan 2026", value:579.02},
    {label:"Feb 2026", value:590.0},{label:"Mar 2026", value:588.6},{label:"Apr 2026", value:579.33},
    {label:"May 2026", value:577.58},{label:"Jun 2026", value:570.0},{label:"Jul 2026", value:580.0},
  ];


  var SPX_DATA = [
    {label:"Aug 2021", value:4454.21},
    {label:"Sep 2021", value:4445.54},
    {label:"Oct 2021", value:4460.71},
    {label:"Nov 2021", value:4667.39},
    {label:"Dec 2021", value:4674.77},
    {label:"Jan 2022", value:4573.82},
    {label:"Feb 2022", value:4435.98},
    {label:"Mar 2022", value:4391.27},
    {label:"Apr 2022", value:4391.30},
    {label:"May 2022", value:4040.36},
    {label:"Jun 2022", value:3898.95},
    {label:"Jul 2022", value:3911.73},
    {label:"Aug 2022", value:4158.56},
    {label:"Sep 2022", value:3850.52},
    {label:"Oct 2022", value:3726.05},
    {label:"Nov 2022", value:3917.49},
    {label:"Dec 2022", value:3912.38},
    {label:"Jan 2023", value:3960.66},
    {label:"Feb 2023", value:4079.68},
    {label:"Mar 2023", value:3968.56},
    {label:"Apr 2023", value:4121.47},
    {label:"May 2023", value:4146.17},
    {label:"Jun 2023", value:4345.37},
    {label:"Jul 2023", value:4508.08},
    {label:"Aug 2023", value:4426.24},
    {label:"Sep 2023", value:4409.10},
    {label:"Oct 2023", value:4258.98},
    {label:"Nov 2023", value:4460.06},
    {label:"Dec 2023", value:4685.05},
    {label:"Jan 2024", value:4804.49},
    {label:"Feb 2024", value:5011.96},
    {label:"Mar 2024", value:5170.57},
    {label:"Apr 2024", value:5095.46},
    {label:"May 2024", value:5235.23},
    {label:"Jun 2024", value:5415.14},
    {label:"Jul 2024", value:5542.89},
    {label:"Aug 2024", value:5502.17},
    {label:"Sep 2024", value:5626.12},
    {label:"Oct 2024", value:5792.32},
    {label:"Nov 2024", value:5929.92},
    {label:"Dec 2024", value:6010.91},
    {label:"Jan 2025", value:5979.52},
    {label:"Feb 2025", value:6038.69},
    {label:"Mar 2025", value:5683.98},
    {label:"Apr 2025", value:5369.50},
    {label:"May 2025", value:5810.92},
    {label:"Jun 2025", value:6029.95},
    {label:"Jul 2025", value:6296.50},
    {label:"Aug 2025", value:6408.95},
    {label:"Sep 2025", value:6584.02},
    {label:"Oct 2025", value:6735.69},
    {label:"Nov 2025", value:6740.89},
    {label:"Dec 2025", value:6853.03},
    {label:"Jan 2026", value:6929.12},
    {label:"Feb 2026", value:6893.81},
    {label:"Mar 2026", value:6654.42},
    {label:"Apr 2026", value:6957.01},
    {label:"May 2026", value:7412.55},
    {label:"Jun 2026", value:7450.03},
    {label:"Jul 2026", value:7513.50}
  ];

  // Play data: the charts show the last PLAY_N months. The risk label uses the full 5-year history
  // (PLAY_DD), so ETFs still show up as calmer than single stocks. play.json (daily GitHub Action) replaces the embedded series.
  var PLAY_N = 36;
  var PLAY_START = { y:2021, m:8 };
  var PLAY_DD = {};
  var PLAY_MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var PLAY_SERIES = { allworld:ALLWORLD_DATA, spx:SPX_DATA, nasdaq100:NASDAQ100_DATA, gold:GOLD_DATA, silver:SILVER_DATA, btc:BITCOIN_DATA, eth:ETH_DATA, sol:SOL_DATA, nflx:NFLX_DATA, aapl:AAPL_DATA, msft:MSFT_DATA, nvda:NVDA_DATA, tsla:TSLA_DATA, asml:ASML_DATA, googl:GOOGL_DATA, amzn:AMZN_DATA, meta:META_DATA, nke:NKE_DATA };
  function playSetStart(label){
    var p = String(label).split(' ');
    PLAY_START = { y:parseInt(p[1], 10), m:PLAY_MON.indexOf(p[0]) + 1 };
  }
  (function(){
    Object.keys(PLAY_SERIES).forEach(function(k){
      var a = PLAY_SERIES[k];
      PLAY_DD[k] = assetMaxDrop(a);
      if(a.length > PLAY_N) a.splice(0, a.length - PLAY_N);
    });
    playSetStart(PLAY_SERIES.spx[0].label);
  })();


  var SECTIONS_NL = [
    {
      learnMore:"Stel je voor dat je één aandeel koopt van een bedrijf waar je in gelooft. Die aankoop maakt je een kleine eigenaar — geen geldschieter, geen klant, maar een echte eigenaar. Als het bedrijf floreert, kan winst naar jou terugvloeien als dividend, en kan de waarde van jouw deel groeien. Als het moeilijk gaat, kan jouw deel in waarde dalen, en als het bedrijf omvalt, staan eigenaren achteraan om iets terug te krijgen, ver achter geldschieters en obligatiehouders. Dat is de kern van beleggen: als eigenaar neem je meer risico dan een geldschieter, maar je deelt ook rechtstreeks mee in de opwaartse kant, zonder plafond aan hoe goed het kan gaan. Elke keer dat je een aandelenkoers checkt, zie je wat de markt op dat moment denkt dat jouw deel van dat bedrijf waard is — een getal dat voortdurend verschuift zodra nieuwe informatie binnenkomt, maar dat je eigendom niet wegneemt. Dat onderscheid begrijpen — eigenaar versus geldschieter — is het nuttigste mentale model voor alles wat je verder over beleggen zult leren.",
      questions:[
        { q:"Wat koop je eigenlijk als je een aandeel koopt?", options:["Een klein eigendomsbelang","Een lening aan het bedrijf","Een gegarandeerde jaarlijkse dividenduitkering","Een zetel in de raad van bestuur"], correct:0, explain:"Een aandeel vertegenwoordigt gedeeltelijk eigendom van een bedrijf. Als eigenaar heb je recht op een deel van de winst en bezittingen — al is dat nooit gegarandeerd." },
        { q:"Als een aandeel dat je bezit in prijs stijgt, wat betekent dat voor jou?", options:["Je aandelen zijn op papier meer waard — je verdient pas echt geld zodra je verkoopt","Het bedrijf stuurt je een bonusbetaling","Niets, totdat het bedrijf een aankondiging doet","Het extra geld wordt automatisch binnen een paar werkdagen op je bankrekening gestort"], correct:0, explain:"Een stijgende prijs betekent alleen dat je aandelen op papier meer waard zijn — dat heet een 'ongerealiseerde' winst. Je verdient pas echt geld zodra je je aandelen weer verkoopt op een platform; pas dan wordt het een werkelijke, gerealiseerde winst." },
        { q:"Wat is een dividend?", options:["Winst die het bedrijf aan aandeelhouders uitkeert","De prijs die je betaalt voor een aandeel","Kosten die brokers rekenen voor elke aandelentransactie die je doet","Een belasting op beurswinsten"], correct:0, explain:"Niet elk bedrijf keert dividend uit — veel bedrijven investeren winst juist terug in groei. Als ze het wel doen, is het contant geld dat rechtstreeks naar aandeelhouders gaat, meestal elk kwartaal." },
        { q:"Wat is de aandelenmarkt, in gewone taal?", options:["Eén gebouw waar aandelen worden gedrukt","Een overheidsinstantie die dagelijks de aandelenprijzen vaststelt","Een marktplaats waar beleggers aandelen kopen en verkopen","Een spaarrekening voor bedrijfswinsten"], correct:2, explain:"Het is een netwerk van beurzen — zoals de NYSE of Nasdaq — waar kopers en verkopers de hele handelsdag door een prijs voor aandelen overeenkomen." },
        { q:"Als de aandelenkoers van een bedrijf daalt, wat gebeurt er dan met jouw aandelen?", options:["Je bezit hetzelfde aantal aandelen, alleen minder waard","Het bedrijf neemt ze terug","Ze worden automatisch verkocht en omgezet in contant geld op je rekening","Je bent het bedrijf geld verschuldigd"], correct:0, explain:"Eigendom verandert niet met de prijs. Je houdt nog steeds dezelfde aandelen — hun marktwaarde is alleen gedaald, op papier, totdat je verkoopt." }
      ],
      intermediate:[
        { q:"Als een bedrijf failliet gaat, waar staan gewone aandeelhouders dan in de rij om terugbetaald te worden?", options:["Als eerste, vóór alle schuldeisers","Tegelijk met de lonen van werknemers","Na obligatiehouders en andere schuldeisers","Aandeelhouders krijgen een gegarandeerde vaste uitkering"], correct:2, explain:"Gewone aandeelhouders staan achteraan in de rij — obligatiehouders en andere schuldeisers worden eerst betaald, mede daarom zijn aandelen risicovoller dan obligaties." },
        { q:"Wat betekent het als een bedrijf 'preferente aandelen' uitgeeft?", options:["Een speciaal soort aandeel dat alleen insiders, oprichters en medewerkers mogen kopen","Een aandeel dat nooit in waarde kan dalen","Aandelen met meestal een vast dividend en voorrang, maar zonder stemrecht","Een gegarandeerde lening"], correct:2, explain:"Preferente aandelen zitten tussen obligaties en gewone aandelen in — stabieler inkomen en voorrang bij een uitkering, maar meestal lever je stemrecht in." }
      ],
      advanced:[
        { q:"Wat doet een aandeleninkoop (share buyback) doorgaans voor bestaande aandeelhouders?", options:["Vermindert het aantal uitstaande aandelen, waardoor elk aandeel een groter belang wordt","Heeft geen effect op eigendom","Dwingt hen te verkopen","Verwatert hun eigendom, omdat het bedrijf nu minder aandelen heeft om de waarde over te verdelen"], correct:0, explain:"Door aandelen in te trekken, verkleint een bedrijf het aantal uitstaande aandelen — zo vertegenwoordigt elk overgebleven aandeel een iets groter deel van het bedrijf." }
      ]
    },
    {
      learnMore:"Prijzen bewegen niet volgens een vaste formule — ze bewegen omdat miljoenen kopers en verkopers voortdurend, in realtime, opnieuw onderhandelen over wat een bedrijf waard is, op basis van nieuwe informatie, verwachtingen en stemming. Een periode van optimisme en stijgende prijzen heet een bullmarkt; een aanhoudende daling een bearmarkt. Ergens daartussenin zit de gewone dagelijkse ruis: volatiliteit, de natuurlijke op-en-neer beweging van elk actief verhandeld bezit. Niets hiervan is betekenisloos toeval — het weerspiegelt echte onenigheid over de toekomst. De prijs van een aandeel bevat vandaag al ieders beste inschatting van de winst van morgen, dus nieuws beweegt de prijs alleen als het die inschatting verandert. Daarom kan zelfs 'goed' nieuws een prijs laten dalen, als het net niet zo goed was als iedereen stiekem had verwacht. Zoom ver genoeg uit, over een index als de S&P 500 die honderden bedrijven tegelijk volgt, en de dagelijkse ruis vervlakt tot een langer verhaal — een verhaal dat historisch gezien over lange periodes de neiging heeft opwaarts te bewegen, ook al is geen enkele dag ooit gegarandeerd.",
      questions:[
        { q:"Wat is een 'bullmarkt'?", options:["Een markt waarin uitsluitend grondstoffen worden verhandeld","Een periode van dalende prijzen","Een periode van stijgende prijzen en optimisme","Eén dag met een hoog handelsvolume"], correct:2, explain:"Bullmarkten zijn aanhoudende opwaartse bewegingen, meestal gekoppeld aan groei en vertrouwen. Een bearmarkt is het tegenovergestelde — een aanhoudende neergang." },
        { q:"Wat bepaalt vooral de prijs van een aandeel op elk moment?", options:["Een vast getal dat door de beurs wordt bepaald","De gemiddelde prijs van het aandeel over het afgelopen decennium","De oprichtingsdatum van het bedrijf","Wat kopers willen betalen en verkopers willen accepteren"], correct:3, explain:"Prijzen bewegen op basis van vraag en aanbod, van moment tot moment — gevormd door winstcijfers, nieuws en veranderende verwachtingen over de toekomst." },
        { q:"Wat betekent 'volatiliteit' bij beleggen?", options:["Hoeveel aandelen er beschikbaar zijn om te kopen","Hoe vaak een bedrijf van naam verandert","De totale waarde van een bedrijf","Hoeveel een prijs op en neer beweegt over tijd"], correct:3, explain:"Een volatiel aandeel schommelt sterk in prijs; een stabiel aandeel beweegt geleidelijk. Hogere volatiliteit betekent meestal hoger risico — en hoger potentieel rendement." },
        { q:"Wat is een aandelenindex, zoals de S&P 500?", options:["Een door de overheid vastgesteld prijsplafond","Het aandeel van één bedrijf","Een mandje dat veel aandelen samen volgt","Een soort obligatie"], correct:2, explain:"Een index bundelt veel aandelen — de S&P 500 volgt ongeveer 500 grote Amerikaanse bedrijven — om een beeld te geven van 'de markt', niet van één aandeel." },
        { q:"De 'marktkapitalisatie' van een bedrijf wordt berekend als:", options:["Aandelenkoers × totaal aantal aandelen","Jaarwinst ÷ dividendrendement","Omzet min kosten","Totaal aantal werknemers × gemiddeld salaris"], correct:0, explain:"Marktkapitalisatie is de waarde die de markt aan een bedrijf toekent — een aandelenkoers van $50 met 2 miljard uitstaande aandelen betekent een marktkapitalisatie van $100 miljard." }
      ],
      intermediate:[
        { q:"Wat is een 'correctie' in markttermen?", options:["Een wijziging in het winstrapport van een bedrijf","Een daling van 10% of meer vanaf een recente piek","Eén enkele dag met een daling","Een aanpassing van het tickersymbool van een aandeel"], correct:1, explain:"Een correctie is een daling van ongeveer 10% of meer ten opzichte van een recente piek — kleiner en vaker voorkomend dan een volledige bearmarkt." },
        { q:"Waarom kan een aandeel blijven dalen, zelfs na sterke winstcijfers?", options:["De beurs zet de prijs een dag vast","Het is illegaal dat een aandeel daalt nadat een bedrijf goede winstcijfers meldt","De resultaten bleven achter bij wat de markt al had ingeprijsd","Winstcijfers hebben nooit invloed op de prijs"], correct:2, explain:"Prijzen reageren op resultaten ten opzichte van verwachtingen, niet op resultaten op zichzelf — zelfs 'goede' winstcijfers kunnen een hoge lat missen en een aandeel laten dalen." },
        { q:"Wanneer een centrale bank de rente verhoogt om inflatie te bestrijden, wat doet dat doorgaans met aandelenkoersen?", options:["Aandelenkoersen stijgen meestal, omdat bedrijven bij hogere rente veel meer verdienen op hun geld","Aandelenkoersen dalen vaak, omdat lenen duurder wordt en toekomstige winst minder waard is","Rentetarieven hebben alleen invloed op obligatiekoersen, nooit op aandelen","Aandelenkoersen worden totaal niet beïnvloed door rentetarieven"], correct:1, explain:"Hogere rentetarieven verhogen de leenkosten voor bedrijven en consumenten, en maken toekomstige winsten in huidig geld minder waard — beide drukken doorgaans op aandelenwaarderingen, daarom reageren markten vaak negatief op renteverhogingen." },
        { q:"Wat betekent 'concurrentierisico' als je naar een aandeel kijkt?", options:["Concurrenten kunnen klanten overnemen en de winst onder druk zetten", "De kans dat de topmensen van het bedrijf overstappen naar een concurrent", "Het risico dat de koers van een concurrent harder stijgt dan de eigen koers van het bedrijf", "De kosten die een bedrijf betaalt om te concurreren met andere bedrijven op dezelfde beurs"], correct:0, explain:"Concurrentierisico gaat over hoe makkelijk anderen de plek van een bedrijf kunnen innemen. Bedrijven met een sterk merk, patenten of trouwe klanten zijn moeilijker te vervangen. In Guide is dit de stap Competitor risk." },
        { q:"Waarom is het slimmer om aandelen binnen dezelfde industrie te vergelijken dan tussen industrieën?", options:["Aandelen uit verschillende industrieën mogen niet aan dezelfde beurs genoteerd staan", "Industrieën met bekendere merken hebben altijd de hoogste aandelenkoersen, wat hun winst ook is", "K/W en marges verschillen per industrie, dus vergelijk je beter vergelijkbare bedrijven", "Vergelijken binnen één industrie is een wettelijke verplichting voor beleggers"], correct:2, explain:"Een bank en een softwarebedrijf hebben heel andere winstmarges en waarderingen, dus een 'goedkope' K/W zegt tussen industrieën weinig. Daarom laat Guide je eerst een industrie kiezen." },
        { q:"Wat zegt een analistenconsensus zoals 'Buy' of 'Hold' je?", options:["Een belofte van de beurs zelf dat de koers van het aandeel gaat stijgen", "Het deel van alle beleggers dat het aandeel al bezit en wil blijven houden", "Een rating van de overheid die bepaalt of je het aandeel mag kopen", "De gezamenlijke mening van analisten, die ook fout kan zijn"], correct:3, explain:"De consensus is de gezamenlijke mening van professionele analisten. Een Hold of Sell is een waarschuwingssignaal, maar analisten zitten er vaak naast, dus gebruik het nooit als enige reden. In Guide voedt dit de stap Future outlook." }
      ],
      advanced:[
        { q:"Wat meet de Consumentenvertrouwensindex, en waarom houden beleggers deze in de gaten?", options:["Hoe zeker centrale bankiers zijn over hun eigen rentebeleid en inflatiedoelen","Hoe optimistisch huishoudens zijn over de economie en hun eigen financiën","Het totale handelsvolume op de aandelenmarkt","Hoeveel nieuwe bedrijven een beursnotering krijgen"], correct:1, explain:"Het is een op enquêtes gebaseerde graadmeter voor het optimisme van huishoudens. Omdat consumentenbestedingen een groot deel van de economische activiteit aandrijven, wijst een stijgende index vaak op sterkere toekomstige bestedingen — en een dalende index kan een vroege waarschuwing zijn." },
        { q:"In de eurozone, welke instelling bepaalt de belangrijkste rente die doorwerkt in de Europese leenkosten?", options:["De Europese Centrale Bank (ECB)","De nationale regering van elk land afzonderlijk","De London Stock Exchange","Individuele commerciële banken, onafhankelijk van elkaar"], correct:0, explain:"De ECB bepaalt de basisrente voor de eurozone. Haar beslissingen beïnvloeden alles, van hypotheekrentes tot hoe duur het is voor bedrijven om te lenen en te investeren." },
        { q:"Tijdens de financiële crisis van 2008 raakte een golf van hypotheekwanbetalingen grote banken zwaar. Wat gebeurt er over het algemeen met aandelenkoersen tijdens zo'n systeemcrisis?", options:["Prijzen blijven volledig stabiel, want financiële crises hebben geen enkele invloed op aandelen","Alleen bankaandelen worden geraakt; alle andere sectoren blijven ongemoeid","Prijzen dalen doorgaans sterk, doordat angst en gedwongen verkopen zich verspreiden","Prijzen schieten omhoog door de onzekerheid"], correct:2, explain:"2008 kende brede, scherpe dalingen — niet alleen bij bankaandelen. Angst en gedwongen verkopen verspreiden zich doorgaans over bijna elke sector tijdens een systeemcrisis, niet alleen de sector waar het begon." },
        { q:"Als een land onverwacht een veel hogere werkloosheid rapporteert dan economen hadden voorspeld, wat is dan doorgaans de eerste reactie op de aandelenmarkt?", options:["Aandelenkoersen worden nooit beïnvloed door werkgelegenheidscijfers","Prijzen dalen vaak, omdat het een verzwakkende economie en lagere bestedingen signaleert","Het heeft alleen invloed op de munt, nooit op aandelen","Prijzen stijgen meestal, omdat minder mensen aan het werk bedrijven veel geld bespaart op loonkosten"], correct:1, explain:"Zwakke werkgelegenheidscijfers wijzen op een mogelijk vertragende economie, wat kan betekenen dat consumenten minder besteden en bedrijven minder winst maken — een combinatie die markten doorgaans snel, en negatief, inprijzen." }
      ]
    },
    {
      learnMore:"Elke aandelenkoers verbergt een klein vocabulaire dat een kale prijs omzet in iets waar je daadwerkelijk over kunt redeneren. Een K/W-verhouding vertelt je hoeveel dollar beleggers betalen voor elke dollar aan huidige winst van een bedrijf — een grove vuistregel voor of een aandeel duur of goedkoop oogt ten opzichte van de winst. WPA splitst de totale winst op naar een bedrag per aandeel, zodat je een reuzenbedrijf op gelijke voet kunt vergelijken met een klein bedrijf. Dividendrendement herformuleert de uitkering van een bedrijf als percentage van de aandelenkoers, zodat een dividend van $2 iets anders betekent bij een aandeel van $20 dan bij een aandeel van $200. Geen van deze getallen geeft je op zichzelf een oordeel — een lage K/W kan een koopje zijn, of de markt kan stilletjes echte problemen inprijzen. Het zijn hulpmiddelen om betere vragen te stellen, geen antwoorden op zich. En als je klaar bent om te handelen op basis van wat je hebt gevonden, maakt het type order ook uit: een marktorder ruilt snelheid in voor prijszekerheid, terwijl een limietorder je laat wachten tot jouw prijs.",
      questions:[
        { q:"Wat vertelt de K/W-verhouding (koers-winstverhouding, P/E) van een aandeel je?", options:["Het dividend per aandeel","Hoeveel aandelen er dagelijks op de beurs worden verhandeld","De totale schuld van het bedrijf","Hoeveel beleggers betalen per dollar winst van het bedrijf"], correct:3, explain:"Een K/W van 20 betekent dat beleggers $20 betalen voor elke $1 aan jaarlijkse winst — een grove maatstaf voor of een aandeel duur of goedkoop lijkt ten opzichte van de winst." },
        { q:"Wat is WPA (winst per aandeel, EPS)?", options:["De totale winst gedeeld door het aantal uitstaande aandelen","De transactiekosten per handeling","De totale omzet van een bedrijf","De prijs die je vandaag moet betalen om één aandeel te kopen"], correct:0, explain:"WPA vertaalt de totale winst naar een bedrag per aandeel, waardoor het makkelijker wordt om de winstgevendheid van sterk verschillende bedrijven te vergelijken." },
        { q:"Wat is het verschil tussen een marktorder en een limietorder?", options:["Marktorders worden direct uitgevoerd; limietorders pas tegen een prijs die jij instelt","Het zijn twee namen voor hetzelfde soort order, gebruikt door verschillende brokers wereldwijd","Limietorders zijn alleen voor verkopen","Marktorders kunnen maar één keer per dag geplaatst worden"], correct:0, explain:"Een marktorder geeft voorrang aan snelheid — je krijgt de huidige prijs. Een limietorder geeft voorrang aan prijs — deze wordt alleen uitgevoerd op het niveau dat jij aangeeft." },
        { q:"Waarom is rente-op-rente (compound interest) zo belangrijk voor langetermijnbeleggers?", options:["Het geldt alleen voor obligaties","Het garandeert elk jaar een vast rendement","Rendement levert weer rendement op, waardoor groei versnelt","Dat is niet zo — het is alleen relevant voor spaarrekeningen"], correct:2, explain:"Herbelegde winsten leveren zelf weer winst op. Over decennia gezien drijft dat rente-op-rente-effect vaak meer vermogen aan dan het oorspronkelijk geïnvesteerde bedrag." },
        { q:"Wat meet het dividendrendement?", options:["Het belastingtarief op dividendinkomsten","Het totale bedrag dat een bedrijf aan dividend uitkeert","De jaarlijkse dividenduitkering als percentage van de aandelenkoers","Het aantal keren per jaar dat een bedrijf dividend uitkeert aan aandeelhouders"], correct:2, explain:"Een jaarlijks dividend van $2 op een aandeel van $50 is een rendement van 4% — zo kun je dividendinkomsten vergelijken tussen aandelen, ongeacht hun prijs." }
      ],
      intermediate:[
        { q:"Een aandeel met een erg lage K/W-verhouding vergeleken met de sector kan betekenen dat:", options:["Het geen belasting betaalt","Het geen winst heeft","Het kan ondergewaardeerd zijn — of de markt prijst echte problemen in","Het altijd een koopje is, omdat goedkope aandelen vanzelf weer in waarde herstellen"], correct:2, explain:"Een goedkoop ogende K/W kan een echte kans zijn of juist een waarschuwingssignaal — er is meer onderzoek nodig om het verschil te zien." },
        { q:"Een bedrijf heeft €200 miljoen omzet en €30 miljoen nettowinst. Wat is de nettowinstmarge?", options:["30%", "15%", "6,7%", "85%"], correct:1, explain:"Nettowinstmarge = nettowinst ÷ omzet: €30 mln ÷ €200 mln = 15%. Het laat zien hoeveel van elke verkochte euro als winst overblijft. In Guide telt 15% of meer als gezond en onder 5% als fragiel." },
        { q:"Wat is het verschil tussen een trailing K/W en een forward K/W?", options:["Trailing gebruikt de winst van het afgelopen jaar, forward de verwachte winst", "Trailing is voor obligaties en fondsen, forward alleen voor aandelen van losse bedrijven", "Forward K/W telt het dividend mee, terwijl trailing K/W het dividend weglaat", "Ze verschillen alleen in welke beurs het getal dagelijks publiceert"], correct:0, explain:"Trailing K/W kijkt terug naar de winst van de afgelopen 12 maanden. Forward K/W gebruikt de verwachte winst en zegt dus meer over wat je betaalt voor de toekomst. De Gids-score in Guide gebruikt de forward K/W." },
        { q:"Een aandeel staat 35% onder zijn 3-jaarshoogtepunt. Wat zegt dat op zichzelf?", options:["Het is gegarandeerd een koopje, want koersen herstellen altijd naar het oude hoogtepunt", "Het bedrijf gaat vrijwel zeker failliet en moet je vermijden", "Het is te duur, want alleen stijgende aandelen zijn het waard om te bezitten", "Het is goedkoper dan eerst, maar je moet nog nagaan waarom"], correct:3, explain:"Een grote daling kan een koopje zijn of een bedrijf in echte problemen. Daarom combineert Guide de daling met K/W, winstmarge en vooruitzicht voordat een aandeel op de shortlist komt. De stap Historical potential kijkt eerst hoe ver een aandeel onder zijn hoogtepunt staat." },
        { q:"Waarom is omzet alleen niet genoeg om een bedrijf te beoordelen?", options:["Omzet is hetzelfde getal als winst, alleen onder een andere naam gerapporteerd", "Een bedrijf kan veel verkopen en toch weinig of geen winst maken", "Omzet telt alleen voor banken, andere bedrijven rapporteren iets anders", "Omzet verandert elke seconde, dus je kunt het nooit tussen bedrijven vergelijken"], correct:1, explain:"Omzet is de totale verkoop, winst is wat overblijft na kosten. Hoge omzet met een dunne marge is een waarschuwingssignaal. Daarom toont de Guide-tabel de omzet naast de marge." }
      ],
      advanced:[
        { q:"Waarom kunnen twee analisten sterk van mening verschillen over de 'reële waarde' van een aandeel?", options:["Een van beiden heeft per definitie een rekenfout gemaakt","Waardering hangt af van aannames over groei en risico, die redelijk kunnen verschillen","Reële waarde is één vast getal dat toezichthouders elk jaar berekenen en officieel publiceren","Er mag maar één analist gelijk hebben"], correct:1, explain:"Waardering is geen enkele formule — het is gebaseerd op aannames over de toekomst, dus kunnen redelijke analisten tot verschillende getallen komen." }
      ]
    },
    {
      learnMore:"Niet alle beleggingen spelen dezelfde rol. Bedrijfsaandelen geven je eigendom en een aanspraak op toekomstige groei, zonder plafond en zonder bodem. Staatsobligaties doen het tegenovergestelde: je leent geld voor een vast rendement, en ruilt opwaarts potentieel in voor voorspelbaarheid. ETF's zitten er als wrapper tussenin — één verhandelbare mand die tientallen of duizenden onderliggende aandelen of obligaties tegelijk kan bevatten, zodat je direct spreiding krijgt zonder elk onderdeel apart te kopen. Goud en zilver gedragen zich weer anders: ze keren niets uit en laten geen bedrijf groeien, maar veel beleggers houden ze aan als afdekking, een waardeopslag wanneer al het andere onzeker aanvoelt. Cryptovaluta is de nieuwste en meest afwijkende van de groep — het is geen aanspraak op de winst van een bedrijf en wordt niet gedekt door een overheid, dus de waarde steunt volledig op vraag, aanbod en vertrouwen in de onderliggende technologie. Geen van deze is simpelweg 'beter' dan de andere; ze gedragen zich verschillend onder verschillende omstandigheden, en precies daarom is het bewust mengen ervan zelf al een strategie.",
      questions:[
        { q:"Wat is het belangrijkste verschil tussen het bezitten van een bedrijfsaandeel en een staatsobligatie?", options:["Het is hetzelfde, alleen door verschillende brokers anders genoemd in verschillende landen","Aandelen zijn eigendom met variabel rendement; obligaties zijn leningen met vaste rente","Aandelen zijn altijd veiliger dan obligaties","Obligaties kunnen alleen door overheden worden gekocht"], correct:1, explain:"Aandelen maken je mede-eigenaar, met alle ups en downs van het bedrijf. Obligaties maken je een geldschieter, meestal tegen een vaste rente voor een vaste looptijd." },
        { q:"Wat is een ETF (exchange-traded fund)?", options:["Een soort spaarrekening die banken aanbieden, met een vaste en gegarandeerde jaarlijkse rente","Een cryptovaluta","Een mandje van veel bezittingen dat op de beurs wordt verhandeld als één aandeel","Het aandeel van één bedrijf"], correct:2, explain:"Een ETF bundelt veel bezittingen in één verhandelbaar product, waardoor je direct spreiding krijgt zonder elk onderliggend bezit apart te hoeven kopen." },
        { q:"Welke rol spelen goud en zilver doorgaans in een portefeuille?", options:["Een soort bedrijfsaandeel","Een waardeopslag die sommige beleggers gebruiken tegen inflatie","Een gegarandeerd vast inkomen","Snelgroeiende bezittingen die naar verwachting snel vermenigvuldigen"], correct:1, explain:"Edelmetalen leveren geen winst of rente op — ze worden meestal aangehouden als afdekking, en hun prijs wordt gedreven door vraag, aanbod en sentiment." },
        { q:"Wat maakt cryptovaluta anders dan een traditioneel aandeel?", options:["Het geeft geen eigendom in een bedrijf en wordt niet gedekt door winsten of overheidsgeld","Het keert altijd dividend uit","Het wordt in elk land ter wereld op precies dezelfde manier gereguleerd als gewone aandelen","Het heeft geen prijsvolatiliteit"], correct:0, explain:"Crypto is geen aanspraak op de winst van een bedrijf — de waarde komt voort uit vraag, aanbod en vertrouwen in de onderliggende technologie, een fundamenteel andere beleggingscategorie." },
        { q:"Welke van deze wordt over het algemeen gezien als de meest conservatieve, inkomensgerichte beleggingsvorm?", options:["Cryptovaluta","Edelmetalen","Individuele groeiaandelen","Staatsobligaties"], correct:3, explain:"Staatsobligaties, vooral van stabiele economieën, worden doorgaans gezien als minder risicovol — stabiele, voorspelbare rente in plaats van hoog groeipotentieel." }
      ],
      intermediate:[
        { q:"Waarom zou een belegger zowel aandelen als obligaties samen aanhouden?", options:["Het is verplicht bij elke broker","Er is geen echte reden, want obligaties en aandelen bewegen altijd precies hetzelfde op elke markt","Obligaties presteren altijd beter dan aandelen","Obligaties en aandelen gedragen zich vaak verschillend in neergangen, wat de schommelingen dempt"], correct:3, explain:"Obligaties hebben historisch gezien sommige aandelendalingen gedempt, daarom is een gemengde strategie gebruikelijk om groei en stabiliteit in balans te houden." },
        { q:"Wat is een belangrijk structureel risico dat specifiek is voor veel cryptobezittingen, maar niet voor traditionele aandelen?", options:["Ze zijn alleen op werkdagen te verhandelen, tijdens de gewone openingstijden van de beurs","Ze kunnen nooit verkocht worden","Beveiligingsrisico's bij beurzen of wallets, naast beperkte wettelijke bescherming","Ze betalen vennootschapsbelasting"], correct:2, explain:"Naast prijsschommelingen brengt crypto extra risico's met zich mee rond hacks van beurzen, verloren sleutels, en dunnere wettelijke vangnetten vergeleken met beursgenoteerde effecten." },
        { q:"Hoeveel aandelen, ETF's en cryptovaluta's bestaan er wereldwijd, ongeveer?", options:["Ongeveer 10.000 aandelen, 60.000 ETF's en minder dan 500 cryptovaluta's","Ongeveer 60.000 aandelen, 15.000 ETF's en 10.000+ cryptovaluta's","Ongeveer 500 aandelen, 5.000 ETF's en 60.000 cryptovaluta's","Ongeveer 1.000 aandelen, 1.000 ETF's en 1.000 cryptovaluta's"], correct:1, explain:"Er zijn wereldwijd ongeveer 60.000 beursgenoteerde bedrijven, zo'n 15.000 ETF's, en — zoals ook bij Bitcoin hierboven aan bod kwam — ruim 10.000 verschillende cryptovaluta's. Dat is veel keuze, en precies daarom is spreiding en weten wat je koopt zo belangrijk." }
      ],
      advanced:[
        { q:"Een ETF die de goudprijs volgt zonder fysiek goud aan te houden, loopt welk extra risico ten opzichte van het direct bezitten van goud?", options:["Het kan niet op de beurs worden verhandeld","Het keert een verplicht dividend uit","Tegenpartij- of fondsstructuurrisico","Geen, ze zijn identiek"], correct:2, explain:"Afhankelijk van de structuur kan een goud-ETF steunen op derivaten of niet-toegewezen bezittingen in plaats van fysieke baren — het is goed om dat vooraf te begrijpen." }
      ]
    },
    {
      learnMore:"Geen enkele aandelenkeuze, hoe goed die ook aanvoelt, zou je hele financiële toekomst moeten dragen — dat is het simpele inzicht achter spreiding. Verdeel je geld over veel bezittingen, en één tegenvaller wordt geen ramp meer. Combineer dat met een eerlijke blik op risico en rendement: meer risico nemen is hoe je de mogelijkheid van meer rendement verdient, nooit een garantie ervoor. Vanaf daar gaan de echte beslissingen niet over het kiezen van het 'beste' aandeel — ze gaan over allocatie: hoeveel gaat er naar aandelen versus obligaties versus cash, want die mix bepaalt meestal meer van je resultaat dan welk specifiek bedrijf je koos. Twee simpele gewoontes doen hier het meeste werk. Dollar-cost averaging — een vast bedrag op regelmatige momenten beleggen — betekent dat je automatisch meer koopt wanneer prijzen laag zijn en minder wanneer ze hoog zijn, zonder dat je iets hoeft te voorspellen. En herbalanceren — je mix periodiek weer richting je oorspronkelijke doel duwen — dwingt je stilletjes om winnaars die te groot zijn geworden te snoeien en achterblijvers aan te vullen, een gedisciplineerde manier om laag te kopen en hoog te verkopen zonder ooit te proberen de markt te timen.",
      questions:[
        { q:"Waarom spreiden beleggers over veel aandelen in plaats van er maar één te kopen?", options:["Het garandeert hogere rendementen","Om risico te spreiden, zodat één slechte belegging niet alles schaadt","Brokers rekenen veel lagere kosten als je meerdere verschillende aandelen bezit","Het is wettelijk verplicht"], correct:1, explain:"Als één bezitting sterk daalt, absorbeert een gespreide portefeuille de klap beter dan een geconcentreerde — een van de weinige echte gratis lunches in beleggen." },
        { q:"Wat is de algemene relatie tussen risico en verwacht rendement?", options:["Lager risico verslaat altijd hoger risico op de lange termijn","Risico en rendement staan los van elkaar","Hoger risico betekent meestal hoger potentieel rendement","Hoger risico betekent altijd lager rendement"], correct:2, explain:"Het is een afweging, geen garantie — risicovollere bezittingen moeten meer potentiële opbrengst bieden om beleggers te compenseren voor de extra onzekerheid." },
        { q:"Wat is een indexfonds?", options:["Een fonds dat alle — of de meeste — aandelen in een index koopt en aanhoudt","Een fonds dat alleen beschikbaar is voor institutionele beleggers","Een fonds dat de markt probeert te verslaan door winnende aandelen te kiezen","Een spaarobligatie uitgegeven door de overheid"], correct:0, explain:"In plaats van te gokken welke aandelen zullen winnen, bezit een indexfonds gewoon de hele mand — lage kosten, brede spreiding, en een veelgebruikt startpunt." },
        { q:"Wat is dollar-cost averaging (periodiek beleggen)?", options:["Je portefeuille één keer per jaar omzetten in contant geld","Alleen kopen wanneer de prijs het laagste punt bereikt","Een vast bedrag beleggen op vaste momenten, ongeacht de prijs","De prijs van elk afzonderlijk aandeel in de S&P 500 elke maand middelen"], correct:2, explain:"Door regelmatig hetzelfde bedrag te beleggen, koop je automatisch meer aandelen wanneer prijzen laag zijn en minder wanneer ze hoog zijn — zo vlak je het effect van timing uit." },
        { q:"Wat betekent 'asset allocatie'?", options:["De kosten die je broker rekent","De volgorde waarin je in de loop van de tijd besluit je bezittingen te verkopen","De specifieke aandelen die je bezit","Hoe je je geld verdeelt over aandelen, obligaties en cash"], correct:3, explain:"Allocatie is de grote lijn van je mix — aandelen versus obligaties versus cash — en dat bepaalt meestal meer van je resultaat op lange termijn dan welke specifieke aandelen je kiest." },
        { q:"Les van langetermijnbeleggers: wat telt meestal zwaarder dan het perfecte moment om te kopen?", options:["Tijd in de markt: jarenlang belegd blijven","Wachten op een gegarandeerde tip","De markt timen: precies op de bodem kopen en op de top verkopen","Elke dag de koersen checken"], correct:0, explain:"Niemand timet de markt consistent. Beleggers die door de pieken en dalen heen belegd blijven, doen het meestal beter dan wie in- en uitstapt, want de beste dagen volgen vaak vlak na de slechtste." },
        { q:"Les van beleggers: waarom is een brede ETF een sterk startpunt voor beginners vergeleken met losse aandelen kiezen?", options:["Hij spreidt het risico over veel bedrijven tegen lage kosten","Hij kan nooit in waarde dalen","Het is het enige product dat een beginner legaal mag kopen bij een broker","Hij garandeert elk jaar winst"], correct:0, explain:"Een brede ETF bezit honderden bedrijven voor een lage vergoeding. Dat na kosten verslaan is moeilijk, zelfs voor professionals, dus het is een lastige maatstaf voor de aandelenkeuzes van een beginner." },
        { q:"Les van beleggers: welk gedrag verslaat meestal beslissingen op gevoel?", options:["Meegaan met hebzucht, want dat loont snel","Kopen wat het hardst stijgt, uit enthousiasme en uit angst om mooie kansen en winst te missen","Alles verkopen bij de eerste daling","Rationeel blijven: voorzichtig als de markt oververhit is, kopen als anderen bang zijn"], correct:3, explain:"Hebzucht en angst zijn de grootste vijanden van een belegger. Kopen in een hete markt en verkopen in een crisis legt verliezen vast; een plan en rationele regels voorkomen dat emoties met je geld aan de haal gaan." }
      ],
      intermediate:[
        { q:"Wat is 'herbalanceren' van een portefeuille?", options:["Al je bezittingen verkopen en helemaal opnieuw beginnen vanaf nul","Je bezit periodiek weer afstemmen op je doelverdeling","Alleen meer van je winnaars kopen","Een belastingaangifte-verplichting"], correct:1, explain:"Omdat sommige bezittingen sneller groeien dan andere, raakt je mix uit balans. Herbalanceren snoeit de winnaars en vult de achterblijvers aan om je beoogde risiconiveau te herstellen." },
        { q:"Wat is het belangrijkste risico van te veel spreiden?", options:["Te veel spreiden bestaat niet","Het verlaagt kosten automatisch tot nul","Rendement gaat op het marktgemiddelde lijken, waardoor je beste keuzes verwateren","Het is illegaal om meer dan een bepaald aantal aandelen op één rekening te bezitten"], correct:2, explain:"Te dun gespreid kan een portefeuille de brede markt gaan volgen — niet per se slecht, maar je winnaars hebben minder ruimte om het verschil te maken." }
      ],
      advanced:[
        { q:"Wat beschrijft 'correlatie' tussen twee bezittingen?", options:["Hun gecombineerde marktkapitalisatie","Welke van de twee een hogere prijs heeft","Hoe nauw hun prijsbewegingen elkaar volgen","Welke van de twee een groter dividend uitkeert"], correct:2, explain:"Lage of negatieve correlatie is wat spreiding daadwerkelijk risicoverlagend maakt — bezittingen die niet gelijk bewegen, dempen de schommelingen." }
      ]
    },
    {
      learnMore:"De kloof tussen willen beleggen en het daadwerkelijk doen is meestal kleiner dan het aanvoelt. Een account openen bij een Europees platform — Bitvavo en Kraken zijn twee bekende namen — kost doorgaans een geverifieerde ID, een gekoppelde bankrekening, en een paar minuten van je tijd; de identiteitscontrole (KYC) is overal een standaard wettelijke verplichting, geen waarschuwingssignaal specifiek voor één platform. Vanaf daar geldt een kleine transactiekost telkens wanneer je daadwerkelijk koopt of verkoopt, dus is het de moeite waard om even naar de kostenpagina van een platform te kijken voordat je begint, aangezien die kleine percentages oplopen over veel transacties of veel jaren. Veel beleggers leunen ook op aparte tools puur voor onderzoek: TradingView om prijsbewegingen in kaart te brengen, Yahoo Finance voor gratis koersen, nieuws en bedrijfscijfers — geen van beide vereist dat je erdoorheen handelt, ze zijn er alleen om te bekijken. Zet die onderdelen samen — een geverifieerd account, begrip van kosten, en een plek om onderzoek te doen — en je hebt alles wat je daadwerkelijk nodig hebt om je eerste transactie te plaatsen.",
      questions:[
        { q:"Wat heb je doorgaans nodig om een account te openen bij een Europees handels- of cryptoplatform?", options:["Een geldig ID, een bankrekening en een paar minuten om je aan te melden","Een minimum van tienduizend euro","Een geregistreerd bedrijf en een advocaat","Een schriftelijke aanbeveling van een bestaande, ervaren professionele handelaar"], correct:0, explain:"De meeste platforms — zoals Bitvavo of Kraken — hebben alleen identiteitsverificatie en een gekoppelde bankrekening nodig. Aanmelden zelf is meestal gratis en kost een paar minuten." },
        { q:"Waarom vereisen platforms identiteitsverificatie (KYC)?", options:["Om je gegevens aan adverteerders te verkopen","Het is wettelijk verplicht om fraude en witwassen te voorkomen","Alleen cryptoplatforms vereisen dit, effectenbrokers doen dat nooit","Alleen om het aanmelden lastiger te maken"], correct:1, explain:"'Know Your Customer'-controles zijn een wettelijke verplichting bij zowel effectenbrokers als cryptobeurzen — een standaardstap, geen waarschuwingssignaal." },
        { q:"Wat zijn transactiekosten (handelskosten)?", options:["Een kleine kost per transactie, vaak een percentage of een vast tarief","Kosten die alleen gevorderde handelaren betalen","Een belasting die je bij elke transactie rechtstreeks aan de overheid betaalt","Alleen een eenmalige aanmeldkosten"], correct:0, explain:"Bijna elk platform rekent iets per transactie — meestal een klein percentage of een vast tarief — het is de moeite waard om het kostenoverzicht van een platform te checken voordat je begint." },
        { q:"Waarvoor wordt TradingView gewoonlijk gebruikt?", options:["Je identiteit en woonadres verifiëren bij het openen van een nieuw brokeraccount","Online boodschappen doen","Belastingaangifte doen","Het analyseren van prijsbewegingen van aandelen, crypto en andere markten"], correct:3, explain:"TradingView is een veelgebruikte tool om grafieken te bekijken — veel beleggers gebruiken het om prijstrends te bestuderen, ook als ze via een ander platform handelen." },
        { q:"Waarvoor wordt Yahoo Finance doorgaans gebruikt?", options:["Het versturen van internationale bankoverschrijvingen tussen je eigen rekeningen","Het plaatsen van hoogfrequente transacties","Gratis toegang tot aandelenkoersen, financieel nieuws en bedrijfsdata","Het verifiëren van crypto-walletadressen"], correct:2, explain:"Yahoo Finance is een populaire gratis bron voor koersen, nieuws en basale bedrijfscijfers — een veelgebruikt startpunt voor onderzoek." }
      ],
      intermediate:[
        { q:"Wat is een praktische reden om kostenstructuren tussen platforms te vergelijken voordat je er één kiest?", options:["Kleine percentagekosten stapelen zich op en kunnen je langetermijnrendement beïnvloeden","Kosten worden na een jaar terugbetaald","Alleen professionele handelaren betalen kosten","Kosten zijn bij elk platform ter wereld identiek, dus het maakt echt niet uit welk je kiest"], correct:0, explain:"Een schijnbaar klein kostenverschil per transactie telt flink op als je vaak handelt of decennialang belegt — een paar minuten vergelijken vooraf is de moeite waard." },
        { q:"Waar is een 'limietorder' nuttig voor als je net begint op een nieuw platform?", options:["Alle kosten vermijden","Zelf de prijs bepalen waartegen je koopt of verkoopt","Identiteitsverificatie omzeilen","Garanderen dat je bij elke order altijd de laagst mogelijke prijs krijgt"], correct:1, explain:"Voor een beginnende handelaar die nog went aan een platform, biedt een limietorder een vangnet — je krijgt nooit een prijs die je niet had bedoeld." }
      ],
      advanced:[
        { q:"Waarom zou een belegger meer dan één platform of tool gebruiken — bijvoorbeeld een broker plus TradingView?", options:["Om expres dubbele kosten te betalen","Onderzoekstools en handelsplatforms specialiseren zich vaak in verschillende taken","Omdat geen enkel gereguleerd platform zowel aandelen kopen als prijsgrafieken mag aanbieden","Het is wettelijk verplicht"], correct:1, explain:"Veel beleggers doen onderzoek en bekijken grafieken op één tool, en voeren transacties uit via hun broker of beurs naar keuze — die twee taken hoeven niet op dezelfde plek te gebeuren." }
      ]
    }
  ];

  var GOALS = [
    { id:'what-is-stock', label:'Finance: what a stock is', unit:0 },
    { id:'market-moves', label:'Markets: why prices move', unit:1 },
    { id:'analyze-stocks', label:'Numbers: how to analyze a stock', unit:2 },
    { id:'investment-types', label:'Investments: which types exist', unit:3 },
    { id:'build-portfolio', label:'Portfolio: how to diversify', unit:4 },
    { id:'getting-started', label:'Platforms: how to start on a platform', unit:5 },
    { id:'playdata', label:'Play: how would my money have grown', unit:null, playdata:true },
    { id:'guide', label:'Guide: identify your own stock', unit:null, guide:true }
  ];

  var MAPPABLE_GOAL_COUNT = GOALS.filter(function(g){ return g.unit !== null; }).length;

  // Paste your deployed Google Apps Script Web App URL here to centralize feedback
  // (leave blank to keep feedback local-only, same as before).
  // e.g. "https://script.google.com/macros/s/AKfycbx.../exec"
  var FEEDBACK_ENDPOINT_URL = "https://script.google.com/macros/s/AKfycbw1JwyZGuaK5f4rb5GCC9aV40yvRc504cxWFDa57Azva6PZLhB81nrv6hQKRsotvXdrRA/exec";

  // ---------- i18n ----------
  // Note: the per-section "learn more" narratives (section.learnMore) stay
  // English-only for now. Quiz questions/options/explanations are fully
  // bilingual via SECTIONS_NL below. Everything else below is fully
  // translated chrome.
  var STRINGS = {
    en: {
      'topbar.level': 'level:',
      'topbar.streak': 'streak:',
      'topbar.score': '\u2605',

      'welcome.kicker': 'Welcome to',
      'welcome.mission': '<span style="color:var(--gold);">Confidence</span> for every investor.',
      'welcome.taglineLine1': "A quiz that <span style=\"color:var(--gold);\">teaches</span>.",
      'welcome.taglineLine2': "Real data to <span style=\"color:var(--gold);\">play</span>.",
      'welcome.taglineSub2': "Across stocks, funds and crypto.",
      'welcome.taglineSub': "<span style=\"color:var(--gold);\">Guidance</span> to investing.",
      'welcome.getStarted': 'Get started',
      'welcome.introduction': 'See intro again',
      'welcome.proceed': 'Continue',
      'welcome.disclaimer': "Education only, no financial advice.",

      'experience.title': "What's your experience?",
      'experience.question': 'Have you bought a stock or crypto before?',
      'experience.yes': 'Yes, I have',
      'experience.no': 'Not yet',
      'experience.howTitle': 'How StockFound works',
      'experience.name': '<strong>Foundation</strong> to learn, <strong>Found</strong> for your potential investment.',
      'experience.how0': '<strong>Learn</strong>, <strong>play</strong> with real data and <strong>guide</strong> to invest',
      'experience.how1': '<strong>Play</strong> unlocks once you finish the Beginner level of the quiz, <strong>Guide</strong> after two Intermediate quizzes.',
      'experience.didYouKnowTitle': 'Did you know?',
      'experience.stat1': 'of EU adults aged 18-50 want to invest but don\'t know how to start.',
      'experience.continue': 'Set your goals!',
      'experience.watchFirst': 'Continue',
      'experience.popupTitle': 'Watch the video first',
      'experience.popupText': 'Press play on the intro video above. It shows you in a few minutes how StockFound works. After that you can continue.',
      'experience.backToApp': 'Back to app',

      'goals.title': 'What do you want to learn?',
      'playdata.selectLabel': 'Select investment',
      'goals.subtitle': 'Select and we guide you further.',
      'goals.continue': 'Continue',

      'home.title': 'Learn to invest',
      'home.defaultSub': '5-minute quizzes, unlock new levels.',
      'home.recommendAll': "For your goals: focus on all sections.",
      'home.recommendSome': "For your goals: focus on {list}.",
      'home.sectionWord': 'section',
      'home.sectionsWord': 'sections',
      'home.and': 'and',
      'home.notStarted': 'Not started yet',
      'home.bestScore': '{pct}% best score',
      'home.recommendedTag': 'Recommended for you',
      'home.comingSoon': 'Coming soon',
      'home.seeAlsoPlaydata': 'See this in action with real numbers on the Play tab.',
      'home.playdataNote': 'You can also use the Play tab to see what would have actually happened with real data, and how much return you could have earned!',

      'quiz.check': 'Check',
      'quiz.continue': 'Continue',
      'quiz.seeResults': 'See results',
      'quiz.correct': 'Correct',
      'quiz.notQuite': 'Not quite',
      'quiz.headStatus': '{level} \u00B7 question {n} of {total}',
      'quiz.eyebrow': '{section} \u00B7 {level} \u2014 question {n} of {total}',
      'quiz.showSummary': 'Read summary first',
      'quiz.hideSummary': 'Hide summary',

      'summary.dailyClose': 'Daily close',
      'summary.correct': 'correct',
      'summary.scoreEarned': 'score earned',
      'summary.streak': 'streak',
      'summary.learnMoreQuestion': 'Want the fuller story behind this section?',
      'summary.learnMoreBtn': 'Learn more',
      'summary.hideBtn': 'Hide',
      'summary.listenBtn': 'Listen',
      'summary.stopBtn': 'Stop',
      'summary.feedbackPrompt': 'What would you like to learn more about in {section}?',
      'summary.feedbackPlaceholder': 'e.g. more on how dividends get taxed',
      'summary.sendFeedback': 'Send feedback',
      'summary.feedbackThanks': 'Thanks — saved for the next update.',
      'summary.backToPath': 'Back to quiz',
      'summary.congratsAll': "Congratulations — you've completed every beginner section. You're ready to get going!",
      'summary.congratsSection': "Congratulations — you're ready to get going!",

      'playdata.title': 'Play with data',
      'playdata.subtabExamples': 'Examples',
      'playdata.subtabBiggest': "Biggest companies",
      'big.title': "Largest companies by revenue",
      'big.sub': "S&P 100 companies by annual revenue, in billions of euros.",
      'big.all': "Top 15",
      'big.soon': "Revenue data arrives with the next data update.",
      'big.unit': "B",
      'insights.chart.title': "3-year price history (weekly, in euros)",
      'insights.chart.soon': "Price history arrives with the next data update.",
      'insights.chart.high': "3yr high",
      'insights.chart.low': "3yr low",
      'playdata.subtabScenario': 'Simulate',
      'playdata.intro': 'Real examples of how different investments have moved over the last years.',
      'playdata.riskOrderNote': 'They run from lower risk, broad and diversified, to higher risk: a single stock and a single cryptocurrency.',
      'playdata.allworldTitle': 'All World ETF',
      'playdata.allworldIntro': 'A fund that invests in thousands of stocks worldwide at once.',
      'playdata.allworldInsight': 'Steady growth over time, with dips along the way, like in 2022 when interest rates rose and inflation fears spread.',
      'playdata.allworldCaption': 'Illustrative monthly figures, indexed to 100 at the start. Not real-time data.',
      'playdata.spxTitle': 'S&P 500',
      'playdata.spxIntro': 'An index of 500 large U.S. companies, a benchmark for the American market.',
      'playdata.spxInsight': 'Strong growth, largely driven by tech stocks, with dips along the way, like in 2022 when interest rates rose sharply.',
      'playdata.spxCaption': 'Illustrative monthly averages, not real-time data.',
      'playdata.goldTitle': 'Gold',
      'playdata.goldIntro': 'A precious metal investors use to protect against inflation and uncertainty.',
      'playdata.goldInsight': 'A strong rise in recent years, as uncertainty and high inflation pushed investors toward safe havens.',
      'playdata.goldCaption': 'Illustrative monthly figures, not real-time data.',
      'playdata.btcTitle': 'Bitcoin',
      'playdata.btcIntro': 'Bitcoin is a cryptocurrency with no company or government behind it.',
      'playdata.btcInsight': 'Huge swings — sharp peaks, but also steep drops, like the 2022 "crypto winter".',
      'playdata.btcCaption': 'Illustrative monthly figures, not real-time data.',
      'playdata.nflxTitle': 'Netflix',
      'playdata.nflxIntro': 'One company\'s stock, so its price moves entirely on its own story.',
      'playdata.nflxInsight': 'A hard climb over the years, but also a crash of over 70% in 2022 after a shock subscriber loss. A single well-known stock can swing far harder than a diversified fund. This is just one example of a well known stock, you can analyse more under simulation.',
      'playdata.nflxCaption': "Illustrative monthly figures, adjusted for Netflix's November 2025 stock split. Not real-time data.",
      'playdata.crossLinkTypes': 'Want to know how ETFs, stocks, gold and crypto differ? See the "Investment types" section in the quiz.',
      'playdata.crossLinkMarkets': 'Curious why prices move? See "How markets move" in the quiz.',
      'playdata.crossLinkDCA': "Want to know more about DCA? It's explained in the \"Building a portfolio\" section of the quiz.",
      'playdata.whatifNewTitle': 'Simulations',
      'playdata.whatifNewIntro': 'Try your own hypothetical investment and see what it could be worth today.',
      'playdata.questionsHeading': 'These are the questions you can answer:',
      'playdata.whatifQuestion': 'What if I bought an ETF, stock, gold or crypto? What if I bought once at a specific moment? What if I bought a fixed amount per month? What would the gain or loss have been?',
      'playdata.assetLabel': 'Asset',
      'playdata.assetAllworld': 'All World',
      'playdata.assetStock': 'S&P 500',
      'playdata.assetGold': 'Gold (metals)',
      'playdata.assetCrypto': 'Crypto (Bitcoin)',
      'playdata.assetNflx': 'Netflix',
      'playdata.assetAapl': 'Apple',
      'playdata.assetMsft': 'Microsoft',
      'playdata.assetNvda': 'Nvidia',
      'playdata.assetTsla': 'Tesla',
      'playdata.assetAsml': 'ASML',
      'playdata.assetGoogl': 'Alphabet (Google)',
      'playdata.assetAmzn': 'Amazon',
      'playdata.assetMeta': 'Meta',
      'playdata.assetNke': 'Nike',
      'playdata.assetNasdaq100': 'Nasdaq-100',
      'playdata.assetSilver': 'Silver (metals)',
      'playdata.assetEth': 'Crypto (Ethereum)',
      'playdata.assetSol': 'Crypto (Solana)',
      'playdata.groupEtfs': 'ETFs',
      'playdata.groupMetals': 'Metals',
      'playdata.groupCrypto': 'Crypto',
      'playdata.groupStocks': 'Individual stocks (selected)',
      'playdata.dataScopeNote': 'Covers the largest stocks, the 3 largest cryptocurrencies, the 3 largest ETFs, gold and silver.',
      'playdata.compareLabel': 'Compare with',
      'playdata.compareNone': 'None',
      'playdata.amountLumpLabel': 'Amount invested (€)',
      'playdata.amountDcaLabel': 'Amount per month (€)',
      'playdata.chartIndexedNote': 'Both lines show what the same amount would have become, so they can be compared directly.',
      'playdata.tipInvested': 'invested',
      'playdata.compareLine': 'Compared to {asset}: €{finalValue} ({dir} {pct}%)',
      'playdata.diversifiedTitle': 'If you had split it evenly across all 5 examples instead:',
      'playdata.strategyLabel': 'Strategy',
      'playdata.strategyLump': 'Buy once',
      'playdata.strategyDca': 'Buy monthly (DCA)',
      'playdata.step1': 'Step 1: choose an investment type',
      'playdata.step2': 'Step 2: tap the line under the chart to set when you bought and when you sold (default: the full period shown)',
      'playdata.step3': 'Step 3: choose a buying strategy and an amount, and optionally another investment to compare with',
      'playdata.step4': 'Step 4: view the return you could have earned, and the risk label of the investment',
      'playdata.assumptions': '"Buy once" assumes a single lump-sum purchase made on your chosen buy date, held until your chosen sell date. "Buy monthly (DCA)" means dollar-cost averaging — investing your chosen amount every month across that same period instead of all at once, something many beginner investors do (as covered in the quiz), since it smooths out the effect of timing.',
      'playdata.caption': 'Based on the same illustrative monthly figures shown above.',
      'playdata.buyLabel': 'Bought in',
      'playdata.sellLabel': 'Sold in',
      'playdata.tradeInvalidRange': 'The sell month must be the same as or after the buy month.',
      'playdata.showExplanation': 'Show explanation',
      'playdata.more': 'More',
      'playdata.tabBiggest': 'Biggest',
      'playdata.insights': 'Insights',
      'big.note': 'S&P 100 \u00B7 revenue in \u20AC billions',
      'big.noteTail': 'revenue in \u20AC billions',
      'playdata.linkInsights': 'Insights',
      'playdata.linkIntro': 'Introduction',
      'playdata.linkExpl': 'Explanation',
      'playdata.lowerRisk': 'Lower risk',
      'playdata.higherRisk': 'Increased risk',
      'playdata.customize': 'Choose investment',
      'playdata.risk.low': 'Low risk',
      'playdata.risk.med': 'Medium risk',
      'playdata.risk.high': 'High risk',
      'playdata.risk.vhigh': 'Very high risk',
      'playdata.riskNote': 'Based on the biggest fall in the last 5 years: -{dd}% from peak to low.',
      'playdata.hideExplanation': 'Hide explanation',
      'playdata.showIntroduction': 'Show introduction',
      'playdata.hideIntroduction': 'Hide introduction',
      'playdata.resultLumpAmount': '\u20AC{amount} invested in {asset} in {buyMonth}, held until {sellMonth}, would be worth \u20AC{finalValue} today ({dir} {pct}%).',
      'playdata.resultDcaAmount': 'Investing \u20AC{amount} per month into {asset} from {buyMonth} to {sellMonth} would be worth \u20AC{finalValue} today ({dir} {pct}%).',
      'playdata.up': 'up',
      'playdata.down': 'down',

      'feedback.title': 'Feedback',
      'feedback.subtitle': 'Tell us what to add, fix or explain.',
      'feedback.weHearYou': 'We hear you!',
      'feedback.showResults': 'Show what others are saying',
      'feedback.hideResults': 'Hide what others are saying',
      'feedback.summarySubtext': 'This is the feedback collected so far, and where the app will be improved in future releases.',
      'feedback.dummyNote': 'Illustrative example for now — real numbers will appear here as feedback comes in.',
      'feedback.rateTitle': 'How would you rate the app?',
      'feedback.topicsTitle': 'Which topics would you like to learn more about?',
      'feedback.nameVoteTitle': 'What is a good app name?',
      'feedback.nameVoteSubtitle': 'Pick as many as you like — or suggest your own below.',
      'feedback.nameVoteCustomPlaceholder': 'Your own suggestion (optional)',
      'feedback.anythingElse': 'Anything else?',
      'feedback.placeholder': "What should StockFound cover next, or what's not working?",
      'feedback.send': 'Send feedback',
      'feedback.thanks': 'Thanks — your feedback is saved.',
      'privacy.link': 'Privacy',
      'install.btn': 'Add on phone',
      'share.btn': 'Share result',
      'sotd.label': 'Stock of the day',
      'sotd.status': "Financial status",
      'sotd.price': "Price level",
      'sotd.outlook': "Outlook",
      'sotd.score': "Guide score",
      'sotd.vs3': "vs 3yr max",
      'sotd.chart3': "Last 3 years",
      'play.medalHint': "Change a date + the strategy: earn a medal",
      'badge.first': "Earn your first medal",
      'badge.more': "{n} more to earn",
      'badge.unlocked': "Medal unlocked",
      'badge.close': "Collect award!",
      'progress.badgesTitle': "Medals",
      'fav.title': "Favorites: what changed",
      'fav.sinceVisit': "since your last visit",
      'fav.lastWeek': "vs last week",
      'fav.rating': "Guide score: {from} → {to}",
      'quizdata.dropQ': "Real data: which of these two stocks is further below its 3-year high today?",
      'quizdata.peQ': "Real data: which of these two stocks has the higher P/E (forward), so it is more expensive compared to its profit?",
      'quizdata.dropExp': "{a} is {pa}% below its 3-year high, {b} is {pb}%. The charts show the last 3 years.",
      'quizdata.peExp': "{a} has a P/E of {pa}, {b} has {pb}. A higher P/E means you pay more per euro of profit. The charts show the last 3 years.",
      'quizdata.table': "See these in the All stocks table",
      'quizdata.tapChart': "Tap a chart for details",
      'share.text': 'I scored {c} on StockFound: learning to invest with real data. https://stockfound.app',
      'share.correct': 'correct',
      'share.score': 'score earned',
      'share.streak': 'streak',
      'share.tag': 'Learn to invest with real data',
      'install.tip': 'Tip: add StockFound to your phone',
      'install.iosTitle': 'Add on phone',
      'install.iosText': 'Tap the Share icon in Safari, then choose Add to Home Screen. You get a StockFound icon, like an app.',
      'install.andText': 'Open the Chrome menu (the three dots) and choose Add to Home screen or Install app.',
      'install.deskText': 'Open this page on your phone. Or on a computer, choose the install icon in the address bar of Chrome or Edge.',
      'install.hint': 'Install first, then start learning: progress saved in Safari does not move to the app icon.',
      'privacy.title': 'Privacy',
      'privacy.text': 'We save the rating, topics and text you send, plus the date. We do not ask for your name or email, so feedback cannot be linked to you. Please do not put personal details in your text.',
      'privacy.stats': 'We also count visits anonymously, without cookies.',
      'feedback.disclaimerConfigured': 'Your feedback is saved on this device, and shared with the StockFound team so we can improve the app.',
      'feedback.disclaimerLocal': "Feedback stays on this device for now — there's no server behind this proof of concept yet.",
      'feedback.avgRating': 'Average rating: <strong>{avg} \u2605</strong> ({n} rating{plural})',

      'nav.goals': 'Goals',
      'nav.learn': 'Learn',
      'nav.playdata': 'Play with data',
      'nav.quiz': 'Quiz',
      'nav.play': 'Play',
      'nav.guide': 'Guide',
      'play.title': 'Play with real data',
      'guide.filterLabel': 'Select industry',
      'guide.ind.automotive': 'Automotive',
      'guide.ind.consumer': 'Consumer & retail',
      'guide.ind.energy': 'Energy',
      'guide.ind.financial': 'Financial',
      'guide.ind.technology': 'Technology',
      'guide.title': 'Guide towards stock investment',
      'guide.subtitle': 'Apply your knowledge and prepare for investing!',
      'guide.step1': 'Financial health',
      'guide.step1Sub': 'Eliminate: is the company unhealthy today?',
      'guide.step2': 'Competitor risk',
      'guide.step2Sub': 'Eliminate: can others take its place?',
      'guide.step3': 'Future outlook',
      'guide.step3Sub': 'Eliminate: analyst with low expectation?',
      'guide.step4': 'Historical potential',
      'guide.step4Sub': 'Eliminate: is it close to all time high?',
      'progress.headline': 'Learning progress & score',
      'progress.headlineDone': 'Learning progress & score',
      'progress.pointsTitle': 'Points',
      'progress.unlocksTitle': 'Unlocks',
      'progress.unlockHint': "Play unlocks after the first three Beginner quizzes, Guide after all Beginner, the stocks table after three Intermediate.",
      'progress.proceed': 'Proceed with achieving your next level!',
      'progress.levelTitle': 'Level',
      'progress.levelCap': 'Beginner, intermediate, advanced',
      'progress.scoreTitle': 'Check score',
      'progress.scoreCap': 'Maximum 1000 points',
      'progress.scoreMax': 'of 1000',
      'progress.activityTitle': 'Activity',
      'progress.activityCap': 'Across learn, quiz, play and guide',
      'progress.activitySmall': 'areas',
      'progress.areaLearn': 'Learn',
      'progress.areaQuiz': 'Quiz',
      'progress.areaPlay': 'Play',
      'progress.areaGuide': 'Guide',
      'progress.levelBeginner': 'Beginner',
      'progress.levelIntermediate': 'Intermediate',
      'progress.levelAdvanced': 'Advanced',
      'guide.shortlist': 'Investment shortlist',
      'guide.outStep': 'out in step {n}',
      'guide.legend': 'Tap a stock to see why it drops out.',
      'insights.hint': 'Tap a row name to sort.',
      'guide.endText': 'Apply your knowledge and prepare for investing by further reviewing your shortlist.',
      'guide.compare': 'See stock data',
      'guide.showDetails': 'Show details',
      'guide.passed': '{name} passed all 4 checks.',
      'guide.passedNums': 'Analysts: {adv}, outlook {out}, margin {m}%, P/E {pe}, {d}% below the 3-year high.',
      'guide.hideDetails': 'Hide details',
      'guide.th.stock': 'Stock',
      'guide.th.advice': 'Analysts rating',
      'insights.btn': "All stocks buy insights",
      'insights.th.drop1': "% vs 1yr max",
      'insights.th.drop3': "% vs 3yr max",
      'insights.sortDrop3': "Biggest drop vs 3yr max",
      'insights.sortDrop1': "Biggest drop vs 1yr max",
      'guide.tabVisual': "Visual guide",
      'guide.tabTable': "All stocks table",
      'insights.back': "← Guide",
      'insights.title': "All stocks table",
      'insights.asof': "Updated {date}",
      'insights.sortWeek': "Biggest weekly change",
      'insights.sortName': "A–Z",
      'insights.favOnly': "★ Favorites only",
      'insights.noFav': "No favorites yet. Tap the star next to a stock to save it.",
      'insights.th.stock': "Stock",
      'insights.info.title': 'Definitions',
      'insights.info.body': '<dl class="ins-info-list"><dt>Guide score</dt><dd>Our own score from price drop, P/E, margin and outlook. Not advice.</dd><dt>Analysts rating</dt><dd>What analysts say, from Sell to Strong Buy.</dd><dt>% vs max / min / last week</dt><dd>How far the price is from its highest or lowest point in that period, or from a week ago.</dd><dt>P/E</dt><dd>Price compared to yearly profit per share. Lower means cheaper.</dd><dt>Margin %</dt><dd>The part of sales left as profit.</dd><dt>EPS \u00b7 Revenue</dt><dd>Profit per share \u00b7 yearly sales in billions.</dd><dt>Future outlook</dt><dd>Expected growth, in short.</dd></dl>',
      'insights.th.price': "Price",
      'insights.search': 'Search a stock\u2026',
      'insights.noResult': 'No stock found.',
      'insights.pop.app': 'Guide score',
      'insights.pop.price': 'Price',
      'insights.pop.drop': '% vs 3yr max',
      'insights.pop.health': 'Financial status',
      'insights.pop.value': 'Price rating',
      'insights.th.max3': "3yr max",
      'insights.th.max1': "1yr max",
      'insights.th.min1': "1yr min",
      'insights.allCats': "All categories",
      'insights.th.acc': "Dividend",
      'insights.th.mo': "% vs last month",
      'insights.th.r1': "Return 1yr",
      'insights.th.r3': "Return 3yr",
      'insights.th.top5': "Top 5 holdings",
      'insights.acc.Acc': "Accumulating",
      'insights.acc.Dist': "Distributing",
      'insights.acc.None': "None",
      'insights.allSectors': "All industries",
      'insights.th.min3': "3yr min",
      'insights.th.week': "% vs last week",
      'insights.th.up1': "% vs 1yr min",
      'insights.th.pe': "P/E",
      'insights.th.pet': "P/E trail",
      'insights.th.margin': "Margin %",
      'insights.th.opm': "Op. margin %",
      'insights.th.eps': "EPS",
      'insights.th.rev': "Revenue",
      'insights.th.rating': "Analysts rating",
      'insights.th.apprating': "Guide score",
      'insights.th.outlook': "Future outlook",
      'insights.legend': "<b>Colors:</b> green is strong, orange neutral, red weak. All prices in euros.<details class=\"ins-more\"><summary>Thresholds and rating details</summary><p>% vs max: green above \u221210%, red below \u221230%. Vs last week: green from +2%, red from \u22122%. Vs last month (ETFs): green from +5%, red from \u22125%. ETF return over 1 and 3 years is the price change only: for accumulating funds the reinvested dividend is already inside the price, for distributing funds the payouts are not counted. Green from +10%, red below 0%. P/E: green up to 15, red above 30. Margins: green from 15%, red below 5%. All prices in euros.</p><p><b>Guide score:</b> a simple screening score calculated by the app from the drop vs the 3-year max, forward P/E, net margin and outlook. It is not advice. Very strong = drop over 30%, P/E under 20, margin over 20% and strong growth. Strong = drop over 20%, P/E under 25, margin over 15% and strong growth. Weak = within 10% of the max, P/E over 30 and weaker growth. Neutral = none of these.</p><p><b>Analysts rating:</b> the consensus of the analysts covering the stock, as published by them. The app does not calculate it, and it is not part of the Guide score. It only plays an indirect role: a Hold or Sell counts as a warning sign in the outlook text, which the Guide score uses.</p></details>",
      'guide.th.outlook': 'Outlook',
      'guide.outlook.high': 'High',
      'guide.outlook.medium': 'Medium',
      'guide.outlook.low': 'Low',
      'guide.th.margin': 'Margin',
      'guide.th.pe': 'P/E',
      'guide.th.eps': 'EPS',
      'guide.th.price': 'Price',
      'guide.th.max': '3yr max',
      'welcome.feedback': 'Give feedback',
      'learn.title': 'Your learning path',
      'path.continue': 'Continue',
      'learn.subtitle': 'Short videos as prep for the quiz.',
      'learn.overview': 'How StockFound works',
      'learn.overviewSub': 'A quick tour of the app',
      'learn.comingSoon': 'Video coming soon',
      'learn.toQuiz': 'Test what you learned',
      'learn.progress': '{done} of {total} sections completed',
      'learn.here': 'Continue here',
      'learn.forYou': 'For you',
      'learn.goalTag': 'Goal',
      'learn.link.examples': 'Play: see real price moves',
      'learn.link.biggest': 'Guide: the biggest companies',
      'learn.link.simulate': 'Play: simulate an investment',
      'learn.link.guide': 'Guide: review real stocks',
      'learn.next.badge': 'Unlocked',
      'learn.next.title': 'Play and Guide unlocked',
      'learn.next.sub': 'New tabs open \u00B7 tap to try them',
      'learn.skip': 'Already know the basics? Unlock Play and Guide',
      'insights.tools': 'Search & filter',
      'learn.next.play': 'Simulate an investment with real data',
      'learn.next.guide': 'Build a shortlist of real stocks',
      'learn.completed': 'Completed',
      'progress.next': 'Next: {level} \u00B7 {section}',
      'hook.why': 'Why this risk? Learn it in {section} \u203A',
      'hook.numbers': 'Learn about {section} & unlock all stocks data \u203A',
      'hook.guide': 'Learn this in {section} \u203A',
      'nudge.next': 'Continue learn',
      'progress.unlockAll': 'Unlock functionality',
      'progress.relock': 'Back to unlocking step by step',
      'intro.playTitle': 'Welcome to Play',
      'intro.play': 'Play lets you travel back in time with real market data. Pick an investment, such as an ETF, a stock, gold or crypto, and see what your money would have become over the last 3 years. Tap the line under the chart to choose when you bought and sold, compare buying once with buying monthly, and check the risk label to see how bumpy the ride was. Past results are no guarantee for the future.',
      'intro.guideTitle': 'Welcome to Guide',
      'intro.guide': 'Guide helps you find your own stock shortlist, the "Found" in StockFound. Pick an industry and follow the funnel: stocks drop out on financial health, competitor risk, future outlook and historical potential, until a shortlist remains. Tap any stock to see why it dropped out or stayed in, then tap See stock data to see the numbers behind it. In the All stocks table, tap a stock name to see its price chart.',
      'intro.ok': 'Close',
      'disc.play': 'Education only, not financial advice.',
      'disc.guide': 'Education only, not financial advice.',
      'disc.table': 'Education only, not financial advice.',
      'disc.pop': 'Education only, not financial advice.',
      'disc.progress': 'Education only, not financial advice.',
      'video.play': 'Watch video',
      'video.note': 'Loads YouTube (privacy mode) when you press play.',
      'lock.title': "All stocks table unlocks after 3 quizzes",
      'lock.sub': "Finish Intermediate in the first three sections ({n}/{total} done). Then you can explore real stock data.",
      'lock.start': 'Start quiz',
      'lock.done': 'Done',
      'lock.hint': "Intermediate here counts towards unlocking the All stocks table ({n}/{total})",
      'lock.cardSub': 'Guide unlocks next \u00B7 {n}/{total} quizzes',
      'lock.rowSub': 'Unlocks after 2 Intermediate quizzes',
      'learn.next.titlePlay': 'Play unlocked',
      'nudge.guide': "Unlock All stocks table: {section} · Intermediate ({n}/{total}) ›",
      'progress.unlockGuide': "All stocks table unlocks after Intermediate in the first three sections ({n}/{total}).",
      'summary.congratsGuide': "All stocks table unlocked! Find it in Guide.",
      'summary.congratsPlay': "Play unlocked! Find it in the tab bar below.",
      'lock.guideTitle': "Visual guide unlocks after Beginner",
      'lock.guideSub': "Finish all Beginner quizzes ({n}/{total} done).",
      'progress.unlockVisual': "Guide unlocks after all Beginner quizzes ({n}/{total}).",
      'install.doneTitle': "Already on your phone",
      'install.doneText': "You are already using StockFound as an app. Nice!",
      'learn.begDone': 'Beginner \u2713 \u00B7 try Intermediate',
      'learn.intDone': 'Intermediate \u2713 \u00B7 try Advanced',
      'learn.allDone': 'All levels completed',
      'learn.upNext': 'Up next',
      'learn.locked': 'Locked \u00B7 finish section {n} first',
      'learn.lockedPlain': 'Locked',
      'learn.recommend': 'Recommended: complete section {n} first.',
      'summary.nextVideo': 'Next: video of {title}',
      'learn.watchIntro': 'Watch the video above first, then test yourself.',
      'nav.feedback': 'Feedback'
    },
    nl: {
      'topbar.level': 'niveau:',
      'topbar.streak': 'reeks:',
      'topbar.score': '\u2605',

      'welcome.kicker': 'Welkom bij',
      'welcome.mission': '<span style="color:var(--gold);">Vertrouwen</span> voor elke belegger.',
      'welcome.taglineLine1': 'Een quiz waarbij je <span style="color:var(--gold);">leert</span>.',
      'welcome.taglineLine2': 'Echte data om mee te <span style="color:var(--gold);">oefenen</span>.',
      'welcome.taglineSub2': 'Met aandelen, fondsen en crypto.',
      'welcome.taglineSub': '<span style="color:var(--gold);">Begeleiding</span> bij beleggen.',
      'welcome.getStarted': 'Aan de slag',
      'welcome.introduction': 'Intro opnieuw bekijken',
      'welcome.proceed': 'Doorgaan',
      'welcome.disclaimer': 'Alleen educatie, geen financieel advies.',

      'experience.title': 'Wat is jouw ervaring?',
      'experience.question': 'Heb je al eens aandelen of crypto gekocht?',
      'experience.yes': 'Ja, dat heb ik',
      'experience.no': 'Nog niet',
      'experience.howTitle': 'Hoe StockFound werkt',
      'experience.name': '<strong>Foundation</strong> om te leren, <strong>Found</strong> voor je potentiële belegging.',
      'experience.how0': '<strong>Leer</strong>, <strong>speel</strong> met echte data en <strong>beleg</strong> met de guide',
      'experience.how1': '<strong>Play</strong> ontgrendelt zodra je het Beginner-niveau van de quiz afrondt, <strong>Guide</strong> na twee Intermediate-quizzen.',
      'experience.didYouKnowTitle': 'Wist je dat?',
      'experience.stat1': 'van de 18-50-jarigen in de EU wil beleggen maar weet niet hoe te beginnen.',
      'experience.continue': 'Stel je doelen in!',
      'experience.watchFirst': 'Doorgaan',
      'experience.popupTitle': 'Kijk eerst de video',
      'experience.popupText': 'Start de introvideo hierboven. Daarin zie je in een paar minuten hoe StockFound werkt. Daarna kun je verder.',
      'experience.backToApp': 'Terug naar de app',

      'goals.title': 'Wat wil je leren?',
      'playdata.selectLabel': 'Kies belegging',
      'goals.subtitle': 'Kies en wij begeleiden je verder.',
      'goals.continue': 'Doorgaan',

      'home.title': 'Leer beleggen',
      'home.defaultSub': 'Quizzen van 5 minuten, ontgrendel nieuwe niveaus.',
      'home.recommendAll': 'Voor jouw doelen: focus op alle secties.',
      'home.recommendSome': 'Voor jouw doelen: focus op {list}.',
      'home.sectionWord': 'sectie',
      'home.sectionsWord': 'secties',
      'home.and': 'en',
      'home.notStarted': 'Nog niet gestart',
      'home.bestScore': '{pct}% beste score',
      'home.recommendedTag': 'Aanbevolen voor jou',
      'home.comingSoon': 'Binnenkort beschikbaar',
      'home.seeAlsoPlaydata': 'Bekijk dit in de praktijk met echte cijfers op het tabblad Play.',
      'home.playdataNote': 'Je kunt ook op het tabblad Play met echte data bekijken wat er in de praktijk zou zijn gebeurd, en hoeveel rendement je had kunnen behalen!',

      'quiz.check': 'Controleer',
      'quiz.continue': 'Doorgaan',
      'quiz.seeResults': 'Bekijk resultaten',
      'quiz.correct': 'Correct',
      'quiz.notQuite': 'Niet helemaal',
      'quiz.headStatus': '{level} \u00B7 vraag {n} van {total}',
      'quiz.eyebrow': '{section} \u00B7 {level} \u2014 vraag {n} van {total}',
      'quiz.showSummary': 'Lees eerst de samenvatting',
      'quiz.hideSummary': 'Verberg samenvatting',

      'summary.dailyClose': 'Dagafsluiting',
      'summary.correct': 'correct',
      'summary.scoreEarned': 'score behaald',
      'summary.streak': 'reeks',
      'summary.learnMoreQuestion': 'Wil je het hele verhaal achter deze sectie?',
      'summary.learnMoreBtn': 'Meer lezen',
      'summary.hideBtn': 'Verbergen',
      'summary.listenBtn': 'Beluisteren',
      'summary.stopBtn': 'Stop',
      'summary.feedbackPrompt': 'Waarover zou je hier meer willen leren in {section}?',
      'summary.feedbackPlaceholder': 'bijv. meer over hoe dividend wordt belast',
      'summary.sendFeedback': 'Feedback versturen',
      'summary.feedbackThanks': 'Bedankt — opgeslagen voor de volgende update.',
      'summary.backToPath': 'Terug naar quiz overzicht',
      'summary.congratsAll': 'Gefeliciteerd — je hebt alle beginner-secties afgerond. Je bent klaar om te beginnen!',
      'summary.congratsSection': 'Gefeliciteerd — je bent klaar om te beginnen!',

      'playdata.title': 'Speel met data',
      'playdata.subtabExamples': 'Voorbeelden',
      'playdata.subtabBiggest': "Grootste bedrijven",
      'big.title': "Grootste bedrijven naar omzet",
      'big.sub': "S&P 100-bedrijven naar jaaromzet, in miljarden euro's.",
      'big.all': "Top 15",
      'big.soon': "Omzetdata volgt bij de volgende data-update.",
      'big.unit': " mld",
      'insights.chart.title': "Koers over 3 jaar (wekelijks, in euro's)",
      'insights.chart.soon': "Koershistorie volgt bij de volgende data-update.",
      'insights.chart.high': "Hoogste 3 jr",
      'insights.chart.low': "Laagste 3 jr",
      'playdata.subtabScenario': 'Simuleer',
      'playdata.intro': 'Echte voorbeelden van hoe verschillende beleggingen de afgelopen jaren bewogen.',
      'playdata.riskOrderNote': 'Ze lopen van lager risico, breed gespreid, naar hoger risico: één aandeel en één cryptovaluta.',
      'playdata.allworldTitle': 'All World ETF',
      'playdata.allworldIntro': 'Een fonds dat wereldwijd in duizenden aandelen tegelijk belegt.',
      'playdata.allworldInsight': 'Een gestage groei over tijd, met dips onderweg, zoals in 2022 door stijgende rente en zorgen over inflatie.',
      'playdata.allworldCaption': 'Illustratieve maandcijfers, geïndexeerd op 100 aan het begin. Geen realtime data.',
      'playdata.spxTitle': 'S&P 500',
      'playdata.spxIntro': 'Een index van 500 grote Amerikaanse bedrijven, een graadmeter voor de Amerikaanse markt.',
      'playdata.spxInsight': 'Sterke groei, grotendeels gedreven door technologiebedrijven, met dips onderweg, zoals in 2022 toen de rente snel omhoogging.',
      'playdata.spxCaption': 'Illustratieve maandgemiddelden, geen realtime data.',
      'playdata.goldTitle': 'Goud',
      'playdata.goldIntro': 'Een edelmetaal dat beleggers gebruiken als bescherming tegen inflatie en onzekerheid.',
      'playdata.goldInsight': 'Een sterke stijging in de afgelopen jaren, toen onzekerheid en hoge inflatie beleggers naar veilige havens dreven.',
      'playdata.goldCaption': 'Illustratieve maandcijfers, geen realtime data.',
      'playdata.btcTitle': 'Bitcoin',
      'playdata.btcIntro': 'Bitcoin is een cryptovaluta zonder bedrijf of overheid erachter.',
      'playdata.btcInsight': "Enorme schommelingen — scherpe pieken, maar ook stevige dalingen, zoals de 'cryptowinter' van 2022.",
      'playdata.btcCaption': 'Illustratieve maandcijfers, geen realtime data.',
      'playdata.nflxTitle': 'Netflix',
      'playdata.nflxIntro': 'Het aandeel van één bedrijf, dus de prijs beweegt volledig op het eigen verhaal.',
      'playdata.nflxInsight': 'Een harde stijging over de jaren, maar in 2022 ook een instorting van meer dan 70% na een schokkend verlies van abonnees. Eén bekend aandeel kan veel harder schommelen dan een gespreid fonds. Dit is slechts één voorbeeld van een bekend aandeel, je kunt er meer analyseren onder Simuleer.',
      'playdata.nflxCaption': 'Illustratieve maandcijfers, gecorrigeerd voor de aandelensplitsing van Netflix in november 2025. Geen realtime data.',
      'playdata.crossLinkTypes': 'Wil je weten hoe ETF\'s, aandelen, goud en crypto verschillen? Zie \'Soorten investeringen\' in de quiz.',
      'playdata.crossLinkMarkets': 'Benieuwd waarom prijzen bewegen? Zie \'Hoe markten bewegen\' in de quiz.',
      'playdata.crossLinkDCA': "Meer weten over DCA? Dat wordt uitgelegd in de sectie 'Een portefeuille opbouwen' van de quiz.",
      'playdata.whatifNewTitle': 'Simulaties',
      'playdata.whatifNewIntro': 'Probeer je eigen hypothetische investering uit en zie wat die vandaag waard zou zijn.',
      'playdata.questionsHeading': 'Deze vragen kun je beantwoorden:',
      'playdata.whatifQuestion': 'Wat als ik een ETF, aandeel, goud of crypto had gekocht? Wat als ik eenmalig had gekocht op een specifiek moment? Wat als ik elke maand een vast bedrag had ingelegd? Wat zou de winst of het verlies zijn geweest?',
      'playdata.assetLabel': 'Beleggingstype',
      'playdata.assetAllworld': 'All World',
      'playdata.assetStock': 'S&P 500',
      'playdata.assetGold': 'Goud (metalen)',
      'playdata.assetCrypto': 'Crypto (Bitcoin)',
      'playdata.assetNflx': 'Netflix',
      'playdata.assetAapl': 'Apple',
      'playdata.assetMsft': 'Microsoft',
      'playdata.assetNvda': 'Nvidia',
      'playdata.assetTsla': 'Tesla',
      'playdata.assetAsml': 'ASML',
      'playdata.assetGoogl': 'Alphabet (Google)',
      'playdata.assetAmzn': 'Amazon',
      'playdata.assetMeta': 'Meta',
      'playdata.assetNke': 'Nike',
      'playdata.assetNasdaq100': 'Nasdaq-100',
      'playdata.assetSilver': 'Zilver (metalen)',
      'playdata.assetEth': 'Crypto (Ethereum)',
      'playdata.assetSol': 'Crypto (Solana)',
      'playdata.groupEtfs': "ETF's",
      'playdata.groupMetals': 'Metalen',
      'playdata.groupCrypto': 'Crypto',
      'playdata.groupStocks': 'Individuele aandelen (selectie)',
      'playdata.dataScopeNote': 'Met de grootste aandelen, de 3 grootste cryptovaluta\'s, de 3 grootste ETF\'s, goud en zilver.',
      'playdata.compareLabel': 'Vergelijk met',
      'playdata.compareNone': 'Geen',
      'playdata.amountLumpLabel': 'Geïnvesteerd bedrag (€)',
      'playdata.amountDcaLabel': 'Bedrag per maand (€)',
      'playdata.chartIndexedNote': 'Beide lijnen laten zien wat hetzelfde bedrag was geworden, zodat ze direct te vergelijken zijn.',
      'playdata.tipInvested': 'ingelegd',
      'playdata.compareLine': 'Vergeleken met {asset}: €{finalValue} ({pct}% {dir})',
      'playdata.diversifiedTitle': 'Als je het in plaats daarvan gelijk had verdeeld over alle 5 voorbeelden:',
      'playdata.strategyLabel': 'Strategie',
      'playdata.strategyLump': 'Eenmalig kopen',
      'playdata.strategyDca': 'Maandelijks kopen (DCA)',
      'playdata.step1': 'Stap 1: kies een belegging type',
      'playdata.step2': 'Stap 2: tik op de regel onder de grafiek om te kiezen wanneer je kocht en verkocht (standaard: de hele getoonde periode)',
      'playdata.step3': 'Stap 3: kies een koopstrategie en een bedrag, en eventueel een andere belegging om mee te vergelijken',
      'playdata.step4': 'Stap 4: bekijk het rendement dat je had kunnen behalen, en het risicolabel van de belegging',
      'playdata.assumptions': '"Eenmalig kopen" gaat uit van een eenmalige investering op je gekozen koopdatum, aangehouden tot je gekozen verkoopdatum. "Maandelijks kopen (DCA)" betekent dollar-cost averaging — elke maand jouw gekozen bedrag beleggen over diezelfde periode in plaats van alles ineens, iets wat veel beginnende beleggers doen (zoals behandeld in de quiz), omdat het het effect van timing uitvlakt.',
      'playdata.caption': 'Gebaseerd op dezelfde illustratieve maandcijfers als hierboven.',
      'playdata.buyLabel': 'Gekocht in',
      'playdata.sellLabel': 'Verkocht in',
      'playdata.tradeInvalidRange': 'De verkoopmaand moet gelijk aan of na de koopmaand liggen.',
      'playdata.showExplanation': 'Toon uitleg',
      'playdata.more': 'Meer',
      'playdata.tabBiggest': 'Grootste',
      'playdata.insights': 'Inzichten',
      'big.note': 'S&P 100 \u00B7 omzet in miljarden \u20AC',
      'big.noteTail': 'omzet in miljarden \u20AC',
      'playdata.linkInsights': 'Inzichten',
      'playdata.linkIntro': 'Introductie',
      'playdata.linkExpl': 'Uitleg',
      'playdata.lowerRisk': 'Lager risico',
      'playdata.higherRisk': 'Hoger risico',
      'playdata.customize': 'Kies belegging',
      'playdata.risk.low': 'Laag risico',
      'playdata.risk.med': 'Gemiddeld risico',
      'playdata.risk.high': 'Hoog risico',
      'playdata.risk.vhigh': 'Zeer hoog risico',
      'playdata.riskNote': 'Gebaseerd op de grootste daling in de afgelopen 5 jaar: -{dd}% van top naar dal.',
      'playdata.hideExplanation': 'Verberg uitleg',
      'playdata.showIntroduction': 'Toon introductie',
      'playdata.hideIntroduction': 'Verberg introductie',
      'playdata.resultLumpAmount': '€{amount} belegd in {asset} in {buyMonth}, aangehouden tot {sellMonth}, zou vandaag €{finalValue} waard zijn ({pct}% {dir}).',
      'playdata.resultDcaAmount': '€{amount} per maand beleggen in {asset} van {buyMonth} tot {sellMonth} zou vandaag €{finalValue} waard zijn ({pct}% {dir}).',
      'playdata.up': 'hoger',
      'playdata.down': 'lager',

      'feedback.title': 'Feedback',
      'feedback.subtitle': 'Vertel ons wat we moeten toevoegen of verbeteren.',
      'feedback.weHearYou': 'We horen je!',
      'feedback.showResults': 'Toon wat anderen zeggen',
      'feedback.hideResults': 'Verberg wat anderen zeggen',
      'feedback.summarySubtext': 'Dit is de tot nu toe verzamelde feedback, en hier wordt de app in toekomstige versies op verbeterd.',
      'feedback.dummyNote': 'Voorlopig een illustratief voorbeeld — echte cijfers verschijnen hier zodra er feedback binnenkomt.',
      'feedback.rateTitle': 'Hoe zou je de app beoordelen?',
      'feedback.topicsTitle': 'Over welke onderwerpen zou je meer willen leren?',
      'feedback.nameVoteTitle': 'Wat is een goede app-naam?',
      'feedback.nameVoteSubtitle': 'Kies er zoveel als je wilt — of stel hieronder je eigen naam voor.',
      'feedback.nameVoteCustomPlaceholder': 'Jouw eigen suggestie (optioneel)',
      'feedback.anythingElse': 'Nog iets anders?',
      'feedback.placeholder': 'Wat moet StockFound hierna behandelen, of wat werkt niet goed?',
      'feedback.send': 'Feedback versturen',
      'feedback.thanks': 'Bedankt — je feedback is opgeslagen.',
      'privacy.link': 'Privacy',
      'install.btn': 'Zet op je telefoon',
      'share.btn': 'Deel resultaat',
      'sotd.label': 'Aandeel van de dag',
      'sotd.status': "Financiële status",
      'sotd.price': "Prijsniveau",
      'sotd.outlook': "Vooruitzicht",
      'sotd.score': "Gids-score",
      'sotd.vs3': "t.o.v. 3-jaarsmax",
      'sotd.chart3': "Laatste 3 jaar",
      'play.medalHint': "Pas datum + strategie aan: haal een medaille",
      'badge.first': "Haal je eerste medaille",
      'badge.more': "nog {n} te halen",
      'badge.unlocked': "Medaille behaald",
      'badge.close': "Pak je medaille!",
      'progress.badgesTitle': "Medailles",
      'fav.title': "Favorieten: wat is er veranderd",
      'fav.sinceVisit': "sinds je vorige bezoek",
      'fav.lastWeek': "t.o.v. vorige week",
      'fav.rating': "Gids-score: {from} → {to}",
      'quizdata.dropQ': "Echte data: welk van deze twee aandelen staat vandaag verder onder zijn 3-jaarshoogtepunt?",
      'quizdata.peQ': "Echte data: welk van deze twee aandelen heeft de hoogste K/W (forward), is dus duurder ten opzichte van de winst?",
      'quizdata.dropExp': "{a} staat {pa}% onder het 3-jaarshoogtepunt, {b} {pb}%. De grafieken tonen de laatste 3 jaar.",
      'quizdata.peExp': "{a} heeft een K/W van {pa}, {b} heeft {pb}. Een hogere K/W betekent dat je meer betaalt per euro winst. De grafieken tonen de laatste 3 jaar.",
      'quizdata.table': "Bekijk deze in de All stocks-tabel",
      'quizdata.tapChart': "Tik op een grafiek voor details",
      'share.text': 'Ik scoorde {c} op StockFound: beleggen leren met echte data. https://stockfound.app',
      'share.correct': 'goed',
      'share.score': 'score erbij',
      'share.streak': 'reeks',
      'share.tag': 'Leer beleggen met echte data',
      'install.tip': 'Tip: zet StockFound op je telefoon',
      'install.iosTitle': 'Zet op je telefoon',
      'install.iosText': 'Tik in Safari op het Deel-icoon en kies Zet op beginscherm. Je krijgt een StockFound-icoon, net als een app.',
      'install.andText': 'Open het menu van Chrome (de drie puntjes) en kies Toevoegen aan startscherm of App installeren.',
      'install.deskText': 'Open deze pagina op je telefoon. Of kies op je computer in Chrome of Edge het installatie-icoon in de adresbalk.',
      'install.hint': 'Installeer eerst en begin dan met leren: voortgang uit Safari verhuist niet mee naar het icoon.',
      'privacy.title': 'Privacy',
      'privacy.text': 'We bewaren de beoordeling, onderwerpen en tekst die je stuurt, plus de datum. We vragen niet om je naam of e-mail, dus feedback is niet aan jou te koppelen. Zet liever geen persoonlijke gegevens in je tekst.',
      'privacy.stats': 'We tellen ook anoniem het aantal bezoeken, zonder cookies.',
      'feedback.disclaimerConfigured': 'Je feedback wordt op dit apparaat opgeslagen, en gedeeld met het StockFound-team zodat we de app kunnen verbeteren.',
      'feedback.disclaimerLocal': 'Feedback blijft voorlopig op dit apparaat — er zit nog geen server achter dit proof of concept.',
      'feedback.avgRating': 'Gemiddelde beoordeling: <strong>{avg} \u2605</strong> ({n} beoordeling{plural})',

      'nav.goals': 'Doelen',
      'nav.learn': 'Leren',
      'nav.playdata': 'Oefen met data',
      'nav.quiz': 'Quiz',
      'nav.play': 'Oefenen',
      'nav.guide': 'Gids',
      'play.title': 'Oefenen met echte data',
      'guide.filterLabel': 'Kies industrie',
      'guide.ind.automotive': 'Automotive',
      'guide.ind.consumer': 'Consumer & retail',
      'guide.ind.energy': 'Energie',
      'guide.ind.financial': 'Financieel',
      'guide.ind.technology': 'Technologie',
      'guide.title': 'Gids richting beleggen in aandelen',
      'guide.subtitle': 'Pas je kennis toe en bereid je voor op beleggen!',
      'guide.step1': 'Financiële gezondheid',
      'guide.step1Sub': 'Elimineer: is het bedrijf vandaag ongezond?',
      'guide.step2': 'Concurrentierisico',
      'guide.step2Sub': 'Elimineer: kunnen anderen de plek innemen?',
      'guide.step3': 'Toekomstverwachting',
      'guide.step3Sub': 'Elimineer: analist met lage verwachting?',
      'guide.step4': 'Historisch potentieel',
      'guide.step4Sub': 'Elimineer: dicht bij het hoogste punt ooit?',
      'progress.headline': 'Leervoortgang & score',
      'progress.headlineDone': 'Leervoortgang & score',
      'progress.pointsTitle': 'Punten',
      'progress.unlocksTitle': 'Ontgrendeld',
      'progress.unlockHint': "Oefenen ontgrendelt na de eerste drie Beginner-quizzen, Gids na alle Beginner, de tabel na drie Intermediate.",
      'progress.proceed': 'Ga door met het bereiken van je volgende niveau!',
      'progress.levelTitle': 'Niveau',
      'progress.levelCap': 'Beginner, intermediate, advanced',
      'progress.scoreTitle': 'Check score',
      'progress.scoreCap': 'Maximaal 1000 punten',
      'progress.scoreMax': 'van 1000',
      'progress.activityTitle': 'Activiteit',
      'progress.activityCap': 'Over leren, quiz, oefenen en gids',
      'progress.activitySmall': 'onderdelen',
      'progress.areaLearn': 'Learn',
      'progress.areaQuiz': 'Quiz',
      'progress.areaPlay': 'Oefenen',
      'progress.areaGuide': 'Gids',
      'progress.levelBeginner': 'Beginner',
      'progress.levelIntermediate': 'Intermediate',
      'progress.levelAdvanced': 'Advanced',
      'guide.shortlist': 'Beleggingsshortlist',
      'guide.outStep': 'afgevallen in stap {n}',
      'guide.legend': 'Tik op een aandeel om te zien waarom het afvalt.',
      'insights.hint': 'Tik op een rijnaam om te sorteren.',
      'guide.endText': 'Pas je kennis toe en bereid je voor op beleggen door je shortlist verder te bekijken.',
      'guide.compare': 'Bekijk aandelendata',
      'guide.showDetails': 'Toon details',
      'guide.passed': '{name} kwam door alle 4 checks.',
      'guide.passedNums': 'Analisten: {adv}, vooruitzicht {out}, marge {m}%, K/W {pe}, {d}% onder het 3-jaarshoogtepunt.',
      'guide.hideDetails': 'Verberg details',
      'guide.th.stock': 'Aandeel',
      'guide.th.advice': 'Analisten-rating',
      'insights.btn': "Alle aandelen: koopinzichten",
      'insights.th.drop1': "% vs 1-jr max",
      'insights.th.drop3': "% vs 3-jr max",
      'insights.sortDrop3': "Grootste daling vs 3-jr max",
      'insights.sortDrop1': "Grootste daling vs 1-jr max",
      'guide.tabVisual': "Visuele gids",
      'guide.tabTable': "Alle aandelen-tabel",
      'insights.back': "← Gids",
      'insights.title': "Alle aandelen-tabel",
      'insights.asof': "Bijgewerkt {date}",
      'insights.sortWeek': "Grootste weekverandering",
      'insights.sortName': "A–Z",
      'insights.favOnly': "★ Alleen favorieten",
      'insights.noFav': "Nog geen favorieten. Tik op de ster naast een aandeel om het te bewaren.",
      'insights.th.stock': "Aandeel",
      'insights.info.title': 'Definities',
      'insights.info.body': '<dl class="ins-info-list"><dt>Gids-score</dt><dd>Onze eigen score op basis van koersdaling, K/W, marge en vooruitzicht. Geen advies.</dd><dt>Analisten-rating</dt><dd>Wat analisten zeggen, van Sell tot Strong Buy.</dd><dt>% vs max / min / vorige week</dt><dd>Hoe ver de koers van het hoogste of laagste punt in die periode zit, of van een week geleden.</dd><dt>K/W</dt><dd>Koers ten opzichte van de jaarwinst per aandeel. Lager is goedkoper.</dd><dt>Marge %</dt><dd>Het deel van de omzet dat winst blijft.</dd><dt>WPA \u00b7 Omzet</dt><dd>Winst per aandeel \u00b7 jaaromzet in miljarden.</dd><dt>Vooruitzicht</dt><dd>Verwachte groei, in het kort.</dd></dl>',
      'insights.th.price': "Koers",
      'insights.search': 'Zoek een aandeel\u2026',
      'insights.noResult': 'Geen aandeel gevonden.',
      'insights.pop.app': 'Gids-score',
      'insights.pop.price': 'Koers',
      'insights.pop.drop': '% t.o.v. 3-jr max',
      'insights.pop.health': 'Financi\u00eble status',
      'insights.pop.value': 'Koersbeoordeling',
      'insights.th.max3': "3-jr max",
      'insights.th.max1': "1-jr max",
      'insights.th.min1': "1-jr min",
      'insights.allCats': "Alle categorie\u00ebn",
      'insights.th.acc': "Dividend",
      'insights.th.mo': "% t.o.v. vorige maand",
      'insights.th.r1': "Rendement 1 jaar",
      'insights.th.r3': "Rendement 3 jaar",
      'insights.th.top5': "Top 5 posities",
      'insights.acc.Acc': "Herbeleggend",
      'insights.acc.Dist': "Uitkerend",
      'insights.acc.None': "Geen",
      'insights.allSectors': "Alle sectoren",
      'insights.th.min3': "3-jr min",
      'insights.th.week': "% t.o.v. vorige week",
      'insights.th.up1': "% vs 1-jr min",
      'insights.th.pe': "K/W",
      'insights.th.pet': "K/W trail",
      'insights.th.margin': "Marge %",
      'insights.th.opm': "Operat. marge %",
      'insights.th.eps': "WPA",
      'insights.th.rev': "Omzet",
      'insights.th.rating': "Analisten-rating",
      'insights.th.apprating': "Gids-score",
      'insights.th.outlook': "Vooruitzicht",
      'insights.legend': "<b>Kleuren:</b> groen is sterk, oranje neutraal, rood zwak. Alle bedragen in euro.<details class=\"ins-more\"><summary>Drempels en uitleg van de ratings</summary><p>Daling vs max: groen boven \u221210%, rood onder \u221230%. T.o.v. vorige week: groen vanaf +2%, rood vanaf \u22122%. T.o.v. vorige maand (ETF's): groen vanaf +5%, rood vanaf \u22125%. Het ETF-rendement over 1 en 3 jaar is alleen de koersverandering: bij accumulerende fondsen zit het herbelegde dividend al in de koers, bij uitkerende fondsen tellen de uitkeringen niet mee. Groen vanaf +10%, rood onder 0%. K/W: groen tot 15, rood boven 30. Marges: groen vanaf 15%, rood onder 5%. Alle bedragen in euro.</p><p><b>Gids-score:</b> een eenvoudige screeningsscore, door de app berekend uit de daling t.o.v. de 3-jaarsmax, verwachte K/W, nettomarge en vooruitzicht. Het is geen advies. Zeer sterk = daling meer dan 30%, K/W onder 20, marge boven 20% en sterke groei. Sterk = daling meer dan 20%, K/W onder 25, marge boven 15% en sterke groei. Zwak = binnen 10% van de max, K/W boven 30 en zwakkere groei. Neutraal = geen van deze.</p><p><b>Analisten-rating:</b> de consensus van de analisten die het aandeel volgen, zoals zij die publiceren. De app berekent die niet en hij maakt geen deel uit van de Gids-score. Hij speelt alleen indirect mee: een Hold of Sell telt als waarschuwingssignaal in de vooruitzicht-tekst, die de Gids-score gebruikt.</p></details>",
      'guide.th.outlook': 'Vooruitzicht',
      'guide.outlook.high': 'Hoog',
      'guide.outlook.medium': 'Middel',
      'guide.outlook.low': 'Laag',
      'guide.th.margin': 'Marge',
      'guide.th.pe': 'K/W',
      'guide.th.eps': 'WPA',
      'guide.th.price': 'Koers',
      'guide.th.max': '3-jr max',
      'welcome.feedback': 'Geef feedback',
      'learn.title': 'Jouw leerpad',
      'path.continue': 'Ga verder',
      'learn.subtitle': 'Korte video\'s als voorbereiding op de quiz.',
      'learn.overview': 'Hoe StockFound werkt',
      'learn.overviewSub': 'Een korte rondleiding door de app',
      'learn.comingSoon': 'Video komt eraan',
      'learn.toQuiz': 'Test wat je geleerd hebt',
      'learn.progress': '{done} van {total} secties afgerond',
      'learn.here': 'Ga hier verder',
      'learn.forYou': 'Voor jou',
      'learn.goalTag': 'Doel',
      'learn.link.examples': 'Oefenen: bekijk echte koersbewegingen',
      'learn.link.biggest': 'Gids: de grootste bedrijven',
      'learn.link.simulate': 'Oefenen: simuleer een belegging',
      'learn.link.guide': 'Gids: bekijk echte aandelen',
      'learn.next.badge': 'Ontgrendeld',
      'learn.next.title': 'Oefenen en Gids ontgrendeld',
      'learn.next.sub': 'Nieuwe tabs open \u00B7 tik om ze te proberen',
      'learn.skip': 'Ken je de basis al? Ontgrendel Oefenen en Gids',
      'insights.tools': 'Zoeken & filteren',
      'learn.next.play': 'Simuleer een belegging met echte data',
      'learn.next.guide': 'Bouw een shortlist van echte aandelen',
      'learn.completed': 'Afgerond',
      'progress.next': 'Volgende: {level} \u00B7 {section}',
      'hook.why': 'Waarom dit risico? Leer het bij {section} \u203A',
      'hook.numbers': 'Leer over {section} & ontgrendel alle aandelendata \u203A',
      'hook.guide': 'Leer dit bij {section} \u203A',
      'nudge.next': 'Verder leren',
      'progress.unlockAll': 'Ontgrendel functies',
      'progress.relock': 'Terug naar stap voor stap ontgrendelen',
      'intro.play': 'Met Oefenen reis je terug in de tijd met echte marktdata. Kies een belegging, zoals een ETF, aandeel, goud of crypto, en zie wat je geld de afgelopen 3 jaar zou zijn geworden. Tik op de lijn onder de grafiek om te kiezen wanneer je kocht en verkocht, vergelijk eenmalig kopen met maandelijks kopen, en bekijk het risicolabel om te zien hoe wild de rit was. Resultaten uit het verleden bieden geen garantie voor de toekomst.',
      'intro.playTitle': 'Welkom bij Oefenen',
      'intro.guideTitle': 'Welkom bij Gids',
      'intro.guide': 'Gids helpt je om je eigen aandelen-shortlist te vinden, het \"Found\" in StockFound. Kies een industrie en volg de trechter: aandelen vallen af op financiële gezondheid, concurrentierisico, toekomstverwachting en historisch potentieel, tot er een shortlist overblijft. Tik op een aandeel om te zien waarom het afviel of bleef, en tik op Bekijk aandelendata voor de cijfers erachter. Tik in de tabel met alle aandelen op de naam van een aandeel om de koersgrafiek te zien.',
      'intro.ok': 'Sluiten',
      'disc.play': 'Alleen educatie, geen financieel advies.',
      'disc.guide': 'Alleen educatie, geen financieel advies.',
      'disc.table': 'Alleen educatie, geen financieel advies.',
      'disc.pop': 'Alleen educatie, geen financieel advies.',
      'disc.progress': 'Alleen educatie, geen financieel advies.',
      'video.play': 'Video afspelen',
      'video.note': 'Laadt YouTube (privacymodus) zodra je op play drukt.',
      'lock.title': "Alle aandelen-tabel ontgrendelt na 3 quizzen",
      'lock.sub': "Rond Intermediate af in de eerste drie onderdelen ({n}/{total} klaar). Dan kun je echte aandelendata verkennen.",
      'lock.start': 'Start quiz',
      'lock.done': 'Klaar',
      'lock.hint': "Intermediate hier telt mee voor het ontgrendelen van de Alle aandelen-tabel ({n}/{total})",
      'lock.cardSub': 'Gids volgt \u00B7 {n}/{total} quizzen',
      'lock.rowSub': 'Ontgrendelt na 2 Intermediate-quizzen',
      'learn.next.titlePlay': 'Oefenen ontgrendeld',
      'nudge.guide': "Ontgrendel de tabel: {section} · Intermediate ({n}/{total}) ›",
      'progress.unlockGuide': "Alle aandelen-tabel ontgrendelt na Intermediate in de eerste drie onderdelen ({n}/{total}).",
      'summary.congratsGuide': "Alle aandelen-tabel ontgrendeld! Je vindt die bij Gids.",
      'summary.congratsPlay': "Oefenen ontgrendeld! Je vindt het in de balk onderaan.",
      'lock.guideTitle': "Visuele gids ontgrendelt na Beginner",
      'lock.guideSub': "Rond alle Beginner-quizzen af ({n}/{total} klaar).",
      'progress.unlockVisual': "Gids ontgrendelt na alle Beginner-quizzen ({n}/{total}).",
      'install.doneTitle': "Staat al op je telefoon",
      'install.doneText': "Je gebruikt StockFound al als app. Top!",
      'learn.begDone': 'Beginner \u2713 \u00B7 probeer Intermediate',
      'learn.intDone': 'Intermediate \u2713 \u00B7 probeer Advanced',
      'learn.allDone': 'Alle niveaus afgerond',
      'learn.upNext': 'Hierna',
      'learn.locked': 'Vergrendeld \u00B7 rond eerst onderdeel {n} af',
      'learn.lockedPlain': 'Vergrendeld',
      'learn.recommend': 'Aanbevolen: rond eerst sectie {n} af.',
      'summary.nextVideo': 'Volgende: video van {title}',
      'learn.watchIntro': 'Bekijk eerst de video hierboven en test jezelf daarna.',
      'nav.feedback': 'Feedback'
    }
  };

  var SECTION_I18N_NL = [
    { title:'Financiële basis', sub:'Wat je eigenlijk bezit' },
    { title:'Hoe markten bewegen', sub:'Prijs, sentiment, schaal' },
    { title:'De cijfers lezen', sub:'De taal van een koers' },
    { title:'Soorten investeringen', sub:"Aandelen, ETF's, metalen, crypto, obligaties" },
    { title:'Een portefeuille opbouwen', sub:'Risico, mix, discipline' },
    { title:'Aan de slag', sub:'Platforms & hulpmiddelen' }
  ];

  var GOAL_I18N_NL = {
    'what-is-stock': 'Financiën: wat een aandeel is',
    'market-moves': 'Markten: waarom prijzen bewegen',
    'analyze-stocks': 'Cijfers: een aandeel analyseren',
    'investment-types': 'Beleggingen: welke soorten er zijn',
    'build-portfolio': 'Portefeuille: hoe je spreidt',
    'getting-started': 'Platforms: hoe begin je op een platform',
    'playdata': 'Oefenen: hoe was mijn geld gegroeid',
    'guide': 'Gids: vind je eigen aandeel'
  };

  var WHATIF_ASSET_LABELS_NL = {
    allworld: 'de All World ETF',
    spx: 'de S&P 500',
    gold: 'goud',
    btc: 'Bitcoin',
    nflx: 'Netflix'
  };

  function t(key, vars){
    var lang = (state && state.lang) || 'en';
    var str = (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key;
    if(vars){
      Object.keys(vars).forEach(function(k){
        str = str.split('{'+k+'}').join(vars[k]);
      });
    }
    return str;
  }

  var SECTION_SHORT_EN = ['Finance','Markets','Numbers','Investments','Portfolio','Platforms'];
  var SECTION_SHORT_NL = ['Financi\u00EBn','Markten','Cijfers','Beleggingen','Portefeuille','Platforms'];

  function sectionTitle(i){
    var list = (state.lang === 'nl') ? SECTION_SHORT_NL : SECTION_SHORT_EN;
    return list[i] || SECTIONS[i].title;
  }

  function sectionFullTitle(i){
    if(state.lang === 'nl' && SECTION_I18N_NL[i]) return SECTION_I18N_NL[i].title;
    return SECTIONS[i].title;
  }

  function sectionSub(i){
    if(state.lang === 'nl' && SECTION_I18N_NL[i]) return SECTION_I18N_NL[i].sub;
    return SECTIONS[i].sub;
  }

  function goalLabel(goal){
    if(state.lang === 'nl' && GOAL_I18N_NL[goal.id]) return GOAL_I18N_NL[goal.id];
    return goal.label;
  }

  (function(){
    var map = { 'experience-screen':'disc.play', 'goals-screen':'disc.play', 'learn-screen':'disc.play', 'playdata-screen':'disc.play', 'guide-screen':'disc.guide', 'insights-screen':'disc.table' };
    Object.keys(map).forEach(function(id){
      var sc = document.getElementById(id); if(!sc) return;
      var p = document.createElement('p'); p.className = 'mini-disc'; p.setAttribute('data-i18n', map[id]);
      sc.appendChild(p);
    });
  })();

  function applyTranslations(){
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function(el){
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el){
      el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
    });
    document.querySelectorAll('[data-i18n-label]').forEach(function(el){
      el.label = t(el.getAttribute('data-i18n-label'));
    });
    document.documentElement.lang = state.lang;
  }
  // ---------- end i18n ----------

  var STORAGE_KEY = "stockguru_state_v1";
  var state = null;

  function defaultState(){
    return {
      score:0,
      streak:0,
      lastActiveDay:null,
      goals:[],
      onboarded:false,
      priorExperience:null,
      unlockAll:false,
      navSeen:{},
      introSeen:{},
      introVideoStarted:false,
      feedback:[],
      progress:{},
      activity:{},
      favorites:[],
      badges:{},
      playTweaks:{},
      lang:'en',
      theme:'dark'
    };
  }

  function loadState(){
    try{
      var raw = localStorage.getItem(STORAGE_KEY);
      if(raw){
        var parsed = JSON.parse(raw);
        var d = defaultState();
        for(var k in d){ if(!(k in parsed)) parsed[k] = d[k]; }
        parsed.lang = (parsed.lang === 'nl') ? 'nl' : 'en'; parsed.theme = 'dark';
        return parsed;
      }
    }catch(e){}
    return defaultState();
  }

  function saveState(){
    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }catch(e){}
  }

  function todayStr(){
    return new Date().toISOString().slice(0,10);
  }

  function daysBetween(a,b){
    var d1 = new Date(a), d2 = new Date(b);
    return Math.round((d2-d1)/86400000);
  }

  function getProgress(i){
    if(!state.progress[i]) state.progress[i] = { beginnerDone:false, beginnerPct:0, intermediateDone:false, intermediatePct:0, advancedDone:false, advancedPct:0 };
    return state.progress[i];
  }

  var els = {
    home: document.getElementById('home-screen'),
    quiz: document.getElementById('quiz-screen'),
    summary: document.getElementById('summary-screen'),
    welcomeScreen: document.getElementById('welcome-screen'),
    welcomeContinueBtn: document.getElementById('welcome-continue-btn'),
    welcomeIntroBtn: document.getElementById('welcome-intro-btn'),
    brandBtn: document.getElementById('brand-btn'),
    experienceScreen: document.getElementById('experience-screen'),
    experienceContinueBtn: document.getElementById('experience-continue-btn'),
    goalsScreen: document.getElementById('goals-screen'),
    goalsList: document.getElementById('goals-list'),
    goalsContinueBtn: document.getElementById('goals-continue-btn'),
    homeSub: document.getElementById('home-sub'),
    goalsNote: document.getElementById('goals-note'),
    units: document.getElementById('units-container'),
    playdataScreen: document.getElementById('playdata-screen'),
    feedbackScreen: document.getElementById('feedback-screen'),
    topicsList: document.getElementById('topics-list'),
    feedbackStarRow: document.getElementById('feedback-star-row'),
    feedbackDisclaimer: document.getElementById('feedback-disclaimer'),
    feedbackSummaryCard: document.getElementById('feedback-summary-card'),
    feedbackSummaryBars: document.getElementById('feedback-summary-bars'),
    feedbackSummaryStars: document.getElementById('feedback-summary-stars'),
    feedbackSummaryDummyNote: document.getElementById('feedback-summary-dummy-note'),
    generalFeedbackInput: document.getElementById('general-feedback-input'),
    generalFeedbackSubmit: document.getElementById('general-feedback-submit'),
    generalFeedbackThanks: document.getElementById('general-feedback-thanks'),
    learnMoreBtn: document.getElementById('learn-more-btn'),
    learnMoreText: document.getElementById('learn-more-text'),
    speakBtn: document.getElementById('speak-btn'),
    bottomNav: document.getElementById('bottom-nav'),
    navGoals: document.getElementById('nav-goals'),
    navLearn: document.getElementById('nav-learn'),
    navQuiz: document.getElementById('nav-quiz'),
    navPlay: document.getElementById('nav-play'),
    navGuide: document.getElementById('nav-guide'),
    guideScreen: document.getElementById('guide-screen'),
    insightsScreen: document.getElementById('insights-screen'),
    progressScreen: document.getElementById('progress-screen'),
    learnScreen: document.getElementById('learn-screen'),
    navGoalsIcon: document.getElementById('nav-goals-icon'),
    navLearnIcon: document.getElementById('nav-learn-icon'),
    navQuizIcon: document.getElementById('nav-quiz-icon'),
    navPlayIcon: document.getElementById('nav-play-icon'),
    navGuideIcon: document.getElementById('nav-guide-icon'),
    exitBtn: document.getElementById('exit-btn'),
    progressTrack: document.getElementById('progress-track'),
    eyebrow: document.getElementById('quiz-eyebrow'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    feedbackBox: document.getElementById('feedback-box'),
    feedbackHead: document.getElementById('feedback-head'),
    feedbackText: document.getElementById('feedback-text'),
    continueBtn: document.getElementById('continue-btn'),
    summaryUnit: document.getElementById('summary-unit'),
    congratsBanner: document.getElementById('congrats-banner'),
    closeStrip: document.getElementById('close-strip'),
    sumCorrect: document.getElementById('sum-correct'),
    sumXp: document.getElementById('sum-xp'),
    sumStreak: document.getElementById('sum-streak'),
    backHomeBtn: document.getElementById('back-home-btn'),
    levelStat: document.getElementById('level-stat'),
    levelVal: document.getElementById('level-val'),
    score: document.getElementById('score-val')
  };

  function safeStub(){
    var stub = {};
    var noop = function(){};
    stub.addEventListener = noop;
    stub.removeEventListener = noop;
    stub.appendChild = noop;
    stub.remove = noop;
    stub.classList = { add:noop, remove:noop, toggle:noop, contains:function(){ return false; } };
    stub.style = {};
    stub.dataset = {};
    stub.querySelector = function(){ return null; };
    stub.querySelectorAll = function(){ return []; };
    stub.getBoundingClientRect = function(){ return { left:0, width:0 }; };
    var backing = { textContent:'', innerHTML:'', value:'', disabled:false, placeholder:'', className:'' };
    ['textContent','innerHTML','value','disabled','placeholder','className'].forEach(function(prop){
      Object.defineProperty(stub, prop, {
        get:function(){ return backing[prop]; },
        set:function(v){ backing[prop] = v; }
      });
    });
    return stub;
  }

  Object.keys(els).forEach(function(key){
    if(!els[key]) els[key] = safeStub();
  });

  var session = null;

  function starSVG(filled){
    return filled
      ? '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9L10 14.9l-5.2 2.9 1-5.9L1.5 7.7l5.9-.8z"/></svg>'
      : '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9L10 14.9l-5.2 2.9 1-5.9L1.5 7.7l5.9-.8z"/></svg>';
  }

  function checkSVG(){
    return '<svg width="22" height="22" viewBox="0 0 22 22" fill="none">'+
      '<path d="M4 11.5L9 16.5L18 6.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'+
      '</svg>';
  }

  function lockSVG(){
    return '<svg width="12" height="13" viewBox="0 0 20 22" fill="none">'+
      '<rect x="2" y="9" width="16" height="11" rx="2" stroke="currentColor" stroke-width="2"/>'+
      '<path d="M5 9V6a5 5 0 0110 0v3" stroke="currentColor" stroke-width="2" fill="none"/>'+
      '</svg>';
  }

  function trendSVG(size){
    size = size || 20;
    return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 20 20" fill="none">'+
      '<polyline points="2,15 7,8 11,12 18,3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'+
      '<circle cx="18" cy="3" r="1.6" fill="currentColor"/>'+
      '</svg>';
  }

  function playSVG(){ return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10.5 9.5v5l4-2.5z" fill="currentColor"/></svg>'; }
  function quizSVG(){ return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg>'; }
  function funnelSVG(){ return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h18l-7 8v6l-4 2v-8z"/></svg>'; }
  function simulateSVG(){ return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>'; }
  function targetSVG(){
    return '<svg width="20" height="20" viewBox="0 0 20 20" fill="none">'+
      '<circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.6"/>'+
      '<circle cx="10" cy="10" r="4.5" stroke="currentColor" stroke-width="1.6"/>'+
      '<circle cx="10" cy="10" r="1.4" fill="currentColor"/>'+
      '</svg>';
  }

  function feedbackSVG(){
    return '<svg width="20" height="20" viewBox="0 0 20 20" fill="none">'+
      '<path d="M3 4h14a1 1 0 011 1v8a1 1 0 01-1 1H8l-4 3v-3H3a1 1 0 01-1-1V5a1 1 0 011-1z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/>'+
      '</svg>';
  }

  if(els.navGoalsIcon) els.navGoalsIcon.innerHTML = targetSVG();
  if(els.navLearnIcon) els.navLearnIcon.innerHTML = playSVG();
  if(els.navQuizIcon) els.navQuizIcon.innerHTML = quizSVG();
  if(els.navPlayIcon) els.navPlayIcon.innerHTML = trendSVG(20);
  if(els.navGuideIcon) els.navGuideIcon.innerHTML = funnelSVG();

  function computeUserLevel(){
    var total = SECTIONS.length;
    var allBeginnerDone = true;
    var allIntermediateDone = true;
    for(var i=0;i<total;i++){
      var p = getProgress(i);
      if(!p.beginnerDone) allBeginnerDone = false;
      if(!p.intermediateDone) allIntermediateDone = false;
    }
    if(!allBeginnerDone) return 'beginner';
    if(!allIntermediateDone) return 'Intermediate';
    return 'Advanced';
  }

  function isAllBeginnerDone(){
    for(var i=0;i<SECTIONS.length;i++){
      if(!getProgress(i).beginnerDone) return false;
    }
    return true;
  }

  // Play opens after Beginner (all six). Guide opens after Intermediate in Markets (1) and Numbers (2).
  var PLAY_NEED = [0, 1, 2];
  var GUIDE_NEED = [0, 1, 2];
  function playDoneCount(){
    var n = 0;
    PLAY_NEED.forEach(function(i){ if(getProgress(i).beginnerDone) n++; });
    return n;
  }
  function playUnlocked(){ return !!state.unlockAll || playDoneCount() === PLAY_NEED.length; }
  function beginnerDoneCount(){
    var n = 0;
    for(var i = 0; i < SECTIONS.length; i++){ if(getProgress(i).beginnerDone) n++; }
    return n;
  }
  // Visual guide: all Beginner quizzes. All stocks table: also the first three Intermediate quizzes.
  function visualUnlocked(){ return !!state.unlockAll || isAllBeginnerDone(); }
  function advancedUnlocked(){ return playUnlocked(); }
  function guideDoneCount(){
    var n = 0;
    GUIDE_NEED.forEach(function(i){ if(getProgress(i).intermediateDone) n++; });
    return n;
  }
  function guideUnlocked(){ return !!state.unlockAll || (visualUnlocked() && guideDoneCount() === GUIDE_NEED.length); }
  function nextGuideStep(){
    for(var k = 0; k < GUIDE_NEED.length; k++){ if(!getProgress(GUIDE_NEED[k]).intermediateDone) return GUIDE_NEED[k]; }
    return null;
  }
  function applyNavLock(){
    var open = playUnlocked(), gOpen = visualUnlocked();
    [els.navPlay, els.navGuide].forEach(function(b){ if(b) b.classList.toggle('hidden', !open); });
    if(els.bottomNav) els.bottomNav.classList.toggle('nav-two', !open);
    if(!state.navSeen) state.navSeen = {};
    if(els.navPlay) els.navPlay.classList.toggle('is-new', open && !state.navSeen.play);
    if(els.navGuide){
      els.navGuide.classList.toggle('is-new', gOpen && !state.navSeen.guide);
      els.navGuide.classList.toggle('locked', open && !gOpen);
      applyTableLock();
      var lk = els.navGuide.querySelector('.nav-lock');
      if(!lk){ lk = document.createElement('span'); lk.className = 'nav-lock'; lk.innerHTML = lockSVG(); els.navGuide.appendChild(lk); }
    }
  }
  function applyTableLock(){
    var tb = document.getElementById('guide-tab-table'); if(!tb) return;
    var lockedT = !guideUnlocked();
    tb.classList.toggle('locked', lockedT);
    var sp = tb.querySelector('.tab-lock');
    if(lockedT && !sp){ sp = document.createElement('span'); sp.className = 'tab-lock'; sp.innerHTML = lockSVG(); tb.appendChild(sp); }
    if(!lockedT && sp) sp.parentNode.removeChild(sp);
  }
  function showGuideLock(kind){
    var tableKind = kind === 'table';
    var n = tableKind ? guideDoneCount() : beginnerDoneCount(), total = tableKind ? GUIDE_NEED.length : SECTIONS.length;
    openPlayModal('<h3 style="margin:0 0 6px;">' + t(tableKind ? 'lock.title' : 'lock.guideTitle') + '</h3><p>' + t(tableKind ? 'lock.sub' : 'lock.guideSub', { n:n, total:total }) + '</p><div class="guide-lock-list"></div>');
    var host = document.querySelector('#play-modal-body .guide-lock-list');
    if(!host) return;
    var idxs = tableKind ? GUIDE_NEED : [0,1,2,3,4,5];
    idxs.forEach(function(idx){
      var done = tableKind ? getProgress(idx).intermediateDone : getProgress(idx).beginnerDone;
      if(!tableKind && (done || host.children.length >= 3)) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'learn-next-row';
      b.innerHTML = '<span class="lnr-icon"></span><span class="lnr-text"><b></b><small></small></span><span class="lnr-arrow">&#8250;</span>';
      b.querySelector('.lnr-icon').innerHTML = done ? '<span style="color:#C4B5FD;font-size:18px;">\u2713</span>' : lockSVG();
      b.querySelector('b').textContent = sectionTitle(idx) + (tableKind ? ' \u00B7 Intermediate' : ' \u00B7 Beginner');
      b.querySelector('small').textContent = done ? t('lock.done') : t('lock.start');
      var canStart = tableKind ? getProgress(idx).beginnerDone : (idx === learnCurrentIndex());
      b.addEventListener('click', function(){ closePlayModal(); if(done || !canStart) goLearnSection(idx); else startLesson(idx, tableKind ? 'intermediate' : 'beginner'); });
      host.appendChild(b);
    });
  }

  // The level you show = the highest tier you have fully completed (Beginner until you finish all six sections).
  function shownLevel(){
    var b = true, i2 = true, a = true;
    for(var i = 0; i < SECTIONS.length; i++){
      var p = getProgress(i);
      if(!p.beginnerDone) b = false;
      if(!p.intermediateDone) i2 = false;
      if(!p.advancedDone) a = false;
    }
    if(a) return { name:'Advanced', done:true };
    if(i2) return { name:'Intermediate', done:true };
    return { name:'Beginner', done:b };
  }
  function updateTopbar(){
    applyNavLock();
    els.score.textContent = state.score;
    var tpFill = document.getElementById('topbar-progress-fill');
    if(tpFill){
      var dn = 0;
      for(var q = 0; q < SECTIONS.length; q++){ if(getProgress(q).beginnerDone) dn++; }
      tpFill.style.width = Math.round(dn / SECTIONS.length * 100) + '%';
    }
    var shown = shownLevel();
    els.levelVal.textContent = shown.name + (shown.done ? ' \u2713' : '');
    els.levelStat.classList.remove('intermediate','advanced');
    if(shown.name === 'Intermediate') els.levelStat.classList.add('intermediate');
    if(shown.name === 'Advanced') els.levelStat.classList.add('advanced');
  }

  function computeRecommendation(){
    var pickedGoals = (state.goals || []).map(function(id){
      return GOALS.filter(function(g){ return g.id === id; })[0];
    }).filter(Boolean);

    var matchedSections = pickedGoals.filter(function(g){ return g.unit !== null; });
    var uniqueSections = [];
    matchedSections.forEach(function(g){ if(uniqueSections.indexOf(g.unit) === -1) uniqueSections.push(g.unit); });

    var recommendAll = uniqueSections.length >= (Math.floor(MAPPABLE_GOAL_COUNT/2) + 1);

    var recommendedIndex = null;
    if(!recommendAll){
      for(var i=0;i<uniqueSections.length;i++){
        if(!getProgress(uniqueSections[i]).beginnerDone){ recommendedIndex = uniqueSections[i]; break; }
      }
    }

    return { pickedGoals:pickedGoals, uniqueSections:uniqueSections, recommendAll:recommendAll, recommendedIndex:recommendedIndex };
  }

  function formatNumberList(nums){
    if(nums.length === 1) return t('home.sectionWord') + ' ' + nums[0];
    var last = nums[nums.length-1];
    var rest = nums.slice(0, -1);
    return t('home.sectionsWord') + ' ' + rest.join(', ') + ' ' + t('home.and') + ' ' + last;
  }

  function updateHomeIntro(){
    var picked = state.goals || [];
    var rec = computeRecommendation();

    if(picked.length === 0){
      els.homeSub.textContent = t('home.defaultSub');
      els.goalsNote.classList.add('hidden');
      return;
    }

    if(rec.recommendAll){
      els.homeSub.textContent = t('home.recommendAll');
    } else if(rec.uniqueSections.length){
      var nums = rec.uniqueSections.map(function(i){ return i+1; }).sort(function(a,b){ return a-b; });
      els.homeSub.textContent = t('home.recommendSome', {list: formatNumberList(nums)});
    } else {
      els.homeSub.textContent = t('home.defaultSub');
    }

    var unmapped = rec.pickedGoals.filter(function(g){ return g.unit === null && !g.playdata && !g.guide; });

    var notes = [];
    if(unmapped.length){
      notes.push("These aren't covered by these lessons yet: " + unmapped.map(function(g){ return goalLabel(g).toLowerCase(); }).join(', ') + '.');
    }

    if(notes.length){
      els.goalsNote.classList.remove('hidden');
      els.goalsNote.innerHTML = notes.map(function(n){ return '<p>'+n+'</p>'; }).join('');
    } else {
      els.goalsNote.classList.add('hidden');
    }
  }

  function renderGoalsContinue(){
    var card = document.getElementById('goals-continue-card');
    if(!card) return;
    var cur = learnCurrentIndex();
    var anyProg = false;
    for(var q = 0; q < SECTIONS.length; q++){ if(getProgress(q).beginnerDone) anyProg = true; }
    card.classList.add('hidden'); return;
    card.querySelector('.goals-continue-label').textContent = t('path.continue');
    card.querySelector('.goals-continue-title').textContent = t('home.sectionWord') + ' ' + (cur + 1) + ' \u00B7 ' + sectionTitle(cur);
    card.onclick = function(){ learnToggled = {}; learnForceOpen = cur; navigateTo('learn'); };
  }

  function renderGoals(){
    renderGoalsContinue();
    var selected = {};
    (state.goals || []).forEach(function(id){ selected[id] = true; });

    els.goalsList.innerHTML = '';
    GOALS.forEach(function(goal){
      var card = document.createElement('div');
      card.className = 'goal-card' + (selected[goal.id] ? ' selected' : '');
      var lab = goalLabel(goal), cut = lab.indexOf(': '), gTitle = cut > 0 ? lab.slice(0, cut) : lab, gSub = cut > 0 ? lab.slice(cut + 2) : '';
      gSub = gSub.charAt(0).toUpperCase() + gSub.slice(1);
      var gBadge = goal.unit !== null ? String(goal.unit + 1) : (goal.playdata ? trendSVG(16) : funnelSVG());
      card.innerHTML =
        '<span class="learn-badge goal-badge">' + gBadge + '</span>' +
        '<span class="learn-head-text"><span class="learn-card-title"></span><span class="learn-card-status"></span></span>' +
        '<span class="goal-check">'+(selected[goal.id] ? checkSVG() : '')+'</span>';
      card.querySelector('.learn-card-title').textContent = gTitle;
      card.querySelector('.learn-card-status').textContent = gSub;
      card.addEventListener('click', function(){
        selected[goal.id] = !selected[goal.id];
        card.classList.toggle('selected', selected[goal.id]);
        card.querySelector('.goal-check').innerHTML = selected[goal.id] ? checkSVG() : '';
        var anySelected = Object.keys(selected).some(function(k){ return selected[k]; });
        els.goalsContinueBtn.disabled = !anySelected;
      });
      els.goalsList.appendChild(card);
    });

    els.goalsContinueBtn.disabled = !Object.keys(selected).some(function(k){ return selected[k]; });
    var curSec = learnCurrentIndex(), anyDone = false;
    for(var gq = 0; gq < SECTIONS.length; gq++){ if(getProgress(gq).beginnerDone) anyDone = true; }
    var resume = (curSec >= 0 && anyDone);
    els.goalsContinueBtn.textContent = resume ? (t('path.continue') + ' \u00B7 ' + (function(w){ return w.charAt(0).toUpperCase() + w.slice(1); })(t('home.sectionWord')) + ' ' + (curSec + 1) + ': ' + sectionTitle(curSec)) : t('goals.continue');
    els.goalsContinueBtn.removeAttribute('data-i18n');

    els.goalsContinueBtn.onclick = function(){
      state.goals = Object.keys(selected).filter(function(k){ return selected[k]; });
      state.onboarded = true;
      saveState();
      if(resume){ learnToggled = {}; learnForceOpen = curSec; }
      navigateTo('learn');
    };
  }

  function renderHome(){
    els.units.innerHTML = '';
    var rec = computeRecommendation();

    SECTIONS.forEach(function(section, uIndex){
      var block = document.createElement('div');
      block.className = 'unit-block';

      var label = document.createElement('div');
      label.className = 'unit-label';
      label.innerHTML =
        '<span class="unit-number mono">'+t('home.sectionWord')+' '+(uIndex+1)+'</span>'+
        '<span><span class="unit-title">'+sectionTitle(uIndex)+'</span><br><span class="unit-sub">'+sectionSub(uIndex)+'</span></span>';
      block.appendChild(label);

      var prog = getProgress(uIndex);
      var isRecommended = !rec.recommendAll && rec.recommendedIndex === uIndex;

      var item = document.createElement('div');
      item.className = 'path-item';

      var node = document.createElement('div');
      node.className = 'node ' + (prog.beginnerDone ? 'done' : (isRecommended ? 'recommended' : ''));
      node.innerHTML = trendSVG(30);
      item.appendChild(node);

      if(isRecommended){
        var tag = document.createElement('div');
        tag.className = 'recommended-tag';
        tag.textContent = t('home.recommendedTag');
        item.appendChild(tag);
      }

      var status = document.createElement('div');
      status.className = 'node-status' + (prog.beginnerDone ? ' done' : '');
      status.textContent = prog.beginnerDone ? t('home.bestScore', {pct:prog.beginnerPct}) : t('home.notStarted');
      item.appendChild(status);

      if([1,3,4].indexOf(uIndex) !== -1){
        var seeAlso = document.createElement('div');
        seeAlso.className = 'see-also-note';
        seeAlso.textContent = t('home.seeAlsoPlaydata');
        item.appendChild(seeAlso);
      }

      var tierRow = document.createElement('div');
      tierRow.className = 'tier-row';

      var beginnerBtn = document.createElement('button');
      beginnerBtn.className = 'tier-btn' + (prog.beginnerDone ? ' done' : '');
      beginnerBtn.textContent = prog.beginnerDone ? 'Beginner \u2713' : 'Beginner';
      beginnerBtn.addEventListener('click', function(){ startLesson(uIndex, 'beginner'); });
      tierRow.appendChild(beginnerBtn);

      var intermediateBtn = document.createElement('button');
      var intLocked = !prog.beginnerDone;
      intermediateBtn.className = 'tier-btn' + (intLocked ? ' locked' : (prog.intermediateDone ? ' done' : ''));
      intermediateBtn.innerHTML = intLocked ? (lockSVG() + '<span>Intermediate</span>') : (prog.intermediateDone ? 'Intermediate \u2713' : 'Intermediate');
      if(intLocked){
        intermediateBtn.disabled = true;
      } else {
        intermediateBtn.addEventListener('click', function(){ startLesson(uIndex, 'intermediate'); });
      }
      tierRow.appendChild(intermediateBtn);

      var advancedBtn = document.createElement('button');
      var advLocked = !prog.intermediateDone;
      advancedBtn.className = 'tier-btn' + (advLocked ? ' locked' : (prog.advancedDone ? ' done' : ''));
      advancedBtn.innerHTML = advLocked ? (lockSVG() + '<span>Advanced</span>') : (prog.advancedDone ? 'Advanced \u2713' : 'Advanced');
      if(advLocked){
        advancedBtn.disabled = true;
      } else {
        advancedBtn.addEventListener('click', function(){ startLesson(uIndex, 'advanced'); });
      }
      tierRow.appendChild(advancedBtn);

      item.appendChild(tierRow);
      block.appendChild(item);
      els.units.appendChild(block);
    });
  }

  function yearSegments(data){
    var segs = [];
    var currentYear = null;
    data.forEach(function(d,i){
      var year = d.label.split(' ')[1];
      if(year !== currentYear){
        segs.push({year:year, first:i, last:i});
        currentYear = year;
      } else {
        segs[segs.length-1].last = i;
      }
    });
    return segs;
  }

  function buildChartSVG(data, lineColor, fillColor, heightOverride, unitPrefix){
    unitPrefix = unitPrefix || '';
    var w = 460, h = heightOverride || 290, padL = 46, padR = 8, padT = 14, padB = 28;
    var values = data.map(function(d){ return d.value; });
    var min = Math.min.apply(null, values);
    var max = Math.max.apply(null, values);
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;

    function px(i){ return padL + (i/(data.length-1)) * plotW; }
    function py(v){ return padT + plotH - ((v-min)/(max-min)) * plotH; }

    var linePoints = data.map(function(d,i){ return px(i)+','+py(d.value); }).join(' ');
    var areaPoints = linePoints + ' ' + px(data.length-1)+','+(padT+plotH) + ' ' + px(0)+','+(padT+plotH);

    var segs = yearSegments(data);
    var yearLabels = segs.map(function(seg){
      var mid = (seg.first + seg.last) / 2;
      var x = px(mid);
      return '<text x="'+x+'" y="'+(h-6)+'" font-size="13" fill="#4B564E" font-family="IBM Plex Sans, sans-serif" text-anchor="middle">'+seg.year+'</text>';
    }).join('');

    return (
      '<svg viewBox="0 0 '+w+' '+h+'" width="100%" style="display:block;">' +
      '<line x1="'+padL+'" y1="'+(padT+plotH)+'" x2="'+(w-padR)+'" y2="'+(padT+plotH)+'" stroke="#C7CCC2" stroke-width="1"/>' +
      '<polygon points="'+areaPoints+'" fill="'+fillColor+'" opacity="0.7"/>' +
      '<polyline points="'+linePoints+'" fill="none" stroke="'+lineColor+'" stroke-width="2"/>' +
      '<text x="'+padL+'" y="'+(padT+10)+'" font-size="13" fill="#4B564E" font-family="IBM Plex Mono, monospace">'+unitPrefix+Math.round(max).toLocaleString()+'</text>' +
      '<text x="'+padL+'" y="'+(padT+plotH-2)+'" font-size="13" fill="#4B564E" font-family="IBM Plex Mono, monospace">'+unitPrefix+Math.round(min).toLocaleString()+'</text>' +
      yearLabels +
      '</svg>'
    );
  }

  function buildComparisonChartSVG(dataA, colorA, dataB, colorB, heightOverride, unitPrefix){
    unitPrefix = unitPrefix || '';
    var w = 460, h = heightOverride || 290, padL = 46, padR = 8, padT = 14, padB = 28;
    var allValues = dataA.map(function(d){ return d.value; }).concat(dataB.map(function(d){ return d.value; }));
    var min = Math.min.apply(null, allValues);
    var max = Math.max.apply(null, allValues);
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;

    function buildLine(data){
      return data.map(function(d,i){
        var px = padL + (i/(data.length-1)) * plotW;
        var py = padT + plotH - ((d.value-min)/((max-min) || 1)) * plotH;
        return px+','+py;
      }).join(' ');
    }

    var lineA = buildLine(dataA);
    var lineB = buildLine(dataB);

    return (
      '<svg viewBox="0 0 '+w+' '+h+'" width="100%" style="display:block;">' +
      '<line x1="'+padL+'" y1="'+(padT+plotH)+'" x2="'+(w-padR)+'" y2="'+(padT+plotH)+'" stroke="#C7CCC2" stroke-width="1"/>' +
      '<polyline points="'+lineB+'" fill="none" stroke="'+colorB+'" stroke-width="2"/>' +
      '<polyline points="'+lineA+'" fill="none" stroke="'+colorA+'" stroke-width="2"/>' +
      '<text x="'+padL+'" y="'+(padT+10)+'" font-size="13" fill="#4B564E" font-family="IBM Plex Mono, monospace">'+unitPrefix+Math.round(max).toLocaleString()+'</text>' +
      '<text x="'+padL+'" y="'+(padT+plotH-2)+'" font-size="13" fill="#4B564E" font-family="IBM Plex Mono, monospace">'+unitPrefix+Math.round(min).toLocaleString()+'</text>' +
      '<text x="'+padL+'" y="'+(h-6)+'" font-size="13" fill="#4B564E" font-family="IBM Plex Sans, sans-serif">'+dataA[0].label+'</text>' +
      '<text x="'+(w-padR)+'" y="'+(h-6)+'" font-size="13" fill="#4B564E" font-family="IBM Plex Sans, sans-serif" text-anchor="end">'+dataA[dataA.length-1].label+'</text>' +
      '</svg>'
    );
  }

  function attachChartInteraction(containerId, dataGetter, dotColor, opts){
    var container = document.getElementById(containerId);
    if(!container) return;
    var svg = container.querySelector('svg');
    if(!svg) return;

    var w = 460, h = 290, padL = 46, padR = 8, padT = 14, padB = 28;
    var viewBoxAttr = svg.getAttribute && svg.getAttribute('viewBox');
    if(viewBoxAttr){
      var vbParts = viewBoxAttr.split(' ');
      if(vbParts.length === 4){
        w = parseFloat(vbParts[2]) || w;
        h = parseFloat(vbParts[3]) || h;
      }
    }
    var plotW = w - padL - padR;
    var plotH = h - padT - padB;

    var tooltip = container.querySelector('.chart-tooltip');
    if(!tooltip){
      tooltip = document.createElement('div');
      tooltip.className = 'chart-tooltip hidden';
      container.appendChild(tooltip);
    }

    var ns = 'http://www.w3.org/2000/svg';
    var guide = svg.querySelector('.hover-guide');
    if(!guide){
      guide = document.createElementNS(ns, 'line');
      guide.setAttribute('class', 'hover-guide');
      guide.setAttribute('y1', padT);
      guide.setAttribute('y2', padT + plotH);
      guide.setAttribute('stroke', '#9BA39A');
      guide.setAttribute('stroke-width', '1');
      guide.setAttribute('stroke-dasharray', '3,3');
      guide.style.display = 'none';
      svg.appendChild(guide);
    }
    var dot = svg.querySelector('.hover-dot');
    if(!dot){
      dot = document.createElementNS(ns, 'circle');
      dot.setAttribute('class', 'hover-dot');
      dot.setAttribute('r', 4.5);
      dot.setAttribute('fill', dotColor || '#16241F');
      dot.setAttribute('stroke', '#fff');
      dot.setAttribute('stroke-width', '1.5');
      dot.style.display = 'none';
      svg.appendChild(dot);
    }

    var dot2 = null;
    function handleMove(clientX){
      if(opts && opts.series){ return handleMoveMulti(clientX); }
      var data = dataGetter();
      if(!data || !data.length) return;
      var rect = svg.getBoundingClientRect();
      if(!rect.width) return;
      var scale = w / rect.width;
      var xInViewbox = (clientX - rect.left) * scale;
      var relX = xInViewbox - padL;
      var frac = relX / plotW;
      var idx = Math.round(frac * (data.length - 1));
      if(idx < 0) idx = 0;
      if(idx > data.length - 1) idx = data.length - 1;

      var d = data[idx];
      var values = data.map(function(dd){ return dd.value; });
      var min = Math.min.apply(null, values), max = Math.max.apply(null, values);
      var px = padL + (idx/(data.length-1)) * plotW;
      var py = padT + plotH - ((d.value-min)/(max-min || 1)) * plotH;

      guide.setAttribute('x1', px);
      guide.setAttribute('x2', px);
      guide.style.display = 'block';
      dot.setAttribute('cx', px);
      dot.setAttribute('cy', py);
      dot.style.display = 'block';

      tooltip.textContent = d.label + ': ' + Math.round(d.value).toLocaleString();
      tooltip.classList.remove('hidden');
      var pctLeft = (px / w) * 100;
      tooltip.style.left = Math.min(Math.max(pctLeft, 14), 86) + '%';
    }

    function handleMoveMulti(clientX){
      var ser = opts.series, n = ser[0].data.length;
      var rect = svg.getBoundingClientRect(); if(!rect.width || n < 2) return;
      var xv = (clientX - rect.left) * (w / rect.width);
      var idx = Math.max(0, Math.min(n - 1, Math.round(((xv - padL) / plotW) * (n - 1))));
      var all = []; ser.forEach(function(se){ se.data.forEach(function(d){ all.push(d.value); }); });
      var mn = Math.min.apply(null, all), mx = Math.max.apply(null, all);
      var px = padL + (idx / (n - 1)) * plotW;
      var yOf = function(v){ return padT + plotH - ((v - mn) / ((mx - mn) || 1)) * plotH; };
      guide.setAttribute('x1', px); guide.setAttribute('x2', px); guide.style.display = 'block';
      dot.setAttribute('cx', px); dot.setAttribute('cy', yOf(ser[0].data[idx].value)); dot.setAttribute('fill', ser[0].color); dot.style.display = 'block';
      if(ser.length > 1){
        if(!dot2){ dot2 = svg.querySelector('.hover-dot2'); }
        if(!dot2){
          dot2 = document.createElementNS(ns, 'circle'); dot2.setAttribute('class', 'hover-dot2'); dot2.setAttribute('r', 4.5);
          dot2.setAttribute('stroke', '#fff'); dot2.setAttribute('stroke-width', '1.5'); svg.appendChild(dot2);
        }
        dot2.setAttribute('cx', px); dot2.setAttribute('cy', yOf(ser[1].data[idx].value)); dot2.setAttribute('fill', ser[1].color); dot2.style.display = 'block';
      }
      tooltip.innerHTML = opts.tip(idx);
      tooltip.classList.remove('hidden');
      var cw = container.clientWidth, tw = tooltip.offsetWidth, sx = (px / w) * cw;
      tooltip.style.left = Math.max(tw / 2 + 2, Math.min(cw - tw / 2 - 2, sx)) + 'px';
    }

    function handleLeave(){
      tooltip.classList.add('hidden');
      guide.style.display = 'none';
      dot.style.display = 'none';
      if(dot2) dot2.style.display = 'none';
    }

    if(!svg.dataset.hoverBound){
      svg.addEventListener('mousemove', function(e){ handleMove(e.clientX); });
      svg.addEventListener('mouseleave', handleLeave);
      svg.addEventListener('touchstart', function(e){ if(e.touches[0]) handleMove(e.touches[0].clientX); }, {passive:true});
      svg.addEventListener('touchmove', function(e){ if(e.touches[0]){ handleMove(e.touches[0].clientX); e.preventDefault(); } }, {passive:false});
      svg.addEventListener('touchend', handleLeave);
      svg.dataset.hoverBound = '1';
    }
  }

  function renderChartInto(containerId, data, lineColor, fillColor){
    var el = document.getElementById(containerId);
    if(!el || el.dataset.rendered) return;
    el.innerHTML = buildChartSVG(data, lineColor, fillColor);
    el.dataset.rendered = '1';
    attachChartInteraction(containerId, function(){ return data; }, lineColor);
  }

  var currentWhatifSlice = null;

  var CHART_COLORS = {
    light: {
      allworld: { color:'#3A6EA5', fill:'#DCE7F2' },
      spx:      { color:'#1F7A5C', fill:'#DCEBE3' },
      nasdaq100:{ color:'#7C3AED', fill:'#EDE4FB' },
      gold:     { color:'#B8862F', fill:'#F2E6CC' },
      silver:   { color:'#8A97A6', fill:'#E7EAED' },
      nflx:     { color:'#C7681F', fill:'#F5E3D3' },
      btc:      { color:'#B5473B', fill:'#F5DEDA' },
      eth:      { color:'#6366F1', fill:'#E3E3FB' },
      sol:      { color:'#0F9A8E', fill:'#DAF0EE' },
      aapl:     { color:'#6B7280', fill:'#E7E8EA' },
      msft:     { color:'#2563AA', fill:'#DCE6F2' },
      nvda:     { color:'#16A34A', fill:'#DDF2E4' },
      tsla:     { color:'#DC2626', fill:'#FBDEDE' },
      asml:     { color:'#0D9488', fill:'#DBEFED' },
      googl:    { color:'#F59E0B', fill:'#FDEFD2' },
      amzn:     { color:'#EA580C', fill:'#FCE3D4' },
      meta:     { color:'#4F46E5', fill:'#E1DFFA' },
      nke:      { color:'#DB2777', fill:'#FADCE9' }
    },
    dark: {
      allworld: { color:'#D4C5FA', fill:'#241C40' },
      spx:      { color:'#B9A0F5', fill:'#241C40' },
      nasdaq100:{ color:'#8B5CF6', fill:'#241C40' },
      gold:     { color:'#8B5CF6', fill:'#241C40' },
      silver:   { color:'#C4B5FD', fill:'#241C40' },
      nflx:     { color:'#6D3FD1', fill:'#241C40' },
      btc:      { color:'#4C2A9E', fill:'#241C40' },
      eth:      { color:'#D8B4FE', fill:'#241C40' },
      sol:      { color:'#A855F7', fill:'#241C40' },
      aapl:     { color:'#C9B8F0', fill:'#241C40' },
      msft:     { color:'#A78BFA', fill:'#241C40' },
      nvda:     { color:'#9B6FE0', fill:'#241C40' },
      tsla:     { color:'#7C4FD1', fill:'#241C40' },
      asml:     { color:'#9D7BEF', fill:'#241C40' },
      googl:    { color:'#B084F0', fill:'#241C40' },
      amzn:     { color:'#8563DB', fill:'#241C40' },
      meta:     { color:'#5C2FB8', fill:'#241C40' },
      nke:      { color:'#BE6FE0', fill:'#241C40' }
    }
  };

  function chartColor(key){
    var theme = (state && state.theme === 'dark') ? 'dark' : 'light';
    return CHART_COLORS[theme][key] || CHART_COLORS.light[key];
  }


  // ---- Price history popup (click a stock name in the all stocks table) ----
  var insHistPromise = null, insChartEl = null;
  function insLoadHistory(){
    if(!insHistPromise){
      insHistPromise = (typeof fetch === 'function')
        ? fetch('history.json?v=' + Date.now(), { cache:'no-store' }).then(function(r){ if(!r.ok) throw new Error('http'); return r.json(); }).then(function(d){ return (d && d.series) || {}; }).catch(function(){ insHistPromise = null; return {}; })
        : Promise.resolve({});
    }
    return insHistPromise;
  }
  function closeInsChart(){
    if(insChartEl && insChartEl.parentNode) insChartEl.parentNode.removeChild(insChartEl);
    insChartEl = null;
  }
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeInsChart(); });

  var insGeo = null;
  function insChartSvg(vals, startDate){
    var W = 640, H = 280, L = 54, R = 16, T = 18, B = 30;
    var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals);
    if(mx === mn){ mx += 1; mn -= 1; }
    var pad = (mx - mn) * 0.06; mn -= pad; mx += pad;
    insGeo = { W:W, H:H, L:L, R:R, T:T, B:B, mn:mn, mx:mx, vals:vals, start:startDate };
    var x = function(i){ return L + (W - L - R) * i / (vals.length - 1); };
    var y = function(v){ return T + (H - T - B) * (1 - (v - mn) / (mx - mn)); };
    var fmt = function(v){ return '€' + Math.round(v).toLocaleString('en-US'); };
    var pts = vals.map(function(v, i){ return x(i).toFixed(1) + ',' + y(v).toFixed(1); });
    var line = 'M' + pts.join(' L');
    var area = line + ' L' + x(vals.length - 1).toFixed(1) + ',' + (H - B) + ' L' + L + ',' + (H - B) + ' Z';
    var g = '';
    [0, 0.5, 1].forEach(function(f){
      var v = mn + (mx - mn) * f, yy = y(v);
      g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + yy.toFixed(1) + '" y2="' + yy.toFixed(1) + '" stroke="var(--line)" stroke-dasharray="3 4" stroke-width="1"/>';
      g += '<text x="' + (L - 8) + '" y="' + (yy + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="var(--ink-soft)">' + fmt(v) + '</text>';
    });
    var d0 = new Date(startDate + 'T12:00:00'), loc = state.lang === 'nl' ? 'nl-NL' : 'en-GB';
    [0, 0.5, 1].forEach(function(f, k){
      var i = Math.round((vals.length - 1) * f), d = new Date(d0.getTime() + i * 7 * 86400000);
      g += '<text x="' + x(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="' + (k === 0 ? 'start' : (k === 2 ? 'end' : 'middle')) + '" font-size="11" fill="var(--ink-soft)">' + d.toLocaleDateString(loc, { month:'short', year:'numeric' }) + '</text>';
    });
    var imx = vals.indexOf(Math.max.apply(null, vals)), imn = vals.indexOf(Math.min.apply(null, vals));
    var dot = function(i, c){ return '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(vals[i]).toFixed(1) + '" r="4" fill="' + c + '"/>'; };
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="ins-chart-svg" role="img" style="touch-action:none;cursor:crosshair">' +
      '<defs><linearGradient id="insgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b72f0" stop-opacity=".35"/><stop offset="1" stop-color="#6b72f0" stop-opacity="0"/></linearGradient></defs>' +
      g + '<path d="' + area + '" fill="url(#insgrad)"/><path d="' + line + '" fill="none" stroke="#6b72f0" stroke-width="2.2" stroke-linejoin="round"/>' +
      dot(imx, 'var(--good)') + dot(imn, 'var(--bad)') + dot(vals.length - 1, '#6b72f0') +
      '<line id="ins-hv" y1="' + T + '" y2="' + (H - B) + '" stroke="var(--ink-soft)" stroke-width="1" stroke-dasharray="3 3" style="display:none"/>' +
      '<circle id="ins-hd" r="5.5" fill="var(--paper-raised)" stroke="#6b72f0" stroke-width="2.5" style="display:none"/></svg>' +
      '<div id="ins-tip" class="ins-chart-tip" style="display:none"></div>';
  }

  // Hover / touch: show date and price at the pointer position
  function insChartHover(body){
    var svg = body.querySelector('svg'), tip = body.querySelector('#ins-tip');
    if(!svg || !tip || !insGeo) return;
    var vl = svg.querySelector('#ins-hv'), hd = svg.querySelector('#ins-hd'), g = insGeo, n = g.vals.length;
    var loc = state.lang === 'nl' ? 'nl-NL' : 'en-GB', d0 = new Date(g.start + 'T12:00:00');
    function show(ev){
      var r = svg.getBoundingClientRect();
      var px = (ev.clientX - r.left) / r.width * g.W;
      var i = Math.round((px - g.L) / (g.W - g.L - g.R) * (n - 1));
      i = Math.max(0, Math.min(n - 1, i));
      var cx = g.L + (g.W - g.L - g.R) * i / (n - 1);
      var cy = g.T + (g.H - g.T - g.B) * (1 - (g.vals[i] - g.mn) / (g.mx - g.mn));
      vl.setAttribute('x1', cx); vl.setAttribute('x2', cx); vl.style.display = '';
      hd.setAttribute('cx', cx); hd.setAttribute('cy', cy); hd.style.display = '';
      var d = new Date(d0.getTime() + i * 7 * 86400000);
      tip.innerHTML = '<b>€' + Math.round(g.vals[i]).toLocaleString('en-US') + '</b><span>' + d.toLocaleDateString(loc, { day:'numeric', month:'short', year:'numeric' }) + '</span>';
      tip.style.display = '';
      var sx = cx / g.W * r.width, sy = cy / g.H * r.height, tw = tip.offsetWidth;
      var left = Math.max(0, Math.min(r.width - tw, sx - tw / 2));
      tip.style.left = left + 'px';
      tip.style.top = Math.max(0, sy - tip.offsetHeight - 12) + 'px';
    }
    function hide(){ vl.style.display = 'none'; hd.style.display = 'none'; tip.style.display = 'none'; }
    svg.addEventListener('pointermove', show);
    svg.addEventListener('pointerdown', show);
    svg.addEventListener('pointerleave', hide);
  }

  function openInsChart(tk){
    var s = INSIGHTS_DATA.stocks.filter(function(x){ return x.t === tk; })[0];
    if(!s) return;
    closeInsChart();
    var ov = document.createElement('div');
    ov.className = 'ins-chart-overlay';
    ov.innerHTML = '<div class="ins-chart-card"><button class="ins-chart-close" aria-label="close">×</button>' +
      '<div class="ins-chart-name"></div><div class="ins-chart-sub"></div><div class="ins-chart-body"></div><div class="ins-chart-legend"></div></div>';
    ov.addEventListener('click', function(e){ if(e.target === ov || (e.target.classList && e.target.classList.contains('ins-chart-close'))) closeInsChart(); });
    document.body.appendChild(ov);
    insChartEl = ov;
    ov.querySelector('.ins-chart-name').textContent = s.n;
    ov.querySelector('.ins-chart-sub').textContent = s.t + ' · ' + insSectorLabel(s.s) + ' · ' + t('insights.chart.title');
    var body = ov.querySelector('.ins-chart-body');
    body.innerHTML = '<p class="ins-chart-msg">…</p>';
    insLoadHistory().then(function(all){
      if(insChartEl !== ov) return;
      var hs = all[tk], fx = GUIDE_FX[s.ccy] || 1;
      if(!hs || !hs.v || hs.v.length < 5){ body.innerHTML = '<p class="ins-chart-msg">' + t('insights.chart.soon') + '</p>'; return; }
      var vals = hs.v.map(function(v){ return v / fx; });
      body.innerHTML = insChartSvg(vals, hs.s);
      insChartHover(body);
      var f = function(v){ return '€' + Math.round(v).toLocaleString('en-US'); };
      ov.querySelector('.ins-chart-legend').innerHTML =
        '<span><i style="background:var(--good)"></i>' + t('insights.chart.high') + ' ' + f(Math.max.apply(null, vals)) + '</span>' +
        '<span><i style="background:var(--bad)"></i>' + t('insights.chart.low') + ' ' + f(Math.min.apply(null, vals)) + '</span>' +
        '<span><i style="background:#6b72f0"></i>' + f(vals[vals.length - 1]) + '</span>';
    });
  }

  // ---- Play tab: biggest companies by revenue (S&P 100) ----
  var bigSector = '';
  var bigMarket = 'sp100';
  var BIG_MARKETS = [['sp100','S&P 100'],['sp500','S&P 500'],['eurostoxx50','Euro Stoxx 50']];
  function renderBiggest(){
    var pills = document.getElementById('big-sectors'), chart = document.getElementById('big-chart'), mslot = document.getElementById('big-market');
    if(!pills || !chart) return;
    var marketName = BIG_MARKETS.filter(function(m){ return m[0] === bigMarket; })[0][1];
    var note = document.getElementById('big-note');
    if(note) note.textContent = marketName + ' \u00B7 ' + t('big.noteTail');
    if(mslot){
      mslot.innerHTML = '';
      var msel = document.createElement('select');
      msel.className = 'ins-select';
      msel.setAttribute('aria-label', 'Market');
      BIG_MARKETS.forEach(function(m){ var o = document.createElement('option'); o.value = m[0]; o.textContent = m[1]; msel.appendChild(o); });
      msel.value = bigMarket;
      msel.addEventListener('change', function(){ bigMarket = msel.value; bigSector = ''; renderBiggest(); });
      mslot.appendChild(msel);
    }
    var eur = function(s){ var c = GUIDE_FX[s.fcy || s.ccy] || null; return (s.rev && c) ? s.rev / c : null; };
    var all = INSIGHTS_DATA.stocks.filter(function(s){ return (s.l || ['sp100']).indexOf(bigMarket) !== -1 && eur(s) !== null; });
    pills.innerHTML = ''; chart.innerHTML = '';
    var counts = {};
    all.forEach(function(s){ counts[s.s] = (counts[s.s] || 0) + 1; });
    var secs = Object.keys(counts).sort(function(a, b){ return insSectorLabel(a).localeCompare(insSectorLabel(b)); });
    if(secs.indexOf(bigSector) === -1) bigSector = '';
    var sel = document.createElement('select');
    sel.className = 'ins-select';
    sel.setAttribute('aria-label', 'Industry');
    var mk = function(val, label){
      var o = document.createElement('option');
      o.value = val; o.textContent = label;
      sel.appendChild(o);
    };
    mk('', t('insights.allSectors'));
    secs.forEach(function(sc){ mk(sc, insSectorLabel(sc) + ' (' + counts[sc] + ')'); });
    sel.value = bigSector;
    sel.addEventListener('change', function(){ bigSector = sel.value; renderBiggest(); });
    pills.appendChild(sel);
    if(!all.length){ chart.innerHTML = '<p class="ins-chart-msg">' + t('big.soon') + '</p>'; return; }
    var list = all.filter(function(s){ return !bigSector || s.s === bigSector; });
    list.sort(function(a, b){ return eur(b) - eur(a); });
    if(!bigSector) list = list.slice(0, 15);
    var top = eur(list[0]);
    list.forEach(function(s){
      var v = eur(s), row = document.createElement('div');
      row.className = 'big-row';
      row.innerHTML = '<div class="big-name"></div><div class="big-barwrap"><div class="big-bar" style="width:' + Math.max(2, v / top * 100).toFixed(1) + '%"></div></div><div class="big-val">€' + Math.round(v).toLocaleString('en-US') + t('big.unit') + '</div>';
      row.querySelector('.big-name').textContent = s.n;
      chart.appendChild(row);
    });
  }

  function equalizePlayBoxes(){ return; }
  function equalizePlayBoxesOld(){
    var ids = ['playdata-examples','playdata-scenario','playdata-biggest'], items = [], max = 0;
    var cust = document.getElementById('whatif-custom'), custHidden = cust ? cust.classList.contains('hidden') : true;
    if(cust) cust.classList.add('hidden');
    ids.forEach(function(id){
      var el = document.getElementById(id); if(!el) return;
      var box = el.querySelector('.play-box'); if(!box) return;
      var was = el.classList.contains('hidden'), prev = el.style.cssText;
      if(was){ el.style.cssText = 'display:block;visibility:hidden;height:0;overflow:hidden;'; el.classList.remove('hidden'); }
      box.style.minHeight = '0';
      max = Math.max(max, box.offsetHeight);
      items.push([el, box, was, prev]);
    });
    items.forEach(function(it){
      it[1].style.minHeight = max + 'px';
      if(it[2]){ it[0].classList.add('hidden'); it[0].style.cssText = it[3]; }
    });
    if(cust && !custHidden) cust.classList.remove('hidden');
  }
  window.addEventListener('resize', function(){ try{ equalizePlayBoxes(); }catch(e){} });
  var PLAY_INFO_KEY = { allworld:'allworld', spx:'spx', gold:'gold', nflx:'nflx', btc:'btc' };
  function assetMaxDrop(data){
    var pk = 0, dd = 0;
    data.forEach(function(d){ pk = Math.max(pk, d.value); if(pk > 0) dd = Math.max(dd, 1 - d.value / pk); });
    return Math.round(dd * 100);
  }
  function riskLevel(dd){
    if(dd < 25) return 'low';
    if(dd < 40) return 'med';
    if(dd < 65) return 'high';
    return 'vhigh';
  }
  var playInsightKey = null;
  function updatePlayInfo(){
    var sel = document.getElementById('whatif-asset'); if(!sel) return;
    var asset = WHATIF_ASSETS[sel.value]; if(!asset) return;
    var dd = (PLAY_DD[asset.key] !== undefined ? PLAY_DD[asset.key] : assetMaxDrop(asset.data)), lvKey = riskLevel(dd);
    var badge = document.getElementById('whatif-risk-badge');
    if(badge){
      badge.className = 'risk-badge risk-' + lvKey;
      badge.textContent = t('playdata.risk.' + lvKey);
      badge.setAttribute('data-dd', String(dd));
    }
    playInsightKey = PLAY_INFO_KEY[sel.value] || null;
    var hook = document.getElementById('whatif-learn');
    if(hook){
      var av = sel.value, sIdx = (av === 'allworld' || av === 'spx' || av === 'nasdaq100') ? 4 : ((av === 'gold' || av === 'silver' || av === 'btc' || av === 'eth' || av === 'sol') ? 3 : 2);
      hook.textContent = t('hook.why', { section:sectionTitle(sIdx) });
      hook.onclick = function(){ goLearnSection(sIdx); };
    }
    updateNudges();
  }
  (function(){
    var sel = document.getElementById('whatif-asset');
    if(sel) sel.addEventListener('change', updatePlayInfo);
    var ib = document.getElementById('whatif-info-btn');
    if(ib) ib.addEventListener('click', function(){
      var sel2 = document.getElementById('whatif-asset'), asset = sel2 ? WHATIF_ASSETS[sel2.value] : null;
      if(!asset) return;
      var badge = document.getElementById('whatif-risk-badge'), k = playInsightKey;
      var html = '<h3 style="margin:0 0 6px;">' + (function(n){ n = n.replace(/^(the|de|het)\s+/i, ''); return n.charAt(0).toUpperCase() + n.slice(1); })(whatifAssetLabel(asset)) + '</h3>' +
        '<p><span class="' + (badge ? badge.className : 'risk-badge') + '">' + (badge ? badge.textContent : '') + '</span> <small>' + t('playdata.riskNote', { dd:(badge ? badge.getAttribute('data-dd') : '') }) + '</small></p>';
      if(k){ html += '<p>' + t('playdata.' + k + 'Intro') + '</p><p>' + t('playdata.' + k + 'Insight') + '</p>'; }
      var cmpSel = document.getElementById('whatif-compare');
      if(cmpSel && cmpSel.value && cmpSel.value !== 'none' && cmpSel.value !== sel2.value) html += '<p><small>' + t('playdata.chartIndexedNote') + '</small></p>';
      var ex = document.getElementById('scenario-info-block');
      if(ex) html += '<hr style="border:0;border-top:1px solid var(--line);margin:12px 0;">' + ex.innerHTML;
      openPlayModal(html);
    });
    var chip = document.getElementById('whatif-meta');
    if(chip) chip.addEventListener('click', function(){
      var box = document.getElementById('whatif-custom'); if(!box) return;
      var open = box.classList.toggle('hidden') === false;
      chip.setAttribute('aria-expanded', open ? 'true' : 'false');
      chip.classList.toggle('open', open);
    });
  })();

  function switchPlaydataSubtab(subtab){
    var examplesEl = document.getElementById('playdata-examples');
    var scenarioEl = document.getElementById('playdata-scenario');
    if(!examplesEl || !scenarioEl) return;
    examplesEl.classList.toggle('hidden', subtab !== 'examples');
    scenarioEl.classList.toggle('hidden', subtab !== 'scenario');
    var bigEl = document.getElementById('playdata-biggest');
    if(bigEl){ bigEl.classList.toggle('hidden', subtab !== 'biggest'); if(subtab === 'biggest') renderBiggest(); }
    var bigBtn = document.getElementById('subtab-biggest');
    if(bigBtn) bigBtn.classList.toggle('active', subtab === 'biggest');
    ['subtab-examples','subtab-examples-bottom','subtab-examples-bottom2'].forEach(function(id){
      var btn = document.getElementById(id);
      if(btn) btn.classList.toggle('active', subtab === 'examples');
    });
    ['subtab-scenario','subtab-scenario-bottom','subtab-scenario-bottom2'].forEach(function(id){
      var btn = document.getElementById(id);
      if(btn) btn.classList.toggle('active', subtab === 'scenario');
    });
    try{ updatePlayInfo(); }catch(e){}
    window.scrollTo(0, 0);
  }

  ['subtab-examples','subtab-examples-bottom','subtab-examples-bottom2'].forEach(function(id){
    var btn = document.getElementById(id);
    if(btn) btn.addEventListener('click', function(){ switchPlaydataSubtab('examples'); });
  });
  ['subtab-scenario','subtab-scenario-bottom','subtab-scenario-bottom2'].forEach(function(id){
    var btn = document.getElementById(id);
    if(btn) btn.addEventListener('click', function(){ switchPlaydataSubtab('scenario'); });
  });

  var PLAY_ORDER = ['allworld','spx','gold','nflx','btc'];
  function showPlayCard(k){
    var i = PLAY_ORDER.indexOf(k); if(i === -1){ i = 0; k = PLAY_ORDER[0]; }
    [].forEach.call(document.querySelectorAll('.play-card'), function(c){ c.classList.toggle('hidden', c.id !== 'play-card-' + k); });
    var sel = document.getElementById('play-select'), pv = document.getElementById('play-prev'), nx = document.getElementById('play-next');
    if(sel) sel.value = k;
    if(pv) pv.disabled = i === 0;
    if(nx) nx.disabled = i === PLAY_ORDER.length - 1;
  }
  (function(){
    var sel = document.getElementById('play-select'), pv = document.getElementById('play-prev'), nx = document.getElementById('play-next');
    var cur = function(){ return sel ? sel.value : PLAY_ORDER[0]; };
    if(sel) sel.addEventListener('change', function(){ showPlayCard(sel.value); });
    if(pv) pv.addEventListener('click', function(){ showPlayCard(PLAY_ORDER[Math.max(0, PLAY_ORDER.indexOf(cur()) - 1)]); });
    if(nx) nx.addEventListener('click', function(){ showPlayCard(PLAY_ORDER[Math.min(PLAY_ORDER.length - 1, PLAY_ORDER.indexOf(cur()) + 1)]); });
    showPlayCard(PLAY_ORDER[0]);
  })();
  (function(){
    var sel = document.getElementById('whatif-asset'), pv = document.getElementById('whatif-prev'), nx = document.getElementById('whatif-next');
    if(!sel || !pv || !nx) return;
    function sync(){ pv.disabled = sel.selectedIndex <= 0; nx.disabled = sel.selectedIndex >= sel.options.length - 1; }
    function step(d){
      var n = sel.selectedIndex + d;
      if(n < 0 || n >= sel.options.length) return;
      sel.selectedIndex = n;
      sel.dispatchEvent(new Event('change'));
    }
    pv.addEventListener('click', function(){ step(-1); });
    nx.addEventListener('click', function(){ step(1); });
    sel.addEventListener('change', sync);
    sync();
  })();
  var customBtn = document.getElementById('whatif-custom-toggle');
  if(customBtn) customBtn.addEventListener('click', function(){
    var box = document.getElementById('whatif-custom');
    if(!box) return;
    var open = box.classList.toggle('hidden') === false;
    customBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  var bigTabBtn = document.getElementById('subtab-biggest');
  if(bigTabBtn) bigTabBtn.addEventListener('click', function(){ switchPlaydataSubtab('biggest'); });

  function renderSPXChart(){
    renderBiggest();
    var c;
    c = chartColor('spx'); renderChartInto('spx-chart', SPX_DATA, c.color, c.fill);
    c = chartColor('allworld'); renderChartInto('allworld-chart', ALLWORLD_DATA, c.color, c.fill);
    c = chartColor('gold'); renderChartInto('gold-chart', GOLD_DATA, c.color, c.fill);
    c = chartColor('btc'); renderChartInto('btc-chart', BITCOIN_DATA, c.color, c.fill);
    c = chartColor('nflx'); renderChartInto('netflix-chart', NFLX_DATA, c.color, c.fill);
    populateMonthYearSelects();
    updateWhatIf();
  }

  var WHATIF_ASSETS = {
    allworld: { key:'allworld', data: ALLWORLD_DATA, label:'the All World ETF' },
    spx: { key:'spx', data: SPX_DATA, label:'the S&P 500' },
    nasdaq100: { key:'nasdaq100', data: NASDAQ100_DATA, label:'the Nasdaq-100' },
    gold: { key:'gold', data: GOLD_DATA, label:'gold' },
    silver: { key:'silver', data: SILVER_DATA, label:'silver' },
    btc: { key:'btc', data: BITCOIN_DATA, label:'Bitcoin' },
    eth: { key:'eth', data: ETH_DATA, label:'Ethereum' },
    sol: { key:'sol', data: SOL_DATA, label:'Solana' },
    nflx: { key:'nflx', data: NFLX_DATA, label:'Netflix' },
    aapl: { key:'aapl', data: AAPL_DATA, label:'Apple' },
    msft: { key:'msft', data: MSFT_DATA, label:'Microsoft' },
    nvda: { key:'nvda', data: NVDA_DATA, label:'Nvidia' },
    tsla: { key:'tsla', data: TSLA_DATA, label:'Tesla' },
    asml: { key:'asml', data: ASML_DATA, label:'ASML' },
    googl: { key:'googl', data: GOOGL_DATA, label:'Alphabet (Google)' },
    amzn: { key:'amzn', data: AMZN_DATA, label:'Amazon' },
    meta: { key:'meta', data: META_DATA, label:'Meta' },
    nke: { key:'nke', data: NKE_DATA, label:'Nike' }
  };

  function whatifAssetLabel(asset){
    if(state.lang === 'nl' && WHATIF_ASSET_LABELS_NL[asset.key]) return WHATIF_ASSET_LABELS_NL[asset.key];
    return asset.label;
  }

  function formatEuro(value){
    var rounded = Math.round(value);
    try{
      return rounded.toLocaleString(state.lang === 'nl' ? 'nl-NL' : 'en-US');
    }catch(e){
      return String(rounded);
    }
  }

  function computeReturn(assetData, buyIdx, sellIdx, strategy, amount){
    var slice = assetData.slice(buyIdx, sellIdx + 1);
    var totalInvested, finalValue;
    if(strategy === 'lump'){
      var shares = amount / slice[0].value;
      finalValue = shares * slice[slice.length-1].value;
      totalInvested = amount;
    } else {
      var totalShares = 0;
      slice.forEach(function(d){ totalShares += amount / d.value; });
      totalInvested = amount * slice.length;
      finalValue = totalShares * slice[slice.length-1].value;
    }
    var pct = ((finalValue/totalInvested) - 1) * 100;
    return { finalValue: finalValue, totalInvested: totalInvested, pct: pct, slice: slice };
  }

  function updateWhatIf(){
    var assetEl = document.getElementById('whatif-asset');
    var compareEl = document.getElementById('whatif-compare');
    var strategyEl = document.getElementById('whatif-strategy');
    var amountEl = document.getElementById('whatif-amount');
    var chartEl = document.getElementById('whatif-chart');
    var chartNoteEl = document.getElementById('whatif-chart-note');
    var resultEl = document.getElementById('whatif-result');
    var buyM = document.getElementById('trade-buy-month-select');
    var buyY = document.getElementById('trade-buy-year-select');
    var sellM = document.getElementById('trade-sell-month-select');
    var sellY = document.getElementById('trade-sell-year-select');
    if(!assetEl || !strategyEl || !chartEl || !resultEl || !buyM || !buyY || !sellM || !sellY || !amountEl) return;
    if(!buyM.value || !buyY.value || !sellM.value || !sellY.value) return;

    var asset = WHATIF_ASSETS[assetEl.value] || WHATIF_ASSETS.allworld;
    var assetC = chartColor(asset.key);
    var strategy = strategyEl.value;
    var assetLabel = whatifAssetLabel(asset);
    var amount = parseFloat(amountEl.value);
    if(!amount || amount <= 0) amount = 1000;

    var buyIdx = monthYearToIndex(parseInt(buyM.value,10), parseInt(buyY.value,10));
    var sellIdx = monthYearToIndex(parseInt(sellM.value,10), parseInt(sellY.value,10));

    if(sellIdx < buyIdx){
      resultEl.className = 'trade-result-highlight neg';
      resultEl.innerHTML = '<div class="trade-result-desc">' + t('playdata.tradeInvalidRange') + '</div>';
      if(diversifiedEl) diversifiedEl.innerHTML = '';
      if(chartNoteEl) chartNoteEl.classList.add('hidden');
      return;
    }

    var buyLabel = asset.data[buyIdx].label;
    var sellLabel = asset.data[sellIdx].label;

    var primary = computeReturn(asset.data, buyIdx, sellIdx, strategy, amount);
    currentWhatifSlice = primary.slice;

    var compareKey = compareEl ? compareEl.value : 'none';
    var compareAsset = (compareKey && compareKey !== 'none' && compareKey !== assetEl.value) ? (WHATIF_ASSETS[compareKey] || null) : null;
    var compareResult = compareAsset ? computeReturn(compareAsset.data, buyIdx, sellIdx, strategy, amount) : null;

    var shortName = function(a){ var n = whatifAssetLabel(a).replace(/^(the|de|het)\s+/i, ''); return n.charAt(0).toUpperCase() + n.slice(1); };
    var titleEl = document.getElementById('whatif-chart-title');
    if(titleEl){
      titleEl.textContent = shortName(asset) + (compareAsset ? ' vs ' + shortName(compareAsset) : '');
      var metaEl = document.getElementById('whatif-meta');
      if(metaEl) metaEl.textContent = buyLabel + ' \u2013 ' + sellLabel + ' \u00b7 ' + (strategy === 'lump' ? t('playdata.strategyLump') : t('playdata.strategyDca')) + ' \u00b7 \u20AC' + formatEuro(amount);
    }
    var legendEl = document.getElementById('whatif-chart-legend');
    var eur = function(v){ return '\u20AC' + formatEuro(v); };
    var pctTxt = function(p){ return (p >= 0 ? '+' : '\u2212') + Math.abs(p).toFixed(1) + '%'; };
    // value of the user's money over time (lump sum or monthly), in euros
    var valueSeries = function(slice){
      var shares = 0, out = [];
      slice.forEach(function(d, i){
        var invested;
        if(strategy === 'lump'){ if(i === 0) shares = amount / d.value; invested = amount; }
        else { shares += amount / d.value; invested = amount * (i + 1); }
        out.push({ label: d.label, value: shares * d.value, invested: invested });
      });
      return out;
    };
    var seriesA = valueSeries(primary.slice);
    var rowTxt = function(r){ return '<b>' + eur(r.value) + '</b> ' + pctTxt((r.value / r.invested - 1) * 100); };
    var dateTxt = function(r){ return '<span class="tip-date">' + r.label + (strategy === 'lump' ? '' : ' \u00b7 ' + eur(r.invested) + ' ' + t('playdata.tipInvested')) + '</span>'; };
    if(compareAsset && compareResult){
      var compareC = chartColor(compareAsset.key);
      var seriesB = valueSeries(compareResult.slice);
      chartEl.innerHTML = buildComparisonChartSVG(seriesA, assetC.color, seriesB, compareC.color, undefined, '\u20AC');
      var dotHtml = function(c){ return '<i class="tip-dot" style="background:' + c + '"></i>'; };
      attachChartInteraction('whatif-chart', function(){ return seriesA; }, assetC.color, {
        series: [{ data: seriesA, color: assetC.color }, { data: seriesB, color: compareC.color }],
        tip: function(i){ return dateTxt(seriesA[i]) +
          '<span class="tip-row">' + dotHtml(assetC.color) + shortName(asset) + ' ' + rowTxt(seriesA[i]) + '</span>' +
          '<span class="tip-row">' + dotHtml(compareC.color) + shortName(compareAsset) + ' ' + rowTxt(seriesB[i]) + '</span>'; }
      });
      if(chartNoteEl) chartNoteEl.classList.add('hidden');
      if(legendEl) legendEl.classList.add('hidden');
    } else {
      chartEl.innerHTML = buildChartSVG(seriesA, assetC.color, assetC.fill, undefined, '\u20AC');
      attachChartInteraction('whatif-chart', function(){ return seriesA; }, assetC.color, {
        series: [{ data: seriesA, color: assetC.color }],
        tip: function(i){ return dateTxt(seriesA[i]) + '<span class="tip-row">' + rowTxt(seriesA[i]) + '</span>'; }
      });
      if(chartNoteEl) chartNoteEl.classList.add('hidden');
      if(legendEl) legendEl.classList.add('hidden');
    }

    var templateKey = strategy === 'lump' ? 'playdata.resultLumpAmount' : 'playdata.resultDcaAmount';
    var resultText = t(templateKey, {
      amount: formatEuro(amount),
      asset: assetLabel, buyMonth: buyLabel, sellMonth: sellLabel,
      finalValue: formatEuro(primary.finalValue),
      dir: primary.pct >= 0 ? t('playdata.up') : t('playdata.down'),
      pct: Math.abs(primary.pct).toFixed(1)
    });

    var pctClass = primary.pct >= 0 ? '' : ' neg';
    var pctSign = primary.pct >= 0 ? '+' : '-';
    var html;

    var vs = function(r){ return '<div class="trade-result-sub">\u20AC' + formatEuro(r.totalInvested) + ' \u2192 \u20AC' + formatEuro(r.finalValue) + '</div>'; };
    if(compareResult){
      var comparePctSign = compareResult.pct >= 0 ? '+' : '-';
      html =
        '<div class="trade-result-split">' +
          '<div class="trade-result-col">' +
            '<div class="trade-result-col-label"><i class="whatif-legend-dot" style="background:' + assetC.color + '"></i>' + shortName(asset) + '</div>' +
            '<div class="trade-result-pct' + (primary.pct < 0 ? ' neg' : '') + '">' + pctSign + Math.abs(primary.pct).toFixed(1) + '%</div>' + vs(primary) +
          '</div>' +
          '<div class="trade-result-col">' +
            '<div class="trade-result-col-label"><i class="whatif-legend-dot" style="background:' + chartColor(compareAsset.key).color + '"></i>' + shortName(compareAsset) + '</div>' +
            '<div class="trade-result-pct' + (compareResult.pct < 0 ? ' neg' : '') + '">' + comparePctSign + Math.abs(compareResult.pct).toFixed(1) + '%</div>' + vs(compareResult) +
          '</div>' +
        '</div>';
    } else {
      html = '<div class="trade-result-pct">' + pctSign + Math.abs(primary.pct).toFixed(1) + '%</div>' + vs(primary);
    }

    resultEl.className = 'trade-result-highlight' + pctClass;
    resultEl.innerHTML = html;
  }

  var whatifStrategySelect = document.getElementById('whatif-strategy');
  if(whatifStrategySelect){
    whatifStrategySelect.addEventListener('change', function(){
      var labelEl = document.getElementById('whatif-amount-label');
      if(labelEl) labelEl.textContent = t(whatifStrategySelect.value === 'dca' ? 'playdata.amountDcaLabel' : 'playdata.amountLumpLabel');
    });
  }

  ['whatif-asset','whatif-compare','whatif-strategy','whatif-amount','trade-buy-month-select','trade-buy-year-select','trade-sell-month-select','trade-sell-year-select'].forEach(function(id){
    var el = document.getElementById(id);
    if(el){ el.addEventListener('change', updateWhatIf); el.addEventListener('change', function(){ playTweak(id); }); }
  });
  function playTweak(id){
    if(state.badges && state.badges['play-tweak']) return;
    var kind = id === 'whatif-strategy' ? 'strategy' : (/^trade-/.test(id) ? 'date' : null);
    if(!kind) return;
    if(!state.playTweaks) state.playTweaks = {};
    state.playTweaks[kind] = true; saveState();
    if(state.playTweaks.strategy && state.playTweaks.date){ awardBadge('play-tweak', 500); }
  }


  var NAME_VOTE_OPTIONS = ['FinBattle','FinRival','FinDuel','FinChallenge','FinRace','InvestBattle','StockRace','MoneyChamp','AlphaPlay'];
  var nameVoteSelected = {};

  function renderNameVoteOptions(){
    nameVoteSelected = {};
    var list = document.getElementById('name-vote-list');
    if(!list) return;
    list.innerHTML = '';
    NAME_VOTE_OPTIONS.forEach(function(name){
      var card = document.createElement('div');
      card.className = 'topic-card';
      card.innerHTML =
        '<span class="topic-tick"></span>'+
        '<span>'+name+'</span>';
      card.addEventListener('click', function(){
        nameVoteSelected[name] = !nameVoteSelected[name];
        card.classList.toggle('selected', nameVoteSelected[name]);
        card.querySelector('.topic-tick').innerHTML = nameVoteSelected[name] ? checkSVG() : '';
      });
      list.appendChild(card);
    });
  }

  function renderFeedbackTopics(){
    feedbackTopicsSelected = {};
    els.topicsList.innerHTML = '';
    GOALS.forEach(function(goal){
      var card = document.createElement('div');
      card.className = 'topic-card';
      card.innerHTML =
        '<span class="topic-tick"></span>'+
        '<span>'+goalLabel(goal)+'</span>';
      card.addEventListener('click', function(){
        feedbackTopicsSelected[goal.id] = !feedbackTopicsSelected[goal.id];
        card.classList.toggle('selected', feedbackTopicsSelected[goal.id]);
        card.querySelector('.topic-tick').innerHTML = feedbackTopicsSelected[goal.id] ? checkSVG() : '';
      });
      els.topicsList.appendChild(card);
    });
  }

  var feedbackTopicsSelected = {};
  var selectedStars = 0;

  function renderStars(){
    els.feedbackStarRow.innerHTML = '';
    for(var i=1; i<=5; i++){
      (function(n){
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'star-btn' + (n <= selectedStars ? ' filled' : '');
        btn.innerHTML = starSVG(n <= selectedStars);
        btn.addEventListener('click', function(){
          selectedStars = n;
          renderStars();
        });
        els.feedbackStarRow.appendChild(btn);
      })(i);
    }
  }

  function resetGeneralFeedbackForm(){
    feedbackOpenedAt = Date.now();
    var hpEl = document.getElementById('fb-website'); if(hpEl) hpEl.value = '';
    els.generalFeedbackInput.value = '';
    els.generalFeedbackThanks.classList.add('hidden');
    selectedStars = 0;
    renderStars();
    renderFeedbackTopics();
    renderNameVoteOptions();
    var customNameEl = document.getElementById('name-vote-custom');
    if(customNameEl) customNameEl.value = '';
    els.feedbackSummaryCard.classList.add('hidden');
    var summaryToggleBtn = document.getElementById('feedback-summary-toggle');
    if(summaryToggleBtn) summaryToggleBtn.textContent = t('feedback.showResults');
    loadFeedbackSummary();
  }

  function saveFeedback(entry){
    if(!state.feedback) state.feedback = [];
    state.feedback.push(entry);
    saveState();
    if(!feedbackLooksHuman()) return;
    feedbackLastSent = Date.now();
    submitFeedbackRemote(entry);
  }

  var feedbackOpenedAt = Date.now(), feedbackLastSent = 0;
  function feedbackLooksHuman(){
    var hp = document.getElementById('fb-website');
    if(hp && hp.value) return false;                 // honeypot filled in: a bot
    if(Date.now() - feedbackOpenedAt < 2500) return false; // sent faster than a person can
    if(Date.now() - feedbackLastSent < 15000) return false; // max one message per 15 s
    return true;
  }
  function clipFeedback(entry){
    var o = {}, cut = function(v, n){ return (typeof v === 'string') ? v.slice(0, n) : v; };
    o.type = cut(entry.type, 20); o.date = cut(entry.date, 12);
    o.text = cut(entry.text, 1000); o.customName = cut(entry.customName, 40);
    o.stars = (typeof entry.stars === 'number' && entry.stars >= 1 && entry.stars <= 5) ? entry.stars : null;
    o.unit = (typeof entry.unit === 'number') ? entry.unit : undefined;
    o.topics = (entry.topics || []).slice(0, 12).map(function(x){ return cut(String(x), 40); });
    o.nameVotes = (entry.nameVotes || []).slice(0, 8).map(function(x){ return cut(String(x), 40); });
    return o;
  }
  function submitFeedbackRemote(entry){
    if(!FEEDBACK_ENDPOINT_URL) return;
    entry = clipFeedback(entry);
    try{
      fetch(FEEDBACK_ENDPOINT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(entry)
      }).catch(function(){});
    }catch(e){}
  }

  var summaryCallbackCounter = 0;

  var DUMMY_FEEDBACK_SUMMARY = {
    topics: [
      { id:'what-is-stock', label:'Finance: what a stock actually is', value:15 },
      { id:'market-moves', label:'Markets: why prices move the way they do', value:22 },
      { id:'analyze-stocks', label:'Numbers: how to analyze a stock before buying', value:41 },
      { id:'investment-types', label:'Investments: which investment types exist', value:28 },
      { id:'build-portfolio', label:'Portfolio: how to diversify your investment', value:34 },
      { id:'getting-started', label:'Platforms: which platform to use and how', value:46 },
      { id:'playdata', label:'Play: how would my money have grown if I had invested it', value:52 }
    ],
    avgStars: 4.2,
    totalRatings: 37,
    isDummy: true
  };

  function loadFeedbackSummary(){
    return; // summary card is hidden: no request to the feedback endpoint needed
    if(!FEEDBACK_ENDPOINT_URL){
      renderFeedbackSummary(DUMMY_FEEDBACK_SUMMARY);
      return;
    }
    renderFeedbackSummary(DUMMY_FEEDBACK_SUMMARY);
    summaryCallbackCounter++;
    var cbName = 'stockguruFeedbackSummary_' + summaryCallbackCounter;
    var script = document.createElement('script');
    var cleaned = false;
    function cleanup(){
      if(cleaned) return;
      cleaned = true;
      delete window[cbName];
      if(script.parentNode) script.parentNode.removeChild(script);
    }
    window[cbName] = function(data){
      if(data && data.topics && data.topics.length){
        data.topics.forEach(function(t){ t.value = t.count; });
        renderFeedbackSummary(data);
      } else {
        renderFeedbackSummary(DUMMY_FEEDBACK_SUMMARY);
      }
      cleanup();
    };
    script.onerror = function(){ renderFeedbackSummary(DUMMY_FEEDBACK_SUMMARY); cleanup(); };
    script.src = FEEDBACK_ENDPOINT_URL + '?action=summary&callback=' + cbName;
    document.head.appendChild(script);
    setTimeout(function(){
      if(!cleaned){ renderFeedbackSummary(DUMMY_FEEDBACK_SUMMARY); cleanup(); }
    }, 6000);
  }

  function orderTopicsBySection(topics){
    var order = GOALS.map(function(g){ return g.id; });
    return topics.slice().sort(function(a, b){
      var ia = order.indexOf(a.id);
      var ib = order.indexOf(b.id);
      if(ia === -1) ia = order.length;
      if(ib === -1) ib = order.length;
      return ia - ib;
    });
  }

  function renderFeedbackSummary(data){
    if(!data || !data.topics || !data.topics.length){
      renderFeedbackSummary(DUMMY_FEEDBACK_SUMMARY);
      return;
    }
    var isDummy = !!data.isDummy;
    var orderedTopics = orderTopicsBySection(data.topics);
    var totalVal = orderedTopics.reduce(function(sum, t){ return sum + t.value; }, 0);
    var maxVal = Math.max.apply(null, orderedTopics.map(function(t){ return t.value; }));

    var pctMap = {};
    if(totalVal){
      var raw = orderedTopics.map(function(t){
        var exact = (t.value/totalVal)*100;
        return { id:t.id, floor:Math.floor(exact), remainder: exact - Math.floor(exact) };
      });
      var flooredSum = raw.reduce(function(s,r){ return s + r.floor; }, 0);
      var deficit = 100 - flooredSum;
      raw.sort(function(a,b){ return b.remainder - a.remainder; });
      for(var i=0; i<raw.length; i++){
        pctMap[raw[i].id] = raw[i].floor + (i < deficit ? 1 : 0);
      }
    }

    els.feedbackSummaryBars.innerHTML = orderedTopics.map(function(t){
      var widthPct = maxVal ? Math.round((t.value/maxVal)*100) : 0;
      var countLabel = (pctMap[t.id] || 0) + '%';
      var goal = GOALS.filter(function(g){ return g.id === t.id; })[0];
      var label = goal ? goalLabel(goal) : t.label;
      return (
        '<div class="summary-bar-row">' +
        '<div class="summary-bar-label">'+label+'</div>' +
        '<div class="summary-bar-track"><div class="summary-bar-fill" style="width:'+widthPct+'%"></div></div>' +
        '<div class="summary-bar-count">'+countLabel+'</div>' +
        '</div>'
      );
    }).join('');

    if(data.avgStars && data.totalRatings){
      els.feedbackSummaryStars.innerHTML = t('feedback.avgRating', {
        avg: data.avgStars.toFixed(1),
        n: data.totalRatings,
        plural: data.totalRatings===1 ? '' : (state.lang==='nl' ? 'en' : 's')
      });
      els.feedbackSummaryStars.classList.remove('hidden');
    } else {
      els.feedbackSummaryStars.classList.add('hidden');
    }

    els.feedbackSummaryDummyNote.classList.toggle('hidden', !isDummy);
  }

  var SCREENS = ['welcomeScreen','experienceScreen','goalsScreen','home','quiz','summary','learnScreen','guideScreen','progressScreen','playdataScreen','feedbackScreen','insightsScreen'];

  function typewriterReveal(el, html, speed, onComplete){
    if(!el) return;
    var myRun = (el._twRun || 0) + 1;
    el._twRun = myRun;
    var built = '';
    el.innerHTML = '';
    var i = 0;
    var len = html.length;
    function step(){
      if(el._twRun !== myRun) return;
      if(i >= len){ if(onComplete) onComplete(); return; }
      if(html.charAt(i) === '<'){
        var end = html.indexOf('>', i);
        if(end === -1){ built += html.slice(i); el.innerHTML = built; i = len; if(onComplete) onComplete(); return; }
        built += html.slice(i, end + 1);
        i = end + 1;
        step();
        return;
      }
      built += html.charAt(i);
      el.innerHTML = built;
      i++;
      setTimeout(step, speed);
    }
    step();
  }

  function renderWelcomeScreen(){
    els.welcomeIntroBtn.classList.toggle('hidden', !state.onboarded);
    els.welcomeIntroBtn.textContent = t('welcome.introduction');
    els.welcomeIntroBtn.onclick = function(){ navigateTo('experience'); };
    var pfb = document.getElementById('progress-feedback-btn');
    if(pfb){ pfb.onclick = function(){ navigateTo('feedback'); }; }
    var wfb = document.getElementById('welcome-feedback-btn');
    if(wfb){ wfb.textContent = t('welcome.feedback'); wfb.onclick = function(){ navigateTo('feedback'); }; }
    if(state.onboarded){
      els.welcomeContinueBtn.textContent = t('welcome.proceed');
      els.welcomeContinueBtn.onclick = function(){ navigateTo('goals'); };
    } else {
      els.welcomeContinueBtn.textContent = t('welcome.getStarted');
      els.welcomeContinueBtn.onclick = function(){ navigateTo('experience'); };
    }
    var taglineEl1 = document.getElementById('welcome-tagline-el1');
    var taglineEl2 = document.getElementById('welcome-tagline-el2');
    var taglineEl3 = document.getElementById('welcome-tagline-el3');
    [taglineEl1, taglineEl2, taglineEl3].forEach(function(e){ if(e) e._twRun = (e._twRun || 0) + 1; });
    if(taglineEl2) taglineEl2.innerHTML = '';
    if(taglineEl3) taglineEl3.innerHTML = '';
    if(taglineEl1){
      typewriterReveal(taglineEl1, t('welcome.taglineLine1'), 28, function(){
        if(taglineEl2) typewriterReveal(taglineEl2, t('welcome.taglineLine2'), 28, function(){
          if(taglineEl3) typewriterReveal(taglineEl3, t('welcome.taglineSub'), 28);
        });
      });
    }
  }

  function renderExperienceScreen(){
    chosenExperience = state.priorExperience;
    Array.prototype.forEach.call(document.querySelectorAll('.experience-btn'), function(b){
      b.classList.toggle('selected', b.dataset.value === chosenExperience);
    });
    updateExperienceGate();
  }

  function introVideoOk(){ return !!(state.introVideoStarted || state.onboarded); }
  function updateExperienceGate(){
    var ok = introVideoOk();
    els.experienceContinueBtn.disabled = false;
    els.experienceContinueBtn.classList.toggle('is-gated', !ok);
    els.experienceContinueBtn.setAttribute('aria-disabled', ok ? 'false' : 'true');
    els.experienceContinueBtn.textContent = ok ? t('experience.continue') : t('experience.watchFirst');
  }

  // Add YouTube links here (full URL or video id). Index 0 = overview, 1-6 = quiz sections in order.
  var LEARN_VIDEOS = [
    'https://youtu.be/pOGTR_fhC7Y',
    'https://youtu.be/govrdadL25g',
    'https://youtu.be/bdlJgPxad4w',
    'https://youtu.be/LDGFJm91c-c',
    'https://youtu.be/pbTE3YuVsyI',
    'https://youtu.be/5fMwMEyTRj0',
    'https://youtu.be/vUBwDCSW2wc'
  ];

  function renderWelcomeVideo(){
    var slot = document.getElementById('welcome-video-slot'); if(!slot) return;
    slot.outerHTML = ytFacade('pOGTR_fhC7Y', 'How StockFound works');
  }
  function ytFacade(vid, title){
    return '<div class="yt-facade" data-vid="' + String(vid).replace(/[^A-Za-z0-9_-]/g,'') + '" data-title="' + (title || '') + '">' +
      '<button type="button" class="yt-play" aria-label="' + t('video.play') + '"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg><span>' + t('video.play') + '</span></button>' +
      '<small>' + t('video.note') + '</small></div>';
  }
  document.addEventListener('click', function(e){
    var b = e.target.closest ? e.target.closest('.yt-play') : null; if(!b) return;
    var f = b.closest('.yt-facade'); if(!f) return;
    var vid = f.getAttribute('data-vid'); if(!vid) return;
    var ifr = document.createElement('iframe');
    ifr.src = 'https://www.youtube-nocookie.com/embed/' + vid + '?autoplay=1&rel=0';
    ifr.title = f.getAttribute('data-title') || 'Video';
    ifr.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    ifr.setAttribute('allowfullscreen',''); ifr.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
    var inIntro = !!(f.closest && f.closest('#experience-screen'));
    track(inIntro ? 'intro-video-start' : 'learn-video-start');
    f.parentNode.replaceChild(ifr, f);
    if(inIntro && state && !state.introVideoStarted){ state.introVideoStarted = true; saveState(); updateExperienceGate(); }
  });
  var GOATCOUNTER_CODE = 'stockfound';  // e.g. 'stockfound' for https://stockfound.goatcounter.com
  function track(name){
    try{ if(GOATCOUNTER_CODE && window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path:'event/' + name, title:name, event:true }); }catch(e){}
  }
  if(GOATCOUNTER_CODE){
    var gcs = document.createElement('script');
    gcs.async = true; gcs.src = 'https://gc.zgo.at/count.js';
    gcs.setAttribute('data-goatcounter', 'https://' + GOATCOUNTER_CODE + '.goatcounter.com/count');
    document.head.appendChild(gcs);
  }
  (function(){
    var pl = document.getElementById('privacy-link');
    if(pl) pl.addEventListener('click', function(){
      openPlayModal('<h3 style="margin:0 0 6px;">' + t('privacy.title') + '</h3><p>' + t('privacy.text') + (GOATCOUNTER_CODE ? ' ' + t('privacy.stats') : '') + '</p>');
    });
  })();
  (function(){
    var btns = document.querySelectorAll('.install-btn'); if(!btns.length) return;
    var dp = null;
    var ua = navigator.userAgent || '';
    var ios = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    function setHidden(v){ Array.prototype.forEach.call(btns, function(b){ b.classList.toggle('hidden', v); }); }
    setHidden(false);
    window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); dp = e; });
    window.addEventListener('appinstalled', function(){ dp = null; try{ track('app-installed'); }catch(_){} });
    Array.prototype.forEach.call(btns, function(btn){
      btn.addEventListener('click', function(){
        try{ track('install-click'); }catch(_){}
        if(standalone){ openPlayModal('<h3 style="margin:0 0 6px;">' + t('install.doneTitle') + '</h3><p>' + t('install.doneText') + '</p>'); return; }
        if(dp){ var p = dp; p.prompt(); if(p.userChoice) p.userChoice.then(function(){ dp = null; }); return; }
        var android = /android/i.test(ua);
        var txt = ios ? t('install.iosText') : (android ? t('install.andText') : t('install.deskText'));
        openPlayModal('<h3 style="margin:0 0 6px;">' + t('install.iosTitle') + '</h3><div class="phone-mock" aria-hidden="true"><svg viewBox="0 0 160 210" width="124" height="162"><rect x="6" y="4" width="148" height="202" rx="22" fill="#0B0D17" stroke="#3a3f55" stroke-width="4"/><rect x="58" y="12" width="44" height="7" rx="3.5" fill="#1b1f33"/><g fill="#1b1f33"><rect x="22" y="40" width="26" height="26" rx="7"/><rect x="67" y="40" width="26" height="26" rx="7"/><rect x="112" y="40" width="26" height="26" rx="7"/><rect x="22" y="84" width="26" height="26" rx="7"/><rect x="112" y="84" width="26" height="26" rx="7"/><rect x="22" y="128" width="26" height="26" rx="7"/><rect x="67" y="128" width="26" height="26" rx="7"/></g><defs><linearGradient id="phg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b2250"/><stop offset="1" stop-color="#4c2f8f"/></linearGradient></defs><rect x="67" y="84" width="26" height="26" rx="7" fill="url(#phg)" stroke="#C4B5FD" stroke-width="1.5"/><rect x="73" y="98" width="4" height="7" rx="1" fill="#34C28F"/><rect x="78" y="94" width="4" height="11" rx="1" fill="#34C28F"/><rect x="83" y="89" width="4" height="16" rx="1" fill="#A78BFA"/><text x="80" y="124" text-anchor="middle" font-size="7" fill="#C4B5FD" font-family="IBM Plex Sans,sans-serif">StockFound</text><rect x="22" y="176" width="116" height="20" rx="10" fill="#1b1f33"/></svg></div><p>' + txt + '</p><p>' + t('install.hint') + '</p>');
      });
    });
  })();
  renderWelcomeVideo();
  function stopVideos(root){
    Array.prototype.forEach.call((root || document).querySelectorAll('iframe[src*="youtube-nocookie.com/embed/"]'), function(f){
      var m = /embed\/([A-Za-z0-9_-]+)/.exec(f.src); if(!m) return;
      var d = document.createElement('div'); d.innerHTML = ytFacade(m[1], f.title === 'Video' ? '' : f.title);
      f.parentNode.replaceChild(d.firstChild, f);
    });
  }
  function youtubeId(v){
    if(!v) return '';
    var m = String(v).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
    if(m) return m[1];
    return /^[A-Za-z0-9_-]{11}$/.test(v) ? v : '';
  }

  var learnForceOpen = -1;
  var learnToggled = {};

  function learnCurrentIndex(){
    for(var i = 0; i < SECTIONS.length; i++){
      if(!getProgress(i).beginnerDone) return i;
    }
    return -1;
  }

  var LEARN_LINKS = { 1:['play','examples','learn.link.examples'], 2:['guidebig','','learn.link.biggest'], 4:['play','scenario','learn.link.simulate'], 5:['guide','','learn.link.guide'] };
  var BIG_TICKERS = ['AAPL','MSFT','GOOGL','AMZN','NVDA','META','TSLA','BRK.B','JPM','V','MA','JNJ','PG','KO','PEP','WMT','COST','HD','DIS','NFLX','NKE','MCD','SBUX','XOM','CVX','PFE','MRK','ABBV','UNH','LLY','ORCL','ADBE','CRM','INTC','AMD','CSCO','IBM','BAC','WFC','GS','T','VZ','BA','CAT','GE','MMM','HON','UPS','AMGN','TMO','ABT','LOW','TXN','QCOM','AVGO','PYPL','UBER','ABNB'];
  // Real-data quiz question (Intermediate/Advanced, only once the Guide is open)
  function buildDataQuestion(){
    var st = (INSIGHTS_DATA && INSIGHTS_DATA.stocks) || [];
    var c = st.filter(function(s){ return BIG_TICKERS.indexOf(s.t) !== -1 && s.p > 0 && s.m3 > 0; });
    if(c.length < 4) return null;
    var kind = Math.random() < 0.6 ? 'drop' : 'pe';
    for(var tries = 0; tries < 60; tries++){
      var x = c[Math.floor(Math.random() * c.length)], y = c[Math.floor(Math.random() * c.length)];
      if(x === y) continue;
      var vx, vy, gap;
      if(kind === 'drop'){ vx = Math.abs((x.p / x.m3 - 1) * 100); vy = Math.abs((y.p / y.m3 - 1) * 100); gap = 8; }
      else { if(!(x.pe > 0 && y.pe > 0)) continue; vx = x.pe; vy = y.pe; gap = 5; }
      if(Math.abs(vx - vy) < gap) continue;
      var hi = vx > vy ? x : y, lo = vx > vy ? y : x, order = Math.random() < 0.5;
      var opts = order ? [hi.n, lo.n] : [lo.n, hi.n];
      var f = function(v){ return String(Math.round(v)); };
      var vh = Math.max(vx, vy), vl = Math.min(vx, vy);
      return {
        q: t(kind === 'drop' ? 'quizdata.dropQ' : 'quizdata.peQ'),
        options: opts, correct: order ? 0 : 1,
        explain: t(kind === 'drop' ? 'quizdata.dropExp' : 'quizdata.peExp', { a:hi.n, pa:f(vh), b:lo.n, pb:f(vl) }),
        data: [hi.t, lo.t]
      };
    }
    return null;
  }
  function renderQuizCharts(tks){
    var body = document.querySelector('#quiz-screen .quiz-body');
    if(!body) return;
    var old = body.querySelector('.q-charts'); if(old) old.parentNode.removeChild(old);
    var box = document.createElement('div'); box.className = 'q-charts';
    body.appendChild(box);
    var hint = document.createElement('p'); hint.className = 'q-charts-hint'; hint.textContent = t('quizdata.tapChart'); box.appendChild(hint);
    var slots = {};
    tks.forEach(function(tk){
      var s = INSIGHTS_DATA.stocks.filter(function(x){ return x.t === tk; })[0]; if(!s) return;
      var card = document.createElement('div'); card.className = 'q-chart';
      card.innerHTML = '<div class="q-chart-head"><b></b><span></span></div><div class="q-chart-body"></div>';
      card.querySelector('b').textContent = s.n;
      var dr = (s.p && s.m3) ? (s.p / s.m3 - 1) * 100 : null;
      card.querySelector('span').innerHTML = dr === null ? '' : insPill(insSigned(dr), insDropCls(dr));
      card.addEventListener('click', function(){ openInsChart(tk); });
      box.appendChild(card); slots[tk] = card.querySelector('.q-chart-body');
    });
    var lk = document.createElement('button'); lk.type = 'button'; lk.className = 'learn-hook'; lk.textContent = t('quizdata.table');
    lk.addEventListener('click', function(){
      var s = INSIGHTS_DATA.stocks.filter(function(x){ return x.t === tks[0]; })[0]; if(!s) return;
      insFocusTk = s.t;
      if(!insInList(s)) insList = (s.l && s.l[0]) || 'sp100';
      if(insSector && insSector !== s.s) insSector = '';
      if(insFavOnly) insFavOnly = false;
      navigateTo('insights'); renderInsights();
    });
    box.appendChild(lk);
    insLoadHistory().then(function(all){
      tks.forEach(function(tk){
        var el = slots[tk]; if(!el) return;
        var s = INSIGHTS_DATA.stocks.filter(function(x){ return x.t === tk; })[0];
        var hs = all[tk], fx = (s && GUIDE_FX[s.ccy]) || 1;
        if(!hs || !hs.v || hs.v.length < 5){ el.innerHTML = '<p class="ins-chart-msg">' + t('insights.chart.soon') + '</p>'; return; }
        el.innerHTML = insChartSvg(hs.v.map(function(v){ return v / fx; }), hs.s);
      });
    });
  }

  function favChangeRows(){
    var favs = (state.favorites || []).filter(function(tk){ return INSIGHTS_DATA.stocks.some(function(s){ return s.t === tk && s.p > 0; }); });
    if(!favs.length) return [];
    var today = todayStr(), snap = state.favSnap || null, cur = {};
    favs.forEach(function(tk){
      var s = INSIGHTS_DATA.stocks.filter(function(x){ return x.t === tk; })[0];
      cur[tk] = { p:s.p, r:insAppRating(s, (s.p && s.m3) ? (s.p / s.m3 - 1) * 100 : null) };
    });
    if(!snap){ state.favSnap = snap = { date:today, cur:cur, prev:null }; saveState(); }
    else if(snap.date !== today){ snap = state.favSnap = { date:today, cur:Object.assign({}, snap.cur, cur), prev:snap.cur }; saveState(); }
    var prev = snap.prev, rows = [];
    favs.slice(0, 8).forEach(function(tk){
      var s = INSIGHTS_DATA.stocks.filter(function(x){ return x.t === tk; })[0];
      var pv = prev && prev[tk], chg = null, label = '';
      if(pv && pv.p > 0){ chg = (s.p / pv.p - 1) * 100; label = t('fav.sinceVisit'); }
      else if(typeof s.wk === 'number'){ chg = s.wk; label = t('fav.lastWeek'); }
      if(chg === null) return;
      var rc = pv && pv.r && cur[tk].r && pv.r !== cur[tk].r;
      rows.push({ s:s, chg:chg, note: rc ? t('fav.rating', { from:insAppLabel(pv.r), to:insAppLabel(cur[tk].r) }) : label, changed:!!rc });
    });
    return rows;
  }
  function renderFavChanges(){
    var chip = document.getElementById('fav-chip'); if(!chip) return;
    var rows = favChangeRows();
    chip.classList.toggle('hidden', !rows.length);
    chip.classList.toggle('has-new', rows.some(function(r){ return r.changed; }));
    chip.setAttribute('aria-label', t('fav.title')); chip.title = t('fav.title');
    chip.onclick = function(){
      var rs = favChangeRows();
      openPlayModal('<h3 style="margin:0 0 8px;"></h3><div id="fav-ch-list"></div>');
      document.querySelector('#play-modal-body h3').textContent = '\u2605 ' + t('fav.title');
      var box = document.getElementById('fav-ch-list');
      rs.forEach(function(r){
        var row = document.createElement('button'); row.type = 'button'; row.className = 'fav-ch-row';
        row.innerHTML = '<span class="fav-ch-name"></span><span class="fav-ch-note"></span>' + insPill(insSigned(r.chg), insWeekCls(r.chg));
        row.querySelector('.fav-ch-name').textContent = r.s.n;
        row.querySelector('.fav-ch-note').textContent = r.note;
        row.addEventListener('click', function(){ closePlayModal(); openInsHighlights(r.s.t); });
        box.appendChild(row);
      });
    };
  }

  function renderSotd(){
    var el = document.getElementById('sotd'); if(!el) return;
    var st = (INSIGHTS_DATA && INSIGHTS_DATA.stocks) || [];
    var BIG = BIG_TICKERS;
    var cand = st.filter(function(s){ return BIG.indexOf(s.t) !== -1 && s.p > 0 && s.m3 > 0; }).map(function(s){
      var dr = (s.p / s.m3 - 1) * 100; return { s:s, r:insAppRating(s, dr) };
    }).filter(function(o){ return o.r === 'Neutral' || o.r === 'Strong' || o.r === 'Very strong'; });
    var day = Math.floor(Date.now() / 86400000);
    var good = cand.filter(function(o){ return o.r !== 'Neutral'; }), neu = cand.filter(function(o){ return o.r === 'Neutral'; });
    var pool = (day % 2 === 0 && good.length) ? good : (neu.length ? neu : good);
    if(!pool.length){ el.classList.add('hidden'); return; }
    pool.sort(function(x, y){ return x.s.t < y.s.t ? -1 : 1; });
    var s = pool[Math.floor(day / 2) % pool.length].s;
    var drop = (s.p / s.m3 - 1) * 100, app = insAppRating(s, drop);
    el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/></svg><span></span>';
    el.lastChild.textContent = t('sotd.label');
    el.onclick = function(){ openSotd(s.t); };
    el.classList.remove('hidden');
  }

  function renderLearn(){
    var list = document.getElementById('learn-list');
    if(!list) return;
    list.innerHTML = '';
    try{ renderSotd(); }catch(e){}
    try{ renderFavChanges(); }catch(e){}
    var cur = learnCurrentIndex();
    var doneCount = 0;
    for(var d = 0; d < SECTIONS.length; d++){ if(getProgress(d).beginnerDone) doneCount++; }
    var progEl = document.getElementById('learn-progress');
    if(progEl){
      progEl.innerHTML = '<div class="learn-progress-text"></div><div class="learn-progress-track"><div class="learn-progress-fill"></div></div>';
      progEl.querySelector('.learn-progress-text').textContent = t('learn.progress', { done:doneCount, total:SECTIONS.length });
      progEl.querySelector('.learn-progress-fill').style.width = Math.round(doneCount / SECTIONS.length * 100) + '%';
    }
    var cards = [];
    function setOpen(idx, flag){
      var c = cards[idx];
      if(!c) return;
      if(flag) c.fill();
      if(!flag) stopVideos(c.body);
      c.body.classList.toggle('hidden', !flag);
      c.card.classList.toggle('is-open', flag);
      c.head.setAttribute('aria-expanded', flag ? 'true' : 'false');
      learnToggled[idx] = flag;
    }
    SECTIONS.forEach(function(sec, i){
      var prog = getProgress(i);
      var done = prog.beginnerDone;
      var isCur = (i === cur);
      var locked = !state.unlockAll && cur >= 0 && i > cur && !done;
      var open = !locked && ((learnToggled[i] !== undefined) ? learnToggled[i] : (i === learnForceOpen || (learnForceOpen < 0 && isCur)));
      var card = document.createElement('div');
      card.className = 'learn-card' + (done ? ' is-done' : '') + (isCur ? ' is-current' : '') + (open ? ' is-open' : '') + (locked ? ' is-locked' : '');
      var head = document.createElement('button');
      head.className = 'learn-head';
      head.setAttribute('aria-expanded', open ? 'true' : 'false');
      head.innerHTML = '<span class="learn-badge"></span><span class="learn-head-text"><span class="learn-card-title"></span><span class="learn-card-status"></span></span><span class="learn-levels" aria-hidden="true"><i></i><i></i><i></i></span><span class="learn-chev"></span>';
      var dots = head.querySelectorAll('.learn-levels i');
      ['beginner','intermediate','advanced'].forEach(function(lv, di){
        if(prog[lv + 'Done']) dots[di].classList.add('on');
      });
      head.querySelector('.learn-levels').setAttribute('title', 'Beginner \u00B7 Intermediate \u00B7 Advanced');
      head.querySelector('.learn-badge').textContent = done ? '\u2713' : String(i + 1);
      head.querySelector('.learn-card-title').textContent = sectionTitle(i);
      var recForGoals = computeRecommendation();
      if(recForGoals.uniqueSections.indexOf(i) !== -1){
        var gt = document.createElement('span'); gt.className = 'learn-goal-tag'; gt.textContent = t('learn.goalTag');
        head.querySelector('.learn-card-title').appendChild(gt);
      }
      var statusTxt = done ? (prog.advancedDone ? t('learn.allDone') : (prog.intermediateDone ? t('learn.intDone') : t('learn.begDone'))) : (isCur ? t('learn.here') : t('learn.upNext'));
      if(locked){ statusTxt = (i === cur + 1) ? t('learn.locked', { n:cur + 1 }) : t('learn.lockedPlain'); head.disabled = true; head.setAttribute('aria-disabled','true'); var chv = head.querySelector('.learn-chev'); if(chv){ chv.innerHTML = lockSVG(); } }
      head.querySelector('.learn-card-status').textContent = statusTxt;
      card.appendChild(head);
      var body = document.createElement('div');
      body.className = 'learn-body' + (open ? '' : ' hidden');
      function fillBody(){
        if(body.dataset.filled) return;
        body.dataset.filled = '1';
        var vid = youtubeId(LEARN_VIDEOS[i + 1]);
        var media = vid
          ? ytFacade(vid, '')
          : '<div class="learn-soon">' + t('learn.comingSoon') + '</div>';
        var html = '';
        if(cur >= 0 && i > cur){ html += '<p class="learn-recommend"></p>'; }
        html += '<div class="learn-video">' + media + '</div>';
        body.innerHTML = html;
        var rec = body.querySelector('.learn-recommend');
        if(rec) rec.textContent = t('learn.recommend', { n:cur + 1 });
        var qLabel = document.createElement('div');
        qLabel.className = 'learn-quiz-label';
        qLabel.textContent = t('learn.toQuiz');
        body.appendChild(qLabel);
        var tierRow = document.createElement('div');
        tierRow.className = 'tier-row learn-tiers';
        var nextTierSet = false;
        [['beginner','Beginner',true],['intermediate','Intermediate',prog.beginnerDone],['advanced','Advanced',prog.intermediateDone]].forEach(function(tr){
          var lvl = tr[0], name = tr[1], unlocked = tr[2];
          var doneFlag = prog[lvl + 'Done'];
          var btn = document.createElement('button');
          var isNextTier = unlocked && !doneFlag && !nextTierSet; if(isNextTier) nextTierSet = true;
          btn.className = 'tier-btn' + (unlocked ? (doneFlag ? ' done' : '') : ' locked') + (isNextTier ? ' next' : '');
          if(unlocked){
            btn.textContent = doneFlag ? name + ' \u2713' : name;
            btn.addEventListener('click', function(){ startLesson(i, lvl); });
          } else {
            btn.innerHTML = lockSVG() + '<span>' + name + '</span>';
            btn.disabled = true;
          }
          tierRow.appendChild(btn);
        });
        body.appendChild(tierRow);
        if(visualUnlocked() && !guideUnlocked() && GUIDE_NEED.indexOf(i) !== -1 && !prog.intermediateDone){
          var gh = document.createElement('p');
          gh.className = 'learn-unlock-hint';
          gh.innerHTML = lockSVG() + '<span></span>';
          gh.querySelector('span').textContent = t('lock.hint', { n:guideDoneCount(), total:GUIDE_NEED.length });
          body.appendChild(gh);
        }
        var lk0 = LEARN_LINKS[i], lk = (lk0 && playUnlocked() && (lk0[0] === 'play' || (lk0[0] === 'guidebig' ? guideUnlocked() : visualUnlocked()))) ? lk0 : null;
        if(lk){
          var lb = document.createElement('button');
          lb.type = 'button'; lb.className = 'play-link learn-link';
          lb.textContent = t(lk[2]);
          lb.addEventListener('click', function(){
            if(lk[0] === 'play'){ navigateTo('playdata'); }
            else if(lk[0] === 'guidebig'){ insSort = { key:'rev', dir:'desc' }; pendingInsView = 'table'; navigateTo('insights'); }
            else navigateTo('guide');
          });
          body.appendChild(lb);
        }
      }
      cards[i] = { card:card, head:head, body:body, fill:fillBody };
      if(open) fillBody();
      head.addEventListener('click', function(){
        var willOpen = body.classList.contains('hidden');
        if(willOpen){
          for(var k = 0; k < cards.length; k++){ if(k !== i) setOpen(k, false); }
        }
        setOpen(i, willOpen);
      });
      card.appendChild(body);
      list.appendChild(card);
    });
    if(doneCount === SECTIONS.length){
      var nx = document.createElement('div');
      nx.className = 'learn-card learn-next';
      nx.innerHTML = '<button type="button" class="learn-head" aria-expanded="false"><span class="learn-badge"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg></span><span class="learn-head-text"><span class="learn-card-title"></span><span class="learn-card-status"></span></span><span class="learn-chev" aria-hidden="true"></span></button>' +
        '<div class="learn-next-body hidden">' +
        '<button type="button" class="learn-next-row" data-go="playdata"><span class="lnr-icon"></span><span class="lnr-text"><b></b><small></small></span><span class="lnr-arrow">&#8250;</span></button>' +
        '<button type="button" class="learn-next-row" data-go="guide"><span class="lnr-icon"></span><span class="lnr-text"><b></b><small></small></span><span class="lnr-arrow">&#8250;</span></button></div>';
      var gOpenCard = visualUnlocked();
      nx.querySelector('.learn-card-title').textContent = t(gOpenCard ? 'learn.next.title' : 'learn.next.titlePlay');
      nx.querySelector('.learn-card-status').textContent = gOpenCard ? t('learn.next.sub') : t('lock.cardSub', { n:guideDoneCount(), total:GUIDE_NEED.length });
      var nhead = nx.querySelector('.learn-head'), nbody = nx.querySelector('.learn-next-body');
      nhead.addEventListener('click', function(){
        var open = nbody.classList.toggle('hidden') === false;
        nx.classList.toggle('is-open', open);
        nhead.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      var rows = nx.querySelectorAll('.learn-next-row');
      rows[0].querySelector('.lnr-icon').innerHTML = els.navPlayIcon ? els.navPlayIcon.innerHTML : '';
      rows[1].querySelector('.lnr-icon').innerHTML = els.navGuideIcon ? els.navGuideIcon.innerHTML : '';
      rows[0].querySelector('b').textContent = t('nav.play'); rows[0].querySelector('small').textContent = t('learn.next.play');
      rows[1].querySelector('b').textContent = t('nav.guide'); rows[1].querySelector('small').textContent = gOpenCard ? t('learn.next.guide') : t('lock.rowSub');
      if(!gOpenCard){ rows[1].classList.add('is-locked'); rows[1].querySelector('.lnr-icon').innerHTML = lockSVG(); }
      rows[0].addEventListener('click', function(){ navigateTo('playdata'); });
      rows[1].addEventListener('click', function(){ if(visualUnlocked()) navigateTo('guide'); else showGuideLock('guide'); });
      list.appendChild(nx);
    }
    learnForceOpen = -1;
  }

  var GUIDE_DATA = {
    consumer: {
      stocks: [
        { abbr:'UAA',  name:'Under Armour',     d:{ advice:'Hold', outlook:'low', margin:-9.99, pe:null,  price:4.76,   max:11.89,  ccy:'USD' } },
        { abbr:'NKE',  name:'Nike',             d:{ advice:'Hold', outlook:'low', margin:6.74,  pe:17.82, price:37.21,  max:123.39, ccy:'USD' } },
        { abbr:'ITX',  name:'Inditex',          d:{ advice:'Buy', outlook:'medium',  margin:15.53, pe:26.97, price:55.86,  max:59.42,  ccy:'EUR' } },
        { abbr:'HEIA', name:'Heineken',         d:{ advice:'Buy', outlook:'high',  margin:7.70,  pe:18.59, price:76.10,  max:97.50,  ccy:'EUR' } },
        { abbr:'MNST', name:'Monster', d:{ advice:'Buy', outlook:'medium',  margin:23.08, pe:43.33, price:46.80,  max:50.17,  ccy:'USD' } },
        { abbr:'KO',   name:'Coca-Cola',        d:{ advice:'Buy', outlook:'medium',  margin:28.56, pe:28.08, price:93.42,  max:94.10,  ccy:'USD' } },
        { abbr:'PG',   name:'Procter', d:{ advice:'Buy', outlook:'medium',  margin:18.44, pe:23.81, price:157.69, max:180.43, ccy:'USD' } },
        { abbr:'OR',   name:"L'Or\u00e9al",    d:{ advice:'Buy', outlook:'high',  margin:13.90, pe:34.26, price:407.40, max:461.85, ccy:'EUR' } },
        { abbr:'UNA',  name:'Unilever',         d:{ advice:'Buy', outlook:'medium',  margin:11.01, pe:21.76, price:58.95,  max:63.39,  ccy:'EUR' } },
        { abbr:'NESN', name:'Nestl\u00e9',     d:{ advice:'Buy', outlook:'medium',  margin:8.38,  pe:28.55, price:82.43,  max:100.82, ccy:'CHF' } }
      ],
      steps: [ ['UAA','NKE'], ['MNST','UNA'], ['PG'], ['ITX','KO'] ],
      finalists: ['OR','HEIA','NESN']
    },
    technology: {
      live:true,
      stocks: [ {abbr:'AAPL',t:'AAPL',name:'Apple'}, {abbr:'MSFT',t:'MSFT',name:'Microsoft'}, {abbr:'NVDA',t:'NVDA',name:'Nvidia'}, {abbr:'GOOGL',t:'GOOGL',name:'Alphabet'}, {abbr:'META',t:'META',name:'Meta'}, {abbr:'AVGO',t:'AVGO',name:'Broadcom'}, {abbr:'INTC',t:'INTC',name:'Intel'}, {abbr:'ADBE',t:'ADBE',name:'Adobe'}, {abbr:'QCOM',t:'QCOM',name:'Qualcomm'}, {abbr:'IBM',t:'IBM',name:'IBM'} ],
      steps: [ ['INTC'], ['ADBE','QCOM'], ['IBM'], ['AAPL','MSFT','NVDA'] ],
      finalists: ['GOOGL','META','AVGO']
    },
    financial: {
      live:true,
      stocks: [ {abbr:'JPM',t:'JPM',name:'JPMorgan'}, {abbr:'BAC',t:'BAC',name:'Bank of America'}, {abbr:'WFC',t:'WFC',name:'Wells Fargo'}, {abbr:'GS',t:'GS',name:'Goldman Sachs'}, {abbr:'MS',t:'MS',name:'Morgan Stanley'}, {abbr:'C',t:'C',name:'Citigroup'}, {abbr:'V',t:'V',name:'Visa'}, {abbr:'MA',t:'MA',name:'Mastercard'}, {abbr:'AXP',t:'AXP',name:'American Express'}, {abbr:'SCHW',t:'SCHW',name:'Charles Schwab'} ],
      steps: [ ['AXP'], ['C','WFC'], ['JPM','MS'], ['V','MA'] ],
      finalists: ['BAC','SCHW','GS']
    },
    energy: {
      live:true,
      stocks: [ {abbr:'XOM',t:'XOM',name:'ExxonMobil'}, {abbr:'CVX',t:'CVX',name:'Chevron'}, {abbr:'COP',t:'COP',name:'ConocoPhillips'}, {abbr:'EOG',t:'EOG',name:'EOG Resources'}, {abbr:'SLB',t:'SLB',name:'Schlumberger'}, {abbr:'OXY',t:'OXY',name:'Occidental'}, {abbr:'TTE',t:'TTE.PA',name:'TotalEnergies'}, {abbr:'ENI',t:'ENI.MI',name:'Eni'}, {abbr:'PSX',t:'PSX',name:'Phillips 66'}, {abbr:'KMI',t:'KMI',name:'Kinder Morgan'} ],
      steps: [ ['OXY'], ['PSX','ENI'], ['KMI'], ['XOM','CVX','COP'] ],
      finalists: ['EOG','SLB','TTE']
    },
    automotive: {
      live:true,
      stocks: [ {abbr:'TSLA',t:'TSLA',name:'Tesla'}, {abbr:'GM',t:'GM',name:'General Motors'}, {abbr:'F',t:'F',name:'Ford'}, {abbr:'BMW',t:'BMW.DE',name:'BMW'}, {abbr:'MBG',t:'MBG.DE',name:'Mercedes-Benz'}, {abbr:'RACE',t:'RACE.MI',name:'Ferrari'}, {abbr:'APTV',t:'APTV',name:'Aptiv'}, {abbr:'AZO',t:'AZO',name:'AutoZone'}, {abbr:'ORLY',t:'ORLY',name:"O'Reilly Auto"} ],
      steps: [ ['F'], ['TSLA','APTV'], ['BMW','MBG'], ['GM'] ],
      finalists: ['RACE','AZO','ORLY']
    }
  };

  // Live figures for the Guide industries: looked up in INSIGHTS_DATA (refreshed daily from data.json).
  function guideLiveD(tk){
    var s = null;
    for(var i = 0; i < INSIGHTS_DATA.stocks.length; i++){ if(INSIGHTS_DATA.stocks[i].t === tk){ s = INSIGHTS_DATA.stocks[i]; break; } }
    if(!s || !s.p) return { advice:null, outlook:null, margin:null, pe:null, price:null, max:null, ccy:(s && s.ccy) || 'USD', c:null, cn:null };
    var c = s.c || '';
    var ol = /^Strong/.test(c) ? 'high' : (/^(Solid|Moderate)/.test(c) ? 'medium' : (c ? 'low' : null));
    return { advice:s.r || null, outlook:ol, margin:(s.mg === undefined ? null : s.mg), pe:(s.pe === undefined ? null : s.pe), price:s.p, max:s.m3 || null, ccy:s.ccy || 'USD', c:s.c || null, cn:s.cn || null };
  }
  function guideReason(stepIdx, d){
    var nl = state.lang === 'nl', r = '';
    var dropV = (d && d.price && d.max) ? Math.round((d.price / d.max - 1) * 100) : null;
    if(stepIdx === 0){
      if(d && d.margin !== null && d.margin < 0) r = nl ? ('verliesgevend, nettomarge ongeveer ' + Math.round(d.margin) + '%.') : ('loss-making, net margin about ' + Math.round(d.margin) + '%.');
      else r = (nl ? 'financi\u00eble gezondheid zwakker dan vergelijkbare bedrijven' : 'financial health weaker than comparable companies') + ((d && d.margin !== null) ? (nl ? (' (nettomarge ongeveer ' + Math.round(d.margin) + '%).') : (' (net margin about ' + Math.round(d.margin) + '%).')) : '.');
    } else if(stepIdx === 1){
      r = nl ? 'sterke concurrentie, anderen kunnen zijn plek innemen.' : 'strong competition, others can take its place.';
    } else if(stepIdx === 2){
      var cm = d ? (nl ? d.cn : d.c) : null;
      r = (nl ? 'analisten verwachten minder groei dan bij de shortlist' : 'analysts expect less growth than for the shortlist') + (cm ? (' \u2014 \u201C' + cm + '\u201D.') : '.');
    } else {
      if(dropV === null) r = nl ? 'koers staat al dicht bij het 3-jaarshoogtepunt.' : 'price is already close to its 3-year high.';
      else if(dropV >= -1) r = nl ? 'koers staat op het 3-jaarshoogtepunt, weinig ruimte voor herstel.' : 'price is at its 3-year high, little room to recover.';
      else r = nl ? ('koers staat slechts ' + Math.abs(dropV) + '% onder het 3-jaarshoogtepunt, minder ruimte voor herstel.') : ('price is only ' + Math.abs(dropV) + '% below its 3-year high, less room to recover.');
    }
    return r;
  }
  var INSIGHTS_DATA = {
    asof:'2026-11-02',
    stocks:[
      {"t": "AAPL", "n": "Apple", "s": "Information Technology", "ccy": "USD", "p": 341.2, "m3": 351.73, "m1": 351.73, "wk": -1.0, "pe": 37.16, "pet": 39.14, "mg": 27.62, "om": 33.17, "r": "Buy", "c": "Solid growth, limited upside", "cn": "Solide groei, beperkte ruimte"},
      {"t": "ABBV", "n": "AbbVie", "s": "Health Care", "ccy": "USD", "p": 288.2, "m3": 298.74, "m1": 298.74, "wk": -2.6, "pe": 18.28, "pet": 49.59, "mg": 15.67, "om": 36.46, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "ABT", "n": "Abbott Laboratories", "s": "Health Care", "ccy": "USD", "p": 108.6, "m3": 141.23, "m1": 132.03, "wk": 2.1, "pe": 18.61, "pet": 40.36, "mg": 9.75, "om": 16.55, "r": "Buy", "c": "Solid growth, limited upside", "cn": "Solide groei, beperkte ruimte"},
      {"t": "ACN", "n": "Accenture", "s": "Information Technology", "ccy": "USD", "p": 260.67, "m3": 398.35, "m1": 291.09, "wk": 0.6, "pe": 17.78, "pet": 19.22, "mg": 11.28, "om": 16.42, "r": "Buy", "c": "Moderate growth, limited upside", "cn": "Gematigde groei, beperkte ruimte"},
      {"t": "ADBE", "n": "Adobe", "s": "Information Technology", "ccy": "USD", "p": 253.83, "m3": 638.25, "m1": 362.71, "wk": 1.3, "pe": 9.46, "pet": 14.17, "mg": 28.05, "om": 36.32, "r": "Hold", "c": "Solid growth, limited upside", "cn": "Solide groei, beperkte ruimte"},
      {"t": "AMAT", "n": "Applied Materials", "s": "Information Technology", "ccy": "USD", "p": 394.74, "m3": 739.67, "m1": 739.67, "wk": 0.7, "pe": 22.34, "pet": 34.05, "mg": 30.05, "om": 31.22, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "AMD", "n": "Advanced Micro Devices", "s": "Information Technology", "ccy": "USD", "p": 494.25, "m3": 658.52, "m1": 658.52, "wk": -2.3, "pe": 44.01, "pet": 126.84, "mg": 15.58, "om": 15.82, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "AMGN", "n": "Amgen", "s": "Health Care", "ccy": "USD", "p": 462.82, "m3": 475.65, "m1": 475.65, "wk": -0.9, "pe": 19.62, "pet": 28.76, "mg": 22.95, "om": 33.4, "r": "Hold", "c": "Mixed: several warning signs", "cn": "Gemengd: meerdere waarschuwingen"},
      {"t": "AMT", "n": "American Tower", "s": "Real Estate", "ccy": "USD", "p": 187.28, "m3": 243.56, "m1": 202.5, "wk": -0.3, "pe": 27.23, "pet": 26.35, "mg": 30.1, "om": 45.49, "r": "Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "AMZN", "n": "Amazon", "s": "Consumer Discretionary", "ccy": "USD", "p": 253.12, "m3": 287.2, "m1": 287.2, "wk": 5.3, "pe": 25.59, "pet": 20.46, "mg": 16.9, "om": 13.09, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "ANET", "n": "Arista Networks", "s": "Information Technology", "ccy": "USD", "p": 167.6, "m3": 217.41, "m1": 217.41, "wk": -1.1, "pe": 36.03, "pet": 53.04, "mg": 38.37, "om": 43.14, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "AVGO", "n": "Broadcom", "s": "Information Technology", "ccy": "USD", "p": 332.42, "m3": 495.0, "m1": 495.0, "wk": 1.9, "pe": 19.1, "pet": 42.44, "mg": 42.94, "om": 48.81, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "AXP", "n": "American Express", "s": "Financials", "ccy": "USD", "p": 326.61, "m3": 387.49, "m1": 387.49, "wk": 2.5, "pe": 16.82, "pet": 18.42, "mg": 16.82, "om": 19.36, "r": "Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "BA", "n": "Boeing", "s": "Industrials", "ccy": "USD", "p": 176.37, "m3": 267.54, "m1": 254.35, "wk": 2.9, "pe": 243.22, "pet": 19.0, "mg": 8.07, "om": -0.29, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "BAC", "n": "Bank of America", "s": "Financials", "ccy": "USD", "p": 50.11, "m3": 65.23, "m1": 65.23, "wk": 0.1, "pe": 10.03, "pet": 11.93, "mg": 28.06, "om": 35.31, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "BKNG", "n": "Booking Holdings", "s": "Consumer Discretionary", "ccy": "USD", "p": 155.01, "m3": 233.58, "m1": 220.81, "wk": 4.6, "pe": 13.94, "pet": 17.13, "mg": 25.53, "om": 34.85, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "BLK", "n": "BlackRock", "s": "Financials", "ccy": "USD", "p": 1178.28, "m3": 1219.94, "m1": 1187.17, "wk": 2.4, "pe": 18.78, "pet": 26.79, "mg": 24.22, "om": 36.72, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "BMY", "n": "Bristol Myers Squibb", "s": "Health Care", "ccy": "USD", "p": 62.78, "m3": 68.64, "m1": 68.64, "wk": 0.3, "pe": 9.76, "pet": 13.91, "mg": 18.47, "om": 32.36, "r": "Hold", "c": "Earnings expected to shrink", "cn": "Winst naar verwachting lager"},
      {"t": "BNY", "n": "BNY Mellon", "s": "Financials", "ccy": "USD", "p": 148.37, "m3": 165.84, "m1": 165.84, "wk": 0.8, "pe": 14.62, "pet": 16.43, "mg": 29.74, "om": 38.4, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "BRK.B", "n": "Berkshire Hathaway (B)", "s": "Financials", "ccy": "USD", "p": 551.35, "m3": 551.84, "m1": 551.84, "wk": 1.6, "pe": 24.8, "pet": 13.9, "mg": 22.3, "om": 30.33, "r": "Buy", "c": "Flat growth expected", "cn": "Vlakke groei verwacht"},
      {"t": "C", "n": "Citigroup", "s": "Financials", "ccy": "USD", "p": 123.96, "m3": 147.96, "m1": 147.96, "wk": 1.0, "pe": 10.09, "pet": 12.15, "mg": 23.21, "om": 32.0, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "CAT", "n": "Caterpillar", "s": "Industrials", "ccy": "USD", "p": 621.54, "m3": 1073.46, "m1": 1073.46, "wk": -0.4, "pe": 20.73, "pet": 24.4, "mg": 15.21, "om": 19.13, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "CMCSA", "n": "Comcast", "s": "Communication Services", "ccy": "USD", "p": 23.63, "m3": 44.15, "m1": 32.86, "wk": 1.6, "pe": 6.93, "pet": 7.53, "mg": 9.2, "om": 14.72, "r": "Hold", "c": "Earnings expected to shrink", "cn": "Winst naar verwachting lager"},
      {"t": "COF", "n": "Capital One", "s": "Financials", "ccy": "USD", "p": 210.47, "m3": 259.64, "m1": 259.64, "wk": 2.8, "pe": 9.15, "pet": 12.46, "mg": 22.23, "om": 31.13, "r": "Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "COP", "n": "ConocoPhillips", "s": "Energy", "ccy": "USD", "p": 149.34, "m3": 154.28, "m1": 154.28, "wk": -3.2, "pe": 12.26, "pet": 19.84, "mg": 14.4, "om": 23.08, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "COST", "n": "Costco", "s": "Consumer Staples", "ccy": "USD", "p": 1024.72, "m3": 1096.5, "m1": 1096.5, "wk": 1.4, "pe": 44.94, "pet": 49.36, "mg": 3.04, "om": 3.8, "r": "Buy", "c": "Mixed: several warning signs", "cn": "Gemengd: meerdere waarschuwingen"},
      {"t": "CRM", "n": "Salesforce", "s": "Information Technology", "ccy": "USD", "p": 232.15, "m3": 369.0, "m1": 269.11, "wk": 0.6, "pe": 15.82, "pet": 21.51, "mg": 21.99, "om": 21.52, "r": "Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "CSCO", "n": "Cisco", "s": "Information Technology", "ccy": "USD", "p": 103.51, "m3": 130.37, "m1": 130.37, "wk": -1.0, "pe": 20.11, "pet": 31.08, "mg": 20.95, "om": 25.39, "r": "Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "CVS", "n": "CVS Health", "s": "Health Care", "ccy": "USD", "p": 88.14, "m3": 110.68, "m1": 110.68, "wk": -2.2, "pe": 10.85, "pet": 23.09, "mg": 1.19, "om": 2.95, "r": "Strong Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "CVX", "n": "Chevron", "s": "Energy", "ccy": "USD", "p": 231.45, "m3": 236.48, "m1": 236.48, "wk": -2.1, "pe": 12.33, "pet": 16.99, "mg": 11.92, "om": 15.14, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "DE", "n": "Deere", "s": "Industrials", "ccy": "USD", "p": 675.11, "m3": 721.22, "m1": 721.22, "wk": 0.0, "pe": 32.02, "pet": 37.53, "mg": 10.17, "om": 13.52, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "DELL", "n": "Dell Technologies", "s": "Information Technology", "ccy": "USD", "p": 415.27, "m3": 595.51, "m1": 595.51, "wk": -2.1, "pe": 14.74, "pet": 24.23, "mg": 7.53, "om": 9.9, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "DHR", "n": "Danaher", "s": "Health Care", "ccy": "USD", "p": 228.8, "m3": 281.7, "m1": 242.8, "wk": -1.5, "pe": 25.17, "pet": 37.48, "mg": 16.91, "om": 21.97, "r": "Strong Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "DIS", "n": "Walt Disney", "s": "Communication Services", "ccy": "USD", "p": 112.94, "m3": 124.69, "m1": 117.09, "wk": 1.7, "pe": 14.96, "pet": 23.35, "mg": 8.7, "om": 15.61, "r": "Strong Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "DUK", "n": "Duke Energy", "s": "Utilities", "ccy": "USD", "p": 126.75, "m3": 134.49, "m1": 134.49, "wk": -0.4, "pe": 18.67, "pet": 19.03, "mg": 16.0, "om": 27.04, "r": "Buy", "c": "Moderate growth, limited upside", "cn": "Gematigde groei, beperkte ruimte"},
      {"t": "EMR", "n": "Emerson Electric", "s": "Industrials", "ccy": "USD", "p": 168.85, "m3": 171.25, "m1": 171.25, "wk": 2.7, "pe": 23.88, "pet": 36.93, "mg": 13.83, "om": 25.09, "r": "Buy", "c": "Solid growth, limited upside", "cn": "Solide groei, beperkte ruimte"},
      {"t": "FDX", "n": "FedEx", "s": "Industrials", "ccy": "USD", "p": 319.82, "m3": 345.37, "m1": 345.37, "wk": 2.3, "pe": 15.96, "pet": 17.24, "mg": 4.68, "om": 7.89, "r": "Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "GD", "n": "General Dynamics", "s": "Industrials", "ccy": "USD", "p": 371.36, "m3": 400.0, "m1": 400.0, "wk": -0.2, "pe": 20.44, "pet": 21.86, "mg": 8.24, "om": 10.39, "r": "Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "GE", "n": "GE Aerospace", "s": "Industrials", "ccy": "USD", "p": 313.68, "m3": 388.84, "m1": 388.84, "wk": 4.0, "pe": 35.31, "pet": 36.2, "mg": 17.31, "om": 19.68, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "GEV", "n": "GE Vernova", "s": "Industrials", "ccy": "USD", "p": 887.81, "m3": 1195.94, "m1": 1195.94, "wk": 3.6, "pe": 38.52, "pet": 23.2, "mg": 23.54, "om": 8.22, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "GILD", "n": "Gilead Sciences", "s": "Health Care", "ccy": "USD", "p": 167.63, "m3": 175.65, "m1": 175.65, "wk": -1.7, "pe": 20.42, "pet": null, "mg": -12.46, "om": 38.23, "r": "Buy", "c": "Solid growth, limited upside", "cn": "Solide groei, beperkte ruimte"},
      {"t": "GM", "n": "General Motors", "s": "Consumer Discretionary", "ccy": "USD", "p": 89.44, "m3": 91.85, "m1": 91.85, "wk": 2.3, "pe": 6.39, "pet": 21.16, "mg": 2.12, "om": 6.83, "r": "Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "GOOGL", "n": "Alphabet", "s": "Communication Services", "ccy": "USD", "p": 283.37, "m3": 408.61, "m1": 408.61, "wk": 1.3, "pe": 20.55, "pet": 14.78, "mg": 50.03, "om": 33.32, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "GS", "n": "Goldman Sachs", "s": "Financials", "ccy": "USD", "p": 909.55, "m3": 1153.99, "m1": 1153.99, "wk": 1.8, "pe": 12.59, "pet": 13.09, "mg": 31.21, "om": 39.85, "r": "Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "HD", "n": "Home Depot", "s": "Consumer Discretionary", "ccy": "USD", "p": 338.18, "m3": 439.37, "m1": 397.63, "wk": 3.0, "pe": 22.0, "pet": 23.66, "mg": 8.41, "om": 12.02, "r": "Buy", "c": "Moderate growth, upside to target", "cn": "Gematigde groei, ruimte tot koersdoel"},
      {"t": "IBM", "n": "IBM", "s": "Information Technology", "ccy": "USD", "p": 258.84, "m3": 332.46, "m1": 332.46, "wk": 0.6, "pe": 19.8, "pet": 22.09, "mg": 15.99, "om": 18.38, "r": "Buy", "c": "Moderate growth, limited upside", "cn": "Gematigde groei, beperkte ruimte"},
      {"t": "INTC", "n": "Intel", "s": "Information Technology", "ccy": "USD", "p": 63.6, "m3": 142.35, "m1": 142.35, "wk": -4.2, "pe": 45.55, "pet": null, "mg": -20.09, "om": 10.32, "r": "Hold", "c": "Mixed: several warning signs", "cn": "Gemengd: meerdere waarschuwingen"},
      {"t": "INTU", "n": "Intuit", "s": "Information Technology", "ccy": "USD", "p": 351.05, "m3": 813.7, "m1": 682.27, "wk": 3.0, "pe": 14.76, "pet": 21.33, "mg": 21.29, "om": 28.8, "r": "Buy", "c": "Moderate growth, upside to target", "cn": "Gematigde groei, ruimte tot koersdoel"},
      {"t": "ISRG", "n": "Intuitive Surgical", "s": "Health Care", "ccy": "USD", "p": 438.9, "m3": 616.0, "m1": 603.88, "wk": 2.0, "pe": 36.4, "pet": 53.05, "mg": 25.54, "om": 31.7, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "JNJ", "n": "Johnson & Johnson", "s": "Health Care", "ccy": "USD", "p": 268.49, "m3": 282.02, "m1": 282.02, "wk": -1.8, "pe": 24.14, "pet": 40.78, "mg": 16.2, "om": 26.59, "r": "Buy", "c": "Solid growth, limited upside", "cn": "Solide groei, beperkte ruimte"},
      {"t": "JPM", "n": "JPMorgan Chase", "s": "Financials", "ccy": "USD", "p": 341.56, "m3": 366.5, "m1": 366.5, "wk": 1.1, "pe": 13.62, "pet": 14.34, "mg": 34.59, "om": 44.56, "r": "Buy", "c": "Solid growth, limited upside", "cn": "Solide groei, beperkte ruimte"},
      {"t": "KO", "n": "Coca-Cola", "s": "Consumer Staples", "ccy": "USD", "p": 95.18, "m3": 95.37, "m1": 95.37, "wk": 1.2, "pe": 27.44, "pet": 28.08, "mg": 28.65, "om": 32.17, "r": "Buy", "c": "Solid growth, limited upside", "cn": "Solide groei, beperkte ruimte"},
      {"t": "LIN", "n": "Linde plc", "s": "Materials", "ccy": "USD", "p": 519.0, "m3": 548.2, "m1": 548.2, "wk": 1.3, "pe": 27.08, "pet": 34.48, "mg": 19.34, "om": 27.56, "r": "Buy", "c": "Solid growth, limited upside", "cn": "Solide groei, beperkte ruimte"},
      {"t": "LLY", "n": "Eli Lilly", "s": "Health Care", "ccy": "USD", "p": 1408.17, "m3": 1449.68, "m1": 1449.68, "wk": -0.8, "pe": 30.3, "pet": 45.7, "mg": 31.9, "om": 51.25, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "LMT", "n": "Lockheed Martin", "s": "Industrials", "ccy": "USD", "p": 636.27, "m3": 692.0, "m1": 692.0, "wk": 0.1, "pe": 19.89, "pet": 22.59, "mg": 8.23, "om": 10.83, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "LOW", "n": "Lowe's", "s": "Consumer Discretionary", "ccy": "USD", "p": 215.19, "m3": 293.06, "m1": 293.06, "wk": 3.3, "pe": 17.21, "pet": 18.19, "mg": 7.35, "om": 11.35, "r": "Buy", "c": "Moderate growth, upside to target", "cn": "Gematigde groei, ruimte tot koersdoel"},
      {"t": "LRCX", "n": "Lam Research", "s": "Information Technology", "ccy": "USD", "p": 238.26, "m3": 438.5, "m1": 438.5, "wk": -0.6, "pe": 23.18, "pet": 35.5, "mg": 32.34, "om": 36.95, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "MA", "n": "Mastercard", "s": "Financials", "ccy": "USD", "p": 657.21, "m3": 658.0, "m1": 658.0, "wk": 3.1, "pe": 29.57, "pet": 34.39, "mg": 46.73, "om": 60.07, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "MCD", "n": "McDonald's", "s": "Consumer Discretionary", "ccy": "USD", "p": 262.72, "m3": 341.75, "m1": 341.75, "wk": 1.9, "pe": 19.95, "pet": 21.34, "mg": 31.72, "om": 45.72, "r": "Buy", "c": "Moderate growth, upside to target", "cn": "Gematigde groei, ruimte tot koersdoel"},
      {"t": "MDLZ", "n": "Mondelēz International", "s": "Consumer Staples", "ccy": "USD", "p": 65.85, "m3": 77.2, "m1": 66.65, "wk": 1.4, "pe": 19.51, "pet": 20.72, "mg": 10.22, "om": 15.36, "r": "Buy", "c": "Moderate growth, limited upside", "cn": "Gematigde groei, beperkte ruimte"},
      {"t": "MDT", "n": "Medtronic", "s": "Health Care", "ccy": "USD", "p": 97.48, "m3": 106.33, "m1": 106.33, "wk": 1.1, "pe": 16.26, "pet": 24.01, "mg": 13.93, "om": 20.1, "r": "Buy", "c": "Moderate growth, limited upside", "cn": "Gematigde groei, beperkte ruimte"},
      {"t": "META", "n": "Meta Platforms", "s": "Communication Services", "ccy": "USD", "p": 612.75, "m3": 796.25, "m1": 779.82, "wk": -0.8, "pe": 18.58, "pet": 20.89, "mg": 31.15, "om": 37.78, "r": "Strong Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "MMM", "n": "3M", "s": "Industrials", "ccy": "USD", "p": 180.02, "m3": 184.9, "m1": 184.9, "wk": 2.9, "pe": 18.65, "pet": 26.94, "mg": 14.01, "om": 20.09, "r": "Buy", "c": "Solid growth, limited upside", "cn": "Solide groei, beperkte ruimte"},
      {"t": "MO", "n": "Altria", "s": "Consumer Staples", "ccy": "USD", "p": 77.41, "m3": 79.81, "m1": 79.81, "wk": -0.7, "pe": 13.16, "pet": 15.99, "mg": 39.33, "om": 61.24, "r": "Hold", "c": "Mixed: several warning signs", "cn": "Gemengd: meerdere waarschuwingen"},
      {"t": "MRK", "n": "Merck & Co.", "s": "Health Care", "ccy": "USD", "p": 148.0, "m3": 156.92, "m1": 156.92, "wk": -1.3, "pe": 17.41, "pet": 149.68, "mg": 3.64, "om": 15.05, "r": "Buy", "c": "Moderate growth, limited upside", "cn": "Gematigde groei, beperkte ruimte"},
      {"t": "MS", "n": "Morgan Stanley", "s": "Financials", "ccy": "USD", "p": 187.31, "m3": 232.25, "m1": 232.25, "wk": 1.6, "pe": 14.0, "pet": 14.86, "mg": 25.63, "om": 39.97, "r": "Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "MSFT", "n": "Microsoft", "s": "Information Technology", "ccy": "USD", "p": 524.0, "m3": 555.45, "m1": 551.15, "wk": 0.5, "pe": 25.39, "pet": 27.36, "mg": 41.17, "om": 47.1, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "MU", "n": "Micron Technology", "s": "Information Technology", "ccy": "USD", "p": 871.88, "m3": 1255.0, "m1": 1255.0, "wk": -1.7, "pe": 4.94, "pet": 11.73, "mg": 63.8, "om": 74.59, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "NEE", "n": "NextEra Energy", "s": "Utilities", "ccy": "USD", "p": 84.22, "m3": 98.75, "m1": 98.75, "wk": 0.8, "pe": 20.39, "pet": 15.17, "mg": 40.37, "om": 30.03, "r": "Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "NFLX", "n": "Netflix", "s": "Communication Services", "ccy": "USD", "p": 61.86, "m3": 134.12, "m1": 116.73, "wk": -0.3, "pe": 17.23, "pet": 17.91, "mg": 29.69, "om": 31.3, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "NOW", "n": "ServiceNow", "s": "Information Technology", "ccy": "USD", "p": 107.8, "m3": 239.62, "m1": 184.43, "wk": 2.4, "pe": 23.72, "pet": 77.54, "mg": 9.36, "om": 12.75, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "NVDA", "n": "Nvidia", "s": "Information Technology", "ccy": "USD", "p": 207.37, "m3": 243.37, "m1": 243.37, "wk": 1.4, "pe": 17.14, "pet": 26.22, "mg": 63.66, "om": 65.21, "r": "Strong Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "ORCL", "n": "Oracle", "s": "Information Technology", "ccy": "USD", "p": 123.43, "m3": 345.72, "m1": 265.62, "wk": -5.8, "pe": 14.44, "pet": 19.35, "mg": 26.36, "om": 34.27, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "PANW", "n": "Palo Alto Networks", "s": "Information Technology", "ccy": "USD", "p": 364.24, "m3": 432.33, "m1": 432.33, "wk": -0.6, "pe": 86.97, "pet": 910.6, "mg": 2.67, "om": 7.05, "r": "Buy", "c": "Mixed: several warning signs", "cn": "Gemengd: meerdere waarschuwingen"},
      {"t": "PEP", "n": "PepsiCo", "s": "Consumer Staples", "ccy": "USD", "p": 139.22, "m3": 183.41, "m1": 171.48, "wk": 1.4, "pe": 16.44, "pet": 17.51, "mg": 11.09, "om": 16.05, "r": "Hold", "c": "Moderate growth, limited upside", "cn": "Gematigde groei, beperkte ruimte"},
      {"t": "PFE", "n": "Pfizer", "s": "Health Care", "ccy": "USD", "p": 30.54, "m3": 31.54, "m1": 30.67, "wk": -0.4, "pe": 11.08, "pet": 40.18, "mg": 6.8, "om": 29.58, "r": "Hold", "c": "Earnings expected to shrink", "cn": "Winst naar verwachting lager"},
      {"t": "PG", "n": "Procter & Gamble", "s": "Consumer Staples", "ccy": "USD", "p": 162.85, "m3": 180.43, "m1": 167.25, "wk": 0.7, "pe": 23.02, "pet": 24.54, "mg": 18.23, "om": 24.88, "r": "Buy", "c": "Moderate growth, limited upside", "cn": "Gematigde groei, beperkte ruimte"},
      {"t": "PLTR", "n": "Palantir Technologies", "s": "Information Technology", "ccy": "USD", "p": 185.01, "m3": 212.94, "m1": 212.94, "wk": 0.3, "pe": 97.17, "pet": 158.23, "mg": 49.0, "om": 42.8, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "PM", "n": "Philip Morris International", "s": "Consumer Staples", "ccy": "USD", "p": 206.92, "m3": 214.35, "m1": 214.35, "wk": -0.5, "pe": 23.63, "pet": 30.21, "mg": 24.82, "om": 41.87, "r": "Buy", "c": "Solid growth, limited upside", "cn": "Solide groei, beperkte ruimte"},
      {"t": "QCOM", "n": "Qualcomm", "s": "Information Technology", "ccy": "USD", "p": 168.01, "m3": 259.92, "m1": 259.92, "wk": 2.0, "pe": 18.11, "pet": 19.55, "mg": 21.01, "om": 23.66, "r": "Hold", "c": "Flat growth expected", "cn": "Vlakke groei verwacht"},
      {"t": "RTX", "n": "RTX", "s": "Industrials", "ccy": "USD", "p": 201.08, "m3": 226.88, "m1": 226.88, "wk": 1.1, "pe": 25.92, "pet": 32.69, "mg": 8.75, "om": 13.11, "r": "Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "SBUX", "n": "Starbucks", "s": "Consumer Discretionary", "ccy": "USD", "p": 102.53, "m3": 117.46, "m1": 110.51, "wk": -0.3, "pe": 31.95, "pet": 46.4, "mg": 6.66, "om": 10.92, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "SCHW", "n": "Charles Schwab", "s": "Financials", "ccy": "USD", "p": 89.23, "m3": 114.53, "m1": 114.53, "wk": 0.9, "pe": 11.94, "pet": 15.25, "mg": 39.33, "om": 51.11, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "SNDK", "n": "Sandisk", "s": "Information Technology", "ccy": "USD", "p": 1121.72, "m3": 2354.39, "m1": 2354.39, "wk": -2.1, "pe": 4.57, "pet": 9.02, "mg": 67.04, "om": 72.68, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "SO", "n": "Southern Company", "s": "Utilities", "ccy": "USD", "p": 93.32, "m3": 100.84, "m1": 99.58, "wk": 0.0, "pe": 20.07, "pet": 22.47, "mg": 15.43, "om": 26.96, "r": "Hold", "c": "Moderate growth, limited upside", "cn": "Gematigde groei, beperkte ruimte"},
      {"t": "T", "n": "AT&T", "s": "Communication Services", "ccy": "USD", "p": 21.54, "m3": 29.79, "m1": 29.44, "wk": 0.1, "pe": 8.49, "pet": 11.56, "mg": 10.19, "om": 22.59, "r": "Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "TMO", "n": "Thermo Fisher Scientific", "s": "Health Care", "ccy": "USD", "p": 683.46, "m3": 711.85, "m1": 711.85, "wk": -1.9, "pe": 25.39, "pet": 36.02, "mg": 14.94, "om": 19.06, "r": "Strong Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "TMUS", "n": "T-Mobile US", "s": "Communication Services", "ccy": "USD", "p": 158.14, "m3": 276.49, "m1": 224.75, "wk": 1.4, "pe": 11.58, "pet": 15.29, "mg": 12.05, "om": 22.73, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "TSLA", "n": "Tesla", "s": "Consumer Discretionary", "ccy": "USD", "p": 412.48, "m3": 498.83, "m1": 498.83, "wk": 3.0, "pe": 192.91, "pet": 453.19, "mg": 3.11, "om": 3.03, "r": "Buy", "c": "Mixed: several warning signs", "cn": "Gemengd: meerdere waarschuwingen"},
      {"t": "TXN", "n": "Texas Instruments", "s": "Information Technology", "ccy": "USD", "p": 310.08, "m3": 334.03, "m1": 334.03, "wk": 2.9, "pe": 27.12, "pet": 40.19, "mg": 34.25, "om": 41.09, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "UBER", "n": "Uber", "s": "Industrials", "ccy": "USD", "p": 67.27, "m3": 101.99, "m1": 100.35, "wk": 3.1, "pe": 16.61, "pet": 14.68, "mg": 17.34, "om": 12.13, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "UNH", "n": "UnitedHealth Group", "s": "Health Care", "ccy": "USD", "p": 395.92, "m3": 630.73, "m1": 461.62, "wk": -2.4, "pe": 17.45, "pet": 22.63, "mg": 3.53, "om": 5.85, "r": "Buy", "c": "Strong earnings growth expected", "cn": "Sterke winstgroei verwacht"},
      {"t": "UNP", "n": "Union Pacific", "s": "Industrials", "ccy": "USD", "p": 306.05, "m3": 315.99, "m1": 315.99, "wk": 0.8, "pe": 21.81, "pet": 23.87, "mg": 28.9, "om": 40.75, "r": "Buy", "c": "Solid growth, limited upside", "cn": "Solide groei, beperkte ruimte"},
      {"t": "UPS", "n": "United Parcel Service", "s": "Industrials", "ccy": "USD", "p": 109.31, "m3": 163.82, "m1": 122.41, "wk": 1.3, "pe": 13.7, "pet": 21.06, "mg": 4.84, "om": 8.0, "r": "Buy", "c": "Moderate growth, limited upside", "cn": "Gematigde groei, beperkte ruimte"},
      {"t": "USB", "n": "U.S. Bancorp", "s": "Financials", "ccy": "USD", "p": 60.37, "m3": 66.08, "m1": 66.08, "wk": 1.6, "pe": 10.55, "pet": 11.73, "mg": 30.01, "om": 39.27, "r": "Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "V", "n": "Visa", "s": "Financials", "ccy": "USD", "p": 424.85, "m3": 426.34, "m1": 426.34, "wk": 3.0, "pe": 28.27, "pet": 34.48, "mg": 51.2, "om": 66.31, "r": "Strong Buy", "c": "Solid growth, limited upside", "cn": "Solide groei, beperkte ruimte"},
      {"t": "VZ", "n": "Verizon", "s": "Communication Services", "ccy": "USD", "p": 45.09, "m3": 51.68, "m1": 51.68, "wk": 0.7, "pe": 8.69, "pet": 11.52, "mg": 11.78, "om": 23.37, "r": "Buy", "c": "Moderate growth, upside to target", "cn": "Gematigde groei, ruimte tot koersdoel"},
      {"t": "WFC", "n": "Wells Fargo", "s": "Financials", "ccy": "USD", "p": 84.9, "m3": 97.76, "m1": 97.76, "wk": 1.7, "pe": 10.93, "pet": 11.98, "mg": 27.64, "om": 32.91, "r": "Buy", "c": "Solid growth, upside to target", "cn": "Solide groei, ruimte tot koersdoel"},
      {"t": "WMT", "n": "Walmart", "s": "Consumer Staples", "ccy": "USD", "p": 125.92, "m3": 135.16, "m1": 135.16, "wk": 2.3, "pe": 41.9, "pet": 45.63, "mg": 3.0, "om": 3.94, "r": "Buy", "c": "Mixed: several warning signs", "cn": "Gemengd: meerdere waarschuwingen"},
      {"t": "XOM", "n": "ExxonMobil", "s": "Energy", "ccy": "USD", "p": 181.7, "m3": 188.5, "m1": 188.5, "wk": -3.1, "pe": 12.71, "pet": 18.73, "mg": 10.46, "om": 13.11, "r": "Buy", "c": "Solid growth, limited upside", "cn": "Solide groei, beperkte ruimte"}
    ]
  };

  var insSort = { key:'apprank', dir:'desc' };
  var insFavOnly = false;
  var insSector = '';
  var insList = 'sp100';
  function insInList(s){ return (s.l || ['sp100','sp500']).indexOf(insList) !== -1; }
  var INS_RATING_RANK = { 'Strong Buy':4, 'Buy':3, 'Hold':2, 'Sell':1 };
  var INS_APP_RANK = { 'Very strong':4, 'Strong':3, 'Neutral':2, 'Weak':1 };
  var INS_APP_NL = { 'Very strong':'Zeer sterk', 'Strong':'Sterk', 'Neutral':'Neutraal', 'Weak':'Zwak' };
  function insAppLabel(r){ return state.lang === 'nl' ? (INS_APP_NL[r] || r) : r; }
  function INS_OUTLOOK_RANK(c){
    if(!c) return null;
    if(c.indexOf('Strong') === 0) return 6;
    if(c.indexOf('Solid') === 0) return 5;
    if(c.indexOf('Moderate') === 0) return 4;
    if(c.indexOf('Flat') === 0) return 3;
    if(c.indexOf('Mixed') === 0) return 2;
    return 1;
  }
  var INS_SECTOR_NL = { 'Information Technology':'Informatietechnologie', 'Health Care':'Gezondheidszorg', 'Financials':'Financi\u00eble sector', 'Consumer Discretionary':'Cyclische consumptie', 'Consumer Staples':'Basisconsumptie', 'Industrials':'Industrie', 'Energy':'Energie', 'Utilities':'Nutsbedrijven', 'Communication Services':'Communicatie', 'Real Estate':'Vastgoed', 'Materials':'Materialen', 'World':'Wereld', 'US stocks':'Amerikaanse aandelen', 'Europe':'Europa', 'Emerging markets':'Opkomende markten', 'Technology & AI':'Technologie & AI', 'Defense':'Defensie', 'Metals & mining':'Metalen & mijnbouw', 'Precious metals':'Edelmetalen' };
  function insSectorLabel(s){ return state.lang === 'nl' ? (INS_SECTOR_NL[s] || s) : s; }

  function insFmtEur(v){ return '€' + Math.round(v).toLocaleString('en-US'); }
  function insPill(text, cls){ return '<span class="ins-pill ' + cls + '">' + text + '</span>'; }
  function insNa(){ return '<span class="ins-na">—</span>'; }
  function insDropCls(v){ return v >= -10 ? 'good' : (v >= -30 ? 'warn' : 'bad'); }
  function insWeekCls(v){ return v >= 2 ? 'good' : (v > -2 ? 'warn' : 'bad'); }
  function insMonthCls(v){ return v >= 5 ? 'good' : (v > -5 ? 'warn' : 'bad'); }
  function insPeCls(v){ return v <= 15 ? 'good' : (v <= 30 ? 'warn' : 'bad'); }
  function insMarginCls(v){ return v >= 15 ? 'good' : (v >= 5 ? 'warn' : 'bad'); }
  function insSigned(v){ var r = Math.round(v); return (r > 0 ? '+' : (r < 0 ? '−' : '')) + Math.abs(r) + '%'; }

  // App rating: own rule set (3yr drop, forward P/E, net margin, outlook)
  function insAppRating(s, drop3){
    if(drop3 === null || s.pe === null || s.pe === undefined || s.mg === null || s.mg === undefined) return null;
    var strong = s.c === 'Strong earnings growth expected';
    if(strong && drop3 <= -30 && s.pe < 20 && s.mg > 20) return 'Very strong';
    if(strong && drop3 <= -20 && s.pe < 25 && s.mg > 15) return 'Strong';
    if(!strong && drop3 >= -10 && s.pe > 30) return 'Weak';
    return 'Neutral';
  }
  function insAppCls(r){ return (r === 'Very strong' || r === 'Strong') ? 'good' : (r === 'Neutral' ? 'neu' : 'bad'); }

  function insRows(){
    var fav = state.favorites || [];
    var list = INSIGHTS_DATA.stocks.filter(function(s){ return insInList(s) && (!insSector || s.s === insSector); });
    var rows = list.map(function(s){
      var fx = GUIDE_FX[s.ccy] || null;
      var eur = function(v){ return (v === null || v === undefined || !fx) ? null : v / fx; };
      var o = {
        s:s, fav:fav.indexOf(s.t) !== -1,
        price:eur(s.p), max3:eur(s.m3), max1:eur(s.m1), min3:eur(s.n3), min1:eur(s.n1),
        drop3:((s.m3 && s.p) ? (s.p / s.m3 - 1) * 100 : null),
        drop1:((s.m1 && s.p) ? (s.p / s.m1 - 1) * 100 : null),
        up1:((s.n1 && s.p) ? (s.p / s.n1 - 1) * 100 : null),
        week:(typeof s.wk === 'number' ? s.wk : null),
        eps:((s.pet && s.p && fx) ? s.p / fx / s.pet : null),
        rev:((typeof s.rev === 'number' && s.rev > 0 && (GUIDE_FX[s.fcy || s.ccy] || null)) ? s.rev / GUIDE_FX[s.fcy || s.ccy] : null)
      };
      o.app = insAppRating(s, o.drop3);
      o.pe = (typeof s.pe === 'number' && s.pe > 0) ? s.pe : null;
      o.pet = (typeof s.pet === 'number' && s.pet > 0) ? s.pet : null;
      o.mg = (typeof s.mg === 'number') ? s.mg : null;
      o.om = (typeof s.om === 'number') ? s.om : null;
      o.rating = INS_RATING_RANK[s.r] || null;
      o.apprank = o.app ? INS_APP_RANK[o.app] : null;
      o.outlook = INS_OUTLOOK_RANK(s.c);
      o.mo = (typeof s.mo === 'number') ? s.mo : null;
      o.accr = ({ 'Acc':2, 'Dist':1, 'None':0 })[s.acc];
      if(o.accr === undefined) o.accr = null;
      o.r1 = (typeof s.r1 === 'number') ? s.r1 : null;
      o.r3 = (typeof s.r3 === 'number') ? s.r3 : null;
      o.w5 = (typeof s.w5 === 'number') ? s.w5 : null;
      return o;
    });
    if(insFavOnly) rows = rows.filter(function(r){ return r.fav; });
    rows.sort(function(a, b){
      if(insSort.key === 'name') return a.s.n.localeCompare(b.s.n) * (insSort.dir === 'asc' ? 1 : -1);
      var va = a[insSort.key], vb = b[insSort.key];
      if(va === null && vb === null) return (b.price !== null ? 1 : 0) - (a.price !== null ? 1 : 0);
      if(va === null) return 1;
      if(vb === null) return -1;
      var isDrop = insSort.key.indexOf('drop') === 0;
      var asc = isDrop ? (insSort.dir === 'desc') : (insSort.dir === 'asc');
      var d = asc ? va - vb : vb - va;
      if(d === 0 && insSort.key === 'apprank'){
        var da = (a.drop3 === null || a.drop3 === undefined) ? 0 : a.drop3, db = (b.drop3 === null || b.drop3 === undefined) ? 0 : b.drop3;
        return da - db;
      }
      return d;
    });
    return rows;
  }

  var INS_SORT_THS = [
    ['ins-th-name','name','insights.th.stock'],['ins-th-price','price','insights.th.price'],
    ['ins-th-max1','max1','insights.th.max1'],['ins-th-max3','max3','insights.th.max3'],
    ['ins-th-min1','min1','insights.th.min1'],['ins-th-min3','min3','insights.th.min3'],
    ['ins-th-drop1','drop1','insights.th.drop1'],['ins-th-drop3','drop3','insights.th.drop3'],
    ['ins-th-week','week','insights.th.week'],['ins-th-up1','up1','insights.th.up1'],['ins-th-pe','pe','insights.th.pe'],['ins-th-pet','pet','insights.th.pet'],
    ['ins-th-mg','mg','insights.th.margin'],['ins-th-om','om','insights.th.opm'],['ins-th-rev','rev','insights.th.rev'],['ins-th-eps','eps','insights.th.eps'],
    ['ins-th-rating','rating','insights.th.rating'],['ins-th-app','apprank','insights.th.apprating'],
    ['ins-th-outlook','outlook','insights.th.outlook'],
    ['ins-th-mo','mo','insights.th.mo'],['ins-th-acc','accr','insights.th.acc'],['ins-th-r1','r1','insights.th.r1'],
    ['ins-th-r3','r3','insights.th.r3'],['ins-th-top5','w5','insights.th.top5']
  ];

  var INS_NAME_EXC = { 'eli lilly':'Lilly', 'bank of america':'BofA', 'taiwan semiconductor':'TSMC', 'berkshire hathaway':'Berkshire',
    'advanced micro devices':'AMD', 'meta platforms':'Meta', 'jpmorgan chase':'JPMorgan', 'johnson & johnson':'J&J', 'johnson &':'J&J',
    'novo nordisk':'Novo', 'sk hynix':'SK Hynix', 'palo alto':'Palo Alto', 'wheaton precious':'Wheaton', 'newmont corp':'Newmont',
    'agnico eagle':'Agnico', 'texas instruments':'TI', 'applied materials':'AMAT', 'lam research':'Lam', 'lockheed martin':'Lockheed',
    'rtx corp':'RTX', 'northrop grumman':'Northrop', 'general dynamics':'GD', 'l3harris technologies':'L3Harris', 'rolls-royce holdings':'Rolls-Royce' };
  function insFirstWord(n){
    var full = String(n || '').trim();
    var low = full.toLowerCase();
    var keys = Object.keys(INS_NAME_EXC);
    for(var i = 0; i < keys.length; i++){ if(low.indexOf(keys[i]) === 0) return INS_NAME_EXC[keys[i]]; }
    var w = full.split(/[\s,]+/)[0] || full;
    return w.replace(/\.com$/i, '').replace(/[.,]+$/, '');
  }
  // return colours: green from +10%, red below 0%
  function insRetCls(v){ return v >= 10 ? 'good' : (v >= 0 ? 'warn' : 'bad'); }

  var pendingInsView = null;
  function setInsView(v){
    var tv = document.getElementById('ins-table-view'), bv = document.getElementById('ins-big-view');
    if(tv) tv.classList.toggle('hidden', v !== 'table');
    if(bv) bv.classList.toggle('hidden', v !== 'big');
    var tt = document.getElementById('ins-tab-table'), tb = document.getElementById('ins-tab-big');
    if(tt) tt.classList.toggle('active', v === 'table');
    if(tb) tb.classList.toggle('active', v === 'big');
    document.body.classList.toggle('ins-open', v === 'table' && currentScreenTarget === 'insights');
    if(v === 'big'){ try{ renderBiggest(); }catch(e){} }
    window.scrollTo(0, 0);
  }

  function renderInsights(){
    var body = document.getElementById('ins-body');
    if(!body) return;
    try{ renderFavChanges(); }catch(e){}
    var d = new Date(INSIGHTS_DATA.asof + 'T12:00:00');
    var dateStr = d.toLocaleDateString(state.lang === 'nl' ? 'nl-NL' : 'en-GB', { day:'numeric', month:'short', year:'numeric' });
    document.getElementById('ins-asof').textContent = t('insights.asof').replace('{date}', dateStr).replace('{n}', INSIGHTS_DATA.stocks.filter(insInList).length).replace('{m}', INSIGHTS_DATA.stocks.filter(function(s){ return insInList(s) && s.p !== null; }).length);
    var sel = document.getElementById('ins-sector');
    if(sel){
      var secs = [];
      INSIGHTS_DATA.stocks.forEach(function(s){ if(insInList(s) && secs.indexOf(s.s) === -1) secs.push(s.s); });
      secs.sort(function(x, y){ return insSectorLabel(x).localeCompare(insSectorLabel(y)); });
      sel.innerHTML = '';
      var o0 = document.createElement('option'); o0.value = ''; o0.textContent = t(insList === 'etf' ? 'insights.allCats' : 'insights.allSectors'); sel.appendChild(o0);
      secs.forEach(function(sc){ var o = document.createElement('option'); o.value = sc; o.textContent = insSectorLabel(sc); sel.appendChild(o); });
      if(secs.indexOf(insSector) === -1) insSector = '';
      sel.value = insSector;
    }
    var wrapEl = document.querySelector('.ins-wrap');
    if(wrapEl) wrapEl.classList.toggle('etf-mode', insList === 'etf');
    var rows = insRows();
    var head = document.getElementById('ins-head');
    var peCell = function(v){ return (v === null || v <= 0) ? insNa() : insPill(String(Math.round(v)), insPeCls(v)); };
    var mCell = function(v){ return v === null ? insNa() : insPill(Math.round(v) + '%', insMarginCls(v)); };
    var money = function(v){ return v === null ? insNa() : insFmtEur(v); };
    var pc = function(v, fn){ return v === null ? insNa() : insPill(insSigned(v), fn(v)); };
    // one entry per metric: each metric is a ROW, each company a COLUMN
    var maxRev = 1; rows.forEach(function(r){ if(r.rev && r.rev > maxRev) maxRev = r.rev; });
    var METRICS = [
      ['ins-th-app','apprank','eq',null,function(r){ return r.app ? insPill(insAppLabel(r.app), insAppCls(r.app)) : insNa(); }],
      ['ins-th-rating','rating','eq',null,function(r){ return r.s.r || insNa(); }],
      ['ins-th-price','price',null,null,function(r){ return money(r.price); }],
      ['ins-th-drop1','drop1',null,null,function(r){ return pc(r.drop1, insDropCls); }],
      ['ins-th-up1','up1','eq',null,function(r){ return pc(r.up1, insRetCls); }],
      ['ins-th-drop3','drop3',null,null,function(r){ return pc(r.drop3, insDropCls); }],
      ['ins-th-week','week',null,null,function(r){ return pc(r.week, insWeekCls); }],
      ['ins-th-mo','mo','etf',null,function(r){ return pc(r.mo, insMonthCls); }],
      ['ins-th-pe','pe','eq',null,function(r){ return peCell(r.s.pe); }],
      ['ins-th-pet','pet','eq',null,function(r){ return peCell(r.s.pet); }],
      ['ins-th-mg','mg','eq',null,function(r){ return mCell(r.s.mg); }],
      ['ins-th-om','om','eq',null,function(r){ return mCell(r.s.om); }],
      ['ins-th-eps','eps','eq',null,function(r){ return r.eps === null ? insNa() : insFmtEur(r.eps); }],
      ['ins-th-rev','rev','eq',null,function(r){ return r.rev === null ? insNa() : (r.rev >= 100 ? Math.round(r.rev) : Math.round(r.rev * 10) / 10).toLocaleString(state.lang === 'nl' ? 'nl-NL' : 'en-GB'); }],
      ['ins-th-outlook','outlook','eq','ins-comment',function(r){ return (state.lang === 'nl' ? r.s.cn : r.s.c) || insNa(); }],
      ['ins-th-acc','accr','etf',null,function(r){ var s = r.s; return s.acc ? insPill(t('insights.acc.' + s.acc), s.acc === 'Acc' ? 'good' : (s.acc === 'Dist' ? 'warn' : 'neu')) : insNa(); }],
      ['ins-th-r1','r1','etf',null,function(r){ return pc(r.r1, insRetCls); }],
      ['ins-th-r3','r3','etf',null,function(r){ return pc(r.r3, insRetCls); }],
      ['ins-th-top5','w5','etf','ins-top5',function(r){ var s = r.s; return (s.h5 && s.h5.length) ? (s.h5.map(insFirstWord).join('<br>') + (r.w5 === null ? '' : '<br>' + insPill(Math.round(r.w5) + '%', 'neu'))) : insNa(); }]
    ];
    if(head){
      var htr = document.createElement('tr');
      var corner = document.createElement('th');
      corner.className = 'ins-corner ins-sortable'; corner.id = 'ins-th-name'; corner.setAttribute('data-sk', 'name');
      htr.appendChild(corner);
      rows.forEach(function(r){
        var s = r.s, th = document.createElement('th');
        th.className = 'ins-co';
        th.innerHTML = '<button class="ins-star' + (r.fav ? ' on' : '') + '" data-t="' + s.t + '" aria-label="favorite">' + (r.fav ? '★' : '☆') + '</button><span class="ins-stock-link" data-t="' + s.t + '">' + s.n + '</span>';
        htr.appendChild(th);
      });
      head.innerHTML = '';
      head.appendChild(htr);
    }
    body.innerHTML = '';
    METRICS.forEach(function(m){
      var tr = document.createElement('tr');
      if(m[2]) tr.setAttribute('data-grp', m[2]);
      if(['ins-th-price','ins-th-pe','ins-th-mg','ins-th-outlook'].indexOf(m[0]) !== -1) tr.className = 'ins-gstart';
      if(m[0] === 'ins-th-app') tr.className = 'ins-hero';
      var rh = document.createElement('th');
      rh.className = 'ins-rowh ins-sortable'; rh.id = m[0]; rh.setAttribute('data-sk', m[1]);
      tr.appendChild(rh);
      rows.forEach(function(r){
        var td = document.createElement('td');
        if(m[3]) td.className = m[3];
        td.innerHTML = m[4](r);
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
    var lg = document.getElementById('ins-legend'), lgb = document.getElementById('ins-legend-toggle');
    if(lg && lgb) lgb.textContent = t(lg.classList.contains('hidden') ? 'playdata.showExplanation' : 'playdata.hideExplanation');
    try{ applyInsFocus(); }catch(e){}
    var empty = document.getElementById('ins-empty');
    if(empty) empty.classList.toggle('hidden', rows.length > 0 || !insFavOnly);
    var lsel = document.getElementById('ins-list-select'); if(lsel) lsel.value = insList;
    var fb = document.getElementById('ins-fav-only'); if(fb) fb.classList.toggle('active', insFavOnly);
    INS_SORT_THS.forEach(function(p){
      var th = document.getElementById(p[0]); if(!th) return;
      th.classList.toggle('on', insSort.key === p[1]);
      var arrow = insSort.key === p[1] ? (insSort.dir === 'desc' ? ' ↓' : ' ↑') : '';
      th.textContent = t(p[2]) + arrow;
      if(p[0] === 'ins-th-name'){
        var ib = document.createElement('span');
        ib.className = 'ins-info'; ib.setAttribute('role', 'button'); ib.setAttribute('tabindex', '0'); ib.setAttribute('aria-label', 'Info'); ib.textContent = 'i';
        var openInfo = function(e){ e.stopPropagation(); e.preventDefault(); openPlayModal('<h3 style="margin:0 0 8px;">' + t('insights.info.title') + '</h3>' + t('insights.info.body')); };
        ib.addEventListener('click', openInfo);
        ib.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' ') openInfo(e); });
        th.insertBefore(ib, th.firstChild);
      }
    });
  }


  // ---- Table search + highlights popup ----
  function insHealthText(s){
    var nl = state.lang === 'nl', mg = (typeof s.mg === 'number') ? s.mg : null;
    if(mg === null) return nl ? 'Nog geen cijfers beschikbaar.' : 'No figures available yet.';
    var m = Math.round(mg);
    if(mg < 0) return nl ? ('Zwak (verliesgevend, nettomarge ongeveer ' + m + '%).') : ('Weak (loss-making, net margin about ' + m + '%).');
    if(mg < 5) return nl ? ('Matig (nettomarge slechts ongeveer ' + m + '%).') : ('Fragile (net margin only about ' + m + '%).');
    if(mg < 15) return nl ? ('Redelijk (nettomarge ongeveer ' + m + '%).') : ('Fair (net margin about ' + m + '%).');
    return nl ? ('Gezond (nettomarge ongeveer ' + m + '%).') : ('Healthy (net margin about ' + m + '%).');
  }
  function insPriceText(s, drop){
    var nl = state.lang === 'nl';
    if(drop === null) return nl ? 'Nog geen koersgegevens beschikbaar.' : 'No price data available yet.';
    var d = Math.abs(Math.round(drop)), pe = (typeof s.pe === 'number' && s.pe > 0) ? Math.round(s.pe) : null;
    var peTxt = pe === null ? '' : (nl ? (', K/W ' + pe) : (', P/E ' + pe));
    if(drop <= -30) return (nl ? ('Laag (' + d + '% onder het 3-jaarshoogtepunt') : ('Low (' + d + '% below its 3-year high')) + peTxt + ').';
    if(drop <= -10) return (nl ? ('Gemiddeld (' + d + '% onder het 3-jaarshoogtepunt') : ('Medium (' + d + '% below its 3-year high')) + peTxt + ').';
    return (nl ? ('Hoog (slechts ' + d + '% onder het 3-jaarshoogtepunt') : ('High (only ' + d + '% below its 3-year high')) + peTxt + ').';
  }
  var CO_DESC = { en:{
    'AAPL':'Makes the iPhone, Mac and other devices, plus services like the App Store.',
    'MSFT':'Software and cloud company behind Windows, Office and Azure.',
    'GOOGL':'Owns Google Search, YouTube and Android; earns mostly from advertising.',
    'AMZN':'Online store and the cloud platform Amazon Web Services.',
    'NVDA':'Designs the chips that power AI and graphics.',
    'META':'Owns Facebook, Instagram and WhatsApp; earns mostly from advertising.',
    'TSLA':'Builds electric cars and energy storage.',
    'BRK.B':'Holding company of Warren Buffett: insurance plus many businesses and stakes.',
    'JPM':'The largest US bank, serving consumers, companies and investors.',
    'V':'Runs a global card payment network.',
    'MA':'Runs a global card payment network.',
    'JNJ':'Health care group: medicines and medical devices.',
    'PG':'Makes household brands like Pampers, Gillette and Ariel.',
    'KO':'Makes and sells Coca-Cola and other soft drinks.',
    'PEP':'Drinks and snacks: Pepsi, Lay\u2019s, Doritos and more.',
    'WMT':'The world\u2019s largest retailer, with supermarkets and online sales.',
    'COST':'Warehouse stores where members buy in bulk at low prices.',
    'HD':'Largest US chain for home improvement and DIY.',
    'DIS':'Film, streaming and theme parks: Disney, Pixar, Marvel.',
    'NFLX':'Streaming service for series and films.',
    'NKE':'Sells sportswear and sneakers worldwide.',
    'MCD':'Fast-food chain, mostly run by franchisees.',
    'SBUX':'Coffee shop chain with thousands of stores worldwide.',
    'XOM':'Oil and gas company, one of the largest in the world.',
    'CVX':'Oil and gas company active worldwide.',
    'PFE':'Pharma company making medicines and vaccines.',
    'MRK':'Pharma company making medicines and vaccines.',
    'ABBV':'Pharma company known for Humira and other specialty drugs.',
    'UNH':'Largest US health insurer, plus health care services.',
    'LLY':'Pharma company known for diabetes and weight-loss drugs.',
    'ORCL':'Database and business software, plus cloud services.',
    'ADBE':'Software for creative work: Photoshop, Acrobat and more.',
    'CRM':'Cloud software for managing customers and sales.',
    'INTC':'Makes computer processors and chips.',
    'AMD':'Makes processors and graphics chips for PCs and data centers.',
    'CSCO':'Network equipment and security for the internet.',
    'IBM':'IT services, hybrid cloud and enterprise software.',
    'BAC':'Major US bank for consumers and companies.',
    'WFC':'Major US bank, strong in home loans and consumer banking.',
    'GS':'Investment bank: trading, deals and wealth management.',
    'T':'Telecom company: mobile, internet and fiber in the US.',
    'VZ':'Telecom company: mobile and internet in the US.',
    'BA':'Builds airplanes, defense and space systems.',
    'CAT':'Builds construction and mining machines.',
    'GE':'Makes jet engines and aerospace equipment.',
    'MMM':'Industrial group: tapes, adhesives, Post-it and safety products.',
    'HON':'Industrial technology: aerospace, buildings and automation.',
    'UPS':'Global package delivery and logistics.',
    'AMGN':'Biotech company making medicines for serious diseases.',
    'TMO':'Supplies equipment and materials for labs and research.',
    'ABT':'Medical devices, diagnostics and nutrition products.',
    'LOW':'US chain for home improvement and DIY.',
    'TXN':'Makes analog chips used in cars, factories and devices.',
    'QCOM':'Designs chips and modems for smartphones.',
    'AVGO':'Makes chips and software for networks and data centers.',
    'PYPL':'Online payments: PayPal and Venmo.',
    'UBER':'Ride-hailing and food delivery app.',
    'ABNB':'Platform for renting out homes and stays.',
  }, nl:{
    'AAPL':'Maakt de iPhone, Mac en andere apparaten, plus diensten zoals de App Store.',
    'MSFT':'Software- en cloudbedrijf achter Windows, Office en Azure.',
    'GOOGL':'Eigenaar van Google Search, YouTube en Android; verdient vooral aan advertenties.',
    'AMZN':'Webwinkel en cloudplatform Amazon Web Services.',
    'NVDA':'Ontwerpt de chips voor AI en beeld.',
    'META':'Eigenaar van Facebook, Instagram en WhatsApp; verdient vooral aan advertenties.',
    'TSLA':'Bouwt elektrische auto\u2019s en energieopslag.',
    'BRK.B':'Holding van Warren Buffett: verzekeringen plus veel bedrijven en aandelenbelangen.',
    'JPM':'De grootste Amerikaanse bank voor consumenten, bedrijven en beleggers.',
    'V':'Beheert een wereldwijd netwerk voor kaartbetalingen.',
    'MA':'Beheert een wereldwijd netwerk voor kaartbetalingen.',
    'JNJ':'Zorgconcern: medicijnen en medische hulpmiddelen.',
    'PG':'Maakt huismerken zoals Pampers, Gillette en Ariel.',
    'KO':'Maakt en verkoopt Coca-Cola en andere frisdranken.',
    'PEP':'Dranken en snacks: Pepsi, Lay\u2019s, Doritos en meer.',
    'WMT':'De grootste retailer ter wereld, met supermarkten en online verkoop.',
    'COST':'Warenhuizen waar leden in bulk kopen voor lage prijzen.',
    'HD':'Grootste Amerikaanse keten voor klussen en bouwmaterialen.',
    'DIS':'Film, streaming en pretparken: Disney, Pixar, Marvel.',
    'NFLX':'Streamingdienst voor series en films.',
    'NKE':'Verkoopt wereldwijd sportkleding en sneakers.',
    'MCD':'Fastfoodketen, grotendeels gerund door franchisenemers.',
    'SBUX':'Koffieketen met duizenden winkels wereldwijd.',
    'XOM':'Olie- en gasbedrijf, een van de grootste ter wereld.',
    'CVX':'Olie- en gasbedrijf, wereldwijd actief.',
    'PFE':'Farmaceut die medicijnen en vaccins maakt.',
    'MRK':'Farmaceut die medicijnen en vaccins maakt.',
    'ABBV':'Farmaceut, bekend van Humira en andere gespecialiseerde medicijnen.',
    'UNH':'Grootste Amerikaanse zorgverzekeraar, plus zorgdiensten.',
    'LLY':'Farmaceut, bekend van diabetes- en afslankmedicijnen.',
    'ORCL':'Database- en bedrijfssoftware, plus clouddiensten.',
    'ADBE':'Software voor creatief werk: Photoshop, Acrobat en meer.',
    'CRM':'Cloudsoftware voor klant- en salesbeheer.',
    'INTC':'Maakt processors en chips voor computers.',
    'AMD':'Maakt processors en grafische chips voor pc\u2019s en datacenters.',
    'CSCO':'Netwerkapparatuur en beveiliging voor het internet.',
    'IBM':'IT-diensten, hybride cloud en bedrijfssoftware.',
    'BAC':'Grote Amerikaanse bank voor consumenten en bedrijven.',
    'WFC':'Grote Amerikaanse bank, sterk in hypotheken en retailbankieren.',
    'GS':'Investeringsbank: handel, overnames en vermogensbeheer.',
    'T':'Telecombedrijf: mobiel, internet en glasvezel in de VS.',
    'VZ':'Telecombedrijf: mobiel en internet in de VS.',
    'BA':'Bouwt vliegtuigen, defensie- en ruimtevaartsystemen.',
    'CAT':'Bouwt machines voor bouw en mijnbouw.',
    'GE':'Maakt vliegtuigmotoren en luchtvaartapparatuur.',
    'MMM':'Industrieel concern: tape, lijm, Post-it en veiligheidsproducten.',
    'HON':'Industri\u00eble technologie: luchtvaart, gebouwen en automatisering.',
    'UPS':'Wereldwijde pakketbezorging en logistiek.',
    'AMGN':'Biotechbedrijf dat medicijnen maakt voor ernstige ziektes.',
    'TMO':'Levert apparatuur en materialen voor labs en onderzoek.',
    'ABT':'Medische hulpmiddelen, diagnostiek en voedingsproducten.',
    'LOW':'Amerikaanse keten voor klussen en bouwmaterialen.',
    'TXN':'Maakt analoge chips voor auto\u2019s, fabrieken en apparaten.',
    'QCOM':'Ontwerpt chips en modems voor smartphones.',
    'AVGO':'Maakt chips en software voor netwerken en datacenters.',
    'PYPL':'Online betalen: PayPal en Venmo.',
    'UBER':'App voor taxiritten en maaltijdbezorging.',
    'ABNB':'Platform voor het verhuren van huizen en verblijven.',
  } };
  function openSotd(tk){
    var s = INSIGHTS_DATA.stocks.filter(function(x){ return x.t === tk; })[0]; if(!s) return;
    closeInsChart();
    var nl = state.lang === 'nl', fx = GUIDE_FX[s.ccy] || null;
    var drop = (s.m3 && s.p) ? (s.p / s.m3 - 1) * 100 : null, app = insAppRating(s, drop), mg = (typeof s.mg === 'number') ? s.mg : null;
    var hv = mg === null ? null : (mg < 0 ? [nl ? 'Zwak' : 'Weak', 'bad'] : (mg < 5 ? [nl ? 'Matig' : 'Fragile', 'warn'] : (mg < 15 ? [nl ? 'Redelijk' : 'Fair', 'warn'] : [nl ? 'Gezond' : 'Healthy', 'good'])));
    var pv = drop === null ? null : (drop <= -30 ? [nl ? 'Laag' : 'Low', 'good'] : (drop <= -10 ? [nl ? 'Gemiddeld' : 'Medium', 'warn'] : [nl ? 'Hoog' : 'High', 'bad']));
    var ol = nl ? s.cn : s.c;
    var ov = document.createElement('div'); ov.className = 'ins-chart-overlay';
    ov.innerHTML = '<div class="ins-chart-card sotd-card"><button class="ins-chart-close" aria-label="close">\u00d7</button>' +
      '<div class="sotd-kicker"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/></svg><span></span></div>' +
      '<div class="ins-chart-name"></div><div class="ins-chart-sub"></div><p class="sotd-about"></p>' +
      '<div class="sotd-spark"></div><div class="sotd-cap"></div><div class="sotd-rows"></div></div>';
    ov.addEventListener('click', function(e){ if(e.target === ov || (e.target.classList && e.target.classList.contains('ins-chart-close'))) closeInsChart(); });
    document.body.appendChild(ov); insChartEl = ov;
    ov.querySelector('.sotd-kicker span').textContent = t('sotd.label');
    ov.querySelector('.ins-chart-name').textContent = s.n;
    ov.querySelector('.ins-chart-sub').textContent = s.t + ' \u00b7 ' + insSectorLabel(s.s);
    var about = (CO_DESC[nl ? 'nl' : 'en'] || {})[s.t], ap = ov.querySelector('.sotd-about');
    if(about) ap.textContent = about; else ap.parentNode.removeChild(ap);
    ov.querySelector('.sotd-cap').innerHTML = (s.p && fx ? '<b>' + insFmtEur(s.p / fx) + '</b>' : '') + (drop === null ? '' : ' ' + insPill(insSigned(drop), insDropCls(drop)) + ' <span>' + t('sotd.vs3') + '</span>');
    var rows = ov.querySelector('.sotd-rows');
    var row = function(label, pill){ return pill ? '<div><span>' + label + '</span>' + pill + '</div>' : ''; };
    rows.innerHTML = row(t('sotd.score'), app ? insPill(insAppLabel(app), insAppCls(app)) : '') + row(t('sotd.status'), hv ? insPill(hv[0], hv[1]) : '') + row(t('sotd.price'), pv ? insPill(pv[0], pv[1]) : '') + row(t('sotd.outlook'), ol ? '<em class="sotd-ol"></em>' : '');
    var olEl = ov.querySelector('.sotd-ol'); if(olEl) olEl.textContent = ol;
    var sp = ov.querySelector('.sotd-spark');
    insLoadHistory().then(function(all){
      if(insChartEl !== ov) return;
      var hs = all[tk];
      if(!hs || !hs.v || hs.v.length < 5){ sp.parentNode.removeChild(sp); return; }
      var vals = hs.v, mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals), W = 300, H = 64, pad = 4;
      if(mx === mn){ mx += 1; mn -= 1; }
      var pts = vals.map(function(v, i){ return (pad + (W - 2 * pad) * i / (vals.length - 1)).toFixed(1) + ',' + (pad + (H - 2 * pad) * (1 - (v - mn) / (mx - mn))).toFixed(1); });
      var last = pts[pts.length - 1].split(',');
      sp.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" role="img"><defs><linearGradient id="sotdg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b72f0" stop-opacity=".35"/><stop offset="1" stop-color="#6b72f0" stop-opacity="0"/></linearGradient></defs><path d="M' + pts.join(' L') + ' L' + (W - pad) + ',' + H + ' L' + pad + ',' + H + ' Z" fill="url(#sotdg)"/><path d="M' + pts.join(' L') + '" fill="none" stroke="#6b72f0" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><i class="sotd-dot" style="left:' + (parseFloat(last[0]) / W * 100) + '%;top:' + (parseFloat(last[1]) / H * 100) + '%"></i>';
      sp.title = t('sotd.chart3'); sp.style.cursor = 'pointer';
      sp.addEventListener('click', function(){ openInsChart(tk); });
    });
    var lhk = document.createElement('button'); lhk.type = 'button'; lhk.className = 'learn-hook';
    lhk.textContent = t('hook.numbers', { section:sectionTitle(2) });
    lhk.addEventListener('click', function(){ closeInsChart(); goLearnSection(2); });
    ov.querySelector('.ins-chart-card').appendChild(lhk);
  }
  function openInsHighlights(tk, opts){
    var s = INSIGHTS_DATA.stocks.filter(function(x){ return x.t === tk; })[0];
    if(!s) return;
    closeInsChart();
    var fx = GUIDE_FX[s.ccy] || null;
    var drop = (s.m3 && s.p) ? (s.p / s.m3 - 1) * 100 : null;
    var app = insAppRating(s, drop);
    var ov = document.createElement('div');
    ov.className = 'ins-chart-overlay';
    ov.innerHTML = '<div class="ins-chart-card ins-hl-card"><button class="ins-chart-close" aria-label="close">\u00d7</button>' +
      '<div class="ins-chart-name"></div><div class="ins-chart-sub"></div><div class="ins-hl-grid"></div><p class="ins-hl-txt"></p><p class="ins-hl-txt"></p><p class="ins-hl-txt"></p></div>';
    ov.addEventListener('click', function(e){ if(e.target === ov || (e.target.classList && e.target.classList.contains('ins-chart-close'))) closeInsChart(); });
    document.body.appendChild(ov);
    insChartEl = ov;
    ov.querySelector('.ins-chart-name').textContent = s.n;
    ov.querySelector('.ins-chart-sub').textContent = s.t + ' \u00b7 ' + insSectorLabel(s.s);
    var about = (CO_DESC[state.lang === 'nl' ? 'nl' : 'en'] || {})[s.t];
    if(about){ var ab = document.createElement('p'); ab.className = 'ins-hl-about'; ab.textContent = about; ov.querySelector('.ins-chart-sub').insertAdjacentElement('afterend', ab); }
    var grid = ov.querySelector('.ins-hl-grid');
    var cell = function(label, val){ return '<div><span class="ins-hl-k">' + label + '</span><span class="ins-hl-v">' + val + '</span></div>'; };
    grid.innerHTML = cell(t('insights.pop.app'), app ? insPill(insAppLabel(app), insAppCls(app)) : insNa()) +
      cell(t('insights.pop.price'), (s.p && fx) ? insFmtEur(s.p / fx) : insNa()) +
      cell(t('insights.pop.drop'), drop === null ? insNa() : insPill(insSigned(drop), insDropCls(drop)));
    var ps = ov.querySelectorAll('.ins-hl-txt');
    ps[0].innerHTML = '<b>' + t('insights.pop.health') + ':</b> ' + insHealthText(s);
    ps[1].innerHTML = '<b>' + t('insights.pop.value') + ':</b> ' + insPriceText(s, drop);
    var olTxt = (state.lang === 'nl' ? s.cn : s.c);
    if(olTxt){ ps[2].innerHTML = '<b>' + t('insights.th.outlook') + ':</b> '; ps[2].appendChild(document.createTextNode(olTxt + '.')); } else { ps[2].parentNode.removeChild(ps[2]); }
    var lhk = document.createElement('button');
    lhk.type = 'button'; lhk.className = 'learn-hook';
    lhk.textContent = t('hook.numbers', { section:sectionTitle(2) });
    lhk.addEventListener('click', function(){ closeInsChart(); goLearnSection(2); });
    ov.querySelector('.ins-chart-card').appendChild(lhk);
    if(!(opts && opts.sotd)){ var pd = document.createElement('p'); pd.className = 'mini-disc'; pd.textContent = t('disc.pop'); ov.querySelector('.ins-chart-card').appendChild(pd); }
  }
  var insFocusTk = null;
  function applyInsFocus(){
    var wrap = document.querySelector('.ins-wrap');
    if(wrap) wrap.querySelectorAll('.ins-hl').forEach(function(e){ e.classList.remove('ins-hl'); });
    if(!insFocusTk || !wrap) return;
    var link = wrap.querySelector('.ins-stock-link[data-t="' + insFocusTk.replace(/"/g, '') + '"]');
    if(!link) return;
    var th = link.closest('th'), idx = th.cellIndex;
    wrap.querySelectorAll('tr').forEach(function(tr){ var c = tr.cells[idx]; if(c) c.classList.add('ins-hl'); });
    wrap.scrollTop = 0;
    wrap.scrollLeft += th.getBoundingClientRect().left - wrap.getBoundingClientRect().left - 100;
  }
  function renderInsSearch(){
    var inp = document.getElementById('ins-search'), box = document.getElementById('ins-search-results');
    if(!inp || !box) return;
    var q = inp.value.trim().toLowerCase();
    box.innerHTML = '';
    if(!q){ box.classList.add('hidden'); return; }
    var seen = {}, hits = INSIGHTS_DATA.stocks.filter(function(s){
      if(s.l && s.l.indexOf('etf') !== -1 && s.l.length === 1) { /* ETFs are searchable too */ }
      var ok = s.n.toLowerCase().indexOf(q) !== -1 || s.t.toLowerCase().indexOf(q) !== -1;
      if(!ok || seen[s.t]) return false; seen[s.t] = 1; return true;
    });
    hits.sort(function(a, b){
      var sa = a.n.toLowerCase().indexOf(q) === 0 || a.t.toLowerCase() === q ? 0 : 1, sb = b.n.toLowerCase().indexOf(q) === 0 || b.t.toLowerCase() === q ? 0 : 1;
      if(sa !== sb) return sa - sb;
      return (b.p ? 1 : 0) - (a.p ? 1 : 0);
    });
    box.classList.remove('hidden');
    if(!hits.length){ var e = document.createElement('div'); e.className = 'ins-search-empty'; e.textContent = t('insights.noResult'); box.appendChild(e); return; }
    hits.slice(0, 6).forEach(function(s){
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ins-search-hit';
      b.innerHTML = '<span></span><em></em>';
      b.firstChild.textContent = s.n; b.lastChild.textContent = s.t;
      b.addEventListener('click', function(){
        inp.value = ''; renderInsSearch();
        insFocusTk = s.t;
        if(!insInList(s)) insList = (s.l && s.l[0]) || 'sp100';
        if(insSector && insSector !== s.s) insSector = '';
        if(insFavOnly && (state.favorites || []).indexOf(s.t) === -1) insFavOnly = false;
        renderInsights();
        openInsHighlights(s.t);
      });
      box.appendChild(b);
    });
  }
  (function(){
    var inp = document.getElementById('ins-search');
    if(inp) inp.addEventListener('input', renderInsSearch);
  })();

  function insSetSort(key){
    if(insSort.key === key) insSort.dir = insSort.dir === 'desc' ? 'asc' : 'desc';
    else insSort = { key:key, dir:'desc' };
    renderInsights();
  }

  (function(){
    var on = function(id, fn){ var el = document.getElementById(id); if(el) el.addEventListener('click', fn); };
    on('guide-tab-table', function(){ if(!guideUnlocked()){ showGuideLock('table'); return; } pendingInsView = 'table'; navigateTo('insights'); });
    on('guide-tab-big', function(){ pendingInsView = 'big'; navigateTo('insights'); });
    on('ins-tab-table', function(){ setInsView('table'); });
    on('ins-tab-big', function(){ setInsView('big'); });
    on('ins-tab-visual', function(){ navigateTo('guide'); });
    var secSel = document.getElementById('ins-sector');
    if(secSel) secSel.addEventListener('change', function(){ insSector = secSel.value; insFocusTk = null; renderInsights(); });
    var lsel2 = document.getElementById('ins-list-select');
    if(lsel2) lsel2.addEventListener('change', function(){ insList = lsel2.value; insSector = ''; insFocusTk = null; renderInsights(); });
    on('ins-fav-only', function(){ insFavOnly = !insFavOnly; insFocusTk = null; renderInsights(); });
    on('ins-tools-toggle', function(){
      var tl = document.getElementById('ins-tools'), tb = document.getElementById('ins-tools-toggle');
      var open = tl.classList.toggle('hidden') === false;
      tb.classList.toggle('open', open);
      tb.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    on('ins-legend-toggle', function(){
      var lg = document.getElementById('ins-legend');
      if(lg) lg.classList.toggle('hidden');
      renderInsights();
    });
    var tbl = document.querySelector('.ins-table');
    if(tbl) tbl.addEventListener('click', function(e){
      var tg = e.target;
      var lk = tg.closest ? tg.closest('.ins-stock-link') : null;
      if(lk){ openInsChart(lk.getAttribute('data-t')); return; }
      var b = tg.closest ? tg.closest('.ins-star') : null;
      if(b){
        var tk = b.getAttribute('data-t');
        if(!state.favorites) state.favorites = [];
        var i = state.favorites.indexOf(tk);
        if(i === -1) state.favorites.push(tk); else state.favorites.splice(i, 1);
        saveState();
        if(i === -1) awardBadge('first-fav', 350);
        renderInsights();
        return;
      }
      var sk = tg.closest ? tg.closest('[data-sk]') : null;
      if(!sk) return;
      var key = sk.getAttribute('data-sk');
      if(key === 'name'){ insSort = (insSort.key === 'name' && insSort.dir === 'asc') ? { key:'name', dir:'desc' } : { key:'name', dir:'asc' }; renderInsights(); }
      else insSetSort(key);
    });
  })();

  var GUIDE_FX = { EUR:1, USD:1.1216, CHF:0.9283 };

  // Daily refresh: data.json (written by the GitHub Action) overrides the embedded snapshot.
  // If it can't be loaded (offline, file://), the embedded INSIGHTS_DATA above is used.
  (function loadLiveData(){
    if(typeof fetch !== 'function') return;
    fetch('data.json?v=' + Date.now(), { cache:'no-store' })
      .then(function(r){ if(!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function(d){
        if(!d || !d.stocks || !d.stocks.length) return;
        INSIGHTS_DATA = { asof:d.asof, stocks:d.stocks };
        if(d.fx){ Object.keys(d.fx).forEach(function(k){ if(d.fx[k] > 0.3 && d.fx[k] < 3) GUIDE_FX[k] = d.fx[k]; }); }
        renderInsights();
        try{ renderBiggest(); }catch(e){}
        try{ renderGuide(); }catch(e){}
        try{ renderSotd(); }catch(e){}
        try{ renderFavChanges(); }catch(e){}
      })
      .catch(function(){});
  })();
  // Daily refresh of the Play charts: play.json (GitHub Action) = last 36 months per asset + 5-year max drawdown.
  (function loadPlayData(){
    if(typeof fetch !== 'function') return;
    fetch('play.json?v=' + Date.now(), { cache:'no-store' })
      .then(function(r){ if(!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function(d){
        if(!d || !d.series || !/^\d{4}-\d{2}$/.test(d.start || '')) return;
        var keys = Object.keys(PLAY_SERIES);
        for(var i = 0; i < keys.length; i++){
          var a = d.series[keys[i]];
          if(!a || a.length !== PLAY_N) return;
          for(var j = 0; j < a.length; j++){ if(!(a[j] > 0)) return; }
        }
        var y0 = parseInt(d.start.slice(0, 4), 10), m0 = parseInt(d.start.slice(5), 10);
        keys.forEach(function(k){
          var arr = PLAY_SERIES[k], src = d.series[k];
          arr.length = 0;
          src.forEach(function(v, j){
            var ix = y0 * 12 + (m0 - 1) + j;
            arr.push({ label:PLAY_MON[ix % 12] + ' ' + Math.floor(ix / 12), value:v });
          });
          if(d.dd && d.dd[k] > 0) PLAY_DD[k] = Math.round(d.dd[k]);
        });
        PLAY_START = { y:y0, m:m0 };
        populateMonthYearSelects(true);
        updateWhatIf();
        try{ updatePlayInfo(); }catch(e){}
      })
      .catch(function(){});
  })();
  var GUIDE_EXPL = {
    '0:UAA':  { en:'loss-making, net margin about -10%.', nl:'verliesgevend, nettomarge ongeveer -10%.' },
    '0:NKE':  { en:'profitable, but net margin only about 7%.', nl:'winstgevend, maar nettomarge slechts ongeveer 7%.' },
    '0:ITX':  { en:'healthy, net margin about 16%.', nl:'gezond, nettomarge ongeveer 16%.' },
    '1:HEIA': { en:'crowded beer market with many strong rivals.', nl:'drukke biermarkt met veel sterke concurrenten.' },
    '1:MNST': { en:'strong brand, but big drink rivals are catching up.', nl:'sterk merk, maar grote drankenconcurrenten komen dichterbij.' },
    '1:KO':   { en:'dominant global brand, hard to replace.', nl:'dominant wereldmerk, moeilijk te vervangen.' },
    '2:PG':   { en:'only modest growth expected, about 6%.', nl:'slechts matige groei verwacht, ongeveer 6%.' },
    '2:OR':   { en:'steady growth expected, about 10% more profit.', nl:'gestage groei verwacht, ongeveer 10% meer winst.' },
    '3:ITX':  { en:'price is already close to its 3-year high.', nl:'koers staat al dicht bij het 3-jaarshoogtepunt.' },
    '3:UNA':  { en:'near its 3-year high, limited room to recover.', nl:'dicht bij het 3-jaarshoogtepunt, beperkte ruimte voor herstel.' },
    '1:UNA':  { en:'many rivals in household goods, brands are easy to swap.', nl:'veel concurrenten in huishoudmerken, merken zijn makkelijk te wisselen.' },
    '3:KO':   { en:'price is already at its 3-year high, little room to recover.', nl:'koers staat al op het 3-jaarshoogtepunt, weinig ruimte voor herstel.' }
  };
  var GUIDE_COLORS = ['funnel-chip-bad','funnel-chip-warn','funnel-chip-good'];
  var guidePopEl = null, guidePopChip = null;

  function closeGuidePop(){
    if(guidePopEl && guidePopEl.parentNode) guidePopEl.parentNode.removeChild(guidePopEl);
    if(guidePopChip) guidePopChip.classList.remove('sel');
    guidePopEl = null; guidePopChip = null;
  }

  function showGuidePop(chip, name, learnIdx){
    var same = (guidePopChip === chip);
    closeGuidePop();
    if(same) return;
    var pop = document.createElement('div');
    pop.className = 'funnel-pop';
    pop.textContent = name;
    if(learnIdx !== undefined && learnIdx !== null){
      var lh = document.createElement('button');
      lh.type = 'button'; lh.className = 'learn-hook';
      lh.textContent = t('hook.guide', { section:sectionTitle(learnIdx) });
      lh.addEventListener('click', function(){ closeGuidePop(); goLearnSection(learnIdx); });
      pop.appendChild(lh);
    }
    document.body.appendChild(pop);
    var r = chip.getBoundingClientRect();
    var sx = window.pageXOffset || 0, sy = window.pageYOffset || 0;
    var left = r.left + sx + r.width/2 - pop.offsetWidth/2;
    left = Math.max(8 + sx, Math.min(left, sx + document.documentElement.clientWidth - pop.offsetWidth - 8));
    var top = r.top + sy - pop.offsetHeight - 8;
    if(r.top < pop.offsetHeight + 70) top = r.bottom + sy + 8;
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
    chip.classList.add('sel');
    guidePopEl = pop; guidePopChip = chip;
  }

  function makeGuideChip(stock, extraCls, popText, learnIdx){
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'funnel-chip' + (extraCls ? ' ' + extraCls : '');
    if(stock){
      b.textContent = stock.abbr;
      b.setAttribute('aria-label', stock.name);
      b.addEventListener('click', function(ev){ ev.stopPropagation(); showGuidePop(b, popText || stock.name, learnIdx); });
    } else {
      b.textContent = '\u2014';
      b.className += ' is-empty';
      b.tabIndex = -1;
    }
    return b;
  }

  function renderGuide(){
    closeGuidePop();
    try{ updateNudges(); }catch(e){}
    var sel = document.getElementById('guide-industry');
    var key = sel ? sel.value : 'consumer';
    var data = GUIDE_DATA[key] || null;
    var byAbbr = {}, elim = {};
    if(data){
      data.stocks.forEach(function(s){ s.dd = s.d || guideLiveD(s.t || s.abbr); byAbbr[s.abbr] = s; });
      data.steps.forEach(function(list, si){ list.forEach(function(a){ elim[a] = si + 1; }); });
    }
    function reasonFor(stepIdx, st){
      var ex = GUIDE_EXPL[stepIdx + ':' + st.abbr];
      return ex ? (state.lang === 'nl' ? ex.nl : ex.en) : guideReason(stepIdx, st.dd);
    }
    var top = document.getElementById('funnel-top');
    if(top){
      top.innerHTML = '';
      var none10 = [];
      for(var q = 0; q < 10; q++) none10.push(null);
      (data ? data.stocks : none10).forEach(function(st){
        var step = st ? elim[st.abbr] : 0;
        var chip = makeGuideChip(st, '', (st && step) ? (st.name + ' \u2014 ' + t('guide.outStep', { n:step }) + ': ' + reasonFor(step - 1, st)) : null, step ? GUIDE_LEARN[step - 1] : 2);
        top.appendChild(chip);
      });
    }
    for(var s = 0; s < 4; s++){
      (function(stepIdx){
        var el = document.getElementById('funnel-step-' + (stepIdx + 1));
        if(!el) return;
        el.innerHTML = '';
        if(!data){ for(var k = 0; k < 3; k++) el.appendChild(makeGuideChip(null, '')); return; }
        data.steps[stepIdx].forEach(function(a){
          var st = byAbbr[a];
          var chip = makeGuideChip(st, 'funnel-chip-bad is-x', st.name + ': ' + reasonFor(stepIdx, st), GUIDE_LEARN[stepIdx]);
          chip.textContent = '\u2715 ' + st.abbr;
          el.appendChild(chip);
        });
      })(s);
    }
    var fin = document.getElementById('funnel-final');
    if(fin){
      fin.innerHTML = '';
      (data ? data.finalists.map(function(a){ return byAbbr[a]; }) : [null, null, null]).forEach(function(st){
        var fpop = null;
        if(st && st.dd && st.dd.price != null){
          var dd = st.dd, below = dd.max ? Math.max(0, Math.round((1 - dd.price / dd.max) * 100)) : 0;
          fpop = t('guide.passed', { name:st.name }) + ' ' + t('guide.passedNums', { adv:dd.advice, out:t('guide.outlook.' + dd.outlook).toLowerCase(), m:Math.round(dd.margin), pe:(dd.pe ? Math.round(dd.pe) : 'n/a'), d:below });
        } else if(st){ fpop = t('guide.passed', { name:st.name }); }
        var fc = makeGuideChip(st, 'funnel-chip-final', fpop, 2);
        if(st) fc.textContent = '\u2713 ' + st.abbr;
        fin.appendChild(fc);
      });
    }

    var body = document.getElementById('guide-table-body');
    if(body){
      body.innerHTML = '';
      var rows = [];
      if(data){
        var seen = {};
        data.finalists.forEach(function(a){ rows.push(byAbbr[a]); seen[a] = 1; });
        data.stocks.forEach(function(st){ if(!seen[st.abbr]) rows.push(st); });
      } else {
        rows = [];
        for(var z = 0; z < 10; z++) rows.push(null);
      }
      rows.forEach(function(st){
        var tr = document.createElement('tr');
        if(data && st && data.finalists.indexOf(st.abbr) !== -1) tr.className = 'gt-final';
        else if(data && st && elim[st.abbr]) tr.className = 'gt-out';
        var cells = [];
        var d = st && st.dd;
        var has = d && d.price !== null && d.price !== undefined;
        var na = function(v, f){ return has && v !== null && v !== undefined ? f(v) : (st ? 'n/a' : '\u2014'); };
        cells.push([st ? st.name : '\u2014', 'gt-name' + (st ? '' : ' gt-empty')]);
        cells.push([na(d && d.advice, function(v){ return v; }), has ? '' : 'gt-empty']);
        cells.push([na(d && d.outlook, function(v){ return t('guide.outlook.' + v); }), has ? '' : 'gt-empty']);
        cells.push([na(d && d.margin, function(v){ return Math.round(v) + '%'; }), has ? '' : 'gt-empty']);
        cells.push([na(d && d.pe, function(v){ return String(Math.round(v)); }), has ? '' : 'gt-empty']);
        cells.push([(has && d.pe) ? '\u20ac' + (d.price / GUIDE_FX[d.ccy] / d.pe).toFixed(2) : (st ? 'n/a' : '\u2014'), has ? '' : 'gt-empty']);
        cells.push([na(d && d.price, function(v){ return '\u20ac' + Math.round(v / GUIDE_FX[d.ccy]).toLocaleString('en-US'); }), has ? '' : 'gt-empty']);
        cells.push([na(d && d.max, function(v){ return '\u20ac' + Math.round(v / GUIDE_FX[d.ccy]).toLocaleString('en-US'); }), has ? '' : 'gt-empty']);
        cells.forEach(function(c){ var td = document.createElement('td'); td.textContent = c[0]; td.className = c[1]; tr.appendChild(td); });
        body.appendChild(tr);
      });
    }
    var btn = document.getElementById('guide-details-btn');
    var det = document.getElementById('guide-details');
    if(btn && det) btn.textContent = t(det.classList.contains('hidden') ? 'guide.showDetails' : 'guide.hideDetails');
  }

  (function(){
    var sel = document.getElementById('guide-industry');
    if(sel) sel.addEventListener('change', renderGuide);
    var cmp = document.getElementById('guide-compare-btn');
    if(cmp) cmp.addEventListener('click', function(){ navigateTo('insights'); });
    var btn = document.getElementById('guide-details-btn');
    if(btn) btn.addEventListener('click', function(){
      var det = document.getElementById('guide-details');
      if(!det) return;
      det.classList.toggle('hidden');
      btn.textContent = t(det.classList.contains('hidden') ? 'guide.showDetails' : 'guide.hideDetails');
      if(!det.classList.contains('hidden')) det.scrollIntoView({ behavior:'smooth', block:'start' });
    });
    document.addEventListener('click', closeGuidePop);
    window.addEventListener('scroll', closeGuidePop, { passive:true });
  })();

  function markActivity(area){
    if(!state.activity) state.activity = {};
    if(!state.activity[area]){ state.activity[area] = true; saveState(); }
  }

  function setRing(id, frac){
    var el = document.getElementById(id);
    if(!el) return;
    var f = Math.max(0, Math.min(1, frac));
    var C = 2 * Math.PI * 52;
    el.style.strokeDasharray = C.toFixed(1);
    el.style.strokeDashoffset = C.toFixed(1);
    window.setTimeout(function(){ el.style.strokeDashoffset = (C * (1 - f)).toFixed(1); }, 60);
  }

  function goLearnSection(idx){ learnToggled = {}; learnForceOpen = idx; navigateTo('learn'); }
  var GUIDE_LEARN = [2, 1, 2, 1];
  function updateNudges(){
    var ns = nextLearnStep(), gs = (visualUnlocked() && !guideUnlocked()) ? nextGuideStep() : null;
    ['play-nudge','guide-nudge'].forEach(function(id){
      var b = document.getElementById(id); if(!b) return;
      if(gs !== null){
        b.classList.remove('hidden');
        b.textContent = t('nudge.guide', { section:sectionTitle(gs), n:guideDoneCount(), total:GUIDE_NEED.length });
        b.onclick = function(){ goLearnSection(gs); };
        return;
      }
      if(!ns){ b.classList.add('hidden'); return; }
      b.classList.remove('hidden');
      b.innerHTML = '<svg class="nudge-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg><span></span>'; b.querySelector('span').textContent = t('nudge.next', {});
      b.onclick = function(){ goLearnSection(ns.idx); };
    });
  }

  function nextLearnStep(){
    var lv = [['beginner','Beginner'],['intermediate','Intermediate'],['advanced','Advanced']];
    for(var l = 0; l < lv.length; l++){
      for(var i = 0; i < SECTIONS.length; i++){
        if(!getProgress(i)[lv[l][0] + 'Done']) return { idx:i, level:lv[l][1] };
      }
    }
    return null;
  }

  function renderProgress(){
    try{ renderBadgeChips(); }catch(e){}
    var uab = document.getElementById('progress-unlockall-btn');
    if(uab){
      uab.innerHTML = '<span class="fb-ic" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></span><span></span>';
      uab.querySelector('span:not(.fb-ic)').textContent = t('progress.unlockAll');
      uab.classList.toggle('on', !!state.unlockAll);
      uab.setAttribute('aria-pressed', state.unlockAll ? 'true' : 'false');
    }
    var pbtn = document.getElementById('progress-proceed'), nsp = nextLearnStep();
    if(pbtn) pbtn.textContent = nsp ? t('progress.next', { level:nsp.level, section:sectionTitle(nsp.idx) }) : t('progress.proceed');
    var total = SECTIONS.length, any = 0;
    ['beginner','intermediate','advanced'].forEach(function(lv){
      var n = 0;
      for(var i = 0; i < total; i++){ if(getProgress(i)[lv + 'Done']) n++; }
      any += n;
      var bar = document.getElementById('pb-' + lv), num = document.getElementById('pn-' + lv);
      if(bar) bar.style.width = Math.round(n / total * 100) + '%';
      if(num) num.textContent = n + '/' + total;
    });
    var lvl = shownLevel().name.toLowerCase();
    var lvlKey = lvl === 'advanced' ? 'progress.levelAdvanced' : (lvl === 'intermediate' ? 'progress.levelIntermediate' : 'progress.levelBeginner');
    var lv = document.getElementById('pc-level'); if(lv) lv.textContent = t(lvlKey) + (shownLevel().done ? ' \u2713' : '');
    var hd = document.getElementById('progress-headline'); if(hd) hd.textContent = t(any > 0 ? 'progress.headlineDone' : 'progress.headline');
    var score = Math.min(1000, state.score || 0);
    var sc = document.getElementById('pc-score'); if(sc) sc.textContent = score + ' / 1000';
    var sb2 = document.getElementById('pb-score'); if(sb2) sb2.style.width = Math.round(score / 10) + '%';
    var box = document.getElementById('pc-unlocks');
    if(box){
      box.innerHTML = '';
      var pOpen = playUnlocked(), gOpen = visualUnlocked(), tOpen = guideUnlocked();
      ['play','guide'].forEach(function(k){
        var open = k === 'play' ? pOpen : gOpen;
        var c = document.createElement('span');
        c.className = 'pchip' + (open ? ' on' : '');
        c.innerHTML = (open ? '\u2713' : lockSVG()) + '<span></span>';
        c.querySelector('span').textContent = t('nav.' + k) + ((k === 'guide' && pOpen && !gOpen) ? ' ' + beginnerDoneCount() + '/' + SECTIONS.length : '');
        box.appendChild(c);
      });
      if(!tOpen){
        var hint = document.createElement('span');
        hint.className = 'pbar-n'; hint.style.cssText = 'flex:1 1 100%;text-align:left;font-family:inherit;';
        hint.textContent = !pOpen ? t('progress.unlockHint') : (!gOpen ? t('progress.unlockVisual', { n:beginnerDoneCount(), total:SECTIONS.length }) : t('progress.unlockGuide', { n:guideDoneCount(), total:GUIDE_NEED.length }));
        box.appendChild(hint);
      }
    }
  }

  (function(){
    var ub = document.getElementById('progress-unlockall-btn');
    if(ub) ub.addEventListener('click', function(){
      state.unlockAll = !state.unlockAll;
      saveState();
      updateTopbar();
      renderProgress();
    });
  })();

  (function(){
    var sb = document.getElementById('stats-btn');
    if(!sb) return;
    function go(){ navigateTo('progress'); }
    sb.addEventListener('click', go);
    sb.addEventListener('keydown', function(ev){ if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); go(); } });
  })();

  (function(){
    var pb = document.getElementById('progress-proceed');
    if(pb) pb.addEventListener('click', function(){
      var ns = nextLearnStep();
      if(ns){ learnToggled = {}; learnForceOpen = ns.idx; }
      navigateTo('home');
    });
  })();

  var currentScreenTarget = null;

  function showTabIntro(navTarget){
    var key = navTarget === 'playdata' ? 'play' : (navTarget === 'guide' ? 'guide' : null);
    ['play','guide'].forEach(function(k){ var old = document.getElementById('tab-intro-' + k); if(old && k !== key) old.parentNode.removeChild(old); });
    if(!key) return;
    if(!state.introSeen) state.introSeen = {};
    var ok = key === 'play' ? playUnlocked() : visualUnlocked();
    var el = document.getElementById('tab-intro-' + key);
    if(!ok || state.introSeen[key]){ if(el) el.parentNode.removeChild(el); return; }
    if(el) return;
    var sc = document.getElementById(key === 'play' ? 'playdata-screen' : 'guide-screen'); if(!sc) return;
    el = document.createElement('div'); el.id = 'tab-intro-' + key; el.className = 'tab-intro';
    el.innerHTML = '<b></b><p></p><button type="button" class="tab-intro-ok"></button>';
    el.querySelector('b').textContent = t('intro.' + key + 'Title');
    el.querySelector('p').textContent = t('intro.' + key);
    var btn = el.querySelector('button'); btn.textContent = t('intro.ok');
    btn.addEventListener('click', function(){
      state.introSeen[key] = true; saveState();
      if(el.parentNode) el.parentNode.removeChild(el);
    });
    var hd = sc.querySelector('.home-header');
    if(hd && hd.parentNode) hd.parentNode.insertBefore(el, hd.nextSibling); else sc.insertBefore(el, sc.firstChild);
  }

  function goTop(){
    try{ window.scrollTo({ top:0, left:0, behavior:'instant' }); }catch(e){ window.scrollTo(0, 0); }
    var se = document.scrollingElement || document.documentElement;
    if(se) se.scrollTop = 0;
    if(document.body) document.body.scrollTop = 0;
  }
  function goTopSoon(){
    goTop();
    if(window.requestAnimationFrame) window.requestAnimationFrame(goTop);
    setTimeout(goTop, 120);
  }

  function navigateTo(target){
    if(target === 'home') target = 'learn';
    if(target === 'playdata' && !playUnlocked()) target = 'learn';
    if(target === 'guide' && !visualUnlocked()) target = 'learn';
    if(target === 'insights' && !guideUnlocked()) target = visualUnlocked() ? 'guide' : 'learn';
    applyNavLock();
    currentScreenTarget = target;
    if(target !== 'summary') stopSpeaking();
    stopVideos();
    SCREENS.forEach(function(key){ els[key].classList.add('hidden'); });
    var appEl = document.querySelector('.app');
    if(appEl) appEl.classList.toggle('wide', false);
    document.body.classList.toggle('ins-open', target === 'insights');

    var statsEl = document.querySelector('.stats');
    if(statsEl) statsEl.classList.toggle('hidden', target === 'welcome' || target === 'experience');

    var brandNameEl = document.querySelector('.brand-name');
    if(brandNameEl) brandNameEl.classList.toggle('hidden', target === 'welcome');

    var brandMarkEl = document.querySelector('.brand-mark');
    if(brandMarkEl) brandMarkEl.classList.toggle('hidden', target === 'welcome');

    var topbarEl = document.querySelector('.topbar');
    if(topbarEl) topbarEl.classList.toggle('no-border', target === 'welcome');
    var tpEl = document.querySelector('.topbar-progress');
    if(tpEl) tpEl.classList.toggle('hidden', target === 'welcome' || target === 'experience');

    if(target === 'welcome'){
      els.welcomeScreen.classList.remove('hidden');
      renderWelcomeScreen();
    } else if(target === 'experience'){
      els.experienceScreen.classList.remove('hidden');
      renderExperienceScreen();
    } else if(target === 'goals'){
      els.goalsScreen.classList.remove('hidden');
      renderGoals();
    } else if(target === 'home'){
      els.home.classList.remove('hidden');
      updateHomeIntro();
      renderHome();
    } else if(target === 'quiz'){
      els.quiz.classList.remove('hidden');
    } else if(target === 'summary'){
      els.summary.classList.remove('hidden');
    } else if(target === 'learn'){
      els.learnScreen.classList.remove('hidden');
      markActivity('learn');
      updateHomeIntro();
      renderLearn();
    } else if(target === 'playdata'){
      els.playdataScreen.classList.remove('hidden');
      markActivity('play');
      renderSPXChart();
      switchPlaydataSubtab('scenario');
    } else if(target === 'guide'){
      els.guideScreen.classList.remove('hidden');
      markActivity('guide');
      renderGuide();
    } else if(target === 'insights'){
      els.insightsScreen.classList.remove('hidden');
      markActivity('guide');
      renderInsights();
      setInsView(pendingInsView || 'table'); pendingInsView = null;
    } else if(target === 'progress'){
      els.progressScreen.classList.remove('hidden');
      renderProgress();
    } else if(target === 'feedback'){
      els.feedbackScreen.classList.remove('hidden');
      resetGeneralFeedbackForm();
    }

    var navTarget = (target === 'quiz' || target === 'summary') ? 'learn' : (target === 'insights' ? 'guide' : target);
    showTabIntro(navTarget);
    if((navTarget === 'playdata' && playUnlocked()) || (navTarget === 'guide' && visualUnlocked())){
      if(!state.navSeen) state.navSeen = {};
      var seenKey = navTarget === 'playdata' ? 'play' : 'guide';
      if(!state.navSeen[seenKey]){ state.navSeen[seenKey] = true; saveState(); applyNavLock(); }
    }
    [els.navGoals, els.navLearn, els.navPlay, els.navGuide].forEach(function(btn){
      btn.classList.toggle('active', btn.dataset.target === navTarget);
    });

    els.bottomNav.classList.toggle('hidden', target === 'welcome' || target === 'experience');

    goTopSoon();
  }

  // every screen change and sub-tab switch starts at the top
  (function(){
    try{ if('scrollRestoration' in history) history.scrollRestoration = 'manual'; }catch(_){}
    function top(){ goTopSoon(); }
    if(window.MutationObserver){
      var mo = new MutationObserver(function(list){
        for(var i = 0; i < list.length; i++){
          var m = list[i], el = m.target;
          if(/(^|\s)hidden(\s|$)/.test(m.oldValue || '') && !el.classList.contains('hidden')){ top(); return; }
        }
      });
      Array.prototype.forEach.call(document.querySelectorAll('.screen'), function(s){
        mo.observe(s, { attributes:true, attributeFilter:['class'], attributeOldValue:true });
      });
    }
    document.addEventListener('click', function(e){
      var b = e.target.closest && e.target.closest('.subtab-btn');
      if(b) setTimeout(top, 0);
    });
  })();

  function syncLangButtons(){
    Array.prototype.forEach.call(document.querySelectorAll('.lang-btn[data-lang]'), function(btn){
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });
  }

  function switchLanguage(lang){
    if(state.lang === lang) return;
    state.lang = lang;
    saveState();
    applyTranslations();
    syncLangButtons();
    if(currentScreenTarget) navigateTo(currentScreenTarget);
  }

  function applyThemeClass(){
    document.body.classList.toggle('theme-dark', state.theme === 'dark');
  }

  function resetAllCharts(){
    ['spx-chart','allworld-chart','gold-chart','btc-chart','netflix-chart'].forEach(function(id){
      var el = document.getElementById(id);
      if(el) delete el.dataset.rendered;
    });
  }

  function switchTheme(theme){
    if(state.theme === theme) return;
    state.theme = theme;
    saveState();
    applyThemeClass();
    [document.getElementById('theme-light'), document.getElementById('theme-dark')].forEach(function(btn){
      if(btn) btn.classList.toggle('active', btn.dataset.theme === theme);
    });
    resetAllCharts();
    if(currentScreenTarget === 'playdata') renderSPXChart();
  }

  [document.getElementById('theme-light'), document.getElementById('theme-dark')].forEach(function(btn){
    if(btn) btn.addEventListener('click', function(){ switchTheme(btn.dataset.theme); });
  });

  Array.prototype.forEach.call(document.querySelectorAll('.lang-btn[data-lang]'), function(btn){
    btn.addEventListener('click', function(){ switchLanguage(btn.dataset.lang); });
  });

  els.brandBtn.addEventListener('click', function(){
    navigateTo('welcome');
  });

  var chosenExperience = null;
  Array.prototype.forEach.call(document.querySelectorAll('.experience-btn'), function(btn){
    btn.addEventListener('click', function(){
      chosenExperience = btn.dataset.value;
      Array.prototype.forEach.call(document.querySelectorAll('.experience-btn'), function(b){
        b.classList.toggle('selected', b === btn);
      });
      updateExperienceGate();
    });
  });

  els.experienceContinueBtn.addEventListener('click', function(){
    if(!introVideoOk()){
      openPlayModal('<h3 style="margin:0 0 6px;">' + t('experience.popupTitle') + '</h3><p>' + t('experience.popupText') + '</p>');
      return;
    }
    state.priorExperience = chosenExperience;
    saveState();
    navigateTo('goals');
  });

  els.generalFeedbackSubmit.addEventListener('click', function(){
    var text = els.generalFeedbackInput.value.trim();
    var topics = Object.keys(feedbackTopicsSelected).filter(function(k){ return feedbackTopicsSelected[k]; });
    var nameVotes = Object.keys(nameVoteSelected).filter(function(k){ return nameVoteSelected[k]; });
    var customNameEl = document.getElementById('name-vote-custom');
    var customName = customNameEl ? customNameEl.value.trim() : '';
    if(!text && topics.length === 0 && selectedStars === 0 && nameVotes.length === 0 && !customName) return;
    saveFeedback({ type:'general', topics:topics, text:text, stars: selectedStars || null, nameVotes:nameVotes, customName:customName, date:todayStr() });
    els.generalFeedbackThanks.classList.remove('hidden');
    els.generalFeedbackInput.value = '';
    if(customNameEl) customNameEl.value = '';
    selectedStars = 0;
    renderStars();
    renderFeedbackTopics();
    renderNameVoteOptions();
  });

  [els.navGoals, els.navLearn, els.navPlay, els.navGuide].forEach(function(btn){
    btn.addEventListener('click', function(){
      if(btn === els.navGuide && playUnlocked() && !visualUnlocked()){ showGuideLock('guide'); return; }
      navigateTo(btn.dataset.target);
    });
  });

  function startLesson(unitIndex, level){
    var section = SECTIONS[unitIndex];
    var sourceSection = (state.lang === 'nl' && SECTIONS_NL[unitIndex]) ? SECTIONS_NL[unitIndex] : section;
    var questionSet = level === 'intermediate' ? sourceSection.intermediate : (level === 'advanced' ? sourceSection.advanced : sourceSection.questions);
    if(level !== 'beginner' && guideUnlocked()){
      var dq = null; try{ dq = buildDataQuestion(); }catch(e){}
      if(dq) questionSet = questionSet.concat([dq]);
    }
    session = {
      unitIndex: unitIndex,
      level: level,
      qIndex: 0,
      answers: [],
      answered: false,
      questionSet: questionSet
    };
    navigateTo('quiz');
    buildProgressTrack(questionSet.length);
    renderQuestion();
  }

  function buildProgressTrack(count){
    els.progressTrack.innerHTML = '';
    for(var i=0;i<count;i++){
      var seg = document.createElement('div');
      seg.className = 'progress-seg';
      seg.dataset.index = i;
      els.progressTrack.appendChild(seg);
    }
  }

  function renderQuestion(){
    var section = SECTIONS[session.unitIndex];
    var q = session.questionSet[session.qIndex];
    session.answered = false;

    var introBox = document.getElementById('quiz-intro-box');
    var introBlock = document.getElementById('quiz-intro-block');
    var introToggle = document.getElementById('quiz-intro-toggle');
    if(introBox){
      if(session.qIndex === 0){
        introBox.classList.remove('hidden');
        closeSummaryModal();
        if(introToggle) introToggle.textContent = t('quiz.showSummary');
        var introTextEl = document.getElementById('quiz-intro-text');
        if(introTextEl){
          var introSource = (state.lang === 'nl' && SECTIONS_NL[session.unitIndex] && SECTIONS_NL[session.unitIndex].learnMore) ? SECTIONS_NL[session.unitIndex] : section;
          introTextEl.textContent = introSource.learnMore || '';
        }
      } else {
        introBox.classList.add('hidden');
        closeSummaryModal();
      }
    }

    els.eyebrow.textContent = t('quiz.eyebrow', {
      section: sectionTitle(session.unitIndex).toLowerCase(),
      level: session.level,
      n: session.qIndex+1,
      total: session.questionSet.length
    });
    var qBadge = document.getElementById('quiz-badge');
    if(qBadge) qBadge.textContent = String(session.unitIndex + 1);
    var qTitle = document.getElementById('quiz-head-title');
    if(qTitle) qTitle.textContent = sectionTitle(session.unitIndex);
    var qStatus = document.getElementById('quiz-head-status');
    if(qStatus) qStatus.textContent = t('quiz.headStatus', {
      level: session.level.charAt(0).toUpperCase() + session.level.slice(1),
      n: session.qIndex + 1,
      total: session.questionSet.length
    });
    els.questionText.textContent = q.q;
    els.optionsContainer.innerHTML = '';
    els.feedbackBox.className = 'feedback';
    var oldQc = document.querySelector('#quiz-screen .q-charts'); if(oldQc) oldQc.parentNode.removeChild(oldQc);
    window.scrollTo(0, 0);
    els.continueBtn.textContent = t('quiz.check');
    els.continueBtn.disabled = true;
    els.continueBtn.classList.remove('go');

    q.options.forEach(function(opt, i){
      var btn = document.createElement('button');
      btn.className = 'option';
      btn.textContent = opt;
      btn.addEventListener('click', function(){
        if(session.answered) return;
        Array.prototype.forEach.call(els.optionsContainer.children, function(c){ c.style.borderColor = ''; });
        btn.style.borderColor = 'var(--ink)';
        els.continueBtn.disabled = false;
        els.optionsContainer.dataset.selected = i;
      });
      els.optionsContainer.appendChild(btn);
    });

    els.continueBtn.onclick = function(){
      if(!session.answered){
        var sel = parseInt(els.optionsContainer.dataset.selected, 10);
        if(isNaN(sel)) return;
        checkAnswer(sel, q);
      } else {
        advance();
      }
    };
  }

  function checkAnswer(selected, q){
    session.answered = true;
    var isCorrect = selected === q.correct;
    session.answers.push(isCorrect);

    if(isCorrect){
      state.score += 10;
      saveState();
      updateTopbar();
    }

    Array.prototype.forEach.call(els.optionsContainer.children, function(c, i){
      c.classList.add('disabled');
      if(i === q.correct) c.classList.add('correct');
      else if(i === selected) c.classList.add('incorrect');
    });

    var seg = els.progressTrack.children[session.qIndex];
    seg.classList.add(isCorrect ? 'fill' : 'wrong');

    els.feedbackBox.classList.add('show', isCorrect ? 'correct' : 'incorrect');
    els.feedbackHead.textContent = isCorrect ? t('quiz.correct') : t('quiz.notQuite');
    els.feedbackText.textContent = q.explain;
    if(q.data){ try{ renderQuizCharts(q.data); }catch(e){} }

    els.continueBtn.textContent = (session.qIndex < session.questionSet.length - 1) ? t('quiz.continue') : t('quiz.seeResults');
    els.continueBtn.classList.add('go');
    els.continueBtn.disabled = false;
  }

  function advance(){
    if(session.qIndex < session.questionSet.length - 1){
      session.qIndex++;
      renderQuestion();
    } else {
      finishLesson();
    }
  }

  function finishLesson(){
    var correctCount = session.answers.filter(Boolean).length;
    var total = session.answers.length;
    var earnedScore = correctCount * 10;
    var pct = Math.round((correctCount/total)*100);

    var today = todayStr();
    if(state.lastActiveDay === null){
      state.streak = 1;
    } else {
      var diff = daysBetween(state.lastActiveDay, today);
      if(diff === 0){
        // already active today
      } else if(diff === 1){
        state.streak += 1;
      } else {
        state.streak = 1;
      }
    }
    state.lastActiveDay = today;
    learnToggled = {};
    if(!state.activity) state.activity = {};
    state.activity.quiz = true;

    var wasAllBeginnerDoneBefore = isAllBeginnerDone();
    var wasGuideOpenBefore = guideUnlocked();
    var wasPlayOpenBefore = playUnlocked();

    var prog = getProgress(session.unitIndex);
    if(session.level === 'beginner'){
      prog.beginnerDone = true;
      prog.beginnerPct = Math.max(prog.beginnerPct, pct);
    } else if(session.level === 'intermediate'){
      prog.intermediateDone = true;
      prog.intermediatePct = Math.max(prog.intermediatePct, pct);
    } else if(session.level === 'advanced'){
      prog.advancedDone = true;
      prog.advancedPct = Math.max(prog.advancedPct, pct);
    }

    var isAllBeginnerDoneNow = isAllBeginnerDone();
    var justCompletedAllBeginner = isAllBeginnerDoneNow && !wasAllBeginnerDoneBefore;
    var justGuide = guideUnlocked() && !wasGuideOpenBefore;
    var justPlay = playUnlocked() && !wasPlayOpenBefore;

    saveState();
    updateTopbar();

    var section = SECTIONS[session.unitIndex];
    els.summaryUnit.textContent = sectionTitle(session.unitIndex).toLowerCase() + ' \u00B7 ' + session.level;
    els.closeStrip.innerHTML = '';
    session.answers.forEach(function(ok){
      var bar = document.createElement('div');
      bar.className = 'close-bar ' + (ok ? 'win' : 'loss');
      bar.style.height = (ok ? (34 + Math.random()*24) : (18 + Math.random()*16)) + 'px';
      els.closeStrip.appendChild(bar);
    });
    els.sumCorrect.textContent = correctCount + '/' + total;
    els.sumXp.textContent = '+' + earnedScore;
    els.sumStreak.textContent = state.streak + 'd';
    try{
      if(justPlay) awardBadge('unlock-play', 900);
      if(justGuide) awardBadge('unlock-table', 900);
      if(levelAllDone(session.level)) awardBadge('lvl-' + session.level, 1400);
      if(state.streak >= 7) awardBadge('streak7', 900);
    }catch(e){}
    lastShare = { title:sectionTitle(session.unitIndex), level:session.level, correct:correctCount, total:total, xp:earnedScore, streak:state.streak, answers:session.answers.slice() };

    var isGettingStarted = session.unitIndex === 5 && session.level === 'beginner';
    if(justGuide){
      els.congratsBanner.textContent = t('summary.congratsGuide');
      els.congratsBanner.classList.add('show');
    } else if(justPlay && !justCompletedAllBeginner){
      els.congratsBanner.textContent = t('summary.congratsPlay');
      els.congratsBanner.classList.add('show');
    } else if(justCompletedAllBeginner){
      els.congratsBanner.textContent = t('summary.congratsAll');
      els.congratsBanner.classList.add('show');
    } else if(isGettingStarted){
      els.congratsBanner.textContent = t('summary.congratsSection');
      els.congratsBanner.classList.add('show');
    } else {
      els.congratsBanner.classList.remove('show');
    }

    stopSpeaking();
    var learnMoreSource = (state.lang === 'nl' && SECTIONS_NL[session.unitIndex] && SECTIONS_NL[session.unitIndex].learnMore) ? SECTIONS_NL[session.unitIndex] : section;
    els.learnMoreText.textContent = learnMoreSource.learnMore || '';
    els.learnMoreText.classList.add('hidden');
    els.learnMoreBtn.textContent = t('summary.learnMoreBtn');

    var nextBtn = document.getElementById('summary-next-btn');
    if(nextBtn){
      var hasNext = session.level === 'beginner' && session.unitIndex + 1 < SECTIONS.length;
      nextBtn.classList.toggle('hidden', !hasNext);
      if(hasNext){ nextBtn.textContent = t('summary.nextVideo', { title:sectionTitle(session.unitIndex + 1) }); nextBtn.dataset.next = String(session.unitIndex + 1); }
    }

    var tipEl = document.getElementById('summary-install-tip');
    if(tipEl){
      var sa = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
      var showTip = !state.installHintSeen && !sa;
      tipEl.classList.toggle('hidden', !showTip);
      if(showTip){ state.installHintSeen = true; saveState(); }
    }

    navigateTo('summary');
  }

  // ---- Badges ----
  var BADGES = [
    { id:'lvl-beginner', en:['Beginner complete','You finished all Beginner quizzes.'], nl:['Beginner voltooid','Je hebt alle Beginner-quizzen afgerond.'] },
    { id:'lvl-intermediate', en:['Intermediate complete','You finished all Intermediate quizzes.'], nl:['Intermediate voltooid','Je hebt alle Intermediate-quizzen afgerond.'] },
    { id:'lvl-advanced', en:['Advanced complete','You finished all Advanced quizzes.'], nl:['Advanced voltooid','Je hebt alle Advanced-quizzen afgerond.'] },
    { id:'unlock-play', en:['Play unlocked','You finished the first three Beginner quizzes.'], nl:['Oefenen ontgrendeld','Je hebt de eerste drie Beginner-quizzen afgerond.'] },
    { id:'unlock-table', en:['All stocks table unlocked','You finished the first three Intermediate quizzes.'], nl:['Alle aandelen-tabel ontgrendeld','Je hebt de eerste drie Intermediate-quizzen afgerond.'] },
    { id:'first-fav', en:['Favorite selection','You saved your first stock with the star.'], nl:['Favorietenselectie','Je hebt je eerste aandeel met de ster bewaard.'] },
    { id:'play-tweak', en:['Play explorer','Great that you are playing with the data!'], nl:['Play-ontdekker','Mooi dat je met de data speelt!'] },
    { id:'streak7', en:['7 days in a row','You learned 7 days in a row.'], nl:['7 dagen op rij','Je hebt 7 dagen op rij geleerd.'] }
  ];
  var badgeQueue = [], badgeShowing = false;
  function badgeDef(id){ return BADGES.filter(function(b){ return b.id === id; })[0]; }
  function badgeText(b){ return b[state.lang === 'nl' ? 'nl' : 'en']; }
  function medalSvg(on){
    var c1 = on ? '#8B5CF6' : '#3a3f55', c2 = on ? '#34C28F' : '#4b5068';
    return '<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="none" stroke="' + c1 + '" stroke-width="3"/><circle cx="32" cy="32" r="23" fill="' + c1 + '" fill-opacity="' + (on ? '.18' : '.25') + '"/><rect x="19" y="33" width="6" height="12" rx="1.5" fill="' + c2 + '"/><rect x="29" y="26" width="6" height="19" rx="1.5" fill="' + c2 + '"/><rect x="39" y="18" width="6" height="27" rx="1.5" fill="' + (on ? '#A78BFA' : c2) + '"/></svg>';
  }
  function awardBadge(id, delay){
    if(!badgeDef(id)) return;
    if(!state.badges) state.badges = {};
    if(state.badges[id]) return;
    state.badges[id] = todayStr(); saveState();
    try{ track('badge-' + id); }catch(e){}
    badgeQueue.push(id);
    setTimeout(showNextBadge, delay || 400);
  }
  function showNextBadge(){
    if(badgeShowing || !badgeQueue.length) return;
    var id = badgeQueue.shift(), b = badgeDef(id); if(!b) return;
    badgeShowing = true;
    var tx = badgeText(b);
    var ov = document.createElement('div'); ov.className = 'ins-chart-overlay badge-pop';
    ov.innerHTML = '<div class="ins-chart-card badge-card" role="dialog" aria-modal="true"><div class="badge-medal"></div><div class="badge-kicker"></div><div class="badge-title"></div><p class="badge-desc"></p><button type="button" class="primary go badge-ok"></button></div>';
    ov.querySelector('.badge-medal').innerHTML = medalSvg(true);
    ov.querySelector('.badge-kicker').textContent = t('badge.unlocked');
    ov.querySelector('.badge-title').textContent = tx[0];
    ov.querySelector('.badge-desc').textContent = tx[1];
    var ok = ov.querySelector('.badge-ok'); ok.textContent = t('badge.close');
    var close = function(){ if(ov.parentNode) ov.parentNode.removeChild(ov); badgeShowing = false; setTimeout(showNextBadge, 250); };
    ok.addEventListener('click', close);
    ov.addEventListener('click', function(e){ if(e.target === ov) close(); });
    document.body.appendChild(ov);
  }
  function levelAllDone(level){
    for(var i = 0; i < SECTIONS.length; i++){ if(!getProgress(i)[level + 'Done']) return false; }
    return true;
  }
  function medalMini(){
    return '<svg viewBox="0 0 64 64" width="14" height="14" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" stroke-width="6"/><rect x="18" y="34" width="8" height="12" rx="2" fill="#34C28F"/><rect x="28" y="26" width="8" height="20" rx="2" fill="#34C28F"/><rect x="38" y="18" width="8" height="28" rx="2" fill="currentColor"/></svg>';
  }
  function renderBadgeChips(){
    var wrap = document.getElementById('pc-badges-wrap'), box = document.getElementById('pc-badges-chips'); if(!box) return;
    box.innerHTML = ''; var got = 0;
    BADGES.forEach(function(b){
      if(!(state.badges && state.badges[b.id])) return;
      got++;
      var c = document.createElement('span'); c.className = 'pchip on pchip-sm';
      c.innerHTML = medalMini() + '<span></span>';
      c.querySelector('span').textContent = badgeText(b)[0];
      box.appendChild(c);
    });
    if(got < BADGES.length){
      var ph = document.createElement('span'); ph.className = 'pchip pchip-sm pchip-ph';
      ph.innerHTML = medalMini() + '<span></span>';
      ph.querySelector('span').textContent = got ? t('badge.more', { n:BADGES.length - got }) : t('badge.first');
      box.appendChild(ph);
    }
    if(wrap) wrap.classList.remove('hidden');
  }

  var lastShare = null;
  function drawShareCard(d){
    var W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H;
    var x = c.getContext('2d');
    var sans = "'IBM Plex Sans', Helvetica, Arial, sans-serif", serif = "'IBM Plex Serif', Georgia, 'Times New Roman', serif";
    var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#221E4A'); g.addColorStop(0.45, '#0B0D17'); g.addColorStop(1, '#0B0D17');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    function rr(px, py, w, h, r, fill){ x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r); x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath(); x.fillStyle = fill; x.fill(); }
    // logo bars
    rr(486, 120, 30, 60, 6, '#34C28F'); rr(525, 92, 30, 88, 6, '#34C28F'); rr(564, 60, 30, 120, 6, '#A78BFA');
    x.textAlign = 'center'; x.fillStyle = '#FFFFFF'; x.font = 'bold 96px ' + serif; x.fillText('StockFound', W / 2, 290);
    x.fillStyle = '#9AA0B5'; x.font = '40px ' + sans; x.fillText(t('share.tag'), W / 2, 350);
    x.fillStyle = '#C4B5FD'; x.font = '600 46px ' + sans; x.fillText((d.title + ' \u00B7 ' + d.level).toLowerCase(), W / 2, 500);
    x.fillStyle = '#34C28F'; x.font = 'bold 230px ' + sans; x.fillText(d.correct + '/' + d.total, W / 2, 720);
    x.fillStyle = '#9AA0B5'; x.font = '48px ' + sans; x.fillText(t('share.correct'), W / 2, 790);
    // answer bars
    var n = d.answers.length || 1, bw = 54, gap = 18, total = n * bw + (n - 1) * gap, sx = (W - total) / 2, base = 960;
    d.answers.forEach(function(ok, i){ var bh = ok ? 120 : 70; rr(sx + i * (bw + gap), base - bh, bw, bh, 10, ok ? '#8B5CF6' : '#5B5F78'); });
    // metrics
    x.fillStyle = '#FFFFFF'; x.font = 'bold 70px ' + sans; x.fillText('+' + d.xp, W / 2 - 220, 1100); x.fillText(d.streak + 'd', W / 2 + 220, 1100);
    x.fillStyle = '#9AA0B5'; x.font = '36px ' + sans; x.fillText(t('share.score'), W / 2 - 220, 1150); x.fillText(t('share.streak'), W / 2 + 220, 1150);
    x.fillStyle = '#FFFFFF'; x.font = '600 56px ' + sans; x.fillText('stockfound.app', W / 2, 1272);
    return c;
  }
  function shareResult(){
    if(!lastShare) return;
    var go = function(){
      var c = drawShareCard(lastShare);
      var text = t('share.text', { c: lastShare.correct + '/' + lastShare.total });
      c.toBlob(function(blob){
        if(!blob) return;
        var file = null;
        try{ file = new File([blob], 'stockfound-result.png', { type:'image/png' }); }catch(e){}
        try{ track('share-click'); }catch(e){}
        if(file && navigator.canShare && navigator.canShare({ files:[file] }) && navigator.share){
          navigator.share({ files:[file], text:text }).catch(function(){});
        } else {
          var url = URL.createObjectURL(blob), l = document.createElement('a');
          l.href = url; l.download = 'stockfound-result.png'; document.body.appendChild(l); l.click(); document.body.removeChild(l);
          setTimeout(function(){ URL.revokeObjectURL(url); }, 4000);
        }
      }, 'image/png');
    };
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
  }
  (function(){ var sb = document.getElementById('share-btn'); if(sb) sb.addEventListener('click', shareResult); })();

  function pickFriendlyVoice(){
    if(!('speechSynthesis' in window)) return null;
    var voices = window.speechSynthesis.getVoices();
    if(!voices || !voices.length) return null;
    var langPrefix = state.lang === 'nl' ? 'nl' : 'en';
    var friendly = voices.find(function(v){
      return new RegExp('^'+langPrefix, 'i').test(v.lang) && /samantha|victoria|female|aria|zira|jenny|xander|fenna/i.test(v.name);
    });
    return friendly
      || voices.find(function(v){ return new RegExp('^'+langPrefix, 'i').test(v.lang); })
      || (state.lang === 'nl' ? voices.find(function(v){ return /en/i.test(v.lang); }) : null)
      || voices[0];
  }

  function stopSpeaking(){
    if('speechSynthesis' in window){
      window.speechSynthesis.cancel();
    }
  }

  if(!('speechSynthesis' in window)){
  }

  els.learnMoreBtn.addEventListener('click', function(){
    var isHidden = els.learnMoreText.classList.contains('hidden');
    els.learnMoreText.classList.toggle('hidden', !isHidden);
    els.learnMoreBtn.textContent = isHidden ? t('summary.hideBtn') : t('summary.learnMoreBtn');
  });

  function speakToggle(button, getText){
    if(!('speechSynthesis' in window)) return;
    if(window.speechSynthesis.speaking){
      stopSpeaking();
      button.textContent = t('summary.listenBtn');
      return;
    }
    var text = getText();
    if(!text) return;
    var utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = state.lang === 'nl' ? 'nl-NL' : 'en-US';
    utterance.pitch = 1.15;
    utterance.rate = 1.03;
    var voice = pickFriendlyVoice();
    if(voice) utterance.voice = voice;
    utterance.onend = function(){ button.textContent = t('summary.listenBtn'); };
    utterance.onerror = function(){ button.textContent = t('summary.listenBtn'); };
    window.speechSynthesis.speak(utterance);
    button.textContent = t('summary.stopBtn');
  }


  var MONTH_NAMES = {
    en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
    nl: ['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december']
  };

  function playEnd(){
    var i = PLAY_START.y * 12 + (PLAY_START.m - 1) + PLAY_N - 1;
    return { y:Math.floor(i / 12), m:(i % 12) + 1 };
  }
  function populateMonthYearSelects(force){
    if(force){
      ['trade-buy-month-select','trade-buy-year-select','trade-sell-month-select','trade-sell-year-select'].forEach(function(id){ var e = document.getElementById(id); if(e){ e.innerHTML = ''; e.value = ''; } });
    }
    var names = MONTH_NAMES[state.lang] || MONTH_NAMES.en;
    var monthSelects = [
      { el: document.getElementById('trade-buy-month-select'), defaultVal: PLAY_START.m },
      { el: document.getElementById('trade-sell-month-select'), defaultVal: playEnd().m }
    ];
    monthSelects.forEach(function(cfg){
      if(!cfg.el) return;
      var prevVal = cfg.el.value || String(cfg.defaultVal);
      cfg.el.innerHTML = names.map(function(name, i){
        return '<option value="'+(i+1)+'">'+name+'</option>';
      }).join('');
      cfg.el.value = prevVal;
    });

    var yearSelects = [
      { el: document.getElementById('trade-buy-year-select'), defaultVal: PLAY_START.y },
      { el: document.getElementById('trade-sell-year-select'), defaultVal: playEnd().y }
    ];
    yearSelects.forEach(function(cfg){
      if(!cfg.el || cfg.el.options.length) return;
      var years = []; for(var yy = PLAY_START.y; yy <= playEnd().y; yy++) years.push(yy);
      cfg.el.innerHTML = years.map(function(y){ return '<option value="'+y+'">'+y+'</option>'; }).join('');
      cfg.el.value = cfg.defaultVal;
    });
  }

  function monthYearToIndex(month, year){
    var idx = (year - PLAY_START.y) * 12 + (month - PLAY_START.m);
    if(idx < 0) idx = 0;
    if(idx > PLAY_N - 1) idx = PLAY_N - 1;
    return idx;
  }

  // Play popups (Insights / Introduction / Explanation)
  function closePlayModal(){
    var m = document.getElementById('play-modal'), bd = document.getElementById('play-modal-backdrop');
    if(m) m.classList.add('hidden');
    if(bd) bd.classList.add('hidden');
  }
  function openPlayModal(html){
    var m = document.getElementById('play-modal'), bd = document.getElementById('play-modal-backdrop'), body = document.getElementById('play-modal-body');
    if(!m || !bd || !body) return;
    body.innerHTML = html;
    m.classList.remove('hidden'); bd.classList.remove('hidden');
    m.scrollTop = 0;
  }
  (function(){
    var on = function(id, fn){ var el = document.getElementById(id); if(el) el.addEventListener('click', fn); };
    on('play-modal-close', closePlayModal);
    on('play-modal-backdrop', closePlayModal);
    on('play-link-intro', function(){ var b = document.getElementById('examples-info-block'); if(b) openPlayModal(b.innerHTML); });
    on('play-link-expl', function(){ var b = document.getElementById('scenario-info-block'); if(b) openPlayModal(b.innerHTML); });
    on('play-link-insights', function(){
      var card = document.querySelector('#playdata-examples .play-card:not(.hidden)');
      var p = card ? card.querySelector('.play-more p') : null;
      if(p) openPlayModal('<p>' + p.innerHTML + '</p>');
    });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closePlayModal(); });
  })();

  var feedbackSummaryToggle = document.getElementById('feedback-summary-toggle');
  if(feedbackSummaryToggle){
    feedbackSummaryToggle.addEventListener('click', function(){
      var card = document.getElementById('feedback-summary-card');
      if(!card) return;
      var isHidden = card.classList.contains('hidden');
      card.classList.toggle('hidden', !isHidden);
      feedbackSummaryToggle.textContent = isHidden ? t('feedback.hideResults') : t('feedback.showResults');
    });
  }

  function closeSummaryModal(){
    var block = document.getElementById('quiz-intro-block');
    var back = document.getElementById('quiz-summary-backdrop');
    if(block) block.classList.add('hidden');
    if(back) back.classList.add('hidden');
    stopSpeaking();
  }

  var quizIntroToggle = document.getElementById('quiz-intro-toggle');
  if(quizIntroToggle){
    quizIntroToggle.addEventListener('click', function(){
      var block = document.getElementById('quiz-intro-block');
      var back = document.getElementById('quiz-summary-backdrop');
      if(!block) return;
      block.classList.remove('hidden');
      if(back) back.classList.remove('hidden');
    });
  }
  ['quiz-summary-close','quiz-summary-backdrop'].forEach(function(id){
    var el = document.getElementById(id);
    if(el) el.addEventListener('click', closeSummaryModal);
  });

  var quizIntroSpeakBtn = document.getElementById('quiz-intro-speak-btn');
  if(quizIntroSpeakBtn){
    quizIntroSpeakBtn.addEventListener('click', function(){
      speakToggle(quizIntroSpeakBtn, function(){
        var el = document.getElementById('quiz-intro-text');
        return el ? el.textContent : '';
      });
    });
  }


  els.exitBtn.addEventListener('click', function(){
    closeSummaryModal();
    stopSpeaking();
    navigateTo('home');
  });

  var summaryNextBtn = document.getElementById('summary-next-btn');
  if(summaryNextBtn){
    summaryNextBtn.addEventListener('click', function(){
      stopSpeaking();
      learnToggled = {};
      learnForceOpen = parseInt(summaryNextBtn.dataset.next, 10);
      navigateTo('learn');
    });
  }

  els.backHomeBtn.addEventListener('click', function(){
    stopSpeaking();
    navigateTo('home');
  });

  try{
    state = loadState();
    applyTranslations();
    syncLangButtons();
    applyThemeClass();
    var initialThemeBtn = document.getElementById('theme-' + state.theme);
    if(initialThemeBtn){
      [document.getElementById('theme-light'), document.getElementById('theme-dark')].forEach(function(btn){
        if(btn) btn.classList.toggle('active', btn === initialThemeBtn);
      });
    }
    updateTopbar();
  }catch(e){
    if(!state) state = defaultState();
  }

  try{
    navigateTo('welcome');
  }catch(e){}

})();

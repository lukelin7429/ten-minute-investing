// Days 11-20. General education only, not personal financial advice.
window.DAYS = window.DAYS || [];
window.DAYS.push(
{
  day: 11,
  title: "Compound growth: time is your best tool",
  body: `
<p><b>Compounding</b> means earning returns on your past returns. In the first year you earn on what you put in. In the second year you earn on what you put in plus last year's gains. The snowball gets bigger as it rolls.</p>
<p>A quick example. Put NT$10,000 into an investment that grows 7% a year:</p>
<ul>
<li>After 10 years: about NT$19,700</li>
<li>After 20 years: about NT$38,700</li>
<li>After 30 years: about NT$76,100</li>
</ul>
<p>Notice that the last ten years add far more than the first ten. That is compounding: most of the growth comes late, which is why starting early matters more than starting big.</p>
<p>A handy shortcut is the <b>Rule of 72</b>: divide 72 by the yearly return to estimate how many years it takes to double. At 7%, money doubles in about 10 years. At 2%, about 36 years.</p>
<p>Now look at regular investing. Suppose you invest NT$5,000 every month and it grows at 7% a year on average:</p>
<ul>
<li>After 10 years you have put in NT$600,000 and might have about NT$865,000.</li>
<li>After 30 years you have put in NT$1.8 million and might have about NT$6.1 million.</li>
</ul>
<p>These numbers are illustrations, not promises. Real returns come in an uneven sequence: some years up 25%, some down 20%. The 7% figure is a long-run average assumption. Your actual result could be higher or lower.</p>
<p>Compounding has three ingredients, and you control two of them:</p>
<ul>
<li><b>Time</b>: start early and stay invested. You control this.</li>
<li><b>Regular contributions</b>: keep adding. You control this.</li>
<li><b>Rate of return</b>: set by the market, minus your costs. You control only the costs part.</li>
</ul>
<p>Compounding also works against you. Fees compound (Day 10), and so does high-interest debt (Day 2). The same math that builds wealth can quietly drain it.</p>
`,
  terms: [
    ["Compounding", "Earning returns on earlier returns, so growth speeds up over time."],
    ["Rule of 72", "72 divided by the yearly return roughly equals the years needed to double."],
    ["Average return", "A long-run average; actual yearly returns vary widely around it."]
  ],
  tryThis: "Use the Rule of 72: how many years does it take to double at 6%? At 9%?",
  quiz: [
    { q: "What does compounding mean?",
      o: ["Paying the same broker fee twice", "Earning returns on your earlier returns", "Investing in two different funds at once", "Converting money into two currencies"],
      a: 1, why: "Growth builds on past growth." },
    { q: "Using the Rule of 72, money growing 8% a year doubles in about:",
      o: ["4 years", "18 years", "9 years", "72 years"],
      a: 2, why: "72 divided by 8 is 9." },
    { q: "Why does starting early matter so much?",
      o: ["Because most compounding growth comes in the later years", "Because early investors are not charged any fees", "Because markets only rise for younger investors", "Because banks give bonuses to customers who start early"],
      a: 0, why: "More time means more years for the snowball to grow." },
    { q: "Which ingredient of compounding can you NOT control?",
      o: ["How long you stay invested", "How much you add each month", "How much you pay in fees", "The market's return"],
      a: 3, why: "You control time, contributions, and costs, but not the market." },
    { q: "What does a '7% average return' mean?",
      o: ["You get exactly 7% in every single year", "A long-run average; single years vary widely", "A guaranteed minimum that you can rely on", "The yearly fee you pay to hold the fund"],
      a: 1, why: "Averages hide large yearly swings." }
  ]
},
{
  day: 12,
  title: "Investing a fixed amount every month",
  body: `
<p>You said you plan to invest a fixed amount every month. That approach has a name: <b>dollar-cost averaging</b> (DCA). In Taiwan it is often called 定期定額, and many banks and brokers offer it as an automatic plan.</p>
<p>How it works: you invest the same amount on a regular schedule, no matter what the market is doing. When prices are high, your money buys fewer shares. When prices are low, the same money buys more shares.</p>
<p>A simple example with US$300 a month:</p>
<ul>
<li>Month 1: price US$100, you buy 3 shares.</li>
<li>Month 2: price US$75, you buy 4 shares.</li>
<li>Month 3: price US$100, you buy 3 shares.</li>
</ul>
<p>You spent US$900 and own 10 shares, so your average cost is US$90, below the average price of about US$92. You automatically bought more when it was cheap.</p>
<p>The real strengths of DCA are mostly about behavior:</p>
<ul>
<li><b>No need to guess the right moment.</b> Nobody can reliably predict short-term market moves.</li>
<li><b>It builds a habit.</b> Investing becomes automatic, like paying a bill to your future self.</li>
<li><b>Falls become less frightening.</b> A falling market means your next purchase buys more.</li>
</ul>
<p>To be fair, research shows that if you already have a large lump sum, investing it all at once has historically come out ahead more often than spreading it out, because markets rise more often than they fall. But for most working people, money arrives monthly with a paycheck, so investing monthly is simply natural.</p>
<p>Practical tips for a monthly plan:</p>
<ul>
<li>Pick a day soon after payday, so the money is invested before it gets spent.</li>
<li>Check the cost of each purchase and transfer. With small amounts, fixed fees can eat a large share (Day 10).</li>
<li>Decide in advance what you will do in a market fall: keep going. Write that down now, while you are calm.</li>
</ul>
`,
  terms: [
    ["Dollar-cost averaging", "Investing a fixed amount on a regular schedule regardless of price."],
    ["定期定額", "The common Taiwanese name for a regular fixed-amount investment plan."],
    ["Lump sum", "Investing a large amount all at once."]
  ],
  tryThis: "Choose the day of the month you will invest, and write one sentence about what you will do if the market falls 20%.",
  quiz: [
    { q: "What is dollar-cost averaging?",
      o: ["Buying only on days when prices have fallen", "Investing a fixed amount on a regular schedule", "Converting all your money into US dollars", "Selling a fixed amount of your shares each month"],
      a: 1, why: "Same amount, regular schedule, any market." },
    { q: "When prices are low, a fixed monthly amount buys:",
      o: ["More shares", "Fewer shares", "The same number of shares", "No shares"],
      a: 0, why: "The same money buys more when each share is cheaper." },
    { q: "What is the biggest strength of a monthly plan for most people?",
      o: ["It guarantees a profit as long as you keep going", "It avoids every kind of fee and transfer charge", "It removes market risk from your investments", "It builds a habit and avoids trying to time the market"],
      a: 3, why: "Its main benefits are behavioral." },
    { q: "Historically, if you already have a large lump sum, investing it all at once has:",
      o: ["Always lost money compared with spreading it", "Been against the rules at most brokers", "Come out ahead more often than spreading it out", "Given exactly the same result as monthly investing"],
      a: 2, why: "Markets rise more often than they fall, so earlier investment usually helps." },
    { q: "Why pick an investing day soon after payday?",
      o: ["Because prices are always lowest right after payday", "So the money is invested before it gets spent", "Because brokers require purchases on that exact day", "Because taxes on investing are lower on those days"],
      a: 1, why: "It makes saving automatic." }
  ]
},
{
  day: 13,
  title: "Market crashes: what history shows",
  body: `
<p>If you invest for many years, you will live through market crashes. This is not a possibility; it is close to a certainty. The goal is not to avoid them but to be ready for them.</p>
<p>A few examples from the US stock market (the S&P 500):</p>
<ul>
<li><b>2000 to 2002 (dot-com crash):</b> fell nearly 50% from its peak. It took years to recover.</li>
<li><b>2007 to 2009 (global financial crisis):</b> fell more than 50% from peak to bottom. Including dividends, it took roughly four to five years to get back to the old high.</li>
<li><b>2020 (COVID):</b> fell about 34% in just over a month, then recovered to a new high within about five months.</li>
<li><b>2022:</b> fell about 25% over the year as interest rates rose, and recovered over the following period.</li>
</ul>
<p>Three lessons stand out.</p>
<p><b>Crashes are normal.</b> A fall of 10% or more has happened, on average, about once every year or two. Falls of 20% or more happen every several years. They feel unusual every time, but they are part of how markets work.</p>
<p><b>Recoveries are not predictable in timing.</b> Sometimes months, sometimes years. Nobody rings a bell at the bottom. Some of the best days in market history came right after some of the worst, so people who sold in fear often missed the rebound.</p>
<p><b>The people hurt most are those forced or frightened into selling.</b> Someone with an emergency fund, a long time horizon, and a plan could simply keep buying through 2008 and 2020. Someone who needed the money, or panicked, turned a temporary fall into a permanent loss.</p>
<p>It also helps to know what a single stock market can do in the worst case. Japan's market peaked in 1989 and took more than three decades to return to that level. This is one reason many investors spread across several countries (Day 16).</p>
<p>When the next crash comes, the news will be loud and frightening. Come back to this lesson. Ask yourself: has my goal changed? Has my time horizon changed? If not, the plan probably should not change either.</p>
`,
  terms: [
    ["Crash / bear market", "A large market fall; a bear market is often defined as a fall of 20% or more."],
    ["Recovery", "The return of prices to their previous high."],
    ["Peak to trough", "The fall from the highest point to the lowest point."]
  ],
  tryThis: "Write a short note to your future self to read during the next crash. Include why you invest and when you will need the money.",
  quiz: [
    { q: "Roughly how much did the S&P 500 fall from peak to bottom in 2007 to 2009?",
      o: ["About 5%", "About 15%", "More than 50%", "About 90%"],
      a: 2, why: "It fell more than half from its peak." },
    { q: "What happened after the 2020 COVID crash?",
      o: ["The market recovered to a new high within about five months", "The market never returned to its previous high", "The market was closed for about a full year", "Prices stayed flat for roughly the next ten years"],
      a: 0, why: "It was one of the fastest recoveries on record." },
    { q: "Who is usually hurt most by a crash?",
      o: ["People who keep buying the same amount monthly", "People with very long time horizons of 20 years", "People who keep an emergency fund in the bank", "People forced or frightened into selling at the bottom"],
      a: 3, why: "Selling at the low point locks in the loss." },
    { q: "What does Japan's market after 1989 show?",
      o: ["Stock markets always recover within about a year", "A single country's market can take decades to recover", "Japan's stock market has never had a large fall", "Crashes only happen in the United States market"],
      a: 1, why: "It is a reason to consider spreading across countries." },
    { q: "During a crash, which question best guides your decision?",
      o: ["What are people saying online today?", "Has my goal or time horizon changed?", "Which stock fell the most?", "What did the market do this morning?"],
      a: 1, why: "If your goal and horizon are the same, the plan usually should be too." }
  ]
},
{
  day: 14,
  title: "Your brain and your money",
  body: `
<p>The biggest risk to many investors is not the market. It is their own reactions. Psychologists have studied this for decades, and the same patterns show up again and again.</p>
<p><b>Loss aversion.</b> Losing NT$1,000 feels roughly twice as bad as gaining NT$1,000 feels good. This makes falls feel unbearable and pushes people to sell at exactly the wrong time.</p>
<p><b>Fear of missing out (FOMO).</b> When a stock or crypto coin is in the news for rising fast, people pile in near the top. By the time something is on everyone's lips, much of the rise has usually happened.</p>
<p><b>Overconfidence.</b> After a few good trades, many people believe they have a special skill. Studies of individual traders show that those who trade the most tend to earn the least, mainly because of costs and badly timed moves.</p>
<p><b>Recency bias.</b> We expect the recent past to continue. After a strong year, we expect another; after a crash, we expect more falls. Markets do not work like that.</p>
<p><b>Checking too often.</b> If you look at your account every day, you will see a loss on many of those days, even in a good year. Each small loss stings. People who check less often tend to feel calmer and make fewer bad decisions.</p>
<p>Some practical defenses:</p>
<ul>
<li><b>Automate.</b> A fixed monthly plan (Day 12) takes daily decisions away.</li>
<li><b>Write your rules down</b> while you are calm (Day 20), and follow them when you are not.</li>
<li><b>Check less.</b> Once a month, or once a quarter, is plenty for a long-term investor.</li>
<li><b>Use a 48-hour rule.</b> Before any unplanned buy or sell, wait two days. Most urges pass.</li>
<li><b>Be wary of tips.</b> Social media, friends, and "sure things" are not research. If it sounds too good to be true, it usually is.</li>
</ul>
<p>Good investing is often a little boring. If your plan feels exciting every day, something may be wrong.</p>
`,
  terms: [
    ["Loss aversion", "Losses feel more painful than equal gains feel good."],
    ["FOMO", "Fear of missing out; buying because others are making money."],
    ["Recency bias", "Expecting recent events to continue."]
  ],
  tryThis: "Decide how often you will check your account (for example, once a month) and set a reminder for that day only.",
  quiz: [
    { q: "What is loss aversion?",
      o: ["Avoiding all investments to stay safe", "Losses feel more painful than equal gains feel good", "A type of insurance sold with investment accounts", "A fee brokers charge when you sell at a loss"],
      a: 1, why: "This imbalance pushes people to sell during falls." },
    { q: "Studies show that individual traders who trade the most tend to:",
      o: ["Earn the most", "Pay no costs", "Earn the least", "Avoid all losses"],
      a: 2, why: "Costs and badly timed moves add up." },
    { q: "Which habit tends to make long-term investors calmer?",
      o: ["Checking their account less often", "Checking prices every hour", "Following daily tips online", "Trading after every news story"],
      a: 0, why: "Frequent checking shows many small losses that trigger fear." },
    { q: "What is the 48-hour rule?",
      o: ["Sell everything every two days", "Only trade on weekends", "Hold every stock for exactly two days", "Wait two days before any unplanned buy or sell"],
      a: 3, why: "A pause lets emotional urges pass." },
    { q: "A friend says a new coin is 'guaranteed to double this month.' What does this lesson suggest?",
      o: ["Buy quickly before the price rises too far", "Be very wary; it sounds too good to be true", "Borrow money so that you can buy even more", "Sell your ETF so you can put it all in the coin"],
      a: 1, why: "Guarantees of fast, large gains are a classic warning sign." }
  ]
},
{
  day: 15,
  title: "Asset allocation: finding your mix",
  body: `
<p><b>Asset allocation</b> is how you divide your long-term money between stocks, bonds, and cash. Research suggests it explains much of how bumpy your investment ride will be, more than which particular fund you pick.</p>
<p>Here is a rough picture of how different mixes have behaved historically. These are illustrations, not forecasts:</p>
<ul>
<li><b>100% stocks:</b> highest expected long-run growth. In a severe crash it could fall around 50%.</li>
<li><b>80% stocks / 20% bonds:</b> slightly lower growth, somewhat smaller falls.</li>
<li><b>60% stocks / 40% bonds:</b> a classic balanced mix. Noticeably smoother, lower long-run growth.</li>
<li><b>Mostly bonds and cash:</b> much calmer, but may struggle to beat inflation over long periods.</li>
</ul>
<p>How do people choose? Three questions help:</p>
<ul>
<li><b>When do I need this money?</b> The longer the time horizon, the more stocks are usually reasonable.</li>
<li><b>How would I feel in a big fall?</b> Your honest answer from Day 5 matters. The best mix is one you can actually hold through a crash.</li>
<li><b>How stable is my income?</b> A steady job with an emergency fund can support more risk than uncertain income.</li>
</ul>
<p>You may have heard simple rules like "hold your age in bonds" (age 30: 30% bonds). These are starting points for thinking, not laws. Many younger investors with long horizons hold mostly stocks; many people nearing a big expense move toward bonds and cash.</p>
<p>Once you choose a mix, markets will push it out of shape. If stocks rise a lot, your 80/20 might drift to 88/12. <b>Rebalancing</b> means moving back to your chosen mix, for example once a year. For a monthly investor, the easiest way is to direct new money to whichever part is below target, instead of selling anything.</p>
<p>There is no single right answer. A mix that is a little too cautious but that you stick with will usually beat an aggressive mix that you abandon in a panic.</p>
`,
  terms: [
    ["Asset allocation", "How you divide money between stocks, bonds, and cash."],
    ["Rebalancing", "Bringing your holdings back to your chosen mix."],
    ["Risk tolerance", "How much ups and downs you can handle, financially and emotionally."]
  ],
  tryThis: "Write down the stock/bond/cash mix you think you could hold through a 30% stock market fall.",
  quiz: [
    { q: "What is asset allocation?",
      o: ["Choosing which single company's stock to buy", "Dividing money between stocks, bonds, and cash", "Picking the broker that has the lowest fees", "Working out how to pay taxes on investments"],
      a: 1, why: "It is the overall mix of asset types." },
    { q: "Generally, a longer time horizon allows:",
      o: ["A higher share of stocks", "Holding only cash", "Not investing at all until later", "Holding only bonds"],
      a: 0, why: "More time to recover from falls supports more stocks." },
    { q: "What is rebalancing?",
      o: ["Selling everything you own once a year", "Moving your account to a new broker", "Moving holdings back to your chosen mix", "Buying more of whatever rose the most"],
      a: 2, why: "Markets cause drift; rebalancing restores the plan." },
    { q: "For a monthly investor, an easy way to rebalance is to:",
      o: ["Sell all of the bonds once every year", "Stop investing for a year to let things settle", "Change the target mix every single month", "Direct new money to the part that is below target"],
      a: 3, why: "This avoids selling and the costs that come with it." },
    { q: "According to this lesson, the best mix is usually:",
      o: ["The one with the highest possible return", "One you can actually hold through a crash", "Always 100% stocks", "Always 50/50"],
      a: 1, why: "A plan you abandon in a panic does not work." }
  ]
},
{
  day: 16,
  title: "Beyond the US: global diversification",
  body: `
<p>The US stock market is the largest in the world, and over the past fifteen years or so it has done better than most others. That is one reason the S&P 500 is so popular. But it was not always so.</p>
<p>From 2000 to 2009, US stocks went roughly nowhere, while several other markets, including many emerging markets, did better. In the 1980s, Japan was the star. Leadership between countries changes over time, and nobody knows in advance which market will lead the next decade.</p>
<p>There are a few ways people think about this:</p>
<ul>
<li><b>US only.</b> Simple. Many US companies earn a large part of their revenue abroad, so you get some global exposure indirectly. The risk is that you are betting on one country.</li>
<li><b>Global market weights.</b> Own the world's stock markets in proportion to their size. A total world fund does this in one product; the US currently makes up roughly 60% of the world market.</li>
<li><b>Home bias.</b> Many people hold extra stocks from their own country. This can feel comfortable, but it adds concentration, especially for a small market.</li>
</ul>
<p>Your situation has an interesting twist: you are a Belizean working in Taiwan, investing in the US. Your "home" currency might be the NT dollar now, the Belize dollar later, or the US dollar. (The Belize dollar is pegged to the US dollar at 2 to 1.) That matters for currency risk: if you expect to spend your money in Belize or the US one day, holding US-dollar assets lowers your currency risk for that future spending.</p>
<p>Global funds exist in several forms: US-listed world or international ETFs, Ireland-based UCITS ETFs (Day 18 explains why some non-US investors prefer these), and Taiwan-listed ETFs that track foreign markets (Day 19).</p>
<p>There is no single right answer. Some investors are happy with US only; others prefer a global spread. What matters is that you choose knowingly, rather than ending up concentrated by accident.</p>
`,
  terms: [
    ["Global diversification", "Spreading stock holdings across many countries."],
    ["Home bias", "Holding more of your own country's stocks than its share of the world market."],
    ["Emerging markets", "Developing economies such as India, Brazil, or Indonesia."]
  ],
  tryThis: "Think about where you are likely to live and spend money in 10 or 20 years. Which currency will matter most to you?",
  quiz: [
    { q: "What happened to US stocks from 2000 to 2009?",
      o: ["They doubled", "They went roughly nowhere", "They rose every year", "They were closed"],
      a: 1, why: "It was a lost decade for US stocks while some other markets did better." },
    { q: "Roughly what share of the world stock market is the US currently?",
      o: ["About 10%", "About 99%", "About 60%", "About 25%"],
      a: 2, why: "The US is the biggest single market, at roughly 60%." },
    { q: "What is home bias?",
      o: ["Holding more of your own country's stocks than its share of the world", "Only investing through apps while you are at home in the evening", "A special tax that some countries charge on local stock holdings", "Avoiding all foreign currencies and keeping only local cash savings"],
      a: 0, why: "It adds concentration in one country." },
    { q: "The Belize dollar is pegged to the US dollar. What does that mean for someone planning to retire in Belize?",
      o: ["US-dollar assets add a large amount of currency risk for that spending", "They must sell all of their US-dollar assets before moving back home", "Exchange rates will not matter in any way for their future spending", "US-dollar assets carry less currency risk for that future spending"],
      a: 3, why: "A fixed 2-to-1 rate links the two currencies." },
    { q: "According to this lesson, what matters most about US-only versus global?",
      o: ["Always picking a global fund in every case", "Choosing knowingly rather than by accident", "Always picking a US-only fund in every case", "Changing between the two every single year"],
      a: 1, why: "Both are defensible; the key is knowing what you chose and why." }
  ]
},
{
  day: 17,
  title: "Taxes for a foreigner holding US ETFs",
  body: `
<p>Taxes are where your situation is different from a typical American investor's. This lesson explains the general rules. Tax rules change and depend on personal details, so confirm anything important with your broker's tax documents or a tax professional.</p>
<p><b>1. US tax on dividends.</b> When a US-based ETF like VOO pays a dividend to a non-US person, the US usually withholds tax before you receive it. The standard rate is <b>30%</b>. Tax treaties can lower this for residents of some countries, but the US has no income tax treaty with Belize, and Taiwan does not have a standard treaty with the US either. (A US bill to cut the dividend rate for Taiwan residents to 15% has been discussed for several years; as of November 2026 we could not confirm that it has taken effect.) So in practice many investors in your position see 30% withheld. Your broker's dividend records show the exact amount.</p>
<p>What does that cost? VOO's dividend yield has recently been about 1% to 1.5% a year. Losing 30% of that is roughly 0.3% to 0.45% of your investment each year. Not huge, but more than VOO's fee, and it compounds.</p>
<p><b>2. Form W-8BEN.</b> When you opened your broker account, you probably filled in a W-8BEN. It tells the US you are not a US person. It needs renewing about every three years; your broker will remind you. Keep it up to date, or the broker may apply backup rules.</p>
<p><b>3. US tax on selling.</b> Generally, a non-US person who is not living in the US is not taxed by the US on gains from selling US stocks or ETFs. The dividend withholding is the main US income tax you meet.</p>
<p><b>4. Taiwan tax.</b> If you live in Taiwan for 183 days or more in a year, you are generally a Taiwan tax resident. Income from outside Taiwan, such as US dividends and gains, falls under Taiwan's alternative minimum tax rules. As of 2026 the National Taxation Bureau explains it this way: if your household's overseas income for the year is under NT$1 million, it is not counted at all. Even above that, tax is due only if your total "basic income" exceeds about NT$7.5 million. For most teachers investing monthly, this will not apply for many years, but keep your annual statements in case.</p>
<p><b>5. Accumulating vs distributing.</b> Some Ireland-based ETFs pay a lower US withholding rate on the dividends they receive (15% under the US-Ireland treaty) and reinvest them. This is one reason some non-US investors look at them. Day 18 covers an even bigger reason.</p>
<p>The habit to build: download your broker's yearly tax statement each spring and save it in one folder. Future you, or a future tax advisor, will thank you.</p>
`,
  terms: [
    ["Withholding tax", "Tax taken out of a payment before you receive it."],
    ["W-8BEN", "A US form that certifies you are not a US person, used by brokers for withholding."],
    ["Tax resident", "Someone taxed by a country as a resident, often based on days lived there."]
  ],
  tryThis: "Find one dividend payment in your broker account. Compare the gross amount with the amount you received. What percentage was withheld?",
  quiz: [
    { q: "What is the standard US withholding rate on dividends paid to non-US persons without a treaty benefit?",
      o: ["0%", "15%", "30%", "50%"],
      a: 2, why: "30% is the standard rate." },
    { q: "Does the US have an income tax treaty with Belize?",
      o: ["No", "Yes, with 0% on dividends", "Yes, with 15% on dividends", "Only for teachers"],
      a: 0, why: "There is no US-Belize income tax treaty." },
    { q: "What does Form W-8BEN do?",
      o: ["Opens a US bank account in your own name", "Pays your Taiwan income taxes automatically", "Gives you permission to trade options in the US", "Certifies to the US that you are not a US person"],
      a: 3, why: "Brokers use it to apply the correct withholding." },
    { q: "Generally, does the US tax a non-US person living outside the US on gains from selling US ETFs?",
      o: ["Yes, at 30%", "Generally no", "Yes, at 50%", "Only on weekends"],
      a: 1, why: "Dividend withholding is the main US income tax for such investors." },
    { q: "Under Taiwan's rules as of 2026, a household's overseas income below what amount is not counted at all?",
      o: ["NT$10,000", "NT$100,000", "NT$7.5 million", "NT$1 million"],
      a: 3, why: "Overseas income under NT$1 million per household per year is not counted." }
  ]
},
{
  day: 18,
  title: "US estate tax: the hidden risk",
  body: `
<p>This topic surprises many non-US investors, and it is worth ten minutes even though it is not pleasant to think about.</p>
<p>When a person who is not a US citizen or US resident dies, the US can charge <b>estate tax</b> on their <b>US-situs assets</b>: assets considered to be located in the US. Shares of US companies and US-based ETFs like VOO count, even if they are held in an account opened from Taiwan.</p>
<p>The key numbers: for non-US persons, the exemption is only about <b>US$60,000</b> (compared with millions for US citizens). Above that, the tax rate rises steeply, up to <b>40%</b>. Some countries have estate tax treaties with the US that change this; Belize does not appear to have one.</p>
<p>In plain terms: if your US-based holdings grew to, say, US$160,000, your family could face a large US tax bill and a slow paperwork process before they receive the money. While your holdings are small, this risk is small. As they grow, it becomes important.</p>
<p>What do non-US investors commonly look into? (These are options to research and discuss with a professional, not instructions.)</p>
<ul>
<li><b>Ireland-domiciled UCITS ETFs.</b> Funds based in Ireland that hold US or world stocks. Because the fund itself is not a US company, its shares are generally not US-situs assets. Many track the same indexes, such as the S&P 500, and many brokers that offer international markets, including IBKR, give access to them.</li>
<li><b>Funds listed in Taiwan</b> or other countries that hold foreign stocks (Day 19).</li>
<li><b>Keeping US-based holdings below the threshold</b> and directing new money elsewhere once you approach it.</li>
<li><b>Naming a beneficiary</b> where your broker allows it, and making sure your family knows the account exists and how to contact the broker.</li>
</ul>
<p>Switching funds can have costs: selling may create a taxable gain in some situations, and there are trading fees. That is why it is worth thinking about early, while amounts are small and changes are cheap.</p>
<p>One small action matters for everyone, whatever they invest in: write down where your accounts are and give that information to someone you trust.</p>
`,
  terms: [
    ["Estate tax", "A tax on what a person leaves behind when they die."],
    ["US-situs asset", "An asset treated as located in the US, such as shares of US companies or US-based ETFs."],
    ["UCITS ETF", "A European-regulated fund; Ireland-based ones are popular with non-US investors."]
  ],
  tryThis: "Write down which accounts you have, where, and how to contact each provider. Decide who you would give this list to.",
  quiz: [
    { q: "For non-US persons, the US estate tax exemption on US-situs assets is about:",
      o: ["US$6,000", "US$60,000", "US$13 million", "There is no exemption"],
      a: 1, why: "It is about US$60,000, far lower than for US citizens." },
    { q: "Are shares of a US-based ETF like VOO generally US-situs assets?",
      o: ["Yes, even if held through an account opened abroad", "No, these shares are never treated that way", "Only if the shares were bought while in the US", "Only once the shares have been held for ten years"],
      a: 0, why: "Where the account is opened does not change this." },
    { q: "Why do some non-US investors look at Ireland-domiciled UCITS ETFs?",
      o: ["They carry no investment risk of any kind", "They pay guaranteed returns every single year", "Their shares are generally not US-situs assets", "They only hold companies that are based in Ireland"],
      a: 2, why: "The fund is not a US company, even if it holds US stocks." },
    { q: "What is the top US estate tax rate mentioned in this lesson?",
      o: ["10%", "20%", "60%", "40%"],
      a: 3, why: "Rates rise steeply, up to 40%." },
    { q: "Why is it better to think about this early?",
      o: ["Because the estate tax disappears as you get older", "Changes are cheaper while amounts are small", "Because brokers require a decision after one year", "Because the exemption amount grows every month"],
      a: 1, why: "Switching later can involve larger gains and costs." }
  ]
},
{
  day: 19,
  title: "Investing from Taiwan as an ARC holder",
  body: `
<p>You found that a bank wanted an APRC before letting you do something. Rules differ by bank and by product, and they change, so here is the general picture to help you ask the right questions.</p>
<p><b>Taiwanese brokerage accounts.</b> Foreigners living in Taiwan with an ARC can generally open a securities account with a Taiwanese broker. Before you can trade, the broker registers you with the Taiwan Stock Exchange as a domestic foreign investor. You usually need your ARC plus a second ID (such as your passport or health insurance card), and a Taiwan bank account for settlement. Some brokers and branches are more familiar with this process than others, so if one says no, try another or ask for a branch that serves foreign clients.</p>
<p><b>What you can buy in Taiwan.</b> Taiwan-listed ETFs trade in NT dollars. Some track Taiwan's market; others track US or world markets. Many brokers offer 定期定額 plans for ETFs, starting from small monthly amounts. Things to check: the fund's fee (Taiwan ETFs often charge more than VOO), how closely it tracks its index, and its trading volume.</p>
<p><b>A note on Taiwan's market.</b> Taiwan's stock market is heavily concentrated: a single company, TSMC, makes up a very large share of the main index, often more than a third. A Taiwan market ETF is therefore much less diversified than it looks.</p>
<p><b>Your IBKR account.</b> An international broker like IBKR gives access to US and many other markets, and it can usually stay with you if you move countries, though the broker may ask you to update your residence and some services vary by country. A Taiwanese brokerage account is simpler for NT-dollar investing, but may be harder to keep or use after you leave Taiwan.</p>
<p><b>Questions to ask a bank or broker:</b></p>
<ul>
<li>Can I open this account with an ARC, or do I need an APRC?</li>
<li>What are the fees for each purchase, and for a monthly plan?</li>
<li>What happens to the account if I move abroad?</li>
<li>Can I name a beneficiary?</li>
</ul>
<p>When you receive your APRC next year, some doors may open more easily, such as longer-term bank products. It is worth asking again then.</p>
`,
  terms: [
    ["ARC", "Alien Resident Certificate: the residence card for foreigners living in Taiwan."],
    ["APRC", "Alien Permanent Resident Certificate: permanent residency, which can make some banking easier."],
    ["Settlement account", "The bank account linked to a brokerage account for paying and receiving money."]
  ],
  tryThis: "Write down the four questions above and keep them on your phone for your next visit to a bank or broker.",
  quiz: [
    { q: "Can foreigners with an ARC generally open a Taiwanese securities account?",
      o: ["Never, foreigners are not allowed to open these accounts in Taiwan", "Generally yes, after the broker registers them with the exchange", "Only with an APRC, since an ARC is never accepted by any broker", "Only for buying bonds, not for any kind of stocks or ETF shares"],
      a: 1, why: "The broker registers you as a domestic foreign investor." },
    { q: "Why is a Taiwan market ETF less diversified than it looks?",
      o: ["It holds only government bonds and some cash", "It holds only five companies from one industry", "One company, TSMC, makes up a very large share", "It changes all of its holdings every single day"],
      a: 2, why: "Heavy concentration in one company reduces diversification." },
    { q: "Compared with VOO, Taiwan-listed ETFs often:",
      o: ["Charge higher fees", "Have no fees", "Trade only in US dollars", "Pay no dividends"],
      a: 0, why: "Many Taiwan ETFs have higher expense ratios." },
    { q: "What is one advantage of an international broker like IBKR for someone who may move?",
      o: ["It guarantees higher returns than any local Taiwan broker", "It lets you avoid all taxes in every country you live in", "It does not ask for any ID when you open your account", "The account can usually stay with you if you move countries"],
      a: 3, why: "Local accounts can be harder to keep after leaving." },
    { q: "If one Taiwan broker says no to an ARC holder, this lesson suggests:",
      o: ["Give up on investing until you leave Taiwan for good", "Try another broker or a branch that serves foreign clients", "Ask a Taiwanese friend to let you use their account", "Wait ten years and then try the same branch again"],
      a: 1, why: "Practice differs by broker and branch. Never use someone else's account." }
  ]
},
{
  day: 20,
  title: "Your one-page investment plan",
  body: `
<p>You made it to the last day. The most useful thing you can do now is write a simple <b>investment plan</b> on one page. Professionals call this an Investment Policy Statement. Yours can be short and plain. Its job is to make decisions for you in advance, so you do not have to make them when you are anxious or excited.</p>
<p>Here is a template. Fill it in with your own words:</p>
<ul>
<li><b>Goal:</b> What is this money for? (for example, retirement, a home, long-term security)</li>
<li><b>Time horizon:</b> When will I start using it?</li>
<li><b>Emergency fund:</b> How much, and where is it kept?</li>
<li><b>Mix:</b> My target split between stocks, bonds, and cash.</li>
<li><b>What I buy:</b> Which fund or funds, and why. (Include where each is based, thinking of Days 17 and 18.)</li>
<li><b>How much and when:</b> My monthly amount and the day I invest.</li>
<li><b>Costs:</b> My total cost per transfer and per purchase, as a percentage.</li>
<li><b>Checking:</b> How often I look at my account.</li>
<li><b>Rebalancing:</b> When and how I return to my mix.</li>
<li><b>In a crash I will:</b> (for example, keep investing monthly and not sell)</li>
<li><b>I will review this plan:</b> once a year, and when my life changes (new job, moving country, APRC, family).</li>
<li><b>Records:</b> Where my yearly tax statements are saved, and who knows where my accounts are.</li>
</ul>
<p>Some things to remember from this course:</p>
<ul>
<li>Higher expected return comes with bigger swings. There is no free lunch.</li>
<li>Diversify broadly and keep costs low. These are the things you control.</li>
<li>Time and regular saving do most of the work through compounding.</li>
<li>Crashes are normal. Your behavior during them matters more than your fund choice.</li>
<li>As a non-US investor, learn about dividend withholding and US estate tax, and consider where your funds are based.</li>
</ul>
<p>Finally, a word of honesty: this course is general education, not personal financial advice. For big decisions, especially about taxes, estate planning, or moving countries, it is worth speaking with a licensed professional who can look at your full situation.</p>
<p>Investing well is mostly about doing a few simple things consistently for a long time. You have already started. Well done.</p>
`,
  terms: [
    ["Investment Policy Statement", "A written plan that sets your goals, mix, and rules in advance."],
    ["Review trigger", "A life event that should prompt you to revisit your plan."],
    ["Consistency", "Doing the plan steadily over many years, which matters more than clever moves."]
  ],
  tryThis: "Fill in the template above in your notes app. Keep it short. Set a calendar reminder to review it one year from today.",
  quiz: [
    { q: "What is the main job of a written investment plan?",
      o: ["To predict where the market is going next year", "To make decisions in advance, before emotions take over", "To impress your broker and get lower fees", "To find a legal way to avoid all taxes"],
      a: 1, why: "It guides you when you are anxious or excited." },
    { q: "Which of these should trigger a review of your plan?",
      o: ["A bad day in the stock market this week", "A frightening news headline about a crash", "Moving to another country or getting your APRC", "A friend's tip about a fast-rising stock"],
      a: 2, why: "Real life changes, not market noise, call for a review." },
    { q: "Which two things did this course say you can control?",
      o: ["Diversification and costs", "Market returns and interest rates", "Exchange rates and crashes", "Dividends and index weights"],
      a: 0, why: "You choose how broadly to diversify and how much to pay." },
    { q: "According to the course, what often matters more than fund choice?",
      o: ["Picking the right day to buy", "Following online tips", "Checking prices daily", "Your behavior during crashes"],
      a: 3, why: "Staying the course through falls is decisive." },
    { q: "For big decisions about taxes or estate planning, the course suggests:",
      o: ["Following social media advice", "Speaking with a licensed professional", "Guessing", "Asking the broker's chat robot only"],
      a: 1, why: "Personal circumstances need personal advice." }
  ]
}
);

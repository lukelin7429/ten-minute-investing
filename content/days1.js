// Days 1-10. General education only, not personal financial advice.
window.DAYS = window.DAYS || [];
window.DAYS.push(
{
  day: 1,
  title: "Why invest at all?",
  body: `
<p>Money sitting in a savings account feels safe, and in one sense it is: the number on the screen does not go down. But prices go up every year. This slow rise in prices is called <b>inflation</b>. If prices rise 2% a year and your savings earn 1%, you are quietly getting poorer, even though your balance grows.</p>
<p>Over 20 or 30 years this adds up. At 2% inflation, something that costs NT$1,000 today will cost about NT$1,490 in 20 years. Money that only keeps up with inflation has not grown at all; it has just stood still.</p>
<p><b>Investing</b> means putting money into things that can grow faster than inflation over long periods, such as shares of companies. In exchange for that higher expected growth, you accept that the value will go up and down, sometimes sharply, along the way.</p>
<p>That trade-off is the heart of this whole course: <b>higher expected return comes with more ups and downs</b>. There is no product that gives high returns with no risk. When someone offers one, be very careful.</p>
<p>A useful way to think about your money is in three buckets:</p>
<ul>
<li><b>Spending money</b>: what you need this month.</li>
<li><b>Safety money</b>: an emergency fund you can reach quickly, kept in a bank.</li>
<li><b>Long-term money</b>: money you will not need for five years or more. Only this bucket belongs in investments like stock ETFs.</li>
</ul>
<p>Why five years? Because stock markets can fall and take several years to recover. If you might need the money next year, a fall could force you to sell at a bad moment. If you will not need it for a long time, you can wait for the recovery.</p>
<p>Over the next 20 days you will learn what you actually own when you buy an ETF, what it costs, what the risks are, and how to build a simple plan you can stick with. Ten minutes a day is enough.</p>
`,
  terms: [
    ["Rising prices risk", "The general rise in prices over time, which reduces what your money can buy."],
    ["Investing", "Putting money into assets that can grow, accepting that their value will move up and down."],
    ["Time horizon", "How long until you need the money. Longer horizons can handle more ups and downs."]
  ],
  tryThis: "Write down roughly how much of your money is spending money, safety money, and long-term money. You do not need exact numbers.",
  quiz: [
    { q: "Your savings earn 1% a year while prices rise 2% a year. What is happening to your money?",
      o: ["It is growing faster than prices", "It is buying a little less each year", "It is staying exactly the same in value", "It is protected from any loss"],
      a: 1, why: "If prices rise faster than your savings grow, each dollar buys less over time." },
    { q: "Which money belongs in long-term investments such as stock ETFs?",
      o: ["Money set aside for rent and bills next month", "Your emergency fund for sudden medical costs", "Money you will not need for five years or more", "Savings for a trip home next spring or summer"],
      a: 2, why: "Stocks can fall and take years to recover, so only long-term money should be there." },
    { q: "What is the basic trade-off in investing?",
      o: ["Higher expected return comes with more ups and downs", "Higher return always comes with lower risk overall", "Low-risk products always earn the most over time", "Risk disappears completely if you check prices daily"],
      a: 0, why: "There is no high-return, no-risk product. Return and risk come together." },
    { q: "Why might someone who needs money next year avoid putting it in stocks?",
      o: ["Stocks cannot be sold quickly in an emergency", "Stocks always lose money over any one-year period", "Banks in Taiwan do not allow short-term investing", "A fall could force them to sell at a bad moment"],
      a: 3, why: "Stocks can be sold any day, but if the market is down when you need the cash, you lock in the loss." },
    { q: "At about 2% inflation, roughly what will something costing NT$1,000 today cost in 20 years?",
      o: ["NT$1,020", "NT$1,490", "NT$4,000", "NT$1,000"],
      a: 1, why: "Small yearly increases compound: 1.02 to the 20th power is about 1.49." }
  ]
},
{
  day: 2,
  title: "Before you invest: the foundation",
  body: `
<p>Before putting money into the market, most financial educators suggest checking three things. Think of them as the foundation under a house. Without them, even a good investment plan can collapse.</p>
<p><b>1. An emergency fund.</b> This is money set aside for surprises: a medical bill, a flight home, a broken phone, a gap between contracts. A common guideline is three to six months of basic living costs. It should sit somewhere safe and easy to reach, like a bank savings account, not in stocks.</p>
<p>Why does this matter for investing? Because without an emergency fund, a surprise bill might force you to sell your investments, possibly right after the market has dropped. The emergency fund protects your investments from your own life.</p>
<p><b>2. No expensive debt.</b> Credit card debt often charges 15% a year or more. No ordinary investment reliably earns that much. Paying off a high-interest card is like earning a guaranteed 15% return. So expensive debt usually comes first.</p>
<p><b>3. A clear reason.</b> What is the money for? Retirement? A house in ten years? Simply building wealth slowly? Your goal tells you your time horizon, and your time horizon tells you how much risk makes sense.</p>
<p>There is also a fourth, softer check: <b>Do you understand what you are buying?</b> A good rule is: if you cannot explain it to a friend in two or three sentences, wait until you can. That is exactly what this course is for.</p>
<p>None of this means you must wait years before investing. Many people build their emergency fund and start investing small amounts at the same time. The point is to know where you stand, so that a bad month in the market, or a bad month in your life, does not turn into a crisis.</p>
<p>Being a foreigner working in Taiwan adds one more thing to think about: your plans. If you may move to another country in a few years, keep in mind which currency you will spend your money in later, and whether your accounts will still work from there. We will come back to this on Day 19.</p>
`,
  terms: [
    ["Emergency fund", "Cash set aside for unexpected costs, usually three to six months of basic expenses."],
    ["High-interest debt", "Debt such as credit card balances that charges a high yearly interest rate."],
    ["Goal", "What the money is for. It sets your time horizon and how much risk is reasonable."]
  ],
  tryThis: "Estimate your basic monthly costs (rent, food, transport, phone). Multiply by three. That is a starting target for an emergency fund.",
  quiz: [
    { q: "What is the main job of an emergency fund for an investor?",
      o: ["To earn the highest possible return on your spare cash", "To buy extra stocks whenever the market drops a little", "To avoid being forced to sell investments when life surprises you", "To pay brokerage fees and currency conversion costs each month"],
      a: 2, why: "It keeps surprises from forcing you to sell investments at a bad time." },
    { q: "Where should an emergency fund usually be kept?",
      o: ["In a single company's stock", "In a safe, easy-to-reach bank account", "In a stock ETF", "In a long-term fixed deposit you cannot touch"],
      a: 1, why: "It must be safe and available quickly." },
    { q: "Why is paying off credit card debt often a good first step?",
      o: ["It is like earning a guaranteed high return", "Banks require it before you may open any account", "It pushes the stock market higher for everyone", "Credit card balances usually charge no interest"],
      a: 0, why: "Avoiding a 15% interest charge is like earning 15%, with no risk." },
    { q: "A common guideline for the size of an emergency fund is:",
      o: ["One or two weeks of basic expenses", "Ten full years of living expenses", "Whatever happens to be left after investing", "Three to six months of basic living costs"],
      a: 3, why: "Three to six months of basic costs is the usual starting guideline." },
    { q: "Which question helps decide how much risk is reasonable?",
      o: ["Which ETF is the most popular online this week?", "What is the money for, and when will I need it?", "What did the stock market do yesterday afternoon?", "Which broker app has the nicest design and colors?"],
      a: 1, why: "Your goal sets your time horizon, and your time horizon guides how much risk makes sense." }
  ]
},
{
  day: 3,
  title: "What is a stock?",
  body: `
<p>A <b>stock</b> (also called a <b>share</b>) is a small piece of ownership in a company. If a company is divided into one million shares and you own one thousand, you own 0.1% of that company.</p>
<p>Owning a share gives you a claim on the company's future profits. Shareholders benefit in two ways:</p>
<ul>
<li><b>Price growth.</b> If the company grows and earns more, people are usually willing to pay more for its shares. You can sell for more than you paid.</li>
<li><b>Dividends.</b> Some companies pay part of their profits to shareholders in cash, often every three months.</li>
</ul>
<p>Shares are bought and sold on a <b>stock exchange</b>, such as the New York Stock Exchange, Nasdaq, or the Taiwan Stock Exchange. The price changes every moment the market is open, based on what buyers will pay and what sellers will accept.</p>
<p>Why do prices move so much? Because a share's value depends on profits far into the future, and nobody knows the future. News, interest rates, the economy, and simple fear or excitement all change people's guesses. In the short run, prices can swing for reasons that have little to do with the company itself.</p>
<p>The risk with a single stock is real. A company can do badly or even go bankrupt, and its shares can lose most or all of their value. Famous companies have failed before. That is why most beginners are advised not to put a large part of their money into one company.</p>
<p>Over long periods, though, stock markets as a whole have grown, because companies as a group tend to grow their profits along with the economy. The key words are "as a whole" and "long periods." Tomorrow we will look at the other main building block, bonds, and then at how owning many stocks at once changes the picture.</p>
`,
  terms: [
    ["Stock / share", "A small unit of ownership in a company."],
    ["Dividend", "Cash a company pays to its shareholders from its profits."],
    ["Stock exchange", "A market where shares are bought and sold, such as NYSE, Nasdaq, or TWSE."]
  ],
  tryThis: "Think of three companies whose products you used today. Each of them is (or is part of) a company with shareholders.",
  quiz: [
    { q: "What do you own when you buy a share?",
      o: ["A loan to the company that pays interest", "A small piece of ownership in the company", "A promise of fixed interest every quarter", "A product the company makes and sells"],
      a: 1, why: "A share is part ownership of the company." },
    { q: "What is a dividend?",
      o: ["A fee you pay the broker each time you buy shares", "The current market price of one share of stock", "Cash a company pays shareholders from its profits", "A tax the government charges on stock investments"],
      a: 2, why: "Dividends are part of profits paid out in cash to shareholders." },
    { q: "Why do share prices change so often?",
      o: ["Companies change their own share prices each morning", "The government sets new prices for shares each day", "Prices only change on the days when dividends are paid", "People keep changing their guesses about future profits"],
      a: 3, why: "Prices reflect buyers' and sellers' changing views of the future." },
    { q: "What is a main risk of owning just one company's stock?",
      o: ["That company can do badly and its shares can fall sharply", "You must work for that company as an employee", "You are not allowed to sell it for at least five years", "It is never allowed to pay you any dividends at all"],
      a: 0, why: "A single company can fail, so concentrated holdings carry high risk." },
    { q: "Over long periods, why have stock markets as a whole tended to grow?",
      o: ["Because share prices never fall for more than a few months", "Because companies as a group tend to grow their profits with the economy", "Because governments guarantee the value of all listed shares", "Because dividends are fixed by law and paid every single year"],
      a: 1, why: "Broad markets follow the long-run growth of company profits, with many ups and downs." }
  ]
},
{
  day: 4,
  title: "Bonds and cash",
  body: `
<p>If a stock is ownership, a <b>bond</b> is a loan. When you buy a bond, you lend money to a government or a company. In return, they promise to pay you interest regularly and to give your money back on a set date, called the <b>maturity date</b>.</p>
<p>For example, a 10-year government bond might pay 4% interest a year. You lend 1,000 dollars, receive 40 dollars a year for ten years, and get your 1,000 dollars back at the end.</p>
<p>Bonds are usually calmer than stocks. Their prices still move, especially when interest rates change, but much less wildly. The trade-off is that their long-run returns are usually lower than stocks.</p>
<p>Why do bond prices move with interest rates? Imagine you hold a bond paying 4%. If new bonds start paying 5%, nobody will pay full price for your 4% bond anymore, so its price falls. If rates drop to 3%, your 4% bond becomes more attractive, and its price rises. Longer bonds feel this effect more strongly.</p>
<p>Bonds also carry <b>credit risk</b>: the borrower might not pay. Bonds from stable governments are considered very safe. Bonds from weaker companies pay more interest precisely because the risk is higher.</p>
<p><b>Cash</b> (bank deposits, money market funds) is the calmest of all. It does not fall in value in a normal year, but over long periods it usually barely keeps up with inflation.</p>
<p>Here is a simple way to remember the three:</p>
<ul>
<li><b>Stocks</b>: highest expected growth, biggest swings.</li>
<li><b>Bonds</b>: moderate growth, smaller swings.</li>
<li><b>Cash</b>: little growth, almost no swings.</li>
</ul>
<p>Many investors hold a mix. The stocks provide growth; the bonds and cash soften the falls and give you something stable to rely on. On Day 15 we will look at how people decide on the mix.</p>
`,
  terms: [
    ["Bond", "A loan to a government or company that pays interest and returns your money at maturity."],
    ["Maturity date", "The date when a bond's borrower repays the original amount."],
    ["Credit risk", "The risk that a borrower fails to pay interest or repay the loan."]
  ],
  tryThis: "Rank stocks, bonds, and cash from calmest to most volatile, then from lowest to highest expected long-run growth. Notice the two lists are the same order.",
  quiz: [
    { q: "What are you doing when you buy a bond?",
      o: ["Buying a small piece of a company", "Opening a savings account at a bank", "Lending money to a government or company", "Buying a foreign currency to hold"],
      a: 2, why: "A bond is a loan that pays interest." },
    { q: "If interest rates rise, what usually happens to the price of existing bonds?",
      o: ["It falls", "It rises, because it owns so many stocks", "It stays the same", "It doubles"],
      a: 0, why: "Older bonds paying lower interest become less attractive, so their prices fall." },
    { q: "Why do bonds from weaker companies pay higher interest?",
      o: ["Because they are guaranteed by the government", "Because there is more risk they will not pay", "Because they mature sooner", "Because they are more popular"],
      a: 1, why: "Higher interest compensates lenders for higher credit risk." },
    { q: "Which usually has the biggest swings in value?",
      o: ["Cash", "Short-term government bonds", "A bank deposit", "Stocks"],
      a: 3, why: "Stocks have the highest expected growth and the biggest swings." },
    { q: "What is a common reason to hold some bonds or cash alongside stocks?",
      o: ["To guarantee high returns every year", "To avoid paying any taxes on investing", "To soften falls and keep something stable", "Because stocks cannot be sold quickly enough"],
      a: 2, why: "Calmer assets cushion the portfolio when stocks drop." }
  ]
},
{
  day: 5,
  title: "Risk, return, and volatility",
  body: `
<p>When people say an investment is "risky," they usually mean its value can move a lot, especially downward. The technical word for how much a price swings is <b>volatility</b>.</p>
<p>Look at a broad US stock index over the last hundred years. In a typical year it has gained something like 7 to 10%. But "typical" hides a lot. Some years it rose more than 30%. In 2008 it fell around 37%. In early 2020 it dropped about a third in a few weeks, then recovered within months.</p>
<p>So the long-run average is good, but the ride is bumpy. Here is the honest picture for a broad stock fund:</p>
<ul>
<li>In any single year, there is a real chance of losing money.</li>
<li>Over five years, losses become less common, but still happen.</li>
<li>Over 15 to 20 years, broad markets have historically ended higher, though past results do not guarantee the future.</li>
</ul>
<p>This is why your time horizon matters so much. Volatility is painful but survivable if you do not need to sell during a fall. It becomes real damage when you are forced, or frightened, into selling at the bottom.</p>
<p>There are different kinds of risk to keep apart:</p>
<ul>
<li><b>Market risk</b>: the whole market falls. You cannot avoid this if you own stocks.</li>
<li><b>Single-company risk</b>: one company fails. You can greatly reduce this by owning many companies.</li>
<li><b>Currency risk</b>: your investment is in US dollars but you live on New Taiwan dollars, or you may later live on Belize dollars. Exchange rates can help or hurt.</li>
<li><b>Behavior risk</b>: you panic and sell at a bad time. This one is often the most costly, and it is fully in your control.</li>
</ul>
<p>A good test before investing: imagine your account dropping 30% next year. Would you hold on, or would you sell? Answer honestly. If you would sell, a calmer mix may suit you better.</p>
`,
  terms: [
    ["Volatility", "How much and how quickly an investment's price moves up and down."],
    ["Market-wide risk", "The risk that the whole market falls; it cannot be removed by owning more stocks."],
    ["Exchange-rate risk", "The risk that exchange-rate changes reduce the value of a foreign investment in your home currency."]
  ],
  tryThis: "Imagine your investment falls from NT$100,000 to NT$70,000 in a year. Write one sentence about what you would do, and why.",
  quiz: [
    { q: "What does volatility describe?",
      o: ["How much a price moves up and down", "The fee you pay a broker", "The dividend a company pays", "The number of shares a company has"],
      a: 0, why: "Volatility is the size and speed of price swings." },
    { q: "Why does a longer time horizon help with stock investing?",
      o: ["Stocks have never fallen in value over any period longer than a year", "You have time to wait for recoveries instead of selling at a low point", "Fees on your account disappear completely after about ten years", "Price swings become zero once you have held a fund for a long time"],
      a: 1, why: "Time lets you ride out falls without being forced to sell." },
    { q: "Which risk can be greatly reduced by owning many companies?",
      o: ["Market risk: a broad fall", "Currency risk: exchange rates", "Single-company risk", "Inflation slowly reducing your money"],
      a: 2, why: "Owning many companies limits the damage from any single failure." },
    { q: "Which risk is often the most costly and is fully in your control?",
      o: ["Currency risk", "Interest-rate risk on bonds", "Market risk", "Behavior risk: panic selling"],
      a: 3, why: "Selling in fear at the bottom turns a temporary fall into a permanent loss." },
    { q: "You hold a US-dollar ETF and live on New Taiwan dollars. Which risk does this add?",
      o: ["Credit risk", "Currency risk", "Bond risk", "No extra risk"],
      a: 1, why: "Changes in the USD/NTD exchange rate change the value in your spending currency." }
  ]
},
{
  day: 6,
  title: "Diversification: don't hold one egg",
  body: `
<p><b>Diversification</b> means spreading your money across many investments so that no single one can sink you. You have probably heard the saying, "Don't put all your eggs in one basket."</p>
<p>Here is why it works. Imagine you own just one company. If it has a scandal or a bad product, your whole investment can fall 50% or more. Now imagine you own 500 companies, each a small slice. If one fails, it barely moves the total. Other companies may be doing well at the same time.</p>
<p>Diversification works across several dimensions:</p>
<ul>
<li><b>Number of companies.</b> Owning hundreds instead of a handful.</li>
<li><b>Industries.</b> Technology, health care, banks, energy, consumer goods. Different industries do well at different times.</li>
<li><b>Countries.</b> The US, Europe, Japan, Taiwan, emerging markets. Over some decades the US has led; over others it has lagged.</li>
<li><b>Asset types.</b> Stocks, bonds, and cash behave differently.</li>
</ul>
<p>What diversification cannot do is remove market risk. When the whole market falls, as in 2008 or 2020, a diversified stock fund falls too. Diversification protects you from the failure of individual pieces, not from the weather affecting all of them.</p>
<p>A common beginner mistake is <b>false diversification</b>: owning five different funds that all hold nearly the same big US companies. It looks diversified, but it is really one basket with five labels. When you buy more than one fund, check what is inside each.</p>
<p>Another mistake is the opposite: owning so many things that you cannot keep track of them. For most people, one to three broad, low-cost funds can provide excellent diversification. Simple is not a weakness here; it is a strength.</p>
<p>Tomorrow we will see the tool that makes diversification easy and cheap: the index fund.</p>
`,
  terms: [
    ["Diversification", "Spreading money across many investments so no single one can do great damage."],
    ["False diversification", "Owning several funds that hold mostly the same things."],
    ["Sector", "A group of related industries, such as technology or health care."]
  ],
  tryThis: "List the ways your current investment is diversified: how many companies, how many industries, how many countries.",
  quiz: [
    { q: "What does diversification protect you from most directly?",
      o: ["The failure of a single investment", "Every possible kind of market fall", "Inflation", "Paying any taxes on your dividends"],
      a: 0, why: "Spreading money out limits the damage from any one failure." },
    { q: "In a broad market crash, what usually happens to a diversified stock fund?",
      o: ["It rises", "It is completely unaffected by the crash", "It falls too, because market risk remains", "It is sold automatically to protect you"],
      a: 2, why: "Diversification does not remove market risk." },
    { q: "What is false diversification?",
      o: ["Owning a mix of stocks, bonds, and some cash in one account", "Owning several funds that hold mostly the same companies", "Owning several funds that each focus on a different country", "Owning only cash and avoiding the stock market completely"],
      a: 1, why: "Different labels, same contents, so the risk is not really spread." },
    { q: "Which of these is a dimension of diversification?",
      o: ["The color scheme of your broker app", "The exact time of day that you buy", "The city where your broker is located", "Spreading across industries and countries"],
      a: 3, why: "Industries, countries, number of companies, and asset types are the main dimensions." },
    { q: "For most beginners, how many broad, low-cost funds can give good diversification?",
      o: ["At least twenty", "One to three", "Exactly ten", "None; you must pick single stocks"],
      a: 1, why: "A few broad funds can hold thousands of companies." }
  ]
},
{
  day: 7,
  title: "Index funds: owning the whole market",
  body: `
<p>An <b>index</b> is a list of companies chosen by a fixed rule, used to measure part of the market. The <b>S&P 500</b>, for example, tracks about 500 large US companies. Taiwan's TAIEX tracks companies listed on the Taiwan Stock Exchange.</p>
<p>An <b>index fund</b> simply buys all (or nearly all) of the companies in an index, in the same proportions. It does not try to guess which ones will win. It just owns the whole list.</p>
<p>The alternative is an <b>actively managed fund</b>, where a manager picks stocks they believe will beat the market. That sounds better, so why do so many experts recommend index funds to beginners?</p>
<ul>
<li><b>Most active funds do not beat their index over long periods.</b> Year after year, studies (such as S&P's SPIVA reports) find that a large majority of active US stock funds trail the index over 10 to 15 years, after fees.</li>
<li><b>Costs.</b> Active funds pay managers and researchers and trade more often. Those costs come out of your returns. Index funds are often far cheaper.</li>
<li><b>Predictability.</b> With an index fund you know what you own and you will get the market's return, minus a small fee. No surprises from a manager's bad bets.</li>
</ul>
<p>Think about it this way: all investors together own the whole market. Before costs, the average investor must earn the market's return. After costs, the average investor must earn less. Index funds keep costs very low, so their investors land close to the market's return, which beats most people who pay more to try to beat it.</p>
<p>Index investing is sometimes called <b>passive investing</b>. "Passive" does not mean lazy. It means you accept the market's return instead of paying someone to chase a better one, and you spend your energy on the things you can control: saving regularly, keeping costs low, and staying calm.</p>
`,
  terms: [
    ["Index", "A rule-based list of companies used to measure a market, such as the S&P 500."],
    ["Index fund", "A fund that owns the companies in an index, without trying to pick winners."],
    ["Active fund", "A fund whose manager picks investments to try to beat the market, usually at higher cost."]
  ],
  tryThis: "Look up the name of the index your ETF follows. (Hint for VOO: it is in tomorrow's lesson.)",
  quiz: [
    { q: "What does an index fund do?",
      o: ["Picks the stocks it expects to do best each month", "Owns the companies in an index, in the same proportions", "Invests only in government and company bonds", "Guarantees a fixed return to every one of its owners"],
      a: 1, why: "It holds the whole index rather than guessing winners." },
    { q: "According to long-term studies like SPIVA, most active US stock funds over 10 to 15 years:",
      o: ["Trail their index after fees", "Beat their index easily", "Match their index exactly", "Lose all their money"],
      a: 0, why: "A large majority fall behind their index once costs are counted." },
    { q: "Why must the average investor, after costs, earn less than the market?",
      o: ["Because stock markets always fall in the years after costs are paid", "Because the government takes a fixed share of every investor's gains", "Because index funds are allowed to hold only the very best stocks", "Because all investors together own the market, and costs come out of that return"],
      a: 3, why: "Before costs the average equals the market; costs push it below." },
    { q: "What does 'passive investing' mean here?",
      o: ["Never saving money and spending whatever is left each month", "Letting a friend or relative choose all of your investments", "Accepting the market's return at low cost instead of trying to beat it", "Holding only cash so that your balance never goes down at all"],
      a: 2, why: "Passive means tracking the market rather than chasing it." },
    { q: "Which of these is a major advantage of index funds?",
      o: ["Guaranteed profits in every year", "Low costs and knowing what you own", "Prices that never change at all", "No need to open any kind of account"],
      a: 1, why: "Low fees and transparency are their main strengths." }
  ]
},
{
  day: 8,
  title: "What exactly is an ETF?",
  body: `
<p>An <b>ETF</b> (exchange-traded fund) is a fund that trades on a stock exchange like a single stock. When you buy one share of an ETF, you are buying a small slice of everything the fund holds.</p>
<p>Most popular ETFs are index funds. So one ETF share can give you a piece of hundreds or thousands of companies in a single purchase. That is why ETFs have become the main tool for ordinary investors.</p>
<p>Some useful facts about how ETFs work:</p>
<ul>
<li><b>They trade all day.</b> You buy and sell through a broker while the exchange is open, at the current market price.</li>
<li><b>Price and value.</b> Each ETF has a <b>net asset value</b> (NAV), the value of everything it holds divided by its shares. For large, popular ETFs the trading price stays very close to the NAV.</li>
<li><b>Bid and ask.</b> The <b>bid</b> is the highest price a buyer offers; the <b>ask</b> is the lowest price a seller accepts. The gap is the <b>spread</b>, a small hidden cost. For big ETFs it is tiny.</li>
<li><b>Dividends.</b> When the companies inside pay dividends, the ETF collects them and passes them to you, usually every quarter. Some ETFs (often those based in Ireland) reinvest dividends automatically instead; these are called <b>accumulating</b> ETFs.</li>
<li><b>Ongoing fee.</b> Every ETF charges a yearly fee called the <b>expense ratio</b>, taken out quietly from the fund. More on this on Day 10.</li>
</ul>
<p>Two simple order types are worth knowing. A <b>market order</b> buys right away at whatever the current price is. A <b>limit order</b> says, "Buy only at this price or better." For a large ETF during normal trading hours, either is usually fine; a limit order gives you more control, especially when the market has just opened or is moving fast.</p>
<p>One caution: not every ETF is a simple index fund. Some use borrowed money to double or triple daily moves (<b>leveraged ETFs</b>), or bet on prices falling (<b>inverse ETFs</b>). These are built for short-term traders and can lose value over time even when the market goes nowhere. Beginners are generally advised to avoid them.</p>
`,
  terms: [
    ["ETF", "A fund that trades on an exchange like a stock; most track an index."],
    ["NAV", "Net asset value: the value of the fund's holdings per share."],
    ["Spread", "The gap between the bid and ask prices, a small cost when trading."],
    ["Leveraged ETF", "An ETF designed to multiply daily moves; risky for long-term holding."]
  ],
  tryThis: "In your broker app, find your ETF and look for the bid and ask prices. How big is the gap?",
  quiz: [
    { q: "What do you get when you buy one share of an index ETF?",
      o: ["Part ownership of the fund company itself", "A small slice of everything the fund holds", "A single share of one large company", "A government bond paying fixed interest"],
      a: 1, why: "One ETF share represents a slice of the whole portfolio." },
    { q: "What is the 'spread'?",
      o: ["The yearly fee of the fund", "The dividend rate", "The gap between bid and ask prices", "The number of companies in the fund"],
      a: 2, why: "The bid-ask gap is a small cost of trading." },
    { q: "What does a limit order do?",
      o: ["Buys only at your chosen price or better", "Buys immediately at any price", "Sells automatically every month", "Limits how many ETFs you can own"],
      a: 0, why: "A limit order sets the worst price you will accept." },
    { q: "What is an accumulating ETF?",
      o: ["One that only holds government and corporate bonds in its portfolio", "One that is designed to double the daily move of its index", "One that charges no yearly fee because it is managed by a computer", "One that reinvests dividends automatically instead of paying them out"],
      a: 3, why: "Accumulating ETFs keep and reinvest dividends inside the fund." },
    { q: "Why are leveraged and inverse ETFs usually not for beginners?",
      o: ["They are not allowed to be bought by investors living in Taiwan", "They are built for short-term trading and can lose value over time", "They pay out far too many dividends each quarter for most people", "They cannot be sold once you buy them unless the fund closes"],
      a: 1, why: "Daily resetting makes them unsuitable for long-term holding." }
  ]
},
{
  day: 9,
  title: "Your ETF: VOO and the S&P 500",
  body: `
<p>You mentioned that you bought <b>VOO</b>. Let's look at what you actually own. (This is a description, not a recommendation to buy or sell.)</p>
<p>VOO is the Vanguard S&P 500 ETF. It tracks the <b>S&P 500 index</b>: about 500 of the largest companies listed in the United States. Vanguard is one of the world's largest fund companies and is known for low costs. VOO's yearly fee (expense ratio) is about 0.03%, which is very low.</p>
<p>So when you hold VOO, you own tiny pieces of companies such as Apple, Microsoft, Nvidia, Amazon, and hundreds more, across technology, health care, banks, energy, and consumer goods.</p>
<p>Some things worth understanding about the S&P 500:</p>
<ul>
<li><b>It is weighted by size.</b> Bigger companies take a bigger share. In recent years the ten largest companies have made up roughly a third of the index. So VOO is diversified, but it leans heavily on a few giant firms.</li>
<li><b>It is US only.</b> The US is the largest stock market in the world, and many US companies earn money globally. But VOO owns no companies based in Europe, Japan, Taiwan, or elsewhere.</li>
<li><b>It is large companies only.</b> Smaller companies are not included.</li>
<li><b>It pays dividends.</b> VOO pays dividends quarterly. As a non-US person, part of each dividend is withheld as US tax. We will cover this on Day 17.</li>
<li><b>It is priced in US dollars.</b> Your returns, measured in New Taiwan dollars, will also depend on the exchange rate.</li>
</ul>
<p>None of these points means VOO is a bad choice. It is one of the most widely held funds in the world. They simply mean you should know what you own: a low-cost, US-only, large-company fund that is strongly tied to the biggest tech firms.</p>
<p>Many investors hold an S&P 500 fund as a core, and some add other funds for countries outside the US. Whether that makes sense for you depends on your goals and comfort, which we will look at on Day 16.</p>
`,
  terms: [
    ["VOO", "Vanguard's ETF that tracks the S&P 500 index, priced in US dollars."],
    ["S&P 500", "An index of about 500 large companies listed in the United States."],
    ["Market-cap weighting", "Bigger companies make up a bigger share of the index."]
  ],
  tryThis: "Open VOO's page on your broker app or Vanguard's website and find its top ten holdings. What share of the fund do they make up together?",
  quiz: [
    { q: "What index does VOO track?",
      o: ["The TAIEX", "The S&P 500", "A world bond index", "The Nasdaq Japan index"],
      a: 1, why: "VOO is Vanguard's S&P 500 ETF." },
    { q: "Roughly how many companies are in the S&P 500?",
      o: ["About 50", "About 5,000", "About 500", "About 10"],
      a: 2, why: "It tracks about 500 large US companies." },
    { q: "What does 'weighted by size' mean for the S&P 500?",
      o: ["Bigger companies make up a bigger share of the index", "Every company in the index has exactly the same share", "Smaller companies are favored to balance the big ones", "Only the companies in the heaviest industries are included"],
      a: 0, why: "Market-cap weighting means the largest firms carry the most weight." },
    { q: "Which of these does VOO NOT hold?",
      o: ["Large US technology companies", "US banks", "US health care companies", "Companies based in Taiwan or Europe"],
      a: 3, why: "VOO is US-only." },
    { q: "VOO's yearly fee of about 0.03% means that on US$10,000 you pay roughly:",
      o: ["US$300 a year", "US$3 a year", "US$30 a year", "Nothing at all"],
      a: 1, why: "0.03% of 10,000 is 3." }
  ]
},
{
  day: 10,
  title: "Costs: the quiet thief",
  body: `
<p>You cannot control what the market does. You can control what you pay. Over decades, costs make a surprisingly large difference.</p>
<p>The main costs of investing:</p>
<ul>
<li><b>Expense ratio.</b> The yearly fee charged by the fund, as a percentage of what you hold. You never see a bill; it is taken out inside the fund. VOO's is about 0.03%. Some active funds charge 1% to 2%.</li>
<li><b>Commission.</b> A fee your broker may charge each time you buy or sell. Many brokers now charge little or nothing for US ETFs, but check your account's fee schedule.</li>
<li><b>Currency conversion.</b> Changing NTD to USD costs something, either a fee or a less favorable exchange rate. Banks often build a margin into the rate. Some brokers are much cheaper than banks for this.</li>
<li><b>Transfer fees.</b> Sending money abroad by international wire can cost a fixed fee each time, from both the sending and receiving bank.</li>
<li><b>Spread.</b> The small bid-ask gap from Day 8.</li>
<li><b>Taxes on dividends.</b> Covered on Day 17.</li>
</ul>
<p>Why do small percentages matter so much? Because they compound, just like returns do. Suppose you invest a total amount that grows at 7% a year for 30 years. With a 0.03% fee you end up with about 7.5 times your money. With a 1% fee, about 5.7 times. That 1% fee quietly takes almost a quarter of the final result.</p>
<p>For someone investing a fixed amount every month, transfer fees deserve special attention. If you wire NT$5,000 abroad each month and pay NT$500 in fees each time, you lose 10% before you even invest. In that case, it may be cheaper to transfer less often in larger amounts, or to use a cheaper method. Look at the total cost per transfer, not just the headline fee.</p>
<p>A simple habit: once a year, write down every cost you paid (fees, conversion, transfers) as a percentage of what you invested. If the total is well under 1%, you are doing fine. If it is higher, look for the biggest piece and see whether it can be reduced.</p>
`,
  terms: [
    ["Expense ratio", "A fund's yearly fee, as a percentage of your holding, taken out inside the fund."],
    ["Commission", "A fee a broker charges per trade."],
    ["Conversion cost", "What you lose when changing one currency into another, through fees or exchange-rate margins."]
  ],
  tryThis: "Find out exactly what it costs you to move money from your Taiwan bank to your brokerage account each time. Divide by the amount you move to get a percentage.",
  quiz: [
    { q: "Which cost is taken out inside the fund every year without a separate bill?",
      o: ["The expense ratio", "The commission", "The wire transfer fee", "The spread"],
      a: 0, why: "The expense ratio is deducted inside the fund." },
    { q: "Why do small yearly fees matter over decades?",
      o: ["They are charged only once, when you first buy", "They compound and reduce growth year after year", "They are refunded to you when you finally sell", "They only apply to bonds and never to stock funds"],
      a: 1, why: "Fees reduce the base that compounds every year." },
    { q: "You wire NT$5,000 abroad and pay NT$500 in fees. What percentage is lost before investing?",
      o: ["1%", "5%", "0.5%", "10%"],
      a: 3, why: "500 is 10% of 5,000." },
    { q: "Where can currency conversion costs hide?",
      o: ["In the dividend the stock pays", "In the index the fund tracks", "In a less favorable exchange rate", "In the number of shares you hold"],
      a: 2, why: "Banks often build a margin into the rate rather than showing a fee." },
    { q: "If transfer fees are fixed per transfer, which approach often costs less in total?",
      o: ["Many tiny transfers", "Fewer, larger transfers", "Transferring only on weekends", "Using a different ETF"],
      a: 1, why: "A fixed fee hurts less when spread over a larger amount." }
  ]
}
);

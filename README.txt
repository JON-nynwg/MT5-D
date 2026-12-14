MT5 DESK — DERIV TRADING PLATFORM

WHAT'S INSIDE
- Live Deriv prices (public WebSocket) for forex, gold, crypto and synthetic indices, with search, categories and favourites.
- Candle/line chart, M1-H1-H4-D1 timeframes, MA 20 / EMA 50, crosshair, pan/zoom, live price tag and trade lines.
- Three account modes (top bar):
    Practice    virtual $10,000, live Deriv prices, no login needed.
    Deriv demo  real Deriv demo account through your own login.
    Deriv real  real-money Deriv account (confirmation dialog before every trade, red banner).
- Trades are Deriv multipliers (Buy = MULTUP, Sell = MULTDOWN) with stake, multiplier, stop loss, take profit.
- ONE TRADE AT A TIME: you can open a buy or a sell, never both together. Close the open trade first.
- PRACTICE MODE STARTS EVERY TRADE AT -$5 (change it in Settings). On Deriv accounts the P/L shown is always the broker's real figure.
- Light / Match system / Dark theme switcher.

CONNECT A DERIV ACCOUNT
1. Register an app at developers.deriv.com to get an App ID.
2. Create a Personal Access Token in your Deriv account with the "trade" scope.
3. Click "Deriv demo" or "Deriv real", paste both, load your accounts, pick one.
Tokens stay in this browser (session only unless you tick "Remember on this device").

IF LOGIN SAYS THE BROWSER COULD NOT REACH DERIV (CORS)
Run the bundled relay and open the app from it:   node server.js   ->  http://localhost:8080
It serves the app and forwards Deriv REST calls. Needs Node 14+, no packages.

HOSTING
Static hosting works for Practice mode. Deploy over HTTPS. For account login use the relay (or a host that forwards /deriv-rest/* to https://api.derivws.com/*).

NOTES
- Trading is risky; multipliers can lose the entire stake. Test on a demo account first.
- Pending (entry-price) orders exist in Practice only; Deriv multipliers are market orders.

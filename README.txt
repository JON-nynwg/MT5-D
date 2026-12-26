MT5 Desk

ACCOUNTS (Settings > Account)
- Deriv: virtual-money training account with live Deriv prices. Each trade starts at a small negative P/L (Settings > Settings > Trading).
- Deriv real: your own real Deriv account via App ID + token. Asks to confirm each trade.

SCALPER (Settings > Scalper)
Pair, lot size (from 0.01), direction (Random, Buy, Sell, Follow, Breakout, Mean reversion), max open trades (1-10),
take profit, stop loss (0 = off), speed (Normal 80s, Fast 20s, Faster 10s, Fastest 1s), starting balance, outcome mode.
Outcome mode "Simulated" scripts the results; History then shows "Includes simulated trades." at the bottom.

OTHER TOOLS
- Statistics (Settings): win rate, drawdown, equity curve, by pair.
- Trade journal: tap a trade in History to add a rating and note.
- Balance popup (Trade, top left): deposit / withdrawal.
- Settings > Settings: max stake, daily loss limit, real-trade confirmation, PIN app lock, CSV export.

RUN LOCALLY: node server.js, open http://localhost:8080
Trading is risky; multipliers can lose the entire stake.

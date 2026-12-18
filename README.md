<p align="center">
  <a href="https://playmirsultan.vercel.app"><img src="assets/hero.svg" width="100%" alt="Haris Farooq. I train models. One of them plays chess like it's 1930. An inked comic panel of Mir Sultan Khan at the board." /></a>
</p>

<p align="center">
  I study Artificial Intelligence at <b>GIKI</b>, Pakistan.<br/>
  I build AI tools for problems close to home, and one very stubborn chess player.
</p>

<p align="center">
  <a href="https://playmirsultan.vercel.app"><img src="assets/button-play.svg" width="190" alt="Play him" /></a>
  <a href="https://harisfarooq.vercel.app/"><img src="assets/button-portfolio.svg" width="190" alt="Portfolio" /></a>
  <a href="https://www.linkedin.com/in/harisfarooq23/"><img src="assets/button-linkedin.svg" width="190" alt="LinkedIn" /></a>
</p>

## The game

Mir Sultan Khan went from a village in Punjab to three British Championships. This is him beating Capablanca, all 65 moves.

<p align="center">
  <a href="https://playmirsultan.vercel.app"><img src="assets/game.svg" width="100%" alt="Animated replay of Mir Sultan Khan beating Capablanca at Hastings, 1930-31. Khan gives up his queen for two rooks and wins in 65 moves." /></a>
</p>

I trained an engine to play like him. **[Sit across from him](https://playmirsultan.vercel.app)**, or [read the code](https://github.com/HarisFarooq23/sultan-khan-engine).

<details>
<summary><b>How the engine thinks</b></summary>

1. **It opens from his own games:** 1,449 positions from the first 10 moves of his 215 recorded games.
2. **It predicts his move:** a Maia-2 model, fine-tuned on 5,426 master games from 1920–40, then on his own.
3. **It avoids blunders he wouldn't make:** Stockfish 11 vetoes moves that throw the game away. The style still comes from the model.

On 30 games held back from training, its top choice matches his actual move **49.8%** of the time, against 47.1% for plain Maia-2.

</details>

<details>
<summary><b>The full score, Khan v Capablanca</b></summary>

```
1.Nf3 Nf6 2.d4 b6 3.c4 Bb7 4.Nc3 e6 5.a3 d5 6.cxd5 exd5 7.Bg5 Be7 8.e3 O-O
9.Bd3 Ne4 10.Bf4 Nd7 11.Qc2 f5 12.Nb5 Bd6 13.Nxd6 cxd6 14.h4 Rc8 15.Qb3 Qe7
16.Nd2 Ndf6 17.Nxe4 fxe4 18.Be2 Rc6 19.g4 Rfc8 20.g5 Ne8 21.Bg4 Rc1+ 22.Kd2 R8c2+
23.Qxc2 Rxc2+ 24.Kxc2 Qc7+ 25.Kd2 Qc4 26.Be2 Qb3 27.Rab1 Kf7 28.Rhc1 Ke7
29.Rc3 Qa4 30.b4 Qd7 31.Rbc1 a6 32.Rg1 Qh3 33.Rgc1 Qd7 34.h5 Kd8 35.R1c2 Qh3
36.Kc1 Qh4 37.Kb2 Qh3 38.Rc1 Qh4 39.R3c2 Qh3 40.a4 Qh4 41.Ka3 Qh3 42.Bg3 Qf5
43.Bh4 g6 44.h6 Qd7 45.b5 a5 46.Bg3 Qf5 47.Bf4 Qh3 48.Kb2 Qg2 49.Kb1 Qh3
50.Ka1 Qg2 51.Kb2 Qh3 52.Rg1 Bc8 53.Rc6 Qh4 54.Rgc1 Bg4 55.Bf1 Qh5 56.Re1 Qh1
57.Rec1 Qh5 58.Kc3 Qh4 59.Bg3 Qxg5 60.Kd2 Qh5 61.Rxb6 Ke7 62.Rb7+ Ke6 63.b6 Nf6
64.Bb5 Qh3 65.Rb8  1-0
```

</details>

## The pieces

<p align="center">
  <a href="https://pasbaan.vercel.app"><img src="assets/piece-pasbaan.svg" width="385" alt="Pasbaan: AI guardian against unfair electricity bills and one-sided contracts. Opens the live app." /></a>
  <a href="https://github.com/HarisFarooq23/window-seat"><img src="assets/piece-window-seat.svg" width="385" alt="Window Seat: a pixel-art railway game across Pakistan, with every sprite and sound made in code." /></a>
  <a href="https://github.com/HarisFarooq23/Project_GitOracle"><img src="assets/piece-gitoracle.svg" width="385" alt="GitOracle: searches 1.8M+ GitHub repos and estimates how hard each one is to work on." /></a>
  <a href="https://github.com/HarisFarooq23/Literature-Analysis"><img src="assets/piece-llm-extract.svg" width="385" alt="LLM Extract: turns scientific PDFs into a clean, typed dataset." /></a>
  <a href="https://github.com/Sel68/kse-100-alpha"><img src="assets/piece-kse-100.svg" width="385" alt="KSE-100: a team forecasting framework for Pakistan's stock index, with 76.54% accuracy on market regimes." /></a>
  <a href="https://github.com/HarisFarooq23/GIKI-transit-automation-system"><img src="assets/piece-transit.svg" width="385" alt="GIKI Transit: campus shuttle dispatch in pure C++ with no STL." /></a>
</p>

**Also on the board**

- [GIKI Chronicles](https://gikichronicles.com): student stories, a campus gallery and a freshman guide, built with friends ([code](https://github.com/hamxa296/blog))
- [Team Hammerhead](https://hammerheadpak.com/): the team's first official website
- [Spendr](https://github.com/HarisFarooq23/Spendr-): an AI-based expense tracker for students, built as a group project

## In play now

- **Team Hammerhead:** on the Automation Team, headed for Shell Eco-marathon 2027
- **Undergraduate Research Organization, GIKI:** NLP research on pulling chemical entities out of scientific papers

## The repertoire

<p align="center">
  <img src="assets/repertoire.svg" width="100%" alt="My stack. Models: Python, scikit-learn, XGBoost, LightGBM, BiLSTM. Language: spaCy, BERT, Hugging Face, Gemini. Servers: Flask, FastAPI, PostgreSQL, Firebase. Screens: TypeScript, React, Next.js, Phaser, Tailwind. From scratch: C++, linked lists, AVL trees, Dijkstra." />
</p>

<p align="center">
  <a href="https://playmirsultan.vercel.app"><img src="assets/footer.svg" width="100%" alt="Your move. Play at playmirsultan.vercel.app" /></a>
</p>

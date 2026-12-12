# boost-x-dec13

[![make.fun · boost-x-daily-20261212-2000](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/gennaixdhy/boost-x-dec13/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/gennaixdhy/boost-x-dec13/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)

Entry for make.fun's "Boost make.fun's newest posts on X"
(edition `boost-x-daily-20261212-2000`, opened 13 Dec 2026 03:00 WIB,
deadline 14 Dec 2026 03:00 WIB).

Up to four quote posts from the public X account @74gennaixdhy, each
quoting a different @makefunai pool post, with each quoted post liked
from the same account. The post addresses live in `POSTS.json` at the
repository root.

## Run

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only, no network) checks the
shape of `POSTS.json` and writes a deterministic copy to
`$MAKEFUN_OUTPUT_DIR/posts.json`.

## License

MIT, see `LICENSE`.

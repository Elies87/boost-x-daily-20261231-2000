# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261231-2000](https://make.fun/badge/boost-x-daily-20261231-2000.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261231-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261231-2000/Elies87/boost-x-daily-20261231-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261231-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261231-2000/Elies87/boost-x-daily-20261231-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261231-2000)

## Entry

Four public posts from @Vink_lis on X, each liking and quoting a different
one of @makefunai's newest pool posts, each in its own words carrying
make.fun, @makefunai and the entrant's play code. The posts and likes stay
public until the results are out.

`POSTS.json` at the repository root names the posts:

```json
{"posts": ["https://x.com/Vink_lis/status/<id>"]}
```

## Run

```sh
node main.ts
```

Validates that POSTS.json lists 1-4 distinct X status URLs from one
account, then copies it to `output/POSTS.json` with a summary in
`output/entry.txt`.

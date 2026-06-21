require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

const githubData = {
  "login": "pallavipatel79",
  "id": 250396425,
  "node_id": "U_kgDODuy_CQ",
  "avatar_url": "https://avatars.githubusercontent.com/u/250396425?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/pallavipatel79",
  "html_url": "https://github.com/pallavipatel79",
  "followers_url": "https://api.github.com/users/pallavipatel79/followers",
  "following_url": "https://api.github.com/users/pallavipatel79/following{/other_user}",
  "gists_url": "https://api.github.com/users/pallavipatel79/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/pallavipatel79/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/pallavipatel79/subscriptions",
  "organizations_url": "https://api.github.com/users/pallavipatel79/orgs",
  "repos_url": "https://api.github.com/users/pallavipatel79/repos",
  "events_url": "https://api.github.com/users/pallavipatel79/events{/privacy}",
  "received_events_url": "https://api.github.com/users/pallavipatel79/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 5,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2025-12-18T17:20:07Z",
  "updated_at": "2026-04-15T13:18:06Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res) => {
    res.send('pallavipatel')
})

app.get('/login',(req,res) => {
    res.send('<h1>Please login at chai aur code</h1>')
})

app.get('/youtube',(req,res) => {
    res.send('<h2>Chai aur code</h2>')
})

app.get('/github',(req,res) => {
    res.json(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
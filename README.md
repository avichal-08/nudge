# Vetted

Vetted is a research agent built from first principles in TypeScript, Bun, and Express. Give it a question and it returns a short brief with numbered source links.

## Day 1

1. Gemini turns the question into two search queries.
2. Tavily returns up to three results per query.
3. Vetted scores titles and snippets against the query that found them, drops weak matches, and keeps the highest-scoring copy of each URL. It sends up to three sources to the writer.
4. Gemini writes a brief from those snippets. Vetted checks that citation IDs resolve to sources from the run and returns the plan, brief, and sources as JSON.

The API terminal prints the searches, ranking, brief, and source URLs. Day 1 checks keyword relevance and citation IDs. Claim verification and follow-up searches come later.

## Run locally

Install the Bun version specified in `package.json`, then install the workspace dependencies from the repo root.

```powershell
bun install --frozen-lockfile
```

Create `apps/api/.env` with keys from [Google AI Studio](https://aistudio.google.com/apikey) and the [Tavily dashboard](https://app.tavily.com/).

```dotenv
GEMINI_API_KEY=your_gemini_key
TAVILY_API_KEY=your_tavily_key
```

`GEMINI_MODEL` is optional and defaults to `gemini-3.5-flash-lite`.

Start the API from its workspace.

```powershell
Set-Location apps/api
bun run dev
```

## Try the terminal demo

Run this in a second PowerShell window. At the prompt, try **Can a QR code still be scanned if part of it is covered? Find two sources and explain when it works.**

```powershell
$question = Read-Host 'Ask Vetted'

$result = Invoke-RestMethod `
  -Uri 'http://127.0.0.1:4000/research' `
  -Method Post `
  -ContentType 'application/json' `
  -Body (@{ question = $question } | ConvertTo-Json)

Write-Host "`nBrief" -ForegroundColor Cyan
$result.brief

Write-Host "`nSources" -ForegroundColor Cyan
$result.sources | ForEach-Object {
  "[$($_.id)] $($_.title)"
  "    $($_.url)"
}
```

`POST /research` accepts `{ "question": "..." }` and returns `queries`, `brief`, and `sources`. Inspect the full response with `$result | ConvertTo-Json -Depth 5`.

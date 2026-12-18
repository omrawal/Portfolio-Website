interface Env {
  VITE_RESUME_URL: string
  VITE_GITHUB_URL: string
  VITE_LINKEDIN_URL: string
  VITE_LEETCODE_URL: string
  VITE_TWITTER_URL: string
  VITE_EMAIL: string
  VITE_PHONE: string
  [key: string]: string | boolean | undefined
}

export const env = import.meta.env as unknown as Env

type SubdomainFields = { name?: string; url?: string; desc?: string }
const subdomainsByIndex = new Map<number, SubdomainFields>()

for (const [key, value] of Object.entries(env)) {
  const match = /^VITE_SUBDOMAIN_(\d+)_(NAME|URL|DESC)$/.exec(key)
  if (!match || typeof value !== 'string') continue

  const index = Number(match[1])
  if (!Number.isSafeInteger(index) || index < 1) continue

  const subdomain = subdomainsByIndex.get(index) ?? {}
  const trimmedValue = value.trim()
  if (match[2] === 'NAME') subdomain.name = trimmedValue
  if (match[2] === 'URL') subdomain.url = trimmedValue
  if (match[2] === 'DESC') subdomain.desc = trimmedValue
  subdomainsByIndex.set(index, subdomain)
}

export const subdomains = Array.from(subdomainsByIndex.entries())
  .sort(([left], [right]) => left - right)
  .flatMap(([index, subdomain]) => {
    if (!subdomain.name || !subdomain.url) return []
    return [{ index, name: subdomain.name, url: subdomain.url, desc: subdomain.desc ?? '' }]
  })

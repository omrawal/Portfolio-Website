interface Env {
  VITE_RESUME_URL: string
  VITE_GITHUB_URL: string
  VITE_LINKEDIN_URL: string
  VITE_LEETCODE_URL: string
  VITE_TWITTER_URL: string
  VITE_EMAIL: string
  VITE_PHONE: string
  VITE_SUBDOMAIN_1_NAME: string
  VITE_SUBDOMAIN_1_URL: string
  VITE_SUBDOMAIN_1_DESC: string
  VITE_SUBDOMAIN_2_NAME: string
  VITE_SUBDOMAIN_2_URL: string
  VITE_SUBDOMAIN_2_DESC: string
  VITE_SUBDOMAIN_3_NAME: string
  VITE_SUBDOMAIN_3_URL: string
  VITE_SUBDOMAIN_3_DESC: string
  VITE_SUBDOMAIN_4_NAME: string
  VITE_SUBDOMAIN_4_URL: string
  VITE_SUBDOMAIN_4_DESC: string
}

export const env = import.meta.env as unknown as Env

export const subdomains = [
  { name: env.VITE_SUBDOMAIN_1_NAME, url: env.VITE_SUBDOMAIN_1_URL, desc: env.VITE_SUBDOMAIN_1_DESC },
  { name: env.VITE_SUBDOMAIN_2_NAME, url: env.VITE_SUBDOMAIN_2_URL, desc: env.VITE_SUBDOMAIN_2_DESC },
  { name: env.VITE_SUBDOMAIN_3_NAME, url: env.VITE_SUBDOMAIN_3_URL, desc: env.VITE_SUBDOMAIN_3_DESC },
  { name: env.VITE_SUBDOMAIN_4_NAME, url: env.VITE_SUBDOMAIN_4_URL, desc: env.VITE_SUBDOMAIN_4_DESC },
] as const

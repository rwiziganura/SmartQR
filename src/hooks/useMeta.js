import { useEffect } from 'react'

const SITE = import.meta.env?.VITE_SITE_URL || ''
const tag = (selector, make) => document.head.querySelector(selector) || document.head.appendChild(make())

export function useMeta(title, description) {
  useEffect(() => {
    document.title = title
    tag('meta[name="description"]', () => Object.assign(document.createElement('meta'), { name: 'description' })).content = description
    if (SITE) tag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' })).href = SITE.replace(/\/$/, '') + location.pathname
  }, [title, description])
}

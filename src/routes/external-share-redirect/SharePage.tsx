import { useEffect } from "react"
import { useLocation, useParams } from "react-router-dom"

const SHARE_TARGET_BASE = "https://robert-share.duckdns.org:4483"

export function ExternalShareRedirect() {
  const { "*": splat = "" } = useParams()
  const { search, hash } = useLocation()

  useEffect(() => {
    const cleanPath = splat.replace(/^\/+/, "")
    const target = `${SHARE_TARGET_BASE}/${cleanPath}${search}${hash}`
    window.location.replace(target)
  }, [splat, search, hash])

  return <p>Redirecting…</p>
}

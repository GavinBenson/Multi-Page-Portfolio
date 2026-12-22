const PRIMARY_URL = 'https://www.my-regimen.app/'
const FALLBACK_URL = 'https://supplement-tracker-omega-two.vercel.app/'

export const dynamic = 'force-dynamic'

export async function GET() {
  let url = FALLBACK_URL

  try {
    const response = await fetch(PRIMARY_URL, {
      cache: 'no-store',
      redirect: 'follow',
      signal: AbortSignal.timeout(2500),
      headers: { 'user-agent': 'GavinBensonPortfolio/1.0' },
    })
    if (response.ok) url = PRIMARY_URL
  } catch {
    // Primary is unavailable; use the Vercel deployment.
  }

  return Response.json({ url }, { headers: { 'Cache-Control': 'no-store' } })
}

import dayjs from '@/lib/dayjs'

interface RelatedTimeFormatProps {
  value: any
}

const CLICKHOUSE_TZ: string =
  process.env.NEXT_PUBLIC_CLICKHOUSE_TZ || process.env.CLICKHOUSE_TZ || ''

export function RelatedTimeFormat({ value }: RelatedTimeFormatProps) {
  let fromNow
  try {
    if (CLICKHOUSE_TZ) {
      // Server timezone provided (e.g. 'UTC' or 'Asia/Bangkok') — parse with that timezone
      const parsed = dayjs.tz(value as string, CLICKHOUSE_TZ)
      fromNow = parsed.fromNow()
    } else {
      // Server returns UTC timestamps by default — parse as UTC then convert to local for correct relative time
      const parsed = dayjs.utc(value as string).local()
      fromNow = parsed.fromNow()
    }
  } catch (_e) {
    // Failed to parse time with timezone, fallback to default parsing
    try {
      fromNow = dayjs.utc(value as string).local().fromNow()
    } catch (_e2) {
      fromNow = dayjs(value as string).fromNow()
    }
  }

  return <span title={value as string}>{fromNow}</span>
}

// Fixed locale/options: never depend on the device's default language.
const titleCollator = new Intl.Collator('zh-Hans-CN-u-co-pinyin', {
  usage: 'sort', numeric: true, sensitivity: 'variant', caseFirst: 'upper'
})
export const TRACK_SORT_OPTIONS = Object.freeze([
  { value: 'recent', label: '最近添加' },
  { value: 'oldest', label: '最早添加' },
  { value: 'title-asc', label: '名称A-Z' },
  { value: 'title-desc', label: '名称Z-A' }
])
const compareId = (a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0
export const compareTracks = (a, b, mode) => {
  let primary
  if (mode === 'title-asc' || mode === 'title-desc') {
    primary = titleCollator.compare(a.title || '', b.title || '')
    if (mode === 'title-desc') primary = -primary
  } else {
    primary = mode === 'oldest' ? a.createdAt - b.createdAt : b.createdAt - a.createdAt
  }
  // ID always ascends, including when the primary sort descends.
  return primary || compareId(a, b)
}

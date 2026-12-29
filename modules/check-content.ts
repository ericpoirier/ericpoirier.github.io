import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineNuxtModule, useLogger } from '@nuxt/kit'
// Installed by @eclipsefdn/solstice-nuxt.
import { parse } from 'yaml'
import { TOPIC_NAMES } from '../shared/topics'

const VISIBILITIES = ['public', 'unlisted', 'editors']
const POST_FIELDS = ['title', 'date', 'description', 'category']
const PAGE_FIELDS = ['title']
const CHECKED_FIELDS = [...POST_FIELDS, 'tags', 'visibility']

type Fields = Record<string, unknown>

/** The front matter of a file, or what is wrong with it. */
function readFields(text: string): Fields | string {
  const frontMatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1]
  if (frontMatter === undefined) return 'has no front matter'
  try {
    const fields = parse(frontMatter) ?? {}
    return typeof fields === 'object' && !Array.isArray(fields) ? fields : 'has front matter that isn\'t a list of `name: value` lines'
  }
  catch (error) {
    return `has front matter that isn't valid YAML: ${(error as Error).message.split('\n')[0]}`
  }
}

/** The address of a file: notes/index.md and notes.md are both "notes". */
const toPath = (file: string) => file.replace(/\.md$/, '').replace(/(^|\/)index$/, '')

/** Whether a date starts with a day that exists, as YYYY-MM-DD. A time may follow. */
function isDate(value: unknown) {
  const [day] = /^[1-9]\d{3}-\d{2}-\d{2}(?=$|[T ](?!24))/.exec(String(value)) ?? []
  if (!day || Number.isNaN(Date.parse(String(value)))) return false
  // JavaScript reads February 30 as March 2.
  return new Date(day).toISOString().startsWith(day)
}

const isBlank = (value: unknown) => value == null || (typeof value === 'string' && !value.trim())

/** Whether a field that isn't `visibility` was meant to mark a draft, or misspells it. */
function looksLikeDraft(name: string, value: unknown) {
  const text = String(value).trim().toLowerCase()
  return /^(vis.*|drafts?)$/i.test(name)
    || (text === 'draft' && /^(status|state|stage)$/i.test(name))
    || (text === 'editors' && !/^(author|keywords)$/i.test(name))
    || (/^publish(ed)?$/i.test(name) && ['false', 'no', 'off'].includes(text))
}

function findProblems(file: string, fields: Fields, drafts: string[]): string[] {
  const problems: string[] = []
  const { visibility, category, date, tags } = fields
  for (const [name, value] of Object.entries(fields)) {
    const known = CHECKED_FIELDS.find(field => field === name.toLowerCase())
    if (known && known !== name) problems.push(`has \`${name}\`: write it as \`${known}\``)
    else if (!known && looksLikeDraft(name, value)) problems.push(`has \`${name}: ${value}\`, which does nothing here: use \`visibility: editors\` for a draft, or remove the line`)
  }
  for (const name of ['title', 'description']) {
    if (fields[name] != null && typeof fields[name] !== 'string') problems.push(`has a ${name} that isn't text: put it in quotes`)
  }
  if ('visibility' in fields && isBlank(visibility)) problems.push('has an empty `visibility`, which would publish it: use `visibility: editors` for a draft, or remove the line')
  else if (visibility != null && !VISIBILITIES.includes(visibility as string)) problems.push(`has the visibility ${JSON.stringify(visibility)}: use ${VISIBILITIES.join(', ')}`)
  if (category != null && !(TOPIC_NAMES as unknown[]).includes(category)) problems.push(`has the category ${JSON.stringify(category)}: use ${TOPIC_NAMES.join(', ')}`)
  if (date != null && !isDate(date)) problems.push(`has the date ${JSON.stringify(date)}: use a real day, as YYYY-MM-DD`)
  if (tags != null && !(Array.isArray(tags) && tags.every(tag => typeof tag === 'string'))) problems.push('has `tags` that aren\'t a list of words: use [one, two], with quotes around a number')

  // A draft can be incomplete.
  if (visibility !== 'editors') {
    const isPost = /^articles\/(?!index\.md$)[^/]+$/.test(file)
    const missing = (isPost ? POST_FIELDS : PAGE_FIELDS).filter(name => isBlank(fields[name]))
    if (missing.length) problems.push(`is missing ${missing.join(', ')}`)
    // The home page ("") isn't a section.
    const section = drafts.find(path => path && toPath(file).startsWith(`${path}/`))
    if (section) problems.push(`would be published, but the page above it (/${section}/) is a draft: use \`visibility: editors\` here too`)
  }
  return problems
}

/**
 * Stops the build when a file in content/ has front matter that would publish
 * a draft or break a page. Nuxt Content doesn't check it against the schemas of
 * content.config.ts. In development it only warns.
 */
export default defineNuxtModule({
  meta: { name: 'check-content' },
  setup(_, nuxt) {
    // `nuxt prepare` runs after each install, which a post must not stop.
    if (nuxt.options._prepare) return
    nuxt.hook('build:before', () => {
      const folder = join(nuxt.options.rootDir, 'content')
      const files = readdirSync(folder, { recursive: true, encoding: 'utf8' })
        .map(file => file.replaceAll('\\', '/'))
        .filter(file => file.endsWith('.md'))
        .sort()
        .map(file => ({ file, fields: readFields(readFileSync(join(folder, file), 'utf8')) }))
      const drafts = files.filter(({ fields }) => typeof fields === 'object' && fields.visibility === 'editors').map(({ file }) => toPath(file))
      const problems = files.flatMap(({ file, fields }) =>
        (typeof fields === 'string' ? [fields] : findProblems(file, fields, drafts)).map(problem => `  content/${file} ${problem}`))
      if (!problems.length) return
      const message = `Fix the front matter of these files:\n${problems.join('\n')}`
      if (!nuxt.options.dev) throw new Error(message)
      useLogger('check-content').warn(message)
    })
  },
})

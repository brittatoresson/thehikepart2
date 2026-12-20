import { Link } from 'react-router-dom'
import { parseFaqAnswer } from '../lib/faqLinks'

export default function FaqAnswer({ text }) {
  return parseFaqAnswer(text, window.location.host).map((segment, index) => {
    if (segment.type === 'text') return segment.text
    return segment.path
      ? <Link key={index} to={segment.path}>{segment.label}</Link>
      : <a key={index} href={segment.href}>{segment.label}</a>
  })
}

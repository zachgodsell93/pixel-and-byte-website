import { redirect } from 'next/navigation'

export default function RedirectStaleArticle() {
  redirect('/blog')
}

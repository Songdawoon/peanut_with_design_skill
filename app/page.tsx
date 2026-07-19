import { Cover } from '@/components/site/Cover'
import { Prologue } from '@/components/site/Prologue'
import { ChapterOrigin } from '@/components/site/ChapterOrigin'
import { ChapterArtisan } from '@/components/site/ChapterArtisan'
import { ChapterLifestyle } from '@/components/site/ChapterLifestyle'
import { PantryTeaser } from '@/components/site/PantryTeaser'
import { Footer } from '@/components/site/Footer'

export default function Home() {
  return (
    <main>
      <Cover />
      <Prologue />
      <ChapterOrigin />
      <ChapterArtisan />
      <ChapterLifestyle />
      <PantryTeaser />
      <Footer />
    </main>
  )
}

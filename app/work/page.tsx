import { client, urlFor } from '@/sanity/lib/client'
import { homePageQuery } from '@/sanity/lib/queries'
import WorkClient from '@/components/WorkClient'

export const revalidate = 60

export default async function WorkPage() {
  let data: any = {
    settings: null,
    projects: [],
  }

  try {
    data = await client.fetch(homePageQuery)
  } catch (e) {
    console.error('Failed to fetch Sanity data for work page:', e)
  }

  // Handle fallback settings
  const settings = data.settings || {
    name: 'Nagendra AS',
  }

  // Map screenshot urls
  const projectsWithUrls = (data.projects || []).map((p: any) => ({
    ...p,
    screenshotUrl: p.screenshot
      ? urlFor(p.screenshot).width(800).height(500).url()
      : '',
  }))

  const finalProjects = projectsWithUrls.length ? projectsWithUrls : [
    {
      _id: 'kb-1',
      title: 'Kalaa Bhadra',
      slug: { current: 'kalaa-bhadra' },
      orderIndex: 1,
      type: 'Fine-Art Marketplace',
      status: 'completed',
      year: '2026',
      screenshotUrl: '/assets/kalaa-bhadra.png',
      shortDescription: 'Live fine-art marketplace for independent artists',
      longDescription: 'I built and operate Kalaa Bhadra, a live fine-art marketplace connecting independent artists with buyers. Artists run their own studios, take custom orders, and receive 100% of their sale — with Razorpay payments and Shiprocket courier shipping handled end to end.',
      tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Razorpay', 'Shiprocket'],
      deployedUrl: 'https://www.kalaabhadra.com',
      githubUrl: '',
      impactStats: [
        { value: 'Live', label: 'Marketplace' },
        { value: 'Real', label: 'Orders & payments' },
        { value: '0%', label: 'Artist commission' },
      ],
    },
    {
      _id: 'ff-2',
      title: 'FaceFetch',
      slug: { current: 'facefetch' },
      orderIndex: 2,
      type: 'Event Tech Platform',
      status: 'completed',
      year: '2025',
      screenshotUrl: '/assets/FaceFetch.png',
      shortDescription: 'AI-powered event photo retrieval',
      longDescription: 'Finds your event photos from a single selfie using face recognition — thousands of event images scanned, your photos surfaced in seconds.',
      tags: ['FastAPI', 'Python', 'Face Recognition', 'MongoDB'],
      deployedUrl: 'https://facefetch-ai.onrender.com/',
      githubUrl: 'https://github.com/Nagendraas612/FaceFetch',
      impactStats: [
        { value: '1000s', label: 'Photos scanned' },
        { value: '1', label: 'Selfie to search' },
        { value: 'AI', label: 'Face matching' },
      ],
    },
  ]

  return (
    <WorkClient
      settings={settings}
      projects={finalProjects}
    />
  )
}

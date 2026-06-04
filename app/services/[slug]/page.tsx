import { type Metadata } from 'next'

import { ServiceDetailPage } from '@/components/ServiceDetailPage'
import { getServiceBySlug, services } from '@/content/services'

type ServicePageProps = {
  params: {
    slug: string
  }
}

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export function generateMetadata({
  params,
}: ServicePageProps): Metadata {
  const service = getServiceBySlug(params.slug)

  return {
    title: service?.title ?? 'Service',
    description: service?.shortDescription,
  }
}

export default function Page({ params }: ServicePageProps) {
  return <ServiceDetailPage slug={params.slug} />
}

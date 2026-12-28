import { resourceNames, resources, type ResourceName } from '@/lib/api';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return resourceNames.map((resource) => ({ resource }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ resource: string }> }) {
  const { resource } = await params;
  return Response.json(resources[resource as ResourceName]);
}

import { Launch, Launchpad } from './types';

const urlBASE = 'https://api.spacexdata.com';

export async function fetchLaunches(page = 1, limit = 10, search?: string) {
  const res = await fetch(`${urlBASE}/v5/launches/query`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: search ? { name: { $regex: search, $options: 'i' } } : {},
      options: { page: page, limit: limit, sort: { date_utc: 'desc' } }
    })
  });
  if (!res.ok) throw new Error('Failed to fetch launches');
  const json = await res.json();
  return { docs: json.docs as Launch[] };
}

export async function fetchLaunchpad(id: string): Promise<Launchpad> {
  const res = await fetch(`${urlBASE}/v4/launchpads/${id}`);
  if (!res.ok) throw new Error('Failed to fetch launchpad');
  return (await res.json()) as Launchpad;
}

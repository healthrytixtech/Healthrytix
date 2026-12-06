export type City = { name: string; exposures: string[]; prisehat: string };

/** Initial geographic focus. Not a claim of full live coverage in every city. */
export const cities: City[] = [
  { name: 'Mumbai', exposures: ['Coastal heat', 'Monsoon', 'Air'], prisehat: 'Coastal heat and monsoon' },
  { name: 'Pune', exposures: ['Heat', 'Urban growth', 'Green space'], prisehat: 'Urban heat and green access' },
  { name: 'Delhi NCR', exposures: ['Air quality', 'Heat', 'Cold'], prisehat: 'Air quality and heat' },
  { name: 'Kolkata', exposures: ['Humidity', 'Rainfall', 'Vector ecology'], prisehat: 'Humidity and seasonal risk' },
  { name: 'Hyderabad', exposures: ['Heat', 'Water', 'Urban exposure'], prisehat: 'Heat and water context' },
  { name: 'Chennai', exposures: ['Coastal heat', 'Flooding', 'Water'], prisehat: 'Coastal exposure and flooding' },
  { name: 'Bengaluru', exposures: ['Urban heat', 'Air', 'Green access'], prisehat: 'Urban environment and activity' },
  { name: 'Kochi', exposures: ['Humidity', 'Monsoon', 'Coastal health'], prisehat: 'Monsoon and coastal health' },
];

export const loopSteps = [
  { title: 'Sense', body: 'Observe environmental conditions and relevant lifestyle signals.' },
  { title: 'Interpret', body: 'Understand exposure context and potential health implications.' },
  { title: 'Adapt', body: 'Identify practical preventive choices suited to place and circumstance.' },
  { title: 'Participate', body: 'Connect with services, experts, partners and local action.' },
  { title: 'Learn', body: 'Improve guidance through evidence, feedback and measured outcomes.' },
];

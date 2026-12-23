import { useEffect, useState } from 'react';
import { today } from './events';

/** Starts from the build date so the static HTML matches, then switches to the real date. */
export function useToday(builtOn: string): string {
  const [date, setDate] = useState(builtOn);
  useEffect(() => setDate(today()), []);
  return date;
}

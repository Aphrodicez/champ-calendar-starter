import { notFound } from 'next/navigation';
import { Practice } from './Practice';

export default function PracticePage() {
  if (process.env.NODE_ENV !== 'development') notFound();
  return <Practice />;
}

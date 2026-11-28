'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Category } from '@/types/product';

export default function CategoryFilter({
  categories,
  selected,
}: {
  categories: Category[];
  selected?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set('categoria', value);
    } else {
      params.delete('categoria');
    }

    const query = params.toString();
    router.push(query ? `/?${query}` : '/');
  };

  return (
    <select
      value={selected || ''}
      onChange={handleChange}
      className="border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-700 bg-white"
    >
      <option value="">Todas las categorías</option>
      {categories.map((cat) => (
        <option key={cat.id} value={cat.id}>
          {cat.nombre}
        </option>
      ))}
    </select>
  );
}
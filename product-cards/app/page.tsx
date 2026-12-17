import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
export default function Home() {
 return <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8 lg:py-16"><section className="mx-auto max-w-7xl">
  <div className="mb-8 text-center sm:mb-10"><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#788391]">коллекция керамики</p><h1 className="mt-3 text-3xl font-bold tracking-tight text-[#17243b] sm:text-4xl">Предметы для дома</h1></div>
  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.map(product => <ProductCard key={product.id} product={product} />)}</div>
  <div className="mt-9 flex justify-center sm:mt-11"><button type="button" className="w-full rounded-full bg-[#172b50] px-10 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200 hover:bg-[#294574] sm:w-auto sm:min-w-[320px]">смотреть всю коллекцию</button></div>
 </section></main>;
}

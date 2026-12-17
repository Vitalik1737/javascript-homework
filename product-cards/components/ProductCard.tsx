import Image from 'next/image';
import type { Product } from '@/data/products';
interface ProductCardProps { product: Product; }
export default function ProductCard({ product }: ProductCardProps) {
 return <article className="w-full rounded-[28px] bg-white p-4 shadow-sm sm:p-5">
  <div className="relative aspect-square overflow-hidden rounded-[20px] bg-[#edf1f4]">
   <Image src={product.image} alt={product.title} width={600} height={600} className="h-full w-full object-contain p-5" />
  </div>
  <h2 className="mt-5 text-xl font-bold leading-tight text-[#17243b]">{product.title}</h2>
  <p className="mt-2 min-h-[44px] text-sm leading-6 text-[#737b86]">{product.description}</p>
  <p className="mt-3 text-sm text-[#17243b]">{product.price.toLocaleString('ru-RU')} ₽</p>
  <button type="button" className="mt-4 rounded-full bg-[#172b50] px-6 py-3 text-xs font-semibold uppercase tracking-wide text-white transition-colors duration-200 hover:bg-[#294574] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#294574]">в корзину</button>
 </article>;
}

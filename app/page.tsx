import Header from '@/components/Header';
import Hero from '@/components/Hero';
import PropertyFilter from '@/components/PropertyFilter';
import PropertyCard from '@/components/PropertyCard';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

const properties = [
  {
    id: '1',
    title: '119 Eagle Canyon Cir',
    address: 'Lyons, CO 80540',
    price: '$1,295,000',
    beds: 4,
    baths: 4,
    sqft: '0.43',
    type: 'House',
    status: 'For Sale',
    imageUrl: 'https://lauralevy.com/wp-content/uploads/2025/07/119-Eagle-Canyon-Cir-01.jpg',
  },
  {
    id: '2',
    title: '108 Lonestar Rd',
    address: 'Lyons, CO 80540',
    price: '$1,195,000',
    beds: 3,
    baths: 2,
    sqft: '13',
    type: 'House',
    status: 'For Sale',
    imageUrl: 'https://lauralevy.com/wp-content/uploads/2025/07/108-Lonestar-Rd-01.jpg',
  },
  {
    id: '3',
    title: '187 Wichita Rd',
    address: 'Lyons, CO 80540',
    price: '$1,049,000',
    beds: 3,
    baths: 3,
    sqft: '2,800',
    type: 'House',
    status: 'Pending',
    imageUrl: 'https://lauralevy.com/wp-content/uploads/2025/06/187-Wichita-Rd-1.jpg',
  },
  {
    id: '4',
    title: '40 Hopi Ct',
    address: 'Lyons, CO 80540',
    price: '$775,000',
    beds: 3,
    baths: 2,
    sqft: '2,100',
    type: 'House',
    status: 'Pending',
    imageUrl: 'https://lauralevy.com/wp-content/uploads/2025/06/40-Hopi-Ct-Lyons-1.jpg',
  },
  {
    id: '5',
    title: '3363 Riverside Drive',
    address: 'Lyons, CO 80540',
    price: '$2,750,000',
    beds: 4,
    baths: 5,
    sqft: '4.74',
    type: 'Estate',
    status: 'Sold',
    imageUrl: 'https://lauralevy.com/wp-content/uploads/2025/08/Riverside_Drone-10-scaled.jpg',
  },
  {
    id: '6',
    title: '956 Silver Sage Ln',
    address: 'Lyons, CO 80540',
    price: '$2,295,000',
    beds: 3,
    baths: 4,
    sqft: '50',
    type: 'House',
    status: 'Sold',
    imageUrl: 'https://lauralevy.com/wp-content/uploads/2023/10/956-Silver-Sage-Ln-1.jpg',
  },
  {
    id: '7',
    title: '17503 Highway 7',
    address: 'Lyons, CO 80540',
    price: '$2,195,000',
    beds: 3,
    baths: 2,
    sqft: '61.16',
    type: 'House',
    status: 'Sold',
    imageUrl: 'https://lauralevy.com/wp-content/uploads/2022/09/sunsety-scaled.jpg',
  },
  {
    id: '8',
    title: '847 Colard Ln',
    address: 'Lyons, CO 80540',
    price: '$2,095,000',
    beds: 3,
    baths: 1,
    sqft: '3,216',
    type: 'House',
    status: 'Sold',
    imageUrl: 'https://lauralevy.com/wp-content/uploads/2023/07/4-DUSK-4-scaled.jpg',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      
      <div className="relative z-40 px-4">
        <PropertyFilter />
      </div>

      <section className="py-24 container mx-auto px-4 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-primary font-medium uppercase tracking-[0.3em] text-xs mb-4 block">Our Portfolio</span>
            <h2 className="text-4xl lg:text-6xl text-black">Featured <span className="text-secondary italic">Listings</span></h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-black/40 text-sm uppercase tracking-widest">Sort By:</span>
            <select className="bg-transparent border-b border-black/10 py-2 text-sm uppercase tracking-widest focus:outline-none focus:border-primary cursor-pointer">
              <option>Newest First</option>
              <option>Price: High to Low</option>
              <option>Price: Low to High</option>
              <option>Beds: Most to Least</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="mt-24 flex justify-center">
          <nav className="flex items-center gap-2">
            <button className="w-12 h-12 flex items-center justify-center border border-black/5 bg-black text-white hover:bg-primary transition-colors">1</button>
            <button className="w-12 h-12 flex items-center justify-center border border-black/5 hover:bg-black hover:text-white transition-colors">2</button>
            <button className="w-12 h-12 flex items-center justify-center border border-black/5 hover:bg-black hover:text-white transition-colors">3</button>
            <span className="px-2">...</span>
            <button className="w-12 h-12 flex items-center justify-center border border-black/5 hover:bg-black hover:text-white transition-colors">6</button>
          </nav>
        </div>
      </section>

      <ContactForm />
      <Footer />
    </main>
  );
}

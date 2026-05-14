import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductDetailClient from '@/components/ProductDetailClient';

const products: Record<string, any> = {
  '1': {
    id: '1',
    name: 'Acetone',
    casNo: '67-64-1',
    molecularFormula: '(CH₃)₂CO',
    molecularWeight: '58.08',
    purity: '99.5% (AR Grade)',
    packSize: '500 ml',
    price: 350,
    inStock: true,

    gallery: [
      '/products/acetone.jpg',
      '/products/acetone.jpg',
      '/products/acetone.jpg',
    ],

    description:
      'Acetone is a colorless, volatile liquid.',

    longDescription:
      'Acetone is widely used in laboratories and industries.',

    specifications: [
      {
        parameter: 'Assay',
        specification: '99.5%',
      },
      {
        parameter: 'Appearance',
        specification: 'Colorless liquid',
      },
    ],

    applications:
      'Used in laboratories and chemical industries.',

    safetyInfo:
      'Keep away from heat and fire.',

    documents: [
      {
        name: 'Certificate of Analysis',
      },
      {
        name: 'Safety Data Sheet',
      },
    ],
  },
};

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetailPage({
  params,
}: PageProps) {

  const { id } = await params;

  const product = products[id];

  // Product Not Found
  if (!product) {
    return (
      <div className="min-h-screen bg-[#020817] flex items-center justify-center">
        <h1 className="text-2xl font-bold text-white">
          Product Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#020817]">
      <Navbar />

      <div className="flex-grow">
        <ProductDetailClient product={product} />
      </div>

      <Footer />
    </div>
  );
}
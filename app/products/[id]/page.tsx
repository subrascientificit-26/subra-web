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
      'Acetone is a colorless, volatile liquid. Acetone is widely used in laboratories and industries. Acetone is widely used in laboratories and industries.',

    longDescription:
      'Acetone is widely used in laboratories and industries.',

    specifications: [
      {
        parameter: 'Test Prameter',
        specification: 'Specification',
      }, 
      {
        parameter: 'Assay (by GC)',
        specification: 'Min. 99.5%',
      }, 
      {
        parameter: 'Appearance',
        specification: 'Colorless liquid',
      }, 
      {
        parameter: 'Water(H₂O)',
        specification: 'Max. 0.5%',
      }, 
      {
        parameter: 'Non-volatile matter',
        specification: 'Max. 0.5%',
      }, 
      {
        parameter: 'Acidity (as Acetic Acid)',
        specification: 'Max. 0.001%',
      }, 
      {
        parameter: 'Alkalinity (as NH₃)',
        specification: 'Max. 0.002%',
      }, 
      {
        parameter: 'Evaporation residue',
        specification: 'Max. 0.005%',
      }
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
  '2': {
    id: '2',
    name: 'Ethanol',
    casNo: '64-17-5',
    molecularFormula: 'C₂H₅OH',
    molecularWeight: '46.07',
    purity: '99.8% (Extra Pure)',
    packSize: '1 L',
    price: 450,
    inStock: true,

    gallery: [
      '/products/ethanol.jpg',
      '/products/ethanol.jpg',
      '/products/ethanol.jpg',
    ],

    description:
      'Ethanol is a clear, colorless flammable liquid.',

    longDescription:
      'Ethanol is a versatile solvent used extensively in pharmaceutical, cosmetic, and industrial applications.',

    specifications: [
      {
        parameter: 'Assay',
        specification: '99.8%',
      },
      {
        parameter: 'Appearance',
        specification: 'Clear colorless liquid',
      },
      {
        parameter: 'Density',
        specification: '0.789 g/cm³',
      },
    ],

    applications:
      'Used as a solvent in pharmaceuticals, cosmetics, and chemical synthesis.',

    safetyInfo:
      'Highly flammable. Keep away from heat, sparks, and open flame.',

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
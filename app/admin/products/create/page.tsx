'use client';

import { useEffect, useState } from 'react';
import { useParams, usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Plus, Save, Trash2, FileText, CheckCircle2, AlertTriangle } from 'lucide-react';
import { ToastContainer } from '@/components/Toast';
import { useToast } from '@/lib/useToast';

export default function ProductFormPage() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const id = params?.id;

  // UI / Mode Flags
  const isCreate = pathname === '/admin/products/create';
  const isEdit = pathname.includes('/edit/');
  const isView = pathname.includes('/view/');
  const disabled = isView;

  // Operational States
  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [pageLoading, setPageLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toasts, removeToast, showError, showSuccess } = useToast();
  const [success, setSuccess] = useState('');

  // Core Product Payload Fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [applications, setApplications] = useState('');
  const [safetyInfo, setSafetyInfo] = useState('');
  const [casNumber, setCasNumber] = useState('');
  const [molecularFormula, setMolecularFormula] = useState('');
  const [molecularWeight, setMolecularWeight] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [subCategoryId, setSubCategoryId] = useState('');
  const [specifications, setSpecifications] = useState<any[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);
  
  // Isolated State Architecture for Assets
  const [singleImageFile, setSingleImageFile] = useState<File | null>(null);
  const [singleImagePreview, setSingleImagePreview] = useState<string>('');
  const [imagesFiles, setImagesFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  
  const [packSize, setPackSize] = useState('');
  const [quantity, setQuantity] = useState('');
  const [units, setUnits] = useState('');
  const [arGrade, setArGrade] = useState(false);
  const [inStock, setInStock] = useState(true);
  const [bestSeller, setBestSeller] = useState(false);

  // Transient Row Fields
  const [newSpecTest, setNewSpecTest] = useState('');
  const [newSpecValue, setNewSpecValue] = useState('');
  const [newDocLabel, setNewDocLabel] = useState('');
  const [newDocFile, setNewDocFile] = useState<File | null>(null);

  const filteredSubcategories = categoryId
    ? subcategories.filter((item: any) => item.categoryId === Number(categoryId))
    : subcategories;

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setPageLoading(true);
      const [catRes, subRes] = await Promise.all([
        fetch('/api/category', { cache: 'force-cache' }),
        fetch('/api/subcategory', { cache: 'force-cache' }),
      ]);

      if (catRes.ok) setCategories(await catRes.json());
      if (subRes.ok) setSubcategories(await subRes.json());

      if ((isEdit || isView) && id) {
        const productRes = await fetch(`/api/products/${id}`, { cache: 'no-store' });
        const product = await productRes.json();

        if (productRes.ok) {
          setName(product.name || '');
          setDescription(product.description || '');
          setShortDescription(product.shortDescription || '');
          setApplications(product.applications || '');
          setSafetyInfo(product.safetyInfo || '');
          setCasNumber(product.casNumber || '');
          setMolecularFormula(product.molecularFormula || '');
          setMolecularWeight(product.molecularWeight || '');
          setPrice(String(product.price || ''));
          setStock(String(product.stock || ''));
          setCategoryId(String(product.subCategory?.categoryId || ''));
          setSubCategoryId(String(product.subCategoryId || ''));
          setSpecifications(product.specifications || []);
          setDocuments(product.documents || []);
          
          setSingleImagePreview(product.primaryImage?.imageUrl || '');
          setImagePreviews(product.images?.map((img: any) => img.imageUrl) || []);
          
          setPackSize(product.packSize || '');
          setQuantity(String(product.quantity || ''));
          setUnits(product.units || '');
          setArGrade(product.arGrade || false);
          setInStock(product.inStock !== false);
          setBestSeller(product.bestSeller || false);
        }
      }
    } catch {
      showError('Failed to load configuration configurations');
    } finally {
      setPageLoading(false);
    }
  };



  // --- CORE SYSTEM LAYER VALIDATOR ---
  const validateForm = (): boolean => {
    // 1. Structural Identity Null Checks
    if (!name.trim()) { showError('Chemical identity title name cannot be left empty.'); return false; }
    if (!subCategoryId) { showError('Please select a system relational child sub-category scope.'); return false; }
    if (!categoryId) { showError('Please select a parent global category classification scope.'); return false; }

    // 2. Chemical Notation Key Format Verification
    if (casNumber.trim()) {
      const casRegex = /^\d{2,7}-\d{2}-\d$/;
      if (!casRegex.test(casNumber.trim())) {
        showError('Invalid CAS Registry sequence format detected. System expectation: XXXXXX-XX-X format.');
        return false;
      }
    }

    // 3. Numeric Ingestion Boundaries Checks
    const numericalPrice = parseFloat(price);
    if (isNaN(numericalPrice) || numericalPrice <= 0) {
      showError('Catalog value pricing must be verified as a valid functional positive digit.');
      return false;
    }

    const numericalStock = parseInt(stock, 10);
    if (isNaN(numericalStock) || numericalStock < 0) {
      showError('Total depot quantity inventory units must register as a whole non-negative value.');
      return false;
    }

    if (quantity.trim()) {
      const numericQuantity = parseFloat(quantity);
      if (isNaN(numericQuantity) || numericQuantity <= 0) {
        showError('Weight value configuration metrics must represent active digits above 0.');
        return false;
      }
    }

    // 4. Staged Image Assets Verification
    const maxFileLimit = 5 * 1024 * 1024; // 5 Megabytes Core Constraint
    if (singleImageFile && singleImageFile.size > maxFileLimit) {
      showError('Staged primary display layout asset size exceeds system limits (Maximum capacity: 5MB).');
      return false;
    }

    const oversizedGalleryFile = imagesFiles.find(file => file.size > maxFileLimit);
    if (oversizedGalleryFile) {
      showError(`Gallery storage array element file [${oversizedGalleryFile.name}] exceeds the 5MB asset boundary limit.`);
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    setSuccess('');
    
    // Trigger Runtime Structural Parsing Loops
    if (!validateForm()) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('description', description);
      formData.append('shortDescription', shortDescription);
      formData.append('applications', applications);
      formData.append('safetyInfo', safetyInfo);
      formData.append('casNumber', casNumber);
      formData.append('molecularFormula', molecularFormula);
      formData.append('molecularWeight', molecularWeight);
      formData.append('price', price);
      formData.append('stock', stock);
      formData.append('subCategoryId', subCategoryId);
      formData.append('packSize', packSize);
      formData.append('quantity', quantity);
      formData.append('units', units);
      formData.append('arGrade', String(arGrade));
      formData.append('inStock', String(inStock));
      formData.append('bestSeller', String(bestSeller));

      formData.append('specifications', JSON.stringify(specifications));

      if (singleImageFile) {
        formData.append('primaryImage', singleImageFile);
      }
      imagesFiles.forEach((file) => {
        formData.append('galleryImages', file);
      });
      documents.forEach((doc, idx) => {
        if (doc.file) formData.append(`document_${idx}`, doc.file);
      });

      const url = isCreate ? '/api/products' : `/api/products/${id}`;
      const method = isCreate ? 'POST' : 'PUT';
      
      const response = await fetch(url, { method, body: formData });
      if (!response.ok) throw new Error('Network payload transfer failure');

      setSuccess('Product layout preserved successfully');
      showSuccess('Product layout preserved successfully');
      setTimeout(() => router.push('/admin/products'), 1500);
    } catch (err: any) {
      showError(err.message || 'Execution error encountered');
    } finally {
      setLoading(false);
    }
  };

  // Styled Component Classes
  const cardClass = "bg-slate-900/60 backdrop-blur-md border border-slate-800/80 rounded-xl p-6 shadow-xl transition-all duration-200 hover:border-slate-700/50";
  const labelClass = "block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2";
  const inputClass = "w-full h-11 rounded-lg bg-slate-950/80 border border-slate-800 px-4 text-sm text-slate-100 placeholder:text-slate-600 focus:border-blue-500/80 focus:ring-1 focus:ring-blue-500/30 transition-all outline-none disabled:opacity-50 disabled:cursor-not-allowed";
  const textareaClass = "w-full rounded-lg bg-slate-950/80 border border-slate-800 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-blue-500/80 focus:ring-1 focus:ring-blue-500/30 transition-all outline-none disabled:opacity-50 disabled:cursor-not-allowed resize-none";

  if (pageLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-800 border-t-blue-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-blue-500/30">
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin/products" className="h-10 w-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-100 hover:border-slate-700 transition-all">
              <ArrowLeft size={16} />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                <h1 className="text-xl font-bold tracking-tight">
                  {isCreate && 'New Chemical Definition'}
                  {isEdit && 'Modify Core Properties'}
                  {isView && 'Inspect Product Properties'}
                </h1>
              </div>
              <p className="text-xs text-slate-500 font-medium tracking-wide uppercase mt-0.5">Admin Registry Portal</p>
            </div>
          </div>

          {!isView && (
            <button onClick={handleSave} disabled={loading} className="h-11 px-5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-sm font-semibold tracking-wide text-white flex items-center gap-2 shadow-lg shadow-blue-600/10 transition-all active:scale-[0.98]">
              {loading ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
              ) : isCreate ? <Plus size={16} /> : <Save size={16} />}
              {loading ? 'Processing...' : isCreate ? 'Deploy Entry' : 'Commit Changes'}
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <ToastContainer toasts={toasts} onClose={removeToast} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-6">
            
            {/* IDENTIFICATION BLOCK */}
            <div className={cardClass}>
              <h2 className="text-sm font-bold tracking-wide uppercase text-slate-200 mb-5 border-b border-slate-800/60 pb-3">Identification Parameters</h2>
              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Chemical / Product Title *</label>
                  <input disabled={disabled} type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} placeholder="e.g. High-Purity Acetone" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Short Index Abstract</label>
                    <input disabled={disabled} type="text" value={shortDescription} onChange={(e) => setShortDescription(e.target.value)} className={inputClass} placeholder="Brief summary formula parameters" />
                  </div>
                  <div>
                    <label className={labelClass}>Primary Application Tags</label>
                    <input disabled={disabled} type="text" value={applications} onChange={(e) => setApplications(e.target.value)} className={inputClass} placeholder="Industrial solvents, analytical labs..." />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Granular Long Description</label>
                  <textarea disabled={disabled} rows={4} value={description} onChange={(e) => setDescription(e.target.value)} className={textareaClass} placeholder="Provide extensive contextual description specifications..." />
                </div>
              </div>
            </div>

            {/* MOLECULAR MATRIX BLOCK */}
            <div className={cardClass}>
              <h2 className="text-sm font-bold tracking-wide uppercase text-slate-200 mb-5 border-b border-slate-800/60 pb-3">Molecular Composition Matrix</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>CAS Registry Key</label>
                  <input disabled={disabled} value={casNumber} onChange={(e) => setCasNumber(e.target.value)} className={inputClass} placeholder="XXXXXX-XX-X" />
                </div>
                <div>
                  <label className={labelClass}>Molecular Notation</label>
                  <input disabled={disabled} value={molecularFormula} onChange={(e) => setMolecularFormula(e.target.value)} className={inputClass} placeholder="e.g. C3H6O" />
                </div>
                <div>
                  <label className={labelClass}>Molecular Weight (g/mol)</label>
                  <input disabled={disabled} value={molecularWeight} onChange={(e) => setMolecularWeight(e.target.value)} className={inputClass} placeholder="e.g. 58.08" />
                </div>
              </div>
              <div className="mt-5">
                <label className={labelClass}>Critical Risk & Safety Logistics</label>
                <textarea disabled={disabled} rows={3} value={safetyInfo} onChange={(e) => setSafetyInfo(e.target.value)} className={textareaClass} placeholder="Specify safety details, hazard symbols and storage instructions..." />
              </div>
            </div>

            {/* SPECIFICATIONS GRID */}
            <div className={cardClass}>
              <div className="flex items-center justify-between mb-5 border-b border-slate-800/60 pb-3">
                <h2 className="text-sm font-bold tracking-wide uppercase text-slate-200">Quality Specifications Grid</h2>
                <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-950 text-slate-400 border border-slate-800">{specifications.length} Registered Row(s)</span>
              </div>

              {specifications.length > 0 && (
                <div className="overflow-hidden rounded-lg border border-slate-800 bg-slate-950/40 mb-5">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-950 border-b border-slate-800">
                        <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Parameter Criterion</th>
                        <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Value Bounds Specification</th>
                        {!disabled && <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-400 w-24">Action</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {specifications.map((spec, idx) => (
                        <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
                          <td className="px-4 py-3 font-medium text-slate-200">{spec.testParameter}</td>
                          <td className="px-4 py-3 text-slate-400 font-mono">{spec.specification}</td>
                          {!disabled && (
                            <td className="px-4 py-3 text-center">
                              <button onClick={() => setSpecifications(specifications.filter((_, i) => i !== idx))} className="text-slate-500 hover:text-red-400 p-1 rounded hover:bg-red-500/10 transition-all">
                                <Trash2 size={14} />
                              </button>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {!disabled && (
                <div className="grid md:grid-cols-3 gap-3 p-3 bg-slate-950/60 rounded-xl border border-slate-800/50">
                  <input value={newSpecTest} onChange={(e) => setNewSpecTest(e.target.value)} placeholder="Parameter Metric Name" className={inputClass} />
                  <input value={newSpecValue} onChange={(e) => setNewSpecValue(e.target.value)} placeholder="Target Value Range" className={inputClass} />
                  <button onClick={() => {
                    if (newSpecTest.trim() && newSpecValue.trim()) {
                      setSpecifications([...specifications, { testParameter: newSpecTest, specification: newSpecValue }]);
                      setNewSpecTest(''); setNewSpecValue('');
                    } else {
                      showError('Both criteria and range parameters are required to build a specification element.');
                    }
                  }} className="h-11 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold uppercase tracking-wider border border-slate-700/60 transition-all">
                    Insert Param Row
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* SIDEBAR NAVIGATION RIGHT COL */}
          <div className="space-y-6 lg:sticky lg:top-28">
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow-xl space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Logistics & Classification</h3>
              
              <div>
                <label className={labelClass}>Global Category Scope *</label>
                <select disabled={disabled} value={categoryId} onChange={(e) => { setCategoryId(e.target.value); setSubCategoryId(''); }} className={`${inputClass} appearance-none cursor-pointer`}>
                  <option value="">Choose Parent Category</option>
                  {categories.map((cat: any) => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                </select>
              </div>

              <div>
                <label className={labelClass}>Segment Sub Category *</label>
                <select disabled={disabled} value={subCategoryId} onChange={(e) => setSubCategoryId(e.target.value)} className={`${inputClass} appearance-none cursor-pointer`}>
                  <option value="">Choose Sub Category</option>
                  {filteredSubcategories.map((item: any) => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-4">
                <div>
                  <label className={labelClass}>Price ($) *</label>
                  <input disabled={disabled} type="number" step="any" value={price} onChange={(e) => setPrice(e.target.value)} className={inputClass} placeholder="0.00" />
                </div>
                <div>
                  <label className={labelClass}>Total Quant Stock *</label>
                  <input disabled={disabled} type="number" value={stock} onChange={(e) => setStock(e.target.value)} className={inputClass} placeholder="Units" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-4">
                <div>
                  <label className={labelClass}>Pack Size</label>
                  <input disabled={disabled} value={packSize} onChange={(e) => setPackSize(e.target.value)} className={inputClass} placeholder="500" />
                </div>
                <div>
                  <label className={labelClass}>Weight Value</label>
                  <input disabled={disabled} type="number" step="any" value={quantity} onChange={(e) => setQuantity(e.target.value)} className={inputClass} placeholder="Val" />
                </div>
                <div>
                  <label className={labelClass}>Scale Unit</label>
                  <input disabled={disabled} value={units} onChange={(e) => setUnits(e.target.value)} className={inputClass} placeholder="ml/kg" />
                </div>
              </div>
            </div>

            {/* VISIBILITY STATE FLAG MATRIX */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow-xl space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Visibility & Status Flags</h3>
              <div className="space-y-2">
                {[
                  { id: 'arGrade', label: 'Analytical Reagent (AR) Grade', checked: arGrade, change: setArGrade },
                  { id: 'inStock', label: 'In Stock Availability', checked: inStock, change: setInStock },
                  { id: 'bestSeller', label: 'Promote to Best Seller List', checked: bestSeller, change: setBestSeller }
                ].map((toggle) => (
                  <label key={toggle.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-950/60 border border-slate-800/80 cursor-pointer hover:border-slate-700 transition-all select-none">
                    <span className="text-xs font-medium text-slate-300">{toggle.label}</span>
                    <input type="checkbox" disabled={disabled} checked={toggle.checked} onChange={(e) => toggle.change(e.target.checked)} className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-blue-600 focus:ring-offset-0 focus:ring-1 focus:ring-blue-500/50" />
                  </label>
                ))}
              </div>
            </div>

            {/* SEGREGATED MEDIA STORAGE ARCHITECTURE */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow-xl space-y-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Asset Representation</h3>

              {/* SINGLE INPUT SYSTEM */}
              <div className="space-y-2 border-b border-slate-800/60 pb-4">
                <label className={labelClass}>Primary Display Asset (Hero Image)</label>
                {singleImagePreview && (
                  <div className="relative group aspect-video max-w-[150px] mb-2 rounded-lg overflow-hidden border border-slate-800 bg-slate-950">
                    <img src={singleImagePreview} alt="Primary Preview" className="w-full h-full object-cover" />
                  </div>
                )}
                {!disabled && (
                  <label className="inline-flex h-9 items-center justify-center rounded-lg bg-slate-800 px-4 text-xs font-semibold text-slate-200 border border-slate-700/60 cursor-pointer hover:bg-slate-700 transition-all">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        if (file && file.size > 5 * 1024 * 1024) {
                          showError('Image size exceeds system limits (Maximum capacity: 5MB).');
                          return;
                        }
                        setSingleImageFile(file);
                        if (file) setSingleImagePreview(URL.createObjectURL(file));
                      }}
                    />
                    Choose Primary Image
                  </label>
                )}
              </div>

              {/* MULTIPLE INPUT SYSTEM */}
              <div className="space-y-3">
                <label className={labelClass}>Gallery Assets (Supplementary Images)</label>
                {imagePreviews.length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    {imagePreviews.map((img, idx) => (
                      <div key={idx} className="relative group aspect-square rounded-lg overflow-hidden border border-slate-800 bg-slate-950">
                        <img src={img} alt="Preview thumbnail" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}
                {!disabled && (
                  <label className="inline-flex h-9 items-center justify-center rounded-lg bg-slate-800 px-4 text-xs font-semibold text-slate-200 border border-slate-700/60 cursor-pointer hover:bg-slate-700 transition-all">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const files = Array.from(e.target.files || []);
                        const oversized = files.some(f => f.size > 5 * 1024 * 1024);
                        if (oversized) {
                          showError('One or more selected gallery elements exceed the 5MB file size constraint.');
                          return;
                        }
                        setImagesFiles(files);
                        setImagePreviews(files.map((file) => URL.createObjectURL(file)));
                      }}
                    />
                    Choose Gallery Images
                  </label>
                )}
              </div>
            </div>

            {/* DOCUMENT COMPLIANCE LOOPS */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow-xl space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Safety & Certification Documents</h3>
              {documents.length > 0 && (
                <div className="space-y-2">
                  {documents.map((doc, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs">
                      <div className="flex items-center gap-2 text-slate-300 min-w-0">
                        <FileText size={14} className="text-blue-500 shrink-0" />
                        <span className="truncate">{doc.label}</span>
                      </div>
                      {!disabled && (
                        <button onClick={() => setDocuments(documents.filter((_, i) => i !== idx))} className="text-slate-500 hover:text-red-400 transition-colors ml-2 font-medium">
                          Purge
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
              {!disabled && (
                <div className="p-3 bg-slate-950/60 rounded-lg border border-slate-800/80 space-y-2">
                  <input value={newDocLabel} onChange={(e) => setNewDocLabel(e.target.value)} placeholder="Document Descriptor Label" className={`${inputClass} h-9 text-xs`} />
                  <div className="flex gap-2">
                    <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      if (file && file.size > 5 * 1024 * 1024) {
                        showError('Compliance file sizes cannot exceed 5MB parameters.');
                        e.target.value = '';
                        return;
                      }
                      setNewDocFile(file);
                    }} className="w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-slate-300 hover:file:bg-slate-700 file:cursor-pointer" />
                    <button onClick={() => {
                      if (!newDocLabel.trim()) {
                        showError('Staging file requires a non-empty classification title identifier label.');
                        return;
                      }
                      if (newDocFile) {
                        setDocuments([...documents, { label: newDocLabel, file: newDocFile }]);
                        setNewDocLabel(''); setNewDocFile(null);
                      }
                    }} className="px-3 rounded-md bg-blue-600 hover:bg-blue-500 text-xs text-white font-medium transition-colors">
                      Attach
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
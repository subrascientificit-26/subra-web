import { saveUploadedImages } from "@/lib/productImages";

const documentTypes = ["COA", "SDS", "OTHER"] as const;

export type ProductDocumentType = (typeof documentTypes)[number];

export function normalizeDocumentType(
  type: unknown,
  name?: string
): ProductDocumentType {
  if (type === "COA" || type === "SDS") {
    return type;
  }

  const label = String(name || "").toUpperCase();
  if (label.includes("COA")) return "COA";
  if (label.includes("SDS") || label.includes("MSDS")) return "SDS";
  return "OTHER";
}

export type ParsedProductDocument = {
  name: string;
  fileUrl: string;
  type: ProductDocumentType;
};

export async function parseProductDocumentsFromFormData(
  formData: FormData
): Promise<ParsedProductDocument[]> {
  const docsRaw = formData.get("documents")?.toString();
  const docsMeta = docsRaw ? JSON.parse(docsRaw) : [];

  if (!Array.isArray(docsMeta)) {
    return [];
  }

  const result: ParsedProductDocument[] = [];

  for (let index = 0; index < docsMeta.length; index += 1) {
    const meta = docsMeta[index];
    const name = String(meta?.name || meta?.label || "").trim();
    let fileUrl = String(meta?.fileUrl || "").trim();

    const file = formData.get(`document_${index}`);
    if (file instanceof File && file.size > 0) {
      const [uploaded] = await saveUploadedImages([file]);
      if (uploaded) {
        fileUrl = uploaded;
      }
    }

    if (!name || !fileUrl) {
      continue;
    }

    result.push({
      name,
      fileUrl,
      type: normalizeDocumentType(meta?.type, name),
    });
  }

  return result;
}

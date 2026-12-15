const ENDPOINT = "https://nyc.cloud.appwrite.io/v1";
const PROJECT_ID = "6b190b9200243e110e29";
const BUCKET_ID = "6b1939f800216b04a5b8";

export function getImageUrl(fileId: string) {
  return `${ENDPOINT}/storage/buckets/${BUCKET_ID}/files/${fileId}/view?project=${PROJECT_ID}`;
}

import s3 from "@/lib/s3Client";
import { DeleteBucketCommand, ListObjectsV2Command, DeleteObjectsCommand } from "@aws-sdk/client-s3";

export default async function handler(req, res) {
  if (req.method !== "DELETE") {
    return res.status(405).json({ message: "Method not allowed" });
  }
  try {
    const { bucket } = req.query;
    if (!bucket) return res.status(400).json({ message: "bucket is required" });

    // Empty bucket (paged)
    let ContinuationToken = undefined;
    do {
      const listed = await s3.send(new ListObjectsV2Command({ Bucket: bucket, ContinuationToken }));
      const contents = listed.Contents || [];
      if (contents.length > 0) {
        await s3.send(
          new DeleteObjectsCommand({
            Bucket: bucket,
            Delete: { Objects: contents.map((o) => ({ Key: o.Key })) },
          })
        );
      }
      ContinuationToken = listed.IsTruncated ? listed.NextContinuationToken : undefined;
    } while (ContinuationToken);

    // Delete bucket
    await s3.send(new DeleteBucketCommand({ Bucket: bucket }));
    return res.status(200).json({ message: "Bucket deleted", bucket });
  } catch (error) {
    console.error("Delete bucket error:", error);
    return res.status(500).json({ message: "Bucket deletion failed", error: error?.message || String(error) });
  }
}

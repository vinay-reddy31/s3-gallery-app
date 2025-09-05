import s3 from "@/lib/s3Client";
import { CopyObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { oldKey, newKey, bucket } = req.body;
  if (!oldKey || !newKey) {
    return res.status(400).json({ message: "Missing oldKey or newKey" });
  }

  const targetBucket = bucket || process.env.AWS_S3_BUCKET;
  if (!targetBucket) {
    return res.status(400).json({ message: "bucket is required" });
  }

  try {
    // Copy the object to the new key in the same bucket
    await s3.send(
      new CopyObjectCommand({
        Bucket: targetBucket,
        CopySource: `${encodeURIComponent(targetBucket)}/${encodeURIComponent(oldKey)}`,
        Key: newKey,
      })
    );
    // Delete the old object
    await s3.send(
      new DeleteObjectCommand({
        Bucket: targetBucket,
        Key: oldKey,
      })
    );
    return res.status(200).json({ message: "File renamed successfully", bucket: targetBucket, oldKey, newKey });
  } catch (error) {
    console.error("Edit error:", error);
    return res.status(500).json({ message: "Edit failed", error: error?.message || String(error) });
  }
}

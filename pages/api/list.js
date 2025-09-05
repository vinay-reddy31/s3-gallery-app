import s3 from "@/lib/s3Client";
import { ListObjectsV2Command } from "@aws-sdk/client-s3";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const bucket = req.query.bucket || process.env.AWS_S3_BUCKET;
    if (!bucket) return res.status(400).json({ message: "bucket is required" });

    const command = new ListObjectsV2Command({
      Bucket: bucket,
    });

    const data = await s3.send(command);

    const files =
      data.Contents?.map((item) => ({
        key: item.Key,
        size: item.Size,
        lastModified: item.LastModified,
      })) || [];

    return res.status(200).json({ files, bucket });
  } catch (error) {
    console.error("List error:", error);
    return res.status(500).json({ message: "Listing failed", error });
  }
}

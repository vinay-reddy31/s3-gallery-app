import s3 from "@/lib/s3Client";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import path from "path";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { key, stream, bucket } = req.query;

  try {
    const theBucket = bucket || process.env.AWS_S3_BUCKET;
    if (!theBucket) return res.status(400).json({ message: "bucket is required" });

    const command = new GetObjectCommand({
      Bucket: theBucket,
      Key: key,
    });

    if (stream === "1") {
      const data = await s3.send(command);
      const bytes = await data.Body?.transformToByteArray();

      const fileName = path.basename(key || "download");
      const contentType = data.ContentType || "application/octet-stream";

      if (data.ContentLength) {
        res.setHeader("Content-Length", String(data.ContentLength));
      }
      res.setHeader("Content-Type", contentType);
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="${fileName}"`
      );

      return res.status(200).send(Buffer.from(bytes || []));
    }

    const url = await getSignedUrl(s3, command, { expiresIn: 60 });
    return res.status(200).json({ url });
  } catch (error) {
    console.error("Download error:", error);
    return res.status(500).json({ message: "Download failed", error });
  }
}

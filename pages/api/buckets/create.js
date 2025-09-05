import s3 from "@/lib/s3Client";
import { CreateBucketCommand, HeadBucketCommand } from "@aws-sdk/client-s3";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const { bucketName } = req.body || {};
    if (!bucketName || typeof bucketName !== "string") {
      return res.status(400).json({ message: "bucketName is required" });
    }

    // Check if bucket already exists
    try {
      await s3.send(new HeadBucketCommand({ Bucket: bucketName }));
      return res.status(200).json({ message: "Bucket already exists", bucket: bucketName });
    } catch (_) {
      // proceed to create
    }

    // Some providers (AWS) require CreateBucketConfiguration for non-us-east-1
    const region = process.env.AWS_REGION || process.env.AWS_S3_REGION || "us-east-1";
    const input = { Bucket: bucketName };
    if (region && region !== "us-east-1") {
      input.CreateBucketConfiguration = { LocationConstraint: region };
    }

    await s3.send(new CreateBucketCommand(input));

    return res.status(201).json({ message: "Bucket created", bucket: bucketName, region });
  } catch (error) {
    console.error("Create bucket error:", error);
    return res.status(500).json({ message: "Bucket creation failed", error: error?.message || String(error) });
  }
}

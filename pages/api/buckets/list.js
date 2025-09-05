import s3 from "@/lib/s3Client";
import { ListBucketsCommand } from "@aws-sdk/client-s3";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }
  try {
    const data = await s3.send(new ListBucketsCommand({}));
    const buckets = (data.Buckets || []).map((b) => ({ name: b.Name, creationDate: b.CreationDate }));
    return res.status(200).json({ buckets });
  } catch (error) {
    console.error("List buckets error:", error);
    return res.status(500).json({ message: "List buckets failed", error: error?.message || String(error) });
  }
}

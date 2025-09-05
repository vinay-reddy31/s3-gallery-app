# Cloud Storage Provider Setup Guide

This guide will help you configure your image gallery app to work with different cloud storage providers.

## Quick Setup

1. **Choose your provider** from the list below
2. **Set the environment variables** in your `.env.local` file
3. **Restart your development server**

## Supported Providers

### 1. AWS S3 (Default)
```bash
CLOUD_STORAGE_PROVIDER=aws
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here
AWS_S3_BUCKET=your-bucket-name
```

### 2. DigitalOcean Spaces
```bash
CLOUD_STORAGE_PROVIDER=digitalocean
AWS_REGION=nyc3
AWS_ACCESS_KEY_ID=your_spaces_key
AWS_SECRET_ACCESS_KEY=your_spaces_secret
AWS_S3_BUCKET=your-space-name
```

**Setup Steps:**
1. Go to [DigitalOcean Spaces](https://cloud.digitalocean.com/spaces)
2. Create a new Space
3. Generate API keys in API > Spaces Keys
4. Use the Space name as your bucket name

### 3. Cloudflare R2
```bash
CLOUD_STORAGE_PROVIDER=cloudflare
AWS_REGION=auto
AWS_ACCOUNT_ID=your_account_id
AWS_ACCESS_KEY_ID=your_r2_access_key
AWS_SECRET_ACCESS_KEY=your_r2_secret_key
AWS_S3_BUCKET=your-bucket-name
```

**Setup Steps:**
1. Go to [Cloudflare R2](https://dash.cloudflare.com/)
2. Navigate to R2 Object Storage
3. Create a new bucket
4. Create API tokens with R2 permissions
5. Get your Account ID from the dashboard

### 4. Backblaze B2
```bash
CLOUD_STORAGE_PROVIDER=backblaze
AWS_REGION=us-west-002
AWS_ACCESS_KEY_ID=your_key_id
AWS_SECRET_ACCESS_KEY=your_application_key
AWS_S3_BUCKET=your-bucket-name
```

**Setup Steps:**
1. Go to [Backblaze B2](https://www.backblaze.com/b2/cloud-storage.html)
2. Create an account and bucket
3. Create application keys
4. Note the endpoint region (e.g., us-west-002)

### 5. Wasabi
```bash
CLOUD_STORAGE_PROVIDER=wasabi
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_S3_BUCKET=your-bucket-name
```

**Setup Steps:**
1. Go to [Wasabi](https://wasabi.com/)
2. Create an account and bucket
3. Generate access keys
4. Note the region (e.g., us-east-1)

### 6. Linode Object Storage
```bash
CLOUD_STORAGE_PROVIDER=linode
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_S3_BUCKET=your-bucket-name
```

**Setup Steps:**
1. Go to [Linode](https://www.linode.com/products/object-storage/)
2. Create a bucket
3. Generate access keys
4. Note the region

### 7. MinIO (Self-hosted)
```bash
CLOUD_STORAGE_PROVIDER=minio
AWS_REGION=us-east-1
AWS_S3_ENDPOINT=http://localhost:9000
AWS_ACCESS_KEY_ID=your_minio_access_key
AWS_SECRET_ACCESS_KEY=your_minio_secret_key
AWS_S3_BUCKET=your-bucket-name
```

### 8. Custom S3-compatible endpoint
```bash
CLOUD_STORAGE_PROVIDER=custom
AWS_REGION=us-east-1
AWS_S3_ENDPOINT=https://your-custom-endpoint.com
FORCE_PATH_STYLE=true
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_S3_BUCKET=your-bucket-name
```

## Environment File Setup

Create a `.env.local` file in your project root with the configuration for your chosen provider:

```bash
# Example for DigitalOcean Spaces
CLOUD_STORAGE_PROVIDER=digitalocean
AWS_REGION=nyc3
AWS_ACCESS_KEY_ID=DO00XXXXXXXXXXXXXXX
AWS_SECRET_ACCESS_KEY=XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
AWS_S3_BUCKET=my-image-gallery
```

## Testing Your Configuration

1. **Start your development server:**
   ```bash
   npm run dev
   ```

2. **Check the console** for any connection errors

3. **Try uploading an image** to verify the connection works

## Troubleshooting

### Common Issues:

1. **"Access Denied" errors:**
   - Check your access keys are correct
   - Verify bucket permissions
   - Ensure bucket exists

2. **"Bucket not found" errors:**
   - Create the bucket first in your cloud provider's dashboard
   - Check the bucket name spelling

3. **"Invalid endpoint" errors:**
   - Verify the region is correct for your provider
   - Check endpoint URL format

4. **CORS errors (if accessing from frontend):**
   - Configure CORS settings in your cloud provider
   - Add your domain to allowed origins

### Provider-Specific Notes:

- **DigitalOcean Spaces:** Use the region code (e.g., nyc3, sgp1)
- **Cloudflare R2:** Account ID is required, not region
- **Backblaze B2:** Use the endpoint region (e.g., us-west-002)
- **Wasabi:** Some regions may require different endpoint formats

## Cost Comparison

| Provider | Free Tier | Storage Cost | Request Cost |
|----------|-----------|--------------|--------------|
| AWS S3 | 5GB/month | $0.023/GB | $0.0004/1000 requests |
| DigitalOcean | 250GB/month | $0.02/GB | $0.01/1000 requests |
| Cloudflare R2 | 10GB/month | $0.015/GB | Free requests |
| Backblaze B2 | 10GB/month | $0.005/GB | $0.004/1000 requests |
| Wasabi | 1TB/month | $0.0059/GB | Free requests |
| Linode | 250GB/month | $0.02/GB | $0.01/1000 requests |

## Security Best Practices

1. **Never commit** your `.env.local` file to version control
2. **Use IAM roles** when possible (especially for AWS)
3. **Limit permissions** to only what's needed
4. **Rotate access keys** regularly
5. **Enable bucket versioning** for data protection
6. **Set up bucket policies** to restrict access

## Need Help?

If you encounter issues with a specific provider, check their official documentation for S3-compatible API usage.

#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const providers = {
  aws: {
    name: 'AWS S3',
    config: {
      CLOUD_STORAGE_PROVIDER: 'aws',
      AWS_REGION: 'us-east-1',
      AWS_ACCESS_KEY_ID: '',
      AWS_SECRET_ACCESS_KEY: '',
      AWS_S3_BUCKET: ''
    }
  },
  digitalocean: {
    name: 'DigitalOcean Spaces',
    config: {
      CLOUD_STORAGE_PROVIDER: 'digitalocean',
      AWS_REGION: 'nyc3',
      AWS_ACCESS_KEY_ID: '',
      AWS_SECRET_ACCESS_KEY: '',
      AWS_S3_BUCKET: ''
    }
  },
  cloudflare: {
    name: 'Cloudflare R2',
    config: {
      CLOUD_STORAGE_PROVIDER: 'cloudflare',
      AWS_REGION: 'auto',
      AWS_ACCOUNT_ID: '',
      AWS_ACCESS_KEY_ID: '',
      AWS_SECRET_ACCESS_KEY: '',
      AWS_S3_BUCKET: ''
    }
  },
  backblaze: {
    name: 'Backblaze B2',
    config: {
      CLOUD_STORAGE_PROVIDER: 'backblaze',
      AWS_REGION: 'us-west-002',
      AWS_ACCESS_KEY_ID: '',
      AWS_SECRET_ACCESS_KEY: '',
      AWS_S3_BUCKET: ''
    }
  },
  wasabi: {
    name: 'Wasabi',
    config: {
      CLOUD_STORAGE_PROVIDER: 'wasabi',
      AWS_REGION: 'us-east-1',
      AWS_ACCESS_KEY_ID: '',
      AWS_SECRET_ACCESS_KEY: '',
      AWS_S3_BUCKET: ''
    }
  },
  linode: {
    name: 'Linode Object Storage',
    config: {
      CLOUD_STORAGE_PROVIDER: 'linode',
      AWS_REGION: 'us-east-1',
      AWS_ACCESS_KEY_ID: '',
      AWS_SECRET_ACCESS_KEY: '',
      AWS_S3_BUCKET: ''
    }
  },
  minio: {
    name: 'MinIO (Self-hosted)',
    config: {
      CLOUD_STORAGE_PROVIDER: 'minio',
      AWS_REGION: 'us-east-1',
      AWS_S3_ENDPOINT: 'http://localhost:9000',
      AWS_ACCESS_KEY_ID: '',
      AWS_SECRET_ACCESS_KEY: '',
      AWS_S3_BUCKET: ''
    }
  },
  custom: {
    name: 'Custom S3-compatible endpoint',
    config: {
      CLOUD_STORAGE_PROVIDER: 'custom',
      AWS_REGION: 'us-east-1',
      AWS_S3_ENDPOINT: '',
      FORCE_PATH_STYLE: 'true',
      AWS_ACCESS_KEY_ID: '',
      AWS_SECRET_ACCESS_KEY: '',
      AWS_S3_BUCKET: ''
    }
  }
};

function prompt(question) {
  const readline = require('readline');
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

async function setupProvider() {
  console.log('\n🌤️  Cloud Storage Provider Setup\n');
  console.log('Available providers:');
  
  Object.entries(providers).forEach(([key, provider]) => {
    console.log(`${key}: ${provider.name}`);
  });

  const providerKey = await prompt('\nEnter provider key (e.g., digitalocean): ');
  
  if (!providers[providerKey]) {
    console.log('❌ Invalid provider. Please run the script again.');
    process.exit(1);
  }

  const provider = providers[providerKey];
  console.log(`\n📝 Setting up ${provider.name}...\n`);

  const config = { ...provider.config };

  // Get provider-specific values
  if (providerKey === 'cloudflare') {
    config.AWS_ACCOUNT_ID = await prompt('Enter your Cloudflare Account ID: ');
  }

  if (providerKey === 'minio' || providerKey === 'custom') {
    if (providerKey === 'custom') {
      config.AWS_S3_ENDPOINT = await prompt('Enter your custom endpoint URL: ');
      config.FORCE_PATH_STYLE = await prompt('Use path-style addressing? (true/false): ') || 'true';
    }
  }

  // Get common values
  config.AWS_REGION = await prompt(`Enter region (default: ${config.AWS_REGION}): `) || config.AWS_REGION;
  config.AWS_ACCESS_KEY_ID = await prompt('Enter Access Key ID: ');
  config.AWS_SECRET_ACCESS_KEY = await prompt('Enter Secret Access Key: ');
  config.AWS_S3_BUCKET = await prompt('Enter bucket name: ');

  // Create .env.local file
  const envPath = path.join(process.cwd(), '.env.local');
  let envContent = '';

  if (fs.existsSync(envPath)) {
    envContent = fs.readFileSync(envPath, 'utf-8');
    
    // Remove existing cloud storage config
    const lines = envContent.split('\n').filter(line => {
      return !line.startsWith('CLOUD_STORAGE_PROVIDER=') &&
             !line.startsWith('AWS_') &&
             !line.startsWith('FORCE_PATH_STYLE=');
    });
    envContent = lines.join('\n');
  }

  // Add new config
  Object.entries(config).forEach(([key, value]) => {
    if (value) {
      envContent += `${key}=${value}\n`;
    }
  });

  fs.writeFileSync(envPath, envContent.trim() + '\n');

  console.log('\n✅ Configuration saved to .env.local');
  console.log('\n📋 Next steps:');
  console.log('1. Verify your credentials are correct');
  console.log('2. Create the bucket in your cloud provider dashboard');
  console.log('3. Restart your development server: npm run dev');
  console.log('4. Test by uploading an image');
  
  if (providerKey === 'cloudflare') {
    console.log('\n⚠️  Note: For Cloudflare R2, make sure to:');
    console.log('   - Create API tokens with R2 permissions');
    console.log('   - Use your Account ID (not region)');
  }
}

if (require.main === module) {
  setupProvider().catch(console.error);
}

module.exports = { providers, setupProvider };

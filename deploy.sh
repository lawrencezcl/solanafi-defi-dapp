#!/bin/bash

# SolanaFi DeFi dApp - CI/CD Deploy Script
# This script pushes the code to GitHub and triggers Vercel deploy

set -e

echo "🚀 Starting CI/CD deployment for SolanaFi DeFi dApp..."

# Check if GitHub token is available
if [ -z "$GITHUB_TOKEN" ]; then
    echo "❌ GITHUB_TOKEN environment variable is not set"
    echo "Please set your GitHub token: export GITHUB_TOKEN=your_token"
    exit 1
fi

# Check if Vercel token is available
if [ -z "$VERCEL_TOKEN" ]; then
    echo "❌ VERCEL_TOKEN environment variable is not set"
    echo "Please set your Vercel token: export VERCEL_TOKEN=your_token"
    exit 1
fi

# Set up Git repository
echo "📁 Setting up Git repository..."
git config user.name "SolanaFi DeFi"
git config user.email "contact@solanafi.com"

# Create GitHub repository
echo "🏗️ Creating GitHub repository..."
curl -X POST \
  -H "Authorization: token ${GITHUB_TOKEN}" \
  -H "Accept: application/vnd.github.v3+json" \
  https://api.github.com/user/repos \
  -d '{
    "name": "solanafi-defi-dapp",
    "description": "DeFi Financial Inclusion dApp on Solana - Built for Ignyte x Solana Hackathon",
    "private": false,
    "has_issues": true,
    "has_projects": true,
    "has_wiki": true
  }' || echo "Repository might already exist or token invalid"

# Add remote origin
echo "🔗 Adding remote origin..."
git remote remove origin 2>/dev/null || true
git remote add origin "https://${GITHUB_TOKEN}@github.com/solanafi-defi-dapp/solanafi-defi-dapp.git"

# Push to GitHub
echo "⬆️ Pushing to GitHub..."
git push -u origin main

echo "✅ Code pushed to GitHub successfully!"

# Install Vercel CLI
echo "📦 Installing Vercel CLI..."
npm install -g vercel

# Deploy to Vercel
echo "🚀 Deploying to Vercel..."
cd "$(dirname "$0")"
vercel --prod --token "$VERCEL_TOKEN" --yes

echo "🎉 Deployment completed successfully!"
echo "Your dApp is now live!"
echo ""
echo "GitHub Repository: https://github.com/solanafi-defi-dapp/solanafi-defi-dapp"
echo "Vercel Deploy: Check the Vercel dashboard for the live URL"
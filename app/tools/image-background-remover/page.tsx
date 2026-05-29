import Hero from '@/components/Hero'
import ToolDescription from '@/components/ToolDescription'
import Features from '@/components/Features'
import HowItWorks from '@/components/HowItWorks'
import CTABanner from '@/components/CTABanner'
import { Metadata } from 'next'
import { getCategoryBySlug, categories } from '@/lib/categories'
import { notFound } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Image Background Remover - QuickToolify',
  description: 'Remove backgrounds from images instantly with our AI-powered online tool',
  openGraph: {
    title: 'Image Background Remover - QuickToolify',
    description: 'Remove backgrounds from images instantly with our AI-powered online tool',
    url: 'https://quicktoolify.com/image-background-remover',
    siteName: 'QuickToolify',
  },
  alternates: {
    canonical: '/image-background-remover'
  }
}

export default function ImageBackgroundRemoverPage() {
  const toolSlug = 'image-background-remover';
  const tool = categories.flatMap(cat => cat.tools).find(t => t.slug === toolSlug);
  
  if (!tool) {
    notFound();
  }
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <Hero 
        title="Image Background Remover"
        subtitle="Transform your images with AI-powered precision"
        ctaText="Remove Background"
        image={{
          src: '/images/tool-hero-removebg.png',
          alt: 'Image Background Removal Tool Interface'
        }}
        variant="dark"
      />
      
      <ToolDescription 
        title="AI-Powered Image Background Removal"
        description="Our advanced AI tool automatically detects and removes backgrounds from any image in seconds. Perfect for product photos, portraits, or any image that needs a clean, professional look."
        points={[
          "Smart AI detection for precise removal",
          "No manual editing required",
          "Supports PNG and JPEG formats",
          "100% free, no registration needed"
        ]}
        ctaText="Try It Free"
        image={{
          src: '/images/tool-description-removebg.png',
          alt: 'Image example showing before and after background removal'
        }}
        reverse
      />

      <Features 
        title="Advanced Features"
        items={[
          {
            title: "Automatic Processing",
            description: "Watch as our AI intelligently identifies and separates foreground objects from the background",
            icon: "Auto"
          },
          {
            title: "Quality Preservation",
            description: "Maintains original image quality while removing backgrounds with pixel-perfect accuracy",
            icon: "Quality"
          },
          {
            title: "Fast Results",
            description: "Get professional results in seconds regardless of image complexity",
            icon: "Speed"
          },
          {
            title: "Multiple Formats",
            description: "Download your cleaned images in PNG with transparent background or JPG format",
            icon: "Formats"
          }
        ]}
      />

      <HowItWorks 
        title="How It Works"
        steps={[
          {
            title: "Upload Image",
            description: "Drag and drop your image or select from your device",
            number: "01"
          },
          {
            title: "AI Processing",
            description: "Our AI analyzes and removes the background automatically",
            number: "02"
          },
          {
            title: "Download Result",
            description: "Get your professional transparent-background image instantly",
            number: "03"
          }
        ]}
      />

      <CTABanner 
        title="Ready To Transform Your Images?"
        ctaText="Start Removing Backgrounds Now"
      />
    </main>
  )
}
